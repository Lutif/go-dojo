import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  useReactFlow,
  Handle,
  Position,
  type Node,
  type Edge,
  type NodeProps,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import { Exercise, ExerciseStatus } from '../types'

const NODE_W = 210
const NODE_H = 108
const STANDALONE_GROUP_ID = 'standalone-group'
const GRID_COLS = 4
const CELL_PAD_X = 20
const CELL_PAD_Y = 18
const GROUP_PAD = 20
const HEADER_H = 32
const GAP_AFTER_MAIN = 100

// Custom layout constants
const MAX_PER_ROW = 6
const COL_STRIDE = NODE_W + 60   // 270px column pitch
const ROW_STRIDE = NODE_H + 80   // 188px row pitch
const CANVAS_W = MAX_PER_ROW * COL_STRIDE - 60  // 1560px max width

const CAT_ORDER = [
  'Basics', 'Type System', 'Error Handling', 'Concurrency',
  'Standard Library', 'Patterns', 'Internals', 'Networking',
  'Data & Storage', 'Projects',
]

type CatColors = Record<string, { node: string }>

/**
 * Custom top-down layout: assigns each exercise a visual row based on
 * longest-path rank (so no node appears above any prerequisite), then
 * caps each visual row at MAX_PER_ROW nodes, wrapping extras to the next row.
 * Produces a narrow readable tree (≤ CANVAS_W wide) instead of dagre's
 * wide horizontal bands.
 */
function layoutCustom(exercises: Exercise[]): Record<string, { x: number; y: number }> {
  if (exercises.length === 0) return {}

  const byId = new Map(exercises.map((e) => [e.id, e]))
  const idSet = new Set(exercises.map((e) => e.id))

  // Longest-path rank: ensures dependents always sit below all their prerequisites
  const rankCache = new Map<string, number>()
  function rankOf(id: string, visiting = new Set<string>()): number {
    if (rankCache.has(id)) return rankCache.get(id)!
    if (visiting.has(id)) return 0
    visiting.add(id)
    const prereqs = (byId.get(id)?.requires ?? []).filter((r) => idSet.has(r))
    const r = prereqs.length === 0 ? 0 : 1 + Math.max(...prereqs.map((p) => rankOf(p, new Set(visiting))))
    rankCache.set(id, r)
    return r
  }
  for (const ex of exercises) rankOf(ex.id)

  // Group by rank
  const byRank = new Map<number, Exercise[]>()
  for (const ex of exercises) {
    const r = rankCache.get(ex.id) ?? 0
    if (!byRank.has(r)) byRank.set(r, [])
    byRank.get(r)!.push(ex)
  }

  // Sort within each rank: category order first, then exercise order within category
  for (const exs of byRank.values()) {
    exs.sort((a, b) => {
      const ci = CAT_ORDER.indexOf(a.category) - CAT_ORDER.indexOf(b.category)
      return ci !== 0 ? ci : a.order - b.order
    })
  }

  // Place exercises in visual rows, wrapping at MAX_PER_ROW
  const positions: Record<string, { x: number; y: number }> = {}
  let visualRow = 0

  for (const rank of [...byRank.keys()].sort((a, b) => a - b)) {
    const exs = byRank.get(rank)!
    const nChunks = Math.ceil(exs.length / MAX_PER_ROW)

    for (let c = 0; c < nChunks; c++) {
      const slice = exs.slice(c * MAX_PER_ROW, (c + 1) * MAX_PER_ROW)
      // Center this row within CANVAS_W
      const rowW = slice.length * NODE_W + (slice.length - 1) * 60
      const startX = (CANVAS_W - rowW) / 2

      slice.forEach((ex, i) => {
        positions[ex.id] = {
          x: startX + i * COL_STRIDE,
          y: visualRow * ROW_STRIDE,
        }
      })

      visualRow++
    }
  }

  return positions
}

/** No prerequisites and nothing else depends on this exercise */
function findIsolatedExerciseIds(exercises: Exercise[]): Set<string> {
  const rev = new Map<string, string[]>()
  for (const ex of exercises) {
    for (const r of ex.requires ?? []) {
      if (!rev.has(r)) rev.set(r, [])
      rev.get(r)!.push(ex.id)
    }
  }
  const isolated = new Set<string>()
  for (const ex of exercises) {
    const noPrereq = !(ex.requires ?? []).length
    const noDependents = !(rev.get(ex.id)?.length)
    if (noPrereq && noDependents) isolated.add(ex.id)
  }
  return isolated
}

