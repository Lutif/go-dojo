import { writeFileSync, mkdirSync, rmSync } from 'fs'
import { execSync } from 'child_process'
import { getAllProblems } from './problems'

const all = getAllProblems()
const passing: string[] = []
const failing: string[] = []

for (const p of all) {
  if (p.category === 'Database') continue
  if (!p.solution || !p.testCode) continue

  const dir = `/tmp/gaudit/${p.id.replace(/[^a-z0-9_]/gi, '_')}`
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}/go.mod`, `module gtest\n\ngo 1.21\n`)
  writeFileSync(`${dir}/exercise.go`, p.solution)
  writeFileSync(`${dir}/exercise_test.go`, p.testCode)
  try {
    execSync(`cd ${dir} && go test -count=1 -timeout 10s ./... 2>&1`, { stdio: 'pipe' })
    passing.push(p.id)
  } catch (e: any) {
    failing.push(p.id)
  }
}

// Generate TypeScript file with problem status
const ts = `// Auto-generated from audit - do not edit manually
export const READY_PROBLEM_IDS = new Set<string>([
${passing.map(id => `  '${id}',`).join('\n')}
])

export const BROKEN_PROBLEM_IDS = new Set<string>([
${failing.map(id => `  '${id}',`).join('\n')}
])

export const PROBLEM_STATUS: Record<string, 'ready' | 'broken'> = {
${passing.map(id => `  '${id}': 'ready',`).join('\n')}
${failing.map(id => `  '${id}': 'broken',`).join('\n')}
}
`

writeFileSync('./problem_status.ts', ts)
console.log(`Generated problem_status.ts with ${passing.length} ready, ${failing.length} broken`)
