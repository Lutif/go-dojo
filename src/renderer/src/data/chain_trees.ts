import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 6 concept chain: Trees & Recursion
//
// Arc: recursive decomposition (count, depth) -> comparing trees -> transforming
// (invert) -> traversal orders (inorder, BFS level-order) -> path problems
// (path sum, all paths) -> global-best tracking (diameter, balanced) -> BST
// property (search, validate, kth) -> LCA -> build from traversals ->
// hard: max path sum, serialize/deserialize.
//
// Validate with:
//   bun scripts/check-chains.ts --chain src/renderer/src/data/chain_trees.ts

export const TREES_CHAIN: ConceptChain = {
  stageId: 'trees',
  steps: [
    {
      id: 'tr_01_count_nodes',
      concept: 'A tree is defined recursively: each call handles one node and delegates to its children.',
      requires: [],
    },
    {
      id: 'lc_104_maximum_depth',
      concept: 'Return the larger of the two subtree depths, plus one for the current node.',
      requires: ['tr_01_count_nodes'],
    },
    {
      id: 'lc_100_same_tree',
      concept: 'Two trees are identical when their roots match and both subtrees match recursively.',
      requires: ['tr_01_count_nodes'],
    },
    {
      id: 'lc_101_symmetric_tree',
      concept: 'Symmetry means the left subtree mirrors the right; write a helper that compares nodes from opposite sides.',
      requires: ['lc_100_same_tree'],
    },
    {
      id: 'lc_226_invert_tree',
      concept: 'Transform a tree by swapping children at every node while recursing.',
      requires: ['tr_01_count_nodes'],
    },
    {
      id: 'lc_094',
      concept: 'Inorder traversal (left, root, right) collects values into a slice using a closure.',
      requires: ['tr_01_count_nodes'],
    },
    {
      id: 'lc_102',
      concept: 'BFS with a queue visits nodes level by level; snapshot the queue length before expanding.',
      requires: ['tr_01_count_nodes'],
    },
    {
      id: 'lc_199_binary_tree_right_view',
      concept: 'From each BFS level, keep only the last node — the one visible from the right.',
      requires: ['lc_102'],
    },
    {
      id: 'lc_112',
      concept: 'Pass a running budget down the tree; at a leaf, check whether the budget is exactly spent.',
      requires: ['tr_01_count_nodes'],
    },
    {
      id: 'lc_257_binary_tree_paths',
      concept: 'Accumulate a path string as you recurse; record it at every leaf.',
      requires: ['lc_112'],
    },
    {
      id: 'lc_543_diameter',
      concept: 'Track a global best across recursive calls; return the height so the parent can combine both sides.',
      requires: ['lc_104_maximum_depth'],
    },
    {
      id: 'lc_110_balanced',
      concept: 'Return a sentinel (-1) to signal failure and avoid redundant work.',
      requires: ['lc_543_diameter'],
    },
    {
      id: 'lc_700_search_bst',
      concept: 'The BST property tells you which subtree to recurse into at every node.',
      requires: ['tr_01_count_nodes'],
    },
    {
      id: 'lc_235',
      concept: 'In a BST, the first node whose value lies between p and q (inclusive) is their lowest common ancestor.',
      requires: ['lc_700_search_bst'],
    },
    {
      id: 'lc_098',
      concept: 'Pass a valid-value window [lo, hi] down the tree; each node tightens the window for its children.',
      requires: ['lc_700_search_bst', 'lc_094'],
    },
    {
      id: 'lc_230',
      concept: 'Inorder traversal of a BST yields values in sorted order; count to k.',
      requires: ['lc_094', 'lc_700_search_bst'],
    },
    {
      id: 'lc_236',
      concept: 'In a general tree, recurse both sides; if each side finds one target, the current node is the LCA.',
      requires: ['lc_235', 'lc_257_binary_tree_paths'],
    },
    {
      id: 'lc_105',
      concept: 'Preorder gives the root; find it in inorder to split left and right subtrees, then recurse.',
      requires: ['lc_094', 'lc_257_binary_tree_paths'],
    },
    {
      id: 'lc_124_binary_tree_max_path_sum',
      concept: 'At each node, the best path through it uses the positive gains from each side; track the global maximum.',
      requires: ['lc_543_diameter', 'lc_110_balanced'],
    },
    {
      id: 'lc_297',
      concept: 'Preorder traversal with a nil sentinel serialises a tree; replaying that sequence in the same order rebuilds it.',
      requires: ['lc_094', 'lc_105'],
    },
  ],
}

