import { Problem } from '../types'

/**
 * Advanced Binary Tree Problems 146-160
 * High-quality LeetCode problems focused on complex tree traversals,
 * path problems, and tree transformation algorithms
 */
export const PROBLEMS_TREES_146_160: Problem[] = [
  {
    id: 'lc_257_binary_tree_paths',
    title: 'Binary Tree Paths',
    category: 'Trees',
    difficulty: 'easy',
    order: 146,
    acceptanceRate: 56.8,
    totalAttempts: 1250000,
    tags: ['tree', 'dfs', 'recursion', 'string', 'backtracking'],
    description: `Given the root of a binary tree, return all root-to-leaf paths as strings.

Each path should be of the form: value1->value2->...->valueN

Example 1:
Input: root = [1,2,3]
Output: ["1->2","1->3"]

Example 2:
Input: root = [1,2,3,null,4]
Output: ["1->2->4","1->3"]

Constraints:
- The number of nodes in the tree is in the range [1, 100].
- -100 <= Node.val <= 100`,
    code: `package main

import "strconv"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func binaryTreePaths(root *TreeNode) []string {
	result := []string{}
	if root != nil {
		dfs(root, "", &result)
	}
	return result
}

func dfs(node *TreeNode, path string, result *[]string) {
	if node == nil {
		return
	}

	valStr := strconv.Itoa(node.Val)
	if path == "" {
		path = valStr
	} else {
		path += "->" + valStr
	}

	if node.Left == nil && node.Right == nil {
		*result = append(*result, path)
		return
	}

	dfs(node.Left, path, result)
	dfs(node.Right, path, result)
}`,
    testCode: `package main

import (
	"sort"
	"testing"
)

func deepEqualStr(a, b []string) bool {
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

func TestBinaryTreePaths(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected []string
	}{
		{
			name: "simple tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			expected: []string{"1->2", "1->3"},
		},
		{
			name: "tree with four nodes",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Right: &TreeNode{Val: 4},
				},
				Right: &TreeNode{Val: 3},
			},
			expected: []string{"1->2->4", "1->3"},
		},
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			expected: []string{"1"},
		},
		{
			name: "left skewed",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
				},
			},
			expected: []string{"1->2->3"},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := binaryTreePaths(tt.root)
			sort.Strings(result)
			sort.Strings(tt.expected)
			if !deepEqualStr(result, tt.expected) {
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

func binaryTreePaths(root *TreeNode) []string {
	result := []string{}
	if root != nil {
		dfs(root, "", &result)
	}
	return result
}

func dfs(node *TreeNode, path string, result *[]string) {
	if node == nil {
		return
	}

	valStr := strconv.Itoa(node.Val)
	if path == "" {
		path = valStr
	} else {
		path += "->" + valStr
	}

	if node.Left == nil && node.Right == nil {
		*result = append(*result, path)
		return
	}

	dfs(node.Left, path, result)
	dfs(node.Right, path, result)
}`,
    hints: [
      'Use DFS to traverse from root to every leaf',
      'Build the path string as you traverse down the tree',
      'When you reach a leaf (both children are nil), add the complete path to result',
      'Use backtracking pattern to explore all paths',
    ],
    requires: [],
    relatedProblems: ['lc_113', 'lc_437', 'lc_988'],
  },
  {
    id: 'lc_124_binary_tree_max_path_sum',
    title: 'Binary Tree Maximum Path Sum',
    category: 'Trees',
    difficulty: 'hard',
    order: 147,
    acceptanceRate: 40.2,
    totalAttempts: 2100000,
    tags: ['tree', 'dfs', 'recursion', 'dynamic-programming'],
    description: `A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. A node can only appear in the sequence at most once. Note that the path does not need to pass through the root.

The path sum of a path is the sum of the node's values in the path.

Given the root of a binary tree, return the maximum path sum of any non-empty path.

Example 1:
Input: root = [1,2,3]
Output: 6
Explanation: The optimal path is 2 -> 1 -> 3 with a path sum of 2 + 1 + 3 = 6.

Example 2:
Input: root = [-10,9,20,null,null,15,7]
Output: 42
Explanation: The optimal path is 15 -> 20 -> 7 with a path sum of 15 + 20 + 7 = 42.

Constraints:
- The number of nodes in the tree is in the range [1, 10^4].
- -1000 <= Node.val <= 1000`,
    code: `package main

import "math"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func maxPathSum(root *TreeNode) int {
	maxSum := math.MinInt64
	dfs(root, &maxSum)
	return maxSum
}

func dfs(node *TreeNode, maxSum *int) int {
	if node == nil {
		return 0
	}

	leftMax := maxOf(0, dfs(node.Left, maxSum))
	rightMax := maxOf(0, dfs(node.Right, maxSum))

	pathSum := node.Val + leftMax + rightMax
	*maxSum = maxOf(*maxSum, pathSum)

	return node.Val + maxOf(leftMax, rightMax)
}

func maxOf(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMaxPathSum(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected int
	}{
		{
			name: "simple tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			expected: 6,
		},
		{
			name: "negative values",
			root: &TreeNode{
				Val: -10,
				Left: &TreeNode{Val: 9},
				Right: &TreeNode{
					Val: 20,
					Left: &TreeNode{Val: 15},
					Right: &TreeNode{Val: 7},
				},
			},
			expected: 42,
		},
		{
			name: "single node negative",
			root: &TreeNode{Val: -3},
			expected: -3,
		},
		{
			name: "all negative",
			root: &TreeNode{
				Val: -2,
				Left: &TreeNode{Val: -1},
				Right: &TreeNode{Val: -3},
			},
			expected: -1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := maxPathSum(tt.root)
			if result != tt.expected {
				t.Errorf("got %v, want %v", result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

import "math"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func maxPathSum(root *TreeNode) int {
	maxSum := math.MinInt64
	dfs(root, &maxSum)
	return maxSum
}

func dfs(node *TreeNode, maxSum *int) int {
	if node == nil {
		return 0
	}

	leftMax := maxOf(0, dfs(node.Left, maxSum))
	rightMax := maxOf(0, dfs(node.Right, maxSum))

	pathSum := node.Val + leftMax + rightMax
	*maxSum = maxOf(*maxSum, pathSum)

	return node.Val + maxOf(leftMax, rightMax)
}

func maxOf(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'For each node, track the maximum path sum that includes that node',
      'Also track the maximum sum seen so far across the entire tree',
      'At each node, calculate: max path through this node = node.val + max(0, left) + max(0, right)',
      'Return max(0, left_sum) + node.val for parent to use (cannot use both children for parent path)',
    ],
    requires: [],
    relatedProblems: ['lc_112', 'lc_113', 'lc_437'],
  },
  {
    id: 'lc_968_binary_tree_cameras',
    title: 'Binary Tree Cameras',
    category: 'Trees',
    difficulty: 'hard',
    order: 148,
    acceptanceRate: 35.6,
    totalAttempts: 950000,
    tags: ['tree', 'dfs', 'greedy', 'dynamic-programming'],
    description: `Given the root of a binary tree, we install a camera on each node of the tree. Each camera at a node can monitor its parent, itself, and its immediate children.

Return the minimum number of cameras needed to monitor all nodes of the tree.

Example 1:
Input: root = [0,0,null,0,0]
Output: 1

Example 2:
Input: root = [0,0,null,0,null,0,null,null,0]
Output: 2

Constraints:
- The number of nodes in the tree is in the range [1, 1000].
- Node.val is 0.`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func minCameraCover(root *TreeNode) int {
	cameras := 0
	dfs(root, &cameras)
	return cameras
}

func dfs(node *TreeNode, cameras *int) int {
	if node == nil {
		return 1
	}

	left := dfs(node.Left, cameras)
	right := dfs(node.Right, cameras)

	// If any child is not covered, place camera at current node
	if left == 0 || right == 0 {
		*cameras++
		return 2
	}

	// If any child has camera, current is covered
	if left == 2 || right == 2 {
		return 1
	}

	// Both children are covered but don't have cameras
	return 0
}`,
    testCode: `package main

import "testing"

func TestMinCameraCover(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected int
	}{
		{
			name: "camera at root",
			root: &TreeNode{
				Val: 0,
				Left: &TreeNode{Val: 0},
				Right: &TreeNode{
					Val: 0,
					Left: &TreeNode{Val: 0},
					Right: &TreeNode{Val: 0},
				},
			},
			expected: 1,
		},
		{
			name: "two cameras needed",
			root: &TreeNode{
				Val: 0,
				Left: &TreeNode{Val: 0},
				Right: &TreeNode{
					Val: 0,
					Left: &TreeNode{Val: 0},
					Right: &TreeNode{
						Val: 0,
						Left: &TreeNode{Val: 0},
					},
				},
			},
			expected: 2,
		},
		{
			name: "single node",
			root: &TreeNode{Val: 0},
			expected: 1,
		},
		{
			name: "linear tree",
			root: &TreeNode{
				Val: 0,
				Right: &TreeNode{
					Val: 0,
					Right: &TreeNode{Val: 0},
				},
			},
			expected: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := minCameraCover(tt.root)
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

func minCameraCover(root *TreeNode) int {
	cameras := 0
	dfs(root, &cameras)
	return cameras
}

func dfs(node *TreeNode, cameras *int) int {
	if node == nil {
		return 1
	}

	left := dfs(node.Left, cameras)
	right := dfs(node.Right, cameras)

	// If any child is not covered, place camera at current node
	if left == 0 || right == 0 {
		*cameras++
		return 2
	}

	// If any child has camera, current is covered
	if left == 2 || right == 2 {
		return 1
	}

	// Both children are covered but don't have cameras
	return 0
}`,
    hints: [
      'Use three states: 0=uncovered, 1=covered (no camera), 2=has camera',
      'Process tree bottom-up (post-order traversal)',
      'If child is uncovered, place camera at parent',
      'Greedy approach: delay camera placement as long as possible',
    ],
    requires: [],
    relatedProblems: ['lc_337', 'lc_1145'],
  },
  {
    id: 'lc_337_house_robber_iii',
    title: 'House Robber III',
    category: 'Trees',
    difficulty: 'medium',
    order: 149,
    acceptanceRate: 56.4,
    totalAttempts: 850000,
    tags: ['tree', 'dfs', 'dynamic-programming', 'recursion'],
    description: `The thief is planning to rob houses represented by a binary tree. If the thief robs the house at node, they cannot rob any of its direct children. Return the maximum amount of money the thief can rob.

Example 1:
Input: root = [3,2,3,null,3,null,1]
Output: 7
Explanation: Maximum sum is 3 + 3 + 1 = 7 (rob nodes with values 3, 3, 1)

Example 2:
Input: root = [3,4,5,1,3,null,1]
Output: 9
Explanation: Maximum sum is 4 + 5 = 9 (rob nodes with values 4 and 5)

Constraints:
- The number of nodes in the tree is in the range [1, 10^4].
- 0 <= Node.val <= 10^4`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func rob(root *TreeNode) int {
	result := dfsRob(root)
	if result[1] > result[0] {
		return result[1]
	}
	return result[0]
}

func dfsRob(node *TreeNode) [2]int {
	if node == nil {
		return [2]int{0, 0}
	}

	left := dfsRob(node.Left)
	right := dfsRob(node.Right)

	// notRobbedMax = max of children if we don't rob current
	notRobbedMax := maxOf(left[0], left[1]) + maxOf(right[0], right[1])

	// robbedMax = current + max of grandchildren
	robbedMax := node.Val
	if node.Left != nil {
		leftLeft := dfsRob(node.Left.Left)
		leftRight := dfsRob(node.Left.Right)
		robbedMax += maxOf(leftLeft[0], leftLeft[1]) + maxOf(leftRight[0], leftRight[1])
	}
	if node.Right != nil {
		rightLeft := dfsRob(node.Right.Left)
		rightRight := dfsRob(node.Right.Right)
		robbedMax += maxOf(rightLeft[0], rightLeft[1]) + maxOf(rightRight[0], rightRight[1])
	}

	return [2]int{notRobbedMax, robbedMax}
}

func maxOf(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestRobHouse(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected int
	}{
		{
			name: "simple tree",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 2, Right: &TreeNode{Val: 3}},
				Right: &TreeNode{Val: 3, Right: &TreeNode{Val: 1}},
			},
			expected: 7,
		},
		{
			name: "larger tree",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{
					Val: 4,
					Left: &TreeNode{Val: 1},
					Right: &TreeNode{Val: 3},
				},
				Right: &TreeNode{
					Val: 5,
					Right: &TreeNode{Val: 1},
				},
			},
			expected: 9,
		},
		{
			name: "single node",
			root: &TreeNode{Val: 5},
			expected: 5,
		},
		{
			name: "two nodes",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 2},
			},
			expected: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := rob(tt.root)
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

