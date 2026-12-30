import type { PlatformApi, WorkspaceState } from '../renderer/src/types'
import * as store from './store'
import { exportProgress, importProgress } from './backup'
import { showDownload } from './download-status'
import { GoToolchain } from './toolchain'

const DEFAULT_GO_MOD = 'module exercise\n\ngo 1.21\n'

interface StoredWorkspace {
  goMod: string
  files: Record<string, string>
}

const workspaceKey = (id: string) => `workspace:${id}`
const isTestFile = (name: string) => name.endsWith('_test.go')

function toState(workspaceId: string, ws: StoredWorkspace): WorkspaceState {
  return {
    workspaceId,
    projectDir: '',
    files: Object.keys(ws.files)
      .sort()
      .map((name) => ({ name, content: ws.files[name], isReadOnly: isTestFile(name) })),
    goMod: ws.goMod
  }
}

async function loadWorkspace(id: string): Promise<StoredWorkspace> {
  const ws = await store.get<StoredWorkspace>(workspaceKey(id))
  if (!ws) throw new Error(`Workspace not found: ${id}`)
  return ws
}

async function changeWorkspace(id: string, change: (files: Record<string, string>) => void): Promise<WorkspaceState> {
  const next = await store.update<StoredWorkspace>(workspaceKey(id), (ws) => {
    if (!ws) throw new Error(`Workspace not found: ${id}`)
    change(ws.files)
    return ws
  })
  return toState(id, next)
}

function checkNewName(files: Record<string, string>, name: string): void {
  if (!name.endsWith('.go')) throw new Error('Only .go files are allowed')
  if (isTestFile(name)) throw new Error('Test files are managed by the project')
  if (name.includes('/')) throw new Error('Folders are not supported')
  if (name in files) throw new Error(`File already exists: ${name}`)
}

const sourceFiles = (files: Record<string, string>) =>
  Object.entries(files).map(([name, content]) => ({ name, content }))

export function createWebApi(): PlatformApi {
  const go = new GoToolchain(new URL('./go/', document.baseURI).href, showDownload)

  // Ask the browser not to evict progress when it runs low on disk space.
  void navigator.storage?.persist?.()

  return {
    platform: 'web',

    runExercise: (code, testCode, goMod) =>
      go.test({
        goMod: goMod || DEFAULT_GO_MOD,
        files: [{ name: 'exercise.go', content: code }, { name: 'exercise_test.go', content: testCode }],
        timeoutSeconds: 10
      }),

    runMultiFileExercise: (files, testFiles, goMod) =>
      go.test({ goMod: goMod || DEFAULT_GO_MOD, files: [...files, ...testFiles], timeoutSeconds: 30 }),

    checkGo: async () => {
      // Start downloading Go now, without holding up the UI.
      void go.warmUp().catch(() => {})
      return { installed: true, version: 'go (in your browser)' }
    },

    loadProgress: async () => (await store.get<Record<string, any>>('progress')) ?? {},

    saveProgress: async (data) => {
      await store.update('progress', () => data)
      return true
    },

    backup: { export: exportProgress, import: importProgress },

    workspace: {
      init: async (id, scaffold) =>
        toState(id, await store.update<StoredWorkspace>(workspaceKey(id), (existing) => {
          const ws = existing ?? {
            goMod: scaffold.goMod,
            files: Object.fromEntries(scaffold.files.map((f) => [f.name, f.content]))
          }
          for (const name of Object.keys(ws.files)) if (isTestFile(name)) delete ws.files[name]
          for (const f of scaffold.testFiles) ws.files[f.name] = f.content
          return ws
        })),

      load: async (id) => {
        const ws = await store.get<StoredWorkspace>(workspaceKey(id))
        return ws ? toState(id, ws) : null
      },

      readFile: async (id, name) => {
        const content = (await loadWorkspace(id)).files[name]
        if (content === undefined) throw new Error(`File not found: ${name}`)
        return content
      },

      writeFile: async (id, name, content) => {
        if (isTestFile(name)) throw new Error('Cannot write to test files')
        await changeWorkspace(id, (files) => { files[name] = content })
      },

      createFile: (id, name) =>
        changeWorkspace(id, (files) => {
          checkNewName(files, name)
          files[name] = 'package main\n'
        }),

      deleteFile: (id, name) =>
        changeWorkspace(id, (files) => {
          if (isTestFile(name)) throw new Error('Cannot delete test files')
          delete files[name]
        }),

      renameFile: (id, oldName, newName) =>
        changeWorkspace(id, (files) => {
          if (isTestFile(oldName)) throw new Error('Cannot rename test files')
          if (!(oldName in files)) throw new Error(`File not found: ${oldName}`)
          checkNewName(files, newName)
          files[newName] = files[oldName]
          delete files[oldName]
        }),

      runTests: async (id, testPattern) => {
        const ws = await loadWorkspace(id)
        // Most projects pass a file name such as "step01_test.go" here. As a -run
        // pattern that matches no test, and the run would "pass" without testing
        // anything. The workspace holds only the current step's tests: run them all.
        const runPattern = testPattern && !isTestFile(testPattern) ? testPattern : undefined
        const result = await go.test({ goMod: ws.goMod, files: sourceFiles(ws.files), timeoutSeconds: 30, runPattern })
        return { ...result, stepTestFile: testPattern || undefined }
      },

      runBuild: async (id) => {
        const ws = await loadWorkspace(id)
        return go.build(ws.goMod, sourceFiles(ws.files))
      },

      openInFinder: async () => {}
    }
  }
}
