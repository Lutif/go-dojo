import { Problem } from '../types'

/**
 * Advanced Linked Lists Problems 506-520
 * High-quality LeetCode problems with complete solutions, test cases, and hints
 * Category: LINKED LISTS (Advanced)
 */
export const PROBLEMS_LINKED_LISTS_506_520: Problem[] = [
  {
    id: 'lc_506_reverse_linked_list',
    title: 'Reverse Linked List',
    category: 'Linked Lists',
    difficulty: 'easy',
    order: 506,
    acceptanceRate: 68,
    totalAttempts: 2847,
    tags: ['Linked List', 'Two Pointers', 'Iterative'],
    description: `Given the head of a singly linked list, reverse the list and return the reversed list.

**Key Insight:** Reverse pointers as you traverse. Track three nodes: previous, current, and next (to avoid losing the reference).

**Example 1:**
\`\`\`
Input: head = [1,2,3,4,5]
Output: [5,4,3,2,1]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1,2]
Output: [2,1]
\`\`\`

**Example 3:**
\`\`\`
Input: head = []
Output: []
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [0, 5000]
- -5000 <= Node.Val <= 5000`,
    code: `package main

type ListNode struct {
	Val  int
	Next *ListNode
}

func ReverseList(head *ListNode) *ListNode {
	var prev *ListNode
	curr := head

	for curr != nil {
		// Save next node before we change curr.Next
		next := curr.Next
		// Reverse the pointer
		curr.Next = prev
		// Move prev and curr forward
		prev = curr
		curr = next
	}

	return prev
}`,
    testCode: `package main

import "testing"

func TestReverseList(t *testing.T) {
	tests := []struct {
		name string
		head *ListNode
		want []int
	}{
		{
			name: "normal list",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4, Next: &ListNode{Val: 5}}}}},
			want: []int{5, 4, 3, 2, 1},
		},
		{
			name: "two elements",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2}},
			want: []int{2, 1},
		},
		{
			name: "single element",
			head: &ListNode{Val: 1},
			want: []int{1},
		},
		{
			name: "empty list",
			head: nil,
			want: []int{},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ReverseList(tt.head)
			gotSlice := listToSlice(got)
			if !slicesEqual(gotSlice, tt.want) {
				t.Errorf("ReverseList() = %v, want %v", gotSlice, tt.want)
			}
		})
	}
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

type ListNode struct {
	Val  int
	Next *ListNode
}

func ReverseList(head *ListNode) *ListNode {
	var prev *ListNode
	curr := head

	for curr != nil {
		// Save next node before we change curr.Next
		next := curr.Next
		// Reverse the pointer
		curr.Next = prev
		// Move prev and curr forward
		prev = curr
		curr = next
	}

	return prev
}`,
    hints: [
      'You need to reverse the direction of pointers. Maintain three pointers: previous, current, and next.',
      'For each node, save its next pointer before changing it. Then point current.Next to previous.',
      'After reversing current node\'s pointer, advance the previous and current pointers forward.',
    ],
    requires: [],
    relatedProblems: ['lc_507_reverse_list_recursion', 'lc_508_reverse_between'],
  },
  {
    id: 'lc_507_reverse_linked_list_recursion',
    title: 'Reverse Linked List (Recursive)',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 507,
    acceptanceRate: 55,
    totalAttempts: 1923,
    tags: ['Linked List', 'Recursion', 'Pointer'],
    description: `Reverse a singly linked list using recursion instead of iteration.

**Key Insight:** Recursively reach the end of the list, then "unwind" by reversing pointers on the way back up.

**Example 1:**
\`\`\`
Input: head = [1,2,3,4,5]
Output: [5,4,3,2,1]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1,2]
Output: [2,1]
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [0, 5000]
- -5000 <= Node.Val <= 5000
- Recursive depth should not exceed 5000`,
    code: `package main

func ReverseListRecursive(head *ListNode) *ListNode {
	// Base case: empty or single node
	if head == nil || head.Next == nil {
		return head
	}

	// Recursively reverse the rest of the list
	// newHead will be the last node (new head of reversed list)
	newHead := ReverseListRecursive(head.Next)

	// Reverse the pointer between head and head.Next
	// head.Next.Next points back to head
	head.Next.Next = head
	// head.Next becomes nil (will be last node)
	head.Next = nil

	return newHead
}`,
    testCode: `package main

import "testing"

type ListNode struct {
	Val  int
	Next *ListNode
}

func TestReverseListRecursive(t *testing.T) {
	tests := []struct {
		name string
		head *ListNode
		want []int
	}{
		{
			name: "normal list",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4, Next: &ListNode{Val: 5}}}}},
			want: []int{5, 4, 3, 2, 1},
		},
		{
			name: "two elements",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2}},
			want: []int{2, 1},
		},
		{
			name: "single element",
			head: &ListNode{Val: 1},
			want: []int{1},
		},
		{
			name: "empty list",
			head: nil,
			want: []int{},
		},
		{
			name: "long list",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4, Next: &ListNode{Val: 5, Next: &ListNode{Val: 6}}}}}},
			want: []int{6, 5, 4, 3, 2, 1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ReverseListRecursive(tt.head)
			gotSlice := listToSlice(got)
			if !slicesEqual(gotSlice, tt.want) {
				t.Errorf("ReverseListRecursive() = %v, want %v", gotSlice, tt.want)
			}
		})
	}
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

func ReverseListRecursive(head *ListNode) *ListNode {
	// Base case: empty or single node
	if head == nil || head.Next == nil {
		return head
	}

	// Recursively reverse the rest of the list
	// newHead will be the last node (new head of reversed list)
	newHead := ReverseListRecursive(head.Next)

	// Reverse the pointer between head and head.Next
	// head.Next.Next points back to head
	head.Next.Next = head
	// head.Next becomes nil (will be last node)
	head.Next = nil

	return newHead
}`,
    hints: [
      'Recursively process the rest of the list first. The base case is when you reach nil or a single node.',
      'On the way back up (unwinding recursion), reverse the pointers. Make head.Next.Next point back to head.',
      'After reversing, set head.Next to nil since it\'s now the new tail.',
    ],
    requires: ['lc_506_reverse_linked_list'],
    relatedProblems: ['lc_506_reverse_linked_list'],
  },
  {
    id: 'lc_508_reverse_between',
    title: 'Reverse Linked List II',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 508,
    acceptanceRate: 42,
    totalAttempts: 2156,
    tags: ['Linked List', 'Pointer', 'Partial Reversal'],
    description: `Given the head of a singly linked list and two integers left and right where left <= right, reverse the nodes of the list from position left to position right, and return the reversed list.

Positions are 1-indexed.

**Example 1:**
\`\`\`
Input: head = [1,2,3,4,5], left = 2, right = 4
Output: [1,4,3,2,5]
Explanation: Reverse positions 2-4 (values 2,3,4)
\`\`\`

**Example 2:**
\`\`\`
Input: head = [5], left = 1, right = 1
Output: [5]
\`\`\`

**Constraints:**
- The number of nodes in the list is n, where 1 <= n <= 500
- -500 <= Node.Val <= 500
- 1 <= left <= right <= n`,
    code: `package main

func ReverseBetween(head *ListNode, left int, right int) *ListNode {
	// Create dummy node to handle edge case of reversing from position 1
	dummy := &ListNode{Next: head}

	// Find the node before the left position
	prev := dummy
	for i := 0; i < left-1; i++ {
		prev = prev.Next
	}

	// Start reversing from left position
	curr := prev.Next
	for i := 0; i < right-left; i++ {
		// Move curr.Next to right after prev
		temp := curr.Next
		curr.Next = temp.Next
		temp.Next = prev.Next
		prev.Next = temp
	}

	return dummy.Next
}`,
    testCode: `package main

import "testing"

type ListNode struct {
	Val  int
	Next *ListNode
}


func TestReverseBetween(t *testing.T) {
	tests := []struct {
		name  string
		head  *ListNode
		left  int
		right int
		want  []int
	}{
		{
			name: "middle range",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4, Next: &ListNode{Val: 5}}}}},
			left: 2,
			right: 4,
			want: []int{1, 4, 3, 2, 5},
		},
		{
			name: "reverse all",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3}}},
			left: 1,
			right: 3,
			want: []int{3, 2, 1},
		},
		{
			name: "single node",
			head: &ListNode{Val: 5},
			left: 1,
			right: 1,
			want: []int{5},
		},
		{
			name: "two elements full reverse",
			head: &ListNode{Val: 3, Next: &ListNode{Val: 5}},
			left: 1,
			right: 2,
			want: []int{5, 3},
		},
		{
			name: "no reverse needed",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2}},
			left: 1,
			right: 1,
			want: []int{1, 2},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ReverseBetween(tt.head, tt.left, tt.right)
			gotSlice := listToSlice(got)
			if !slicesEqual(gotSlice, tt.want) {
				t.Errorf("ReverseBetween(left=%d, right=%d) = %v, want %v", tt.left, tt.right, gotSlice, tt.want)
			}
		})
	}
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

func ReverseBetween(head *ListNode, left int, right int) *ListNode {
	// Create dummy node to handle edge case of reversing from position 1
	dummy := &ListNode{Next: head}

	// Find the node before the left position
	prev := dummy
	for i := 0; i < left-1; i++ {
		prev = prev.Next
	}

	// Start reversing from left position
	curr := prev.Next
	for i := 0; i < right-left; i++ {
		// Move curr.Next to right after prev
		temp := curr.Next
		curr.Next = temp.Next
		temp.Next = prev.Next
		prev.Next = temp
	}

	return dummy.Next
}`,
    hints: [
      'Use a dummy node as a sentinel to simplify handling the edge case when left=1.',
      'Find the node just before position left. This node will connect to the reversed portion.',
      'Reverse only the nodes between left and right by carefully managing pointers.',
    ],
    requires: ['lc_506_reverse_linked_list'],
    relatedProblems: ['lc_509_reverse_nodes_k_group'],
  },
  {
    id: 'lc_509_reverse_nodes_k_group',
    title: 'Reverse Nodes in K-Group',
    category: 'Linked Lists',
    difficulty: 'hard',
    order: 509,
    acceptanceRate: 38,
    totalAttempts: 2845,
    tags: ['Linked List', 'Pointer', 'K-Group'],
    description: `Given the head of a linked list, reverse the nodes of the list k at a time, and return the modified list.

k is a positive integer and is less than or equal to the length of the linked list. If the number of nodes is not a multiple of k then left-out nodes, in the end, should remain as is.

**Example 1:**
\`\`\`
Input: head = [1,2,3,4,5], k = 2
Output: [2,1,4,3,5]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1,2,3,4,5], k = 3
Output: [3,2,1,4,5]
\`\`\`

**Constraints:**
- The number of nodes in the list is n
- 1 <= k <= n <= 5000
- 0 <= Node.Val <= 1000`,
    code: `package main

func ReverseKGroup(head *ListNode, k int) *ListNode {
	// Create dummy node for consistent handling
	dummy := &ListNode{Next: head}
	prevGroup := dummy

	for prevGroup.Next != nil {
		// Check if there are at least k nodes remaining
		kthNode := prevGroup
		for i := 0; i < k; i++ {
			kthNode = kthNode.Next
			if kthNode == nil {
				return dummy.Next
			}
		}

		// Save the node after the kth node (next group's start)
		nextGroup := kthNode.Next

		// Reverse current group (k nodes)
		curr := prevGroup.Next
		for i := 0; i < k-1; i++ {
			// Move curr.Next to right after prevGroup
			temp := curr.Next
			curr.Next = temp.Next
			temp.Next = prevGroup.Next
			prevGroup.Next = temp
		}

		// Move to next group
		prevGroup = curr
		curr.Next = nextGroup
	}

	return dummy.Next
}`,
    testCode: `package main

import "testing"

type ListNode struct {
	Val  int
	Next *ListNode
}


func TestReverseKGroup(t *testing.T) {
	tests := []struct {
		name string
		head *ListNode
		k    int
		want []int
	}{
		{
			name: "k=2 with remainder",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4, Next: &ListNode{Val: 5}}}}},
			k:    2,
			want: []int{2, 1, 4, 3, 5},
		},
		{
			name: "k=3 with remainder",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4, Next: &ListNode{Val: 5}}}}},
			k:    3,
			want: []int{3, 2, 1, 4, 5},
		},
		{
			name: "k=1",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3}}},
			k:    1,
			want: []int{1, 2, 3},
		},
		{
			name: "k equals length",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3}}},
			k:    3,
			want: []int{3, 2, 1},
		},
		{
			name: "single node k=1",
			head: &ListNode{Val: 1},
			k:    1,
			want: []int{1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ReverseKGroup(tt.head, tt.k)
			gotSlice := listToSlice(got)
			if !slicesEqual(gotSlice, tt.want) {
				t.Errorf("ReverseKGroup(k=%d) = %v, want %v", tt.k, gotSlice, tt.want)
			}
		})
	}
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

func ReverseKGroup(head *ListNode, k int) *ListNode {
	// Create dummy node for consistent handling
	dummy := &ListNode{Next: head}
	prevGroup := dummy

	for prevGroup.Next != nil {
		// Check if there are at least k nodes remaining
		kthNode := prevGroup
		for i := 0; i < k; i++ {
			kthNode = kthNode.Next
			if kthNode == nil {
				return dummy.Next
			}
		}

		// Save the node after the kth node (next group's start)
		nextGroup := kthNode.Next

		// Reverse current group (k nodes)
		curr := prevGroup.Next
		for i := 0; i < k-1; i++ {
			// Move curr.Next to right after prevGroup
			temp := curr.Next
			curr.Next = temp.Next
			temp.Next = prevGroup.Next
			prevGroup.Next = temp
		}

		// Move to next group
		prevGroup = curr
		curr.Next = nextGroup
	}

	return dummy.Next
}`,
    hints: [
      'First, verify there are k nodes ahead before reversing. If not, leave remaining nodes as is.',
      'Reverse exactly k nodes using pointer manipulation (similar to the previous problem).',
      'Connect the end of the reversed group to the start of the next group.',
    ],
    requires: ['lc_508_reverse_between'],
    relatedProblems: ['lc_510_rotate_list'],
  },
  {
    id: 'lc_510_rotate_list',
    title: 'Rotate List',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 510,
    acceptanceRate: 35,
    totalAttempts: 1876,
    tags: ['Linked List', 'Rotation', 'Two Pointers'],
    description: `Given the head of a linked list, rotate the list to the right by k places.

**Example 1:**
\`\`\`
Input: head = [1,2,3,4,5], k = 2
Output: [4,5,1,2,3]
Explanation: Rotate right by 2: [1,2,3,4,5] -> [5,1,2,3,4] -> [4,5,1,2,3]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [0,1,2], k = 4
Output: [2,0,1]
Explanation: k=4, length=3, so k%length=1. Rotate by 1.
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [0, 500]
- -100 <= Node.Val <= 100
- 0 <= k <= 2 * 10^9`,
    code: `package main

func RotateRight(head *ListNode, k int) *ListNode {
	if head == nil || head.Next == nil || k == 0 {
		return head
	}

	// Find length
	length := 1
	tail := head
	for tail.Next != nil {
		tail = tail.Next
		length++
	}

	// Effective rotation
	k = k % length
	if k == 0 {
		return head
	}

	// Connect tail to head (circular)
	tail.Next = head

	// Find new tail: move (length - k) steps from head
	newTail := head
	for i := 0; i < length-k-1; i++ {
		newTail = newTail.Next
	}

	// New head is next of new tail
	newHead := newTail.Next
	newTail.Next = nil

	return newHead
}`,
    testCode: `package main

import "testing"

type ListNode struct {
	Val  int
	Next *ListNode
}


func TestRotateRight(t *testing.T) {
	tests := []struct {
		name string
		head *ListNode
		k    int
		want []int
	}{
		{
			name: "normal rotation",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4, Next: &ListNode{Val: 5}}}}},
			k:    2,
			want: []int{4, 5, 1, 2, 3},
		},
		{
			name: "k greater than length",
			head: &ListNode{Val: 0, Next: &ListNode{Val: 1, Next: &ListNode{Val: 2}}},
			k:    4,
			want: []int{2, 0, 1},
		},
		{
			name: "k=0",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2}},
			k:    0,
			want: []int{1, 2},
		},
		{
			name: "empty list",
			head: nil,
			k:    1,
			want: []int{},
		},
		{
			name: "single node",
			head: &ListNode{Val: 1},
			k:    1,
			want: []int{1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := RotateRight(tt.head, tt.k)
			gotSlice := listToSlice(got)
			if !slicesEqual(gotSlice, tt.want) {
				t.Errorf("RotateRight(k=%d) = %v, want %v", tt.k, gotSlice, tt.want)
			}
		})
	}
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

func RotateRight(head *ListNode, k int) *ListNode {
	if head == nil || head.Next == nil || k == 0 {
		return head
	}

	// Find length
	length := 1
	tail := head
	for tail.Next != nil {
		tail = tail.Next
		length++
	}

	// Effective rotation
	k = k % length
	if k == 0 {
		return head
	}

	// Connect tail to head (circular)
	tail.Next = head

	// Find new tail: move (length - k) steps from head
	newTail := head
	for i := 0; i < length-k-1; i++ {
		newTail = newTail.Next
	}

	// New head is next of new tail
	newHead := newTail.Next
	newTail.Next = nil

	return newHead
}`,
    hints: [
      'Edge case: if the list is empty or has one node, return it as is. Also handle k=0.',
      'Find the length of the list and compute effective rotation: k = k % length.',
      'Connect the tail to the head to form a circular list, then break at the right position.',
    ],
    requires: [],
    relatedProblems: ['lc_506_reverse_linked_list'],
  },
  {
    id: 'lc_511_reorder_list',
    title: 'Reorder List',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 511,
    acceptanceRate: 48,
    totalAttempts: 2134,
    tags: ['Linked List', 'Two Pointers', 'Reverse'],
    description: `You are given the head of a singly linked list. The list can be represented as L0 -> L1 -> ... -> Ln-1 -> Ln.

Reorder it to: L0 -> Ln -> L1 -> Ln-1 -> L2 -> Ln-2 -> ...

You may not modify the values in the list's nodes, only nodes themselves may be changed.

**Example 1:**
\`\`\`
Input: head = [1,2,3,4]
Output: [1,4,2,3]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1,2,3,4,5]
Output: [1,5,2,4,3]
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [1, 5 * 10^4]
- 1 <= Node.Val <= 1000`,
    code: `package main

func ReorderList(head *ListNode) {
	if head == nil || head.Next == nil {
		return
	}

	// Find middle using slow/fast pointers
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}

	// Reverse second half
	var prev *ListNode
	curr := slow
	for curr != nil {
		next := curr.Next
		curr.Next = prev
		prev = curr
		curr = next
	}

	// Merge first half and reversed second half
	first := head
	second := prev
	for second.Next != nil { // second has fewer or equal nodes
		// Save next pointers
		firstNext := first.Next
		secondNext := second.Next

		// Interleave
		first.Next = second
		second.Next = firstNext

		// Move forward
		first = firstNext
		second = secondNext
	}
}`,
    testCode: `package main

import "testing"

type ListNode struct {
	Val  int
	Next *ListNode
}


func TestReorderList(t *testing.T) {
	tests := []struct {
		name string
		head *ListNode
		want []int
	}{
		{
			name: "even length",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4}}}},
			want: []int{1, 4, 2, 3},
		},
		{
			name: "odd length",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4, Next: &ListNode{Val: 5}}}}},
			want: []int{1, 5, 2, 4, 3},
		},
		{
			name: "two nodes",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2}},
			want: []int{1, 2},
		},
		{
			name: "single node",
			head: &ListNode{Val: 1},
			want: []int{1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			ReorderList(tt.head)
			gotSlice := listToSlice(tt.head)
			if !slicesEqual(gotSlice, tt.want) {
				t.Errorf("ReorderList() = %v, want %v", gotSlice, tt.want)
			}
		})
	}
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

func ReorderList(head *ListNode) {
	if head == nil || head.Next == nil {
		return
	}

	// Find middle using slow/fast pointers
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}

	// Reverse second half
	var prev *ListNode
	curr := slow
	for curr != nil {
		next := curr.Next
		curr.Next = prev
		prev = curr
		curr = next
	}

	// Merge first half and reversed second half
	first := head
	second := prev
	for second.Next != nil { // second has fewer or equal nodes
		// Save next pointers
		firstNext := first.Next
		secondNext := second.Next

		// Interleave
		first.Next = second
		second.Next = firstNext

		// Move forward
		first = firstNext
		second = secondNext
	}
}`,
    hints: [
      'Use slow and fast pointers to find the middle of the list.',
      'Reverse the second half of the list.',
      'Merge the first half and reversed second half by interleaving nodes alternately.',
    ],
    requires: ['lc_506_reverse_linked_list'],
    relatedProblems: ['lc_512_split_circular_list'],
  },
  {
    id: 'lc_512_split_circular_list',
    title: 'Split Circular Linked List',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 512,
    acceptanceRate: 42,
    totalAttempts: 1654,
    tags: ['Linked List', 'Circular', 'Two Pointers'],
    description: `Given the head of a circular linked list, you need to split it into two circular lists. The split should divide the list into two parts as equal as possible (if there are odd nodes, the first list gets the extra node).

Return both circular lists as a slice [list1, list2].

**Example 1:**
\`\`\`
Input: head = [1,2,3] (circular: 1->2->3->1)
Output: [[1,2], [3]]
Explanation: Split into [1->2->1] and [3->3]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1,2,3,4] (circular: 1->2->3->4->1)
Output: [[1,2], [3,4]]
Explanation: Split into [1->2->1] and [3->4->3]
\`\`\`

**Constraints:**
- The number of nodes is in the range [1, 10^5]
- 0 <= Node.Val <= 10^5
- Input is a valid circular linked list`,
    code: `package main

func SplitCircularList(head *ListNode) []*ListNode {
	if head == nil {
		return []*ListNode{nil, nil}
	}

	if head.Next == head {
		// Single node: first list has the node, second is empty
		head.Next = nil
		return []*ListNode{head, nil}
	}

	// Find middle using slow/fast pointers
	slow, fast := head, head
	for fast.Next != head && fast.Next.Next != head {
		slow = slow.Next
		fast = fast.Next.Next
	}

	// Create second list head
	list2Head := slow.Next

	// Break first circle: slow.Next points back to head
	slow.Next = head

	// Find last node of second list by traversing from list2Head
	lastOfList2 := list2Head
	for lastOfList2.Next != head {
		lastOfList2 = lastOfList2.Next
	}
	lastOfList2.Next = list2Head

	return []*ListNode{head, list2Head}
}`,
    testCode: `package main

import "testing"

type ListNode struct {
	Val  int
	Next *ListNode
}


func TestSplitCircularList(t *testing.T) {
	tests := []struct {
		name        string
		values      []int
		wantList1   []int
		wantList2   []int
	}{
		{
			name:        "three nodes",
			values:      []int{1, 2, 3},
			wantList1:   []int{1, 2},
			wantList2:   []int{3},
		},
		{
			name:        "four nodes",
			values:      []int{1, 2, 3, 4},
			wantList1:   []int{1, 2},
			wantList2:   []int{3, 4},
		},
		{
			name:        "single node",
			values:      []int{1},
			wantList1:   []int{1},
			wantList2:   []int{},
		},
		{
			name:        "two nodes",
			values:      []int{1, 2},
			wantList1:   []int{1},
			wantList2:   []int{2},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			head := createCircularList(tt.values)
			result := SplitCircularList(head)

			list1Slice := circularListToSlice(result[0], len(tt.wantList1))
			var list2Slice []int
			if result[1] != nil {
				list2Slice = circularListToSlice(result[1], len(tt.wantList2))
			}

			if !slicesEqual(list1Slice, tt.wantList1) {
				t.Errorf("list1 = %v, want %v", list1Slice, tt.wantList1)
			}
			if !slicesEqual(list2Slice, tt.wantList2) {
				t.Errorf("list2 = %v, want %v", list2Slice, tt.wantList2)
			}
		})
	}
}

func createCircularList(values []int) *ListNode {
	if len(values) == 0 {
		return nil
	}
	head := &ListNode{Val: values[0]}
	curr := head
	for i := 1; i < len(values); i++ {
		curr.Next = &ListNode{Val: values[i]}
		curr = curr.Next
	}
	curr.Next = head // Make circular
	return head
}

func circularListToSlice(head *ListNode, count int) []int {
	var result []int
	if head == nil {
		return result
	}
	curr := head
	for i := 0; i < count; i++ {
		result = append(result, curr.Val)
		curr = curr.Next
	}
	return result
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

func SplitCircularList(head *ListNode) []*ListNode {
	if head == nil {
		return []*ListNode{nil, nil}
	}

	if head.Next == head {
		// Single node: first list has the node, second is empty
		head.Next = nil
		return []*ListNode{head, nil}
	}

	// Find middle using slow/fast pointers
	slow, fast := head, head
	for fast.Next != head && fast.Next.Next != head {
		slow = slow.Next
		fast = fast.Next.Next
	}

	// Create second list head
	list2Head := slow.Next

	// Break first circle: slow.Next points back to head
	slow.Next = head

	// Find last node of second list by traversing from list2Head
	lastOfList2 := list2Head
	for lastOfList2.Next != head {
		lastOfList2 = lastOfList2.Next
	}
	lastOfList2.Next = list2Head

	return []*ListNode{head, list2Head}
}`,
    hints: [
      'Use slow and fast pointers to find the middle of a circular list. Remember: fast.Next != head for the loop condition.',
      'To split, break the first circle at the middle and form two separate circles.',
      'The last node of the second list should point back to the second list head to maintain circularity.',
    ],
    requires: [],
    relatedProblems: ['lc_511_reorder_list'],
  },
  {
    id: 'lc_513_insertion_sort_list',
    title: 'Insertion Sort List',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 513,
    acceptanceRate: 50,
    totalAttempts: 1543,
    tags: ['Linked List', 'Sorting', 'Insertion Sort'],
    description: `Given the head of a singly linked list, sort the list using insertion sort, and return the sorted list's head.

The algorithm for insertion sort: Starting from the second node, compare each node with previous nodes and insert it at the correct position.

**Example 1:**
\`\`\`
Input: head = [4,2,1,3]
Output: [1,2,3,4]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [-1,5,3,4,0]
Output: [-1,0,3,4,5]
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [1, 5000]
- -5000 <= Node.Val <= 5000`,
    code: `package main

func InsertionSortList(head *ListNode) *ListNode {
	if head == nil || head.Next == nil {
		return head
	}

	// Create a dummy node to simplify insertion at the beginning
	dummy := &ListNode{Val: 0, Next: head}

	// Start from the second node
	curr := head.Next
	prev := head

	for curr != nil {
		// If current node is already in order, move forward
		if prev.Val <= curr.Val {
			prev = curr
			curr = curr.Next
			continue
		}

		// Find the correct position to insert curr
		pos := dummy
		for pos.Next.Val <= curr.Val {
			pos = pos.Next
		}

		// Insert curr after pos
		prev.Next = curr.Next
		curr.Next = pos.Next
		pos.Next = curr

		// Move to next node
		curr = prev.Next
	}

	return dummy.Next
}`,
    testCode: `package main

import "testing"

type ListNode struct {
	Val  int
	Next *ListNode
}


func TestInsertionSortList(t *testing.T) {
	tests := []struct {
		name string
		head *ListNode
		want []int
	}{
		{
			name: "unsorted",
			head: &ListNode{Val: 4, Next: &ListNode{Val: 2, Next: &ListNode{Val: 1, Next: &ListNode{Val: 3}}}},
			want: []int{1, 2, 3, 4},
		},
		{
			name: "with negatives",
			head: &ListNode{Val: -1, Next: &ListNode{Val: 5, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4, Next: &ListNode{Val: 0}}}}},
			want: []int{-1, 0, 3, 4, 5},
		},
		{
			name: "already sorted",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3}}},
			want: []int{1, 2, 3},
		},
		{
			name: "reverse sorted",
			head: &ListNode{Val: 3, Next: &ListNode{Val: 2, Next: &ListNode{Val: 1}}},
			want: []int{1, 2, 3},
		},
		{
			name: "single node",
			head: &ListNode{Val: 1},
			want: []int{1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := InsertionSortList(tt.head)
			gotSlice := listToSlice(got)
			if !slicesEqual(gotSlice, tt.want) {
				t.Errorf("InsertionSortList() = %v, want %v", gotSlice, tt.want)
			}
		})
	}
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

func InsertionSortList(head *ListNode) *ListNode {
	if head == nil || head.Next == nil {
		return head
	}

	// Create a dummy node to simplify insertion at the beginning
	dummy := &ListNode{Val: 0, Next: head}

	// Start from the second node
	curr := head.Next
	prev := head

	for curr != nil {
		// If current node is already in order, move forward
		if prev.Val <= curr.Val {
			prev = curr
			curr = curr.Next
			continue
		}

		// Find the correct position to insert curr
		pos := dummy
		for pos.Next.Val <= curr.Val {
			pos = pos.Next
		}

		// Insert curr after pos
		prev.Next = curr.Next
		curr.Next = pos.Next
		pos.Next = curr

		// Move to next node
		curr = prev.Next
	}

	return dummy.Next
}`,
    hints: [
      'Create a dummy node pointing to the head to simplify insertions at the beginning.',
      'Iterate through the unsorted portion of the list starting from the second node.',
      'For each node, traverse the sorted portion to find the correct insertion position.',
    ],
    requires: [],
    relatedProblems: ['lc_514_merge_sorted_lists'],
  },
  {
    id: 'lc_514_merge_sorted_lists',
    title: 'Merge Two Sorted Lists',
    category: 'Linked Lists',
    difficulty: 'easy',
    order: 514,
    acceptanceRate: 72,
    totalAttempts: 1987,
    tags: ['Linked List', 'Merge', 'Two Pointers'],
    description: `You are given the heads of two sorted linked lists list1 and list2.

Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the two lists.

Return the head of the merged sorted list.

**Example 1:**
\`\`\`
Input: list1 = [1,2,4], list2 = [1,3,4]
Output: [1,1,2,3,4,4]
\`\`\`

**Example 2:**
\`\`\`
Input: list1 = [], list2 = []
Output: []
\`\`\`

**Constraints:**
- The number of nodes in each list is in the range [0, 50]
- -100 <= Node.Val <= 100
- Both lists are sorted in non-decreasing order`,
    code: `package main

func MergeTwoLists(list1 *ListNode, list2 *ListNode) *ListNode {
	dummy := &ListNode{}
	curr := dummy

	// Traverse both lists
	for list1 != nil && list2 != nil {
		if list1.Val <= list2.Val {
			curr.Next = list1
			list1 = list1.Next
		} else {
			curr.Next = list2
			list2 = list2.Next
		}
		curr = curr.Next
	}

	// Attach remaining nodes
	if list1 != nil {
		curr.Next = list1
	} else {
		curr.Next = list2
	}

	return dummy.Next
}`,
    testCode: `package main

import "testing"

type ListNode struct {
	Val  int
	Next *ListNode
}


func TestMergeTwoLists(t *testing.T) {
	tests := []struct {
		name  string
		list1 *ListNode
		list2 *ListNode
		want  []int
	}{
		{
			name:  "both non-empty",
			list1: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 4}}},
			list2: &ListNode{Val: 1, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4}}},
			want:  []int{1, 1, 2, 3, 4, 4},
		},
		{
			name:  "one empty",
			list1: nil,
			list2: &ListNode{Val: 0},
			want:  []int{0},
		},
		{
			name:  "both empty",
			list1: nil,
			list2: nil,
			want:  []int{},
		},
		{
			name:  "single nodes",
			list1: &ListNode{Val: 2},
			list2: &ListNode{Val: 1},
			want:  []int{1, 2},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MergeTwoLists(tt.list1, tt.list2)
			gotSlice := listToSlice(got)
			if !slicesEqual(gotSlice, tt.want) {
				t.Errorf("MergeTwoLists() = %v, want %v", gotSlice, tt.want)
			}
		})
	}
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

func MergeTwoLists(list1 *ListNode, list2 *ListNode) *ListNode {
	dummy := &ListNode{}
	curr := dummy

	// Traverse both lists
	for list1 != nil && list2 != nil {
		if list1.Val <= list2.Val {
			curr.Next = list1
			list1 = list1.Next
		} else {
			curr.Next = list2
			list2 = list2.Next
		}
		curr = curr.Next
	}

	// Attach remaining nodes
	if list1 != nil {
		curr.Next = list1
	} else {
		curr.Next = list2
	}

	return dummy.Next
}`,
    hints: [
      'Create a dummy node to simplify handling the head of the merged list.',
      'Use two pointers to traverse both sorted lists. Compare nodes and append the smaller one to the result.',
      'After one list is exhausted, attach the remaining nodes from the other list.',
    ],
    requires: [],
    relatedProblems: ['lc_515_merge_k_sorted_lists'],
  },
  {
    id: 'lc_515_merge_k_sorted_lists',
    title: 'Merge K Sorted Lists',
    category: 'Linked Lists',
    difficulty: 'hard',
    order: 515,
    acceptanceRate: 42,
    totalAttempts: 2543,
    tags: ['Linked List', 'Merge', 'Heap', 'Divide and Conquer'],
    description: `You are given an array of k linked lists lists, each linked list is sorted in ascending order.

Merge all the linked lists into one sorted linked list and return it.

**Example 1:**
\`\`\`
Input: lists = [[1,4,5],[1,3,4],[2,6]]
Output: [1,1,2,3,4,4,5,6]
\`\`\`

**Example 2:**
\`\`\`
Input: lists = []
Output: []
\`\`\`

**Constraints:**
- k == lists.length
- 0 <= k <= 10^4
- 0 <= lists[i].length <= 500
- -10^4 <= Node.Val <= 10^4`,
    code: `package main

import "container/heap"

type minHeap []*ListNode

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i].Val < h[j].Val }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }

func (h *minHeap) Push(x interface{}) {
	*h = append(*h, x.(*ListNode))
}

func (h *minHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func MergeKLists(lists []*ListNode) *ListNode {
	h := &minHeap{}
	heap.Init(h)

	// Push head of each non-empty list
	for _, list := range lists {
		if list != nil {
			heap.Push(h, list)
		}
	}

	dummy := &ListNode{}
	curr := dummy

	// Repeatedly pop smallest and push its next
	for h.Len() > 0 {
		node := heap.Pop(h).(*ListNode)
		curr.Next = node
		curr = curr.Next

		if node.Next != nil {
			heap.Push(h, node.Next)
		}
	}

	return dummy.Next
}`,
    testCode: `package main

import "testing"

type ListNode struct {
	Val  int
	Next *ListNode
}


func TestMergeKLists(t *testing.T) {
	tests := []struct {
		name  string
		lists [][]*ListNode
		want  []int
	}{
		{
			name: "multiple lists",
			lists: [][]*ListNode{
				{&ListNode{Val: 1, Next: &ListNode{Val: 4, Next: &ListNode{Val: 5}}}},
				{&ListNode{Val: 1, Next: &ListNode{Val: 3, Next: &ListNode{Val: 4}}}},
				{&ListNode{Val: 2, Next: &ListNode{Val: 6}}},
			},
			want: []int{1, 1, 2, 3, 4, 4, 5, 6},
		},
		{
			name:  "empty input",
			lists: [][]*ListNode{},
			want:  []int{},
		},
		{
			name:  "single list",
			lists: [][]*ListNode{{&ListNode{Val: 1, Next: &ListNode{Val: 2}}}},
			want:  []int{1, 2},
		},
		{
			name:  "lists with empty nodes",
			lists: [][]*ListNode{{nil}, {&ListNode{Val: 1}}, {nil}},
			want:  []int{1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			// Create proper input from lists
			listsInput := make([]*ListNode, len(tt.lists))
			for i, list := range tt.lists {
				if len(list) > 0 {
					listsInput[i] = list[0]
				}
			}
			got := MergeKLists(listsInput)
			gotSlice := listToSlice(got)
			if !slicesEqual(gotSlice, tt.want) {
				t.Errorf("MergeKLists() = %v, want %v", gotSlice, tt.want)
			}
		})
	}
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

import "container/heap"

type minHeap []*ListNode

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i].Val < h[j].Val }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }

func (h *minHeap) Push(x interface{}) {
	*h = append(*h, x.(*ListNode))
}

func (h *minHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func MergeKLists(lists []*ListNode) *ListNode {
	h := &minHeap{}
	heap.Init(h)

	// Push head of each non-empty list
	for _, list := range lists {
		if list != nil {
			heap.Push(h, list)
		}
	}

	dummy := &ListNode{}
	curr := dummy

	// Repeatedly pop smallest and push its next
	for h.Len() > 0 {
		node := heap.Pop(h).(*ListNode)
		curr.Next = node
		curr = curr.Next

		if node.Next != nil {
			heap.Push(h, node.Next)
		}
	}

	return dummy.Next
}`,
    hints: [
      'Use a min heap (priority queue) to efficiently extract the smallest node across all lists.',
      'Push the head of each list into the heap. Then repeatedly pop the smallest and push its next node.',
      'Connect the popped nodes to form the merged result.',
    ],
    requires: ['lc_514_merge_sorted_lists'],
    relatedProblems: ['lc_513_insertion_sort_list'],
  },
  {
    id: 'lc_516_copy_random_pointer',
    title: 'Copy List with Random Pointer',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 516,
    acceptanceRate: 58,
    totalAttempts: 2187,
    tags: ['Linked List', 'Hash Map', 'Deep Copy'],
    description: `A linked list is given such that each node contains an additional random pointer in addition to the next pointer. The random pointer can point to any node in the list, or null.

Return a deep copy of the list.

The Linked List is represented in the input/output as a list of n nodes. Each node is represented as a pair of [val, random_index] where:
- val: an integer representing Node.val
- random_index: the index of the node (0-indexed) that the random pointer points to, or null if it does not point to any node.

**Example 1:**
\`\`\`
Input: head = [[7,null],[13,0],[11,4],[10,2],[1,0]]
Output: [[7,null],[13,0],[11,4],[10,2],[1,0]]
\`\`\`

**Constraints:**
- 0 <= n <= 1000
- -10000 <= Node.val <= 10000`,
    code: `package main

func CopyRandomList(head *Node) *Node {
	if head == nil {
		return nil
	}

	// Map old nodes to new nodes
	mapping := make(map[*Node]*Node)

	// First pass: create all nodes
	curr := head
	for curr != nil {
		mapping[curr] = &Node{Val: curr.Val}
		curr = curr.Next
	}

	// Second pass: set Next and Random pointers
	curr = head
	for curr != nil {
		if curr.Next != nil {
			mapping[curr].Next = mapping[curr.Next]
		}
		if curr.Random != nil {
			mapping[curr].Random = mapping[curr.Random]
		}
		curr = curr.Next
	}

	return mapping[head]
}`,
    testCode: `package main

import "testing"

type Node struct {
	Val    int
	Next   *Node
	Random *Node
}

func TestCopyRandomList(t *testing.T) {
	tests := []struct {
		name string
		vals []int
		rnd  []int // random indices, -1 for null
		want bool  // just check deep copy, not values
	}{
		{
			name: "with random pointers",
			vals: []int{7, 13, 11, 10, 1},
			rnd:  []int{-1, 0, 4, 2, 0},
			want: true,
		},
		{
			name: "single node",
			vals: []int{1},
			rnd:  []int{-1},
			want: true,
		},
		{
			name: "null list",
			vals: []int{},
			rnd:  []int{},
			want: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			head := createListWithRandom(tt.vals, tt.rnd)
			got := CopyRandomList(head)

			// Verify deep copy (different nodes)
			if head != nil && got != nil {
				if head == got {
					t.Errorf("CopyRandomList: returned same node, not a copy")
				}
				// Verify structure is preserved
				curr := head
				currCopy := got
				for curr != nil {
					if curr.Val != currCopy.Val {
						t.Errorf("value mismatch: %d != %d", curr.Val, currCopy.Val)
					}
					curr = curr.Next
					currCopy = currCopy.Next
				}
			}
		})
	}
}

func createListWithRandom(vals []int, rnd []int) *Node {
	if len(vals) == 0 {
		return nil
	}
	nodes := make([]*Node, len(vals))
	for i, val := range vals {
		nodes[i] = &Node{Val: val}
	}
	for i := 0; i < len(nodes)-1; i++ {
		nodes[i].Next = nodes[i+1]
	}
	for i, r := range rnd {
		if r >= 0 {
			nodes[i].Random = nodes[r]
		}
	}
	return nodes[0]
}`,
    solution: `package main

func CopyRandomList(head *Node) *Node {
	if head == nil {
		return nil
	}

	// Map old nodes to new nodes
	mapping := make(map[*Node]*Node)

	// First pass: create all nodes
	curr := head
	for curr != nil {
		mapping[curr] = &Node{Val: curr.Val}
		curr = curr.Next
	}

	// Second pass: set Next and Random pointers
	curr = head
	for curr != nil {
		if curr.Next != nil {
			mapping[curr].Next = mapping[curr.Next]
		}
		if curr.Random != nil {
			mapping[curr].Random = mapping[curr.Random]
		}
		curr = curr.Next
	}

	return mapping[head]
}`,
    hints: [
      'Use a hash map to maintain a mapping from original nodes to copied nodes.',
      'First pass: iterate through the list and create new nodes for each, storing the mapping.',
      'Second pass: iterate again and set the Next and Random pointers using the mapping.',
    ],
    requires: [],
    relatedProblems: ['lc_517_lru_cache'],
  },
  {
    id: 'lc_517_lru_cache',
    title: 'LRU Cache',
    category: 'Linked Lists',
    difficulty: 'hard',
    order: 517,
    acceptanceRate: 36,
    totalAttempts: 3421,
    tags: ['Linked List', 'Hash Map', 'Cache', 'Double-Ended'],
    description: `Design a data structure that follows the constraints of a Least Recently Used (LRU) Cache.

Implement the LRUCache class:
- \`LRUCache(capacity)\`: Initialize the LRU cache with positive size capacity.
- \`Get(key)\`: Return the value of the key if the key exists, otherwise return -1. This operation updates the usage.
- \`Put(key, value)\`: Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity, evict the least recently used key.

Both operations must run in O(1) average time complexity.

**Constraints:**
- 1 <= capacity <= 5000
- 0 <= key, value <= 10^9
- At most 2 * 10^4 calls to get and put.`,
    code: `package main

type Node struct {
	Key  int
	Val  int
	Prev *Node
	Next *Node
}

type LRUCache struct {
	capacity int
	cache    map[int]*Node
	head     *Node // Most recently used
	tail     *Node // Least recently used
}

func NewLRUCache(capacity int) *LRUCache {
	c := &LRUCache{
		capacity: capacity,
		cache:    make(map[int]*Node),
	}
	// Dummy nodes
	c.head = &Node{}
	c.tail = &Node{}
	c.head.Next = c.tail
	c.tail.Prev = c.head
	return c
}

func (c *LRUCache) Get(key int) int {
	if node, exists := c.cache[key]; exists {
		c.moveToFront(node)
		return node.Val
	}
	return -1
}

func (c *LRUCache) Put(key int, value int) {
	if node, exists := c.cache[key]; exists {
		node.Val = value
		c.moveToFront(node)
		return
	}

	// New key
	node := &Node{Key: key, Val: value}
	c.cache[key] = node
	c.addToFront(node)

	// Evict if over capacity
	if len(c.cache) > c.capacity {
		lru := c.tail.Prev
		c.removeNode(lru)
		delete(c.cache, lru.Key)
	}
}

func (c *LRUCache) moveToFront(node *Node) {
	c.removeNode(node)
	c.addToFront(node)
}

func (c *LRUCache) addToFront(node *Node) {
	node.Next = c.head.Next
	node.Prev = c.head
	c.head.Next.Prev = node
	c.head.Next = node
}

func (c *LRUCache) removeNode(node *Node) {
	node.Prev.Next = node.Next
	node.Next.Prev = node.Prev
}`,
    testCode: `package main

import "testing"

func TestLRUCache(t *testing.T) {
	cache := NewLRUCache(2)

	tests := []struct {
		name     string
		operation string
		key      int
		value    int
		want     int
	}{
		{"put 1", "put", 1, 1, 0},
		{"put 2", "put", 2, 2, 0},
		{"get 1", "get", 1, 0, 1},
		{"put 3", "put", 3, 3, 0},
		{"get 2", "get", 2, 0, -1},
		{"put 4", "put", 4, 4, 0},
		{"get 1", "get", 1, 0, -1},
		{"get 3", "get", 3, 0, 3},
		{"get 4", "get", 4, 0, 4},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			var result int
			switch tt.operation {
			case "put":
				cache.Put(tt.key, tt.value)
				result = 0
			case "get":
				result = cache.Get(tt.key)
			}
			if tt.operation == "get" && result != tt.want {
				t.Errorf("%s: got %d, want %d", tt.name, result, tt.want)
			}
		})
	}
}`,
    solution: `package main

type Node struct {
	Key  int
	Val  int
	Prev *Node
	Next *Node
}

type LRUCache struct {
	capacity int
	cache    map[int]*Node
	head     *Node // Most recently used
	tail     *Node // Least recently used
}

func NewLRUCache(capacity int) *LRUCache {
	c := &LRUCache{
		capacity: capacity,
		cache:    make(map[int]*Node),
	}
	// Dummy nodes
	c.head = &Node{}
	c.tail = &Node{}
	c.head.Next = c.tail
	c.tail.Prev = c.head
	return c
}

func (c *LRUCache) Get(key int) int {
	if node, exists := c.cache[key]; exists {
		c.moveToFront(node)
		return node.Val
	}
	return -1
}

func (c *LRUCache) Put(key int, value int) {
	if node, exists := c.cache[key]; exists {
		node.Val = value
		c.moveToFront(node)
		return
	}

	// New key
	node := &Node{Key: key, Val: value}
	c.cache[key] = node
	c.addToFront(node)

	// Evict if over capacity
	if len(c.cache) > c.capacity {
		lru := c.tail.Prev
		c.removeNode(lru)
		delete(c.cache, lru.Key)
	}
}

func (c *LRUCache) moveToFront(node *Node) {
	c.removeNode(node)
	c.addToFront(node)
}

func (c *LRUCache) addToFront(node *Node) {
	node.Next = c.head.Next
	node.Prev = c.head
	c.head.Next.Prev = node
	c.head.Next = node
}

func (c *LRUCache) removeNode(node *Node) {
	node.Prev.Next = node.Next
	node.Next.Prev = node.Prev
}`,
    hints: [
      'Combine a hash map for O(1) lookups with a doubly-linked list for O(1) eviction.',
      'Most recently used nodes go at the head, least recently used at the tail.',
      'On Get, find the node and move it to the head. On Put, add to head and evict tail if needed.',
    ],
    requires: [],
    relatedProblems: ['lc_518_lfu_cache'],
  },
  {
    id: 'lc_518_lfu_cache',
    title: 'LFU Cache',
    category: 'Linked Lists',
    difficulty: 'hard',
    order: 518,
    acceptanceRate: 32,
    totalAttempts: 1654,
    tags: ['Linked List', 'Hash Map', 'Cache', 'Frequency'],
    description: `Design and implement a data structure for Least Frequently Used (LFU) Cache.

Implement the LFUCache class:
- \`LFUCache(capacity)\`: Initialize an LFU cache with positive size capacity.
- \`Get(key)\`: Get the value of key if the key exists in the cache, otherwise return -1.
- \`Put(key, value)\`: Set or insert the value if the key is not already present. When the cache reaches its capacity, it should invalidate and remove the least frequently used key before inserting a new item.

For this problem, when there is a tie (two or more keys that have the same frequency), the least recently used key would be evicted.

Both operations must run in O(1) average time complexity.

**Constraints:**
- 0 <= capacity <= 10^4
- 0 <= key, value <= 10^9
- At most 2 * 10^5 calls to get and put.`,
    code: `package main

type Node struct {
	Key      int
	Val      int
	Freq     int
	Prev     *Node
	Next     *Node
}

type LFUCache struct {
	capacity int
	minFreq  int
	cache    map[int]*Node           // key -> node
	freqList map[int]*Node           // freq -> doubly-linked list head
}

func NewLFUCache(capacity int) *LFUCache {
	return &LFUCache{
		capacity: capacity,
		minFreq:  0,
		cache:    make(map[int]*Node),
		freqList: make(map[int]*Node),
	}
}

func (c *LFUCache) Get(key int) int {
	node, exists := c.cache[key]
	if !exists {
		return -1
	}
	c.incrementFreq(node)
	return node.Val
}

func (c *LFUCache) Put(key int, value int) {
	if c.capacity <= 0 {
		return
	}

	if node, exists := c.cache[key]; exists {
		node.Val = value
		c.incrementFreq(node)
		return
	}

	// New key
	if len(c.cache) >= c.capacity {
		c.evict()
	}

	node := &Node{Key: key, Val: value, Freq: 1}
	c.cache[key] = node
	c.addToFreqList(1, node)
	c.minFreq = 1
}

func (c *LFUCache) incrementFreq(node *Node) {
	oldFreq := node.Freq
	c.removeFromFreqList(oldFreq, node)

	node.Freq++
	newFreq := node.Freq
	c.addToFreqList(newFreq, node)

	if c.freqList[oldFreq] == nil {
		if oldFreq == c.minFreq {
			c.minFreq = newFreq
		}
	}
}

func (c *LFUCache) addToFreqList(freq int, node *Node) {
	if c.freqList[freq] == nil {
		head := &Node{}
		tail := &Node{}
		head.Next = tail
		tail.Prev = head
		head.Prev = tail
		tail.Next = head
		c.freqList[freq] = head
	}

	head := c.freqList[freq]
	node.Next = head.Next
	node.Prev = head
	head.Next.Prev = node
	head.Next = node
}

func (c *LFUCache) removeFromFreqList(freq int, node *Node) {
	node.Prev.Next = node.Next
	node.Next.Prev = node.Prev
	// Clean up empty frequency list
	head := c.freqList[freq]
	if head.Next == head.Prev {
		delete(c.freqList, freq)
	}
}

func (c *LFUCache) evict() {
	head := c.freqList[c.minFreq]
	if head == nil {
		return
	}
	// LRU is the last data node: head.Prev points to tail, tail.Prev is the last data node
	lru := head.Prev.Prev
	if lru != head {
		c.removeFromFreqList(c.minFreq, lru)
		delete(c.cache, lru.Key)
	}
}`,
    testCode: `package main

import "testing"

func TestLFUCache(t *testing.T) {
	cache := NewLFUCache(2)

	tests := []struct {
		name     string
		operation string
		key      int
		value    int
		want     int
	}{
		{"put 1", "put", 1, 1, 0},
		{"put 2", "put", 2, 2, 0},
		{"get 1", "get", 1, 0, 1},
		{"put 3", "put", 3, 3, 0},
		{"get 2", "get", 2, 0, -1},
		{"get 3", "get", 3, 0, 3},
		{"put 4", "put", 4, 4, 0},
		{"get 1", "get", 1, 0, -1},
		{"get 3", "get", 3, 0, 3},
		{"get 4", "get", 4, 0, 4},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			var result int
			switch tt.operation {
			case "put":
				cache.Put(tt.key, tt.value)
				result = 0
			case "get":
				result = cache.Get(tt.key)
			}
			if tt.operation == "get" && result != tt.want {
				t.Errorf("%s: got %d, want %d", tt.name, result, tt.want)
			}
		})
	}
}`,
    solution: `package main

type Node struct {
	Key      int
	Val      int
	Freq     int
	Prev     *Node
	Next     *Node
}

type LFUCache struct {
	capacity int
	minFreq  int
	cache    map[int]*Node           // key -> node
	freqList map[int]*Node           // freq -> doubly-linked list head
}

func NewLFUCache(capacity int) *LFUCache {
	return &LFUCache{
		capacity: capacity,
		minFreq:  0,
		cache:    make(map[int]*Node),
		freqList: make(map[int]*Node),
	}
}

func (c *LFUCache) Get(key int) int {
	node, exists := c.cache[key]
	if !exists {
		return -1
	}
	c.incrementFreq(node)
	return node.Val
}

func (c *LFUCache) Put(key int, value int) {
	if c.capacity <= 0 {
		return
	}

	if node, exists := c.cache[key]; exists {
		node.Val = value
		c.incrementFreq(node)
		return
	}

	// New key
	if len(c.cache) >= c.capacity {
		c.evict()
	}

	node := &Node{Key: key, Val: value, Freq: 1}
	c.cache[key] = node
	c.addToFreqList(1, node)
	c.minFreq = 1
}

func (c *LFUCache) incrementFreq(node *Node) {
	oldFreq := node.Freq
	c.removeFromFreqList(oldFreq, node)

	node.Freq++
	newFreq := node.Freq
	c.addToFreqList(newFreq, node)

	if c.freqList[oldFreq] == nil {
		if oldFreq == c.minFreq {
			c.minFreq = newFreq
		}
	}
}

func (c *LFUCache) addToFreqList(freq int, node *Node) {
	if c.freqList[freq] == nil {
		head := &Node{}
		tail := &Node{}
		head.Next = tail
		tail.Prev = head
		head.Prev = tail
		tail.Next = head
		c.freqList[freq] = head
	}

	head := c.freqList[freq]
	node.Next = head.Next
	node.Prev = head
	head.Next.Prev = node
	head.Next = node
}

func (c *LFUCache) removeFromFreqList(freq int, node *Node) {
	node.Prev.Next = node.Next
	node.Next.Prev = node.Prev
	// Clean up empty frequency list
	head := c.freqList[freq]
	if head.Next == head.Prev {
		delete(c.freqList, freq)
	}
}

func (c *LFUCache) evict() {
	head := c.freqList[c.minFreq]
	if head == nil {
		return
	}
	// LRU is the last data node: head.Prev points to tail, tail.Prev is the last data node
	lru := head.Prev.Prev
	if lru != head {
		c.removeFromFreqList(c.minFreq, lru)
		delete(c.cache, lru.Key)
	}
}`,
    hints: [
      'Maintain a frequency map where each frequency has a doubly-linked list of nodes at that frequency.',
      'Track the minimum frequency. When evicting, remove the least recently used node at minimum frequency.',
      'On Get/Put, increment frequency and move the node to the next frequency list.',
    ],
    requires: ['lc_517_lru_cache'],
    relatedProblems: ['lc_517_lru_cache'],
  },
  {
    id: 'lc_519_palindrome_list',
    title: 'Palindrome Linked List',
    category: 'Linked Lists',
    difficulty: 'easy',
    order: 519,
    acceptanceRate: 62,
    totalAttempts: 1876,
    tags: ['Linked List', 'Two Pointers', 'Palindrome'],
    description: `Given the head of a singly linked list, return true if it is a palindrome or false otherwise.

A palindrome is a sequence that reads the same forwards and backwards.

**Example 1:**
\`\`\`
Input: head = [1,2,2,1]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1,2]
Output: false
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [1, 10^5]
- 0 <= Node.Val <= 9

**Follow-up:** Can you do it in O(n) time and O(1) space (ignoring the output)?`,
    code: `package main

func IsPalindrome(head *ListNode) bool {
	if head == nil || head.Next == nil {
		return true
	}

	// Find middle using slow/fast pointers
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}

	// Reverse second half
	var prev *ListNode
	curr := slow
	for curr != nil {
		next := curr.Next
		curr.Next = prev
		prev = curr
		curr = next
	}

	// Compare first half and reversed second half
	left, right := head, prev
	for right != nil { // right has fewer or equal nodes
		if left.Val != right.Val {
			return false
		}
		left = left.Next
		right = right.Next
	}

	return true
}`,
    testCode: `package main

import "testing"

type ListNode struct {
	Val  int
	Next *ListNode
}


func TestIsPalindrome(t *testing.T) {
	tests := []struct {
		name string
		head *ListNode
		want bool
	}{
		{
			name: "palindrome even length",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 2, Next: &ListNode{Val: 1}}}},
			want: true,
		},
		{
			name: "palindrome odd length",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3, Next: &ListNode{Val: 2, Next: &ListNode{Val: 1}}}}},
			want: true,
		},
		{
			name: "not palindrome",
			head: &ListNode{Val: 1, Next: &ListNode{Val: 2}},
			want: false,
		},
		{
			name: "single node",
			head: &ListNode{Val: 1},
			want: true,
		},
		{
			name: "all same values",
			head: &ListNode{Val: 5, Next: &ListNode{Val: 5, Next: &ListNode{Val: 5}}},
			want: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := IsPalindrome(tt.head)
			if got != tt.want {
				t.Errorf("IsPalindrome() = %v, want %v", got, tt.want)
			}
		})
	}
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

func IsPalindrome(head *ListNode) bool {
	if head == nil || head.Next == nil {
		return true
	}

	// Find middle using slow/fast pointers
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}

	// Reverse second half
	var prev *ListNode
	curr := slow
	for curr != nil {
		next := curr.Next
		curr.Next = prev
		prev = curr
		curr = next
	}

	// Compare first half and reversed second half
	left, right := head, prev
	for right != nil { // right has fewer or equal nodes
		if left.Val != right.Val {
			return false
		}
		left = left.Next
		right = right.Next
	}

	return true
}`,
    hints: [
      'Use slow and fast pointers to find the middle of the list.',
      'Reverse the second half of the list.',
      'Compare the first half and reversed second half node by node.',
    ],
    requires: ['lc_506_reverse_linked_list'],
    relatedProblems: ['lc_511_reorder_list'],
  },
  {
    id: 'lc_520_detect_cycle',
    title: 'Linked List Cycle Detection',
    category: 'Linked Lists',
    difficulty: 'easy',
    order: 520,
    acceptanceRate: 65,
    totalAttempts: 2145,
    tags: ['Linked List', 'Two Pointers', 'Floyd Cycle'],
    description: `Given head, the head of a linked list, determine if the linked list has a cycle in it.

There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer.

Return true if there is a cycle in the linked list. Otherwise, return false.

**Example 1:**
\`\`\`
Input: head = [3,2,0,-4], pos = 1 (cycle at index 1)
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1,2], pos = -1 (no cycle)
Output: false
\`\`\`

**Constraints:**
- The number of the nodes in the list is in the range [0, 10^4]
- -10^5 <= Node.Val <= 10^5
- pos is -1 or a valid index in the linked-list.

**Follow-up:** Can you solve it using O(1) space (not counting the input/output)?`,
    code: `package main

func HasCycle(head *ListNode) bool {
	if head == nil || head.Next == nil {
		return false
	}

	// Floyd's cycle detection: fast and slow pointers
	slow := head
	fast := head.Next

	for slow != nil && fast != nil && fast.Next != nil {
		if slow == fast {
			return true
		}
		slow = slow.Next
		fast = fast.Next.Next
	}

	return false
}`,
    testCode: `package main

import "testing"

type ListNode struct {
	Val  int
	Next *ListNode
}


func TestHasCycle(t *testing.T) {
	tests := []struct {
		name  string
		vals  []int
		cycle int // -1 for no cycle, or index where cycle points back
		want  bool
	}{
		{
			name:  "cycle at index 1",
			vals:  []int{3, 2, 0, -4},
			cycle: 1,
			want:  true,
		},
		{
			name:  "no cycle",
			vals:  []int{1, 2},
			cycle: -1,
			want:  false,
		},
		{
			name:  "single node no cycle",
			vals:  []int{1},
			cycle: -1,
			want:  false,
		},
		{
			name:  "cycle to self",
			vals:  []int{1},
			cycle: 0,
			want:  true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			head := createListWithCycle(tt.vals, tt.cycle)
			got := HasCycle(head)
			if got != tt.want {
				t.Errorf("HasCycle() = %v, want %v", got, tt.want)
			}
		})
	}
}

func createListWithCycle(vals []int, cycle int) *ListNode {
	if len(vals) == 0 {
		return nil
	}
	head := &ListNode{Val: vals[0]}
	nodes := []*ListNode{head}
	curr := head
	for i := 1; i < len(vals); i++ {
		node := &ListNode{Val: vals[i]}
		curr.Next = node
		nodes = append(nodes, node)
		curr = node
	}
	if cycle >= 0 {
		curr.Next = nodes[cycle]
	}
	return head
}

func listToSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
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

func HasCycle(head *ListNode) bool {
	if head == nil || head.Next == nil {
		return false
	}

	// Floyd's cycle detection: fast and slow pointers
	slow := head
	fast := head.Next

	for slow != nil && fast != nil && fast.Next != nil {
		if slow == fast {
			return true
		}
		slow = slow.Next
		fast = fast.Next.Next
	}

	return false
}`,
    hints: [
      'Use the Floyd cycle detection algorithm with two pointers: slow (moves 1 step) and fast (moves 2 steps).',
      'If there is a cycle, the fast pointer will eventually catch up to the slow pointer.',
      'If fast or fast.Next becomes nil, there is no cycle.',
    ],
    requires: [],
    relatedProblems: ['lc_506_reverse_linked_list'],
  },
]