func rob(root *TreeNode) int {
	result := dfsRob(root)
	if result[1] > result[0] {
		return result[1]
	}
	return result[0]
}

func dfsRob(node *TreeNode) [2]int {
	if node == nil {
		return [2]int{0, 0}
	}

	left := dfsRob(node.Left)
	right := dfsRob(node.Right)

	// notRobbedMax = max of children if we don't rob current
	notRobbedMax := maxOf(left[0], left[1]) + maxOf(right[0], right[1])

	// robbedMax = current + max of grandchildren
	robbedMax := node.Val
	if node.Left != nil {
		leftLeft := dfsRob(node.Left.Left)
		leftRight := dfsRob(node.Left.Right)
		robbedMax += maxOf(leftLeft[0], leftLeft[1]) + maxOf(leftRight[0], leftRight[1])
	}
	if node.Right != nil {
		rightLeft := dfsRob(node.Right.Left)
		rightRight := dfsRob(node.Right.Right)
		robbedMax += maxOf(rightLeft[0], rightLeft[1]) + maxOf(rightRight[0], rightRight[1])
	}

	return [2]int{notRobbedMax, robbedMax}
}

func maxOf(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'For each node, track two values: max if robbing this node vs max if not robbing',
      'If robbing current node, add its value and skip children (use grandchildren)',
      'If not robbing current node, take the best outcome from children',
      'Use DFS post-order traversal with DP memoization',
    ],
    requires: [],
    relatedProblems: ['lc_198', 'lc_213', 'lc_309'],
  },
  {
    id: 'lc_545_boundary_of_binary_tree',
    title: 'Boundary of Binary Tree',
    category: 'Trees',
    difficulty: 'medium',
    order: 150,
    acceptanceRate: 36.8,
    totalAttempts: 720000,
    tags: ['tree', 'dfs', 'traversal', 'boundary'],
    description: `Given the root of a binary tree, return the values of its boundary in counter-clockwise direction.

The boundary of a binary tree is defined as:
1. The left boundary = path of nodes from root to leftmost leaf
2. The bottom boundary = leaves from left to right
3. The right boundary = path of nodes from rightmost leaf to root (in reverse)

Note: Nodes in boundary should not be repeated.

Example 1:
Input: root = [1,2,3,4,5,6,null,null,null,7,8,9,10]
Output: [1,2,4,7,8,9,10,6,3]

Example 2:
Input: root = [1]
Output: [1]

Constraints:
- The number of nodes in the tree is in the range [1, 10^4].
- -1000 <= Node.val <= 1000`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func boundaryOfBinaryTree(root *TreeNode) []int {
	if root == nil {
		return []int{}
	}

	result := []int{root.Val}
	if root.Left == nil && root.Right == nil {
		return result
	}

	// Left boundary (excluding leaves)
	getLeftBoundary(root.Left, &result)

	// Leaves (excluding left/right boundary nodes)
	getLeaves(root.Left, &result)
	getLeaves(root.Right, &result)

	// Right boundary (excluding leaves, in reverse)
	rightBoundary := []int{}
	getRightBoundary(root.Right, &rightBoundary)
	for i := len(rightBoundary) - 1; i >= 0; i-- {
		result = append(result, rightBoundary[i])
	}

	return result
}

func getLeftBoundary(node *TreeNode, result *[]int) {
	if node == nil || (node.Left == nil && node.Right == nil) {
		return
	}
	*result = append(*result, node.Val)
	if node.Left != nil {
		getLeftBoundary(node.Left, result)
	} else {
		getLeftBoundary(node.Right, result)
	}
}

func getRightBoundary(node *TreeNode, result *[]int) {
	if node == nil || (node.Left == nil && node.Right == nil) {
		return
	}
	if node.Right != nil {
		getRightBoundary(node.Right, result)
	} else {
		getRightBoundary(node.Left, result)
	}
	*result = append(*result, node.Val)
}

func getLeaves(node *TreeNode, result *[]int) {
	if node == nil {
		return
	}
	if node.Left == nil && node.Right == nil {
		*result = append(*result, node.Val)
		return
	}
	getLeaves(node.Left, result)
	getLeaves(node.Right, result)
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

func TestBoundaryOfBinaryTree(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected []int
	}{
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			expected: []int{1},
		},
		{
			name: "simple tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			expected: []int{1, 2, 3},
		},
		{
			name: "complex tree",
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
			expected: []int{1, 2, 4, 5, 6, 7, 3},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := boundaryOfBinaryTree(tt.root)
			if !deepEqualInt(result, tt.expected) {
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

func boundaryOfBinaryTree(root *TreeNode) []int {
	if root == nil {
		return []int{}
	}

	result := []int{root.Val}
	if root.Left == nil && root.Right == nil {
		return result
	}

	// Left boundary (excluding leaves)
	getLeftBoundary(root.Left, &result)

	// Leaves (excluding left/right boundary nodes)
	getLeaves(root.Left, &result)
	getLeaves(root.Right, &result)

	// Right boundary (excluding leaves, in reverse)
	rightBoundary := []int{}
	getRightBoundary(root.Right, &rightBoundary)
	for i := len(rightBoundary) - 1; i >= 0; i-- {
		result = append(result, rightBoundary[i])
	}

	return result
}

func getLeftBoundary(node *TreeNode, result *[]int) {
	if node == nil || (node.Left == nil && node.Right == nil) {
		return
	}
	*result = append(*result, node.Val)
	if node.Left != nil {
		getLeftBoundary(node.Left, result)
	} else {
		getLeftBoundary(node.Right, result)
	}
}

func getRightBoundary(node *TreeNode, result *[]int) {
	if node == nil || (node.Left == nil && node.Right == nil) {
		return
	}
	if node.Right != nil {
		getRightBoundary(node.Right, result)
	} else {
		getRightBoundary(node.Left, result)
	}
	*result = append(*result, node.Val)
}

func getLeaves(node *TreeNode, result *[]int) {
	if node == nil {
		return
	}
	if node.Left == nil && node.Right == nil {
		*result = append(*result, node.Val)
		return
	}
	getLeaves(node.Left, result)
	getLeaves(node.Right, result)
}`,
    hints: [
      'Divide boundary into three parts: left path, leaves, right path',
      'Left path: nodes from root to leftmost leaf (not including leaves)',
      'Leaves: traverse all leaves from left to right',
      'Right path: nodes from rightmost leaf to root (not including leaves, in reverse)',
      'Be careful not to add nodes twice',
    ],
    requires: [],
    relatedProblems: ['lc_103', 'lc_111', 'lc_199'],
  },
  {
    id: 'lc_987_vertical_order_traversal',
    title: 'Vertical Order Traversal of a Binary Tree',
    category: 'Trees',
    difficulty: 'hard',
    order: 151,
    acceptanceRate: 38.5,
    totalAttempts: 820000,
    tags: ['tree', 'bfs', 'hash-map', 'traversal'],
    description: `Given the root of a binary tree, calculate the vertical order traversal of the binary tree.

For each column index, report the values of all nodes in that column from top to bottom (top to bottom within the same column, sorted left to right if there are multiple).

Example 1:
Input: root = [3,9,20,null,null,15,7]
Output: [[9],[3,15],[20],[7]]

Example 2:
Input: root = [1,2,3,4,5,6,7]
Output: [[4],[2],[1,5,6],[3],[7]]

Constraints:
- The number of nodes in the tree is in the range [1, 10^3].
- 0 <= Node.val <= 100`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func verticalOrder(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}

	columnMap := make(map[int][]int)
	minCol, maxCol := 0, 0

	queue := []struct {
		node   *TreeNode
		column int
	}{{root, 0}}

	for len(queue) > 0 {
		node := queue[0].node
		column := queue[0].column
		queue = queue[1:]

		columnMap[column] = append(columnMap[column], node.Val)

		if column < minCol {
			minCol = column
		}
		if column > maxCol {
			maxCol = column
		}

		if node.Left != nil {
			queue = append(queue, struct {
				node   *TreeNode
				column int
			}{node.Left, column - 1})
		}
		if node.Right != nil {
			queue = append(queue, struct {
				node   *TreeNode
				column int
			}{node.Right, column + 1})
		}
	}

	result := [][]int{}
	for i := minCol; i <= maxCol; i++ {
		result = append(result, columnMap[i])
	}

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

func deepEqualInt2D(a, b [][]int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if !deepEqualInt(a[i], b[i]) {
			return false
		}
	}
	return true
}

func TestVerticalOrder(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected [][]int
	}{
		{
			name: "simple tree",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 9},
				Right: &TreeNode{
					Val: 20,
					Left: &TreeNode{Val: 15},
					Right: &TreeNode{Val: 7},
				},
			},
			expected: [][]int{{9}, {3, 15}, {20}, {7}},
		},
		{
			name: "balanced tree",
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
			expected: [][]int{{4}, {2}, {1, 5, 6}, {3}, {7}},
		},
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			expected: [][]int{{1}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := verticalOrder(tt.root)
			if !deepEqualInt2D(result, tt.expected) {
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

func verticalOrder(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}

	columnMap := make(map[int][]int)
	minCol, maxCol := 0, 0

	queue := []struct {
		node   *TreeNode
		column int
	}{{root, 0}}

	for len(queue) > 0 {
		node := queue[0].node
		column := queue[0].column
		queue = queue[1:]

		columnMap[column] = append(columnMap[column], node.Val)

		if column < minCol {
			minCol = column
		}
		if column > maxCol {
			maxCol = column
		}

		if node.Left != nil {
			queue = append(queue, struct {
				node   *TreeNode
				column int
			}{node.Left, column - 1})
		}
		if node.Right != nil {
			queue = append(queue, struct {
				node   *TreeNode
				column int
			}{node.Right, column + 1})
		}
	}

	result := [][]int{}
	for i := minCol; i <= maxCol; i++ {
		result = append(result, columnMap[i])
	}

	return result
}`,
    hints: [
      'Use BFS to process nodes level by level',
      'Assign column index to each node (left child = parent column - 1, right child = parent column + 1)',
      'Use hash map to group nodes by column',
      'Maintain min and max column indices to build final result in order',
    ],
    requires: [],
    relatedProblems: ['lc_102', 'lc_314', 'lc_1161'],
  },
  {
    id: 'lc_199_binary_tree_right_view',
    title: 'Binary Tree Right Side View',
    category: 'Trees',
    difficulty: 'medium',
    order: 152,
    acceptanceRate: 67.3,
    totalAttempts: 1580000,
    tags: ['tree', 'bfs', 'dfs', 'level-order'],
    description: `Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes you can see ordered from top to bottom.

Example 1:
Input: root = [1,2,3,null,5,null,4]
Output: [1,3,4]

Example 2:
Input: root = [1]
Output: [1]

Example 3:
Input: root = []
Output: []

Constraints:
- The number of nodes in the tree is in the range [0, 100].
- -100 <= Node.val <= 100`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func rightSideView(root *TreeNode) []int {
	if root == nil {
		return []int{}
	}

	result := []int{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		levelSize := len(queue)
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]

			if i == levelSize-1 {
				result = append(result, node.Val)
			}

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
	}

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

func TestRightSideView(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected []int
	}{
		{
			name: "tree with multiple levels",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2, Right: &TreeNode{Val: 5}},
				Right: &TreeNode{Val: 3, Right: &TreeNode{Val: 4}},
			},
			expected: []int{1, 3, 4},
		},
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			expected: []int{1},
		},
		{
			name: "left skewed",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
				},
			},
			expected: []int{1, 2, 3},
		},
		{
			name: "right skewed",
			root: &TreeNode{
				Val: 1,
				Right: &TreeNode{
					Val: 2,
					Right: &TreeNode{Val: 3},
				},
			},
			expected: []int{1, 2, 3},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := rightSideView(tt.root)
			if !deepEqualInt(result, tt.expected) {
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

func rightSideView(root *TreeNode) []int {
	if root == nil {
		return []int{}
	}

	result := []int{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		levelSize := len(queue)
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]

			if i == levelSize-1 {
				result = append(result, node.Val)
			}

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
	}

	return result
}`,
    hints: [
      'Use level-order traversal (BFS) to process nodes by level',
      'For each level, the last node processed is the rightmost visible node',
      'Alternatively, use DFS tracking depth to visit right subtree first',
      'Process each level completely before moving to next level',
    ],
    requires: [],
    relatedProblems: ['lc_102', 'lc_103', 'lc_116'],
  },
  {
    id: 'lc_872_leaf_similar_trees',
    title: 'Leaf-Similar Trees',
    category: 'Trees',
    difficulty: 'easy',
    order: 153,
    acceptanceRate: 75.4,
    totalAttempts: 620000,
    tags: ['tree', 'dfs', 'recursion', 'sequence'],
    description: `Given the root of two binary trees root1 and root2, return true if they are leaf-similar.

Two binary trees are leaf-similar if their leaf value sequence is the same.

Example 1:
Input: root1 = [3,5,1,6,2,9,8,null,null,7,4], root2 = [3,5,1,6,7,4,2,null,null,null,null,9,8]
Output: true
Explanation: Both trees have leaf sequence [6,7,4,9,8]

Example 2:
Input: root1 = [1,2,3], root2 = [1,3,2]
Output: false
Explanation: Leaf sequences are [2,3] and [3,2]

Constraints:
- The number of nodes in each tree is in the range [1, 200].
- 1 <= Node.val <= 200`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func leafSimilar(root1 *TreeNode, root2 *TreeNode) bool {
	leaves1 := []int{}
	leaves2 := []int{}

	getLeaves(root1, &leaves1)
	getLeaves(root2, &leaves2)

	if len(leaves1) != len(leaves2) {
		return false
	}

	for i := 0; i < len(leaves1); i++ {
		if leaves1[i] != leaves2[i] {
			return false
		}
	}

	return true
}

func getLeaves(node *TreeNode, leaves *[]int) {
	if node == nil {
		return
	}

	if node.Left == nil && node.Right == nil {
		*leaves = append(*leaves, node.Val)
		return
	}

	getLeaves(node.Left, leaves)
	getLeaves(node.Right, leaves)
}`,
    testCode: `package main

import "testing"

func TestLeafSimilar(t *testing.T) {
	tests := []struct {
		name     string
		root1    *TreeNode
		root2    *TreeNode
		expected bool
	}{
		{
			name: "similar leaves",
			root1: &TreeNode{
				Val: 3,
				Left: &TreeNode{
					Val: 5,
					Left: &TreeNode{Val: 6},
					Right: &TreeNode{Val: 2, Left: &TreeNode{Val: 7}, Right: &TreeNode{Val: 4}},
				},
				Right: &TreeNode{Val: 1, Left: &TreeNode{Val: 9}, Right: &TreeNode{Val: 8}},
			},
			root2: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 5, Left: &TreeNode{Val: 6}, Right: &TreeNode{Val: 7}},
				Right: &TreeNode{Val: 1, Left: &TreeNode{Val: 4, Left: &TreeNode{Val: 2}, Right: &TreeNode{Val: 9}}, Right: &TreeNode{Val: 8}},
			},
			expected: true,
		},
		{
			name: "different leaves",
			root1: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			root2: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 3},
				Right: &TreeNode{Val: 2},
			},
			expected: false,
		},
		{
			name: "single nodes",
			root1: &TreeNode{Val: 1},
			root2: &TreeNode{Val: 1},
			expected: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := leafSimilar(tt.root1, tt.root2)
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

func leafSimilar(root1 *TreeNode, root2 *TreeNode) bool {
	leaves1 := []int{}
	leaves2 := []int{}

	getLeaves(root1, &leaves1)
	getLeaves(root2, &leaves2)

	if len(leaves1) != len(leaves2) {
		return false
	}

	for i := 0; i < len(leaves1); i++ {
		if leaves1[i] != leaves2[i] {
			return false
		}
	}

	return true
}

func getLeaves(node *TreeNode, leaves *[]int) {
	if node == nil {
		return
	}

	if node.Left == nil && node.Right == nil {
		*leaves = append(*leaves, node.Val)
		return
	}

	getLeaves(node.Left, leaves)
	getLeaves(node.Right, leaves)
}`,
    hints: [
      'Extract leaf sequence from both trees using DFS',
      'A leaf node has both Left and Right children as nil',
      'Compare the two leaf sequences for equality',
      'Leaf sequence is built left-to-right by pre-order or in-order traversal',
    ],
    requires: [],
    relatedProblems: ['lc_100', 'lc_101', 'lc_226'],
  },
  {
    id: 'lc_979_distribute_coins',
    title: 'Distribute Coins in Binary Tree',
    category: 'Trees',
    difficulty: 'medium',
    order: 154,
    acceptanceRate: 67.2,
    totalAttempts: 580000,
    tags: ['tree', 'dfs', 'recursion', 'dynamic-programming'],
    description: `Given the root of a binary tree with N nodes, each node in the tree has node.val coins, and there are N coins total.

In one move, we may choose two adjacent nodes and move one coin from one node to another. (A move from node A to node B counts as one move only if they are adjacent.)

Return the number of moves required so that every node has exactly one coin.

Example 1:
Input: root = [3,0,0]
Output: 3

Example 2:
Input: root = [0,null,3]
Output: 3

Constraints:
- 1 <= N <= 100
- 0 <= Node.val <= N`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func distributeCoins(root *TreeNode) int {
	moves := 0
	dfs(root, &moves)
	return moves
}

func dfs(node *TreeNode, moves *int) int {
	if node == nil {
		return 0
	}

	leftExcess := dfs(node.Left, moves)
	rightExcess := dfs(node.Right, moves)

	*moves += abs(leftExcess) + abs(rightExcess)

	return node.Val - 1 + leftExcess + rightExcess
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}`,
    testCode: `package main

import "testing"

func TestDistributeCoins(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected int
	}{
		{
			name: "three nodes with excess",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 0},
				Right: &TreeNode{Val: 0},
			},
			expected: 3,
		},
		{
			name: "right skewed",
			root: &TreeNode{
				Val: 0,
				Right: &TreeNode{Val: 3},
			},
			expected: 3,
		},
		{
			name: "single node correct",
			root: &TreeNode{Val: 1},
			expected: 0,
		},
		{
			name: "larger tree",
			root: &TreeNode{
				Val: 0,
				Left: &TreeNode{Val: 0, Left: &TreeNode{Val: 3}},
				Right: &TreeNode{Val: 0},
			},
			expected: 6,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := distributeCoins(tt.root)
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

func distributeCoins(root *TreeNode) int {
	moves := 0
	dfs(root, &moves)
	return moves
}

func dfs(node *TreeNode, moves *int) int {
	if node == nil {
		return 0
	}

	leftExcess := dfs(node.Left, moves)
	rightExcess := dfs(node.Right, moves)

	*moves += abs(leftExcess) + abs(rightExcess)

	return node.Val - 1 + leftExcess + rightExcess
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}`,
    hints: [
      'Each node should have exactly 1 coin; excess = current - 1 + (excess from children)',
      'Use post-order DFS to process children before parent',
      'The excess (or deficit) at each node determines coins that must flow to parent',
      'Count number of moves = sum of absolute values of flows on each edge',
    ],
    requires: [],
    relatedProblems: ['lc_968', 'lc_337', 'lc_1110'],
  },
  {
    id: 'lc_100_same_tree',
    title: 'Same Tree',
    category: 'Trees',
    difficulty: 'easy',
    order: 155,
    acceptanceRate: 72.1,
    totalAttempts: 1820000,
    tags: ['tree', 'dfs', 'recursion', 'comparison'],
    description: `Given the roots of two binary trees p and q, write a function to check if they are the same or not.

Two binary trees are the same if they are structurally identical, and the nodes have the same value.

Example 1:
Input: p = [1,2,3], q = [1,2,3]
Output: true

Example 2:
Input: p = [1,2], q = [1,null,2]
Output: false

Example 3:
Input: p = [1,2,1], q = [1,1,2]
Output: false

Constraints:
- The number of nodes in each tree is in the range [1, 100].
- -10^4 <= Node.val <= 10^4`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func isSameTree(p *TreeNode, q *TreeNode) bool {
	if p == nil && q == nil {
		return true
	}

	if p == nil || q == nil {
		return false
	}

	if p.Val != q.Val {
		return false
	}

	return isSameTree(p.Left, q.Left) && isSameTree(p.Right, q.Right)
}`,
    testCode: `package main

import "testing"

func TestIsSameTree(t *testing.T) {
	tests := []struct {
		name     string
		p        *TreeNode
		q        *TreeNode
		expected bool
	}{
		{
			name: "identical trees",
			p: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			q: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			expected: true,
		},
		{
			name: "different structures",
			p: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
			},
			q: &TreeNode{
				Val: 1,
				Right: &TreeNode{Val: 2},
			},
			expected: false,
		},
		{
			name: "different values",
			p: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 1},
			},
			q: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 1},
				Right: &TreeNode{Val: 2},
			},
			expected: false,
		},
		{
			name: "single node same",
			p: &TreeNode{Val: 1},
			q: &TreeNode{Val: 1},
			expected: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := isSameTree(tt.p, tt.q)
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

func isSameTree(p *TreeNode, q *TreeNode) bool {
	if p == nil && q == nil {
		return true
	}

	if p == nil || q == nil {
		return false
	}

	if p.Val != q.Val {
		return false
	}

	return isSameTree(p.Left, q.Left) && isSameTree(p.Right, q.Right)
}`,
    hints: [
      'Use recursive DFS to compare both trees simultaneously',
      'First check if both nodes are nil (base case)',
      'If only one is nil or values differ, trees are not the same',
      'Recursively check if left and right subtrees are the same',
    ],
    requires: [],
    relatedProblems: ['lc_101', 'lc_572', 'lc_617'],
  },
  {
    id: 'lc_572_subtree_same_tree',
    title: 'Subtree of Another Tree',
    category: 'Trees',
    difficulty: 'easy',
    order: 156,
    acceptanceRate: 56.7,
    totalAttempts: 1450000,
    tags: ['tree', 'dfs', 'recursion', 'string-matching'],
    description: `Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the same structure and node values of subRoot, otherwise return false.

A subtree of a binary tree tree is a tree that consists of a node in tree and all of this node's descendants.

Example 1:
Input: root = [3,4,5,1,2], subRoot = [4,1,2]
Output: true

Example 2:
Input: root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]
Output: false

Constraints:
- The number of nodes in the root tree is in the range [1, 2000].
- The number of nodes in the subRoot tree is in the range [1, 1000].
- -10^4 <= Node.val <= 10^4`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func isSubtree(root *TreeNode, subRoot *TreeNode) bool {
	if root == nil {
		return false
	}

	if isSameTree(root, subRoot) {
		return true
	}

	return isSubtree(root.Left, subRoot) || isSubtree(root.Right, subRoot)
}

func isSameTree(p *TreeNode, q *TreeNode) bool {
	if p == nil && q == nil {
		return true
	}

	if p == nil || q == nil {
		return false
	}

	if p.Val != q.Val {
		return false
	}

	return isSameTree(p.Left, q.Left) && isSameTree(p.Right, q.Right)
}`,
    testCode: `package main

import "testing"

func TestIsSubtree(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		subRoot  *TreeNode
		expected bool
	}{
		{
			name: "subRoot exists",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{
					Val: 4,
					Left: &TreeNode{Val: 1},
					Right: &TreeNode{Val: 2},
				},
				Right: &TreeNode{Val: 5},
			},
			subRoot: &TreeNode{
				Val: 4,
				Left: &TreeNode{Val: 1},
				Right: &TreeNode{Val: 2},
			},
			expected: true,
		},
		{
			name: "subRoot not exact",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{
					Val: 4,
					Left: &TreeNode{Val: 1},
					Right: &TreeNode{Val: 2},
				},
				Right: &TreeNode{Val: 5},
			},
			subRoot: &TreeNode{
				Val: 4,
				Left: &TreeNode{Val: 1},
				Right: &TreeNode{Val: 3},
			},
			expected: false,
		},
		{
			name: "single nodes same",
			root: &TreeNode{Val: 1},
			subRoot: &TreeNode{Val: 1},
			expected: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := isSubtree(tt.root, tt.subRoot)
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

func isSubtree(root *TreeNode, subRoot *TreeNode) bool {
	if root == nil {
		return false
	}

	if isSameTree(root, subRoot) {
		return true
	}

	return isSubtree(root.Left, subRoot) || isSubtree(root.Right, subRoot)
}

func isSameTree(p *TreeNode, q *TreeNode) bool {
	if p == nil && q == nil {
		return true
	}

	if p == nil || q == nil {
		return false
	}

	if p.Val != q.Val {
		return false
	}

	return isSameTree(p.Left, q.Left) && isSameTree(p.Right, q.Right)
}`,
    hints: [
      'For each node in root, check if it matches subRoot using tree comparison',
      'Use DFS to traverse root and check isSameTree at each node',
      'Short-circuit return true if match found',
      'Helper function isSameTree compares two complete trees structurally',
    ],
    requires: [],
    relatedProblems: ['lc_100', 'lc_965', 'lc_1367'],
  },
  {
    id: 'lc_101_symmetric_tree',
    title: 'Symmetric Tree',
    category: 'Trees',
    difficulty: 'easy',
    order: 157,
    acceptanceRate: 60.3,
    totalAttempts: 1950000,
    tags: ['tree', 'dfs', 'recursion', 'symmetry'],
    description: `Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).

