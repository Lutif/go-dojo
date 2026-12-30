import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_704_binary_search',
  title: 'Binary Search',
  category: 'Patterns',
  subcategory: 'Binary Search',
  difficulty: 'easy',
  order: 20,
  description: `Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`. If \`target\` exists, return its index. Otherwise, return \`-1\`.

You must write an algorithm with O(log n) runtime complexity.`,
  code: `package main

func Search(nums []int, target int) int {
	// TODO: Binary search for target, return index or -1
	return -1
}
`,
  testCode: `package main
import "testing"

func TestSearch(t *testing.T) {
	tests := []struct{ nums []int; target int; want int }{
		{[]int{-1,0,3,5,9,12}, 9, 4},
		{[]int{-1,0,3,5,9,12}, 13, -1},
		{[]int{5}, 5, 0},
	}
	for _, tt := range tests {
		got := Search(tt.nums, tt.target)
		if got != tt.want {
			t.Errorf("Search(%v, %d): got %d, want %d", tt.nums, tt.target, got, tt.want)
		}
	}
}
`,
  solution: `package main

func Search(nums []int, target int) int {
	left, right := 0, len(nums)-1
	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			return mid
		} else if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return -1
}
`,
  hints: [
    'Use two pointers: left and right boundaries.',
    'Calculate mid to avoid integer overflow.',
    'Compare mid value with target to narrow search range.',
  ],
}

export default exercise
