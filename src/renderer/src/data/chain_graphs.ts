import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 7 concept chain: Graph Algorithms
//
// Arc: adjacency list → DFS reachability → BFS shortest hops → cycle detection →
// topological sort → union-find → Dijkstra → implicit graphs (word ladder) →
// topo sort from string ordering (alien dictionary).
//
// Validate with:
//   bun scripts/check-chains.ts --chain src/renderer/src/data/chain_graphs.ts

export const GRAPHS_CHAIN: ConceptChain = {
  stageId: 'graphs',
  steps: [
    {
      id: 'gr_01_adjacency_list',
      concept: 'A graph is stored as an adjacency list: for each node, a sorted slice of its neighbours.',
      requires: [],
    },
    {
      id: 'gr_02_dfs_reachability',
      concept: 'DFS explores every path from a source, marking visited nodes to avoid cycles.',
      requires: ['gr_01_adjacency_list'],
    },
    {
      id: 'lc_200_number_of_islands',
      concept: 'DFS on a grid treats each cell as a node; sinking visited land cells removes the need for a separate visited array.',
      requires: ['gr_02_dfs_reachability'],
    },
    {
      id: 'gr_03_count_components',
      concept: 'Running DFS from every unvisited node counts connected components in one pass.',
      requires: ['gr_02_dfs_reachability'],
    },
    {
      id: 'gr_04_bfs_shortest_hops',
      concept: 'BFS visits nodes layer by layer; the layer a node is first reached gives its minimum hop count.',
      requires: ['gr_01_adjacency_list'],
    },
    {
      id: 'lc_994_rotting_oranges',
      concept: 'Multi-source BFS seeds the queue with every starting cell simultaneously; the layer count gives the elapsed time.',
      requires: ['gr_04_bfs_shortest_hops'],
    },
    {
      id: 'lc_133_clone_graph',
      concept: 'A visited map from original node to clone acts as both a cycle-breaker and a memo for shared neighbours.',
      requires: ['gr_02_dfs_reachability'],
    },
    {
      id: 'lc_207_course_schedule',
      concept: 'Three-colour DFS (unvisited / in-stack / done) detects directed cycles without retrying finished subtrees.',
      requires: ['gr_03_count_components'],
    },
    {
      id: 'lc_210_course_schedule_ii',
      concept: 'Appending a node after finishing all its descendants and reversing the result gives a valid topological order.',
      requires: ['lc_207_course_schedule'],
    },
    {
      id: 'gr_05_union_find_basic',
      concept: 'Union-find with path compression and union-by-rank answers online connectivity queries in near-constant time.',
      requires: ['gr_01_adjacency_list'],
    },
    {
      id: 'gr_06_find_cycle_edge',
      concept: 'The first union that merges two already-connected nodes identifies the edge that closes a cycle.',
      requires: ['gr_05_union_find_basic'],
    },
    {
      id: 'gr_07_dijkstra_intro',
      concept: "Dijkstra's algorithm greedily settles the unvisited node with the smallest tentative distance, then relaxes its edges.",
      requires: ['gr_04_bfs_shortest_hops'],
    },
    {
      id: 'lc_743_network_delay_time',
      concept: "Dijkstra from the source gives the arrival time at every node; the answer is the maximum over all nodes.",
      requires: ['gr_07_dijkstra_intro'],
    },
    {
      id: 'lc_787_cheapest_flights_k_stops',
      concept: 'Bellman-Ford with exactly k+1 relaxation rounds finds the cheapest path using at most k intermediate cities.',
      requires: ['gr_07_dijkstra_intro'],
    },
    {
      id: 'lc_417_pacific_atlantic',
      concept: 'Reverse the flow: BFS inward from each ocean border, expanding to cells at least as high as the current cell.',
      requires: ['lc_200_number_of_islands', 'gr_04_bfs_shortest_hops'],
    },
    {
      id: 'gr_08_word_neighbors',
      concept: "An implicit graph has no stored edges; adjacency is computed on demand — here, by swapping one letter at a time.",
      requires: ['gr_04_bfs_shortest_hops'],
    },
    {
      id: 'lc_127_word_ladder',
      concept: 'BFS on the implicit word graph finds the shortest transformation sequence; a visited set prevents revisiting words.',
      requires: ['gr_08_word_neighbors'],
    },
    {
      id: 'gr_09_char_order_constraints',
      concept: 'Two adjacent words in an alien dictionary reveal one ordering constraint: the first differing character pair.',
      requires: ['lc_210_course_schedule_ii'],
    },
    {
      id: 'lc_269_alien_dictionary',
      concept: "Build a character DAG from adjacent-word constraints and run Kahn's BFS topological sort; a cycle means the input is invalid.",
      requires: ['gr_09_char_order_constraints', 'lc_210_course_schedule_ii'],
    },
  ],
}

