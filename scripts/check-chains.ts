// Validates the concept chains in src/renderer/src/data/chains.ts.
//
//   bun scripts/check-chains.ts                  every registered chain + go test
//   bun scripts/check-chains.ts --no-go          structure only
//   bun scripts/check-chains.ts --chain <file>   one chain file that is not registered yet
//                                                (it must export one *_CHAIN and one *_PROBLEMS)
//
// Rules, per chain:
//   1. every step id and every prerequisite id is a real problem
//   2. prerequisites come earlier (same chain, or a chain registered before it)
//   3. the first step is easy; a later step may have no prerequisites only if it
//      is easy too (it opens a new track inside the stage)
//   4. a prerequisite is never harder than the problem it unlocks
//   5. every hard problem has at least two steps of lead-up behind it
//   6. no step is in two chains, and every registered step is in READY_PROBLEM_IDS
//   7. the problem is Go with a real test, a description and at least two hints
//   8. the reference solution passes its tests
//   9. the starter code compiles and fails the tests
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import type { Problem } from '../src/renderer/src/types'
import { CHAINS, type ConceptChain } from '../src/renderer/src/data/chains'
import { LEARNING_PATH } from '../src/renderer/src/data/learningPath'
import { READY_PROBLEM_IDS } from '../src/renderer/src/data/problem_status'
import { getAllProblems } from '../src/renderer/src/data/problems'

const args = process.argv.slice(2)
const runGo = !args.includes('--no-go')
const chainFile = args.includes('--chain') ? args[args.indexOf('--chain') + 1] : null
const RANK = { easy: 0, medium: 1, hard: 2 } as const
const byId = new Map<string, Problem>(getAllProblems().map((p) => [p.id, p]))
const errors: string[] = []
const seen = new Set<string>() // steps validated so far, across chains
const depths = new Map<string, number>() // id -> longest prerequisite path behind it

