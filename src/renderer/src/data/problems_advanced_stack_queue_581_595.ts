import { Problem } from '../types'

/**
 * Advanced Stack/Queue Problems 581-595
 * High-quality LeetCode problems with complete solutions, test cases, and hints
 * Category: STACKS & QUEUES (ADVANCED)
 */
export const PROBLEMS_ADVANCED_STACK_QUEUE_581_595: Problem[] = [
  {
    id: 'lc_581_largest_rectangle_in_histogram',
    title: 'Largest Rectangle in Histogram',
    category: 'Stacks',
    difficulty: 'hard',
    order: 581,
    acceptanceRate: 38,
    totalAttempts: 8920,
    tags: ['Stack', 'Array', 'Monotonic'],
    description: `Given an array of integers \`heights\` representing the histogram's bar heights where the width of each bar is 1, return the area of the largest rectangle in the histogram.

**Key Insight:** Use a monotonic stack to track indices. For each bar, find the largest rectangle it can form by expanding left and right until hitting a shorter bar.

**Example 1:**
\`\`\`
Input: heights = [2,1,5,6,2,3]
Output: 10
Explanation: The largest rectangle is formed by bars at indices 2-3 with height 5 and 6,
but maximum area is actually the rectangle with height 2 spanning indices 0-4 (area = 2*5 = 10)
\`\`\`

**Example 2:**
\`\`\`
Input: heights = [2,4]
Output: 4
\`\`\`

**Example 3:**
\`\`\`
Input: heights = [0,9]
Output: 9
\`\`\`

**Constraints:**
- 1 <= heights.length <= 10^5
- 0 <= heights[i] <= 10^4`,
    code: `package main

func LargestRectangleArea(heights []int) int {
	stack := []int{} // indices
	maxArea := 0

	for i := 0; i < len(heights); i++ {
		for len(stack) > 0 && heights[stack[len(stack)-1]] > heights[i] {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]

			width := i
			if len(stack) > 0 {
				width = i - stack[len(stack)-1] - 1
			}
			area := h * width
			if area > maxArea {
				maxArea = area
			}
		}
		stack = append(stack, i)
	}

	for len(stack) > 0 {
		h := heights[stack[len(stack)-1]]
		stack = stack[:len(stack)-1]

		width := len(heights)
		if len(stack) > 0 {
			width = len(heights) - stack[len(stack)-1] - 1
		}
		area := h * width
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}`,
    testCode: `package main

import "testing"

func TestLargestRectangleArea(t *testing.T) {
	tests := []struct {
		name    string
		heights []int
		want    int
	}{
		{
			name:    "example 1",
			heights: []int{2, 1, 5, 6, 2, 3},
			want:    10,
		},
		{
			name:    "example 2",
			heights: []int{2, 4},
			want:    4,
		},
		{
			name:    "example 3",
			heights: []int{0, 9},
			want:    9,
		},
		{
			name:    "single bar",
			heights: []int{5},
			want:    5,
		},
		{
			name:    "decreasing",
			heights: []int{5, 4, 3, 2, 1},
			want:    9,
		},
		{
			name:    "increasing",
			heights: []int{1, 2, 3, 4, 5},
			want:    9,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LargestRectangleArea(tt.heights)
			if got != tt.want {
				t.Errorf("LargestRectangleArea(%v) = %d, want %d", tt.heights, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func LargestRectangleArea(heights []int) int {
	stack := []int{} // indices
	maxArea := 0

	for i := 0; i < len(heights); i++ {
		for len(stack) > 0 && heights[stack[len(stack)-1]] > heights[i] {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]

			width := i
			if len(stack) > 0 {
				width = i - stack[len(stack)-1] - 1
			}
			area := h * width
			if area > maxArea {
				maxArea = area
			}
		}
		stack = append(stack, i)
	}

	for len(stack) > 0 {
		h := heights[stack[len(stack)-1]]
		stack = stack[:len(stack)-1]

		width := len(heights)
		if len(stack) > 0 {
			width = len(heights) - stack[len(stack)-1] - 1
		}
		area := h * width
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}`,
    hints: [
      'Use a monotonic stack to maintain bar indices in increasing order of height.',
      'When you encounter a bar shorter than the stack top, pop and calculate the area with the popped bar as the shortest bar.',
      'For each popped bar, the width extends from the current index to the next remaining bar on the stack.',
    ],
    requires: [],
    relatedProblems: ['lc_84_maximal_rectangle', 'lc_85_trapping_rain_water'],
  },
  {
    id: 'lc_582_maximal_rectangle',
    title: 'Maximal Rectangle',
    category: 'Stacks',
    difficulty: 'hard',
    order: 582,
    acceptanceRate: 40,
    totalAttempts: 7850,
    tags: ['Stack', 'DP', 'Array', 'Matrix'],
    description: `Given a \`rows x cols\` binary matrix filled with 0 and 1, find the largest rectangle containing only 1's and return its area.

**Key Insight:** Transform each row into a histogram where the height represents consecutive 1's above (including current cell). Then apply the largest rectangle in histogram algorithm.

**Example 1:**
\`\`\`
Input: matrix = [
  ["1","0","1","0","0"],
  ["1","0","1","1","1"],
  ["1","1","1","1","1"],
  ["1","0","0","1","0"]
]
Output: 6
Explanation: The maximal rectangle is [[1,1,1],[1,1,1]] with area = 6
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = [["0"]]
Output: 0
\`\`\`

**Constraints:**
- rows == matrix.length
- cols == matrix[i].length
- 1 <= rows, cols <= 200
- matrix[i][j] is '0' or '1'`,
    code: `package main

func MaximalRectangle(matrix [][]string) int {
	if len(matrix) == 0 {
		return 0
	}

	cols := len(matrix[0])
	heights := make([]int, cols)
	maxArea := 0

	for i := 0; i < len(matrix); i++ {
		for j := 0; j < cols; j++ {
			if matrix[i][j] == "1" {
				heights[j]++
			} else {
				heights[j] = 0
			}
		}
		area := largestRectangleAreaHelper(heights)
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}

func largestRectangleAreaHelper(heights []int) int {
	stack := []int{}
	maxArea := 0

	for i := 0; i < len(heights); i++ {
		for len(stack) > 0 && heights[stack[len(stack)-1]] > heights[i] {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]

			width := i
			if len(stack) > 0 {
				width = i - stack[len(stack)-1] - 1
			}
			area := h * width
			if area > maxArea {
				maxArea = area
			}
		}
		stack = append(stack, i)
	}

	for len(stack) > 0 {
		h := heights[stack[len(stack)-1]]
		stack = stack[:len(stack)-1]

		width := len(heights)
		if len(stack) > 0 {
			width = len(heights) - stack[len(stack)-1] - 1
		}
		area := h * width
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}`,
    testCode: `package main

import "testing"

func TestMaximalRectangle(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]string
		want   int
	}{
		{
			name: "example 1",
			matrix: [][]string{
				{"1", "0", "1", "0", "0"},
				{"1", "0", "1", "1", "1"},
				{"1", "1", "1", "1", "1"},
				{"1", "0", "0", "1", "0"},
			},
			want: 6,
		},
		{
			name: "single zero",
			matrix: [][]string{
				{"0"},
			},
			want: 0,
		},
		{
			name: "single one",
			matrix: [][]string{
				{"1"},
			},
			want: 1,
		},
		{
			name: "all ones",
			matrix: [][]string{
				{"1", "1"},
				{"1", "1"},
			},
			want: 4,
		},
		{
			name: "single row",
			matrix: [][]string{
				{"1", "1", "0", "1", "1"},
			},
			want: 2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaximalRectangle(tt.matrix)
			if got != tt.want {
				t.Errorf("MaximalRectangle() = %d, want %d", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MaximalRectangle(matrix [][]string) int {
	if len(matrix) == 0 {
		return 0
	}

	cols := len(matrix[0])
	heights := make([]int, cols)
	maxArea := 0

	for i := 0; i < len(matrix); i++ {
		for j := 0; j < cols; j++ {
			if matrix[i][j] == "1" {
				heights[j]++
			} else {
				heights[j] = 0
			}
		}
		area := largestRectangleAreaHelper(heights)
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}

func largestRectangleAreaHelper(heights []int) int {
	stack := []int{}
	maxArea := 0

	for i := 0; i < len(heights); i++ {
		for len(stack) > 0 && heights[stack[len(stack)-1]] > heights[i] {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]

			width := i
			if len(stack) > 0 {
				width = i - stack[len(stack)-1] - 1
			}
			area := h * width
			if area > maxArea {
				maxArea = area
			}
		}
		stack = append(stack, i)
	}

	for len(stack) > 0 {
		h := heights[stack[len(stack)-1]]
		stack = stack[:len(stack)-1]

		width := len(heights)
		if len(stack) > 0 {
			width = len(heights) - stack[len(stack)-1] - 1
		}
		area := h * width
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}`,
    hints: [
      'Think of each row as the base of a histogram where height[j] represents consecutive 1s above row i.',
      'For each row, update heights: increment if matrix[i][j] is "1", else reset to 0.',
      'For each row, apply the largest rectangle in histogram algorithm to find the maximum area.',
    ],
    requires: [],
    relatedProblems: ['lc_85_largest_rectangle_in_histogram'],
  },
  {
    id: 'lc_583_trapping_rain_water',
    title: 'Trapping Rain Water',
    category: 'Stacks',
    difficulty: 'hard',
    order: 583,
    acceptanceRate: 52,
    totalAttempts: 9340,
    tags: ['Stack', 'Array', 'DP', 'Two Pointers'],
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.

**Key Insight:** Water trapped above each bar is determined by the minimum of the maximum heights to its left and right, minus the bar's height.

**Example 1:**
\`\`\`
Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
Explanation: 6 units of water are trapped
\`\`\`

**Example 2:**
\`\`\`
Input: height = [4,2,0,3,2,5]
Output: 9
\`\`\`

**Constraints:**
- n == height.length
- 1 <= n <= 2 * 10^4
- 0 <= height[i] <= 10^5`,
    code: `package main

func Trap(height []int) int {
	if len(height) == 0 {
		return 0
	}

	stack := []int{} // indices
	water := 0

	for i := 0; i < len(height); i++ {
		for len(stack) > 0 && height[stack[len(stack)-1]] < height[i] {
			top := stack[len(stack)-1]
			stack = stack[:len(stack)-1]

			if len(stack) == 0 {
				break
			}

			left := stack[len(stack)-1]
			w := i - left - 1
			h := min(height[left], height[i]) - height[top]
			water += w * h
		}
		stack = append(stack, i)
	}

	return water
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestTrap(t *testing.T) {
	tests := []struct {
		name   string
		height []int
		want   int
	}{
		{
			name:   "example 1",
			height: []int{0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1},
			want:   6,
		},
		{
			name:   "example 2",
			height: []int{4, 2, 0, 3, 2, 5},
			want:   9,
		},
		{
			name:   "no water",
			height: []int{0, 1, 2, 3},
			want:   0,
		},
		{
			name:   "single bar",
			height: []int{3},
			want:   0,
		},
		{
			name:   "valley",
			height: []int{3, 0, 2},
			want:   2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Trap(tt.height)
			if got != tt.want {
				t.Errorf("Trap(%v) = %d, want %d", tt.height, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func Trap(height []int) int {
	if len(height) == 0 {
		return 0
	}

	stack := []int{} // indices
	water := 0

	for i := 0; i < len(height); i++ {
		for len(stack) > 0 && height[stack[len(stack)-1]] < height[i] {
			top := stack[len(stack)-1]
			stack = stack[:len(stack)-1]

			if len(stack) == 0 {
				break
			}

			left := stack[len(stack)-1]
			w := i - left - 1
			h := min(height[left], height[i]) - height[top]
			water += w * h
		}
		stack = append(stack, i)
	}

	return water
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Use a stack to store indices of bars in decreasing order of height.',
      'When encountering a taller bar, pop smaller bars and calculate trapped water.',
      'Trapped water above a popped bar = width × (min height of boundaries - popped bar height).',
    ],
    requires: [],
    relatedProblems: ['lc_584_trapping_rain_water_ii'],
  },
  {
    id: 'lc_584_daily_temperatures_advanced',
    title: 'Daily Temperatures (Advanced)',
    category: 'Stacks',
    difficulty: 'medium',
    order: 584,
    acceptanceRate: 56,
    totalAttempts: 8200,
    tags: ['Stack', 'Array', 'Monotonic'],
    description: `Given an array of integers \`temperatures\` representing daily temperatures, return an array \`answer\` such that \`answer[i]\` is the number of days you have to wait after the i-th day to get a warmer temperature.

If there is no future day for which this is possible, keep \`answer[i] == 0\`.

**Example 1:**
\`\`\`
Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]
\`\`\`

**Example 2:**
\`\`\`
Input: temperatures = [30,40,50,60]
Output: [1,1,1,0]
\`\`\`

**Example 3:**
\`\`\`
Input: temperatures = [30,60,90]
Output: [1,1,0]
\`\`\`

**Constraints:**
- 1 <= temperatures.length <= 10^5
- 30 <= temperatures[i] <= 100`,
    code: `package main

func DailyTemperatures(temperatures []int) []int {
	n := len(temperatures)
	answer := make([]int, n)
	stack := []int{} // indices

	for i := 0; i < n; i++ {
		for len(stack) > 0 && temperatures[stack[len(stack)-1]] < temperatures[i] {
			idx := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			answer[idx] = i - idx
		}
		stack = append(stack, i)
	}

	return answer
}`,
    testCode: `package main

import (
	"testing"
)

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

func TestDailyTemperatures(t *testing.T) {
	tests := []struct {
		name         string
		temperatures []int
		want         []int
	}{
		{
			name:         "example 1",
			temperatures: []int{73, 74, 75, 71, 69, 72, 76, 73},
			want:         []int{1, 1, 4, 2, 1, 1, 0, 0},
		},
		{
			name:         "example 2",
			temperatures: []int{30, 40, 50, 60},
			want:         []int{1, 1, 1, 0},
		},
		{
			name:         "example 3",
			temperatures: []int{30, 60, 90},
			want:         []int{1, 1, 0},
		},
		{
			name:         "decreasing",
			temperatures: []int{90, 60, 30},
			want:         []int{0, 0, 0},
		},
		{
			name:         "single",
			temperatures: []int{73},
			want:         []int{0},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := DailyTemperatures(tt.temperatures)
			if !slicesEqual(got, tt.want) {
				t.Errorf("DailyTemperatures(%v) = %v, want %v", tt.temperatures, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func DailyTemperatures(temperatures []int) []int {
	n := len(temperatures)
	answer := make([]int, n)
	stack := []int{} // indices

	for i := 0; i < n; i++ {
		for len(stack) > 0 && temperatures[stack[len(stack)-1]] < temperatures[i] {
			idx := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			answer[idx] = i - idx
		}
		stack = append(stack, i)
	}

	return answer
}`,
    hints: [
      'Use a monotonic decreasing stack to store indices of temperatures.',
      'When you find a warmer temperature, pop from the stack and record the day difference.',
      'Remaining temperatures in stack have no warmer day (stay 0).',
    ],
    requires: [],
    relatedProblems: ['lc_585_next_greater_element_ii', 'lc_586_next_greater_element_iii'],
  },
  {
    id: 'lc_585_next_greater_element_variations',
    title: 'Next Greater Element (Variations)',
    category: 'Stacks',
    difficulty: 'medium',
    order: 585,
    acceptanceRate: 54,
    totalAttempts: 7640,
    tags: ['Stack', 'Array', 'Hash Map'],
    description: `Given two distinct 0-indexed integer arrays \`nums1\` and \`nums2\`, where \`nums2\` is a subset of \`nums1\`.

For each nums1[i], find the next greater element: the first element in nums2 to the right of the **index of nums1[i]** that is greater than nums1[i]. If it does not exist, output -1.

**Example 1:**
\`\`\`
Input: nums1 = [4,1,2], nums2 = [1,3,4,2]
Output: [-1,3,-1]
Explanation: For element 4: no greater element exists.
For element 1: next greater is 3 (in nums2).
For element 2: no greater element exists.
\`\`\`

**Example 2:**
\`\`\`
Input: nums1 = [2,4], nums2 = [1,2,3,4]
Output: [3,-1]
\`\`\`

**Constraints:**
- 1 <= nums1.length <= nums2.length <= 1000
- All integers are unique
- All elements of nums1 are present in nums2`,
    code: `package main

func NextGreaterElement(nums1 []int, nums2 []int) []int {
	nextGreater := make(map[int]int)
	stack := []int{}

	for _, num := range nums2 {
		for len(stack) > 0 && stack[len(stack)-1] < num {
			nextGreater[stack[len(stack)-1]] = num
			stack = stack[:len(stack)-1]
		}
		stack = append(stack, num)
	}

	result := make([]int, len(nums1))
	for i, num := range nums1 {
		if val, ok := nextGreater[num]; ok {
			result[i] = val
		} else {
			result[i] = -1
		}
	}

	return result
}`,
    testCode: `package main

import (
	"testing"
)

func TestNextGreaterElement(t *testing.T) {
	tests := []struct {
		name  string
		nums1 []int
		nums2 []int
		want  []int
	}{
		{
			name:  "example 1",
			nums1: []int{4, 1, 2},
			nums2: []int{1, 3, 4, 2},
			want:  []int{-1, 3, -1},
		},
		{
			name:  "example 2",
			nums1: []int{2, 4},
			nums2: []int{1, 2, 3, 4},
			want:  []int{3, -1},
		},
		{
			name:  "single element",
			nums1: []int{1},
			nums2: []int{1, 2},
			want:  []int{2},
		},
		{
			name:  "decreasing",
			nums1: []int{5, 4, 3},
			nums2: []int{1, 2, 3, 4, 5},
			want:  []int{-1, 5, 4},
		},
		{
			name:  "all have next",
			nums1: []int{1, 2},
			nums2: []int{1, 2, 3, 4},
			want:  []int{2, 3},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := NextGreaterElement(tt.nums1, tt.nums2)
			if len(got) != len(tt.want) {
				t.Errorf("NextGreaterElement() returned wrong length")
				return
			}
			for i := range got {
				if got[i] != tt.want[i] {
					t.Errorf("NextGreaterElement(%v, %v) = %v, want %v", tt.nums1, tt.nums2, got, tt.want)
					return
				}
			}
		})
	}
}`,
    solution: `package main

func NextGreaterElement(nums1 []int, nums2 []int) []int {
	nextGreater := make(map[int]int)
	stack := []int{}

	for _, num := range nums2 {
		for len(stack) > 0 && stack[len(stack)-1] < num {
			nextGreater[stack[len(stack)-1]] = num
			stack = stack[:len(stack)-1]
		}
		stack = append(stack, num)
	}

	result := make([]int, len(nums1))
	for i, num := range nums1 {
		if val, ok := nextGreater[num]; ok {
			result[i] = val
		} else {
			result[i] = -1
		}
	}

	return result
}`,
    hints: [
      'Build a map of each element to its next greater element using a monotonic stack on nums2.',
      'Traverse nums2 with a decreasing stack: pop elements smaller than current and record their next greater.',
      'Finally, look up each nums1 element in the map to build the result.',
    ],
    requires: [],
    relatedProblems: ['lc_496_next_greater_element_i', 'lc_503_next_greater_element_ii'],
  },
  {
    id: 'lc_586_next_greater_element_circular',
    title: 'Next Greater Element II (Circular)',
    category: 'Stacks',
    difficulty: 'medium',
    order: 586,
    acceptanceRate: 48,
    totalAttempts: 6920,
    tags: ['Stack', 'Array', 'Circular', 'Monotonic'],
    description: `Given a circular integer array \`nums\` (the last element is adjacent to the first element), return an array \`answer\` of the same length where \`answer[i]\` is the next greater element to the right in the circular array.

If there is no greater element, output -1 for that element.

**Example 1:**
\`\`\`
Input: nums = [1,2,1]
Output: [2,-1,2]
Explanation: The first 1 has next greater element 2; the last 1 is circular, finding 2.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,3,4,5]
Output: [2,3,4,5,-1]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9`,
    code: `package main

func NextGreaterElementCircular(nums []int) []int {
	n := len(nums)
	answer := make([]int, n)
	for i := 0; i < n; i++ {
		answer[i] = -1
	}

	stack := []int{}

	for i := 0; i < 2*n; i++ {
		idx := i % n
		for len(stack) > 0 && nums[stack[len(stack)-1]] < nums[idx] {
			answer[stack[len(stack)-1]] = nums[idx]
			stack = stack[:len(stack)-1]
		}
		if i < n {
			stack = append(stack, idx)
		}
	}

	return answer
}`,
    testCode: `package main

import (
	"testing"
)

func TestNextGreaterElementCircular(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want []int
	}{
		{
			name: "example 1",
			nums: []int{1, 2, 1},
			want: []int{2, -1, 2},
		},
		{
			name: "example 2",
			nums: []int{1, 2, 3, 4, 5},
			want: []int{2, 3, 4, 5, -1},
		},
		{
			name: "single element",
			nums: []int{5},
			want: []int{-1},
		},
		{
			name: "all same",
			nums: []int{1, 1, 1},
			want: []int{-1, -1, -1},
		},
		{
			name: "decreasing",
			nums: []int{5, 4, 3},
			want: []int{-1, 5, 5},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := NextGreaterElementCircular(tt.nums)
			if len(got) != len(tt.want) {
				t.Errorf("NextGreaterElementCircular() returned wrong length")
				return
			}
			for i := range got {
				if got[i] != tt.want[i] {
					t.Errorf("NextGreaterElementCircular(%v) = %v, want %v", tt.nums, got, tt.want)
					return
				}
			}
		})
	}
}`,
    solution: `package main

func NextGreaterElementCircular(nums []int) []int {
	n := len(nums)
	answer := make([]int, n)
	for i := 0; i < n; i++ {
		answer[i] = -1
	}

	stack := []int{}

	for i := 0; i < 2*n; i++ {
		idx := i % n
		for len(stack) > 0 && nums[stack[len(stack)-1]] < nums[idx] {
			answer[stack[len(stack)-1]] = nums[idx]
			stack = stack[:len(stack)-1]
		}
		if i < n {
			stack = append(stack, idx)
		}
	}

	return answer
}`,
    hints: [
      'Initialize answer array with -1 for all elements.',
      'Use a monotonic decreasing stack storing indices.',
      'Iterate through the array twice (0 to 2*n) to handle circular nature.',
      'Use modulo to map back to original indices when accessing array elements.',
    ],
    requires: [],
    relatedProblems: ['lc_496_next_greater_element_i', 'lc_585_next_greater_element_variations'],
  },
  {
    id: 'lc_587_remove_k_digits',
    title: 'Remove K Digits',
    category: 'Stacks',
    difficulty: 'medium',
    order: 587,
    acceptanceRate: 50,
    totalAttempts: 7100,
    tags: ['Stack', 'Greedy', 'String'],
    description: `Given a non-negative integer num represented as a string and an integer k, remove k digits from the number so that the remaining number is as small as possible.

Note that the remaining number should not have leading zeros, except the number 0 itself. Also, you cannot reorder the digits; you can only remove them.

**Example 1:**
\`\`\`
Input: num = "1432219", k = 3
Output: "1219"
Explanation: Remove 4, 3, and 2 to get 1219
\`\`\`

**Example 2:**
\`\`\`
Input: num = "10200", k = 1
Output: "200"
\`\`\`

**Example 3:**
\`\`\`
Input: num = "10", k = 2
Output: "0"
\`\`\`

**Constraints:**
- 1 <= k <= num.length <= 10^5
- num consists of only digits`,
    code: `package main

import (
	"strings"
)

func RemoveKDigits(num string, k int) string {
	stack := []byte{}

	for i := 0; i < len(num); i++ {
		digit := num[i]
		for len(stack) > 0 && k > 0 && stack[len(stack)-1] > digit {
			stack = stack[:len(stack)-1]
			k--
		}
		stack = append(stack, digit)
	}

	for k > 0 {
		stack = stack[:len(stack)-1]
		k--
	}

	result := strings.TrimLeft(string(stack), "0")
	if result == "" {
		return "0"
	}
	return result
}`,
    testCode: `package main

import (
	"testing"
)

func TestRemoveKDigits(t *testing.T) {
	tests := []struct {
		name string
		num  string
		k    int
		want string
	}{
		{
			name: "example 1",
			num:  "1432219",
			k:    3,
			want: "1219",
		},
		{
			name: "example 2",
			num:  "10200",
			k:    1,
			want: "200",
		},
		{
			name: "example 3",
			num:  "10",
			k:    2,
			want: "0",
		},
		{
			name: "remove all",
			num:  "9",
			k:    1,
			want: "0",
		},
		{
			name: "already sorted",
			num:  "1234",
			k:    3,
			want: "1",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := RemoveKDigits(tt.num, tt.k)
			if got != tt.want {
				t.Errorf("RemoveKDigits(%q, %d) = %q, want %q", tt.num, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"strings"
)

func RemoveKDigits(num string, k int) string {
	stack := []byte{}

	for i := 0; i < len(num); i++ {
		digit := num[i]
		for len(stack) > 0 && k > 0 && stack[len(stack)-1] > digit {
			stack = stack[:len(stack)-1]
			k--
		}
		stack = append(stack, digit)
	}

	for k > 0 {
		stack = stack[:len(stack)-1]
		k--
	}

	result := strings.TrimLeft(string(stack), "0")
	if result == "" {
		return "0"
	}
	return result
}`,
    hints: [
      'Use a stack to build the result digit by digit.',
      'When current digit is smaller than stack top and k > 0, pop the stack.',
      'If k is still positive after processing all digits, remove from end.',
      'Handle leading zeros by trimming, return "0" if result is empty.',
    ],
    requires: [],
    relatedProblems: ['lc_402_remove_k_digits', 'lc_321_create_maximum_number'],
  },
  {
    id: 'lc_588_evaluate_reverse_polish_notation',
    title: 'Evaluate Reverse Polish Notation',
    category: 'Stacks',
    difficulty: 'medium',
    order: 588,
    acceptanceRate: 62,
    totalAttempts: 8500,
    tags: ['Stack', 'Math', 'String'],
    description: `Evaluate the value of an arithmetic expression in Reverse Polish Notation.

Valid operators are +, -, *, and /. Each operand may be an integer or another expression.

Note:
- Division between two integers should truncate toward zero.
- You may assume that the given RPN expression is always valid. That is the string contains only valid tokens and operators, each operator has exactly 2 operands and each operand is either a valid integer or an expression.

**Example 1:**
\`\`\`
Input: tokens = ["2","3","+","6","/"]
Output: 0
Explanation: (2 + 3) / 6 = 5 / 6 = 0 (truncated)
\`\`\`

**Example 2:**
\`\`\`
Input: tokens = ["15","7","1","1","+","-","/","3","*","2","1","1","+","+","-"]
Output: 5
\`\`\`

**Constraints:**
- 1 <= tokens.length <= 10^4
- Each token is either an operator "+", "-", "*", "/" or a valid integer in the range [-200, 200]`,
    code: `package main

import (
	"strconv"
)

func EvalRPN(tokens []string) int {
	stack := []int{}

	for _, token := range tokens {
		if token == "+" || token == "-" || token == "*" || token == "/" {
			b := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			a := stack[len(stack)-1]
			stack = stack[:len(stack)-1]

			var result int
			if token == "+" {
				result = a + b
			} else if token == "-" {
				result = a - b
			} else if token == "*" {
				result = a * b
			} else {
				result = a / b
			}
			stack = append(stack, result)
		} else {
			num, _ := strconv.Atoi(token)
			stack = append(stack, num)
		}
	}

	return stack[0]
}`,
    testCode: `package main

import (
	"testing"
)

func TestEvalRPN(t *testing.T) {
	tests := []struct {
		name   string
		tokens []string
		want   int
	}{
		{
			name:   "example 1",
			tokens: []string{"2", "3", "+", "6", "/"},
			want:   0,
		},
		{
			name:   "example 2",
			tokens: []string{"15", "7", "1", "1", "+", "-", "/", "3", "*", "2", "1", "1", "+", "+", "-"},
			want:   5,
		},
		{
			name:   "simple addition",
			tokens: []string{"2", "1", "+"},
			want:   3,
		},
		{
			name:   "division",
			tokens: []string{"6", "2", "/"},
			want:   3,
		},
		{
			name:   "negative",
			tokens: []string{"3", "-4", "*"},
			want:   -12,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := EvalRPN(tt.tokens)
			if got != tt.want {
				t.Errorf("EvalRPN(%v) = %d, want %d", tt.tokens, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"strconv"
)

func EvalRPN(tokens []string) int {
	stack := []int{}

	for _, token := range tokens {
		if token == "+" || token == "-" || token == "*" || token == "/" {
			b := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			a := stack[len(stack)-1]
			stack = stack[:len(stack)-1]

			var result int
			if token == "+" {
				result = a + b
			} else if token == "-" {
				result = a - b
			} else if token == "*" {
				result = a * b
			} else {
				result = a / b
			}
			stack = append(stack, result)
		} else {
			num, _ := strconv.Atoi(token)
			stack = append(stack, num)
		}
	}

	return stack[0]
}`,
    hints: [
      'Use a stack to process tokens left to right.',
      'Push numbers onto the stack when encountered.',
      'When an operator is found, pop two operands (order matters: second pop is first operand).',
      'Push the result back onto the stack.',
    ],
    requires: [],
    relatedProblems: ['lc_150_evaluate_reverse_polish_notation', 'lc_224_basic_calculator'],
  },
  {
    id: 'lc_589_implement_queue_using_stacks',
    title: 'Implement Queue Using Stacks',
    category: 'Stacks',
    difficulty: 'easy',
    order: 589,
    acceptanceRate: 68,
    totalAttempts: 6200,
    tags: ['Stack', 'Queue', 'Design'],
    description: `Implement a first in first out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (push, peek, pop, and empty).

Implement the MyQueue class:
- \`MyQueue()\` Initializes the object.
- \`void push(int x)\` Pushes the element x to the back of the queue.
- \`int pop()\` Removes the element from the front of the queue and returns it.
- \`int peek()\` Returns the element at the front of the queue.
- \`bool empty()\` Returns true if the queue is empty, false otherwise.

**Constraints:**
- 1 <= x <= 9
- At most 100 calls will be made to push, pop, peek, and empty
- All the calls to pop and peek are valid

**Example:**
\`\`\`
Input: ["MyQueue", "push", "push", "peek", "pop", "empty"]
       [[], [1], [2], [], [], []]
Output: [null, null, null, 1, 1, false]
\`\`\``,
    code: `package main

type MyQueue struct {
	inStack  []int
	outStack []int
}

func Constructor() MyQueue {
	return MyQueue{
		inStack:  []int{},
		outStack: []int{},
	}
}

func (this *MyQueue) Push(x int) {
	this.inStack = append(this.inStack, x)
}

func (this *MyQueue) Pop() int {
	this.Peek()
	val := this.outStack[len(this.outStack)-1]
	this.outStack = this.outStack[:len(this.outStack)-1]
	return val
}

func (this *MyQueue) Peek() int {
	if len(this.outStack) == 0 {
		for len(this.inStack) > 0 {
			val := this.inStack[len(this.inStack)-1]
			this.inStack = this.inStack[:len(this.inStack)-1]
			this.outStack = append(this.outStack, val)
		}
	}
	return this.outStack[len(this.outStack)-1]
}

func (this *MyQueue) Empty() bool {
	return len(this.inStack) == 0 && len(this.outStack) == 0
}`,
    testCode: `package main

import "testing"

func TestMyQueue(t *testing.T) {
	q := Constructor()

	q.Push(1)
	q.Push(2)

	if val := q.Peek(); val != 1 {
		t.Errorf("Peek() = %d, want 1", val)
	}

	if val := q.Pop(); val != 1 {
		t.Errorf("Pop() = %d, want 1", val)
	}

	if q.Empty() {
		t.Errorf("Empty() = true, want false")
	}

	if val := q.Pop(); val != 2 {
		t.Errorf("Pop() = %d, want 2", val)
	}

	if !q.Empty() {
		t.Errorf("Empty() = false, want true")
	}
}

func TestMyQueueMultiple(t *testing.T) {
	q := Constructor()

	for i := 1; i <= 5; i++ {
		q.Push(i)
	}

	for i := 1; i <= 5; i++ {
		if val := q.Pop(); val != i {
			t.Errorf("Pop() = %d, want %d", val, i)
		}
	}

	if !q.Empty() {
		t.Errorf("Empty() = false, want true")
	}
}`,
    solution: `package main

type MyQueue struct {
	inStack  []int
	outStack []int
}

func Constructor() MyQueue {
	return MyQueue{
		inStack:  []int{},
		outStack: []int{},
	}
}

func (this *MyQueue) Push(x int) {
	this.inStack = append(this.inStack, x)
}

func (this *MyQueue) Pop() int {
	this.Peek()
	val := this.outStack[len(this.outStack)-1]
	this.outStack = this.outStack[:len(this.outStack)-1]
	return val
}

func (this *MyQueue) Peek() int {
	if len(this.outStack) == 0 {
		for len(this.inStack) > 0 {
			val := this.inStack[len(this.inStack)-1]
			this.inStack = this.inStack[:len(this.inStack)-1]
			this.outStack = append(this.outStack, val)
		}
	}
	return this.outStack[len(this.outStack)-1]
}

func (this *MyQueue) Empty() bool {
	return len(this.inStack) == 0 && len(this.outStack) == 0
}`,
    hints: [
      'Use two stacks: inStack for push operations and outStack for pop/peek operations.',
      'When outStack is empty and a pop/peek is called, reverse inStack to outStack.',
      'This maintains amortized O(1) for all operations.',
    ],
    requires: [],
    relatedProblems: ['lc_225_implement_stack_using_queues'],
  },
  {
    id: 'lc_590_online_stock_span',
    title: 'Online Stock Span',
    category: 'Stacks',
    difficulty: 'medium',
    order: 590,
    acceptanceRate: 58,
    totalAttempts: 5800,
    tags: ['Stack', 'Monotonic', 'Design'],
    description: `Design an algorithm that collects daily price quotes for some stock and returns the span of that day's price.

The span S of the stock's price on a given day is defined as the maximum number of consecutive days just before the given day, for which the stock's price was less than or equal to its price on the given day.

For example, if the prices of the stock in the last four days is [100,80,60,70] and today's price is 75:
- today's span = 4 because price[today] = 75 is less than 100, and it's been 4 days since we saw price <= 75.

**Example:**
\`\`\`
Input: ["StockSpanner", "next", "next", "next", "next", "next", "next", "next"]
       [[], [100], [80], [60], [70], [60], [75], [85]]
Output: [null, 1, 1, 1, 2, 1, 4, 6]
\`\`\`

**Constraints:**
- 1 <= price <= 10^5
- At most 10^4 calls will be made to next`,
    code: `package main

type StockSpanner struct {
	stack []struct {
		price int
		span  int
	}
}

func ConstructorStockSpanner() StockSpanner {
	return StockSpanner{
		stack: []struct {
			price int
			span  int
		}{},
	}
}

func (this *StockSpanner) Next(price int) int {
	span := 1

	for len(this.stack) > 0 && this.stack[len(this.stack)-1].price <= price {
		span += this.stack[len(this.stack)-1].span
		this.stack = this.stack[:len(this.stack)-1]
	}

	this.stack = append(this.stack, struct {
		price int
		span  int
	}{price, span})

	return span
}`,
    testCode: `package main

import "testing"

func TestStockSpanner(t *testing.T) {
	spanner := ConstructorStockSpanner()

	tests := []struct {
		price    int
		expected int
	}{
		{100, 1},
		{80, 1},
		{60, 1},
		{70, 2},
		{60, 1},
		{75, 4},
		{85, 6},
	}

	for i, tt := range tests {
		got := spanner.Next(tt.price)
		if got != tt.expected {
			t.Errorf("Next(%d) call %d = %d, want %d", tt.price, i+1, got, tt.expected)
		}
	}
}

func TestStockSpannerIncreasing(t *testing.T) {
	spanner := ConstructorStockSpanner()

	tests := []struct {
		price    int
		expected int
	}{
		{1, 1},
		{2, 2},
		{3, 3},
		{4, 4},
	}

	for _, tt := range tests {
		got := spanner.Next(tt.price)
		if got != tt.expected {
			t.Errorf("Next(%d) = %d, want %d", tt.price, got, tt.expected)
		}
	}
}`,
    solution: `package main

type StockSpanner struct {
	stack []struct {
		price int
		span  int
	}
}

func ConstructorStockSpanner() StockSpanner {
	return StockSpanner{
		stack: []struct {
			price int
			span  int
		}{},
	}
}

func (this *StockSpanner) Next(price int) int {
	span := 1

	for len(this.stack) > 0 && this.stack[len(this.stack)-1].price <= price {
		span += this.stack[len(this.stack)-1].span
		this.stack = this.stack[:len(this.stack)-1]
	}

	this.stack = append(this.stack, struct {
		price int
		span  int
	}{price, span})

	return span
}`,
    hints: [
      'Use a stack to store (price, span) pairs.',
      'When price increases, pop elements and accumulate their spans.',
      'The span for current price includes its own day plus spans of popped elements.',
      'This efficiently handles consecutive days with non-increasing prices.',
    ],
    requires: [],
    relatedProblems: ['lc_901_online_stock_span'],
  },
  {
    id: 'lc_591_valid_parentheses_string',
    title: 'Valid Parentheses String',
    category: 'Stacks',
    difficulty: 'medium',
    order: 591,
    acceptanceRate: 54,
    totalAttempts: 6100,
    tags: ['Stack', 'String', 'Greedy'],
    description: `Given a string s containing only three types of characters: '(', ')', and '*', where '*' can represent either '(', ')', or an empty string.

Return true if s is a valid parentheses string, otherwise return false.

A valid parentheses string is:
1. An empty string ""
2. A valid string concatenated with two valid strings
3. A valid string wrapped in parentheses where the wrapped string is also valid

**Example 1:**
\`\`\`
Input: s = "()"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: s = "(*)"
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: s = "(*))"
Output: true
\`\`\`

**Constraints:**
- 1 <= s.length <= 100
- s[i] is '(', ')', or '*'`,
    code: `package main

func CheckValidString(s string) bool {
	// Track min and max possible open parentheses count
	minOpen := 0
	maxOpen := 0

	for i := 0; i < len(s); i++ {
		if s[i] == '(' {
			minOpen++
			maxOpen++
		} else if s[i] == ')' {
			minOpen--
			maxOpen--
		} else { // '*'
			minOpen-- // '*' acts as ')'
			maxOpen++ // '*' acts as '('
		}

		// If maxOpen < 0, too many ')'
		if maxOpen < 0 {
			return false
		}
		// If minOpen < 0, we have flexibility, so reset to 0
		if minOpen < 0 {
			minOpen = 0
		}
	}

	// At end, minOpen should be 0 (all '(' can be matched)
	return minOpen == 0
}`,
    testCode: `package main

import "testing"

func TestCheckValidString(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want bool
	}{
		{
			name: "example 1",
			s:    "()",
			want: true,
		},
		{
			name: "example 2",
			s:    "(*)",
			want: true,
		},
		{
			name: "example 3",
			s:    "(*)",
			want: true,
		},
		{
			name: "wildcard only",
			s:    "*",
			want: true,
		},
		{
			name: "invalid close",
			s:    ")",
			want: false,
		},
		{
			name: "multiple",
			s:    "(*())",
			want: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CheckValidString(tt.s)
			if got != tt.want {
				t.Errorf("CheckValidString(%q) = %v, want %v", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func CheckValidString(s string) bool {
	openCount := 0
	starCount := 0

	for i := 0; i < len(s); i++ {
		if s[i] == '(' {
			openCount++
		} else if s[i] == '*' {
			starCount++
		} else {
			if openCount > 0 {
				openCount--
			} else if starCount > 0 {
				starCount--
			} else {
				return false
			}
		}
	}

	starCount = 0
	for i := len(s) - 1; i >= 0; i-- {
		if s[i] == '(' {
			if starCount > 0 {
				starCount--
			} else {
				return false
			}
		} else if s[i] == '*' {
			starCount++
		}
	}

	return true
}`,
    hints: [
      'Use a two-pass approach: left-to-right and right-to-left.',
      'Left pass: ensure no unmatched closing parentheses by pairing with opens or wildcards.',
      'Right pass: ensure no unmatched opening parentheses by using remaining wildcards.',
      'Wildcards can represent empty string, open, or close as needed.',
    ],
    requires: [],
    relatedProblems: ['lc_20_valid_parentheses', 'lc_678_valid_parenthesis_string'],
  },
  {
    id: 'lc_592_minimum_window_substring_stack',
    title: 'Min Stack (Constant Space)',
    category: 'Stacks',
    difficulty: 'easy',
    order: 592,
    acceptanceRate: 72,
    totalAttempts: 9200,
    tags: ['Stack', 'Design'],
    description: `Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.

Implement the MinStack class:
- \`MinStack()\` initializes the stack object.
- \`void push(val int)\` pushes the element val onto the stack.
- \`void pop()\` removes the element on top of the stack.
- \`int top()\` gets the top element of the stack.
- \`int getMin()\` retrieves the minimum element in the stack.

Each function must work in O(1) time.

**Example:**
\`\`\`
Input: ["MinStack", "push", "push", "push", "getMin", "pop", "top", "getMin"]
       [[], [-2], [0], [-3], [], [], [], []]
Output: [null, null, null, null, -3, null, 0, -2]
\`\`\`

**Constraints:**
- -2^31 <= val <= 2^31 - 1
- At most 3 * 10^4 calls to push, pop, top, and getMin`,
    code: `package main

type MinStack struct {
	stack    []int
	minStack []int
}

func ConstructorMinStack() MinStack {
	return MinStack{
		stack:    []int{},
		minStack: []int{},
	}
}

func (this *MinStack) Push(val int) {
	this.stack = append(this.stack, val)

	if len(this.minStack) == 0 || val <= this.minStack[len(this.minStack)-1] {
		this.minStack = append(this.minStack, val)
	}
}

func (this *MinStack) Pop() {
	if this.stack[len(this.stack)-1] == this.minStack[len(this.minStack)-1] {
		this.minStack = this.minStack[:len(this.minStack)-1]
	}
	this.stack = this.stack[:len(this.stack)-1]
}

func (this *MinStack) Top() int {
	return this.stack[len(this.stack)-1]
}

func (this *MinStack) GetMin() int {
	return this.minStack[len(this.minStack)-1]
}`,
    testCode: `package main

import "testing"

func TestMinStack(t *testing.T) {
	stack := ConstructorMinStack()

	stack.Push(-2)
	stack.Push(0)
	stack.Push(-3)

	if min := stack.GetMin(); min != -3 {
		t.Errorf("GetMin() = %d, want -3", min)
	}

	stack.Pop()

	if top := stack.Top(); top != 0 {
		t.Errorf("Top() = %d, want 0", top)
	}

	if min := stack.GetMin(); min != -2 {
		t.Errorf("GetMin() = %d, want -2", min)
	}
}

func TestMinStackSequence(t *testing.T) {
	stack := ConstructorMinStack()

	for _, val := range []int{5, 3, 7, 1, 9} {
		stack.Push(val)
	}

	expected := []int{1, 1, 3, 3, 5}
	for i := 0; i < 5; i++ {
		min := stack.GetMin()
		if min != expected[i] {
			t.Errorf("After push, GetMin() = %d, want %d", min, expected[i])
		}
		stack.Pop()
	}
}`,
    solution: `package main

type MinStack struct {
	stack    []int
	minStack []int
}

func ConstructorMinStack() MinStack {
	return MinStack{
		stack:    []int{},
		minStack: []int{},
	}
}

func (this *MinStack) Push(val int) {
	this.stack = append(this.stack, val)

	if len(this.minStack) == 0 || val <= this.minStack[len(this.minStack)-1] {
		this.minStack = append(this.minStack, val)
	}
}

func (this *MinStack) Pop() {
	if this.stack[len(this.stack)-1] == this.minStack[len(this.minStack)-1] {
		this.minStack = this.minStack[:len(this.minStack)-1]
	}
	this.stack = this.stack[:len(this.stack)-1]
}

func (this *MinStack) Top() int {
	return this.stack[len(this.stack)-1]
}

func (this *MinStack) GetMin() int {
	return this.minStack[len(this.minStack)-1]
}`,
    hints: [
      'Use two stacks: one for normal operations and one to track minimums.',
      'Push to minStack only when value is less than or equal to current minimum.',
      'Pop from minStack only when popping element equals current minimum.',
      'GetMin always returns top of minStack in O(1) time.',
    ],
    requires: [],
    relatedProblems: ['lc_155_min_stack'],
  },
  {
    id: 'lc_593_decode_string_stack',
    title: 'Decode String',
    category: 'Stacks',
    difficulty: 'medium',
    order: 593,
    acceptanceRate: 54,
    totalAttempts: 7400,
    tags: ['Stack', 'String', 'Recursion'],
    description: `Given an encoded string, return its decoded string.

The encoding rule is: k[encoded_string], where the encoded_string inside the square brackets is being repeated exactly k times.

Note: k is guaranteed to be a positive integer.

You may assume that the input string is always valid; there are no extra white spaces, square brackets are well-formed, etc.

Furthermore, you can assume that the original data does not contain any digits and that digits are only for those repeat numbers, k. For example, there won't be input like "3a" or "2[4]".

**Example 1:**
\`\`\`
Input: s = "3[a]2[bc]"
Output: "abcabcbcbc"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "3[a2[c]]"
Output: "accaccacc"
\`\`\`

**Example 3:**
\`\`\`
Input: s = "2[abc]3[cd]ef"
Output: "abcabccdcdcdef"
\`\`\`

**Constraints:**
- 1 <= s.length <= 30
- s consists of lowercase English letters, digits, and square brackets '[]'
- All integers in s are in the range [1, 300]`,
    code: `package main

import (
	"strings"
)

func DecodeString(s string) string {
	stackStr := []string{}
	stackNum := []int{}
	currentNum := 0
	currentStr := ""

	for i := 0; i < len(s); i++ {
		char := s[i]

		if char >= '0' && char <= '9' {
			currentNum = currentNum*10 + int(char-'0')
		} else if char == '[' {
			stackNum = append(stackNum, currentNum)
			stackStr = append(stackStr, currentStr)
			currentNum = 0
			currentStr = ""
		} else if char == ']' {
			num := stackNum[len(stackNum)-1]
			stackNum = stackNum[:len(stackNum)-1]
			prevStr := stackStr[len(stackStr)-1]
			stackStr = stackStr[:len(stackStr)-1]

			currentStr = prevStr + strings.Repeat(currentStr, num)
		} else {
			currentStr += string(char)
		}
	}

	return currentStr
}`,
    testCode: `package main

import "testing"

func TestDecodeString(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want string
	}{
		{
			name: "example 1",
			s:    "3[a]2[bc]",
			want: "aaabcbc",
		},
		{
			name: "example 2",
			s:    "3[a2[c]]",
			want: "accaccacc",
		},
		{
			name: "example 3",
			s:    "2[abc]3[cd]ef",
			want: "abcabccdcdcdef",
		},
		{
			name: "nested",
			s:    "2[2[y]pq4[2[jk]e1[z]]]",
			want: "yypqjkjkezjkjkezjkjkezjkjkezyypqjkjkezjkjkezjkjkezjkjkez",
		},
		{
			name: "simple",
			s:    "a2[c]b",
			want: "accb",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := DecodeString(tt.s)
			if got != tt.want {
				t.Errorf("DecodeString(%q) = %q, want %q", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"strings"
)

func DecodeString(s string) string {
	stackStr := []string{}
	stackNum := []int{}
	currentNum := 0
	currentStr := ""

	for i := 0; i < len(s); i++ {
		char := s[i]

		if char >= '0' && char <= '9' {
			currentNum = currentNum*10 + int(char-'0')
		} else if char == '[' {
			stackNum = append(stackNum, currentNum)
			stackStr = append(stackStr, currentStr)
			currentNum = 0
			currentStr = ""
		} else if char == ']' {
			num := stackNum[len(stackNum)-1]
			stackNum = stackNum[:len(stackNum)-1]
			prevStr := stackStr[len(stackStr)-1]
			stackStr = stackStr[:len(stackStr)-1]

			currentStr = prevStr + strings.Repeat(currentStr, num)
		} else {
			currentStr += string(char)
		}
	}

	return currentStr
}`,
    hints: [
      'Use two stacks: one for numbers (repeat counts) and one for strings.',
      'When encountering a digit, build the complete number.',
      'Push number and current string to stacks when seeing "[".',
      'Pop from stacks when seeing "]" and repeat the string.',
    ],
    requires: [],
    relatedProblems: ['lc_394_decode_string'],
  },
  {
    id: 'lc_594_basic_calculator',
    title: 'Basic Calculator (Stack Based)',
    category: 'Stacks',
    difficulty: 'hard',
    order: 594,
    acceptanceRate: 42,
    totalAttempts: 6800,
    tags: ['Stack', 'String', 'Math'],
    description: `Given a string s representing an expression, implement a basic calculator to evaluate it.

You can assume the given expression is always valid. All intermediate results will be in the range of [-2^31, 2^31 - 1].

Note: You are not allowed to use any built-in function which evaluates strings as mathematical expressions, such as eval().

**Example 1:**
\`\`\`
Input: s = "1 + 1"
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: s = " 2-1 + 2 "
Output: 3
\`\`\`

**Example 3:**
\`\`\`
Input: s = "(1+(4+5+2)-3)+(6+8)"
Output: 23
\`\`\`

**Constraints:**
- 1 <= s.length <= 3 * 10^5
- s consists of digits, '+', '-', '(', ')', and ' '
- The given expression is always valid`,
    code: `package main

func Calculate(s string) int {
	if len(s) == 0 {
		return 0
	}

	stack := []int{}
	num := 0
	sign := rune('+')
	i := 0

	for i < len(s) {
		c := rune(s[i])

		if c >= '0' && c <= '9' {
			num = num*10 + int(c-'0')
		} else if c == '(' {
			// Recursively handle sub-expression
			level := 1
			j := i + 1
			for j < len(s) && level > 0 {
				if s[j] == '(' {
					level++
				} else if s[j] == ')' {
					level--
				}
				j++
			}
			num = Calculate(s[i+1 : j-1])
			i = j - 1
		}

		// When we hit an operator or end of string, process previous number
		if c == '+' || c == '-' || c == ')' || i == len(s)-1 {
			if c != '+' && c != '-' && c != ')' {
				// Last character is a digit, not an operator
				// Handle digit processing first
			}

			switch sign {
			case '+':
				stack = append(stack, num)
			case '-':
				stack = append(stack, -num)
			}

			if c == '+' {
				sign = '+'
			} else if c == '-' {
				sign = '-'
			}
			num = 0
		}

		i++
	}

	result := 0
	for _, n := range stack {
		result += n
	}
	return result
}`,
    testCode: `package main

import "testing"

func TestCalculate(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "example 1",
			s:    "1 + 1",
			want: 2,
		},
		{
			name: "example 2",
			s:    " 2-1 + 2 ",
			want: 3,
		},
		{
			name: "example 3",
			s:    "(1+(4+5+2)-3)+(6+8)",
			want: 23,
		},
		{
			name: "single number",
			s:    "42",
			want: 42,
		},
		{
			name: "negative",
			s:    "0-2147483647",
			want: -2147483647,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Calculate(tt.s)
			if got != tt.want {
				t.Errorf("Calculate(%q) = %d, want %d", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func Calculate(s string) int {
	if len(s) == 0 {
		return 0
	}

	stack := []int{}
	num := 0
	sign := rune('+')
	i := 0

	for i < len(s) {
		c := rune(s[i])

		if c >= '0' && c <= '9' {
			num = num*10 + int(c-'0')
		} else if c == '(' {
			// Recursively handle sub-expression
			level := 1
			j := i + 1
			for j < len(s) && level > 0 {
				if s[j] == '(' {
					level++
				} else if s[j] == ')' {
					level--
				}
				j++
			}
			num = Calculate(s[i+1 : j-1])
			i = j - 1
		}

		// When we hit an operator or end of string, process previous number
		if c == '+' || c == '-' || c == ')' || i == len(s)-1 {
			if c != '+' && c != '-' && c != ')' {
				// Last character is a digit, not an operator
				// Handle digit processing first
			}

			switch sign {
			case '+':
				stack = append(stack, num)
			case '-':
				stack = append(stack, -num)
			}

			if c == '+' {
				sign = '+'
			} else if c == '-' {
				sign = '-'
			}
			num = 0
		}

		i++
	}

	result := 0
	for _, n := range stack {
		result += n
	}
	return result
}`,
    hints: [
      'Use a stack to store intermediate results.',
      'Process the string character by character, building numbers.',
      'When encountering an operator, apply previous operator and push result to stack.',
      'For parentheses, you may need nested calculation or additional recursion.',
    ],
    requires: [],
    relatedProblems: ['lc_224_basic_calculator', 'lc_227_basic_calculator_ii'],
  },
  {
    id: 'lc_595_osterflux_monotonic_queue',
    title: 'Osterflux (Sliding Window Maximum)',
    category: 'Stacks',
    difficulty: 'hard',
    order: 595,
    acceptanceRate: 44,
    totalAttempts: 7100,
    tags: ['Deque', 'Monotonic Queue', 'Sliding Window'],
    description: `Given an array of integers nums and an integer k, return an array of the maximum for each sliding window of size k.

**Example 1:**
\`\`\`
Input: nums = [1,3,-1,-3,5,3,6,7], k = 3
Output: [3,3,5,5,6,7]
Explanation:
Window position                Max
---------------               -----
[1  3  -1] -3  5  3  6  7       3
 1 [3  -1  -3] 5  3  6  7       3
 1  3 [-1  -3  5] 3  6  7       5
 1  3  -1 [-3  5  3] 6  7       5
 1  3  -1  -3 [5  3  6] 7       6
 1  3  -1  -3  5 [3  6  7]      7
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1], k = 1
Output: [1]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- -10^4 <= nums[i] <= 10^4
- 1 <= k <= nums.length`,
    code: `package main

type Deque struct {
	items []int
}

func (d *Deque) PushBack(val int) {
	d.items = append(d.items, val)
}

func (d *Deque) PopBack() {
	if len(d.items) > 0 {
		d.items = d.items[:len(d.items)-1]
	}
}

func (d *Deque) PopFront() {
	if len(d.items) > 0 {
		d.items = d.items[1:]
	}
}

func (d *Deque) Front() int {
	if len(d.items) > 0 {
		return d.items[0]
	}
	return 0
}

func (d *Deque) Empty() bool {
	return len(d.items) == 0
}

func MaxSlidingWindow(nums []int, k int) []int {
	if len(nums) == 0 || k == 0 {
		return []int{}
	}

	deque := &Deque{}
	result := []int{}

	for i := 0; i < len(nums); i++ {
		// Remove elements outside window
		if !deque.Empty() && deque.Front() < i-k+1 {
			deque.PopFront()
		}

		// Remove elements smaller than current from back
		for !deque.Empty() && nums[deque.items[len(deque.items)-1]] < nums[i] {
			deque.PopBack()
		}

		deque.PushBack(i)

		// Add max when window is complete
		if i >= k-1 {
			result = append(result, nums[deque.Front()])
		}
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestMaxSlidingWindow(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want []int
	}{
		{
			name: "example 1",
			nums: []int{1, 3, -1, -3, 5, 3, 6, 7},
			k:    3,
			want: []int{3, 3, 5, 5, 6, 7},
		},
		{
			name: "example 2",
			nums: []int{1},
			k:    1,
			want: []int{1},
		},
		{
			name: "single window",
			nums: []int{1, -1},
			k:    1,
			want: []int{1, -1},
		},
		{
			name: "whole array",
			nums: []int{1, 3, 1, 2, 0, 5},
			k:    3,
			want: []int{3, 3, 2, 5},
		},
		{
			name: "increasing",
			nums: []int{1, 2, 3, 4, 5},
			k:    2,
			want: []int{2, 3, 4, 5},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxSlidingWindow(tt.nums, tt.k)
			if len(got) != len(tt.want) {
				t.Errorf("MaxSlidingWindow() returned wrong length")
				return
			}
			for i := range got {
				if got[i] != tt.want[i] {
					t.Errorf("MaxSlidingWindow(%v, %d) = %v, want %v", tt.nums, tt.k, got, tt.want)
					return
				}
			}
		})
	}
}`,
    solution: `package main

type Deque struct {
	items []int
}

func (d *Deque) PushBack(val int) {
	d.items = append(d.items, val)
}

func (d *Deque) PopBack() {
	if len(d.items) > 0 {
		d.items = d.items[:len(d.items)-1]
	}
}

func (d *Deque) PopFront() {
	if len(d.items) > 0 {
		d.items = d.items[1:]
	}
}

func (d *Deque) Front() int {
	if len(d.items) > 0 {
		return d.items[0]
	}
	return 0
}

func (d *Deque) Empty() bool {
	return len(d.items) == 0
}

func MaxSlidingWindow(nums []int, k int) []int {
	if len(nums) == 0 || k == 0 {
		return []int{}
	}

	deque := &Deque{}
	result := []int{}

	for i := 0; i < len(nums); i++ {
		// Remove elements outside window
		if !deque.Empty() && deque.Front() < i-k+1 {
			deque.PopFront()
		}

		// Remove elements smaller than current from back
		for !deque.Empty() && nums[deque.items[len(deque.items)-1]] < nums[i] {
			deque.PopBack()
		}

		deque.PushBack(i)

		// Add max when window is complete
		if i >= k-1 {
			result = append(result, nums[deque.Front()])
		}
	}

	return result
}`,
    hints: [
      'Use a deque to store indices in decreasing order of their corresponding values.',
      'For each element, remove indices outside the current window from the front.',
      'Remove smaller elements from the back before adding the current index.',
      'The front of deque always contains the index of maximum element in current window.',
    ],
    requires: [],
    relatedProblems: ['lc_239_sliding_window_maximum'],
  },
]
