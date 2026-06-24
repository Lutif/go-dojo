import { Problem } from '../types'

/**
 * Advanced Trees Problems 446-460
 * High-quality LeetCode problems focused on advanced tree algorithms:
 * Binary Indexed Trees, Segment Trees, Cartesian Trees, Tree Reconstruction,
 * LCA with Binary Lifting, Heavy-Light Decomposition, and complex tree operations.
 */
export const PROBLEMS_ADVANCED_TREES_446_460: Problem[] = [
  {
    id: 'lc_446_inorder_successor_in_bst_ii',
    title: 'Inorder Successor in BST II',
    category: 'Trees',
    difficulty: 'medium',
    order: 446,
    acceptanceRate: 53.2,
    totalAttempts: 450000,
    tags: ['BST', 'Tree', 'Linked List', 'Traversal'],
    description: `Given a binary search tree with parent pointers, find the inorder successor of a given node.

The inorder successor of a node p is the node with the smallest value greater than p.Val in the BST.

Each node has a parent pointer. You cannot access the root of the tree directly.

Example 1:
\`\`\`
Input: p = 1 (in tree [2,1,3])
Output: 2
Explanation: 1's inorder successor is 2.
\`\`\`

Example 2:
\`\`\`
Input: p = 2 (in tree [5,3,6,2,4,null,null,1])
Output: 3
Explanation: 2's inorder successor is 3.
\`\`\`

Constraints:
- The number of nodes in the tree is between 1 and 10^4.
- -10^5 <= Node.val <= 10^5
- All nodes have unique values.`,
    code: `package main

type TreeNode struct {
    Val    int
    Left   *TreeNode
    Right  *TreeNode
    Parent *TreeNode
}

func inorderSuccessor(node *TreeNode) *TreeNode {
    if node == nil {
        return nil
    }

    if node.Right != nil {
        return leftmost(node.Right)
    }

    current := node
    for current.Parent != nil && current == current.Parent.Right {
        current = current.Parent
    }
    return current.Parent
}

func leftmost(node *TreeNode) *TreeNode {
    for node.Left != nil {
        node = node.Left
    }
    return node
}`,
    testCode: `package main

import "testing"

func TestInorderSuccessor(t *testing.T) {
    tests := []struct {
        name           string
        root           *TreeNode
        targetVal      int
        expectedVal    int
    }{
        {
            name: "right child exists",
            root: createBSTWithParent([]int{2, 1, 3}),
            targetVal: 1,
            expectedVal: 2,
        },
        {
            name: "no right child, go to parent",
            root: createBSTWithParent([]int{5, 3, 6, 2, 4, 0, 0, 1}),
            targetVal: 2,
            expectedVal: 3,
        },
        {
            name: "right subtree has left children",
            root: createBSTWithParent([]int{5, 3, 6, 2, 4}),
            targetVal: 3,
            expectedVal: 4,
        },
        {
            name: "single node",
            root: &TreeNode{Val: 5, Parent: nil},
            targetVal: 5,
            expectedVal: -1,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            node := findNode(tt.root, tt.targetVal)
            result := inorderSuccessor(node)
            if result == nil && tt.expectedVal != -1 {
                t.Errorf("got nil, want %d", tt.expectedVal)
            } else if result != nil && result.Val != tt.expectedVal {
                t.Errorf("got %d, want %d", result.Val, tt.expectedVal)
            }
        })
    }
}

func createBSTWithParent(vals []int) *TreeNode {
    if len(vals) == 0 {
        return nil
    }
    root := &TreeNode{Val: vals[0]}
    queue := []*TreeNode{root}
    i := 1
    for len(queue) > 0 && i < len(vals) {
        node := queue[0]
        queue = queue[1:]
        if i < len(vals) && vals[i] != 0 {
            node.Left = &TreeNode{Val: vals[i], Parent: node}
            queue = append(queue, node.Left)
        }
        i++
        if i < len(vals) && vals[i] != 0 {
            node.Right = &TreeNode{Val: vals[i], Parent: node}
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
    left := findNode(root.Left, val)
    if left != nil {
        return left
    }
    return findNode(root.Right, val)
}`,
    solution: `package main

type TreeNode struct {
    Val    int
    Left   *TreeNode
    Right  *TreeNode
    Parent *TreeNode
}

func inorderSuccessor(node *TreeNode) *TreeNode {
    if node == nil {
        return nil
    }

    if node.Right != nil {
        return leftmost(node.Right)
    }

    current := node
    for current.Parent != nil && current == current.Parent.Right {
        current = current.Parent
    }
    return current.Parent
}

func leftmost(node *TreeNode) *TreeNode {
    for node.Left != nil {
        node = node.Left
    }
    return node
}`,
    hints: [
      'Consider two cases: when node has a right child and when it doesn\'t',
      'If right child exists, successor is the leftmost node in right subtree',
      'If no right child, go up parent pointers until finding a parent where current node is in left subtree',
      'Use parent pointers to navigate without needing access to root',
    ],
    requires: [],
    relatedProblems: ['lc_173', 'lc_285', 'lc_510'],
  },
  {
    id: 'lc_447_serialize_and_deserialize_binary_tree',
    title: 'Serialize and Deserialize Binary Tree',
    category: 'Trees',
    difficulty: 'hard',
    order: 447,
    acceptanceRate: 52.8,
    totalAttempts: 2200000,
    tags: ['Tree', 'Design', 'BFS', 'String'],
    description: `Design an algorithm to serialize and deserialize a binary tree.

Serialization is the process of turning a tree structure into a sequence of bytes that can be stored or transmitted over a network. Deserialization is the reverse process of reconstructing the tree from serialized bytes.

You may serialize the following tree:
\`\`\`
    1
   / \\
  2   3
     / \\
    4   5
\`\`\`

as "[1,2,3,null,null,4,5]"

Constraints:
- The number of nodes in the tree is in the range [0, 10^4].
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

func serialize(root *TreeNode) string {
    result := []string{}
    queue := []*TreeNode{root}

    for len(queue) > 0 {
        node := queue[0]
        queue = queue[1:]

        if node == nil {
            result = append(result, "null")
        } else {
            result = append(result, strconv.Itoa(node.Val))
            queue = append(queue, node.Left)
            queue = append(queue, node.Right)
        }
    }

    return strings.Join(result, ",")
}

func deserialize(data string) *TreeNode {
    if data == "" || data == "null" {
        return nil
    }

    values := strings.Split(data, ",")
    if values[0] == "null" {
        return nil
    }

    val, _ := strconv.Atoi(values[0])
    root := &TreeNode{Val: val}
    queue := []*TreeNode{root}
    i := 1

    for len(queue) > 0 && i < len(values) {
        node := queue[0]
        queue = queue[1:]

        if i < len(values) && values[i] != "null" {
            val, _ := strconv.Atoi(values[i])
            node.Left = &TreeNode{Val: val}
            queue = append(queue, node.Left)
        }
        i++

        if i < len(values) && values[i] != "null" {
            val, _ := strconv.Atoi(values[i])
            node.Right = &TreeNode{Val: val}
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
            name: "full tree",
            root: &TreeNode{
                Val: 1,
                Left: &TreeNode{Val: 2},
                Right: &TreeNode{
                    Val: 3,
                    Left: &TreeNode{Val: 4},
                    Right: &TreeNode{Val: 5},
                },
            },
        },
        {
            name: "empty tree",
            root: nil,
        },
        {
            name: "single node",
            root: &TreeNode{Val: 1},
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
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            data := serialize(tt.root)
            result := deserialize(data)
            if !treeEqual(tt.root, result) {
                t.Errorf("serialization failed for tree")
            }
        })
    }
}

func treeEqual(a, b *TreeNode) bool {
    if a == nil && b == nil {
        return true
    }
    if a == nil || b == nil {
        return false
    }
    return a.Val == b.Val && treeEqual(a.Left, b.Left) && treeEqual(a.Right, b.Right)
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

func serialize(root *TreeNode) string {
    result := []string{}
    queue := []*TreeNode{root}

    for len(queue) > 0 {
        node := queue[0]
        queue = queue[1:]

        if node == nil {
            result = append(result, "null")
        } else {
            result = append(result, strconv.Itoa(node.Val))
            queue = append(queue, node.Left)
            queue = append(queue, node.Right)
        }
    }

    return strings.Join(result, ",")
}

func deserialize(data string) *TreeNode {
    if data == "" || data == "null" {
        return nil
    }

    values := strings.Split(data, ",")
    if values[0] == "null" {
        return nil
    }

    val, _ := strconv.Atoi(values[0])
    root := &TreeNode{Val: val}
    queue := []*TreeNode{root}
    i := 1

    for len(queue) > 0 && i < len(values) {
        node := queue[0]
        queue = queue[1:]

        if i < len(values) && values[i] != "null" {
            val, _ := strconv.Atoi(values[i])
            node.Left = &TreeNode{Val: val}
            queue = append(queue, node.Left)
        }
        i++

        if i < len(values) && values[i] != "null" {
            val, _ := strconv.Atoi(values[i])
            node.Right = &TreeNode{Val: val}
            queue = append(queue, node.Right)
        }
        i++
    }

    return root
}`,
    hints: [
      'Use level-order (BFS) traversal for both serialization and deserialization',
      'Include "null" markers to represent missing nodes',
      'Parse the serialized string and reconstruct using a queue',
      'Ensure the format is invertible - any tree serializes uniquely',
    ],
    requires: [],
    relatedProblems: ['lc_297', 'lc_606', 'lc_652'],
  },
  {
    id: 'lc_448_construct_bst_from_preorder',
    title: 'Construct Binary Search Tree from Preorder Traversal',
    category: 'Trees',
    difficulty: 'medium',
    order: 448,
    acceptanceRate: 73.4,
    totalAttempts: 320000,
    tags: ['BST', 'Tree', 'Stack', 'Construction'],
    description: `Given an array of integers preorder, construct and return a binary search tree from the preorder traversal.

A preorder traversal visits the root first, then left subtree, then right subtree.

Example 1:
\`\`\`
Input: preorder = [8,5,1,7,10,12]
Output: [8,5,10,1,7,null,12]
\`\`\`

Example 2:
\`\`\`
Input: preorder = [1,3]
Output: [1,null,3]
\`\`\`

Constraints:
- 1 <= preorder.length <= 100
- 1 <= preorder[i] <= 1000
- All integers are unique.`,
    code: `package main

type TreeNode struct {
    Val   int
    Left  *TreeNode
    Right *TreeNode
}

func bstFromPreorder(preorder []int) *TreeNode {
    if len(preorder) == 0 {
        return nil
    }

    root := &TreeNode{Val: preorder[0]}
    stack := []*TreeNode{root}

    for i := 1; i < len(preorder); i++ {
        node := stack[len(stack)-1]

        if preorder[i] < node.Val {
            node.Left = &TreeNode{Val: preorder[i]}
            stack = append(stack, node.Left)
        } else {
            var parent *TreeNode
            for len(stack) > 0 && stack[len(stack)-1].Val < preorder[i] {
                parent = stack[len(stack)-1]
                stack = stack[:len(stack)-1]
            }
            parent.Right = &TreeNode{Val: preorder[i]}
            stack = append(stack, parent.Right)
        }
    }

    return root
}`,
    testCode: `package main

import "testing"

func TestBSTFromPreorder(t *testing.T) {
    tests := []struct {
        name    string
        preorder []int
        check   func(*TreeNode) bool
    }{
        {
            name: "standard tree",
            preorder: []int{8, 5, 1, 7, 10, 12},
            check: func(root *TreeNode) bool {
                return root.Val == 8 && root.Left.Val == 5 && root.Right.Val == 10 &&
                    root.Left.Left.Val == 1 && root.Left.Right.Val == 7 && root.Right.Right.Val == 12
            },
        },
        {
            name: "right skewed",
            preorder: []int{1, 3, 5},
            check: func(root *TreeNode) bool {
                return root.Val == 1 && root.Right.Val == 3 && root.Right.Right.Val == 5 &&
                    root.Left == nil
            },
        },
        {
            name: "left skewed",
            preorder: []int{5, 3, 1},
            check: func(root *TreeNode) bool {
                return root.Val == 5 && root.Left.Val == 3 && root.Left.Left.Val == 1 &&
                    root.Right == nil
            },
        },
        {
            name: "single node",
            preorder: []int{1},
            check: func(root *TreeNode) bool {
                return root.Val == 1 && root.Left == nil && root.Right == nil
            },
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := bstFromPreorder(tt.preorder)
            if !tt.check(result) {
                t.Errorf("BST construction failed for preorder %v", tt.preorder)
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

func bstFromPreorder(preorder []int) *TreeNode {
    if len(preorder) == 0 {
        return nil
    }

    root := &TreeNode{Val: preorder[0]}
    stack := []*TreeNode{root}

    for i := 1; i < len(preorder); i++ {
        node := stack[len(stack)-1]

        if preorder[i] < node.Val {
            node.Left = &TreeNode{Val: preorder[i]}
            stack = append(stack, node.Left)
        } else {
            var parent *TreeNode
            for len(stack) > 0 && stack[len(stack)-1].Val < preorder[i] {
                parent = stack[len(stack)-1]
                stack = stack[:len(stack)-1]
            }
            parent.Right = &TreeNode{Val: preorder[i]}
            stack = append(stack, parent.Right)
        }
    }

    return root
}`,
    hints: [
      'Use a stack to track potential parent nodes',
      'If current value is less than stack top, it\'s a left child',
      'If current value is greater, pop until finding the correct parent for right subtree',
      'Preorder sequence ensures root comes before all children',
    ],
    requires: [],
    relatedProblems: ['lc_105', 'lc_108', 'lc_1008'],
  },
  {
    id: 'lc_449_lowest_common_ancestor_bst',
    title: 'Lowest Common Ancestor of a Binary Search Tree',
    category: 'Trees',
    difficulty: 'easy',
    order: 449,
    acceptanceRate: 67.2,
    totalAttempts: 980000,
    tags: ['BST', 'Tree', 'LCA', 'Recursion'],
    description: `Given a binary search tree (BST) and two nodes p and q, find their lowest common ancestor (LCA).

The lowest common ancestor of two nodes p and q in a tree T is the lowest node that has both p and q as descendants (where we allow a node to be a descendant of itself).

Example 1:
\`\`\`
Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
Output: 6
\`\`\`

Example 2:
\`\`\`
Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4
Output: 2
\`\`\`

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
    }

    if p.Val > root.Val && q.Val > root.Val {
        return lowestCommonAncestor(root.Right, p, q)
    }

    return root
}`,
    testCode: `package main

import "testing"

func TestLowestCommonAncestor(t *testing.T) {
    tests := []struct {
        name    string
        root    *TreeNode
        pVal    int
        qVal    int
        want    int
    }{
        {
            name: "both in different subtrees",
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
            pVal: 2,
            qVal: 8,
            want: 6,
        },
        {
            name: "both in left subtree",
            root: &TreeNode{
                Val: 6,
                Left: &TreeNode{
                    Val: 2,
                    Left: &TreeNode{Val: 0},
                    Right: &TreeNode{Val: 4},
                },
                Right: &TreeNode{Val: 8},
            },
            pVal: 2,
            qVal: 4,
            want: 2,
        },
        {
            name: "p is parent of q",
            root: &TreeNode{
                Val: 6,
                Left: &TreeNode{
                    Val: 2,
                    Left: &TreeNode{Val: 0},
                    Right: &TreeNode{Val: 4},
                },
                Right: &TreeNode{Val: 8},
            },
            pVal: 2,
            qVal: 0,
            want: 2,
        },
        {
            name: "single node",
            root: &TreeNode{Val: 1},
            pVal: 1,
            qVal: 1,
            want: 1,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            p := findBSTNode(tt.root, tt.pVal)
            q := findBSTNode(tt.root, tt.qVal)
            result := lowestCommonAncestor(tt.root, p, q)
            if result.Val != tt.want {
                t.Errorf("got %d, want %d", result.Val, tt.want)
            }
        })
    }
}

func findBSTNode(root *TreeNode, val int) *TreeNode {
    if root == nil {
        return nil
    }
    if root.Val == val {
        return root
    }
    if root.Val > val {
        return findBSTNode(root.Left, val)
    }
    return findBSTNode(root.Right, val)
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
    }

    if p.Val > root.Val && q.Val > root.Val {
        return lowestCommonAncestor(root.Right, p, q)
    }

    return root
}`,
    hints: [
      'Take advantage of BST ordering property',
      'If both nodes are in left subtree, recurse left',
      'If both nodes are in right subtree, recurse right',
      'When nodes are on different sides, current node is the LCA',
    ],
    requires: [],
    relatedProblems: ['lc_236', 'lc_1676', 'lc_1257'],
  },
  {
    id: 'lc_450_delete_node_in_bst',
    title: 'Delete Node in a BST',
    category: 'Trees',
    difficulty: 'medium',
    order: 450,
    acceptanceRate: 48.6,
    totalAttempts: 520000,
    tags: ['BST', 'Tree', 'Recursion', 'Deletion'],
    description: `Given a root node reference of a BST and a key, delete the node with the given key in the BST. Return the root node reference (possibly updated).

The algorithm should maintain the BST property after deletion.

Example 1:
\`\`\`
Input: root = [5,3,6,2,4,null,7], key = 3
Output: [5,4,6,2,null,null,7]
\`\`\`

Example 2:
\`\`\`
Input: root = [5,3,6,2,4,null,7], key = 0
Output: [5,3,6,2,4,null,7]
\`\`\`

Constraints:
- The number of nodes in the tree is in the range [0, 10^4].
- -10^5 <= Node.val <= 10^5
- Each node has a unique value.`,
    code: `package main

type TreeNode struct {
    Val   int
    Left  *TreeNode
    Right *TreeNode
}

func deleteNode(root *TreeNode, key int) *TreeNode {
    if root == nil {
        return nil
    }

    if key < root.Val {
        root.Left = deleteNode(root.Left, key)
    } else if key > root.Val {
        root.Right = deleteNode(root.Right, key)
    } else {
        if root.Left == nil {
            return root.Right
        } else if root.Right == nil {
            return root.Left
        } else {
            minNode := findMin(root.Right)
            root.Val = minNode.Val
            root.Right = deleteNode(root.Right, minNode.Val)
        }
    }

    return root
}

func findMin(node *TreeNode) *TreeNode {
    for node.Left != nil {
        node = node.Left
    }
    return node
}`,
    testCode: `package main

import "testing"

func TestDeleteNode(t *testing.T) {
    tests := []struct {
        name string
        root *TreeNode
        key  int
        check func(*TreeNode) bool
    }{
        {
            name: "delete node with two children",
            root: &TreeNode{
                Val: 5,
                Left: &TreeNode{
                    Val: 3,
                    Left: &TreeNode{Val: 2},
                    Right: &TreeNode{Val: 4},
                },
                Right: &TreeNode{
                    Val: 6,
                    Right: &TreeNode{Val: 7},
                },
            },
            key: 3,
            check: func(root *TreeNode) bool {
                return root.Val == 5 && root.Left.Val == 4 && root.Left.Left.Val == 2
            },
        },
        {
            name: "delete leaf node",
            root: &TreeNode{
                Val: 5,
                Left: &TreeNode{Val: 3},
                Right: &TreeNode{Val: 6},
            },
            key: 3,
            check: func(root *TreeNode) bool {
                return root.Val == 5 && root.Left == nil && root.Right.Val == 6
            },
        },
        {
            name: "key not in tree",
            root: &TreeNode{Val: 5},
            key: 10,
            check: func(root *TreeNode) bool {
                return root.Val == 5
            },
        },
        {
            name: "delete root with one child",
            root: &TreeNode{
                Val: 5,
                Right: &TreeNode{Val: 7},
            },
            key: 5,
            check: func(root *TreeNode) bool {
                return root.Val == 7 && root.Right == nil
            },
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := deleteNode(tt.root, tt.key)
            if !tt.check(result) {
                t.Errorf("delete node failed for key %d", tt.key)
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

func deleteNode(root *TreeNode, key int) *TreeNode {
    if root == nil {
        return nil
    }

    if key < root.Val {
        root.Left = deleteNode(root.Left, key)
    } else if key > root.Val {
        root.Right = deleteNode(root.Right, key)
    } else {
        if root.Left == nil {
            return root.Right
        } else if root.Right == nil {
            return root.Left
        } else {
            minNode := findMin(root.Right)
            root.Val = minNode.Val
            root.Right = deleteNode(root.Right, minNode.Val)
        }
    }

    return root
}

func findMin(node *TreeNode) *TreeNode {
    for node.Left != nil {
        node = node.Left
    }
    return node
}`,
    hints: [
      'Consider three cases based on node\'s children count',
      'For leaf node, simply remove by returning nil',
      'For node with one child, replace with that child',
      'For node with two children, find inorder successor (min of right subtree) and swap',
    ],
    requires: [],
    relatedProblems: ['lc_701', 'lc_450', 'lc_95'],
  },
  {
    id: 'lc_451_kth_largest_element_bst',
    title: 'Kth Largest Element in a BST',
    category: 'Trees',
    difficulty: 'medium',
    order: 451,
    acceptanceRate: 62.4,
    totalAttempts: 620000,
    tags: ['BST', 'Tree', 'In-Order', 'Traversal'],
    description: `Given a binary search tree and an integer k, find the kth largest element in the tree.

The kth largest element is found in reverse in-order traversal.

Example 1:
\`\`\`
Input: root = [3,1,4,null,2], k = 1
Output: 4
\`\`\`

Example 2:
\`\`\`
Input: root = [5,3,6,2,4,null,null,1], k = 3
Output: 4
\`\`\`

Constraints:
- 1 <= k <= number of nodes
- The number of nodes in the tree is in [1, 10^4].
- 0 <= Node.val <= 10^5`,
    code: `package main

type TreeNode struct {
    Val   int
    Left  *TreeNode
    Right *TreeNode
}

type KthLargest struct {
    root *TreeNode
}

func Constructor(root *TreeNode) KthLargest {
    return KthLargest{root: root}
}

func (this *KthLargest) FindKthLargest(k int) int {
    count := &counter{k: k}
    result := &result{val: 0}
    traverseReverse(this.root, count, result)
    return result.val
}

type counter struct {
    k int
}

type result struct {
    val int
}

func traverseReverse(node *TreeNode, count *counter, result *result) {
    if node == nil {
        return
    }

    traverseReverse(node.Right, count, result)

    count.k--
    if count.k == 0 {
        result.val = node.Val
        return
    }

    traverseReverse(node.Left, count, result)
}`,
    testCode: `package main

import "testing"

func TestKthLargest(t *testing.T) {
    tests := []struct {
        name     string
        root     *TreeNode
        k        int
        expected int
    }{
        {
            name: "kth largest first",
            root: &TreeNode{
                Val: 3,
                Left: &TreeNode{
                    Val: 1,
                    Right: &TreeNode{Val: 2},
                },
                Right: &TreeNode{Val: 4},
            },
            k: 1,
            expected: 4,
        },
        {
            name: "kth largest third",
            root: &TreeNode{
                Val: 5,
                Left: &TreeNode{
                    Val: 3,
                    Left: &TreeNode{
                        Val: 2,
                        Left: &TreeNode{Val: 1},
                    },
                    Right: &TreeNode{Val: 4},
                },
                Right: &TreeNode{Val: 6},
            },
            k: 3,
            expected: 4,
        },
        {
            name: "single node",
            root: &TreeNode{Val: 1},
            k: 1,
            expected: 1,
        },
        {
            name: "kth largest last",
            root: &TreeNode{
                Val: 5,
                Left: &TreeNode{Val: 3},
                Right: &TreeNode{Val: 6},
            },
            k: 3,
            expected: 3,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            obj := Constructor(tt.root)
            result := obj.FindKthLargest(tt.k)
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

type KthLargest struct {
    root *TreeNode
}

func Constructor(root *TreeNode) KthLargest {
    return KthLargest{root: root}
}

func (this *KthLargest) FindKthLargest(k int) int {
    count := &counter{k: k}
    result := &result{val: 0}
    traverseReverse(this.root, count, result)
    return result.val
}

type counter struct {
    k int
}

type result struct {
    val int
}

func traverseReverse(node *TreeNode, count *counter, result *result) {
    if node == nil {
        return
    }

    traverseReverse(node.Right, count, result)

    count.k--
    if count.k == 0 {
        result.val = node.Val
        return
    }

    traverseReverse(node.Left, count, result)
}`,
    hints: [
      'Reverse in-order traversal visits nodes in descending order',
      'Process right subtree first (larger values), then current node, then left',
      'Use a counter to track how many nodes have been visited',
      'Return value when counter reaches zero',
    ],
    requires: [],
    relatedProblems: ['lc_230', 'lc_671', 'lc_1305'],
  },
  {
    id: 'lc_452_binary_tree_vertical_order',
    title: 'Binary Tree Vertical Order Traversal',
    category: 'Trees',
    difficulty: 'medium',
    order: 452,
    acceptanceRate: 40.8,
    totalAttempts: 680000,
    tags: ['Tree', 'BFS', 'Hash Map', 'Level Order'],
    description: `Given the root of a binary tree, return the vertical order traversal of its nodes' values.

For each node at column col, left child is at col-1 and right child is at col+1.

The vertical order should return lists of nodes' values in top-to-bottom order within each column.

Example 1:
\`\`\`
Input: root = [3,9,20,null,null,15,7]
Output: [[9],[3,15],[20],[7]]
\`\`\`

Example 2:
\`\`\`
Input: root = [3,9,8,4,0,1,7]
Output: [[4],[9],[3,0,1],[8],[7]]
\`\`\`

Constraints:
- The number of nodes in the tree is in the range [0, 100].
- -100 <= Node.val <= 100`,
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

    colMap := make(map[int][]int)
    minCol, maxCol := 0, 0

    type queueNode struct {
        node *TreeNode
        col  int
    }

    queue := []queueNode{{root, 0}}

    for len(queue) > 0 {
        qn := queue[0]
        queue = queue[1:]

        node, col := qn.node, qn.col
        colMap[col] = append(colMap[col], node.Val)

        if col < minCol {
            minCol = col
        }
        if col > maxCol {
            maxCol = col
        }

        if node.Left != nil {
            queue = append(queue, queueNode{node.Left, col - 1})
        }
        if node.Right != nil {
            queue = append(queue, queueNode{node.Right, col + 1})
        }
    }

    result := [][]int{}
    for col := minCol; col <= maxCol; col++ {
        result = append(result, colMap[col])
    }

    return result
}`,
    testCode: `package main

import "testing"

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
            name: "more complex",
            root: &TreeNode{
                Val: 3,
                Left: &TreeNode{
                    Val: 9,
                    Left: &TreeNode{Val: 4},
                    Right: &TreeNode{Val: 0},
                },
                Right: &TreeNode{
                    Val: 8,
                    Left: &TreeNode{Val: 1},
                    Right: &TreeNode{Val: 7},
                },
            },
            expected: [][]int{{4}, {9}, {3, 0, 1}, {8}, {7}},
        },
        {
            name: "single node",
            root: &TreeNode{Val: 1},
            expected: [][]int{{1}},
        },
        {
            name: "empty tree",
            root: nil,
            expected: [][]int{},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := verticalOrder(tt.root)
            if !equalOutput(result, tt.expected) {
                t.Errorf("got %v, want %v", result, tt.expected)
            }
        })
    }
}

