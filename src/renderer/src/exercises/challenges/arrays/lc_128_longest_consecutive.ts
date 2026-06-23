import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_128_longest_consecutive',
  title: 'Longest Consecutive Sequence',
  category: 'Patterns',
  subcategory: 'Arrays',
  difficulty: 'medium',
  order: 16,
  description: `Given an unsorted array of integers \`nums\`, return the length of the longest consecutive elements sequence.

You must write an algorithm that runs in O(n) time.`,
  code: `package main

func LongestConsecutive(nums []int) int {
	// TODO: Return length of longest consecutive sequence
	return 0
}
`,
  testCode: `package main
import "testing"
func TestLongestConsecutive(t *testing.T) {
	tests := []struct{ nums []int; want int }{
		{[]int{100,4,200,1,3,2}, 4},
		{[]int{0,3,7,2,5,8,4,6,0,1}, 9},
		{[]int{}, 0},
	}
	for _, tt := range tests {
		got := LongestConsecutive(tt.nums)
		if got != tt.want {
			t.Errorf("got %d, want %d", got, tt.want)
		}
	}
}
`,
  solution: `package main
func LongestConsecutive(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	m := make(map[int]bool)
	for _, n := range nums {
		m[n] = true
	}
	maxLen := 0
	for n := range m {
		if !m[n-1] {
			curr := n
			len := 1
			for m[curr+1] {
				curr++
				len++
			}
			if len > maxLen {
				maxLen = len
			}
		}
	}
	return maxLen
}
`,
  hints: [
    'Use a hash set to store all numbers for O(1) lookup.',
    'Only start counting from sequence start (num-1 not in set).',
    'This gives O(n) time since each number is visited once.',
  ],
}

export default exercise
