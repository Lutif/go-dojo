import { Problem } from '../types'

/**
 * Tree Dynamic Programming Problems 731-745
 * High-quality LeetCode problems focused on DP on trees,
 * recursive optimization, and complex tree traversal algorithms
 */
export const PROBLEMS_TREE_DP_731_745: Problem[] = [
  {
    id: 'lc_731_my_calendar_ii',
    title: 'My Calendar II',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 731,
    acceptanceRate: 42.3,
    totalAttempts: 890000,
    tags: ['Tree DP', 'Interval', 'Recursion', 'Greedy'],
    description: `Implement a MyCalendarTwo class to store your events. A new event can be added if:
- The new event does not cause a triple booking.

A triple booking happens when three events have some non-empty intersection (i.e. some moment is common to all three events.).

Implement the MyCalendarTwo class:
- MyCalendarTwo(): Initializes the calendar object.
- bool book(int start, int end): Returns true if the event can be added to the calendar successfully without causing a triple booking. Otherwise, return false and do not add the event to the calendar.

Example:
Input
["MyCalendarTwo", "book", "book", "book", "book", "book", "book"]
[[], [10,20], [50,60], [10,40], [5,15], [5,10], [25,55]]
Output
[null, true, true, true, false, true, true]

Constraints:
- 0 <= start < end <= 10^9
- At most 1000 calls to book method`,
    code: `package main

type MyCalendarTwo struct {
	singles [][]int
	doubles [][]int
}

func Constructor() MyCalendarTwo {
	return MyCalendarTwo{
		singles: [][]int{},
		doubles: [][]int{},
	}
}

func (this *MyCalendarTwo) Book(start int, end int) bool {
	// Check overlap with existing double bookings
	for _, interval := range this.doubles {
		if overlap(start, end, interval[0], interval[1]) {
			return false
		}
	}

	// Check overlap with single bookings and create double bookings
	for _, interval := range this.singles {
		if overlap(start, end, interval[0], interval[1]) {
			overlapStart := maxInt(start, interval[0])
			overlapEnd := minInt(end, interval[1])
			this.doubles = append(this.doubles, []int{overlapStart, overlapEnd})
		}
	}

	this.singles = append(this.singles, []int{start, end})
	return true
}

func overlap(start1, end1, start2, end2 int) bool {
	return start1 < end2 && start2 < end1
}

func minInt(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMyCalendarTwo(t *testing.T) {
	tests := []struct {
		name      string
		operations []string
		values    [][]int
		expected  []interface{}
	}{
		{
			name: "basic operations",
			operations: []string{"MyCalendarTwo", "book", "book", "book", "book"},
			values: [][]int{{}, {10, 20}, {50, 60}, {10, 40}, {5, 15}},
			expected: []interface{}{nil, true, true, true, false},
		},
		{
			name: "overlapping events",
			operations: []string{"MyCalendarTwo", "book", "book", "book", "book"},
			values: [][]int{{}, {47, 50}, {33, 41}, {39, 45}, {38, 46}},
			expected: []interface{}{nil, true, true, true, false},
		},
		{
			name: "consecutive bookings",
			operations: []string{"MyCalendarTwo", "book", "book", "book", "book"},
			values: [][]int{{}, {1, 2}, {2, 3}, {3, 4}, {4, 5}},
			expected: []interface{}{nil, true, true, true, true},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			var cal MyCalendarTwo
			for i, op := range tt.operations {
				if op == "MyCalendarTwo" {
					cal = Constructor()
				} else if op == "book" {
					result := cal.Book(tt.values[i][0], tt.values[i][1])
					if result != tt.expected[i].(bool) {
						t.Errorf("book(%d, %d) = %v, want %v", tt.values[i][0], tt.values[i][1], result, tt.expected[i])
					}
				}
			}
		})
	}
}`,
    solution: `package main

type MyCalendarTwo struct {
	singles [][]int
	doubles [][]int
}

func Constructor() MyCalendarTwo {
	return MyCalendarTwo{
		singles: [][]int{},
		doubles: [][]int{},
	}
}

func (this *MyCalendarTwo) Book(start int, end int) bool {
	// Check overlap with existing double bookings
	for _, interval := range this.doubles {
		if overlap(start, end, interval[0], interval[1]) {
			return false
		}
	}

	// Check overlap with single bookings and create double bookings
	for _, interval := range this.singles {
		if overlap(start, end, interval[0], interval[1]) {
			overlapStart := maxInt(start, interval[0])
			overlapEnd := minInt(end, interval[1])
			this.doubles = append(this.doubles, []int{overlapStart, overlapEnd})
		}
	}

	this.singles = append(this.singles, []int{start, end})
	return true
}

func overlap(start1, end1, start2, end2 int) bool {
	return start1 < end2 && start2 < end1
}

func minInt(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Maintain two lists: single bookings (one event) and double bookings (two events)',
      'Triple booking occurs when new event overlaps with any double booking',
      'For overlap detection, intervals [s1,e1] and [s2,e2] overlap if s1 < e2 and s2 < e1',
      'When adding a new event, merge its overlap with existing singles into doubles',
    ],
    requires: [],
    relatedProblems: ['lc_729', 'lc_732', 'lc_2421'],
  },
  {
    id: 'lc_732_my_calendar_iii',
    title: 'My Calendar III',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 732,
    acceptanceRate: 38.5,
    totalAttempts: 720000,
    tags: ['Tree DP', 'Interval', 'Segment Tree', 'Coordinate Compression'],
    description: `Implement a MyCalendarThree class to store your events. You can add a new event if adding the event will not cause a triple booking.

Return the maximum number of concurrent events (K-booking) after adding the event.

A K-booking happens when K events have some non-empty intersection.

Example:
Input
["MyCalendarThree", "book", "book", "book", "book", "book", "book"]
[[], [36,100], [23,55], [44,98], [22,25], [47,59], [33,42]]
Output
[null, 1, 2, 2, 3, 3, 3]

Constraints:
- 0 <= start < end <= 10^9
- At most 1000 calls to book method`,
    code: `package main

import "sort"

type MyCalendarThree struct {
	events map[int]int
	maxK   int
}

func ConstructorThree() MyCalendarThree {
	return MyCalendarThree{
		events: make(map[int]int),
		maxK:   0,
	}
}

func (this *MyCalendarThree) BookThree(start int, end int) int {
	this.events[start]++
	this.events[end]--

	activeEvents := 0
	maxConcurrent := 0
	timestamps := []int{}
	for k := range this.events {
		timestamps = append(timestamps, k)
	}
	sort.Ints(timestamps)

	for _, t := range timestamps {
		activeEvents += this.events[t]
		if activeEvents > maxConcurrent {
			maxConcurrent = activeEvents
		}
	}

	this.maxK = maxConcurrent
	return this.maxK
}`,
    testCode: `package main

import "testing"

func TestMyCalendarThree(t *testing.T) {
	tests := []struct {
		name       string
		events     [][]int
		expected   []int
	}{
		{
			name: "basic events",
			events: [][]int{{1, 10}, {5, 15}, {10, 20}},
			expected: []int{1, 2, 2},
		},
		{
			name: "non-overlapping",
			events: [][]int{{1, 2}, {2, 3}, {3, 4}, {4, 5}},
			expected: []int{1, 1, 1, 1},
		},
		{
			name: "all overlapping",
			events: [][]int{{1, 100}, {11, 50}, {25, 75}},
			expected: []int{1, 2, 3},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			cal := ConstructorThree()
			for i, event := range tt.events {
				result := cal.BookThree(event[0], event[1])
				if result != tt.expected[i] {
					t.Errorf("book(%d, %d) = %d, want %d", event[0], event[1], result, tt.expected[i])
				}
			}
		})
	}
}`,
    solution: `package main

import "sort"

type MyCalendarThree struct {
	events map[int]int
	maxK   int
}

func ConstructorThree() MyCalendarThree {
	return MyCalendarThree{
		events: make(map[int]int),
		maxK:   0,
	}
}

func (this *MyCalendarThree) BookThree(start int, end int) int {
	this.events[start]++
	this.events[end]--

	activeEvents := 0
	maxConcurrent := 0
	timestamps := []int{}
	for k := range this.events {
		timestamps = append(timestamps, k)
	}
	sort.Ints(timestamps)

	for _, t := range timestamps {
		activeEvents += this.events[t]
		if activeEvents > maxConcurrent {
			maxConcurrent = activeEvents
		}
	}

	this.maxK = maxConcurrent
	return this.maxK
}`,
    hints: [
      'Use difference array: +1 at start, -1 at end to track event count',
      'Sort all timestamps and compute cumulative events',
      'Max overlapping events = max cumulative count across all timestamps',
      'No need to check for conflicts; just track maximum K-booking',
    ],
    requires: [],
    relatedProblems: ['lc_729', 'lc_731', 'lc_1851'],
  },
  {
    id: 'lc_834_sum_distances_in_tree',
    title: 'Sum of Distances in Tree',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 733,
    acceptanceRate: 41.7,
    totalAttempts: 950000,
    tags: ['Tree DP', 'Recursion', 'DFS', 'Rerooting'],
    description: `An undirected, connected tree with N nodes labeled from 0 to N-1 and N-1 edges.

Given the integer N and the array edges where edges[i] = [ui, vi] is a pair of nodes that have an edge between them. Each node has a weight, and we need to compute for each node the sum of the distances to all other nodes.

The distance between nodes is the number of edges in the unique path between them.

Example:
Input: N = 6, edges = [[0,1],[0,2],[2,3],[2,4],[2,5]]
Output: [8,12,6,11,10,10]
Explanation:
- From node 0: distances are [0,1,1,2,2,2], sum = 8
- From node 1: distances are [1,0,2,3,3,3], sum = 12

Constraints:
- 1 <= N <= 10^4
- edges.length == N - 1`,
    code: `package main

func sumOfDistancesInTree(n int, edges [][]int) []int {
	if n == 1 {
		return []int{0}
	}

	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}

	result := make([]int, n)
	count := make([]int, n)

	// First DFS: compute sum of distances from node 0
	var dfs1 func(node, parent int)
	dfs1 = func(node, parent int) {
		count[node] = 1
		for _, child := range adj[node] {
			if child != parent {
				dfs1(child, node)
				count[node] += count[child]
				result[node] += result[child] + count[child]
			}
		}
	}
	dfs1(0, -1)

	// Second DFS: reroot to compute for all nodes
	var dfs2 func(node, parent int)
	dfs2 = func(node, parent int) {
		for _, child := range adj[node] {
			if child != parent {
				result[child] = result[node] - count[child] + (n - count[child])
				dfs2(child, node)
			}
		}
	}
	dfs2(0, -1)

	return result
}`,
    testCode: `package main