function gridDimensions(count: number): { cols: number; rows: number; width: number; height: number } {
  const cols = Math.min(GRID_COLS, Math.max(1, Math.ceil(Math.sqrt(count))))
  const rows = Math.ceil(count / cols)
  const cellW = NODE_W + CELL_PAD_X
  const cellH = NODE_H + CELL_PAD_Y
  const width = GROUP_PAD * 2 + cols * cellW
  const height = GROUP_PAD * 2 + HEADER_H + rows * cellH
  return { cols, rows, width, height }
}

function computeHighlightSet(selectedId: string | null, exercises: Exercise[]): Set<string> | null {
  if (!selectedId) return null
  const byId = new Map(exercises.map((e) => [e.id, e]))
  const rev = new Map<string, string[]>()
  for (const ex of exercises) {
    for (const r of ex.requires ?? []) {
      if (!rev.has(r)) rev.set(r, [])
      rev.get(r)!.push(ex.id)
    }
  }

  const anc = new Set<string>()
  const stack = [...(byId.get(selectedId)?.requires ?? [])]
  while (stack.length) {
    const r = stack.pop()!
    if (anc.has(r)) continue
    anc.add(r)
    stack.push(...(byId.get(r)?.requires ?? []))
  }

  const desc = new Set<string>()
  const stack2 = [...(rev.get(selectedId) ?? [])]
  while (stack2.length) {
    const d = stack2.pop()!
    if (desc.has(d)) continue
    desc.add(d)
    stack2.push(...(rev.get(d) ?? []))
  }

  return new Set([...anc, selectedId, ...desc])
}

function GearIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8 10a2 2 0 100-4 2 2 0 000 4z"
        stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"
      />
      <path
        d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M2.93 2.93l1.06 1.06M12.01 12.01l1.06 1.06M2.93 13.07l1.06-1.06M12.01 3.99l1.06-1.06"
        stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"
      />
    </svg>
  )
}

function ExerciseNode({
  data,
}: NodeProps<{
  exercise: Exercise
  status: ExerciseStatus
  dim: boolean
  selected: boolean
  bookmarked: boolean
  catColor: string
  onOpen: () => void
}>) {
  const { exercise, status, dim, selected, bookmarked, catColor, onOpen } = data

  const handleCls =
    '!h-2 !w-2 !rounded-full !border !border-white/20 !bg-go-surface !shadow-none opacity-0'

  const abbrev = exercise.title.replace(/[^A-Za-z]/g, '').slice(0, 2)

  const isCompleted = status === 'completed'
  const isAvailable = status === 'available'

  return (
    <div
      title={`${exercise.title} — double-click to open`}
      className="relative cursor-pointer"
      style={{
        width: NODE_W,
        height: NODE_H,
        opacity: dim ? 0.18 : 1,
        transition: 'opacity 0.15s',
      }}
      onDoubleClick={(e) => {
        e.stopPropagation()
        e.preventDefault()
        onOpen()
      }}
    >
      <Handle type="target" position={Position.Top} className={handleCls} />
      <Handle type="source" position={Position.Bottom} className={handleCls} />
      <div
        className="flex h-full w-full flex-col overflow-hidden rounded-2xl"
        style={{
          background: isCompleted
            ? 'linear-gradient(145deg,#0d2e1a 0%,#0a1f12 100%)'
            : 'linear-gradient(145deg,#1a2235 0%,#111827 100%)',
          border: selected
            ? `2px solid ${catColor}`
            : isCompleted
              ? '1.5px solid #166534'
              : isAvailable
                ? `1.5px solid ${catColor}55`
                : '1.5px solid rgba(255,255,255,0.08)',
          boxShadow: selected
            ? `0 0 0 3px ${catColor}25, 0 4px 24px rgba(0,0,0,0.5)`
            : '0 2px 12px rgba(0,0,0,0.35), 0 1px 3px rgba(0,0,0,0.2)',
        }}
      >
        {/* Top: icon badge + title */}
        <div className="flex items-start gap-2.5 px-3.5 pt-3.5 pb-2">
          <div
            className="shrink-0 flex items-center justify-center rounded-md w-8 h-8 text-[11px] font-bold"
            style={{
              background: isCompleted ? 'rgba(22,101,52,0.5)' : 'rgba(255,255,255,0.07)',
              border: isCompleted ? '1px solid #166534' : '1px solid rgba(255,255,255,0.12)',
              color: isCompleted ? '#4ade80' : catColor,
              fontFamily: 'monospace',
            }}
          >
            {abbrev}
          </div>
          <span
            className="text-[13px] font-semibold leading-snug line-clamp-2 mt-0.5"
            style={{ color: isCompleted ? '#4ade80' : '#e2e8f0' }}
          >
            {exercise.title}
          </span>
        </div>

        {/* Bottom: status icon */}
        <div className="flex flex-1 items-end justify-center pb-3 gap-2">
          {isCompleted ? (
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="#166534" strokeWidth="1.2" fill="rgba(22,101,52,0.3)" />
              <path d="M5 8.5l2 2 4-4" stroke="#4ade80" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <GearIcon
              className="w-4 h-4"
              style={{ color: isAvailable ? catColor : 'rgba(255,255,255,0.2)' } as React.CSSProperties}
            />
          )}
          {isAvailable && !isCompleted && (
            <span className="text-[10px] font-medium" style={{ color: catColor }}>
              Ready
            </span>
          )}
        </div>
      </div>
      {bookmarked && (
        <span className="pointer-events-none absolute -right-1 -top-1 text-[13px] leading-none text-amber-400 drop-shadow">
          ★
        </span>
      )}
    </div>
  )
}

