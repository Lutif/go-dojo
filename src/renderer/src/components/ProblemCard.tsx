import React from 'react'
import { Problem, ProblemStatus } from '../types'

interface Props {
  problem: Problem
  status: ProblemStatus
  onSelect: (problem: Problem) => void
}

export default function ProblemCard({ problem, status, onSelect }: Props) {
  const difficultyColors = {
    easy: { bg: 'bg-green-900/40', text: 'text-green-400', label: 'Easy' },
    medium: { bg: 'bg-yellow-900/40', text: 'text-yellow-400', label: 'Medium' },
    hard: { bg: 'bg-red-900/40', text: 'text-red-400', label: 'Hard' },
  }

  const statusConfig = {
    easy: difficultyColors.easy,
    medium: difficultyColors.medium,
    hard: difficultyColors.hard,
  }

  const color = statusConfig[problem.difficulty]
  const isLocked = status === 'locked'
  const isSolved = status === 'solved'

  return (
    <button
      onClick={() => !isLocked && onSelect(problem)}
      disabled={isLocked}
      className={`w-full text-left p-4 rounded-lg border-2 transition-all group ${
        isLocked
          ? 'border-go-border/20 bg-go-surface/30 cursor-not-allowed opacity-60'
          : isSolved
          ? `border-go-success/40 bg-go-success/8 hover:bg-go-success/12 hover:border-go-success/60`
          : `border-go-border/40 bg-go-surface2/40 hover:bg-go-surface2/60 hover:border-go-border/80`
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-bold text-go-text group-hover:text-go-blue transition-colors">
              {problem.title}
            </h3>
            {isSolved && <span className="text-xs text-go-success">✓</span>}
          </div>
          <p className="text-[11px] text-go-muted/70 truncate">{problem.category}</p>
        </div>
        <div className={`px-2 py-1 rounded text-[10px] font-semibold ${color.bg} ${color.text}`}>
          {color.label}
        </div>
      </div>

      {problem.totalAttempts > 0 && (
        <div className="flex items-center gap-3 text-[11px] text-go-muted/60 mb-2">
          <span className="flex items-center gap-1">
            <span className="text-go-muted/40">👥</span>
            {problem.acceptanceRate}%
          </span>
          <span className="flex items-center gap-1">
            <span className="text-go-muted/40">⚡</span>
            {problem.totalAttempts} attempts
          </span>
        </div>
      )}

      <div className="flex flex-wrap gap-1">
        {problem.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-full bg-go-blue/15 text-go-blue/80 text-[10px] font-medium"
          >
            {tag}
          </span>
        ))}
        {problem.tags.length > 3 && (
          <span className="px-2 py-0.5 text-[10px] text-go-muted/50">+{problem.tags.length - 3}</span>
        )}
      </div>

      {isLocked && (
        <div className="mt-2 text-[10px] text-go-muted/50 flex items-center gap-1">
          <span>🔒</span>
          Complete prerequisites to unlock
        </div>
      )}
    </button>
  )
}