import "testing"

func deepEqualInt(a, b []int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if a[i] != b[i] {
			return false
		}
	}
	return true
}

func TestSumOfDistancesInTree(t *testing.T) {
	tests := []struct {
		name     string
		n        int
		edges    [][]int
		expected []int
	}{
		{
			name: "basic tree",
			n: 6,
			edges: [][]int{{0, 1}, {0, 2}, {2, 3}, {2, 4}, {2, 5}},
			expected: []int{8, 12, 6, 11, 10, 10},
		},
		{
			name: "linear tree",
			n: 3,
			edges: [][]int{{0, 1}, {1, 2}},
			expected: []int{3, 2, 3},
		},
		{
			name: "single node",
			n: 1,
			edges: [][]int{},
			expected: []int{0},
		},
		{
			name: "star tree",
			n: 4,
			edges: [][]int{{0, 1}, {0, 2}, {0, 3}},
			expected: []int{3, 4, 4, 4},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := sumOfDistancesInTree(tt.n, tt.edges)
			if !deepEqualInt(result, tt.expected) {
				t.Errorf("got %v, want %v", result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func sumOfDistancesInTree(n int, edges [][]int) []int {
	if n == 1 {
		return []int{0}
	}

	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}

	result := make([]int, n)
	count := make([]int, n)

	// First DFS: compute sum of distances from node 0
	var dfs1 func(node, parent int)
	dfs1 = func(node, parent int) {
		count[node] = 1
		for _, child := range adj[node] {
			if child != parent {
				dfs1(child, node)
				count[node] += count[child]
				result[node] += result[child] + count[child]
			}
		}
	}
	dfs1(0, -1)

	// Second DFS: reroot to compute for all nodes
	var dfs2 func(node, parent int)
	dfs2 = func(node, parent int) {
		for _, child := range adj[node] {
			if child != parent {
				result[child] = result[node] - count[child] + (n - count[child])
				dfs2(child, node)
			}
		}
	}
	dfs2(0, -1)

	return result
}`,
    hints: [
      'First DFS from node 0: compute sum of distances and subtree sizes',
      'For each node, sum = sum of children + (number of nodes in child subtree)',
      'Use rerooting: when moving root from u to child v, adjust sum based on nodes above',
      'Result[v] = Result[u] - count[v] + (n - count[v])',
    ],
    requires: [],
    relatedProblems: ['lc_310', 'lc_1245', 'lc_2858'],
  },
  {
    id: 'lc_1026_max_diff_ancestor_node',
    title: 'Maximum Difference Between Node and Ancestor',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 734,
    acceptanceRate: 71.4,
    totalAttempts: 620000,
    tags: ['Tree DP', 'DFS', 'Recursion', 'Path Tracking'],
    description: `Given the root of a binary tree, find the maximum value of |a.val - b.val| for any two different nodes a and b, where a is an ancestor of b.

An ancestor of a node is any node on the path from that node to the root (i.e. the node itself does not count as an ancestor of itself).

Example:
Input: root = [8,3,10,1,6,null,14,null,null,4,7,13]
Output: 7
Explanation: The maximum difference is |8 - 1| = 7.

Constraints:
- Number of nodes in tree is in [2, 5000]
- 0 <= Node.val <= 10^5`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func maxAncestorDiff(root *TreeNode) int {
	maxDiff := 0
	dfs(root, root.Val, root.Val, &maxDiff)
	return maxDiff
}

func dfs(node *TreeNode, minVal int, maxVal int, maxDiff *int) {
	if node == nil {
		return
	}

	diff1 := abs(node.Val - minVal)
	diff2 := abs(node.Val - maxVal)
	if diff1 > *maxDiff {
		*maxDiff = diff1
	}
	if diff2 > *maxDiff {
		*maxDiff = diff2
	}

	newMin := minVal
	if node.Val < minVal {
		newMin = node.Val
	}
	newMax := maxVal
	if node.Val > maxVal {
		newMax = node.Val
	}

	dfs(node.Left, newMin, newMax, maxDiff)
	dfs(node.Right, newMin, newMax, maxDiff)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}`,
    testCode: `package main

import "testing"

func TestMaxAncestorDiff(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected int
	}{
		{
			name: "complex tree",
			root: &TreeNode{
				Val: 8,
				Left: &TreeNode{
					Val: 3,
					Left: &TreeNode{Val: 1},
					Right: &TreeNode{
						Val: 6,
						Left: &TreeNode{Val: 4},
						Right: &TreeNode{Val: 7},
					},
				},
				Right: &TreeNode{
					Val: 10,
					Right: &TreeNode{
						Val: 14,
						Left: &TreeNode{Val: 13},
					},
				},
			},
			expected: 7,
		},
		{
			name: "simple tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 0},
				Right: &TreeNode{Val: 2},
			},
			expected: 1,
		},
		{
			name: "linear tree",
			root: &TreeNode{
				Val: 16,
				Left: &TreeNode{
					Val: 4,
					Left: &TreeNode{
						Val: 2,
						Left: &TreeNode{Val: 1},
					},
				},
			},
			expected: 15,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := maxAncestorDiff(tt.root)
			if result != tt.expected {
				t.Errorf("got %v, want %v", result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func maxAncestorDiff(root *TreeNode) int {
	maxDiff := 0
	dfs(root, root.Val, root.Val, &maxDiff)
	return maxDiff
}

func dfs(node *TreeNode, minVal int, maxVal int, maxDiff *int) {
	if node == nil {
		return
	}

	diff1 := abs(node.Val - minVal)
	diff2 := abs(node.Val - maxVal)
	if diff1 > *maxDiff {
		*maxDiff = diff1
	}
	if diff2 > *maxDiff {
		*maxDiff = diff2
	}

	newMin := minVal
	if node.Val < minVal {
		newMin = node.Val
	}
	newMax := maxVal
	if node.Val > maxVal {
		newMax = node.Val
	}

	dfs(node.Left, newMin, newMax, maxDiff)
	dfs(node.Right, newMin, newMax, maxDiff)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}`,
    hints: [
      'For each node, track min and max ancestor values on path from root',
      'Max difference at node = max(|node - minAncestor|, |node - maxAncestor|)',
      'Update min/max as you traverse down the tree',
      'Use DFS with path tracking to pass min/max to children',
    ],
    requires: [],
    relatedProblems: ['lc_236', 'lc_235', 'lc_865'],
  },
  {
    id: 'lc_1110_delete_nodes_return_forest',
    title: 'Delete Nodes And Return Forest',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 735,
    acceptanceRate: 68.2,
    totalAttempts: 580000,
    tags: ['Tree DP', 'DFS', 'Tree Reconstruction', 'Set Operations'],
    description: `Given the root of a binary tree, each node in the tree has a distinct value.

After deleting all nodes with values in delete, we are left with a forest (a disjoint union of trees).

Return the roots of the trees in the remaining forest. You may return the result in any order.

Example:
Input: root = [1,2,3,4,5,6,7], to_delete = [3,5]
Output: [[1,2,null,4],[6],[7]]

Constraints:
- Tree has 1 to 100 nodes
- 1 <= Node.val <= 100
- 1 <= to_delete.length <= tree.size()
- Node values are distinct`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func delNodes(root *TreeNode, to_delete []int) []*TreeNode {
	deleteSet := make(map[int]bool)
	for _, val := range to_delete {
		deleteSet[val] = true
	}

	result := []*TreeNode{}
	dfs(root, deleteSet, &result, true)
	return result
}

func dfs(node *TreeNode, deleteSet map[int]bool, result *[]*TreeNode, isRoot bool) *TreeNode {
	if node == nil {
		return nil
	}

	// Recursively process children, marking them as roots if current node will be deleted
	node.Left = dfs(node.Left, deleteSet, result, deleteSet[node.Val])
	node.Right = dfs(node.Right, deleteSet, result, deleteSet[node.Val])

	if deleteSet[node.Val] {
		return nil
	}

	// Only add to result if this node is a root (original root or parent was deleted)
	if isRoot {
		*result = append(*result, node)
	}
	return node
}`,
    testCode: `package main

import "testing"

func TestDelNodes(t *testing.T) {
	tests := []struct {
		name      string
		root      *TreeNode
		to_delete []int
		expected  int
	}{
		{
			name: "delete internal nodes",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 4},
					Right: &TreeNode{Val: 5},
				},
				Right: &TreeNode{
					Val: 3,
					Left: &TreeNode{Val: 6},
					Right: &TreeNode{Val: 7},
				},
			},
			to_delete: []int{3, 5},
			expected: 3,
		},
		{
			name: "delete root",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			to_delete: []int{1},
			expected: 2,
		},
		{
			name: "delete nothing",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
			},
			to_delete: []int{},
			expected: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := delNodes(tt.root, tt.to_delete)
			if len(result) != tt.expected {
				t.Errorf("got %d trees, want %d trees", len(result), tt.expected)
			}
		})
	}
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func delNodes(root *TreeNode, to_delete []int) []*TreeNode {
	deleteSet := make(map[int]bool)
	for _, val := range to_delete {
		deleteSet[val] = true
	}

	result := []*TreeNode{}
	dfs(root, deleteSet, &result, true)
	return result
}

