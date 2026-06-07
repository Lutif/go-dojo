import * as fs from 'fs'
import * as path from 'path'

const exercisesDir = path.resolve(__dirname, '../src/renderer/src/exercises')
const iosExercisesDir = path.resolve(__dirname, '../../go-dojo-ios/GoDojo/Exercises')

interface Exercise {
  id: string
  title: string
  category: string
  subcategory: string
  difficulty: string
  order: number
  description: string
  code: string
  testCode: string
  solution: string
  hints: string[]
  goMod?: string
  projectId?: string
  workspaceId?: string
}

const categories = [
  { dir: 'basics', swiftFile: 'BasicExercises.swift', varName: 'basicExercises' },
  { dir: 'type-system', swiftFile: 'TypeSystemExercises.swift', varName: 'typeSystemExercises' },
  { dir: 'error-handling', swiftFile: 'ErrorHandlingExercises.swift', varName: 'errorHandlingExercises' },
  { dir: 'concurrency', swiftFile: 'ConcurrencyExercises.swift', varName: 'concurrencyExercises' },
  { dir: 'stdlib', swiftFile: 'StdlibExercises.swift', varName: 'stdlibExercises' },
  { dir: 'patterns', swiftFile: 'PatternsExercises.swift', varName: 'patternsExercises' },
  { dir: 'internals', swiftFile: 'InternalsExercises.swift', varName: 'internalsExercises' },
  { dir: 'networking', swiftFile: 'NetworkingExercises.swift', varName: 'networkingExercises' },
  { dir: 'data-storage', swiftFile: 'DataStorageExercises.swift', varName: 'dataStorageExercises' },
]

function escapeSwiftString(s: string): string {
  return s
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\t/g, '\\t')
    .replace(/\n/g, '\\n')
}

function escapeSwiftMultiline(s: string): string {
  return s
    .replace(/\\/g, '\\\\')
    .replace(/"""/g, '""\\"')
}

function dedent(s: string): string {
  const lines = s.split('\n')
  const nonEmpty = lines.filter(l => l.trim().length > 0)
  if (nonEmpty.length === 0) return s
  const minIndent = Math.min(...nonEmpty.map(l => l.match(/^(\s*)/)![1].length))
  return lines.map(l => l.slice(minIndent)).join('\n')
}

function formatMultiline(s: string, baseIndent: string): string {
  let content = s.replace(/^\n+/, '').replace(/\s+$/, '')
  content = dedent(content)
  content = escapeSwiftMultiline(content)
  const lines = content.split('\n')
  return lines.map(l => baseIndent + l).join('\n')
}

function exerciseToSwift(ex: Exercise, indent: string = '    '): string {
  const difficulty = `.${ex.difficulty}`

  const hintsStr = ex.hints
    .map(h => `${indent}    "${escapeSwiftString(h)}"`)
    .join(',\n')

  const ml = (s: string) => formatMultiline(s, indent + '    ')

  return `${indent}Exercise(
${indent}    id: "${escapeSwiftString(ex.id)}",
${indent}    title: "${escapeSwiftString(ex.title)}",
${indent}    category: "${escapeSwiftString(ex.category)}",
${indent}    subcategory: "${escapeSwiftString(ex.subcategory)}",
${indent}    difficulty: ${difficulty},
${indent}    order: ${ex.order},
${indent}    description: """
${ml(ex.description)}
${indent}    """,
${indent}    starterCode: """
${ml(ex.code)}
${indent}    """,
${indent}    testCode: """
${ml(ex.testCode)}
${indent}    """,
${indent}    solution: """
${ml(ex.solution)}
${indent}    """,
${indent}    hints: [
${hintsStr}
${indent}    ]
${indent})`
}

function generateSwiftFile(varName: string, exercises: Exercise[]): string {
  const exerciseBlocks = exercises.map(ex => exerciseToSwift(ex)).join(',\n\n')

  return `import Foundation

let ${varName}: [Exercise] = [
${exerciseBlocks}
]
`
}

async function loadCategory(dir: string): Promise<Exercise[]> {
  const indexPath = path.join(exercisesDir, dir, 'index.ts')
  const mod = await import(indexPath)
  const exercises: Exercise[] = mod.exercises || []
  // Filter out workspace/project exercises that don't have simple code fields
  return exercises.filter(ex => !ex.workspaceId && ex.code)
}

async function main() {
  fs.mkdirSync(iosExercisesDir, { recursive: true })

  let totalCount = 0
  const allVarNames: string[] = []

  for (const cat of categories) {
    try {
      const exercises = await loadCategory(cat.dir)
      if (exercises.length === 0) {
        console.log(`  [skip] ${cat.dir}: no exercises`)
        continue
      }

      const swift = generateSwiftFile(cat.varName, exercises)
      const outPath = path.join(iosExercisesDir, cat.swiftFile)
      fs.writeFileSync(outPath, swift, 'utf-8')
      console.log(`  [done] ${cat.swiftFile}: ${exercises.length} exercises`)
      totalCount += exercises.length
      allVarNames.push(cat.varName)
    } catch (err) {
      console.error(`  [error] ${cat.dir}:`, (err as Error).message)
    }
  }

  // Generate AllExercises.swift that combines everything
  const allExercisesSwift = `import Foundation

let allExercises: [Exercise] = ${allVarNames.map(v => v).join('\n    + ')}
`
  const allPath = path.join(iosExercisesDir, 'AllExercises.swift')
  fs.writeFileSync(allPath, allExercisesSwift, 'utf-8')

  console.log(`\nTotal: ${totalCount} exercises ported to ${iosExercisesDir}`)
  console.log(`Generated: ${allVarNames.length} category files + AllExercises.swift`)
}

main().catch(console.error)
