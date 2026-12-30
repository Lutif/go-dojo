import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_015_three_sum',
  title: '3Sum',
  category: 'Patterns',
  subcategory: 'Two Pointer',
  difficulty: 'intermediate',
  order: 11,
  description: `Find all unique triplets that sum to zero.

**Example:**
\`\`\`
nums = [-1,0,1,2,-1,-4]
Output: [[-1,-1,2],[-1,0,1]]
\`\`\`

**Your task:** Write ThreeSum to return all unique triplets.`,
  code: `package main

func ThreeSum(nums []int) [][]int {
	// TODO: sort array, use two pointers for pairs
	return [][]int{}
}
`,
  testCode: `package main

import "testing"

func TestThreeSum(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{"basic", []int{-1, 0, 1, 2, -1, -4}, 2},
		{"empty", []int{}, 0},
		{"single", []int{0}, 0},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ThreeSum(tt.nums)
			if len(got) != tt.want {
				t.Errorf("got %d triplets, want %d", len(got), tt.want)
			}
		})
	}
}
`,
  solution: `package main

import "sort"

func ThreeSum(nums []int) [][]int {
	sort.Ints(nums)
	var result [][]int
	n := len(nums)

	for i := 0; i < n-2; i++ {
		if i > 0 && nums[i] == nums[i-1] {
			continue
		}
		if nums[i] > 0 {
			break
		}

		left, right := i+1, n-1
		for left < right {
			sum := nums[i] + nums[left] + nums[right]
			if sum == 0 {
				result = append(result, []int{nums[i], nums[left], nums[right]})
				for left < right && nums[left] == nums[left+1] {
					left++
				}
				for left < right && nums[right] == nums[right-1] {
					right--
				}
				left++
				right--
			} else if sum < 0 {
				left++
			} else {
				right--
			}
		}
	}
	return result
}
`,
  hints: [
    'Sort the array first.',
    'Fix one element and use two pointers for the other two.',
    'Skip duplicates to avoid duplicate triplets.',
  ],
}

export default exercise
