import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { Exercise, Category, ProgressData, RunResult, ExerciseStatus, ExerciseUi, WorkspaceProject, ProjectStep } from './types'
import { getAllExercises, getCategories, getAllWorkspaceProjects } from './exercises'
import { computeStatus, REQUIRES, PREREQ_HINTS } from './data/dependencies'
import Sidebar from './components/Sidebar'
import EditorPanel from './components/EditorPanel'
import WorkspaceEditor from './components/WorkspaceEditor'
import OutputPanel from './components/OutputPanel'
import ExerciseInfo from './components/ExerciseInfo'
import StepPanel from './components/StepPanel'
import PaneTabs, { type Pane } from './components/PaneTabs'
import ProgressDashboard from './components/ProgressDashboard'
import ChallengesView from './components/ChallengesView'
import ProblemInfo from './components/ProblemInfo'
import Toast from './components/Toast'
import { useNarrow } from './hooks/useNarrow'
import { useWorkspace } from './hooks/useWorkspace'
import { getAllProblems } from './data/problems'

// Stub API for browser-only environments (when window.api doesn't exist)
if (typeof window !== 'undefined' && !window.api) {
  (window as any).api = {
    runExercise: async () => ({ passed: false, output: '', error: 'Not in Electron' }),
    runMultiFileExercise: async () => ({ passed: false, output: '', error: 'Not in Electron' }),
    checkGo: async () => ({ installed: true, version: 'dev' }),
    loadProgress: async () => ({}),
    saveProgress: async () => true,
    workspace: {
      init: async () => {},
      load: async () => ({}),
      readFile: async () => '',
      writeFile: async () => {},
      createFile: async () => {},
      deleteFile: async () => {},
      renameFile: async () => {},
      runTests: async () => ({ passed: false, output: '', error: '' }),
      runBuild: async () => ({ passed: false, output: '', error: '' }),
      openInFinder: async () => {},
    },
  }
}

type BeltRank = {
  name: string
  kanji: string
  color: string
  minPct: number
}

const BELTS: BeltRank[] = [
  { name: 'White Belt',  kanji: '白帯', color: '#e8e4dc', minPct: 0 },
  { name: 'Yellow Belt', kanji: '黄帯', color: '#f5c542', minPct: 11 },
  { name: 'Green Belt',  kanji: '緑帯', color: '#2dd4a0', minPct: 26 },
  { name: 'Blue Belt',   kanji: '青帯', color: '#00ADD8', minPct: 41 },
  { name: 'Purple Belt',  kanji: '紫帯', color: '#a855f7', minPct: 56 },
  { name: 'Brown Belt',  kanji: '茶帯', color: '#b87333', minPct: 71 },
  { name: 'Black Belt',  kanji: '黒帯', color: '#c0b8a8', minPct: 86 },
]

function getBelt(pct: number): BeltRank {
  for (let i = BELTS.length - 1; i >= 0; i--) {
    if (pct >= BELTS[i].minPct) return BELTS[i]
  }
  return BELTS[0]
}

type AppMode = 'learning' | 'challenges'

