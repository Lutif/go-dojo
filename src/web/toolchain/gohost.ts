import { MemFS } from './memfs'

interface GoInstance {
  argv: string[]
  env: Record<string, string>
  exit: (code: number) => void
  importObject: WebAssembly.Imports
  run(instance: WebAssembly.Instance): Promise<void>
}

/** Runs one Go js/wasm program to completion against `fs`. Worker-only: it sets globals. */
export async function runGo(
  wasmExecUrl: string,
  module: WebAssembly.Module,
  argv: string[],
  fs: MemFS
): Promise<number> {
  const scope = globalThis as any
  scope.fs = fs
  scope.path = { resolve: (...parts: string[]) => parts.reduce((a, b) => (b.startsWith('/') ? b : `${a}/${b}`)) }
  scope.process = {
    // net/http uses the browser's fetch() unless it believes it runs under Node.
    // With this set, clients reach httptest servers over Go's in-memory network.
    argv0: 'node',
    pid: 1,
    ppid: 0,
    getuid: () => 0,
    getgid: () => 0,
    geteuid: () => 0,
    getegid: () => 0,
    getgroups: () => [],
    umask: () => 0o022,
    cwd: () => fs.cwd,
    chdir: (dir: string) => fs.chdir(dir)
  }
  if (!scope.Go) await import(/* @vite-ignore */ wasmExecUrl)

  const go: GoInstance = new scope.Go()
  let code = 0
  go.argv = argv
  go.env = { HOME: '/home/dojo', TMPDIR: '/tmp', PWD: fs.cwd, GOOS: 'js', GOARCH: 'wasm' }
  go.exit = (c) => { code = c }
  await go.run(await WebAssembly.instantiate(module, go.importObject))
  return code
}