type Draft = Omit<Problem, 'category' | 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ─── 1. Count nodes ──────────────────────────────────────────────────────
  {
    id: 'tr_01_count_nodes',
    title: 'Count Nodes in a Binary Tree',
    difficulty: 'easy',
    tags: ['Trees', 'Recursion'],
    description: `Count the total number of nodes in a binary tree. Each node has an integer value, a left child, and a right child (either may be absent).

**Example 1:**
\`\`\`
Input:
    1
   / \\
  2   3
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input:
    1
   /
  2
Output: 2
\`\`\`

**Constraints:**
- The number of nodes is in the range [0, 10^4].
- -1000 <= Node.Val <= 1000`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// CountNodes returns the total number of nodes in the tree rooted at root.
func CountNodes(root *TreeNode) int {
	// TODO: a nil node contributes 0; every other node contributes 1 plus its subtrees
	return 0
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestCountNodes(t *testing.T) {
	tests := []struct {
		vals []int
		want int
	}{
		{[]int{}, 0},
		{[]int{1}, 1},
		{[]int{1, 2, 3}, 3},
		{[]int{1, 2, 3, 4, 5}, 5},
		{[]int{1, null, 2, null, 3}, 3},
		{[]int{1, 2, 3, 4, 5, 6, 7}, 7},
		{[]int{-5, -3, -1}, 3},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		if got := CountNodes(root); got != tt.want {
			t.Errorf("CountNodes(%v) = %d, want %d", tt.vals, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// CountNodes returns the total number of nodes in the tree rooted at root.
func CountNodes(root *TreeNode) int {
	if root == nil {
		return 0
	}
	return 1 + CountNodes(root.Left) + CountNodes(root.Right)
}
`,
    hints: [
      'A nil pointer means there is no node there — it contributes 0.',
      'Each non-nil node contributes 1, plus whatever its left and right subtrees contain.',
      'The function calls itself on root.Left and root.Right: that is the full solution.',
    ],
  },

  // ─── 2. Maximum depth ────────────────────────────────────────────────────
  {
    id: 'lc_104_maximum_depth',
    title: 'Maximum Depth of Binary Tree',
    difficulty: 'easy',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `Return the maximum depth of a binary tree. The depth is the number of nodes along the longest path from the root down to the farthest leaf.

**Example 1:**
\`\`\`
Input:
    3
   / \\
  9  20
    /  \\
   15   7
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input:
  1
   \\
    2
Output: 2
\`\`\`

**Constraints:**
- The number of nodes is in the range [0, 10^4].
- -100 <= Node.Val <= 100`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// MaxDepth returns the maximum depth (number of nodes on the longest root-to-leaf path).
func MaxDepth(root *TreeNode) int {
	// TODO: depth of nil is 0; otherwise take the deeper subtree and add 1
	return 0
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestMaxDepth(t *testing.T) {
	tests := []struct {
		vals []int
		want int
	}{
		{[]int{}, 0},
		{[]int{1}, 1},
		{[]int{3, 9, 20, null, null, 15, 7}, 3},
		{[]int{1, null, 2}, 2},
		{[]int{1, 2, 3, 4, 5}, 3},
		{[]int{1, 2, null, 3, null, 4}, 4},
		{[]int{1, 2, 3, 4, 5, 6, 7}, 3},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		if got := MaxDepth(root); got != tt.want {
			t.Errorf("MaxDepth(%v) = %d, want %d", tt.vals, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// MaxDepth returns the maximum depth (number of nodes on the longest root-to-leaf path).
func MaxDepth(root *TreeNode) int {
	if root == nil {
		return 0
	}
	return 1 + max(MaxDepth(root.Left), MaxDepth(root.Right))
}
`,
    hints: [
      'Same recursive shape as CountNodes: base case is nil.',
      'At each node you need to know the depth of both subtrees. Recurse left, recurse right.',
      'The depth through the current node is 1 plus the deeper of the two subtrees. Use max().',
    ],
  },

  // ─── 3. Same tree ────────────────────────────────────────────────────────
  {
    id: 'lc_100_same_tree',
    title: 'Same Tree',
    difficulty: 'easy',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `Given the roots of two binary trees, return \`true\` if they are structurally identical and all corresponding nodes have the same value.

**Example 1:**
\`\`\`
Input: p = [1,2,3], q = [1,2,3]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: p = [1,2], q = [1,null,2]
Output: false
\`\`\`

**Constraints:**
- The number of nodes in both trees is in the range [0, 100].
- -10^4 <= Node.Val <= 10^4`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// IsSameTree reports whether two trees have the same structure and node values.
func IsSameTree(p *TreeNode, q *TreeNode) bool {
	// TODO: both nil means equal; one nil means different; else compare values and recurse
	return false
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestIsSameTree(t *testing.T) {
	tests := []struct {
		pVals []int
		qVals []int
		want  bool
	}{
		{[]int{1, 2, 3}, []int{1, 2, 3}, true},
		{[]int{1, 2}, []int{1, null, 2}, false},
		{[]int{1, 2, 1}, []int{1, 1, 2}, false},
		{[]int{}, []int{}, true},
		{[]int{1}, []int{1}, true},
		{[]int{1}, []int{2}, false},
		{[]int{1, 2, 3, 4}, []int{1, 2, 3, 4}, true},
		{[]int{1, 2}, []int{1, 2, 3}, false},
	}
	for _, tt := range tests {
		p := buildTree(tt.pVals)
		q := buildTree(tt.qVals)
		if got := IsSameTree(p, q); got != tt.want {
			t.Errorf("IsSameTree(%v, %v) = %v, want %v", tt.pVals, tt.qVals, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// IsSameTree reports whether two trees have the same structure and node values.
func IsSameTree(p *TreeNode, q *TreeNode) bool {
	if p == nil && q == nil {
		return true
	}
	if p == nil || q == nil {
		return false
	}
	return p.Val == q.Val &&
		IsSameTree(p.Left, q.Left) &&
		IsSameTree(p.Right, q.Right)
}
`,
    hints: [
      'Start with the two nil cases: both nil means equal, exactly one nil means different.',
      'When both are non-nil, the values must match — and the left subtrees must match, and the right subtrees must match.',
      'Three conditions joined with &&. Each recursive call shrinks the problem.',
    ],
  },

  // ─── 4. Symmetric tree ───────────────────────────────────────────────────
  {
    id: 'lc_101_symmetric_tree',
    title: 'Symmetric Tree',
    difficulty: 'easy',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `Return \`true\` if a binary tree is a mirror image of itself (symmetric around its centre).

**Example 1:**
\`\`\`
Input:
    1
   / \\
  2   2
 / \\ / \\
3  4 4  3
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input:
    1
   / \\
  2   2
   \\   \\
    3    3
Output: false
\`\`\`

**Constraints:**
- The number of nodes is in the range [1, 1000].
- -100 <= Node.Val <= 100`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// IsSymmetric reports whether the tree is symmetric around its centre.
func IsSymmetric(root *TreeNode) bool {
	// TODO: write a helper that checks if two nodes are mirrors of each other
	return false
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestIsSymmetric(t *testing.T) {
	tests := []struct {
		vals []int
		want bool
	}{
		{[]int{1, 2, 2, 3, 4, 4, 3}, true},
		{[]int{1, 2, 2, null, 3, null, 3}, false},
		{[]int{1}, true},
		{[]int{1, 2, 2}, true},
		{[]int{1, 2, 3}, false},
		{[]int{1, 2, 2, 2, null, 2}, false},
		{[]int{1, 2, 2, null, null, null, null}, true},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		if got := IsSymmetric(root); got != tt.want {
			t.Errorf("IsSymmetric(%v) = %v, want %v", tt.vals, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// IsSymmetric reports whether the tree is symmetric around its centre.
func IsSymmetric(root *TreeNode) bool {
	return mirror(root.Left, root.Right)
}

// mirror reports whether a and b are mirror images of each other.
func mirror(a, b *TreeNode) bool {
	if a == nil && b == nil {
		return true
	}
	if a == nil || b == nil {
		return false
	}
	// Values match, and the outer children match, and the inner children match.
	return a.Val == b.Val &&
		mirror(a.Left, b.Right) &&
		mirror(a.Right, b.Left)
}
`,
    hints: [
      'The root\'s left and right subtrees must be mirrors of each other — write a helper that takes two nodes.',
      'Two nodes are mirrors when their values match, and a.Left mirrors b.Right, and a.Right mirrors b.Left — the outer pair and the inner pair.',
      'Same two nil cases as IsSameTree, but the recursive calls cross sides instead of going straight down.',
    ],
  },

  // ─── 5. Invert binary tree ───────────────────────────────────────────────
  {
    id: 'lc_226_invert_tree',
    title: 'Invert Binary Tree',
    difficulty: 'easy',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `Invert a binary tree (swap every node's left and right children) and return its root.

**Example 1:**
\`\`\`
Input:
      4
     / \\
    2   7
   / \\ / \\
  1  3 6  9
Output:
      4
     / \\
    7   2
   / \\ / \\
  9  6 3  1
\`\`\`

**Example 2:**
\`\`\`
Input:  2
       / \\
      1   3
Output: 2
       / \\
      3   1
\`\`\`

**Constraints:**
- The number of nodes is in the range [0, 100].
- -100 <= Node.Val <= 100`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// InvertTree swaps every left and right child in the tree and returns the root.
func InvertTree(root *TreeNode) *TreeNode {
	// TODO: recurse into both subtrees first, then swap the two children
	return root
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func treeVals(root *TreeNode) []int {
	if root == nil {
		return nil
	}
	var result []int
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		node := queue[0]
		queue = queue[1:]
		if node == nil {
			result = append(result, null)
		} else {
			result = append(result, node.Val)
			queue = append(queue, node.Left, node.Right)
		}
	}
	// trim trailing nulls
	for len(result) > 0 && result[len(result)-1] == null {
		result = result[:len(result)-1]
	}
	return result
}

func treeEqual(a, b *TreeNode) bool {
	if a == nil && b == nil {
		return true
	}
	if a == nil || b == nil {
		return false
	}
	return a.Val == b.Val && treeEqual(a.Left, b.Left) && treeEqual(a.Right, b.Right)
}

func TestInvertTree(t *testing.T) {
	tests := []struct {
		input []int
		want  []int
	}{
		{[]int{4, 2, 7, 1, 3, 6, 9}, []int{4, 7, 2, 9, 6, 3, 1}},
		{[]int{2, 1, 3}, []int{2, 3, 1}},
		{[]int{}, []int(nil)},
		{[]int{1}, []int{1}},
		{[]int{1, 2}, []int{1, null, 2}},
		{[]int{3, 1, 2}, []int{3, 2, 1}},
	}
	for _, tt := range tests {
		root := buildTree(tt.input)
		got := InvertTree(root)
		want := buildTree(tt.want)
		if !treeEqual(got, want) {
			t.Errorf("InvertTree(%v) = %v, want %v", tt.input, treeVals(got), tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// InvertTree swaps every left and right child in the tree and returns the root.
func InvertTree(root *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}
	// Invert each subtree, then swap.
	root.Left, root.Right = InvertTree(root.Right), InvertTree(root.Left)
	return root
}
`,
    hints: [
      'Return nil immediately for a nil root — nothing to invert.',
      'The inversion is local: swap root.Left and root.Right, then do the same for each subtree.',
      'Go allows both sides of an assignment to be evaluated before any assignment happens: root.Left, root.Right = InvertTree(root.Right), InvertTree(root.Left) does the swap and recurses in one line.',
    ],
  },

  // ─── 6. Inorder traversal ────────────────────────────────────────────────
  {
    id: 'lc_094',
    title: 'Binary Tree Inorder Traversal',
    difficulty: 'easy',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `Return the inorder traversal of a binary tree's node values: visit the left subtree, then the current node, then the right subtree.

**Example 1:**
\`\`\`
Input:
    1
     \\
      2
     /
    3
Output: [1, 3, 2]
\`\`\`

**Example 2:**
\`\`\`
Input:  1
       / \\
      2   3
Output: [2, 1, 3]
\`\`\`

**Constraints:**
- The number of nodes is in the range [0, 100].
- -100 <= Node.Val <= 100`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// InorderTraversal returns the values of the tree in inorder (left, root, right).
func InorderTraversal(root *TreeNode) []int {
	// TODO: declare a result slice, write a recursive helper using a closure, call it
	return nil
}
`,
    testCode: `package main

import (
	"math"
	"slices"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestInorderTraversal(t *testing.T) {
	tests := []struct {
		vals []int
		want []int
	}{
		{[]int{1, null, 2, 3}, []int{1, 3, 2}},
		{[]int{}, nil},
		{[]int{1}, []int{1}},
		{[]int{1, 2, 3}, []int{2, 1, 3}},
		{[]int{4, 2, 6, 1, 3, 5, 7}, []int{1, 2, 3, 4, 5, 6, 7}},
		{[]int{3, 1, null, null, 2}, []int{1, 2, 3}},
		{[]int{5, 3, 7, 1, 4}, []int{1, 3, 4, 5, 7}},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		got := InorderTraversal(root)
		if !slices.Equal(got, tt.want) {
			t.Errorf("InorderTraversal(%v) = %v, want %v", tt.vals, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// InorderTraversal returns the values of the tree in inorder (left, root, right).
func InorderTraversal(root *TreeNode) []int {
	var result []int
	var dfs func(*TreeNode)
	dfs = func(node *TreeNode) {
		if node == nil {
			return
		}
		dfs(node.Left)
		result = append(result, node.Val)
		dfs(node.Right)
	}
	dfs(root)
	return result
}
`,
    hints: [
      'Declare var result []int outside the helper so every recursive call can append to the same slice.',
      'Inorder means: recurse left, append the current value, recurse right — in that exact order.',
      'Use a closure: var dfs func(*TreeNode); dfs = func(node *TreeNode) { ... }. The two-step declaration is needed in Go to call dfs recursively inside its own body.',
    ],
  },

  // ─── 7. Level order traversal ─────────────────────────────────────────────
  {
    id: 'lc_102',
    title: 'Binary Tree Level Order Traversal',
    difficulty: 'medium',
    tags: ['Trees', 'BFS'],
    description: `Return the level-order traversal of a binary tree's node values: collect the values at each depth into their own slice, left to right.

**Example 1:**
\`\`\`
Input:
    3
   / \\
  9  20
    /  \\
   15   7
Output: [[3],[9,20],[15,7]]
\`\`\`

**Example 2:**
\`\`\`
Input: [1]
Output: [[1]]
\`\`\`

**Constraints:**
- The number of nodes is in the range [0, 2000].
- -1000 <= Node.Val <= 1000`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// LevelOrder returns the values of each tree level in a separate slice.
func LevelOrder(root *TreeNode) [][]int {
	// TODO: use a queue slice; at each iteration, snapshot the queue length to know
	// how many nodes are on the current level before adding their children
	return nil
}
`,
    testCode: `package main

import (
	"fmt"
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestLevelOrder(t *testing.T) {
	tests := []struct {
		vals []int
		want [][]int
	}{
		{[]int{3, 9, 20, null, null, 15, 7}, [][]int{{3}, {9, 20}, {15, 7}}},
		{[]int{1}, [][]int{{1}}},
		{[]int{}, nil},
		{[]int{1, 2, 3, 4, 5}, [][]int{{1}, {2, 3}, {4, 5}}},
		{[]int{1, null, 2, null, 3}, [][]int{{1}, {2}, {3}}},
		{[]int{1, 2, 3, 4, null, null, 5}, [][]int{{1}, {2, 3}, {4, 5}}},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		got := LevelOrder(root)
		if fmt.Sprint(got) != fmt.Sprint(tt.want) {
			t.Errorf("LevelOrder(%v) = %v, want %v", tt.vals, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// LevelOrder returns the values of each tree level in a separate slice.
func LevelOrder(root *TreeNode) [][]int {
	if root == nil {
		return nil
	}
	var result [][]int
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		n := len(queue) // number of nodes on this level
		level := make([]int, n)
		for i := 0; i < n; i++ {
			node := queue[i]
			level[i] = node.Val
			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
		queue = queue[n:] // consume the processed level
		result = append(result, level)
	}
	return result
}
`,
    hints: [
      'Start with a queue containing just the root. Each iteration of the outer loop processes one level.',
      'Before adding children, record n := len(queue). The next n items in the queue are all on the current level.',
      'After visiting all n nodes, slice the queue with queue = queue[n:] to discard the finished level.',
    ],
  },

  // ─── 8. Right side view ──────────────────────────────────────────────────
  {
    id: 'lc_199_binary_tree_right_view',
    title: 'Binary Tree Right Side View',
    difficulty: 'medium',
    tags: ['Trees', 'BFS'],
    description: `Imagine standing to the right of a binary tree looking left. Return the values of the nodes you can see, listed from top to bottom.

**Example 1:**
\`\`\`
Input:
    1
   / \\
  2   3
   \\   \\
    5   4
Output: [1, 3, 4]
\`\`\`

**Example 2:**
\`\`\`
Input:  1
       /
      2
Output: [1, 2]
\`\`\`

**Constraints:**
- The number of nodes is in the range [0, 100].
- -100 <= Node.Val <= 100`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// RightSideView returns the value of the rightmost visible node at each depth.
func RightSideView(root *TreeNode) []int {
	// TODO: BFS level by level; the last node processed at each level is the visible one
	return nil
}
`,
    testCode: `package main

import (
	"math"
	"slices"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestRightSideView(t *testing.T) {
	tests := []struct {
		vals []int
		want []int
	}{
		{[]int{1, 2, 3, null, 5, null, 4}, []int{1, 3, 4}},
		{[]int{1, null, 3}, []int{1, 3}},
		{[]int{}, nil},
		{[]int{1}, []int{1}},
		{[]int{1, 2}, []int{1, 2}},
		{[]int{1, 2, 3, 4}, []int{1, 3, 4}},
		{[]int{1, 2, 3, null, null, 4}, []int{1, 3, 4}},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		got := RightSideView(root)
		if !slices.Equal(got, tt.want) {
			t.Errorf("RightSideView(%v) = %v, want %v", tt.vals, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// RightSideView returns the value of the rightmost visible node at each depth.
func RightSideView(root *TreeNode) []int {
	if root == nil {
		return nil
	}
	var result []int
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		n := len(queue)
		for i := 0; i < n; i++ {
			node := queue[i]
			if i == n-1 {
				result = append(result, node.Val) // last node on this level
			}
			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}
		queue = queue[n:]
	}
	return result
}
`,
    hints: [
      'Same BFS skeleton as Level Order Traversal: snapshot n := len(queue) before expanding.',
      'You only need one value per level: the last node processed (index n-1) is the rightmost.',
      'Append node.Val only when i == n-1 inside the inner loop.',
    ],
  },

  // ─── 9. Path sum ─────────────────────────────────────────────────────────
  {
    id: 'lc_112',
    title: 'Path Sum',
    difficulty: 'easy',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `Return \`true\` if there is a root-to-leaf path in the tree where the node values add up to \`targetSum\`. A leaf is a node with no children.

**Example 1:**
\`\`\`
Input:
      5
     / \\
    4   8
   /   / \\
  11  13  4
 /  \\      \\
7    2       1
targetSum = 22
Output: true  (5 -> 4 -> 11 -> 2)
\`\`\`

**Example 2:**
\`\`\`
Input: [1,2,3], targetSum = 5
Output: false
\`\`\`

**Constraints:**
- The number of nodes is in the range [0, 5000].
- -1000 <= Node.Val <= 1000
- -1000 <= targetSum <= 1000`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// HasPathSum reports whether any root-to-leaf path sums to targetSum.
func HasPathSum(root *TreeNode, targetSum int) bool {
	// TODO: subtract the current node's value and check whether a leaf has used the full budget
	return false
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestHasPathSum(t *testing.T) {
	tests := []struct {
		vals      []int
		targetSum int
		want      bool
	}{
		{[]int{5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1}, 22, true},
		{[]int{1, 2, 3}, 5, false},
		{[]int{}, 0, false},
		{[]int{1}, 1, true},
		{[]int{1}, 0, false},
		{[]int{1, 2}, 1, false},
		{[]int{-2, null, -3}, -5, true},
		{[]int{1, -2, -3, 1, 3, -2, null, -1}, -1, true},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		if got := HasPathSum(root, tt.targetSum); got != tt.want {
			t.Errorf("HasPathSum(%v, %d) = %v, want %v", tt.vals, tt.targetSum, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// HasPathSum reports whether any root-to-leaf path sums to targetSum.
func HasPathSum(root *TreeNode, targetSum int) bool {
	if root == nil {
		return false
	}
	remaining := targetSum - root.Val
	// At a leaf: check whether the budget is exactly spent.
	if root.Left == nil && root.Right == nil {
		return remaining == 0
	}
	return HasPathSum(root.Left, remaining) || HasPathSum(root.Right, remaining)
}
`,
    hints: [
      'Subtract root.Val from the target as you go down. By the time you reach a leaf, all you need to check is whether the remainder is 0.',
      'A leaf is a node where both root.Left and root.Right are nil. Only check the budget there.',
      'Return false for a nil root — an empty subtree cannot finish the path.',
    ],
  },

  // ─── 10. Binary tree paths ───────────────────────────────────────────────
  {
    id: 'lc_257_binary_tree_paths',
    title: 'Binary Tree Paths',
    difficulty: 'easy',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `Return all root-to-leaf paths in a binary tree as strings. Each path should be written as the node values joined by "->".

**Example 1:**
\`\`\`
Input:
    1
   / \\
  2   3
   \\
    5
Output: ["1->2->5", "1->3"]
\`\`\`

**Example 2:**
\`\`\`
Input: [1]
Output: ["1"]
\`\`\`

**Constraints:**
- The number of nodes is in the range [1, 100].
- -100 <= Node.Val <= 100`,
    code: `package main

import "strconv"

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// BinaryTreePaths returns all root-to-leaf path strings joined by "->".
func BinaryTreePaths(root *TreeNode) []string {
	// TODO: carry the current path string down; record it when you reach a leaf
	_ = strconv.Itoa // hint: you will need this to convert node values to strings
	return nil
}
`,
    testCode: `package main

import (
	"math"
	"slices"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestBinaryTreePaths(t *testing.T) {
	tests := []struct {
		vals []int
		want []string
	}{
		{[]int{1, 2, 3, null, 5}, []string{"1->2->5", "1->3"}},
		{[]int{1}, []string{"1"}},
		{[]int{1, 2}, []string{"1->2"}},
		{[]int{1, 2, 3}, []string{"1->2", "1->3"}},
		{[]int{1, 2, 3, 4, 5}, []string{"1->2->4", "1->2->5", "1->3"}},
		{[]int{-1, -2, -3}, []string{"-1->-2", "-1->-3"}},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		got := BinaryTreePaths(root)
		slices.Sort(got)
		want := slices.Clone(tt.want)
		slices.Sort(want)
		if !slices.Equal(got, want) {
			t.Errorf("BinaryTreePaths(%v) = %v, want %v", tt.vals, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "strconv"

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// BinaryTreePaths returns all root-to-leaf path strings joined by "->".
func BinaryTreePaths(root *TreeNode) []string {
	var result []string
	var dfs func(*TreeNode, string)
	dfs = func(node *TreeNode, path string) {
		if node.Left == nil && node.Right == nil {
			result = append(result, path)
			return
		}
		if node.Left != nil {
			dfs(node.Left, path+"->"+strconv.Itoa(node.Left.Val))
		}
		if node.Right != nil {
			dfs(node.Right, path+"->"+strconv.Itoa(node.Right.Val))
		}
	}
	if root != nil {
		dfs(root, strconv.Itoa(root.Val))
	}
	return result
}
`,
    hints: [
      'Use a closure with a path string argument. Start the first call as dfs(root, strconv.Itoa(root.Val)).',
      'At a leaf (both children nil), append path to the result — do not recurse further.',
      'When extending the path to a child, concatenate "->"+strconv.Itoa(child.Val). The original path is unchanged by the recursive calls.',
    ],
  },

  // ─── 11. Diameter of binary tree ─────────────────────────────────────────
  {
    id: 'lc_543_diameter',
    title: 'Diameter of Binary Tree',
    difficulty: 'easy',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `The diameter of a binary tree is the length (in edges) of the longest path between any two nodes. The path may or may not pass through the root. Return the diameter.

**Example 1:**
\`\`\`
Input:
      1
     / \\
    2   3
   / \\
  4   5
Output: 3  (the path 4->2->1->3 or 5->2->1->3 has 3 edges)
\`\`\`

**Example 2:**
\`\`\`
Input:  1
       /
      2
Output: 1
\`\`\`

**Constraints:**
- The number of nodes is in the range [1, 10^4].
- -100 <= Node.Val <= 100`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// DiameterOfBinaryTree returns the length in edges of the longest path between any two nodes.
func DiameterOfBinaryTree(root *TreeNode) int {
	// TODO: at each node, left_height + right_height is the diameter through that node;
	// track the maximum across all nodes while returning height up to the caller
	return 0
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestDiameterOfBinaryTree(t *testing.T) {
	tests := []struct {
		vals []int
		want int
	}{
		{[]int{1, 2, 3, 4, 5}, 3},
		{[]int{1, 2}, 1},
		{[]int{1}, 0},
		{[]int{1, 2, 3, 4, null, null, 5}, 4},
		{[]int{4, -7, -3, null, null, -9, -3, 9, -7, -4, null, 6, null, -6, -6, null, null, 0, 6, 5, null, 9, null, null, -1, -4, null, null, null, -2}, 8},
		{[]int{1, 2, 3, 4, 5, 6, 7}, 4},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		if got := DiameterOfBinaryTree(root); got != tt.want {
			t.Errorf("DiameterOfBinaryTree(%v) = %d, want %d", tt.vals, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// DiameterOfBinaryTree returns the length in edges of the longest path between any two nodes.
func DiameterOfBinaryTree(root *TreeNode) int {
	best := 0
	var height func(*TreeNode) int
	height = func(node *TreeNode) int {
		if node == nil {
			return 0
		}
		l, r := height(node.Left), height(node.Right)
		// The longest path through this node uses both sides.
		if l+r > best {
			best = l + r
		}
		return 1 + max(l, r) // return height so the parent can use it
	}
	height(root)
	return best
}
`,
    hints: [
      'The diameter through a given node equals the height of its left subtree plus the height of its right subtree (both in edges).',
      'Your helper should return the height of its subtree so the parent can combine both sides, but update a "best so far" variable before returning.',
      'Declare best := 0 outside the closure. After visiting both children, do if l+r > best { best = l+r }. Return 1+max(l,r) as the height.',
    ],
  },

  // ─── 12. Balanced binary tree ────────────────────────────────────────────
  {
    id: 'lc_110_balanced',
    title: 'Balanced Binary Tree',
    difficulty: 'easy',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `A height-balanced binary tree is one where every node's left and right subtrees differ in height by at most 1. Return \`true\` if the tree is height-balanced.

**Example 1:**
\`\`\`
Input:
    3
   / \\
  9  20
    /  \\
   15   7
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input:
       1
      / \\
     2   2
    / \\
   3   3
  / \\
 4   4
Output: false
\`\`\`

**Constraints:**
- The number of nodes is in the range [0, 5000].
- -10^4 <= Node.Val <= 10^4`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// IsBalanced reports whether the tree is height-balanced.
func IsBalanced(root *TreeNode) bool {
	// TODO: write a helper that returns the height on success and -1 to signal imbalance
	return false
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestIsBalanced(t *testing.T) {
	tests := []struct {
		vals []int
		want bool
	}{
		{[]int{3, 9, 20, null, null, 15, 7}, true},
		{[]int{1, 2, 2, 3, 3, null, null, 4, 4}, false},
		{[]int{}, true},
		{[]int{1}, true},
		{[]int{1, 2, 3, 4, 5}, true},
		{[]int{1, 2, null, 3, null, null, null, 4}, false},
		{[]int{1, 2, 3, 4, null, null, null, 5}, false},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		if got := IsBalanced(root); got != tt.want {
			t.Errorf("IsBalanced(%v) = %v, want %v", tt.vals, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// IsBalanced reports whether the tree is height-balanced.
func IsBalanced(root *TreeNode) bool {
	return checkHeight(root) != -1
}

// checkHeight returns the height of the subtree, or -1 if it is already unbalanced.
func checkHeight(node *TreeNode) int {
	if node == nil {
		return 0
	}
	l := checkHeight(node.Left)
	if l == -1 {
		return -1 // propagate failure without further work
	}
	r := checkHeight(node.Right)
	if r == -1 {
		return -1
	}
	diff := l - r
	if diff < -1 || diff > 1 {
		return -1
	}
	return 1 + max(l, r)
}
`,
    hints: [
      'Same global-best pattern as Diameter, but instead of maximising you need to detect failure. Use -1 as the sentinel.',
      'If either recursive call returns -1, propagate -1 immediately — no need to compute the other side.',
      'After both calls return non-negative heights, check abs(l-r) <= 1. If the check passes, return 1+max(l,r) as the height.',
    ],
  },

  // ─── 13. Search in a BST ─────────────────────────────────────────────────
  {
    id: 'lc_700_search_bst',
    title: 'Search in a Binary Search Tree',
    difficulty: 'easy',
    tags: ['Trees', 'BST', 'Recursion'],
    description: `Given the root of a binary search tree and an integer \`val\`, find the node whose value equals \`val\` and return the subtree rooted at that node. If no such node exists, return \`null\`.

In a BST every node satisfies: all values in its left subtree are smaller, and all values in its right subtree are larger.

**Example 1:**
\`\`\`
Input: root = [4,2,7,1,3], val = 2
Output: [2,1,3]
\`\`\`

**Example 2:**
\`\`\`
Input: root = [4,2,7,1,3], val = 5
Output: null
\`\`\`

**Constraints:**
- The number of nodes is in the range [1, 5000].
- 1 <= Node.Val, val <= 10^7`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// SearchBST returns the node with Val == val, or nil if not found.
func SearchBST(root *TreeNode, val int) *TreeNode {
	// TODO: compare val with root.Val and descend left or right accordingly
	return nil
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestSearchBST(t *testing.T) {
	bst := buildTree([]int{4, 2, 7, 1, 3})
	tests := []struct {
		val      int
		wantVal  int
		wantNil  bool
	}{
		{2, 2, false},
		{5, 0, true},
		{4, 4, false},
		{1, 1, false},
		{3, 3, false},
		{7, 7, false},
		{6, 0, true},
	}
	for _, tt := range tests {
		got := SearchBST(bst, tt.val)
		if tt.wantNil {
			if got != nil {
				t.Errorf("SearchBST(bst, %d) = node(%d), want nil", tt.val, got.Val)
			}
		} else {
			if got == nil || got.Val != tt.wantVal {
				gotVal := 0
				if got != nil {
					gotVal = got.Val
				}
				t.Errorf("SearchBST(bst, %d).Val = %d, want %d", tt.val, gotVal, tt.wantVal)
			}
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// SearchBST returns the node with Val == val, or nil if not found.
func SearchBST(root *TreeNode, val int) *TreeNode {
	if root == nil || root.Val == val {
		return root
	}
	if val < root.Val {
		return SearchBST(root.Left, val)
	}
	return SearchBST(root.Right, val)
}
`,
    hints: [
      'If root is nil or root.Val equals val, return root — both are base cases.',
      'The BST property tells you which half to discard: if val < root.Val, the target can only be in the left subtree.',
      'Otherwise recurse right. Each call eliminates half the remaining nodes.',
    ],
  },

  // ─── 14. LCA in BST ──────────────────────────────────────────────────────
  {
    id: 'lc_235',
    title: 'Lowest Common Ancestor of a Binary Search Tree',
    difficulty: 'easy',
    tags: ['Trees', 'BST'],
    description: `Given a BST and two distinct node values \`p\` and \`q\` that are both present in the tree, return their lowest common ancestor (LCA). The LCA is defined as the deepest node that has both p and q as descendants (a node is a descendant of itself).

**Example 1:**
\`\`\`
Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
Output: 6
\`\`\`

**Example 2:**
\`\`\`
Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4
Output: 2
\`\`\`

**Constraints:**
- All Node.Val are unique.
- p != q; both p and q exist in the tree.`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// LowestCommonAncestorBST returns the LCA of the nodes with values p.Val and q.Val.
func LowestCommonAncestorBST(root, p, q *TreeNode) *TreeNode {
	// TODO: use the BST property; the split point is the LCA
	return nil
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func findNode(root *TreeNode, val int) *TreeNode {
	if root == nil {
		return nil
	}
	if root.Val == val {
		return root
	}
	if l := findNode(root.Left, val); l != nil {
		return l
	}
	return findNode(root.Right, val)
}

func TestLowestCommonAncestorBST(t *testing.T) {
	root := buildTree([]int{6, 2, 8, 0, 4, 7, 9, null, null, 3, 5})
	tests := []struct {
		pVal, qVal int
		wantVal    int
	}{
		{2, 8, 6},
		{2, 4, 2},
		{0, 5, 2},
		{3, 5, 4},
		{7, 9, 8},
		{0, 4, 2},
	}
	for _, tt := range tests {
		p := findNode(root, tt.pVal)
		q := findNode(root, tt.qVal)
		got := LowestCommonAncestorBST(root, p, q)
		if got == nil || got.Val != tt.wantVal {
			gotVal := 0
			if got != nil {
				gotVal = got.Val
			}
			t.Errorf("LCA(%d, %d) = %d, want %d", tt.pVal, tt.qVal, gotVal, tt.wantVal)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// LowestCommonAncestorBST returns the LCA of the nodes with values p.Val and q.Val.
func LowestCommonAncestorBST(root, p, q *TreeNode) *TreeNode {
	for root != nil {
		if p.Val < root.Val && q.Val < root.Val {
			root = root.Left // both targets are smaller: go left
		} else if p.Val > root.Val && q.Val > root.Val {
			root = root.Right // both targets are larger: go right
		} else {
			// root is between p and q (or equals one of them): this is the split point
			return root
		}
	}
	return nil
}
`,
    hints: [
      'If both p.Val and q.Val are smaller than root.Val, both nodes live in the left subtree — go left.',
      'If both are larger, go right. Otherwise, the current root is the first "split point" — that is the LCA.',
      'An iterative loop works perfectly here (no need for recursion), since you always descend in one direction.',
    ],
  },

  // ─── 15. Validate BST ────────────────────────────────────────────────────
  {
    id: 'lc_098',
    title: 'Validate Binary Search Tree',
    difficulty: 'medium',
    tags: ['Trees', 'BST', 'Recursion', 'DFS'],
    description: `Return \`true\` if a binary tree is a valid BST. A valid BST satisfies: the left subtree of a node contains only nodes with values strictly less than the node's value, the right subtree contains only values strictly greater, and both subtrees are themselves valid BSTs.

**Example 1:**
\`\`\`
Input: [2,1,3]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: [5,1,4,null,null,3,6]
Output: false  (right child is 4 < 5)
\`\`\`

**Constraints:**
- The number of nodes is in the range [1, 10^4].
- -2^31 <= Node.Val <= 2^31 - 1`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// IsValidBST reports whether root is a valid binary search tree.
func IsValidBST(root *TreeNode) bool {
	// TODO: pass a [lo, hi] window down; each node must satisfy lo < node.Val < hi
	return false
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestIsValidBST(t *testing.T) {
	tests := []struct {
		vals []int
		want bool
	}{
		{[]int{2, 1, 3}, true},
		{[]int{5, 1, 4, null, null, 3, 6}, false},
		{[]int{1}, true},
		{[]int{5, 4, 6, null, null, 3, 7}, false},
		{[]int{1, 1}, false},
		{[]int{10, 5, 15, null, null, 6, 20}, false},
		{[]int{3, 1, 5, null, 2, 4, 6}, true},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		if got := IsValidBST(root); got != tt.want {
			t.Errorf("IsValidBST(%v) = %v, want %v", tt.vals, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "math"

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// IsValidBST reports whether root is a valid binary search tree.
func IsValidBST(root *TreeNode) bool {
	return validate(root, math.MinInt, math.MaxInt)
}

func validate(node *TreeNode, lo, hi int) bool {
	if node == nil {
		return true
	}
	// Every node must be strictly inside the allowed window.
	if node.Val <= lo || node.Val >= hi {
		return false
	}
	return validate(node.Left, lo, node.Val) &&
		validate(node.Right, node.Val, hi)
}
`,
    hints: [
      'Checking only parent-child pairs is not enough: a node can be in the wrong subtree relative to a grandparent. Pass a valid range [lo, hi] down instead.',
      'Start with validate(root, math.MinInt, math.MaxInt). Going left tightens the upper bound to node.Val; going right tightens the lower bound.',
      'The condition is strict: node.Val must satisfy lo < node.Val < hi (not <=). Equal values are not allowed in a BST.',
    ],
  },

  // ─── 16. Kth smallest in BST ─────────────────────────────────────────────
  {
    id: 'lc_230',
    title: 'Kth Smallest Element in a BST',
    difficulty: 'medium',
    tags: ['Trees', 'BST', 'Recursion', 'DFS'],
    description: `Given the root of a BST and an integer \`k\`, return the k-th smallest value (1-indexed) among all node values.

**Example 1:**
\`\`\`
Input: root = [3,1,4,null,2], k = 1
Output: 1
\`\`\`

**Example 2:**
\`\`\`
Input: root = [5,3,6,2,4,null,null,1], k = 3
Output: 3
\`\`\`

**Constraints:**
- The number of nodes is in the range [1, 10^4].
- 0 <= Node.Val <= 10^4
- 1 <= k <= number of nodes`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// KthSmallest returns the k-th smallest value in the BST (1-indexed).
func KthSmallest(root *TreeNode, k int) int {
	// TODO: inorder traversal of a BST gives values in sorted order; count to k
	return 0
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestKthSmallest(t *testing.T) {
	bst := buildTree([]int{5, 3, 6, 2, 4, null, null, 1})
	tests := []struct {
		k    int
		want int
	}{
		{1, 1},
		{2, 2},
		{3, 3},
		{4, 4},
		{5, 5},
		{6, 6},
	}
	for _, tt := range tests {
		if got := KthSmallest(bst, tt.k); got != tt.want {
			t.Errorf("KthSmallest(bst, %d) = %d, want %d", tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// KthSmallest returns the k-th smallest value in the BST (1-indexed).
func KthSmallest(root *TreeNode, k int) int {
	count := 0
	result := 0
	var inorder func(*TreeNode)
	inorder = func(node *TreeNode) {
		if node == nil || count >= k {
			return
		}
		inorder(node.Left)
		count++
		if count == k {
			result = node.Val
			return
		}
		inorder(node.Right)
	}
	inorder(root)
	return result
}
`,
    hints: [
      'Inorder traversal of a BST yields values in ascending order — no sorting needed.',
      'Maintain a counter outside the closure. Each time you visit a node in inorder, increment it.',
      'When the counter reaches k, record the value and stop. The guard count >= k at the top of the function avoids unnecessary work after the answer is found.',
    ],
  },

  // ─── 17. LCA binary tree ─────────────────────────────────────────────────
  {
    id: 'lc_236',
    title: 'Lowest Common Ancestor of a Binary Tree',
    difficulty: 'medium',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `Given a binary tree (not necessarily a BST) and two nodes \`p\` and \`q\`, return their lowest common ancestor. The LCA is the deepest node that has both p and q as descendants (a node is a descendant of itself).

**Example 1:**
\`\`\`
Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
Output: 5
\`\`\`

**Constraints:**
- The number of nodes is in the range [2, 10^5].
- All Node.Val are unique.
- p != q; both p and q exist in the tree.`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// LowestCommonAncestor returns the LCA of p and q in the binary tree.
func LowestCommonAncestor(root, p, q *TreeNode) *TreeNode {
	// TODO: recurse both sides; if both return something, the current node is the LCA
	return nil
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func findNode(root *TreeNode, val int) *TreeNode {
	if root == nil {
		return nil
	}
	if root.Val == val {
		return root
	}
	if l := findNode(root.Left, val); l != nil {
		return l
	}
	return findNode(root.Right, val)
}

func TestLowestCommonAncestor(t *testing.T) {
	root := buildTree([]int{3, 5, 1, 6, 2, 0, 8, null, null, 7, 4})
	tests := []struct {
		pVal, qVal int
		wantVal    int
	}{
		{5, 1, 3},
		{5, 4, 5},
		{6, 4, 5},
		{7, 4, 2},
		{0, 8, 1},
		{6, 2, 5},
	}
	for _, tt := range tests {
		p := findNode(root, tt.pVal)
		q := findNode(root, tt.qVal)
		got := LowestCommonAncestor(root, p, q)
		if got == nil || got.Val != tt.wantVal {
			gotVal := 0
			if got != nil {
				gotVal = got.Val
			}
			t.Errorf("LCA(%d, %d) = %d, want %d", tt.pVal, tt.qVal, gotVal, tt.wantVal)
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// LowestCommonAncestor returns the LCA of p and q in the binary tree.
func LowestCommonAncestor(root, p, q *TreeNode) *TreeNode {
	// Base cases: empty tree, or we found one of the targets.
	if root == nil || root == p || root == q {
		return root
	}
	left := LowestCommonAncestor(root.Left, p, q)
	right := LowestCommonAncestor(root.Right, p, q)
	if left != nil && right != nil {
		// p and q are in different subtrees; this node is the split point.
		return root
	}
	// Return whichever side found something.
	if left != nil {
		return left
	}
	return right
}
`,
    hints: [
      'If the current node is nil, p, or q, return it. These are the three base cases.',
      'Recurse both sides. If left is non-nil and right is non-nil, p and q are in different subtrees — the current node is the LCA.',
      'If only one side found something, both targets are in that subtree — return whichever side is non-nil.',
    ],
  },

  // ─── 18. Build tree from preorder + inorder ───────────────────────────────
  {
    id: 'lc_105',
    title: 'Construct Binary Tree from Preorder and Inorder Traversal',
    difficulty: 'medium',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `Given two integer arrays \`preorder\` and \`inorder\` where \`preorder\` is the preorder traversal of a binary tree and \`inorder\` is its inorder traversal, construct and return the tree. All values are unique.

**Example 1:**
\`\`\`
Input: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
Output:
    3
   / \\
  9  20
    /  \\
   15   7
\`\`\`

**Example 2:**
\`\`\`
Input: preorder = [1,2], inorder = [2,1]
Output: 1 (left child is 2)
\`\`\`

**Constraints:**
- 1 <= len(preorder) == len(inorder) <= 3000
- -3000 <= preorder[i], inorder[i] <= 3000
- All values are unique.`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// BuildTree constructs the binary tree from its preorder and inorder traversals.
func BuildTree(preorder []int, inorder []int) *TreeNode {
	// TODO: preorder[0] is the root; find it in inorder to split left and right, then recurse
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func treeEqual(a, b *TreeNode) bool {
	if a == nil && b == nil {
		return true
	}
	if a == nil || b == nil {
		return false
	}
	return a.Val == b.Val && treeEqual(a.Left, b.Left) && treeEqual(a.Right, b.Right)
}

func preorderOf(root *TreeNode) []int {
	if root == nil {
		return nil
	}
	res := []int{root.Val}
	res = append(res, preorderOf(root.Left)...)
	res = append(res, preorderOf(root.Right)...)
	return res
}

func inorderOf(root *TreeNode) []int {
	if root == nil {
		return nil
	}
	res := inorderOf(root.Left)
	res = append(res, root.Val)
	res = append(res, inorderOf(root.Right)...)
	return res
}

func TestBuildTree(t *testing.T) {
	tests := []struct {
		preorder []int
		inorder  []int
	}{
		{[]int{3, 9, 20, 15, 7}, []int{9, 3, 15, 20, 7}},
		{[]int{1, 2}, []int{2, 1}},
		{[]int{1}, []int{1}},
		{[]int{1, 2, 3}, []int{2, 1, 3}},
		{[]int{4, 2, 1, 3, 6, 5, 7}, []int{1, 2, 3, 4, 5, 6, 7}},
	}
	for _, tt := range tests {
		pre := slices.Clone(tt.preorder)
		in := slices.Clone(tt.inorder)
		got := BuildTree(pre, in)
		// Verify by re-computing traversals of the reconstructed tree.
		if !slices.Equal(preorderOf(got), tt.preorder) || !slices.Equal(inorderOf(got), tt.inorder) {
			t.Errorf("BuildTree(%v, %v): preorder=%v inorder=%v",
				tt.preorder, tt.inorder, preorderOf(got), inorderOf(got))
		}
	}
}
`,
    solution: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// BuildTree constructs the binary tree from its preorder and inorder traversals.
func BuildTree(preorder []int, inorder []int) *TreeNode {
	if len(preorder) == 0 {
		return nil
	}
	rootVal := preorder[0]
	root := &TreeNode{Val: rootVal}

	// Find the root's position in inorder to determine left/right sizes.
	mid := 0
	for i, v := range inorder {
		if v == rootVal {
			mid = i
			break
		}
	}
	root.Left = BuildTree(preorder[1:mid+1], inorder[:mid])
	root.Right = BuildTree(preorder[mid+1:], inorder[mid+1:])
	return root
}
`,
    hints: [
      'The first element of preorder is always the current root. Create that node first.',
      'Find that value in inorder. Everything to its left in inorder belongs to the left subtree; everything to its right belongs to the right subtree.',
      'The left subtree has mid nodes, so its preorder slice is preorder[1:mid+1]. Recurse with the matching slices.',
    ],
  },

  // ─── 19. Binary tree max path sum ────────────────────────────────────────
  {
    id: 'lc_124_binary_tree_max_path_sum',
    title: 'Binary Tree Maximum Path Sum',
    difficulty: 'hard',
    tags: ['Trees', 'Recursion', 'DFS'],
    description: `A path in a binary tree is any sequence of nodes where each pair of adjacent nodes has an edge. The path may start and end at any node, but each node appears at most once and need not pass through the root. Return the maximum sum of any such path.

**Example 1:**
\`\`\`
Input:
    1
   / \\
  2   3
Output: 6  (path 2->1->3)
\`\`\`

**Example 2:**
\`\`\`
Input:
    -10
    /  \\
   9   20
      /  \\
     15   7
Output: 42  (path 15->20->7)
\`\`\`

**Constraints:**
- The number of nodes is in the range [1, 3 × 10^4].
- -1000 <= Node.Val <= 1000`,
    code: `package main

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// MaxPathSum returns the maximum path sum in the tree.
func MaxPathSum(root *TreeNode) int {
	// TODO: at each node, combine positive gains from both sides and track the global max;
	// return only the best single-arm gain upward so the parent can extend the path
	return 0
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func TestMaxPathSum(t *testing.T) {
	tests := []struct {
		vals []int
		want int
	}{
		{[]int{1, 2, 3}, 6},
		{[]int{-10, 9, 20, null, null, 15, 7}, 42},
		{[]int{-3}, -3},
		{[]int{-1, -2, -3}, -1},
		{[]int{1, -2, 3}, 4},
		{[]int{2, -1, 0}, 2},
		{[]int{5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1}, 48},
	}
	for _, tt := range tests {
		root := buildTree(tt.vals)
		if got := MaxPathSum(root); got != tt.want {
			t.Errorf("MaxPathSum(%v) = %d, want %d", tt.vals, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "math"

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// MaxPathSum returns the maximum path sum in the tree.
func MaxPathSum(root *TreeNode) int {
	best := math.MinInt
	var gain func(*TreeNode) int
	gain = func(node *TreeNode) int {
		if node == nil {
			return 0
		}
		// Only extend into a subtree if it makes the path better.
		l := max(0, gain(node.Left))
		r := max(0, gain(node.Right))
		// The path that uses both sides through this node.
		if node.Val+l+r > best {
			best = node.Val + l + r
		}
		// Upward, we can only continue in one direction.
		return node.Val + max(l, r)
	}
	gain(root)
	return best
}
`,
    hints: [
      'Write a helper gain(node) that returns the best path sum starting at this node and going down in one direction only (no turns). Upward, a path can only continue straight.',
      'At each node: l = max(0, gain(left)); r = max(0, gain(right)). Using 0 instead of a negative gain means you skip that side. Update best with node.Val+l+r — that is the path that bends through this node.',
      'Return node.Val + max(l, r), not l+r+node.Val — the parent can only extend one arm from your node. The variable best captures the cross-branch maximum for free as you recurse.',
    ],
  },

  // ─── 20. Serialize / deserialize ─────────────────────────────────────────
  {
    id: 'lc_297',
    title: 'Serialize and Deserialize Binary Tree',
    difficulty: 'hard',
    tags: ['Trees', 'Recursion', 'DFS', 'Design'],
    description: `Design an algorithm to serialise a binary tree to a string and deserialise that string back to the original tree. The format is your choice; the only requirement is that Deserialize(Serialize(root)) reproduces the same tree.

**Example 1:**
\`\`\`
Input: root = [1,2,3,null,null,4,5]
Output: [1,2,3,null,null,4,5]  (round-trip preserves the tree)
\`\`\`

**Example 2:**
\`\`\`
Input: root = []
Output: []
\`\`\`

**Constraints:**
- The number of nodes is in the range [0, 10^4].
- -1000 <= Node.Val <= 1000
- The serialised string must be a valid Go string.`,
    code: `package main

import (
	"strconv"
	"strings"
)

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// Codec serialises and deserialises binary trees.
type Codec struct{}

// Serialize encodes a tree to a single string.
func (c Codec) Serialize(root *TreeNode) string {
	// TODO: preorder traversal, write "#" for nil nodes; join tokens with ","
	_ = strconv.Itoa
	_ = strings.Join
	return ""
}

// Deserialize decodes a string back to a tree.
func (c Codec) Deserialize(data string) *TreeNode {
	// TODO: split on "," and replay the preorder sequence using a shared index
	_ = strings.Split
	return nil
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

const null = math.MinInt

func buildTree(vals []int) *TreeNode {
	if len(vals) == 0 || vals[0] == null {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	queue := []*TreeNode{root}
	i := 1
	for len(queue) > 0 && i < len(vals) {
		node := queue[0]
		queue = queue[1:]
		if i < len(vals) && vals[i] != null {
			node.Left = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(vals) && vals[i] != null {
			node.Right = &TreeNode{Val: vals[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

func treeEqual(a, b *TreeNode) bool {
	if a == nil && b == nil {
		return true
	}
	if a == nil || b == nil {
		return false
	}
	return a.Val == b.Val && treeEqual(a.Left, b.Left) && treeEqual(a.Right, b.Right)
}

func TestCodec(t *testing.T) {
	trees := [][]int{
		{1, 2, 3, null, null, 4, 5},
		{1},
		{},
		{1, 2},
		{-1, -2, -3},
		{1, 2, 3, 4, 5, 6, 7},
		{1, null, 2, null, 3},
	}
	c := Codec{}
	for _, vals := range trees {
		root := buildTree(vals)
		encoded := c.Serialize(root)
		got := c.Deserialize(encoded)
		if !treeEqual(root, got) {
			t.Errorf("round-trip failed for %v: Serialize=%q", vals, encoded)
		}
	}
}
`,
    solution: `package main

import (
	"strconv"
	"strings"
)

// TreeNode is a node in a binary tree.
type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// Codec serialises and deserialises binary trees.
type Codec struct{}

// Serialize encodes a tree to a string using preorder traversal with "#" for nil.
func (c Codec) Serialize(root *TreeNode) string {
	var parts []string
	var pre func(*TreeNode)
	pre = func(node *TreeNode) {
		if node == nil {
			parts = append(parts, "#")
			return
		}
		parts = append(parts, strconv.Itoa(node.Val))
		pre(node.Left)
		pre(node.Right)
	}
	pre(root)
	return strings.Join(parts, ",")
}

// Deserialize decodes the string produced by Serialize back to a tree.
func (c Codec) Deserialize(data string) *TreeNode {
	if data == "" {
		return nil
	}
	tokens := strings.Split(data, ",")
	idx := 0
	var build func() *TreeNode
	build = func() *TreeNode {
		if idx >= len(tokens) || tokens[idx] == "#" {
			idx++
			return nil
		}
		val, _ := strconv.Atoi(tokens[idx])
		idx++
		node := &TreeNode{Val: val}
		node.Left = build()
		node.Right = build()
		return node
	}
	return build()
}
`,
    hints: [
      'Use preorder (root, left, right) traversal in Serialize; write "#" for nil nodes and join with ",". Preorder is the natural choice because it always starts with the root.',
      'In Deserialize, split on "," and use a shared index (a var outside the closure, or a pointer). Read one token per call: if it is "#", return nil; otherwise create a node and recurse left then right.',
      'The key insight: since Serialize wrote left before right, Deserialize reading in the same order perfectly rebuilds the tree — no search needed.',
    ],
  },
]

export const TREES_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  category: 'Trees',
  order: 10601 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