Example 1:
Input: root = [1,2,2,3,4,4,3]
Output: true

Example 2:
Input: root = [1,2,2,null,3,null,3]
Output: false

Constraints:
- The number of nodes in the tree is in the range [1, 1000].
- -100 <= Node.val <= 100`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func isSymmetric(root *TreeNode) bool {
	return isMirror(root, root)
}

func isMirror(t1 *TreeNode, t2 *TreeNode) bool {
	if t1 == nil && t2 == nil {
		return true
	}

	if t1 == nil || t2 == nil {
		return false
	}

	return t1.Val == t2.Val &&
		isMirror(t1.Left, t2.Right) &&
		isMirror(t1.Right, t2.Left)
}`,
    testCode: `package main

import "testing"

func TestIsSymmetric(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected bool
	}{
		{
			name: "symmetric tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
					Right: &TreeNode{Val: 4},
				},
				Right: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 4},
					Right: &TreeNode{Val: 3},
				},
			},
			expected: true,
		},
		{
			name: "asymmetric tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Right: &TreeNode{Val: 3},
				},
				Right: &TreeNode{
					Val: 2,
					Right: &TreeNode{Val: 3},
				},
			},
			expected: false,
		},
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			expected: true,
		},
		{
			name: "symmetric with nulls",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 2},
			},
			expected: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := isSymmetric(tt.root)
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

func isSymmetric(root *TreeNode) bool {
	return isMirror(root, root)
}

func isMirror(t1 *TreeNode, t2 *TreeNode) bool {
	if t1 == nil && t2 == nil {
		return true
	}

	if t1 == nil || t2 == nil {
		return false
	}

	return t1.Val == t2.Val &&
		isMirror(t1.Left, t2.Right) &&
		isMirror(t1.Right, t2.Left)
}`,
    hints: [
      'A tree is symmetric if left subtree is a mirror of right subtree',
      'Compare left.Left with right.Right and left.Right with right.Left',
      'Use recursive helper function that compares two subtrees',
      'Base case: both nil (symmetric) or one nil (not symmetric)',
    ],
    requires: [],
    relatedProblems: ['lc_100', 'lc_226', 'lc_617'],
  },
  {
    id: 'lc_226_invert_tree',
    title: 'Invert Binary Tree',
    category: 'Trees',
    difficulty: 'easy',
    order: 158,
    acceptanceRate: 80.5,
    totalAttempts: 1680000,
    tags: ['tree', 'dfs', 'recursion', 'transformation'],
    description: `Given the root of a binary tree, invert the tree, and return its root.

Example 1:
Input: root = [4,2,7,1,3,6,9]
Output: [4,7,2,9,6,3,1]

Example 2:
Input: root = [2,1,3]
Output: [2,3,1]

Example 3:
Input: root = []
Output: []

Constraints:
- The number of nodes in the tree is in the range [0, 100].
- -100 <= Node.val <= 100`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func invertTree(root *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}

	root.Left, root.Right = root.Right, root.Left
	invertTree(root.Left)
	invertTree(root.Right)

	return root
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

func TestInvertTree(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected []int
	}{
		{
			name: "complete tree",
			root: &TreeNode{
				Val: 4,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 1},
					Right: &TreeNode{Val: 3},
				},
				Right: &TreeNode{
					Val: 7,
					Left: &TreeNode{Val: 6},
					Right: &TreeNode{Val: 9},
				},
			},
			expected: []int{4, 7, 2, 9, 6, 3, 1},
		},
		{
			name: "simple tree",
			root: &TreeNode{
				Val: 2,
				Left: &TreeNode{Val: 1},
				Right: &TreeNode{Val: 3},
			},
			expected: []int{2, 3, 1},
		},
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			expected: []int{1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := invertTree(tt.root)
			resultLevelOrder := getLevelOrder(result)
			if !deepEqualInt(resultLevelOrder, tt.expected) {
				t.Errorf("got %v, want %v", resultLevelOrder, tt.expected)
			}
		})
	}
}

