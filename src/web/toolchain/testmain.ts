import type { SourceFile } from './protocol'

/** Blanks comments, strings and runes so declarations can be matched safely. */
function blankLiterals(src: string): string {
  return src.replace(
    /\/\/[^\n]*|\/\*[\s\S]*?\*\/|`[^`]*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])+'/g,
    (m) => m.replace(/[^\n]/g, ' ')
  )
}

export function packageName(src: string): string {
  return /^\s*package\s+(\w+)/m.exec(blankLiterals(src))?.[1] ?? ''
}

export function importsOf(src: string): string[] {
  // Blank comments only: the import paths themselves are string literals.
  const code = src.replace(/`[^`]*`|"(?:\\.|[^"\\\n])*"|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (m) => (m.startsWith('/') ? ' ' : m))
  const paths: string[] = []
  // Imports must precede every other declaration, so stop at the first one.
  const header = code.split(/^(?:func|type|var|const)\b/m)[0]
  for (const m of header.matchAll(/^\s*import\s*(?:\(([\s\S]*?)\)|([^\n]*))/gm)) {
    for (const p of (m[1] ?? m[2]).matchAll(/"([^"\n]+)"|`([^`\n]+)`/g)) paths.push(p[1] ?? p[2])
  }
  return [...new Set(paths)]
}

/** Names go test accepts: "Test" alone, or followed by a non-lowercase character. */
const isTestName = (name: string, prefix: string) => !/^\p{Ll}/u.test(name.slice(prefix.length))

/** Generates what `go test` writes to _testmain.go. */
export function generateTestMain(pkg: string, tests: SourceFile[], external: SourceFile[]): string {
  const lists: Record<'Test' | 'Benchmark' | 'Fuzz' | 'Example', string[]> = { Test: [], Benchmark: [], Fuzz: [], Example: [] }
  let testMain = ''
  const used = new Set<string>()

  for (const [alias, files] of [['_test', tests], ['_xtest', external]] as const) {
    for (const { content } of files) {
      const code = blankLiterals(content)
      for (const m of code.matchAll(/^func\s+(Test|Benchmark|Fuzz)(\w*)\s*\(\s*\w+\s+\*\s*testing\.(T|B|F|M)\s*\)/gm)) {
        const name = m[1] + m[2]
        if (name === 'TestMain' && m[3] === 'M') testMain = `${alias}.TestMain`
        else if (isTestName(name, m[1])) lists[m[1] as 'Test'].push(`{"${name}", ${alias}.${name}}`)
        else continue
        used.add(alias)
      }
      for (const m of code.matchAll(/^func\s+(Example\w*)\s*\(\s*\)\s*\{/gm)) {
        const end = code.indexOf('\n}', m.index)
        const out = /\/\/\s*(unordered )?output:([\s\S]*)$/i.exec(content.slice(m.index, end))
        if (!out || !isTestName(m[1], 'Example')) continue
        const want = out[2].split('\n').map((l) => l.replace(/^\s*\/\/ ?/, '')).join('\n').trim()
        lists.Example.push(`{"${m[1]}", ${alias}.${m[1]}, ${JSON.stringify(want ? want + '\n' : '')}, ${!!out[1]}}`)
        used.add(alias)
      }
    }
  }

  const importLine = (alias: string, path: string) => `import ${used.has(alias) ? alias : '_'} ${JSON.stringify(path)}\n`
  return `package main

import "os"
import "testing"
import "testing/internal/testdeps"
${importLine('_test', pkg)}${external.length ? importLine('_xtest', `${pkg}_test`) : ''}
var tests = []testing.InternalTest{${lists.Test.join(', ')}}
var benchmarks = []testing.InternalBenchmark{${lists.Benchmark.join(', ')}}
var fuzzTargets = []testing.InternalFuzzTarget{${lists.Fuzz.join(', ')}}
var examples = []testing.InternalExample{${lists.Example.join(', ')}}

func init() { testdeps.ImportPath = ${JSON.stringify(pkg)} }

func main() {
	m := testing.MainStart(testdeps.TestDeps{}, tests, benchmarks, fuzzTargets, examples)
	${testMain ? `${testMain}(m)\n\tos.Exit(0)` : 'os.Exit(m.Run())'}
}
`
}
