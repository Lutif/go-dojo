import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 1 concept chain: Arrays & Two Pointers.
//
// Every step introduces exactly one new idea and lists the earlier steps it
// builds on. Order in `steps` is the order the learner sees. Validate with
// `bun scripts/check-chains.ts` after any edit.

export const ARRAYS_TWO_POINTERS_CHAIN: ConceptChain = {
  stageId: 'arrays-two-pointers',
  steps: [
    {
      id: 'tp_01_reverse_array',
      concept: 'Two indices that start at opposite ends and walk toward each other.',
      requires: [],
    },
    {
      id: 'lc_125_valid_palindrome',
      concept: 'Compare what the two ends point at, and let each pointer skip items on its own.',
      requires: ['tp_01_reverse_array'],
    },
    {
      id: 'lc_167_two_sum_ii',
      concept: 'On sorted input, the comparison tells you which pointer to move.',
      requires: ['tp_01_reverse_array'],
    },
    {
      id: 'lc_977_squares_of_sorted_array',
      concept: 'Pick the larger end each step and write the output from the back.',
      requires: ['lc_167_two_sum_ii'],
    },
    {
      id: 'lc_011_container_with_most_water',
      concept: 'A greedy rule for which end to give up: always move the shorter side.',
      requires: ['lc_167_two_sum_ii'],
    },
    {
      id: 'lc_283_move_zeroes',
      concept: 'Two indices moving the same way: a reader that scans and a writer that keeps.',
      requires: ['tp_01_reverse_array'],
    },
    {
      id: 'lc_026_remove_duplicates_sorted_array',
      concept: 'The writer decides what to keep by looking at the last item it kept.',
      requires: ['lc_283_move_zeroes'],
    },
    {
      id: 'lc_905_sort_array_by_parity',
      concept: 'Partition in place: swap items across a boundary instead of overwriting.',
      requires: ['lc_283_move_zeroes'],
    },
    {
      id: 'lc_075_sort_colors',
      concept: 'Three regions, three indices: partition into low, middle and high in one pass.',
      requires: ['lc_905_sort_array_by_parity'],
    },
    {
      id: 'lc_088_merge_sorted_array',
      concept: 'One pointer per input array, filling the result from the back.',
      requires: ['lc_977_squares_of_sorted_array'],
    },
    {
      id: 'lc_015_3sum',
      concept: 'Sort first, fix one element, then run a two-pointer search on the rest while skipping duplicates.',
      requires: ['lc_167_two_sum_ii', 'lc_026_remove_duplicates_sorted_array'],
    },
    {
      id: 'lc_016_3sum_closest',
      concept: 'The same sweep can track a best-so-far answer instead of an exact match.',
      requires: ['lc_015_3sum'],
    },
    {
      id: 'lc_018_4sum',
      concept: 'Nest one more fixed element: k-sum reduces to (k-1)-sum.',
      requires: ['lc_015_3sum'],
    },
    {
      id: 'tp_02_water_levels',
      concept: 'Running maximum from the left and from the right.',
      requires: ['lc_977_squares_of_sorted_array'],
    },
    {
      id: 'lc_042_trapping_rain_water',
      concept: 'Combine the running maximums with converging pointers to get O(1) space.',
      requires: ['tp_02_water_levels', 'lc_011_container_with_most_water'],
    },
  ],
}

