import { Problem } from '../types'
import { CHAIN_PROBLEMS, applyChains } from './chains'
import { ADVANCED_PROBLEMS_86_100 } from './ADVANCED_PROBLEMS_86_100'
import { GREEDY_PROBLEMS_356_370 } from './GREEDY_PROBLEMS_356_370'
import { MATRIX_GRID_PROBLEMS_131_145 } from './MATRIX_GRID_PROBLEMS_131_145'
import { PROBLEMS_ADVANCED_BINARY_SEARCH_536_550 } from './problems_advanced_binary_search_536_550'
import { PROBLEMS_ADVANCED_DP_416_430 } from './problems_advanced_dp_416_430'
import { PROBLEMS_ADVANCED_GEOMETRY_896_910 } from './problems_advanced_geometry_896_910'
import problems from './problems_advanced_hash_tables_521_535'
import { PROBLEMS_ADVANCED_HEAP_656_670 } from './problems_advanced_heap_656_670'
import { PROBLEMS_ADVANCED_RECURSION_611_625 } from './problems_advanced_recursion_611_625'
import { PROBLEMS_ADVANCED_SLIDING_WINDOW_566_580 } from './problems_advanced_sliding_window_566_580'
import { ADVANCED_SORTING_596_610 } from './problems_advanced_sorting_596_610'
import { PROBLEMS_ADVANCED_STACK_QUEUE_581_595 } from './problems_advanced_stack_queue_581_595'
import { PROBLEMS_ADVANCED_SYNTHESIS_836_850 } from './problems_advanced_synthesis_836_850'
import { PROBLEMS_ADVANCED_TREES_446_460 } from './problems_advanced_trees_446_460'
import { PROBLEMS_ADVANCED_TWO_POINTERS } from './problems_advanced_two_pointers_551_565'
import { ADVANCED_UNION_FIND_PROBLEMS } from './problems_advanced_union_find_641_655'
import { PROBLEMS_ARRAY_MATRIX_ADVANCED_941_955 } from './problems_array_matrix_advanced_941_955'
import { PROBLEMS_BIT_101_115 } from './problems_bit_101_115'
import { PROBLEMS_BIT_MANIPULATION_ADVANCED_926_940 } from './problems_bit_manipulation_advanced_926_940'
import { PROBLEMS_CAPSTONE_986_1000 } from './problems_capstone_986_1000'
import { combinatoricsProblems476To490 } from './problems_combinatorics_476_490'
import { PROBLEMS_CONCURRENCY_866_880 } from './problems_concurrency_866_880'
// import { DATABASE_SQL_PROBLEMS_851_865 } from './problems_database_sql_851_865'  // Removed: SQL requires database runtime, not Go
import { PROBLEMS_DP_176_190 } from './problems_dp_176_190'
import { PROBLEMS_DP_71_85 } from './problems_dp_71_85'
import { PROBLEMS_FENWICK_TREE_626_640 } from './problems_fenwick_tree_626_640'
import { PROBLEMS_GEOMETRY_311_325 } from './problems_geometry_311_325'
import { PROBLEMS_GRAPH_COLORING_701_715 } from './problems_graph_coloring_701_715'
import { PROBLEMS_GRID_DP_761_775 } from './problems_grid_dp_761_775'
import { PROBLEMS_HEAP_236_250 } from './problems_heap_236_250'
import { PROBLEMS_INTERVALS_RANGES } from './problems_intervals_ranges_206_220'
import { PROBLEMS_LINKED_LIST_ADVANCED_971_985 } from './problems_linked_list_advanced_971_985'
import { PROBLEMS_LINKED_LISTS_506_520 } from './problems_linked_lists_506_520'
import { PROBLEMS_MATH_NUMBER_THEORY_461_475 } from './problems_math_number_theory_461_475'
import { MISCELLANEOUS_HARD_PROBLEMS_911_925 } from './problems_miscellaneous_hard_911_925'
import { PROBLEMS_MOCK_INTERVIEW_EASY_791_805 } from './problems_mock_interview_easy_791_805'
import { MOCK_INTERVIEW_HARD_821_835 } from './problems_mock_interview_hard_821_835'
import { PROBLEMS_MOCK_INTERVIEW_MEDIUM_806_820 } from './problems_mock_interview_medium_806_820'
import { PROBLEMS_NUMBER_THEORY_776_790 } from './problems_number_theory_776_790'
import { PROBLEMS_RECURSION_BACKTRACKING_251_265 } from './problems_recursion_backtracking_251_265'
import { PROBLEMS_SCHEDULING_341_355 } from './problems_scheduling_341_355'
import { PROBLEMS_SEGMENT_TREE_281_295 } from './problems_segment_tree_281_295'
import { PROBLEMS_SHORTEST_PATH_ADVANCED_716_730 } from './problems_shortest_path_advanced_716_730'
import { PROBLEMS_SLIDING_WINDOW_296_310 } from './problems_sliding_window_251_310'
import { PROBLEMS_STRING_ADVANCED_956_970 } from './problems_string_advanced_956_970'
import { PROBLEMS_STRING_DP_746_760 } from './problems_string_dp_746_760'
import { PROBLEMS_STRING_PATTERN_MATCHING_491_505 } from './problems_string_pattern_matching_491_505'
import { PROBLEMS_STRINGS_116_130 } from './problems_strings_116_130'
import { PROBLEMS_STRINGS_386_400_ADVANCED } from './problems_strings_386_400_advanced'
import { PROBLEMS_TOPOLOGICAL_SORT_671_685 } from './problems_topological_sort_671_685'
import { PROBLEMS_TREE_DP_731_745 } from './problems_tree_dp_731_745'
import { PROBLEMS_TREES_146_160 } from './problems_trees_146_160'
import { treeProblems } from './problems_trees_41_55'
import { PROBLEMS_TRIE_266_280 } from './problems_trie_266_280'
import { PROBLEMS_TWO_POINTERS_GREEDY } from './problems_two_pointers_greedy_191_205'
import { PROBLEMS_UNION_FIND_221_235 } from './problems_union_find_221_235'

