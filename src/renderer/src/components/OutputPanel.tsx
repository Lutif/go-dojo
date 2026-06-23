import React from 'react'
import { RunResult } from '../types'

interface Props {
  output: RunResult | null
  running: boolean
  collapsed?: boolean
  onToggleCollapse?: () => void
}

export default function OutputPanel({ output, running, collapsed = false, onToggleCollapse }: Props) {
  return (
    <div
      className={`flex flex-col border-t border-go-border/60 min-h-0 ${
        collapsed ? 'shrink-0' : 'flex-1'
      }`}
    >
      <div className="h-9 flex items-center justify-between gap-2 px-3 bg-go-surface/20 text-xs text-go-muted shrink-0 border-b border-go-border/30">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-go-text/80 tracking-wide">Output</span>
          {output && (
            <span
              className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase ${
                output.passed
                  ? 'bg-go-success/15 text-go-success border border-go-success/20'
                  : 'bg-go-error/15 text-go-error border border-go-error/20'
              }`}
            >
              {output.passed ? 'Passed' : 'Failed'}
            </span>
          )}
        </div>
        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="shrink-0 px-2 py-0.5 rounded-md text-[10px] text-go-muted/60 hover:text-go-text hover:bg-go-surface2/40 transition-all"
            title={collapsed ? 'Show test output' : 'Hide output'}
          >
            {collapsed ? '▼ Show' : '▲ Hide'}
          </button>
        )}
      </div>
      {!collapsed && (
      <div className="flex-1 min-h-0 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
        {running ? (
          <div className="flex items-center gap-2.5 text-go-muted animate-pulse">
            <span className="inline-block w-2 h-2 bg-go-blue rounded-full animate-bounce" />
            Running tests...
          </div>
        ) : output ? (
          <div className="animate-fade-in">
            {output.passed && (
              <div className="relative mb-3 p-3 bg-go-success/12 border-2 border-go-success/40 rounded-lg animate-pulse-success overflow-hidden">
                <div className="absolute inset-0 opacity-0 animate-success-shimmer bg-gradient-to-r from-transparent via-go-success/10 to-transparent" style={{ backgroundSize: '200% 100%' }} />
                <div className="relative">
                  <div className="text-go-success font-semibold text-sm mb-0.5 flex items-center gap-2">
                    <span className="inline-block animate-bounce">✨</span>
                    All tests passed!
                    <span className="inline-block animate-bounce" style={{ animationDelay: '0.1s' }}>✨</span>
                  </div>
                  <div className="text-go-success/70 text-[11px]">
                    Great work! Move on to the next exercise.
                  </div>
                </div>
              </div>
            )}
            {output.error && !output.output && (
              <div className="mb-3 p-3 bg-go-error/8 border border-go-error/20 rounded-lg">
                <div className="text-go-error font-semibold text-sm mb-1">Error</div>
                <pre className="text-go-error/70 whitespace-pre-wrap break-all text-[11px]">{output.error}</pre>
              </div>
            )}
            {output.output && (
              <pre className={`whitespace-pre-wrap break-all ${
                output.passed ? 'text-go-text/80' : 'text-go-error/80'
              }`}>
                {formatOutput(output.output)}
              </pre>
            )}
          </div>
        ) : (
          <div className="text-go-muted/30 text-center mt-8 animate-fade-in">
            <div className="text-2xl mb-2 opacity-60">&#9654;</div>
            <div className="text-[11px]">
              Press <kbd>Cmd+Enter</kbd> to run tests
            </div>
          </div>
        )}
      </div>
      )}
    </div>
  )
}

function formatOutput(output: string): React.ReactNode {
  const lines = output.split('\n')
  return lines.map((line, i) => {
    let className = ''
    if (line.startsWith('--- PASS')) className = 'text-go-success font-semibold'
    else if (line.startsWith('--- FAIL')) className = 'text-go-error font-semibold'
    else if (line.startsWith('PASS')) className = 'text-go-success font-bold'
    else if (line.startsWith('FAIL')) className = 'text-go-error font-bold'
    else if (line.startsWith('=== RUN')) className = 'text-go-blue/70'
    else if (line.includes('PASS:')) className = 'text-go-success/80'
    else if (line.includes('FAIL:') || line.includes('Error')) className = 'text-go-error/80'

    return (
      <div key={i} className={className}>
        {line}
      </div>
    )
  })
}