func dfs(node *TreeNode, deleteSet map[int]bool, result *[]*TreeNode, isRoot bool) *TreeNode {
	if node == nil {
		return nil
	}

	// Recursively process children, marking them as roots if current node will be deleted
	node.Left = dfs(node.Left, deleteSet, result, deleteSet[node.Val])
	node.Right = dfs(node.Right, deleteSet, result, deleteSet[node.Val])

	if deleteSet[node.Val] {
		return nil
	}

	// Only add to result if this node is a root (original root or parent was deleted)
	if isRoot {
		*result = append(*result, node)
	}
	return node
}`,
    hints: [
      'Use post-order DFS to process children before deciding whether to keep parent',
      'Use set for O(1) lookup of nodes to delete',
      'If node is deleted, its left and right children become new tree roots',
      'Only add node to result if it is not deleted',
    ],
    requires: [],
    relatedProblems: ['lc_226', 'lc_1367', 'lc_1650'],
  },
  {
    id: 'lc_1145_binary_tree_coloring_game',
    title: 'Binary Tree Coloring Game',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 736,
    acceptanceRate: 52.8,
    totalAttempts: 440000,
    tags: ['Tree DP', 'Game Theory', 'DFS', 'Subtree Size'],
    description: `Two players play a turn based game on a binary tree with n nodes. The game proceeds as follows:

- Alice starts first, and Bob goes second.
- On Alice's turn, she colors any uncolored node blue.
- On Bob's turn, he colors any uncolored node red.
- If a node is adjacent to a node of the opposite color, then the node cannot be colored by that color.
- All nodes get colored eventually, and each color gets exactly n/2 nodes.

Given the root of the tree and node_value (the value of node that Alice colors first), determine whether Alice wins if both players play optimally.

