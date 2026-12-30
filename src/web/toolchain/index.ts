import type { RunResult } from '../../renderer/src/types'
import type { BuildRequest, BuildResponse, CompilerMessage, DownloadProgress, RunMessage, RunRequest, SourceFile } from './protocol'

// Extra time after Go's own -timeout before the worker is killed. Go cannot fire
// its timeout while a loop never yields, because js/wasm has a single thread.
const KILL_GRACE_MS = 3000
// A loop that prints forever would otherwise fill the page's memory.
const MAX_OUTPUT_CHARS = 1_000_000

export interface TestOptions {
  goMod: string
  files: SourceFile[]
  timeoutSeconds: number
  runPattern?: string
}

export class GoToolchain {
  private worker: Worker | null = null
  private nextId = 1
  private pending = new Map<number, { resolve: (r: BuildResponse) => void; reject: (e: Error) => void }>()
  /** Step durations of the last build, in ms */
  lastTimings: Record<string, number> = {}

  constructor(private baseUrl: string, private onDownload: (p: DownloadProgress) => void = () => {}) {}

  private compiler(): Worker {
    if (this.worker) return this.worker
    const worker = new Worker(new URL('./compiler.worker.ts', import.meta.url), { type: 'module' })
    worker.onmessage = ({ data }: MessageEvent<CompilerMessage>) => {
      if (data.type === 'download') {
        this.onDownload(data.progress)
        return
      }
      this.pending.get(data.response.id)?.resolve(data.response)
      this.pending.delete(data.response.id)
    }
    worker.onerror = (event) => {
      // Start over with a fresh worker next time (for example after running out of memory).
      worker.terminate()
      this.worker = null
      this.onDownload({ loaded: 0, total: 0 })
      for (const p of this.pending.values()) p.reject(new Error(event.message || 'The Go compiler stopped unexpectedly'))
      this.pending.clear()
    }
    return (this.worker = worker)
  }

  private request(req: Pick<BuildRequest, 'mode' | 'goMod' | 'files'>): Promise<BuildResponse> {
    const id = this.nextId++
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject })
      this.compiler().postMessage({ ...req, id, baseUrl: this.baseUrl } satisfies BuildRequest)
    })
  }

  /** Downloads the toolchain and compiles a trivial test, so the first real run is fast. */
  async warmUp(): Promise<void> {
    await this.request({
      mode: 'warmup',
      goMod: 'module warmup\n\ngo 1.21\n',
      files: [{ name: 'a_test.go', content: 'package a\n\nimport (\n\t"fmt"\n\t"testing"\n)\n\nfunc TestA(t *testing.T) { fmt.Println() }\n' }]
    })
  }

  async build(goMod: string, files: SourceFile[]): Promise<RunResult> {
    const res = await this.request({ mode: 'build', goMod, files })
    this.lastTimings = res.timings
    return { passed: res.ok, output: res.output, error: res.ok ? null : 'go build failed' }
  }

  async test({ goMod, files, timeoutSeconds, runPattern }: TestOptions): Promise<RunResult> {
    const built = await this.request({ mode: 'test', goMod, files })
    this.lastTimings = built.timings
    if (!built.ok || !built.binary) {
      const tail = built.pkg ? `\nFAIL\t${built.pkg} [build failed]\nFAIL` : ''
      return { passed: false, output: built.output + tail, error: 'go test failed' }
    }

    const start = performance.now()
    const { code, output } = await this.execute(
      {
        wasmExecUrl: `${this.baseUrl}wasm_exec.js`,
        binary: built.binary,
        args: [
          `${built.pkg}.test`, '-test.v=true', '-test.count=1', '-test.paniconexit0', `-test.timeout=${timeoutSeconds}s`,
          ...(runPattern ? [`-test.run=${runPattern}`] : [])
        ],
        files
      },
      timeoutSeconds * 1000 + KILL_GRACE_MS
    )
    this.lastTimings.run = Math.round(performance.now() - start)
    const seconds = `${(this.lastTimings.run / 1000).toFixed(3)}s`
    const summary = code === 0 ? `ok  \t${built.pkg}\t${seconds}` : `FAIL\t${built.pkg}\t${seconds}\nFAIL`
    return {
      passed: code === 0,
      output: `${output.trimEnd()}\n${summary}`,
      error: code === 0 ? null : 'go test failed'
    }
  }

  private execute(req: RunRequest, killAfterMs: number): Promise<{ code: number; output: string }> {
    return new Promise((resolve) => {
      const worker = new Worker(new URL('./run.worker.ts', import.meta.url), { type: 'module' })
      const decoder = new TextDecoder()
      let output = ''
      const finish = (code: number, note = '') => {
        clearTimeout(timer)
        worker.terminate()
        resolve({ code, output: output + decoder.decode() + note })
      }
      const timer = setTimeout(
        () => finish(2, `\npanic: test timed out: your code was still running after ${killAfterMs / 1000}s (is there an infinite loop?)\n`),
        killAfterMs
      )
      worker.onmessage = ({ data }: MessageEvent<RunMessage>) => {
        if (data.type === 'output') {
          output += decoder.decode(data.chunk, { stream: true })
          if (output.length > MAX_OUTPUT_CHARS) {
            output = output.slice(0, MAX_OUTPUT_CHARS)
            finish(2, '\npanic: stopped: your code printed too much output (is there an infinite loop?)\n')
          }
        } else if (data.type === 'exit') finish(data.code)
        else finish(2, `\n${data.message}\n`)
      }
      worker.onerror = (event) => finish(2, `\n${event.message}\n`)
      worker.postMessage(req, [req.binary])
    })
  }
}