func getLevelOrder(root *TreeNode) []int {
	if root == nil {
		return []int{}
	}
	result := []int{}
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]
		if node != nil {
			result = append(result, node.Val)
			queue = append(queue, node.Left, node.Right)
		}
	}
	return result
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func invertTree(root *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}

	root.Left, root.Right = root.Right, root.Left
	invertTree(root.Left)
	invertTree(root.Right)

	return root
}`,
    hints: [
      'Swap left and right children of each node',
      'Recursively invert left and right subtrees',
      'Base case: nil nodes remain nil',
      'Can be done with simple recursion or iterative BFS',
    ],
    requires: [],
    relatedProblems: ['lc_100', 'lc_101', 'lc_617'],
  },
  {
    id: 'lc_617_merge_trees',
    title: 'Merge Two Binary Trees',
    category: 'Trees',
    difficulty: 'easy',
    order: 159,
    acceptanceRate: 80.1,
    totalAttempts: 1320000,
    tags: ['tree', 'dfs', 'recursion', 'merge'],
    description: `You are given two binary trees root1 and root2. Imagine that when you put one of them to cover the other, some nodes of the two trees overlap while the others are not. You need to merge the two trees into a new tree. The merge rule is that if two nodes overlap, then sum the node values up as the new value of the merged node. Otherwise, the NOT null node will be used as the node of the new tree.

