import { writeFileSync, mkdirSync, rmSync } from 'fs'
import { execSync } from 'child_process'
import { getAllProblems } from './problems'

const all = getAllProblems()
const passing: string[] = []
const failing: string[] = []

function writeStatusFile() {
  const ts = `// Auto-generated from audit - updated as tests complete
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

// Stats
export const AUDIT_STATS = {
  ready: ${passing.length},
  broken: ${failing.length},
  total: ${passing.length + failing.length},
  remaining: ${all.length - passing.length - failing.length},
}
`
  writeFileSync('./problem_status.ts', ts)
}

let checked = 0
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

  checked++
  // Update file every 50 problems or at the end
  if (checked % 50 === 0 || checked === all.length) {
    writeStatusFile()
    console.error(`Progress: ${checked}/${all.length} | Ready: ${passing.length} | Broken: ${failing.length}`)
  }
}

writeStatusFile()
console.error(`\n✅ Final: ${passing.length} ready, ${failing.length} broken (${all.length} total)`)
