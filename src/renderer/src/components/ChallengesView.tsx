import React, { useState, useMemo } from 'react'
import { Problem, ProblemCategory, ProblemStatus } from '../types'
import { READY_PROBLEM_IDS, AUDIT_STATS } from '../data/problem_status'
import { LEARNING_PATH, PathStage, problemsInStage } from '../data/learningPath'
import ProblemCard from './ProblemCard'

interface Props {
  problems: Problem[]
  completed: Record<string, boolean>
  onSelectProblem: (problem: Problem) => void
}

const PROBLEM_CATEGORIES: ProblemCategory[] = [
  'Arrays', 'Strings', 'Hash Map', 'Sorting', 'Recursion',
  'Dynamic Programming', 'Graphs', 'Trees', 'Stacks & Queues', 'Greedy',
]

type SidebarMode = 'browse' | 'path'

export default function ChallengesView({ problems, completed, onSelectProblem }: Props) {
  const [sidebarMode, setSidebarMode] = useState<SidebarMode>('path')
  const [selectedCategory, setSelectedCategory] = useState<ProblemCategory | 'all'>('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [readyOnly, setReadyOnly] = useState(false)
  const [selectedStage, setSelectedStage] = useState<PathStage | null>(null)
  const [manualExpanded, setManualExpanded] = useState<string | null>(null)

  const stageStats = useMemo(() => (
    LEARNING_PATH.map((stage) => {
      const stageProblems = problems.filter(problemsInStage(stage))
      const stageSolved = stageProblems.filter((p) => completed[p.id]).length
      return { stageId: stage.id, total: stageProblems.length, solved: stageSolved, problems: stageProblems }
    })
  ), [problems, completed])

  // The first stage with unsolved problems — auto-selected as "current"
  const currentStage = useMemo(() => (
    LEARNING_PATH.find((stage) => {
      const stat = stageStats.find((s) => s.stageId === stage.id)
      return stat && stat.solved < stat.total
    }) ?? null
  ), [stageStats])

  // First unsolved problem in the current stage
  const nextProblem = useMemo(() => {
    if (!currentStage) return null
    const stat = stageStats.find((s) => s.stageId === currentStage.id)
    return stat?.problems.find((p) => !completed[p.id]) ?? null
  }, [currentStage, stageStats, completed])

  const filteredProblems = useMemo(() => (
    problems.filter((p) => {
      const stageMatch = sidebarMode !== 'path' || !selectedStage || problemsInStage(selectedStage)(p)
      const categoryMatch = sidebarMode !== 'browse' || selectedCategory === 'all' || p.category === selectedCategory
      const difficultyMatch = selectedDifficulty === 'all' || p.difficulty === selectedDifficulty
      const searchMatch = searchQuery === '' ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      const readyMatch = !readyOnly || READY_PROBLEM_IDS.has(p.id)
      return stageMatch && categoryMatch && difficultyMatch && searchMatch && readyMatch
    })
  ), [problems, sidebarMode, selectedStage, selectedCategory, selectedDifficulty, searchQuery, readyOnly])

  const getProblemStatus = (problem: Problem): ProblemStatus => {
    if (completed[problem.id]) return 'solved'
    if (problem.requires?.some((reqId) => !completed[reqId])) return 'locked'
    return 'available'
  }

  const totalSolved = problems.filter((p) => completed[p.id]).length
  const solveRate = Math.round((totalSolved / problems.length) * 100)

  const gridTitle = useMemo(() => {
    if (sidebarMode === 'path' && selectedStage) return `Stage ${selectedStage.number}: ${selectedStage.title}`
    if (sidebarMode === 'browse') return selectedCategory === 'all' ? 'All Problems' : selectedCategory
    return 'All Problems'
  }, [sidebarMode, selectedStage, selectedCategory])

  return (
    <div className="h-screen flex bg-go-darker overflow-hidden">
      {/* Left sidebar */}
      <div className="w-72 border-r border-go-border/60 bg-go-darker flex flex-col overflow-hidden">
        <div className="p-4 border-b border-go-border/60 shrink-0">
          <h2 className="text-lg font-bold text-go-text mb-3">Code Challenges</h2>

          <div className="flex justify-between text-[11px] text-go-muted mb-1.5">
            <span>{totalSolved}/{problems.length} solved</span>
            <span>{solveRate}%</span>
          </div>
          <div className="h-1.5 bg-go-surface rounded-full overflow-hidden mb-3">
            <div
              className="h-full rounded-full transition-all duration-700 bg-gradient-to-r from-go-blue to-go-cyan"
              style={{ width: `${solveRate}%` }}
            />
          </div>

          <div className="relative mb-3">
            <input
              type="text"
              placeholder="Search problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-2 bg-go-surface/60 border border-go-border/60 rounded-lg text-xs text-go-text placeholder-go-muted/40 focus:outline-none focus:border-go-blue/40 transition-all"
            />
            <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-go-muted/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <div className="flex bg-go-surface/40 rounded-lg p-0.5 gap-0.5">
            <button
              onClick={() => setSidebarMode('path')}
              className={`flex-1 text-[11px] font-semibold py-1.5 rounded-md transition-all ${sidebarMode === 'path' ? 'bg-go-blue/20 text-go-blue' : 'text-go-muted/60 hover:text-go-text'}`}
            >
              Learning Path
            </button>
            <button
              onClick={() => setSidebarMode('browse')}
              className={`flex-1 text-[11px] font-semibold py-1.5 rounded-md transition-all ${sidebarMode === 'browse' ? 'bg-go-blue/20 text-go-blue' : 'text-go-muted/60 hover:text-go-text'}`}
            >
              Browse
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {sidebarMode === 'path' ? (
            <PathSidebar
              stages={LEARNING_PATH}
              stageStats={stageStats}
              currentStage={currentStage}
              nextProblem={nextProblem}
              selectedStage={selectedStage}
              manualExpanded={manualExpanded}
              completed={completed}
              onSelectStage={(stage) => setSelectedStage(stage)}
              onToggleExpand={(id) => setManualExpanded((prev) => prev === id ? null : id)}
              onSolveNext={() => nextProblem && onSelectProblem(nextProblem)}
              onSelectProblem={onSelectProblem}
            />
          ) : (
            <BrowseSidebar
              selectedCategory={selectedCategory}
              selectedDifficulty={selectedDifficulty}
              readyOnly={readyOnly}
              onSelectCategory={setSelectedCategory}
              onSelectDifficulty={setSelectedDifficulty}
              onToggleReady={() => setReadyOnly(!readyOnly)}
            />
          )}
        </div>
      </div>

      {/* Main grid */}
      <div className="flex-1 overflow-y-auto p-6">
        <h3 className="text-sm text-go-muted mb-4">
          {gridTitle}
          {selectedDifficulty !== 'all' && ` • ${selectedDifficulty}`}{' '}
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
  )
}

function PathSidebar({
  stages,
  stageStats,
  currentStage,
  nextProblem,
  selectedStage,
  manualExpanded,
  completed,
  onSelectStage,
  onToggleExpand,
  onSolveNext,
  onSelectProblem,
}: {
  stages: PathStage[]
  stageStats: { stageId: string; total: number; solved: number; problems: Problem[] }[]
  currentStage: PathStage | null
  nextProblem: Problem | null
  selectedStage: PathStage | null
  manualExpanded: string | null
  completed: Record<string, boolean>
  onSelectStage: (stage: PathStage | null) => void
  onToggleExpand: (id: string) => void
  onSolveNext: () => void
  onSelectProblem: (p: Problem) => void
}) {
  const [tailExpanded, setTailExpanded] = useState(false)
  const completedAll = !currentStage

  // A stage is "expanded" if it's the current active stage OR manually toggled
  const isExpanded = (stage: PathStage) =>
    stage.id === currentStage?.id || manualExpanded === stage.id

  // Collapse trailing upcoming stages beyond current+1 into a placeholder
  const currentIdx = currentStage ? stages.findIndex((s) => s.id === currentStage.id) : stages.length - 1
  const SHOW_AHEAD = 1
  const collapsedAfterIdx = currentIdx + SHOW_AHEAD + 1

  return (
    <div className="py-2">
      {/* ── "Next Up" card ── */}
      {nextProblem && currentStage && (
        <div className="mx-3 mb-3 rounded-lg border border-go-blue/25 bg-go-blue/[0.06] p-3">
          <div className="text-[9px] font-semibold uppercase tracking-widest text-go-blue/70 mb-1.5">
            ↑ next up
          </div>
          <div className="text-xs font-semibold text-go-text leading-snug mb-1.5 line-clamp-2">
            {nextProblem.title}
          </div>
          <div className="flex items-center gap-1.5 mb-2.5">
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-go-surface/60 text-go-muted/70 border border-go-border/40">
              Stage {currentStage.number}
            </span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
              nextProblem.difficulty === 'easy'
                ? 'bg-go-success/15 text-go-success'
                : nextProblem.difficulty === 'medium'
                ? 'bg-yellow-500/15 text-yellow-400'
                : 'bg-red-500/15 text-red-400'
            }`}>
              {nextProblem.difficulty}
            </span>
          </div>
          <button
            onClick={onSolveNext}
            className="w-full py-1.5 text-[11px] font-semibold rounded-md bg-go-blue/20 text-go-blue border border-go-blue/30 hover:bg-go-blue/30 transition-all"
          >
            Solve now →
          </button>
        </div>
      )}

      {completedAll && (
        <div className="mx-3 mb-3 rounded-lg border border-go-success/30 bg-go-success/[0.06] p-3 text-center">
          <div className="text-lg mb-1">🏆</div>
          <div className="text-xs font-semibold text-go-success">All stages complete</div>
          <div className="text-[10px] text-go-muted/60 mt-0.5">You've finished the learning path</div>
        </div>
      )}

      {/* ── "All problems" shortcut ── */}
      <button
        onClick={() => onSelectStage(null)}
        className={`w-full text-left px-4 py-1.5 text-xs transition-all hover:bg-go-surface2/30 flex items-center gap-2 ${
          selectedStage === null ? 'text-go-text' : 'text-go-muted/50'
        }`}
      >
        <span className="text-[10px] font-semibold uppercase tracking-widest">All Problems</span>
      </button>

      <div className="mx-3 my-1.5 h-px bg-go-border/25" />

      {/* ── Stage list ── */}
      {stages.map((stage, idx) => {
        const stat = stageStats.find((s) => s.stageId === stage.id)!
        const { solved, total, problems: stageProblems } = stat
        const pct = total > 0 ? Math.round((solved / total) * 100) : 0
        const allDone = solved === total && total > 0
        const isCurrent = currentStage?.id === stage.id
        const isUpcoming = !allDone && !isCurrent
        const isSelected = selectedStage?.id === stage.id
        const expanded = isExpanded(stage)
        const collapsed = !tailExpanded && idx >= collapsedAfterIdx

        // Show a single clickable "N more stages" pill for all trailing upcoming stages
        if (collapsed) {
          if (idx === collapsedAfterIdx) {
            const remaining = stages.length - collapsedAfterIdx
            return (
              <button
                key="collapsed-tail"
                onClick={() => setTailExpanded(true)}
                className="w-full flex items-center gap-2 px-4 py-2 group"
              >
                <div className="flex-1 h-px bg-go-border/20 group-hover:bg-go-border/40 transition-colors" />
                <span className="text-[10px] text-go-muted/40 group-hover:text-go-blue transition-colors shrink-0">
                  ↓ {remaining} more stage{remaining > 1 ? 's' : ''}
                </span>
                <div className="flex-1 h-px bg-go-border/20 group-hover:bg-go-border/40 transition-colors" />
              </button>
            )
          }
          return null
        }

        // Connector line above (skip first item)
        const peekProblems = stageProblems.slice(0, 3)

        return (
          <div key={stage.id}>
            {idx > 0 && (
              <div className="flex py-0.5" style={{ paddingLeft: '19px' }}>
                <div
                  className="w-px transition-colors duration-500"
                  style={{
                    height: '10px',
                    background: allDone ? 'rgb(var(--color-go-success) / 0.4)' : 'rgb(var(--color-go-border) / 0.3)',
                  }}
                />
              </div>
            )}

            <div
              className={`mx-2 rounded-lg border transition-all duration-200 ${
                isSelected
                  ? 'border-go-blue/35 bg-go-blue/[0.05]'
                  : isCurrent
                  ? 'border-go-blue/20 bg-go-blue/[0.03]'
                  : 'border-transparent'
              }`}
            >
              <button
                onClick={() => onSelectStage(isSelected ? null : stage)}
                className="w-full text-left px-3 py-2.5 flex items-start gap-2.5"
              >
                {/* Node */}
                <div className="relative shrink-0 mt-0.5">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm transition-all ${
                    allDone
                      ? 'bg-go-success/20 text-go-success border border-go-success/40'
                      : isCurrent
                      ? 'bg-go-blue/20 text-go-blue border border-go-blue/50'
                      : 'bg-go-surface/50 border border-dashed border-go-border/40 text-go-muted/35'
                  }`}>
                    {allDone ? '✓' : isUpcoming ? (
                      <span className="text-[10px] font-mono">{stage.number}</span>
                    ) : stage.icon}
                  </div>
                  {isCurrent && (
                    <div
                      className="absolute inset-0 rounded-full border border-go-blue/40"
                      style={{ animation: 'pulse-glow 2.5s ease-in-out infinite' }}
                    />
                  )}
                </div>

                {/* Body */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className={`text-xs font-semibold truncate transition-colors ${
                      allDone ? 'text-go-success'
                      : isCurrent ? 'text-go-blue'
                      : isSelected ? 'text-go-text/80'
                      : 'text-go-muted/40'
                    }`}>
                      {stage.number}. {stage.title}
                    </span>
                    <span className={`text-[10px] shrink-0 tabular-nums ${allDone ? 'text-go-success' : 'text-go-muted/40'}`}>
                      {solved}/{total}
                    </span>
                  </div>

                  <div className="h-[2px] bg-go-surface rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${allDone ? 'bg-go-success/70' : 'bg-go-blue/50'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {!isUpcoming && (
                    <div className="text-[10px] text-go-muted/50 mt-1 truncate">
                      {stage.teaches}
                    </div>
                  )}
                </div>
              </button>

              {/* Expand toggle — only for non-upcoming stages */}
              {!isUpcoming && (
                <button
                  onClick={(e) => { e.stopPropagation(); onToggleExpand(stage.id) }}
                  className="w-full px-3 pb-1.5 flex items-center gap-1 text-[10px] text-go-muted/30 hover:text-go-muted/60 transition-colors"
                >
                  <span style={{ display: 'inline-block', transform: expanded ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.15s' }}>
                    ▾
                  </span>
                  <span>{expanded ? 'hide' : 'details'}</span>
                </button>
              )}

              {/* Expanded panel */}
              {expanded && (
                <div className="px-3 pb-3 animate-fade-in">
                  {/* Problem peek */}
                  {isCurrent && peekProblems.length > 0 && (
                    <div className="mb-2.5 bg-go-surface/40 rounded-md p-2">
                      {peekProblems.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => onSelectProblem(p)}
                          className="w-full flex items-center gap-1.5 py-0.5 group text-left hover:bg-go-surface2/30 rounded px-1 -mx-1 transition-colors"
                        >
                          <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${completed[p.id] ? 'bg-go-success' : 'bg-go-border/50'}`} />
                          <span className={`text-[10px] truncate transition-colors ${completed[p.id] ? 'text-go-muted/50 line-through' : 'text-go-text/60 group-hover:text-go-blue'}`}>
                            {p.title}
                          </span>
                        </button>
                      ))}
                      {total > 3 && (
                        <div className="text-[10px] text-go-muted/35 mt-0.5 pl-3">
                          +{total - 3} more
                        </div>
                      )}
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-[11px] text-go-muted/60 leading-relaxed mb-2.5">
                    {stage.description}
                  </p>

                  {/* Concept chain */}
                  <div className="text-[9px] font-semibold uppercase tracking-widest text-go-muted/40 mb-1.5">
                    Concept arc
                  </div>
                  <div className="flex flex-wrap items-center gap-1">
                    {stage.conceptChain.map((concept, i) => (
                      <React.Fragment key={concept}>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                          i === 0 && isCurrent
                            ? 'bg-go-blue/15 border-go-blue/30 text-go-blue/80'
                            : 'bg-go-surface/60 border-go-border/30 text-go-muted/50'
                        }`}>
                          {concept}
                        </span>
                        {i < stage.conceptChain.length - 1 && (
                          <span className="text-[9px] text-go-muted/25">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Requires */}
                  {stage.requires && (
                    <div className="text-[10px] text-go-muted/35 mt-2 flex items-start gap-1">
                      <span className="shrink-0">↳</span>
                      <span>{stage.requires}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )
      })}

      <div className="mx-3 mt-3 py-2 text-[10px] text-go-muted/30 leading-relaxed border-t border-go-border/15">
        Each stage teaches a concept the next one builds on.
      </div>
    </div>
  )
}

function BrowseSidebar({
  selectedCategory, selectedDifficulty, readyOnly,
  onSelectCategory, onSelectDifficulty, onToggleReady,
}: {
  selectedCategory: ProblemCategory | 'all'
  selectedDifficulty: string | 'all'
  readyOnly: boolean
  onSelectCategory: (c: ProblemCategory | 'all') => void
  onSelectDifficulty: (d: string | 'all') => void
  onToggleReady: () => void
}) {
  return (
    <div className="p-4 space-y-4">
      <div>
        <h3 className="text-[10px] font-semibold text-go-muted/60 uppercase tracking-widest mb-2">Difficulty</h3>
        <div className="space-y-1">
          <button
            onClick={() => onSelectDifficulty('all')}
            className={`w-full text-left px-3 py-1.5 rounded text-xs transition-all ${
              selectedDifficulty === 'all' ? 'bg-go-blue/20 text-go-blue border border-go-blue/30' : 'text-go-muted/70 hover:text-go-text hover:bg-go-surface/40'
            }`}
          >
            All
          </button>
          {(['easy', 'medium', 'hard'] as const).map((diff) => {
            const bgClass = { easy: 'bg-green-900/40', medium: 'bg-yellow-900/40', hard: 'bg-red-900/40' }[diff]
            const textClass = { easy: 'text-green-400', medium: 'text-yellow-400', hard: 'text-red-400' }[diff]
            return (
              <button
                key={diff}
                onClick={() => onSelectDifficulty(diff)}
                className={`w-full text-left px-3 py-1.5 rounded text-xs transition-all ${
                  selectedDifficulty === diff
                    ? `${bgClass} ${textClass} border border-current/30`
                    : 'text-go-muted/70 hover:text-go-text hover:bg-go-surface/40'
                }`}
              >
                {diff.charAt(0).toUpperCase() + diff.slice(1)}
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <h3 className="text-[10px] font-semibold text-go-muted/60 uppercase tracking-widest mb-2">Category</h3>
        <div className="space-y-1">
          <button
            onClick={() => onSelectCategory('all')}
            className={`w-full text-left px-3 py-1.5 rounded text-xs transition-all ${
              selectedCategory === 'all' ? 'bg-go-blue/20 text-go-blue border border-go-blue/30' : 'text-go-muted/70 hover:text-go-text hover:bg-go-surface/40'
            }`}
          >
            All
          </button>
          {PROBLEM_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`w-full text-left px-3 py-1.5 rounded text-xs transition-all ${
                selectedCategory === cat ? 'bg-go-blue/20 text-go-blue border border-go-blue/30' : 'text-go-muted/70 hover:text-go-text hover:bg-go-surface/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-go-border/30">
        <button
          onClick={onToggleReady}
          className={`w-full text-left px-3 py-2 rounded text-xs transition-all flex items-center gap-2 ${
            readyOnly ? 'bg-go-success/20 text-go-success border border-go-success/30' : 'text-go-muted/70 hover:text-go-text hover:bg-go-surface/40'
          }`}
        >
          <span className="text-sm">{readyOnly ? '✓' : '○'}</span>
          <span className="font-medium">Ready Problems Only</span>
          <span className="text-[10px] text-go-muted/60 ml-auto">
            ({AUDIT_STATS.ready}/{AUDIT_STATS.ready + AUDIT_STATS.broken + AUDIT_STATS.remaining})
          </span>
        </button>
        {AUDIT_STATS.remaining > 0 && (
          <div className="text-[9px] text-go-muted/50 px-3 py-1 mt-1">
            Audit: {AUDIT_STATS.ready + AUDIT_STATS.broken}/{AUDIT_STATS.ready + AUDIT_STATS.broken + AUDIT_STATS.remaining} tested
          </div>
        )}
      </div>
    </div>
  )
}
