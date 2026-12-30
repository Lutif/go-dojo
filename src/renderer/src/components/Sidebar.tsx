import React, { useState, useEffect, useRef } from 'react'
import { Exercise, Category, ProgressData, ExerciseStatus, WorkspaceProject } from '../types'

interface Props {
  exercises: Exercise[]
  workspaceProjects: WorkspaceProject[]
  categories: { name: Category; count: number }[]
  selectedExercise: Exercise | null
  activeProjectId: string | null
  progress: ProgressData
  status: Record<string, ExerciseStatus>
  filterCategory: Category | 'all' | 'bookmarks'
  searchQuery: string
  collapsed: boolean
  completedCount: number
  totalCount: number
  onSelectExercise: (e: Exercise) => void
  onSelectProject: (p: WorkspaceProject) => void
  onFilterCategory: (c: Category | 'all') => void
  onSearchQuery: (q: string) => void
  onToggleCollapse: () => void
  onGoToDashboard: () => void
  onStartTest?: () => void
  testModeActive?: boolean
}

const categoryIcons: Record<string, string> = {
  'Basics': '01', 'Type System': '02', 'Error Handling': '03',
  'Concurrency': '04', 'Standard Library': '05', 'Patterns': '06',
  'Internals': '07', 'Networking': '08', 'Data & Storage': '09', 'Projects': '10',
}

interface ProjectGroup {
  projectId: string
  projectTitle: string
  steps: Exercise[]
}

function groupByProject(exercises: Exercise[]): Array<Exercise | ProjectGroup> {
  const result: Array<Exercise | ProjectGroup> = []
  const projectMap = new Map<string, ProjectGroup>()

  for (const ex of exercises) {
    if (ex.projectId) {
      if (!projectMap.has(ex.projectId)) {
        const group: ProjectGroup = {
          projectId: ex.projectId,
          projectTitle: ex.projectTitle ?? ex.projectId,
          steps: [],
        }
        projectMap.set(ex.projectId, group)
        result.push(group)
      }
      projectMap.get(ex.projectId)!.steps.push(ex)
    } else {
      result.push(ex)
    }
  }

  return result
}

function isProjectGroup(item: Exercise | ProjectGroup): item is ProjectGroup {
  return 'steps' in item
}

