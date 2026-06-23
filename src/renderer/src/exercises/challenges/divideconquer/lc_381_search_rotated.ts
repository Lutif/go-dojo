import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_381_search_rotated',
  title: 'Search in Rotated Sorted Array',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'intermediate',
  order: 381,
  description: `An array was originally sorted, then rotated. Find a target in O(log n).

**Why it matters:**
- Binary search must be **adapted** for rotated arrays
- Shows how to handle partially-sorted data
- Real-world: circular buffers, logs with wraparound

**Key insight:** Even in a rotated array, at least one half is **sorted**. Binary search can identify which half and navigate accordingly.

**Example:**
\`\`\`
Original: [0, 1, 2, 4, 5, 6, 7]
Rotated by 3: [4, 5, 6, 7, 0, 1, 2]
Target: 0 → Found at index 4

Rotated by 2: [6, 7, 0, 1, 2, 3, 4, 5]
Target: 3 → Found at index 5
\`\`\`

**Your task:** Implement using binary search / divide-and-conquer.`,
  code: `package main

// SearchRotated searches for target in a rotated sorted array.
// Returns the index, or -1 if not found.
// Time: O(log n) average, O(n) worst (duplicates).
func SearchRotated(nums []int, target int) int {
	// TODO: Use binary search with adaptation for rotation
	// TODO: Identify which half is sorted
	// TODO: Determine if target is in the sorted half
	// TODO: Adjust search boundaries accordingly
	return -1
}
`,
  testCode: `package main

import "testing"

func TestSearchRotated(t *testing.T) {
	tests := []struct {
		name   string
		nums   []int
		target int
		want   int
	}{
		{"found in left", []int{4, 5, 6, 7, 0, 1, 2}, 0, 4},
		{"found in right", []int{4, 5, 6, 7, 0, 1, 2}, 4, 0},
		{"not found", []int{4, 5, 6, 7, 0, 1, 2}, 3, -1},
		{"single element match", []int{1}, 1, 0},
		{"single element no match", []int{1}, 3, -1},
		{"no rotation", []int{1, 2, 3, 4, 5}, 3, 2},
		{"no rotation no match", []int{1, 2, 3, 4, 5}, 6, -1},
		{"rotation at end", []int{5, 1, 2, 3, 4}, 1, 1},
		{"rotation at start", []int{2, 3, 4, 5, 1}, 5, 3},
		{"large rotated", []int{7, 8, 9, 0, 1, 2, 3}, 2, 5},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SearchRotated(tt.nums, tt.target)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}

func TestSearchRotatedEmpty(t *testing.T) {
	got := SearchRotated([]int{}, 5)
	if got != -1 {
		t.Errorf("empty array should return -1, got %d", got)
	}
}

func TestSearchRotatedDuplicates(t *testing.T) {
	// With duplicates, some cases become O(n)
	// [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1]
	// Searching for 2 is tricky
	nums := []int{1, 3, 1, 1, 1}
	got := SearchRotated(nums, 3)
	if got != 1 {
		t.Errorf("got %d, want 1", got)
	}
}

func TestSearchRotatedMultipleRotations(t *testing.T) {
	// Test with different rotation amounts
	original := []int{1, 2, 3, 4, 5, 6, 7}

	testCases := []struct {
		rotatedBy int
		target    int
		want      int
	}{
		{0, 3, 2},    // No rotation
		{1, 1, 6},    // [7, 1, 2, 3, 4, 5, 6]
		{3, 5, 4},    // [5, 6, 7, 1, 2, 3, 4]
		{6, 7, 6},    // [2, 3, 4, 5, 6, 7, 1]
	}

	for _, tc := range testCases {
		// Rotate by tc.rotatedBy
		rotated := make([]int, len(original))
		for i, v := range original {
			rotated[(i+tc.rotatedBy)%len(original)] = v
		}

		got := SearchRotated(rotated, tc.target)
		if got != tc.want {
			t.Errorf("rotated by %d, target %d: got %d, want %d", tc.rotatedBy, tc.target, got, tc.want)
		}
	}
}
`,
  solution: `package main

func SearchRotated(nums []int, target int) int {
	left, right := 0, len(nums)-1

	for left <= right {
		mid := left + (right-left)/2

		if nums[mid] == target {
			return mid
		}

		// Determine which half is sorted
		if nums[left] <= nums[mid] {
			// Left half is sorted
			if target >= nums[left] && target < nums[mid] {
				// Target is in left half
				right = mid - 1
			} else {
				// Target is in right half
				left = mid + 1
			}
		} else {
			// Right half is sorted
			if target > nums[mid] && target <= nums[right] {
				// Target is in right half
				left = mid + 1
			} else {
				// Target is in left half
				right = mid - 1
			}
		}
	}

	return -1
}
`,
  hints: [
    'Use binary search, but adapt it for the rotation.',
    'At each step, determine which half is sorted by comparing nums[left], nums[mid], nums[right].',
    'Check if target falls within the sorted half.',
    'If yes, narrow search to that half. If no, search the other half.',
    'Time: O(log n) average, O(n) worst with duplicates.',
  ],
}

export default exercise
