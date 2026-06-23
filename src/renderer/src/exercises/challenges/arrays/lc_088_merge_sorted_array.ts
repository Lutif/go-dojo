import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_088_merge_sorted_array',
  title: 'Merge Sorted Array',
  category: 'Patterns',
  subcategory: 'Two Pointer',
  difficulty: 'beginner',
  order: 5,
  description: `Given two sorted arrays, merge the second into the first in-place.

**The Challenge:** You have two sorted integer slices. You must merge them into nums1 in-place with O(1) extra space (beyond the input arrays).

**Key insight:** Since both arrays are sorted, work backwards from the end. Place the larger elements at the end of nums1 first, avoiding overwrites.

**Example:**
\`\`\`
nums1 = [1, 2, 3, 0, 0, 0], m = 3
nums2 = [2, 5, 6], n = 3
Output: [1, 2, 2, 3, 5, 6]
\`\`\`

**Your task:** Write Merge to merge nums2 into nums1 in-place. m and n are the number of valid elements in each array.`,
  code: `package main

// Merge merges nums2 into nums1 in-place.
// m is the count of valid elements in nums1.
// n is the count of valid elements in nums2.
// nums1 has enough space (len >= m + n).
func Merge(nums1 []int, m int, nums2 []int, n int) {
	// TODO: use two pointers starting from the end
	// compare nums1[m-1] and nums2[n-1]
	// place larger value at end of nums1
	// decrement appropriate pointer
}
`,
  testCode: `package main

import (
	"slices"
	"testing"
)

func TestMerge(t *testing.T) {
	tests := []struct {
		name  string
		nums1 []int
		m     int
		nums2 []int
		n     int
		want  []int
	}{
		{
			name:  "basic",
			nums1: []int{1, 2, 3, 0, 0, 0},
			m:     3,
			nums2: []int{2, 5, 6},
			n:     3,
			want:  []int{1, 2, 2, 3, 5, 6},
		},
		{
			name:  "empty nums2",
			nums1: []int{1},
			m:     1,
			nums2: []int{},
			n:     0,
			want:  []int{1},
		},
		{
			name:  "empty nums1",
			nums1: []int{0},
			m:     0,
			nums2: []int{1},
			n:     1,
			want:  []int{1},
		},
		{
			name:  "all nums2 smaller",
			nums1: []int{4, 5, 6, 0, 0, 0},
			m:     3,
			nums2: []int{1, 2, 3},
			n:     3,
			want:  []int{1, 2, 3, 4, 5, 6},
		},
		{
			name:  "all nums2 larger",
			nums1: []int{1, 2, 3, 0, 0, 0},
			m:     3,
			nums2: []int{4, 5, 6},
			n:     3,
			want:  []int{1, 2, 3, 4, 5, 6},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			Merge(tt.nums1, tt.m, tt.nums2, tt.n)
			if !slices.Equal(tt.nums1, tt.want) {
				t.Errorf("got %v, want %v", tt.nums1, tt.want)
			}
		})
	}
}
`,
  solution: `package main

// Merge merges nums2 into nums1 in-place using reverse two-pointer technique.
// Time: O(m + n), Space: O(1)
func Merge(nums1 []int, m int, nums2 []int, n int) {
	p1 := m - 1       // pointer in nums1
	p2 := n - 1       // pointer in nums2
	p := m + n - 1    // pointer to end of nums1

	for p1 >= 0 && p2 >= 0 {
		if nums1[p1] > nums2[p2] {
			nums1[p] = nums1[p1]
			p1--
		} else {
			nums1[p] = nums2[p2]
			p2--
		}
		p--
	}

	// If nums2 has remaining elements, copy them
	// (nums1 remaining elements are already in place)
	for p2 >= 0 {
		nums1[p] = nums2[p2]
		p2--
		p--
	}
}
`,
  hints: [
    'Start with three pointers: p1 at end of nums1 valid elements, p2 at end of nums2, p at end of nums1.',
    'Compare nums1[p1] and nums2[p2]. Place the larger value at nums1[p].',
    'Decrement the pointer of the element you moved, and decrement p.',
    'If nums2 still has elements after nums1 is exhausted, copy them.',
    'If nums1 still has elements, they\'re already in place—no action needed.',
  ],
}

export default exercise