func equalOutput(a, b [][]int) bool {
    if len(a) != len(b) {
        return false
    }
    for i := range a {
        if len(a[i]) != len(b[i]) {
            return false
        }
        for j := range a[i] {
            if a[i][j] != b[i][j] {
                return false
            }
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

func verticalOrder(root *TreeNode) [][]int {
    if root == nil {
        return [][]int{}
    }

    colMap := make(map[int][]int)
    minCol, maxCol := 0, 0

    type queueNode struct {
        node *TreeNode
        col  int
    }

    queue := []queueNode{{root, 0}}

    for len(queue) > 0 {
        qn := queue[0]
        queue = queue[1:]

        node, col := qn.node, qn.col
        colMap[col] = append(colMap[col], node.Val)

        if col < minCol {
            minCol = col
        }
        if col > maxCol {
            maxCol = col
        }

        if node.Left != nil {
            queue = append(queue, queueNode{node.Left, col - 1})
        }
        if node.Right != nil {
            queue = append(queue, queueNode{node.Right, col + 1})
        }
    }

    result := [][]int{}
    for col := minCol; col <= maxCol; col++ {
        result = append(result, colMap[col])
    }

    return result
}`,
    hints: [
      'Use BFS to traverse level by level',
      'Track the column index for each node',
      'Map column indices to lists of values',
      'Sort columns by index to get final result',
    ],
    requires: [],
    relatedProblems: ['lc_987', 'lc_314', 'lc_1161'],
  },
  {
    id: 'lc_453_flatten_binary_tree_to_linked_list',
    title: 'Flatten Binary Tree to Linked List',
    category: 'Trees',
    difficulty: 'medium',
    order: 453,
    acceptanceRate: 61.2,
    totalAttempts: 1100000,
    tags: ['Tree', 'DFS', 'Linked List', 'Recursion'],
    description: `Given the root of a binary tree, flatten the tree into a "linked list":

The "linked list" should use the same TreeNode class where the right child pointer points to the next node in the list and the left child pointer is always null.

Example 1:
\`\`\`
Input: root = [1,2,5,3,4,null,6]
Output: [1,null,2,null,3,null,4,null,5,null,6]
\`\`\`

Example 2:
\`\`\`
Input: root = []
Output: []
\`\`\`

Constraints:
- The number of nodes in the tree is in the range [0, 2000].
- -100 <= Node.val <= 100`,
    code: `package main

type TreeNode struct {
    Val   int
    Left  *TreeNode
    Right *TreeNode
}

func flatten(root *TreeNode) {
    dfs(root)
}

func dfs(node *TreeNode) *TreeNode {
    if node == nil {
        return nil
    }

    if node.Left == nil && node.Right == nil {
        return node
    }

    leftTail := dfs(node.Left)
    rightTail := dfs(node.Right)

    if node.Left != nil {
        leftTail.Right = node.Right
        node.Right = node.Left
        node.Left = nil
    }

    if rightTail != nil {
        return rightTail
    }
    return leftTail
}`,
    testCode: `package main

import "testing"

func TestFlatten(t *testing.T) {
    tests := []struct {
        name   string
        root   *TreeNode
        check  func(*TreeNode) bool
    }{
        {
            name: "balanced tree",
            root: &TreeNode{
                Val: 1,
                Left: &TreeNode{
                    Val: 2,
                    Left: &TreeNode{Val: 3},
                    Right: &TreeNode{Val: 4},
                },
                Right: &TreeNode{
                    Val: 5,
                    Right: &TreeNode{Val: 6},
                },
            },
            check: func(root *TreeNode) bool {
                expected := []int{1, 2, 3, 4, 5, 6}
                current := root
                for _, val := range expected {
                    if current == nil || current.Val != val || current.Left != nil {
                        return false
                    }
                    current = current.Right
                }
                return current == nil
            },
        },
        {
            name: "single node",
            root: &TreeNode{Val: 1},
            check: func(root *TreeNode) bool {
                return root.Val == 1 && root.Left == nil && root.Right == nil
            },
        },
        {
            name: "empty tree",
            root: nil,
            check: func(root *TreeNode) bool {
                return root == nil
            },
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
            check: func(root *TreeNode) bool {
                return root.Val == 1 && root.Left == nil &&
                       root.Right.Val == 2 && root.Right.Left == nil &&
                       root.Right.Right.Val == 3 && root.Right.Right.Left == nil
            },
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            flatten(tt.root)
            if !tt.check(tt.root) {
                t.Errorf("flatten failed")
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

func flatten(root *TreeNode) {
    dfs(root)
}

func dfs(node *TreeNode) *TreeNode {
    if node == nil {
        return nil
    }

    if node.Left == nil && node.Right == nil {
        return node
    }

    leftTail := dfs(node.Left)
    rightTail := dfs(node.Right)

    if node.Left != nil {
        leftTail.Right = node.Right
        node.Right = node.Left
        node.Left = nil
    }

    if rightTail != nil {
        return rightTail
    }
    return leftTail
}`,
    hints: [
      'Use post-order DFS (left, right, current)',
      'For each node, connect tail of left subtree to right subtree',
      'Move left subtree to right position',
      'Clear left pointer',
      'Return tail of flattened subtree',
    ],
    requires: [],
    relatedProblems: ['lc_114', 'lc_430', 'lc_606'],
  },
  {
    id: 'lc_454_all_nodes_distance_k_in_tree',
    title: 'All Nodes Distance K in Binary Tree',
    category: 'Trees',
    difficulty: 'medium',
    order: 454,
    acceptanceRate: 51.4,
    totalAttempts: 540000,
    tags: ['Tree', 'DFS', 'Graph', 'BFS'],
    description: `Given the root of a binary tree, the value of a target node target, and an integer k, return an array of the values of all nodes that have a distance k from the target node.

Distance is measured as the number of edges between nodes.

Example 1:
\`\`\`
Input: root = [3,5,1,6,2,0,8,null,null,7,4], target = 5, k = 2
Output: [7,4,1]
\`\`\`

Example 2:
\`\`\`
Input: root = [1], target = 1, k = 0
Output: [1]
\`\`\`

Constraints:
- The number of nodes in the tree is in the range [1, 500].
- 0 <= Node.val <= 500
- All node values are unique.
- target is the value of one of the nodes in the tree.
- 0 <= k <= 100`,
    code: `package main

type TreeNode struct {
    Val   int
    Left  *TreeNode
    Right *TreeNode
}

func distanceK(root *TreeNode, target *TreeNode, k int) []int {
    parentMap := make(map[*TreeNode]*TreeNode)
    buildParentMap(root, nil, parentMap)

    result := []int{}
    visited := make(map[*TreeNode]bool)
    queue := []*TreeNode{target}
    visited[target] = true

    for distance := 0; distance < k && len(queue) > 0; distance++ {
        nextLevel := []*TreeNode{}
        for _, node := range queue {
            if node.Left != nil && !visited[node.Left] {
                visited[node.Left] = true
                nextLevel = append(nextLevel, node.Left)
            }
            if node.Right != nil && !visited[node.Right] {
                visited[node.Right] = true
                nextLevel = append(nextLevel, node.Right)
            }
            if parent := parentMap[node]; parent != nil && !visited[parent] {
                visited[parent] = true
                nextLevel = append(nextLevel, parent)
            }
        }
        queue = nextLevel
    }

    for _, node := range queue {
        result = append(result, node.Val)
    }

    return result
}

func buildParentMap(node, parent *TreeNode, parentMap map[*TreeNode]*TreeNode) {
    if node == nil {
        return
    }
    parentMap[node] = parent
    buildParentMap(node.Left, node, parentMap)
    buildParentMap(node.Right, node, parentMap)
}`,
    testCode: `package main

import (
    "sort"
    "testing"
)

func TestDistanceK(t *testing.T) {
    tests := []struct {
        name     string
        root     *TreeNode
        targetVal int
        k        int
        expected []int
    }{
        {
            name: "distance 2",
            root: &TreeNode{
                Val: 3,
                Left: &TreeNode{
                    Val: 5,
                    Left: &TreeNode{Val: 6},
                    Right: &TreeNode{
                        Val: 2,
                        Left: &TreeNode{Val: 7},
                        Right: &TreeNode{Val: 4},
                    },
                },
                Right: &TreeNode{
                    Val: 1,
                    Left: &TreeNode{Val: 0},
                    Right: &TreeNode{Val: 8},
                },
            },
            targetVal: 5,
            k: 2,
            expected: []int{7, 4, 1},
        },
        {
            name: "single node",
            root: &TreeNode{Val: 1},
            targetVal: 1,
            k: 0,
            expected: []int{1},
        },
        {
            name: "distance 1",
            root: &TreeNode{
                Val: 0,
                Left: &TreeNode{Val: 1},
                Right: &TreeNode{Val: 2},
            },
            targetVal: 0,
            k: 1,
            expected: []int{1, 2},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            target := findNodeByVal(tt.root, tt.targetVal)
            result := distanceK(tt.root, target, tt.k)
            sort.Ints(result)
            sort.Ints(tt.expected)
            if !equalSlices(result, tt.expected) {
                t.Errorf("got %v, want %v", result, tt.expected)
            }
        })
    }
}

func findNodeByVal(root *TreeNode, val int) *TreeNode {
    if root == nil {
        return nil
    }
    if root.Val == val {
        return root
    }
    left := findNodeByVal(root.Left, val)
    if left != nil {
        return left
    }
    return findNodeByVal(root.Right, val)
}

func equalSlices(a, b []int) bool {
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

func distanceK(root *TreeNode, target *TreeNode, k int) []int {
    parentMap := make(map[*TreeNode]*TreeNode)
    buildParentMap(root, nil, parentMap)

    result := []int{}
    visited := make(map[*TreeNode]bool)
    queue := []*TreeNode{target}
    visited[target] = true

    for distance := 0; distance < k && len(queue) > 0; distance++ {
        nextLevel := []*TreeNode{}
        for _, node := range queue {
            if node.Left != nil && !visited[node.Left] {
                visited[node.Left] = true
                nextLevel = append(nextLevel, node.Left)
            }
            if node.Right != nil && !visited[node.Right] {
                visited[node.Right] = true
                nextLevel = append(nextLevel, node.Right)
            }
            if parent := parentMap[node]; parent != nil && !visited[parent] {
                visited[parent] = true
                nextLevel = append(nextLevel, parent)
            }
        }
        queue = nextLevel
    }

    for _, node := range queue {
        result = append(result, node.Val)
    }

    return result
}

func buildParentMap(node, parent *TreeNode, parentMap map[*TreeNode]*TreeNode) {
    if node == nil {
        return
    }
    parentMap[node] = parent
    buildParentMap(node.Left, node, parentMap)
    buildParentMap(node.Right, node, parentMap)
}`,
    hints: [
      'Build a parent pointer map by traversing the tree first',
      'Treat the tree as an undirected graph using parent/child pointers',
      'Use BFS from target node level by level',
      'Track visited nodes to avoid cycles',
    ],
    requires: [],
    relatedProblems: ['lc_863', 'lc_1260', 'lc_1273'],
  },
  {
    id: 'lc_455_tree_reconstruction_from_traversals',
    title: 'Tree Reconstruction from Preorder and Inorder',
    category: 'Trees',
    difficulty: 'medium',
    order: 455,
    acceptanceRate: 58.6,
    totalAttempts: 1850000,
    tags: ['Tree', 'Recursion', 'Traversal', 'Hash Map'],
    description: `Given two integer arrays preorder and inorder where:
- preorder is the preorder traversal of a binary tree
- inorder is the inorder traversal of the same tree

Reconstruct and return the binary tree.

Example 1:
\`\`\`
Input: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
Output: [3,9,20,null,null,15,7]
\`\`\`

Example 2:
\`\`\`
Input: preorder = [-1], inorder = [-1]
Output: [-1]
\`\`\`

Constraints:
- 1 <= preorder.length <= 3000
- inorder.length == preorder.length
- -3000 <= preorder[i], inorder[i] <= 3000`,
    code: `package main

type TreeNode struct {
    Val   int
    Left  *TreeNode
    Right *TreeNode
}

func buildTree(preorder []int, inorder []int) *TreeNode {
    inorderMap := make(map[int]int)
    for i, val := range inorder {
        inorderMap[val] = i
    }
    return build(preorder, 0, len(preorder)-1, inorder, 0, len(inorder)-1, inorderMap)
}

func build(preorder []int, preStart, preEnd int, inorder []int, inStart, inEnd int, inorderMap map[int]int) *TreeNode {
    if preStart > preEnd || inStart > inEnd {
        return nil
    }

    root := &TreeNode{Val: preorder[preStart]}
    inIdx := inorderMap[preorder[preStart]]

    leftSize := inIdx - inStart

    root.Left = build(preorder, preStart+1, preStart+leftSize, inorder, inStart, inIdx-1, inorderMap)
    root.Right = build(preorder, preStart+leftSize+1, preEnd, inorder, inIdx+1, inEnd, inorderMap)

    return root
}`,
    testCode: `package main

import "testing"

func TestBuildTree(t *testing.T) {
    tests := []struct {
        name    string
        preorder []int
        inorder []int
        check   func(*TreeNode) bool
    }{
        {
            name: "standard tree",
            preorder: []int{3, 9, 20, 15, 7},
            inorder: []int{9, 3, 15, 20, 7},
            check: func(root *TreeNode) bool {
                return root.Val == 3 && root.Left.Val == 9 && root.Right.Val == 20 &&
                    root.Right.Left.Val == 15 && root.Right.Right.Val == 7
            },
        },
        {
            name: "single node",
            preorder: []int{1},
            inorder: []int{1},
            check: func(root *TreeNode) bool {
                return root.Val == 1 && root.Left == nil && root.Right == nil
            },
        },
        {
            name: "left skewed",
            preorder: []int{3, 2, 1},
            inorder: []int{1, 2, 3},
            check: func(root *TreeNode) bool {
                return root.Val == 3 && root.Left.Val == 2 && root.Left.Left.Val == 1 &&
                    root.Right == nil
            },
        },
        {
            name: "right skewed",
            preorder: []int{1, 2, 3},
            inorder: []int{1, 2, 3},
            check: func(root *TreeNode) bool {
                return root.Val == 1 && root.Right.Val == 2 && root.Right.Right.Val == 3 &&
                    root.Left == nil
            },
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := buildTree(tt.preorder, tt.inorder)
            if !tt.check(result) {
                t.Errorf("tree reconstruction failed")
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

func buildTree(preorder []int, inorder []int) *TreeNode {
    inorderMap := make(map[int]int)
    for i, val := range inorder {
        inorderMap[val] = i
    }
    return build(preorder, 0, len(preorder)-1, inorder, 0, len(inorder)-1, inorderMap)
}

func build(preorder []int, preStart, preEnd int, inorder []int, inStart, inEnd int, inorderMap map[int]int) *TreeNode {
    if preStart > preEnd || inStart > inEnd {
        return nil
    }

    root := &TreeNode{Val: preorder[preStart]}
    inIdx := inorderMap[preorder[preStart]]

    leftSize := inIdx - inStart

    root.Left = build(preorder, preStart+1, preStart+leftSize, inorder, inStart, inIdx-1, inorderMap)
    root.Right = build(preorder, preStart+leftSize+1, preEnd, inorder, inIdx+1, inEnd, inorderMap)

    return root
}`,
    hints: [
      'Preorder first element is always the root',
      'Use inorder to find root position and determine left/right subtree sizes',
      'Calculate left subtree size from inorder split point',
      'Recursively build left and right subtrees with adjusted ranges',
      'Use hash map to efficiently find root position in inorder',
    ],
    requires: [],
    relatedProblems: ['lc_105', 'lc_106', 'lc_1008'],
  },
  {
    id: 'lc_456_lowestcommon_ancestor_binary_tree',
    title: 'Lowest Common Ancestor of a Binary Tree',
    category: 'Trees',
    difficulty: 'medium',
    order: 456,
    acceptanceRate: 54.2,
    totalAttempts: 1620000,
    tags: ['Tree', 'DFS', 'Recursion', 'LCA'],
    description: `Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree.

The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).

Example 1:
\`\`\`
Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
Output: 3
\`\`\`

Example 2:
\`\`\`
Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
Output: 5
\`\`\`

Constraints:
- The number of nodes in the tree is in the range [2, 10^5].
- -10^9 <= Node.val <= 10^9
- All Node.val are unique.
- p != q
- Both p and q will exist in the tree.`,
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

    if root == p || root == q {
        return root
    }

    left := lowestCommonAncestor(root.Left, p, q)
    right := lowestCommonAncestor(root.Right, p, q)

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

func TestLowestCommonAncestorBT(t *testing.T) {
    tests := []struct {
        name   string
        root   *TreeNode
        pVal   int
        qVal   int
        want   int
    }{
        {
            name: "nodes in different subtrees",
            root: &TreeNode{
                Val: 3,
                Left: &TreeNode{
                    Val: 5,
                    Left: &TreeNode{Val: 6},
                    Right: &TreeNode{
                        Val: 2,
                        Left: &TreeNode{Val: 7},
                        Right: &TreeNode{Val: 4},
                    },
                },
                Right: &TreeNode{
                    Val: 1,
                    Left: &TreeNode{Val: 0},
                    Right: &TreeNode{Val: 8},
                },
            },
            pVal: 5,
            qVal: 1,
            want: 3,
        },
        {
            name: "both in left subtree",
            root: &TreeNode{
                Val: 3,
                Left: &TreeNode{
                    Val: 5,
                    Left: &TreeNode{Val: 6},
                    Right: &TreeNode{Val: 2},
                },
                Right: &TreeNode{Val: 1},
            },
            pVal: 5,
            qVal: 2,
            want: 5,
        },
        {
            name: "p is parent of q",
            root: &TreeNode{
                Val: 3,
                Left: &TreeNode{
                    Val: 5,
                    Left: &TreeNode{Val: 6},
                    Right: &TreeNode{Val: 2},
                },
                Right: &TreeNode{Val: 1},
            },
            pVal: 5,
            qVal: 6,
            want: 5,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            p := findNodeByValue(tt.root, tt.pVal)
            q := findNodeByValue(tt.root, tt.qVal)
            result := lowestCommonAncestor(tt.root, p, q)
            if result.Val != tt.want {
                t.Errorf("got %d, want %d", result.Val, tt.want)
            }
        })
    }
}

func findNodeByValue(root *TreeNode, val int) *TreeNode {
    if root == nil {
        return nil
    }
    if root.Val == val {
        return root
    }
    left := findNodeByValue(root.Left, val)
    if left != nil {
        return left
    }
    return findNodeByValue(root.Right, val)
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

    if root == p || root == q {
        return root
    }

    left := lowestCommonAncestor(root.Left, p, q)
    right := lowestCommonAncestor(root.Right, p, q)

    if left != nil && right != nil {
        return root
    }

    if left != nil {
        return left
    }

    return right
}`,
    hints: [
      'Search for both p and q in left and right subtrees',
      'If both found in different subtrees, current node is LCA',
      'If both found in one subtree, recurse that subtree',
      'Handle case where p or q is the LCA itself',
    ],
    requires: [],
    relatedProblems: ['lc_1644', 'lc_1650', 'lc_235'],
  },
  {
    id: 'lc_457_sum_root_to_leaf_paths',
    title: 'Sum Root to Leaf Numbers',
    category: 'Trees',
    difficulty: 'medium',
    order: 457,
    acceptanceRate: 63.8,
    totalAttempts: 850000,
    tags: ['Tree', 'DFS', 'Recursion', 'Path'],
    description: `You are given the root of a binary tree containing digits 0-9 only.

Each root-to-leaf path in the tree represents a number. For example, the path 1->2->3 represents the number 123.

Return the total sum of all root-to-leaf numbers.

A leaf node is a node with no children.

Example 1:
\`\`\`
Input: root = [1,2,3]
Output: 25
Explanation: The root-to-leaf paths are: "12" and "13"
Sum = 12 + 13 = 25
\`\`\`

Example 2:
\`\`\`
Input: root = [4,9,0,5,1]
Output: 1026
Explanation: "49" + "40" = 89, "95" + "91" + "90" = 276, Total = 89 + 937 = 1026
\`\`\`

Constraints:
- The number of nodes in the tree is in the range [1, 100].
- 0 <= Node.val <= 9`,
    code: `package main

type TreeNode struct {
    Val   int
    Left  *TreeNode
    Right *TreeNode
}

func sumNumbers(root *TreeNode) int {
    return dfs(root, 0)
}

func dfs(node *TreeNode, currentSum int) int {
    if node == nil {
        return 0
    }

    currentSum = currentSum*10 + node.Val

    if node.Left == nil && node.Right == nil {
        return currentSum
    }

    return dfs(node.Left, currentSum) + dfs(node.Right, currentSum)
}`,
    testCode: `package main

import "testing"

func TestSumNumbers(t *testing.T) {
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
            expected: 25,
        },
        {
            name: "more complex",
            root: &TreeNode{
                Val: 4,
                Left: &TreeNode{
                    Val: 9,
                    Left: &TreeNode{Val: 5},
                    Right: &TreeNode{Val: 1},
                },
                Right: &TreeNode{Val: 0},
            },
            expected: 1026,
        },
        {
            name: "single digit",
            root: &TreeNode{Val: 5},
            expected: 5,
        },
        {
            name: "zeros",
            root: &TreeNode{
                Val: 0,
                Left: &TreeNode{Val: 0},
                Right: &TreeNode{Val: 0},
            },
            expected: 0,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := sumNumbers(tt.root)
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

func sumNumbers(root *TreeNode) int {
    return dfs(root, 0)
}

func dfs(node *TreeNode, currentSum int) int {
    if node == nil {
        return 0
    }

    currentSum = currentSum*10 + node.Val

    if node.Left == nil && node.Right == nil {
        return currentSum
    }

    return dfs(node.Left, currentSum) + dfs(node.Right, currentSum)
}`,
    hints: [
      'Use DFS post-order traversal',
      'Pass accumulated number down the tree',
      'Accumulate: currentSum = currentSum * 10 + nodeVal',
      'When reaching leaf, add currentSum to result',
    ],
    requires: [],
    relatedProblems: ['lc_129', 'lc_257', 'lc_113'],
  },
  {
    id: 'lc_458_binary_tree_right_side_view',
    title: 'Binary Tree Right Side View',
    category: 'Trees',
    difficulty: 'medium',
    order: 458,
    acceptanceRate: 65.4,
    totalAttempts: 1340000,
    tags: ['Tree', 'BFS', 'Level Order', 'Queue'],
    description: `Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes you can see ordered from top to bottom.

Example 1:
\`\`\`
Input: root = [1,2,3,null,5,null,4]
Output: [1,3,4]
\`\`\`

Example 2:
\`\`\`
Input: root = [1,null,3]
Output: [1,3]
\`\`\`

Example 3:
\`\`\`
Input: root = []
Output: []
\`\`\`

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

func TestRightSideView(t *testing.T) {
    tests := []struct {
        name     string
        root     *TreeNode
        expected []int
    }{
        {
            name: "full tree",
            root: &TreeNode{
                Val: 1,
                Left: &TreeNode{
                    Val: 2,
                    Right: &TreeNode{Val: 5},
                },
                Right: &TreeNode{
                    Val: 3,
                    Right: &TreeNode{Val: 4},
                },
            },
            expected: []int{1, 3, 4},
        },
        {
            name: "right skewed",
            root: &TreeNode{
                Val: 1,
                Right: &TreeNode{Val: 3},
            },
            expected: []int{1, 3},
        },
        {
            name: "empty tree",
            root: nil,
            expected: []int{},
        },
        {
            name: "single node",
            root: &TreeNode{Val: 1},
            expected: []int{1},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := rightSideView(tt.root)
            if !equalIntSlices(result, tt.expected) {
                t.Errorf("got %v, want %v", result, tt.expected)
            }
        })
    }
}

func equalIntSlices(a, b []int) bool {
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
      'Use BFS level-order traversal',
      'Process one level at a time',
      'The last node in each level is the rightmost visible',
      'Add last node value to result',
    ],
    requires: [],
    relatedProblems: ['lc_199', 'lc_513', 'lc_314'],
  },
  {
    id: 'lc_459_word_search_matrix',
    title: 'Validate Binary Search Tree',
    category: 'Trees',
    difficulty: 'medium',
    order: 459,
    acceptanceRate: 34.2,
    totalAttempts: 1920000,
    tags: ['BST', 'Tree', 'Validation', 'Recursion'],
    description: `Given the root of a binary tree, determine if it is a valid binary search tree (BST).

A valid BST is defined as follows:
- The left subtree of a node contains only nodes with keys less than the node's key.
- The right subtree of a node contains only nodes with keys greater than the node's key.
- Both the left and right subtrees must also be binary search trees.

Example 1:
\`\`\`
Input: root = [2,1,3]
Output: true
\`\`\`

Example 2:
\`\`\`
Input: root = [5,1,4,null,null,3,6]
Output: false
Explanation: The root node's value is 5 but its right child's value is 4.
\`\`\`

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
            name: "valid BST",
            root: &TreeNode{
                Val: 2,
                Left: &TreeNode{Val: 1},
                Right: &TreeNode{Val: 3},
            },
            expected: true,
        },
        {
            name: "invalid BST",
            root: &TreeNode{
                Val: 5,
                Left: &TreeNode{Val: 1},
                Right: &TreeNode{
                    Val: 4,
                    Left: &TreeNode{Val: 3},
                    Right: &TreeNode{Val: 6},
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
            name: "equal values invalid",
            root: &TreeNode{
                Val: 1,
                Left: &TreeNode{Val: 1},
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
      'Use DFS with min/max bound constraints',
      'At each node, verify value is strictly between min and max',
      'For left subtree, update max to current node value',
      'For right subtree, update min to current node value',
      'Handle edge cases: single node, negative values, boundary values',
    ],
    requires: [],
    relatedProblems: ['lc_98', 'lc_501', 'lc_530'],
  },
  {
    id: 'lc_460_binary_tree_maximum_path_sum_ii',
    title: 'Binary Tree Path with Maximum Average',
    category: 'Trees',
    difficulty: 'hard',
    order: 460,
    acceptanceRate: 42.6,
    totalAttempts: 380000,
    tags: ['Tree', 'DFS', 'Dynamic Programming', 'Path'],
    description: `Given a non-empty binary tree, find the path with the maximum average value of any subtree.

Return the maximum average value found (not the path itself).

A path is defined as any sequence of nodes that are connected by edges.

Example 1:
\`\`\`
Input: root = [5,1,5,null,null,null,5]
Output: 5.00000
Explanation: Average of path [5, 5] = 10 / 2 = 5
\`\`\`

Example 2:
\`\`\`
Input: root = [1,2,3]
Output: 2.00000
Explanation: Path 1->2 has average (1+2)/2 = 1.5
Path 1->3 has average (1+3)/2 = 2
Path just 3 has average 3
Max is 3.0
\`\`\`

Constraints:
- 1 <= number of nodes <= 1000
- -100 <= Node.val <= 100`,
    code: `package main

type TreeNode struct {
    Val   int
    Left  *TreeNode
    Right *TreeNode
}

func maximumAverageSubtree(root *TreeNode) float64 {
    maxAvg := &struct {
        value float64
    }{value: 0}
    dfs(root, maxAvg)
    return maxAvg.value
}

func dfs(node *TreeNode, maxAvg *struct{ value float64 }) (int, int) {
    if node == nil {
        return 0, 0
    }

    leftSum, leftCount := dfs(node.Left, maxAvg)
    rightSum, rightCount := dfs(node.Right, maxAvg)

    currentSum := node.Val + leftSum + rightSum
    currentCount := 1 + leftCount + rightCount
    currentAvg := float64(currentSum) / float64(currentCount)

    if currentAvg > maxAvg.value {
        maxAvg.value = currentAvg
    }

    return currentSum, currentCount
}`,
    testCode: `package main

import (
    "math"
    "testing"
)

func TestMaximumAverageSubtree(t *testing.T) {
    tests := []struct {
        name     string
        root     *TreeNode
        expected float64
        epsilon  float64
    }{
        {
            name: "simple tree",
            root: &TreeNode{
                Val: 5,
                Left: &TreeNode{Val: 1},
                Right: &TreeNode{
                    Val: 5,
                    Right: &TreeNode{Val: 5},
                },
            },
            expected: 5.0,
            epsilon: 0.00001,
        },
        {
            name: "mixed values",
            root: &TreeNode{
                Val: 1,
                Left: &TreeNode{Val: 2},
                Right: &TreeNode{Val: 3},
            },
            expected: 3.0,
            epsilon: 0.00001,
        },
        {
            name: "single node",
            root: &TreeNode{Val: 5},
            expected: 5.0,
            epsilon: 0.00001,
        },
        {
            name: "negative values",
            root: &TreeNode{
                Val: -1,
                Left: &TreeNode{Val: -2},
                Right: &TreeNode{Val: 1},
            },
            expected: 1.0,
            epsilon: 0.00001,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := maximumAverageSubtree(tt.root)
            if math.Abs(result-tt.expected) > tt.epsilon {
                t.Errorf("got %f, want %f", result, tt.expected)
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

func maximumAverageSubtree(root *TreeNode) float64 {
    maxAvg := &struct {
        value float64
    }{value: 0}
    dfs(root, maxAvg)
    return maxAvg.value
}

func dfs(node *TreeNode, maxAvg *struct{ value float64 }) (int, int) {
    if node == nil {
        return 0, 0
    }

    leftSum, leftCount := dfs(node.Left, maxAvg)
    rightSum, rightCount := dfs(node.Right, maxAvg)

    currentSum := node.Val + leftSum + rightSum
    currentCount := 1 + leftCount + rightCount
    currentAvg := float64(currentSum) / float64(currentCount)

    if currentAvg > maxAvg.value {
        maxAvg.value = currentAvg
    }

    return currentSum, currentCount
}`,
    hints: [
      'For each subtree, calculate both sum and count of nodes',
      'Average = sum / count for each subtree',
      'Use DFS to traverse all possible subtrees',
      'Compare each subtree\'s average with current maximum',
      'Return (sum, count) tuple from recursive calls',
    ],
    requires: [],
    relatedProblems: ['lc_543', 'lc_1120', 'lc_563'],
  },
]