const ALL_PROBLEMS: Problem[] = [
  // Chain problems come first: de-duplication keeps the first copy of an id,
  // so a chain's version replaces an older batch problem with the same id.
  ...CHAIN_PROBLEMS,
  ...ADVANCED_PROBLEMS_86_100,
  ...GREEDY_PROBLEMS_356_370,
  ...MATRIX_GRID_PROBLEMS_131_145,
  ...PROBLEMS_ADVANCED_BINARY_SEARCH_536_550,
  ...PROBLEMS_ADVANCED_DP_416_430,
  ...PROBLEMS_ADVANCED_GEOMETRY_896_910,
  ...problems,
  ...PROBLEMS_ADVANCED_HEAP_656_670,
  ...PROBLEMS_ADVANCED_RECURSION_611_625,
  ...PROBLEMS_ADVANCED_SLIDING_WINDOW_566_580,
  ...ADVANCED_SORTING_596_610,
  ...PROBLEMS_ADVANCED_STACK_QUEUE_581_595,
  ...PROBLEMS_ADVANCED_SYNTHESIS_836_850,
  ...PROBLEMS_ADVANCED_TREES_446_460,
  ...PROBLEMS_ADVANCED_TWO_POINTERS,
  ...ADVANCED_UNION_FIND_PROBLEMS,
  ...PROBLEMS_ARRAY_MATRIX_ADVANCED_941_955,
  ...PROBLEMS_BIT_101_115,
  ...PROBLEMS_BIT_MANIPULATION_ADVANCED_926_940,
  ...PROBLEMS_CAPSTONE_986_1000,
  ...combinatoricsProblems476To490,
  ...PROBLEMS_CONCURRENCY_866_880,
  // ...DATABASE_SQL_PROBLEMS_851_865,  // Removed: SQL requires database runtime
  ...PROBLEMS_DP_176_190,
  ...PROBLEMS_DP_71_85,
  ...PROBLEMS_FENWICK_TREE_626_640,
  ...PROBLEMS_GEOMETRY_311_325,
  ...PROBLEMS_GRAPH_COLORING_701_715,
  ...PROBLEMS_GRID_DP_761_775,
  ...PROBLEMS_HEAP_236_250,
  ...PROBLEMS_INTERVALS_RANGES,
  ...PROBLEMS_LINKED_LIST_ADVANCED_971_985,
  ...PROBLEMS_LINKED_LISTS_506_520,
  ...PROBLEMS_MATH_NUMBER_THEORY_461_475,
  ...MISCELLANEOUS_HARD_PROBLEMS_911_925,
  ...PROBLEMS_MOCK_INTERVIEW_EASY_791_805,
  ...MOCK_INTERVIEW_HARD_821_835,
  ...PROBLEMS_MOCK_INTERVIEW_MEDIUM_806_820,
  ...PROBLEMS_NUMBER_THEORY_776_790,
  ...PROBLEMS_RECURSION_BACKTRACKING_251_265,
  ...PROBLEMS_SCHEDULING_341_355,
  ...PROBLEMS_SEGMENT_TREE_281_295,
  ...PROBLEMS_SHORTEST_PATH_ADVANCED_716_730,
  ...PROBLEMS_SLIDING_WINDOW_296_310,
  ...PROBLEMS_STRING_ADVANCED_956_970,
  ...PROBLEMS_STRING_DP_746_760,
  ...PROBLEMS_STRING_PATTERN_MATCHING_491_505,
  ...PROBLEMS_STRINGS_116_130,
  ...PROBLEMS_STRINGS_386_400_ADVANCED,
  ...PROBLEMS_TOPOLOGICAL_SORT_671_685,
  ...PROBLEMS_TREE_DP_731_745,
  ...PROBLEMS_TREES_146_160,
  ...treeProblems,
  ...PROBLEMS_TRIE_266_280,
  ...PROBLEMS_TWO_POINTERS_GREEDY,
  ...PROBLEMS_UNION_FIND_221_235,
]