type Draft = Omit<Problem, 'category' | 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ─── 1. Build adjacency list ─────────────────────────────────────────────
  {
    id: 'gr_01_adjacency_list',
    title: 'Build Adjacency List',
    difficulty: 'easy',
    tags: ['Graphs'],
    description: `Given an undirected graph with **n** nodes (0-indexed) and a list of edges, build and return its adjacency list. Each adjacency slice must be **sorted** in ascending order.

**Example 1:**
\`\`\`
n = 4, edges = [[0,1],[1,2],[2,3]]
Output: [[1],[0,2],[1,3],[2]]
\`\`\`

**Example 2:**
\`\`\`
n = 3, edges = []
Output: [[],[],[]]
\`\`\`

**Constraints:**
- 1 <= n <= 1000
- 0 <= edges.length <= 5000
- edges[i] = [u, v], 0 <= u, v < n, u != v
- Each edge appears at most once`,
    hints: [
      'Allocate a slice of n slices, then for each edge [u,v] append v to adj[u] and u to adj[v].',
      'After processing all edges, sort each adjacency slice with sort.Ints so the order is deterministic.',
      'An isolated node (no edges) ends up with an empty slice — allocating adj := make([][]int, n) handles that automatically.',
    ],
    code: `package main

// BuildAdjList builds an undirected adjacency list for n nodes (0-indexed).
// Each neighbour slice is sorted in ascending order.
// TODO: iterate edges, add both directions, then sort each slice with sort.Ints.
func BuildAdjList(n int, edges [][]int) [][]int {
	return nil
}
`,
    solution: `package main

import "sort"

// BuildAdjList builds an undirected adjacency list for n nodes (0-indexed).
// Each neighbour slice is sorted in ascending order. O(E log E)
func BuildAdjList(n int, edges [][]int) [][]int {
	adj := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}
	for i := range adj {
		sort.Ints(adj[i])
	}
	return adj
}
`,
    testCode: `package main

import (
	"reflect"
	"testing"
)

func TestBuildAdjList(t *testing.T) {
	tests := []struct {
		n     int
		edges [][]int
		want  [][]int
	}{
		{4, [][]int{{0, 1}, {1, 2}, {2, 3}}, [][]int{{1}, {0, 2}, {1, 3}, {2}}},
		{3, [][]int{}, [][]int{{}, {}, {}}},
		{1, [][]int{}, [][]int{{}}},
		{2, [][]int{{0, 1}}, [][]int{{1}, {0}}},
		{5, [][]int{{0, 4}, {1, 4}, {2, 4}, {3, 4}}, [][]int{{4}, {4}, {4}, {4}, {0, 1, 2, 3}}},
		{4, [][]int{{0, 1}, {0, 2}, {0, 3}}, [][]int{{1, 2, 3}, {0}, {0}, {0}}},
		{3, [][]int{{0, 1}, {1, 2}, {0, 2}}, [][]int{{1, 2}, {0, 2}, {0, 1}}},
	}
	for _, tt := range tests {
		got := BuildAdjList(tt.n, tt.edges)
		// normalise nil slices to empty for comparison
		for i := range got {
			if got[i] == nil {
				got[i] = []int{}
			}
		}
		for i := range tt.want {
			if tt.want[i] == nil {
				tt.want[i] = []int{}
			}
		}
		if !reflect.DeepEqual(got, tt.want) {
			t.Errorf("BuildAdjList(%d, %v) = %v, want %v", tt.n, tt.edges, got, tt.want)
		}
	}
}
`,
  },

  // ─── 2. DFS reachability ─────────────────────────────────────────────────
  {
    id: 'gr_02_dfs_reachability',
    title: 'DFS Reachability Check',
    difficulty: 'easy',
    tags: ['Graphs', 'DFS'],
    description: `Given an undirected graph as an adjacency list and two nodes **src** and **dst**, return \`true\` if dst is reachable from src and \`false\` otherwise.

**Example 1:**
\`\`\`
adj = [[1,2],[0,2],[0,1,3],[2]]  (a 4-node path 0-1-2-3 with extra edge 0-2)
src = 0, dst = 3  →  true
\`\`\`

**Example 2:**
\`\`\`
adj = [[1],[0],[3],[2]]  (two separate edges: 0-1 and 2-3)
src = 0, dst = 3  →  false
\`\`\`

**Constraints:**
- 1 <= len(adj) <= 1000
- adj[i] contains valid node indices, no self-loops
- 0 <= src, dst < len(adj)`,
    hints: [
      'Use a visited boolean slice to avoid revisiting nodes — without it the DFS loops forever on a cycle.',
      'The base cases are: src == dst (immediately true) and a node with no unvisited neighbours (dead end, return false).',
      'A recursive DFS function visits a node, marks it, and returns true as soon as any recursive call returns true.',
    ],
    code: `package main

// CanReach reports whether dst is reachable from src in an undirected graph
// given as an adjacency list. O(V + E)
// TODO: implement DFS with a visited slice to avoid infinite loops on cycles.
func CanReach(adj [][]int, src, dst int) bool {
	return false
}
`,
    solution: `package main

// CanReach reports whether dst is reachable from src in an undirected graph
// given as an adjacency list. O(V + E)
func CanReach(adj [][]int, src, dst int) bool {
	if src == dst {
		return true
	}
	visited := make([]bool, len(adj))
	var dfs func(node int) bool
	dfs = func(node int) bool {
		if node == dst {
			return true
		}
		visited[node] = true
		for _, nb := range adj[node] {
			if !visited[nb] {
				if dfs(nb) {
					return true
				}
			}
		}
		return false
	}
	return dfs(src)
}
`,
    testCode: `package main

import "testing"

func TestCanReach(t *testing.T) {
	tests := []struct {
		adj        [][]int
		src, dst   int
		want       bool
	}{
		{[][]int{{1}, {0}}, 0, 1, true},
		{[][]int{{1}, {0}}, 0, 0, true},
		{[][]int{{1}, {0}, {3}, {2}}, 0, 3, false},
		{[][]int{{1, 2}, {0, 2}, {0, 1, 3}, {2}}, 0, 3, true},
		{[][]int{{1}, {0, 2}, {1, 3}, {2}}, 0, 3, true},
		{[][]int{{1}, {0}, {}}, 0, 2, false},
		{[][]int{{1, 2, 3}, {0}, {0}, {0}}, 1, 3, true},
		{[][]int{{1}, {0}, {3}, {2}, {}}, 0, 4, false},
	}
	for _, tt := range tests {
		if got := CanReach(tt.adj, tt.src, tt.dst); got != tt.want {
			t.Errorf("CanReach(adj, %d, %d) = %v, want %v", tt.src, tt.dst, got, tt.want)
		}
	}
}
`,
  },

  // ─── 3. Number of Islands ────────────────────────────────────────────────
  {
    id: 'lc_200_number_of_islands',
    title: 'Number of Islands',
    difficulty: 'medium',
    tags: ['Graphs', 'DFS', 'Grid'],
    description: `Given a 2-D grid of \`'1'\` (land) and \`'0'\` (water), count the number of islands. An island is a maximal group of land cells connected horizontally or vertically.

**Example 1:**
\`\`\`
grid = [
  ['1','1','0'],
  ['0','1','0'],
  ['0','0','1']
]
Output: 2
\`\`\`

**Example 2:**
\`\`\`
grid = [
  ['1','0','1'],
  ['0','0','0'],
  ['1','0','1']
]
Output: 4
\`\`\`

**Constraints:**
- 1 <= rows, cols <= 300
- grid[i][j] is \`'0'\` or \`'1'\``,
    hints: [
      'Scan every cell; when you find a \'1\', increment the count and launch a DFS to sink the entire island (overwrite \'1\' with \'0\').',
      'The DFS spreads in four directions. Any cell that is out of bounds, already \'0\', or already visited is a dead end — return immediately.',
      'Sinking visited cells in-place means you never need a separate visited grid: a cell is visited the moment it becomes \'0\'.',
    ],
    code: `package main

// NumIslands counts the number of islands in a 2-D binary grid.
// '1' = land, '0' = water. Connected land cells (4-directional) form one island.
// TODO: scan for '1' cells, DFS to sink the island, count how many DFS calls you start.
func NumIslands(grid [][]byte) int {
	return 0
}
`,
    solution: `package main

// NumIslands counts the number of islands in a 2-D binary grid. O(rows × cols)
func NumIslands(grid [][]byte) int {
	if len(grid) == 0 {
		return 0
	}
	rows, cols := len(grid), len(grid[0])
	var sink func(r, c int)
	sink = func(r, c int) {
		if r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1' {
			return
		}
		grid[r][c] = '0'
		sink(r+1, c); sink(r-1, c); sink(r, c+1); sink(r, c-1)
	}
	count := 0
	for r := range grid {
		for c := range grid[r] {
			if grid[r][c] == '1' {
				count++
				sink(r, c)
			}
		}
	}
	return count
}
`,
    testCode: `package main

import "testing"

func cloneGrid(g [][]byte) [][]byte {
	out := make([][]byte, len(g))
	for i, row := range g {
		out[i] = append([]byte{}, row...)
	}
	return out
}

func TestNumIslands(t *testing.T) {
	tests := []struct {
		grid [][]byte
		want int
	}{
		{[][]byte{{'1'}}, 1},
		{[][]byte{{'0'}}, 0},
		{[][]byte{{'1', '1', '0'}, {'0', '1', '0'}, {'0', '0', '1'}}, 2},
		{[][]byte{{'1', '0', '1'}, {'0', '0', '0'}, {'1', '0', '1'}}, 4},
		{[][]byte{{'1', '1', '1'}, {'1', '1', '1'}, {'1', '1', '1'}}, 1},
		{[][]byte{{'0', '0', '0'}, {'0', '0', '0'}}, 0},
		{[][]byte{{'1', '0'}, {'0', '1'}}, 2},
		{[][]byte{{'1', '1', '0', '0', '0'}, {'1', '1', '0', '0', '0'}, {'0', '0', '1', '0', '0'}, {'0', '0', '0', '1', '1'}}, 3},
	}
	for _, tt := range tests {
		g := cloneGrid(tt.grid)
		if got := NumIslands(g); got != tt.want {
			t.Errorf("NumIslands(%v) = %d, want %d", tt.grid, got, tt.want)
		}
	}
}
`,
  },

  // ─── 4. Count connected components ───────────────────────────────────────
  {
    id: 'gr_03_count_components',
    title: 'Count Connected Components',
    difficulty: 'easy',
    tags: ['Graphs', 'DFS'],
    description: `Given an undirected graph with **n** nodes (0-indexed) and a list of edges, return the number of connected components.

**Example 1:**
\`\`\`
n = 5, edges = [[0,1],[1,2],[3,4]]
Output: 2   (component {0,1,2} and component {3,4})
\`\`\`

**Example 2:**
\`\`\`
n = 4, edges = [[0,1],[2,3],[1,2]]
Output: 1   (all nodes are connected)
\`\`\`

**Constraints:**
- 1 <= n <= 2000
- 0 <= edges.length <= 5000
- Each undirected edge [u,v] appears at most once`,
    hints: [
      'Build an adjacency list first (same as Build Adjacency List), then iterate every node.',
      'If a node has not been visited yet, it is the entry point of a new component — increment the counter and DFS to mark the whole component.',
      'After the loop, the counter equals the number of times you started a fresh DFS — which is exactly the number of components.',
    ],
    code: `package main

// CountComponents returns the number of connected components in an undirected
// graph with n nodes (0-indexed). O(V + E)
// TODO: build adj list, then DFS from every unvisited node, counting how many times you start.
func CountComponents(n int, edges [][]int) int {
	return 0
}
`,
    solution: `package main

// CountComponents returns the number of connected components in an undirected
// graph with n nodes (0-indexed). O(V + E)
func CountComponents(n int, edges [][]int) int {
	adj := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}
	visited := make([]bool, n)
	var dfs func(node int)
	dfs = func(node int) {
		visited[node] = true
		for _, nb := range adj[node] {
			if !visited[nb] {
				dfs(nb)
			}
		}
	}
	count := 0
	for i := range adj {
		if !visited[i] {
			count++
			dfs(i)
		}
	}
	return count
}
`,
    testCode: `package main

import "testing"

func TestCountComponents(t *testing.T) {
	tests := []struct {
		n     int
		edges [][]int
		want  int
	}{
		{5, [][]int{{0, 1}, {1, 2}, {3, 4}}, 2},
		{4, [][]int{{0, 1}, {2, 3}, {1, 2}}, 1},
		{3, [][]int{}, 3},
		{1, [][]int{}, 1},
		{5, [][]int{}, 5},
		{4, [][]int{{0, 1}, {2, 3}}, 2},
		{6, [][]int{{0, 1}, {1, 2}, {2, 0}, {3, 4}}, 3},
		{5, [][]int{{0, 1}, {1, 2}, {2, 3}, {3, 4}}, 1},
	}
	for _, tt := range tests {
		if got := CountComponents(tt.n, tt.edges); got != tt.want {
			t.Errorf("CountComponents(%d, %v) = %d, want %d", tt.n, tt.edges, got, tt.want)
		}
	}
}
`,
  },

  // ─── 5. BFS shortest hops ────────────────────────────────────────────────
  {
    id: 'gr_04_bfs_shortest_hops',
    title: 'BFS Shortest Path (Unweighted)',
    difficulty: 'easy',
    tags: ['Graphs', 'BFS'],
    description: `Given an undirected, unweighted graph as an adjacency list, return the minimum number of edges to traverse from **src** to **dst**, or \`-1\` if dst is unreachable.

**Example 1:**
\`\`\`
adj = [[1,2],[0,3],[0,3],[1,2]]  (square graph 0-1-3-2-0)
src = 0, dst = 3  →  2
\`\`\`

**Example 2:**
\`\`\`
adj = [[1],[0],[3],[2]]  (two disconnected edges)
src = 0, dst = 3  →  -1
\`\`\`

**Constraints:**
- 1 <= len(adj) <= 1000
- 0 <= src, dst < len(adj)`,
    hints: [
      'BFS is correct here because every edge has the same cost (1 hop); DFS might find a path but not the shortest one.',
      'Initialise a dist slice to -1. Set dist[src] = 0, enqueue src, then for each dequeued node update unvisited neighbours to dist[node] + 1.',
      'Return dist[dst] once it is set, or -1 at the end if dst was never reached.',
    ],
    code: `package main

// ShortestHops returns the minimum number of edges from src to dst in an
// undirected, unweighted graph given as an adjacency list, or -1 if unreachable.
// TODO: BFS from src, tracking distance; return dist[dst].
func ShortestHops(adj [][]int, src, dst int) int {
	return -1
}
`,
    solution: `package main

// ShortestHops returns the minimum number of edges from src to dst. O(V + E)
func ShortestHops(adj [][]int, src, dst int) int {
	if src == dst {
		return 0
	}
	dist := make([]int, len(adj))
	for i := range dist {
		dist[i] = -1
	}
	dist[src] = 0
	queue := []int{src}
	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]
		for _, nb := range adj[node] {
			if dist[nb] == -1 {
				dist[nb] = dist[node] + 1
				if nb == dst {
					return dist[nb]
				}
				queue = append(queue, nb)
			}
		}
	}
	return -1
}
`,
    testCode: `package main

import "testing"

func TestShortestHops(t *testing.T) {
	tests := []struct {
		adj        [][]int
		src, dst   int
		want       int
	}{
		{[][]int{{1}, {0}}, 0, 1, 1},
		{[][]int{{1}, {0}}, 0, 0, 0},
		{[][]int{{1}, {0}, {3}, {2}}, 0, 3, -1},
		{[][]int{{1, 2}, {0, 3}, {0, 3}, {1, 2}}, 0, 3, 2},
		{[][]int{{1}, {0, 2}, {1, 3}, {2}}, 0, 3, 3},
		{[][]int{{1, 2}, {0, 2}, {0, 1, 3}, {2}}, 0, 3, 2},
		{[][]int{{1, 2, 3}, {0}, {0}, {0}}, 1, 3, 2},
		{[][]int{{1}, {0, 2}, {1}, {}}, 0, 3, -1},
	}
	for _, tt := range tests {
		if got := ShortestHops(tt.adj, tt.src, tt.dst); got != tt.want {
			t.Errorf("ShortestHops(adj, %d, %d) = %d, want %d", tt.src, tt.dst, got, tt.want)
		}
	}
}
`,
  },

  // ─── 6. Rotting Oranges ──────────────────────────────────────────────────
  {
    id: 'lc_994_rotting_oranges',
    title: 'Rotting Oranges',
    difficulty: 'medium',
    tags: ['Graphs', 'BFS', 'Grid'],
    description: `You have a grid where each cell is \`0\` (empty), \`1\` (fresh orange), or \`2\` (rotten orange). Every minute, any fresh orange adjacent (4-directional) to a rotten one becomes rotten. Return the minimum number of minutes until no fresh oranges remain, or \`-1\` if that is impossible.

**Example 1:**
\`\`\`
grid = [[2,1,1],[1,1,0],[0,1,1]]
Output: 4
\`\`\`

**Example 2:**
\`\`\`
grid = [[0,2]]
Output: 0   (no fresh oranges)
\`\`\`

**Constraints:**
- 1 <= rows, cols <= 10
- grid[i][j] is 0, 1, or 2`,
    hints: [
      'Unlike single-source BFS, seed the queue with ALL rotten cells at minute 0 — they all spread simultaneously.',
      'Count fresh oranges up front. Each time you rot a neighbour, decrement the counter. When the queue empties, check if the counter reached 0.',
      'Each level of BFS corresponds to one elapsed minute; use the same technique as BFS level-order traversal (snapshot queue length before expanding).',
    ],
    code: `package main

// OrangesRotting returns the minimum minutes until every fresh orange is rotten,
// or -1 if impossible. 0=empty 1=fresh 2=rotten.
// TODO: multi-source BFS seeded with all rotten oranges; count elapsed levels.
func OrangesRotting(grid [][]int) int {
	return -1
}
`,
    solution: `package main

// OrangesRotting returns the minimum minutes until every fresh orange is rotten,
// or -1 if impossible. O(rows × cols)
func OrangesRotting(grid [][]int) int {
	rows, cols := len(grid), len(grid[0])
	fresh := 0
	queue := [][2]int{}
	for r := range grid {
		for c := range grid[r] {
			switch grid[r][c] {
			case 2:
				queue = append(queue, [2]int{r, c})
			case 1:
				fresh++
			}
		}
	}
	if fresh == 0 {
		return 0
	}
	dirs := [][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}
	minutes := 0
	for len(queue) > 0 && fresh > 0 {
		minutes++
		next := [][2]int{}
		for _, pos := range queue {
			for _, d := range dirs {
				nr, nc := pos[0]+d[0], pos[1]+d[1]
				if nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1 {
					grid[nr][nc] = 2
					fresh--
					next = append(next, [2]int{nr, nc})
				}
			}
		}
		queue = next
	}
	if fresh > 0 {
		return -1
	}
	return minutes
}
`,
    testCode: `package main

import "testing"

func cloneIntGrid(g [][]int) [][]int {
	out := make([][]int, len(g))
	for i, row := range g {
		out[i] = append([]int{}, row...)
	}
	return out
}

func TestOrangesRotting(t *testing.T) {
	tests := []struct {
		grid [][]int
		want int
	}{
		{[][]int{{2, 1, 1}, {1, 1, 0}, {0, 1, 1}}, 4},
		{[][]int{{0, 2}}, 0},
		{[][]int{{1}}, -1},
		{[][]int{{2}}, 0},
		{[][]int{{0}}, 0},
		{[][]int{{2, 1, 1}, {0, 1, 1}, {1, 0, 1}}, -1},
		{[][]int{{1, 2}}, 1},
		{[][]int{{2, 1, 1}, {1, 1, 1}, {0, 1, 2}}, 2},
	}
	for _, tt := range tests {
		g := cloneIntGrid(tt.grid)
		if got := OrangesRotting(g); got != tt.want {
			t.Errorf("OrangesRotting(%v) = %d, want %d", tt.grid, got, tt.want)
		}
	}
}
`,
  },

  // ─── 7. Clone Graph ──────────────────────────────────────────────────────
  {
    id: 'lc_133_clone_graph',
    title: 'Clone Graph',
    difficulty: 'medium',
    tags: ['Graphs', 'DFS'],
    description: `Given a reference to a node in a connected undirected graph, return a **deep copy** of the entire graph. Each node has an integer value and a list of neighbours. The cloned graph must be structurally identical but use entirely new node objects.

**Example:**
\`\`\`
Input: node 1 in the graph 1 -- 2 -- 3 -- 4 -- 1
Output: a deep copy of the same 4-node cycle, starting at the clone of node 1
\`\`\`

**Constraints:**
- 1 <= number of nodes <= 100
- 1 <= Node.Val <= 100, all values are unique
- The graph is connected and has no self-loops or repeated edges`,
    hints: [
      'Use a map from original *Node to its clone. Before recursing into a neighbour, check if its clone already exists — that handles cycles.',
      'Create the clone for the current node first (before the recursive calls), then populate its Neighbours slice — same as DFS reachability but building structure on the way back.',
      'The map doubles as a visited set: if the clone already exists in the map, return it immediately without re-traversing.',
    ],
    code: `package main

// Node is a vertex in an undirected graph.
type Node struct {
	Val       int
	Neighbors []*Node
}

// CloneGraph returns a deep copy of the connected component containing node.
// Returns nil when node is nil.
// TODO: DFS with a map[*Node]*Node memo — create the clone before recursing.
func CloneGraph(node *Node) *Node {
	return nil
}
`,
    solution: `package main

// Node is a vertex in an undirected graph.
type Node struct {
	Val       int
	Neighbors []*Node
}

// CloneGraph returns a deep copy of the connected component containing node. O(V + E)
func CloneGraph(node *Node) *Node {
	if node == nil {
		return nil
	}
	cloned := map[*Node]*Node{}
	var dfs func(*Node) *Node
	dfs = func(n *Node) *Node {
		if c, ok := cloned[n]; ok {
			return c
		}
		c := &Node{Val: n.Val}
		cloned[n] = c // register before recursing to handle cycles
		for _, nb := range n.Neighbors {
			c.Neighbors = append(c.Neighbors, dfs(nb))
		}
		return c
	}
	return dfs(node)
}
`,
    testCode: `package main

import (
	"sort"
	"testing"
)

func bfsVals(node *Node) map[int][]int {
	if node == nil {
		return nil
	}
	result := map[int][]int{}
	seen := map[*Node]bool{node: true}
	queue := []*Node{node}
	for len(queue) > 0 {
		n := queue[0]
		queue = queue[1:]
		nbs := []int{}
		for _, nb := range n.Neighbors {
			nbs = append(nbs, nb.Val)
			if !seen[nb] {
				seen[nb] = true
				queue = append(queue, nb)
			}
		}
		sort.Ints(nbs)
		result[n.Val] = nbs
	}
	return result
}

func TestCloneGraph(t *testing.T) {
	// nil case
	if got := CloneGraph(nil); got != nil {
		t.Errorf("CloneGraph(nil) = %v, want nil", got)
	}

	// single node, no neighbours
	n1 := &Node{Val: 1}
	c1 := CloneGraph(n1)
	if c1 == nil || c1.Val != 1 || len(c1.Neighbors) != 0 {
		t.Errorf("single node clone wrong: got %v", c1)
	}
	if c1 == n1 {
		t.Error("clone of single node is the same pointer, want deep copy")
	}

	// 4-node cycle: 1-2-3-4-1
	a, b, c, d := &Node{Val: 1}, &Node{Val: 2}, &Node{Val: 3}, &Node{Val: 4}
	a.Neighbors = []*Node{b, d}
	b.Neighbors = []*Node{a, c}
	c.Neighbors = []*Node{b, d}
	d.Neighbors = []*Node{a, c}
	clone := CloneGraph(a)
	if clone == nil {
		t.Fatal("CloneGraph(4-cycle) = nil, want non-nil")
	}
	if clone == a {
		t.Error("returned the same pointer, want deep copy")
	}
	want := map[int][]int{1: {2, 4}, 2: {1, 3}, 3: {2, 4}, 4: {1, 3}}
	got := bfsVals(clone)
	for v, nbs := range want {
		g := got[v]
		if len(g) != len(nbs) {
			t.Errorf("node %d: clone neighbours = %v, want %v", v, g, nbs)
			continue
		}
		for i := range nbs {
			if g[i] != nbs[i] {
				t.Errorf("node %d: clone neighbours = %v, want %v", v, g, nbs)
			}
		}
	}
	// verify independence
	a.Val = 99
	if clone.Val == 99 {
		t.Error("mutating original changed the clone — not a deep copy")
	}
}
`,
  },

  // ─── 8. Course Schedule ──────────────────────────────────────────────────
  {
    id: 'lc_207_course_schedule',
    title: 'Course Schedule',
    difficulty: 'medium',
    tags: ['Graphs', 'DFS', 'Topological Sort'],
    description: `You must take **numCourses** courses labelled 0 to numCourses-1. Each prerequisite pair \`[a, b]\` means you must finish course b before starting course a. Return \`true\` if you can finish all courses, or \`false\` if the requirements form a cycle.

**Example 1:**
\`\`\`
numCourses = 2, prerequisites = [[1,0]]
Output: true   (take 0, then 1)
\`\`\`

**Example 2:**
\`\`\`
numCourses = 2, prerequisites = [[1,0],[0,1]]
Output: false  (0 requires 1 and 1 requires 0 — cycle)
\`\`\`

**Constraints:**
- 1 <= numCourses <= 2000
- 0 <= prerequisites.length <= 5000
- prerequisites[i] = [a, b], a != b`,
    hints: [
      'Model the prerequisites as a directed graph: edge b → a means "b must come before a". A cycle in this graph makes the schedule impossible.',
      'Three-colour DFS: unvisited (0), in-stack (1), done (2). If you reach a node marked in-stack, you have found a cycle.',
      'Once a node is fully explored (all descendants processed), mark it done (2). Future DFS calls to it return true immediately without re-exploring.',
    ],
    code: `package main

// CanFinish returns true if all numCourses can be completed given the
// prerequisites. prerequisites[i] = [a, b] means b must be taken before a.
// TODO: build a directed graph and detect cycles with three-colour DFS.
func CanFinish(numCourses int, prerequisites [][]int) bool {
	return false
}
`,
    solution: `package main

// CanFinish returns true if no cycle exists in the prerequisite graph. O(V + E)
func CanFinish(numCourses int, prerequisites [][]int) bool {
	adj := make([][]int, numCourses)
	for _, p := range prerequisites {
		a, b := p[0], p[1]
		adj[b] = append(adj[b], a) // b must come before a
	}
	// 0=unvisited  1=in-stack  2=done
	state := make([]int, numCourses)
	var dfs func(int) bool
	dfs = func(node int) bool {
		if state[node] == 1 {
			return false // cycle
		}
		if state[node] == 2 {
			return true // already fully explored
		}
		state[node] = 1
		for _, nb := range adj[node] {
			if !dfs(nb) {
				return false
			}
		}
		state[node] = 2
		return true
	}
	for i := 0; i < numCourses; i++ {
		if state[i] == 0 && !dfs(i) {
			return false
		}
	}
	return true
}
`,
    testCode: `package main

import "testing"

func TestCanFinish(t *testing.T) {
	tests := []struct {
		n     int
		pre   [][]int
		want  bool
	}{
		{2, [][]int{{1, 0}}, true},
		{2, [][]int{{1, 0}, {0, 1}}, false},
		{1, [][]int{}, true},
		{3, [][]int{{1, 0}, {2, 1}}, true},
		{3, [][]int{{1, 0}, {2, 1}, {0, 2}}, false},
		{4, [][]int{{1, 0}, {2, 0}, {3, 1}, {3, 2}}, true},
		{5, [][]int{{1, 0}, {2, 1}, {3, 2}, {4, 3}, {0, 4}}, false},
		{3, [][]int{{0, 1}, {0, 2}, {1, 2}}, true},
	}
	for _, tt := range tests {
		if got := CanFinish(tt.n, tt.pre); got != tt.want {
			t.Errorf("CanFinish(%d, %v) = %v, want %v", tt.n, tt.pre, got, tt.want)
		}
	}
}
`,
  },

  // ─── 9. Course Schedule II ───────────────────────────────────────────────
  {
    id: 'lc_210_course_schedule_ii',
    title: 'Course Schedule II',
    difficulty: 'medium',
    tags: ['Graphs', 'DFS', 'Topological Sort'],
    description: `Same setup as Course Schedule: **numCourses** courses with prerequisite pairs \`[a, b]\` (take b before a). Return one valid ordering to take all courses, or an empty slice if the prerequisites form a cycle.

**Example 1:**
\`\`\`
numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]
Output: [0,1,2,3] or [0,2,1,3]  (any valid topological order)
\`\`\`

**Example 2:**
\`\`\`
numCourses = 2, prerequisites = [[1,0],[0,1]]
Output: []   (cycle)
\`\`\`

**Constraints:**
- 1 <= numCourses <= 2000
- 0 <= prerequisites.length <= 5000`,
    hints: [
      'Extend the three-colour cycle-detection DFS: append each node to an order slice after all its descendants are processed (post-order).',
      'Post-order DFS appends nodes from leaves to roots — reversing the slice gives a valid topological order (sources first).',
      'Verify correctness: for every prerequisite [a, b], b must appear before a in your output. Build a position map to check this in O(n).',
    ],
    code: `package main

// FindOrder returns a valid course order given the prerequisites, or an empty
// slice if no valid ordering exists. prerequisites[i] = [a, b] means take b before a.
// TODO: post-order DFS — append after recursing all neighbours, then reverse.
func FindOrder(numCourses int, prerequisites [][]int) []int {
	return nil
}
`,
    solution: `package main

// FindOrder returns a valid topological order, or [] if a cycle exists. O(V + E)
func FindOrder(numCourses int, prerequisites [][]int) []int {
	adj := make([][]int, numCourses)
	for _, p := range prerequisites {
		a, b := p[0], p[1]
		adj[b] = append(adj[b], a)
	}
	state := make([]int, numCourses) // 0=unvisited 1=in-stack 2=done
	order := []int{}
	var dfs func(int) bool
	dfs = func(node int) bool {
		if state[node] == 1 {
			return false // cycle
		}
		if state[node] == 2 {
			return true
		}
		state[node] = 1
		for _, nb := range adj[node] {
			if !dfs(nb) {
				return false
			}
		}
		state[node] = 2
		order = append(order, node) // post-order: append after subtree
		return true
	}
	for i := 0; i < numCourses; i++ {
		if state[i] == 0 && !dfs(i) {
			return []int{}
		}
	}
	// reverse post-order = topological order
	for i, j := 0, len(order)-1; i < j; i, j = i+1, j-1 {
		order[i], order[j] = order[j], order[i]
	}
	return order
}
`,
    testCode: `package main

import "testing"

// isValidOrder checks that every prerequisite [a,b] has b before a in order.
func isValidOrder(order []int, numCourses int, prerequisites [][]int) bool {
	if len(order) != numCourses {
		return false
	}
	pos := make([]int, numCourses)
	for i, c := range order {
		pos[c] = i
	}
	for _, p := range prerequisites {
		a, b := p[0], p[1]
		if pos[b] >= pos[a] {
			return false
		}
	}
	return true
}

func TestFindOrder(t *testing.T) {
	tests := []struct {
		n       int
		pre     [][]int
		hasCycle bool
	}{
		{2, [][]int{{1, 0}}, false},
		{2, [][]int{{1, 0}, {0, 1}}, true},
		{1, [][]int{}, false},
		{4, [][]int{{1, 0}, {2, 0}, {3, 1}, {3, 2}}, false},
		{3, [][]int{{1, 0}, {2, 1}, {0, 2}}, true},
		{3, [][]int{{0, 1}, {0, 2}, {1, 2}}, false},
		{5, [][]int{{1, 0}, {2, 1}, {3, 2}, {4, 3}, {0, 4}}, true},
		{4, [][]int{{1, 0}, {3, 1}, {2, 3}}, false},
	}
	for _, tt := range tests {
		got := FindOrder(tt.n, tt.pre)
		if tt.hasCycle {
			if len(got) != 0 {
				t.Errorf("FindOrder(%d, %v) = %v, want [] (cycle)", tt.n, tt.pre, got)
			}
		} else {
			if !isValidOrder(got, tt.n, tt.pre) {
				t.Errorf("FindOrder(%d, %v) = %v, not a valid topological order", tt.n, tt.pre, got)
			}
		}
	}
}
`,
  },

  // ─── 10. Union-Find ──────────────────────────────────────────────────────
  {
    id: 'gr_05_union_find_basic',
    title: 'Components After Each Edge (Union-Find)',
    difficulty: 'easy',
    tags: ['Graphs', 'Union Find'],
    description: `Given **n** nodes (0-indexed) and a list of edges added one at a time, return a slice where the i-th element is the number of connected components after adding the first i+1 edges.

**Example 1:**
\`\`\`
n = 5, edges = [[0,1],[1,2],[3,4]]
Output: [4, 3, 2]
\`\`\`

**Example 2:**
\`\`\`
n = 3, edges = [[0,1],[1,2],[0,2]]
Output: [2, 1, 1]   (last edge creates a cycle — no merge)
\`\`\`

**Constraints:**
- 1 <= n <= 10000
- 1 <= edges.length <= 10000
- edges[i] = [u, v], 0 <= u, v < n`,
    hints: [
      'Union-Find starts with n components (each node its own root). Each successful union of two different components reduces the count by 1.',
      'Path compression: when finding the root of x, set parent[x] = find(parent[x]) so future lookups skip intermediate nodes.',
      'Union by rank: always attach the shorter tree under the taller one. This keeps the tree flat and find near O(1) on average.',
    ],
    code: `package main

// ComponentsAfterEdges returns the number of connected components after each
// successive edge addition. Uses union-find internally.
// TODO: implement find with path compression and union with union-by-rank.
func ComponentsAfterEdges(n int, edges [][]int) []int {
	return nil
}
`,
    solution: `package main

// ComponentsAfterEdges returns the component count after each edge. O(E × α(n))
func ComponentsAfterEdges(n int, edges [][]int) []int {
	parent := make([]int, n)
	rank := make([]int, n)
	for i := range parent {
		parent[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if parent[x] != x {
			parent[x] = find(parent[x]) // path compression
		}
		return parent[x]
	}
	union := func(x, y int) bool {
		px, py := find(x), find(y)
		if px == py {
			return false // already in the same component
		}
		if rank[px] < rank[py] {
			px, py = py, px
		}
		parent[py] = px
		if rank[px] == rank[py] {
			rank[px]++
		}
		return true
	}
	comps := n
	result := make([]int, len(edges))
	for i, e := range edges {
		if union(e[0], e[1]) {
			comps--
		}
		result[i] = comps
	}
	return result
}
`,
    testCode: `package main

import (
	"reflect"
	"testing"
)

func TestComponentsAfterEdges(t *testing.T) {
	tests := []struct {
		n     int
		edges [][]int
		want  []int
	}{
		{5, [][]int{{0, 1}, {1, 2}, {3, 4}}, []int{4, 3, 2}},
		{3, [][]int{{0, 1}, {1, 2}, {0, 2}}, []int{2, 1, 1}},
		{4, [][]int{{0, 1}, {2, 3}, {1, 3}}, []int{3, 2, 1}},
		{1, [][]int{}, []int{}},
		{2, [][]int{{0, 1}}, []int{1}},
		{5, [][]int{{0, 1}, {1, 2}, {2, 3}, {3, 4}}, []int{4, 3, 2, 1}},
		{4, [][]int{{0, 1}, {0, 1}}, []int{3, 3}},
		{6, [][]int{{0, 1}, {2, 3}, {4, 5}, {0, 2}, {2, 4}}, []int{5, 4, 3, 2, 1}},
	}
	for _, tt := range tests {
		got := ComponentsAfterEdges(tt.n, tt.edges)
		if !reflect.DeepEqual(got, tt.want) {
			t.Errorf("ComponentsAfterEdges(%d, %v) = %v, want %v", tt.n, tt.edges, got, tt.want)
		}
	}
}
`,
  },

  // ─── 11. Find Redundant Edge ─────────────────────────────────────────────
  {
    id: 'gr_06_find_cycle_edge',
    title: 'Find the Redundant Edge',
    difficulty: 'medium',
    tags: ['Graphs', 'Union Find'],
    description: `An undirected graph is built from exactly **n** nodes (1-indexed) and **n** edges, so the graph is a tree with one extra edge — meaning exactly one cycle exists. Return the edge that, if removed, leaves a valid tree. If multiple such edges exist, return the one that appears last in the input.

**Example 1:**
\`\`\`
edges = [[1,2],[1,3],[2,3]]
Output: [2,3]   (removing [2,3] leaves the tree 1-2 and 1-3)
\`\`\`

**Example 2:**
\`\`\`
edges = [[1,2],[2,3],[3,4],[4,1],[1,5]]
Output: [4,1]
\`\`\`

**Constraints:**
- 3 <= n <= 1000
- edges.length == n
- edges[i] = [u, v], 1 <= u, v <= n, u != v`,
    hints: [
      'Process edges in order using union-find. The first edge whose two endpoints are already in the same component is the redundant one.',
      'Because you process edges front to back and the graph has exactly one cycle, there is exactly one such edge — it closes the cycle.',
      'Return a copy of the edge slice (not a pointer) so the caller can compare it cleanly.',
    ],
    code: `package main

// FindRedundantEdge returns the edge that creates the cycle in a graph that
// is a tree plus one extra edge. Nodes are 1-indexed.
// TODO: union-find; the first edge where both endpoints share a root is the answer.
func FindRedundantEdge(edges [][]int) []int {
	return nil
}
`,
    solution: `package main

// FindRedundantEdge returns the redundant edge using union-find. O(n × α(n))
func FindRedundantEdge(edges [][]int) []int {
	n := len(edges)
	parent := make([]int, n+1)
	rank := make([]int, n+1)
	for i := range parent {
		parent[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if parent[x] != x {
			parent[x] = find(parent[x])
		}
		return parent[x]
	}
	union := func(x, y int) bool {
		px, py := find(x), find(y)
		if px == py {
			return false
		}
		if rank[px] < rank[py] {
			px, py = py, px
		}
		parent[py] = px
		if rank[px] == rank[py] {
			rank[px]++
		}
		return true
	}
	for _, e := range edges {
		if !union(e[0], e[1]) {
			return []int{e[0], e[1]}
		}
	}
	return nil
}
`,
    testCode: `package main

import (
	"reflect"
	"testing"
)

func TestFindRedundantEdge(t *testing.T) {
	tests := []struct {
		edges [][]int
		want  []int
	}{
		{[][]int{{1, 2}, {1, 3}, {2, 3}}, []int{2, 3}},
		{[][]int{{1, 2}, {2, 3}, {3, 4}, {4, 1}, {1, 5}}, []int{4, 1}},
		{[][]int{{1, 2}, {2, 3}, {3, 1}}, []int{3, 1}},
		{[][]int{{1, 2}, {1, 3}, {1, 4}, {3, 4}}, []int{3, 4}},
		{[][]int{{1, 4}, {3, 4}, {1, 3}, {1, 2}, {4, 5}}, []int{1, 3}},
		{[][]int{{2, 3}, {1, 2}, {1, 3}}, []int{1, 3}},
	}
	for _, tt := range tests {
		edges := make([][]int, len(tt.edges))
		for i, e := range tt.edges {
			edges[i] = append([]int{}, e...)
		}
		if got := FindRedundantEdge(edges); !reflect.DeepEqual(got, tt.want) {
			t.Errorf("FindRedundantEdge(%v) = %v, want %v", tt.edges, got, tt.want)
		}
	}
}
`,
  },

  // ─── 12. Dijkstra intro ──────────────────────────────────────────────────
  {
    id: 'gr_07_dijkstra_intro',
    title: "Dijkstra's Shortest Path",
    difficulty: 'medium',
    tags: ['Graphs', 'Dijkstra', 'Shortest Path'],
    description: `Given a directed weighted graph with **n** nodes (0-indexed) as an edge list \`[from, to, weight]\` and a source node **src**, return the shortest distance from src to every node. Return \`math.MaxInt / 2\` for unreachable nodes.

**Example 1:**
\`\`\`
n = 4, edges = [[0,1,1],[0,2,4],[1,2,2],[2,3,3]], src = 0
Output: [0, 1, 3, 6]
(0→1=1, 0→1→2=3, 0→1→2→3=6)
\`\`\`

**Example 2:**
\`\`\`
n = 3, edges = [[0,1,5],[1,2,3]], src = 2
Output: [MaxInt/2, MaxInt/2, 0]  (node 2 cannot reach 0 or 1)
\`\`\`

**Constraints:**
- 2 <= n <= 100
- 0 <= edges.length <= 1000
- 1 <= weight <= 10000`,
    hints: [
      'Initialise all distances to a large sentinel. Set dist[src] = 0, then repeatedly pick the unvisited node with the smallest tentative distance and relax its outgoing edges.',
      'Relaxing an edge (u → v, weight w) means: if dist[u] + w < dist[v], update dist[v] = dist[u] + w.',
      'Mark a node as settled (visited) once you pick it. A settled node never improves, so you skip it in future iterations — this is what makes Dijkstra correct for non-negative weights.',
    ],
    code: `package main

// Dijkstra returns the shortest distance from src to every node in a directed
// weighted graph. dist[i] = math.MaxInt/2 means node i is unreachable.
// TODO: greedy selection — repeatedly settle the unvisited node with minimum distance.
// Use math.MaxInt/2 as the initial sentinel (import "math" in your solution).
func Dijkstra(n int, edges [][]int, src int) []int {
	return nil
}
`,
    solution: `package main

import "math"

// Dijkstra computes single-source shortest paths in O(V² + E).
func Dijkstra(n int, edges [][]int, src int) []int {
	const inf = math.MaxInt / 2
	adj := make([][][2]int, n)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		adj[u] = append(adj[u], [2]int{v, w})
	}
	dist := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[src] = 0
	settled := make([]bool, n)
	for round := 0; round < n; round++ {
		// pick the unvisited node with the smallest distance
		u := -1
		for i := 0; i < n; i++ {
			if !settled[i] && dist[i] < inf && (u == -1 || dist[i] < dist[u]) {
				u = i
			}
		}
		if u == -1 {
			break
		}
		settled[u] = true
		for _, nb := range adj[u] {
			v, w := nb[0], nb[1]
			if dist[u]+w < dist[v] {
				dist[v] = dist[u] + w
			}
		}
	}
	return dist
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestDijkstra(t *testing.T) {
	const inf = math.MaxInt / 2
	tests := []struct {
		n     int
		edges [][]int
		src   int
		want  []int
	}{
		{4, [][]int{{0, 1, 1}, {0, 2, 4}, {1, 2, 2}, {2, 3, 3}}, 0, []int{0, 1, 3, 6}},
		{3, [][]int{{0, 1, 5}, {1, 2, 3}}, 2, []int{inf, inf, 0}},
		{3, [][]int{{0, 1, 2}, {1, 2, 3}}, 0, []int{0, 2, 5}},
		{2, [][]int{{0, 1, 10}}, 0, []int{0, 10}},
		{3, [][]int{{0, 1, 1}, {0, 2, 10}, {1, 2, 1}}, 0, []int{0, 1, 2}},
		{4, [][]int{{0, 1, 1}, {1, 2, 1}, {2, 3, 1}, {0, 3, 10}}, 0, []int{0, 1, 2, 3}},
		{3, [][]int{}, 1, []int{inf, 0, inf}},
	}
	for _, tt := range tests {
		got := Dijkstra(tt.n, tt.edges, tt.src)
		if len(got) != len(tt.want) {
			t.Errorf("Dijkstra n=%d src=%d: len=%d, want %d", tt.n, tt.src, len(got), len(tt.want))
			continue
		}
		for i, w := range tt.want {
			if w == inf {
				if got[i] < inf {
					t.Errorf("Dijkstra n=%d src=%d: dist[%d]=%d, want unreachable (>=%d)", tt.n, tt.src, i, got[i], inf)
				}
			} else if got[i] != w {
				t.Errorf("Dijkstra n=%d src=%d: dist[%d]=%d, want %d", tt.n, tt.src, i, got[i], w)
			}
		}
	}
}
`,
  },

  // ─── 13. Network Delay Time ──────────────────────────────────────────────
  {
    id: 'lc_743_network_delay_time',
    title: 'Network Delay Time',
    difficulty: 'medium',
    tags: ['Graphs', 'Dijkstra', 'Shortest Path'],
    description: `There are **n** network nodes (1-indexed) and k directed, weighted edges. Each edge \`[from, to, time]\` represents a signal travelling in that many time units. A signal is sent from node **src**. Return the minimum time for all n nodes to receive the signal, or \`-1\` if some node cannot be reached.

**Example 1:**
\`\`\`
times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, src = 2
Output: 2
\`\`\`

**Example 2:**
\`\`\`
times = [[1,2,1]], n = 2, src = 2
Output: -1   (node 1 is unreachable from 2)
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 1 <= edges.length <= 6000
- 1 <= time <= 100
- All (from, to) pairs are distinct`,
    hints: [
      "Run Dijkstra from src to find the shortest time to every node (same as Dijkstra's Shortest Path, just 1-indexed).",
      'The last node to receive the signal determines the total time — take the maximum over all dist values.',
      'If any dist value is still the initial sentinel (unreachable), return -1 immediately.',
    ],
    code: `package main

// NetworkDelayTime returns the time for all n nodes (1-indexed) to receive a
// signal sent from src, or -1 if any node is unreachable.
// times[i] = [from, to, time]. O(V² + E)
// TODO: Dijkstra from src; answer is max(dist) if all reachable, else -1.
func NetworkDelayTime(times [][]int, n, src int) int {
	return -1
}
`,
    solution: `package main

// NetworkDelayTime runs Dijkstra from src and returns the maximum distance,
// or -1 if any node is unreachable. O(V² + E)
func NetworkDelayTime(times [][]int, n, src int) int {
	const inf = 1 << 62
	adj := make([][][2]int, n+1)
	for _, t := range times {
		u, v, w := t[0], t[1], t[2]
		adj[u] = append(adj[u], [2]int{v, w})
	}
	dist := make([]int, n+1)
	for i := range dist {
		dist[i] = inf
	}
	dist[src] = 0
	settled := make([]bool, n+1)
	for round := 0; round < n; round++ {
		u := -1
		for i := 1; i <= n; i++ {
			if !settled[i] && dist[i] < inf && (u == -1 || dist[i] < dist[u]) {
				u = i
			}
		}
		if u == -1 {
			break
		}
		settled[u] = true
		for _, nb := range adj[u] {
			v, w := nb[0], nb[1]
			if dist[u]+w < dist[v] {
				dist[v] = dist[u] + w
			}
		}
	}
	ans := 0
	for i := 1; i <= n; i++ {
		if dist[i] >= inf {
			return -1
		}
		if dist[i] > ans {
			ans = dist[i]
		}
	}
	return ans
}
`,
    testCode: `package main

import "testing"

func TestNetworkDelayTime(t *testing.T) {
	tests := []struct {
		times [][]int
		n     int
		src   int
		want  int
	}{
		{[][]int{{2, 1, 1}, {2, 3, 1}, {3, 4, 1}}, 4, 2, 2},
		{[][]int{{1, 2, 1}}, 2, 2, -1},
		{[][]int{{1, 2, 1}, {2, 3, 2}, {1, 3, 4}}, 3, 1, 3},
		{[][]int{{1, 2, 1}}, 2, 1, 1},
		{[][]int{{1, 2, 1}, {2, 1, 3}}, 2, 2, 3},
		{[][]int{{1, 2, 1}, {2, 3, 1}, {3, 4, 1}, {4, 5, 1}}, 5, 1, 4},
		{[][]int{{1, 2, 100}, {1, 3, 1}, {3, 2, 1}}, 3, 1, 2},
	}
	for _, tt := range tests {
		if got := NetworkDelayTime(tt.times, tt.n, tt.src); got != tt.want {
			t.Errorf("NetworkDelayTime(%v, %d, %d) = %d, want %d", tt.times, tt.n, tt.src, got, tt.want)
		}
	}
}
`,
  },

  // ─── 14. Cheapest Flights Within K Stops ─────────────────────────────────
  {
    id: 'lc_787_cheapest_flights_k_stops',
    title: 'Cheapest Flights Within K Stops',
    difficulty: 'medium',
    tags: ['Graphs', 'Dynamic Programming', 'Bellman-Ford'],
    description: `There are **n** cities (0-indexed) connected by directed flights. Each flight \`[from, to, price]\` carries a cost. Find the cheapest price from **src** to **dst** using at most **k** intermediate stops (k+1 edges total). Return \`-1\` if no such route exists.

**Example 1:**
\`\`\`
n=3, flights=[[0,1,100],[1,2,100],[0,2,500]], src=0, dst=2, k=1
Output: 200   (0→1→2 uses 1 stop)
\`\`\`

**Example 2:**
\`\`\`
n=3, flights=[[0,1,100],[1,2,100],[0,2,500]], src=0, dst=2, k=0
Output: 500   (only direct flight 0→2 is allowed with 0 stops)
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 0 <= flights.length <= 6000
- 0 <= src, dst < n, src != dst
- 0 <= k < n`,
    hints: [
      'Use Bellman-Ford with exactly k+1 rounds of edge relaxation. Each round allows one more hop from the source.',
      'Copy the dist array before each round so that relaxations within a single round use only distances from the previous round — this prevents using more than one new edge per round.',
      'After k+1 rounds, dist[dst] is the cheapest price with at most k stops; if it is still the initial sentinel, return -1.',
    ],
    code: `package main

// FindCheapestPrice returns the minimum cost to fly from src to dst with at
// most k intermediate stops, or -1 if unreachable within that limit.
// TODO: k+1 rounds of Bellman-Ford, copying dist before each round.
func FindCheapestPrice(n int, flights [][]int, src, dst, k int) int {
	return -1
}
`,
    solution: `package main

// FindCheapestPrice uses Bellman-Ford with k+1 relaxation rounds. O((k+1) × E)
func FindCheapestPrice(n int, flights [][]int, src, dst, k int) int {
	const inf = 1 << 62
	dist := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[src] = 0
	for i := 0; i <= k; i++ {
		tmp := append([]int{}, dist...)
		for _, f := range flights {
			u, v, w := f[0], f[1], f[2]
			if dist[u] < inf && dist[u]+w < tmp[v] {
				tmp[v] = dist[u] + w
			}
		}
		dist = tmp
	}
	if dist[dst] >= inf {
		return -1
	}
	return dist[dst]
}
`,
    testCode: `package main

import "testing"

func TestFindCheapestPrice(t *testing.T) {
	tests := []struct {
		n       int
		flights [][]int
		src     int
		dst     int
		k       int
		want    int
	}{
		{3, [][]int{{0, 1, 100}, {1, 2, 100}, {0, 2, 500}}, 0, 2, 1, 200},
		{3, [][]int{{0, 1, 100}, {1, 2, 100}, {0, 2, 500}}, 0, 2, 0, 500},
		{3, [][]int{{0, 1, 100}, {1, 2, 100}}, 0, 2, 0, -1},
		{4, [][]int{{0, 1, 1}, {0, 2, 5}, {1, 2, 1}, {2, 3, 1}}, 0, 3, 1, 6},
		{4, [][]int{{0, 1, 1}, {0, 2, 5}, {1, 2, 1}, {2, 3, 1}}, 0, 3, 2, 3},
		{5, [][]int{{0, 1, 5}, {1, 2, 5}, {0, 3, 2}, {3, 1, 2}, {1, 4, 5}, {2, 4, 5}}, 0, 4, 2, 9},
		{2, [][]int{{0, 1, 100}}, 0, 1, 1, 100},
	}
	for _, tt := range tests {
		if got := FindCheapestPrice(tt.n, tt.flights, tt.src, tt.dst, tt.k); got != tt.want {
			t.Errorf("FindCheapestPrice(n=%d, src=%d, dst=%d, k=%d) = %d, want %d", tt.n, tt.src, tt.dst, tt.k, got, tt.want)
		}
	}
}
`,
  },

  // ─── 15. Pacific Atlantic Water Flow ─────────────────────────────────────
  {
    id: 'lc_417_pacific_atlantic',
    title: 'Pacific Atlantic Water Flow',
    difficulty: 'medium',
    tags: ['Graphs', 'BFS', 'Grid'],
    description: `You are given a rows × cols grid of non-negative integers representing terrain heights. The Pacific Ocean borders the top and left edges; the Atlantic Ocean borders the bottom and right edges. Rain water flows from a cell to an adjacent cell (4-directional) only if the neighbour's height is **≤** the current cell's height; it can also flow directly off a border. Return all cells from which water can reach **both** oceans.

**Example:**
\`\`\`
heights = [[1,2,2,3,5],
           [3,2,3,4,4],
           [2,4,5,3,1],
           [6,7,1,4,5],
           [5,1,1,2,4]]
Output: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]
\`\`\`

**Constraints:**
- 1 <= rows, cols <= 200
- 0 <= heights[i][j] <= 10^5`,
    hints: [
      'Instead of simulating flow from every cell, reverse the problem: BFS inward from each ocean\'s border, expanding to cells whose height is ≥ the current cell (water can flow back uphill in the reverse direction).',
      'Run two separate BFS passes — one from the Pacific borders, one from the Atlantic borders — building a boolean reachability grid for each ocean.',
      'The answer is every cell that is reachable in both reachability grids. Iterate the grid once at the end to collect those cells.',
    ],
    code: `package main

// PacificAtlantic returns all [row, col] cells from which water can reach both
// the Pacific (top/left border) and the Atlantic (bottom/right border) oceans.
// TODO: reverse BFS from each ocean border; intersect the two reachability sets.
func PacificAtlantic(heights [][]int) [][]int {
	return nil
}
`,
    solution: `package main

// PacificAtlantic uses two reverse-BFS passes and returns cells reachable by both.
func PacificAtlantic(heights [][]int) [][]int {
	rows, cols := len(heights), len(heights[0])
	type cell = [2]int
	dirs := []cell{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}

	bfs := func(queue []cell) [][]bool {
		reach := make([][]bool, rows)
		for i := range reach {
			reach[i] = make([]bool, cols)
		}
		for _, c := range queue {
			reach[c[0]][c[1]] = true
		}
		for len(queue) > 0 {
			cur := queue[0]
			queue = queue[1:]
			for _, d := range dirs {
				nr, nc := cur[0]+d[0], cur[1]+d[1]
				if nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
					!reach[nr][nc] && heights[nr][nc] >= heights[cur[0]][cur[1]] {
					reach[nr][nc] = true
					queue = append(queue, cell{nr, nc})
				}
			}
		}
		return reach
	}

	pacQ, atlQ := []cell{}, []cell{}
	for r := 0; r < rows; r++ {
		pacQ = append(pacQ, cell{r, 0})
		atlQ = append(atlQ, cell{r, cols - 1})
	}
	for c := 0; c < cols; c++ {
		pacQ = append(pacQ, cell{0, c})
		atlQ = append(atlQ, cell{rows - 1, c})
	}
	pac := bfs(pacQ)
	atl := bfs(atlQ)

	var result [][]int
	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if pac[r][c] && atl[r][c] {
				result = append(result, []int{r, c})
			}
		}
	}
	return result
}
`,
    testCode: `package main

import (
	"reflect"
	"testing"
)

func TestPacificAtlantic(t *testing.T) {
	tests := []struct {
		heights [][]int
		want    [][]int
	}{
		{
			[][]int{
				{1, 2, 2, 3, 5},
				{3, 2, 3, 4, 4},
				{2, 4, 5, 3, 1},
				{6, 7, 1, 4, 5},
				{5, 1, 1, 2, 4},
			},
			[][]int{{0, 4}, {1, 3}, {1, 4}, {2, 2}, {3, 0}, {3, 1}, {4, 0}},
		},
		{[][]int{{1}}, [][]int{{0, 0}}},
		{[][]int{{1, 1}, {1, 1}, {1, 1}}, [][]int{{0, 0}, {0, 1}, {1, 0}, {1, 1}, {2, 0}, {2, 1}}},
		{[][]int{{3, 3, 3}, {3, 1, 3}, {3, 3, 3}}, [][]int{{0, 0}, {0, 1}, {0, 2}, {1, 0}, {1, 2}, {2, 0}, {2, 1}, {2, 2}}},
	}
	for _, tt := range tests {
		got := PacificAtlantic(tt.heights)
		if !reflect.DeepEqual(got, tt.want) {
			t.Errorf("PacificAtlantic(%v) got %v, want %v", tt.heights, got, tt.want)
		}
	}
}
`,
  },

  // ─── 16. Word Neighbours (implicit graph) ────────────────────────────────
  {
    id: 'gr_08_word_neighbors',
    title: 'Word Graph Neighbours',
    difficulty: 'medium',
    tags: ['Graphs', 'Strings'],
    description: `Given a target word and a list of candidate words (all the same length), return every candidate that differs from the target in **exactly one character position**. The result must be in the same order as the candidates appear in the input, with no duplicates.

**Example 1:**
\`\`\`
word = "hot", candidates = ["hot","dot","dog","lot","log","cog"]
Output: ["dot","lot"]
\`\`\`

**Example 2:**
\`\`\`
word = "abc", candidates = ["abc","axc","abx","xyz"]
Output: ["axc","abx"]
\`\`\`

**Constraints:**
- 1 <= len(word) <= 20
- 0 <= len(candidates) <= 500
- All words have the same length as word`,
    hints: [
      'Count differing characters between word and each candidate with a simple loop; keep the candidate if the count is exactly 1.',
      'This function is the adjacency computation for the word ladder graph — edges exist between words that differ in exactly one letter.',
      'The same technique scales to building the full adjacency list: for each word in the dictionary, call this helper with every other word.',
    ],
    code: `package main

// WordNeighbors returns all words in candidates that differ from word in
// exactly one character position, preserving input order.
// TODO: compare each candidate character by character; count mismatches.
func WordNeighbors(word string, candidates []string) []string {
	return nil
}
`,
    solution: `package main

// WordNeighbors returns candidates differing from word in exactly one position. O(len(word) × len(candidates))
func WordNeighbors(word string, candidates []string) []string {
	var result []string
	for _, c := range candidates {
		diff := 0
		for i := 0; i < len(word); i++ {
			if word[i] != c[i] {
				diff++
			}
		}
		if diff == 1 {
			result = append(result, c)
		}
	}
	return result
}
`,
    testCode: `package main

import (
	"reflect"
	"testing"
)

func TestWordNeighbors(t *testing.T) {
	tests := []struct {
		word       string
		candidates []string
		want       []string
	}{
		{"hot", []string{"hot", "dot", "dog", "lot", "log", "cog"}, []string{"dot", "lot"}},
		{"abc", []string{"abc", "axc", "abx", "xyz"}, []string{"axc", "abx"}},
		{"hit", []string{"hot", "hat", "bit", "hig"}, []string{"hot", "hat", "bit", "hig"}},
		{"cat", []string{"bat", "can", "cap", "car", "cat"}, []string{"bat", "can", "cap", "car"}},
		{"aaa", []string{"aab", "aba", "baa", "aaa", "bbb"}, []string{"aab", "aba", "baa"}},
		{"dog", []string{"fog", "log", "bog", "dug", "doh"}, []string{"fog", "log", "bog", "dug", "doh"}},
		{"a", []string{"b", "a", "c"}, []string{"b", "c"}},
	}
	for _, tt := range tests {
		got := WordNeighbors(tt.word, tt.candidates)
		if !reflect.DeepEqual(got, tt.want) {
			t.Errorf("WordNeighbors(%q, %v) = %v, want %v", tt.word, tt.candidates, got, tt.want)
		}
	}
}
`,
  },

  // ─── 17. Word Ladder ─────────────────────────────────────────────────────
  {
    id: 'lc_127_word_ladder',
    title: 'Word Ladder',
    difficulty: 'hard',
    tags: ['Graphs', 'BFS', 'Strings'],
    description: `Given a **beginWord**, an **endWord**, and a list of allowed intermediate words, return the number of words in the **shortest** transformation sequence from beginWord to endWord, or \`0\` if no such sequence exists. Each step changes exactly one letter, and every intermediate word must be in the word list. The beginWord does not need to be in the list; the endWord must be.

**Example 1:**
\`\`\`
beginWord = "hit", endWord = "cog"
wordList  = ["hot","dot","dog","lot","log","cog"]
Output: 5   (hit → hot → dot → dog → cog)
\`\`\`

**Example 2:**
\`\`\`
beginWord = "hit", endWord = "cog"
wordList  = ["hot","dot","dog","lot","log"]
Output: 0   (cog is not in the list)
\`\`\`

**Constraints:**
- 1 <= len(beginWord) == len(endWord) <= 10
- 1 <= wordList.length <= 5000
- All words consist of lowercase letters`,
    hints: [
      'BFS from beginWord finds the shortest path; each BFS level represents one transformation. Use a visited set to avoid revisiting words.',
      'Generate neighbours on the fly: for each position in the current word, try all 26 letters and check if the resulting word is in the wordSet. This avoids building the full adjacency list up front (same technique as Word Graph Neighbours).',
      'Return the word count (steps + 1) the moment you dequeue endWord. Return 0 if the BFS queue empties without finding it.',
    ],
    code: `package main

// LadderLength returns the length of the shortest word transformation sequence
// from beginWord to endWord, or 0 if none exists.
// TODO: BFS from beginWord, trying all one-letter substitutions at each step.
func LadderLength(beginWord string, endWord string, wordList []string) int {
	return 0
}
`,
    solution: `package main

// LadderLength returns the shortest transformation sequence length. O(L × 26 × N)
// where L = word length, N = wordList size.
func LadderLength(beginWord string, endWord string, wordList []string) int {
	wordSet := make(map[string]bool, len(wordList))
	for _, w := range wordList {
		wordSet[w] = true
	}
	if !wordSet[endWord] {
		return 0
	}
	queue := []string{beginWord}
	visited := map[string]bool{beginWord: true}
	steps := 1
	for len(queue) > 0 {
		for sz := len(queue); sz > 0; sz-- {
			word := queue[0]
			queue = queue[1:]
			if word == endWord {
				return steps
			}
			bs := []byte(word)
			for i := range bs {
				orig := bs[i]
				for c := byte('a'); c <= byte('z'); c++ {
					bs[i] = c
					nb := string(bs)
					if wordSet[nb] && !visited[nb] {
						visited[nb] = true
						queue = append(queue, nb)
					}
					bs[i] = orig
				}
			}
		}
		steps++
	}
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLadderLength(t *testing.T) {
	tests := []struct {
		begin string
		end   string
		list  []string
		want  int
	}{
		{"hit", "cog", []string{"hot", "dot", "dog", "lot", "log", "cog"}, 5},
		{"hit", "cog", []string{"hot", "dot", "dog", "lot", "log"}, 0},
		{"a", "c", []string{"a", "b", "c"}, 2},
		{"hot", "dog", []string{"hot", "dog"}, 0},
		{"hot", "dog", []string{"hot", "hog", "dog"}, 3},
		{"abc", "abd", []string{"abd"}, 2},
		{"red", "tax", []string{"ted", "tex", "red", "tax", "tad", "den", "rex", "pee"}, 4},
		{"hit", "hit", []string{"hit"}, 1},
	}
	for _, tt := range tests {
		list := append([]string{}, tt.list...)
		if got := LadderLength(tt.begin, tt.end, list); got != tt.want {
			t.Errorf("LadderLength(%q, %q, %v) = %d, want %d", tt.begin, tt.end, tt.list, got, tt.want)
		}
	}
}
`,
  },

  // ─── 18. Character order constraints ─────────────────────────────────────
  {
    id: 'gr_09_char_order_constraints',
    title: 'Extract Character Order Constraints',
    difficulty: 'medium',
    tags: ['Graphs', 'Topological Sort', 'Strings'],
    description: `Given a list of words sorted in an alien language, extract the ordering constraints between characters. For each pair of adjacent words, find the **first** position where they differ; that reveals one constraint: the character from the first word comes before the character from the second word in the alien alphabet. Return all such constraints as strings \`"ab"\` meaning character \`a\` precedes \`b\`. If a longer word appears before its own prefix (invalid input), return \`["INVALID"]\`.

**Example 1:**
\`\`\`
words = ["wrt","wrf","er","ett","rftt"]
Output: ["tf","we","rt","er"]  (order may vary)
\`\`\`

**Example 2:**
\`\`\`
words = ["abc","ab"]
Output: ["INVALID"]   (longer word precedes its prefix)
\`\`\`

**Constraints:**
- 2 <= words.length <= 100
- 1 <= word length <= 20
- words contain only lowercase letters`,
    hints: [
      'Compare each pair of adjacent words character by character; stop at the first difference. If no difference is found and the first word is longer, the input is invalid.',
      'Each differing pair gives one directed edge in the character DAG. Collect them as 2-character strings "ab" (a before b).',
      'You may get duplicate constraints (the same character pair from different word pairs) — that is fine; they will be deduplicated by the topological sort that follows in Alien Dictionary.',
    ],
    code: `package main

// ExtractConstraints returns the ordering constraints implied by adjacent words
// in an alien-sorted list. Each constraint is a string "ab" meaning a < b.
// Returns ["INVALID"] if the word list is inconsistent.
// TODO: compare adjacent pairs; record first differing character pair.
func ExtractConstraints(words []string) []string {
	return nil
}
`,
    solution: `package main

// ExtractConstraints extracts character ordering constraints from adjacent word pairs.
func ExtractConstraints(words []string) []string {
	var result []string
	for i := 0; i < len(words)-1; i++ {
		w1, w2 := words[i], words[i+1]
		found := false
		minLen := len(w1)
		if len(w2) < minLen {
			minLen = len(w2)
		}
		for j := 0; j < minLen; j++ {
			if w1[j] != w2[j] {
				result = append(result, string([]byte{w1[j], w2[j]}))
				found = true
				break
			}
		}
		if !found && len(w1) > len(w2) {
			return []string{"INVALID"}
		}
	}
	return result
}
`,
    testCode: `package main

import (
	"reflect"
	"sort"
	"testing"
)

func TestExtractConstraints(t *testing.T) {
	tests := []struct {
		words []string
		want  []string // sorted for comparison
	}{
		{[]string{"wrt", "wrf", "er", "ett", "rftt"}, []string{"er", "rt", "tf", "we"}},
		{[]string{"abc", "ab"}, []string{"INVALID"}},
		{[]string{"z", "x"}, []string{"zx"}},
		{[]string{"z", "x", "a"}, []string{"xa", "zx"}},
		{[]string{"ab", "adc"}, []string{"bd"}},
		{[]string{"abc", "bcd"}, []string{"ab"}},
		{[]string{"a", "b", "c"}, []string{"ab", "bc"}},
	}
	for _, tt := range tests {
		got := ExtractConstraints(tt.words)
		if len(got) == 1 && got[0] == "INVALID" {
			if !reflect.DeepEqual(got, tt.want) {
				t.Errorf("ExtractConstraints(%v) = %v, want %v", tt.words, got, tt.want)
			}
			continue
		}
		sort.Strings(got)
		if !reflect.DeepEqual(got, tt.want) {
			t.Errorf("ExtractConstraints(%v) = %v, want %v", tt.words, got, tt.want)
		}
	}
}
`,
  },

  // ─── 19. Alien Dictionary ────────────────────────────────────────────────
  {
    id: 'lc_269_alien_dictionary',
    title: 'Alien Dictionary',
    difficulty: 'hard',
    tags: ['Graphs', 'Topological Sort', 'Strings'],
    description: `You are given a list of words sorted in an alien language. Determine the order of characters in the alien alphabet by analysing adjacent word pairs (as in Extract Character Order Constraints). Return the characters in topological order as a single string. If the ordering is ambiguous, return any valid order. Return \`""\` if the input is invalid (cycle or a longer word precedes its prefix).

**Example 1:**
\`\`\`
words = ["wrt","wrf","er","ett","rftt"]
Output: "wertf"
\`\`\`

**Example 2:**
\`\`\`
words = ["z","x"]
Output: "zx"
\`\`\`

**Example 3:**
\`\`\`
words = ["abc","ab"]
Output: ""   (invalid: longer word before prefix)
\`\`\`

**Constraints:**
- 1 <= words.length <= 100
- 1 <= word length <= 100
- words contain only lowercase letters`,
    hints: [
      "Build a character DAG from adjacent-word constraints (same logic as Extract Character Order Constraints). Then run Kahn's BFS topological sort: initialise a queue with all zero-in-degree characters, dequeue one at a time and decrement neighbours' in-degrees.",
      "If a longer word appears before its prefix in the input, return \"\" immediately — the input is inconsistent (no valid ordering exists).",
      'If the topological sort produces fewer characters than the total number of unique characters in the words, a cycle was detected — return "".',
    ],
    code: `package main

import "sort"

// AlienDictionary returns the characters of the alien alphabet in their sorted
// order derived from the given word list, or "" if the input is invalid.
// TODO: build a char DAG from adjacent pairs; Kahn's BFS topo sort.
func AlienDictionary(words []string) string {
	_ = sort.Strings // keep import used
	return ""
}
`,
    solution: `package main

import "sort"

// AlienDictionary derives the alien character order using Kahn's topo sort. O(C + E)
// where C = unique characters, E = ordering constraints.
func AlienDictionary(words []string) string {
	// collect all unique characters
	inDegree := map[byte]int{}
	adj := map[byte][]byte{}
	seen := map[[2]byte]bool{}
	for _, w := range words {
		for _, ch := range []byte(w) {
			if _, ok := inDegree[ch]; !ok {
				inDegree[ch] = 0
			}
		}
	}
	// extract constraints from adjacent word pairs
	for i := 0; i < len(words)-1; i++ {
		w1, w2 := words[i], words[i+1]
		minLen := len(w1)
		if len(w2) < minLen {
			minLen = len(w2)
		}
		found := false
		for j := 0; j < minLen; j++ {
			if w1[j] != w2[j] {
				pair := [2]byte{w1[j], w2[j]}
				if !seen[pair] {
					seen[pair] = true
					adj[w1[j]] = append(adj[w1[j]], w2[j])
					inDegree[w2[j]]++
				}
				found = true
				break
			}
		}
		if !found && len(w1) > len(w2) {
			return "" // invalid: prefix after full word
		}
	}
	// Kahn's BFS: start with all zero-in-degree chars (sorted for determinism)
	queue := []byte{}
	for ch, deg := range inDegree {
		if deg == 0 {
			queue = append(queue, ch)
		}
	}
	sort.Slice(queue, func(i, j int) bool { return queue[i] < queue[j] })
	result := []byte{}
	for len(queue) > 0 {
		ch := queue[0]
		queue = queue[1:]
		result = append(result, ch)
		nbs := append([]byte{}, adj[ch]...)
		sort.Slice(nbs, func(i, j int) bool { return nbs[i] < nbs[j] })
		for _, nb := range nbs {
			inDegree[nb]--
			if inDegree[nb] == 0 {
				queue = append(queue, nb)
			}
		}
	}
	if len(result) != len(inDegree) {
		return "" // cycle detected
	}
	return string(result)
}
`,
    testCode: `package main

import (
	"testing"
)

// isValidAlienOrder checks that every extracted constraint a<b is satisfied.
func isValidAlienOrder(result string, words []string) bool {
	if result == "" {
		return false
	}
	pos := map[byte]int{}
	for i := range result {
		pos[result[i]] = i
	}
	for i := 0; i < len(words)-1; i++ {
		w1, w2 := words[i], words[i+1]
		minLen := len(w1)
		if len(w2) < minLen {
			minLen = len(w2)
		}
		for j := 0; j < minLen; j++ {
			if w1[j] != w2[j] {
				if pos[w1[j]] >= pos[w2[j]] {
					return false
				}
				break
			}
		}
	}
	return true
}

func TestAlienDictionary(t *testing.T) {
	tests := []struct {
		words   []string
		want    string // exact expected string (empty means invalid)
		invalid bool
	}{
		{[]string{"wrt", "wrf", "er", "ett", "rftt"}, "wertf", false},
		{[]string{"z", "x"}, "zx", false},
		{[]string{"z", "x", "z"}, "", true},
		{[]string{"abc", "ab"}, "", true},
		{[]string{"z"}, "z", false},
		{[]string{"ab", "adc"}, "", false}, // partial order: b before d; a and c unconstrained
		{[]string{"a", "b", "c"}, "", false}, // a<b<c but other chars free
	}
	for _, tt := range tests {
		got := AlienDictionary(tt.words)
		if tt.invalid {
			if got != "" {
				t.Errorf("AlienDictionary(%v) = %q, want empty string (invalid input)", tt.words, got)
			}
			continue
		}
		if tt.want != "" && got != tt.want {
			// allow any valid ordering by checking constraints
			if !isValidAlienOrder(got, tt.words) {
				t.Errorf("AlienDictionary(%v) = %q, not a valid alien order (expected %q or equivalent)", tt.words, got, tt.want)
			}
		} else if tt.want == "" {
			// only constraint: must satisfy the word-pair ordering
			if got != "" && !isValidAlienOrder(got, tt.words) {
				t.Errorf("AlienDictionary(%v) = %q, violates ordering constraints", tt.words, got)
			}
		}
	}
}
`,
  },
]

export const GRAPHS_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  category: 'Graphs' as const,
  order: 11001 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
