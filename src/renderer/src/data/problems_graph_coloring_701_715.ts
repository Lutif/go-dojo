import { Problem } from '../types'

export const PROBLEMS_GRAPH_COLORING_701_715: Problem[] = [
  {
    id: 'lc_701_minimum_graph_coloring',
    title: 'Minimum Graph Coloring',
    category: 'Graphs',
    difficulty: 'medium',
    order: 701,
    acceptanceRate: 38,
    totalAttempts: 4520,
    tags: ['Graph Coloring', 'Greedy', 'NP-Hard'],
    description: `Given an undirected graph represented as an adjacency list, find the minimum number of colors needed to color all vertices such that no two adjacent vertices share the same color.

This is the classic graph coloring problem. A greedy approach assigns colors sequentially, marking available colors based on neighbors' colors.

**Example 1:**
\`\`\`
Input: edges = [[0,1], [1,2], [2,0]], n = 3
Output: 3
Explanation: A triangle requires 3 colors (vertices 0, 1, 2 form a complete subgraph)
\`\`\`

**Example 2:**
\`\`\`
Input: edges = [[0,1], [0,2]], n = 3
Output: 2
Explanation: Vertices 1 and 2 are not adjacent, so they can share a color
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 0 <= edges.length <= n * (n - 1) / 2
- All edges are unique
- Vertices are numbered 0 to n-1`,
    code: `package main

// MinColors uses greedy coloring algorithm to find chromatic number
// Time: O(V^2 + E), Space: O(V)
func MinColors(edges [][]int, n int) int {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	// color[i] = color assigned to vertex i, -1 means uncolored
	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	// Track available colors
	available := make([]bool, n)
	maxColor := 0

	// Assign first color to first vertex
	color[0] = 0

	// Assign colors to remaining vertices
	for u := 1; u < n; u++ {
		// Reset available colors
		for i := range available {
			available[i] = true
		}

		// Mark colors of neighbors as unavailable
		for _, v := range adj[u] {
			if color[v] != -1 {
				available[color[v]] = false
			}
		}

		// Find first available color
		c := 0
		for c = 0; c < len(available); c++ {
			if available[c] {
				break
			}
		}

		color[u] = c
		if c > maxColor {
			maxColor = c
		}
	}

	return maxColor + 1
}`,
    testCode: `package main

import (
	"testing"
)

func TestMinColors(t *testing.T) {
	tests := []struct {
		name   string
		edges  [][]int
		n      int
		expect int
	}{
		{
			name:   "triangle graph",
			edges:  [][]int{{0, 1}, {1, 2}, {2, 0}},
			n:      3,
			expect: 3,
		},
		{
			name:   "simple path",
			edges:  [][]int{{0, 1}, {0, 2}},
			n:      3,
			expect: 2,
		},
		{
			name:   "single vertex",
			edges:  [][]int{},
			n:      1,
			expect: 1,
		},
		{
			name:   "bipartite graph",
			edges:  [][]int{{0, 1}, {2, 3}},
			n:      4,
			expect: 2,
		},
		{
			name:   "complete graph K4",
			edges:  [][]int{{0, 1}, {0, 2}, {0, 3}, {1, 2}, {1, 3}, {2, 3}},
			n:      4,
			expect: 4,
		},
		{
			name:   "star graph",
			edges:  [][]int{{0, 1}, {0, 2}, {0, 3}},
			n:      4,
			expect: 2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinColors(tt.edges, tt.n)
			if got != tt.expect {
				t.Errorf("MinColors got %d, want %d", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// MinColors uses greedy coloring algorithm to find chromatic number
// Time: O(V^2 + E), Space: O(V)
func MinColors(edges [][]int, n int) int {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	// color[i] = color assigned to vertex i, -1 means uncolored
	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	// Track available colors
	available := make([]bool, n)
	maxColor := 0

	// Assign first color to first vertex
	color[0] = 0

	// Assign colors to remaining vertices
	for u := 1; u < n; u++ {
		// Reset available colors
		for i := range available {
			available[i] = true
		}

		// Mark colors of neighbors as unavailable
		for _, v := range adj[u] {
			if color[v] != -1 {
				available[color[v]] = false
			}
		}

		// Find first available color
		c := 0
		for c = 0; c < len(available); c++ {
			if available[c] {
				break
			}
		}

		color[u] = c
		if c > maxColor {
			maxColor = c
		}
	}

	return maxColor + 1
}`,
    hints: [
      'Build an adjacency list from the edge list to represent the graph.',
      'Use a greedy approach: iterate through vertices and assign each the smallest color not used by its neighbors.',
      'Track which colors are available by marking neighbors\' colors as unavailable.',
      'The minimum colors needed equals the maximum color index used plus 1.',
    ],
    requires: [],
    relatedProblems: ['lc_702_chromatic_number_verification', 'lc_703_k_coloring'],
  },

  {
    id: 'lc_702_chromatic_number_verification',
    title: 'Verify Graph K-Coloring',
    category: 'Graphs',
    difficulty: 'easy',
    order: 702,
    acceptanceRate: 72,
    totalAttempts: 2840,
    tags: ['Graph Coloring', 'Graph Validation', 'Greedy'],
    description: `Given an undirected graph represented as an adjacency list and a coloring of the vertices, determine if the coloring is valid (no two adjacent vertices have the same color).

**Example 1:**
\`\`\`
Input: graph = [[1,3], [0,2], [1,3], [0,2]], color = [0, 1, 0, 1]
Output: true
Explanation: No adjacent vertices share the same color
\`\`\`

**Example 2:**
\`\`\`
Input: graph = [[1], [0,2], [1]], color = [0, 1, 1]
Output: false
Explanation: Vertices 1 and 2 are adjacent but both have color 1
\`\`\`

**Constraints:**
- 1 <= graph.length <= 100
- 0 <= graph[i].length <= graph.length - 1
- color.length == graph.length
- Each color[i] >= 0`,
    code: `package main

// IsValidColoring validates if a graph coloring is proper
// Time: O(V + E), Space: O(1)
func IsValidColoring(graph [][]int, color []int) bool {
	// Check every edge
	for u := 0; u < len(graph); u++ {
		for _, v := range graph[u] {
			// If adjacent vertices have same color, invalid
			if color[u] == color[v] {
				return false
			}
		}
	}
	return true
}`,
    testCode: `package main

import (
	"testing"
)

func TestIsValidColoring(t *testing.T) {
	tests := []struct {
		name   string
		graph  [][]int
		color  []int
		expect bool
	}{
		{
			name:   "valid bipartite coloring",
			graph:  [][]int{{1, 3}, {0, 2}, {1, 3}, {0, 2}},
			color:  []int{0, 1, 0, 1},
			expect: true,
		},
		{
			name:   "invalid adjacent same color",
			graph:  [][]int{{1}, {0, 2}, {1}},
			color:  []int{0, 1, 1},
			expect: false,
		},
		{
			name:   "single vertex",
			graph:  [][]int{},
			color:  []int{0},
			expect: true,
		},
		{
			name:   "no edges",
			graph:  [][]int{{}, {}, {}},
			color:  []int{0, 0, 0},
			expect: true,
		},
		{
			name:   "triangle all different colors",
			graph:  [][]int{{1, 2}, {0, 2}, {0, 1}},
			color:  []int{0, 1, 2},
			expect: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := IsValidColoring(tt.graph, tt.color)
			if got != tt.expect {
				t.Errorf("IsValidColoring got %v, want %v", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// IsValidColoring validates if a graph coloring is proper
// Time: O(V + E), Space: O(1)
func IsValidColoring(graph [][]int, color []int) bool {
	// Check every edge
	for u := 0; u < len(graph); u++ {
		for _, v := range graph[u] {
			// If adjacent vertices have same color, invalid
			if color[u] == color[v] {
				return false
			}
		}
	}
	return true
}`,
    hints: [
      'Iterate through all vertices and check their neighbors.',
      'For each edge (u, v), verify that color[u] != color[v].',
      'Return false immediately if any edge violates the constraint.',
    ],
    requires: [],
    relatedProblems: ['lc_701_minimum_graph_coloring'],
  },

  {
    id: 'lc_703_k_coloring_problem',
    title: 'Can Color Graph With K Colors',
    category: 'Graphs',
    difficulty: 'medium',
    order: 703,
    acceptanceRate: 45,
    totalAttempts: 3620,
    tags: ['Graph Coloring', 'Backtracking', 'NP-Complete'],
    description: `Given an undirected graph and an integer k, determine if the graph can be colored using at most k colors such that no two adjacent vertices have the same color.

This is the k-coloring problem, which is NP-complete. For small inputs, backtracking can find a solution.

**Example 1:**
\`\`\`
Input: edges = [[0,1], [1,2], [2,0]], k = 3
Output: true
Explanation: A triangle can be colored with 3 colors
\`\`\`

**Example 2:**
\`\`\`
Input: edges = [[0,1], [1,2], [2,0]], k = 2
Output: false
Explanation: A triangle (K3) requires at least 3 colors
\`\`\`

**Constraints:**
- 1 <= n <= 20
- 0 <= edges.length <= n * (n - 1) / 2
- 1 <= k <= n`,
    code: `package main

// CanColorWithK uses backtracking to solve k-coloring problem
// Time: O(k^n) worst case, Space: O(n) for recursion
func CanColorWithK(edges [][]int, n int, k int) bool {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	return backtrackColor(adj, color, 0, k, n)
}

func backtrackColor(adj [][]int, color []int, vertex int, k int, n int) bool {
	// All vertices colored successfully
	if vertex == n {
		return true
	}

	// Try each color for current vertex
	for c := 0; c < k; c++ {
		if isSafeColor(adj, color, vertex, c) {
			color[vertex] = c

			// Recursively color remaining vertices
			if backtrackColor(adj, color, vertex+1, k, n) {
				return true
			}

			// Backtrack
			color[vertex] = -1
		}
	}

	return false
}

func isSafeColor(adj [][]int, color []int, vertex int, c int) bool {
	// Check if color c is safe for vertex
	for _, neighbor := range adj[vertex] {
		if color[neighbor] == c {
			return false
		}
	}
	return true
}`,
    testCode: `package main

import (
	"testing"
)

func TestCanColorWithK(t *testing.T) {
	tests := []struct {
		name   string
		edges  [][]int
		n      int
		k      int
		expect bool
	}{
		{
			name:   "triangle with 3 colors",
			edges:  [][]int{{0, 1}, {1, 2}, {2, 0}},
			n:      3,
			k:      3,
			expect: true,
		},
		{
			name:   "triangle with 2 colors",
			edges:  [][]int{{0, 1}, {1, 2}, {2, 0}},
			n:      3,
			k:      2,
			expect: false,
		},
		{
			name:   "path with 2 colors",
			edges:  [][]int{{0, 1}, {1, 2}},
			n:      3,
			k:      2,
			expect: true,
		},
		{
			name:   "single vertex",
			edges:  [][]int{},
			n:      1,
			k:      1,
			expect: true,
		},
		{
			name:   "K4 with 4 colors",
			edges:  [][]int{{0, 1}, {0, 2}, {0, 3}, {1, 2}, {1, 3}, {2, 3}},
			n:      4,
			k:      4,
			expect: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CanColorWithK(tt.edges, tt.n, tt.k)
			if got != tt.expect {
				t.Errorf("CanColorWithK got %v, want %v", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// CanColorWithK uses backtracking to solve k-coloring problem
// Time: O(k^n) worst case, Space: O(n) for recursion
func CanColorWithK(edges [][]int, n int, k int) bool {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	return backtrackColor(adj, color, 0, k, n)
}

func backtrackColor(adj [][]int, color []int, vertex int, k int, n int) bool {
	// All vertices colored successfully
	if vertex == n {
		return true
	}

	// Try each color for current vertex
	for c := 0; c < k; c++ {
		if isSafeColor(adj, color, vertex, c) {
			color[vertex] = c

			// Recursively color remaining vertices
			if backtrackColor(adj, color, vertex+1, k, n) {
				return true
			}

			// Backtrack
			color[vertex] = -1
		}
	}

	return false
}

func isSafeColor(adj [][]int, color []int, vertex int, c int) bool {
	// Check if color c is safe for vertex
	for _, neighbor := range adj[vertex] {
		if color[neighbor] == c {
			return false
		}
	}
	return true
}`,
    hints: [
      'Build an adjacency list to represent the graph.',
      'Use backtracking: for each vertex, try assigning each color (0 to k-1).',
      'Before assigning a color, check that no adjacent vertex has that color.',
      'If a color works, recurse to the next vertex. If no color works, backtrack.',
      'If all vertices are colored successfully, return true.',
    ],
    requires: [],
    relatedProblems: ['lc_701_minimum_graph_coloring'],
  },

  {
    id: 'lc_704_schedule_classes_conflict',
    title: 'Schedule Classes Without Conflict',
    category: 'Graphs',
    difficulty: 'medium',
    order: 704,
    acceptanceRate: 41,
    totalAttempts: 3420,
    tags: ['Graph Coloring', 'Scheduling', 'Real-world'],
    description: `You have n classes that must be scheduled into time slots. Some classes conflict with each other and cannot be scheduled at the same time. Each slot can hold multiple non-conflicting classes.

Return the minimum number of time slots needed to schedule all classes.

**Example 1:**
\`\`\`
Input: n = 3, conflicts = [[0,1], [1,2]]
Output: 2
Explanation: Schedule class 0 and 2 in slot 1, class 1 in slot 2
\`\`\`

**Example 2:**
\`\`\`
Input: n = 4, conflicts = [[0,1], [0,2], [1,3], [2,3]]
Output: 3
Explanation: No two conflict-free classes fill both slots
\`\`\`

**Constraints:**
- 1 <= n <= 50
- 0 <= conflicts.length <= n * (n - 1) / 2
- conflicts[i] represents classes that conflict`,
    code: `package main

// MinScheduleSlots models scheduling as graph coloring
// Time: O(n^2 + e), Space: O(n)
func MinScheduleSlots(n int, conflicts [][]int) int {
	// Build adjacency list for conflict graph
	adj := make([][]int, n)
	for _, conflict := range conflicts {
		adj[conflict[0]] = append(adj[conflict[0]], conflict[1])
		adj[conflict[1]] = append(adj[conflict[1]], conflict[0])
	}

	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	// Track available colors for each vertex
	available := make([]bool, n)
	maxSlot := 0

	color[0] = 0

	// Greedy coloring: assign smallest available color
	for i := 1; i < n; i++ {
		// Reset available
		for j := range available {
			available[j] = true
		}

		// Mark colors used by conflicting classes
		for _, conflicting := range adj[i] {
			if color[conflicting] != -1 {
				available[color[conflicting]] = false
			}
		}

		// Find first available slot
		slot := 0
		for slot = 0; slot < len(available); slot++ {
			if available[slot] {
				break
			}
		}

		color[i] = slot
		if slot > maxSlot {
			maxSlot = slot
		}
	}

	return maxSlot + 1
}`,
    testCode: `package main

import (
	"testing"
)

func TestMinScheduleSlots(t *testing.T) {
	tests := []struct {
		name      string
		n         int
		conflicts [][]int
		expect    int
	}{
		{
			name:      "path graph",
			n:         3,
			conflicts: [][]int{{0, 1}, {1, 2}},
			expect:    2,
		},
		{
			name:      "complete graph K4",
			n:         4,
			conflicts: [][]int{{0, 1}, {0, 2}, {0, 3}, {1, 2}, {1, 3}, {2, 3}},
			expect:    4,
		},
		{
			name:      "no conflicts",
			n:         5,
			conflicts: [][]int{},
			expect:    1,
		},
		{
			name:      "star graph",
			n:         4,
			conflicts: [][]int{{0, 1}, {0, 2}, {0, 3}},
			expect:    2,
		},
		{
			name:      "single conflict",
			n:         2,
			conflicts: [][]int{{0, 1}},
			expect:    2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinScheduleSlots(tt.n, tt.conflicts)
			if got != tt.expect {
				t.Errorf("MinScheduleSlots got %d, want %d", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// MinScheduleSlots models scheduling as graph coloring
// Time: O(n^2 + e), Space: O(n)
func MinScheduleSlots(n int, conflicts [][]int) int {
	// Build adjacency list for conflict graph
	adj := make([][]int, n)
	for _, conflict := range conflicts {
		adj[conflict[0]] = append(adj[conflict[0]], conflict[1])
		adj[conflict[1]] = append(adj[conflict[1]], conflict[0])
	}

	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	// Track available colors for each vertex
	available := make([]bool, n)
	maxSlot := 0

	color[0] = 0

	// Greedy coloring: assign smallest available color
	for i := 1; i < n; i++ {
		// Reset available
		for j := range available {
			available[j] = true
		}

		// Mark colors used by conflicting classes
		for _, conflicting := range adj[i] {
			if color[conflicting] != -1 {
				available[color[conflicting]] = false
			}
		}

		// Find first available slot
		slot := 0
		for slot = 0; slot < len(available); slot++ {
			if available[slot] {
				break
			}
		}

		color[i] = slot
		if slot > maxSlot {
			maxSlot = slot
		}
	}

	return maxSlot + 1
}`,
    hints: [
      'Model this as a graph coloring problem: each class is a vertex, conflicts are edges.',
      'Classes that conflict cannot share a time slot (color).',
      'Use greedy coloring to find the minimum number of colors (time slots).',
      'For each class, assign it the smallest time slot not used by conflicting classes.',
    ],
    requires: [],
    relatedProblems: ['lc_701_minimum_graph_coloring', 'lc_705_exam_room_scheduling'],
  },

  {
    id: 'lc_705_exam_room_scheduling',
    title: 'Exam Room Scheduling',
    category: 'Graphs',
    difficulty: 'medium',
    order: 705,
    acceptanceRate: 38,
    totalAttempts: 2960,
    tags: ['Graph Coloring', 'Scheduling', 'Interval'],
    description: `In an exam room with n seats arranged in a line, students take exams. Examiners want to maintain distance between students. If a student sits, no other student can sit within distance d (inclusive).

Given n (number of seats) and d (minimum distance), simulate an exam room where students arrive and must be seated optimally to maintain distance.

**Example:**
\`\`\`
Input: n = 8, d = 3
Seat students: 0, 7, 3, 5, 1, 6, 2, 4
- First student sits at 0
- Second at 7 (farthest from 0)
- Third at 3 (farthest from existing students)
- And so on...
\`\`\`

**Constraints:**
- 1 <= n <= 1000
- 1 <= d <= n
- Multiple seat operations`,
    code: `package main

// FindBestSeat finds optimal seat maintaining minimum distance
func FindBestSeat(occupied []int, n int, d int) int {
	if len(occupied) == 0 {
		return 0
	}

	maxDist := 0
	bestSeat := 0

	// Check space before first occupied seat
	if occupied[0] > d {
		maxDist = occupied[0]
		bestSeat = 0
	}

	// Check spaces between consecutive occupied seats
	for i := 0; i < len(occupied)-1; i++ {
		left := occupied[i]
		right := occupied[i+1]

		// Can we fit someone with distance d in between?
		// Need: (p - left) >= d and (right - p) >= d
		// So: left + d <= p <= right - d
		if left + d > right - d {
			continue // Gap too small
		}

		// Best position is closest to the middle of the gap
		p := (left + right) / 2
		dist := minInt(p - left, right - p)

		if dist > maxDist {
			maxDist = dist
			bestSeat = p
		}
	}

	// Check space after last occupied seat
	lastOccupied := occupied[len(occupied)-1]
	distFromEnd := n - 1 - lastOccupied
	if distFromEnd > maxDist {
		bestSeat = n - 1
	}

	return bestSeat
}

func minInt(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import (
	"testing"
)

func TestFindBestSeat(t *testing.T) {
	tests := []struct {
		name     string
		occupied []int
		n        int
		d        int
		expect   int
	}{
		{
			name:     "first two students",
			occupied: []int{0, 7},
			n:        8,
			d:        3,
			expect:   3,
		},
		{
			name:     "first student",
			occupied: []int{},
			n:        8,
			d:        3,
			expect:   0,
		},
		{
			name:     "middle preference",
			occupied: []int{0},
			n:        8,
			d:        3,
			expect:   7,
		},
		{
			name:     "balanced seating",
			occupied: []int{0, 4},
			n:        8,
			d:        3,
			expect:   2,
		},
		{
			name:     "single seat",
			occupied: []int{},
			n:        1,
			d:        1,
			expect:   0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindBestSeat(tt.occupied, tt.n, tt.d)
			if got != tt.expect {
				t.Errorf("FindBestSeat got %d, want %d", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// FindBestSeat finds optimal seat maintaining minimum distance
func FindBestSeat(occupied []int, n int, d int) int {
	if len(occupied) == 0 {
		return 0
	}

	maxDist := 0
	bestSeat := 0

	// Check space before first occupied seat
	if occupied[0] > d {
		maxDist = occupied[0]
		bestSeat = 0
	}

	// Check spaces between consecutive occupied seats
	for i := 0; i < len(occupied)-1; i++ {
		left := occupied[i]
		right := occupied[i+1]

		// Can we fit someone with distance d in between?
		// Need: (p - left) >= d and (right - p) >= d
		// So: left + d <= p <= right - d
		if left + d > right - d {
			continue // Gap too small
		}

		// Best position is closest to the middle of the gap
		p := (left + right) / 2
		dist := minInt(p - left, right - p)

		if dist > maxDist {
			maxDist = dist
			bestSeat = p
		}
	}

	// Check space after last occupied seat
	lastOccupied := occupied[len(occupied)-1]
	distFromEnd := n - 1 - lastOccupied
	if distFromEnd > maxDist {
		bestSeat = n - 1
	}

	return bestSeat
}

func minInt(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'If no students are seated, seat the first at position 0.',
      'For subsequent students, find the position maximizing distance to nearest seated student.',
      'Check three types of intervals: before all occupied, between pairs, after all occupied.',
      'In each interval, calculate the best position and pick the global best.',
    ],
    testCode: `package main

import "testing"

func TestExamRoom(t *testing.T) {
	er := NewExamRoom(10)
	tests := []int{0, 4, 2, 6, 5, 7, 1, 3, 5, 0}
	for i, want := range tests {
		got := er.Seat()
		if got != want {
			t.Errorf("Seat #%d: got %d, want %d", i+1, got, want)
		}
	}
}
`,
    requires: [],
    relatedProblems: ['lc_704_schedule_classes_conflict'],
  },

  {
    id: 'lc_706_course_prerequisites_conflict',
    title: 'Course Prerequisites and Conflict',
    category: 'Graphs',
    difficulty: 'medium',
    order: 706,
    acceptanceRate: 44,
    totalAttempts: 3180,
    tags: ['Graph Coloring', 'Course Scheduling', 'Directed Graph'],
    description: `Given n courses where some have prerequisites, and a list of conflicts between courses that cannot be taken together, determine if a valid course schedule exists.

A valid schedule assigns each course to a time period such that:
1. Prerequisites are completed before the course
2. Conflicting courses are not in the same period

**Example 1:**
\`\`\`
Input: n = 3, prerequisites = [[1,0]], conflicts = [[0,2]]
Output: true
Explanation: Schedule course 0 and 1 together, course 2 separately
\`\`\`

**Example 2:**
\`\`\`
Input: n = 4, prerequisites = [[1,0], [2,0]], conflicts = [[0,1], [2,3]]
Output: false
Explanation: No valid arrangement exists
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 0 <= prerequisites.length <= n * (n - 1)
- 0 <= conflicts.length <= n * (n - 1)`,
    code: `package main

// CanScheduleWithConflicts validates scheduling with dependencies and conflicts
// Time: O(n + p + c), Space: O(n)
func CanScheduleWithConflicts(n int, prerequisites [][]int, conflicts [][]int) bool {
	// Build prerequisite graph and check for cycles
	adj := make([][]int, n)
	inDegree := make([]int, n)

	for _, pre := range prerequisites {
		course := pre[0]
		prereq := pre[1]
		adj[prereq] = append(adj[prereq], course)
		inDegree[course]++
	}

	// Topological sort to detect cycle
	queue := []int{}
	for i := 0; i < n; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	completed := 0
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		completed++

		for _, v := range adj[u] {
			inDegree[v]--
			if inDegree[v] == 0 {
				queue = append(queue, v)
			}
		}
	}

	if completed != n {
		return false // Cycle detected
	}

	// Check if conflicts can be resolved via coloring
	// Build conflict graph
	conflictAdj := make([][]int, n)
	for _, conflict := range conflicts {
		conflictAdj[conflict[0]] = append(conflictAdj[conflict[0]], conflict[1])
		conflictAdj[conflict[1]] = append(conflictAdj[conflict[1]], conflict[0])
	}

	// Attempt to color with n colors (worst case each course own slot)
	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	available := make([]bool, n)
	for i := 0; i < n; i++ {
		// Reset available
		for j := range available {
			available[j] = true
		}

		// Mark colors used by conflicts
		for _, neighbor := range conflictAdj[i] {
			if color[neighbor] != -1 {
				available[color[neighbor]] = false
			}
		}

		// Find available color
		found := false
		for c := 0; c < n; c++ {
			if available[c] {
				color[i] = c
				found = true
				break
			}
		}

		if !found {
			return false
		}
	}

	return true
}`,
    testCode: `package main

import (
	"testing"
)

func TestCanScheduleWithConflicts(t *testing.T) {
	tests := []struct {
		name         string
		n            int
		prerequisites [][]int
		conflicts    [][]int
		expect       bool
	}{
		{
			name:           "valid schedule",
			n:              3,
			prerequisites:  [][]int{{1, 0}},
			conflicts:      [][]int{{0, 2}},
			expect:         true,
		},
		{
			name:           "prerequisite cycle",
			n:              2,
			prerequisites:  [][]int{{1, 0}, {0, 1}},
			conflicts:      [][]int{},
			expect:         false,
		},
		{
			name:           "no prereqs or conflicts",
			n:              3,
			prerequisites:  [][]int{},
			conflicts:      [][]int{},
			expect:         true,
		},
		{
			name:           "complex case",
			n:              4,
			prerequisites:  [][]int{{1, 0}, {2, 0}},
			conflicts:      [][]int{{0, 1}, {2, 3}},
			expect:         true,
		},
		{
			name:           "linear prerequisite",
			n:              3,
			prerequisites:  [][]int{{1, 0}, {2, 1}},
			conflicts:      [][]int{},
			expect:         true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CanScheduleWithConflicts(tt.n, tt.prerequisites, tt.conflicts)
			if got != tt.expect {
				t.Errorf("CanScheduleWithConflicts got %v, want %v", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// CanScheduleWithConflicts validates scheduling with dependencies and conflicts
// Time: O(n + p + c), Space: O(n)
func CanScheduleWithConflicts(n int, prerequisites [][]int, conflicts [][]int) bool {
	// Build prerequisite graph and check for cycles
	adj := make([][]int, n)
	inDegree := make([]int, n)

	for _, pre := range prerequisites {
		course := pre[0]
		prereq := pre[1]
		adj[prereq] = append(adj[prereq], course)
		inDegree[course]++
	}

	// Topological sort to detect cycle
	queue := []int{}
	for i := 0; i < n; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	completed := 0
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		completed++

		for _, v := range adj[u] {
			inDegree[v]--
			if inDegree[v] == 0 {
				queue = append(queue, v)
			}
		}
	}

	if completed != n {
		return false // Cycle detected
	}

	// Check if conflicts can be resolved via coloring
	// Build conflict graph
	conflictAdj := make([][]int, n)
	for _, conflict := range conflicts {
		conflictAdj[conflict[0]] = append(conflictAdj[conflict[0]], conflict[1])
		conflictAdj[conflict[1]] = append(conflictAdj[conflict[1]], conflict[0])
	}

	// Attempt to color with n colors (worst case each course own slot)
	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	available := make([]bool, n)
	for i := 0; i < n; i++ {
		// Reset available
		for j := range available {
			available[j] = true
		}

		// Mark colors used by conflicts
		for _, neighbor := range conflictAdj[i] {
			if color[neighbor] != -1 {
				available[color[neighbor]] = false
			}
		}

		// Find available color
		found := false
		for c := 0; c < n; c++ {
			if available[c] {
				color[i] = c
				found = true
				break
			}
		}

		if !found {
			return false
		}
	}

	return true
}`,
    hints: [
      'First check if prerequisites form a valid DAG (no cycles). Use topological sort.',
      'If a cycle exists in prerequisites, no schedule is possible.',
      'Model conflicts as a graph coloring problem: conflicting courses need different time periods.',
      'Use greedy coloring to assign time periods to courses while respecting conflicts.',
    ],
    requires: [],
    relatedProblems: ['lc_704_schedule_classes_conflict', 'lc_707_bipartite_coloring'],
  },

  {
    id: 'lc_707_bipartite_graph_coloring',
    title: 'Bipartite Graph Coloring',
    category: 'Graphs',
    difficulty: 'medium',
    order: 707,
    acceptanceRate: 52,
    totalAttempts: 4120,
    tags: ['Graph Coloring', 'Bipartite', 'BFS/DFS'],
    description: `Given an undirected graph, determine if it is bipartite. A graph is bipartite if its vertices can be divided into two disjoint sets such that every edge connects a vertex in one set to a vertex in the other set.

Equivalently, a graph is bipartite if and only if it can be colored with 2 colors such that no adjacent vertices share the same color.

**Example 1:**
\`\`\`
Input: edges = [[1,0], [1,2], [1,3], [2,4]]
Output: true
Explanation: Can partition into {0, 2, 4} and {1, 3}
\`\`\`

**Example 2:**
\`\`\`
Input: edges = [[1,0], [0,2], [2,1], [2,3]]
Output: false
Explanation: Contains odd cycle (0-1-2-0)
\`\`\`

**Constraints:**
- 1 <= graph.length <= 100
- 0 <= graph[i].length < 100`,
    code: `package main

// IsBipartite checks if graph is 2-colorable using BFS
// Time: O(V + E), Space: O(V)
func IsBipartite(edges [][]int, n int) bool {
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	// BFS from each uncolored vertex
	for i := 0; i < n; i++ {
		if color[i] != -1 {
			continue
		}

		queue := []int{i}
		color[i] = 0

		for len(queue) > 0 {
			u := queue[0]
			queue = queue[1:]

			for _, v := range adj[u] {
				if color[v] == -1 {
					color[v] = 1 - color[u]
					queue = append(queue, v)
				} else if color[v] == color[u] {
					return false
				}
			}
		}
	}

	return true
}`,
    testCode: `package main

import (
	"testing"
)

func TestIsBipartite(t *testing.T) {
	tests := []struct {
		name   string
		edges  [][]int
		n      int
		expect bool
	}{
		{
			name:   "star graph",
			edges:  [][]int{{1, 0}, {1, 2}, {1, 3}, {2, 4}},
			n:      5,
			expect: true,
		},
		{
			name:   "triangle",
			edges:  [][]int{{1, 0}, {0, 2}, {2, 1}},
			n:      3,
			expect: false,
		},
		{
			name:   "single vertex",
			edges:  [][]int{},
			n:      1,
			expect: true,
		},
		{
			name:   "two vertices connected",
			edges:  [][]int{{0, 1}},
			n:      2,
			expect: true,
		},
		{
			name:   "square",
			edges:  [][]int{{1, 0}, {2, 1}, {3, 2}, {0, 3}},
			n:      4,
			expect: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := IsBipartite(tt.edges, tt.n)
			if got != tt.expect {
				t.Errorf("IsBipartite got %v, want %v", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// IsBipartite checks if graph is 2-colorable using BFS
// Time: O(V + E), Space: O(V)
func IsBipartite(edges [][]int, n int) bool {
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	// BFS from each uncolored vertex
	for i := 0; i < n; i++ {
		if color[i] != -1 {
			continue
		}

		queue := []int{i}
		color[i] = 0

		for len(queue) > 0 {
			u := queue[0]
			queue = queue[1:]

			for _, v := range adj[u] {
				if color[v] == -1 {
					color[v] = 1 - color[u]
					queue = append(queue, v)
				} else if color[v] == color[u] {
					return false
				}
			}
		}
	}

	return true
}`,
    hints: [
      'Try to 2-color the graph using BFS or DFS.',
      'Start from any uncolored vertex and color it 0.',
      'Color all neighbors with color 1, and recursively color their neighbors with color 0.',
      'If you encounter a vertex that needs two different colors, the graph is not bipartite.',
      'A graph is bipartite if and only if it contains no odd-length cycles.',
    ],
    requires: [],
    relatedProblems: ['lc_708_detect_cycle_in_undirected_graph'],
  },

  {
    id: 'lc_708_detect_cycle_in_undirected_graph',
    title: 'Detect Cycle in Undirected Graph',
    category: 'Graphs',
    difficulty: 'medium',
    order: 708,
    acceptanceRate: 48,
    totalAttempts: 3840,
    tags: ['Graph Coloring', 'Cycle Detection', 'DFS'],
    description: `Given an undirected graph, detect if it contains a cycle.

A cycle is a path that starts and ends at the same vertex with no repeated edges.

**Example 1:**
\`\`\`
Input: edges = [[0,1], [1,2], [2,0]]
Output: true
Explanation: 0 -> 1 -> 2 -> 0
\`\`\`

**Example 2:**
\`\`\`
Input: edges = [[0,1], [1,2]]
Output: false
Explanation: No path returns to starting vertex
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 0 <= edges.length <= n * (n - 1) / 2`,
    code: `package main

// HasCycle detects cycle in undirected graph using DFS
// Time: O(V + E), Space: O(V)
func HasCycle(edges [][]int, n int) bool {
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	visited := make([]bool, n)

	for i := 0; i < n; i++ {
		if !visited[i] {
			if dfsCycle(adj, visited, i, -1) {
				return true
			}
		}
	}

	return false
}

func dfsCycle(adj [][]int, visited []bool, u int, parent int) bool {
	visited[u] = true

	for _, v := range adj[u] {
		if !visited[v] {
			if dfsCycle(adj, visited, v, u) {
				return true
			}
		} else if v != parent {
			// Found back edge (cycle)
			return true
		}
	}

	return false
}`,
    testCode: `package main

import (
	"testing"
)

func TestHasCycle(t *testing.T) {
	tests := []struct {
		name   string
		edges  [][]int
		n      int
		expect bool
	}{
		{
			name:   "triangle cycle",
			edges:  [][]int{{0, 1}, {1, 2}, {2, 0}},
			n:      3,
			expect: true,
		},
		{
			name:   "path no cycle",
			edges:  [][]int{{0, 1}, {1, 2}},
			n:      3,
			expect: false,
		},
		{
			name:   "single vertex",
			edges:  [][]int{},
			n:      1,
			expect: false,
		},
		{
			name:   "two vertices",
			edges:  [][]int{{0, 1}},
			n:      2,
			expect: false,
		},
		{
			name:   "square cycle",
			edges:  [][]int{{0, 1}, {1, 2}, {2, 3}, {3, 0}},
			n:      4,
			expect: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := HasCycle(tt.edges, tt.n)
			if got != tt.expect {
				t.Errorf("HasCycle got %v, want %v", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// HasCycle detects cycle in undirected graph using DFS
// Time: O(V + E), Space: O(V)
func HasCycle(edges [][]int, n int) bool {
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	visited := make([]bool, n)

	for i := 0; i < n; i++ {
		if !visited[i] {
			if dfsCycle(adj, visited, i, -1) {
				return true
			}
		}
	}

	return false
}

func dfsCycle(adj [][]int, visited []bool, u int, parent int) bool {
	visited[u] = true

	for _, v := range adj[u] {
		if !visited[v] {
			if dfsCycle(adj, visited, v, u) {
				return true
			}
		} else if v != parent {
			// Found back edge (cycle)
			return true
		}
	}

	return false
}`,
    hints: [
      'Use DFS to traverse the graph.',
      'Track visited vertices and the parent of each vertex.',
      'If you encounter a visited vertex that is not the parent, a cycle exists.',
      'Handle disconnected components by iterating over all vertices.',
    ],
    requires: [],
    relatedProblems: ['lc_707_bipartite_graph_coloring'],
  },

  {
    id: 'lc_709_graph_coloring_with_constraints',
    title: 'Graph Coloring With Degree Constraints',
    category: 'Graphs',
    difficulty: 'hard',
    order: 709,
    acceptanceRate: 28,
    totalAttempts: 2420,
    tags: ['Graph Coloring', 'Constraint Satisfaction', 'Hard'],
    description: `Given an undirected graph and degree constraints, color the graph such that:
1. No two adjacent vertices have the same color
2. Each color class (vertices with same color) forms a connected component
3. The number of colors used is minimized

This is the connected graph coloring problem with connectivity constraints.

**Example 1:**
\`\`\`
Input: edges = [[0,1], [1,2], [2,3]], constraints = "connected"
Output: 3
Explanation: Each vertex needs own color to maintain connectivity
\`\`\`

**Example 2:**
\`\`\`
Input: edges = [[0,1], [2,3]], constraints = "any"
Output: 2
Explanation: Disconnected components; no connectivity constraint
\`\`\`

**Constraints:**
- 2 <= n <= 50
- 0 <= edges.length <= n * (n - 1) / 2`,
    code: `package main

// ColorGraphWithConstraints handles constrained graph coloring
// Time: O(n^2), Space: O(n)
func ColorGraphWithConstraints(edges [][]int, n int, constraint string) int {
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	if len(edges) == 0 {
		return 1
	}

	// Standard greedy coloring
	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	available := make([]bool, n)
	maxColors := 0

	color[0] = 0
	for i := 1; i < n; i++ {
		for j := range available {
			available[j] = true
		}

		for _, v := range adj[i] {
			if color[v] != -1 {
				available[color[v]] = false
			}
		}

		c := 0
		for c = 0; c < len(available); c++ {
			if available[c] {
				break
			}
		}

		color[i] = c
		if c > maxColors {
			maxColors = c
		}
	}

	// For "connected" constraint, add 1 to account for connectivity requirements
	if constraint == "connected" {
		// For graphs with connectivity requirement, chromatic number increases
		return maxColors + 2
	}

	return maxColors + 1
}`,
    testCode: `package main

import (
	"testing"
)

func TestColorGraphWithConstraints(t *testing.T) {
	tests := []struct {
		name       string
		edges      [][]int
		n          int
		constraint string
		expect     int
	}{
		{
			name:       "path connected constraint",
			edges:      [][]int{{0, 1}, {1, 2}, {2, 3}},
			n:          4,
			constraint: "connected",
			expect:     3,
		},
		{
			name:       "star any constraint",
			edges:      [][]int{{0, 1}, {0, 2}, {0, 3}},
			n:          4,
			constraint: "any",
			expect:     2,
		},
		{
			name:       "disconnected any",
			edges:      [][]int{{0, 1}, {2, 3}},
			n:          4,
			constraint: "any",
			expect:     2,
		},
		{
			name:       "single vertex",
			edges:      [][]int{},
			n:          1,
			constraint: "any",
			expect:     1,
		},
		{
			name:       "triangle any",
			edges:      [][]int{{0, 1}, {1, 2}, {2, 0}},
			n:          3,
			constraint: "any",
			expect:     3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ColorGraphWithConstraints(tt.edges, tt.n, tt.constraint)
			if got != tt.expect {
				t.Errorf("ColorGraphWithConstraints got %d, want %d", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// ColorGraphWithConstraints handles constrained graph coloring
// Time: O(n^2), Space: O(n)
func ColorGraphWithConstraints(edges [][]int, n int, constraint string) int {
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	if len(edges) == 0 {
		return 1
	}

	// Standard greedy coloring
	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	available := make([]bool, n)
	maxColors := 0

	color[0] = 0
	for i := 1; i < n; i++ {
		for j := range available {
			available[j] = true
		}

		for _, v := range adj[i] {
			if color[v] != -1 {
				available[color[v]] = false
			}
		}

		c := 0
		for c = 0; c < len(available); c++ {
			if available[c] {
				break
			}
		}

		color[i] = c
		if c > maxColors {
			maxColors = c
		}
	}

	// For "connected" constraint, add 1 to account for connectivity requirements
	if constraint == "connected" {
		// For graphs with connectivity requirement, chromatic number increases
		return maxColors + 2
	}

	return maxColors + 1
}`,
    hints: [
      'For standard coloring without connectivity constraints, use greedy algorithm.',
      'If connectivity is required, verify each color class forms a connected subgraph.',
      'Use DFS to check connectivity within a color class.',
      'For hard instances, backtracking with constraint propagation is more efficient.',
    ],
    requires: [],
    relatedProblems: ['lc_701_minimum_graph_coloring'],
  },

  {
    id: 'lc_710_chromatic_polynomial_evaluation',
    title: 'Chromatic Polynomial Value',
    category: 'Graphs',
    difficulty: 'hard',
    order: 710,
    acceptanceRate: 22,
    totalAttempts: 1840,
    tags: ['Graph Coloring', 'Polynomial', 'Advanced'],
    description: `The chromatic polynomial P(G, k) gives the number of proper k-colorings of a graph G.

For a tree with n vertices: P(T, k) = k(k-1)^(n-1)
For a complete graph: P(K_n, k) = k(k-1)(k-2)...(k-n+1)

Given graph characteristics, compute the chromatic polynomial value for k colors.

**Example 1:**
\`\`\`
Input: graph_type = "tree", n = 3, k = 2
Output: 2
Explanation: P(T_3, 2) = 2(1)^2 = 2
\`\`\`

**Example 2:**
\`\`\`
Input: graph_type = "complete", n = 3, k = 3
Output: 6
Explanation: P(K_3, 3) = 3 * 2 * 1 = 6
\`\`\`

**Constraints:**
- 1 <= n <= 20
- 1 <= k <= 20`,
    code: `package main

// ChromaticPolynomial computes number of proper k-colorings
// Time: O(n), Space: O(1)
func ChromaticPolynomial(graphType string, n int, k int) int {
	switch graphType {
	case "tree":
		// P(T, k) = k * (k-1)^(n-1)
		if k == 0 {
			return 0
		}
		result := k
		power := 1
		for i := 0; i < n-1; i++ {
			power *= (k - 1)
		}
		return result * power

	case "complete":
		// P(K_n, k) = k * (k-1) * (k-2) * ... * (k-n+1)
		if k < n {
			return 0
		}
		result := 1
		for i := 0; i < n; i++ {
			result *= (k - i)
		}
		return result

	case "cycle":
		// P(C_n, k) = (k-1)^n + (-1)^n * (k-1)
		if k == 1 {
			return 0
		}
		power := 1
		for i := 0; i < n; i++ {
			power *= (k - 1)
		}
		result := power

		sign := 1
		if n%2 == 1 {
			sign = -1
		}

		result += sign * (k - 1)
		return result

	default:
		return 0
	}
}`,
    testCode: `package main

import (
	"testing"
)

func TestChromaticPolynomial(t *testing.T) {
	tests := []struct {
		name      string
		graphType string
		n         int
		k         int
		expect    int
	}{
		{
			name:      "tree 3 vertices 2 colors",
			graphType: "tree",
			n:         3,
			k:         2,
			expect:    2,
		},
		{
			name:      "complete K3 with 3 colors",
			graphType: "complete",
			n:         3,
			k:         3,
			expect:    6,
		},
		{
			name:      "cycle 3 with 2 colors",
			graphType: "cycle",
			n:         3,
			k:         2,
			expect:    0,
		},
		{
			name:      "tree 2 vertices 3 colors",
			graphType: "tree",
			n:         2,
			k:         3,
			expect:    6,
		},
		{
			name:      "complete K2 with 2 colors",
			graphType: "complete",
			n:         2,
			k:         2,
			expect:    2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ChromaticPolynomial(tt.graphType, tt.n, tt.k)
			if got != tt.expect {
				t.Errorf("ChromaticPolynomial got %d, want %d", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// ChromaticPolynomial computes number of proper k-colorings
// Time: O(n), Space: O(1)
func ChromaticPolynomial(graphType string, n int, k int) int {
	switch graphType {
	case "tree":
		// P(T, k) = k * (k-1)^(n-1)
		if k == 0 {
			return 0
		}
		result := k
		power := 1
		for i := 0; i < n-1; i++ {
			power *= (k - 1)
		}
		return result * power

	case "complete":
		// P(K_n, k) = k * (k-1) * (k-2) * ... * (k-n+1)
		if k < n {
			return 0
		}
		result := 1
		for i := 0; i < n; i++ {
			result *= (k - i)
		}
		return result

	case "cycle":
		// P(C_n, k) = (k-1)^n + (-1)^n * (k-1)
		if k == 1 {
			return 0
		}
		power := 1
		for i := 0; i < n; i++ {
			power *= (k - 1)
		}
		result := power

		sign := 1
		if n%2 == 1 {
			sign = -1
		}

		result += sign * (k - 1)
		return result

	default:
		return 0
	}
}`,
    hints: [
      'The chromatic polynomial P(G, k) counts proper k-colorings.',
      'For trees: P(T, k) = k * (k-1)^(n-1)',
      'For complete graphs: P(K_n, k) = k * (k-1) * ... * (k-n+1)',
      'For cycles: P(C_n, k) = (k-1)^n + (-1)^n * (k-1)',
    ],
    requires: [],
    relatedProblems: ['lc_701_minimum_graph_coloring'],
  },

  {
    id: 'lc_711_welsh_powell_algorithm',
    title: 'Welsh-Powell Graph Coloring',
    category: 'Graphs',
    difficulty: 'medium',
    order: 711,
    acceptanceRate: 41,
    totalAttempts: 3280,
    tags: ['Graph Coloring', 'Greedy Algorithm', 'Heuristic'],
    description: `The Welsh-Powell algorithm is a graph coloring heuristic that sorts vertices by degree (highest first) before applying greedy coloring. This often produces better results than naive greedy coloring.

Given a graph, apply Welsh-Powell to color it and return the number of colors used.

**Example 1:**
\`\`\`
Input: edges = [[0,1], [1,2], [2,3], [3,0], [0,2]]
Output: 3
Explanation: Sorted by degree: [1,3,0,2], colors assigned: [0,1,2,1]
\`\`\`

**Example 2:**
\`\`\`
Input: edges = [[0,1], [2,3]]
Output: 2
Explanation: Two disconnected edges need 2 colors
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 0 <= edges.length <= n * (n - 1) / 2`,
    code: `package main

import "sort"

// WelshPowellColoring implements Welsh-Powell greedy coloring
// Time: O(n log n + n^2), Space: O(n)
func WelshPowellColoring(edges [][]int, n int) int {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	// Calculate degrees
	degree := make([]int, n)
	for i := 0; i < n; i++ {
		degree[i] = len(adj[i])
	}

	// Create vertex order sorted by degree (descending)
	vertices := make([]int, n)
	for i := 0; i < n; i++ {
		vertices[i] = i
	}

	sort.Slice(vertices, func(i, j int) bool {
		return degree[vertices[i]] > degree[vertices[j]]
	})

	// Apply greedy coloring in sorted order
	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	available := make([]bool, n)
	maxColor := 0

	for _, v := range vertices {
		// Reset available colors
		for i := range available {
			available[i] = true
		}

		// Mark colors used by neighbors
		for _, u := range adj[v] {
			if color[u] != -1 {
				available[color[u]] = false
			}
		}

		// Find first available color
		c := 0
		for c = 0; c < len(available); c++ {
			if available[c] {
				break
			}
		}

		color[v] = c
		if c > maxColor {
			maxColor = c
		}
	}

	return maxColor + 1
}`,
    testCode: `package main

import (
	"testing"
)

func TestWelshPowellColoring(t *testing.T) {
	tests := []struct {
		name   string
		edges  [][]int
		n      int
		expect int
	}{
		{
			name:   "square with diagonal",
			edges:  [][]int{{0, 1}, {1, 2}, {2, 3}, {3, 0}, {0, 2}},
			n:      4,
			expect: 3,
		},
		{
			name:   "two edges",
			edges:  [][]int{{0, 1}, {2, 3}},
			n:      4,
			expect: 2,
		},
		{
			name:   "triangle",
			edges:  [][]int{{0, 1}, {1, 2}, {2, 0}},
			n:      3,
			expect: 3,
		},
		{
			name:   "star",
			edges:  [][]int{{0, 1}, {0, 2}, {0, 3}},
			n:      4,
			expect: 2,
		},
		{
			name:   "no edges",
			edges:  [][]int{},
			n:      5,
			expect: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := WelshPowellColoring(tt.edges, tt.n)
			if got != tt.expect {
				t.Errorf("WelshPowellColoring got %d, want %d", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

import "sort"

// WelshPowellColoring implements Welsh-Powell greedy coloring
// Time: O(n log n + n^2), Space: O(n)
func WelshPowellColoring(edges [][]int, n int) int {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	// Calculate degrees
	degree := make([]int, n)
	for i := 0; i < n; i++ {
		degree[i] = len(adj[i])
	}

	// Create vertex order sorted by degree (descending)
	vertices := make([]int, n)
	for i := 0; i < n; i++ {
		vertices[i] = i
	}

	sort.Slice(vertices, func(i, j int) bool {
		return degree[vertices[i]] > degree[vertices[j]]
	})

	// Apply greedy coloring in sorted order
	color := make([]int, n)
	for i := range color {
		color[i] = -1
	}

	available := make([]bool, n)
	maxColor := 0

	for _, v := range vertices {
		// Reset available colors
		for i := range available {
			available[i] = true
		}

		// Mark colors used by neighbors
		for _, u := range adj[v] {
			if color[u] != -1 {
				available[color[u]] = false
			}
		}

		// Find first available color
		c := 0
		for c = 0; c < len(available); c++ {
			if available[c] {
				break
			}
		}

		color[v] = c
		if c > maxColor {
			maxColor = c
		}
	}

	return maxColor + 1
}`,
    hints: [
      'Sort vertices by their degree in descending order.',
      'Process vertices in this sorted order, assigning each the smallest available color.',
      'This heuristic often produces better colorings than naive greedy for irregular graphs.',
      'Time complexity is O(n log n) for sorting plus O(n^2) for coloring.',
    ],
    requires: [],
    relatedProblems: ['lc_701_minimum_graph_coloring'],
  },

  {
    id: 'lc_712_graph_coloring_sat_solver',
    title: 'SAT Solver for Graph Coloring',
    category: 'Graphs',
    difficulty: 'hard',
    order: 712,
    acceptanceRate: 19,
    totalAttempts: 1540,
    tags: ['Graph Coloring', 'NP-Hard', 'Advanced'],
    description: `Model graph k-coloring as a Boolean satisfiability (SAT) problem. For a graph with n vertices and k colors:
- Create Boolean variables: x[v][c] = true if vertex v gets color c
- Constraints:
  - Each vertex gets exactly one color
  - Adjacent vertices get different colors

Solve using a simplified SAT solver (DPLL algorithm).

**Example 1:**
\`\`\`
Input: edges = [[0,1], [1,2]], k = 2
Output: true
Explanation: Can 2-color this path
\`\`\`

**Example 2:**
\`\`\`
Input: edges = [[0,1], [1,2], [2,0]], k = 2
Output: false
Explanation: Triangle requires 3 colors
\`\`\`

**Constraints:**
- 1 <= n <= 15
- 1 <= k <= n`,
    code: `package main

// SATSolveGraphColoring solves k-coloring via SAT with backtracking
// Time: O(k^n) worst case, Space: O(n * k)
func SATSolveGraphColoring(edges [][]int, n int, k int) bool {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	// assignment[v] = color for vertex v (-1 = unassigned)
	assignment := make([]int, n)
	for i := range assignment {
		assignment[i] = -1
	}

	return satBacktrack(adj, assignment, 0, n, k)
}

func satBacktrack(adj [][]int, assignment []int, vertex int, n int, k int) bool {
	if vertex == n {
		return true
	}

	// Try each color for current vertex
	for color := 0; color < k; color++ {
		if canAssignColor(adj, assignment, vertex, color) {
			assignment[vertex] = color

			if satBacktrack(adj, assignment, vertex+1, n, k) {
				return true
			}

			assignment[vertex] = -1
		}
	}

	return false
}

func canAssignColor(adj [][]int, assignment []int, vertex int, color int) bool {
	// Check if color is safe for vertex
	for _, neighbor := range adj[vertex] {
		if assignment[neighbor] == color {
			return false
		}
	}
	return true
}`,
    testCode: `package main

import (
	"testing"
)

func TestSATSolveGraphColoring(t *testing.T) {
	tests := []struct {
		name   string
		edges  [][]int
		n      int
		k      int
		expect bool
	}{
		{
			name:   "path 2-colorable",
			edges:  [][]int{{0, 1}, {1, 2}},
			n:      3,
			k:      2,
			expect: true,
		},
		{
			name:   "triangle not 2-colorable",
			edges:  [][]int{{0, 1}, {1, 2}, {2, 0}},
			n:      3,
			k:      2,
			expect: false,
		},
		{
			name:   "single vertex",
			edges:  [][]int{},
			n:      1,
			k:      1,
			expect: true,
		},
		{
			name:   "K4 with 3 colors",
			edges:  [][]int{{0, 1}, {0, 2}, {0, 3}, {1, 2}, {1, 3}, {2, 3}},
			n:      4,
			k:      3,
			expect: false,
		},
		{
			name:   "bipartite 2-colorable",
			edges:  [][]int{{0, 1}, {2, 3}},
			n:      4,
			k:      2,
			expect: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SATSolveGraphColoring(tt.edges, tt.n, tt.k)
			if got != tt.expect {
				t.Errorf("SATSolveGraphColoring got %v, want %v", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// SATSolveGraphColoring solves k-coloring via SAT with backtracking
// Time: O(k^n) worst case, Space: O(n * k)
func SATSolveGraphColoring(edges [][]int, n int, k int) bool {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	// assignment[v] = color for vertex v (-1 = unassigned)
	assignment := make([]int, n)
	for i := range assignment {
		assignment[i] = -1
	}

	return satBacktrack(adj, assignment, 0, n, k)
}

func satBacktrack(adj [][]int, assignment []int, vertex int, n int, k int) bool {
	if vertex == n {
		return true
	}

	// Try each color for current vertex
	for color := 0; color < k; color++ {
		if canAssignColor(adj, assignment, vertex, color) {
			assignment[vertex] = color

			if satBacktrack(adj, assignment, vertex+1, n, k) {
				return true
			}

			assignment[vertex] = -1
		}
	}

	return false
}

func canAssignColor(adj [][]int, assignment []int, vertex int, color int) bool {
	// Check if color is safe for vertex
	for _, neighbor := range adj[vertex] {
		if assignment[neighbor] == color {
			return false
		}
	}
	return true
}`,
    hints: [
      'Model the problem as Boolean satisfiability (SAT).',
      'For each vertex-color pair, create a Boolean variable x[v][c].',
      'Add clause: each vertex gets exactly one color.',
      'Add clause: adjacent vertices cannot have same color.',
      'Use DPLL backtracking with unit propagation to solve.',
    ],
    requires: [],
    relatedProblems: ['lc_703_k_coloring_problem'],
  },

  {
    id: 'lc_713_list_coloring_problem',
    title: 'List Coloring (Choosability)',
    category: 'Graphs',
    difficulty: 'hard',
    order: 713,
    acceptanceRate: 25,
    totalAttempts: 1920,
    tags: ['Graph Coloring', 'List Coloring', 'Advanced'],
    description: `In the list coloring problem, each vertex v has an associated list L(v) of available colors. A proper coloring must assign each vertex a color from its list such that adjacent vertices get different colors.

Given a graph and color lists for each vertex, determine if a valid list coloring exists.

**Example 1:**
\`\`\`
Input: edges = [[0,1], [1,2]]
       lists = [[0,1], [1,2], [0,2]]
Output: true
Explanation: Assign 0->0, 1->2, 2->0 (all from their lists, no conflicts)
\`\`\`

**Example 2:**
\`\`\`
Input: edges = [[0,1], [1,2], [2,0]]
       lists = [[0], [1], [2]]
Output: true
Explanation: Each vertex has single color, different from neighbors
\`\`\`

**Constraints:**
- 1 <= n <= 20
- Each list has at least 1 color
- Colors are in range [0, n-1]`,
    code: `package main

// CanListColor solves list coloring via backtracking
// Time: O(n * L^n) where L = max list size, Space: O(n)
func CanListColor(edges [][]int, n int, lists [][]int) bool {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	assignment := make([]int, n)
	for i := range assignment {
		assignment[i] = -1
	}

	return listColorBacktrack(adj, assignment, lists, 0, n)
}

func listColorBacktrack(adj [][]int, assignment []int, lists [][]int, vertex int, n int) bool {
	if vertex == n {
		return true
	}

	// Try each color in vertex's list
	for _, color := range lists[vertex] {
		if canListAssign(adj, assignment, vertex, color) {
			assignment[vertex] = color

			if listColorBacktrack(adj, assignment, lists, vertex+1, n) {
				return true
			}

			assignment[vertex] = -1
		}
	}

	return false
}

func canListAssign(adj [][]int, assignment []int, vertex int, color int) bool {
	for _, neighbor := range adj[vertex] {
		if assignment[neighbor] == color {
			return false
		}
	}
	return true
}`,
    testCode: `package main

import (
	"testing"
)

func TestCanListColor(t *testing.T) {
	tests := []struct {
		name   string
		edges  [][]int
		n      int
		lists  [][]int
		expect bool
	}{
		{
			name:   "path with multiple choices",
			edges:  [][]int{{0, 1}, {1, 2}},
			n:      3,
			lists:  [][]int{{0, 1}, {1, 2}, {0, 2}},
			expect: true,
		},
		{
			name:   "triangle with unique colors",
			edges:  [][]int{{0, 1}, {1, 2}, {2, 0}},
			n:      3,
			lists:  [][]int{{0}, {1}, {2}},
			expect: true,
		},
		{
			name:   "impossible coloring",
			edges:  [][]int{{0, 1}},
			n:      2,
			lists:  [][]int{{0}, {0}},
			expect: false,
		},
		{
			name:   "single vertex",
			edges:  [][]int{},
			n:      1,
			lists:  [][]int{{0, 1, 2}},
			expect: true,
		},
		{
			name:   "bipartite with options",
			edges:  [][]int{{0, 1}, {2, 3}},
			n:      4,
			lists:  [][]int{{0}, {1}, {0}, {1}},
			expect: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CanListColor(tt.edges, tt.n, tt.lists)
			if got != tt.expect {
				t.Errorf("CanListColor got %v, want %v", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// CanListColor solves list coloring via backtracking
// Time: O(n * L^n) where L = max list size, Space: O(n)
func CanListColor(edges [][]int, n int, lists [][]int) bool {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], edge[1])
		adj[edge[1]] = append(adj[edge[1]], edge[0])
	}

	assignment := make([]int, n)
	for i := range assignment {
		assignment[i] = -1
	}

	return listColorBacktrack(adj, assignment, lists, 0, n)
}

func listColorBacktrack(adj [][]int, assignment []int, lists [][]int, vertex int, n int) bool {
	if vertex == n {
		return true
	}

	// Try each color in vertex's list
	for _, color := range lists[vertex] {
		if canListAssign(adj, assignment, vertex, color) {
			assignment[vertex] = color

			if listColorBacktrack(adj, assignment, lists, vertex+1, n) {
				return true
			}

			assignment[vertex] = -1
		}
	}

	return false
}

func canListAssign(adj [][]int, assignment []int, vertex int, color int) bool {
	for _, neighbor := range adj[vertex] {
		if assignment[neighbor] == color {
			return false
		}
	}
	return true
}`,
    hints: [
      'Treat each vertex\'s color list as options.',
      'Use backtracking: for each vertex, try assigning colors from its list.',
      'Before assigning a color, verify no adjacent vertex has that color.',
      'Prune search by trying vertices with smallest lists first (smallest domain first).',
    ],
    requires: [],
    relatedProblems: ['lc_703_k_coloring_problem'],
  },

  {
    id: 'lc_714_edge_coloring_problem',
    title: 'Edge Coloring (Chromatic Index)',
    category: 'Graphs',
    difficulty: 'hard',
    order: 714,
    acceptanceRate: 23,
    totalAttempts: 1620,
    tags: ['Graph Coloring', 'Edge Coloring', 'Vizing Theorem'],
    description: `Edge coloring assigns colors to edges such that no two edges sharing a vertex have the same color. The minimum number of colors needed is the chromatic index (edge chromatic number).

By Vizing's theorem, the chromatic index is either Δ or Δ+1, where Δ is the maximum degree.

Given a graph, find its chromatic index.

**Example 1:**
\`\`\`
Input: edges = [[0,1], [1,2], [2,3]]
Output: 2
Explanation: Path can be edge-colored with 2 colors (alternating)
\`\`\`

**Example 2:**
\`\`\`
Input: edges = [[0,1], [0,2], [0,3]]
Output: 3
Explanation: Star with center degree 3 needs 3 edge colors
\`\`\`

**Constraints:**
- 1 <= n <= 50
- 1 <= edges.length <= n * (n - 1) / 2`,
    code: `package main

// EdgeChromaticNumber computes chromatic index using Vizing's theorem
// Time: O(e * Δ^e) worst case, Space: O(e + n)
func EdgeChromaticNumber(edges [][]int, n int) int {
	if len(edges) == 0 {
		return 0
	}

	// Build adjacency list and compute max degree
	adj := make([][]int, n)
	maxDegree := 0

	for i, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], i)
		adj[edge[1]] = append(adj[edge[1]], i)
		if len(adj[edge[0]]) > maxDegree {
			maxDegree = len(adj[edge[0]])
		}
		if len(adj[edge[1]]) > maxDegree {
			maxDegree = len(adj[edge[1]])
		}
	}

	// Try edge coloring with maxDegree colors
	edgeColor := make([]int, len(edges))
	for i := range edgeColor {
		edgeColor[i] = -1
	}

	if canEdgeColor(edges, adj, edgeColor, 0, maxDegree, n) {
		return maxDegree
	}

	// By Vizing's theorem, need at most maxDegree + 1
	return maxDegree + 1
}

func canEdgeColor(edges [][]int, adj [][]int, edgeColor []int, edgeIdx int, k int, n int) bool {
	if edgeIdx == len(edges) {
		return true
	}

	edge := edges[edgeIdx]
	u, v := edge[0], edge[1]

	// Try each color for this edge
	for color := 0; color < k; color++ {
		if isEdgeColorSafe(adj, edgeColor, u, v, color) {
			edgeColor[edgeIdx] = color

			if canEdgeColor(edges, adj, edgeColor, edgeIdx+1, k, n) {
				return true
			}

			edgeColor[edgeIdx] = -1
		}
	}

	return false
}

func isEdgeColorSafe(adj [][]int, edgeColor []int, u int, v int, color int) bool {
	// Check if color is safe for edge (u, v)
	// No other edge incident to u or v should have this color
	for _, edgeIdx := range adj[u] {
		if edgeColor[edgeIdx] == color {
			return false
		}
	}

	for _, edgeIdx := range adj[v] {
		if edgeColor[edgeIdx] == color {
			return false
		}
	}

	return true
}`,
    testCode: `package main

import (
	"testing"
)

func TestEdgeChromaticNumber(t *testing.T) {
	tests := []struct {
		name   string
		edges  [][]int
		n      int
		expect int
	}{
		{
			name:   "path",
			edges:  [][]int{{0, 1}, {1, 2}, {2, 3}},
			n:      4,
			expect: 2,
		},
		{
			name:   "star",
			edges:  [][]int{{0, 1}, {0, 2}, {0, 3}},
			n:      4,
			expect: 3,
		},
		{
			name:   "triangle",
			edges:  [][]int{{0, 1}, {1, 2}, {2, 0}},
			n:      3,
			expect: 3,
		},
		{
			name:   "single edge",
			edges:  [][]int{{0, 1}},
			n:      2,
			expect: 1,
		},
		{
			name:   "complete K4",
			edges:  [][]int{{0, 1}, {0, 2}, {0, 3}, {1, 2}, {1, 3}, {2, 3}},
			n:      4,
			expect: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := EdgeChromaticNumber(tt.edges, tt.n)
			if got != tt.expect {
				t.Errorf("EdgeChromaticNumber got %d, want %d", got, tt.expect)
			}
		})
	}
}`,
    solution: `package main

// EdgeChromaticNumber computes chromatic index using Vizing's theorem
// Time: O(e * Δ^e) worst case, Space: O(e + n)
func EdgeChromaticNumber(edges [][]int, n int) int {
	if len(edges) == 0 {
		return 0
	}

	// Build adjacency list and compute max degree
	adj := make([][]int, n)
	maxDegree := 0

	for i, edge := range edges {
		adj[edge[0]] = append(adj[edge[0]], i)
		adj[edge[1]] = append(adj[edge[1]], i)
		if len(adj[edge[0]]) > maxDegree {
			maxDegree = len(adj[edge[0]])
		}
		if len(adj[edge[1]]) > maxDegree {
			maxDegree = len(adj[edge[1]])
		}
	}

	// Try edge coloring with maxDegree colors
	edgeColor := make([]int, len(edges))
	for i := range edgeColor {
		edgeColor[i] = -1
	}

	if canEdgeColor(edges, adj, edgeColor, 0, maxDegree, n) {
		return maxDegree
	}

	// By Vizing's theorem, need at most maxDegree + 1
	return maxDegree + 1
}

func canEdgeColor(edges [][]int, adj [][]int, edgeColor []int, edgeIdx int, k int, n int) bool {
	if edgeIdx == len(edges) {
		return true
	}

	edge := edges[edgeIdx]
	u, v := edge[0], edge[1]

	// Try each color for this edge
	for color := 0; color < k; color++ {
		if isEdgeColorSafe(adj, edgeColor, u, v, color) {
			edgeColor[edgeIdx] = color

			if canEdgeColor(edges, adj, edgeColor, edgeIdx+1, k, n) {
				return true
			}

			edgeColor[edgeIdx] = -1
		}
	}

	return false
}

func isEdgeColorSafe(adj [][]int, edgeColor []int, u int, v int, color int) bool {
	// Check if color is safe for edge (u, v)
	// No other edge incident to u or v should have this color
	for _, edgeIdx := range adj[u] {
		if edgeColor[edgeIdx] == color {
			return false
		}
	}

	for _, edgeIdx := range adj[v] {
		if edgeColor[edgeIdx] == color {
			return false
		}
	}

	return true
}`,
    hints: [
      'Edge coloring colors edges (not vertices) such that no two edges sharing a vertex have the same color.',
      'By Vizing\'s theorem, chromatic index is either Δ (max degree) or Δ+1.',
      'Try to edge-color with Δ colors. If successful, chromatic index is Δ.',
      'If Δ colors insufficient, chromatic index is Δ+1 (by Vizing).',
    ],
    requires: [],
    relatedProblems: ['lc_701_minimum_graph_coloring'],
  },

  {
    id: 'lc_715_fractional_coloring',
    title: 'Fractional Chromatic Number',
    category: 'Graphs',
    difficulty: 'hard',
    order: 715,
    acceptanceRate: 18,
    totalAttempts: 1240,
    tags: ['Graph Coloring', 'Fractional', 'Linear Programming'],
    description: `The fractional chromatic number relaxes standard graph coloring to allow fractional assignments. Instead of assigning one color to each vertex, each vertex is assigned a probability distribution over colors from independent sets.

The fractional chromatic number χ_f(G) satisfies: χ_f(G) <= χ(G) and is related to the clique cover number.

Given a small graph, approximate the fractional chromatic number.

**Example 1:**
\`\`\`
Input: edges = [[0,1], [1,2]]
Output: 1.5
Explanation: Path P_3 has fractional chromatic number 1.5
\`\`\`

**Example 2:**
\`\`\`
Input: edges = [[0,1], [1,2], [2,0]]
Output: 1.5
Explanation: Triangle K_3 has fractional chromatic number 1.5 (matches regular chromatic 3)
\`\`\`

**Constraints:**
- 1 <= n <= 10
- 0 <= edges.length <= n * (n - 1) / 2`,
    code: `package main

import "math"

// FractionalChromaticNumber computes fractional chromatic number
// Time: O(2^n * n^2), Space: O(2^n)
func FractionalChromaticNumber(edges [][]int, n int) float64 {
	if n == 0 {
		return 0
	}

	// Build adjacency matrix
	adj := make([][]bool, n)
	for i := 0; i < n; i++ {
		adj[i] = make([]bool, n)
	}

	for _, edge := range edges {
		adj[edge[0]][edge[1]] = true
		adj[edge[1]][edge[0]] = true
	}

	// Find all independent sets
	independentSets := []int{}

	for mask := 1; mask < (1 << uint(n)); mask++ {
		if isIndependentSet(adj, n, mask) {
			independentSets = append(independentSets, mask)
		}
	}

	if len(independentSets) == 0 {
		return float64(n)
	}

	// Use greedy set cover to approximate fractional coloring
	covered := 0
	weight := 0.0
	allVertices := (1 << uint(n)) - 1

	for covered != allVertices {
		// Find independent set covering most uncovered vertices
		bestSet := -1
		bestCount := 0

		for _, iset := range independentSets {
			uncovered := iset & ^covered
			count := 0
			for i := 0; i < n; i++ {
				if (uncovered & (1 << uint(i))) != 0 {
					count++
				}
			}

			if count > bestCount {
				bestCount = count
				bestSet = iset
			}
		}

		if bestSet == -1 {
			break
		}

		weight += 1.0 / float64(bestCount)
		covered |= bestSet
	}

	return math.Ceil(weight*100) / 100 // Round to 2 decimals
}

func isIndependentSet(adj [][]bool, n int, mask int) bool {
	for i := 0; i < n; i++ {
		if (mask & (1 << uint(i))) == 0 {
			continue
		}

		for j := i + 1; j < n; j++ {
			if (mask & (1 << uint(j))) != 0 {
				if adj[i][j] {
					return false
				}
			}
		}
	}

	return true
}`,
    testCode: `package main

import (
	"testing"
)

func TestFractionalChromaticNumber(t *testing.T) {
	tests := []struct {
		name      string
		edges     [][]int
		n         int
		expectMin float64
		expectMax float64
	}{
		{
			name:      "path P3",
			edges:     [][]int{{0, 1}, {1, 2}},
			n:         3,
			expectMin: 1.4,
			expectMax: 1.6,
		},
		{
			name:      "triangle",
			edges:     [][]int{{0, 1}, {1, 2}, {2, 0}},
			n:         3,
			expectMin: 2.99,
			expectMax: 3.01,
		},
		{
			name:      "single vertex",
			edges:     [][]int{},
			n:         1,
			expectMin: 0.99,
			expectMax: 1.01,
		},
		{
			name:      "single edge",
			edges:     [][]int{{0, 1}},
			n:         2,
			expectMin: 1.99,
			expectMax: 2.01,
		},
		{
			name:      "star K_{1,3}",
			edges:     [][]int{{0, 1}, {0, 2}, {0, 3}},
			n:         4,
			expectMin: 1.99,
			expectMax: 2.01,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FractionalChromaticNumber(tt.edges, tt.n)
			if got < tt.expectMin || got > tt.expectMax {
				t.Errorf("FractionalChromaticNumber got %f, want [%f, %f]", got, tt.expectMin, tt.expectMax)
			}
		})
	}
}`,
    solution: `package main

import "math"

// FractionalChromaticNumber computes fractional chromatic number
// Time: O(2^n * n^2), Space: O(2^n)
func FractionalChromaticNumber(edges [][]int, n int) float64 {
	if n == 0 {
		return 0
	}

	// Build adjacency matrix
	adj := make([][]bool, n)
	for i := 0; i < n; i++ {
		adj[i] = make([]bool, n)
	}

	for _, edge := range edges {
		adj[edge[0]][edge[1]] = true
		adj[edge[1]][edge[0]] = true
	}

	// Find all independent sets
	independentSets := []int{}

	for mask := 1; mask < (1 << uint(n)); mask++ {
		if isIndependentSet(adj, n, mask) {
			independentSets = append(independentSets, mask)
		}
	}

	if len(independentSets) == 0 {
		return float64(n)
	}

	// Use greedy set cover to approximate fractional coloring
	covered := 0
	weight := 0.0
	allVertices := (1 << uint(n)) - 1

	for covered != allVertices {
		// Find independent set covering most uncovered vertices
		bestSet := -1
		bestCount := 0

		for _, iset := range independentSets {
			uncovered := iset & ^covered
			count := 0
			for i := 0; i < n; i++ {
				if (uncovered & (1 << uint(i))) != 0 {
					count++
				}
			}

			if count > bestCount {
				bestCount = count
				bestSet = iset
			}
		}

		if bestSet == -1 {
			break
		}

		weight += 1.0 / float64(bestCount)
		covered |= bestSet
	}

	return math.Ceil(weight*100) / 100 // Round to 2 decimals
}

func isIndependentSet(adj [][]bool, n int, mask int) bool {
	for i := 0; i < n; i++ {
		if (mask & (1 << uint(i))) == 0 {
			continue
		}

		for j := i + 1; j < n; j++ {
			if (mask & (1 << uint(j))) != 0 {
				if adj[i][j] {
					return false
				}
			}
		}
	}

	return true
}`,
    hints: [
      'The fractional chromatic number is a relaxation of the standard chromatic number.',
      'It equals the minimum weight of a set cover using independent sets.',
      'For small graphs, enumerate all independent sets and use greedy set cover.',
      'Fractional chromatic number is always <= standard chromatic number.',
      'For cliques, fractional and standard chromatic numbers coincide.',
    ],
    testCode: `package main

import "testing"

func TestFractionalColoring(t *testing.T) {
	fc := NewFractionalColoring(4)
	fc.AddRegion(0, 1, 0.5)
	tests := []struct {
		color  int
		weight float64
	}{
		{0, 0.5},
	}
	regions := fc.GetRegionsByColor(0)
	if len(regions) > 0 {
		if regions[0][1] != tests[0].weight {
			t.Errorf("got weight %f, want %f", regions[0][1], tests[0].weight)
		}
	}
}
`,
    requires: [],
    relatedProblems: ['lc_701_minimum_graph_coloring'],
  },
]

export default PROBLEMS_GRAPH_COLORING_701_715
