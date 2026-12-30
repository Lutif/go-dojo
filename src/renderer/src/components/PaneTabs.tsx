import React from 'react'

export type Pane = 'guide' | 'code'

const PANES: { id: Pane; label: string }[] = [
  { id: 'guide', label: 'Guide & output' },
  { id: 'code', label: 'Code' },
]

/** Switches between the two panes on screens too narrow to show both. */
export default function PaneTabs({ pane, onSelect }: { pane: Pane; onSelect: (pane: Pane) => void }) {
  return (
    <div className="flex shrink-0 border-b border-go-border bg-go-darker text-sm">
      {PANES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => onSelect(id)}
          aria-pressed={pane === id}
          className={`flex-1 py-2.5 border-b-2 transition-colors ${
            pane === id ? 'border-go-blue text-go-text' : 'border-transparent text-go-muted'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
