// Saves all progress to a file and restores it, to move between browsers.
import * as store from './store'

const FORMAT = 'go-dojo-backup'
const VERSION = 1

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const isMapOf = (v: unknown, type: 'string' | 'boolean') => isObject(v) && Object.values(v).every((x) => typeof x === type)
const isOptionalMapOf = (v: unknown, type: 'string' | 'boolean') => v === undefined || isMapOf(v, type)

const isProgress = (v: unknown): boolean =>
  isObject(v) &&
  isMapOf(v.completed, 'boolean') &&
  isOptionalMapOf(v.bookmarks, 'boolean') &&
  isOptionalMapOf(v.drafts, 'string') &&
  isOptionalMapOf(v.submitted, 'string') &&
  isOptionalMapOf(v.userCode, 'string')

const isWorkspace = (v: unknown): boolean => isObject(v) && typeof v.goMod === 'string' && isMapOf(v.files, 'string')

/**
 * Turns a backup into store entries. Also accepts the desktop app's
 * ~/.go-dojo-progress.json, which is the bare progress object.
 */
function parseBackup(text: string): Record<string, unknown> {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    data = null
  }
  if (isObject(data) && data.format === FORMAT && data.version !== VERSION) {
    throw new Error('This file comes from a newer version of Go Dojo. Reload the page and try again.')
  }
  const entries = isObject(data) && data.format === FORMAT ? data.entries : { progress: data }
  const valid =
    isObject(entries) &&
    isProgress(entries.progress) &&
    Object.entries(entries).every(([key, v]) => key === 'progress' || (key.startsWith('workspace:') && isWorkspace(v)))
  if (!valid) throw new Error('This is not a Go Dojo progress file.')
  return entries as Record<string, unknown>
}

export async function exportProgress(): Promise<void> {
  const entries = { progress: { completed: {} }, ...(await store.entries()) }
  const url = URL.createObjectURL(
    new Blob([JSON.stringify({ format: FORMAT, version: VERSION, entries })], { type: 'application/json' })
  )
  const link = document.createElement('a')
  link.href = url
  link.download = `go-dojo-progress-${new Date().toISOString().slice(0, 10)}.json`
  link.click()
  // Safari reads the URL after click() returns.
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

export async function importProgress(file: File): Promise<void> {
  const entries = parseBackup(await file.text())
  if (!window.confirm('Replace the progress in this browser with this file?')) return
  await store.putAll(entries)
  location.reload()
}
