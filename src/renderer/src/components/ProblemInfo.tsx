import React from 'react'
import { Problem } from '../types'

interface Props {
  problem: Problem
  completed: Record<string, boolean>
  showHints: boolean
  hintIndex: number
  showSolution: boolean
  onNextHint: () => void
}

const DIFFICULTY_COLORS: Record<string, string> = {
  easy: 'bg-green-900/40 text-green-400',
  medium: 'bg-yellow-900/40 text-yellow-400',
  hard: 'bg-red-900/40 text-red-400',
}

const CATEGORY_COLORS: Record<string, string> = {
  'Arrays': 'bg-go-blue/15 text-go-blue',
  'Strings': 'bg-purple-500/15 text-purple-400',
  'Hash Map': 'bg-go-cyan/15 text-go-cyan',
  'Sorting': 'bg-yellow-500/15 text-yellow-400',
  'Recursion': 'bg-orange-500/15 text-orange-400',
  'Dynamic Programming': 'bg-red-500/15 text-red-400',
  'Graphs': 'bg-green-500/15 text-green-400',
  'Trees': 'bg-emerald-500/15 text-emerald-400',
  'Stacks & Queues': 'bg-pink-500/15 text-pink-400',
  'Greedy': 'bg-indigo-500/15 text-indigo-400',
}

export default function ProblemInfo({
  problem, completed, showHints, hintIndex, showSolution, onNextHint,
}: Props) {
  const isSolved = !!completed[problem.id]

  return (
    <div className="flex-1 min-h-0 overflow-y-auto">
      <div className="p-4 space-y-3">
        {/* Tags */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-md ${CATEGORY_COLORS[problem.category] || 'bg-go-surface2/40 text-go-muted'}`}>
            {problem.category}
          </span>
          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${DIFFICULTY_COLORS[problem.difficulty]}`}>
            {problem.difficulty.charAt(0).toUpperCase() + problem.difficulty.slice(1)}
          </span>
          {isSolved && (
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-go-success/15 text-go-success">
              ✓ Solved
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="text-lg font-bold text-go-text leading-tight tracking-tight">
          {problem.title}
        </h1>

        {/* Stats */}
        {problem.totalAttempts > 0 && (
          <div className="flex items-center gap-4 text-[11px] text-go-muted/60">
            <span>{problem.acceptanceRate}% acceptance</span>
            <span>{problem.totalAttempts.toLocaleString()} attempts</span>
          </div>
        )}

        {/* Problem tags */}
        <div className="flex flex-wrap gap-1">
          {problem.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full bg-go-blue/10 text-go-blue/70 text-[10px] font-medium border border-go-blue/15"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Description */}
        <div
          className="exercise-description text-sm text-go-text/75"
          dangerouslySetInnerHTML={{ __html: formatDescription(problem.description) }}
        />

        {/* Hints */}
        {showHints && problem.hints.length > 0 && (
          <div className="p-3 bg-go-warning/8 border border-go-warning/15 rounded-lg animate-fade-in">
            <div className="flex items-center justify-between mb-2">
              <span className="text-go-warning font-semibold text-sm">
                Hint {hintIndex + 1}/{problem.hints.length}
              </span>
              {hintIndex < problem.hints.length - 1 && (
                <button
                  onClick={onNextHint}
                  className="text-[11px] text-go-warning/80 hover:text-go-warning transition-colors"
                >
                  Next hint &rarr;
                </button>
              )}
            </div>
            <div className="text-sm text-go-text/75 leading-relaxed">
              {problem.hints[hintIndex]}
            </div>
          </div>
        )}

        {/* Solution */}
        {showSolution && (
          <div className="p-3 bg-go-blue/8 border border-go-blue/15 rounded-lg animate-fade-in">
            <div className="text-go-blue font-semibold text-sm mb-2">Solution</div>
            <pre className="text-[11px] text-go-text/85 font-mono whitespace-pre-wrap overflow-x-auto bg-go-darker/60 p-3 rounded-lg border border-go-border/20">
              {problem.solution}
            </pre>
          </div>
        )}

        {/* Related problems */}
        {problem.relatedProblems && problem.relatedProblems.length > 0 && (
          <div className="p-3 bg-go-surface2/30 border border-go-border/30 rounded-lg">
            <div className="text-[10px] font-semibold text-go-muted/60 uppercase tracking-widest mb-2">
              Related Problems
            </div>
            <div className="flex flex-wrap gap-1">
              {problem.relatedProblems.map((id) => (
                <span key={id} className="text-[11px] text-go-muted/60 px-2 py-0.5 bg-go-surface/40 rounded">
                  {id}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function formatDescription(desc: string): string {
  let html = desc
    .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>')

  html = html.replace(/(<li>.*?<\/li>)+/g, '<ul>$&</ul>')
  return `<p>${html}</p>`
}