Return the merged tree.

Note: The merging process must start from the root nodes of both trees.

Example 1:
Input: root1 = [1,3,2,5], root2 = [2,1,3,null,4,null,7]
Output: [3,4,5,5,4,null,7]

Example 2:
Input: root1 = [1], root2 = [1,2]
Output: [2,2]

Constraints:
- The number of nodes in each tree is in the range [0, 2000].
- -10^4 <= Node.val <= 10^4`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func mergeTrees(root1 *TreeNode, root2 *TreeNode) *TreeNode {
	if root1 == nil {
		return root2
	}

	if root2 == nil {
		return root1
	}

	root1.Val += root2.Val
	root1.Left = mergeTrees(root1.Left, root2.Left)
	root1.Right = mergeTrees(root1.Right, root2.Right)

	return root1
}`,
    testCode: `package main

import "testing"

func getPreorder(root *TreeNode) []int {
	var result []int
	var dfs func(*TreeNode)
	dfs = func(node *TreeNode) {
		if node == nil {
			return
		}
		result = append(result, node.Val)
		dfs(node.Left)
		dfs(node.Right)
	}
	dfs(root)
	return result
}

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

func TestMergeTrees(t *testing.T) {
	tests := []struct {
		name     string
		root1    *TreeNode
		root2    *TreeNode
		expected []int
	}{
		{
			name: "overlapping trees",
			root1: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 3},
				Right: &TreeNode{Val: 2},
			},
			root2: &TreeNode{
				Val: 2,
				Left: &TreeNode{Val: 1},
				Right: &TreeNode{Val: 3},
			},
			expected: []int{3, 4, 5},
		},
		{
			name: "one empty",
			root1: &TreeNode{Val: 1},
			root2: nil,
			expected: []int{1},
		},
		{
			name: "complex merge",
			root1: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 3, Left: &TreeNode{Val: 5}},
			},
			root2: &TreeNode{
				Val: 2,
				Left: &TreeNode{Val: 1},
				Right: &TreeNode{Val: 3, Right: &TreeNode{Val: 7}},
			},
			expected: []int{3, 4, 5, 3, 7},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := mergeTrees(tt.root1, tt.root2)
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

func mergeTrees(root1 *TreeNode, root2 *TreeNode) *TreeNode {
	if root1 == nil {
		return root2
	}

	if root2 == nil {
		return root1
	}

	root1.Val += root2.Val
	root1.Left = mergeTrees(root1.Left, root2.Left)
	root1.Right = mergeTrees(root1.Right, root2.Right)

	return root1
}`,
    hints: [
      'If both nodes exist, sum their values and recurse on children',
      'If only one node exists, that becomes the result node',
      'Use recursive DFS post-order traversal',
      'Can modify root1 in place or create new tree',
    ],
    requires: [],
    relatedProblems: ['lc_100', 'lc_226', 'lc_235'],
  },
  {
    id: 'lc_108_sorted_array_bst',
    title: 'Convert Sorted Array to Binary Search Tree',
    category: 'Trees',
    difficulty: 'easy',
    order: 160,
    acceptanceRate: 73.6,
    totalAttempts: 1240000,
    tags: ['tree', 'bst', 'array', 'recursion', 'binary-search'],
    description: `Given an integer array nums where the elements are sorted in ascending order, convert it to a height-balanced binary search tree.

A height-balanced binary tree is a binary tree in which the depth of the two subtrees of every node never differs by more than one.

Example 1:
Input: nums = [-10,-3,0,5,9]
Output: [0,-10,5,null,-3,null,9]

Example 2:
Input: nums = [1,3]
Output: [1,null,3]

Constraints:
- 1 <= nums.length <= 10^3
- -10^3 <= nums[i] <= 10^3
- nums is sorted in strictly increasing order.`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func sortedArrayToBST(nums []int) *TreeNode {
	if len(nums) == 0 {
		return nil
	}
	return buildBST(nums, 0, len(nums)-1)
}

func buildBST(nums []int, left, right int) *TreeNode {
	if left > right {
		return nil
	}

	mid := left + (right-left)/2
	node := &TreeNode{Val: nums[mid]}

	node.Left = buildBST(nums, left, mid-1)
	node.Right = buildBST(nums, mid+1, right)

	return node
}`,
    testCode: `package main

import "testing"

func TestSortedArrayToBST(t *testing.T) {
	tests := []struct {
		name     string
		nums     []int
		expected string
	}{
		{
			name:     "odd length",
			nums:     []int{-10, -3, 0, 5, 9},
			expected: "valid",
		},
		{
			name:     "even length",
			nums:     []int{1, 3},
			expected: "valid",
		},
		{
			name:     "single element",
			nums:     []int{0},
			expected: "valid",
		},
		{
			name:     "five elements",
			nums:     []int{1, 2, 3, 4, 5},
			expected: "valid",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := sortedArrayToBST(tt.nums)
			if !isValidBSTTree(result) || !isBalanced(result) {
				t.Errorf("result is not a valid balanced BST")
			}
		})
	}
}