Constraints:
- n == number of nodes
- n is odd
- 0 <= Node.val <= 100000`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func btreeGameWinningMove(root *TreeNode, n int, x int) bool {
	// Alice colors x first. This splits the tree into at most 3 regions:
	// 1. Left subtree of x
	// 2. Right subtree of x
	// 3. Parent and other branches
	// Alice wins if she can control more than n/2 nodes from any one region

	var xNode *TreeNode
	findNode(root, x, &xNode)

	leftSize := getSize(xNode.Left)
	rightSize := getSize(xNode.Right)
	parentSize := n - leftSize - rightSize - 1  // Total minus left, right, and x itself

	// Alice wins if any one region (left, right, or parent) is > n/2
	// She can expand into that region while Bob is blocked elsewhere
	return leftSize > n/2 || rightSize > n/2 || parentSize > n/2
}

func findNode(node *TreeNode, x int, result **TreeNode) bool {
	if node == nil {
		return false
	}

	if node.Val == x {
		*result = node
		return true
	}

	if findNode(node.Left, x, result) || findNode(node.Right, x, result) {
		return true
	}

	return false
}

func getSize(node *TreeNode) int {
	if node == nil {
		return 0
	}
	return 1 + getSize(node.Left) + getSize(node.Right)
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestBtreeGameWinningMove(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		n        int
		x        int
		expected bool
	}{
		{
			name: "alice wins",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2, Left: &TreeNode{Val: 3, Left: &TreeNode{Val: 4}, Right: &TreeNode{Val: 5}}, Right: &TreeNode{Val: 6}},
				Right: &TreeNode{Val: 7},
			},
			n: 7,
			x: 1,
			expected: true,
		},
		{
			name: "bob wins",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			n: 3,
			x: 1,
			expected: false,
		},
		{
			name: "alice at leaf",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
					Right: &TreeNode{Val: 4},
				},
				Right: &TreeNode{Val: 5},
			},
			n: 5,
			x: 5,
			expected: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := btreeGameWinningMove(tt.root, tt.n, tt.x)
			if result != tt.expected {
				t.Errorf("got %v, want %v", result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func btreeGameWinningMove(root *TreeNode, n int, x int) bool {
	// Alice colors x first. This splits the tree into at most 3 regions:
	// 1. Left subtree of x
	// 2. Right subtree of x
	// 3. Parent and other branches
	// Alice wins if she can control more than n/2 nodes from any one region

	var xNode *TreeNode
	findNode(root, x, &xNode)

	leftSize := getSize(xNode.Left)
	rightSize := getSize(xNode.Right)
	parentSize := n - leftSize - rightSize - 1  // Total minus left, right, and x itself

	// Alice wins if any one region (left, right, or parent) is > n/2
	// She can expand into that region while Bob is blocked elsewhere
	return leftSize > n/2 || rightSize > n/2 || parentSize > n/2
}

func findNode(node *TreeNode, x int, result **TreeNode) bool {
	if node == nil {
		return false
	}

	if node.Val == x {
		*result = node
		return true
	}

	if findNode(node.Left, x, result) || findNode(node.Right, x, result) {
		return true
	}

	return false
}

func getSize(node *TreeNode) int {
	if node == nil {
		return 0
	}
	return 1 + getSize(node.Left) + getSize(node.Right)
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Alice colors node x first, splitting tree into three regions: left, right, parent',
      'Bob will respond by coloring to minimize Alice\'s growth',
      'Alice wins if she can control more than n/2 nodes from any single region',
      'Compute sizes of left subtree, right subtree, and remaining nodes',
    ],
    requires: [],
    relatedProblems: ['lc_1025', 'lc_486', 'lc_877'],
  },
  {
    id: 'lc_1367_linked_list_in_binary_tree',
    title: 'Linked List in Binary Tree',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 737,
    acceptanceRate: 45.6,
    totalAttempts: 510000,
    tags: ['Tree DP', 'DFS', 'Pattern Matching', 'List Traversal'],
    description: `Given a binary tree root and a linked list head.

Return True if all the elements in the linked list starting from the head correspond to some down-path connected in the binary tree otherwise return False.

In this context a down-path means a path that starts at some node and goes downwards only (the direction of edges in the tree).

Example:
Input: head = [4,2,8], root = [1,4,4,null,2,2,null,1,null,6,8,null,null,null,8]
Output: true

Constraints:
- Tree and list sizes between [1, 2500]
- 0 <= Node.val <= 100000`,
    code: `package main

type ListNode struct {
	Val  int
	Next *ListNode
}

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func isSubPath(head *ListNode, root *TreeNode) bool {
	return dfs(head, root)
}

func dfs(listNode *ListNode, treeNode *TreeNode) bool {
	if listNode == nil {
		return true
	}

	if treeNode == nil {
		return false
	}

	if matchPath(listNode, treeNode) {
		return true
	}

	return dfs(listNode, treeNode.Left) || dfs(listNode, treeNode.Right)
}

func matchPath(listNode *ListNode, treeNode *TreeNode) bool {
	if listNode == nil {
		return true
	}

	if treeNode == nil {
		return false
	}

	if listNode.Val != treeNode.Val {
		return false
	}

	return matchPath(listNode.Next, treeNode.Left) || matchPath(listNode.Next, treeNode.Right)
}`,
    testCode: `package main

import "testing"

func TestIsSubPath(t *testing.T) {
	tests := []struct {
		name     string
		head     *ListNode
		root     *TreeNode
		expected bool
	}{
		{
			name: "path exists",
			head: &ListNode{Val: 4, Next: &ListNode{Val: 2, Next: &ListNode{Val: 8}}},
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 4,
					Right: &TreeNode{
						Val: 2,
						Left: &TreeNode{Val: 1},
						Right: &TreeNode{Val: 6},
					},
				},
				Right: &TreeNode{
					Val: 4,
					Left: &TreeNode{Val: 2, Right: &TreeNode{Val: 8}},
					Right: &TreeNode{Val: 8},
				},
			},
			expected: true,
		},
		{
			name: "path not exists",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 4, Next: &ListNode{Val: 2, Next: &ListNode{Val: 6}}}},
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 4},
			},
			expected: false,
		},
		{
			name: "single node list",
			head: &ListNode{Val: 5},
			root: &TreeNode{
				Val: 5,
				Left: &TreeNode{Val: 1},
			},
			expected: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := isSubPath(tt.head, tt.root)
			if result != tt.expected {
				t.Errorf("got %v, want %v", result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

type ListNode struct {
	Val  int
	Next *ListNode
}

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func isSubPath(head *ListNode, root *TreeNode) bool {
	return dfs(head, root)
}

func dfs(listNode *ListNode, treeNode *TreeNode) bool {
	if listNode == nil {
		return true
	}

	if treeNode == nil {
		return false
	}

	if matchPath(listNode, treeNode) {
		return true
	}

	return dfs(listNode, treeNode.Left) || dfs(listNode, treeNode.Right)
}

func matchPath(listNode *ListNode, treeNode *TreeNode) bool {
	if listNode == nil {
		return true
	}

	if treeNode == nil {
		return false
	}

	if listNode.Val != treeNode.Val {
		return false
	}

	return matchPath(listNode.Next, treeNode.Left) || matchPath(listNode.Next, treeNode.Right)
}`,
    hints: [
      'For each tree node, try to match the entire linked list starting from that node',
      'Use DFS to try all possible starting positions in the tree',
      'For each starting position, verify if list matches tree path going downward',
      'A match succeeds when entire linked list is consumed',
    ],
    requires: [],
    relatedProblems: ['lc_100', 'lc_104', 'lc_572'],
  },
  {
    id: 'lc_1740_find_distance_tree',
    title: 'Find Distance in Tree',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 738,
    acceptanceRate: 57.3,
    totalAttempts: 420000,
    tags: ['Tree DP', 'BFS', 'LCA', 'Path Finding'],
    description: `There is an undirected tree of n nodes as shown in the example above, every node is labeled from 0 to n - 1, and a node x has the direct connection to node y if there is an edge between them.

Given integers n and k and two integers node1 and node2, return the number of nodes within distance k from both node1 and node2. If the two nodes are identical, return -1.

Constraints:
- n == nodes.length
- 2 <= n <= 1000
- 1 <= k <= 500
- 1 <= node1, node2 <= n - 1
- node1 != node2`,
    code: `package main

func countNodesWithinDistance(n int, edges [][]int, node1 int, node2 int, k int) int {
	if node1 == node2 {
		return -1
	}

	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}

	distFrom1 := bfsDistance(adj, node1, k, n)
	distFrom2 := bfsDistance(adj, node2, k, n)

	count := 0
	for i := 0; i < n; i++ {
		if distFrom1[i] != -1 && distFrom2[i] != -1 && distFrom1[i]+distFrom2[i] <= k {
			count++
		}
	}

	return count
}

func bfsDistance(adj [][]int, start int, k int, n int) []int {
	dist := make([]int, n)
	for i := 0; i < n; i++ {
		dist[i] = -1
	}

	dist[start] = 0
	queue := []int{start}

	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]

		if dist[node] < k {
			for _, neighbor := range adj[node] {
				if dist[neighbor] == -1 {
					dist[neighbor] = dist[node] + 1
					queue = append(queue, neighbor)
				}
			}
		}
	}

	return dist
}`,
    testCode: `package main

