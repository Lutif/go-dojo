import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_001_two_sum',
  title: 'Two Sum',
  category: 'Patterns',
  subcategory: 'Hash Map',
  difficulty: 'beginner',
  order: 1,
  description: `Given an array of integers and a target sum, find two distinct indices where the numbers add up to the target.

**The Challenge:** You need an efficient way to find pairs. A naive approach checks every pair O(n²). But if you remember what you've seen, you can do it in one pass.

The key insight: as you iterate through the array, ask "what number would I need to hit my target?" Then check if you've already seen that number. A hash map lets you answer that question instantly.

**Example:**
\`\`\`
nums = [2, 7, 11, 15], target = 9
Output: [0, 1] (because nums[0] + nums[1] = 2 + 7 = 9)
\`\`\`

**Your task:** Write TwoSum to return the indices (in any order) of the two numbers that add up to target. You are guaranteed exactly one solution exists, and you cannot use the same element twice.`,
  code: `package main

// TwoSum finds two distinct indices in nums where the values add up to target.
// Returns a slice with two indices. If no solution exists, returns nil.
// Guarantee: exactly one solution exists for valid inputs.
func TwoSum(nums []int, target int) []int {
	// TODO: use a hash map to track numbers you've seen
	// for each num, check if (target - num) exists in map
	// return the indices when found
	return nil
}
`,
  testCode: `package main

import (
	"slices"
	"testing"
)

func TestTwoSum(t *testing.T) {
	tests := []struct {
		name   string
		nums   []int
		target int
		want   []int
	}{
		{
			name:   "basic",
			nums:   []int{2, 7, 11, 15},
			target: 9,
			want:   []int{0, 1},
		},
		{
			name:   "unsorted",
			nums:   []int{3, 2, 4},
			target: 6,
			want:   []int{1, 2},
		},
		{
			name:   "negative",
			nums:   []int{-1, -2, -3, 5, 10},
			target: 8,
			want:   []int{0, 4},
		},
		{
			name:   "zeros",
			nums:   []int{0, 0, 3, 4},
			target: 0,
			want:   []int{0, 1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := TwoSum(tt.nums, tt.target)
			if got == nil || len(got) != 2 {
				t.Fatalf("TwoSum(%v, %d) = %v, want len 2", tt.nums, tt.target, got)
			}
			// Check both orderings of indices
			if !((got[0] == tt.want[0] && got[1] == tt.want[1]) ||
				(got[0] == tt.want[1] && got[1] == tt.want[0])) {
				t.Errorf("TwoSum(%v, %d) = %v, want %v (or reversed)", tt.nums, tt.target, got, tt.want)
			}
			// Verify the sum is correct
			if tt.nums[got[0]]+tt.nums[got[1]] != tt.target {
				t.Errorf("nums[%d] + nums[%d] = %d, want %d", got[0], got[1], tt.nums[got[0]]+tt.nums[got[1]], tt.target)
			}
		})
	}
}

func TestTwoSumLargeInput(t *testing.T) {
	// Test with larger array to verify O(n) performance
	nums := make([]int, 1000)
	for i := 0; i < 1000; i++ {
		nums[i] = i
	}
	got := TwoSum(nums, 1337) // 668 + 669 = 1337
	if got == nil || len(got) != 2 {
		t.Fatalf("large input: got nil or wrong length")
	}
	if nums[got[0]]+nums[got[1]] != 1337 {
		t.Errorf("large input: sum mismatch")
	}
}
`,
  solution: `package main

// TwoSum finds two distinct indices in nums where the values add up to target.
// Uses a hash map to achieve O(n) time complexity.
func TwoSum(nums []int, target int) []int {
	seen := make(map[int]int) // value -> index

	for i, num := range nums {
		// What number do we need to reach target?
		complement := target - num

		// Have we seen it already?
		if idx, exists := seen[complement]; exists {
			return []int{idx, i}
		}

		// Remember this number for future lookups
		seen[num] = i
	}

	return nil
}
`,
  hints: [
    'Use a map to store values you\'ve seen along with their indices.',
    'For each number, calculate what value would sum to the target (target - current_number).',
    'Check if that complement exists in your map. If it does, you found your pair.',
    'Store the current number in the map before moving to the next iteration.',
  ],
}

export default exercise