type Draft = Omit<Problem, 'category' | 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  {
    id: 'tp_01_reverse_array',
    title: 'Reverse an Array In Place',
    difficulty: 'easy',
    tags: ['Array', 'Two Pointers'],
    description: `Reverse the slice \`nums\` in place. Do not allocate a second slice.

**Example 1:**
\`\`\`
Input: nums = [1, 2, 3, 4, 5]
Output: [5, 4, 3, 2, 1]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [7, 8]
Output: [8, 7]
\`\`\`

**Constraints:**
- 0 <= len(nums) <= 10^5`,
    code: `package main

// ReverseInPlace reverses nums without allocating a new slice.
func ReverseInPlace(nums []int) {
	// TODO: put one index at each end, swap, and move both inward
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestReverseInPlace(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want []int
	}{
		{"odd length", []int{1, 2, 3, 4, 5}, []int{5, 4, 3, 2, 1}},
		{"even length", []int{1, 2, 3, 4}, []int{4, 3, 2, 1}},
		{"two items", []int{7, 8}, []int{8, 7}},
		{"single item", []int{9}, []int{9}},
		{"empty", []int{}, []int{}},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := slices.Clone(tt.nums)
			ReverseInPlace(got)
			if !slices.Equal(got, tt.want) {
				t.Errorf("ReverseInPlace(%v) = %v, want %v", tt.nums, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

// ReverseInPlace reverses nums without allocating a new slice.
func ReverseInPlace(nums []int) {
	left, right := 0, len(nums)-1
	for left < right {
		nums[left], nums[right] = nums[right], nums[left]
		left++
		right--
	}
}
`,
    hints: [
      'Keep two indices: left starts at 0, right starts at len(nums)-1.',
      'Go can swap in one line: nums[left], nums[right] = nums[right], nums[left].',
      'Stop when left >= right. The middle item of an odd-length slice stays where it is.',
    ],
  },
  {
    id: 'lc_125_valid_palindrome',
    title: 'Valid Palindrome',
    difficulty: 'easy',
    tags: ['String', 'Two Pointers'],
    description: `Return true if \`s\` reads the same forwards and backwards once you ignore case and every character that is not a letter or digit. The input is ASCII.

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
- 0 <= len(s) <= 2 × 10^5
- An empty string, or one with no letters or digits, is a palindrome`,
    code: `package main

// IsPalindrome reports whether s is a palindrome, ignoring case and
// non-alphanumeric characters.
func IsPalindrome(s string) bool {
	// TODO: converge from both ends, skipping characters that do not count
	return false
}
`,
    testCode: `package main

import "testing"

func TestIsPalindrome(t *testing.T) {
	tests := []struct {
		s    string
		want bool
	}{
		{"A man, a plan, a canal: Panama", true},
		{"race a car", false},
		{" ", true},
		{"", true},
		{"0P", false},
		{"ab_a", true},
		{"Abba", true},
		{".,", true},
		{"a.b,c", false},
	}
	for _, tt := range tests {
		if got := IsPalindrome(tt.s); got != tt.want {
			t.Errorf("IsPalindrome(%q) = %v, want %v", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// IsPalindrome reports whether s is a palindrome, ignoring case and
// non-alphanumeric characters.
func IsPalindrome(s string) bool {
	left, right := 0, len(s)-1
	for left < right {
		if !isAlnum(s[left]) {
			left++
			continue
		}
		if !isAlnum(s[right]) {
			right--
			continue
		}
		if lower(s[left]) != lower(s[right]) {
			return false
		}
		left++
		right--
	}
	return true
}

func isAlnum(c byte) bool {
	return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')
}

func lower(c byte) byte {
	if c >= 'A' && c <= 'Z' {
		return c + 'a' - 'A'
	}
	return c
}
`,
    hints: [
      'Same shape as reversing an array: left at 0, right at len(s)-1, loop while left < right.',
      'If s[left] is not a letter or digit, move only left and try again. Same for right.',
      'When both point at real characters, compare their lowercase forms. s[i] is a byte, so c + \'a\' - \'A\' lowercases an uppercase letter.',
    ],
  },
  {
    id: 'lc_167_two_sum_ii',
    title: 'Two Sum II — Input Array Is Sorted',
    difficulty: 'easy',
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `\`numbers\` is sorted in non-decreasing order. Find the two numbers that add up to \`target\` and return their positions as \`[i, j]\` with \`i < j\`, counting from **1**.

Exactly one answer exists. Use O(1) extra space.

**Example 1:**
\`\`\`
Input: numbers = [2, 7, 11, 15], target = 9
Output: [1, 2]
\`\`\`

**Example 2:**
\`\`\`
Input: numbers = [2, 3, 4], target = 6
Output: [1, 3]
\`\`\`

**Constraints:**
- 2 <= len(numbers) <= 3 × 10^4
- numbers is sorted in non-decreasing order`,
    code: `package main

// TwoSumSorted returns the 1-based positions of the two numbers in the
// sorted slice that add up to target.
func TwoSumSorted(numbers []int, target int) []int {
	// TODO: converge from both ends; the sum tells you which side to move
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestTwoSumSorted(t *testing.T) {
	tests := []struct {
		numbers []int
		target  int
		want    []int
	}{
		{[]int{2, 7, 11, 15}, 9, []int{1, 2}},
		{[]int{2, 3, 4}, 6, []int{1, 3}},
		{[]int{-1, 0}, -1, []int{1, 2}},
		{[]int{1, 2, 3, 4, 4, 9, 56, 90}, 8, []int{4, 5}},
		{[]int{-10, -3, 2, 5, 8}, -1, []int{2, 3}},
		{[]int{1, 3, 5, 7, 9}, 16, []int{4, 5}},
	}
	for _, tt := range tests {
		got := TwoSumSorted(tt.numbers, tt.target)
		if !slices.Equal(got, tt.want) {
			t.Errorf("TwoSumSorted(%v, %d) = %v, want %v", tt.numbers, tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TwoSumSorted returns the 1-based positions of the two numbers in the
// sorted slice that add up to target.
func TwoSumSorted(numbers []int, target int) []int {
	left, right := 0, len(numbers)-1
	for left < right {
		sum := numbers[left] + numbers[right]
		switch {
		case sum == target:
			return []int{left + 1, right + 1}
		case sum < target:
			left++ // need a bigger sum: only moving left can raise it
		default:
			right-- // need a smaller sum: only moving right can lower it
		}
	}
	return nil
}
`,
    hints: [
      'Start with the smallest and the largest number: left at 0, right at the end.',
      'If the sum is too small, the smallest number cannot be part of any answer with what is left, so move left up. If it is too big, move right down.',
      'Each step discards one number for good, so the loop runs at most n times. Remember the answer is 1-based.',
    ],
  },
  {
    id: 'lc_977_squares_of_sorted_array',
    title: 'Squares of a Sorted Array',
    difficulty: 'easy',
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `\`nums\` is sorted in non-decreasing order and may contain negatives. Return a new slice with the square of each number, also sorted in non-decreasing order. Do it in O(n), without calling a sort.

**Example 1:**
\`\`\`
Input: nums = [-4, -1, 0, 3, 10]
Output: [0, 1, 9, 16, 100]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [-7, -3, 2, 3, 11]
Output: [4, 9, 9, 49, 121]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^4
- -10^4 <= nums[i] <= 10^4`,
    code: `package main

// SortedSquares returns the squares of nums in non-decreasing order.
func SortedSquares(nums []int) []int {
	// TODO: the biggest square is always at one of the two ends
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestSortedSquares(t *testing.T) {
	tests := []struct {
		nums []int
		want []int
	}{
		{[]int{-4, -1, 0, 3, 10}, []int{0, 1, 9, 16, 100}},
		{[]int{-7, -3, 2, 3, 11}, []int{4, 9, 9, 49, 121}},
		{[]int{-5, -3, -1}, []int{1, 9, 25}},
		{[]int{1, 2, 3}, []int{1, 4, 9}},
		{[]int{-2}, []int{4}},
		{[]int{-3, 3}, []int{9, 9}},
	}
	for _, tt := range tests {
		in := slices.Clone(tt.nums)
		got := SortedSquares(in)
		if !slices.Equal(got, tt.want) {
			t.Errorf("SortedSquares(%v) = %v, want %v", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// SortedSquares returns the squares of nums in non-decreasing order.
func SortedSquares(nums []int) []int {
	result := make([]int, len(nums))
	left, right := 0, len(nums)-1
	for i := len(nums) - 1; i >= 0; i-- {
		l, r := nums[left]*nums[left], nums[right]*nums[right]
		if l > r {
			result[i] = l
			left++
		} else {
			result[i] = r
			right--
		}
	}
	return result
}
`,
    hints: [
      'After squaring, the largest value comes from either the most negative number (left end) or the most positive (right end).',
      'Compare the squares at left and right, take the larger, and move that pointer inward.',
      'You discover values from largest to smallest, so fill the result from its last index down to 0.',
    ],
  },
  {
    id: 'lc_011_container_with_most_water',
    title: 'Container With Most Water',
    difficulty: 'medium',
    tags: ['Array', 'Two Pointers', 'Greedy'],
    description: `\`height[i]\` is the height of a vertical line at position \`i\`. Pick two lines; together with the x-axis they form a container that holds \`min(height[i], height[j]) × (j - i)\` water. Return the largest amount any pair can hold.

**Example 1:**
\`\`\`
Input: height = [1, 8, 6, 2, 5, 4, 8, 3, 7]
Output: 49
Explanation: lines at index 1 (height 8) and index 8 (height 7): min(8, 7) × 7 = 49
\`\`\`

**Example 2:**
\`\`\`
Input: height = [1, 1]
Output: 1
\`\`\`

**Constraints:**
- 2 <= len(height) <= 10^5
- 0 <= height[i] <= 10^4`,
    code: `package main

// MaxArea returns the most water any two lines can hold.
func MaxArea(height []int) int {
	// TODO: start with the widest container, then decide which side to give up
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMaxArea(t *testing.T) {
	tests := []struct {
		height []int
		want   int
	}{
		{[]int{1, 8, 6, 2, 5, 4, 8, 3, 7}, 49},
		{[]int{1, 1}, 1},
		{[]int{4, 3, 2, 1, 4}, 16},
		{[]int{1, 2, 1}, 2},
		{[]int{0, 0}, 0},
		{[]int{1, 2, 4, 3}, 4},
		{[]int{2, 3, 10, 5, 7, 8, 9}, 36},
	}
	for _, tt := range tests {
		if got := MaxArea(tt.height); got != tt.want {
			t.Errorf("MaxArea(%v) = %d, want %d", tt.height, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaxArea returns the most water any two lines can hold.
func MaxArea(height []int) int {
	left, right := 0, len(height)-1
	best := 0
	for left < right {
		area := min(height[left], height[right]) * (right - left)
		if area > best {
			best = area
		}
		// The shorter line limits this container. Keeping it while
		// narrowing can never do better, so give it up.
		if height[left] < height[right] {
			left++
		} else {
			right--
		}
	}
	return best
}
`,
    hints: [
      'Start with left at 0 and right at the end: the widest possible container. Record its area.',
      'Every move makes the container narrower, so the only way to improve is a taller limiting line. Which of the two lines is the limit?',
      'Move the pointer at the shorter line inward. Any container that keeps the shorter line and is narrower holds less, so nothing is lost.',
    ],
  },
  {
    id: 'lc_283_move_zeroes',
    title: 'Move Zeroes',
    difficulty: 'easy',
    tags: ['Array', 'Two Pointers'],
    description: `Move every 0 in \`nums\` to the end, in place, keeping the non-zero numbers in their original order.

**Example 1:**
\`\`\`
Input: nums = [0, 1, 0, 3, 12]
Output: [1, 3, 12, 0, 0]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0]
Output: [0]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^4
- Do not allocate another slice`,
    code: `package main

// MoveZeroes moves all zeroes to the end of nums, keeping the order of
// the other numbers.
func MoveZeroes(nums []int) {
	// TODO: one index reads every item, another marks where the next keeper goes
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestMoveZeroes(t *testing.T) {
	tests := []struct {
		nums []int
		want []int
	}{
		{[]int{0, 1, 0, 3, 12}, []int{1, 3, 12, 0, 0}},
		{[]int{0}, []int{0}},
		{[]int{1, 2, 3}, []int{1, 2, 3}},
		{[]int{0, 0, 1}, []int{1, 0, 0}},
		{[]int{4, 0, 5, 0, 0, 6}, []int{4, 5, 6, 0, 0, 0}},
		{[]int{0, 0, 0}, []int{0, 0, 0}},
		{[]int{-1, 0, -2}, []int{-1, -2, 0}},
	}
	for _, tt := range tests {
		got := slices.Clone(tt.nums)
		MoveZeroes(got)
		if !slices.Equal(got, tt.want) {
			t.Errorf("MoveZeroes(%v) = %v, want %v", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MoveZeroes moves all zeroes to the end of nums, keeping the order of
// the other numbers.
func MoveZeroes(nums []int) {
	write := 0
	for read := 0; read < len(nums); read++ {
		if nums[read] != 0 {
			nums[write], nums[read] = nums[read], nums[write]
			write++
		}
	}
}
`,
    hints: [
      'This time both indices start at 0 and move right. read visits every item; write only moves when you keep something.',
      'Everything before write is a non-zero number in its final place.',
      'When nums[read] is non-zero, swap it with nums[write] and advance write. The swap pushes a zero toward the end for free.',
    ],
  },
  {
    id: 'lc_026_remove_duplicates_sorted_array',
    title: 'Remove Duplicates from Sorted Array',
    difficulty: 'easy',
    tags: ['Array', 'Two Pointers'],
    description: `\`nums\` is sorted in non-decreasing order. Remove duplicates in place so each value appears once, keeping the order. Return \`k\`, the number of unique values; the first \`k\` items of \`nums\` must hold them. What is left after index \`k-1\` does not matter.

**Example 1:**
\`\`\`
Input: nums = [1, 1, 2]
Output: 2, nums = [1, 2, _]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
Output: 5, nums = [0, 1, 2, 3, 4, _, _, _, _, _]
\`\`\`

**Constraints:**
- 0 <= len(nums) <= 3 × 10^4
- Use O(1) extra space`,
    code: `package main

// RemoveDuplicates keeps one copy of each value at the front of the sorted
// slice and returns how many there are.
func RemoveDuplicates(nums []int) int {
	// TODO: reader and writer again; keep an item only if it differs from the last one kept
	return 0
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestRemoveDuplicates(t *testing.T) {
	tests := []struct {
		nums []int
		want []int
	}{
		{[]int{1, 1, 2}, []int{1, 2}},
		{[]int{0, 0, 1, 1, 1, 2, 2, 3, 3, 4}, []int{0, 1, 2, 3, 4}},
		{[]int{}, []int{}},
		{[]int{7}, []int{7}},
		{[]int{1, 2, 3}, []int{1, 2, 3}},
		{[]int{5, 5, 5, 5}, []int{5}},
		{[]int{-3, -3, 0, 0, 2}, []int{-3, 0, 2}},
	}
	for _, tt := range tests {
		got := slices.Clone(tt.nums)
		k := RemoveDuplicates(got)
		if k != len(tt.want) {
			t.Errorf("RemoveDuplicates(%v) returned %d, want %d", tt.nums, k, len(tt.want))
			continue
		}
		if !slices.Equal(got[:k], tt.want) {
			t.Errorf("RemoveDuplicates(%v) left %v at the front, want %v", tt.nums, got[:k], tt.want)
		}
	}
}
`,
    solution: `package main

// RemoveDuplicates keeps one copy of each value at the front of the sorted
// slice and returns how many there are.
func RemoveDuplicates(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	write := 1 // nums[0] is always kept
	for read := 1; read < len(nums); read++ {
		if nums[read] != nums[write-1] {
			nums[write] = nums[read]
			write++
		}
	}
	return write
}
`,
    hints: [
      'Same reader/writer pair as Move Zeroes. Only the "should I keep this?" test changes.',
      'Because the slice is sorted, duplicates sit next to each other. The last item you kept is nums[write-1].',
      'Keep nums[read] when it differs from nums[write-1]. Handle the empty slice before the loop.',
    ],
  },
  {
    id: 'lc_905_sort_array_by_parity',
    title: 'Sort Array By Parity',
    difficulty: 'easy',
    tags: ['Array', 'Two Pointers', 'Partitioning'],
    description: `Rearrange \`nums\` in place so that every even number comes before every odd number, and return it. Any order inside the even group and inside the odd group is accepted.

**Example 1:**
\`\`\`
Input: nums = [3, 1, 2, 4]
Output: [2, 4, 3, 1]
Explanation: [4, 2, 3, 1], [2, 4, 1, 3] and [4, 2, 1, 3] are also accepted.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0]
Output: [0]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 5000
- 0 <= nums[i] <= 5000`,
    code: `package main

// SortArrayByParity moves the even numbers in front of the odd ones, in
// place, and returns nums.
func SortArrayByParity(nums []int) []int {
	// TODO: keep a boundary index; everything before it is even
	return nums
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestSortArrayByParity(t *testing.T) {
	tests := [][]int{
		{3, 1, 2, 4},
		{0},
		{1},
		{1, 3, 5},
		{2, 4, 6},
		{1, 2},
		{7, 0, 5, 8, 3, 6, 1, 4},
		{1, 1, 2, 2, 1, 2},
	}
	for _, nums := range tests {
		got := SortArrayByParity(slices.Clone(nums))

		a, b := slices.Clone(nums), slices.Clone(got)
		slices.Sort(a)
		slices.Sort(b)
		if !slices.Equal(a, b) {
			t.Errorf("SortArrayByParity(%v) = %v: the numbers changed", nums, got)
			continue
		}
		seenOdd := false
		for _, v := range got {
			if v%2 == 1 {
				seenOdd = true
			} else if seenOdd {
				t.Errorf("SortArrayByParity(%v) = %v: even number %d comes after an odd one", nums, got, v)
				break
			}
		}
	}
}
`,
    solution: `package main

// SortArrayByParity moves the even numbers in front of the odd ones, in
// place, and returns nums.
func SortArrayByParity(nums []int) []int {
	boundary := 0 // nums[:boundary] are all even
	for i := range nums {
		if nums[i]%2 == 0 {
			nums[boundary], nums[i] = nums[i], nums[boundary]
			boundary++
		}
	}
	return nums
}
`,
    hints: [
      'Think of the writer from Move Zeroes as a boundary: everything before it belongs to the first group.',
      'Scan with i. When nums[i] is even, swap it with nums[boundary] and move the boundary right.',
      'Swapping instead of overwriting means no number is lost, so nothing needs to be filled in afterwards.',
    ],
  },
  {
    id: 'lc_075_sort_colors',
    title: 'Sort Colors',
    difficulty: 'medium',
    tags: ['Array', 'Two Pointers', 'Partitioning', 'Sorting'],
    description: `\`nums\` contains only 0, 1 and 2 (red, white, blue). Sort it in place so all 0s come first, then 1s, then 2s. Do it in a single pass with O(1) extra space, without counting and without calling a sort.

**Example 1:**
\`\`\`
Input: nums = [2, 0, 2, 1, 1, 0]
Output: [0, 0, 1, 1, 2, 2]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2, 0, 1]
Output: [0, 1, 2]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 300
- nums[i] is 0, 1 or 2`,
    code: `package main

// SortColors sorts a slice of 0s, 1s and 2s in place in one pass.
func SortColors(nums []int) {
	// TODO: one boundary for the 0s, one for the 2s, and a scanning index between them
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestSortColors(t *testing.T) {
	tests := [][]int{
		{2, 0, 2, 1, 1, 0},
		{2, 0, 1},
		{0},
		{1},
		{2},
		{1, 1, 1},
		{2, 2, 0, 0},
		{1, 2, 0},
		{2, 1, 2, 0, 0, 1, 2, 1, 0},
		{0, 1, 2},
		{1, 0},
		{2, 2, 1},
	}
	for _, nums := range tests {
		got := slices.Clone(nums)
		SortColors(got)
		want := slices.Clone(nums)
		slices.Sort(want)
		if !slices.Equal(got, want) {
			t.Errorf("SortColors(%v) = %v, want %v", nums, got, want)
		}
	}
}
`,
    solution: `package main

// SortColors sorts a slice of 0s, 1s and 2s in place in one pass.
//
// Invariant: nums[:low] are 0, nums[low:mid] are 1, nums[high+1:] are 2,
// and nums[mid:high+1] is not looked at yet.
func SortColors(nums []int) {
	low, mid, high := 0, 0, len(nums)-1
	for mid <= high {
		switch nums[mid] {
		case 0:
			nums[low], nums[mid] = nums[mid], nums[low]
			low++
			mid++
		case 1:
			mid++
		case 2:
			nums[mid], nums[high] = nums[high], nums[mid]
			high-- // do not advance mid: the item swapped in is unseen
		}
	}
}
`,
    hints: [
      'Sort Array By Parity used one boundary for two groups. Three groups need two boundaries: low grows from the left for 0s, high shrinks from the right for 2s.',
      'Scan with mid. A 0 is swapped to low (advance both). A 1 stays (advance mid). A 2 is swapped to high (shrink high).',
      'After swapping with high, do not advance mid: the value that arrived has not been examined. Loop while mid <= high.',
    ],
  },
  {
    id: 'lc_088_merge_sorted_array',
    title: 'Merge Sorted Array',
    difficulty: 'easy',
    tags: ['Array', 'Two Pointers', 'Merge'],
    description: `\`nums1\` and \`nums2\` are sorted in non-decreasing order. \`nums1\` has length \`m + n\`: its first \`m\` items are real values and the last \`n\` are zero placeholders. Merge the \`n\` values of \`nums2\` into \`nums1\` so that it is sorted. Do not return anything and do not allocate another slice.

**Example 1:**
\`\`\`
Input: nums1 = [1, 2, 3, 0, 0, 0], m = 3, nums2 = [2, 5, 6], n = 3
Output: nums1 = [1, 2, 2, 3, 5, 6]
\`\`\`

**Example 2:**
\`\`\`
Input: nums1 = [0], m = 0, nums2 = [1], n = 1
Output: nums1 = [1]
\`\`\`

**Constraints:**
- 0 <= m, n <= 200
- len(nums1) == m + n, len(nums2) == n`,
    code: `package main

// Merge merges the n sorted values of nums2 into nums1, whose first m
// items are sorted values followed by n placeholders.
func Merge(nums1 []int, m int, nums2 []int, n int) {
	// TODO: one index per array, both starting at the last real value
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestMerge(t *testing.T) {
	tests := []struct {
		nums1 []int
		m     int
		nums2 []int
		n     int
		want  []int
	}{
		{[]int{1, 2, 3, 0, 0, 0}, 3, []int{2, 5, 6}, 3, []int{1, 2, 2, 3, 5, 6}},
		{[]int{1}, 1, []int{}, 0, []int{1}},
		{[]int{0}, 0, []int{1}, 1, []int{1}},
		{[]int{4, 5, 6, 0, 0, 0}, 3, []int{1, 2, 3}, 3, []int{1, 2, 3, 4, 5, 6}},
		{[]int{1, 2, 3, 0, 0, 0}, 3, []int{4, 5, 6}, 3, []int{1, 2, 3, 4, 5, 6}},
		{[]int{2, 0}, 1, []int{1}, 1, []int{1, 2}},
		{[]int{-1, 0, 0, 3, 3, 3, 0, 0, 0}, 6, []int{1, 2, 2}, 3, []int{-1, 0, 0, 1, 2, 2, 3, 3, 3}},
	}
	for _, tt := range tests {
		got := slices.Clone(tt.nums1)
		Merge(got, tt.m, slices.Clone(tt.nums2), tt.n)
		if !slices.Equal(got, tt.want) {
			t.Errorf("Merge(%v, %d, %v, %d) left nums1 = %v, want %v", tt.nums1, tt.m, tt.nums2, tt.n, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Merge merges the n sorted values of nums2 into nums1, whose first m
// items are sorted values followed by n placeholders.
func Merge(nums1 []int, m int, nums2 []int, n int) {
	i, j := m-1, n-1
	for write := m + n - 1; j >= 0; write-- {
		if i >= 0 && nums1[i] > nums2[j] {
			nums1[write] = nums1[i]
			i--
		} else {
			nums1[write] = nums2[j]
			j--
		}
	}
}
`,
    hints: [
      'Squares of a Sorted Array filled its result from the back with the larger of two candidates. Do the same, but the two candidates now come from two different arrays.',
      'Writing from the back is what makes it safe: the free space is at the end of nums1, so you never overwrite a value you still need.',
      'Use i = m-1, j = n-1, write = m+n-1. You can stop as soon as nums2 is used up; whatever is left of nums1 is already in place.',
    ],
  },
  {
    id: 'lc_015_3sum',
    title: '3Sum',
    difficulty: 'medium',
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `Return every unique triplet of values from \`nums\` that adds up to 0. Each triplet uses three different positions. The result must not contain the same triplet twice; the order of the triplets, and of the numbers inside each, does not matter.

**Example 1:**
\`\`\`
Input: nums = [-1, 0, 1, 2, -1, -4]
Output: [[-1, -1, 2], [-1, 0, 1]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0, 0, 0, 0]
Output: [[0, 0, 0]]
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [0, 1, 1]
Output: []
\`\`\`

**Constraints:**
- 3 <= len(nums) <= 3000
- Aim for O(n^2) time`,
    code: `package main

// ThreeSum returns all unique triplets in nums that sum to zero.
func ThreeSum(nums []int) [][]int {
	// TODO: sort, fix one number, then solve Two Sum II on what is to its right
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

// canon sorts each triplet and then the list, so answers can be compared
// regardless of order.
func canon(res [][]int) [][]int {
	out := make([][]int, len(res))
	for i, r := range res {
		c := slices.Clone(r)
		slices.Sort(c)
		out[i] = c
	}
	slices.SortFunc(out, func(a, b []int) int { return slices.Compare(a, b) })
	return out
}

func TestThreeSum(t *testing.T) {
	tests := []struct {
		nums []int
		want [][]int
	}{
		{[]int{-1, 0, 1, 2, -1, -4}, [][]int{{-1, -1, 2}, {-1, 0, 1}}},
		{[]int{0, 1, 1}, [][]int{}},
		{[]int{0, 0, 0}, [][]int{{0, 0, 0}}},
		{[]int{0, 0, 0, 0}, [][]int{{0, 0, 0}}},
		{[]int{-2, 0, 0, 2, 2}, [][]int{{-2, 0, 2}}},
		{[]int{3, -2, 1, 0, -1, 2}, [][]int{{-2, -1, 3}, {-2, 0, 2}, {-1, 0, 1}}},
		{[]int{1, 2, 3}, [][]int{}},
		{[]int{-1, -1, -1, 2, 2}, [][]int{{-1, -1, 2}}},
	}
	for _, tt := range tests {
		got := canon(ThreeSum(slices.Clone(tt.nums)))
		want := canon(tt.want)
		if !slices.EqualFunc(got, want, func(a, b []int) bool { return slices.Equal(a, b) }) {
			t.Errorf("ThreeSum(%v) = %v, want %v", tt.nums, got, want)
		}
	}
}
`,
    solution: `package main

import "slices"

// ThreeSum returns all unique triplets in nums that sum to zero.
func ThreeSum(nums []int) [][]int {
	slices.Sort(nums)
	var res [][]int
	for i := 0; i < len(nums)-2; i++ {
		if i > 0 && nums[i] == nums[i-1] {
			continue // same first number as last round: same triplets
		}
		left, right := i+1, len(nums)-1
		for left < right {
			sum := nums[i] + nums[left] + nums[right]
			switch {
			case sum < 0:
				left++
			case sum > 0:
				right--
			default:
				res = append(res, []int{nums[i], nums[left], nums[right]})
				left++
				right--
				for left < right && nums[left] == nums[left-1] {
					left++ // skip repeats of the second number
				}
			}
		}
	}
	return res
}
`,
    hints: [
      'Sort first. Then for each index i, you need two numbers to its right that add up to -nums[i]. That is exactly Two Sum II.',
      'Unlike Two Sum II, there can be several answers per i, so after recording one, move both pointers and keep going.',
      'Duplicates sit next to each other once sorted (as in Remove Duplicates). Skip i when nums[i] == nums[i-1], and after a hit skip left past equal values.',
    ],
  },
  {
    id: 'lc_016_3sum_closest',
    title: '3Sum Closest',
    difficulty: 'medium',
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `Pick three numbers at different positions in \`nums\` whose sum is as close as possible to \`target\`, and return that sum. Each input has exactly one closest sum.

**Example 1:**
\`\`\`
Input: nums = [-1, 2, 1, -4], target = 1
Output: 2
Explanation: -1 + 2 + 1 = 2 is the closest sum to 1.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0, 0, 0], target = 1
Output: 0
\`\`\`

**Constraints:**
- 3 <= len(nums) <= 500
- Aim for O(n^2) time`,
    code: `package main

// ThreeSumClosest returns the sum of three numbers in nums that is
// closest to target.
func ThreeSumClosest(nums []int, target int) int {
	// TODO: the 3Sum sweep, remembering the best sum seen so far
	return 0
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestThreeSumClosest(t *testing.T) {
	tests := []struct {
		nums   []int
		target int
		want   int
	}{
		{[]int{-1, 2, 1, -4}, 1, 2},
		{[]int{0, 0, 0}, 1, 0},
		{[]int{1, 1, 1, 0}, -100, 2},
		{[]int{1, 2, 5, 10, 11}, 12, 13},
		{[]int{4, 0, 5, -5, 3, 3, 0, -4, -5}, -2, -2},
		{[]int{1, 1, 1, 1}, 3, 3},
		{[]int{-3, -2, -5, 3, -4}, -1, -2},
		{[]int{10, 20, 30, 40, 50}, 1000, 120},
	}
	for _, tt := range tests {
		got := ThreeSumClosest(slices.Clone(tt.nums), tt.target)
		if got != tt.want {
			t.Errorf("ThreeSumClosest(%v, %d) = %d, want %d", tt.nums, tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "slices"

// ThreeSumClosest returns the sum of three numbers in nums that is
// closest to target.
func ThreeSumClosest(nums []int, target int) int {
	slices.Sort(nums)
	best := nums[0] + nums[1] + nums[2]
	for i := 0; i < len(nums)-2; i++ {
		left, right := i+1, len(nums)-1
		for left < right {
			sum := nums[i] + nums[left] + nums[right]
			if abs(sum-target) < abs(best-target) {
				best = sum
			}
			switch {
			case sum == target:
				return sum
			case sum < target:
				left++
			default:
				right--
			}
		}
	}
	return best
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
`,
    hints: [
      'Start from your 3Sum loop: sort, fix i, converge left and right.',
      'There may be no exact match, so on every step compare |sum - target| with the best distance so far and keep the closer sum.',
      'The pointer rule is unchanged: sum too small, move left; too big, move right. Initialise best with the first three numbers, not with 0.',
    ],
  },
  {
    id: 'lc_018_4sum',
    title: '4Sum',
    difficulty: 'medium',
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `Return every unique quadruplet of values from \`nums\`, taken at four different positions, that adds up to \`target\`. The result must not contain the same quadruplet twice; order does not matter.

**Example 1:**
\`\`\`
Input: nums = [1, 0, -1, 0, -2, 2], target = 0
Output: [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2, 2, 2, 2, 2], target = 8
Output: [[2, 2, 2, 2]]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 200
- Aim for O(n^3) time`,
    code: `package main

// FourSum returns all unique quadruplets in nums that sum to target.
func FourSum(nums []int, target int) [][]int {
	// TODO: fix two numbers with nested loops, then two pointers for the other two
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

// canon sorts each quadruplet and then the list, so answers can be
// compared regardless of order.
func canon(res [][]int) [][]int {
	out := make([][]int, len(res))
	for i, r := range res {
		c := slices.Clone(r)
		slices.Sort(c)
		out[i] = c
	}
	slices.SortFunc(out, func(a, b []int) int { return slices.Compare(a, b) })
	return out
}

func TestFourSum(t *testing.T) {
	tests := []struct {
		nums   []int
		target int
		want   [][]int
	}{
		{[]int{1, 0, -1, 0, -2, 2}, 0, [][]int{{-2, -1, 1, 2}, {-2, 0, 0, 2}, {-1, 0, 0, 1}}},
		{[]int{2, 2, 2, 2, 2}, 8, [][]int{{2, 2, 2, 2}}},
		{[]int{1, 2, 3}, 6, [][]int{}},
		{[]int{1, 2, 3, 4}, 10, [][]int{{1, 2, 3, 4}}},
		{[]int{0, 0, 0, 0, 0, 0}, 0, [][]int{{0, 0, 0, 0}}},
		{[]int{-3, -1, 0, 2, 4, 5}, 2, [][]int{{-3, -1, 2, 4}}},
		{[]int{1, 1, 1, 1}, 5, [][]int{}},
	}
	for _, tt := range tests {
		got := canon(FourSum(slices.Clone(tt.nums), tt.target))
		want := canon(tt.want)
		if !slices.EqualFunc(got, want, func(a, b []int) bool { return slices.Equal(a, b) }) {
			t.Errorf("FourSum(%v, %d) = %v, want %v", tt.nums, tt.target, got, want)
		}
	}
}
`,
    solution: `package main

import "slices"

// FourSum returns all unique quadruplets in nums that sum to target.
func FourSum(nums []int, target int) [][]int {
	slices.Sort(nums)
	n := len(nums)
	var res [][]int
	for a := 0; a < n-3; a++ {
		if a > 0 && nums[a] == nums[a-1] {
			continue
		}
		for b := a + 1; b < n-2; b++ {
			if b > a+1 && nums[b] == nums[b-1] {
				continue
			}
			left, right := b+1, n-1
			for left < right {
				sum := nums[a] + nums[b] + nums[left] + nums[right]
				switch {
				case sum < target:
					left++
				case sum > target:
					right--
				default:
					res = append(res, []int{nums[a], nums[b], nums[left], nums[right]})
					left++
					right--
					for left < right && nums[left] == nums[left-1] {
						left++
					}
				}
			}
		}
	}
	return res
}
`,
    hints: [
      '3Sum fixed one number and ran two pointers. 4Sum fixes two numbers (two nested loops) and runs the same two pointers on what is to the right.',
      'Each fixed position needs its own duplicate skip. For the inner one the test is b > a+1 && nums[b] == nums[b-1], so the first b after a is never skipped.',
      'The target is no longer 0: compare the four-number sum with target directly.',
    ],
  },
  {
    id: 'tp_02_water_levels',
    title: 'Water Level at Each Position',
    difficulty: 'easy',
    tags: ['Array', 'Prefix Maximum'],
    description: `\`height[i]\` is the height of a wall of width 1 at position \`i\`. After heavy rain, water above position \`i\` can rise only as high as the tallest wall on its left and the tallest wall on its right allow, counting the wall at \`i\` itself on both sides.

Return a slice \`level\` where

\`level[i] = min(tallest of height[0..i], tallest of height[i..n-1])\`

**Example 1:**
\`\`\`
Input: height = [4, 2, 0, 3, 2, 5]
Output: [4, 4, 4, 4, 4, 5]
Explanation: tallest-so-far from the left is [4, 4, 4, 4, 4, 5],
from the right it is [5, 5, 5, 5, 5, 5]. Take the smaller at each position.
\`\`\`

**Example 2:**
\`\`\`
Input: height = [1, 3, 2]
Output: [1, 3, 2]
\`\`\`

**Constraints:**
- 0 <= len(height) <= 2 × 10^4
- 0 <= height[i] <= 10^5
- Aim for O(n) time`,
    code: `package main

// WaterLevels returns, for each position, the height the water surface
// reaches there: the smaller of the tallest wall to the left and the
// tallest wall to the right, both including the position itself.
func WaterLevels(height []int) []int {
	// TODO: one pass left-to-right for a running maximum, one pass right-to-left
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestWaterLevels(t *testing.T) {
	tests := []struct {
		height []int
		want   []int
	}{
		{[]int{4, 2, 0, 3, 2, 5}, []int{4, 4, 4, 4, 4, 5}},
		{[]int{1, 3, 2}, []int{1, 3, 2}},
		{[]int{0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1}, []int{0, 1, 1, 2, 2, 2, 2, 3, 2, 2, 2, 1}},
		{[]int{2, 0, 2}, []int{2, 2, 2}},
		{[]int{5}, []int{5}},
		{[]int{1, 2, 3}, []int{1, 2, 3}},
		{[]int{3, 2, 1}, []int{3, 2, 1}},
		{[]int{}, []int{}},
	}
	for _, tt := range tests {
		got := WaterLevels(slices.Clone(tt.height))
		if len(got) != len(tt.want) || !slices.Equal(got, tt.want) {
			t.Errorf("WaterLevels(%v) = %v, want %v", tt.height, got, tt.want)
		}
	}
}
`,
    solution: `package main

// WaterLevels returns, for each position, the height the water surface
// reaches there: the smaller of the tallest wall to the left and the
// tallest wall to the right, both including the position itself.
func WaterLevels(height []int) []int {
	n := len(height)
	level := make([]int, n)

	// Pass 1: level[i] = tallest wall in height[0..i].
	leftMax := 0
	for i := 0; i < n; i++ {
		leftMax = max(leftMax, height[i])
		level[i] = leftMax
	}

	// Pass 2: cap each entry by the tallest wall in height[i..n-1].
	rightMax := 0
	for i := n - 1; i >= 0; i-- {
		rightMax = max(rightMax, height[i])
		level[i] = min(level[i], rightMax)
	}
	return level
}
`,
    hints: [
      'A running maximum is one variable: as you scan, best = max(best, height[i]). Recomputing the maximum for every i from scratch would be O(n^2).',
      'Scan left to right and store the running maximum for each position. That gives "tallest wall on the left".',
      'Scan again from right to left with a second running maximum, and keep the smaller of the two values at each position.',
    ],
  },
  {
    id: 'lc_042_trapping_rain_water',
    title: 'Trapping Rain Water',
    difficulty: 'hard',
    tags: ['Array', 'Two Pointers', 'Prefix Maximum'],
    description: `\`height[i]\` is the height of a wall of width 1 at position \`i\`. Return how many units of water are trapped between the walls after it rains.

**Example 1:**
\`\`\`
Input: height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
Output: 6
\`\`\`

**Example 2:**
\`\`\`
Input: height = [4, 2, 0, 3, 2, 5]
Output: 9
\`\`\`

**Constraints:**
- 0 <= len(height) <= 2 × 10^4
- 0 <= height[i] <= 10^5
- O(n) time. An O(n)-space answer passes; the goal is O(1) extra space.`,
    code: `package main

// Trap returns the amount of rain water held between the walls.
func Trap(height []int) int {
	// TODO: water above i is (water level at i) - height[i]; then try it without the extra slice
	return 0
}
`,
    testCode: `package main

import "testing"

func TestTrap(t *testing.T) {
	tests := []struct {
		height []int
		want   int
	}{
		{[]int{0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1}, 6},
		{[]int{4, 2, 0, 3, 2, 5}, 9},
		{[]int{2, 0, 2}, 2},
		{[]int{3, 3, 3, 3}, 0},
		{[]int{1, 2, 3, 4, 5}, 0},
		{[]int{5, 4, 3, 2, 1}, 0},
		{[]int{5}, 0},
		{[]int{3, 5}, 0},
		{[]int{}, 0},
		{[]int{0, 0, 0}, 0},
		{[]int{5, 0, 0, 0, 1}, 3},
		{[]int{9, 6, 8, 8, 5, 6, 2, 5, 2, 2, 6, 3}, 16},
	}
	for _, tt := range tests {
		if got := Trap(tt.height); got != tt.want {
			t.Errorf("Trap(%v) = %d, want %d", tt.height, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Trap returns the amount of rain water held between the walls.
//
// Water above position i is min(leftMax, rightMax) - height[i]. Instead of
// storing both maximums for every i, converge from both ends: whichever
// side has the lower wall is limited by its own running maximum, because
// the other side is already known to have something at least as tall.
func Trap(height []int) int {
	left, right := 0, len(height)-1
	leftMax, rightMax := 0, 0
	water := 0
	for left < right {
		if height[left] < height[right] {
			leftMax = max(leftMax, height[left])
			water += leftMax - height[left]
			left++
		} else {
			rightMax = max(rightMax, height[right])
			water += rightMax - height[right]
			right--
		}
	}
	return water
}
`,
    hints: [
      'First version: reuse Water Level at Each Position. The water above i is level[i] - height[i]; add those up. That is already O(n) time.',
      'To drop the extra slice, converge from both ends as in Container With Most Water, keeping leftMax and rightMax as two running maximums.',
      'Process the side with the lower wall. If height[left] < height[right], a wall at least as tall exists on the right, so leftMax alone decides the water at left. Add leftMax - height[left] and move left. Mirror it for the right side.',
    ],
  },
]

export const ARRAYS_TWO_POINTERS_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  category: 'Two Pointers',
  // Chain problems sort by chain position, not by `order`. The value only
  // has to be unique and stay clear of the batch ranges (1–1000).
  order: 10001 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
