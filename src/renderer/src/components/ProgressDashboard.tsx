import React from 'react'
import { Exercise, Category, ProgressData, ExerciseStatus } from '../types'
import BackupFooter from './BackupFooter'
import SkillTreeFlow from './SkillTreeFlow'

interface Props {
  exercises: Exercise[]
  progress: ProgressData
  status: Record<string, ExerciseStatus>
  prereqHints: Record<string, Array<{ text: string; exerciseId: string; exerciseTitle: string }>>
  onSelectExercise: (e: Exercise) => void
  onFilterCategory: (cat: Category) => void
  onShowBookmarks?: () => void
}

const CAT_COLORS: Record<string, { node: string; ring: string; text: string; bg: string; border: string; glow: string }> = {
  'Basics':          { node: '#22c55e', ring: '#22c55e', text: 'text-green-400',   bg: 'bg-green-500/10',   border: 'border-green-500/30',  glow: 'shadow-green-500/20' },
  'Type System':     { node: '#00ADD8', ring: '#00ADD8', text: 'text-go-blue',     bg: 'bg-go-blue/10',     border: 'border-go-blue/30',    glow: 'shadow-go-blue/20' },
  'Error Handling':  { node: '#ef4444', ring: '#ef4444', text: 'text-red-400',     bg: 'bg-red-500/10',     border: 'border-red-500/30',    glow: 'shadow-red-500/20' },
  'Concurrency':     { node: '#a855f7', ring: '#a855f7', text: 'text-purple-400',  bg: 'bg-purple-500/10',  border: 'border-purple-500/30', glow: 'shadow-purple-500/20' },
  'Standard Library':{ node: '#f59e0b', ring: '#f59e0b', text: 'text-yellow-400',  bg: 'bg-yellow-500/10',  border: 'border-yellow-500/30', glow: 'shadow-yellow-500/20' },
  'Patterns':        { node: '#5DC9E2', ring: '#5DC9E2', text: 'text-go-cyan',     bg: 'bg-go-cyan/10',     border: 'border-go-cyan/30',    glow: 'shadow-go-cyan/20' },
  'Internals':       { node: '#f97316', ring: '#f97316', text: 'text-orange-400',  bg: 'bg-orange-500/10',  border: 'border-orange-500/30', glow: 'shadow-orange-500/20' },
  'Networking':      { node: '#ec4899', ring: '#ec4899', text: 'text-pink-400',    bg: 'bg-pink-500/10',    border: 'border-pink-500/30',   glow: 'shadow-pink-500/20' },
  'Data & Storage':  { node: '#6366f1', ring: '#6366f1', text: 'text-indigo-400',  bg: 'bg-indigo-500/10',  border: 'border-indigo-500/30', glow: 'shadow-indigo-500/20' },
  'Projects':        { node: '#10b981', ring: '#10b981', text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', glow: 'shadow-emerald-500/20' },
}

const CATEGORIES: Category[] = [
  'Basics', 'Type System', 'Error Handling', 'Concurrency', 'Standard Library',
  'Patterns', 'Internals', 'Networking', 'Data & Storage', 'Projects',
]

const CAT_NUMS: Record<string, string> = {
  'Basics': '01', 'Type System': '02', 'Error Handling': '03', 'Concurrency': '04',
  'Standard Library': '05', 'Patterns': '06', 'Internals': '07', 'Networking': '08',
  'Data & Storage': '09', 'Projects': '10',
}

type BeltRank = {
  name: string
  kanji: string
  cssClass: string
  color: string
  next: string | null
  minPct: number
}

const BELTS: BeltRank[] = [
  { name: 'White Belt',  kanji: '白帯', cssClass: 'belt-white',  color: '#e8e4dc', minPct: 0,  next: 'Yellow Belt' },
  { name: 'Yellow Belt', kanji: '黄帯', cssClass: 'belt-yellow', color: '#f5c542', minPct: 11, next: 'Green Belt' },
  { name: 'Green Belt',  kanji: '緑帯', cssClass: 'belt-green',  color: '#2dd4a0', minPct: 26, next: 'Blue Belt' },
  { name: 'Blue Belt',   kanji: '青帯', cssClass: 'belt-blue',   color: '#00ADD8', minPct: 41, next: 'Purple Belt' },
  { name: 'Purple Belt',  kanji: '紫帯', cssClass: 'belt-purple', color: '#a855f7', minPct: 56, next: 'Brown Belt' },
  { name: 'Brown Belt',  kanji: '茶帯', cssClass: 'belt-brown',  color: '#b87333', minPct: 71, next: 'Black Belt' },
  { name: 'Black Belt',  kanji: '黒帯', cssClass: 'belt-black',  color: '#c0b8a8', minPct: 86, next: null },
]

function getBelt(pct: number): BeltRank {
  for (let i = BELTS.length - 1; i >= 0; i--) {
    if (pct >= BELTS[i].minPct) return BELTS[i]
  }
  return BELTS[0]
}

function ProgressRing({ pct, color, size = 52 }: { pct: number; color: string; size?: number }) {
  const r = (size - 8) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (pct / 100) * circ
  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(var(--color-go-border), 0.4)" strokeWidth={5} />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth={5}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }}
      />
    </svg>
  )
}

