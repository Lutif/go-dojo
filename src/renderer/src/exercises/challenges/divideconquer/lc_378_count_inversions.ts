import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_378_count_inversions',
  title: 'Count Inversions',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'intermediate',
  order: 378,
  description: `An inversion is a pair (i, j) where i < j but nums[i] > nums[j]. Count all inversions.

**Why it matters:**
- Brute force is O(n²), divide-and-conquer is O(n log n)
- Real-world: ranking systems, data quality analysis, similarity measures
- **Merge sort connection:** Count inversions while merging!

**Example:**
\`\`\`
nums = [1, 3, 2, 4]
Inversions: (1,2) because 3 > 2
Count: 1

nums = [4, 3, 2, 1]
Inversions: (4,3), (4,2), (4,1), (3,2), (3,1), (2,1)
Count: 6 (which is n*(n-1)/2 for reverse-sorted array)
\`\`\`

**The key insight:** When merging sorted halves, if we pick from the right half, it means all remaining left elements are inversions with this right element.

**Your task:** Implement CountInversions using divide-and-conquer (piggyback on merge sort).`,
  code: `package main

// CountInversions returns the number of pairs (i, j) where i < j but nums[i] > nums[j].
func CountInversions(nums []int) int {
	// TODO: Make a copy to avoid modifying original
	// TODO: Use merge sort to count inversions
	// TODO: Call helper function with initial count = 0
	return 0
}

// countInversionsHelper recursively counts inversions and sorts nums[low:high+1].
// Returns (sorted slice, inversion count).
func countInversionsHelper(nums []int, low, high int) ([]int, int) {
	// TODO: Base case: single element or empty
	// TODO: Divide: split in half
	// TODO: Conquer: count inversions in left and right
	// TODO: Merge: count cross inversions while merging
	// TODO: Return sorted slice and total count
	return []int{}, 0
}

// mergeAndCount merges two sorted arrays and counts inversions across them.
// Returns (merged array, inversion count).
func mergeAndCount(left, right []int) ([]int, int) {
	// TODO: Initialize result, left/right pointers, count = 0
	// TODO: While both have elements:
	//       If left[i] <= right[j], append left[i], i++
	//       Else (left[i] > right[j]): all remaining left are inversions!
	//            count += len(left) - i
	//            append right[j], j++
	// TODO: Append remaining from left and right
	// TODO: Return merged and count
	return []int{}, 0
}
`,
  testCode: `package main

import "testing"

func TestCountInversions(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{"empty", []int{}, 0},
		{"single", []int{1}, 0},
		{"sorted", []int{1, 2, 3, 4}, 0},
		{"reverse", []int{4, 3, 2, 1}, 6}, // n*(n-1)/2 = 4*3/2
		{"one inversion", []int{1, 3, 2, 4}, 1},
		{"two inversions", []int{2, 1, 3}, 1}, // (2,1)
		{"example", []int{1, 2, 0, 3}, 2}, // (1,0), (2,0)
		{"duplicates", []int{3, 3, 1, 1}, 4}, // (3,1), (3,1), (3,1), (3,1)
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CountInversions(tt.nums)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}

func TestCountInversionsOriginalUnmodified(t *testing.T) {
	original := []int{4, 3, 2, 1}
	expected := []int{4, 3, 2, 1}
	CountInversions(original)

	for i, v := range original {
		if v != expected[i] {
			t.Errorf("CountInversions modified original array at index %d: got %d, want %d", i, v, expected[i])
		}
	}
}

func TestCountInversionsLarger(t *testing.T) {
	// Test with a larger array
	nums := []int{5, 2, 8, 1, 9, 3, 7}
	got := CountInversions(nums)

	// Manual count: (5,2), (5,1), (5,3), (8,1), (8,7), (2,1)
	// Let's verify by brute force
	expected := 0
	for i := 0; i < len(nums); i++ {
		for j := i + 1; j < len(nums); j++ {
			if nums[i] > nums[j] {
				expected++
			}
		}
	}

	if got != expected {
		t.Errorf("got %d, want %d (brute force verification)", got, expected)
	}
}

func TestMergeAndCount(t *testing.T) {
	tests := []struct {
		name           string
		left           []int
		right          []int
		wantMerged     []int
		wantInversions int
	}{
		{"both empty", []int{}, []int{}, []int{}, 0},
		{"left empty", []int{}, []int{1, 2}, []int{1, 2}, 0},
		{"right empty", []int{1, 2}, []int{}, []int{1, 2}, 0},
		{"no inversions", []int{1, 3}, []int{2, 4}, []int{1, 2, 3, 4}, 0},
		{"one inversion", []int{2, 3}, []int{1}, []int{1, 2, 3}, 2}, // 2>1, 3>1
		{"all left greater", []int{3, 4}, []int{1, 2}, []int{1, 2, 3, 4}, 4}, // 2+2 inversions
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			gotMerged, gotInv := mergeAndCount(tt.left, tt.right)

			if len(gotMerged) != len(tt.wantMerged) {
				t.Errorf("merged length: got %d, want %d", len(gotMerged), len(tt.wantMerged))
			}
			for i, v := range gotMerged {
				if v != tt.wantMerged[i] {
					t.Errorf("merged[%d]: got %d, want %d", i, v, tt.wantMerged[i])
				}
			}

			if gotInv != tt.wantInversions {
				t.Errorf("inversions: got %d, want %d", gotInv, tt.wantInversions)
			}
		})
	}
}
`,
  solution: `package main

func CountInversions(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	copy := make([]int, len(nums))
	copy(copy, nums)
	_, count := countInversionsHelper(copy, 0, len(copy)-1)
	return count
}

func countInversionsHelper(nums []int, low, high int) ([]int, int) {
	if low >= high {
		return nums[low : high+1], 0
	}

	mid := (low + high) / 2
	left, leftCount := countInversionsHelper(nums, low, mid)
	right, rightCount := countInversionsHelper(nums, mid+1, high)

	merged, mergeCount := mergeAndCount(left, right)

	return merged, leftCount + rightCount + mergeCount
}

func mergeAndCount(left, right []int) ([]int, int) {
	result := make([]int, 0, len(left)+len(right))
	i, j := 0, 0
	count := 0

	for i < len(left) && j < len(right) {
		if left[i] <= right[j] {
			result = append(result, left[i])
			i++
		} else {
			// All remaining left elements are inversions with right[j]
			count += len(left) - i
			result = append(result, right[j])
			j++
		}
	}

	result = append(result, left[i:]...)
	result = append(result, right[j:]...)

	return result, count
}
`,
  hints: [
    'Inversions are pairs where i < j but nums[i] > nums[j].',
    'Use merge sort as the backbone — count inversions during the merge step.',
    'When merging: if left[i] > right[j], then all remaining left elements form inversions with right[j].',
    'The key: count += len(left) - i when picking from right.',
    'Time: O(n log n), Space: O(n).',
  ],
}

export default exercise