// Standard Go test helpers that agent-generated testCode frequently references
// but forgot to define. Injected into testCode only when referenced and undefined.
const GO_HELPERS: Record<string, string> = {
  deepEqualInt: `func deepEqualInt(a, b []int) bool {
\tif len(a) != len(b) {
\t\treturn false
\t}
\tfor i := range a {
\t\tif a[i] != b[i] {
\t\t\treturn false
\t\t}
\t}
\treturn true
}`,
  deepEqualStr: `func deepEqualStr(a, b []string) bool {
\tif len(a) != len(b) {
\t\treturn false
\t}
\tfor i := range a {
\t\tif a[i] != b[i] {
\t\t\treturn false
\t\t}
\t}
\treturn true
}`,
  deepEqualInt2D: `func deepEqualInt2D(a, b [][]int) bool {
\tif len(a) != len(b) {
\t\treturn false
\t}
\tfor i := range a {
\t\tif !deepEqualInt2DRow(a[i], b[i]) {
\t\t\treturn false
\t\t}
\t}
\treturn true
}
func deepEqualInt2DRow(a, b []int) bool {
\tif len(a) != len(b) {
\t\treturn false
\t}
\tfor i := range a {
\t\tif a[i] != b[i] {
\t\t\treturn false
\t\t}
\t}
\treturn true
}`
}

function ensurePackageMain(src: string): string {
  if (!src) return src
  if (/\bpackage\s+main\b/.test(src)) return src
  return 'package main\n\n' + src.replace(/^\s*\n/, '')
}

function injectHelpers(testCode: string): string {
  if (!testCode) return testCode
  let out = testCode
  for (const [name, impl] of Object.entries(GO_HELPERS)) {
    const called = new RegExp(`\\b${name}\\s*\\(`).test(out)
    const defined = new RegExp(`func\\s+${name}\\s*\\(`).test(out)
    if (called && !defined) {
      out += `\n\n${impl}\n`
    }
  }
  return out
}

// Standard LeetCode struct definitions, injected into the solution when the
// problem references them but neither solution nor testCode defines them.
const STRUCT_DEFS: Record<string, string> = {
  ListNode: `type ListNode struct {
\tVal  int
\tNext *ListNode
}`,
  TreeNode: `type TreeNode struct {
\tVal   int
\tLeft  *TreeNode
\tRight *TreeNode
}`
}

function injectStructs(solution: string, testCode: string): string {
  let out = solution
  for (const [name, def] of Object.entries(STRUCT_DEFS)) {
    const referenced =
      new RegExp(`\\b${name}\\b`).test(solution) || new RegExp(`\\b${name}\\b`).test(testCode)
    const defined =
      new RegExp(`type\\s+${name}\\s+struct`).test(solution) ||
      new RegExp(`type\\s+${name}\\s+struct`).test(testCode)
    if (referenced && !defined) {
      out += `\n\n${def}\n`
    }
  }
  return out
}

function normalize(p: Problem): Problem {
  const code = ensurePackageMain(p.code)
  const solution = ensurePackageMain(p.solution)
  const testCode = injectHelpers(ensurePackageMain(p.testCode))
  return {
    ...p,
    code,
    solution: injectStructs(solution, testCode),
    testCode
  }
}

export const PROBLEMS: Problem[] = (() => {
  const seen = new Set<string>()
  const unique: Problem[] = []
  for (const p of ALL_PROBLEMS) {
    if (seen.has(p.id)) continue
    seen.add(p.id)
    unique.push(normalize(p))
  }
  return applyChains(unique.sort((a, b) => a.order - b.order))
})()

export function getAllProblems(): Problem[] {
  return PROBLEMS
}

export function getProblemsByCategory(category: string): Problem[] {
  return PROBLEMS.filter((p) => p.category === category)
}

export function getProblemsByDifficulty(difficulty: string): Problem[] {
  return PROBLEMS.filter((p) => p.difficulty === difficulty)
}
