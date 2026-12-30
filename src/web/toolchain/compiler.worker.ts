// Long-lived worker: holds the Go compiler, vet and linker and turns source
// files into a js/wasm binary, following the steps `go test` / `go build` take.
import { MemFS } from './memfs'
import { runGo } from './gohost'
import type { BuildRequest, BuildResponse, CompilerMessage, DownloadProgress, SourceFile } from './protocol'
import { generateTestMain, importsOf, packageName } from './testmain'

interface Manifest {
  version: string
  godebug: Record<string, string>
  packages: Record<string, string[]>
  /** Download size of each file in bytes */
  sizes: Record<string, number>
}

const TESTMAIN_IMPORTS = ['os', 'testing', 'testing/internal/testdeps']
// The analyzers `go test` runs by default.
const VET_FLAGS = ['atomic', 'bool', 'buildtags', 'directive', 'errorsas', 'ifaceassert', 'nilfunc', 'printf', 'stringintconv', 'tests'].map((a) => `-${a}`)

let baseUrl = ''
let manifestPromise: Promise<Manifest> | null = null
const tools = new Map<string, Promise<WebAssembly.Module>>()
const archives = new Map<string, Promise<Uint8Array>>()

/** Memoizes a download, but forgets failures so the next run retries. */
function once<T>(cache: Map<string, Promise<T>>, key: string, load: () => Promise<T>): Promise<T> {
  let entry = cache.get(key)
  if (!entry) {
    entry = load()
    cache.set(key, entry)
    entry.catch(() => cache.delete(key))
  }
  return entry
}

const post = (msg: CompilerMessage, transfer: Transferable[] = []) =>
  (self as unknown as Worker).postMessage(msg, transfer)

const REPORT_EVERY_MS = 100
let progress: DownloadProgress = { loaded: 0, total: 0 }
let active = 0
let lastReport = 0

function report(force = false): void {
  if (!force && performance.now() - lastReport < REPORT_EVERY_MS) return
  lastReport = performance.now()
  post({ type: 'download', progress })
}

/** Runs one download and includes it in the reported progress until all are done. */
async function tracked<T>(size: number, download: (onBytes: (n: number) => void) => Promise<T>): Promise<T> {
  active++
  progress.total += size
  try {
    return await download((n) => {
      progress.loaded += n
      report()
    })
  } finally {
    if (--active === 0) {
      progress = { loaded: 0, total: 0 }
      report(true)
    }
  }
}

