import React from 'react'
import { Exercise, ExerciseStatus } from '../types'

interface Props {
  exercise: Exercise
  showHints: boolean
  hintIndex: number
  showSolution: boolean
  testMode?: boolean
  status: Record<string, ExerciseStatus>
  allExercises: Exercise[]
  onNextHint: () => void
  onSelectExercise: (e: Exercise) => void
}

function extractTaskOnly(description: string): string {
  const taskRe = /\*\*\s*Your task\s*:?\s*\*\*|Your task\s*:/i
  const m = description.match(taskRe)
  if (m && m.index != null) {
    return description.slice(m.index)
  }
  const paragraphs = description.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  return paragraphs[paragraphs.length - 1] || description
}

export default function ExerciseInfo({
  exercise, showHints, hintIndex, showSolution, testMode = false,
  status, allExercises, onNextHint, onSelectExercise
}: Props) {
  const prereqs = exercise.requires ?? []
  const prereqHints = exercise.prereqHints ?? []

  return (
    <div className="flex-1 min-h-0 overflow-y-auto">
      <div className="p-4 space-y-3">
        {/* Project step banner */}
        {exercise.step && exercise.totalSteps && (
          <div className="p-3 bg-go-blue/8 border border-go-blue/15 rounded-lg animate-fade-in">
            <div className="flex items-center justify-between mb-2">
              <span className="text-go-blue text-[11px] font-semibold">{exercise.projectTitle}</span>
              <span className="text-go-muted/60 text-[10px] tabular-nums">Step {exercise.step} of {exercise.totalSteps}</span>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: exercise.totalSteps }, (_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-1 rounded-full transition-all duration-500 ${
                    i + 1 < exercise.step
                      ? 'bg-go-success'
                      : i + 1 === exercise.step
                      ? 'bg-go-blue'
                      : 'bg-go-surface2/60'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Prerequisites */}
        {prereqs.length > 0 && (
          <div className="p-3 bg-go-surface2/50 border border-go-border/50 rounded-lg">
            <div className="text-[10px] font-semibold text-go-muted/60 uppercase tracking-widest mb-2">Prerequisites</div>
            <div className="space-y-1">
              {prereqs.map((reqId) => {
                const reqEx = allExercises.find((e) => e.id === reqId)
                const reqStatus = status[reqId]
                const done = reqStatus === 'completed'
                return (
                  <button
                    key={reqId}
                    onClick={() => {
                      if (reqEx) onSelectExercise(reqEx)
                    }}
                    className="w-full text-left flex items-center gap-2 hover:bg-go-surface2/30 px-2 py-1.5 rounded-md transition-all"
                  >
                    <span className={`text-[10px] font-bold w-4 shrink-0 ${done ? 'text-go-success' : 'text-go-muted/50'}`}>
                      {done ? '✓' : '○'}
                    </span>
                    <span className={`text-xs transition-colors ${done ? 'text-go-success/80' : 'text-go-text/55'}`}>
                      {reqEx?.title ?? reqId}
                    </span>
                    {!done && (
                      <span className="text-[10px] text-go-blue/70 ml-auto">View &rarr;</span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Category breadcrumb with colors */}
        <div className="text-[11px] flex items-center gap-1.5 mb-2">
          <span className={`${getCategoryColor(exercise.category)} font-semibold px-1.5 py-0.5 rounded-md inline-block`}>
            {exercise.category}
          </span>
          <span className="text-go-muted/30">&rsaquo;</span>
          <span className="text-go-muted/60">{exercise.subcategory}</span>
        </div>

        {/* Title with pattern badge */}
        <div className="flex items-start gap-2 mb-1">
          <h1 className="text-lg font-bold text-go-text leading-tight tracking-tight flex-1">{exercise.title}</h1>
          {exercise.category === 'Patterns' && (
            <div className="text-xl animate-bounce" style={{ animationDelay: '0.2s' }}>🎨</div>
          )}
        </div>

        {/* Description */}
        {testMode ? (
          <div>
            <div className="mb-2 text-[10px] uppercase tracking-widest text-go-blue/80 font-semibold flex items-center gap-1.5">
              <span>&#127919;</span> Test mode — task only
            </div>
            <div
              className="exercise-description text-sm text-go-text/85"
              dangerouslySetInnerHTML={{ __html: formatDescription(extractTaskOnly(exercise.description)) }}
            />
          </div>
        ) : (
          <div
            className="exercise-description text-sm text-go-text/75"
            dangerouslySetInnerHTML={{ __html: formatDescription(exercise.description) }}
          />
        )}

        {/* Hints */}
        {showHints && exercise.hints.length > 0 && (
          <div className="p-3 bg-go-warning/8 border border-go-warning/15 rounded-lg animate-fade-in">
            <div className="flex items-center justify-between mb-2">
              <span className="text-go-warning font-semibold text-sm">
                Hint {hintIndex + 1}/{exercise.hints.length}
              </span>
              {hintIndex < exercise.hints.length - 1 && (
                <button
                  onClick={onNextHint}
                  className="text-[11px] text-go-warning/80 hover:text-go-warning transition-colors"
                >
                  Next hint &rarr;
                </button>
              )}
            </div>
            <div className="text-sm text-go-text/75 leading-relaxed">
              {exercise.hints[hintIndex]}
            </div>
            {prereqHints.length > 0 && (
              <div className="mt-2.5 space-y-1 border-t border-go-warning/10 pt-2">
                {prereqHints.map((ph, i) => {
                  const phEx = allExercises.find((e) => e.id === ph.exerciseId)
                  return (
                    <div key={i} className="flex items-start gap-1.5 text-[11px] text-go-muted/70">
                      <span className="text-go-blue shrink-0 mt-0.5">&rarr;</span>
                      <span className="leading-relaxed">{ph.text}</span>
                      {phEx && (
                        <button
                          onClick={() => onSelectExercise(phEx)}
                          className="text-go-blue hover:text-go-cyan shrink-0 ml-auto transition-colors"
                        >
                          {ph.exerciseTitle} &rarr;
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* Solution */}
        {showSolution && (
          <div className="p-3 bg-go-blue/8 border border-go-blue/15 rounded-lg animate-fade-in">
            <div className="text-go-blue font-semibold text-sm mb-2">Solution</div>
            <pre className="text-[11px] text-go-text/85 font-mono whitespace-pre-wrap overflow-x-auto bg-go-darker/60 p-3 rounded-lg border border-go-border/20">
              {exercise.solution}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'Basics': 'bg-green-500/15 text-green-400',
    'Type System': 'bg-go-blue/15 text-go-blue',
    'Error Handling': 'bg-red-500/15 text-red-400',
    'Concurrency': 'bg-purple-500/15 text-purple-400',
    'Standard Library': 'bg-yellow-500/15 text-yellow-400',
    'Patterns': 'bg-go-cyan/15 text-go-cyan',
    'Internals': 'bg-orange-500/15 text-orange-400',
    'Networking': 'bg-pink-500/15 text-pink-400',
    'Data & Storage': 'bg-indigo-500/15 text-indigo-400',
    'Projects': 'bg-emerald-500/15 text-emerald-400',
  }
  return colors[category] || 'bg-go-surface2/40 text-go-muted'
}

function formatDescription(desc: string): string {
  const placeholders: string[] = []
  const ph = (html: string) => {
    const i = placeholders.length
    placeholders.push(html)
    return `\x00CODE${i}\x00`
  }

  let html = desc
    // Code blocks and inline code first — placeholders keep * and ** inside code
    // from being eaten by the emphasis regexes below.
    .replace(/```(\w*)\n([\s\S]*?)```/g, (_, _lang, code) => ph(`<pre><code>${code}</code></pre>`))
    .replace(/`([^`]+)`/g, (_, code) => ph(`<code>${code}</code>`))
    // Bold
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>')

  html = html.replace(/\x00CODE(\d+)\x00/g, (_, i) => placeholders[Number(i)])

  // Wrap list items
  html = html.replace(/(<li>.*?<\/li>)+/g, '<ul>$&</ul>')

  return `<p>${html}</p>`
}
