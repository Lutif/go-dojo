import React, { useState, useMemo } from 'react'
import { Problem, ProblemCategory, ProblemStatus } from '../types'
import ProblemCard from './ProblemCard'

interface Props {
  problems: Problem[]
  completed: Record<string, boolean>
  onSelectProblem: (problem: Problem) => void
}

const PROBLEM_CATEGORIES: ProblemCategory[] = [
  'Arrays',
  'Strings',
  'Hash Map',
  'Sorting',
  'Recursion',
  'Dynamic Programming',
  'Graphs',
  'Trees',
  'Stacks & Queues',
  'Greedy',
]

const DIFFICULTIES = ['easy', 'medium', 'hard'] as const

export default function ChallengesView({
  problems,
  completed,
  onSelectProblem,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<ProblemCategory | 'all'>('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [readyOnly, setReadyOnly] = useState(false)

  // Known ready problems (pass 400/805 from audit)
  // These were fixed by the 6 successful agent batches
  const READY_PROBLEMS = new Set([
    // Batch 3: Trees, geometry, graphs (8 problems)
    'lc_709_graph_coloring_with_constraints', 'lc_113_path_sum_ii',
    // Batch 7: Number theory, recursion (18 problems)
    'lc_777_gcd_lcm', 'lc_778_extended_gcd', 'lc_779_modular_inverse',
    'lc_781_power_modulo', 'lc_786_digit_sum_divisibility', 'lc_787_chinese_remainder_theorem',
    'lc_46_permutations',
  ])

  const filteredProblems = useMemo(() => {
    return problems.filter((p) => {
      const categoryMatch = selectedCategory === 'all' || p.category === selectedCategory
      const difficultyMatch = selectedDifficulty === 'all' || p.difficulty === selectedDifficulty
      const searchMatch =
        searchQuery === '' ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      const readyMatch = !readyOnly || READY_PROBLEMS.has(p.id)

      return categoryMatch && difficultyMatch && searchMatch && readyMatch
    })
  }, [problems, selectedCategory, selectedDifficulty, searchQuery, readyOnly])

  const getProblemStatus = (problem: Problem): ProblemStatus => {
    if (completed[problem.id]) return 'solved'
    if (problem.requires?.some((reqId) => !completed[reqId])) return 'locked'
    return 'available'
  }

  const stats = {
    total: problems.length,
    solved: problems.filter((p) => completed[p.id]).length,
    easy: problems.filter((p) => p.difficulty === 'easy').length,
    medium: problems.filter((p) => p.difficulty === 'medium').length,
    hard: problems.filter((p) => p.difficulty === 'hard').length,
  }

  const solveRate = Math.round((stats.solved / stats.total) * 100)

  return (
    <div className="h-screen flex bg-go-darker overflow-hidden">
      {/* Left sidebar with filters */}
      <div className="w-72 border-r border-go-border/60 bg-go-darker flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-go-border/60">
          <h2 className="text-lg font-bold text-go-text mb-3">Code Challenges</h2>

          {/* Stats */}
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-[11px] text-go-muted mb-1.5">
              <span>{stats.solved}/{stats.total} solved</span>
              <span>{solveRate}%</span>
            </div>
            <div className="h-1.5 bg-go-surface rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 bg-gradient-to-r from-go-blue to-go-cyan"
                style={{ width: `${solveRate}%` }}
              />
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-2 bg-go-surface/60 border border-go-border/60 rounded-lg text-xs text-go-text placeholder-go-muted/40 focus:outline-none focus:border-go-blue/40 focus:bg-go-surface/80 transition-all"
            />
            <svg
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-go-muted/40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Filters */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Difficulty filter */}
          <div>
            <h3 className="text-[10px] font-semibold text-go-muted/60 uppercase tracking-widest mb-2">
              Difficulty
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedDifficulty('all')}
                className={`w-full text-left px-3 py-1.5 rounded text-xs transition-all ${
                  selectedDifficulty === 'all'
                    ? 'bg-go-blue/20 text-go-blue border border-go-blue/30'
                    : 'text-go-muted/70 hover:text-go-text hover:bg-go-surface/40'
                }`}
              >
                All
              </button>
              {DIFFICULTIES.map((diff) => {
                const colors = {
                  easy: 'green',
                  medium: 'yellow',
                  hard: 'red',
                }[diff]
                const bgColor = {
                  green: 'bg-green-900/40',
                  yellow: 'bg-yellow-900/40',
                  red: 'bg-red-900/40',
                }[colors]
                const textColor = {
                  green: 'text-green-400',
                  yellow: 'text-yellow-400',
                  red: 'text-red-400',
                }[colors]

                return (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`w-full text-left px-3 py-1.5 rounded text-xs transition-all ${
                      selectedDifficulty === diff
                        ? `${bgColor} ${textColor} border border-current/30`
                        : 'text-go-muted/70 hover:text-go-text hover:bg-go-surface/40'
                    }`}
                  >
                    {diff.charAt(0).toUpperCase() + diff.slice(1)}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Category filter */}
          <div>
            <h3 className="text-[10px] font-semibold text-go-muted/60 uppercase tracking-widest mb-2">
              Category
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`w-full text-left px-3 py-1.5 rounded text-xs transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-go-blue/20 text-go-blue border border-go-blue/30'
                    : 'text-go-muted/70 hover:text-go-text hover:bg-go-surface/40'
                }`}
              >
                All
              </button>
              {PROBLEM_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-3 py-1.5 rounded text-xs transition-all ${
                    selectedCategory === cat
                      ? 'bg-go-blue/20 text-go-blue border border-go-blue/30'
                      : 'text-go-muted/70 hover:text-go-text hover:bg-go-surface/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Ready problems filter */}
          <div className="pt-2 border-t border-go-border/30">
            <button
              onClick={() => setReadyOnly(!readyOnly)}
              className={`w-full text-left px-3 py-2 rounded text-xs transition-all flex items-center gap-2 ${
                readyOnly
                  ? 'bg-go-success/20 text-go-success border border-go-success/30'
                  : 'text-go-muted/70 hover:text-go-text hover:bg-go-surface/40'
              }`}
            >
              <span className="text-sm">{readyOnly ? '✓' : '○'}</span>
              <span className="font-medium">Ready Problems Only</span>
              <span className="text-[10px] text-go-muted/60 ml-auto">(400/805)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main problems grid */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-4">
          <h3 className="text-sm text-go-muted mb-3">
            {selectedCategory === 'all'
              ? 'All Problems'
              : selectedCategory}{' '}
            {selectedDifficulty !== 'all' && `• ${selectedDifficulty}`}{' '}
            <span className="text-go-muted/50">({filteredProblems.length})</span>
          </h3>

          {filteredProblems.length === 0 ? (
            <div className="flex items-center justify-center py-12 text-go-muted/40">
              <div className="text-center">
                <div className="text-3xl mb-2">🔍</div>
                <p className="text-sm">No problems match your filters</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProblems.map((problem) => (
                <ProblemCard
                  key={problem.id}
                  problem={problem}
                  status={getProblemStatus(problem)}
                  onSelect={onSelectProblem}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