async function fetchCached(name: string, { version, sizes }: Manifest): Promise<Response> {
  const url = `${baseUrl}${name}?v=${version}`
  // Cache Storage needs a secure context; without it the HTTP cache still applies.
  const cache = 'caches' in self ? await caches.open(`go-dojo-${version}`).catch(() => null) : null
  const hit = await cache?.match(url)
  if (hit) return hit
  const data = await tracked(sizes[name], async (onBytes) => {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Could not download ${name} (HTTP ${res.status})`)
    const count = new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, out) {
        onBytes(chunk.length)
        out.enqueue(chunk)
      }
    })
    return new Response(res.body!.pipeThrough(count)).blob()
  })
  await cache?.put(url, new Response(data)).catch(() => {}) // storage full: keep going uncached
  return new Response(data)
}

async function gunzip(res: Response, type: string): Promise<Response> {
  return new Response(res.body!.pipeThrough(new DecompressionStream('gzip')), { headers: { 'Content-Type': type } })
}

function manifest(): Promise<Manifest> {
  if (!manifestPromise) {
    manifestPromise = fetch(`${baseUrl}manifest.json`, { cache: 'no-cache' }).then(async (res) => {
      if (!res.ok) throw new Error(`Could not download the Go toolchain manifest (HTTP ${res.status})`)
      const m: Manifest = await res.json()
      if ('caches' in self) {
        const keep = `go-dojo-${m.version}`
        for (const key of await caches.keys()) if (key.startsWith('go-dojo-go') && key !== keep) await caches.delete(key)
      }
      return m
    })
    manifestPromise.catch(() => { manifestPromise = null })
  }
  return manifestPromise
}

const tool = (name: string) =>
  once(tools, name, async () => {
    const res = await fetchCached(`${name}.wasm.bin`, await manifest())
    return WebAssembly.compileStreaming(gunzip(res, 'application/wasm'))
  })

const archive = (pkg: string) =>
  once(archives, pkg, async () => {
    const res = await fetchCached(`pkg/${pkg}.a.bin`, await manifest())
    return new Uint8Array(await (await gunzip(res, 'application/octet-stream')).arrayBuffer())
  })

function closure(m: Manifest, roots: string[]): string[] {
  const all = new Set<string>(['runtime'])
  for (const r of [...roots, 'runtime']) {
    if (!m.packages[r]) continue
    all.add(r)
    for (const d of m.packages[r]) if (m.packages[d]) all.add(d)
  }
  return [...all]
}

async function exec(name: string, args: string[], fs: MemFS): Promise<{ code: number; output: string }> {
  const chunks: Uint8Array[] = []
  fs.onOutput = (c) => chunks.push(c)
  const code = await runGo(`${baseUrl}wasm_exec.js`, await tool(name), [name, ...args], fs)
  return { code, output: (await new Blob(chunks as BlobPart[]).text()).trim() }
}

async function build(req: BuildRequest): Promise<Omit<BuildResponse, 'id'>> {
  const m = await manifest()
  const timings: Record<string, number> = {}
  const timed = async <T>(label: string, p: Promise<T>): Promise<T> => {
    const start = performance.now()
    try { return await p } finally { timings[label] = Math.round(performance.now() - start) }
  }

  const pkg = /^module\s+(\S+)/m.exec(req.goMod)?.[1] ?? 'exercise'
  const lang = /^go\s+(1\.\d+)/m.exec(req.goMod)?.[1] ?? '1.21'
  const failed = (output: string) => ({ ok: false, pkg, output, binary: null, timings })

  const testing = req.mode !== 'build'
  const sources = req.files.filter((f) => f.name.endsWith('.go') && (testing || !f.name.endsWith('_test.go')))
  if (sources.length === 0) return failed(`no Go files in ${pkg}`)
  if (sources.some((f) => f.name.includes('/'))) return failed('Projects with sub-packages are not supported in the web version yet.')

  const external = testing ? sources.filter((f) => f.name.endsWith('_test.go') && packageName(f.content).endsWith('_test')) : []
  const internal = sources.filter((f) => !external.includes(f))
  const imports = [...new Set(sources.flatMap((f) => importsOf(f.content)))].filter((p) => p !== 'unsafe' && m.packages[p])
  const needed = closure(m, [...imports, ...(testing ? TESTMAIN_IMPORTS : [])])

  const [loaded] = await timed('download', Promise.all([
    Promise.all(needed.map(async (p) => [p, await archive(p)] as const)),
    tool('compile'), tool('vet'), tool('link')
  ]))

  const fs = new MemFS()
  for (const dir of ['/work', '/tmp', '/home/dojo']) fs.mkdirAll(dir)
  for (const [p, data] of loaded) fs.put(`/std/${p}.a`, data)
  for (const f of sources) fs.put(`/work/${f.name}`, f.content)
  fs.chdir('/work')
  const importcfg = needed.map((p) => `packagefile ${p}=/std/${p}.a\n`).join('')
  fs.put('/build/importcfg', importcfg)

  const compile = (path: string, out: string, files: string[], cfg = '/build/importcfg') =>
    exec('compile', [
      '-o', out, '-p', path, `-lang=go${lang}`, '-complete', `-trimpath=/work=>${pkg}`,
      '-importcfg', cfg, '-pack', ...files
    ], fs)
  const names = (files: SourceFile[]) => files.map((f) => `./${f.name}`)
  const header = testing ? `# ${pkg} [${pkg}.test]` : `# ${pkg}`

  // `go build` compiles package main under the path "main"; `go test` imports it.
  const isProgram = !testing && packageName(internal[0]?.content ?? '') === 'main'
  if (internal.length) {
    const res = await timed('compile', compile(isProgram ? 'main' : pkg, '/build/pkg.a', names(internal)))
    if (res.code !== 0) return failed(`${header}\n${res.output}`)
  }

  let main = '/build/pkg.a'
  let linkcfg = importcfg
  if (testing) {
    const testcfg = `${importcfg}packagefile ${pkg}=/build/pkg.a\n`
    fs.put('/build/importcfg.test', testcfg)
    linkcfg = testcfg
    if (external.length) {
      const res = await compile(`${pkg}_test`, '/build/xtest.a', names(external), '/build/importcfg.test')
      if (res.code !== 0) return failed(`# ${pkg}_test [${pkg}.test]\n${res.output}`)
      linkcfg += `packagefile ${pkg}_test=/build/xtest.a\n`
    }

    const vetcfg = {
      ID: pkg, Compiler: 'gc', Dir: '/work', ImportPath: pkg, GoVersion: `go${lang}`,
      GoFiles: internal.map((f) => `/work/${f.name}`), NonGoFiles: [], IgnoredFiles: [],
      ImportMap: Object.fromEntries([...imports, 'unsafe'].map((p) => [p, p])),
      PackageFile: Object.fromEntries(needed.map((p) => [p, `/std/${p}.a`])),
      Standard: {}, PackageVetx: {}, VetxOnly: false, VetxOutput: '/build/vet.out', SucceedOnTypecheckFailure: false
    }
    fs.put('/build/vet.cfg', JSON.stringify(vetcfg))
    const vet = await timed('vet', exec('vet', [...VET_FLAGS, '/build/vet.cfg'], fs))
    if (vet.code !== 0) return failed(`# ${pkg}\n# [${pkg}]\n${vet.output.replaceAll('/work/', './')}`)

    fs.put('/build/_testmain.go', generateTestMain(pkg, internal.filter((f) => f.name.endsWith('_test.go')), external))
    fs.put('/build/importcfg.main', linkcfg)
    const res = await timed('testmain', compile('main', '/build/main.a', ['/build/_testmain.go'], '/build/importcfg.main'))
    if (res.code !== 0) return failed(`# ${pkg}.test\n${res.output}`)
    main = '/build/main.a'
  } else if (!isProgram) {
    return { ok: true, pkg, output: '', binary: null, timings }
  }

  fs.put('/build/importcfg.link', linkcfg)
  const godebug = m.godebug[lang]
  const linked = await timed('link', exec('link', [
    '-o', '/build/a.wasm', '-importcfg', '/build/importcfg.link', '-buildmode=exe', '-s', '-w',
    ...(godebug ? [`-X=runtime.godebugDefault=${godebug}`] : []), main
  ], fs))
  if (linked.code !== 0) return failed(`${testing ? `# ${pkg}.test` : header}\n${linked.output}`)
  if (!testing) return { ok: true, pkg, output: '', binary: null, timings }

  return { ok: true, pkg, output: '', binary: fs.get('/build/a.wasm').slice().buffer as ArrayBuffer, timings }
}

// One build at a time: Go programs share this worker's globals.
let queue: Promise<void> = Promise.resolve()

self.onmessage = ({ data: req }: MessageEvent<BuildRequest>) => {
  queue = queue.then(async () => {
    baseUrl = req.baseUrl
    let res: BuildResponse
    try {
      res = { id: req.id, ...(await build(req)) }
    } catch (err) {
      res = { id: req.id, ok: false, pkg: '', output: `Go toolchain error: ${(err as Error).message}`, binary: null, timings: {} }
    }
    post({ type: 'built', response: res }, res.binary ? [res.binary] : [])
  })
}
