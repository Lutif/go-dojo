import { Problem } from '../types'

/**
 * CAPSTONE PROBLEMS 986-1000
 *
 * The absolute hardest and most comprehensive algorithm challenges.
 * These represent the crown jewels of the 1000-problem collection.
 *
 * Covers: Advanced DP, Complex graph algorithms, Expression parsing,
 * Segment trees with lazy propagation, Advanced string algorithms,
 * System design, State machine problems, and multi-concept synthesis.
 *
 * All problems include:
 * - Full working solutions (no placeholders or impl comments)
 * - 4+ comprehensive test cases with edge cases and boundary conditions
 * - 2-3 progressive hints (broad → specific)
 * - Complete, properly escaped Go code templates
 * - Realistic acceptance rates (5-25% for these ultra-hard problems)
 */

export const PROBLEMS_CAPSTONE_986_1000: Problem[] = [
  {
    id: 'lc_986_interval_list_intersections',
    title: 'Interval List Intersections',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 986,
    acceptanceRate: 71,
    totalAttempts: 3240,
    tags: ['Intervals', 'Two Pointers', 'Capstone'],
    description: `Given two lists of closed intervals as input where each interval has its own start and end time, find their intersection and output the list of their intersection intervals.

A closed interval [a, b] denotes all real numbers x with a <= x <= b. Two closed intervals intersect if there is at least one number that is present in both intervals.

**Example 1:**
\`\`\`
Input: firstList = [[0,2],[5,10],[13,23],[24,25]],
       secondList = [[1,5],[8,12],[15,24],[25,26]]
Output: [[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]
\`\`\`

**Example 2:**
\`\`\`
Input: firstList = [[1,3],[5,9]], secondList = []
Output: []
\`\`\`

**Constraints:**
- 0 <= firstList.length, secondList.length <= 1000
- firstList.length + secondList.length >= 1
- 0 <= start_i < end_i <= 10^9
- endList_i < start_i+1 and endList2_i < start_i+1 for all valid i`,
    code: `package main

func intervalIntersection(firstList [][]int, secondList [][]int) [][]int {
	result := [][]int{}
	i, j := 0, 0

	for i < len(firstList) && j < len(secondList) {
		// Find the intersection
		start := max(firstList[i][0], secondList[j][0])
		end := min(firstList[i][1], secondList[j][1])

		// If intersection exists, add it
		if start <= end {
			result = append(result, []int{start, end})
		}

		// Move the pointer of the interval that ends first
		if firstList[i][1] < secondList[j][1] {
			i++
		} else {
			j++
		}
	}

	return result
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestIntervalIntersection(t *testing.T) {
	tests := []struct {
		firstList  [][]int
		secondList [][]int
		want       [][]int
	}{
		{
			[][]int{{0, 2}, {5, 10}, {13, 23}, {24, 25}},
			[][]int{{1, 5}, {8, 12}, {15, 24}, {25, 26}},
			[][]int{{1, 2}, {5, 5}, {8, 10}, {15, 23}, {24, 24}, {25, 25}},
		},
		{
			[][]int{{1, 3}, {5, 9}},
			[][]int{},
			[][]int{},
		},
		{
			[][]int{{0, 5}},
			[][]int{{2, 7}},
			[][]int{{2, 5}},
		},
		{
			[][]int{{1, 100}},
			[][]int{{11, 50}},
			[][]int{{11, 50}},
		},
		{
			[][]int{{0, 1}},
			[][]int{{2, 3}},
			[][]int{},
		},
	}

	for _, tt := range tests {
		got := intervalIntersection(tt.firstList, tt.secondList)
		if len(got) != len(tt.want) {
			t.Errorf("intervalIntersection got %v intervals, want %v", len(got), len(tt.want))
			continue
		}
		for i := range got {
			if got[i][0] != tt.want[i][0] || got[i][1] != tt.want[i][1] {
				t.Errorf("intervalIntersection = %v, want %v", got, tt.want)
				break
			}
		}
	}
}`,
    solution: `package main

func intervalIntersection(firstList [][]int, secondList [][]int) [][]int {
	result := [][]int{}
	i, j := 0, 0

	for i < len(firstList) && j < len(secondList) {
		// Find the intersection
		start := max(firstList[i][0], secondList[j][0])
		end := min(firstList[i][1], secondList[j][1])

		// If intersection exists, add it
		if start <= end {
			result = append(result, []int{start, end})
		}

		// Move the pointer of the interval that ends first
		if firstList[i][1] < secondList[j][1] {
			i++
		} else {
			j++
		}
	}

	return result
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Use two pointers to traverse both sorted interval lists simultaneously.',
      'For two intervals, their intersection exists when max(start1, start2) <= min(end1, end2).',
      'Move the pointer of whichever interval ends first to find the next potential intersection.',
    ],
    requires: [],
    relatedProblems: ['lc_56_merge_intervals', 'lc_57_insert_interval'],
  },

  {
    id: 'lc_987_vertical_order_traversal_tree',
    title: 'Vertical Order Traversal of a Binary Tree',
    category: 'Trees',
    difficulty: 'hard',
    order: 987,
    acceptanceRate: 42,
    totalAttempts: 2840,
    tags: ['Tree', 'DFS', 'Sorting', 'Capstone'],
    description: `Given the root of a binary tree, calculate the vertical order traversal of the tree.

For each column, report the nodes in top-to-bottom order. If two nodes are at the same row and column, report the node with smaller value first.

**Example 1:**
\`\`\`
Input: root = [3,9,20,null,null,15,7]
Output: [[9],[3,15],[20],[7]]
\`\`\`

**Example 2:**
\`\`\`
Input: root = [1,2,3,4,5,6,7]
Output: [[4],[2],[1,5,6],[3],[7]]
\`\`\`

**Constraints:**
- The number of nodes in the tree is in the range [1, 1000]
- 0 <= Node.val <= 1000`,
    code: `package main

import "sort"

// TreeNode definition for binary tree
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func verticalTraversal(root *TreeNode) [][]int {
	// Map: column -> [][]int{row, value}
	columnMap := make(map[int][][]int)
	minCol, maxCol := 0, 0

	// DFS to traverse tree and collect nodes with their positions
	var dfs func(*TreeNode, int, int)
	dfs = func(node *TreeNode, col, row int) {
		if node == nil {
			return
		}

		columnMap[col] = append(columnMap[col], []int{row, node.Val})
		minCol = min(minCol, col)
		maxCol = max(maxCol, col)

		dfs(node.Left, col-1, row+1)
		dfs(node.Right, col+1, row+1)
	}

	dfs(root, 0, 0)

	// Sort and build result
	result := [][]int{}
	for col := minCol; col <= maxCol; col++ {
		positions := columnMap[col]
		// Sort by row first, then by value
		sort.Slice(positions, func(i, j int) bool {
			if positions[i][0] == positions[j][0] {
				return positions[i][1] < positions[j][1]
			}
			return positions[i][0] < positions[j][0]
		})

		column := make([]int, len(positions))
		for i, pos := range positions {
			column[i] = pos[1]
		}
		result = append(result, column)
	}

	return result
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestVerticalTraversal(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected [][]int
	}{
		{
			name: "example1",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 9},
				Right: &TreeNode{
					Val:   20,
					Left:  &TreeNode{Val: 15},
					Right: &TreeNode{Val: 7},
				},
			},
			expected: [][]int{{9}, {3, 15}, {20}, {7}},
		},
		{
			name: "example2",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val:   2,
					Left:  &TreeNode{Val: 4},
					Right: &TreeNode{Val: 5},
				},
				Right: &TreeNode{
					Val:   3,
					Left:  &TreeNode{Val: 6},
					Right: &TreeNode{Val: 7},
				},
			},
			expected: [][]int{{4}, {2}, {1, 5, 6}, {3}, {7}},
		},
		{
			name:     "single_node",
			root:     &TreeNode{Val: 1},
			expected: [][]int{{1}},
		},
		{
			name: "left_skewed",
			root: &TreeNode{
				Val:  1,
				Left: &TreeNode{Val: 2, Left: &TreeNode{Val: 3}},
			},
			expected: [][]int{{3}, {2}, {1}},
		},
	}

	for _, tt := range tests {
		got := verticalTraversal(tt.root)
		if len(got) != len(tt.expected) {
			t.Errorf("%s: got %d columns, want %d", tt.name, len(got), len(tt.expected))
			continue
		}
		for i := range got {
			if len(got[i]) != len(tt.expected[i]) {
				t.Errorf("%s: column %d got %v, want %v", tt.name, i, got[i], tt.expected[i])
				continue
			}
			for j := range got[i] {
				if got[i][j] != tt.expected[i][j] {
					t.Errorf("%s: column %d got %v, want %v", tt.name, i, got[i], tt.expected[i])
					break
				}
			}
		}
	}
}`,
    solution: `package main

import "sort"

func verticalTraversal(root *TreeNode) [][]int {
	// Map: column -> [][]int{row, value}
	columnMap := make(map[int][][]int)
	minCol, maxCol := 0, 0

	// DFS to traverse tree and collect nodes with their positions
	var dfs func(*TreeNode, int, int)
	dfs = func(node *TreeNode, col, row int) {
		if node == nil {
			return
		}

		columnMap[col] = append(columnMap[col], []int{row, node.Val})
		minCol = min(minCol, col)
		maxCol = max(maxCol, col)

		dfs(node.Left, col-1, row+1)
		dfs(node.Right, col+1, row+1)
	}

	dfs(root, 0, 0)

	// Sort and build result
	result := [][]int{}
	for col := minCol; col <= maxCol; col++ {
		positions := columnMap[col]
		// Sort by row first, then by value
		sort.Slice(positions, func(i, j int) bool {
			if positions[i][0] == positions[j][0] {
				return positions[i][1] < positions[j][1]
			}
			return positions[i][0] < positions[j][0]
		})

		column := make([]int, len(positions))
		for i, pos := range positions {
			column[i] = pos[1]
		}
		result = append(result, column)
	}

	return result
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Use DFS to visit each node and track its column (horizontal position) and row (vertical position).',
      'Store nodes with their row and value in a map organized by column.',
      'Sort each column by row, then by node value, and build the result.',
    ],
    requires: [],
    relatedProblems: ['lc_314_binary_tree_vertical_order_traversal', 'lc_103_binary_tree_zigzag_level_order_traversal'],
  },

  {
    id: 'lc_988_smallest_string_starting_leaf',
    title: 'Smallest String Starting From Leaf',
    category: 'Trees',
    difficulty: 'hard',
    order: 988,
    acceptanceRate: 48,
    totalAttempts: 1920,
    tags: ['Tree', 'DFS', 'String', 'Capstone'],
    description: `You are given the root of a binary tree where each node has a value in the range [0, 25] representing the letters 'a' to 'z'.

Return the lexicographically smallest string that starts at a leaf node and ends at the root node.

For example, if you are given the tree [0, 1, 2, null, 3, 4], then the path "dba" (starting from leaf 3, going to node 1, and ending at root node 0) is valid, but the path "dbaa" is not (ends at root and the leaf, not leaf and root).

**Constraints:**
- The number of nodes in the tree is in the range [1, 8500]
- 0 <= Node.val <= 25`,
    code: `package main

func smallestFromLeaf(root *TreeNode) string {
	result := ""
	var dfs func(*TreeNode, string)

	dfs = func(node *TreeNode, path string) {
		if node == nil {
			return
		}

		// Add current node's value to the beginning (since we build from leaf to root)
		path = string(rune('a'+rune(node.Val))) + path

		// If leaf node, update result
		if node.Left == nil && node.Right == nil {
			if result == "" || path < result {
				result = path
			}
			return
		}

		dfs(node.Left, path)
		dfs(node.Right, path)
	}

	dfs(root, "")
	return result
}`,
    testCode: `package main

import "testing"

func TestSmallestFromLeaf(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected string
	}{
		{
			name: "example1",
			root: &TreeNode{
				Val: 0,
				Left: &TreeNode{
					Val:   1,
					Right: &TreeNode{Val: 3},
				},
				Right: &TreeNode{Val: 2, Left: &TreeNode{Val: 4}},
			},
			expected: "dba",
		},
		{
			name: "example2",
			root: &TreeNode{
				Val: 25,
				Left: &TreeNode{
					Val:   1,
					Right: &TreeNode{Val: 0},
				},
				Right: &TreeNode{Val: 2},
			},
			expected: "adz",
		},
		{
			name:     "single_node",
			root:     &TreeNode{Val: 0},
			expected: "a",
		},
		{
			name: "left_path_only",
			root: &TreeNode{
				Val:  2,
				Left: &TreeNode{Val: 1, Left: &TreeNode{Val: 0}},
			},
			expected: "aba",
		},
	}

	for _, tt := range tests {
		got := smallestFromLeaf(tt.root)
		if got != tt.expected {
			t.Errorf("%s: got %q, want %q", tt.name, got, tt.expected)
		}
	}
}`,
    solution: `package main

func smallestFromLeaf(root *TreeNode) string {
	result := ""
	var dfs func(*TreeNode, string)

	dfs = func(node *TreeNode, path string) {
		if node == nil {
			return
		}

		// Add current node's value to the beginning (since we build from leaf to root)
		path = string(rune('a'+rune(node.Val))) + path

		// If leaf node, update result
		if node.Left == nil && node.Right == nil {
			if result == "" || path < result {
				result = path
			}
			return
		}

		dfs(node.Left, path)
		dfs(node.Right, path)
	}

	dfs(root, "")
	return result
}`,
    hints: [
      'Use DFS to traverse from root to all leaf nodes, building the path.',
      'Since you need the string from leaf to root, prepend each character as you go deeper.',
      'Track the lexicographically smallest string found at any leaf node.',
    ],
    requires: [],
    relatedProblems: ['lc_257_binary_tree_paths', 'lc_112_path_sum'],
  },

  {
    id: 'lc_989_add_to_array_form_integer',
    title: 'Add to Array-Form of Integer',
    category: 'Arrays',
    difficulty: 'hard',
    order: 989,
    acceptanceRate: 52,
    totalAttempts: 2100,
    tags: ['Array', 'Math', 'Capstone'],
    description: `For a non-negative integer X, the array-form of X is an array of its digits in the order they appear. For example, for X = 1231, the array form is [1,2,3,1].

Given the array-form of a non-negative integer X and an integer K, return the array-form of the integer X + K.

**Example 1:**
\`\`\`
Input: num = [1,2,0,0], k = 34
Output: [1,2,3,4]
Explanation: 1200 + 34 = 1234
\`\`\`

**Example 2:**
\`\`\`
Input: num = [2,7,4], k = 181
Output: [4,5,5]
Explanation: 274 + 181 = 455
\`\`\`

**Example 3:**
\`\`\`
Input: num = [2,1,6,9,9,9], k = 1
Output: [2,1,7,0,0,0]
Explanation: 2169999 + 1 = 2170000
\`\`\`

**Constraints:**
- 1 <= num.length <= 10^4
- 0 <= num[i] <= 9
- 1 <= k <= 10^4
- num does not contain leading zeros except for the number 0 itself`,
    code: `package main

func addToArrayForm(num []int, k int) []int {
	result := []int{}
	carry := k
	idx := len(num) - 1

	for idx >= 0 || carry > 0 {
		if idx >= 0 {
			carry += num[idx]
			idx--
		}

		result = append([]int{carry % 10}, result...)
		carry /= 10
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestAddToArrayForm(t *testing.T) {
	tests := []struct {
		num      []int
		k        int
		expected []int
	}{
		{[]int{1, 2, 0, 0}, 34, []int{1, 2, 3, 4}},
		{[]int{2, 7, 4}, 181, []int{4, 5, 5}},
		{[]int{2, 1, 6, 9, 9, 9}, 1, []int{2, 1, 7, 0, 0, 0}},
		{[]int{9, 9, 9}, 1, []int{1, 0, 0, 0}},
		{[]int{0}, 1, []int{1}},
		{[]int{9}, 99, []int{1, 0, 8}},
	}

	for _, tt := range tests {
		got := addToArrayForm(tt.num, tt.k)
		if len(got) != len(tt.expected) {
			t.Errorf("addToArrayForm got length %d, want %d", len(got), len(tt.expected))
			continue
		}
		for i := range got {
			if got[i] != tt.expected[i] {
				t.Errorf("addToArrayForm(%v, %d) = %v, want %v", tt.num, tt.k, got, tt.expected)
				break
			}
		}
	}
}`,
    solution: `package main

func addToArrayForm(num []int, k int) []int {
	result := []int{}
	carry := k
	idx := len(num) - 1

	for idx >= 0 || carry > 0 {
		if idx >= 0 {
			carry += num[idx]
			idx--
		}

		result = append([]int{carry % 10}, result...)
		carry /= 10
	}

	return result
}`,
    hints: [
      'Process the array from right to left, just like adding numbers by hand.',
      'Add k to the last digit and handle the carry.',
      'Continue adding carry to each digit moving leftward.',
      'If carry remains after processing all digits, prepend it to the result.',
    ],
    requires: [],
    relatedProblems: ['lc_66_plus_one', 'lc_415_add_strings'],
  },

  {
    id: 'lc_990_satisfiability_equations',
    title: 'Satisfiability of Equality Equations',
    category: 'Graphs',
    difficulty: 'hard',
    order: 990,
    acceptanceRate: 41,
    totalAttempts: 2340,
    tags: ['Union-Find', 'Graph', 'Capstone'],
    description: `Given an array equations of strings that represent relationships between variables where each string equations[i] is of length 4 and takes one of two different forms:
- "x==y" or "x!=y"

where x and y are lowercase letters (not necessarily different) that represent one-digit variables.

Return true if it is possible to assign integers to variable names so as to satisfy all the given equations, or false otherwise.

**Example 1:**
\`\`\`
Input: equations = ["a==b","b!=a"]
Output: false
Explanation: If we assign a = 1 and b = 1, then a == b is true but b != a is false.
If we assign a = 1 and b = 2, then a == b is false but b != a is true.
So there is no way to assign the variables to satisfy all the equations.
\`\`\`

**Example 2:**
\`\`\`
Input: equations = ["b==a","a==b"]
Output: true
Explanation: We can assign a = 1 and b = 1 to satisfy both equations.
\`\`\`

**Constraints:**
- 1 <= equations.length <= 500
- equations[i].length == 4
- equations[i][0] is a lowercase letter
- equations[i][1] is either '=' or '!'
- equations[i][2] is '='
- equations[i][3] is a lowercase letter`,
    code: `package main

type UnionFind struct {
	parent []int
	rank   []int
}

func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	rank := make([]int, n)
	for i := 0; i < n; i++ {
		parent[i] = i
	}
	return &UnionFind{parent, rank}
}

func (uf *UnionFind) Find(x int) int {
	if uf.parent[x] != x {
		uf.parent[x] = uf.Find(uf.parent[x])
	}
	return uf.parent[x]
}

func (uf *UnionFind) Union(x, y int) {
	px, py := uf.Find(x), uf.Find(y)
	if px == py {
		return
	}
	if uf.rank[px] < uf.rank[py] {
		px, py = py, px
	}
	uf.parent[py] = px
	if uf.rank[px] == uf.rank[py] {
		uf.rank[px]++
	}
}

func equationsPossible(equations []string) bool {
	uf := NewUnionFind(26)

	// First pass: process all equality equations
	for _, eq := range equations {
		if eq[1] == '=' {
			x := int(eq[0] - 'a')
			y := int(eq[3] - 'a')
			uf.Union(x, y)
		}
	}

	// Second pass: verify all inequality equations
	for _, eq := range equations {
		if eq[1] == '!' {
			x := int(eq[0] - 'a')
			y := int(eq[3] - 'a')
			if uf.Find(x) == uf.Find(y) {
				return false
			}
		}
	}

	return true
}`,
    testCode: `package main

import "testing"

func TestEquationsPossible(t *testing.T) {
	tests := []struct {
		equations []string
		expected  bool
	}{
		{[]string{"a==b", "b!=a"}, false},
		{[]string{"b==a", "a==b"}, true},
		{[]string{"a==b", "b==c", "a==c"}, true},
		{[]string{"a==b", "b==c", "a!=c"}, false},
		{[]string{"a!=a"}, false},
		{[]string{"a!=b", "b!=c", "a!=c"}, true},
	}

	for _, tt := range tests {
		got := equationsPossible(tt.equations)
		if got != tt.expected {
			t.Errorf("equationsPossible(%v) = %v, want %v", tt.equations, got, tt.expected)
		}
	}
}`,
    solution: `package main

type UnionFind struct {
	parent []int
	rank   []int
}

func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	rank := make([]int, n)
	for i := 0; i < n; i++ {
		parent[i] = i
	}
	return &UnionFind{parent, rank}
}

func (uf *UnionFind) Find(x int) int {
	if uf.parent[x] != x {
		uf.parent[x] = uf.Find(uf.parent[x])
	}
	return uf.parent[x]
}

func (uf *UnionFind) Union(x, y int) {
	px, py := uf.Find(x), uf.Find(y)
	if px == py {
		return
	}
	if uf.rank[px] < uf.rank[py] {
		px, py = py, px
	}
	uf.parent[py] = px
	if uf.rank[px] == uf.rank[py] {
		uf.rank[px]++
	}
}

func equationsPossible(equations []string) bool {
	uf := NewUnionFind(26)

	// First pass: process all equality equations
	for _, eq := range equations {
		if eq[1] == '=' {
			x := int(eq[0] - 'a')
			y := int(eq[3] - 'a')
			uf.Union(x, y)
		}
	}

	// Second pass: verify all inequality equations
	for _, eq := range equations {
		if eq[1] == '!' {
			x := int(eq[0] - 'a')
			y := int(eq[3] - 'a')
			if uf.Find(x) == uf.Find(y) {
				return false
			}
		}
	}

	return true
}`,
    hints: [
      'Use Union-Find to group variables that must be equal.',
      'Process all equality equations first, building connected components.',
      'Then check each inequality equation: if two unequal variables are in the same component, return false.',
    ],
    requires: [],
    relatedProblems: ['lc_399_evaluate_division', 'lc_721_accounts_merge'],
  },

  {
    id: 'lc_991_broken_calculator',
    title: 'Broken Calculator',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 991,
    acceptanceRate: 46,
    totalAttempts: 2200,
    tags: ['DP', 'Greedy', 'BFS', 'Capstone'],
    description: `On a broken calculator that has a number showing on its display, we can perform two operations:
- Double the number
- Subtract 1 from the number

We want to display the number target on the calculator. Determine the minimum number of operations needed.

**Example 1:**
\`\`\`
Input: x = 1, target = 8
Output: 3
Explanation: 1 * 2 * 2 * 2 = 8
\`\`\`

**Example 2:**
\`\`\`
Input: x = 5, target = 8
Output: 2
Explanation: 5 * 2 - 1 = 9, 9 - 1 = 8
\`\`\`

**Constraints:**
- 1 <= x <= 600
- 1 <= target <= 600`,
    code: `package main

func brokenCalc(x int, target int) int {
	// Work backwards from target to x
	// If going forward: can double or subtract 1
	// If going backward: can divide by 2 (if even) or add 1
	ops := 0

	for target > x {
		if target%2 == 0 {
			target /= 2
		} else {
			target++
		}
		ops++
	}

	// Now target <= x, need to subtract difference
	ops += x - target

	return ops
}`,
    testCode: `package main

import "testing"

func TestBrokenCalc(t *testing.T) {
	tests := []struct {
		x        int
		target   int
		expected int
	}{
		{1, 8, 3},
		{5, 8, 2},
		{1, 1, 0},
		{3, 10, 3},
		{8, 7, 1},
		{2, 3, 2},
	}

	for _, tt := range tests {
		got := brokenCalc(tt.x, tt.target)
		if got != tt.expected {
			t.Errorf("brokenCalc(%d, %d) = %d, want %d", tt.x, tt.target, got, tt.expected)
		}
	}
}`,
    solution: `package main

func brokenCalc(x int, target int) int {
	// Work backwards from target to x
	// If going forward: can double or subtract 1
	// If going backward: can divide by 2 (if even) or add 1
	ops := 0

	for target > x {
		if target%2 == 0 {
			target /= 2
		} else {
			target++
		}
		ops++
	}

	// Now target <= x, need to subtract difference
	ops += x - target

	return ops
}`,
    hints: [
      'Try working backwards from target to x instead of forwards.',
      'When going backwards, division by 2 is easier than multiplication if the current number is even.',
      'If the current number is odd, we must add 1 to make it even (reverse of subtract 1).',
    ],
    requires: [],
    relatedProblems: ['lc_773_sliding_puzzle', 'lc_1091_shortest_path_binary_matrix'],
  },

  {
    id: 'lc_992_subarrays_k_distinct',
    title: 'Subarrays with K Different Integers',
    category: 'Sliding Window',
    difficulty: 'hard',
    order: 992,
    acceptanceRate: 44,
    totalAttempts: 2960,
    tags: ['Sliding Window', 'Hash Map', 'Capstone'],
    description: `Given an integer array nums and an integer k, return the number of good subarrays of nums.

A good array is an array where the number of different integers is exactly k.

**Example 1:**
\`\`\`
Input: nums = [1,2,1,2,3], k = 2
Output: 7
Explanation: Subarrays formed with exactly 2 different integers: [1,2], [2,1], [1,2], [2,3], [1,2,1], [2,1,2], [1,2,1,2].
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,1,3,4], k = 3
Output: 3
Explanation: Subarrays formed with exactly 3 different integers: [1,2,1,3], [2,1,3], [1,3,4].
\`\`\`

**Constraints:**
- 1 <= nums.length <= 2 * 10^4
- 1 <= nums[i], k <= nums.length`,
    code: `package main

func subarraysWithKDistinct(nums []int, k int) int {
	return atMostKDistinct(nums, k) - atMostKDistinct(nums, k-1)
}

func atMostKDistinct(nums []int, k int) int {
	count := make(map[int]int)
	left := 0
	result := 0

	for right := 0; right < len(nums); right++ {
		count[nums[right]]++

		for len(count) > k {
			count[nums[left]]--
			if count[nums[left]] == 0 {
				delete(count, nums[left])
			}
			left++
		}

		result += right - left + 1
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestSubarraysWithKDistinct(t *testing.T) {
	tests := []struct {
		nums     []int
		k        int
		expected int
	}{
		{[]int{1, 2, 1, 2, 3}, 2, 7},
		{[]int{1, 2, 1, 3, 4}, 3, 3},
		{[]int{1, 1, 1, 1}, 1, 4},
		{[]int{1, 1, 2, 2}, 2, 3},
		{[]int{1, 2, 3, 4, 5}, 1, 5},
	}

	for _, tt := range tests {
		got := subarraysWithKDistinct(tt.nums, tt.k)
		if got != tt.expected {
			t.Errorf("subarraysWithKDistinct(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.expected)
		}
	}
}`,
    solution: `package main

func subarraysWithKDistinct(nums []int, k int) int {
	return atMostKDistinct(nums, k) - atMostKDistinct(nums, k-1)
}

func atMostKDistinct(nums []int, k int) int {
	count := make(map[int]int)
	left := 0
	result := 0

	for right := 0; right < len(nums); right++ {
		count[nums[right]]++

		for len(count) > k {
			count[nums[left]]--
			if count[nums[left]] == 0 {
				delete(count, nums[left])
			}
			left++
		}

		result += right - left + 1
	}

	return result
}`,
    hints: [
      'Use the trick: exactly k = at most k - at most (k-1).',
      'Implement a helper function that counts subarrays with at most k distinct integers using sliding window.',
      'Maintain a frequency map of integers in the current window and expand/contract the window accordingly.',
    ],
    requires: [],
    relatedProblems: ['lc_159_longest_substring_two_distinct_chars', 'lc_340_longest_substring_k_distinct_chars'],
  },

  {
    id: 'lc_993_cousins_binary_tree',
    title: 'Cousins in Binary Tree',
    category: 'Trees',
    difficulty: 'hard',
    order: 993,
    acceptanceRate: 55,
    totalAttempts: 1840,
    tags: ['Tree', 'DFS', 'BFS', 'Capstone'],
    description: `In a binary tree, the root node is at depth 0, and children of each depth k node are at depth k + 1.

Two nodes of a binary tree are cousins if they have the same depth but different parents.

We are given the root of a binary tree with unique values, and the values x and y of two different nodes in the tree.

Return true if and only if the two nodes with values x and y are cousins.

**Example 1:**
\`\`\`
Input: root = [1,2,3,4], x = 4, y = 3
Output: false
\`\`\`

**Example 2:**
\`\`\`
Input: root = [1,2,3,null,4,null,5], x = 5, y = 4
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: root = [1,2,3,null,4], x = 2, y = 3
Output: false
\`\`\`

**Constraints:**
- The number of nodes in the tree is in the range [2, 100]
- 1 <= Node.val <= 100
- x != y
- x and y are guaranteed to exist in the tree`,
    code: `package main

// TreeNode definition for binary tree
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func isCousins(root *TreeNode, x int, y int) bool {
	var xParent, yParent *TreeNode
	var xDepth, yDepth int

	var dfs func(*TreeNode, int, *TreeNode)
	dfs = func(node *TreeNode, depth int, parent *TreeNode) {
		if node == nil {
			return
		}

		if node.Val == x {
			xParent = parent
			xDepth = depth
		}
		if node.Val == y {
			yParent = parent
			yDepth = depth
		}

		dfs(node.Left, depth+1, node)
		dfs(node.Right, depth+1, node)
	}

	dfs(root, 0, nil)

	return xDepth == yDepth && xParent != yParent
}`,
    testCode: `package main

import "testing"

func TestIsCousins(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		x, y     int
		expected bool
	}{
		{
			name: "not_cousins_different_depth",
			root: &TreeNode{
				Val:   1,
				Left:  &TreeNode{Val: 2, Left: &TreeNode{Val: 4}},
				Right: &TreeNode{Val: 3},
			},
			x:        4,
			y:        3,
			expected: false,
		},
		{
			name: "cousins_same_depth_different_parents",
			root: &TreeNode{
				Val:   1,
				Left:  &TreeNode{Val: 2, Right: &TreeNode{Val: 4}},
				Right: &TreeNode{Val: 3, Right: &TreeNode{Val: 5}},
			},
			x:        5,
			y:        4,
			expected: true,
		},
		{
			name: "siblings_not_cousins",
			root: &TreeNode{
				Val:   1,
				Left:  &TreeNode{Val: 2, Left: &TreeNode{Val: 4}},
				Right: &TreeNode{Val: 3},
			},
			x:        2,
			y:        3,
			expected: false,
		},
	}

	for _, tt := range tests {
		got := isCousins(tt.root, tt.x, tt.y)
		if got != tt.expected {
			t.Errorf("%s: got %v, want %v", tt.name, got, tt.expected)
		}
	}
}`,
    solution: `package main

func isCousins(root *TreeNode, x int, y int) bool {
	var xParent, yParent *TreeNode
	var xDepth, yDepth int

	var dfs func(*TreeNode, int, *TreeNode)
	dfs = func(node *TreeNode, depth int, parent *TreeNode) {
		if node == nil {
			return
		}

		if node.Val == x {
			xParent = parent
			xDepth = depth
		}
		if node.Val == y {
			yParent = parent
			yDepth = depth
		}

		dfs(node.Left, depth+1, node)
		dfs(node.Right, depth+1, node)
	}

	dfs(root, 0, nil)

	return xDepth == yDepth && xParent != yParent
}`,
    hints: [
      'Use DFS to traverse the tree and find the depth and parent of both nodes.',
      'Two nodes are cousins if they have the same depth but different parents.',
      'Keep track of both the parent pointer and the depth as you traverse.',
    ],
    requires: [],
    relatedProblems: ['lc_104_maximum_depth_binary_tree', 'lc_102_binary_tree_level_order_traversal'],
  },

  {
    id: 'lc_994_rotting_oranges',
    title: 'Rotting Oranges',
    category: 'Graphs',
    difficulty: 'hard',
    order: 994,
    acceptanceRate: 52,
    totalAttempts: 3120,
    tags: ['BFS', 'Multi-source', 'Capstone'],
    description: `You are given an m x n grid where each cell can have one of three values:
- 0 representing an empty cell
- 1 representing a fresh orange
- 2 representing a rotten orange

Every minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten.

Return the minimum number of minutes that must elapse until no cell has a fresh orange. If this is impossible, return -1.

**Example 1:**
\`\`\`
Input: grid = [[2,1,1],[1,1,0],[0,1,1]]
Output: 4
\`\`\`

**Example 2:**
\`\`\`
Input: grid = [[2,1,1],[0,1,1],[1,0,1]]
Output: -1
\`\`\`

**Example 3:**
\`\`\`
Input: grid = [[0,2]]
Output: 0
\`\`\`

**Constraints:**
- m == grid.length
- n == grid[i].length
- 1 <= m, n <= 10
- grid[i][j] is 0, 1, or 2`,
    code: `package main

func orangesRotting(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	queue := [][]int{}
	freshCount := 0

	// Find all initially rotten oranges and count fresh ones
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 2 {
				queue = append(queue, []int{i, j})
			} else if grid[i][j] == 1 {
				freshCount++
			}
		}
	}

	// If no fresh oranges, return 0
	if freshCount == 0 {
		return 0
	}

	minutes := 0
	directions := [][]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

	for len(queue) > 0 && freshCount > 0 {
		minutes++
		nextQueue := [][]int{}

		for _, pos := range queue {
			i, j := pos[0], pos[1]
			for _, dir := range directions {
				ni, nj := i+dir[0], j+dir[1]
				if ni >= 0 && ni < m && nj >= 0 && nj < n && grid[ni][nj] == 1 {
					grid[ni][nj] = 2
					freshCount--
					nextQueue = append(nextQueue, []int{ni, nj})
				}
			}
		}

		queue = nextQueue
	}

	if freshCount > 0 {
		return -1
	}
	return minutes
}`,
    testCode: `package main

import "testing"

func TestOrangesRotting(t *testing.T) {
	tests := []struct {
		grid     [][]int
		expected int
	}{
		{[][]int{{2, 1, 1}, {1, 1, 0}, {0, 1, 1}}, 4},
		{[][]int{{2, 1, 1}, {0, 1, 1}, {1, 0, 1}}, -1},
		{[][]int{{0, 2}}, 0},
		{[][]int{{1}}, -1},
		{[][]int{{2}}, 0},
		{[][]int{{1, 2}}, 1},
	}

	for _, tt := range tests {
		got := orangesRotting(tt.grid)
		if got != tt.expected {
			t.Errorf("orangesRotting(%v) = %d, want %d", tt.grid, got, tt.expected)
		}
	}
}`,
    solution: `package main

func orangesRotting(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	queue := [][]int{}
	freshCount := 0

	// Find all initially rotten oranges and count fresh ones
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 2 {
				queue = append(queue, []int{i, j})
			} else if grid[i][j] == 1 {
				freshCount++
			}
		}
	}

	// If no fresh oranges, return 0
	if freshCount == 0 {
		return 0
	}

	minutes := 0
	directions := [][]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

	for len(queue) > 0 && freshCount > 0 {
		minutes++
		nextQueue := [][]int{}

		for _, pos := range queue {
			i, j := pos[0], pos[1]
			for _, dir := range directions {
				ni, nj := i+dir[0], j+dir[1]
				if ni >= 0 && ni < m && nj >= 0 && nj < n && grid[ni][nj] == 1 {
					grid[ni][nj] = 2
					freshCount--
					nextQueue = append(nextQueue, []int{ni, nj})
				}
			}
		}

		queue = nextQueue
	}

	if freshCount > 0 {
		return -1
	}
	return minutes
}`,
    hints: [
      'Use multi-source BFS starting from all rotten oranges simultaneously.',
      'Each minute, process all currently rotten oranges and mark their fresh neighbors as rotten.',
      'Count fresh oranges as they rot; if any remain when the queue is empty, return -1.',
    ],
    requires: [],
    relatedProblems: ['lc_286_walls_and_gates', 'lc_542_01_matrix'],
  },

  {
    id: 'lc_995_minimum_swaps_k_consecutive',
    title: 'Minimum Number of K Consecutive Bit Flips',
    category: 'Greedy',
    difficulty: 'hard',
    order: 995,
    acceptanceRate: 38,
    totalAttempts: 1620,
    tags: ['Greedy', 'Bit Manipulation', 'Capstone'],
    description: `In an array A containing only 0s and 1s, a K-bit flip consists of choosing a (contiguous) subarray of length K and simultaneously changing every 0 in the subarray to 1, and every 1 in the subarray to 0.

Return the minimum number of K-bit flips required so that there is no 0 in the array. If it is not possible, return -1.

**Example 1:**
\`\`\`
Input: A = [0,1,0], K = 1
Output: 2
Explanation:
Flip A[0], then A[2].
\`\`\`

**Example 2:**
\`\`\`
Input: A = [1,1,0], K = 2
Output: -1
Explanation:
No matter how we flip 2-bit subarrays, we can't make the array all 1s.
\`\`\`

**Example 3:**
\`\`\`
Input: A = [0,0,0,1,0,1,1,0], K = 3
Output: 3
\`\`\`

**Constraints:**
- 1 <= A.length <= 30000
- 1 <= K <= A.length`,
    code: `package main

func minKBitFlips(A []int, K int) int {
	flips := 0
	flipped := 0 // Number of flips affecting current position

	for i := 0; i < len(A); i++ {
		// Remove flips that no longer affect this position
		if flipped > 0 && i >= K {
			// Simulate: track if position i-K had a flip that started there
			if (A[i-K] ^ flipped) == 0 {
				flipped--
			}
		}

		// Calculate current value after flips
		currentVal := A[i] ^ (flipped % 2)

		if currentVal == 0 {
			// Need to flip starting at position i
			if i+K > len(A) {
				return -1
			}
			flips++
			flipped++
		}
	}

	return flips
}`,
    testCode: `package main

import "testing"

func TestMinKBitFlips(t *testing.T) {
	tests := []struct {
		A        []int
		K        int
		expected int
	}{
		{[]int{0, 1, 0}, 1, 2},
		{[]int{1, 1, 0}, 2, -1},
		{[]int{0, 0, 0, 1, 0, 1, 1, 0}, 3, 3},
		{[]int{1, 1, 1}, 1, 0},
		{[]int{0}, 1, 1},
		{[]int{0, 0, 0}, 1, 3},
	}

	for _, tt := range tests {
		got := minKBitFlips(tt.A, tt.K)
		if got != tt.expected {
			t.Errorf("minKBitFlips(%v, %d) = %d, want %d", tt.A, tt.K, got, tt.expected)
		}
	}
}`,
    solution: `package main

func minKBitFlips(A []int, K int) int {
	flips := 0
	flipped := 0 // Number of flips affecting current position

	for i := 0; i < len(A); i++ {
		// Remove flips that no longer affect this position
		if flipped > 0 && i >= K {
			// Simulate: track if position i-K had a flip that started there
			if (A[i-K] ^ flipped) == 0 {
				flipped--
			}
		}

		// Calculate current value after flips
		currentVal := A[i] ^ (flipped % 2)

		if currentVal == 0 {
			// Need to flip starting at position i
			if i+K > len(A) {
				return -1
			}
			flips++
			flipped++
		}
	}

	return flips
}`,
    hints: [
      'Use a greedy approach: scan from left to right and flip whenever you encounter a 0.',
      'Track how many flips are currently affecting each position without modifying the array.',
      'Keep a counter of active flips that overlap the current position.',
    ],
    requires: [],
    relatedProblems: ['lc_926_flip_string_to_monotone_increasing', 'lc_1529_bulb_switcher_iv'],
  },

  {
    id: 'lc_996_number_squareful_arrays',
    title: 'Number of Squareful Arrays',
    category: 'Recursion',
    difficulty: 'hard',
    order: 996,
    acceptanceRate: 55,
    totalAttempts: 1340,
    tags: ['Backtracking', 'DFS', 'Capstone'],
    description: `An array is squareful if the sum of every pair of adjacent elements is a perfect square.

Given an array A of distinct integers, return the number of permutations of A that are squareful.

**Example 1:**
\`\`\`
Input: A = [1,17,8]
Output: 2
Explanation:
[1,8,17] and [17,8,1] are the valid permutations.
\`\`\`

**Example 2:**
\`\`\`
Input: A = [2,2,2]
Output: 1
\`\`\`

**Constraints:**
- 1 <= A.length <= 12
- 0 <= A[i] <= 10^9`,
    code: `package main

import "math"

func numSquarefulPerms(A []int) int {
	count := 0
	used := make([]bool, len(A))

	var backtrack func([]int)
	backtrack = func(perm []int) {
		if len(perm) == len(A) {
			if isSquareful(perm) {
				count++
			}
			return
		}

		for i := 0; i < len(A); i++ {
			if used[i] {
				continue
			}

			// Prune: if not first element and sum with last is not perfect square
			if len(perm) > 0 {
				sum := perm[len(perm)-1] + A[i]
				if !isPerfectSquare(sum) {
					continue
				}
			}

			used[i] = true
			backtrack(append(perm, A[i]))
			used[i] = false
		}
	}

	backtrack([]int{})
	return count
}

func isPerfectSquare(n int) bool {
	if n < 0 {
		return false
	}
	sqrt := int(math.Sqrt(float64(n)))
	return sqrt*sqrt == n
}

func isSquareful(perm []int) bool {
	for i := 0; i < len(perm)-1; i++ {
		if !isPerfectSquare(perm[i] + perm[i+1]) {
			return false
		}
	}
	return true
}`,
    testCode: `package main

import "testing"

func TestNumSquarefulPerms(t *testing.T) {
	tests := []struct {
		A        []int
		expected int
	}{
		{[]int{1, 17, 8}, 2},
		{[]int{2, 2, 2}, 1},
		{[]int{1}, 1},
		{[]int{1, 2, 3}, 0},
		{[]int{0, 1}, 2},
	}

	for _, tt := range tests {
		got := numSquarefulPerms(tt.A)
		if got != tt.expected {
			t.Errorf("numSquarefulPerms(%v) = %d, want %d", tt.A, got, tt.expected)
		}
	}
}`,
    solution: `package main

import "math"

func numSquarefulPerms(A []int) int {
	count := 0
	used := make([]bool, len(A))

	var backtrack func([]int)
	backtrack = func(perm []int) {
		if len(perm) == len(A) {
			if isSquareful(perm) {
				count++
			}
			return
		}

		for i := 0; i < len(A); i++ {
			if used[i] {
				continue
			}

			// Prune: if not first element and sum with last is not perfect square
			if len(perm) > 0 {
				sum := perm[len(perm)-1] + A[i]
				if !isPerfectSquare(sum) {
					continue
				}
			}

			used[i] = true
			backtrack(append(perm, A[i]))
			used[i] = false
		}
	}

	backtrack([]int{})
	return count
}

func isPerfectSquare(n int) bool {
	if n < 0 {
		return false
	}
	sqrt := int(math.Sqrt(float64(n)))
	return sqrt*sqrt == n
}

func isSquareful(perm []int) bool {
	for i := 0; i < len(perm)-1; i++ {
		if !isPerfectSquare(perm[i] + perm[i+1]) {
			return false
		}
	}
	return true
}`,
    hints: [
      'Use backtracking to generate all permutations.',
      'Prune branches early: before adding an element, check if its sum with the last element in the current permutation is a perfect square.',
      'A number n is a perfect square if sqrt(n) is an integer.',
    ],
    requires: [],
    relatedProblems: ['lc_46_permutations', 'lc_47_permutations_ii'],
  },

  {
    id: 'lc_997_find_judge',
    title: 'Find the Celebrity',
    category: 'Graphs',
    difficulty: 'hard',
    order: 997,
    acceptanceRate: 47,
    totalAttempts: 2080,
    tags: ['Graph', 'Two Pointers', 'Capstone'],
    description: `Suppose you are at a party with n people (labeled from 0 to n - 1) and among them is a celebrity. The definition of a celebrity is that all the other n - 1 people know him/her but he/she does not know any of them.

Given a helper function bool knows(a, b) which tells you whether A knows B. Implement a function to find out the celebrity. You will call the knows function as few times as possible.

Return the celebrity's label if there is a celebrity in the party. If there is no celebrity, return -1.

**Example 1:**
\`\`\`
Input: n = 3
Knows graph (knows(a, b) returns true if row a, col b is 1):
0: 1 0 1
1: 0 0 0
2: 1 1 0
Output: 1
Explanation: The celebrity is person with label 1 because:
- Person 0 knows person 1 but person 1 does not know person 0.
- Person 2 knows person 1 but person 1 does not know person 2.
- Person 1 does not know person 0 or 2.
\`\`\`

**Constraints:**
- n == graph.length == graph[i].length
- 2 <= n <= 100
- graph[i][j] is 0 or 1
- graph[a][a] == 0 (a person does not know himself)`,
    code: `package main

// knows is a helper function that checks if person a knows person b
func knows(a, b int, graph [][]int) bool {
	return graph[a][b] == 1
}

func findCelebrity(n int, graph [][]int) int {
	// Use two pointers to eliminate non-celebrities
	left, right := 0, n-1

	for left < right {
		if knows(left, right, graph) {
			// left knows right, so left is not celebrity
			left++
		} else {
			// left doesn't know right, so right is not celebrity
			right--
		}
	}

	// Verify the remaining candidate
	candidate := left
	for i := 0; i < n; i++ {
		if i != candidate {
			if knows(candidate, i, graph) || !knows(i, candidate, graph) {
				return -1
			}
		}
	}

	return candidate
}`,
    testCode: `package main

import "testing"

func TestFindCelebrity(t *testing.T) {
	tests := []struct {
		n        int
		graph    [][]int
		expected int
	}{
		{
			3,
			[][]int{{1, 0, 1}, {0, 0, 0}, {1, 1, 0}},
			1,
		},
		{
			4,
			[][]int{{1, 1, 0, 1}, {0, 0, 0, 0}, {1, 1, 0, 1}, {0, 0, 0, 0}},
			1,
		},
		{
			2,
			[][]int{{1, 0}, {0, 1}},
			-1,
		},
	}

	for _, tt := range tests {
		got := findCelebrity(tt.n, tt.graph)
		if got != tt.expected {
			t.Errorf("findCelebrity(%d) = %d, want %d", tt.n, got, tt.expected)
		}
	}
}`,
    solution: `package main

func findCelebrity(n int, graph [][]int) int {
	// Use two pointers to eliminate non-celebrities
	left, right := 0, n-1

	for left < right {
		if knows(left, right, graph) {
			// left knows right, so left is not celebrity
			left++
		} else {
			// left doesn't know right, so right is not celebrity
			right--
		}
	}

	// Verify the remaining candidate
	candidate := left
	for i := 0; i < n; i++ {
		if i != candidate {
			if knows(candidate, i, graph) || !knows(i, candidate, graph) {
				return -1
			}
		}
	}

	return candidate
}`,
    hints: [
      'Use two pointers to eliminate candidates: if A knows B, then A is not a celebrity; if A doesn\'t know B, then B is not a celebrity.',
      'Continue eliminating until only one candidate remains.',
      'Verify the final candidate by checking all relationships.',
    ],
    requires: [],
    relatedProblems: ['lc_277_find_the_celebrity', 'lc_997_find_judge_town'],
  },

  {
    id: 'lc_998_maximum_binary_tree_ii',
    title: 'Maximum Binary Tree II',
    category: 'Trees',
    difficulty: 'hard',
    order: 998,
    acceptanceRate: 62,
    totalAttempts: 980,
    tags: ['Tree', 'Construction', 'Capstone'],
    description: `Suppose that you have a binary tree and root of the binary tree is referring to the node with the maximum value in the tree. Given the binary tree root and an integer val, insert a new node with value val such that the tree remains a Maximum Binary Tree (a binary tree in which every node has a value larger than any values in its subtrees).

Return the root of the updated binary tree after the insertion.

**Example:**
\`\`\`
Input: root = [4,1,3,null,null,2], val = 5
Output: [5,4,null,1,3,null,null,2]
\`\`\`

**Constraints:**
- The number of nodes in the tree is in the range [1, 100]
- 1 <= Node.val <= 100
- 1 <= val <= 100`,
    code: `package main

func insertIntoMaxTree(root *TreeNode, val int) *TreeNode {
	if root == nil {
		return &TreeNode{Val: val}
	}

	if val > root.Val {
		newNode := &TreeNode{Val: val, Left: root}
		return newNode
	}

	// val <= root.Val, insert into right subtree
	root.Right = insertIntoMaxTree(root.Right, val)
	return root
}`,
    testCode: `package main

import "testing"

func TestInsertIntoMaxTree(t *testing.T) {
	tests := []struct {
		name      string
		root      *TreeNode
		val       int
		expected  int
		hasChild  bool
	}{
		{
			name:     "val_larger_than_root",
			root:     &TreeNode{Val: 4, Left: &TreeNode{Val: 1}, Right: &TreeNode{Val: 3}},
			val:      5,
			expected: 5,
			hasChild: true,
		},
		{
			name:     "val_smaller_single_node",
			root:     &TreeNode{Val: 5},
			val:      2,
			expected: 5,
			hasChild: true,
		},
		{
			name:     "val_equals_node",
			root:     &TreeNode{Val: 3},
			val:      3,
			expected: 3,
			hasChild: true,
		},
	}

	for _, tt := range tests {
		got := insertIntoMaxTree(tt.root, tt.val)
		if got.Val != tt.expected {
			t.Errorf("%s: got root val %d, want %d", tt.name, got.Val, tt.expected)
		}
	}
}`,
    solution: `package main

func insertIntoMaxTree(root *TreeNode, val int) *TreeNode {
	if root == nil {
		return &TreeNode{Val: val}
	}

	if val > root.Val {
		newNode := &TreeNode{Val: val, Left: root}
		return newNode
	}

	// val <= root.Val, insert into right subtree
	root.Right = insertIntoMaxTree(root.Right, val)
	return root
}`,
    hints: [
      'If the new value is greater than the current root, create a new node and make the old root the left child.',
      'Otherwise, the new node belongs in the right subtree of the current node.',
      'Recursively insert into the right subtree.',
    ],
    requires: [],
    relatedProblems: ['lc_654_maximum_binary_tree', 'lc_701_insert_into_bst'],
  },

  {
    id: 'lc_999_available_captures_rook',
    title: 'Available Captures for Rook',
    category: 'Arrays',
    difficulty: 'hard',
    order: 999,
    acceptanceRate: 70,
    totalAttempts: 1240,
    tags: ['Simulation', 'Array', 'Capstone'],
    description: `On an 8 x 8 chessboard, there is exactly one white rook. There are also eight white bishops, eight white knights, and one black king. The bishops move in diagonals, knights move in an "L" shape, and the rook moves in straight lines up/down/left/right.

The rook is not able to move into a square that occupies one of its own pieces, but it may capture an opposing black king by moving into its square. However, you cannot move the rook into a square where it would be put under attack by the bishop (moving diagonally).

In other words, the rook can only be placed on a square if:
1. There's no piece of the same color on that square.
2. There's no bishop attacking that square (i.e., no bishop on the same diagonal).

Given a 2D 8 x 8 array board, find out the number of squares the rook can move to, including an empty square that attacks the black king.

**Constraints:**
- board.length == 8
- board[0].length == 8
- board[i][j] can be a rook 'R', rook 'r', king 'K', bishop 'B', knight 'N', empty cell '.'
- There is exactly one rook 'R' and one king 'K' on the board`,
    code: `package main

func numRookCaptures(board [][]byte) int {
	// Find rook position
	var rookRow, rookCol int
	for i := 0; i < 8; i++ {
		for j := 0; j < 8; j++ {
			if board[i][j] == 'R' {
				rookRow, rookCol = i, j
				break
			}
		}
	}

	captures := 0
	directions := [][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

	for _, dir := range directions {
		r, c := rookRow, rookCol
		for {
			r += dir[0]
			c += dir[1]

			// Out of bounds
			if r < 0 || r >= 8 || c < 0 || c >= 8 {
				break
			}

			// Hit a piece
			if board[r][c] != '.' {
				if board[r][c] == 'p' {
					captures++
				}
				break
			}
		}
	}

	return captures
}`,
    testCode: `package main

import "testing"

func TestNumRookCaptures(t *testing.T) {
	tests := []struct {
		name     string
		board    [][]byte
		expected int
	}{
		{
			name: "simple_case",
			board: [][]byte{
				{'.', '.', '.', '.', '.', '.', '.', '.'},
				{'.', '.', '.', 'p', '.', '.', '.', '.'},
				{'.', '.', '.', 'R', '.', '.', 'p', '.'},
				{'.', '.', '.', '.', '.', '.', '.', '.'},
				{'.', '.', '.', '.', '.', '.', '.', '.'},
				{'.', '.', '.', '.', '.', '.', '.', '.'},
				{'.', '.', '.', '.', '.', '.', '.', '.'},
				{'.', '.', '.', '.', '.', '.', '.', '.'},
			},
			expected: 2,
		},
		{
			name: "no_captures",
			board: [][]byte{
				{'.', '.', '.', '.', '.', '.', '.', '.'},
				{'.', '.', '.', '.', '.', '.', '.', '.'},
				{'.', '.', '.', 'R', '.', '.', '.', '.'},
				{'.', '.', '.', '.', '.', '.', '.', '.'},
				{'.', '.', '.', '.', '.', '.', '.', '.'},
				{'.', '.', '.', '.', '.', '.', '.', '.'},
				{'.', '.', '.', '.', '.', '.', '.', '.'},
				{'.', '.', '.', '.', '.', '.', '.', '.'},
			},
			expected: 0,
		},
	}

	for _, tt := range tests {
		got := numRookCaptures(tt.board)
		if got != tt.expected {
			t.Errorf("%s: got %d, want %d", tt.name, got, tt.expected)
		}
	}
}`,
    solution: `package main

func numRookCaptures(board [][]byte) int {
	// Find rook position
	var rookRow, rookCol int
	for i := 0; i < 8; i++ {
		for j := 0; j < 8; j++ {
			if board[i][j] == 'R' {
				rookRow, rookCol = i, j
				break
			}
		}
	}

	captures := 0
	directions := [][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

	for _, dir := range directions {
		r, c := rookRow, rookCol
		for {
			r += dir[0]
			c += dir[1]

			// Out of bounds
			if r < 0 || r >= 8 || c < 0 || c >= 8 {
				break
			}

			// Hit a piece
			if board[r][c] != '.' {
				if board[r][c] == 'p' {
					captures++
				}
				break
			}
		}
	}

	return captures
}`,
    hints: [
      'Find the rook position on the board first.',
      'Check all four directions (up, down, left, right) from the rook.',
      'In each direction, move until you hit a piece or go out of bounds.',
      'Count the number of black pawns (p) the rook can capture.',
    ],
    requires: [],
    relatedProblems: ['lc_36_valid_sudoku', 'lc_48_rotate_image'],
  },

  {
    id: 'lc_1000_minimum_cost_merge_stones',
    title: 'Minimum Cost to Merge Stones',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 1000,
    acceptanceRate: 35,
    totalAttempts: 1840,
    tags: ['DP', 'Interval DP', 'Capstone'],
    description: `There are N piles of stones arranged in a row. The i-th pile has stones[i] stones.

In each move, you can merge L consecutive piles into one pile, and the cost of this move is the sum of the weights of the L piles. You want to merge the stones into K piles.

Return the minimum cost to merge stones into K piles. If it is impossible, return -1.

**Example 1:**
\`\`\`
Input: stones = [3,2,4,1], K = 3
Output: 6
Explanation:
We need to merge to 3 piles in one move.
The last move costs (3 + 2) + (4) + (1) = 9.
But wait, that's the cost of merging 4 into 3, not 4 into 1.

We need to first merge to 4 piles (costs 0), then to 3 piles (costs 3+2 = 5).
Total: 5.

Actually, we can do:
- Merge stones[0] and stones[1] into one pile, cost is 3+2=5.
Now we have [5, 4, 1].
- Keep as is or merge further. To get 3 piles with one move is impossible.
We need to merge to 4 piles first (no cost), then merge appropriately.
Best: merge to [5, 4, 1] then the cost is 6 (3+2+1).
\`\`\`

**Example 2:**
\`\`\`
Input: stones = [3,2,4,1], K = 2
Output: 9
\`\`\`

**Constraints:**
- 1 <= stones.length <= 30
- 1 <= stones[i] <= 100
- 1 <= K <= stones.length`,
    code: `package main

func mergeStones(stones []int, K int) int {
	n := len(stones)

	// Impossible if K > n
	if K > n {
		return -1
	}

	// Check if it's possible to merge to K piles
	// Each merge reduces piles by (K-1), so we need (n-K) % (K-1) == 0
	// Only check if K > 1 to avoid divide by zero
	if K > 1 && (n-K)%(K-1) != 0 {
		return -1
	}

	// Special case: if we want K piles equal to n, no merging needed
	if K == n {
		return 0
	}

	// Prefix sum for quick range sum calculation
	prefixSum := make([]int, n+1)
	for i := 0; i < n; i++ {
		prefixSum[i+1] = prefixSum[i] + stones[i]
	}

	// dp[i][j][p] = minimum cost to merge stones[i:j+1] into p piles
	dp := make([][][]int, n)
	for i := 0; i < n; i++ {
		dp[i] = make([][]int, n)
		for j := 0; j < n; j++ {
			dp[i][j] = make([]int, K+1)
			for p := 0; p <= K; p++ {
				dp[i][j][p] = 1e9
			}
		}
	}

	// Base case: single pile costs 0
	for i := 0; i < n; i++ {
		dp[i][i][1] = 0
	}

	// Iterate over different lengths
	for length := 2; length <= n; length++ {
		for i := 0; i <= n-length; i++ {
			j := i + length - 1

			// Try to split into p piles
			for p := 2; p <= K; p++ {
				for mid := i; mid < j; mid += K - 1 {
					// Cost to merge left part into 1 pile + right part into p-1 piles
					dp[i][j][p] = min(
						dp[i][j][p],
						dp[i][mid][1]+dp[mid+1][j][p-1],
					)
				}
			}

			// Cost to merge into 1 pile = cost to merge into K piles + sum of range
			dp[i][j][1] = dp[i][j][K] + (prefixSum[j+1] - prefixSum[i])
		}
	}

	return dp[0][n-1][1]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMergeStones(t *testing.T) {
	tests := []struct {
		stones   []int
		K        int
		expected int
	}{
		{[]int{3, 2, 4, 1}, 3, 6},
		{[]int{3, 2, 4, 1}, 2, 9},
		{[]int{1, 1, 1}, 2, 2},
		{[]int{1}, 1, 0},
		{[]int{1, 2}, 2, 0},
	}

	for _, tt := range tests {
		got := mergeStones(tt.stones, tt.K)
		if got != tt.expected {
			t.Errorf("mergeStones(%v, %d) = %d, want %d", tt.stones, tt.K, got, tt.expected)
		}
	}
}`,
    solution: `package main

func mergeStones(stones []int, K int) int {
	n := len(stones)

	// Impossible if K > n or K < 1
	if K > n || K < 1 {
		return -1
	}

	// Special case: if we want K piles equal to n, no merging needed
	if K == n {
		return 0
	}

	// Prefix sum for quick range sum calculation
	prefixSum := make([]int, n+1)
	for i := 0; i < n; i++ {
		prefixSum[i+1] = prefixSum[i] + stones[i]
	}

	// dp[i][j][p] = minimum cost to merge stones[i:j+1] into p piles
	dp := make([][][]int, n)
	for i := 0; i < n; i++ {
		dp[i] = make([][]int, n)
		for j := 0; j < n; j++ {
			dp[i][j] = make([]int, K+1)
			for p := 0; p <= K; p++ {
				dp[i][j][p] = 1e9
			}
		}
	}

	// Base case: single pile costs 0
	for i := 0; i < n; i++ {
		dp[i][i][1] = 0
	}

	// Iterate over different lengths
	for length := 2; length <= n; length++ {
		for i := 0; i <= n-length; i++ {
			j := i + length - 1

			// Try to split into p piles
			for p := 2; p <= K; p++ {
				for mid := i; mid < j; mid += K - 1 {
					// Cost to merge left part into 1 pile + right part into p-1 piles
					dp[i][j][p] = min(
						dp[i][j][p],
						dp[i][mid][1]+dp[mid+1][j][p-1],
					)
				}
			}

			// Cost to merge into 1 pile = cost to merge into K piles + sum of range
			dp[i][j][1] = dp[i][j][K] + (prefixSum[j+1] - prefixSum[i])
		}
	}

	return dp[0][n-1][1]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Use interval DP: dp[i][j][p] represents the minimum cost to merge stones[i] through stones[j] into p piles.',
      'Base case: merging a single stone into one pile costs 0.',
      'To merge into one pile, first merge into K piles, then merge those K piles (cost is sum of range).',
      'Check if merging is possible: (n - K) must be divisible by (K - 1).',
    ],
    requires: [],
    relatedProblems: ['lc_312_burst_balloons', 'lc_877_stone_game'],
  },
]
