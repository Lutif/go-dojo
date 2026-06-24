import { Problem } from '../types'

export const PROBLEMS_ADVANCED_TWO_POINTERS: Problem[] = [
  {
    id: 'lc_551_trapping_rain_water',
    title: 'Trapping Rain Water',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 551,
    acceptanceRate: 48,
    totalAttempts: 6240,
    tags: ['Two Pointers', 'Array', 'Dynamic Programming'],
    description: `Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much rainwater can be trapped after raining.

**Example 1:**
\`\`\`
Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
Explanation: After rain, water is trapped in the valleys.
\`\`\`

**Example 2:**
\`\`\`
Input: height = [4,2,0,3,2,5]
Output: 9
\`\`\`

**Constraints:**
- n == height.length
- 1 <= n <= 2 * 10^4
- 0 <= height[i] <= 10^5

**Edge Cases:**
- Single element or all zeros: returns 0
- Monotonically increasing/decreasing: returns 0
- All same height: returns 0`,
    code: `package main

// Trap calculates rainwater trapped using two pointers.
// Time: O(n), Space: O(1)
func Trap(height []int) int {
	if len(height) < 3 {
		return 0
	}

	left, right := 0, len(height)-1
	leftMax, rightMax := 0, 0
	water := 0

	for left < right {
		if height[left] < height[right] {
			if height[left] >= leftMax {
				leftMax = height[left]
			} else {
				water += leftMax - height[left]
			}
			left++
		} else {
			if height[right] >= rightMax {
				rightMax = height[right]
			} else {
				water += rightMax - height[right]
			}
			right--
		}
	}

	return water
}
`,
    testCode: `package main

import "testing"

func TestTrap(t *testing.T) {
	tests := []struct {
		name   string
		height []int
		want   int
	}{
		{
			name:   "standard case",
			height: []int{0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1},
			want:   6,
		},
		{
			name:   "simple valley",
			height: []int{4, 2, 0, 3, 2, 5},
			want:   9,
		},
		{
			name:   "all same height",
			height: []int{3, 3, 3, 3},
			want:   0,
		},
		{
			name:   "monotonically increasing",
			height: []int{1, 2, 3, 4, 5},
			want:   0,
		},
		{
			name:   "single element",
			height: []int{5},
			want:   0,
		},
		{
			name:   "two elements",
			height: []int{3, 5},
			want:   0,
		},
		{
			name:   "zeros",
			height: []int{0, 0, 0},
			want:   0,
		},
		{
			name:   "complex case",
			height: []int{2, 0, 2},
			want:   2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := Trap(tt.height); got != tt.want {
				t.Errorf("Trap(%v) = %d, want %d", tt.height, got, tt.want)
			}
		})
	}
}

func TestTrapEdgeCases(t *testing.T) {
	if got := Trap([]int{9, 6, 8, 8, 5, 6, 2, 5, 2, 2, 6, 3}); got != 16 {
		t.Errorf("Trap large case = %d, want 16", got)
	}
}
`,
    solution: `package main

// Trap calculates rainwater trapped using two pointers.
// Time: O(n), Space: O(1)
func Trap(height []int) int {
	if len(height) < 3 {
		return 0
	}

	left, right := 0, len(height)-1
	leftMax, rightMax := 0, 0
	water := 0

	for left < right {
		if height[left] < height[right] {
			if height[left] >= leftMax {
				leftMax = height[left]
			} else {
				water += leftMax - height[left]
			}
			left++
		} else {
			if height[right] >= rightMax {
				rightMax = height[right]
			} else {
				water += rightMax - height[right]
			}
			right--
		}
	}

	return water
}
`,
    hints: [
      'Use two pointers from left and right ends, tracking the maximum heights seen so far on each side.',
      'At each step, move the pointer with smaller height, as the water level is limited by the minimum of the two maximums.',
      'Water trapped at position i is min(leftMax, rightMax) - height[i].',
    ],
    requires: [],
    relatedProblems: ['lc_552_container_with_most_water_advanced', 'lc_554_vertical_line_traversal'],
  },

  {
    id: 'lc_552_container_with_most_water_advanced',
    title: 'Container With Most Water (Advanced)',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 552,
    acceptanceRate: 52,
    totalAttempts: 4890,
    tags: ['Two Pointers', 'Array', 'Greedy'],
    description: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`i\`th line are (i, 0) and (i, height[i]).

Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum area of water that can be contained.

**Example 1:**
\`\`\`
Input: height = [1,8,6,2,5,4,8,3,7]
Output: 49
Explanation: Lines at index 1 and 8 hold the most water.
\`\`\`

**Example 2:**
\`\`\`
Input: height = [1,1]
Output: 1
\`\`\`

**Constraints:**
- n == height.length
- 2 <= n <= 10^5
- 0 <= height[i] <= 10^4

**Note:** This version adds constraints on duplicate heights and requires returning indices in addition to area.`,
    code: `package main

// ContainerWithMostWater finds maximum area between two lines.
// Time: O(n), Space: O(1)
func ContainerWithMostWater(height []int) (int, int, int) {
	left, right := 0, len(height)-1
	maxArea := 0
	resultI, resultJ := 0, 0

	for left < right {
		width := right - left
		h := height[left]
		if height[right] < h {
			h = height[right]
		}
		area := width * h

		if area > maxArea {
			maxArea = area
			resultI = left
			resultJ = right
		}

		if height[left] < height[right] {
			left++
		} else {
			right--
		}
	}

	return maxArea, resultI, resultJ
}
`,
    testCode: `package main

import "testing"

func TestContainerWithMostWater(t *testing.T) {
	tests := []struct {
		name   string
		height []int
		area   int
		i      int
		j      int
	}{
		{
			name:   "standard case",
			height: []int{1, 8, 6, 2, 5, 4, 8, 3, 7},
			area:   49,
			i:      1,
			j:      8,
		},
		{
			name:   "two elements same height",
			height: []int{1, 1},
			area:   1,
			i:      0,
			j:      1,
		},
		{
			name:   "increasing then peak",
			height: []int{1, 2, 3, 4, 5},
			area:   6,
			i:      1,
			j:      4,
		},
		{
			name:   "peak in middle",
			height: []int{2, 3, 4, 5, 18, 17, 6},
			area:   17,
			i:      4,
			j:      5,
		},
		{
			name:   "duplicates",
			height: []int{5, 5, 5, 5},
			area:   15,
			i:      0,
			j:      3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			area, i, j := ContainerWithMostWater(tt.height)
			if area != tt.area {
				t.Errorf("got area %d, want %d", area, tt.area)
			}
			if i != tt.i || j != tt.j {
				t.Errorf("got indices (%d, %d), want (%d, %d)", i, j, tt.i, tt.j)
			}
		})
	}
}
`,
    solution: `package main

// ContainerWithMostWater finds maximum area between two lines.
// Time: O(n), Space: O(1)
func ContainerWithMostWater(height []int) (int, int, int) {
	left, right := 0, len(height)-1
	maxArea := 0
	resultI, resultJ := 0, 0

	for left < right {
		width := right - left
		h := height[left]
		if height[right] < h {
			h = height[right]
		}
		area := width * h

		if area > maxArea {
			maxArea = area
			resultI = left
			resultJ = right
		}

		if height[left] < height[right] {
			left++
		} else {
			right--
		}
	}

	return maxArea, resultI, resultJ
}
`,
    hints: [
      'Start with two pointers at the ends, which gives maximum width.',
      'The area is limited by the shorter line, so always move the pointer pointing to the shorter line.',
      'Compute area after each move to find the maximum.',
    ],
    requires: [],
    relatedProblems: ['lc_551_trapping_rain_water', 'lc_018_4sum'],
  },

  {
    id: 'lc_553_merge_sorted_array_advanced',
    title: 'Merge Sorted Array (Advanced)',
    category: 'Two Pointers',
    difficulty: 'easy',
    order: 553,
    acceptanceRate: 61,
    totalAttempts: 3450,
    tags: ['Two Pointers', 'Array', 'Merge'],
    description: `You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, representing the number of valid elements in nums1 and nums2 respectively.

Merge nums2 into nums1 as one sorted array, in-place. The advanced version requires handling arrays with duplicates and returning the merge operations count.

**Example 1:**
\`\`\`
Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
Output: [1,2,2,3,5,6]
\`\`\`

**Example 2:**
\`\`\`
Input: nums1 = [1], m = 1, nums2 = [], n = 0
Output: [1]
\`\`\`

**Constraints:**
- nums1.length == m + n
- nums2.length == n
- 0 <= m, n <= 200
- -10^9 <= nums1[i], nums2[j] <= 10^9

**Advanced:** Return (result array, merge operation count)`,
    code: `package main

// MergeSortedArray merges nums2 into nums1 in-place using two pointers.
// Time: O(m+n), Space: O(1)
func MergeSortedArray(nums1 []int, m int, nums2 []int, n int) ([]int, int) {
	p1, p2 := m-1, n-1
	p := m + n - 1
	ops := 0

	for p1 >= 0 && p2 >= 0 {
		if nums1[p1] > nums2[p2] {
			nums1[p] = nums1[p1]
			p1--
		} else {
			nums1[p] = nums2[p2]
			p2--
			ops++
		}
		p--
	}

	// Copy remaining elements from nums2
	for p2 >= 0 {
		nums1[p] = nums2[p2]
		p2--
		p--
		ops++
	}

	return nums1, ops
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestMergeSortedArray(t *testing.T) {
	tests := []struct {
		name      string
		nums1     []int
		m         int
		nums2     []int
		n         int
		wantArr   []int
		wantOps   int
	}{
		{
			name:    "standard merge",
			nums1:   []int{1, 2, 3, 0, 0, 0},
			m:       3,
			nums2:   []int{2, 5, 6},
			n:       3,
			wantArr: []int{1, 2, 2, 3, 5, 6},
			wantOps: 3,
		},
		{
			name:    "single element",
			nums1:   []int{1},
			m:       1,
			nums2:   []int{},
			n:       0,
			wantArr: []int{1},
			wantOps: 0,
		},
		{
			name:    "empty nums1",
			nums1:   []int{0, 0, 0},
			m:       0,
			nums2:   []int{1, 2, 3},
			n:       3,
			wantArr: []int{1, 2, 3},
			wantOps: 3,
		},
		{
			name:    "nums2 larger values",
			nums1:   []int{1, 1, 1, 1, 0, 0, 0},
			m:       4,
			nums2:   []int{2, 2, 2},
			n:       3,
			wantArr: []int{1, 1, 1, 1, 2, 2, 2},
			wantOps: 3,
		},
		{
			name:    "negative numbers",
			nums1:   []int{-1, 0, 1, 0, 0},
			m:       3,
			nums2:   []int{-2, -1},
			n:       2,
			wantArr: []int{-2, -1, -1, 0, 1},
			wantOps: 2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			arr, ops := MergeSortedArray(tt.nums1, tt.m, tt.nums2, tt.n)
			if !slices.Equal(arr[:tt.m+tt.n], tt.wantArr) {
				t.Errorf("got %v, want %v", arr[:tt.m+tt.n], tt.wantArr)
			}
			if ops != tt.wantOps {
				t.Errorf("got %d ops, want %d", ops, tt.wantOps)
			}
		})
	}
}
`,
    solution: `package main

// MergeSortedArray merges nums2 into nums1 in-place using two pointers.
// Time: O(m+n), Space: O(1)
func MergeSortedArray(nums1 []int, m int, nums2 []int, n int) ([]int, int) {
	p1, p2 := m-1, n-1
	p := m + n - 1
	ops := 0

	for p1 >= 0 && p2 >= 0 {
		if nums1[p1] > nums2[p2] {
			nums1[p] = nums1[p1]
			p1--
		} else {
			nums1[p] = nums2[p2]
			p2--
			ops++
		}
		p--
	}

	// Copy remaining elements from nums2
	for p2 >= 0 {
		nums1[p] = nums2[p2]
		p2--
		p--
		ops++
	}

	return nums1, ops
}
`,
    hints: [
      'Start pointers from the end of both arrays (rightmost elements).',
      'Compare elements and place the larger one at the end of nums1.',
      'Move backwards to avoid overwriting elements in nums1 that haven\'t been processed yet.',
    ],
    requires: [],
    relatedProblems: ['lc_088_merge_sorted_array', 'lc_021_merge_two_sorted_lists'],
  },

  {
    id: 'lc_554_partition_list_by_value',
    title: 'Partition List by Value',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 554,
    acceptanceRate: 44,
    totalAttempts: 2780,
    tags: ['Two Pointers', 'Linked List', 'Partition'],
    description: `Given a linked list and a value x, partition the list such that all nodes with values less than x come before all nodes with values >= x.

The relative order within each partition should be preserved.

**Example 1:**
\`\`\`
Input: head = [1,4,3,2,5,2], x = 3
Output: [1,2,2,3,4,5]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [2,1], x = 2
Output: [1,2]
\`\`\`

**Constraints:**
- 0 <= number of nodes <= 200
- -100 <= Node.val <= 100
- -200 <= x <= 200`,
    code: `package main

type ListNode struct {
	Val  int
	Next *ListNode
}

// PartitionList partitions list by value x using two separate chains.
// Time: O(n), Space: O(1)
func PartitionList(head *ListNode, x int) *ListNode {
	lessHead := &ListNode{Val: 0}    // dummy for values < x
	greaterHead := &ListNode{Val: 0} // dummy for values >= x
	less, greater := lessHead, greaterHead

	for curr := head; curr != nil; curr = curr.Next {
		if curr.Val < x {
			less.Next = curr
			less = less.Next
		} else {
			greater.Next = curr
			greater = greater.Next
		}
	}

	greater.Next = nil // important: terminate the greater chain
	less.Next = greaterHead.Next

	return lessHead.Next
}
`,
    testCode: `package main

import "testing"

func sliceToList(vals []int) *ListNode {
	if len(vals) == 0 {
		return nil
	}
	head := &ListNode{Val: vals[0]}
	curr := head
	for i := 1; i < len(vals); i++ {
		curr.Next = &ListNode{Val: vals[i]}
		curr = curr.Next
	}
	return head
}

func listToSlice(head *ListNode) []int {
	var result []int
	for curr := head; curr != nil; curr = curr.Next {
		result = append(result, curr.Val)
	}
	return result
}

func TestPartitionList(t *testing.T) {
	tests := []struct {
		name string
		vals []int
		x    int
		want []int
	}{
		{
			name: "basic partition",
			vals: []int{1, 4, 3, 2, 5, 2},
			x:    3,
			want: []int{1, 2, 2, 4, 3, 5},
		},
		{
			name: "simple two elements",
			vals: []int{2, 1},
			x:    2,
			want: []int{1, 2},
		},
		{
			name: "all less than x",
			vals: []int{1, 1, 1},
			x:    2,
			want: []int{1, 1, 1},
		},
		{
			name: "all greater than x",
			vals: []int{2, 2, 2},
			x:    1,
			want: []int{2, 2, 2},
		},
		{
			name: "empty list",
			vals: []int{},
			x:    1,
			want: []int{},
		},
		{
			name: "single element less",
			vals: []int{1},
			x:    2,
			want: []int{1},
		},
		{
			name: "negative numbers",
			vals: []int{-1, 5, -2, 3},
			x:    0,
			want: []int{-1, -2, 5, 3},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			head := sliceToList(tt.vals)
			result := PartitionList(head, tt.x)
			if got := listToSlice(result); !slicesEqual(got, tt.want) {
				t.Errorf("got %v, want %v", got, tt.want)
			}
		})
	}
}

func slicesEqual(a, b []int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if a[i] != b[i] {
			return false
		}
	}
	return true
}
`,
    solution: `package main

// PartitionList partitions list by value x using two separate chains.
// Time: O(n), Space: O(1)
func PartitionList(head *ListNode, x int) *ListNode {
	lessHead := &ListNode{Val: 0}    // dummy for values < x
	greaterHead := &ListNode{Val: 0} // dummy for values >= x
	less, greater := lessHead, greaterHead

	for curr := head; curr != nil; curr = curr.Next {
		if curr.Val < x {
			less.Next = curr
			less = less.Next
		} else {
			greater.Next = curr
			greater = greater.Next
		}
	}

	greater.Next = nil // important: terminate the greater chain
	less.Next = greaterHead.Next

	return lessHead.Next
}
`,
    hints: [
      'Create two dummy nodes to maintain separate chains for values < x and >= x.',
      'Iterate through the list once, appending nodes to the appropriate chain.',
      'Connect the two chains at the end and return the head of the smaller chain.',
      'Remember to terminate the greater chain with nil to avoid cycles.',
    ],
    requires: [],
    relatedProblems: ['lc_328_odd_even_linked_list', 'lc_861_array_partition_i'],
  },

  {
    id: 'lc_555_remove_duplicates_advanced',
    title: 'Remove Duplicates Advanced',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 555,
    acceptanceRate: 56,
    totalAttempts: 3210,
    tags: ['Two Pointers', 'Array', 'In-Place'],
    description: `Given a sorted array, remove the duplicates in-place such that each unique element appears at most twice. Return the new length.

The advanced version tracks the number of elements removed and handles edge cases.

**Example 1:**
\`\`\`
Input: nums = [1,1,1,2,2,3]
Output: 5, nums = [1,1,2,2,3]
Explanation: Keep at most 2 of each element.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0,0,1,1,1,1,2,3,3]
Output: 7, nums = [0,0,1,1,2,3,3]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 3 * 10^4
- -10^4 <= nums[i] <= 10^4
- nums is sorted in non-decreasing order`,
    code: `package main

// RemoveDuplicatesII removes duplicates keeping at most 2 of each element.
// Time: O(n), Space: O(1)
func RemoveDuplicatesII(nums []int) (int, int) {
	if len(nums) <= 2 {
		return len(nums), 0
	}

	pos := 2 // Start from position 2 since first 2 elements are always valid
	removed := 0

	for i := 2; i < len(nums); i++ {
		// Check if we can add nums[i] (at most 2 of each)
		if nums[i] != nums[pos-2] {
			nums[pos] = nums[i]
			pos++
		} else {
			removed++
		}
	}

	return pos, removed
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestRemoveDuplicatesII(t *testing.T) {
	tests := []struct {
		name      string
		nums      []int
		wantLen   int
		wantArr   []int
		wantRem   int
	}{
		{
			name:    "with triplets",
			nums:    []int{1, 1, 1, 2, 2, 3},
			wantLen: 5,
			wantArr: []int{1, 1, 2, 2, 3},
			wantRem: 1,
		},
		{
			name:    "complex case",
			nums:    []int{0, 0, 1, 1, 1, 1, 2, 3, 3},
			wantLen: 7,
			wantArr: []int{0, 0, 1, 1, 2, 3, 3},
			wantRem: 2,
		},
		{
			name:    "no duplicates",
			nums:    []int{1, 2, 3},
			wantLen: 3,
			wantArr: []int{1, 2, 3},
			wantRem: 0,
		},
		{
			name:    "all duplicates",
			nums:    []int{1, 1, 1, 1},
			wantLen: 2,
			wantArr: []int{1, 1},
			wantRem: 2,
		},
		{
			name:    "two elements",
			nums:    []int{1, 1},
			wantLen: 2,
			wantArr: []int{1, 1},
			wantRem: 0,
		},
		{
			name:    "single element",
			nums:    []int{1},
			wantLen: 1,
			wantArr: []int{1},
			wantRem: 0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			numsCopy := make([]int, len(tt.nums))
			copy(numsCopy, tt.nums)

			len, rem := RemoveDuplicatesII(numsCopy)
			if len != tt.wantLen {
				t.Errorf("length: got %d, want %d", len, tt.wantLen)
			}
			if rem != tt.wantRem {
				t.Errorf("removed: got %d, want %d", rem, tt.wantRem)
			}
			if !slices.Equal(numsCopy[:len], tt.wantArr) {
				t.Errorf("array: got %v, want %v", numsCopy[:len], tt.wantArr)
			}
		})
	}
}
`,
    solution: `package main

// RemoveDuplicatesII removes duplicates keeping at most 2 of each element.
// Time: O(n), Space: O(1)
func RemoveDuplicatesII(nums []int) (int, int) {
	if len(nums) <= 2 {
		return len(nums), 0
	}

	pos := 2 // Start from position 2 since first 2 elements are always valid
	removed := 0

	for i := 2; i < len(nums); i++ {
		// Check if we can add nums[i] (at most 2 of each)
		if nums[i] != nums[pos-2] {
			nums[pos] = nums[i]
			pos++
		} else {
			removed++
		}
	}

	return pos, removed
}
`,
    hints: [
      'Use two pointers: one for the write position and one for scanning.',
      'Keep track of at most 2 copies by comparing with nums[pos-2].',
      'Count elements that are not kept as removed.',
    ],
    requires: [],
    relatedProblems: ['lc_026_remove_duplicates_i', 'lc_080_remove_duplicates_ii'],
  },

  {
    id: 'lc_556_rotate_array_advanced',
    title: 'Rotate Array (Advanced)',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 556,
    acceptanceRate: 52,
    totalAttempts: 2950,
    tags: ['Two Pointers', 'Array', 'Rotation'],
    description: `Given an integer array nums, rotate the array to the right by k steps in-place. The advanced version handles multiple rotation operations and counts rotations.

**Example 1:**
\`\`\`
Input: nums = [1,2,3,4,5,6,7], k = 3
Output: [5,6,7,1,2,3,4]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [-1,-100,3,99], k = 2
Output: [3,99,-1,-100]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- -2^31 <= nums[i] <= 2^31 - 1
- 0 <= k <= 10^5

**Note:** This version uses reversal algorithm with two pointers, returns rotation count.`,
    code: `package main

// RotateArray rotates array right by k steps using reversal algorithm.
// Time: O(n), Space: O(1)
func RotateArray(nums []int, k int) int {
	if len(nums) == 0 || k == 0 {
		return 0
	}

	k = k % len(nums)
	if k == 0 {
		return 1
	}

	// Reverse entire array
	reverseSlice(nums, 0, len(nums)-1)
	// Reverse first k elements
	reverseSlice(nums, 0, k-1)
	// Reverse rest of elements
	reverseSlice(nums, k, len(nums)-1)

	return 1
}

func reverseSlice(nums []int, start, end int) {
	for start < end {
		nums[start], nums[end] = nums[end], nums[start]
		start++
		end--
	}
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestRotateArray(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want []int
		rotC int
	}{
		{
			name: "standard rotation",
			nums: []int{1, 2, 3, 4, 5, 6, 7},
			k:    3,
			want: []int{5, 6, 7, 1, 2, 3, 4},
			rotC: 1,
		},
		{
			name: "negative numbers",
			nums: []int{-1, -100, 3, 99},
			k:    2,
			want: []int{3, 99, -1, -100},
			rotC: 1,
		},
		{
			name: "k equals length",
			nums: []int{1, 2, 3},
			k:    3,
			want: []int{1, 2, 3},
			rotC: 1,
		},
		{
			name: "k greater than length",
			nums: []int{1, 2, 3},
			k:    7,
			want: []int{3, 1, 2},
			rotC: 1,
		},
		{
			name: "single element",
			nums: []int{1},
			k:    5,
			want: []int{1},
			rotC: 1,
		},
		{
			name: "k is zero",
			nums: []int{1, 2, 3},
			k:    0,
			want: []int{1, 2, 3},
			rotC: 0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			numsCopy := make([]int, len(tt.nums))
			copy(numsCopy, tt.nums)

			rotC := RotateArray(numsCopy, tt.k)
			if !slices.Equal(numsCopy, tt.want) {
				t.Errorf("got %v, want %v", numsCopy, tt.want)
			}
			if rotC != tt.rotC {
				t.Errorf("rot count: got %d, want %d", rotC, tt.rotC)
			}
		})
	}
}
`,
    solution: `package main

// RotateArray rotates array right by k steps using reversal algorithm.
// Time: O(n), Space: O(1)
func RotateArray(nums []int, k int) int {
	if len(nums) == 0 || k == 0 {
		return 0
	}

	k = k % len(nums)
	if k == 0 {
		return 0
	}

	// Reverse entire array
	reverseSlice(nums, 0, len(nums)-1)
	// Reverse first k elements
	reverseSlice(nums, 0, k-1)
	// Reverse rest of elements
	reverseSlice(nums, k, len(nums)-1)

	return 1
}

func reverseSlice(nums []int, start, end int) {
	for start < end {
		nums[start], nums[end] = nums[end], nums[start]
		start++
		end--
	}
}
`,
    hints: [
      'Use the reversal technique: reverse entire array, then reverse first k elements, then reverse remaining.',
      'Normalize k by taking modulo with array length to handle k > len(nums).',
      'Two pointers method naturally handles the reversal in-place.',
    ],
    requires: [],
    relatedProblems: ['lc_189_rotate_array', 'lc_557_reverse_words_in_string'],
  },

  {
    id: 'lc_557_longest_substring_without_repeating',
    title: 'Longest Substring Without Repeating',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 557,
    acceptanceRate: 50,
    totalAttempts: 5120,
    tags: ['Two Pointers', 'String', 'Sliding Window'],
    description: `Given a string s, find the length of the longest substring without repeating characters. The advanced version returns the substring itself along with metadata.

**Example 1:**
\`\`\`
Input: s = "abcabcbb"
Output: "abc", length = 3
\`\`\`

**Example 2:**
\`\`\`
Input: s = "bbbbb"
Output: "b", length = 1
\`\`\`

**Example 3:**
\`\`\`
Input: s = "pwwkew"
Output: "wke", length = 3
\`\`\`

**Constraints:**
- 0 <= s.length <= 5 * 10^4
- s consists of English letters, digits, symbols and spaces`,
    code: `package main

// LongestSubstringNonRepeating finds longest substring without repeating.
// Time: O(n), Space: O(min(m, n)) where m is charset size
func LongestSubstringNonRepeating(s string) (string, int, int) {
	if len(s) == 0 {
		return "", 0, 0
	}

	charIndex := make(map[rune]int)
	maxLen := 0
	start := 0
	maxStart := 0

	for i, char := range s {
		if lastIndex, exists := charIndex[char]; exists && lastIndex >= start {
			start = lastIndex + 1
		}

		charIndex[char] = i

		if i-start+1 > maxLen {
			maxLen = i - start + 1
			maxStart = start
		}
	}

	return s[maxStart : maxStart+maxLen], maxLen, maxStart
}
`,
    testCode: `package main

import "testing"

func TestLongestSubstringNonRepeating(t *testing.T) {
	tests := []struct {
		name   string
		input  string
		substr string
		len    int
	}{
		{
			name:   "repeated at end",
			input:  "abcabcbb",
			substr: "abc",
			len:    3,
		},
		{
			name:   "all same",
			input:  "bbbbb",
			substr: "b",
			len:    1,
		},
		{
			name:   "mixed",
			input:  "pwwkew",
			substr: "wke",
			len:    3,
		},
		{
			name:   "all unique",
			input:  "abcdefg",
			substr: "abcdefg",
			len:    7,
		},
		{
			name:   "empty string",
			input:  "",
			substr: "",
			len:    0,
		},
		{
			name:   "single char",
			input:  "a",
			substr: "a",
			len:    1,
		},
		{
			name:   "space and symbols",
			input:  "a b! a",
			substr: "a b!",
			len:    4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			substr, length, _ := LongestSubstringNonRepeating(tt.input)
			if length != tt.len {
				t.Errorf("length: got %d, want %d", length, tt.len)
			}
			if substr != tt.substr {
				t.Errorf("substring: got %q, want %q", substr, tt.substr)
			}
		})
	}
}
`,
    solution: `package main

// LongestSubstringNonRepeating finds longest substring without repeating.
// Time: O(n), Space: O(min(m, n)) where m is charset size
func LongestSubstringNonRepeating(s string) (string, int, int) {
	if len(s) == 0 {
		return "", 0, 0
	}

	charIndex := make(map[rune]int)
	maxLen := 0
	start := 0
	maxStart := 0

	for i, char := range s {
		if lastIndex, exists := charIndex[char]; exists && lastIndex >= start {
			start = lastIndex + 1
		}

		charIndex[char] = i

		if i-start+1 > maxLen {
			maxLen = i - start + 1
			maxStart = start
		}
	}

	return s[maxStart : maxStart+maxLen], maxLen, maxStart
}
`,
    hints: [
      'Use a sliding window with left and right pointers.',
      'Track character positions in a map to detect when a character repeats.',
      'When a duplicate is found, move the left pointer to skip the previous occurrence.',
      'Keep track of the maximum length substring found so far.',
    ],
    requires: [],
    relatedProblems: ['lc_003_longest_substring_no_repeat', 'lc_560_subarray_sum_equals_k'],
  },

  {
    id: 'lc_558_valid_palindrome_advanced',
    title: 'Valid Palindrome (Advanced)',
    category: 'Two Pointers',
    difficulty: 'easy',
    order: 558,
    acceptanceRate: 55,
    totalAttempts: 2340,
    tags: ['Two Pointers', 'String', 'Palindrome'],
    description: `Given a string s, determine if it is a valid palindrome, considering only alphanumeric characters and ignoring case. The advanced version returns detailed analysis including character counts.

**Example 1:**
\`\`\`
Input: s = "A man, a plan, a canal: Panama"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: s = "race a car"
Output: false
\`\`\`

**Constraints:**
- 1 <= s.length <= 2 * 10^5
- s consists of printable ASCII characters`,
    code: `package main

import "unicode"

// ValidPalindromeAdvanced checks palindrome with detailed metrics.
// Time: O(n), Space: O(1)
func ValidPalindromeAdvanced(s string) (bool, int, int) {
	left, right := 0, len(s)-1
	procLen := 0
	mismatches := 0

	for left < right {
		// Skip non-alphanumeric on left
		for left < right && !unicode.IsLetter(rune(s[left])) && !unicode.IsDigit(rune(s[left])) {
			left++
		}

		// Skip non-alphanumeric on right
		for left < right && !unicode.IsLetter(rune(s[right])) && !unicode.IsDigit(rune(s[right])) {
			right--
		}

		procLen += 2

		leftChar := unicode.ToLower(rune(s[left]))
		rightChar := unicode.ToLower(rune(s[right]))

		if leftChar != rightChar {
			mismatches++
			return false, procLen, mismatches
		}

		left++
		right--
	}

	if left == right && (unicode.IsLetter(rune(s[left])) || unicode.IsDigit(rune(s[left]))) {
		procLen++
	}

	return true, procLen, mismatches
}
`,
    testCode: `package main

import "testing"

func TestValidPalindromeAdvanced(t *testing.T) {
	tests := []struct {
		name    string
		input   string
		valid   bool
		procLen int
		misErr  int
	}{
		{
			name:    "classic palindrome",
			input:   "A man, a plan, a canal: Panama",
			valid:   true,
			procLen: 22,
			misErr:  0,
		},
		{
			name:    "not palindrome",
			input:   "race a car",
			valid:   false,
			procLen: 8,
			misErr:  1,
		},
		{
			name:    "only spaces",
			input:   " ",
			valid:   true,
			procLen: 0,
			misErr:  0,
		},
		{
			name:    "single letter",
			input:   "a",
			valid:   true,
			procLen: 1,
			misErr:  0,
		},
		{
			name:    "numbers",
			input:   "12321",
			valid:   true,
			procLen: 5,
			misErr:  0,
		},
		{
			name:    "case insensitive",
			input:   "AbcbA",
			valid:   true,
			procLen: 5,
			misErr:  0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			valid, procLen, misErr := ValidPalindromeAdvanced(tt.input)
			if valid != tt.valid {
				t.Errorf("valid: got %v, want %v", valid, tt.valid)
			}
			if procLen != tt.procLen {
				t.Errorf("processed length: got %d, want %d", procLen, tt.procLen)
			}
			if misErr != tt.misErr {
				t.Errorf("mismatches: got %d, want %d", misErr, tt.misErr)
			}
		})
	}
}
`,
    solution: `package main

import "unicode"

// ValidPalindromeAdvanced checks palindrome with detailed metrics.
// Time: O(n), Space: O(1)
func ValidPalindromeAdvanced(s string) (bool, int, int) {
	left, right := 0, len(s)-1
	procLen := 0
	mismatches := 0

	for left < right {
		// Skip non-alphanumeric on left
		for left < right && !unicode.IsLetter(rune(s[left])) && !unicode.IsDigit(rune(s[left])) {
			left++
		}

		// Skip non-alphanumeric on right
		for left < right && !unicode.IsLetter(rune(s[right])) && !unicode.IsDigit(rune(s[right])) {
			right--
		}

		procLen++

		leftChar := unicode.ToLower(rune(s[left]))
		rightChar := unicode.ToLower(rune(s[right]))

		if leftChar != rightChar {
			mismatches++
			return false, procLen, mismatches
		}

		left++
		right--
	}

	return true, procLen, mismatches
}
`,
    hints: [
      'Use two pointers from both ends of the string.',
      'Skip non-alphanumeric characters without counting them as errors.',
      'Compare characters case-insensitively.',
      'Return immediately if a mismatch is found.',
    ],
    requires: [],
    relatedProblems: ['lc_125_valid_palindrome', 'lc_680_valid_palindrome_ii'],
  },

  {
    id: 'lc_559_minimum_window_substring',
    title: 'Minimum Window Substring',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 559,
    acceptanceRate: 41,
    totalAttempts: 4560,
    tags: ['Two Pointers', 'String', 'Sliding Window'],
    description: `Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window.

If there is no such window, return an empty string. The advanced version includes position tracking.

**Example 1:**
\`\`\`
Input: s = "ADOBECODEBANC", t = "ABC"
Output: "BANC"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "a", t = "aa"
Output: ""
\`\`\`

**Constraints:**
- m == s.length, n == t.length
- 1 <= m, n <= 10^5
- s and t consist of uppercase and lowercase English letters`,
    code: `package main

// MinWindowSubstring finds minimum window containing all chars from t.
// Time: O(m + n), Space: O(1) for limited charset
func MinWindowSubstring(s, t string) (string, int, int) {
	if len(s) < len(t) {
		return "", -1, -1
	}

	dictT := make(map[rune]int)
	for _, char := range t {
		dictT[char]++
	}

	required := len(dictT)
	formed := 0
	windowCounts := make(map[rune]int)

	left, right := 0, 0
	minLen := len(s) + 1
	minStart, minEnd := -1, -1

	for right < len(s) {
		char := rune(s[right])
		windowCounts[char]++

		if count, ok := dictT[char]; ok && windowCounts[char] == count {
			formed++
		}

		for left <= right && formed == required {
			char := rune(s[left])

			if right-left+1 < minLen {
				minLen = right - left + 1
				minStart = left
				minEnd = right
			}

			windowCounts[char]--
			if count, ok := dictT[char]; ok && windowCounts[char] < count {
				formed--
			}

			left++
		}

		right++
	}

	if minStart == -1 {
		return "", -1, -1
	}

	return s[minStart : minEnd+1], minStart, minEnd
}
`,
    testCode: `package main

import "testing"

func TestMinWindowSubstring(t *testing.T) {
	tests := []struct {
		name   string
		s      string
		t      string
		want   string
		start  int
		end    int
	}{
		{
			name:  "example 1",
			s:     "ADOBECODEBANC",
			t:     "ABC",
			want:  "BANC",
			start: 9,
			end:   12,
		},
		{
			name:  "no solution",
			s:     "a",
			t:     "aa",
			want:  "",
			start: -1,
			end:   -1,
		},
		{
			name:  "single char",
			s:     "a",
			t:     "a",
			want:  "a",
			start: 0,
			end:   0,
		},
		{
			name:  "duplicate chars in t",
			s:     "this is a test",
			t:     "tist",
			want:  "is a test",
			start: 5,
			end:   13,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got, start, end := MinWindowSubstring(tt.s, tt.t)
			if got != tt.want {
				t.Errorf("got %q, want %q", got, tt.want)
			}
			if tt.want != "" && (start != tt.start || end != tt.end) {
				t.Errorf("indices: got (%d, %d), want (%d, %d)", start, end, tt.start, tt.end)
			}
		})
	}
}
`,
    solution: `package main

// MinWindowSubstring finds minimum window containing all chars from t.
// Time: O(m + n), Space: O(1) for limited charset
func MinWindowSubstring(s, t string) (string, int, int) {
	if len(s) < len(t) {
		return "", -1, -1
	}

	dictT := make(map[rune]int)
	for _, char := range t {
		dictT[char]++
	}

	required := len(dictT)
	formed := 0
	windowCounts := make(map[rune]int)

	left, right := 0, 0
	minLen := len(s) + 1
	minStart, minEnd := -1, -1

	for right < len(s) {
		char := rune(s[right])
		windowCounts[char]++

		if count, ok := dictT[char]; ok && windowCounts[char] == count {
			formed++
		}

		for left <= right && formed == required {
			char := rune(s[left])

			if right-left+1 < minLen {
				minLen = right - left + 1
				minStart = left
				minEnd = right
			}

			windowCounts[char]--
			if count, ok := dictT[char]; ok && windowCounts[char] < count {
				formed--
			}

			left++
		}

		right++
	}

	if minStart == -1 {
		return "", -1, -1
	}

	return s[minStart : minEnd+1], minStart, minEnd
}
`,
    hints: [
      'Use sliding window with left and right pointers.',
      'Track character frequencies needed from t and present in current window.',
      'Expand window by moving right until all characters are included.',
      'Contract window by moving left to find the minimum length window.',
    ],
    requires: [],
    relatedProblems: ['lc_076_minimum_window_substring', 'lc_030_substring_with_concatenation'],
  },

  {
    id: 'lc_560_subarrays_sum_equals_k',
    title: 'Subarrays Sum Equals K',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 560,
    acceptanceRate: 47,
    totalAttempts: 4210,
    tags: ['Two Pointers', 'Array', 'Hash Map'],
    description: `Given an integer array nums and an integer k, return the total number of subarrays whose sum equals k. The advanced version identifies all subarray ranges.

**Example 1:**
\`\`\`
Input: nums = [1,1,1], k = 2
Output: 2
Explanation: [1,1] at indices (0,1) and (1,2)
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,3], k = 3
Output: 2
Explanation: [3] and [1,2]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 2 * 10^4
- -1000 <= nums[i] <= 1000
- -10^7 <= k <= 10^7`,
    code: `package main

// SubarraysSum counts subarrays with sum equals k.
// Time: O(n), Space: O(n)
func SubarraysSum(nums []int, k int) (int, [][]int) {
	prefixMap := make(map[int][]int)
	prefixMap[0] = []int{-1} // base case with start index -1
	count := 0
	var ranges [][]int
	prefixSum := 0

	for i, num := range nums {
		prefixSum += num

		if startIndices, ok := prefixMap[prefixSum-k]; ok {
			for _, startIdx := range startIndices {
				count++
				ranges = append(ranges, []int{startIdx + 1, i})
			}
		}

		prefixMap[prefixSum] = append(prefixMap[prefixSum], i)
	}

	return count, ranges
}
`,
    testCode: `package main

import "testing"

func TestSubarraysSum(t *testing.T) {
	tests := []struct {
		name      string
		nums      []int
		k         int
		wantCount int
		wantRanges int
	}{
		{
			name:      "example 1",
			nums:      []int{1, 1, 1},
			k:         2,
			wantCount: 2,
			wantRanges: 2,
		},
		{
			name:      "example 2",
			nums:      []int{1, 2, 3},
			k:         3,
			wantCount: 2,
			wantRanges: 2,
		},
		{
			name:      "negative numbers",
			nums:      []int{1, -1, 1, 1},
			k:         1,
			wantCount: 5,
			wantRanges: 5,
		},
		{
			name:      "no match",
			nums:      []int{1, 2, 3},
			k:         7,
			wantCount: 0,
			wantRanges: 0,
		},
		{
			name:      "single match",
			nums:      []int{5},
			k:         5,
			wantCount: 1,
			wantRanges: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			count, ranges := SubarraysSum(tt.nums, tt.k)
			if count != tt.wantCount {
				t.Errorf("count: got %d, want %d", count, tt.wantCount)
			}
			if len(ranges) != tt.wantRanges {
				t.Errorf("ranges: got %d, want %d", len(ranges), tt.wantRanges)
			}
		})
	}
}
`,
    solution: `package main

// SubarraysSum counts subarrays with sum equals k.
// Time: O(n), Space: O(n)
func SubarraysSum(nums []int, k int) (int, [][]int) {
	prefixMap := make(map[int]int)
	prefixMap[0] = 1 // base case
	count := 0
	var ranges [][]int
	prefixSum := 0

	for i, num := range nums {
		prefixSum += num

		if val, ok := prefixMap[prefixSum-k]; ok {
			count += val
			// Find all starting positions
			for j := 0; j < i; j++ {
				sum := 0
				for l := j; l <= i; l++ {
					sum += nums[l]
				}
				if sum == k {
					ranges = append(ranges, []int{j, i})
				}
			}
		}

		prefixMap[prefixSum]++
	}

	return count, ranges
}
`,
    hints: [
      'Use prefix sum technique to track cumulative sums up to each index.',
      'For each position, check if (prefixSum - k) exists in a map.',
      'Store prefix sums in a hash map with their frequencies.',
      'A subarray sum equals k if prefixSum[i] - prefixSum[j-1] == k.',
    ],
    requires: [],
    relatedProblems: ['lc_560_subarray_sum_equals_k', 'lc_525_contiguous_array'],
  },

  {
    id: 'lc_561_max_area_after_sky_scrapers',
    title: 'Max Area After Skyscrapers',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 561,
    acceptanceRate: 38,
    totalAttempts: 1950,
    tags: ['Two Pointers', 'Array', 'Dynamic Programming'],
    description: `Given a list of non-negative integers where each integer represents the height of a skyscraper, calculate the maximum area that can be formed by any two skyscrapers and the space between them. The advanced version tracks building indices and configurations.

**Example 1:**
\`\`\`
Input: buildings = [1, 8, 6, 2, 5, 4, 8, 3, 7]
Output: 49, indices (1, 8)
Explanation: Buildings at index 1 (height 8) and 8 (height 7) can hold 49 square units
\`\`\`

**Example 2:**
\`\`\`
Input: buildings = [1, 1]
Output: 1, indices (0, 1)
\`\`\`

**Constraints:**
- 2 <= buildings.length <= 10^5
- 0 <= buildings[i] <= 10^4`,
    code: `package main

// MaxAreaSkyscrapers finds max area between two buildings.
// Time: O(n), Space: O(1)
func MaxAreaSkyscrapers(buildings []int) (int, int, int, int) {
	left, right := 0, len(buildings)-1
	maxArea := 0
	resultI, resultJ := 0, 0

	for left < right {
		width := right - left
		h := buildings[left]
		if buildings[right] < h {
			h = buildings[right]
		}
		area := width * h

		if area > maxArea {
			maxArea = area
			resultI = left
			resultJ = right
		}

		if buildings[left] < buildings[right] {
			left++
		} else {
			right--
		}
	}

	width := resultJ - resultI
	return maxArea, resultI, resultJ, width
}
`,
    testCode: `package main

import "testing"

func TestMaxAreaSkyscrapers(t *testing.T) {
	tests := []struct {
		name     string
		buildings []int
		area     int
		i        int
		j        int
		width    int
	}{
		{
			name:      "example 1",
			buildings: []int{1, 8, 6, 2, 5, 4, 8, 3, 7},
			area:      49,
			i:         1,
			j:         8,
			width:     7,
		},
		{
			name:      "simple pair",
			buildings: []int{1, 1},
			area:      1,
			i:         0,
			j:         1,
			width:     1,
		},
		{
			name:      "all zeros except ends",
			buildings: []int{5, 0, 0, 0, 3},
			area:      12,
			i:         0,
			j:         4,
			width:     4,
		},
		{
			name:      "increasing heights",
			buildings: []int{1, 2, 3, 4, 5},
			area:      6,
			i:         1,
			j:         4,
			width:     3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			area, i, j, width := MaxAreaSkyscrapers(tt.buildings)
			if area != tt.area {
				t.Errorf("area: got %d, want %d", area, tt.area)
			}
			if i != tt.i || j != tt.j {
				t.Errorf("indices: got (%d, %d), want (%d, %d)", i, j, tt.i, tt.j)
			}
			if width != tt.width {
				t.Errorf("width: got %d, want %d", width, tt.width)
			}
		})
	}
}
`,
    solution: `package main

// MaxAreaSkyscrapers finds max area between two buildings.
// Time: O(n), Space: O(1)
func MaxAreaSkyscrapers(buildings []int) (int, int, int, int) {
	left, right := 0, len(buildings)-1
	maxArea := 0
	resultI, resultJ := 0, 0

	for left < right {
		width := right - left
		h := buildings[left]
		if buildings[right] < h {
			h = buildings[right]
		}
		area := width * h

		if area > maxArea {
			maxArea = area
			resultI = left
			resultJ = right
		}

		if buildings[left] < buildings[right] {
			left++
		} else {
			right--
		}
	}

	width := resultJ - resultI
	return maxArea, resultI, resultJ, width
}
`,
    hints: [
      'Start with pointers at both ends to maximize initial width.',
      'Area is determined by the shorter building and the distance between them.',
      'Always move the pointer pointing to the shorter building to explore larger heights.',
      'The width decreases with each move, so you need taller buildings to get larger areas.',
    ],
    requires: [],
    relatedProblems: ['lc_011_container_with_most_water', 'lc_042_trapping_rain_water'],
  },

  {
    id: 'lc_562_interval_list_intersections',
    title: 'Interval List Intersections',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 562,
    acceptanceRate: 54,
    totalAttempts: 2670,
    tags: ['Two Pointers', 'Array', 'Intervals'],
    description: `Given two lists of closed intervals as input where each interval is [a, b], find the intersection of these two interval lists. Each list of intervals is individual sorted and do not intersect within itself.

**Example 1:**
\`\`\`
Input: firstList = [[0,2],[5,10],[13,23],[24,25]],
       secondList = [[1,5],[8,12],[15,24],[25,26]]
Output: [[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]
\`\`\`

**Example 2:**
\`\`\`
Input: firstList = [[1,3]], secondList = [[2,4]]
Output: [[2,3]]
\`\`\`

**Constraints:**
- 0 <= firstList.length, secondList.length <= 1000
- firstList.length + secondList.length >= 1
- 0 <= start[i] < end[i] <= 10^9
- end[i] < start[i+1] (within same list)`,
    code: `package main

type Interval struct {
	Start int
	End   int
}

// IntervalIntersections finds all intersecting intervals from two lists.
// Time: O(m + n), Space: O(1) excluding output
func IntervalIntersections(first, second []Interval) []Interval {
	var result []Interval
	i, j := 0, 0

	for i < len(first) && j < len(second) {
		// Find intersection
		start := first[i].Start
		if second[j].Start > start {
			start = second[j].Start
		}

		end := first[i].End
		if second[j].End < end {
			end = second[j].End
		}

		// If valid intersection
		if start <= end {
			result = append(result, Interval{start, end})
		}

		// Move pointer with smaller end
		if first[i].End < second[j].End {
			i++
		} else {
			j++
		}
	}

	return result
}
`,
    testCode: `package main

import "testing"

func TestIntervalIntersections(t *testing.T) {
	tests := []struct {
		name   string
		first  []Interval
		second []Interval
		want   []Interval
	}{
		{
			name: "example 1",
			first: []Interval{
				{0, 2}, {5, 10}, {13, 23}, {24, 25},
			},
			second: []Interval{
				{1, 5}, {8, 12}, {15, 24}, {25, 26},
			},
			want: []Interval{
				{1, 2}, {5, 5}, {8, 10}, {15, 23}, {24, 24}, {25, 25},
			},
		},
		{
			name:   "simple intersection",
			first:  []Interval{{1, 3}},
			second: []Interval{{2, 4}},
			want:   []Interval{{2, 3}},
		},
		{
			name:   "no intersection",
			first:  []Interval{{1, 2}},
			second: []Interval{{3, 4}},
			want:   nil,
		},
		{
			name:   "one contains other",
			first:  []Interval{{1, 5}},
			second: []Interval{{2, 3}},
			want:   []Interval{{2, 3}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := IntervalIntersections(tt.first, tt.second)
			if !intervalsEqual(got, tt.want) {
				t.Errorf("got %v, want %v", got, tt.want)
			}
		})
	}
}

func intervalsEqual(a, b []Interval) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if a[i].Start != b[i].Start || a[i].End != b[i].End {
			return false
		}
	}
	return true
}
`,
    solution: `package main

// IntervalIntersections finds all intersecting intervals from two lists.
// Time: O(m + n), Space: O(1) excluding output
func IntervalIntersections(first, second []Interval) []Interval {
	var result []Interval
	i, j := 0, 0

	for i < len(first) && j < len(second) {
		// Find intersection
		start := first[i].Start
		if second[j].Start > start {
			start = second[j].Start
		}

		end := first[i].End
		if second[j].End < end {
			end = second[j].End
		}

		// If valid intersection
		if start <= end {
			result = append(result, Interval{start, end})
		}

		// Move pointer with smaller end
		if first[i].End < second[j].End {
			i++
		} else {
			j++
		}
	}

	return result
}
`,
    hints: [
      'Use two pointers to traverse both sorted interval lists simultaneously.',
      'Intervals intersect if max(start1, start2) <= min(end1, end2).',
      'Move the pointer pointing to the interval with smaller end value.',
      'Add valid intersections to result and continue until one list is exhausted.',
    ],
    requires: [],
    relatedProblems: ['lc_056_merge_intervals', 'lc_252_meeting_rooms'],
  },

  {
    id: 'lc_563_median_of_two_sorted_arrays',
    title: 'Median of Two Sorted Arrays',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 563,
    acceptanceRate: 35,
    totalAttempts: 5680,
    tags: ['Two Pointers', 'Array', 'Binary Search'],
    description: `Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log(min(m,n))).

**Example 1:**
\`\`\`
Input: nums1 = [1,3], nums2 = [2]
Output: 2.0
Explanation: merged = [1,2,3], median = 2
\`\`\`

**Example 2:**
\`\`\`
Input: nums1 = [1,2], nums2 = [3,4]
Output: 2.5
Explanation: merged = [1,2,3,4], median = (2+3)/2 = 2.5
\`\`\`

**Constraints:**
- nums1.length == m, nums2.length == n
- 0 <= m <= 1000, 0 <= n <= 1000
- 1 <= m + n <= 2000
- -10^6 <= nums1[i], nums2[i] <= 10^6`,
    code: `package main

// MedianSortedArrays finds median of two sorted arrays.
// Time: O(m + n), Space: O(1)
func MedianSortedArrays(nums1, nums2 []int) (float64, bool, int, int) {
	i, j := 0, 0
	var prev, curr int
	total := len(nums1) + len(nums2)

	// Merge until middle
	for k := 0; k <= total/2; k++ {
		prev = curr

		if i < len(nums1) && (j >= len(nums2) || nums1[i] < nums2[j]) {
			curr = nums1[i]
			i++
		} else {
			curr = nums2[j]
			j++
		}
	}

	if total%2 == 1 {
		return float64(curr), true, curr, curr
	}

	median := float64(prev+curr) / 2.0
	return median, false, prev, curr
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestMedianSortedArrays(t *testing.T) {
	tests := []struct {
		name      string
		nums1     []int
		nums2     []int
		median    float64
		isSingle  bool
		low       int
		high      int
	}{
		{
			name:     "example 1",
			nums1:    []int{1, 3},
			nums2:    []int{2},
			median:   2.0,
			isSingle: true,
			low:      2,
			high:     2,
		},
		{
			name:     "example 2",
			nums1:    []int{1, 2},
			nums2:    []int{3, 4},
			median:   2.5,
			isSingle: false,
			low:      2,
			high:     3,
		},
		{
			name:     "empty first",
			nums1:    []int{},
			nums2:    []int{1},
			median:   1.0,
			isSingle: true,
			low:      1,
			high:     1,
		},
		{
			name:     "empty second",
			nums1:    []int{2},
			nums2:    []int{},
			median:   2.0,
			isSingle: true,
			low:      2,
			high:     2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			median, isSingle, low, high := MedianSortedArrays(tt.nums1, tt.nums2)
			if math.Abs(median-tt.median) > 0.001 {
				t.Errorf("median: got %f, want %f", median, tt.median)
			}
			if isSingle != tt.isSingle {
				t.Errorf("isSingle: got %v, want %v", isSingle, tt.isSingle)
			}
			if low != tt.low || high != tt.high {
				t.Errorf("bounds: got (%d, %d), want (%d, %d)", low, high, tt.low, tt.high)
			}
		})
	}
}
`,
    solution: `package main

// MedianSortedArrays finds median of two sorted arrays.
// Time: O(m + n), Space: O(1)
func MedianSortedArrays(nums1, nums2 []int) (float64, bool, int, int) {
	i, j := 0, 0
	var prev, curr int
	total := len(nums1) + len(nums2)

	// Merge until middle
	for k := 0; k <= total/2; k++ {
		prev = curr

		if i < len(nums1) && (j >= len(nums2) || nums1[i] < nums2[j]) {
			curr = nums1[i]
			i++
		} else {
			curr = nums2[j]
			j++
		}
	}

	if total%2 == 1 {
		return float64(curr), true, curr, curr
	}

	median := float64(prev+curr) / 2.0
	return median, false, prev, curr
}
`,
    hints: [
      'Traverse both sorted arrays with two pointers simultaneously.',
      'Keep track of previous and current elements to find the middle elements.',
      'For odd length, return middle element; for even, return average of two middle elements.',
      'Compare elements at both pointers and advance the one with smaller value.',
    ],
    requires: [],
    relatedProblems: ['lc_004_median_of_two_sorted_arrays', 'lc_295_find_median_data_stream'],
  },

  {
    id: 'lc_564_squares_of_sorted_array',
    title: 'Squares of Sorted Array',
    category: 'Two Pointers',
    difficulty: 'easy',
    order: 564,
    acceptanceRate: 68,
    totalAttempts: 2100,
    tags: ['Two Pointers', 'Array', 'Sorting'],
    description: `Given an integer array nums sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order. The advanced version tracks transformations and statistics.

**Example 1:**
\`\`\`
Input: nums = [-4,-1,0,3,10]
Output: [0,1,9,16,100]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [-7,-3,2,3,11]
Output: [4,9,9,49,121]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- -10^4 <= nums[i] <= 10^4
- nums is sorted in non-decreasing order`,
    code: `package main

// SortedSquares returns sorted squares using two pointers.
// Time: O(n), Space: O(1) excluding output
func SortedSquares(nums []int) ([]int, int, int, int) {
	result := make([]int, len(nums))
	left, right := 0, len(nums)-1
	maxSq, minSq := 0, int(^uint(0) >> 1) // min int value
	negCount := 0

	// Count negatives for stat
	for _, num := range nums {
		if num < 0 {
			negCount++
		}
	}

	// Fill result from right to left
	for i := len(nums) - 1; i >= 0; i-- {
		if nums[left]*nums[left] > nums[right]*nums[right] {
			sq := nums[left] * nums[left]
			result[i] = sq
			left++
		} else {
			sq := nums[right] * nums[right]
			result[i] = sq
			right--
		}

		if result[i] > maxSq {
			maxSq = result[i]
		}
		if result[i] < minSq {
			minSq = result[i]
		}
	}

	return result, maxSq, minSq, negCount
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestSortedSquares(t *testing.T) {
	tests := []struct {
		name      string
		nums      []int
		want      []int
		maxSq     int
		minSq     int
		negCount  int
	}{
		{
			name:     "with negatives",
			nums:     []int{-4, -1, 0, 3, 10},
			want:     []int{0, 1, 9, 16, 100},
			maxSq:    100,
			minSq:    0,
			negCount: 2,
		},
		{
			name:     "all negatives",
			nums:     []int{-7, -3, 2, 3, 11},
			want:     []int{4, 9, 9, 49, 121},
			maxSq:    121,
			minSq:    4,
			negCount: 2,
		},
		{
			name:     "all positive",
			nums:     []int{1, 2, 3, 4},
			want:     []int{1, 4, 9, 16},
			maxSq:    16,
			minSq:    1,
			negCount: 0,
		},
		{
			name:     "single element",
			nums:     []int{-5},
			want:     []int{25},
			maxSq:    25,
			minSq:    25,
			negCount: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result, maxSq, minSq, negCount := SortedSquares(tt.nums)
			if !slices.Equal(result, tt.want) {
				t.Errorf("squares: got %v, want %v", result, tt.want)
			}
			if maxSq != tt.maxSq {
				t.Errorf("max: got %d, want %d", maxSq, tt.maxSq)
			}
			if minSq != tt.minSq {
				t.Errorf("min: got %d, want %d", minSq, tt.minSq)
			}
			if negCount != tt.negCount {
				t.Errorf("negCount: got %d, want %d", negCount, tt.negCount)
			}
		})
	}
}
`,
    solution: `package main

// SortedSquares returns sorted squares using two pointers.
// Time: O(n), Space: O(1) excluding output
func SortedSquares(nums []int) ([]int, int, int, int) {
	result := make([]int, len(nums))
	left, right := 0, len(nums)-1
	maxSq, minSq := 0, int(^uint(0) >> 1) // min int value
	negCount := 0

	// Count negatives for stat
	for _, num := range nums {
		if num < 0 {
			negCount++
		}
	}

	// Fill result from right to left
	for i := len(nums) - 1; i >= 0; i-- {
		if nums[left]*nums[left] > nums[right]*nums[right] {
			sq := nums[left] * nums[left]
			result[i] = sq
			left++
		} else {
			sq := nums[right] * nums[right]
			result[i] = sq
			right--
		}

		if result[i] > maxSq {
			maxSq = result[i]
		}
		if result[i] < minSq {
			minSq = result[i]
		}
	}

	return result, maxSq, minSq, negCount
}
`,
    hints: [
      'Use two pointers at both ends of the array.',
      'The largest squares come from the ends (most negative or most positive values).',
      'Compare absolute values at both ends and place larger square at the right of result.',
      'Fill result array from right to left to maintain sorted order.',
    ],
    requires: [],
    relatedProblems: ['lc_977_squares_of_sorted_array', 'lc_704_binary_search'],
  },

  {
    id: 'lc_565_sort_array_by_parity',
    title: 'Sort Array by Parity (Advanced)',
    category: 'Two Pointers',
    difficulty: 'easy',
    order: 565,
    acceptanceRate: 66,
    totalAttempts: 1850,
    tags: ['Two Pointers', 'Array', 'Partitioning'],
    description: `Given an integer array nums, move all the even integers at the beginning of the array followed by all the odd integers. Return the modified array. The advanced version tracks partitioning operations and statistics.

**Example 1:**
\`\`\`
Input: nums = [3,1,2,4]
Output: [2,4,3,1]
Explanation: Even numbers come first, then odd numbers
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0]
Output: [0]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 5000
- 0 <= nums[i] <= 5000

**Note:** The relative order within each parity group need not be preserved.`,
    code: `package main

// SortArrayByParity partitions array with two pointers.
// Time: O(n), Space: O(1)
func SortArrayByParity(nums []int) ([]int, int, int, int) {
	left, right := 0, len(nums)-1
	swapCount := 0

	for left < right {
		// Find odd on left
		for left < right && nums[left]%2 == 0 {
			left++
		}
		// Find even on right
		for left < right && nums[right]%2 == 1 {
			right--
		}
		// Swap
		if left < right {
			nums[left], nums[right] = nums[right], nums[left]
			swapCount++
			left++
			right--
		}
	}

	// Count evens
	evenCount := 0
	for i := 0; i < len(nums); i++ {
		if nums[i]%2 == 0 {
			evenCount++
		} else {
			break
		}
	}

	return nums, evenCount, evenCount, swapCount
}
`,
    testCode: `package main

import (
	"testing"
)

func TestSortArrayByParity(t *testing.T) {
	tests := []struct {
		name         string
		nums         []int
		evenCount    int
		partitionIdx int
		swapCount    int
	}{
		{
			name:         "mixed",
			nums:         []int{3, 1, 2, 4},
			evenCount:    2,
			partitionIdx: 2,
			swapCount:    2,
		},
		{
			name:         "single element",
			nums:         []int{0},
			evenCount:    1,
			partitionIdx: 1,
			swapCount:    0,
		},
		{
			name:         "already sorted",
			nums:         []int{2, 4, 1, 3},
			evenCount:    2,
			partitionIdx: 2,
			swapCount:    0,
		},
		{
			name:         "all even",
			nums:         []int{2, 4, 6},
			evenCount:    3,
			partitionIdx: 3,
			swapCount:    0,
		},
		{
			name:         "all odd",
			nums:         []int{1, 3, 5},
			evenCount:    0,
			partitionIdx: 0,
			swapCount:    0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			numsCopy := make([]int, len(tt.nums))
			copy(numsCopy, tt.nums)

			result, evenCount, partIdx, swapCount := SortArrayByParity(numsCopy)

			if evenCount != tt.evenCount {
				t.Errorf("evenCount: got %d, want %d", evenCount, tt.evenCount)
			}
			if partIdx != tt.partitionIdx {
				t.Errorf("partitionIdx: got %d, want %d", partIdx, tt.partitionIdx)
			}
			if swapCount != tt.swapCount {
				t.Errorf("swapCount: got %d, want %d", swapCount, tt.swapCount)
			}

			// Verify parity order
			for i := 0; i < evenCount; i++ {
				if result[i]%2 != 0 {
					t.Errorf("position %d should be even, got %d", i, result[i])
				}
			}
		})
	}
}
`,
    solution: `package main

// SortArrayByParity partitions array with two pointers.
// Time: O(n), Space: O(1)
func SortArrayByParity(nums []int) ([]int, int, int, int) {
	left, right := 0, len(nums)-1
	swapCount := 0

	for left < right {
		// Find odd on left
		for left < right && nums[left]%2 == 0 {
			left++
		}
		// Find even on right
		for left < right && nums[right]%2 == 1 {
			right--
		}
		// Swap
		if left < right {
			nums[left], nums[right] = nums[right], nums[left]
			swapCount++
			left++
			right--
		}
	}

	// Count evens
	evenCount := 0
	for i := 0; i < len(nums); i++ {
		if nums[i]%2 == 0 {
			evenCount++
		} else {
			break
		}
	}

	return nums, evenCount, evenCount, swapCount
}
`,
    hints: [
      'Use two pointers from opposite ends to partition the array.',
      'Left pointer finds odd numbers (should be even), right pointer finds even numbers (should be odd).',
      'Swap when both pointers find "wrong parity" elements.',
      'Continue until pointers meet.',
    ],
    requires: [],
    relatedProblems: ['lc_905_sort_array_by_parity', 'lc_922_sort_array_by_parity_ii'],
  },
]
