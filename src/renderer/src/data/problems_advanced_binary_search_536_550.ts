import { Problem } from '../types'

/**
 * Advanced Binary Search Problems 536-550
 * High-quality LeetCode problems with complete solutions, test cases, and hints
 * Category: BINARY SEARCH (Advanced)
 *
 * These problems extend core binary search with:
 * - Binary search on answer
 * - 2D matrix searching
 * - Edge cases and tricky boundaries
 * - Complex predicate functions
 * - Performance optimizations
 */
export const PROBLEMS_ADVANCED_BINARY_SEARCH_536_550: Problem[] = [
  {
    id: 'lc_536_sqrt_x',
    title: 'Sqrt(x)',
    category: 'Binary Search',
    difficulty: 'medium',
    order: 536,
    acceptanceRate: 38,
    totalAttempts: 2840,
    tags: ['Binary Search', 'Math', 'Integer'],
    description: `Given a non-negative integer \`x\`, compute and return the square root of \`x\`.

Since the return type is an integer, the decimal digits are truncated, and only the integer part of the result is returned.

**Key Insight:** The square root of x lies in range [0, x]. Use binary search to find the largest integer whose square is <= x.

**Example 1:**
\`\`\`
Input: x = 4
Output: 2
Explanation: sqrt(4) = 2
\`\`\`

**Example 2:**
\`\`\`
Input: x = 8
Output: 2
Explanation: sqrt(8) = 2.82842..., truncated to 2
\`\`\`

**Example 3:**
\`\`\`
Input: x = 1
Output: 1
\`\`\`

**Constraints:**
- 0 <= x <= 2^31 - 1`,
    code: `package main

import "fmt"

// MySqrt computes the integer square root of x (truncated).
// Returns the largest integer whose square is <= x.
func MySqrt(x int) int {
	// TODO: Use binary search to find sqrt
	// Find largest mid where mid * mid <= x
	// Handle edge cases: x=0, x=1
	// Watch for overflow: consider mid*mid overflow
	return 0
}

func main() {
	fmt.Println(MySqrt(4))    // Expected: 2
	fmt.Println(MySqrt(8))    // Expected: 2
	fmt.Println(MySqrt(1))    // Expected: 1
	fmt.Println(MySqrt(0))    // Expected: 0
	fmt.Println(MySqrt(2147483647)) // Expected: 46340
}`,
    testCode: `package main

import "testing"

func TestMySqrt(t *testing.T) {
	tests := []struct {
		name string
		x    int
		want int
	}{
		{
			name: "perfect square 4",
			x:    4,
			want: 2,
		},
		{
			name: "non-perfect 8",
			x:    8,
			want: 2,
		},
		{
			name: "one",
			x:    1,
			want: 1,
		},
		{
			name: "zero",
			x:    0,
			want: 0,
		},
		{
			name: "large perfect square",
			x:    1000000,
			want: 1000,
		},
		{
			name: "max int",
			x:    2147483647,
			want: 46340,
		},
		{
			name: "small non-perfect",
			x:    3,
			want: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MySqrt(tt.x)
			if got != tt.want {
				t.Errorf("MySqrt(%d) = %d, want %d", tt.x, got, tt.want)
			}
			// Verify: result^2 <= x < (result+1)^2
			if got*got > tt.x {
				t.Errorf("MySqrt(%d) = %d, but %d * %d = %d > %d", tt.x, got, got, got, got*got, tt.x)
			}
			if (got+1)*(got+1) <= tt.x {
				t.Errorf("MySqrt(%d) = %d, but (%d+1)^2 = %d <= %d", tt.x, got, got, (got+1)*(got+1), tt.x)
			}
		})
	}
}`,
    solution: `package main

func MySqrt(x int) int {
	if x == 0 {
		return 0
	}
	if x == 1 {
		return 1
	}

	left, right := 0, x
	result := 0

	for left <= right {
		mid := left + (right-left)/2
		// Use mid/x to avoid overflow instead of mid*mid
		if mid <= x/mid {
			result = mid
			left = mid + 1
		} else {
			right = mid - 1
		}
	}

	return result
}`,
    hints: [
      'Use binary search on the range [0, x] to find the square root.',
      'To avoid overflow, check if mid * mid <= x using mid <= x/mid instead (integer division).',
      'Keep track of the largest valid result as you narrow the search range.',
    ],
    requires: [],
    relatedProblems: ['lc_69_sqrtx', 'lc_374_guess_higher_lower'],
  },
  {
    id: 'lc_537_find_peak_element',
    title: 'Find Peak Element',
    category: 'Binary Search',
    difficulty: 'medium',
    order: 537,
    acceptanceRate: 45,
    totalAttempts: 3120,
    tags: ['Binary Search', 'Array'],
    description: `A peak element is an element that is strictly greater than its neighbors.

Given an integer array \`nums\`, find a peak element, and return its index. If the array contains multiple peaks, return the index to any one of them.

You may imagine that \`nums[-1] = nums[n] = -∞\`. In other words, an element is always considered a peak if it is greater than its neighbors, even if neighbors are out of bounds.

**Key Insight:** Even in an unsorted array, you can use binary search. The trick: compare with neighbors to eliminate half the search space.

**Example 1:**
\`\`\`
Input: nums = [1,2,3,1]
Output: 2
Explanation: 3 is a peak and your function should return the index number 2.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,1,3,5,6,4]
Output: 1 or 5
Explanation: Your function can return either index number 1 where the peak element is 2, or index number 5 where the peak element is 6.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 1000
- -2^31 <= nums[i] <= 2^31 - 1
- nums[i] != nums[i + 1] for all valid i`,
    code: `package main

import "fmt"

// FindPeakElement finds index of a peak element in nums.
// Peak element is strictly greater than both neighbors.
func FindPeakElement(nums []int) int {
	// TODO: Use binary search to find peak
	// Compare mid with neighbors to decide search direction
	// If nums[mid] > nums[mid+1], peak is on left or mid
	// If nums[mid] < nums[mid+1], peak is on right
	return 0
}

func main() {
	fmt.Println(FindPeakElement([]int{1, 2, 3, 1}))       // Expected: 2
	fmt.Println(FindPeakElement([]int{1, 2, 1, 3, 5, 6, 4})) // Expected: 1 or 5
	fmt.Println(FindPeakElement([]int{1}))                  // Expected: 0
	fmt.Println(FindPeakElement([]int{1, 3, 2}))            // Expected: 1
}`,
    testCode: `package main

import "testing"

func TestFindPeakElement(t *testing.T) {
	isPeak := func(nums []int, idx int) bool {
		if idx < 0 || idx >= len(nums) {
			return false
		}
		if idx > 0 && nums[idx] <= nums[idx-1] {
			return false
		}
		if idx < len(nums)-1 && nums[idx] <= nums[idx+1] {
			return false
		}
		return true
	}

	tests := []struct {
		name string
		nums []int
	}{
		{
			name: "example 1",
			nums: []int{1, 2, 3, 1},
		},
		{
			name: "example 2",
			nums: []int{1, 2, 1, 3, 5, 6, 4},
		},
		{
			name: "single element",
			nums: []int{1},
		},
		{
			name: "two elements ascending",
			nums: []int{1, 2},
		},
		{
			name: "two elements descending",
			nums: []int{2, 1},
		},
		{
			name: "peak at start",
			nums: []int{3, 2, 1},
		},
		{
			name: "peak at end",
			nums: []int{1, 2, 3},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindPeakElement(tt.nums)
			if !isPeak(tt.nums, got) {
				t.Errorf("FindPeakElement(%v) = %d, but nums[%d]=%d is not a peak", tt.nums, got, got, tt.nums[got])
			}
		})
	}
}`,
    solution: `package main

func FindPeakElement(nums []int) int {
	left, right := 0, len(nums)-1

	for left < right {
		mid := left + (right-left)/2

		// Compare mid with right neighbor
		if nums[mid] > nums[mid+1] {
			// Peak is in left half (or at mid)
			right = mid
		} else {
			// Peak is in right half
			left = mid + 1
		}
	}

	return left
}`,
    hints: [
      'Use binary search with O(log n) time complexity.',
      'Compare nums[mid] with nums[mid+1]. If nums[mid] > nums[mid+1], search left (peak is there or before mid). Otherwise search right.',
      'The key insight: there must be a peak because neighbors are -∞. The algorithm guarantees left and right converge to a peak.',
    ],
    requires: [],
    relatedProblems: ['lc_162_find_peak_element', 'lc_852_peak_index_mountain'],
  },
  {
    id: 'lc_538_guess_number_higher_lower',
    title: 'Guess Number Higher or Lower',
    category: 'Binary Search',
    difficulty: 'easy',
    order: 538,
    acceptanceRate: 52,
    totalAttempts: 1950,
    tags: ['Binary Search', 'Interactive'],
    description: `We are playing the Guess Game. The game is as follows:

I pick a number from 1 to n. You have to guess which number I picked.

Every time you guess wrong, I will tell you whether the number I picked is higher or lower than your guess.

You call a pre-defined API \`guess(num: int) -> int\` which returns:
- 1 if your guess is higher than the secret number.
- -1 if your guess is lower than the secret number.
- 0 if your guess is equal to the secret number.

Return the number that I picked.

**Key Insight:** This is a classic binary search problem. The API guides your search.

**Example 1:**
\`\`\`
Input: n = 10, pick = 6
Output: 6
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1, pick = 1
Output: 1
\`\`\`

**Example 3:**
\`\`\`
Input: n = 2, pick = 1
Output: 1
\`\`\`

**Constraints:**
- 1 <= n <= 2^31 - 1
- 1 <= pick <= n`,
    code: `package main

import "fmt"

// This function is predefined by the API.
// Do not modify it directly in your code.
// In real problem, guess() is provided by the system.
var guess func(num int) int

// GuessNumber returns the secret number using binary search.
// Uses the predefined guess(num) API which returns -1, 0, or 1.
func GuessNumber(n int) int {
	// TODO: Use binary search with the guess() API
	// If guess(mid) == 0, you found it
	// If guess(mid) == 1, secret is lower, search left
	// If guess(mid) == -1, secret is higher, search right
	return 0
}

func main() {
	// Mock implementation for testing
	secret := 6
	guess = func(num int) int {
		if num == secret {
			return 0
		} else if num > secret {
			return 1
		} else {
			return -1
		}
	}
	fmt.Println(GuessNumber(10)) // Expected: 6
}`,
    testCode: `package main

import "testing"

func TestGuessNumber(t *testing.T) {
	tests := []struct {
		name string
		n    int
		pick int
	}{
		{
			name: "example n=10, pick=6",
			n:    10,
			pick: 6,
		},
		{
			name: "pick=1",
			n:    1,
			pick: 1,
		},
		{
			name: "pick=2 in range 1-2",
			n:    2,
			pick: 2,
		},
		{
			name: "pick at middle",
			n:    100,
			pick: 50,
		},
		{
			name: "pick at low end",
			n:    100,
			pick: 1,
		},
		{
			name: "pick at high end",
			n:    100,
			pick: 100,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			secret := tt.pick
			guess = func(num int) int {
				if num == secret {
					return 0
				} else if num > secret {
					return 1
				} else {
					return -1
				}
			}

			got := GuessNumber(tt.n)
			if got != tt.pick {
				t.Errorf("GuessNumber(%d) = %d, want %d", tt.n, got, tt.pick)
			}
		})
	}
}`,
    solution: `package main

func GuessNumber(n int) int {
	left, right := 1, n

	for left <= right {
		mid := left + (right-left)/2
		res := guess(mid)

		if res == 0 {
			return mid
		} else if res == 1 {
			// My guess is too high, secret is lower
			right = mid - 1
		} else {
			// My guess is too low, secret is higher
			left = mid + 1
		}
	}

	return -1 // Should not reach here
}`,
    hints: [
      'The guess API tells you whether your guess is too high (1), too low (-1), or correct (0).',
      'Use binary search: start with mid = (left + right) / 2.',
      'Adjust left or right based on the guess API result until you find the secret number.',
    ],
    requires: [],
    relatedProblems: ['lc_374_guess_higher_lower', 'lc_375_guess_game_ii'],
  },
  {
    id: 'lc_539_search_in_unknown_size_array',
    title: 'Search in Unknown Size Array',
    category: 'Binary Search',
    difficulty: 'medium',
    order: 539,
    acceptanceRate: 41,
    totalAttempts: 2670,
    tags: ['Binary Search', 'Array', 'Boundary'],
    description: `This is an interactive problem.

You have a sorted array of unique integers and an unknown size. You do not have access to the array, but you can use an ArrayReader interface to access it. You can call \`reader.get(index)\` which returns the integer at that index (or returns 2147483647 if the index is out of bounds).

Find the target value in the array. If the target exists, return its index. Otherwise, return -1. If you find the target in the array, you can return any index.

**Key Insight:** First find the boundary where the array ends (returns Integer.MAX_VALUE). Then binary search within that boundary.

**Example 1:**
\`\`\`
Input: array = [-1,0,3,4,6,9,11], target = 3
Output: 4
Explanation: target 3 is at index 4.
\`\`\`

**Example 2:**
\`\`\`
Input: array = [-1,0,3,4,6,9,11], target = 13
Output: -1
Explanation: target 13 is not in the array so return -1.
\`\`\`

**Constraints:**
- You may assume all elements in the array are unique.
- The value of every element in the array will be in the range [-10000, 10000].
- The array length is between 1 and 10^4.`,
    code: `package main

import "fmt"

// ArrayReader simulates the API to read from unknown size array
type ArrayReader interface {
	Get(index int) int
}

// SearchUnknownSizeArray finds target in array of unknown size.
// Returns index if found, -1 otherwise.
func SearchUnknownSizeArray(reader ArrayReader, target int) int {
	// TODO: First find the right boundary (where array ends)
	// Start at index 0, exponentially expand until reader.Get returns MAX_INT
	// Then binary search in the valid range [0, right]
	return -1
}

func main() {
	// Example will be tested below
	fmt.Println("See test cases")
}`,
    testCode: `package main

import "testing"

// MockArrayReader for testing
type MockArrayReader struct {
	arr []int
}

func (m *MockArrayReader) Get(index int) int {
	if index < 0 || index >= len(m.arr) {
		return 2147483647 // MAX_INT
	}
	return m.arr[index]
}

func TestSearchUnknownSizeArray(t *testing.T) {
	tests := []struct {
		name   string
		arr    []int
		target int
		want   int
	}{
		{
			name:   "target exists at index 4",
			arr:    []int{-1, 0, 3, 4, 6, 9, 11},
			target: 3,
			want:   2,
		},
		{
			name:   "target not found",
			arr:    []int{-1, 0, 3, 4, 6, 9, 11},
			target: 13,
			want:   -1,
		},
		{
			name:   "target at start",
			arr:    []int{-1, 0, 3, 4, 6, 9, 11},
			target: -1,
			want:   0,
		},
		{
			name:   "target at end",
			arr:    []int{-1, 0, 3, 4, 6, 9, 11},
			target: 11,
			want:   6,
		},
		{
			name:   "single element found",
			arr:    []int{5},
			target: 5,
			want:   0,
		},
		{
			name:   "single element not found",
			arr:    []int{5},
			target: 3,
			want:   -1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			reader := &MockArrayReader{arr: tt.arr}
			got := SearchUnknownSizeArray(reader, tt.target)
			if got != tt.want {
				t.Errorf("SearchUnknownSizeArray(target=%d) = %d, want %d", tt.target, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func SearchUnknownSizeArray(reader ArrayReader, target int) int {
	// Step 1: Find the right boundary
	right := 1
	for reader.Get(right) < target {
		right *= 2
	}

	// Step 2: Binary search in [0, right]
	left := 0
	for left <= right {
		mid := left + (right-left)/2
		val := reader.Get(mid)

		if val == target {
			return mid
		} else if val < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}

	return -1
}`,
    hints: [
      'Since array size is unknown, first find the boundary using exponential search: double the index until you exceed the target or reach the end.',
      'Once you find a boundary, the search space becomes [0, right]. Use standard binary search within this range.',
      'The API returns 2147483647 (MAX_INT) when index is out of bounds, which is your signal to stop expanding.',
    ],
    requires: [],
    relatedProblems: ['lc_702_search_in_unknown_size_array', 'lc_704_binary_search'],
  },
  {
    id: 'lc_540_search_rotated_sorted_array_ii',
    title: 'Search in Rotated Sorted Array II',
    category: 'Binary Search',
    difficulty: 'hard',
    order: 540,
    acceptanceRate: 32,
    totalAttempts: 4200,
    tags: ['Binary Search', 'Array', 'Rotated'],
    description: `There is an integer array \`nums\` sorted in non-decreasing order (possibly with duplicates).

Before passing to your function, the array is rotated at an unknown pivot index k (0 <= k < nums.length) such that the resulting array is [nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]] (0-indexed).

For example, [0,1,2,4,4,4,5,6,6,7] might become [4,5,6,6,7,0,1,2,4,4] if rotated at pivot index 5.

Given the rotated sorted array \`nums\` and an integer \`target\`, return \`true\` if target is in nums, or \`false\` otherwise.

You must write an algorithm with O(log n) average time complexity. **Note:** The worst case may be O(n) due to duplicates.

**Key Insight:** Duplicates complicate binary search. Handle the case where left == mid == right by shrinking boundaries.

**Example 1:**
\`\`\`
Input: nums = [1,0,1,1,1], target = 0
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,3], target = 3
Output: true
\`\`\`

**Constraints:**
- 1 <= nums.length <= 5000
- -5000 <= nums[i] <= 5000
- nums is sorted in non-decreasing order before rotation.`,
    code: `package main

import "fmt"

// SearchRotatedArrayII searches for target in rotated sorted array with duplicates.
func SearchRotatedArrayII(nums []int, target int) bool {
	// TODO: Handle duplicates carefully
	// When nums[left] == nums[mid] == nums[right], can't determine which half
	// In this case, shrink left++
	// Otherwise, determine which half is sorted and check if target is there
	return false
}

func main() {
	fmt.Println(SearchRotatedArrayII([]int{1, 0, 1, 1, 1}, 0))     // Expected: true
	fmt.Println(SearchRotatedArrayII([]int{1, 3}, 3))               // Expected: true
	fmt.Println(SearchRotatedArrayII([]int{1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1}, 2)) // Expected: true
}`,
    testCode: `package main

import "testing"

func TestSearchRotatedArrayII(t *testing.T) {
	tests := []struct {
		name   string
		nums   []int
		target int
		want   bool
	}{
		{
			name:   "example 1 with duplicates",
			nums:   []int{1, 0, 1, 1, 1},
			target: 0,
			want:   true,
		},
		{
			name:   "example 2",
			nums:   []int{1, 3},
			target: 3,
			want:   true,
		},
		{
			name:   "many duplicates",
			nums:   []int{1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1},
			target: 2,
			want:   true,
		},
		{
			name:   "target not found",
			nums:   []int{1, 3},
			target: 3,
			want:   true,
		},
		{
			name:   "single element match",
			nums:   []int{1},
			target: 1,
			want:   true,
		},
		{
			name:   "single element no match",
			nums:   []int{1},
			target: 3,
			want:   false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SearchRotatedArrayII(tt.nums, tt.target)
			if got != tt.want {
				t.Errorf("SearchRotatedArrayII(%v, %d) = %v, want %v", tt.nums, tt.target, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func SearchRotatedArrayII(nums []int, target int) bool {
	left, right := 0, len(nums)-1

	for left <= right {
		mid := left + (right-left)/2

		if nums[mid] == target {
			return true
		}

		// Handle duplicates: shrink left when nums[left] == nums[mid] == nums[right]
		if nums[left] == nums[mid] && nums[mid] == nums[right] {
			left++
			right--
		} else if nums[left] <= nums[mid] {
			// Left half is sorted
			if nums[left] <= target && target < nums[mid] {
				right = mid - 1
			} else {
				left = mid + 1
			}
		} else {
			// Right half is sorted
			if nums[mid] < target && target <= nums[right] {
				left = mid + 1
			} else {
				right = mid - 1
			}
		}
	}

	return false
}`,
    hints: [
      'Determine which half of the array is sorted (left or right).',
      'Check if the target lies within the sorted half. If yes, search there. Otherwise, search the other half.',
      'Handle the edge case where nums[left] == nums[mid] == nums[right] by incrementing left and decrementing right to skip duplicates.',
    ],
    requires: [],
    relatedProblems: ['lc_33_search_rotated_sorted_array', 'lc_81_search_rotated_sorted_array_ii'],
  },
  {
    id: 'lc_541_find_kth_smallest_in_sorted_matrix',
    title: 'Kth Smallest Element in Sorted Matrix',
    category: 'Binary Search',
    difficulty: 'medium',
    order: 541,
    acceptanceRate: 48,
    totalAttempts: 2950,
    tags: ['Binary Search', '2D Array', 'Matrix'],
    description: `Given an n x n \`matrix\` where each row and each column are sorted in ascending order, find the kth smallest element in the matrix.

Note that it is the kth smallest element **in the sorted order**, not the kth distinct element.

**Key Insight:** Use binary search on the answer space [matrix[0][0], matrix[n-1][n-1]], not on indices. For each candidate value, count how many elements are <= that value.

**Example 1:**
\`\`\`
Input: matrix = [[1,2],[1,4]], k = 1
Output: 1
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = [[1,2],[1,4]], k = 4
Output: 4
\`\`\`

**Example 3:**
\`\`\`
Input: matrix = [[1,2,3],[4,5,6],[7,8,9]], k = 9
Output: 9
\`\`\`

**Constraints:**
- n == matrix.length == matrix[i].length
- 1 <= n <= 50
- -10^9 <= matrix[i][j] <= 10^9
- All elements of each row and column are sorted in ascending order.
- 1 <= k <= n^2`,
    code: `package main

import "fmt"

// KthSmallestMatrixElement finds kth smallest element in sorted matrix.
func KthSmallestMatrixElement(matrix [][]int, k int) int {
	// TODO: Binary search on answer space
	// For candidate value mid, count elements <= mid
	// Use countLessOrEqual helper starting from top-right corner
	// If count < k, search higher values
	// Otherwise, search lower values
	return 0
}

func main() {
	fmt.Println(KthSmallestMatrixElement([][]int{{1, 2}, {1, 4}}, 1))                // Expected: 1
	fmt.Println(KthSmallestMatrixElement([][]int{{1, 2}, {1, 4}}, 4))                // Expected: 4
	fmt.Println(KthSmallestMatrixElement([][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}, 9)) // Expected: 9
}`,
    testCode: `package main

import "testing"

func TestKthSmallestMatrixElement(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]int
		k      int
		want   int
	}{
		{
			name:   "example 1 k=1",
			matrix: [][]int{{1, 2}, {1, 4}},
			k:      1,
			want:   1,
		},
		{
			name:   "example 2 k=4",
			matrix: [][]int{{1, 2}, {1, 4}},
			k:      4,
			want:   4,
		},
		{
			name:   "3x3 matrix k=9",
			matrix: [][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}},
			k:      9,
			want:   9,
		},
		{
			name:   "3x3 matrix k=5",
			matrix: [][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}},
			k:      5,
			want:   5,
		},
		{
			name:   "single element",
			matrix: [][]int{{1}},
			k:      1,
			want:   1,
		},
		{
			name:   "with negative numbers",
			matrix: [][]int{{-8, -7, -5}, {-4, -2, 0}, {1, 3, 5}},
			k:      3,
			want:   -5,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := KthSmallestMatrixElement(tt.matrix, tt.k)
			if got != tt.want {
				t.Errorf("KthSmallestMatrixElement(k=%d) = %d, want %d", tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func KthSmallestMatrixElement(matrix [][]int, k int) int {
	n := len(matrix)
	left, right := matrix[0][0], matrix[n-1][n-1]

	countLessOrEqual := func(mid int) int {
		count := 0
		row, col := n-1, 0 // Start from bottom-left
		for row >= 0 && col < n {
			if matrix[row][col] <= mid {
				count += row + 1 // All elements above in this column
				col++
			} else {
				row--
			}
		}
		return count
	}

	for left < right {
		mid := left + (right-left)/2
		if countLessOrEqual(mid) < k {
			left = mid + 1
		} else {
			right = mid
		}
	}

	return left
}`,
    hints: [
      'Instead of searching indices, binary search on the value space [min, max].',
      'For each candidate value, count how many elements are <= that value using a two-pointer approach from bottom-left.',
      'If count < k, we need a larger value. Otherwise, we can try a smaller value.',
    ],
    requires: [],
    relatedProblems: ['lc_378_kth_smallest_in_sorted_matrix', 'lc_373_find_k_pairs_with_smallest_sum'],
  },
  {
    id: 'lc_542_search_2d_matrix',
    title: 'Search a 2D Matrix',
    category: 'Binary Search',
    difficulty: 'medium',
    order: 542,
    acceptanceRate: 52,
    totalAttempts: 2560,
    tags: ['Binary Search', '2D Array', 'Matrix'],
    description: `Write an efficient algorithm that searches for a value \`target\` in an m x n integer \`matrix\`. This matrix has the following properties:

- Integers in each row are sorted from left to right.
- Integers in each column are sorted from top to bottom.

**Key Insight:** This is a 2D binary search problem. You can either:
1. Search each row independently (binary search per row)
2. Use a staircase search starting from top-right or bottom-left
3. Treat the 2D matrix as a 1D sorted array

**Example 1:**
\`\`\`
Input: matrix = [[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]], target = 5
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = [[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]], target = 13
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: matrix = [[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]], target = 18
Output: false
\`\`\`

**Constraints:**
- m == matrix.length
- n == matrix[i].length
- 1 <= m, n <= 300
- -10^9 <= matrix[i][j] <= 10^9`,
    code: `package main

import "fmt"

// SearchMatrix2D searches for target in 2D sorted matrix.
// Each row is sorted left to right, each column is sorted top to bottom.
func SearchMatrix2D(matrix [][]int, target int) bool {
	// TODO: Start from top-right or bottom-left
	// If target > current, eliminate row (move down/right)
	// If target < current, eliminate column (move up/left)
	// If target == current, found
	return false
}

func main() {
	fmt.Println(SearchMatrix2D([][]int{{1, 4, 7, 11}, {2, 5, 8, 12}, {3, 6, 9, 16}, {10, 13, 14, 17}}, 5))  // Expected: true
	fmt.Println(SearchMatrix2D([][]int{{1, 4, 7, 11}, {2, 5, 8, 12}, {3, 6, 9, 16}, {10, 13, 14, 17}}, 13)) // Expected: true
	fmt.Println(SearchMatrix2D([][]int{{1, 4, 7, 11}, {2, 5, 8, 12}, {3, 6, 9, 16}, {10, 13, 14, 17}}, 18)) // Expected: false
}`,
    testCode: `package main

import "testing"

func TestSearchMatrix2D(t *testing.T) {
	matrix := [][]int{
		{1, 4, 7, 11},
		{2, 5, 8, 12},
		{3, 6, 9, 16},
		{10, 13, 14, 17},
	}

	tests := []struct {
		name   string
		target int
		want   bool
	}{
		{
			name:   "target 5 found",
			target: 5,
			want:   true,
		},
		{
			name:   "target 13 found",
			target: 13,
			want:   true,
		},
		{
			name:   "target 18 not found",
			target: 18,
			want:   false,
		},
		{
			name:   "target 1 at top-left",
			target: 1,
			want:   true,
		},
		{
			name:   "target 17 at bottom-right",
			target: 17,
			want:   true,
		},
		{
			name:   "target 0 too small",
			target: 0,
			want:   false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SearchMatrix2D(matrix, tt.target)
			if got != tt.want {
				t.Errorf("SearchMatrix2D(target=%d) = %v, want %v", tt.target, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func SearchMatrix2D(matrix [][]int, target int) bool {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return false
	}

	// Start from top-right corner
	row, col := 0, len(matrix[0])-1

	for row < len(matrix) && col >= 0 {
		if matrix[row][col] == target {
			return true
		} else if matrix[row][col] > target {
			col-- // Eliminate current column (all below are larger)
		} else {
			row++ // Eliminate current row (all to left are smaller)
		}
	}

	return false
}`,
    hints: [
      'Start from top-right corner (or bottom-left).',
      'Compare current element with target. If they match, return true.',
      'If target is smaller, move left (eliminate column with larger values). If target is larger, move down (eliminate row with smaller values).',
      'Time: O(m + n), Space: O(1).',
    ],
    requires: [],
    relatedProblems: ['lc_74_search_2d_matrix', 'lc_240_search_2d_matrix_ii'],
  },
  {
    id: 'lc_543_minimum_time_diff_rotation',
    title: 'Binary Search on Answer: Minimum Rotation',
    category: 'Binary Search',
    difficulty: 'medium',
    order: 543,
    acceptanceRate: 35,
    totalAttempts: 2120,
    tags: ['Binary Search', 'Optimization'],
    description: `You are given a rotated array and need to find the minimum number of rotations needed to make it sorted.

For example, array [3, 4, 5, 1, 2] can be rotated once to get [1, 2, 3, 4, 5].

Find the minimum number of times you need to rotate the array to make it sorted in ascending order.

**Key Insight:** The rotation count equals the index of the minimum element (which got rotated to the front).

**Example 1:**
\`\`\`
Input: nums = [3, 4, 5, 1, 2]
Output: 3
Explanation: Original was [1, 2, 3, 4, 5], rotated right 3 times.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1, 2, 3]
Output: 0
Explanation: Already sorted, no rotation needed.
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [2, 1]
Output: 1
Explanation: Rotated once: [1, 2].
\`\`\`

**Constraints:**
- 1 <= nums.length <= 100
- 1 <= nums[i] <= 100`,
    code: `package main

import "fmt"

// MinimumRotations finds minimum rotations to sort the array.
func MinimumRotations(nums []int) int {
	// TODO: Find the index of minimum element using binary search
	// Rotation count = index of minimum element
	// In a rotated array, minimum is the pivot point
	return 0
}

func main() {
	fmt.Println(MinimumRotations([]int{3, 4, 5, 1, 2})) // Expected: 3
	fmt.Println(MinimumRotations([]int{1, 2, 3}))       // Expected: 0
	fmt.Println(MinimumRotations([]int{2, 1}))          // Expected: 1
	fmt.Println(MinimumRotations([]int{4, 5, 6, 7, 0, 1, 2})) // Expected: 4
}`,
    testCode: `package main

import "testing"

func TestMinimumRotations(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "[3,4,5,1,2]",
			nums: []int{3, 4, 5, 1, 2},
			want: 3,
		},
		{
			name: "[1,2,3] already sorted",
			nums: []int{1, 2, 3},
			want: 0,
		},
		{
			name: "[2,1]",
			nums: []int{2, 1},
			want: 1,
		},
		{
			name: "[4,5,6,7,0,1,2]",
			nums: []int{4, 5, 6, 7, 0, 1, 2},
			want: 4,
		},
		{
			name: "single element",
			nums: []int{5},
			want: 0,
		},
		{
			name: "[3,4,5,1,2,2]",
			nums: []int{3, 4, 5, 1, 2, 2},
			want: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinimumRotations(tt.nums)
			if got != tt.want {
				t.Errorf("MinimumRotations(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MinimumRotations(nums []int) int {
	if len(nums) == 0 {
		return 0
	}

	left, right := 0, len(nums)-1
	minIdx := 0

	// Binary search to find index of minimum element
	for left <= right {
		// If array is already sorted
		if nums[left] < nums[right] {
			break
		}

		mid := left + (right-left)/2

		// Find which half is sorted and which contains the pivot
		if nums[mid] > nums[right] {
			// Right half is unsorted, minimum is in right
			left = mid + 1
		} else {
			// Left half is unsorted (or mid is the minimum)
			right = mid
		}
	}

	return left
}`,
    hints: [
      'In a rotated sorted array, the minimum element is at the rotation point.',
      'Use binary search to find this minimum efficiently.',
      'The answer is the index where the minimum is located.',
    ],
    requires: [],
    relatedProblems: ['lc_33_search_rotated_sorted_array', 'lc_154_find_minimum_rotated_array_ii'],
  },
  {
    id: 'lc_544_single_element_sorted_array_ii',
    title: 'Single Element in Sorted Array (with Pairs)',
    category: 'Binary Search',
    difficulty: 'hard',
    order: 544,
    acceptanceRate: 38,
    totalAttempts: 3450,
    tags: ['Binary Search', 'Array', 'Edge Cases'],
    description: `You are given a sorted array consisting of only integers where every element appears exactly twice, except for one element that appears exactly once.

Find the single element that appears only once.

**Constraint:** Your solution must run in O(log n) time and O(1) space.

**Key Insight:** Use binary search with bit analysis. At each step, determine if the single element is on the left or right based on which side has an odd count.

**Example 1:**
\`\`\`
Input: nums = [1,1,2,3,3,4,4,8,8]
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,3,8,8,8]
Output: 8
Explanation: The single element is 8 and it appears once while the rest appear exactly twice.
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [1,1,2,2,2,3,3]
Output: 2
\`\`\`

**Constraints:**
- 2 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9
- Every element appears exactly twice except for one element which appears once.`,
    code: `package main

import "fmt"

// SingleElementSortedArrayII finds single element appearing once in sorted array.
func SingleElementSortedArrayII(nums []int) int {
	// TODO: Use binary search with pair analysis
	// At even index i, if nums[i] == nums[i+1], left half is complete pairs
	// Check if mid is at even or odd position to decide search direction
	return 0
}

func main() {
	fmt.Println(SingleElementSortedArrayII([]int{1, 1, 2, 3, 3, 4, 4, 8, 8})) // Expected: 2
	fmt.Println(SingleElementSortedArrayII([]int{3, 3, 8, 8, 8}))             // Expected: 8
	fmt.Println(SingleElementSortedArrayII([]int{1, 1, 2, 2, 2, 3, 3}))       // Expected: 2
}`,
    testCode: `package main

import "testing"

func TestSingleElementSortedArrayII(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "[1,1,2,3,3,4,4,8,8]",
			nums: []int{1, 1, 2, 3, 3, 4, 4, 8, 8},
			want: 2,
		},
		{
			name: "[3,3,8,8,8]",
			nums: []int{3, 3, 8, 8, 8},
			want: 8,
		},
		{
			name: "[1,1,2,2,2,3,3]",
			nums: []int{1, 1, 2, 2, 2, 3, 3},
			want: 2,
		},
		{
			name: "single at start",
			nums: []int{1, 2, 2},
			want: 1,
		},
		{
			name: "single at end",
			nums: []int{1, 1, 2},
			want: 2,
		},
		{
			name: "single in middle",
			nums: []int{1, 1, 2, 3, 3},
			want: 2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SingleElementSortedArrayII(tt.nums)
			if got != tt.want {
				t.Errorf("SingleElementSortedArrayII(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func SingleElementSortedArrayII(nums []int) int {
	left, right := 0, len(nums)-1

	for left < right {
		mid := left + (right-left)/2
		// Adjust mid to even index
		if mid%2 == 1 {
			mid--
		}

		// If nums[mid] == nums[mid+1], left half is complete pairs
		if nums[mid] == nums[mid+1] {
			left = mid + 2
		} else {
			right = mid
		}
	}

	return nums[left]
}`,
    hints: [
      'In a valid pairing, element at even index equals element at odd index (forming a pair).',
      'Find the first position where this pairing breaks — that\'s where the single element is.',
      'Use binary search: normalize mid to even index, check if pair is intact, then decide search direction.',
    ],
    requires: [],
    relatedProblems: ['lc_540_single_element_sorted_array', 'lc_480_sliding_window_median'],
  },
  {
    id: 'lc_545_median_of_two_sorted_arrays',
    title: 'Median of Two Sorted Arrays',
    category: 'Binary Search',
    difficulty: 'hard',
    order: 545,
    acceptanceRate: 28,
    totalAttempts: 5670,
    tags: ['Binary Search', 'Arrays', 'Hard'],
    description: `Given two sorted arrays \`nums1\` and \`nums2\` of size m and n respectively, return **the median** of the two sorted arrays.

The overall run time complexity should be O(log(min(m, n))).

**Key Insight:** Binary search on the partition point. The median is found by partitioning the arrays such that:
- Left partition has same number of elements as right partition
- Every element in left is <= every element in right

**Example 1:**
\`\`\`
Input: nums1 = [1,3], nums2 = [2]
Output: 2.00000
Explanation: merged array = [1,2,3], median = 2
\`\`\`

**Example 2:**
\`\`\`
Input: nums1 = [1,2], nums2 = [3,4]
Output: 2.50000
Explanation: merged array = [1,2,3,4], median = (2 + 3) / 2 = 2.5
\`\`\`

**Constraints:**
- nums1.length == m
- nums2.length == n
- 0 <= m <= 1000
- 0 <= n <= 1000
- m + n >= 1
- -10^6 <= nums1[i], nums2[i] <= 10^6`,
    code: `package main

import "math"

func MedianOfTwoSortedArrays(nums1 []int, nums2 []int) float64 {
	if len(nums1) > len(nums2) {
		return MedianOfTwoSortedArrays(nums2, nums1)
	}

	left, right := 0, len(nums1)
	totalLen := len(nums1) + len(nums2)
	halfLen := (totalLen + 1) / 2

	for left <= right {
		cut1 := left + (right-left)/2
		cut2 := halfLen - cut1

		leftMax1 := math.MinInt
		if cut1 > 0 {
			leftMax1 = nums1[cut1-1]
		}
		rightMin1 := math.MaxInt
		if cut1 < len(nums1) {
			rightMin1 = nums1[cut1]
		}

		leftMax2 := math.MinInt
		if cut2 > 0 {
			leftMax2 = nums2[cut2-1]
		}
		rightMin2 := math.MaxInt
		if cut2 < len(nums2) {
			rightMin2 = nums2[cut2]
		}

		if leftMax1 <= rightMin2 && leftMax2 <= rightMin1 {
			// Found correct partition
			if totalLen%2 == 0 {
				return float64(max(leftMax1, leftMax2)+min(rightMin1, rightMin2)) / 2
			}
			return float64(max(leftMax1, leftMax2))
		} else if leftMax1 > rightMin2 {
			right = cut1 - 1
		} else {
			left = cut1 + 1
		}
	}

	return 0.0
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestMedianOfTwoSortedArrays(t *testing.T) {
	tests := []struct {
		name  string
		nums1 []int
		nums2 []int
		want  float64
	}{
		{
			name:  "[1,3] and [2]",
			nums1: []int{1, 3},
			nums2: []int{2},
			want:  2.0,
		},
		{
			name:  "[1,2] and [3,4]",
			nums1: []int{1, 2},
			nums2: []int{3, 4},
			want:  2.5,
		},
		{
			name:  "[] and [1]",
			nums1: []int{},
			nums2: []int{1},
			want:  1.0,
		},
		{
			name:  "[1,3] and [2,7]",
			nums1: []int{1, 3},
			nums2: []int{2, 7},
			want:  2.5,
		},
		{
			name:  "[0,0] and [0,0]",
			nums1: []int{0, 0},
			nums2: []int{0, 0},
			want:  0.0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MedianOfTwoSortedArrays(tt.nums1, tt.nums2)
			if math.Abs(got-tt.want) > 1e-5 {
				t.Errorf("MedianOfTwoSortedArrays(%v, %v) = %f, want %f", tt.nums1, tt.nums2, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "math"

func MedianOfTwoSortedArrays(nums1 []int, nums2 []int) float64 {
	if len(nums1) > len(nums2) {
		return MedianOfTwoSortedArrays(nums2, nums1)
	}

	left, right := 0, len(nums1)
	totalLen := len(nums1) + len(nums2)
	halfLen := (totalLen + 1) / 2

	for left <= right {
		cut1 := left + (right-left)/2
		cut2 := halfLen - cut1

		leftMax1 := math.MinInt
		if cut1 > 0 {
			leftMax1 = nums1[cut1-1]
		}
		rightMin1 := math.MaxInt
		if cut1 < len(nums1) {
			rightMin1 = nums1[cut1]
		}

		leftMax2 := math.MinInt
		if cut2 > 0 {
			leftMax2 = nums2[cut2-1]
		}
		rightMin2 := math.MaxInt
		if cut2 < len(nums2) {
			rightMin2 = nums2[cut2]
		}

		if leftMax1 <= rightMin2 && leftMax2 <= rightMin1 {
			// Found correct partition
			if totalLen%2 == 0 {
				return float64(max(leftMax1, leftMax2)+min(rightMin1, rightMin2)) / 2
			}
			return float64(max(leftMax1, leftMax2))
		} else if leftMax1 > rightMin2 {
			right = cut1 - 1
		} else {
			left = cut1 + 1
		}
	}

	return 0.0
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Binary search on the shorter array to keep time O(log(min(m,n))).',
      'Find a partition where left half and right half have equal total size.',
      'Verify: all elements in left partition <= all elements in right partition.',
      'Median is either the max of left or average of max(left) and min(right).',
    ],
    requires: [],
    relatedProblems: ['lc_4_median_of_two_sorted_arrays', 'lc_480_sliding_window_median'],
  },
  {
    id: 'lc_546_ternary_search_peak',
    title: 'Ternary Search: Find Peak (Floating Point)',
    category: 'Binary Search',
    difficulty: 'medium',
    order: 546,
    acceptanceRate: 40,
    totalAttempts: 1880,
    tags: ['Binary Search', 'Ternary Search', 'Calculus'],
    description: `Suppose an array-like sequence is defined on integers. You're given a function \`f: int -> float\` which has the property that:

\`f(x) = f(y) if x = y\` (function is well-defined)
The sequence has exactly one peak (unimodal)
The peak value might occur at multiple consecutive integers.

Find the peak. Return any integer x where \`f(x)\` is maximum.

**Key Insight:** Use ternary search instead of binary search. Divide the range into 3 parts. The peak must be in the part that goes upward.

**Example 1:**
\`\`\`
f(x) = x^2 for x in [-10, 10]
Peak at x = 10 (or any x with max value)
\`\`\`

**Example 2:**
\`\`\`
f(x) = -x^2 for x in [-10, 10]
Peak at x = 0
\`\`\`

**Constraints:**
- Function is unimodal (single peak)
- Peak is always within the given range
- -10000 <= x <= 10000`,
    code: `package main

import (
	"fmt"
	"math"
)

// TernarySearchPeak finds the peak using ternary search.
func TernarySearchPeak(f func(int) float64, left, right int) int {
	// TODO: Ternary search divides range into 3 parts
	// mid1 = left + (right - left) / 3
	// mid2 = right - (right - left) / 3
	// Compare f(mid1) and f(mid2) to eliminate 1/3 of search space
	return 0
}

func main() {
	// Example: f(x) = -(x-5)^2, peak at x=5
	f := func(x int) float64 {
		return -(math.Pow(float64(x-5), 2))
	}
	fmt.Println(TernarySearchPeak(f, 0, 10)) // Expected: 5
}`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestTernarySearchPeak(t *testing.T) {
	tests := []struct {
		name     string
		f        func(int) float64
		left     int
		right    int
		wantFunc func(int) bool // validator function
	}{
		{
			name: "parabola -x^2+10x",
			f: func(x int) float64 {
				return -math.Pow(float64(x), 2) + 10*float64(x)
			},
			left:  0,
			right: 20,
			wantFunc: func(x int) bool {
				return x == 5 // Peak at x=5
			},
		},
		{
			name: "-(x-5)^2",
			f: func(x int) float64 {
				return -math.Pow(float64(x-5), 2)
			},
			left:  0,
			right: 10,
			wantFunc: func(x int) bool {
				return x == 5
			},
		},
		{
			name: "-(x+100)^2",
			f: func(x int) float64 {
				return -math.Pow(float64(x+100), 2)
			},
			left:  -200,
			right: 0,
			wantFunc: func(x int) bool {
				return x == -100
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := TernarySearchPeak(tt.f, tt.left, tt.right)
			if !tt.wantFunc(got) {
				t.Errorf("TernarySearchPeak() = %d, not a valid peak", got)
			}
		})
	}
}`,
    solution: `package main

func TernarySearchPeak(f func(int) float64, left, right int) int {
	for left < right {
		mid1 := left + (right-left)/3
		mid2 := right - (right-left)/3

		if f(mid1) < f(mid2) {
			// Peak is in right 2/3, eliminate left 1/3
			left = mid1 + 1
		} else {
			// Peak is in left 2/3, eliminate right 1/3
			right = mid2 - 1
		}
	}

	return left
}`,
    hints: [
      'Ternary search divides the range into 3 parts using two midpoints.',
      'Compare function values at mid1 and mid2. The peak must be in the direction where the function increases.',
      'Time: O(log_1.5(n)) which is faster than binary search for this problem.',
    ],
    requires: [],
    relatedProblems: ['lc_162_find_peak_element', 'lc_1095_find_in_mountain_array'],
  },
  {
    id: 'lc_547_find_right_interval',
    title: 'Find Right Interval',
    category: 'Binary Search',
    difficulty: 'medium',
    order: 547,
    acceptanceRate: 46,
    totalAttempts: 2340,
    tags: ['Binary Search', 'Array', 'Intervals'],
    description: `You are given an array of \`intervals\` where \`intervals[i] = [start_i, end_i]\`.

Return an array \`result\` where \`result[i]\` is the index of the interval that has the smallest start that is **greater than or equal to** the end of interval \`i\`. If no such interval exists, return -1 for that query.

**Key Insight:** Sort starts and use binary search to find the smallest start >= each interval's end.

**Example 1:**
\`\`\`
Input: intervals = [[1,2]]
Output: [-1]
Explanation: No interval has a start >= 2.
\`\`\`

**Example 2:**
\`\`\`
Input: intervals = [[3,4],[2,3],[1,2]]
Output: [0,0,1]
Explanation:
- For [3,4], start=3 >= 4 (no)
- For [2,3], start=3 >= 3 (yes) -> index 0
- For [1,2], start=2 >= 2 (yes) -> index 2 has start 2
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 3 * 10^4
- intervals[i].length == 2
- -10^6 <= start_i <= end_i <= 10^6`,
    code: `package main

import "fmt"

// FindRightInterval finds the index of the interval with smallest start >= end.
func FindRightInterval(intervals [][]int) []int {
	// TODO: Extract all starts and sort them
	// For each interval, binary search for smallest start >= its end
	// Map the start value back to original interval index
	return nil
}

func main() {
	fmt.Println(FindRightInterval([][]int{{1, 2}}))                     // Expected: [-1]
	fmt.Println(FindRightInterval([][]int{{3, 4}, {2, 3}, {1, 2}}))     // Expected: [0,0,1]
	fmt.Println(FindRightInterval([][]int{{1, 4}, {2, 3}}))             // Expected: [1,-1]
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestFindRightInterval(t *testing.T) {
	tests := []struct {
		name      string
		intervals [][]int
		want      []int
	}{
		{
			name:      "single interval",
			intervals: [][]int{{1, 2}},
			want:      []int{-1},
		},
		{
			name:      "example 2",
			intervals: [][]int{{3, 4}, {2, 3}, {1, 2}},
			want:      []int{0, 0, 1},
		},
		{
			name:      "[1,4] and [2,3]",
			intervals: [][]int{{1, 4}, {2, 3}},
			want:      []int{1, -1},
		},
		{
			name:      "overlapping intervals",
			intervals: [][]int{{1, 2}, {2, 3}, {3, 4}},
			want:      []int{1, 2, -1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindRightInterval(tt.intervals)
			if !slices.Equal(got, tt.want) {
				t.Errorf("FindRightInterval(%v) = %v, want %v", tt.intervals, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"sort"
)

func FindRightInterval(intervals [][]int) []int {
	n := len(intervals)
	// Create [start, original_index] pairs
	starts := make([][2]int, n)
	for i := 0; i < n; i++ {
		starts[i] = [2]int{intervals[i][0], i}
	}
	// Sort by start value
	sort.Slice(starts, func(i, j int) bool {
		return starts[i][0] < starts[j][0]
	})

	result := make([]int, n)

	// For each interval, find smallest start >= its end
	for i := 0; i < n; i++ {
		end := intervals[i][1]

		// Binary search for smallest start >= end
		left, right := 0, n
		for left < right {
			mid := (left + right) / 2
			if starts[mid][0] < end {
				left = mid + 1
			} else {
				right = mid
			}
		}

		if left == n {
			result[i] = -1
		} else {
			result[i] = starts[left][1]
		}
	}

	return result
}`,
    hints: [
      'Create a sorted list of [start_value, original_index] pairs.',
      'For each interval, binary search in the sorted starts to find the smallest start >= its end value.',
      'Return the original index (not the sorted index) for each result.',
    ],
    requires: [],
    relatedProblems: ['lc_436_find_right_interval', 'lc_1288_remove_covered_intervals'],
  },
  {
    id: 'lc_548_capacity_to_ship_packages',
    title: 'Capacity To Ship Packages Within D Days',
    category: 'Binary Search',
    difficulty: 'medium',
    order: 548,
    acceptanceRate: 42,
    totalAttempts: 3120,
    tags: ['Binary Search', 'Optimization'],
    description: `A conveyor belt has packages that must be shipped from one port to another within \`days\` days.

The \`i\`-th package on the conveyor belt has a weight of \`weights[i]\`. Each day, we load the ship with packages on the conveyor belt (in the order given by weights). We may not reorder the packages. The ship's capacity is some value \`cap\`. It will make one trip each day and return to the starting port every day. We must ship all packages within \`days\` days.

Return the least weight capacity of the ship so that all the packages can be shipped within \`days\` days.

**Key Insight:** Binary search on the answer. For a given capacity, check if all packages can be shipped within days.

**Example 1:**
\`\`\`
Input: weights = [1,2,3,4,5,6,7,8,9,10], days = 5
Output: 15
Explanation: A ship capacity of 15 is the minimum to ship all packages in 5 days.
Day 1: 1,2,3,4,5 = 15
Day 2: 6,7 = 13
Day 3: 8 = 8
Day 4: 9 = 9
Day 5: 10 = 10
\`\`\`

**Example 2:**
\`\`\`
Input: weights = [3,2,2,4,1,4], days = 3
Output: 6
Explanation: A ship capacity of 6 is the minimum to ship all packages in 3 days.
\`\`\`

**Constraints:**
- 1 <= days <= weights.length <= 5 * 10^4
- 1 <= weights[i] <= 500`,
    code: `package main

import "fmt"

// ShipPackages finds minimum capacity needed to ship all packages in days.
func ShipPackages(weights []int, days int) int {
	// TODO: Binary search on capacity range [max(weights), sum(weights)]
	// For each capacity, calculate days needed using greedy approach
	// Find minimum capacity where days_needed <= days
	return 0
}

func main() {
	fmt.Println(ShipPackages([]int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}, 5))  // Expected: 15
	fmt.Println(ShipPackages([]int{3, 2, 2, 4, 1, 4}, 3))               // Expected: 6
	fmt.Println(ShipPackages([]int{1, 2, 3, 1, 1}, 4))                  // Expected: 3
}`,
    testCode: `package main

import "testing"

func TestShipPackages(t *testing.T) {
	tests := []struct {
		name    string
		weights []int
		days    int
		want    int
	}{
		{
			name:    "example 1",
			weights: []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10},
			days:    5,
			want:    15,
		},
		{
			name:    "example 2",
			weights: []int{3, 2, 2, 4, 1, 4},
			days:    3,
			want:    6,
		},
		{
			name:    "[1,2,3,1,1] days=4",
			weights: []int{1, 2, 3, 1, 1},
			days:    4,
			want:    3,
		},
		{
			name:    "single package",
			weights: []int{5},
			days:    1,
			want:    5,
		},
		{
			name:    "one day for all",
			weights: []int{1, 2, 3},
			days:    1,
			want:    6,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ShipPackages(tt.weights, tt.days)
			if got != tt.want {
				t.Errorf("ShipPackages(%v, %d) = %d, want %d", tt.weights, tt.days, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func ShipPackages(weights []int, days int) int {
	canShip := func(capacity int) bool {
		daysNeeded := 1
		currentWeight := 0
		for i := 0; i < len(weights); i++ {
			if currentWeight+weights[i] <= capacity {
				currentWeight += weights[i]
			} else {
				daysNeeded++
				currentWeight = weights[i]
			}
		}
		return daysNeeded <= days
	}

	// Binary search on capacity
	left, right := 0, 0
	for i := 0; i < len(weights); i++ {
		if weights[i] > left {
			left = weights[i]
		}
		right += weights[i]
	}

	for left < right {
		mid := left + (right-left)/2
		if canShip(mid) {
			right = mid
		} else {
			left = mid + 1
		}
	}

	return left
}`,
    hints: [
      'The minimum capacity must be at least the heaviest package (otherwise it can\'t ship).',
      'The maximum capacity needed is the sum of all weights (ship everything in 1 day).',
      'Binary search on capacity. For each capacity, greedily load packages and count days needed.',
    ],
    requires: [],
    relatedProblems: ['lc_1011_capacity_to_ship_packages', 'lc_1482_minimum_number_days_to_make_m_bouquets'],
  },
  {
    id: 'lc_549_minimize_max_distance_gas_station',
    title: 'Minimize the Maximum Distance to Gas Station',
    category: 'Binary Search',
    difficulty: 'hard',
    order: 549,
    acceptanceRate: 31,
    totalAttempts: 2890,
    tags: ['Binary Search', 'Optimization', 'Math'],
    description: `On a horizontal line, we have gas stations at positions \`stations[i]\`, and an integer \`k\`.

We want to add k more gas stations. The goal is to **minimize the largest distance between any two adjacent gas stations** after adding k stations optimally.

Return the smallest possible value of the largest distance between two adjacent gas stations after adding k additional stations at any integer positions.

**Key Insight:** Binary search on the answer (the maximum distance). For each candidate distance, check if we can add <= k stations to achieve it.

**Example 1:**
\`\`\`
Input: stations = [1,2,3,4,5,9,10,14,19], k = 2
Output: 2
Explanation: Add stations at 5.5 (between 5,9) and 9.5 (between 9,10) to minimize max gap.
\`\`\`

**Example 2:**
\`\`\`
Input: stations = [9,9,9,9,9], k = 2
Output: 0
Explanation: Already all at same position.
\`\`\`

**Constraints:**
- 10 <= stations.length <= 2000
- 0 <= stations[i] <= 10^8
- 0 <= k <= 10^5
- stations is sorted in ascending order.`,
    code: `package main

import (
	"fmt"
	"math"
)

// MinimizeMaxDistance finds minimum possible maximum distance with k gas stations added.
func MinimizeMaxDistance(stations []int, k int) float64 {
	// TODO: Binary search on answer (the maximum distance)
	// For candidate distance mid, count how many stations needed to achieve it
	// If needed <= k, we can achieve this distance, search for smaller
	// Otherwise, search for larger
	return 0.0
}

func main() {
	fmt.Println(MinimizeMaxDistance([]int{1, 2, 3, 4, 5, 9, 10, 14, 19}, 2)) // Expected: 2.0
	fmt.Println(MinimizeMaxDistance([]int{9, 9, 9, 9, 9}, 2))                 // Expected: 0.0
}`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestMinimizeMaxDistance(t *testing.T) {
	tests := []struct {
		name     string
		stations []int
		k        int
		want     float64
	}{
		{
			name:     "example 1",
			stations: []int{1, 2, 3, 4, 5, 9, 10, 14, 19},
			k:        2,
			want:     2.0,
		},
		{
			name:     "example 2",
			stations: []int{9, 9, 9, 9, 9},
			k:        2,
			want:     0.0,
		},
		{
			name:     "simple gap",
			stations: []int{1, 10},
			k:        9,
			want:     1.0,
		},
		{
			name:     "no additions needed",
			stations: []int{1, 2, 3},
			k:        0,
			want:     1.0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinimizeMaxDistance(tt.stations, tt.k)
			if math.Abs(got-tt.want) > 1e-5 {
				t.Errorf("MinimizeMaxDistance(%v, %d) = %f, want %f", tt.stations, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "math"

func MinimizeMaxDistance(stations []int, k int) float64 {
	canAchieve := func(maxDist float64) bool {
		needed := 0
		for i := 1; i < len(stations); i++ {
			gap := float64(stations[i] - stations[i-1])
			// How many stations needed to divide this gap?
			needed += int(math.Ceil(gap/maxDist)) - 1
			if needed > k {
				return false
			}
		}
		return needed <= k
	}

	left, right := 0.0, float64(stations[len(stations)-1]-stations[0])

	for right-left > 1e-6 {
		mid := (left + right) / 2
		if canAchieve(mid) {
			right = mid
		} else {
			left = mid
		}
	}

	return right
}`,
    hints: [
      'Binary search on the maximum distance between adjacent stations.',
      'For a given max distance, calculate how many stations we need to add to maintain that distance.',
      'If needed stations <= k, we can achieve this max distance. Try smaller distances.',
      'For gap d and max distance m, we need ceil(d/m) - 1 stations.',
    ],
    requires: [],
    relatedProblems: ['lc_774_minimize_max_distance_to_gas_station', 'lc_1482_minimum_days_to_make_bouquets'],
  },
  {
    id: 'lc_550_single_element_sorted_array_unique',
    title: 'Single Element in Sorted Array (Unique)',
    category: 'Binary Search',
    difficulty: 'medium',
    order: 550,
    acceptanceRate: 48,
    totalAttempts: 2750,
    tags: ['Binary Search', 'Array'],
    description: `You are given a sorted array consisting of only integers where every element appears exactly twice, except for one element that appears exactly once.

Find the single element that appears only once.

**Key Insight:** Use XOR or binary search. At each even index, if nums[i] == nums[i+1], left half is complete pairs. Track the parity of pairs to determine which half contains the single element.

**Example 1:**
\`\`\`
Input: nums = [1,1,2,3,3,4,4,8,8]
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,3,4,7,7,11,11]
Output: 4
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [1]
Output: 1
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- 0 <= nums[i] <= 10^4
- Every element appears exactly twice except for one element which appears once.`,
    code: `package main

import "fmt"

// SingleElementUnique finds single element appearing once in sorted array (unique version).
func SingleElementUnique(nums []int) int {
	// TODO: Binary search with XOR properties
	// XOR all elements where left side is "complete" (even number of each value)
	// Once you find incomplete side, recurse or binary search there
	return 0
}

func main() {
	fmt.Println(SingleElementUnique([]int{1, 1, 2, 3, 3, 4, 4, 8, 8})) // Expected: 2
	fmt.Println(SingleElementUnique([]int{3, 3, 4, 7, 7, 11, 11}))      // Expected: 4
	fmt.Println(SingleElementUnique([]int{1}))                          // Expected: 1
	fmt.Println(SingleElementUnique([]int{1, 1, 2, 2, 3}))              // Expected: 3
}`,
    testCode: `package main

import "testing"

func TestSingleElementUnique(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "[1,1,2,3,3,4,4,8,8]",
			nums: []int{1, 1, 2, 3, 3, 4, 4, 8, 8},
			want: 2,
		},
		{
			name: "[3,3,4,7,7,11,11]",
			nums: []int{3, 3, 4, 7, 7, 11, 11},
			want: 4,
		},
		{
			name: "[1]",
			nums: []int{1},
			want: 1,
		},
		{
			name: "[1,1,2,2,3]",
			nums: []int{1, 1, 2, 2, 3},
			want: 3,
		},
		{
			name: "[0,0,1,1,2,2,5,9,9]",
			nums: []int{0, 0, 1, 1, 2, 2, 5, 9, 9},
			want: 5,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SingleElementUnique(tt.nums)
			if got != tt.want {
				t.Errorf("SingleElementUnique(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func SingleElementUnique(nums []int) int {
	left, right := 0, len(nums)-1

	for left < right {
		// Normalize mid to even index
		mid := left + (right-left)/2
		if mid%2 == 1 {
			mid--
		}

		// Check if left half is complete pairs
		if nums[mid] == nums[mid+1] {
			// Left half is complete, single element is in right half
			left = mid + 2
		} else {
			// Left half has the single element (or mid is the single)
			right = mid
		}
	}

	return nums[left]
}`,
    hints: [
      'In sorted array with all pairs, at each even index i, check if nums[i] == nums[i+1].',
      'If yes, left half [0..i] has complete pairs. Single element is in right half.',
      'If no, the single element is in left half (including position i).',
      'Binary search on this property using normalized even indices.',
    ],
    requires: [],
    relatedProblems: ['lc_540_single_element_sorted_array', 'lc_441_arranging_coins'],
  },
]
