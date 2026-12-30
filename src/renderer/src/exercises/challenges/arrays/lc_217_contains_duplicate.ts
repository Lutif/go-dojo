import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_217_contains_duplicate',
  title: 'Contains Duplicate',
  category: 'Patterns',
  subcategory: 'Arrays',
  difficulty: 'easy',
  order: 15,
  description: `Given an integer array \`nums\`, return \`true\` if any value appears at least twice in the array, and return \`false\` if every element is distinct.`,
  code: `package main

func ContainsDuplicate(nums []int) bool {
	// TODO: Return true if any duplicate exists
	return false
}
`,
  testCode: `package main
import "testing"
func TestContainsDuplicate(t *testing.T) {
	tests := []struct{ nums []int; want bool }{
		{[]int{1,2,3,1}, true},
		{[]int{1,2,3,4}, false},
		{[]int{99,99}, true},
	}
	for _, tt := range tests {
		got := ContainsDuplicate(tt.nums)
		if got != tt.want {
			t.Errorf("got %v, want %v", got, tt.want)
		}
	}
}
`,
  solution: `package main
func ContainsDuplicate(nums []int) bool {
	m := make(map[int]bool)
	for _, n := range nums {
		if m[n] {
			return true
		}
		m[n] = true
	}
	return false
}
`,
  hints: [
    'Use a hash map to track seen values.',
    'Return true as soon as you find a duplicate.',
  ],
}

export default exercise