export default function App() {
  const [mode, setMode] = useState<AppMode>('learning')
  const [rawExercises] = useState<Exercise[]>(getAllExercises())
  const [wsProjects] = useState<WorkspaceProject[]>(getAllWorkspaceProjects())
  const [categories] = useState<{ name: Category; count: number }[]>(getCategories())
  const [problems] = useState(getAllProblems())
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
  const [selectedProblem, setSelectedProblem] = useState<any>(null)
  const [activeProject, setActiveProject] = useState<WorkspaceProject | null>(null)
  const [activeStep, setActiveStep] = useState<ProjectStep | null>(null)
  const [currentCode, setCurrentCode] = useState('')
  const [output, setOutput] = useState<RunResult | null>(null)
  const [running, setRunning] = useState(false)
  const [progress, setProgress] = useState<ProgressData>({
    completed: {},
    drafts: {},
    submitted: {},
    bookmarks: {},
  })
  const [showHints, setShowHints] = useState(false)
  const [hintIndex, setHintIndex] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const [goVersion, setGoVersion] = useState<string | null>(null)
  const [filterCategory, setFilterCategory] = useState<Category | 'all' | 'bookmarks'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [lockedExercise, setLockedExercise] = useState<{ id: string; title: string } | null>(null)
  const [testMode, setTestMode] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'paper'>(() =>
    (localStorage.getItem('go-dojo-theme') as 'dark' | 'paper') || 'dark'
  )
  const [dyslexicFont, setDyslexicFont] = useState<boolean>(() =>
    localStorage.getItem('go-dojo-font-dyslexic') === '1'
  )
  const [toast, setToast] = useState<{ type: string; belt?: BeltRank } | null>(null)
  const prevBeltRef = useRef<BeltRank | null>(null)
  const [leftColumnWidth, setLeftColumnWidth] = useState<number>(() => {
    const saved = localStorage.getItem('go-dojo-left-column-width')
    return saved ? parseInt(saved, 10) : 380
  })
  const [exerciseInfoHeight, setExerciseInfoHeight] = useState<number>(() => {
    const saved = localStorage.getItem('go-dojo-exercise-info-height')
    return saved ? parseInt(saved, 10) : 200
  })
  const [isResizing, setIsResizing] = useState(false)
  const [isResizingVertical, setIsResizingVertical] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const wsExerciseShim = useMemo<Exercise | null>(() => {
    if (!activeProject || !activeStep) return null
    return {
      id: activeStep.id,
      title: activeStep.title,
      category: activeProject.category,
      subcategory: activeProject.subcategory,
      difficulty: activeStep.difficulty,
      order: activeProject.order,
      description: activeStep.description,
      code: '',
      testCode: '',
      solution: activeStep.solution,
      hints: activeStep.hints,
      workspaceId: activeProject.projectId,
      workspaceScaffold: {
        ...activeProject.workspaceScaffold,
        testFiles: activeStep.testFiles,
      },
      testRunPattern: activeStep.testRunPattern,
    }
  }, [activeProject, activeStep])
  const ws = useWorkspace(wsExerciseShim)

  useEffect(() => {
    document.body.classList.toggle('theme-paper', theme === 'paper')
    localStorage.setItem('go-dojo-theme', theme)
  }, [theme])
  useEffect(() => {
    document.body.classList.toggle('font-dyslexic', dyslexicFont)
    localStorage.setItem('go-dojo-font-dyslexic', dyslexicFont ? '1' : '0')
  }, [dyslexicFont])
  const editorRef = useRef<any>(null)
  const progressRef = useRef(progress)
  const currentCodeRef = useRef(currentCode)

  useEffect(() => {
    progressRef.current = progress
  }, [progress])
  useEffect(() => {
    currentCodeRef.current = currentCode
  }, [currentCode])

  // Merge requires/prereqHints into exercises
  const exercises = useMemo<Exercise[]>(() => {
    return rawExercises.map((ex) => ({
      ...ex,
      requires: REQUIRES[ex.id] ?? [],
      prereqHints: PREREQ_HINTS[ex.id] ?? [],
    }))
  }, [rawExercises])

  // Compute exercise status whenever progress changes
  const status = useMemo<Record<string, ExerciseStatus>>(() => {
    const allIds = exercises.map((e) => e.id)
    return computeStatus(allIds, progress.completed)
  }, [exercises, progress.completed])

  const exerciseUi = progress.exerciseUi ?? {}
  // Phones show one pane at a time, and open the sidebar over the page.
  const narrow = useNarrow()
  const [narrowPane, setNarrowPane] = useState<Pane>('guide')
  const [narrowSidebarOpen, setNarrowSidebarOpen] = useState(false)
  const leftColumnCollapsed = !narrow && (exerciseUi.leftColumnCollapsed ?? false)
  const outputCollapsed = exerciseUi.outputCollapsed ?? false
  const sidebarCollapsed = narrow ? !narrowSidebarOpen : exerciseUi.sidebarCollapsed ?? false

  const toggleExerciseUi = useCallback(
    (key: keyof ExerciseUi) => {
      setProgress((prev) => {
        const u = prev.exerciseUi ?? {}
        const cur = u[key] ?? false
        const next: ProgressData = {
          ...prev,
          exerciseUi: { ...u, [key]: !cur },
        }
        void window.api.saveProgress(next)
        return next
      })
    },
    []
  )

  // Going to another page starts with its guide, sidebar closed
  useEffect(() => {
    setNarrowPane('guide')
    setNarrowSidebarOpen(false)
  }, [selectedExercise, activeProject, activeStep])

  // Load progress and check Go on mount
  useEffect(() => {
    if (!window.api) return
    window.api.checkGo().then((result) => {
      if (result.installed) setGoVersion(result.version)
    })
    window.api.loadProgress().then((data) => {
      if (!data || typeof data !== 'object') return
      const legacy = (data as { userCode?: Record<string, string> }).userCode || {}
      const drafts = { ...legacy, ...((data as { drafts?: Record<string, string> }).drafts || {}) }
      setProgress({
        completed: (data as { completed?: Record<string, boolean> }).completed || {},
        drafts,
        submitted: (data as { submitted?: Record<string, string> }).submitted || {},
        bookmarks: (data as { bookmarks?: Record<string, boolean> }).bookmarks || {},
        exerciseUi:
          (data as { exerciseUi?: ExerciseUi }).exerciseUi &&
          typeof (data as { exerciseUi?: ExerciseUi }).exerciseUi === 'object'
            ? (data as { exerciseUi: ExerciseUi }).exerciseUi
            : {},
      })
    })
  }, [])

  const selectExercise = useCallback(
    async (exercise: Exercise, opts?: { freshCode?: string }) => {
      if (status[exercise.id] === 'locked') {
        setLockedExercise(exercise)
        return
      }

      // If filtered out by category, reveal it
      if (filterCategory !== 'all' && filterCategory !== 'bookmarks' && filterCategory !== exercise.category) {
        setFilterCategory(exercise.category)
      }

      let stored = progressRef.current
      // Persist the leaving exercise's draft — but NOT if we're in test mode,
      // where currentCode is the comment-stripped scratchpad and would clobber
      // the real draft.
      if (selectedExercise && selectedExercise.id !== exercise.id && !testMode) {
        const next: ProgressData = {
          ...stored,
          drafts: { ...stored.drafts, [selectedExercise.id]: currentCodeRef.current },
        }
        await window.api.saveProgress(next)
        setProgress(next)
        stored = next
        progressRef.current = next
      }

      setSelectedExercise(exercise)
      setActiveProject(null)
      setActiveStep(null)
      setOutput(null)
      setShowHints(false)
      setHintIndex(0)
      setShowSolution(false)

      if (opts?.freshCode != null) {
        setCurrentCode(opts.freshCode)
      } else {
        const draft = stored.drafts?.[exercise.id]
        const submitted = stored.submitted?.[exercise.id]
        setCurrentCode(draft ?? submitted ?? exercise.code)
      }
    },
    [status, exercises, selectedExercise, testMode]
  )

  const selectProject = useCallback((project: WorkspaceProject) => {
    const first = project.steps[0]
    const { completed } = progressRef.current
    // Locked until the prerequisites are done, unless the project was already started.
    const started = project.steps.some((s) => completed[s.id])
    if (!started && !first.requires.every((id) => completed[id])) {
      setLockedExercise({ id: first.id, title: project.title })
      return
    }
    setSelectedExercise(null)
    setActiveProject(project)
    setActiveStep(first)
    setOutput(null)
    setShowHints(false)
    setHintIndex(0)
    setShowSolution(false)
  }, [])

  const selectStep = useCallback((step: ProjectStep) => {
    setActiveStep(step)
    setOutput(null)
    setShowHints(false)
    setHintIndex(0)
    setShowSolution(false)
  }, [])

  const goToDashboard = useCallback(() => {
    if (selectedExercise && !testMode) {
      const prev = progressRef.current
      const next: ProgressData = {
        ...prev,
        drafts: { ...prev.drafts, [selectedExercise.id]: currentCodeRef.current },
      }
      void window.api.saveProgress(next)
      setProgress(next)
      progressRef.current = next
    }
    if (testMode) setTestMode(false)
    setSelectedExercise(null)
    setActiveProject(null)
    setActiveStep(null)
  }, [selectedExercise, testMode])

  // Autosave draft while editing (debounced) — skipped in test mode so the
  // real draft/submitted solution isn't clobbered by a test-mode rewrite.
  useEffect(() => {
    if (!selectedExercise || testMode) return
    const id = selectedExercise.id
    const code = currentCode
    const t = window.setTimeout(() => {
      const prev = progressRef.current
      if (prev.drafts?.[id] === code) return
      const next: ProgressData = {
        ...prev,
        drafts: { ...prev.drafts, [id]: code },
      }
      void window.api.saveProgress(next)
      setProgress(next)
      progressRef.current = next
    }, 1500)
    return () => clearTimeout(t)
  }, [currentCode, selectedExercise, testMode])

  const runCode = useCallback(async () => {
    setNarrowPane('guide') // where the test output is
    if (activeProject && activeStep) {
      if (ws.running) return
      const result = await ws.runTests()
      if (result.passed) {
        const prev = progressRef.current
        const next: ProgressData = {
          ...prev,
          completed: { ...prev.completed, [activeStep.id]: true },
        }
        setProgress(next)
        progressRef.current = next
        await window.api.saveProgress(next)
      }
      return
    }

    if (selectedProblem && !selectedExercise) {
      if (running) return
      setRunning(true)
      setOutput(null)
      try {
        const result = await window.api.runExercise(
          currentCode,
          selectedProblem.testCode,
          selectedProblem.goMod
        )
        setOutput(result)
        if (result.passed) {
          const prev = progressRef.current
          const next: ProgressData = {
            ...prev,
            completed: { ...prev.completed, [selectedProblem.id]: true },
          }
          setProgress(next)
          progressRef.current = next
          await window.api.saveProgress(next)
        }
      } catch (err: any) {
        setOutput({ passed: false, output: '', error: err.message })
      } finally {
        setRunning(false)
      }
      return
    }

    if (!selectedExercise || running) return

    setRunning(true)
    setOutput(null)
    const id = selectedExercise.id

    try {
      const prev = progressRef.current
      const withDraft: ProgressData = testMode
        ? prev
        : { ...prev, drafts: { ...prev.drafts, [id]: currentCode } }
      if (!testMode) {
        setProgress(withDraft)
        progressRef.current = withDraft
        await window.api.saveProgress(withDraft)
      }

      const result = await window.api.runExercise(
        currentCode,
        selectedExercise.testCode,
        selectedExercise.goMod
      )

      setOutput(result)

      if (result.passed && !testMode) {
        const next: ProgressData = {
          ...withDraft,
          completed: { ...withDraft.completed, [id]: true },
          drafts: { ...withDraft.drafts, [id]: currentCode },
          submitted: { ...withDraft.submitted, [id]: currentCode },
        }
        setProgress(next)
        progressRef.current = next
        await window.api.saveProgress(next)
      } else if (result.passed && testMode) {
        const next: ProgressData = {
          ...prev,
          completed: { ...prev.completed, [id]: true },
        }
        setProgress(next)
        progressRef.current = next
        await window.api.saveProgress(next)
      }
    } catch (err: any) {
      setOutput({ passed: false, output: '', error: err.message })
    } finally {
      setRunning(false)
    }
  }, [selectedExercise, selectedProblem, currentCode, running, testMode, activeProject, activeStep, ws])

  const resetExercise = useCallback(async () => {
    if (!selectedExercise) return
    const id = selectedExercise.id
    const prev = progressRef.current
    const drafts = { ...prev.drafts }
    delete drafts[id]
    const next: ProgressData = { ...prev, drafts }
    setProgress(next)
    progressRef.current = next
    await window.api.saveProgress(next)
    setCurrentCode(selectedExercise.code)
    setOutput(null)
    setShowHints(false)
    setHintIndex(0)
    setShowSolution(false)
  }, [selectedExercise])

  const nextExercise = useCallback(() => {
    if (!selectedExercise) return
    const filtered = getFilteredExercises()
    const idx = filtered.findIndex((e) => e.id === selectedExercise.id)
    if (idx < filtered.length - 1) {
      selectExercise(filtered[idx + 1])
    }
  }, [selectedExercise, filterCategory, searchQuery, status, progress.bookmarks, exercises, selectExercise])

  const prevExercise = useCallback(() => {
    if (!selectedExercise) return
    const filtered = getFilteredExercises()
    const idx = filtered.findIndex((e) => e.id === selectedExercise.id)
    if (idx > 0) {
      selectExercise(filtered[idx - 1])
    }
  }, [selectedExercise, filterCategory, searchQuery, status, progress.bookmarks, exercises, selectExercise])

  // Strip Go comments — test mode hides them so the user gets a blank canvas.
  // Preserves strings (// or /* inside a string literal stays intact).
  const stripGoComments = (src: string): string => {
    let out = ''
    let i = 0
    const n = src.length
    while (i < n) {
      const c = src[i]
      // double-quoted string
      if (c === '"') {
        out += c; i++
        while (i < n && src[i] !== '"') {
          if (src[i] === '\\' && i + 1 < n) { out += src[i] + src[i+1]; i += 2; continue }
          out += src[i]; i++
        }
        if (i < n) { out += src[i]; i++ }
        continue
      }
      // raw string
      if (c === '`') {
        out += c; i++
        while (i < n && src[i] !== '`') { out += src[i]; i++ }
        if (i < n) { out += src[i]; i++ }
        continue
      }
      // line comment
      if (c === '/' && src[i+1] === '/') {
        while (i < n && src[i] !== '\n') i++
        continue
      }
      // block comment
      if (c === '/' && src[i+1] === '*') {
        i += 2
        while (i < n && !(src[i] === '*' && src[i+1] === '/')) i++
        i += 2
        continue
      }
      out += c; i++
    }
    // Collapse runs of blank lines and trim trailing whitespace per line
    return out
      .split('\n')
      .map((line) => line.replace(/[ \t]+$/, ''))
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
  }

  const pickRandomBookmark = useCallback((excludeId?: string) => {
    const bookmarkIds = Object.keys(progressRef.current.bookmarks ?? {}).filter(
      (id) => progressRef.current.bookmarks?.[id]
    )
    const candidates = bookmarkIds
      .filter((id) => id !== excludeId)
      .map((id) => exercises.find((e) => e.id === id))
      .filter((e): e is Exercise => !!e && status[e.id] !== 'locked')
    if (candidates.length === 0) {
      // fallback: include the excluded one if it's the only bookmark
      const all = bookmarkIds
        .map((id) => exercises.find((e) => e.id === id))
        .filter((e): e is Exercise => !!e && status[e.id] !== 'locked')
      if (all.length === 0) return null
      return all[Math.floor(Math.random() * all.length)]
    }
    return candidates[Math.floor(Math.random() * candidates.length)]
  }, [exercises, status])

  const startTestMode = useCallback(() => {
    const next = pickRandomBookmark(selectedExercise?.id)
    if (!next) return
    setTestMode(true)
    setShowHints(false)
    setShowSolution(false)
    selectExercise(next, { freshCode: stripGoComments(next.code) })
  }, [pickRandomBookmark, selectExercise, selectedExercise?.id])

  const nextRandomTest = useCallback(() => {
    const next = pickRandomBookmark(selectedExercise?.id)
    if (!next) { setTestMode(false); return }
    selectExercise(next, { freshCode: stripGoComments(next.code) })
  }, [pickRandomBookmark, selectExercise, selectedExercise?.id])

  const exitTestMode = useCallback(() => {
    setTestMode(false)
    // Restore the saved draft/submitted solution for the current exercise
    if (selectedExercise) {
      const stored = progressRef.current
      const draft = stored.drafts?.[selectedExercise.id]
      const submitted = stored.submitted?.[selectedExercise.id]
      setCurrentCode(draft ?? submitted ?? selectedExercise.code)
    }
  }, [selectedExercise])

  const toggleBookmark = useCallback(
    async (exerciseId: string) => {
      const marks = { ...(progress.bookmarks ?? {}) }
      if (marks[exerciseId]) {
        delete marks[exerciseId]
      } else {
        marks[exerciseId] = true
      }
      const newProgress: ProgressData = { ...progress, bookmarks: marks }
      setProgress(newProgress)
      await window.api.saveProgress(newProgress)
    },
    [progress]
  )

  function getFilteredExercises() {
    let filtered = exercises
    if (filterCategory === 'bookmarks') {
      const bm = progress.bookmarks ?? {}
      filtered = exercises.filter((e) => bm[e.id])
    } else if (filterCategory !== 'all') {
      filtered = filtered.filter((e) => e.category === filterCategory)
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.subcategory.toLowerCase().includes(q)
      )
    }
    return filtered
  }

  const filteredExercises = getFilteredExercises()
  const wsStepIds = useMemo(() => wsProjects.flatMap((p) => p.steps.map((s) => s.id)), [wsProjects])
  const allTrackableIds = useMemo(() => [...exercises.map((e) => e.id), ...wsStepIds], [exercises, wsStepIds])
  const completedCount = allTrackableIds.filter((id) => progress.completed[id]).length
  const totalCount = allTrackableIds.length
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
  const currentBelt = getBelt(progressPct)

  // Detect belt unlocks
  useEffect(() => {
    if (prevBeltRef.current && prevBeltRef.current.name !== currentBelt.name) {
      setToast({ type: 'belt', belt: currentBelt })
    }
    prevBeltRef.current = currentBelt
  }, [currentBelt])

  const solutionMatchesSubmitted = useMemo(() => {
    if (!selectedExercise) return false
    const sid = selectedExercise.id
    const sub = progress.submitted?.[sid]
    return !!progress.completed[sid] && sub != null && currentCode === sub
  }, [selectedExercise, progress.submitted, progress.completed, currentCode])

  // Handle horizontal panel resizing
  useEffect(() => {
    if (!isResizing) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const newWidth = e.clientX - rect.left
      const minWidth = 250
      const maxWidth = rect.width - 300
      if (newWidth >= minWidth && newWidth <= maxWidth) {
        setLeftColumnWidth(newWidth)
      }
    }

    const handleMouseUp = () => {
      setIsResizing(false)
      localStorage.setItem('go-dojo-left-column-width', leftColumnWidth.toString())
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizing, leftColumnWidth])

  // Handle vertical panel resizing (exercise info vs output)
  useEffect(() => {
    if (!isResizingVertical) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const newHeight = e.clientY - rect.top
      const minHeight = 100
      const maxHeight = rect.height - 100
      if (newHeight >= minHeight && newHeight <= maxHeight) {
        setExerciseInfoHeight(newHeight)
      }
    }

    const handleMouseUp = () => {
      setIsResizingVertical(false)
      localStorage.setItem('go-dojo-exercise-info-height', exerciseInfoHeight.toString())
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizingVertical, exerciseInfoHeight])

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault()
        runCode()
      }
      // In a browser this shortcut must keep reloading the page.
      if (window.api.platform === 'desktop' && (e.metaKey || e.ctrlKey) && e.key === 'r') {
        e.preventDefault()
        resetExercise()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [runCode, resetExercise])

  // Option/Alt+Enter: next exercise. Captured before the editor sees it, so it never types into the code.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || e.key !== 'Enter') return
      if (mode !== 'learning' || activeProject || !selectedExercise) return
      e.preventDefault()
      e.stopPropagation()
      if (e.repeat) return
      if (testMode) nextRandomTest()
      else nextExercise()
    }
    window.addEventListener('keydown', handler, true)
    return () => window.removeEventListener('keydown', handler, true)
  }, [mode, activeProject, selectedExercise, testMode, nextRandomTest, nextExercise])

  // Handle problem selection in challenges mode
  const handleSelectProblem = useCallback(
    (problem: any) => {
      setSelectedProblem(problem)
      setCurrentCode(problem.code || '')
      setOutput(null)
      setShowHints(false)
      setShowSolution(false)
    },
    []
  )

  if (!goVersion) {
    return (
      <div className="h-screen flex items-center justify-center bg-go-darker">
        <div className="text-center space-y-5 animate-fade-in max-w-sm mx-auto px-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-go-surface/60 border border-go-border/60 flex items-center justify-center text-3xl">
            &#128533;
          </div>
          <h1 className="text-xl font-bold text-go-text tracking-tight">Go Not Found</h1>
          <p className="text-go-muted text-sm leading-relaxed">
            Go Dojo requires Go to be installed on your system.
            Install it from{' '}
            <a href="https://go.dev/dl/" className="text-go-blue hover:text-go-cyan transition-colors">
              go.dev/dl
            </a>{' '}
            and restart the app.
          </p>
        </div>
      </div>
    )
  }

  const modeTabs = (
    <div className="h-12 border-b border-go-border/60 flex items-center px-4 bg-go-darker gap-1 shrink-0">
      <button
        onClick={() => setMode('learning')}
        className="px-4 py-2 text-sm font-semibold rounded-t transition-all text-go-muted hover:text-go-text hover:bg-go-surface2/40"
      >
        📚 Learning
      </button>
      <button
        onClick={() => setMode('challenges')}
        className="px-4 py-2 text-sm font-semibold rounded-t transition-all text-go-blue bg-go-surface2/60 border-b-2 border-go-blue/60"
      >
        ⚡ Challenges
      </button>
    </div>
  )

  // Show challenges view in challenges mode
  if (mode === 'challenges') {
    if (!selectedProblem) {
      return (
        <div className="h-screen flex flex-col bg-go-darker">
          {modeTabs}
          <div className="flex-1 overflow-hidden">
            <ChallengesView
              problems={problems}
              completed={progress.completed}
              onSelectProblem={handleSelectProblem}
            />
          </div>
        </div>
      )
    }

    // Problem editor layout — mirrors the learning tab exercise view
    const isSolved = !!progress.completed[selectedProblem.id]
    return (
      <div className="h-screen flex flex-col bg-go-darker overflow-hidden">
        {modeTabs}

        {/* Top bar */}
        <div className="h-11 border-b border-go-border/60 flex items-center px-4 justify-between bg-go-darker shrink-0">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => { setSelectedProblem(null); setOutput(null) }}
              className="text-go-muted/50 hover:text-go-text transition-colors text-xs px-1.5 py-1 rounded-md hover:bg-go-surface2/30"
            >
              &#8592; Problems
            </button>
            <div className="flex items-center gap-2">
              <span className={`inline-block w-2 h-2 rounded-full ${isSolved ? 'bg-go-success' : 'bg-go-muted/40'}`} />
              <span className="font-semibold text-go-text text-sm tracking-tight">{selectedProblem.title}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                selectedProblem.difficulty === 'easy' ? 'bg-green-900/40 text-green-400' :
                selectedProblem.difficulty === 'medium' ? 'bg-yellow-900/40 text-yellow-400' :
                'bg-red-900/40 text-red-400'
              }`}>
                {selectedProblem.difficulty}
              </span>
              {isSolved && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-go-success/15 text-go-success/90 border border-go-success/25">
                  Solved
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'paper' : 'dark')}
              className="px-2 py-1.5 text-xs bg-go-surface hover:bg-go-surface2 border border-go-border rounded-md text-go-muted hover:text-go-text transition-all"
              title={theme === 'dark' ? 'Switch to paper theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? '☽' : '☼'}
            </button>
            <button
              onClick={() => {
                setCurrentCode(selectedProblem.code)
                setOutput(null)
              }}
              className="px-2.5 py-1.5 text-xs bg-go-surface/40 hover:bg-go-surface2/60 border border-go-border/30 rounded-lg text-go-muted/60 hover:text-go-text transition-all"
            >
              Reset
            </button>
            <button
              onClick={() => { setShowHints(!showHints); setShowSolution(false) }}
              className="px-2.5 py-1.5 text-xs bg-go-surface/40 hover:bg-go-surface2/60 border border-go-border/30 rounded-lg text-go-muted/60 hover:text-go-text transition-all"
            >
              {showHints ? 'Hide Hints' : 'Hints'}
            </button>
            <button
              onClick={() => { setShowSolution(!showSolution); setShowHints(false) }}
              className="px-2.5 py-1.5 text-xs bg-go-surface/40 hover:bg-go-surface2/60 border border-go-border/30 rounded-lg text-go-muted/60 hover:text-go-text transition-all"
            >
              {showSolution ? 'Hide Solution' : 'Solution'}
            </button>
            <button
              onClick={runCode}
              disabled={running}
              className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
                running
                  ? 'bg-go-surface text-go-muted cursor-not-allowed'
                  : 'bg-go-blue hover:bg-go-cyan text-white pulse-glow'
              }`}
              title="Run (Cmd+Enter)"
            >
              {running ? 'Running...' : '▶ Run Tests'}
            </button>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 flex min-h-0 w-full overflow-hidden" ref={containerRef}>
          {/* Left: problem info + output */}
          <div
            className="h-full flex flex-col border-r border-go-border/60 shrink-0 overflow-hidden"
            style={{ width: `${leftColumnWidth}px` }}
          >
            <div className="h-9 flex items-center px-3 bg-go-surface/30 text-xs shrink-0 border-b border-go-border/60/50">
              <span className="font-semibold text-go-text">Problem</span>
            </div>
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <div
                className={outputCollapsed ? 'flex-1 min-h-0 overflow-hidden flex flex-col' : 'overflow-hidden flex flex-col flex-shrink-0'}
                style={outputCollapsed ? undefined : { height: `${exerciseInfoHeight}px` }}
              >
                <ProblemInfo
                  problem={selectedProblem}
                  completed={progress.completed}
                  showHints={showHints}
                  hintIndex={hintIndex}
                  showSolution={showSolution}
                  onNextHint={() => setHintIndex(Math.min(hintIndex + 1, selectedProblem.hints.length - 1))}
                />
              </div>
              {!outputCollapsed && (
                <div
                  onMouseDown={() => setIsResizingVertical(true)}
                  className="h-1 shrink-0 hover:bg-go-blue/40 bg-go-border/20 cursor-row-resize transition-colors active:bg-go-blue/60"
                />
              )}
              <div className={`flex flex-col min-h-0 ${outputCollapsed ? 'shrink-0' : 'flex-1'}`}>
                <OutputPanel
                  output={output}
                  running={running}
                  collapsed={outputCollapsed}
                  onToggleCollapse={() => toggleExerciseUi('outputCollapsed')}
                />
              </div>
            </div>
          </div>

          {/* Resize handle */}
          <div
            onMouseDown={() => setIsResizing(true)}
            className="w-1 shrink-0 hover:bg-go-blue/40 bg-go-border/20 cursor-col-resize transition-colors active:bg-go-blue/60"
          />

          {/* Right: editor */}
          <div className="flex-1 min-w-0 h-full overflow-hidden">
            <EditorPanel
              code={currentCode}
              onChange={setCurrentCode}
              editorRef={editorRef}
            />
          </div>
        </div>
      </div>
    )
  }

  const learningModeTabs = (
    <div className="h-12 border-b border-go-border/60 flex items-center px-4 bg-go-darker gap-1 shrink-0">
      <button
        onClick={() => setMode('learning')}
        className="px-4 py-2 text-sm font-semibold rounded-t transition-all text-go-blue bg-go-surface2/60 border-b-2 border-go-blue/60"
      >
        📚 Learning
      </button>
      <button
        onClick={() => setMode('challenges')}
        className="px-4 py-2 text-sm font-semibold rounded-t transition-all text-go-muted hover:text-go-text hover:bg-go-surface2/40"
      >
        ⚡ Challenges
      </button>
    </div>
  )

  return (
    <div className="h-dvh flex flex-col bg-go-darker overflow-hidden">
      {learningModeTabs}

      {/* Belt unlock toast */}
      {toast && toast.type === 'belt' && toast.belt && (
        <Toast
          type="belt"
          title={toast.belt.name}
          beltKanji={toast.belt.kanji}
          beltColor={toast.belt.color}
          icon="🥋"
          message={`You've reached ${progressPct}% completion!`}
        />
      )}

      {/* Locked exercise modal — quest gate */}
      {lockedExercise && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md animate-fade-in"
          onClick={() => setLockedExercise(null)}
        >
          <div
            className="max-w-md w-full mx-4 rounded-2xl p-6 animate-scale-in overflow-hidden relative"
            style={{
              background: 'linear-gradient(135deg, rgba(16, 22, 36, 0.95), rgba(24, 34, 54, 0.95))',
              border: '1.5px solid rgba(38, 52, 72, 0.6)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Decorative corner accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-go-blue/5 to-transparent rounded-bl-full pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-start gap-3 mb-4">
                <div className="text-3xl">🔐</div>
                <div className="flex-1">
                  <h3 className="text-go-text text-base font-bold tracking-tight mb-1">
                    Quest Locked
                  </h3>
                  <p className="text-go-muted/60 text-xs">
                    {lockedExercise.title}
                  </p>
                </div>
                <button
                  onClick={() => setLockedExercise(null)}
                  className="text-go-muted/50 hover:text-go-text text-lg leading-none w-7 h-7 flex items-center justify-center rounded-md hover:bg-go-surface2/40 transition-all"
                  aria-label="Close"
                >
                  &times;
                </button>
              </div>

              <p className="text-go-muted/70 text-xs mb-4 font-semibold uppercase tracking-widest">
                Complete these first:
              </p>

              <div className="space-y-2 mb-4">
                {(REQUIRES[lockedExercise.id] ?? [])
                  .filter((id) => !progress.completed[id])
                  .map((id) => {
                    const ex = exercises.find((e) => e.id === id)
                    if (!ex) return null
                    const reqStatus = status[id] ?? 'available'
                    const reqLocked = reqStatus === 'locked'
                    return (
                      <button
                        key={id}
                        onClick={() => {
                          setLockedExercise(null)
                          selectExercise(ex)
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-all group ${
                          reqLocked
                            ? 'border-go-border/30 bg-go-surface2/20 text-go-muted/60'
                            : 'border-go-blue/40 bg-gradient-to-r from-go-blue/10 to-go-cyan/5 text-go-blue hover:bg-gradient-to-r hover:from-go-blue/15 hover:to-go-cyan/10 hover:border-go-blue/60'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            reqLocked
                              ? 'bg-go-surface/40 text-go-muted/50'
                              : 'bg-go-blue/20 text-go-blue'
                          }`}>
                            {ex.category}
                          </span>
                          {!reqLocked && (
                            <span className="text-xs font-semibold group-hover:translate-x-1 transition-transform inline-block">→</span>
                          )}
                        </div>
                        <span className="text-sm font-medium">{ex.title}</span>
                        {reqLocked && (
                          <div className="text-[10px] text-go-muted/40 mt-1">🔒 Also locked</div>
                        )}
                      </button>
                    )
                  })}
              </div>

              <div className="pt-3 border-t border-go-border/20">
                <button
                  onClick={() => setLockedExercise(null)}
                  className="w-full px-3 py-2 text-xs text-go-muted/70 hover:text-go-muted rounded-md hover:bg-go-surface2/30 transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main layout: sidebar + content */}
      <div className="flex-1 flex flex-row min-h-0 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          exercises={filteredExercises}
          workspaceProjects={wsProjects}
          categories={categories}
          selectedExercise={selectedExercise}
          activeProjectId={activeProject?.projectId ?? null}
          progress={progress}
          status={status}
          filterCategory={filterCategory}
          searchQuery={searchQuery}
          collapsed={sidebarCollapsed}
          completedCount={completedCount}
          totalCount={totalCount}
          onSelectExercise={selectExercise}
          onSelectProject={selectProject}
          onFilterCategory={setFilterCategory}
          onSearchQuery={setSearchQuery}
          onToggleCollapse={() => {
            if (narrow) setNarrowSidebarOpen((open) => !open)
            else toggleExerciseUi('sidebarCollapsed')
          }}
          onGoToDashboard={goToDashboard}
          onStartTest={startTestMode}
          testModeActive={testMode}
        />

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
        {activeProject && activeStep ? (
          <>
            {/* Workspace project top bar */}
            <div className="min-h-11 py-1.5 border-b border-go-border/60 flex flex-wrap items-center gap-2 px-4 justify-between bg-go-darker shrink-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className={`inline-block w-2 h-2 rounded-full ${
                  progress.completed[activeStep.id] ? 'bg-go-success' : 'bg-go-muted'
                }`} />
                <span className="font-semibold text-go-text text-sm">
                  {activeProject.title}
                </span>
                <span className="text-go-muted text-xs">/</span>
                <span className="text-go-text/80 text-sm">{activeStep.title}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  activeStep.difficulty === 'beginner' ? 'bg-green-900/40 text-green-400' :
                  activeStep.difficulty === 'intermediate' ? 'bg-yellow-900/40 text-yellow-400' :
                  activeStep.difficulty === 'advanced' ? 'bg-orange-900/40 text-orange-400' :
                  'bg-red-900/40 text-red-400'
                }`}>
                  {activeStep.difficulty}
                </span>
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded bg-go-blue/15 text-go-blue/80 border border-go-blue/25"
                  title="Multi-file workspace — files are saved automatically"
                >
                  Workspace
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'paper' : 'dark')}
                  className="px-2 py-1.5 text-xs bg-go-surface hover:bg-go-surface2 border border-go-border rounded-md text-go-muted hover:text-go-text transition-all"
                  title={theme === 'dark' ? 'Switch to paper theme' : 'Switch to dark theme'}
                >
                  {theme === 'dark' ? '☽' : '☼'}
                </button>
                <button
                  onClick={() => setDyslexicFont(!dyslexicFont)}
                  className={`px-2 py-1.5 text-xs border rounded-md transition-all ${
                    dyslexicFont
                      ? 'bg-go-blue/20 border-go-blue/40 text-go-blue'
                      : 'bg-go-surface hover:bg-go-surface2 border-go-border text-go-muted hover:text-go-text'
                  }`}
                  title={dyslexicFont ? 'Use default font' : 'Use dyslexia-friendly font (Lexend)'}
                >
                  Aa
                </button>
                <button
                  onClick={() => { setShowHints(!showHints); setShowSolution(false); setNarrowPane('guide') }}
                  className="px-2.5 py-1.5 text-xs bg-go-surface/40 hover:bg-go-surface2/60 border border-go-border/30 rounded-lg text-go-muted/60 hover:text-go-text transition-all"
                >
                  {showHints ? 'Hide Hints' : 'Hints'}
                </button>
                <button
                  onClick={() => { setShowSolution(!showSolution); setShowHints(false); setNarrowPane('guide') }}
                  className="px-2.5 py-1.5 text-xs bg-go-surface/40 hover:bg-go-surface2/60 border border-go-border/30 rounded-lg text-go-muted/60 hover:text-go-text transition-all"
                >
                  {showSolution ? 'Hide Solution' : 'Solution'}
                </button>
                <button
                  onClick={() => ws.runBuild()}
                  disabled={ws.running}
                  className="px-2.5 py-1.5 text-xs bg-go-surface/40 hover:bg-go-surface2/60 border border-go-border/30 rounded-lg text-go-muted/60 hover:text-go-text transition-all"
                  title="Build (go build)"
                >
                  Build
                </button>
                {window.api.platform === 'desktop' && (
                  <button
                    onClick={ws.openInFinder}
                    className="px-2.5 py-1.5 text-xs bg-go-surface/40 hover:bg-go-surface2/60 border border-go-border/30 rounded-lg text-go-muted/60 hover:text-go-text transition-all"
                    title="Open workspace folder"
                  >
                    Folder
                  </button>
                )}
                <button
                  onClick={runCode}
                  disabled={ws.running}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
                    ws.running
                      ? 'bg-go-surface text-go-muted cursor-not-allowed'
                      : 'bg-go-blue hover:bg-go-cyan text-white pulse-glow'
                  }`}
                  title="Run (Cmd+Enter)"
                >
                  {ws.running ? 'Running...' : '▶ Run Tests'}
                </button>
              </div>
            </div>

            {narrow && <PaneTabs pane={narrowPane} onSelect={setNarrowPane} />}

            {/* Workspace content area */}
            <div className="flex-1 flex min-h-0 w-full overflow-hidden">
              {/* Tutorial guide */}
              <div className={narrowPane === 'guide' ? 'max-md:w-full h-full shrink-0' : 'max-md:hidden h-full shrink-0'}>
                <StepPanel
                  steps={activeProject.steps}
                  activeStepId={activeStep.id}
                  progress={progress}
                  output={ws.output ? { passed: ws.output.passed, output: ws.output.output, error: ws.output.error } : null}
                  running={ws.running}
                  showHints={showHints}
                  hintIndex={hintIndex}
                  showSolution={showSolution}
                  onSelectStep={selectStep}
                  onNextHint={() => setHintIndex(Math.min(hintIndex + 1, activeStep.hints.length - 1))}
                />
              </div>

              {/* Workspace editor */}
              <div className={`flex-1 min-w-0 h-full overflow-hidden ${narrowPane === 'code' ? '' : 'max-md:hidden'}`}>
                {ws.loading ? (
                  <div className="h-full flex items-center justify-center text-go-muted">
                    <div className="text-center space-y-2">
                      <div className="inline-block w-4 h-4 border-2 border-go-blue border-t-transparent rounded-full animate-spin" />
                      <div className="text-xs">Initializing workspace...</div>
                    </div>
                  </div>
                ) : ws.workspace ? (
                  <WorkspaceEditor
                    files={ws.workspace.files}
                    activeFile={ws.activeFile}
                    onSelectFile={ws.setActiveFile}
                    getFileContent={ws.getFileContent}
                    onFileChange={ws.updateFileContent}
                    onCreateFile={ws.createFile}
                    onDeleteFile={ws.deleteFile}
                    onRenameFile={ws.renameFile}
                    onOpenInFinder={ws.openInFinder}
                    editorRef={editorRef}
                  />
                ) : null}
              </div>
            </div>
          </>
        ) : selectedExercise ? (
          <>
            {/* Top bar */}
            <div className="min-h-11 py-1.5 border-b border-go-border/60 flex flex-wrap items-center gap-2 px-4 justify-between bg-go-darker shrink-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <button
                  onClick={prevExercise}
                  className="text-go-muted/50 hover:text-go-text transition-colors text-xs px-1.5 py-1 rounded-md hover:bg-go-surface2/30"
                >
                  &#8592; Prev
                </button>
                <div className="flex items-center gap-2">
                  <span className={`inline-block w-2 h-2 rounded-full ${
                    progress.completed[selectedExercise.id] ? 'bg-go-success' : 'bg-go-muted/40'
                  }`} />
                  <span className="font-semibold text-go-text text-sm tracking-tight">
                    {selectedExercise.title}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    selectedExercise.difficulty === 'beginner' ? 'bg-green-900/40 text-green-400' :
                    selectedExercise.difficulty === 'intermediate' ? 'bg-yellow-900/40 text-yellow-400' :
                    selectedExercise.difficulty === 'advanced' ? 'bg-orange-900/40 text-orange-400' :
                    'bg-red-900/40 text-red-400'
                  }`}>
                    {selectedExercise.difficulty}
                  </span>
                  {solutionMatchesSubmitted ? (
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded bg-go-success/15 text-go-success/90 border border-go-success/25"
                      title="Your code passed all tests and is saved as your solution"
                    >
                      Solution saved
                    </span>
                  ) : (
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded bg-go-surface2/80 text-go-muted border border-go-border/60"
                      title="Draft is saved automatically; run tests to save a passing solution"
                    >
                      Draft
                    </span>
                  )}
                </div>
                <button
                  onClick={nextExercise}
                  title="Next exercise (Option/Alt+Enter)"
                  className="text-go-muted hover:text-go-text transition-colors text-sm"
                >
                  Next &#8594;
                </button>
                <button
                  type="button"
                  onClick={() => toggleBookmark(selectedExercise.id)}
                  className={`ml-1 p-1 rounded transition-colors ${
                    progress.bookmarks?.[selectedExercise.id]
                      ? 'text-yellow-400 hover:text-yellow-300'
                      : 'text-go-muted hover:text-yellow-400/80'
                  }`}
                  title={
                    progress.bookmarks?.[selectedExercise.id]
                      ? 'Remove bookmark'
                      : 'Bookmark to revisit'
                  }
                  aria-pressed={!!progress.bookmarks?.[selectedExercise.id]}
                >
                  {progress.bookmarks?.[selectedExercise.id] ? '★' : '☆'}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'paper' : 'dark')}
                  className="px-2 py-1.5 text-xs bg-go-surface hover:bg-go-surface2 border border-go-border rounded-md text-go-muted hover:text-go-text transition-all"
                  title={theme === 'dark' ? 'Switch to paper theme' : 'Switch to dark theme'}
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? '☽' : '☼'}
                </button>
                <button
                  onClick={() => setDyslexicFont(!dyslexicFont)}
                  className={`px-2 py-1.5 text-xs border rounded-md transition-all ${
                    dyslexicFont
                      ? 'bg-go-blue/20 border-go-blue/40 text-go-blue'
                      : 'bg-go-surface hover:bg-go-surface2 border-go-border text-go-muted hover:text-go-text'
                  }`}
                  title={dyslexicFont ? 'Use default font' : 'Use dyslexia-friendly font (Lexend)'}
                  aria-pressed={dyslexicFont}
                >
                  Aa
                </button>
                <button
                  onClick={resetExercise}
                  className="px-2.5 py-1.5 text-xs bg-go-surface/40 hover:bg-go-surface2/60 border border-go-border/30 rounded-lg text-go-muted/60 hover:text-go-text transition-all"
                  title={window.api.platform === 'desktop' ? 'Reset (Cmd+R)' : 'Reset'}
                >
                  Reset
                </button>
                {!testMode && (
                  <>
                    <button
                      onClick={() => { setShowHints(!showHints); setShowSolution(false); setNarrowPane('guide') }}
                      className="px-2.5 py-1.5 text-xs bg-go-surface/40 hover:bg-go-surface2/60 border border-go-border/30 rounded-lg text-go-muted/60 hover:text-go-text transition-all"
                    >
                      {showHints ? 'Hide Hints' : 'Hints'}
                    </button>
                    <button
                      onClick={() => { setShowSolution(!showSolution); setShowHints(false); setNarrowPane('guide') }}
                      className="px-2.5 py-1.5 text-xs bg-go-surface/40 hover:bg-go-surface2/60 border border-go-border/30 rounded-lg text-go-muted/60 hover:text-go-text transition-all"
                    >
                      {showSolution ? 'Hide Solution' : 'Solution'}
                    </button>
                  </>
                )}
                {testMode && (
                  <>
                    <button
                      onClick={nextRandomTest}
                      className="px-3 py-1.5 text-xs bg-go-blue/20 border border-go-blue/40 text-go-blue hover:bg-go-blue/30 rounded-md transition-all"
                      title="Skip to another random bookmarked exercise (Option/Alt+Enter)"
                    >
                      🎯 Next
                    </button>
                    <button
                      onClick={exitTestMode}
                      className="px-2.5 py-1.5 text-xs bg-go-surface/40 hover:bg-go-surface2/60 border border-go-border/30 rounded-lg text-go-muted/60 hover:text-go-text transition-all"
                      title="Exit test mode"
                    >
                      Exit Test
                    </button>
                  </>
                )}
                <button
                  onClick={runCode}
                  disabled={running}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
                    running
                      ? 'bg-go-surface text-go-muted cursor-not-allowed'
                      : 'bg-go-blue hover:bg-go-cyan text-white pulse-glow'
                  }`}
                  title="Run (Cmd+Enter)"
                >
                  {running ? 'Running...' : '\u25B6 Run Tests'}
                </button>
              </div>
            </div>

            {narrow && <PaneTabs pane={narrowPane} onSelect={setNarrowPane} />}

            {/* Content area */}
            <div className="flex-1 flex min-h-0 w-full overflow-hidden" ref={containerRef}>
              {/* Left: Problem + output (full column can collapse for a wider editor) */}
              {leftColumnCollapsed ? (
                <div className="w-11 shrink-0 h-full flex flex-col items-center pt-2 border-r border-go-border/60 bg-go-darker/50">
                  <button
                    type="button"
                    onClick={() => toggleExerciseUi('leftColumnCollapsed')}
                    className="w-8 h-8 flex items-center justify-center rounded-md text-go-muted hover:text-go-text hover:bg-go-surface2/60 transition-colors text-sm"
                    title="Expand exercise panel (problem, hints, test output)"
                    aria-label="Expand exercise panel"
                  >
                    ▶
                  </button>
                </div>
              ) : (
                <div className={`max-md:!w-full ${narrowPane === 'guide' ? '' : 'max-md:hidden'} h-full flex flex-col border-r border-go-border/60 shrink-0 overflow-hidden`} style={{ width: `${leftColumnWidth}px` }}>
                  <div className="max-md:hidden h-9 flex items-center justify-between gap-2 px-3 bg-go-surface/30 text-xs shrink-0 border-b border-go-border/60">
                    <span className="font-semibold text-go-text">Exercise</span>
                    <button
                      type="button"
                      onClick={() => toggleExerciseUi('leftColumnCollapsed')}
                      className="shrink-0 px-2 py-0.5 rounded text-[10px] text-go-muted hover:text-go-text hover:bg-go-surface2/60 transition-colors"
                      title="Collapse panel (more space for code)"
                    >
                      ◀ Collapse
                    </button>
                  </div>
                  <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
                    <div
                      className={outputCollapsed ? 'flex-1 min-h-0 overflow-hidden flex flex-col' : 'overflow-hidden flex flex-col flex-shrink-0'}
                      style={outputCollapsed ? undefined : { height: `${exerciseInfoHeight}px` }}
                    >
                      <ExerciseInfo
                        exercise={selectedExercise}
                        showHints={showHints && !testMode}
                        hintIndex={hintIndex}
                        showSolution={showSolution && !testMode}
                        testMode={testMode}
                        status={status}
                        allExercises={exercises}
                        onNextHint={() =>
                          setHintIndex(Math.min(hintIndex + 1, selectedExercise.hints.length - 1))
                        }
                        onSelectExercise={selectExercise}
                      />
                    </div>

                    {!outputCollapsed && (
                      <div
                        onMouseDown={() => setIsResizingVertical(true)}
                        className="h-1 shrink-0 hover:bg-go-blue/40 bg-go-border/20 cursor-row-resize transition-colors active:bg-go-blue/60"
                        title="Drag to resize panels"
                      />
                    )}

                    <div className={`flex flex-col min-h-0 ${outputCollapsed ? 'shrink-0' : 'flex-1'}`}>
                      <OutputPanel
                        output={output}
                        running={running}
                        collapsed={outputCollapsed}
                        onToggleCollapse={() => toggleExerciseUi('outputCollapsed')}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Resize handle */}
              {!leftColumnCollapsed && (
                <div
                  onMouseDown={() => setIsResizing(true)}
                  className="w-1 shrink-0 hover:bg-go-blue/40 bg-go-border/20 cursor-col-resize transition-colors active:bg-go-blue/60"
                  title="Drag to resize panel"
                />
              )}

              {/* Right: Editor */}
              <div className={`flex-1 min-w-0 h-full overflow-hidden ${narrowPane === 'code' ? '' : 'max-md:hidden'}`}>
                <EditorPanel
                  code={currentCode}
                  onChange={setCurrentCode}
                  editorRef={editorRef}
                />
              </div>
            </div>
          </>
        ) : (
          <ProgressDashboard
            exercises={exercises}
            progress={progress}
            status={status}
            prereqHints={PREREQ_HINTS}
            onSelectExercise={selectExercise}
            onFilterCategory={(cat) => { setFilterCategory(cat); setNarrowSidebarOpen(true) }}
            onShowBookmarks={() => { setFilterCategory('bookmarks'); setNarrowSidebarOpen(true) }}
          />
        )}
        </div>
      </div>
    </div>
  )
}
