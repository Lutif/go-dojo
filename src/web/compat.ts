// Dev-only page (npm run dev:web, then /compat.html): runs every solution
// against its tests in the browser and lists the ones that fail.
// ?workers=N sets the parallelism, ?only=text filters by exercise ID.
import { getAllExercises, getAllWorkspaceProjects } from '../renderer/src/exercises'
import { GoToolchain } from './toolchain'

const params = new URLSearchParams(location.search)
const only = params.get('only') ?? ''
const log = document.getElementById('log')!

const jobs = [
  ...getAllExercises().map((e) => ({
    id: e.id,
    goMod: e.goMod || 'module exercise\n\ngo 1.21\n',
    timeoutSeconds: 10,
    files: [{ name: 'exercise.go', content: e.solution }, { name: 'exercise_test.go', content: e.testCode }]
  })),
  ...getAllWorkspaceProjects().flatMap((p) =>
    p.steps.map((s) => ({
      id: s.id,
      goMod: p.workspaceScaffold.goMod,
      timeoutSeconds: 30,
      files: [{ name: 'main.go', content: s.solution }, ...s.testFiles]
    }))
  )
].filter((j) => j.id.includes(only))

interface Result {
  pass: boolean
  ms: number
  timings: Record<string, number>
  output: string
}

const results: Record<string, Result> = {}
Object.assign(window, { results, done: false })

let next = 0
async function work(): Promise<void> {
  const go = new GoToolchain(new URL('./go/', document.baseURI).href)
  await go.warmUp()
  while (next < jobs.length) {
    const { id, ...job } = jobs[next++]
    const start = performance.now()
    const res = await go.test(job)
    results[id] = { pass: res.passed, ms: Math.round(performance.now() - start), timings: { ...go.lastTimings }, output: res.output }
    log.textContent = `${Object.keys(results).length}/${jobs.length}`
  }
}

await Promise.all(Array.from({ length: Number(params.get('workers')) || 4 }, work))
const failed = jobs.filter((j) => !results[j.id].pass)
log.textContent = [`${jobs.length - failed.length}/${jobs.length} pass`, ...failed.map((j) => `FAIL ${j.id}`)].join('\n')
Object.assign(window, { done: true })