function StandaloneGroupNode({ data }: NodeProps<{ subtitle: string }>) {
  return (
    <div
      className="h-full w-full rounded-2xl"
      style={{
        minWidth: 120,
        minHeight: 80,
        background: 'rgba(255,255,255,0.03)',
        border: '1.5px dashed rgba(255,255,255,0.12)',
      }}
    >
      <div className="rounded-t-xl px-3 py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: '#475569' }}>Standalone</div>
        <div className="text-[9px] leading-snug mt-0.5" style={{ color: '#334155' }}>{data.subtitle}</div>
      </div>
    </div>
  )
}

const nodeTypes = { exercise: ExerciseNode, standaloneGroup: StandaloneGroupNode }

/**
 * Re-centers the viewport when the layout changes.
 * defaultViewport handles initial mount; this handles subsequent changes.
 */
function ResetViewport({
  rootPositions,
  layoutKey,
  containerRef,
}: {
  rootPositions: Array<{ x: number; y: number }>
  layoutKey: string
  containerRef: React.RefObject<HTMLDivElement | null>
}) {
  const { setViewport } = useReactFlow()
  const prevKey = useRef('')

  useEffect(() => {
    if (prevKey.current === layoutKey) return
    prevKey.current = layoutKey
    if (rootPositions.length === 0) return

    const ZOOM = 0.75
    const minX = Math.min(...rootPositions.map((p) => p.x))
    const maxX = Math.max(...rootPositions.map((p) => p.x + NODE_W))
    const centerX = (minX + maxX) / 2
    const topY = Math.min(...rootPositions.map((p) => p.y))
    const vpW = containerRef.current?.clientWidth ?? 1100

    const id = setTimeout(() => {
      setViewport(
        { x: vpW / 2 - centerX * ZOOM, y: 60 - topY * ZOOM, zoom: ZOOM },
        { duration: 300 }
      )
    }, 50)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layoutKey])

  return null
}

type Props = {
  exercises: Exercise[]
  status: Record<string, ExerciseStatus>
  bookmarks?: Record<string, boolean>
  catColors: CatColors
  onSelectExercise: (e: Exercise) => void
}

const INITIAL_ZOOM = 0.75

function computeViewport(
  rootPositions: Array<{ x: number; y: number }>,
  vpW: number
): { x: number; y: number; zoom: number } {
  if (rootPositions.length === 0) return { x: 0, y: 0, zoom: INITIAL_ZOOM }
  const minX = Math.min(...rootPositions.map((p) => p.x))
  const maxX = Math.max(...rootPositions.map((p) => p.x + NODE_W))
  const centerX = (minX + maxX) / 2
  const topY = Math.min(...rootPositions.map((p) => p.y))
  return { x: vpW / 2 - centerX * INITIAL_ZOOM, y: 60 - topY * INITIAL_ZOOM, zoom: INITIAL_ZOOM }
}

