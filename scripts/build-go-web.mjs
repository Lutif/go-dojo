// Builds the Go toolchain the web version runs inside the browser:
// cmd/compile, cmd/link and cmd/vet compiled to js/wasm, plus the precompiled
// standard library. Output: src/web/public/go/ (generated, not committed).
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const GO_VERSION = 'go1.25.5'

// Go's js port has no os.Pipe, which tests use to capture printed output. The
// in-memory file system (src/web/toolchain/memfs.ts) provides pipes under /dev/pipe/.
const PIPE_PATCH = `package os

import (
	"internal/itoa"
	"sync/atomic"
)

var pipeID atomic.Int64

// Pipe returns a connected pair of Files; reads from r return bytes written to w.
func Pipe() (r *File, w *File, err error) {
	name := "/dev/pipe/" + itoa.Itoa(int(pipeID.Add(1)))
	if r, err = OpenFile(name, O_RDONLY, 0); err != nil {
		return nil, nil, err
	}
	if w, err = OpenFile(name, O_WRONLY, 0); err != nil {
		r.Close()
		return nil, nil, err
	}
	return r, w, nil
}
`

const LANG_MINORS = [21, 22, 23, 24, 25]

const scriptPath = fileURLToPath(import.meta.url)
const scriptHash = createHash('sha256').update(readFileSync(scriptPath)).digest('hex')
const outDir = resolve(dirname(scriptPath), '../src/web/public/go')
const manifestPath = join(outDir, 'manifest.json')

if (!process.argv.includes('--force') && existsSync(manifestPath)) {
  if (JSON.parse(readFileSync(manifestPath, 'utf-8')).scriptHash === scriptHash) {
    console.log(`${GO_VERSION} web toolchain already built (use --force to rebuild)`)
    process.exit(0)
  }
}

const work = mkdtempSync(join(tmpdir(), 'go-dojo-web-'))
const hostEnv = { ...process.env, GOTOOLCHAIN: GO_VERSION, GOFLAGS: '', GOWORK: 'off' }
const env = { ...hostEnv, GOOS: 'js', GOARCH: 'wasm', CGO_ENABLED: '0' }
const go = (args, opts = {}) =>
  execFileSync('go', args, { cwd: work, env, encoding: 'utf-8', maxBuffer: 1 << 28, ...opts }).trim()

// .bin, not .gz: some servers add "Content-Encoding: gzip" to .gz files, which
// would make the browser decompress them before our code does.
const contents = createHash('sha256')
const sizes = {}
const emit = (name, data) => {
  const file = join(outDir, name)
  mkdirSync(dirname(file), { recursive: true })
  const packed = gzipSync(data, { level: 9 })
  writeFileSync(file, packed)
  contents.update(name).update(data)
  sizes[name] = packed.length
  return packed.length
}

try {
  writeFileSync(join(work, 'go.mod'), 'module godefaults\n\ngo 1.21\n')
  writeFileSync(join(work, 'main.go'), 'package main\n\nfunc main() {}\n')

  rmSync(outDir, { recursive: true, force: true })
  mkdirSync(outDir, { recursive: true })
  const goroot = go(['env', 'GOROOT'])
  let total = 0

  writeFileSync(join(work, 'pipe_wasm.go.txt'), PIPE_PATCH)
  writeFileSync(
    join(work, 'overlay.json'),
    JSON.stringify({ Replace: { [join(goroot, 'src/os/pipe_wasm.go')]: join(work, 'pipe_wasm.go.txt') } })
  )

  for (const tool of ['compile', 'link', 'vet']) {
    const bin = join(work, `${tool}.wasm`)
    go(['build', '-trimpath', '-ldflags=-s -w', '-o', bin, `cmd/${tool}`])
    const size = emit(`${tool}.wasm.bin`, readFileSync(bin))
    total += size
    console.log(`${tool}: ${(size / 1e6).toFixed(1)} MB`)
  }

  // `go list -export` compiles each package and reports its archive.
  const listed = go([
    'list', '-trimpath', '-export', '-overlay', join(work, 'overlay.json'),
    '-f', '{{.ImportPath}}\t{{.Export}}\t{{join .Deps " "}}', 'std'
  ])
  const packages = {}
  for (const line of listed.split('\n')) {
    const [path, archive, deps = ''] = line.split('\t')
    if (!archive) continue // unsafe has no archive
    packages[path] = deps.split(' ').filter((d) => d && d !== 'unsafe')
    total += emit(`pkg/${path}.a.bin`, readFileSync(archive))
  }

  // The go command picks runtime compatibility settings from the go.mod version.
  const godebug = {}
  for (const minor of LANG_MINORS) {
    writeFileSync(join(work, 'go.mod'), `module godefaults\n\ngo 1.${minor}\n`)
    godebug[`1.${minor}`] = go(['list', '-f', '{{.DefaultGODEBUG}}', '.'])
  }

  writeFileSync(join(outDir, 'wasm_exec.js'), readFileSync(join(goroot, 'lib/wasm/wasm_exec.js')))
  // Homebrew keeps the license one level above GOROOT.
  const license = [goroot, dirname(goroot)].map((dir) => join(dir, 'LICENSE')).find(existsSync)
  if (!license) throw new Error(`No Go LICENSE file found near ${goroot}; the site must include it`)
  writeFileSync(join(outDir, 'LICENSE.txt'), readFileSync(license))
  // Browsers cache the files under this name, so it changes whenever they do.
  const version = `${GO_VERSION}-${contents.digest('hex').slice(0, 12)}`
  writeFileSync(manifestPath, JSON.stringify({ version, scriptHash, godebug, packages, sizes }))
  console.log(`${Object.keys(packages).length} packages, ${(total / 1e6).toFixed(1)} MB in total → ${outDir}`)
} finally {
  rmSync(work, { recursive: true, force: true })
}
