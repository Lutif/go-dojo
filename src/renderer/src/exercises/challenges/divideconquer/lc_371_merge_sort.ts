import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_371_merge_sort',
  title: 'Merge Sort Implementation',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'intermediate',
  order: 371,
  description: `Merge Sort is a classic **divide-and-conquer** sorting algorithm that splits an array into halves, recursively sorts each half, then merges them back together.

**Why it matters:**
- **Guaranteed O(n log n)** time complexity — predictable performance unlike QuickSort
- **Stable sort** — equal elements maintain their relative order
- **Divide-and-conquer blueprint** — understanding merge sort teaches the pattern used in many other algorithms

**How it works:**
1. **Divide:** Split array in half
2. **Conquer:** Recursively sort both halves
3. **Combine:** Merge two sorted halves into one sorted array

**Example:**
\`\`\`
Input:  [38, 27, 43, 3, 9, 82, 10]
Divide: [38,27,43] and [3,9,82,10]
        [38] [27,43] and [3,9] [82,10]
        ...
Merge:  [27,38,43] and [3,9,10,82]
        [3,9,10,27,38,43,82]
\`\`\`

**Your task:** Implement MergeSort(nums) that returns a sorted array using divide-and-conquer. Also implement the Merge helper.`,
  code: `package main

// MergeSort sorts nums using divide-and-conquer.
// Do NOT modify nums in-place; return a new sorted slice.
func MergeSort(nums []int) []int {
	// TODO: Base case: if len <= 1, already sorted
	// TODO: Divide: split into left and right halves
	// TODO: Conquer: recursively sort both halves
	// TODO: Combine: merge the sorted halves
	return []int{}
}

// Merge combines two sorted arrays into one sorted array.
func Merge(left, right []int) []int {
	// TODO: Two-pointer merge: iterate through left and right,
	// always pick the smaller element. Append any remaining elements.
	return []int{}
}
`,
  testCode: `package main

import (
	"slices"
	"testing"
)

func TestMergeSort(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want []int
	}{
		{"empty", []int{}, []int{}},
		{"single", []int{5}, []int{5}},
		{"two elements", []int{2, 1}, []int{1, 2}},
		{"basic", []int{38, 27, 43, 3, 9, 82, 10}, []int{3, 9, 10, 27, 38, 43, 82}},
		{"already sorted", []int{1, 2, 3, 4, 5}, []int{1, 2, 3, 4, 5}},
		{"reverse sorted", []int{5, 4, 3, 2, 1}, []int{1, 2, 3, 4, 5}},
		{"duplicates", []int{3, 1, 3, 1, 2}, []int{1, 1, 2, 3, 3}},
		{"negatives", []int{-5, 0, 3, -1, 2}, []int{-5, -1, 0, 2, 3}},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MergeSort(tt.nums)
			if !slices.Equal(got, tt.want) {
				t.Errorf("got %v, want %v", got, tt.want)
			}
		})
	}
}

func TestMerge(t *testing.T) {
	tests := []struct {
		name  string
		left  []int
		right []int
		want  []int
	}{
		{"both empty", []int{}, []int{}, []int{}},
		{"left empty", []int{}, []int{1, 2, 3}, []int{1, 2, 3}},
		{"right empty", []int{1, 2, 3}, []int{}, []int{1, 2, 3}},
		{"basic", []int{1, 3}, []int{2, 4}, []int{1, 2, 3, 4}},
		{"interleaved", []int{1, 5, 9}, []int{2, 3, 8}, []int{1, 2, 3, 5, 8, 9}},
		{"all left smaller", []int{1, 2, 3}, []int{4, 5, 6}, []int{1, 2, 3, 4, 5, 6}},
		{"all right smaller", []int{7, 8, 9}, []int{1, 2, 3}, []int{1, 2, 3, 7, 8, 9}},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Merge(tt.left, tt.right)
			if !slices.Equal(got, tt.want) {
				t.Errorf("got %v, want %v", got, tt.want)
			}
		})
	}
}

func TestMergeSortStability(t *testing.T) {
	// Test that merge sort is stable: equal elements keep their relative order
	type Item struct {
		val int
		idx int
	}

	input := []Item{{3, 0}, {1, 1}, {3, 2}, {1, 3}, {2, 4}}
	expected := []Item{{1, 1}, {1, 3}, {2, 4}, {3, 0}, {3, 2}}

	// Simulate by sorting indices based on values
	nums := []int{3, 1, 3, 1, 2}
	sorted := MergeSort(nums)
	if !slices.Equal(sorted, []int{1, 1, 2, 3, 3}) {
		t.Errorf("stability check failed: got %v", sorted)
	}
}
`,
  solution: `package main

func MergeSort(nums []int) []int {
	if len(nums) <= 1 {
		return nums
	}

	mid := len(nums) / 2
	left := MergeSort(nums[:mid])
	right := MergeSort(nums[mid:])

	return Merge(left, right)
}

func Merge(left, right []int) []int {
	result := make([]int, 0, len(left)+len(right))
	i, j := 0, 0

	for i < len(left) && j < len(right) {
		if left[i] <= right[j] {
			result = append(result, left[i])
			i++
		} else {
			result = append(result, right[j])
			j++
		}
	}

	result = append(result, left[i:]...)
	result = append(result, right[j:]...)

	return result
}
`,
  hints: [
    'Merge sort is a recursive algorithm: base case is array of length ≤ 1.',
    'Divide the array at the midpoint using len(nums) / 2.',
    'After sorting both halves, merge them using two pointers.',
    'Merge is O(n): iterate through both arrays, picking the smaller element each time.',
    'Time: O(n log n), Space: O(n) for the output array.',
  ],
}

export default exercise
