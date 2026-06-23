import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_141_linked_list_cycle',
  title: 'Linked List Cycle',
  category: 'Patterns',
  subcategory: 'Linked Lists',
  difficulty: 'easy',
  order: 18,
  description: `Given \`head\`, the head of a linked list, determine if the linked list has a cycle in it.

There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the \`next\` pointer.

Return \`true\` if there is a cycle in the linked list. Otherwise, return \`false\`.`,
  code: `package main

type ListNode struct {
	Val  int
	Next *ListNode
}

func HasCycle(head *ListNode) bool {
	// TODO: Detect if linked list has cycle
	return false
}
`,
  testCode: `package main
import "testing"

func TestHasCycle(t *testing.T) {
	// Create cycle: 3->2->0->-4->2 (node at index 1)
	n1 := &ListNode{Val: 3}
	n2 := &ListNode{Val: 2}
	n3 := &ListNode{Val: 0}
	n4 := &ListNode{Val: -4}
	n1.Next = n2
	n2.Next = n3
	n3.Next = n4
	n4.Next = n2 // cycle

	if !HasCycle(n1) {
		t.Errorf("got false, want true for cycle list")
	}

	// No cycle
	a := &ListNode{Val: 1}
	b := &ListNode{Val: 2}
	a.Next = b

	if HasCycle(a) {
		t.Errorf("got true, want false for non-cycle list")
	}
}
`,
  solution: `package main

func HasCycle(head *ListNode) bool {
	if head == nil || head.Next == nil {
		return false
	}
	slow := head
	fast := head.Next
	for fast != nil && fast.Next != nil {
		if slow == fast {
			return true
		}
		slow = slow.Next
		fast = fast.Next.Next
	}
	return false
}
`,
  hints: [
    'Use Floyd\'s cycle detection (tortoise and hare).',
    'Move slow pointer 1 step, fast pointer 2 steps.',
    'If they meet, there is a cycle.',
  ],
}

export default exercise
