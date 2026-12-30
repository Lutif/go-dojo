import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_379_median_sorted_arrays',
  title: 'Median of Two Sorted Arrays',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'hard',
  order: 379,
  description: `Given two sorted arrays, find the **median** of their combined elements without merging them.

**Why it matters:**
- Classic **divide-and-conquer** problem
- Brute force merge is O(n + m), divide-and-conquer is O(log(min(n, m)))
- Uses binary search in clever way

**Definition:**
- If combined length is odd: median is middle element
- If combined length is even: median is average of two middle elements

**Example:**
\`\`\`
nums1 = [1, 3]
nums2 = [2]
Combined: [1, 2, 3]
Median: 2

nums1 = [1, 2]
nums2 = [3, 4]
Combined: [1, 2, 3, 4]
Median: (2 + 3) / 2 = 2.5
\`\`\`

**The trick:** Use binary search on the shorter array to partition both arrays such that left half = right half (in size).

**Your task:** Implement using binary search / divide-and-conquer (O(log(min(n, m)))).`,
  code: `package main

// FindMedianSortedArrays finds the median of two sorted arrays.
// nums1 and nums2 are sorted in ascending order.
// Do NOT merge the arrays.
func FindMedianSortedArrays(nums1, nums2 []int) float64 {
	// TODO: Ensure nums1 is the shorter array (swap if needed)
	// TODO: Use binary search on nums1 to find the correct partition
	// TODO: For each partition of nums1, calculate partition of nums2
	// TODO: Check if partition is valid (left <= right on both sides)
	// TODO: Calculate median from the partitions
	return 0.0
}

// helper: get max from a slice, or -infinity if slice is empty
func getMax(nums []int, idx int) int {
	if idx < 0 {
		return -(1 << 31) // min int
	}
	return nums[idx]
}

// helper: get min from a slice, or +infinity if slice is empty
func getMin(nums []int, idx int) int {
	if idx >= len(nums) {
		return 1 << 31 // max int
	}
	return nums[idx]
}
`,
  testCode: `package main

import (
	"math"
	"testing"
)

func TestFindMedianSortedArrays(t *testing.T) {
	tests := []struct {
		name     string
		nums1    []int
		nums2    []int
		want     float64
		tolerance float64
	}{
		{
			"example 1",
			[]int{1, 3},
			[]int{2},
			2.0,
			0.0001,
		},
		{
			"example 2",
			[]int{1, 2},
			[]int{3, 4},
			2.5,
			0.0001,
		},
		{
			"one empty",
			[]int{},
			[]int{1},
			1.0,
			0.0001,
		},
		{
			"first empty",
			[]int{},
			[]int{2, 3, 4},
			3.0,
			0.0001,
		},
		{
			"second empty",
			[]int{1, 2, 3},
			[]int{},
			2.0,
			0.0001,
		},
		{
			"single elements",
			[]int{1},
			[]int{2},
			1.5,
			0.0001,
		},
		{
			"no overlap",
			[]int{1, 2},
			[]int{3, 4},
			2.5,
			0.0001,
		},
		{
			"complete overlap",
			[]int{0, 0},
			[]int{0, 0},
			0.0,
			0.0001,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindMedianSortedArrays(tt.nums1, tt.nums2)
			if math.Abs(got-tt.want) > tt.tolerance {
				t.Errorf("got %f, want %f", got, tt.want)
			}
		})
	}
}

func TestFindMedianSortedArraysBothEmpty(t *testing.T) {
	// Both empty arrays — depends on implementation (could return 0 or handle as error)
	// Most expect NaN or 0
	got := FindMedianSortedArrays([]int{}, []int{})
	if !math.IsNaN(got) && got != 0 {
		t.Logf("both empty returned %f (implementation-dependent)", got)
	}
}

func TestFindMedianSortedArraysOddLength(t *testing.T) {
	// Odd total length
	nums1 := []int{1, 3, 5}
	nums2 := []int{2, 4}
	// Combined: [1, 2, 3, 4, 5] -> median = 3
	got := FindMedianSortedArrays(nums1, nums2)
	if math.Abs(got-3.0) > 0.0001 {
		t.Errorf("got %f, want 3.0", got)
	}
}

func TestFindMedianSortedArraysEvenLength(t *testing.T) {
	// Even total length
	nums1 := []int{1, 3}
	nums2 := []int{2, 4}
	// Combined: [1, 2, 3, 4] -> median = (2+3)/2 = 2.5
	got := FindMedianSortedArrays(nums1, nums2)
	if math.Abs(got-2.5) > 0.0001 {
		t.Errorf("got %f, want 2.5", got)
	}
}

func TestFindMedianSortedArraysNegatives(t *testing.T) {
	nums1 := []int{-2, -1}
	nums2 := []int{-3, 0}
	// Combined: [-3, -2, -1, 0] -> median = (-2 + -1) / 2 = -1.5
	got := FindMedianSortedArrays(nums1, nums2)
	if math.Abs(got-(-1.5)) > 0.0001 {
		t.Errorf("got %f, want -1.5", got)
	}
}
`,
  solution: `package main

func FindMedianSortedArrays(nums1, nums2 []int) float64 {
	// Ensure nums1 is the shorter array
	if len(nums1) > len(nums2) {
		nums1, nums2 = nums2, nums1
	}

	left, right := 0, len(nums1)
	totalLen := len(nums1) + len(nums2)

	for left <= right {
		partition1 := (left + right) / 2
		partition2 := (totalLen + 1) / 2 - partition1

		maxLeft1 := getMax(nums1, partition1-1)
		minRight1 := getMin(nums1, partition1)
		maxLeft2 := getMax(nums2, partition2-1)
		minRight2 := getMin(nums2, partition2)

		// Check if we found the correct partition
		if maxLeft1 <= minRight2 && maxLeft2 <= minRight1 {
			// Valid partition found
			if totalLen%2 == 0 {
				// Even length: average of max(left) and min(right)
				maxLeft := maxLeft1
				if maxLeft2 > maxLeft {
					maxLeft = maxLeft2
				}
				minRight := minRight1
				if minRight2 < minRight {
					minRight = minRight2
				}
				return float64(maxLeft+minRight) / 2.0
			} else {
				// Odd length: return max of left side
				maxLeft := maxLeft1
				if maxLeft2 > maxLeft {
					maxLeft = maxLeft2
				}
				return float64(maxLeft)
			}
		} else if maxLeft1 > minRight2 {
			right = partition1 - 1
		} else {
			left = partition1 + 1
		}
	}

	return 0.0 // Should not reach here
}

func getMax(nums []int, idx int) int {
	if idx < 0 {
		return -(1 << 31)
	}
	return nums[idx]
}

func getMin(nums []int, idx int) int {
	if idx >= len(nums) {
		return 1 << 31
	}
	return nums[idx]
}
`,
  hints: [
    'Ensure the shorter array is nums1 for efficiency.',
    'Use binary search to find partition point in nums1.',
    'For each partition in nums1, calculate corresponding partition in nums2.',
    'Valid partition: maxLeft1 <= minRight2 AND maxLeft2 <= minRight1.',
    'Odd length: median = max(left side). Even length: median = (max(left) + min(right)) / 2.',
    'Time: O(log(min(n, m))), Space: O(1).',
  ],
}

export default exercise