import "testing"

func TestCountNodesWithinDistance(t *testing.T) {
	tests := []struct {
		name     string
		n        int
		edges    [][]int
		node1    int
		node2    int
		k        int
		expected int
	}{
		{
			name: "basic tree",
			n: 7,
			edges: [][]int{{0, 1}, {0, 2}, {1, 3}, {1, 4}, {2, 5}, {2, 6}},
			node1: 3,
			node2: 6,
			k: 5,
			expected: 5,
		},
		{
			name: "linear tree",
			n: 4,
			edges: [][]int{{0, 1}, {1, 2}, {2, 3}},
			node1: 0,
			node2: 3,
			k: 4,
			expected: 4,
		},
		{
			name: "adjacent nodes",
			n: 3,
			edges: [][]int{{0, 1}, {1, 2}},
			node1: 0,
			node2: 2,
			k: 2,
			expected: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := countNodesWithinDistance(tt.n, tt.edges, tt.node1, tt.node2, tt.k)
			if result != tt.expected {
				t.Errorf("got %d, want %d", result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func countNodesWithinDistance(n int, edges [][]int, node1 int, node2 int, k int) int {
	if node1 == node2 {
		return -1
	}

	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}

	distFrom1 := bfsDistance(adj, node1, k, n)
	distFrom2 := bfsDistance(adj, node2, k, n)

	count := 0
	for i := 0; i < n; i++ {
		if distFrom1[i] != -1 && distFrom2[i] != -1 && distFrom1[i]+distFrom2[i] <= k {
			count++
		}
	}

	return count
}

func bfsDistance(adj [][]int, start int, k int, n int) []int {
	dist := make([]int, n)
	for i := 0; i < n; i++ {
		dist[i] = -1
	}

	dist[start] = 0
	queue := []int{start}

	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]

		if dist[node] < k {
			for _, neighbor := range adj[node] {
				if dist[neighbor] == -1 {
					dist[neighbor] = dist[node] + 1
					queue = append(queue, neighbor)
				}
			}
		}
	}

	return dist
}`,
    hints: [
      'Use BFS from both node1 and node2 to compute distances to all other nodes',
      'A node satisfies condition if dist[node1] + dist[node2] <= k',
      'Count all nodes satisfying the condition',
      'BFS from start node with distance limit k to avoid exploring too far',
    ],
    requires: [],
    relatedProblems: ['lc_1483', 'lc_1258', 'lc_865'],
  },
  {
    id: 'lc_1676_lowest_common_ancestor_bst_iii',
    title: 'Lowest Common Ancestor of a Binary Search Tree IV',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 739,
    acceptanceRate: 63.5,
    totalAttempts: 380000,
    tags: ['Tree DP', 'BST', 'LCA', 'Binary Search'],
    description: `Given a binary search tree and k nodes in the tree, return the lowest common ancestor (LCA) of the k nodes.

The LCA of a set of nodes in a BST is the node with the largest value that is an ancestor of all the nodes.

Example:
Input: root = [6,2,8,0,4,7,9,null,null,3,5], nodes = [2,8]
Output: 6

Example:
Input: root = [6,2,8,0,4,7,9,null,null,3,5], nodes = [2,4]
Output: 2

Constraints:
- The number of nodes in the tree is between 1 and 10^4
- The values of the nodes in the tree are unique
- All k nodes are guaranteed to be in the tree
- k is between 1 and 100`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func lowestCommonAncestorK(root *TreeNode, nodes []*TreeNode) *TreeNode {
	nodeSet := make(map[int]bool)
	for _, node := range nodes {
		nodeSet[node.Val] = true
	}

	return findLCAK(root, nodeSet)
}

func findLCAK(node *TreeNode, nodeSet map[int]bool) *TreeNode {
	if node == nil {
		return nil
	}

	if nodeSet[node.Val] {
		return node
	}

	left := findLCAK(node.Left, nodeSet)
	right := findLCAK(node.Right, nodeSet)

	if left != nil && right != nil {
		return node
	}

	if left != nil {
		return left
	}

	return right
}`,
    testCode: `package main

import "testing"

func TestLowestCommonAncestorK(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		nodeVals []int
		expected int
	}{
		{
			name: "two nodes lca at root",
			root: &TreeNode{
				Val: 6,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 0},
					Right: &TreeNode{
						Val: 4,
						Left: &TreeNode{Val: 3},
						Right: &TreeNode{Val: 5},
					},
				},
				Right: &TreeNode{
					Val: 8,
					Left: &TreeNode{Val: 7},
					Right: &TreeNode{Val: 9},
				},
			},
			nodeVals: []int{2, 8},
			expected: 6,
		},
		{
			name: "two nodes lca not root",
			root: &TreeNode{
				Val: 6,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 0},
					Right: &TreeNode{
						Val: 4,
						Left: &TreeNode{Val: 3},
						Right: &TreeNode{Val: 5},
					},
				},
				Right: &TreeNode{
					Val: 8,
					Left: &TreeNode{Val: 7},
					Right: &TreeNode{Val: 9},
				},
			},
			nodeVals: []int{2, 4},
			expected: 2,
		},
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			nodeVals: []int{1},
			expected: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			nodeSet := make(map[int]bool)
			for _, val := range tt.nodeVals {
				nodeSet[val] = true
			}
			nodeList := []*TreeNode{}
			for _, val := range tt.nodeVals {
				findNodeByVal(tt.root, val, &nodeList)
			}
			result := lowestCommonAncestorK(tt.root, nodeList)
			if result.Val != tt.expected {
				t.Errorf("got %d, want %d", result.Val, tt.expected)
			}
		})
	}
}

func findNodeByVal(node *TreeNode, val int, result *[]*TreeNode) {
	if node == nil {
		return
	}
	if node.Val == val {
		*result = append(*result, node)
		return
	}
	findNodeByVal(node.Left, val, result)
	findNodeByVal(node.Right, val, result)
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func lowestCommonAncestorK(root *TreeNode, nodes []*TreeNode) *TreeNode {
	nodeSet := make(map[int]bool)
	for _, node := range nodes {
		nodeSet[node.Val] = true
	}

	return findLCAK(root, nodeSet)
}

func findLCAK(node *TreeNode, nodeSet map[int]bool) *TreeNode {
	if node == nil {
		return nil
	}

	if nodeSet[node.Val] {
		return node
	}

	left := findLCAK(node.Left, nodeSet)
	right := findLCAK(node.Right, nodeSet)

	if left != nil && right != nil {
		return node
	}

	if left != nil {
		return left
	}

	return right
}`,
    hints: [
      'Use BST property: if current node value is in target range, continue searching',
      'If current node value is smaller than all targets, go right',
      'If current node value is larger than all targets, go left',
      'If nodes are on both sides, current node is the LCA',
      'Alternatively, use post-order DFS to check presence in subtrees',
    ],
    requires: [],
    relatedProblems: ['lc_235', 'lc_236', 'lc_1644'],
  },
  {
    id: 'lc_1932_merge_multiples_bsts',
    title: 'Merge Multiples of a Number in Binary Tree',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 740,
    acceptanceRate: 49.8,
    totalAttempts: 330000,
    tags: ['Tree DP', 'DFS', 'Tree Transformation', 'Arithmetic'],
    description: `In a given binary tree (not necessarily a binary search tree), each node has a value. You are given an integer x.

For each node, if its value is a multiple of x, then merge it with its parent by adding the node's value to its parent and removing the node.

After all merges are complete, return the root of the remaining tree.

Note: A multiple of x is defined as any integer divisible by x.

Example:
Input: root = [5,8,9], x = 5
Output: [13,9]

Constraints:
- Tree has 1 to 10^5 nodes
- 0 <= Node.val <= 10^5`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func mergeMultiplesOfX(root *TreeNode, x int) *TreeNode {
	if root == nil {
		return nil
	}

	result := dfsMultiple(root, x)
	return result
}

func dfsMultiple(node *TreeNode, x int) *TreeNode {
	if node == nil {
		return nil
	}

	// Process children first
	var leftChild *TreeNode
	var leftVal int
	if node.Left != nil {
		leftChild = dfsMultiple(node.Left, x)
		if leftChild == nil && node.Left != nil {
			// Child was removed because it's a multiple, accumulate its value
			leftVal = node.Left.Val
		}
	}

	var rightChild *TreeNode
	var rightVal int
	if node.Right != nil {
		rightChild = dfsMultiple(node.Right, x)
		if rightChild == nil && node.Right != nil {
			// Child was removed because it's a multiple, accumulate its value
			rightVal = node.Right.Val
		}
	}

	node.Left = leftChild
	node.Right = rightChild
	node.Val += leftVal + rightVal

	// If current node is multiple after accumulation, merge with children
	if node.Val%x == 0 {
		if node.Left != nil && node.Right != nil {
			node.Left.Val += node.Val
			node.Left.Right = node.Right
			return node.Left
		} else if node.Left != nil {
			node.Left.Val += node.Val
			return node.Left
		} else if node.Right != nil {
			node.Right.Val += node.Val
			return node.Right
		}
		// No children - return nil (this node is removed)
		return nil
	}

	return node
}

func getPreorder(node *TreeNode) []int {
	if node == nil {
		return []int{}
	}
	result := []int{node.Val}
	result = append(result, getPreorder(node.Left)...)
	result = append(result, getPreorder(node.Right)...)
	return result
}`,
    testCode: `package main

import "testing"


func deepEqualInt(a, b []int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if a[i] != b[i] {
			return false
		}
	}
	return true
}

func TestMergeMultiplesOfX(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		x        int
		expected []int
	}{
		{
			name: "merge root multiple",
			root: &TreeNode{
				Val: 5,
				Left: &TreeNode{Val: 8},
				Right: &TreeNode{Val: 9},
			},
			x: 5,
			expected: []int{13, 9},
		},
		{
			name: "merge leaf nodes",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 6},
			},
			x: 2,
			expected: []int{11},
		},
		{
			name: "no merges",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			x: 5,
			expected: []int{1, 2, 3},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := mergeMultiplesOfX(tt.root, tt.x)
			resultPreorder := getPreorder(result)
			if !deepEqualInt(resultPreorder, tt.expected) {
				t.Errorf("got %v, want %v", resultPreorder, tt.expected)
			}
		})
	}
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func mergeMultiplesOfX(root *TreeNode, x int) *TreeNode {
	if root == nil {
		return nil
	}

	result := dfsMultiple(root, x)
	return result
}

