import React, { useRef, useState } from 'react'
import type { ProgressBackup } from '../types'

const BUTTON =
  'px-3 py-1.5 bg-go-surface hover:bg-go-surface2 border border-go-border rounded-md hover:text-go-text transition-all'

export default function BackupFooter({ backup }: { backup: ProgressBackup }) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')

  const run = (action: Promise<void>) => {
    setError('')
    action.catch((err: Error) => setError(err.message))
  }

  return (
    <footer className="border-t border-go-border/60 pt-4 text-xs text-go-muted">
      <div className="flex flex-wrap items-center gap-3">
        <span>Your progress is saved in this browser only.</span>
        <button type="button" className={BUTTON} onClick={() => run(backup.export())}>
          Export progress
        </button>
        <button type="button" className={BUTTON} onClick={() => fileInput.current?.click()}>
          Import progress
        </button>
        <input
          ref={fileInput}
          type="file"
          accept=".json,application/json"
          aria-label="Progress file"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            e.target.value = '' // so the same file can be picked again
            if (file) run(backup.import(file))
          }}
        />
        <a href="licenses.txt" target="_blank" rel="noreferrer" className="hover:text-go-text underline md:ml-auto">
          Licenses
        </a>
      </div>
      {error && <p role="alert" className="mt-2 text-go-error">{error}</p>}
    </footer>
  )
}
