import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_026_remove_duplicates',
  title: 'Remove Duplicates from Sorted Array',
  category: 'Patterns',
  subcategory: 'Two Pointer',
  difficulty: 'beginner',
  order: 2,
  description: `Given a sorted array, remove duplicates in-place and return the new length.

**The Challenge:** You must modify the array in-place with O(1) extra space. You cannot create a new array or use a data structure to track seen values.

The trick is the **two-pointer** technique:
- One pointer writes unique values
- One pointer reads through the array

When you find a new unique value, you copy it to the write position and advance. This way, the beginning of the array fills with unique values.

**Example:**
\`\`\`
Input: [1, 1, 2]
After: [1, 2, _] (the underscore is ignored)
Return: 2

Only the first 2 elements matter: [1, 2]
\`\`\`

**Your task:** Write RemoveDuplicates to remove all duplicate elements (keeping only the first occurrence) and return the new length. The relative order of elements that remain must be preserved.`,
  code: `package main

// RemoveDuplicates modifies the input slice in-place to remove duplicates
// and returns the new length. Elements beyond the returned length are irrelevant.
// The input is guaranteed to be sorted in ascending order.
func RemoveDuplicates(nums []int) int {
	// TODO: use two pointers
	// write pointer: position to place next unique value
	// read pointer: iterate through all values
	// when nums[read] != nums[write-1], copy it to write position
	return 0
}
`,
  testCode: `package main

import "testing"

func TestRemoveDuplicates(t *testing.T) {
	tests := []struct {
		name     string
		input    []int
		expected int
		wantVals []int
	}{
		{
			name:     "basic",
			input:    []int{1, 1, 2},
			expected: 2,
			wantVals: []int{1, 2},
		},
		{
			name:     "multiple duplicates",
			input:    []int{0, 0, 1, 1, 1, 2, 2, 3, 3, 4},
			expected: 5,
			wantVals: []int{0, 1, 2, 3, 4},
		},
		{
			name:     "no duplicates",
			input:    []int{1, 2, 3, 4, 5},
			expected: 5,
			wantVals: []int{1, 2, 3, 4, 5},
		},
		{
			name:     "all same",
			input:    []int{1, 1, 1, 1},
			expected: 1,
			wantVals: []int{1},
		},
		{
			name:     "single element",
			input:    []int{5},
			expected: 1,
			wantVals: []int{5},
		},
		{
			name:     "empty",
			input:    []int{},
			expected: 0,
			wantVals: []int{},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := RemoveDuplicates(tt.input)
			if got != tt.expected {
				t.Errorf("RemoveDuplicates got length %d, want %d", got, tt.expected)
			}

			// Verify the values are correct
			if got > 0 {
				actual := tt.input[:got]
				for i, v := range actual {
					if i >= len(tt.wantVals) || v != tt.wantVals[i] {
						t.Errorf("RemoveDuplicates: got values %v, want %v", actual, tt.wantVals)
						break
					}
				}
			}
		})
	}
}
`,
  solution: `package main

// RemoveDuplicates uses the two-pointer technique to remove duplicates in-place.
// Time: O(n), Space: O(1)
func RemoveDuplicates(nums []int) int {
	if len(nums) == 0 {
		return 0
	}

	write := 1 // position to write next unique value (first value is always unique)

	for read := 1; read < len(nums); read++ {
		// If current value differs from previous, it's unique
		if nums[read] != nums[read-1] {
			nums[write] = nums[read]
			write++
		}
		// If duplicate, just skip (don't increment write)
	}

	return write
}
`,
  hints: [
    'Use two pointers: one for reading (read) and one for writing (write).',
    'Start write at index 1 (first element is always unique in a sorted array).',
    'When nums[read] differs from the previous element, copy it to nums[write] and advance write.',
    'When nums[read] equals the previous element, skip it (only advance read, not write).',
    'Return the write pointer position, which is the count of unique elements.',
  ],
}

export default exercise
