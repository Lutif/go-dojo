import { chainForStage, isChainProblem } from './chains'

export interface PathStage {
  id: string
  number: number
  title: string
  icon: string
  teaches: string
  requires: string | null
  description: string
  /** Batch `order` ranges. Ignored when the stage has a concept chain (see chains.ts). */
  orderRanges: Array<[number, number]>
  conceptChain: string[]
}

export const LEARNING_PATH: PathStage[] = [
  {
    id: 'arrays-two-pointers',
    number: 1,
    title: 'Arrays & Two Pointers',
    icon: '📐',
    teaches: 'Index into a sequence, scan with two indices',
    requires: null,
    description: 'The most primitive building block. Every data structure is arrays underneath. Two pointers replaces O(n²) nested loops with a single O(n) sweep.',
    orderRanges: [], // filled by ARRAYS_TWO_POINTERS_CHAIN
    conceptChain: ['index into array', 'sort first', 'left + right converge', 'O(n) instead of O(n²)'],
  },
  {
    id: 'strings',
    number: 2,
    title: 'Strings & String DP',
    icon: '🔤',
    teaches: 'String manipulation and two-string comparison',
    requires: 'Array indexing (Stage 1)',
    description: 'Strings are just character arrays. LCS, palindromes, and encoding problems — the same index tricks from Stage 1 now apply to characters.',
    orderRanges: [[116, 130]],
    conceptChain: ['chars are ints', 'compare two strings', 'DP on substrings', 'LCS / edit distance'],
  },
  {
    id: 'sliding-window',
    number: 3,
    title: 'Sliding Window',
    icon: '🪟',
    teaches: 'Maintain a valid window as you scan',
    requires: 'Two pointers (Stage 1)',
    description: 'Grow the right edge, shrink the left when invalid. Every "longest/shortest subarray" problem is this pattern. Directly extends the two-pointer sweep.',
    orderRanges: [[296, 310], [566, 580]],
    conceptChain: ['expand right', 'shrink left when invalid', 'track window state', 'O(n) guaranteed'],
  },
  {
    id: 'hash-map',
    number: 4,
    title: 'Hash Maps & Frequency Counting',
    icon: '#️⃣',
    teaches: 'O(1) lookup to avoid repeated scans',
    requires: 'Array scanning (Stage 1)',
    description: 'A hash map trades memory for speed. Count frequencies, detect duplicates, cache lookups — almost every array problem gets faster with one.',
    orderRanges: [[521, 535]],
    conceptChain: ['count with map', 'detect with set', 'O(1) lookup', 'prefix sum trick'],
  },
  {
    id: 'binary-search',
    number: 5,
    title: 'Binary Search',
    icon: '🔍',
    teaches: 'Halve the search space on every step',
    requires: 'Sorted arrays (Stage 1)',
    description: 'If the array is sorted, you never need to scan every element. Binary search on the answer — not just the array — unlocks a whole class of optimization problems.',
    orderRanges: [[536, 550]],
    conceptChain: ['sorted → halve space', 'lo / hi / mid', 'converge on boundary', 'search on answer'],
  },
  {
    id: 'trees',
    number: 6,
    title: 'Trees & Recursion',
    icon: '🌳',
    teaches: 'Recursive decomposition, BFS queue, DFS stack',
    requires: 'Arrays + iteration (Stages 1–3)',
    description: 'Your first recursive data structure. BFS uses a queue (array). DFS uses the call stack. Every tree algorithm is "do something, recurse left, recurse right". Master this before graphs.',
    orderRanges: [[41, 55], [146, 160]],
    conceptChain: ['node delegates to children', 'BFS with queue', 'DFS with recursion', 'path accumulation'],
  },
  {
    id: 'dynamic-programming-1d',
    number: 7,
    title: 'Dynamic Programming — 1D',
    icon: '📊',
    teaches: 'Cache overlapping subproblems in an array',
    requires: 'Recursion on trees (Stage 6)',
    description: 'Recursion recomputes the same subproblem. Add a memo array and it becomes DP. Coin change, house robber, LIS — all the same shape: dp[i] = best answer ending at i.',
    orderRanges: [[71, 85], [176, 190]],
    conceptChain: ['recurse naively', 'spot repeated calls', 'cache in dp[]', 'build bottom-up'],
  },
  {
    id: 'intervals-heap',
    number: 8,
    title: 'Intervals, Heap & Union Find',
    icon: '🔗',
    teaches: 'Merge sorted ranges, top-K with heap, group membership',
    requires: 'Sorting (Stage 1) + Arrays (Stage 1)',
    description: 'Sort intervals by start and sweep once — O(n log n) kills the O(n²) overlap check. A heap gives you the min/max in O(log n). Union-Find answers "same group?" in near O(1).',
    orderRanges: [[206, 250], [641, 655]],
    conceptChain: ['sort by start', 'merge overlaps', 'heap for top-K', 'union-find for groups'],
  },
  {
    id: 'backtracking-trie',
    number: 9,
    title: 'Backtracking & Trie',
    icon: '🔄',
    teaches: 'Exhaustive search with pruning; prefix lookup in O(k)',
    requires: 'Tree recursion (Stage 6)',
    description: 'Backtracking is tree DFS where you undo a choice before returning. Permutations, N-Queens, word search. Tries make prefix lookups instant — built on the same recursive structure.',
    orderRanges: [[251, 280]],
    conceptChain: ['choose a candidate', 'recurse deeper', 'undo on return', 'trie for O(k) lookup'],
  },
  {
    id: 'graphs',
    number: 10,
    title: 'Graph Algorithms',
    icon: '🕸️',
    teaches: 'BFS/DFS on cyclic graphs, Dijkstra, topological sort',
    requires: 'Tree traversal (Stage 6) + Union Find (Stage 8)',
    description: 'A tree is a graph without cycles. Every BFS/DFS pattern transfers — you just add a visited set. Dijkstra is weighted BFS. Topological sort is DFS with a finish-time stack.',
    orderRanges: [[651, 685], [701, 730]],
    conceptChain: ['visited set for cycles', 'BFS = shortest hops', 'Dijkstra = weighted BFS', 'topo sort for DAGs'],
  },
  {
    id: 'advanced-dp',
    number: 11,
    title: 'Advanced DP & Greedy',
    icon: '⚡',
    teaches: '2D DP tables, interval DP, greedy exchange arguments',
    requires: 'DP 1D (Stage 7) + Sorting (Stage 1)',
    description: 'Grid paths, edit distance, partition problems. Greedy skips the table entirely by proving the local-optimal choice is globally optimal. Recognising which to use is the real skill.',
    orderRanges: [[311, 370], [416, 430], [731, 775]],
    conceptChain: ['dp[i][j] on 2D', 'interval [l][r]', 'prove greedy works', 'exchange argument'],
  },
  {
    id: 'bit-math',
    number: 12,
    title: 'Bit Manipulation & Math',
    icon: '🔢',
    teaches: 'O(1) bitwise tricks, number theory',
    requires: 'Array intuition (Stage 1)',
    description: 'XOR cancels pairs, masks isolate bits, shifts multiply by 2. These tricks appear inside harder problems as constant-time speedups — learn them after you know where they are useful.',
    orderRanges: [[101, 115], [461, 490], [776, 790], [926, 940]],
    conceptChain: ['XOR cancels pairs', 'mask + shift', 'prime sieve', 'modular arithmetic'],
  },
  {
    id: 'synthesis-interview',
    number: 13,
    title: 'Synthesis & Interview Prep',
    icon: '🏆',
    teaches: 'Combining all concepts under time pressure',
    requires: 'All prior stages',
    description: "Mock interviews, capstone problems, advanced synthesis. No new techniques — just fast pattern recognition across everything you've built. This is where it all clicks.",
    orderRanges: [[791, 925], [941, 1000]],
    conceptChain: ['recognise the pattern', 'pick the right tool', 'code it clean', 'verify edge cases'],
  },
]

export function getStageForProblem(problem: { id: string; order: number }): PathStage | null {
  return LEARNING_PATH.find((stage) => problemsInStage(stage)(problem)) ?? null
}

export function problemsInStage(stage: PathStage): (p: { id: string; order: number }) => boolean {
  const chain = chainForStage(stage.id)
  if (chain) {
    const ids = new Set(chain.steps.map((s) => s.id))
    return (p) => ids.has(p.id)
  }
  return (p) =>
    !isChainProblem(p.id) && stage.orderRanges.some(([lo, hi]) => p.order >= lo && p.order <= hi)
}
