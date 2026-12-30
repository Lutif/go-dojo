import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_153_find_minimum',
  title: 'Find Minimum in Rotated Sorted Array',
  category: 'Patterns',
  subcategory: 'Binary Search',
  difficulty: 'intermediate',
  order: 13,
  description: `Find minimum in rotated sorted array. Each element appears once.`,
  code: `package main

func FindMin(nums []int) int {
	// TODO: binary search accounting for rotation
	return 0
}
`,
  testCode: `package main

import "testing"

func TestFindMin(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{3, 4, 5, 1, 2}, 1},
		{[]int{2, 1}, 1},
		{[]int{1}, 1},
	}
	for _, tt := range tests {
		got := FindMin(tt.nums)
		if got != tt.want {
			t.Errorf("got %d, want %d", got, tt.want)
		}
	}
}
`,
  solution: `package main

func FindMin(nums []int) int {
	left, right := 0, len(nums)-1
	for left < right {
		mid := left + (right-left)/2
		if nums[mid] > nums[right] {
			left = mid + 1
		} else {
			right = mid
		}
	}
	return nums[left]
}
`,
  hints: [
    'Use binary search.',
    'Compare middle with right to determine which half has minimum.',
  ],
}

export default exercise
