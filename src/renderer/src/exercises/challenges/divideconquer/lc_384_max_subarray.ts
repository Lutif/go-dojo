import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_384_max_subarray',
  title: 'Maximum Subarray (Divide & Conquer)',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'intermediate',
  order: 384,
  description: `Find the **contiguous subarray with the largest sum**.

**Why it matters:**
- Brute force is O(n²) or O(n³)
- **Kadane's algorithm** (greedy) is O(n) — optimal but doesn't teach divide-and-conquer
- **Divide-and-conquer** is O(n log n) — teaches the pattern!
- Real-world: time series analysis, financial trading, signal processing

**Two solutions:**
1. **Divide-and-Conquer:** Split, find max in left/right, find crossing max, take best
2. **Kadane's Algorithm (Greedy):** O(n), O(1) space — more elegant but less educational

**Example:**
\`\`\`
nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
Max subarray: [4, -1, 2, 1] with sum 6

nums = [-2]
Max subarray: [-2] with sum -2
\`\`\`

**Your task:** Implement using divide-and-conquer (O(n log n)), then optionally Kadane's.`,
  code: `package main

// MaxSubarraySumDC finds the maximum sum of any contiguous subarray using divide-and-conquer.
// Returns the maximum sum.
func MaxSubarraySumDC(nums []int) int {
	// TODO: Handle empty array
	// TODO: Call helper function on full range [0, len(nums))
	return 0
}

// maxSubarrayHelper returns the maximum subarray sum in nums[low:high+1].
func maxSubarrayHelper(nums []int, low, high int) int {
	// TODO: Base case: single element
	// TODO: Divide: split in half
	// TODO: Conquer: find max in left and right
	// TODO: Combine: find max crossing the mid point
	// TODO: Return max of all three
	return 0
}

// maxCrossingSum finds the maximum sum of a subarray that crosses the mid point.
// nums[mid] and nums[mid+1] are the boundary elements.
func maxCrossingSum(nums []int, low, mid, high int) int {
	// TODO: Find max sum ending at mid (going left from mid)
	// TODO: Find max sum starting at mid+1 (going right from mid+1)
	// TODO: Return sum of both max sums
	return 0
}

// MaxSubarraySumKadane finds max subarray sum using Kadane's algorithm (optional).
func MaxSubarraySumKadane(nums []int) int {
	// TODO: Initialize maxSoFar and maxEndingHere
	// TODO: Iterate through nums
	// TODO: Update maxEndingHere = max(num, maxEndingHere + num)
	// TODO: Update maxSoFar = max(maxSoFar, maxEndingHere)
	return 0
}
`,
  testCode: `package main

import "testing"

func TestMaxSubarraySumDC(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{"single positive", []int{1}, 1},
		{"single negative", []int{-2}, -2},
		{"all positive", []int{1, 2, 3, 4}, 10},
		{"all negative", []int{-2, -3, -1, -4}, -1},
		{"mixed", []int{-2, 1, -3, 4, -1, 2, 1, -5, 4}, 6},
		{"with zeros", []int{0, -2, 3, -1, 2}, 4},
		{"two elements", []int{-1, 2}, 2},
		{"alternating", []int{1, -2, 3, -4, 5}, 5},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxSubarraySumDC(tt.nums)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}

func TestMaxSubarraySumKadane(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{"single positive", []int{1}, 1},
		{"single negative", []int{-2}, -2},
		{"all positive", []int{1, 2, 3, 4}, 10},
		{"all negative", []int{-2, -3, -1, -4}, -1},
		{"mixed", []int{-2, 1, -3, 4, -1, 2, 1, -5, 4}, 6},
		{"with zeros", []int{0, -2, 3, -1, 2}, 4},
		{"two elements", []int{-1, 2}, 2},
		{"alternating", []int{1, -2, 3, -4, 5}, 5},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxSubarraySumKadane(tt.nums)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}

func TestBothMethodsAgree(t *testing.T) {
	testCases := [][]int{
		{1},
		{-2},
		{1, 2, 3, 4},
		{-2, -3, -1, -4},
		{-2, 1, -3, 4, -1, 2, 1, -5, 4},
		{0, -2, 3, -1, 2},
		{-1, 2},
	}

	for _, nums := range testCases {
		dc := MaxSubarraySumDC(nums)
		kadane := MaxSubarraySumKadane(nums)
		if dc != kadane {
			t.Errorf("methods disagree on %v: DC=%d, Kadane=%d", nums, dc, kadane)
		}
	}
}

func TestMaxSubarraySumDCLarge(t *testing.T) {
	// Larger array with clear answer
	nums := []int{-5, -2, -3, 5, -1, 2, -1, -3, 4, 1, 2}
	// Max subarray: [5, -1, 2, -1, -3, 4, 1, 2] = 9
	// Or simpler: [5, -1, 2, -1, 4, 1, 2] = 12 (skipping -3)
	// Actually contiguous: [5, -1, 2, -1, -3, 4, 1, 2] = 9
	// Let me recalculate: 5 + (-1) + 2 + (-1) + (-3) + 4 + 1 + 2 = 9
	// Or [4, 1, 2] = 7
	// Actually need to check: best might be [5, -1, 2, -1, -3, 4, 1, 2] = 9
	// But also consider [5] = 5, [5, -1, 2] = 6, etc.
	// Let me compute properly:
	// [5, -1, 2, -1, -3, 4, 1, 2] from index 3 to 10
	// = 5 - 1 + 2 - 1 - 3 + 4 + 1 + 2 = 9

	got := MaxSubarraySumDC(nums)
	expected := 9

	if got != expected {
		t.Errorf("got %d, want %d", got, expected)
	}
}

func TestMaxSubarraySumWithLargeNumbers(t *testing.T) {
	nums := []int{1000000, -500000, 300000}
	got := MaxSubarraySumDC(nums)
	if got != 800000 {
		t.Errorf("got %d, want 800000", got)
	}
}
`,
  solution: `package main

func MaxSubarraySumDC(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	return maxSubarrayHelper(nums, 0, len(nums)-1)
}

func maxSubarrayHelper(nums []int, low, high int) int {
	if low == high {
		return nums[low]
	}

	mid := (low + high) / 2

	leftMax := maxSubarrayHelper(nums, low, mid)
	rightMax := maxSubarrayHelper(nums, mid+1, high)
	crossMax := maxCrossingSum(nums, low, mid, high)

	max := leftMax
	if rightMax > max {
		max = rightMax
	}
	if crossMax > max {
		max = crossMax
	}

	return max
}

func maxCrossingSum(nums []int, low, mid, high int) int {
	// Max sum ending at mid (including mid)
	leftSum := nums[mid]
	sum := 0
	for i := mid; i >= low; i-- {
		sum += nums[i]
		if sum > leftSum {
			leftSum = sum
		}
	}

	// Max sum starting at mid+1 (including mid+1)
	rightSum := nums[mid+1]
	sum = 0
	for i := mid + 1; i <= high; i++ {
		sum += nums[i]
		if sum > rightSum {
			rightSum = sum
		}
	}

	return leftSum + rightSum
}

func MaxSubarraySumKadane(nums []int) int {
	maxSoFar := nums[0]
	maxEndingHere := nums[0]

	for i := 1; i < len(nums); i++ {
		if maxEndingHere+nums[i] > nums[i] {
			maxEndingHere = maxEndingHere + nums[i]
		} else {
			maxEndingHere = nums[i]
		}

		if maxEndingHere > maxSoFar {
			maxSoFar = maxEndingHere
		}
	}

	return maxSoFar
}
`,
  hints: [
    'Divide-and-Conquer: Split into left/right, find max in each, then check crossing.',
    'Crossing sum: Find max ending at mid (go left) + max starting at mid+1 (go right).',
    'Kadane\'s algorithm: Track max ending at current position and overall max.',
    'Divide-Conquer: O(n log n), Space: O(log n). Kadane: O(n), Space: O(1).',
    'Real-world insight: Kadane is optimal for this problem, but divide-and-conquer teaches the pattern.',
  ],
}

export default exercise
