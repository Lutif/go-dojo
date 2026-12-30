import type { Problem } from '../types'
import { ARRAYS_TWO_POINTERS_CHAIN, ARRAYS_TWO_POINTERS_PROBLEMS } from './chain_arrays_two_pointers'
import { STRINGS_CHAIN, STRINGS_PROBLEMS } from './chain_strings'
import { SLIDING_WINDOW_CHAIN, SLIDING_WINDOW_PROBLEMS } from './chain_sliding_window'
import { HASH_MAP_CHAIN, HASH_MAP_PROBLEMS } from './chain_hash_map'
import { BINARY_SEARCH_CHAIN, BINARY_SEARCH_PROBLEMS } from './chain_binary_search'
import { TREES_CHAIN, TREES_PROBLEMS } from './chain_trees'
import { DP_1D_CHAIN, DP_1D_PROBLEMS } from './chain_dp_1d'
import { INTERVALS_HEAP_CHAIN, INTERVALS_HEAP_PROBLEMS } from './chain_intervals_heap'
import { BACKTRACKING_TRIE_CHAIN, BACKTRACKING_TRIE_PROBLEMS } from './chain_backtracking_trie'
import { GRAPHS_CHAIN, GRAPHS_PROBLEMS } from './chain_graphs'
import { ADVANCED_DP_CHAIN, ADVANCED_DP_PROBLEMS } from './chain_advanced_dp'
import { BIT_MATH_CHAIN, BIT_MATH_PROBLEMS } from './chain_bit_math'
import { SYNTHESIS_CHAIN, SYNTHESIS_PROBLEMS } from './chain_synthesis'

// A concept chain is the ordered list of problems for one learning-path
// stage. Each step teaches one new idea and names the earlier problems it
// builds on, so a learner who solves them in order never meets a problem
// whose ingredients they have not already practised.
//
// A step may point at a problem defined in the chain's own file or at any
// existing problem id. Rules are enforced by `scripts/check-chains.ts`.

export interface ChainStep {
  id: string
  /** The single new idea this problem adds. Shown above the description. */
  concept: string
  /** Problem ids that must be solved first. Empty only for a chain's first step. */
  requires: string[]
}

export interface ConceptChain {
  /** `PathStage.id` this chain fills. */
  stageId: string
  steps: ChainStep[]
}

// In learning-path stage order.
export const CHAINS: ConceptChain[] = [
  ARRAYS_TWO_POINTERS_CHAIN,
  STRINGS_CHAIN,
  SLIDING_WINDOW_CHAIN,
  HASH_MAP_CHAIN,
  BINARY_SEARCH_CHAIN,
  TREES_CHAIN,
  DP_1D_CHAIN,
  INTERVALS_HEAP_CHAIN,
  BACKTRACKING_TRIE_CHAIN,
  GRAPHS_CHAIN,
  ADVANCED_DP_CHAIN,
  BIT_MATH_CHAIN,
  SYNTHESIS_CHAIN,
]

/** Problems authored for chains. Listed first so they win id de-duplication. */
export const CHAIN_PROBLEMS: Problem[] = [
  ...ARRAYS_TWO_POINTERS_PROBLEMS,
  ...STRINGS_PROBLEMS,
  ...SLIDING_WINDOW_PROBLEMS,
  ...HASH_MAP_PROBLEMS,
  ...BINARY_SEARCH_PROBLEMS,
  ...TREES_PROBLEMS,
  ...DP_1D_PROBLEMS,
  ...INTERVALS_HEAP_PROBLEMS,
  ...BACKTRACKING_TRIE_PROBLEMS,
  ...GRAPHS_PROBLEMS,
  ...ADVANCED_DP_PROBLEMS,
  ...BIT_MATH_PROBLEMS,
  ...SYNTHESIS_PROBLEMS,
]

const CHAIN_BY_STAGE = new Map(CHAINS.map((c) => [c.stageId, c]))

const STEP_INFO = new Map<string, { step: ChainStep; position: number }>()
{
  let position = 0
  for (const chain of CHAINS) {
    for (const step of chain.steps) STEP_INFO.set(step.id, { step, position: position++ })
  }
}

export function chainForStage(stageId: string): ConceptChain | undefined {
  return CHAIN_BY_STAGE.get(stageId)
}

export function isChainProblem(id: string): boolean {
  return STEP_INFO.has(id)
}

/** Position of a problem across all chains, or Infinity if it is in none. */
export function chainPosition(id: string): number {
  return STEP_INFO.get(id)?.position ?? Infinity
}

/**
 * Stamps chain data onto the problems: `requires` comes from the chain, the
 * description gains a "New idea / Builds on" header, and chain problems are
 * moved to the front in chain order.
 */
export function applyChains(problems: Problem[]): Problem[] {
  const titles = new Map(problems.map((p) => [p.id, p.title]))
  return problems
    .map((p) => {
      const info = STEP_INFO.get(p.id)
      if (!info) return p
      const { step } = info
      const header = [`**New idea:** ${step.concept}`]
      if (step.requires.length > 0) {
        header.push(`**Builds on:** ${step.requires.map((r) => titles.get(r) ?? r).join(', ')}`)
      }
      return {
        ...p,
        requires: [...step.requires],
        description: `${header.join('\n\n')}\n\n${p.description}`,
      }
    })
    .sort((a, b) => chainPosition(a.id) - chainPosition(b.id) || a.order - b.order)
}