function goTest(source: string, testCode: string): { ok: boolean; output: string } {
  const dir = mkdtempSync(join(tmpdir(), 'chain-check-'))
  try {
    writeFileSync(join(dir, 'go.mod'), 'module exercise\n\ngo 1.21\n')
    writeFileSync(join(dir, 'main.go'), source)
    writeFileSync(join(dir, 'main_test.go'), testCode)
    try {
      const output = execFileSync('go', ['test', './...'], { cwd: dir, encoding: 'utf8', stdio: 'pipe', timeout: 120_000 })
      return { ok: true, output }
    } catch (e: any) {
      return { ok: false, output: `${e.stdout ?? ''}${e.stderr ?? ''}` }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

function indent(text: string): string {
  return text.trim().split('\n').slice(0, 15).map((l) => `      ${l}`).join('\n')
}

function validate(chain: ConceptChain, opts: { go: boolean; requireReady: boolean }): void {
  const where = `[${chain.stageId}]`
  if (!LEARNING_PATH.some((s) => s.id === chain.stageId)) errors.push(`${where} no such stage in LEARNING_PATH`)

  chain.steps.forEach((step, index) => {
    const at = `${where} ${step.id}`
    const problem = byId.get(step.id)

    if (seen.has(step.id)) errors.push(`${at}: already used by an earlier step or chain`)
    if (!problem) {
      errors.push(`${at}: no problem with this id`)
      seen.add(step.id)
      return
    }
    if (!step.concept.trim()) errors.push(`${at}: missing concept`)
    if (index === 0) {
      if (problem.difficulty !== 'easy') errors.push(`${at}: a chain must start with an easy problem`)
    } else if (step.requires.length === 0 && problem.difficulty !== 'easy') {
      errors.push(`${at}: only an easy problem may have no prerequisites`)
    }
    if (new Set(step.requires).size !== step.requires.length) errors.push(`${at}: duplicate prerequisite`)

    let depth = 0
    for (const req of step.requires) {
      const reqProblem = byId.get(req)
      if (!reqProblem) {
        errors.push(`${at}: prerequisite ${req} does not exist`)
        continue
      }
      if (!seen.has(req)) {
        errors.push(`${at}: prerequisite ${req} is not an earlier chain step`)
        continue
      }
      if (RANK[reqProblem.difficulty] > RANK[problem.difficulty]) {
        errors.push(`${at}: prerequisite ${req} (${reqProblem.difficulty}) is harder than this ${problem.difficulty} problem`)
      }
      depth = Math.max(depth, (depths.get(req) ?? 0) + 1)
    }
    depths.set(step.id, depth)
    if (problem.difficulty === 'hard' && depth < 2) {
      errors.push(`${at}: hard problem needs at least two steps of lead-up (has ${depth})`)
    }
    if (opts.requireReady && !READY_PROBLEM_IDS.has(step.id)) errors.push(`${at}: not in READY_PROBLEM_IDS`)

    if (!/^func Test\w*\(t \*testing\.T\)/m.test(problem.testCode)) errors.push(`${at}: testCode has no Go test function`)
    if (problem.description.trim().length < 80) errors.push(`${at}: description is too short`)
    if (problem.hints.length < 2) errors.push(`${at}: needs at least two hints`)
    if (!problem.title.trim()) errors.push(`${at}: missing title`)

    if (opts.go) {
      const solved = goTest(problem.solution, problem.testCode)
      if (!solved.ok) errors.push(`${at}: solution fails its tests\n${indent(solved.output)}`)
      const starter = goTest(problem.code, problem.testCode)
      if (starter.ok) errors.push(`${at}: starter code already passes the tests`)
      else if (/\[build failed\]|\[setup failed\]/.test(starter.output)) {
        errors.push(`${at}: starter code does not compile\n${indent(starter.output)}`)
      }
      process.stdout.write(solved.ok && !starter.ok ? '.' : 'F')
    }
    seen.add(step.id)
  })
}

let checked: ConceptChain[] = CHAINS
if (chainFile) {
  // Registered chains count as "earlier" for prerequisites; only the file is tested.
  for (const chain of CHAINS) validate(chain, { go: false, requireReady: false })
  errors.length = 0
  const mod = await import(resolve(chainFile))
  const chainKey = Object.keys(mod).filter((k) => k.endsWith('_CHAIN'))
  const problemsKey = Object.keys(mod).filter((k) => k.endsWith('_PROBLEMS'))
  if (chainKey.length !== 1 || problemsKey.length !== 1) {
    console.error(`${chainFile} must export exactly one *_CHAIN and one *_PROBLEMS`)
    process.exit(1)
  }
  const chain = mod[chainKey[0]] as ConceptChain
  const own = mod[problemsKey[0]] as Problem[]
  const ownIds = new Set<string>()
  for (const p of own) {
    if (ownIds.has(p.id)) errors.push(`[${chain.stageId}] ${p.id}: defined twice in the file`)
    ownIds.add(p.id)
    byId.set(p.id, p) // the chain's version replaces an older problem with the same id
  }
  for (const p of own) {
    if (!chain.steps.some((s) => s.id === p.id)) errors.push(`[${chain.stageId}] ${p.id}: problem is not a chain step`)
  }
  validate(chain, { go: runGo, requireReady: false })
  checked = [chain]
} else {
  for (const chain of CHAINS) validate(chain, { go: runGo, requireReady: true })
}
if (runGo) process.stdout.write('\n')

const total = checked.reduce((n, c) => n + c.steps.length, 0)
if (errors.length > 0) {
  console.error(`${errors.length} problem(s) in ${checked.length} chain(s), ${total} steps:\n`)
  for (const e of errors) console.error(`  ✗ ${e}`)
  process.exit(1)
}
console.log(`✓ ${checked.length} chain(s), ${total} steps: structure valid${runGo ? ', solutions pass, starters compile and fail' : ''}`)
