import { Exercise, Category, WorkspaceProject } from '../types'

import { exercises as basicsExercises } from './basics'
import { exercises as typeSystemExercises } from './type-system'
import { exercises as errorHandlingExercises } from './error-handling'
import { exercises as concurrencyExercises } from './concurrency'
import { exercises as stdlibExercises, coreExercises } from './stdlib'
import { exercises as patternsExercises } from './patterns'
import { exercises as internalsExercises } from './internals'
import { exercises as networkingExercises } from './networking'
import { exercises as dataStorageExercises } from './data-storage'
import { exercises as projectsExercises } from './projects'
import { workspaceProjects } from './projects/workspaceProjects'
import { REQUIRES } from '../data/dependencies'

const allExercises: Exercise[] = [
  ...basicsExercises,
  ...coreExercises,
  ...typeSystemExercises,
  ...errorHandlingExercises,
  ...concurrencyExercises,
  ...stdlibExercises,
  ...patternsExercises,
  ...internalsExercises,
  ...networkingExercises,
  ...dataStorageExercises,
  ...projectsExercises,
]

export function getAllExercises(): Exercise[] {
  return allExercises
}

export function getCategories(): { name: Category; count: number }[] {
  const cats: Category[] = [
    'Basics',
    'Type System',
    'Error Handling',
    'Concurrency',
    'Standard Library',
    'Patterns',
    'Internals',
    'Networking',
    'Data & Storage',
    'Projects',
  ]
  return cats.map((name) => ({
    name,
    count: allExercises.filter((e) => e.category === name).length,
  }))
}

export function getExerciseById(id: string): Exercise | undefined {
  return allExercises.find((e) => e.id === id)
}

// Workspace files hold the order of steps within a project; REQUIRES adds the
// exercises a learner must finish first.
const gatedProjects: WorkspaceProject[] = workspaceProjects.map((project) => ({
  ...project,
  steps: project.steps.map((step) => ({
    ...step,
    requires: [...step.requires, ...(REQUIRES[step.id] ?? [])],
  })),
}))

export function getAllWorkspaceProjects(): WorkspaceProject[] {
  return gatedProjects
}

export function getWorkspaceProject(projectId: string): WorkspaceProject | undefined {
  return gatedProjects.find((p) => p.projectId === projectId)
}