function SkillTreeFlowInner({ exercises, status, bookmarks, catColors, onSelectExercise }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const isolatedIds = useMemo(() => findIsolatedExerciseIds(exercises), [exercises])

  const linkedExercises = useMemo(
    () => exercises.filter((e) => !isolatedIds.has(e.id)),
    [exercises, isolatedIds]
  )

  const isolatedSorted = useMemo(() => {
    return exercises
      .filter((e) => isolatedIds.has(e.id))
      .sort((a, b) => a.category.localeCompare(b.category) || a.order - b.order)
  }, [exercises, isolatedIds])

  const { positions, rootPositions, layoutKey } = useMemo(() => {
    const customPos = layoutCustom(linkedExercises)
    const positions: Record<string, { x: number; y: number }> = { ...customPos }

    // Root nodes: linked exercises with no prerequisites within the linked set
    const linkedIdSet = new Set(linkedExercises.map((e) => e.id))
    const rootIds = linkedExercises
      .filter((e) => !(e.requires ?? []).some((r) => linkedIdSet.has(r)))
      .map((e) => e.id)
    const rootPositions = rootIds
      .map((id) => customPos[id])
      .filter((p): p is { x: number; y: number } => !!p)

    // Standalone group placed below the main tree
    const nIso = isolatedSorted.length
    if (nIso > 0) {
      const allY = Object.values(customPos).map((p) => p.y)
      const maxY = allY.length > 0 ? Math.max(...allY) + NODE_H : 0
      positions[STANDALONE_GROUP_ID] = { x: 0, y: maxY + GAP_AFTER_MAIN }

      const { cols } = gridDimensions(nIso)
      const cellW = NODE_W + CELL_PAD_X
      const cellH = NODE_H + CELL_PAD_Y
      isolatedSorted.forEach((ex, i) => {
        const col = i % cols
        const row = Math.floor(i / cols)
        positions[ex.id] = {
          x: GROUP_PAD + col * cellW,
          y: HEADER_H + GROUP_PAD + row * cellH,
        }
      })
    }

    const key = `custom-${exercises.length}-${isolatedSorted.length}`
    return { positions, rootPositions, layoutKey: key }
  }, [exercises, isolatedSorted, linkedExercises])

  // Computed once on mount — avoids timing issues with setViewport.
  const defaultViewport = useMemo(
    () => computeViewport(rootPositions, 1100),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentionally only runs on mount
    []
  )

  const highlightSet = useMemo(() => computeHighlightSet(selectedId, exercises), [selectedId, exercises])

  const exerciseById = useMemo(() => new Map(exercises.map((e) => [e.id, e])), [exercises])

  const openExercise = useCallback(
    (id: string) => {
      const ex = exerciseById.get(id)
      if (ex) onSelectExercise(ex)
    },
    [exerciseById, onSelectExercise]
  )

  const initialNodes = useMemo((): Node[] => {
    const nodes: Node[] = []
    const nIso = isolatedSorted.length

    if (nIso > 0) {
      const { width, height } = gridDimensions(nIso)
      nodes.push({
        id: STANDALONE_GROUP_ID,
        type: 'standaloneGroup',
        position: positions[STANDALONE_GROUP_ID] ?? { x: 0, y: 0 },
        style: { width, height, zIndex: 0 },
        selectable: false,
        draggable: false,
        data: { subtitle: 'No prerequisites · not required by other exercises' },
      })
    }

    for (const ex of exercises) {
      const pos = positions[ex.id]
      if (!pos) continue
      const st = status[ex.id] ?? 'locked'
      const cat = catColors[ex.category]?.node ?? '#64748b'
      const dim = highlightSet !== null && !highlightSet.has(ex.id)
      const isIso = isolatedIds.has(ex.id)

      nodes.push({
        id: ex.id,
        type: 'exercise',
        position: pos,
        parentId: isIso ? STANDALONE_GROUP_ID : undefined,
        extent: isIso ? 'parent' : undefined,
        zIndex: 1,
        data: {
          exercise: ex,
          status: st,
          dim,
          selected: selectedId === ex.id,
          bookmarked: !!bookmarks?.[ex.id],
          catColor: cat,
          onOpen: () => openExercise(ex.id),
        },
      })
    }

    return nodes
  }, [exercises, positions, status, highlightSet, selectedId, bookmarks, catColors, isolatedSorted.length, isolatedIds, openExercise])

  const initialEdges = useMemo((): Edge[] => {
    const edges: Edge[] = []
    for (const ex of exercises) {
      const col = catColors[ex.category]?.node ?? '#94a3b8'
      for (const req of ex.requires ?? []) {
        if (!exerciseById.has(req)) continue
        const onPath = highlightSet !== null && highlightSet.has(req) && highlightSet.has(ex.id)
        const faded = highlightSet !== null && !onPath
        edges.push({
          id: `${req}->${ex.id}`,
          source: req,
          target: ex.id,
          type: 'smoothstep',
          pathOptions: { borderRadius: 16, offset: 0 },
          style: {
            stroke: onPath ? col : '#a8b5d8',
            strokeWidth: onPath ? 2 : 1.5,
            strokeDasharray: onPath ? undefined : '6 4',
            opacity: highlightSet === null ? 0.7 : faded ? 0.12 : 1,
          },
          animated: false,
        })
      }
    }
    return edges
  }, [exercises, exerciseById, highlightSet, catColors])

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

  useEffect(() => {
    setNodes(initialNodes)
  }, [initialNodes, setNodes])

  useEffect(() => {
    setEdges(initialEdges)
  }, [initialEdges, setEdges])

  const onNodeClick = useCallback((_evt: React.MouseEvent, node: Node) => {
    if (node.id === STANDALONE_GROUP_ID) return
    setSelectedId((prev) => (prev === node.id ? null : node.id))
  }, [])

  const onPaneClick = useCallback(() => {
    setSelectedId(null)
  }, [])

  const onNodeDoubleClick = useCallback(
    (_evt: React.MouseEvent, node: Node) => {
      if (node.id === STANDALONE_GROUP_ID) return
      openExercise(node.id)
    },
    [openExercise]
  )

  return (
    <div ref={containerRef} className="relative flex flex-col overflow-hidden rounded-xl border border-go-border/40 bg-go-darker">
      <div className="sticky top-0 z-20 shrink-0 border-b border-go-border/30 bg-go-darker/95 px-3 py-2 backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[11px] text-go-muted">
            <span className="text-go-text/80 font-medium">Click</span> to highlight path ·{' '}
            <span className="text-go-text/80 font-medium">Double-click</span> to open
          </p>
          {selectedId && (
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="ml-2 rounded px-2 py-0.5 text-[10px] text-go-muted underline hover:text-go-text"
            >
              Clear ×
            </button>
          )}
        </div>
      </div>

      <div className="h-[min(72vh,580px)] min-h-[400px] w-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          onNodeClick={onNodeClick}
          onNodeDoubleClick={onNodeDoubleClick}
          onPaneClick={onPaneClick}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable
          panOnScroll
          zoomOnScroll
          zoomOnPinch
          zoomOnDoubleClick={false}
          minZoom={0.06}
          maxZoom={2}
          fitView={false}
          defaultViewport={defaultViewport}
          className="bg-[#0d1117]"
          defaultEdgeOptions={{
            type: 'smoothstep',
            pathOptions: { borderRadius: 16 },
            interactionWidth: 22,
          }}
        >
          <ResetViewport rootPositions={rootPositions} layoutKey={layoutKey} containerRef={containerRef} />
          <Background
            id="skill-tree-grid"
            variant={BackgroundVariant.Dots}
            gap={22}
            size={1.2}
            color="#1e293b"
            className="opacity-80"
          />
          <Controls
            showInteractive={false}
            className="!rounded-lg !border !border-slate-600/80 !bg-slate-800/95 !shadow-xl"
          />
          <MiniMap
            className="!bg-go-darker/95 !border-go-border"
            maskColor="rgba(6,10,18,0.72)"
            nodeStrokeWidth={2}
            zoomable
            pannable
            style={{ width: 120, height: 88 }}
          />
        </ReactFlow>
      </div>
    </div>
  )
}

export default function SkillTreeFlow(props: Props) {
  return (
    <ReactFlowProvider>
      <SkillTreeFlowInner {...props} />
    </ReactFlowProvider>
  )
}
