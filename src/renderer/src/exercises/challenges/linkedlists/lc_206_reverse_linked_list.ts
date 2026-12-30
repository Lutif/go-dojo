import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_206_reverse_linked_list',
  title: 'Reverse Linked List',
  category: 'Patterns',
  subcategory: 'Linked Lists',
  difficulty: 'easy',
  order: 17,
  description: `Given the \`head\` of a singly linked list, reverse the list, and return the reversed list.`,
  code: `package main

type ListNode struct {
	Val  int
	Next *ListNode
}

func ReverseList(head *ListNode) *ListNode {
	// TODO: Reverse the linked list
	return nil
}
`,
  testCode: `package main
import "testing"

func TestReverseList(t *testing.T) {
	// Create list: 1->2->3->nil
	l1 := &ListNode{Val: 1, Next: &ListNode{Val: 2, Next: &ListNode{Val: 3}}}
	result := ReverseList(l1)

	// Should be: 3->2->1->nil
	expected := []int{3, 2, 1}
	curr := result
	for i, v := range expected {
		if curr == nil || curr.Val != v {
			t.Errorf("Position %d: got nil or %v, want %d", i, curr, v)
		}
		curr = curr.Next
	}
}
`,
  solution: `package main

func ReverseList(head *ListNode) *ListNode {
	var prev *ListNode
	curr := head
	for curr != nil {
		next := curr.Next
		curr.Next = prev
		prev = curr
		curr = next
	}
	return prev
}
`,
  hints: [
    'Use three pointers: prev, curr, next.',
    'Save next before reversing the link.',
    'Iterative approach is cleaner than recursive for this problem.',
  ],
}

export default exercise