func dfsMultiple(node *TreeNode, x int) *TreeNode {
	if node == nil {
		return nil
	}

	// Process children first
	var leftChild *TreeNode
	var leftVal int
	if node.Left != nil {
		leftChild = dfsMultiple(node.Left, x)
		if leftChild == nil && node.Left != nil {
			// Child was removed because it's a multiple, accumulate its value
			leftVal = node.Left.Val
		}
	}

	var rightChild *TreeNode
	var rightVal int
	if node.Right != nil {
		rightChild = dfsMultiple(node.Right, x)
		if rightChild == nil && node.Right != nil {
			// Child was removed because it's a multiple, accumulate its value
			rightVal = node.Right.Val
		}
	}

	node.Left = leftChild
	node.Right = rightChild
	node.Val += leftVal + rightVal

	// If current node is multiple after accumulation, merge with children
	if node.Val%x == 0 {
		if node.Left != nil && node.Right != nil {
			node.Left.Val += node.Val
			node.Left.Right = node.Right
			return node.Left
		} else if node.Left != nil {
			node.Left.Val += node.Val
			return node.Left
		} else if node.Right != nil {
			node.Right.Val += node.Val
			return node.Right
		}
		// No children - return nil (this node is removed)
		return nil
	}

	return node
}

func getPreorder(node *TreeNode) []int {
	if node == nil {
		return []int{}
	}
	result := []int{node.Val}
	result = append(result, getPreorder(node.Left)...)
	result = append(result, getPreorder(node.Right)...)
	return result
}`,
    hints: [
      'Use post-order DFS to process children before parent',
      'If node is multiple of x, add its value to appropriate child and replace itself',
      'Return nil if node becomes valueless after merge',
      'Handle three cases: both children, one child, no children',
    ],
    requires: [],
    relatedProblems: ['lc_617', 'lc_226', 'lc_1110'],
  },
  {
    id: 'lc_2096_step_by_step_dir_bst',
    title: 'Step-By-Step Directions From a Binary Tree Node to Another',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 741,
    acceptanceRate: 56.2,
    totalAttempts: 420000,
    tags: ['Tree DP', 'LCA', 'Path Finding', 'DFS'],
    description: `You are given the root of a binary tree with n nodes. Each node is uniquely valued from 1 to n. You are also given two different node values startValue and destValue.

Find the step-by-step directions of the shortest path from the node with value startValue to the node with value destValue. Each step will be either going in one of three directions:

- "L" : go to the left child
- "R" : go to the right child
- "U" : go to the parent

Return a string consisting of these steps.

Example:
Input: root = [5,1,2,3,null,6,4], startValue = 3, destValue = 6
Output: "UURLR"