func isValidBSTTree(root *TreeNode) bool {
	return validate(root, -1001, 1001)
}

func validate(node *TreeNode, min, max int) bool {
	if node == nil {
		return true
	}
	if node.Val <= min || node.Val >= max {
		return false
	}
	return validate(node.Left, min, node.Val) && validate(node.Right, node.Val, max)
}

func isBalanced(root *TreeNode) bool {
	return height(root) != -1
}

func height(node *TreeNode) int {
	if node == nil {
		return 0
	}
	left := height(node.Left)
	right := height(node.Right)
	if left == -1 || right == -1 || abs(left-right) > 1 {
		return -1
	}
	if left > right {
		return left + 1
	}
	return right + 1
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func sortedArrayToBST(nums []int) *TreeNode {
	if len(nums) == 0 {
		return nil
	}
	return buildBST(nums, 0, len(nums)-1)
}

func buildBST(nums []int, left, right int) *TreeNode {
	if left > right {
		return nil
	}

	mid := left + (right-left)/2
	node := &TreeNode{Val: nums[mid]}

	node.Left = buildBST(nums, left, mid-1)
	node.Right = buildBST(nums, mid+1, right)

	return node
}`,
    hints: [
      'Choose middle element as root to ensure height balance',
      'Left subarray becomes left subtree, right subarray becomes right subtree',
      'Use recursion with left and right boundary indices',
      'Height-balanced means depth of subtrees differs by at most 1',
    ],
    requires: [],
    relatedProblems: ['lc_109', 'lc_110', 'lc_95'],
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