function ProjectRow({
  group, selectedExercise, progress, bookmarks, status, onSelectExercise,
}: {
  group: ProjectGroup
  selectedExercise: Exercise | null
  progress: ProgressData
  bookmarks: Record<string, boolean>
  status: Record<string, ExerciseStatus>
  onSelectExercise: (e: Exercise) => void
}) {
  const completed = group.steps.filter((s) => progress.completed[s.id]).length
  const total = group.steps.length
  const allDone = completed === total
  const isActive = group.steps.some((s) => s.id === selectedExercise?.id)
  const [open, setOpen] = useState(isActive || completed > 0)

  return (
    <div className={`border-l-2 ml-2.5 mb-0.5 transition-colors ${isActive ? 'border-go-blue/70' : 'border-go-border/20'}`}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-go-surface2/30 transition-all rounded-r-md ${
          isActive ? 'bg-go-surface2/20' : ''
        }`}
      >
        <span className="text-go-muted/50 text-[9px] w-3 shrink-0 transition-transform" style={{ transform: open ? 'rotate(0deg)' : 'rotate(-90deg)' }}>&#9660;</span>
        <span className={`flex-1 text-xs font-semibold truncate transition-colors ${allDone ? 'text-go-success' : isActive ? 'text-go-blue' : 'text-go-text/70'}`}>
          {group.projectTitle}
        </span>
        <span className={`text-[10px] shrink-0 px-1.5 py-0.5 rounded-full tabular-nums ${
          allDone ? 'bg-go-success/15 text-go-success' : 'bg-go-surface/80 text-go-muted/70'
        }`}>
          {completed}/{total}
        </span>
      </button>

      {open && (
        <div className="pb-1 animate-fade-in">
          {group.steps.map((ex) => {
            const done = !!progress.completed[ex.id]
            const active = selectedExercise?.id === ex.id
            const exStatus = status[ex.id] ?? 'available'
            const locked = exStatus === 'locked'

            return (
              <button
                key={ex.id}
                data-exercise-id={ex.id}
                onClick={() => onSelectExercise(ex)}
                title={locked ? 'Locked — click to see prerequisites' : undefined}
                className={`w-full text-left px-3 py-1.5 flex items-center gap-2 transition-all hover:bg-go-surface2/30 rounded-r-md ${
                  active ? 'bg-go-surface2/40 sidebar-item-active' : ''
                }`}
              >
                <span className={`w-5 h-5 rounded flex items-center justify-center text-[9px] font-bold shrink-0 transition-all ${
                  done
                    ? 'bg-go-success/90 text-white'
                    : locked
                    ? 'bg-transparent border-[1.5px] border-dashed border-go-muted/40 text-go-muted/50'
                    : active
                    ? 'bg-go-blue/20 border-[1.5px] border-go-blue text-go-blue'
                    : 'bg-go-surface/80 border-[1.5px] border-go-border/60 text-go-muted/70'
                }`}>
                  {done ? '✓' : locked ? '⌀' : ex.step}
                </span>
                <span className={`text-xs truncate transition-colors ${
                  active ? 'text-go-text' :
                  done ? 'text-go-muted/70' :
                  locked ? 'text-go-muted/40' :
                  'text-go-text/60'
                }`}>
                  Step {ex.step}: {ex.title.replace(/^.*?—\s*/, '')}
                </span>
                {bookmarks[ex.id] && (
                  <span className="text-[10px] text-yellow-400/80 shrink-0">&#9733;</span>
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

function WorkspaceProjectRow({
  project, activeProjectId, progress, onSelectProject,
}: {
  project: WorkspaceProject
  activeProjectId: string | null
  progress: ProgressData
  onSelectProject: (p: WorkspaceProject) => void
}) {
  const completed = project.steps.filter((s) => progress.completed[s.id]).length
  const total = project.steps.length
  const allDone = completed === total
  const isActive = activeProjectId === project.projectId

  return (
    <button
      onClick={() => onSelectProject(project)}
      data-exercise-id={project.projectId}
      className={`w-full text-left px-3 py-2.5 flex items-center gap-2 transition-all hover:bg-go-surface2/30 border-l-2 ml-2.5 mb-0.5 rounded-r-md ${
        isActive ? 'border-go-blue/70 bg-go-surface2/20 sidebar-item-active' : 'border-go-border/20'
      }`}
    >
      <span className={`w-5 h-5 rounded flex items-center justify-center text-[9px] font-bold shrink-0 transition-all ${
        allDone
          ? 'bg-go-success/90 text-white'
          : isActive
          ? 'bg-go-blue/20 border-[1.5px] border-go-blue text-go-blue'
          : 'bg-go-surface/80 border-[1.5px] border-go-border/60 text-go-muted/70'
      }`}>
        {allDone ? '✓' : '⬡'}
      </span>
      <span className={`flex-1 text-xs font-semibold truncate transition-colors ${
        allDone ? 'text-go-success' : isActive ? 'text-go-blue' : 'text-go-text/70'
      }`}>
        {project.title}
      </span>
      <span className={`text-[10px] shrink-0 px-1.5 py-0.5 rounded-full tabular-nums ${
        allDone ? 'bg-go-success/15 text-go-success' : 'bg-go-surface/80 text-go-muted/70'
      }`}>
        {completed}/{total}
      </span>
    </button>
  )
}

const BELTS = [
  { name: 'White Belt', kanji: '白帯', color: '#e8e4dc', minPct: 0 },
  { name: 'Yellow Belt', kanji: '黄帯', color: '#f5c542', minPct: 11 },
  { name: 'Green Belt', kanji: '緑帯', color: '#2dd4a0', minPct: 26 },
  { name: 'Blue Belt', kanji: '青帯', color: '#00ADD8', minPct: 41 },
  { name: 'Purple Belt', kanji: '紫帯', color: '#a855f7', minPct: 56 },
  { name: 'Brown Belt', kanji: '茶帯', color: '#b87333', minPct: 71 },
  { name: 'Black Belt', kanji: '黒帯', color: '#c0b8a8', minPct: 86 },
]

function getBelt(pct: number) {
  for (let i = BELTS.length - 1; i >= 0; i--) {
    if (pct >= BELTS[i].minPct) return BELTS[i]
  }
  return BELTS[0]
}

export default function Sidebar({
  exercises, workspaceProjects, categories, selectedExercise, activeProjectId, progress, status,
  filterCategory, searchQuery, collapsed,
  completedCount, totalCount,
  onSelectExercise, onSelectProject, onFilterCategory, onSearchQuery, onToggleCollapse, onGoToDashboard,
  onStartTest, testModeActive,
}: Props) {
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
  const currentBelt = getBelt(pct)
  const bookmarks = progress.bookmarks ?? {}
  const bookmarkCount = Object.keys(bookmarks).filter((id) => bookmarks[id]).length

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!selectedExercise) return
    const id = selectedExercise.id
    requestAnimationFrame(() => {
      const el = scrollContainerRef.current?.querySelector<HTMLElement>(`[data-exercise-id="${id}"]`)
      if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    })
  }, [selectedExercise?.id])

  const grouped = exercises.reduce<Record<string, Exercise[]>>((acc, ex) => {
    if (!acc[ex.category]) acc[ex.category] = []
    acc[ex.category].push(ex)
    return acc
  }, {})
  for (const wp of workspaceProjects) {
    if (!grouped[wp.category]) grouped[wp.category] = []
  }

  if (collapsed) {
    return (
      <div className="w-12 bg-go-darker border-r border-go-border/60 flex flex-col items-center py-4 shrink-0">
        <button onClick={onToggleCollapse} className="text-go-muted hover:text-go-blue transition-colors mb-3 text-base" title="Expand sidebar">
          &#9776;
        </button>
        <button
          onClick={onGoToDashboard}
          title="Progress Dashboard"
          className={`w-8 h-8 rounded-lg flex items-center justify-center mb-4 transition-all text-sm ${
            !selectedExercise
              ? 'bg-go-blue/15 text-go-blue'
              : 'text-go-muted hover:text-go-blue hover:bg-go-surface2/60'
          }`}
        >
          &#11041;
        </button>
        <div className="flex-1 flex flex-col items-center gap-1.5 overflow-y-auto scrollbar-hide">
          {categories.map((cat) => {
            const catDone = exercises.filter((e) => e.category === cat.name && progress.completed[e.id]).length
            const allDone = catDone === cat.count && cat.count > 0
            return (
              <button
                key={cat.name}
                onClick={() => { onFilterCategory(cat.name); onToggleCollapse() }}
                className={`w-8 h-8 rounded-lg text-[10px] font-mono font-bold flex items-center justify-center transition-all ${
                  allDone ? 'bg-go-success/15 text-go-success' : 'bg-go-surface/60 text-go-muted/60 hover:text-go-blue hover:bg-go-surface2/60'
                }`}
                title={cat.name}
              >
                {categoryIcons[cat.name]}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-40 max-md:shadow-xl w-72 bg-go-darker border-r border-go-border/60 flex flex-col shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-go-border/60">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={onGoToDashboard}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            title="Go to Progress Dashboard"
          >
            <span className="text-go-blue font-bold text-lg font-mono tracking-tight">Go</span>
            <span className="text-go-text font-bold text-lg tracking-tight">Dojo</span>
          </button>
          <div className="flex items-center gap-1">
            <button
              onClick={onGoToDashboard}
              title="Progress Dashboard"
              className={`w-7 h-7 rounded-md flex items-center justify-center text-sm transition-all ${
                !selectedExercise
                  ? 'bg-go-blue/15 text-go-blue'
                  : 'text-go-muted hover:text-go-blue hover:bg-go-surface2/60'
              }`}
            >
              &#11041;
            </button>
            <button onClick={onToggleCollapse} className="text-go-muted hover:text-go-blue transition-colors text-sm w-7 h-7 flex items-center justify-center rounded-md hover:bg-go-surface2/60" title="Collapse sidebar">
              &#9776;
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-3">
          <div className="flex justify-between text-[11px] text-go-muted mb-1.5">
            <span className="tabular-nums">{completedCount}/{totalCount} exercises</span>
            <span className="tabular-nums">{pct}%</span>
          </div>
          <div className="h-1.5 bg-go-surface rounded-full overflow-hidden mb-3">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${pct}%`,
                background: 'linear-gradient(90deg, rgb(var(--color-go-blue)), rgb(var(--color-go-cyan)))',
              }}
            />
          </div>

          {/* Belt Badge */}
          <div className="flex items-center gap-2 p-2.5 rounded-lg border-2" style={{
            borderColor: currentBelt.color,
            background: `color-mix(in srgb, ${currentBelt.color} 6%, transparent)`,
            boxShadow: `0 0 12px ${currentBelt.color}30`,
          }}>
            <div className="text-xl">🥋</div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-bold tracking-widest uppercase" style={{ color: currentBelt.color }}>
                {currentBelt.name}
              </div>
              <div className="text-[11px] text-go-muted/80 font-light">{currentBelt.kanji}</div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search exercises..."
            value={searchQuery}
            onChange={(e) => onSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-go-surface/60 border border-go-border/60 rounded-lg text-xs text-go-text placeholder-go-muted/40 focus:outline-none focus:border-go-blue/40 focus:bg-go-surface/80 transition-all"
          />
          <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-go-muted/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-1 mt-2.5">
          <button
            onClick={() => onFilterCategory('all')}
            className={`px-2 py-0.5 text-[11px] rounded-md transition-all ${filterCategory === 'all' ? 'bg-go-blue/20 text-go-blue border border-go-blue/30' : 'bg-go-surface/40 text-go-muted/60 hover:text-go-text border border-transparent'}`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => onFilterCategory('bookmarks')}
            title="Bookmarked exercises"
            className={`px-2 py-0.5 text-[11px] rounded-md transition-all ${
              filterCategory === 'bookmarks'
                ? 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30'
                : 'bg-go-surface/40 text-go-muted/60 hover:text-yellow-400/80 border border-transparent'
            }`}
          >
            &#9733; {bookmarkCount > 0 ? bookmarkCount : ''}
          </button>
          {onStartTest && (
            <button
              type="button"
              onClick={onStartTest}
              disabled={bookmarkCount === 0}
              title={bookmarkCount === 0 ? 'Bookmark exercises to enable test mode' : 'Quiz: random bookmarked exercise, no hints'}
              className={`px-2 py-0.5 text-[11px] rounded-md transition-all ${
                testModeActive
                  ? 'bg-go-blue/20 text-go-blue border border-go-blue/30'
                  : bookmarkCount === 0
                  ? 'bg-go-surface/20 text-go-muted/30 cursor-not-allowed border border-transparent'
                  : 'bg-go-surface/40 text-go-muted/60 hover:text-go-blue border border-transparent'
              }`}
            >
              &#127919; Test
            </button>
          )}
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => onFilterCategory(cat.name)}
              className={`px-2 py-0.5 text-[11px] rounded-md transition-all font-mono ${filterCategory === cat.name ? 'bg-go-blue/20 text-go-blue border border-go-blue/30' : 'bg-go-surface/40 text-go-muted/60 hover:text-go-text border border-transparent'}`}
            >
              {categoryIcons[cat.name]}
            </button>
          ))}
        </div>
      </div>

      {/* Exercise list */}
      <div className="flex-1 overflow-y-auto" ref={scrollContainerRef}>
        {filterCategory === 'bookmarks' && bookmarkCount === 0 && (
          <div className="px-4 py-10 text-center text-go-muted text-xs animate-fade-in">
            <div className="text-2xl mb-2 opacity-40">&#9734;</div>
            <p>No bookmarks yet.</p>
            <p className="text-[11px] mt-1.5 text-go-muted/50 leading-relaxed">Open an exercise and click the star to save it here.</p>
          </div>
        )}
        {categories.map((c) => c.name).filter((c) => c in grouped).map((category) => {
          const exs = grouped[category]
          const catWsProjects = workspaceProjects.filter((p) => p.category === category)
          const wsStepsDone = catWsProjects.reduce(
            (n, p) => n + p.steps.filter((s) => progress.completed[s.id]).length, 0
          )
          const wsStepsTotal = catWsProjects.reduce((n, p) => n + p.steps.length, 0)
          const catDone = exs.filter((e) => progress.completed[e.id]).length + wsStepsDone
          const catTotal = exs.length + wsStepsTotal
          const items = groupByProject(exs)

          return (
            <div key={category} className="border-b border-go-border/30">
              <div className="px-4 py-2 text-[10px] font-semibold text-go-muted/60 uppercase tracking-widest bg-go-surface/20 sticky top-0 z-10 backdrop-blur-sm flex items-center justify-between">
                <span>
                  <span className="font-mono mr-1.5">{categoryIcons[category]}</span>
                  {category}
                </span>
                <span className="font-normal tabular-nums">{catDone}/{catTotal}</span>
              </div>

              <div className="py-0.5">
                {catWsProjects.map((proj) => (
                  <WorkspaceProjectRow
                    key={proj.projectId}
                    project={proj}
                    activeProjectId={activeProjectId}
                    progress={progress}
                    onSelectProject={onSelectProject}
                  />
                ))}
                {items.map((item) => {
                  if (isProjectGroup(item)) {
                    return (
                      <ProjectRow
                        key={item.projectId}
                        group={item}
                        selectedExercise={selectedExercise}
                        progress={progress}
                        bookmarks={bookmarks}
                        status={status}
                        onSelectExercise={onSelectExercise}
                      />
                    )
                  }
                  const ex = item
                  const done = !!progress.completed[ex.id]
                  const active = selectedExercise?.id === ex.id
                  const exStatus = status[ex.id] ?? 'available'
                  const locked = exStatus === 'locked'

                  return (
                    <button
                      key={ex.id}
                      data-exercise-id={ex.id}
                      onClick={() => onSelectExercise(ex)}
                      title={locked ? 'Locked — click to see prerequisites' : undefined}
                      className={`w-full text-left px-4 py-2 text-xs flex items-center gap-2.5 transition-all hover:bg-go-surface2/30 rounded-sm ${
                        active ? 'bg-go-surface2/40 sidebar-item-active' : ''
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] shrink-0 transition-all ${
                        done
                          ? 'bg-go-success/90 text-white'
                          : locked
                          ? 'bg-transparent border-[1.5px] border-dashed border-go-muted/40 text-go-muted/50'
                          : exStatus === 'available'
                          ? 'bg-go-blue/10 border-[1.5px] border-go-blue/50 text-go-blue'
                          : 'bg-go-surface/80 border-[1.5px] border-go-border/50 text-go-muted/50'
                      }`}>
                        {done ? '✓' : ''}
                      </span>
                      <span className={`truncate transition-colors ${
                        active ? 'text-go-text font-medium' :
                        locked ? 'text-go-muted/35' :
                        exStatus === 'available' ? 'text-go-text/75' :
                        'text-go-muted/60'
                      }`}>
                        {ex.title}
                      </span>
                      <span className="ml-auto flex items-center gap-1 shrink-0">
                        {bookmarks[ex.id] && (
                          <span className="text-[10px] text-yellow-400/80">&#9733;</span>
                        )}
                        {locked && (
                          <span className="text-[10px] text-go-muted/40">&#128274;</span>
                        )}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
