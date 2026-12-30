export type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'expert'
export type ProblemDifficulty = 'easy' | 'medium' | 'hard'

export type Category =
  | 'Basics'
  | 'Type System'
  | 'Error Handling'
  | 'Concurrency'
  | 'Standard Library'
  | 'Patterns'
  | 'Internals'
  | 'Networking'
  | 'Data & Storage'
  | 'Projects'
  | 'Monkey Interpreter'

export type ProblemCategory =
  | 'Arrays'
  | 'Strings'
  | 'Hash Map'
  | 'Hashing'
  | 'Sorting'
  | 'Recursion'
  | 'Dynamic Programming'
  | 'Graphs'
  | 'Trees'
  | 'Stacks & Queues'
  | 'Stacks'
  | 'Greedy'
  | 'Intervals & Ranges'
  | 'Two Pointers'
  | 'Linked Lists'
  | 'Binary Search'
  | 'Trie'
  | 'Segment Trees'
  | 'FINAL/ADVANCED'
  | 'Advanced'
  | 'Bit Manipulation'
  | 'Combinatorics'
  | 'Database'
  | 'Heap'
  | 'MATRIX & GRID'
  | 'Math'
  | 'Miscellaneous'
  | 'Mock Interview'
  | 'Sliding Window'
  | 'String Algorithms'
  | 'Concurrency'
  | 'Binary Indexed Tree'
  | 'Geometry'
  | 'Streaming'
  | 'Union Find'
  | 'System Design'

export type ExerciseStatus = 'locked' | 'available' | 'completed'
export type ProblemStatus = 'locked' | 'available' | 'solved' | 'attempted'

export interface Exercise {
  id: string
  title: string
  category: Category
  subcategory: string
  difficulty: Difficulty
  order: number
  description: string
  code: string
  testCode: string
  solution: string
  hints: string[]
  goMod?: string
  // Progressive project steps
  projectId?: string    // groups steps under one project
  projectTitle?: string // display name for the project group
  step?: number         // 1-indexed step within project
  totalSteps?: number   // how many steps in this project
  // Dependency graph
  requires?: string[]   // exercise IDs that must be completed first
  prereqHints?: Array<{ text: string; exerciseId: string; exerciseTitle: string }>
  // Workspace mode (multi-file projects)
  workspaceId?: string
  workspaceTestFile?: string
  testRunPattern?: string
  workspaceScaffold?: WorkspaceScaffold
}

export interface Problem {
  id: string
  title: string
  category: ProblemCategory
  difficulty: ProblemDifficulty
  order: number
  description: string
  code: string
  testCode: string
  solution: string
  hints: string[]
  goMod?: string
  acceptanceRate: number
  totalAttempts: number
  tags: string[]
  // Dependency chain
  requires?: string[] // problem IDs that should be solved first
  relatedProblems?: string[] // similar problems to try next
}

export function isWorkspaceExercise(exercise: Exercise): boolean {
  return !!exercise.workspaceId
}

export interface ProjectStep {
  id: string
  title: string
  description: string
  difficulty: Difficulty
  testFiles: { name: string; content: string }[]
  testRunPattern?: string
  hints: string[]
  solution: string
  requires: string[]
}

export interface WorkspaceProject {
  projectId: string
  title: string
  category: Category
  subcategory: string
  order: number
  difficulty: Difficulty
  workspaceScaffold: WorkspaceScaffold
  steps: ProjectStep[]
}

export interface RunResult {
  passed: boolean
  output: string
  error: string | null
}

export interface WorkspaceFile {
  name: string
  content: string
  isReadOnly: boolean
}

export interface WorkspaceState {
  workspaceId: string
  projectDir: string
  files: WorkspaceFile[]
  goMod: string
}

export interface WorkspaceRunResult {
  passed: boolean
  output: string
  error: string | null
  stepTestFile?: string
}

export interface WorkspaceScaffold {
  goMod: string
  files: { name: string; content: string }[]
  testFiles: { name: string; content: string }[]
}

/** Persisted layout: exercise panel, output strip, sidebar */
export interface ExerciseUi {
  leftColumnCollapsed?: boolean
  outputCollapsed?: boolean
  sidebarCollapsed?: boolean
}

export interface ProgressData {
  completed: Record<string, boolean>
  /** Work in progress (autosaved; may not pass tests yet) */
  drafts?: Record<string, string>
  /** Code that passed all tests (submitted solution) */
  submitted?: Record<string, string>
  /**
   * @deprecated Legacy field; merged into `drafts` on load if present
   */
  userCode?: Record<string, string>
  /** Exercise IDs the user marked to revisit */
  bookmarks?: Record<string, boolean>
  exerciseUi?: ExerciseUi
}

/** Moves progress in and out of the browser as a file. */
export interface ProgressBackup {
  export: () => Promise<void>
  /** Asks first, then replaces the progress and reloads the page */
  import: (file: File) => Promise<void>
}

/**
 * Everything the renderer needs from its host. The desktop app implements it in
 * src/preload over IPC, the web app in src/web/api.ts.
 */
export interface PlatformApi {
  platform: 'desktop' | 'web'
  runExercise: (code: string, testCode: string, goMod?: string) => Promise<RunResult>
  runMultiFileExercise: (
    files: { name: string; content: string }[],
    testFiles: { name: string; content: string }[],
    goMod?: string
  ) => Promise<RunResult>
  checkGo: () => Promise<{ installed: boolean; version: string | null }>
  loadProgress: () => Promise<Record<string, any>>
  saveProgress: (data: Record<string, any>) => Promise<boolean>
  /** Web only: the desktop app keeps its progress in a file already */
  backup?: ProgressBackup
  workspace: {
    init: (workspaceId: string, scaffold: WorkspaceScaffold) => Promise<WorkspaceState>
    load: (workspaceId: string) => Promise<WorkspaceState | null>
    readFile: (workspaceId: string, fileName: string) => Promise<string>
    writeFile: (workspaceId: string, fileName: string, content: string) => Promise<void>
    createFile: (workspaceId: string, fileName: string) => Promise<WorkspaceState>
    deleteFile: (workspaceId: string, fileName: string) => Promise<WorkspaceState>
    renameFile: (workspaceId: string, oldName: string, newName: string) => Promise<WorkspaceState>
    runTests: (workspaceId: string, testPattern?: string) => Promise<WorkspaceRunResult>
    runBuild: (workspaceId: string) => Promise<WorkspaceRunResult>
    openInFinder: (workspaceId: string) => Promise<void>
  }
}

declare global {
  interface Window {
    api: PlatformApi
  }
}
