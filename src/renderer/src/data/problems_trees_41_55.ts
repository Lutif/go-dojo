interface Problem {
  id: string
  title: string
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
  order: number
  acceptanceRate: number
  totalAttempts: number
  tags: string[]
  description: string
  code: string
  testCode: string
  solution: string
  hints: string[]
  requires: string[]
  relatedProblems: string[]
}

const treeProblems: Problem[] = [
  {
    id: 'lc_102',
    title: 'Binary Tree Level Order Traversal',
    category: 'Trees',
    difficulty: 'medium',
    order: 41,
    acceptanceRate: 64.2,
    totalAttempts: 1850000,
    tags: ['tree', 'bfs', 'queue', 'level-order'],
    description: `Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).

Example 1:
Input: root = [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]

Example 2:
Input: root = [1]
Output: [[1]]

Example 3:
Input: root = []
Output: []

Constraints:
- The number of nodes in the tree is in the range [0, 2000].
- -1000 <= Node.val <= 1000`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func levelOrder(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}

	result := [][]int{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		level := []int{}
		levelSize := len(queue)

		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			level = append(level, node.Val)

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}

		result = append(result, level)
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

func TestLevelOrder(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected [][]int
	}{
		{
			name:     "empty tree",
			root:     nil,
			expected: [][]int{},
		},
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			expected: [][]int{{1}},
		},
		{
			name: "level order with three levels",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 9},
				Right: &TreeNode{
					Val:   20,
					Left:  &TreeNode{Val: 15},
					Right: &TreeNode{Val: 7},
				},
			},
			expected: [][]int{{3}, {9, 20}, {15, 7}},
		},
		{
			name: "skewed tree (left)",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
				},
			},
			expected: [][]int{{1}, {2}, {3}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := levelOrder(tt.root)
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

func levelOrder(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}

	result := [][]int{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		level := []int{}
		levelSize := len(queue)

		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			level = append(level, node.Val)

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}

		result = append(result, level)
	}

	return result
}`,
    hints: [
      'Consider using a queue data structure for BFS traversal',
      'Process all nodes at current level before moving to next level - track the queue size before processing each level',
      'Initialize queue with root, then iteratively dequeue, record value, and enqueue children',
    ],
    requires: [],
    relatedProblems: ['lc_107', 'lc_103', 'lc_111'],
  },
  {
    id: 'lc_107',
    title: 'Binary Tree Level Order Traversal II',
    category: 'Trees',
    difficulty: 'medium',
    order: 42,
    acceptanceRate: 61.8,
    totalAttempts: 1125000,
    tags: ['tree', 'bfs', 'queue', 'level-order', 'reverse'],
    description: `Given the root of a binary tree, return the level order traversal of its nodes' values in reverse order. (i.e., from left to right, level by level from the last level to the first).

Example 1:
Input: root = [3,9,20,null,null,15,7]
Output: [[15,7],[9,20],[3]]

Example 2:
Input: root = [1]
Output: [[1]]

Example 3:
Input: root = []
Output: []

Constraints:
- The number of nodes in the tree is in the range [0, 2000].
- -1000 <= Node.val <= 1000`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func levelOrderBottom(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}

	result := [][]int{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		level := []int{}
		levelSize := len(queue)

		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			level = append(level, node.Val)

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}

		result = append(result, level)
	}

	// Reverse the result
	for i := 0; i < len(result)/2; i++ {
		result[i], result[len(result)-1-i] = result[len(result)-1-i], result[i]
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

func TestLevelOrderBottom(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected [][]int
	}{
		{
			name:     "empty tree",
			root:     nil,
			expected: [][]int{},
		},
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			expected: [][]int{{1}},
		},
		{
			name: "level order reversed with three levels",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 9},
				Right: &TreeNode{
					Val:   20,
					Left:  &TreeNode{Val: 15},
					Right: &TreeNode{Val: 7},
				},
			},
			expected: [][]int{{15, 7}, {9, 20}, {3}},
		},
		{
			name: "skewed tree (right)",
			root: &TreeNode{
				Val: 1,
				Right: &TreeNode{
					Val: 2,
					Right: &TreeNode{Val: 3},
				},
			},
			expected: [][]int{{3}, {2}, {1}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := levelOrderBottom(tt.root)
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

func levelOrderBottom(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}

	result := [][]int{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		level := []int{}
		levelSize := len(queue)

		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			level = append(level, node.Val)

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}

		result = append(result, level)
	}

	// Reverse the result
	for i := 0; i < len(result)/2; i++ {
		result[i], result[len(result)-1-i] = result[len(result)-1-i], result[i]
	}

	return result
}`,
    hints: [
      'This is similar to level order traversal but with reversed output',
      'Collect all levels using standard BFS, then reverse the order of levels',
      'Use deque or reverse the final result array to get bottom-up order',
    ],
    requires: [],
    relatedProblems: ['lc_102', 'lc_103'],
  },
  {
    id: 'lc_103',
    title: 'Binary Tree Zigzag Level Order Traversal',
    category: 'Trees',
    difficulty: 'medium',
    order: 43,
    acceptanceRate: 58.4,
    totalAttempts: 980000,
    tags: ['tree', 'bfs', 'queue', 'level-order', 'zigzag'],
    description: `Given the root of a binary tree, return the zigzag level order traversal of its nodes' values. (i.e., from left to right, then right to left for the next level and alternate between).

Example 1:
Input: root = [3,9,20,null,null,15,7]
Output: [[3],[20,9],[15,7]]

Example 2:
Input: root = [1]
Output: [[1]]

Example 3:
Input: root = []
Output: []

Constraints:
- The number of nodes in the tree is in the range [0, 2000].
- -1000 <= Node.val <= 1000`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func zigzagLevelOrder(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}

	result := [][]int{}
	queue := []*TreeNode{root}
	leftToRight := true

	for len(queue) > 0 {
		level := []int{}
		levelSize := len(queue)

		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			level = append(level, node.Val)

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}

		if !leftToRight {
			for i := 0; i < len(level)/2; i++ {
				level[i], level[len(level)-1-i] = level[len(level)-1-i], level[i]
			}
		}

		result = append(result, level)
		leftToRight = !leftToRight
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

func TestZigzagLevelOrder(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected [][]int
	}{
		{
			name:     "empty tree",
			root:     nil,
			expected: [][]int{},
		},
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			expected: [][]int{{1}},
		},
		{
			name: "zigzag with three levels",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 9},
				Right: &TreeNode{
					Val:   20,
					Left:  &TreeNode{Val: 15},
					Right: &TreeNode{Val: 7},
				},
			},
			expected: [][]int{{3}, {20, 9}, {15, 7}},
		},
		{
			name: "complete binary tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val:  2,
					Left: &TreeNode{Val: 4},
					Right: &TreeNode{Val: 5},
				},
				Right: &TreeNode{
					Val:  3,
					Left: &TreeNode{Val: 6},
					Right: &TreeNode{Val: 7},
				},
			},
			expected: [][]int{{1}, {3, 2}, {4, 5, 6, 7}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := zigzagLevelOrder(tt.root)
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

func zigzagLevelOrder(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}

	result := [][]int{}
	queue := []*TreeNode{root}
	leftToRight := true

	for len(queue) > 0 {
		level := []int{}
		levelSize := len(queue)

		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]
			level = append(level, node.Val)

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}

		if !leftToRight {
			for i := 0; i < len(level)/2; i++ {
				level[i], level[len(level)-1-i] = level[len(level)-1-i], level[i]
			}
		}

		result = append(result, level)
		leftToRight = !leftToRight
	}

	return result
}`,
    hints: [
      'Use BFS level order traversal with a flag to track direction',
      'For each level, decide whether to reverse the order based on a toggling flag',
      'Alternate the direction flag after processing each level',
    ],
    requires: [],
    relatedProblems: ['lc_102', 'lc_107'],
  },
  {
    id: 'lc_112',
    title: 'Path Sum',
    category: 'Trees',
    difficulty: 'easy',
    order: 44,
    acceptanceRate: 52.3,
    totalAttempts: 2100000,
    tags: ['tree', 'dfs', 'recursion', 'path'],
    description: `Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such that adding up all the values along the path equals targetSum.