function CategoryCard({
  cat, exercises, status, onClick, index,
}: {
  cat: Category
  exercises: Exercise[]
  status: Record<string, ExerciseStatus>
  onClick: () => void
  index: number
}) {
  const colors = CAT_COLORS[cat]
  const total = exercises.length
  const completed = exercises.filter((e) => status[e.id] === 'completed').length
  const available = exercises.filter((e) => status[e.id] === 'available').length
  const locked = exercises.filter((e) => status[e.id] === 'locked').length
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  const allDone = completed === total && total > 0

  return (
    <button
      onClick={onClick}
      className={`cat-card glass-card text-left p-4 animate-slide-up group ${
        allDone ? 'ring-1 ring-go-success/30' : ''
      }`}
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'backwards' }}
    >
      {allDone && (
        <div className="absolute top-3 right-3 text-[10px] font-bold tracking-widest text-go-success uppercase">
          Mastered
        </div>
      )}
      <div className="flex items-center gap-3 mb-3">
        <div className="relative shrink-0">
          <ProgressRing pct={pct} color={allDone ? '#2dd4a0' : colors.node} size={52} />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-[11px] font-bold tabular-nums ${allDone ? 'text-go-success' : colors.text}`}>
              {pct}%
            </span>
          </div>
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-[10px] font-mono font-semibold text-go-muted/60">{CAT_NUMS[cat]}</span>
            <span className={`text-sm font-semibold truncate text-go-text group-hover:${colors.text} transition-colors`}>
              {cat}
            </span>
          </div>
          <div className="text-[11px] text-go-muted tabular-nums">{completed}/{total} completed</div>
        </div>
      </div>

      <div className="h-1.5 flex rounded-full overflow-hidden gap-[1px]">
        {completed > 0 && (
          <div
            className="bg-go-success rounded-l-full transition-all duration-700"
            style={{ width: `${(completed / total) * 100}%` }}
          />
        )}
        {available > 0 && (
          <div
            className="bg-go-blue/60 transition-all duration-700"
            style={{ width: `${(available / total) * 100}%` }}
          />
        )}
        {locked > 0 && (
          <div
            className="bg-go-surface2 rounded-r-full transition-all duration-700"
            style={{ width: `${(locked / total) * 100}%` }}
          />
        )}
      </div>
    </button>
  )
}

function ReadyCard({
  exercise,
  exercises,
  requires,
  progress,
  onSelect,
  index,
}: {
  exercise: Exercise
  exercises: Exercise[]
  requires: string[]
  progress: ProgressData
  onSelect: () => void
  index: number
}) {
  const colors = CAT_COLORS[exercise.category]
  const justUnlocked = requires
    .filter((id) => progress.completed[id])
    .map((id) => exercises.find((e) => e.id === id))
    .filter(Boolean)[0] as Exercise | undefined

  return (
    <button
      onClick={onSelect}
      className="shrink-0 w-56 text-left p-3.5 glass-card snap-start animate-slide-up"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'backwards' }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${colors.bg} ${colors.text} border ${colors.border}`}>
          {CAT_NUMS[exercise.category]}
        </span>
        <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
          exercise.difficulty === 'beginner' ? 'bg-green-900/40 text-green-400' :
          exercise.difficulty === 'intermediate' ? 'bg-yellow-900/40 text-yellow-400' :
          exercise.difficulty === 'advanced' ? 'bg-orange-900/40 text-orange-400' :
          'bg-red-900/40 text-red-400'
        }`}>
          {exercise.difficulty}
        </span>
      </div>
      <div className="text-sm font-semibold text-go-text mb-2 leading-tight">{exercise.title}</div>
      {justUnlocked && (
        <div className="text-[10px] text-go-muted flex items-center gap-1">
          <span className="text-go-success">&#10003;</span>
          Unlocked by: {justUnlocked.title}
        </div>
      )}
    </button>
  )
}

export default function ProgressDashboard({
  exercises, progress, status, prereqHints,
  onSelectExercise, onFilterCategory, onShowBookmarks,
}: Props) {
  const completedCount = exercises.filter((e) => status[e.id] === 'completed').length
  const totalCount = exercises.length
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  const belt = getBelt(pct)
  const nextBeltIdx = BELTS.findIndex((b) => b.name === belt.name) + 1
  const nextBelt = nextBeltIdx < BELTS.length ? BELTS[nextBeltIdx] : null
  const pctToNext = nextBelt ? nextBelt.minPct - pct : 0

  const bookmarkedExercises = exercises
    .filter((e) => progress.bookmarks?.[e.id])
    .sort((a, b) => {
      const c = a.category.localeCompare(b.category)
      if (c !== 0) return c
      return a.order - b.order
    })

  const categoriesMastered = CATEGORIES.filter((cat) => {
    const exs = exercises.filter((e) => e.category === cat)
    return exs.length > 0 && exs.every((e) => status[e.id] === 'completed')
  })

  const availableExercises = exercises.filter((e) => status[e.id] === 'available')
  const hasActivity = Object.keys(progress.completed).some((k) => progress.completed[k])

  return (
    <div className="h-full overflow-y-auto bg-go-darker">
      {/* ── Hero ────────────────────────────────────────────── */}
      <div className="relative overflow-hidden border-b border-go-border/60">
        {/* Atmospheric gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-go-surface2/80 via-go-surface/60 to-go-darker" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, ${belt.color}33 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0,173,216,0.1) 0%, transparent 40%)`,
          }}
        />

        <div className="relative max-w-6xl mx-auto px-8 py-8">
          <div className="flex items-start justify-between gap-8 animate-fade-in">
            {/* Left: title + belt */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-go-blue font-bold text-2xl font-mono tracking-tight">Go</span>
                <span className="text-go-text font-bold text-2xl tracking-tight">Dojo</span>
                <div className={`${belt.cssClass} belt-badge ml-2`}>
                  <span className="belt-kanji">{belt.kanji}</span>
                  <span>{belt.name}</span>
                </div>
              </div>

              {/* Progress bar with belt markers */}
              <div className="mb-3">
                <div className="flex justify-between text-xs text-go-muted mb-2">
                  <span className="tabular-nums">{completedCount}/{totalCount} exercises</span>
                  {nextBelt && (
                    <span className="text-go-muted/70">
                      {pctToNext}% to <span style={{ color: nextBelt.color }}>{nextBelt.name}</span>
                    </span>
                  )}
                </div>
                <div className="relative h-2.5 bg-go-surface rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${pct}%`,
                      background: `linear-gradient(90deg, ${belt.color}cc, ${belt.color})`,
                      boxShadow: `0 0 12px ${belt.color}40`,
                    }}
                  />
                  {/* Belt threshold markers */}
                  {BELTS.slice(1).map((b) => (
                    <div
                      key={b.name}
                      className="absolute top-0 bottom-0 w-px"
                      style={{
                        left: `${b.minPct}%`,
                        background: pct >= b.minPct ? 'transparent' : `${b.color}30`,
                      }}
                      title={`${b.name} at ${b.minPct}%`}
                    />
                  ))}
                </div>
              </div>

              {hasActivity && !nextBelt && (
                <div className="text-xs text-go-gold font-medium animate-breathe">
                  Maximum rank achieved.
                </div>
              )}
            </div>

            {/* Right: stats grid */}
            <div className="flex flex-wrap gap-5 shrink-0 animate-slide-up" style={{ animationDelay: '100ms', animationFillMode: 'backwards' }}>
              {[
                { value: pct, label: 'Complete', suffix: '%', color: 'text-go-text' },
                { value: completedCount, label: 'Solved', color: 'text-go-success' },
                { value: categoriesMastered.length, label: 'Mastered', color: 'text-go-gold' },
                { value: availableExercises.length, label: 'Unlocked', color: 'text-go-blue' },
              ].map((stat) => (
                <div key={stat.label} className="text-center min-w-[52px]">
                  <div className={`text-2xl font-bold tabular-nums leading-none ${stat.color}`}>
                    {stat.value}
                    {stat.suffix && <span className="text-sm font-normal text-go-muted">{stat.suffix}</span>}
                  </div>
                  <div className="text-[10px] text-go-muted mt-1.5 tracking-wide uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 space-y-8">
        {/* ── Bookmarks ────────────────────────────────────── */}
        {bookmarkedExercises.length > 0 && (
          <section className="animate-slide-up" style={{ animationDelay: '150ms', animationFillMode: 'backwards' }}>
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="text-xs font-semibold text-go-muted uppercase tracking-widest flex items-center gap-2">
                Bookmarked
                <span className="text-yellow-400/80 font-normal normal-case tracking-normal text-[11px]">
                  {bookmarkedExercises.length} to revisit
                </span>
              </h2>
              {onShowBookmarks && (
                <button
                  type="button"
                  onClick={onShowBookmarks}
                  className="text-[11px] text-go-blue hover:text-go-cyan transition-colors"
                >
                  Show in sidebar &rarr;
                </button>
              )}
            </div>
            <div className="flex gap-3 overflow-x-auto pb-3 snap-x scrollbar-hide">
              {bookmarkedExercises.map((ex, i) => {
                const colors = CAT_COLORS[ex.category]
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => onSelectExercise(ex)}
                    className="shrink-0 w-56 text-left p-3.5 glass-card snap-start animate-slide-up"
                    style={{ animationDelay: `${i * 50}ms`, animationFillMode: 'backwards' }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-yellow-400/90 text-sm leading-none">&#9733;</span>
                      <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${colors.bg} ${colors.text} border ${colors.border}`}>
                        {CAT_NUMS[ex.category]}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-go-text leading-tight line-clamp-2">{ex.title}</div>
                    <div className="text-[10px] text-go-muted mt-1.5 truncate">{ex.category}</div>
                  </button>
                )
              })}
            </div>
          </section>
        )}

        {/* ── Category Progress Grid ──────────────────────── */}
        <section>
          <h2 className="text-xs font-semibold text-go-muted uppercase tracking-widest mb-3">Category Progress</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
            {CATEGORIES.map((cat, i) => (
              <CategoryCard
                key={cat}
                cat={cat}
                exercises={exercises.filter((e) => e.category === cat)}
                status={status}
                onClick={() => onFilterCategory(cat)}
                index={i}
              />
            ))}
          </div>
        </section>

        {/* ── Skill Tree ──────────────────────────────────── */}
        <section className="animate-slide-up" style={{ animationDelay: '300ms', animationFillMode: 'backwards' }}>
          <h2 className="text-xs font-semibold text-go-muted uppercase tracking-widest mb-3">Skill Tree</h2>
          <div className="text-[11px] text-go-muted mb-2 flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-go-success" /> Completed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-go-blue" /> Available
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-slate-500 ring-2 ring-slate-300/90" /> Locked
            </span>
          </div>
          <SkillTreeFlow
            exercises={exercises}
            status={status}
            bookmarks={progress.bookmarks}
            catColors={CAT_COLORS}
            onSelectExercise={onSelectExercise}
          />
        </section>

        {/* ── Ready to Learn ──────────────────────────────── */}
        {availableExercises.length > 0 && (
          <section>
            <h2 className="text-xs font-semibold text-go-muted uppercase tracking-widest mb-3 flex items-center gap-2">
              Ready to Learn
              <span className="text-go-blue font-normal normal-case tracking-normal text-[11px]">
                {availableExercises.length} exercises unlocked
              </span>
            </h2>
            <div className="flex gap-3 overflow-x-auto pb-3 snap-x scrollbar-hide">
              {availableExercises.map((ex, i) => (
                <ReadyCard
                  key={ex.id}
                  exercise={ex}
                  exercises={exercises}
                  requires={ex.requires ?? []}
                  progress={progress}
                  onSelect={() => onSelectExercise(ex)}
                  index={i}
                />
              ))}
            </div>
          </section>
        )}

        {/* ── Empty state ─────────────────────────────────── */}
        {availableExercises.length === 0 && completedCount === 0 && (
          <div className="text-center py-12 animate-fade-in">
            <div className="text-5xl mb-4 opacity-80">&#129351;</div>
            <div className="text-go-text font-semibold text-lg mb-1.5">Begin your training</div>
            <div className="text-go-muted text-sm mb-6 max-w-sm mx-auto">
              Start with the Basics to earn your first belt and unlock the skill tree.
            </div>
            <button
              onClick={() => {
                const first = exercises.find((e) => status[e.id] === 'available')
                if (first) onSelectExercise(first)
              }}
              className="px-6 py-2.5 bg-go-blue hover:bg-go-cyan text-white font-semibold rounded-lg transition-all pulse-glow text-sm"
            >
              Start Learning &rarr;
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-go-muted/40 text-[11px] pb-4 space-y-1">
          <p><kbd>Cmd+Enter</kbd> run &middot; <kbd>Cmd+R</kbd> reset</p>
        </div>
        {window.api.backup && <BackupFooter backup={window.api.backup} />}
      </div>
    </div>
  )
}
