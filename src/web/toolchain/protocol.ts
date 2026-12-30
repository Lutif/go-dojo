export interface SourceFile {
  name: string
  content: string
}

export interface BuildRequest {
  id: number
  /** URL of the generated go/ directory, with a trailing slash */
  baseUrl: string
  mode: 'test' | 'build' | 'warmup'
  goMod: string
  files: SourceFile[]
}

export interface BuildResponse {
  id: number
  ok: boolean
  /** Import path, as `go test` prints it */
  pkg: string
  output: string
  binary: ArrayBuffer | null
  timings: Record<string, number>
}

export interface RunRequest {
  wasmExecUrl: string
  binary: ArrayBuffer
  args: string[]
  files: SourceFile[]
}

export type RunMessage = { type: 'output'; chunk: Uint8Array } | { type: 'exit'; code: number } | { type: 'crash'; message: string }