A leaf is a node with no children.

Example 1:
Input: root = [5,4,8,11,null,13,4,7,2,null,1], targetSum = 22
Output: true

Example 2:
Input: root = [1,2,3], targetSum = 5
Output: false

Example 3:
Input: root = [1,2], targetSum = 0
Output: false

Constraints:
- The number of nodes in the tree is in the range [1, 5000].
- -1000 <= Node.val <= 1000
- -1000 <= targetSum <= 1000`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func hasPathSum(root *TreeNode, targetSum int) bool {
	if root == nil {
		return false
	}

	if root.Left == nil && root.Right == nil {
		return root.Val == targetSum
	}

	return hasPathSum(root.Left, targetSum-root.Val) ||
	       hasPathSum(root.Right, targetSum-root.Val)
}`,
    testCode: `package main

import "testing"

func TestHasPathSum(t *testing.T) {
	tests := []struct {
		name      string
		root      *TreeNode
		targetSum int
		expected  bool
	}{
		{
			name: "single node matching",
			root: &TreeNode{Val: 1},
			targetSum: 1,
			expected: true,
		},
		{
			name: "single node not matching",
			root: &TreeNode{Val: 1},
			targetSum: 2,
			expected: false,
		},
		{
			name: "path exists",
			root: &TreeNode{
				Val: 5,
				Left: &TreeNode{
					Val: 4,
					Left: &TreeNode{Val: 11, Left: &TreeNode{Val: 7}, Right: &TreeNode{Val: 2}},
				},
				Right: &TreeNode{
					Val: 8,
					Left: &TreeNode{Val: 13},
					Right: &TreeNode{Val: 4, Right: &TreeNode{Val: 1}},
				},
			},
			targetSum: 22,
			expected: true,
		},
		{
			name: "no path",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			targetSum: 5,
			expected: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := hasPathSum(tt.root, tt.targetSum)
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

func hasPathSum(root *TreeNode, targetSum int) bool {
	if root == nil {
		return false
	}

	if root.Left == nil && root.Right == nil {
		return root.Val == targetSum
	}

	return hasPathSum(root.Left, targetSum-root.Val) ||
	       hasPathSum(root.Right, targetSum-root.Val)
}`,
    hints: [
      'Use DFS/recursion to explore root-to-leaf paths',
      'Subtract current node value from target as you traverse down',
      'A leaf node is reached when both Left and Right are nil',
    ],
    requires: [],
    relatedProblems: ['lc_113', 'lc_437', 'lc_666'],
  },
  {
    id: 'lc_113',
    title: 'Path Sum II',
    category: 'Trees',
    difficulty: 'medium',
    order: 45,
    acceptanceRate: 55.7,
    totalAttempts: 1200000,
    tags: ['tree', 'dfs', 'recursion', 'path', 'backtracking'],
    description: `Given the root of a binary tree and an integer targetSum, return all root-to-leaf paths where the sum of the node values in the path equals targetSum. Each path should be returned as a list of the node values, not node references.

A root-to-leaf path is a path starting from the root and ending at any leaf node. A leaf is a node with no children.

Example 1:
Input: root = [5,4,8,11,null,13,4,7,2,null,1], targetSum = 22
Output: [[5,4,11,2],[5,8,4,5]]

Example 2:
Input: root = [1,2,3], targetSum = 5
Output: []

Constraints:
- The number of nodes in the tree is in the range [1, 5000].
- -1000 <= Node.val <= 1000
- -1000 <= targetSum <= 1000`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func pathSum(root *TreeNode, targetSum int) [][]int {
	result := [][]int{}
	dfs(root, targetSum, []int{}, &result)
	return result
}

func dfs(node *TreeNode, targetSum int, path []int, result *[][]int) {
	if node == nil {
		return
	}

	path = append(path, node.Val)

	if node.Left == nil && node.Right == nil && node.Val == targetSum {
		*result = append(*result, append([]int{}, path...))
	}

	dfs(node.Left, targetSum-node.Val, path, result)
	dfs(node.Right, targetSum-node.Val, path, result)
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

func TestPathSum(t *testing.T) {
	tests := []struct {
		name      string
		root      *TreeNode
		targetSum int
		expected  [][]int
	}{
		{
			name: "single node matching",
			root: &TreeNode{Val: 1},
			targetSum: 1,
			expected: [][]int{{1}},
		},
		{
			name: "no paths",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			targetSum: 5,
			expected: [][]int{},
		},
		{
			name: "multiple paths",
			root: &TreeNode{
				Val: 5,
				Left: &TreeNode{
					Val: 4,
					Left: &TreeNode{Val: 11, Left: &TreeNode{Val: 7}, Right: &TreeNode{Val: 2}},
				},
				Right: &TreeNode{
					Val: 8,
					Left: &TreeNode{Val: 13},
					Right: &TreeNode{Val: 4, Right: &TreeNode{Val: 5}},
				},
			},
			targetSum: 22,
			expected: [][]int{{5, 4, 11, 2}, {5, 8, 4, 5}},
		},
		{
			name: "single path",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2, Left: &TreeNode{Val: 3}},
			},
			targetSum: 6,
			expected: [][]int{{1, 2, 3}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := pathSum(tt.root, tt.targetSum)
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

func pathSum(root *TreeNode, targetSum int) [][]int {
	result := [][]int{}
	dfs(root, targetSum, []int{}, &result)
	return result
}

func dfs(node *TreeNode, targetSum int, path []int, result *[][]int) {
	if node == nil {
		return
	}

	path = append(path, node.Val)

	if node.Left == nil && node.Right == nil && node.Val == targetSum {
		*result = append(*result, append([]int{}, path...))
	}

	dfs(node.Left, targetSum-node.Val, path, result)
	dfs(node.Right, targetSum-node.Val, path, result)
}`,
    hints: [
      'Use DFS with backtracking to explore all root-to-leaf paths',
      'Maintain current path and subtract node value from remaining sum',
      'When reaching a leaf that equals remaining sum, add the path to result',
    ],
    requires: [],
    relatedProblems: ['lc_112', 'lc_437', 'lc_257'],
  },
  {
    id: 'lc_094',
    title: 'Binary Tree Inorder Traversal',
    category: 'Trees',
    difficulty: 'easy',
    order: 46,
    acceptanceRate: 71.4,
    totalAttempts: 2850000,
    tags: ['tree', 'dfs', 'stack', 'inorder'],
    description: `Given the root of a binary tree, return the inorder traversal of its nodes' values.

Inorder traversal means Left-Root-Right (for BST this gives sorted order).

Example 1:
Input: root = [1,null,2,3]
Output: [1,3,2]

Example 2:
Input: root = []
Output: []

Example 3:
Input: root = [1]
Output: [1]

Constraints:
- The number of nodes in the tree is in the range [0, 100].
- -100 <= Node.val <= 100`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func inorderTraversal(root *TreeNode) []int {
	result := []int{}
	stack := []*TreeNode{}
	current := root

	for current != nil || len(stack) > 0 {
		for current != nil {
			stack = append(stack, current)
			current = current.Left
		}

		current = stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		result = append(result, current.Val)
		current = current.Right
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

func TestInorderTraversal(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected []int
	}{
		{
			name:     "empty tree",
			root:     nil,
			expected: []int{},
		},
		{
			name:     "single node",
			root:     &TreeNode{Val: 1},
			expected: []int{1},
		},
		{
			name: "unbalanced tree",
			root: &TreeNode{
				Val: 1,
				Right: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
				},
			},
			expected: []int{1, 3, 2},
		},
		{
			name: "complete tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			expected: []int{2, 1, 3},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := inorderTraversal(tt.root)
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

func inorderTraversal(root *TreeNode) []int {
	result := []int{}
	stack := []*TreeNode{}
	current := root

	for current != nil || len(stack) > 0 {
		for current != nil {
			stack = append(stack, current)
			current = current.Left
		}

		current = stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		result = append(result, current.Val)
		current = current.Right
	}

	return result
}`,
    hints: [
      'Inorder means process Left subtree, then Root, then Right subtree',
      'Use iterative approach with a stack: go left as far as possible, pop and process, then go right',
      'Alternatively, use recursion: call inorder on left, add node, call inorder on right',
    ],
    requires: [],
    relatedProblems: ['lc_144', 'lc_145', 'lc_173'],
  },
  {
    id: 'lc_144',
    title: 'Binary Tree Preorder Traversal',
    category: 'Trees',
    difficulty: 'easy',
    order: 47,
    acceptanceRate: 68.9,
    totalAttempts: 2200000,
    tags: ['tree', 'dfs', 'stack', 'preorder'],
    description: `Given the root of a binary tree, return the preorder traversal of its nodes' values.

Preorder traversal means Root-Left-Right.

Example 1:
Input: root = [1,null,2,3]
Output: [1,2,3]

Example 2:
Input: root = []
Output: []

Example 3:
Input: root = [1]
Output: [1]

Constraints:
- The number of nodes in the tree is in the range [0, 100].
- -100 <= Node.val <= 100`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func preorderTraversal(root *TreeNode) []int {
	result := []int{}
	stack := []*TreeNode{}

	if root != nil {
		stack = append(stack, root)
	}

	for len(stack) > 0 {
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		result = append(result, node.Val)

		if node.Right != nil {
			stack = append(stack, node.Right)
		}
		if node.Left != nil {
			stack = append(stack, node.Left)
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

func TestPreorderTraversal(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected []int
	}{
		{
			name:     "empty tree",
			root:     nil,
			expected: []int{},
		},
		{
			name:     "single node",
			root:     &TreeNode{Val: 1},
			expected: []int{1},
		},
		{
			name: "unbalanced tree",
			root: &TreeNode{
				Val: 1,
				Right: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
				},
			},
			expected: []int{1, 2, 3},
		},
		{
			name: "complete tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			expected: []int{1, 2, 3},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := preorderTraversal(tt.root)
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

func preorderTraversal(root *TreeNode) []int {
	result := []int{}
	stack := []*TreeNode{}

	if root != nil {
		stack = append(stack, root)
	}

	for len(stack) > 0 {
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		result = append(result, node.Val)

		if node.Right != nil {
			stack = append(stack, node.Right)
		}
		if node.Left != nil {
			stack = append(stack, node.Left)
		}
	}

	return result
}`,
    hints: [
      'Preorder means process Root, then Left subtree, then Right subtree',
      'Use iterative approach with a stack: process node, push right child first (so left is processed first due to stack LIFO)',
      'Alternatively, use recursion: add node, call preorder on left, call preorder on right',
    ],
    requires: [],
    relatedProblems: ['lc_094', 'lc_145', 'lc_105'],
  },
  {
    id: 'lc_145',
    title: 'Binary Tree Postorder Traversal',
    category: 'Trees',
    difficulty: 'easy',
    order: 48,
    acceptanceRate: 67.2,
    totalAttempts: 1950000,
    tags: ['tree', 'dfs', 'stack', 'postorder'],
    description: `Given the root of a binary tree, return the postorder traversal of its nodes' values.

Postorder traversal means Left-Right-Root.

Example 1:
Input: root = [1,null,2,3]
Output: [3,2,1]

Example 2:
Input: root = []
Output: []

Example 3:
Input: root = [1]
Output: [1]

Constraints:
- The number of nodes in the tree is in the range [0, 100].
- -100 <= Node.val <= 100`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func postorderTraversal(root *TreeNode) []int {
	result := []int{}
	stack := []*TreeNode{}
	current := root
	var prev *TreeNode

	for current != nil || len(stack) > 0 {
		for current != nil {
			stack = append(stack, current)
			current = current.Left
		}

		peekNode := stack[len(stack)-1]

		if peekNode.Right != nil && peekNode.Right != prev {
			current = peekNode.Right
		} else {
			result = append(result, peekNode.Val)
			prev = peekNode
			stack = stack[:len(stack)-1]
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

func TestPostorderTraversal(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected []int
	}{
		{
			name:     "empty tree",
			root:     nil,
			expected: []int{},
		},
		{
			name:     "single node",
			root:     &TreeNode{Val: 1},
			expected: []int{1},
		},
		{
			name: "unbalanced tree",
			root: &TreeNode{
				Val: 1,
				Right: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
				},
			},
			expected: []int{3, 2, 1},
		},
		{
			name: "complete tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{Val: 3},
			},
			expected: []int{2, 3, 1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := postorderTraversal(tt.root)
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

func postorderTraversal(root *TreeNode) []int {
	result := []int{}
	stack := []*TreeNode{}
	current := root
	var prev *TreeNode

	for current != nil || len(stack) > 0 {
		for current != nil {
			stack = append(stack, current)
			current = current.Left
		}

		peekNode := stack[len(stack)-1]

		if peekNode.Right != nil && peekNode.Right != prev {
			current = peekNode.Right
		} else {
			result = append(result, peekNode.Val)
			prev = peekNode
			stack = stack[:len(stack)-1]
		}
	}

	return result
}`,
    hints: [
      'Postorder means process Left subtree, then Right subtree, then Root',
      'Use iterative approach with stack: track previous node to know when to pop',
      'Alternatively, use recursion: call postorder on left, call postorder on right, add node',
    ],
    requires: [],
    relatedProblems: ['lc_094', 'lc_144', 'lc_106'],
  },
  {
    id: 'lc_235',
    title: 'Lowest Common Ancestor of a Binary Search Tree',
    category: 'Trees',
    difficulty: 'easy',
    order: 49,
    acceptanceRate: 61.5,
    totalAttempts: 1450000,
    tags: ['tree', 'bst', 'dfs', 'lca'],
    description: `Given a binary search tree (BST) of unique values and two nodes p and q, find the lowest common ancestor (LCA) of the two nodes in the BST.

The lowest common ancestor of two nodes p and q in a tree T is the lowest node that has both p and q as descendants (where we allow a node to be a descendant of itself).

Example 1:
Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
Output: 6

Example 2:
Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4
Output: 2

Constraints:
- All Node.val are unique.
- p != q
- Both p and q will exist in the BST.`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func lowestCommonAncestor(root, p, q *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}

	if p.Val < root.Val && q.Val < root.Val {
		return lowestCommonAncestor(root.Left, p, q)
	} else if p.Val > root.Val && q.Val > root.Val {
		return lowestCommonAncestor(root.Right, p, q)
	}

	return root
}`,
    testCode: `package main

import "testing"

func TestLowestCommonAncestorBST(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		p        *TreeNode
		q        *TreeNode
		expected int
	}{
		{
			name: "LCA is parent",
			root: &TreeNode{
				Val: 6,
				Left: &TreeNode{
					Val:  2,
					Left: &TreeNode{Val: 0},
					Right: &TreeNode{Val: 4},
				},
				Right: &TreeNode{
					Val:  8,
					Left: &TreeNode{Val: 7},
					Right: &TreeNode{Val: 9},
				},
			},
			p: &TreeNode{Val: 2},
			q: &TreeNode{Val: 8},
			expected: 6,
		},
		{
			name: "LCA is p",
			root: &TreeNode{
				Val: 6,
				Left: &TreeNode{
					Val:  2,
					Left: &TreeNode{Val: 0},
					Right: &TreeNode{Val: 4},
				},
				Right: &TreeNode{
					Val:  8,
					Left: &TreeNode{Val: 7},
					Right: &TreeNode{Val: 9},
				},
			},
			p: &TreeNode{Val: 2},
			q: &TreeNode{Val: 4},
			expected: 2,
		},
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			p: &TreeNode{Val: 1},
			q: &TreeNode{Val: 1},
			expected: 1,
		},
		{
			name: "both in right subtree",
			root: &TreeNode{
				Val: 1,
				Right: &TreeNode{
					Val: 3,
					Left: &TreeNode{Val: 2},
					Right: &TreeNode{Val: 4},
				},
			},
			p: &TreeNode{Val: 3},
			q: &TreeNode{Val: 4},
			expected: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := lowestCommonAncestor(tt.root, tt.p, tt.q)
			if result.Val != tt.expected {
				t.Errorf("got %v, want %v", result.Val, tt.expected)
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

func lowestCommonAncestor(root, p, q *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}

	if p.Val < root.Val && q.Val < root.Val {
		return lowestCommonAncestor(root.Left, p, q)
	} else if p.Val > root.Val && q.Val > root.Val {
		return lowestCommonAncestor(root.Right, p, q)
	}

	return root
}`,
    hints: [
      'Use BST property: if both values are less than root, go left; if both greater, go right; otherwise root is LCA',
      'If one value is on left and one on right of root, root is the LCA',
      'Recursively navigate the tree until you find the split point',
    ],
    requires: [],
    relatedProblems: ['lc_236', 'lc_1257'],
  },
  {
    id: 'lc_236',
    title: 'Lowest Common Ancestor of a Binary Tree',
    category: 'Trees',
    difficulty: 'medium',
    order: 50,
    acceptanceRate: 58.6,
    totalAttempts: 1650000,
    tags: ['tree', 'dfs', 'lca'],
    description: `Given a binary tree of unique values and two nodes p and q, find the lowest common ancestor (LCA) of the two nodes in the tree.

The lowest common ancestor of two nodes p and q in a tree T is the lowest node that has both p and q as descendants (where we allow a node to be a descendant of itself).

Example 1:
Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
Output: 3

Example 2:
Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
Output: 5

Constraints:
- The number of nodes in the tree is in the range [2, 10^5].
- All Node.val are unique.
- p != q
- Both p and q will exist in the tree.`,
    code: `package main

func lowestCommonAncestorBT(root, p, q *TreeNode) *TreeNode {
	if root == nil || root == p || root == q {
		return root
	}

	left := lowestCommonAncestorBT(root.Left, p, q)
	right := lowestCommonAncestorBT(root.Right, p, q)

	if left != nil && right != nil {
		return root
	}

	if left != nil {
		return left
	}

	return right
}`,
    testCode: `package main

import "testing"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func TestLowestCommonAncestorBT(t *testing.T) {
	// Build test 1 tree
	test1left := &TreeNode{
		Val:  5,
		Left: &TreeNode{Val: 6},
		Right: &TreeNode{
			Val:  2,
			Left: &TreeNode{Val: 7},
			Right: &TreeNode{Val: 4},
		},
	}
	test1right := &TreeNode{
		Val:  1,
		Left: &TreeNode{Val: 0},
		Right: &TreeNode{Val: 8},
	}
	test1root := &TreeNode{Val: 3, Left: test1left, Right: test1right}

	// Build test 2 tree
	test2left := &TreeNode{
		Val:  5,
		Left: &TreeNode{Val: 6},
		Right: &TreeNode{
			Val:  2,
			Left: &TreeNode{Val: 7},
			Right: &TreeNode{Val: 4},
		},
	}
	test2root := &TreeNode{Val: 3, Left: test2left, Right: &TreeNode{Val: 1}}

	// Build test 3 tree
	test3left := &TreeNode{
		Val:   2,
		Left:  &TreeNode{Val: 3},
		Right: &TreeNode{Val: 4},
	}
	test3root := &TreeNode{Val: 1, Left: test3left, Right: &TreeNode{Val: 5}}

	// Build test 4 tree
	test4right := &TreeNode{
		Val:   3,
		Left:  &TreeNode{Val: 4},
		Right: &TreeNode{Val: 5},
	}
	test4root := &TreeNode{Val: 1, Left: &TreeNode{Val: 2}, Right: test4right}

	tests := []struct {
		name     string
		root     *TreeNode
		p        *TreeNode
		q        *TreeNode
		expected int
	}{
		{
			name:     "LCA at root",
			root:     test1root,
			p:        test1left,
			q:        test1right,
			expected: 3,
		},
		{
			name:     "LCA is p",
			root:     test2root,
			p:        test2left,
			q:        test2left.Right.Right,
			expected: 5,
		},
		{
			name:     "both in left subtree",
			root:     test3root,
			p:        test3left.Left,
			q:        test3left.Right,
			expected: 2,
		},
		{
			name:     "both in right subtree",
			root:     test4root,
			p:        test4right.Left,
			q:        test4right.Right,
			expected: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := lowestCommonAncestorBT(tt.root, tt.p, tt.q)
			if result.Val != tt.expected {
				t.Errorf("got %v, want %v", result.Val, tt.expected)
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

func lowestCommonAncestorBT(root, p, q *TreeNode) *TreeNode {
	if root == nil || root == p || root == q {
		return root
	}

	left := lowestCommonAncestorBT(root.Left, p, q)
	right := lowestCommonAncestorBT(root.Right, p, q)

	if left != nil && right != nil {
		return root
	}

	if left != nil {
		return left
	}

	return right
}`,
    hints: [
      'Unlike BST, you cannot use value comparisons - must search both subtrees',
      'Use DFS: if node is p or q, return it; recursively check left and right',
      'If both left and right return non-nil, current node is LCA; if only one returns non-nil, return that',
    ],
    requires: [],
    relatedProblems: ['lc_235', 'lc_1257'],
  },
  {
    id: 'lc_098',
    title: 'Validate Binary Search Tree',
    category: 'Trees',
    difficulty: 'medium',
    order: 51,
    acceptanceRate: 34.7,
    totalAttempts: 2450000,
    tags: ['tree', 'bst', 'dfs', 'validation'],
    description: `Given the root of a binary tree, determine if it is a valid binary search tree (BST).

A valid BST is defined as follows:
- The left subtree of a node contains only nodes with keys less than the node's key.
- The right subtree of a node contains only nodes with keys greater than the node's key.
- Both the left and right subtrees must also be binary search trees.

Example 1:
Input: root = [2,1,3]
Output: true

Example 2:
Input: root = [5,1,4,null,null,6,7]
Output: false (root value is 5 but right subtree has 6 and 7)

Constraints:
- The number of nodes in the tree is in the range [1, 10^4].
- -2^31 <= Node.val <= 2^31 - 1`,
    code: `package main

import "math"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func isValidBST(root *TreeNode) bool {
	return validate(root, math.MinInt64, math.MaxInt64)
}

func validate(node *TreeNode, min, max int64) bool {
	if node == nil {
		return true
	}

	if int64(node.Val) <= min || int64(node.Val) >= max {
		return false
	}

	return validate(node.Left, min, int64(node.Val)) &&
	       validate(node.Right, int64(node.Val), max)
}`,
    testCode: `package main

import "testing"

func TestIsValidBST(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		expected bool
	}{
		{
			name: "valid bst",
			root: &TreeNode{
				Val: 2,
				Left: &TreeNode{Val: 1},
				Right: &TreeNode{Val: 3},
			},
			expected: true,
		},
		{
			name: "invalid - right child violates constraint",
			root: &TreeNode{
				Val: 5,
				Left: &TreeNode{Val: 1},
				Right: &TreeNode{
					Val:  4,
					Left: &TreeNode{Val: 6},
					Right: &TreeNode{Val: 7},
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
			name: "invalid - ancestor constraint violated",
			root: &TreeNode{
				Val: 10,
				Left: &TreeNode{
					Val: 5,
					Left: &TreeNode{Val: 1},
					Right: &TreeNode{Val: 7},
				},
				Right: &TreeNode{
					Val: 15,
					Left: &TreeNode{Val: 6},
					Right: &TreeNode{Val: 20},
				},
			},
			expected: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := isValidBST(tt.root)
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

func isValidBST(root *TreeNode) bool {
	return validate(root, math.MinInt64, math.MaxInt64)
}

func validate(node *TreeNode, min, max int64) bool {
	if node == nil {
		return true
	}

	if int64(node.Val) <= min || int64(node.Val) >= max {
		return false
	}

	return validate(node.Left, min, int64(node.Val)) &&
	       validate(node.Right, int64(node.Val), max)
}`,
    hints: [
      'Each node has min and max bounds based on its ancestors, not just immediate parent',
      'For left subtree, max bound is parent value; for right subtree, min bound is parent value',
      'Use DFS with min/max constraints propagated through recursion',
    ],
    requires: [],
    relatedProblems: ['lc_99', 'lc_270'],
  },
  {
    id: 'lc_230',
    title: 'Kth Smallest Element in a BST',
    category: 'Trees',
    difficulty: 'medium',
    order: 52,
    acceptanceRate: 71.3,
    totalAttempts: 1580000,
    tags: ['tree', 'bst', 'inorder', 'dfs'],
    description: `Given the root of a binary search tree, and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.

Example 1:
Input: root = [3,1,4,null,2], k = 1
Output: 1

Example 2:
Input: root = [5,3,6,2,4,null,null,1], k = 3
Output: 3

Constraints:
- The number of nodes in the tree is n.
- 1 <= k <= n <= 10^4
- 0 <= Node.val <= 10^5`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func kthSmallest(root *TreeNode, k int) int {
	result := 0
	count := 0
	inorder(root, &count, &result, k)
	return result
}

func inorder(node *TreeNode, count *int, result *int, k int) {
	if node == nil {
		return
	}

	inorder(node.Left, count, result, k)

	*count++
	if *count == k {
		*result = node.Val
		return
	}

	inorder(node.Right, count, result, k)
}`,
    testCode: `package main

import "testing"

func TestKthSmallest(t *testing.T) {
	tests := []struct {
		name     string
		root     *TreeNode
		k        int
		expected int
	}{
		{
			name: "single node",
			root: &TreeNode{Val: 1},
			k: 1,
			expected: 1,
		},
		{
			name: "kth is 1",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 1, Right: &TreeNode{Val: 2}},
				Right: &TreeNode{Val: 4},
			},
			k: 1,
			expected: 1,
		},
		{
			name: "kth in middle",
			root: &TreeNode{
				Val: 5,
				Left: &TreeNode{
					Val: 3,
					Left: &TreeNode{Val: 2, Left: &TreeNode{Val: 1}},
					Right: &TreeNode{Val: 4},
				},
				Right: &TreeNode{Val: 6},
			},
			k: 3,
			expected: 3,
		},
		{
			name: "kth is last",
			root: &TreeNode{
				Val: 1,
				Right: &TreeNode{
					Val: 2,
					Right: &TreeNode{Val: 3},
				},
			},
			k: 3,
			expected: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := kthSmallest(tt.root, tt.k)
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

func kthSmallest(root *TreeNode, k int) int {
	result := 0
	count := 0
	inorder(root, &count, &result, k)
	return result
}

func inorder(node *TreeNode, count *int, result *int, k int) {
	if node == nil {
		return
	}

	inorder(node.Left, count, result, k)

	*count++
	if *count == k {
		*result = node.Val
		return
	}

	inorder(node.Right, count, result, k)
}`,
    hints: [
      'Inorder traversal of BST produces sorted sequence',
      'Perform inorder traversal and count nodes until reaching kth element',
      'Return the value of the kth node encountered in inorder traversal',
    ],
    requires: [],
    relatedProblems: ['lc_94', 'lc_285', 'lc_515'],
  },
  {
    id: 'lc_173',
    title: 'Binary Search Tree Iterator',
    category: 'Trees',
    difficulty: 'medium',
    order: 53,
    acceptanceRate: 69.8,
    totalAttempts: 950000,
    tags: ['tree', 'bst', 'stack', 'iterator', 'design'],
    description: `Implement an iterator over a binary search tree (BST). Your iterator will be initialized with the root node of a BST.

Calling next() will return the next smallest number in the BST.

Note: next() and hasNext() should run in average O(1) time and uses O(h) memory, where h is the height of the tree.

Example:
BSTIterator iterator = new BSTIterator(root);
iterator.next();    // return 3
iterator.next();    // return 7
iterator.hasNext(); // return True
iterator.next();    // return 9
iterator.hasNext(); // return True
iterator.next();    // return 15
iterator.hasNext(); // return True
iterator.next();    // return 20
iterator.hasNext(); // return False

Constraints:
- The number of nodes in the tree is in the range [1, 10^5].
- 0 <= Node.val <= 10^6
- At most 10^5 calls will be made to hasNext and next.`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

type BSTIterator struct {
	stack []*TreeNode
}

func Constructor(root *TreeNode) BSTIterator {
	iterator := BSTIterator{stack: []*TreeNode{}}
	node := root
	for node != nil {
		iterator.stack = append(iterator.stack, node)
		node = node.Left
	}
	return iterator
}

func (this *BSTIterator) Next() int {
	node := this.stack[len(this.stack)-1]
	this.stack = this.stack[:len(this.stack)-1]

	current := node.Right
	for current != nil {
		this.stack = append(this.stack, current)
		current = current.Left
	}

	return node.Val
}

func (this *BSTIterator) HasNext() bool {
	return len(this.stack) > 0
}`,
    testCode: `package main

import "testing"

func TestBSTIterator(t *testing.T) {
	root := &TreeNode{
		Val: 7,
		Left: &TreeNode{
			Val: 3,
			Left: &TreeNode{Val: 1},
			Right: &TreeNode{Val: 5},
		},
		Right: &TreeNode{
			Val: 15,
			Left: &TreeNode{Val: 9},
			Right: &TreeNode{Val: 20},
		},
	}

	iterator := Constructor(root)

	tests := []struct {
		operation string
		expected  interface{}
	}{
		{"next", 1},
		{"next", 3},
		{"hasNext", true},
		{"next", 5},
		{"hasNext", true},
		{"next", 7},
		{"hasNext", true},
		{"next", 9},
		{"hasNext", true},
		{"next", 15},
		{"hasNext", true},
		{"next", 20},
		{"hasNext", false},
	}

	for _, tt := range tests {
		t.Run(tt.operation, func(t *testing.T) {
			if tt.operation == "next" {
				result := iterator.Next()
				expected := tt.expected.(int)
				if result != expected {
					t.Errorf("got %v, want %v", result, expected)
				}
			} else if tt.operation == "hasNext" {
				result := iterator.HasNext()
				expected := tt.expected.(bool)
				if result != expected {
					t.Errorf("got %v, want %v", result, expected)
				}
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

type BSTIterator struct {
	stack []*TreeNode
}

func Constructor(root *TreeNode) BSTIterator {
	iterator := BSTIterator{stack: []*TreeNode{}}
	node := root
	for node != nil {
		iterator.stack = append(iterator.stack, node)
		node = node.Left
	}
	return iterator
}

func (this *BSTIterator) Next() int {
	node := this.stack[len(this.stack)-1]
	this.stack = this.stack[:len(this.stack)-1]

	current := node.Right
	for current != nil {
		this.stack = append(this.stack, current)
		current = current.Left
	}

	return node.Val
}

func (this *BSTIterator) HasNext() bool {
	return len(this.stack) > 0
}`,
    hints: [
      'Use a stack to simulate inorder traversal without materializing entire sequence',
      'Initialize stack by going left from root (smallest element is leftmost)',
      'Next operation pops smallest, then pushes right subtree (if exists) and its left chain',
    ],
    requires: [],
    relatedProblems: ['lc_94', 'lc_285'],
  },
  {
    id: 'lc_297',
    title: 'Serialize and Deserialize Binary Tree',
    category: 'Trees',
    difficulty: 'hard',
    order: 54,
    acceptanceRate: 52.1,
    totalAttempts: 1100000,
    tags: ['tree', 'dfs', 'bfs', 'string', 'design'],
    description: `Serialization is the process of converting a data structure or object into a sequence of bytes so that it can be stored in a file or memory buffer, or transmitted across a network connection link to be reconstructed later in the same or another computer environment.

Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how your serialization/deserialization algorithm should work. You just need to ensure that a binary tree can be serialized to a string and this string can be deserialized to the original tree structure.

Example:
Input: root = [1,2,3,null,null,4,5]
Output: [1,2,3,null,null,4,5]

Constraints:
- The number of nodes in the tree is in the range [1, 10^4].
- -1000 <= Node.val <= 1000`,
    code: `package main

import (
	"strconv"
	"strings"
)

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

type Codec struct{}

func Constructor() Codec {
	return Codec{}
}

func (this *Codec) Serialize(root *TreeNode) string {
	if root == nil {
		return "null"
	}

	result := []string{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]

		if node == nil {
			result = append(result, "null")
		} else {
			result = append(result, strconv.Itoa(node.Val))
			queue = append(queue, node.Left, node.Right)
		}
	}

	return strings.Join(result, ",")
}

func (this *Codec) Deserialize(data string) *TreeNode {
	if data == "null" {
		return nil
	}

	parts := strings.Split(data, ",")
	val, _ := strconv.Atoi(parts[0])
	root := &TreeNode{Val: val}

	queue := []*TreeNode{root}
	i := 1

	for len(queue) > 0 && i < len(parts) {
		node := queue[0]
		queue = queue[1:]

		if i < len(parts) && parts[i] != "null" {
			lval, _ := strconv.Atoi(parts[i])
			node.Left = &TreeNode{Val: lval}
			queue = append(queue, node.Left)
		}
		i++

		if i < len(parts) && parts[i] != "null" {
			rval, _ := strconv.Atoi(parts[i])
			node.Right = &TreeNode{Val: rval}
			queue = append(queue, node.Right)
		}
		i++
	}

	return root
}`,
    testCode: `package main

import "testing"

func TestSerializeDeserialize(t *testing.T) {
	tests := []struct {
		name string
		root *TreeNode
	}{
		{
			name: "single node",
			root: &TreeNode{Val: 1},
		},
		{
			name: "complete tree",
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
				},
			},
		},
		{
			name: "null nodes",
			root: &TreeNode{
				Val: 1,
				Right: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
				},
			},
		},
		{
			name: "skewed tree",
			root: &TreeNode{
				Val: 1,
				Right: &TreeNode{
					Val: 2,
					Right: &TreeNode{Val: 3},
				},
			},
		},
	}

	codec := Constructor()

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			serialized := codec.Serialize(tt.root)
			deserialized := codec.Deserialize(serialized)
			if !treesEqual(tt.root, deserialized) {
				t.Errorf("deserialized tree does not match original")
			}
		})
	}
}

func treesEqual(t1, t2 *TreeNode) bool {
	if t1 == nil && t2 == nil {
		return true
	}
	if t1 == nil || t2 == nil {
		return false
	}
	return t1.Val == t2.Val && treesEqual(t1.Left, t2.Left) && treesEqual(t1.Right, t2.Right)
}`,
    solution: `package main

import (
	"strconv"
	"strings"
)

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

type Codec struct{}

func Constructor() Codec {
	return Codec{}
}

func (this *Codec) Serialize(root *TreeNode) string {
	if root == nil {
		return "null"
	}

	result := []string{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]

		if node == nil {
			result = append(result, "null")
		} else {
			result = append(result, strconv.Itoa(node.Val))
			queue = append(queue, node.Left, node.Right)
		}
	}

	return strings.Join(result, ",")
}

func (this *Codec) Deserialize(data string) *TreeNode {
	if data == "null" {
		return nil
	}

	parts := strings.Split(data, ",")
	val, _ := strconv.Atoi(parts[0])
	root := &TreeNode{Val: val}

	queue := []*TreeNode{root}
	i := 1

	for len(queue) > 0 && i < len(parts) {
		node := queue[0]
		queue = queue[1:]

		if i < len(parts) && parts[i] != "null" {
			lval, _ := strconv.Atoi(parts[i])
			node.Left = &TreeNode{Val: lval}
			queue = append(queue, node.Left)
		}
		i++

		if i < len(parts) && parts[i] != "null" {
			rval, _ := strconv.Atoi(parts[i])
			node.Right = &TreeNode{Val: rval}
			queue = append(queue, node.Right)
		}
		i++
	}

	return root
}`,
    hints: [
      'Use level-order traversal (BFS) for simpler serialization that preserves structure',
      'Represent null nodes with a marker (e.g., "null") in the serialized string',
      'During deserialization, reconstruct tree using same BFS order and queue',
    ],
    requires: [],
    relatedProblems: ['lc_428', 'lc_449'],
  },
  {
    id: 'lc_105',
    title: 'Construct Binary Tree from Preorder and Inorder Traversal',
    category: 'Trees',
    difficulty: 'medium',
    order: 55,
    acceptanceRate: 61.2,
    totalAttempts: 1420000,
    tags: ['tree', 'dfs', 'array', 'recursion'],
    description: `Given two integer arrays preorder and inorder where:
- preorder is the preorder traversal of a binary tree
- inorder is the inorder traversal of the same tree

Construct and return the binary tree.

Example 1:
Input: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
Output: [3,9,20,null,null,15,7]

Example 2:
Input: preorder = [-1], inorder = [-1]
Output: [-1]

Constraints:
- 1 <= preorder.length <= 3000
- inorder.length == preorder.length
- -3000 <= preorder[i], inorder[i] <= 3000
- preorder and inorder consist of unique values.
- Each value of inorder also appears in preorder.`,
    code: `package main

func buildTree(preorder []int, inorder []int) *TreeNode {
	if len(preorder) == 0 {
		return nil
	}

	inorderMap := make(map[int]int)
	for i, val := range inorder {
		inorderMap[val] = i
	}

	return buildHelper(preorder, inorder, 0, len(preorder)-1, 0, len(inorder)-1, inorderMap)
}

func buildHelper(preorder []int, inorder []int, preStart, preEnd, inStart, inEnd int, inorderMap map[int]int) *TreeNode {
	if preStart > preEnd || inStart > inEnd {
		return nil
	}

	root := &TreeNode{Val: preorder[preStart]}
	inIdx := inorderMap[preorder[preStart]]
	leftSize := inIdx - inStart

	root.Left = buildHelper(preorder, inorder, preStart+1, preStart+leftSize, inStart, inIdx-1, inorderMap)
	root.Right = buildHelper(preorder, inorder, preStart+leftSize+1, preEnd, inIdx+1, inEnd, inorderMap)

	return root
}`,
    testCode: `package main

import "testing"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func TestBuildTree(t *testing.T) {
	tests := []struct {
		name     string
		preorder []int
		inorder  []int
		expectedInorder []int
		expectedPreorder []int
	}{
		{
			name:     "single node",
			preorder: []int{1},
			inorder:  []int{1},
			expectedInorder: []int{1},
			expectedPreorder: []int{1},
		},
		{
			name:     "example tree",
			preorder: []int{3, 9, 20, 15, 7},
			inorder:  []int{9, 3, 15, 20, 7},
			expectedInorder: []int{9, 3, 15, 20, 7},
			expectedPreorder: []int{3, 9, 20, 15, 7},
		},
		{
			name:     "left skewed",
			preorder: []int{1, 2, 3},
			inorder:  []int{3, 2, 1},
			expectedInorder: []int{3, 2, 1},
			expectedPreorder: []int{1, 2, 3},
		},
		{
			name:     "right skewed",
			preorder: []int{1, 2, 3},
			inorder:  []int{1, 2, 3},
			expectedInorder: []int{1, 2, 3},
			expectedPreorder: []int{1, 2, 3},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := buildTree(tt.preorder, tt.inorder)
			resultInorder := getInorder(result)
			resultPreorder := getPreorder(result)
			if !deepEqualInt(resultInorder, tt.expectedInorder) {
				t.Errorf("inorder: got %v, want %v", resultInorder, tt.expectedInorder)
			}
			if !deepEqualInt(resultPreorder, tt.expectedPreorder) {
				t.Errorf("preorder: got %v, want %v", resultPreorder, tt.expectedPreorder)
			}
		})
	}
}

func getInorder(node *TreeNode) []int {
	if node == nil {
		return []int{}
	}
	result := []int{}
	result = append(result, getInorder(node.Left)...)
	result = append(result, node.Val)
	result = append(result, getInorder(node.Right)...)
	return result
}

func getPreorder(node *TreeNode) []int {
	if node == nil {
		return []int{}
	}
	result := []int{node.Val}
	result = append(result, getPreorder(node.Left)...)
	result = append(result, getPreorder(node.Right)...)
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
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func buildTree(preorder []int, inorder []int) *TreeNode {
	if len(preorder) == 0 {
		return nil
	}

	inorderMap := make(map[int]int)
	for i, val := range inorder {
		inorderMap[val] = i
	}

	return buildHelper(preorder, inorder, 0, len(preorder)-1, 0, len(inorder)-1, inorderMap)
}

func buildHelper(preorder []int, inorder []int, preStart, preEnd, inStart, inEnd int, inorderMap map[int]int) *TreeNode {
	if preStart > preEnd || inStart > inEnd {
		return nil
	}

	root := &TreeNode{Val: preorder[preStart]}
	inIdx := inorderMap[preorder[preStart]]
	leftSize := inIdx - inStart

	root.Left = buildHelper(preorder, inorder, preStart+1, preStart+leftSize, inStart, inIdx-1, inorderMap)
	root.Right = buildHelper(preorder, inorder, preStart+leftSize+1, preEnd, inIdx+1, inEnd, inorderMap)

	return root
}`,
    hints: [
      'First element of preorder is root; find it in inorder to split left and right',
      'Elements before root in inorder form left subtree, elements after form right subtree',
      'Use recursion: determine size of left subtree, recursively build left and right',
    ],
    requires: [],
    relatedProblems: ['lc_106', 'lc_889'],
  },
]

export { treeProblems }
