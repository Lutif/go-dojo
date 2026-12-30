import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_376_find_peak',
  title: 'Find Peak Element',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'intermediate',
  order: 376,
  description: `A peak element is greater than its neighbors. Find any peak in O(log n) time.

**Why it matters:**
- Teaches **binary search as divide-and-conquer**
- Peak always exists (edges are -∞)
- Shows how to navigate without exact target

**Key insight:**
- If nums[mid] < nums[mid+1], peak must be to the right (go there!)
- If nums[mid] > nums[mid+1], peak could be at mid or left (keep searching)
- Always makes progress toward a peak

**Example:**
\`\`\`
nums = [1, 2, 1, 3, 5, 6, 4]
Peak candidates: index 1 (value 2), index 5 (value 6)

nums = [1, 2, 3, 1]
Peak: index 2 (value 3)
\`\`\`

**Your task:** Implement FindPeak using binary search (O(log n)).`,
  code: `package main

// FindPeak finds any peak element index in O(log n) time.
// A peak is an element greater than its neighbors.
// Neighbors are treated as -infinity at array boundaries.
func FindPeak(nums []int) int {
	// TODO: Use binary search / divide-and-conquer
	// TODO: Compare nums[mid] with nums[mid+1]
	// TODO: If mid < mid+1, peak is to the right
	// TODO: If mid > mid+1, peak could be at mid or left
	// TODO: Continue until left and right converge
	return 0
}
`,
  testCode: `package main

import "testing"

func TestFindPeak(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		// note: multiple peaks may exist, so we check the value is a peak
	}{
		{"single", []int{1}},
		{"two ascending", []int{1, 2}},
		{"two descending", []int{2, 1}},
		{"mountain", []int{1, 2, 1}},
		{"multiple peaks", []int{1, 2, 1, 3, 5, 6, 4}},
		{"ascending to peak", []int{1, 2, 3, 4, 5}},
		{"descending from peak", []int{5, 4, 3, 2, 1}},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			idx := FindPeak(tt.nums)
			if idx < 0 || idx >= len(tt.nums) {
				t.Errorf("index out of bounds: got %d for array of length %d", idx, len(tt.nums))
			}

			// Verify it's actually a peak
			left := -1
			if idx > 0 {
				left = tt.nums[idx-1]
			}
			right := -1
			if idx < len(tt.nums)-1 {
				right = tt.nums[idx+1]
			}

			if left != -1 && tt.nums[idx] <= left {
				t.Errorf("nums[%d]=%d is not > left neighbor %d", idx, tt.nums[idx], left)
			}
			if right != -1 && tt.nums[idx] <= right {
				t.Errorf("nums[%d]=%d is not > right neighbor %d", idx, tt.nums[idx], right)
			}
		})
	}
}

func TestFindPeakMultiplePeaks(t *testing.T) {
	// Array with multiple peaks: [1, 2, 1, 3, 5, 6, 4]
	// Valid peaks: index 1 (2) and index 5 (6)
	nums := []int{1, 2, 1, 3, 5, 6, 4}
	idx := FindPeak(nums)

	// Either index 1 or 5 is acceptable
	if idx != 1 && idx != 5 {
		t.Errorf("expected index 1 or 5, got %d (value %d)", idx, nums[idx])
	}
}

func TestFindPeakEdgeCases(t *testing.T) {
	// Single element is always a peak
	idx := FindPeak([]int{42})
	if idx != 0 {
		t.Errorf("single element should be peak at index 0, got %d", idx)
	}

	// Last element can be peak if greater than second-to-last
	idx = FindPeak([]int{1, 2, 3, 4, 5})
	if nums := []int{1, 2, 3, 4, 5}; nums[idx] != nums[len(nums)-1] {
		t.Errorf("rightmost element should be peak, got index %d", idx)
	}

	// First element can be peak if greater than second
	idx = FindPeak([]int{5, 4, 3, 2, 1})
	if nums := []int{5, 4, 3, 2, 1}; nums[idx] != nums[0] {
		t.Errorf("leftmost element should be peak, got index %d", idx)
	}
}
`,
  solution: `package main

func FindPeak(nums []int) int {
	left, right := 0, len(nums)-1

	for left < right {
		mid := left + (right-left)/2

		// If mid element is smaller than right, peak is to the right
		if nums[mid] < nums[mid+1] {
			left = mid + 1
		} else {
			// Peak could be at mid or to the left
			right = mid
		}
	}

	return left
}
`,
  hints: [
    'Use binary search: compare nums[mid] with nums[mid+1].',
    'If nums[mid] < nums[mid+1], peak must be on the right half → left = mid + 1.',
    'Otherwise, peak is at mid or left → right = mid.',
    'Loop until left == right; that\'s the peak.',
    'Time: O(log n), Space: O(1).',
    'Key insight: if comparing with mid+1, you always make progress toward a peak.',
  ],
}

export default exercise