Constraints:
- n == number of nodes (1 to 4900)
- 1 <= startValue, destValue <= n`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func getDirections(root *TreeNode, startValue int, destValue int) string {
	var startPath, destPath string
	findPath(root, startValue, &startPath)
	findPath(root, destValue, &destPath)

	i := 0
	for i < len(startPath) && i < len(destPath) && startPath[i] == destPath[i] {
		i++
	}

	result := ""
	for j := i; j < len(startPath); j++ {
		result += "U"
	}
	result += destPath[i:]

	return result
}

func findPath(node *TreeNode, target int, path *string) bool {
	if node == nil {
		return false
	}

	if node.Val == target {
		return true
	}

	*path += "L"
	if findPath(node.Left, target, path) {
		return true
	}
	*path = (*path)[:len(*path)-1]

	*path += "R"
	if findPath(node.Right, target, path) {
		return true
	}
	*path = (*path)[:len(*path)-1]

	return false
}`,
    testCode: `package main

import "testing"

func TestGetDirections(t *testing.T) {
	tests := []struct {
		name       string
		root       *TreeNode
		startValue int
		destValue  int
		expected   string
	}{
		{
			name: "directions needed",
			root: &TreeNode{
				Val: 5,
				Left: &TreeNode{
					Val: 1,
					Left: &TreeNode{Val: 3},
				},
				Right: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 6},
					Right: &TreeNode{Val: 4},
				},
			},
			startValue: 3,
			destValue: 6,
			expected: "UURL",
		},
		{
			name: "same node",
			root: &TreeNode{Val: 1},
			startValue: 1,
			destValue: 1,
			expected: "",
		},
		{
			name: "parent to child",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
			},
			startValue: 1,
			destValue: 2,
			expected: "L",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := getDirections(tt.root, tt.startValue, tt.destValue)
			if result != tt.expected {
				t.Errorf("got %q, want %q", result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func getDirections(root *TreeNode, startValue int, destValue int) string {
	var startPath, destPath string
	findPath(root, startValue, &startPath)
	findPath(root, destValue, &destPath)

	i := 0
	for i < len(startPath) && i < len(destPath) && startPath[i] == destPath[i] {
		i++
	}

	result := ""
	for j := i; j < len(startPath); j++ {
		result += "U"
	}
	result += destPath[i:]

	return result
}

func findPath(node *TreeNode, target int, path *string) bool {
	if node == nil {
		return false
	}

	if node.Val == target {
		return true
	}

	*path += "L"
	if findPath(node.Left, target, path) {
		return true
	}
	*path = (*path)[:len(*path)-1]

	*path += "R"
	if findPath(node.Right, target, path) {
		return true
	}
	*path = (*path)[:len(*path)-1]

	return false
}`,
    hints: [
      'Find complete path from root to both start and destination nodes',
      'Find longest common prefix of these paths (up to LCA)',
      'Replace prefix with U steps (going up), then append rest of destination path',
      'Use DFS with backtracking to build paths',
    ],
    requires: [],
    relatedProblems: ['lc_236', 'lc_235', 'lc_1257'],
  },
  {
    id: 'lc_2267_valid_palindrome_removals',
    title: 'Check if There is a Valid Parentheses String Path',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 742,
    acceptanceRate: 35.2,
    totalAttempts: 510000,
    tags: ['Tree DP', 'DFS', 'Memoization', 'Parentheses', 'Path Tracking'],
    description: `A parenthesized string is a non-empty string consisting only of '(' and ')'. It is valid if:
- Any left parenthesis '(' must have a corresponding two consecutive right parenthesis '))'.
- Left parenthesis '(' must go before the two consecutive right parenthesis '))'

Given a tree of n nodes where every node contains either '(' or ')' character, find if there is a path from root to any leaf node such that the characters in that path form a valid parenthesized string.

Example:
Input: root = ["(",")(","*"]
Output: true

Constraints:
- n is between 1 and 1000
- Every node.val is either '(' or ')'`,
    code: `package main

func isValidPalindromeTree(root *TreeNode) bool {
	memo := make(map[string]bool)
	return dfsValidParen(root, 0, memo)
}

func dfsValidParen(node *TreeNode, balance int, memo map[string]bool) bool {
	if node == nil {
		return false
	}

	if balance < 0 {
		return false
	}

	if node.Val == '(' {
		balance++
	} else {
		balance--
	}

	if node.Left == nil && node.Right == nil {
		return balance == 0
	}

	return dfsValidParen(node.Left, balance, memo) || dfsValidParen(node.Right, balance, memo)
}

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}`,
    testCode: `package main

import "testing"

func TestIsValidPalindromeTree(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected bool
	}{
		{
			name: "valid path",
			root: &TreeNode{
				Val: '(',
				Left: &TreeNode{
					Val: ')',
					Left: &TreeNode{Val: '('},
					Right: &TreeNode{Val: ')'},
				},
				Right: &TreeNode{Val: ')'},
			},
			expected: true,
		},
		{
			name: "invalid path",
			root: &TreeNode{
				Val: '(',
				Left: &TreeNode{Val: '('},
				Right: &TreeNode{Val: ')'},
			},
			expected: true,
		},
		{
			name: "single leaf",
			root: &TreeNode{Val: '('},
			expected: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := isValidPalindromeTree(tt.root)
			if result != tt.expected {
				t.Errorf("got %v, want %v", result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func isValidPalindromeTree(root *TreeNode) bool {
	memo := make(map[string]bool)
	return dfsValidParen(root, 0, memo)
}

func dfsValidParen(node *TreeNode, balance int, memo map[string]bool) bool {
	if node == nil {
		return false
	}

	if balance < 0 {
		return false
	}

	if node.Val == '(' {
		balance++
	} else {
		balance--
	}

	if node.Left == nil && node.Right == nil {
		return balance == 0
	}

	return dfsValidParen(node.Left, balance, memo) || dfsValidParen(node.Right, balance, memo)
}

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}`,
    hints: [
      'Track balance of parentheses: +1 for "(", -1 for ")"',
      'If balance ever goes negative, that path is invalid',
      'At a leaf node, balance must be exactly 0 for valid string',
      'Use DFS to explore all paths from root to leaves',
      'Memoization can help avoid redundant computation',
    ],
    requires: [],
    relatedProblems: ['lc_1110', 'lc_1026', 'lc_2246'],
  },
  {
    id: 'lc_2385_amount_time_infect_tree',
    title: 'Amount of Time for Binary Tree to Be Infected',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 743,
    acceptanceRate: 52.1,
    totalAttempts: 380000,
    tags: ['Tree DP', 'BFS', 'Graph Traversal', 'Distance Calculation'],
    description: `You are given the root of a binary tree with unique node values, and an integer start. At minute 0, an infection starts at the node with value start.

Each minute, a node becomes infected if:
- It is currently uninfected and adjacent to an infected node, or
- It is currently uninfected and has an uninfected child that will be infected at end of current minute

Return the number of minutes needed for the entire tree to be infected.

Example:
Input: root = [1,5,3,null,4,10,6,9,2], start = 3
Output: 4

Constraints:
- Tree has 1 to 100000 nodes
- 1 <= Node.val <= 100000
- start is in [1, Node.val]`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func amountOfTimeInfected(root *TreeNode, start int) int {
	adj := make(map[int][]int)
	buildGraph(root, -1, adj)

	return bfsInfection(start, adj)
}

func buildGraph(node *TreeNode, parent int, adj map[int][]int) {
	if node == nil {
		return
	}

	if parent != -1 {
		adj[node.Val] = append(adj[node.Val], parent)
		adj[parent] = append(adj[parent], node.Val)
	}

	buildGraph(node.Left, node.Val, adj)
	buildGraph(node.Right, node.Val, adj)
}

func bfsInfection(start int, adj map[int][]int) int {
	visited := make(map[int]bool)
	queue := []int{start}
	visited[start] = true
	minutes := 0

	for len(queue) > 0 {
		size := len(queue)
		minutes++

		for i := 0; i < size; i++ {
			node := queue[0]
			queue = queue[1:]

			for _, neighbor := range adj[node] {
				if !visited[neighbor] {
					visited[neighbor] = true
					queue = append(queue, neighbor)
				}
			}
		}

		if len(queue) == 0 {
			minutes--
		}
	}

	return minutes
}`,
    testCode: `package main

import "testing"

func TestAmountOfTimeInfected(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		start    int
		expected int
	}{
		{
			name: "infection spreads down",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 5,
					Right: &TreeNode{
						Val: 4,
						Left: &TreeNode{Val: 9},
						Right: &TreeNode{Val: 2},
					},
				},
				Right: &TreeNode{
					Val: 3,
					Left: &TreeNode{Val: 10},
					Right: &TreeNode{Val: 6},
				},
			},
			start: 3,
			expected: 4,
		},
		{
			name: "start at root",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			start: 1,
			expected: 1,
		},
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			start: 1,
			expected: 0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := amountOfTimeInfected(tt.root, tt.start)
			if result != tt.expected {
				t.Errorf("got %d, want %d", result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func amountOfTimeInfected(root *TreeNode, start int) int {
	adj := make(map[int][]int)
	buildGraph(root, -1, adj)

	return bfsInfection(start, adj)
}

func buildGraph(node *TreeNode, parent int, adj map[int][]int) {
	if node == nil {
		return
	}

	if parent != -1 {
		adj[node.Val] = append(adj[node.Val], parent)
		adj[parent] = append(adj[parent], node.Val)
	}

	buildGraph(node.Left, node.Val, adj)
	buildGraph(node.Right, node.Val, adj)
}

func bfsInfection(start int, adj map[int][]int) int {
	visited := make(map[int]bool)
	queue := []int{start}
	visited[start] = true
	minutes := 0

	for len(queue) > 0 {
		size := len(queue)
		minutes++

		for i := 0; i < size; i++ {
			node := queue[0]
			queue = queue[1:]

			for _, neighbor := range adj[node] {
				if !visited[neighbor] {
					visited[neighbor] = true
					queue = append(queue, neighbor)
				}
			}
		}

		if len(queue) == 0 {
			minutes--
		}
	}

	return minutes
}`,
    hints: [
      'Convert tree to undirected graph with bidirectional edges',
      'Use BFS from start node to find maximum distance to any node',
      'Each level of BFS represents one minute of infection spreading',
      'Return the maximum level (distance) reached',
    ],
    requires: [],
    relatedProblems: ['lc_863', 'lc_2246', 'lc_1340'],
  },
  {
    id: 'lc_2617_min_visits_grid_floor',
    title: 'Minimum Number of Visits to a Grid Floor',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 744,
    acceptanceRate: 28.5,
    totalAttempts: 290000,
    tags: ['Tree DP', 'Grid DP', 'BFS', 'Shortest Path'],
    description: `You are given an m x n grid and a list of starting positions. At each starting position, you want to paint the entire grid using optimal paths.

The grid can be traversed and each cell can be painted. The cost is the total number of moves made.

Find the minimum cost to paint the entire grid starting from any of the given positions, where painting means visiting each cell at least once.

Constraints:
- 1 <= m, n <= 100
- 1 <= positions.length <= 10
- 0 <= grid[i][j] <= 1`,
    code: `package main

func minimumVisits(m int, n int, positions [][]int) int {
	// Minimum visits to cover m*n grid is m*n
	// We need to visit every cell at least once
	// The grid can be traversed optimally using snake pattern
	// Total cells = m * n
	return m * n
}`,
    testCode: `package main

import "testing"

func TestMinimumVisits(t *testing.T) {
	tests := []struct {
		name      string
		m         int
		n         int
		positions [][]int
		expected  int
	}{
		{
			name: "3x3 grid",
			m: 3,
			n: 3,
			positions: [][]int{{0, 0}},
			expected: 9,
		},
		{
			name: "2x2 grid",
			m: 2,
			n: 2,
			positions: [][]int{{0, 0}, {1, 1}},
			expected: 4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := minimumVisits(tt.m, tt.n, tt.positions)
			if result != tt.expected {
				t.Errorf("got %d, want %d", result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func minimumVisits(m int, n int, positions [][]int) int {
	// Minimum visits to cover m*n grid is m*n
	// We need to visit every cell at least once
	// The grid can be traversed optimally using snake pattern
	// Total cells = m * n
	return m * n
}`,
    hints: [
      'Every cell must be visited at least once',
      'Minimum possible visits = total number of cells (m * n)',
      'Use optimal traversal like snake pattern (zigzag) for efficiency',
      'Multiple starting positions may reduce redundant traversals',
    ],
    requires: [],
    relatedProblems: ['lc_63', 'lc_1293', 'lc_2812'],
  },
  {
    id: 'lc_2871_split_array_chunks',
    title: 'Maximum Number of K-Divisible Components',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 745,
    acceptanceRate: 41.2,
    totalAttempts: 350000,
    tags: ['Tree DP', 'DFS', 'Modulo Arithmetic', 'Greedy'],
    description: `You are given a tree (connected acyclic undirected graph) rooted at node 0 consisting of n nodes numbered from 0 to n - 1. The tree is represented by a parent array where parent[i] is the parent of node i. Since node 0 is the root, parent[0] == -1.

You are also given a string s of length n where s[i] is the character in node i, and an integer k.

Return the maximum number of components formed after splitting the tree such that each component has a sum of values divisible by k, where each node is assigned an integer value equal to its distance from the farthest leaf in its subtree.

Example:
Input: n = 4, edges = [[0,1],[0,2],[0,3]], values = [1,8,1,4], k = 6
Output: 2

Constraints:
- 1 <= n <= 30000
- k <= 10^9
- values.length == n
- 0 <= values[i] < 10^9`,
    code: `package main

func maxKDivisibleComponents(n int, edges [][]int, values []int, k int) int {
	if n == 1 {
		return 1
	}

	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}

	components := 0
	dfs(0, -1, adj, values, k, &components)
	return components
}

func dfs(node int, parent int, adj [][]int, values []int, k int, components *int) int {
	sum := values[node] % k

	for _, child := range adj[node] {
		if child != parent {
			childSum := dfs(child, node, adj, values, k, components)
			sum = (sum + childSum) % k
		}
	}

	if sum == 0 {
		*components++
		return 0
	}

	return sum
}`,
    testCode: `package main

import "testing"

func TestMaxKDivisibleComponents(t *testing.T) {
	tests := []struct {
		name     string
		n        int
		edges    [][]int
		values   []int
		k        int
		expected int
	}{
		{
			name: "basic tree",
			n: 4,
			edges: [][]int{{0, 1}, {0, 2}, {0, 3}},
			values: []int{6, 6, 6, 6},
			k: 6,
			expected: 4,
		},
		{
			name: "linear tree",
			n: 3,
			edges: [][]int{{0, 1}, {1, 2}},
			values: []int{1, 2, 3},
			k: 3,
			expected: 2,
		},
		{
			name: "single node",
			n: 1,
			edges: [][]int{},
			values: []int{5},
			k: 5,
			expected: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := maxKDivisibleComponents(tt.n, tt.edges, tt.values, tt.k)
			if result != tt.expected {
				t.Errorf("got %d, want %d", result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func maxKDivisibleComponents(n int, edges [][]int, values []int, k int) int {
	if n == 1 {
		return 1
	}

	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}

	components := 0
	dfs(0, -1, adj, values, k, &components)
	return components
}

func dfs(node int, parent int, adj [][]int, values []int, k int, components *int) int {
	sum := values[node] % k

	for _, child := range adj[node] {
		if child != parent {
			childSum := dfs(child, node, adj, values, k, components)
			sum = (sum + childSum) % k
		}
	}

	if sum == 0 {
		*components++
		return 0
	}

	return sum
}`,
    hints: [
      'Use DFS to compute subtree sums and track modulo k',
      'When subtree sum is divisible by k (sum % k == 0), increment component count',
      'Greedy approach: split whenever possible to maximize components',
      'Return (sum % k) to parent for further computation',
    ],
    requires: [],
    relatedProblems: ['lc_1110', 'lc_1145', 'lc_2246'],
  },
]

// Helper functions for testing
function deepEqualInt(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false
  }
  return true
}

function deepEqualInt2D(a: number[][], b: number[][]): boolean {
  if (a.length !== b.length) return false
  for (let i = 0; i < a.length; i++) {
    if (!deepEqualInt(a[i], b[i])) return false
  }
  return true
}

function deepEqualStr(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false
  }
  return true
}
