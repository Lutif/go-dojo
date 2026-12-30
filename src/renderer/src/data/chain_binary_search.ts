import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 5 concept chain: Binary Search.
//
// Each step adds exactly one new idea and names the earlier steps it builds on.
// Arc: classic binary search → lower bound → predicate binary search →
//   integer square root → peak element → rotated arrays → 2-D matrix →
//   binary search on the answer (feasibility) → median of two sorted arrays.
//
// Validate with:
//   bun scripts/check-chains.ts --chain src/renderer/src/data/chain_binary_search.ts

export const BINARY_SEARCH_CHAIN: ConceptChain = {
  stageId: 'binary-search',
  steps: [
    {
      id: 'lc_704_binary_search',
      concept: 'Halve the search space every step by comparing the middle element to the target.',
      requires: [],
    },
    {
      id: 'bs_01_lower_bound',
      concept: 'Converge lo and hi to a boundary: the first index where a condition becomes true.',
      requires: ['lc_704_binary_search'],
    },
    {
      id: 'lc_035_search_insert_position',
      concept: 'The lower-bound index is exactly where you would insert to keep the array sorted.',
      requires: ['bs_01_lower_bound'],
    },
    {
      id: 'lc_034_first_last_position',
      concept: 'Run lower bound twice — once for the first occurrence, once past the last — to find both ends of a range.',
      requires: ['bs_01_lower_bound'],
    },
    {
      id: 'bs_02_predicate_search',
      concept: 'Replace the target comparison with any monotone predicate: false…false…true…true.',
      requires: ['lc_704_binary_search'],
    },
    {
      id: 'bs_03_first_bad_version',
      concept: 'The predicate pattern applied to a version history: the bad versions form a true-suffix.',
      requires: ['bs_02_predicate_search'],
    },
    {
      id: 'lc_069_sqrt_x',
      concept: 'Binary search over the answer space (integers 0…x) instead of an explicit array.',
      requires: ['bs_02_predicate_search'],
    },
    {
      id: 'lc_162_find_peak_element',
      concept: 'Without a fully sorted array, the slope between mid and mid+1 tells you which half contains a peak.',
      requires: ['bs_02_predicate_search'],
    },
    {
      id: 'lc_153_find_min_rotated',
      concept: 'Compare mid to the right end to decide which half was disrupted by the rotation.',
      requires: ['bs_02_predicate_search'],
    },
    {
      id: 'lc_033_search_rotated',
      concept: 'Identify which half is sorted, then check whether the target falls inside it.',
      requires: ['lc_153_find_min_rotated'],
    },
    {
      id: 'lc_074_search_2d_matrix',
      concept: 'Map a 2-D index to a 1-D position to run a single binary search over the whole matrix.',
      requires: ['lc_704_binary_search'],
    },
    {
      id: 'bs_04_feasible_partition',
      concept: 'Write a feasibility check first: can we achieve a goal with capacity C? Then binary search on C.',
      requires: ['bs_02_predicate_search'],
    },
    {
      id: 'lc_875_koko_eating_bananas',
      concept: 'The feasibility check asks "can Koko finish at speed k?" and binary search finds the minimum k.',
      requires: ['bs_04_feasible_partition'],
    },
    {
      id: 'lc_1011_capacity_to_ship',
      concept: 'Same feasibility pattern for a different objective: pack shipments into fewest days.',
      requires: ['lc_875_koko_eating_bananas'],
    },
    {
      id: 'lc_410_split_array',
      concept: 'The feasibility check generalises: binary search over the maximum allowed subarray sum.',
      requires: ['lc_875_koko_eating_bananas', 'lc_1011_capacity_to_ship'],
    },
    {
      id: 'bs_05_partition_intro',
      concept: 'Binary search on a partition index across two sorted arrays so that left ≤ right at the cut.',
      requires: ['lc_033_search_rotated', 'bs_01_lower_bound'],
    },
    {
      id: 'lc_004_median_sorted_arrays',
      concept: 'The median is the boundary value of the optimal partition; find it with binary search on the smaller array.',
      requires: ['bs_05_partition_intro', 'lc_410_split_array'],
    },
  ],
}

type Draft = Omit<Problem, 'category' | 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ─── 1. Classic binary search ───────────────────────────────────────────────
  {
    id: 'lc_704_binary_search',
    title: 'Binary Search',
    difficulty: 'easy',
    tags: ['Array', 'Binary Search'],
    description: `Given a sorted array \`nums\` in non-decreasing order and an integer \`target\`, return the index where \`target\` appears, or -1 if it is not in the array. Your algorithm must run in O(log n) time.

**Example 1:**
\`\`\`
Input: nums = [-1, 0, 3, 5, 9, 12], target = 9
Output: 4
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [-1, 0, 3, 5, 9, 12], target = 2
Output: -1
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^4
- All values in nums are distinct
- nums is sorted in non-decreasing order`,
    code: `package main

// BinarySearch returns the index of target in the sorted slice nums,
// or -1 if target is not present.
func BinarySearch(nums []int, target int) int {
	// TODO: keep lo and hi; shrink to the half that could contain target
	return -1
}
`,
    testCode: `package main

import "testing"

func TestBinarySearch(t *testing.T) {
	tests := []struct {
		nums   []int
		target int
		want   int
	}{
		{[]int{-1, 0, 3, 5, 9, 12}, 9, 4},
		{[]int{-1, 0, 3, 5, 9, 12}, 2, -1},
		{[]int{1}, 1, 0},
		{[]int{1}, 2, -1},
		{[]int{1, 3, 5, 7, 9}, 1, 0},
		{[]int{1, 3, 5, 7, 9}, 9, 4},
		{[]int{1, 3, 5, 7, 9}, 5, 2},
		{[]int{2, 4, 6, 8, 10, 12}, 7, -1},
		{[]int{-10, -5, 0, 5, 10}, -5, 1},
	}
	for _, tt := range tests {
		if got := BinarySearch(tt.nums, tt.target); got != tt.want {
			t.Errorf("BinarySearch(%v, %d) = %d, want %d", tt.nums, tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

// BinarySearch returns the index of target in the sorted slice nums,
// or -1 if target is not present.
func BinarySearch(nums []int, target int) int {
	lo, hi := 0, len(nums)-1
	for lo <= hi {
		mid := lo + (hi-lo)/2
		if nums[mid] == target {
			return mid
		} else if nums[mid] < target {
			lo = mid + 1
		} else {
			hi = mid - 1
		}
	}
	return -1
}
`,
    hints: [
      'Start with lo = 0 and hi = len(nums)-1. Each iteration eliminates the half that cannot hold target.',
      'Use mid = lo + (hi-lo)/2 to avoid integer overflow. If nums[mid] < target, the answer is to the right, so lo = mid+1; if nums[mid] > target, hi = mid-1.',
      'The loop ends when lo > hi (not found, return -1) or when nums[mid] == target (return mid).',
    ],
  },

  // ─── 2. Lower bound ─────────────────────────────────────────────────────────
  {
    id: 'bs_01_lower_bound',
    title: 'Lower Bound',
    difficulty: 'easy',
    tags: ['Array', 'Binary Search'],
    description: `Given a sorted (non-decreasing) array \`nums\` and an integer \`target\`, return the first index \`i\` such that \`nums[i] >= target\`. Return \`len(nums)\` if every element is strictly less than \`target\`.

This is the classic "lower bound" operation used in sorted-range queries.

**Example 1:**
\`\`\`
Input: nums = [1, 3, 5, 7, 9], target = 6
Output: 3        (nums[3] = 7 is the first element >= 6)
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1, 3, 5, 7, 9], target = 10
Output: 5        (no element >= 10; return len(nums))
\`\`\`

**Constraints:**
- 0 <= len(nums) <= 10^5
- nums is sorted in non-decreasing order (duplicates allowed)`,
    code: `package main

// LowerBound returns the first index i such that nums[i] >= target,
// or len(nums) if no such index exists.
func LowerBound(nums []int, target int) int {
	// TODO: lo = 0, hi = len(nums); converge so that lo == hi == answer
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLowerBound(t *testing.T) {
	tests := []struct {
		nums   []int
		target int
		want   int
	}{
		{[]int{1, 3, 5, 7, 9}, 6, 3},
		{[]int{1, 3, 5, 7, 9}, 5, 2},
		{[]int{1, 3, 5, 7, 9}, 10, 5},
		{[]int{1, 3, 5, 7, 9}, 0, 0},
		{[]int{1, 3, 5, 5, 5, 9}, 5, 2},
		{[]int{}, 1, 0},
		{[]int{7}, 7, 0},
		{[]int{7}, 8, 1},
		{[]int{1, 1, 1, 1}, 1, 0},
	}
	for _, tt := range tests {
		if got := LowerBound(tt.nums, tt.target); got != tt.want {
			t.Errorf("LowerBound(%v, %d) = %d, want %d", tt.nums, tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LowerBound returns the first index i such that nums[i] >= target,
// or len(nums) if no such index exists.
func LowerBound(nums []int, target int) int {
	lo, hi := 0, len(nums)
	for lo < hi {
		mid := lo + (hi-lo)/2
		if nums[mid] < target {
			lo = mid + 1
		} else {
			// nums[mid] >= target: mid might be the answer, keep hi here
			hi = mid
		}
	}
	return lo
}
`,
    hints: [
      'Unlike classic binary search, hi starts at len(nums) (one past the end) so we can return "not found" as a valid position.',
      'Loop while lo < hi (not lo <= hi). When nums[mid] >= target, set hi = mid — mid is a candidate, do not skip it.',
      'When the loop ends, lo == hi and that is the first index where the condition holds (or len(nums) if the array is exhausted).',
    ],
  },

  // ─── 3. Search insert position ──────────────────────────────────────────────
  {
    id: 'lc_035_search_insert_position',
    title: 'Search Insert Position',
    difficulty: 'easy',
    tags: ['Array', 'Binary Search'],
    description: `Given a sorted array of distinct integers \`nums\` and a \`target\`, return the index of \`target\` if it is present, or the index where it would be inserted to keep the array sorted. Use O(log n) time.

**Example 1:**
\`\`\`
Input: nums = [1, 3, 5, 6], target = 5
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1, 3, 5, 6], target = 2
Output: 1
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [1, 3, 5, 6], target = 7
Output: 4
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^4
- All values in nums are distinct
- nums is sorted in non-decreasing order`,
    code: `package main

// SearchInsert returns the index of target in nums, or the index where
// it would be inserted to maintain sorted order.
func SearchInsert(nums []int, target int) int {
	// TODO: same as lower bound — first index where nums[i] >= target
	return 0
}
`,
    testCode: `package main

import "testing"

func TestSearchInsert(t *testing.T) {
	tests := []struct {
		nums   []int
		target int
		want   int
	}{
		{[]int{1, 3, 5, 6}, 5, 2},
		{[]int{1, 3, 5, 6}, 2, 1},
		{[]int{1, 3, 5, 6}, 7, 4},
		{[]int{1, 3, 5, 6}, 0, 0},
		{[]int{1}, 1, 0},
		{[]int{1}, 0, 0},
		{[]int{1}, 2, 1},
		{[]int{1, 3}, 2, 1},
		{[]int{1, 3, 5, 7, 9}, 4, 2},
	}
	for _, tt := range tests {
		if got := SearchInsert(tt.nums, tt.target); got != tt.want {
			t.Errorf("SearchInsert(%v, %d) = %d, want %d", tt.nums, tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

// SearchInsert returns the index of target in nums, or the index where
// it would be inserted to maintain sorted order.
func SearchInsert(nums []int, target int) int {
	// Lower bound: first index where nums[i] >= target.
	// If target is present, that is its index; otherwise it is the insertion point.
	lo, hi := 0, len(nums)
	for lo < hi {
		mid := lo + (hi-lo)/2
		if nums[mid] < target {
			lo = mid + 1
		} else {
			hi = mid
		}
	}
	return lo
}
`,
    hints: [
      'This is exactly the Lower Bound problem: the first index where nums[i] >= target.',
      'If target is present, lower bound returns its index (since nums[i] == target satisfies nums[i] >= target). If not, it returns where it would go.',
      'No separate handling for "found" vs "not found": lower bound gives the right answer in both cases.',
    ],
  },

  // ─── 4. First and last position ─────────────────────────────────────────────
  {
    id: 'lc_034_first_last_position',
    title: 'Find First and Last Position of Element in Sorted Array',
    difficulty: 'medium',
    tags: ['Array', 'Binary Search'],
    description: `Given a sorted array \`nums\` (non-decreasing) and a \`target\`, return a two-element array \`[first, last]\` with the first and last index where \`target\` appears. Return \`[-1, -1]\` if \`target\` is not in \`nums\`.

Your algorithm must run in O(log n) time.

**Example 1:**
\`\`\`
Input: nums = [5, 7, 7, 8, 8, 10], target = 8
Output: [3, 4]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [5, 7, 7, 8, 8, 10], target = 6
Output: [-1, -1]
\`\`\`

**Constraints:**
- 0 <= len(nums) <= 10^5
- nums is sorted in non-decreasing order`,
    code: `package main

// SearchRange returns the first and last index of target in the sorted
// slice nums, or [-1, -1] if target is not present.
func SearchRange(nums []int, target int) [2]int {
	// TODO: run lower bound for >= target, then lower bound for > target
	return [2]int{-1, -1}
}
`,
    testCode: `package main

import "testing"

func TestSearchRange(t *testing.T) {
	tests := []struct {
		nums   []int
		target int
		want   [2]int
	}{
		{[]int{5, 7, 7, 8, 8, 10}, 8, [2]int{3, 4}},
		{[]int{5, 7, 7, 8, 8, 10}, 6, [2]int{-1, -1}},
		{[]int{}, 0, [2]int{-1, -1}},
		{[]int{1}, 1, [2]int{0, 0}},
		{[]int{1}, 2, [2]int{-1, -1}},
		{[]int{2, 2, 2, 2}, 2, [2]int{0, 3}},
		{[]int{1, 2, 3}, 1, [2]int{0, 0}},
		{[]int{1, 2, 3}, 3, [2]int{2, 2}},
		{[]int{1, 1, 2, 3, 3, 3, 4}, 3, [2]int{3, 5}},
	}
	for _, tt := range tests {
		if got := SearchRange(tt.nums, tt.target); got != tt.want {
			t.Errorf("SearchRange(%v, %d) = %v, want %v", tt.nums, tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

// SearchRange returns the first and last index of target in the sorted
// slice nums, or [-1, -1] if target is not present.
func SearchRange(nums []int, target int) [2]int {
	first := lowerBound(nums, target)
	if first == len(nums) || nums[first] != target {
		return [2]int{-1, -1}
	}
	// Upper bound: first index where nums[i] > target; last occurrence is one before it.
	last := lowerBound(nums, target+1) - 1
	return [2]int{first, last}
}

// lowerBound returns the first index where nums[i] >= target.
func lowerBound(nums []int, target int) int {
	lo, hi := 0, len(nums)
	for lo < hi {
		mid := lo + (hi-lo)/2
		if nums[mid] < target {
			lo = mid + 1
		} else {
			hi = mid
		}
	}
	return lo
}
`,
    hints: [
      'Find the first occurrence with lowerBound(nums, target). If that index is out of range or nums[first] != target, the value is absent.',
      'For the last occurrence, run lowerBound(nums, target+1) to find the first index strictly greater than target; subtract 1 to get the last equal one.',
      'Two O(log n) passes are still O(log n). The key insight is that upper bound is just lower bound with target+1.',
    ],
  },

  // ─── 5. Predicate binary search ─────────────────────────────────────────────
  {
    id: 'bs_02_predicate_search',
    title: 'Binary Search on a Monotone Predicate',
    difficulty: 'easy',
    tags: ['Binary Search'],
    description: `A predicate \`pred(i)\` is monotone if it returns \`false\` for a prefix of \`[0, n)\` and \`true\` for the rest (the prefix may be empty or cover all of \`[0, n)\`). Given \`n\` and such a predicate, return the first index where \`pred\` returns \`true\`, or \`n\` if it never does.

This abstraction lets you binary-search on any boolean condition, not just array values.

**Example 1:**
\`\`\`
Input: n = 10, pred = func(i) { return i >= 5 }
Output: 5
\`\`\`

**Example 2:**
\`\`\`
Input: n = 10, pred = func(i) { return i >= 10 }   // never true
Output: 10
\`\`\`

**Constraints:**
- 0 <= n <= 10^6
- pred must be monotone (false…false…true…true over [0, n))`,
    code: `package main

// FirstTrue returns the first index i in [0, n) where pred(i) is true,
// or n if pred is false for every index.
func FirstTrue(n int, pred func(int) bool) int {
	// TODO: lo = 0, hi = n; converge to the first true index
	return n
}
`,
    testCode: `package main

import "testing"

func TestFirstTrue(t *testing.T) {
	tests := []struct {
		n    int
		pred func(int) bool
		want int
	}{
		{10, func(i int) bool { return i >= 5 }, 5},
		{10, func(i int) bool { return i >= 0 }, 0},
		{10, func(i int) bool { return i >= 10 }, 10},
		{1, func(i int) bool { return i >= 1 }, 1},
		{1, func(i int) bool { return i >= 0 }, 0},
		{0, func(i int) bool { return false }, 0},
		{100, func(i int) bool { return i >= 73 }, 73},
		{1000000, func(i int) bool { return i >= 999999 }, 999999},
	}
	for _, tt := range tests {
		if got := FirstTrue(tt.n, tt.pred); got != tt.want {
			t.Errorf("FirstTrue(n=%d, pred) = %d, want %d", tt.n, got, tt.want)
		}
	}
}
`,
    solution: `package main

// FirstTrue returns the first index i in [0, n) where pred(i) is true,
// or n if pred is false for every index.
func FirstTrue(n int, pred func(int) bool) int {
	lo, hi := 0, n
	for lo < hi {
		mid := lo + (hi-lo)/2
		if pred(mid) {
			hi = mid // mid is a candidate; keep it
		} else {
			lo = mid + 1
		}
	}
	return lo
}
`,
    hints: [
      'This is the same lo < hi loop as Lower Bound, just with a function call instead of an array comparison.',
      'When pred(mid) is true, set hi = mid (mid might be the first true index). When false, set lo = mid+1.',
      'The return value is n when pred is always false — lo reaches n without hi ever being lowered.',
    ],
  },

  // ─── 6. First bad version ───────────────────────────────────────────────────
  {
    id: 'bs_03_first_bad_version',
    title: 'First Bad Version',
    difficulty: 'easy',
    tags: ['Binary Search'],
    description: `You have \`n\` software versions numbered 1 to \`n\`. Version \`badVersion\` and all versions after it are bad; all versions before it are good. Find the first bad version using the fewest comparisons.

Write a function that takes \`n\` and \`badVersion\` and returns the first bad version. (In the classic LeetCode problem an API call plays the role of \`badVersion\`; here we pass it directly so the logic can be tested without a hidden global.)

**Example 1:**
\`\`\`
Input: n = 5, badVersion = 4
Output: 4
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1, badVersion = 1
Output: 1
\`\`\`

**Constraints:**
- 1 <= badVersion <= n <= 2^31 - 1`,
    code: `package main

// FirstBadVersion returns the first bad version in [1, n].
// A version v is bad if v >= badVersion.
func FirstBadVersion(n, badVersion int) int {
	// TODO: same predicate pattern as FirstTrue; pred(v) = v >= badVersion
	return 1
}
`,
    testCode: `package main

import "testing"

func TestFirstBadVersion(t *testing.T) {
	tests := []struct {
		n, bad, want int
	}{
		{5, 4, 4},
		{1, 1, 1},
		{10, 1, 1},
		{10, 10, 10},
		{10, 5, 5},
		{100, 50, 50},
		{2147483647, 2147483647, 2147483647},
	}
	for _, tt := range tests {
		if got := FirstBadVersion(tt.n, tt.bad); got != tt.want {
			t.Errorf("FirstBadVersion(%d, %d) = %d, want %d", tt.n, tt.bad, got, tt.want)
		}
	}
}
`,
    solution: `package main

// FirstBadVersion returns the first bad version in [1, n].
// A version v is bad if v >= badVersion.
func FirstBadVersion(n, badVersion int) int {
	lo, hi := 1, n
	for lo < hi {
		mid := lo + (hi-lo)/2
		if mid >= badVersion { // isBad(mid)
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return lo
}
`,
    hints: [
      'Same predicate pattern as Binary Search on a Monotone Predicate: good versions are "false", bad versions are "true".',
      'lo starts at 1 (not 0) because versions are 1-indexed. hi starts at n.',
      'Use mid = lo + (hi-lo)/2 to prevent overflow when n approaches 2^31 - 1.',
    ],
  },

  // ─── 7. Integer square root ─────────────────────────────────────────────────
  {
    id: 'lc_069_sqrt_x',
    title: 'Integer Square Root',
    difficulty: 'easy',
    tags: ['Math', 'Binary Search'],
    description: `Given a non-negative integer \`x\`, return the integer square root of \`x\` — the largest integer \`k\` such that k × k <= x. Do not use any built-in power or square root functions.

**Example 1:**
\`\`\`
Input: x = 4
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: x = 8
Output: 2   (2 × 2 = 4 <= 8, but 3 × 3 = 9 > 8)
\`\`\`

**Constraints:**
- 0 <= x <= 2^31 - 1`,
    code: `package main

// MySqrt returns the integer square root of x (floor of the real square root).
func MySqrt(x int) int {
	// TODO: binary search for the largest k where k*k <= x
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMySqrt(t *testing.T) {
	tests := []struct {
		x, want int
	}{
		{0, 0},
		{1, 1},
		{4, 2},
		{8, 2},
		{9, 3},
		{10, 3},
		{15, 3},
		{16, 4},
		{1000000, 1000},
		{2147395600, 46340},
	}
	for _, tt := range tests {
		if got := MySqrt(tt.x); got != tt.want {
			t.Errorf("MySqrt(%d) = %d, want %d", tt.x, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MySqrt returns the integer square root of x (floor of the real square root).
func MySqrt(x int) int {
	if x < 2 {
		return x
	}
	// Binary search for the largest k where k*k <= x.
	// Use the "rightmost true" variant: find the last index where the predicate holds.
	lo, hi := 1, x/2
	for lo < hi {
		// Round mid up so that lo advances past mid when predicate is true,
		// preventing an infinite loop when hi = lo+1.
		mid := lo + (hi-lo+1)/2
		if mid*mid <= x {
			lo = mid
		} else {
			hi = mid - 1
		}
	}
	return lo
}
`,
    hints: [
      'Binary search over integers 1 to x/2. The predicate is k*k <= x, and you want the LAST k where it holds (the rightmost true), not the first.',
      'For rightmost true, when the predicate holds set lo = mid (keep the candidate); when it fails set hi = mid-1.',
      'To avoid an infinite loop when hi = lo+1, bias mid upward: mid = lo + (hi-lo+1)/2. Without this, lo would equal mid forever.',
    ],
  },

  // ─── 8. Peak element ────────────────────────────────────────────────────────
  {
    id: 'lc_162_find_peak_element',
    title: 'Find Peak Element',
    difficulty: 'medium',
    tags: ['Array', 'Binary Search'],
    description: `A peak element is one that is strictly greater than its neighbours. \`nums[-1]\` and \`nums[n]\` are treated as negative infinity. Given \`nums\`, return any index that is a peak. There is guaranteed to be at least one peak.

Your algorithm must run in O(log n) time.

**Example 1:**
\`\`\`
Input: nums = [1, 2, 3, 1]
Output: 2   (nums[2] = 3 is a peak)
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1, 2, 1, 3, 5, 6, 4]
Output: 5   (nums[5] = 6 is one valid peak; index 1 is also valid)
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^3
- nums[i] != nums[i+1] for all valid i`,
    code: `package main

// FindPeakElement returns any index i such that nums[i] is a local peak.
func FindPeakElement(nums []int) int {
	// TODO: compare nums[mid] and nums[mid+1] to pick the half that must contain a peak
	return 0
}
`,
    testCode: `package main

import "testing"

func TestFindPeakElement(t *testing.T) {
	cases := [][]int{
		{1, 2, 3, 1},
		{1, 2, 1, 3, 5, 6, 4},
		{1},
		{2, 1},
		{1, 2},
		{3, 2, 1},
		{1, 2, 3},
		{1, 3, 2, 4, 1},
	}
	for _, nums := range cases {
		i := FindPeakElement(nums)
		n := len(nums)
		if i < 0 || i >= n {
			t.Errorf("FindPeakElement(%v) = %d: out of range", nums, i)
			continue
		}
		leftOk := i == 0 || nums[i] > nums[i-1]
		rightOk := i == n-1 || nums[i] > nums[i+1]
		if !leftOk || !rightOk {
			t.Errorf("FindPeakElement(%v) = %d: nums[%d]=%d is not a peak", nums, i, i, nums[i])
		}
	}
}
`,
    solution: `package main

// FindPeakElement returns any index i such that nums[i] is a local peak.
func FindPeakElement(nums []int) int {
	lo, hi := 0, len(nums)-1
	for lo < hi {
		mid := lo + (hi-lo)/2
		if nums[mid] > nums[mid+1] {
			// Slope goes down: the left side (including mid) must contain a peak.
			hi = mid
		} else {
			// Slope goes up: the right side must contain a peak.
			lo = mid + 1
		}
	}
	return lo
}
`,
    hints: [
      'You do not need the whole array to be sorted. The key: if nums[mid] < nums[mid+1], the right half must contain a peak (it rises at mid, and the boundary nums[n] = -inf means it must fall somewhere).',
      'Conversely, if nums[mid] > nums[mid+1], the left half must contain a peak — keep hi = mid.',
      'The lo < hi loop converges to a single index which is the peak. No element out-of-bounds access is needed: mid is always < hi, so mid+1 is in range.',
    ],
  },

  // ─── 9. Find min in rotated array ───────────────────────────────────────────
  {
    id: 'lc_153_find_min_rotated',
    title: 'Find Minimum in Rotated Sorted Array',
    difficulty: 'medium',
    tags: ['Array', 'Binary Search'],
    description: `A sorted array of distinct integers was rotated at some pivot: \`[0, 1, 2, 4, 5, 6, 7]\` might become \`[4, 5, 6, 7, 0, 1, 2]\`. Given such an array, return its minimum element. Use O(log n) time.

**Example 1:**
\`\`\`
Input: nums = [3, 4, 5, 1, 2]
Output: 1
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [4, 5, 6, 7, 0, 1, 2]
Output: 0
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [11, 13, 15, 17]
Output: 11   (not rotated)
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 5000
- All values are distinct`,
    code: `package main

// FindMin returns the minimum element of a rotated sorted array.
func FindMin(nums []int) int {
	// TODO: compare nums[mid] to nums[hi] to decide which half holds the minimum
	return nums[0]
}
`,
    testCode: `package main

import "testing"

func TestFindMin(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{3, 4, 5, 1, 2}, 1},
		{[]int{4, 5, 6, 7, 0, 1, 2}, 0},
		{[]int{11, 13, 15, 17}, 11},
		{[]int{2, 1}, 1},
		{[]int{1}, 1},
		{[]int{5, 1, 2, 3, 4}, 1},
		{[]int{2, 3, 4, 5, 1}, 1},
		{[]int{1, 2, 3, 4, 5}, 1},
	}
	for _, tt := range tests {
		if got := FindMin(tt.nums); got != tt.want {
			t.Errorf("FindMin(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// FindMin returns the minimum element of a rotated sorted array.
func FindMin(nums []int) int {
	lo, hi := 0, len(nums)-1
	for lo < hi {
		mid := lo + (hi-lo)/2
		if nums[mid] > nums[hi] {
			// mid is in the left (higher) segment; minimum is to the right
			lo = mid + 1
		} else {
			// mid is in the right (lower) segment; minimum is at or left of mid
			hi = mid
		}
	}
	return nums[lo]
}
`,
    hints: [
      'Compare nums[mid] to nums[hi] (not nums[lo]). If nums[mid] > nums[hi], the left portion is the "high" segment and the minimum lies in the right half.',
      'If nums[mid] <= nums[hi], mid is in the right (sorted) segment; the minimum is at or to the left of mid, so set hi = mid.',
      'The loop converges to the minimum; return nums[lo] when lo == hi.',
    ],
  },

  // ─── 10. Search in rotated sorted array ─────────────────────────────────────
  {
    id: 'lc_033_search_rotated',
    title: 'Search in Rotated Sorted Array',
    difficulty: 'medium',
    tags: ['Array', 'Binary Search'],
    description: `A sorted array of distinct integers was rotated at an unknown pivot. Given the array and a \`target\`, return the index of \`target\` or -1 if it is not present. Use O(log n) time.

**Example 1:**
\`\`\`
Input: nums = [4, 5, 6, 7, 0, 1, 2], target = 0
Output: 4
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [4, 5, 6, 7, 0, 1, 2], target = 3
Output: -1
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 5000
- All values are distinct`,
    code: `package main

// SearchRotated returns the index of target in a rotated sorted array, or -1.
func SearchRotated(nums []int, target int) int {
	// TODO: determine which half is sorted, then check if target falls inside it
	return -1
}
`,
    testCode: `package main

import "testing"

func TestSearchRotated(t *testing.T) {
	tests := []struct {
		nums   []int
		target int
		want   int
	}{
		{[]int{4, 5, 6, 7, 0, 1, 2}, 0, 4},
		{[]int{4, 5, 6, 7, 0, 1, 2}, 3, -1},
		{[]int{1}, 0, -1},
		{[]int{1}, 1, 0},
		{[]int{1, 3}, 3, 1},
		{[]int{3, 1}, 1, 1},
		{[]int{5, 1, 2, 3, 4}, 3, 3},
		{[]int{3, 4, 5, 1, 2}, 1, 3},
		{[]int{1, 2, 3, 4, 5}, 3, 2},
	}
	for _, tt := range tests {
		if got := SearchRotated(tt.nums, tt.target); got != tt.want {
			t.Errorf("SearchRotated(%v, %d) = %d, want %d", tt.nums, tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

// SearchRotated returns the index of target in a rotated sorted array, or -1.
func SearchRotated(nums []int, target int) int {
	lo, hi := 0, len(nums)-1
	for lo <= hi {
		mid := lo + (hi-lo)/2
		if nums[mid] == target {
			return mid
		}
		if nums[lo] <= nums[mid] {
			// Left half [lo, mid] is sorted.
			if nums[lo] <= target && target < nums[mid] {
				hi = mid - 1
			} else {
				lo = mid + 1
			}
		} else {
			// Right half [mid, hi] is sorted.
			if nums[mid] < target && target <= nums[hi] {
				lo = mid + 1
			} else {
				hi = mid - 1
			}
		}
	}
	return -1
}
`,
    hints: [
      'At least one half — [lo, mid] or [mid, hi] — is always a clean sorted range. Figure out which one by comparing nums[lo] to nums[mid].',
      'If the left half is sorted and target falls in [nums[lo], nums[mid]), search there; otherwise search the right. Mirror logic for a sorted right half.',
      'This is a standard binary search with one extra "which half is sorted?" check per iteration. The loop terminates the same way.',
    ],
  },

  // ─── 11. Search 2D matrix ───────────────────────────────────────────────────
  {
    id: 'lc_074_search_2d_matrix',
    title: 'Search a 2D Matrix',
    difficulty: 'medium',
    tags: ['Array', 'Binary Search', 'Matrix'],
    description: `You are given an \`m × n\` integer matrix where each row is sorted in non-decreasing order and the first element of each row is strictly greater than the last element of the previous row. Given an integer \`target\`, return true if \`target\` is in the matrix, or false otherwise.

Your algorithm must run in O(log(m × n)) time.

**Example 1:**
\`\`\`
Input: matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13
Output: false
\`\`\`

**Constraints:**
- m, n >= 1
- Rows are sorted; first element of each row exceeds last element of previous row`,
    code: `package main

// SearchMatrix reports whether target appears in the matrix.
func SearchMatrix(matrix [][]int, target int) bool {
	// TODO: treat the matrix as a 1-D array; map mid → matrix[mid/n][mid%n]
	return false
}
`,
    testCode: `package main

import "testing"

func TestSearchMatrix(t *testing.T) {
	m1 := [][]int{{1, 3, 5, 7}, {10, 11, 16, 20}, {23, 30, 34, 60}}
	tests := []struct {
		matrix [][]int
		target int
		want   bool
	}{
		{m1, 3, true},
		{m1, 13, false},
		{m1, 1, true},
		{m1, 60, true},
		{m1, 61, false},
		{[][]int{{1}}, 1, true},
		{[][]int{{1}}, 2, false},
		{[][]int{{1, 2, 3}, {4, 5, 6}}, 5, true},
		{[][]int{{1, 2, 3}, {4, 5, 6}}, 7, false},
	}
	for _, tt := range tests {
		if got := SearchMatrix(tt.matrix, tt.target); got != tt.want {
			t.Errorf("SearchMatrix(target=%d) = %v, want %v", tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

// SearchMatrix reports whether target appears in the matrix.
func SearchMatrix(matrix [][]int, target int) bool {
	m, n := len(matrix), len(matrix[0])
	lo, hi := 0, m*n-1
	for lo <= hi {
		mid := lo + (hi-lo)/2
		v := matrix[mid/n][mid%n] // convert flat index to (row, col)
		if v == target {
			return true
		} else if v < target {
			lo = mid + 1
		} else {
			hi = mid - 1
		}
	}
	return false
}
`,
    hints: [
      'Because each row\'s first element exceeds the previous row\'s last, the whole matrix is a single sorted sequence when read row by row.',
      'Map a flat index mid to (row, col) = (mid/n, mid%n) where n is the number of columns. This turns the 2-D search into a 1-D binary search.',
      'Once you have the value at the flat index, the rest is identical to Binary Search on a sorted array.',
    ],
  },

  // ─── 12. Feasibility check teaching problem ──────────────────────────────────
  {
    id: 'bs_04_feasible_partition',
    title: 'Can You Distribute Books?',
    difficulty: 'easy',
    tags: ['Binary Search', 'Greedy'],
    description: `You have a shelf of \`pages\` (page counts of books in order) and \`students\` students. Each student reads a contiguous block of books. No student may read more than \`limit\` pages total. Return true if it is possible to assign every book to exactly one student while respecting the limit.

This is the feasibility check that drives "binary search on the answer" problems.

**Example 1:**
\`\`\`
Input: pages = [1, 2, 3, 4, 5], students = 2, limit = 9
Output: true    (student 1: [1,2,3]=6; student 2: [4,5]=9)
\`\`\`

**Example 2:**
\`\`\`
Input: pages = [1, 2, 3, 4, 5], students = 2, limit = 8
Output: false   (no way to split with max <= 8)
\`\`\`

**Constraints:**
- 1 <= len(pages) <= 10^4
- 1 <= students <= len(pages)
- 0 <= limit`,
    code: `package main

// CanDistribute reports whether pages can be split into at most students
// contiguous groups, each with total pages <= limit.
func CanDistribute(pages []int, students, limit int) bool {
	// TODO: greedily fill each student's block; count how many students you need
	return false
}
`,
    testCode: `package main

import "testing"

func TestCanDistribute(t *testing.T) {
	tests := []struct {
		pages    []int
		students int
		limit    int
		want     bool
	}{
		{[]int{1, 2, 3, 4, 5}, 2, 9, true},
		{[]int{1, 2, 3, 4, 5}, 2, 8, false},
		{[]int{10, 5, 3}, 2, 10, true},
		{[]int{10, 5, 3}, 2, 9, false},
		{[]int{3, 3, 3}, 3, 3, true},
		{[]int{3, 3, 3}, 1, 9, true},
		{[]int{3, 3, 3}, 1, 8, false},
		{[]int{1}, 1, 1, true},
		{[]int{5, 1, 1}, 2, 5, true},
	}
	for _, tt := range tests {
		if got := CanDistribute(tt.pages, tt.students, tt.limit); got != tt.want {
			t.Errorf("CanDistribute(%v, students=%d, limit=%d) = %v, want %v",
				tt.pages, tt.students, tt.limit, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CanDistribute reports whether pages can be split into at most students
// contiguous groups, each with total pages <= limit.
func CanDistribute(pages []int, students, limit int) bool {
	count, cur := 1, 0
	for _, p := range pages {
		if p > limit {
			return false // single book exceeds limit
		}
		if cur+p > limit {
			count++ // start a new student's block
			cur = p
			if count > students {
				return false
			}
		} else {
			cur += p
		}
	}
	return true
}
`,
    hints: [
      'Greedy: accumulate pages into the current student\'s block. When adding the next book would exceed limit, assign a new student and start fresh.',
      'If a single book\'s page count exceeds limit, it is immediately impossible.',
      'Count how many students the greedy strategy needs. If it exceeds students, return false.',
    ],
  },

  // ─── 13. Koko eating bananas ─────────────────────────────────────────────────
  {
    id: 'lc_875_koko_eating_bananas',
    title: 'Koko Eating Bananas',
    difficulty: 'medium',
    tags: ['Array', 'Binary Search'],
    description: `Koko has \`piles\` of bananas and \`h\` hours before the guards return. Each hour she chooses one pile and eats up to \`k\` bananas from it; if the pile has fewer than \`k\`, she eats them all and waits. She wants to eat all the bananas in time, so she looks for the minimum integer speed \`k\` (bananas per hour) that lets her finish within \`h\` hours.

**Example 1:**
\`\`\`
Input: piles = [3, 6, 7, 11], h = 8
Output: 4
\`\`\`

**Example 2:**
\`\`\`
Input: piles = [30, 11, 23, 4, 20], h = 5
Output: 30
\`\`\`

**Constraints:**
- 1 <= len(piles) <= h
- 1 <= piles[i] <= 10^9`,
    code: `package main

// MinEatingSpeed returns the minimum bananas-per-hour speed for Koko to
// finish all piles within h hours.
func MinEatingSpeed(piles []int, h int) int {
	// TODO: binary search on speed; feasibility check sums ceil(pile/speed) for each pile
	return 1
}
`,
    testCode: `package main

import "testing"

func TestMinEatingSpeed(t *testing.T) {
	tests := []struct {
		piles []int
		h     int
		want  int
	}{
		{[]int{3, 6, 7, 11}, 8, 4},
		{[]int{30, 11, 23, 4, 20}, 5, 30},
		{[]int{30, 11, 23, 4, 20}, 6, 23},
		{[]int{1, 1, 1, 1}, 4, 1},
		{[]int{1000000000}, 2, 500000000},
		{[]int{3, 6, 7, 11}, 4, 11},
		{[]int{2, 2}, 3, 2},
	}
	for _, tt := range tests {
		if got := MinEatingSpeed(tt.piles, tt.h); got != tt.want {
			t.Errorf("MinEatingSpeed(%v, %d) = %d, want %d", tt.piles, tt.h, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "slices"

// MinEatingSpeed returns the minimum bananas-per-hour speed for Koko to
// finish all piles within h hours.
func MinEatingSpeed(piles []int, h int) int {
	lo, hi := 1, slices.Max(piles)
	for lo < hi {
		mid := lo + (hi-lo)/2
		if canFinish(piles, mid, h) {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return lo
}

// canFinish checks whether speed k is fast enough to eat all piles in h hours.
func canFinish(piles []int, speed, h int) bool {
	hours := 0
	for _, p := range piles {
		hours += (p + speed - 1) / speed // ceil(p / speed)
	}
	return hours <= h
}
`,
    hints: [
      'Binary search on speed k in [1, max(piles)]. The feasibility predicate is "can Koko finish at speed k in h hours?"',
      'At speed k, each pile p takes ceil(p/k) = (p + k - 1) / k hours. Sum over all piles and compare to h.',
      'Because CanDistribute used greedy partitioning, here you just sum up hours. The binary search structure is the same: find the leftmost speed where the predicate is true.',
    ],
  },

  // ─── 14. Capacity to ship packages ──────────────────────────────────────────
  {
    id: 'lc_1011_capacity_to_ship',
    title: 'Capacity To Ship Packages Within D Days',
    difficulty: 'medium',
    tags: ['Array', 'Binary Search'],
    description: `A conveyor belt has \`weights[i]\` as the weight of the i-th package. Each day you load packages in order onto a ship of fixed capacity; you stop before exceeding the capacity. Find the minimum ship capacity so that all packages are shipped within \`days\` days.

**Example 1:**
\`\`\`
Input: weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days = 5
Output: 15
\`\`\`

**Example 2:**
\`\`\`
Input: weights = [3, 2, 2, 4, 1, 4], days = 3
Output: 6
\`\`\`

**Constraints:**
- 1 <= len(weights) <= 5 × 10^4
- 1 <= days <= len(weights)
- 1 <= weights[i] <= 500`,
    code: `package main

// ShipWithinDays returns the minimum ship capacity to load all packages in
// at most days days.
func ShipWithinDays(weights []int, days int) int {
	// TODO: lo = max(weights), hi = sum(weights); feasibility mirrors CanDistribute
	return 0
}
`,
    testCode: `package main

import "testing"

func TestShipWithinDays(t *testing.T) {
	tests := []struct {
		weights []int
		days    int
		want    int
	}{
		{[]int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}, 5, 15},
		{[]int{3, 2, 2, 4, 1, 4}, 3, 6},
		{[]int{1, 2, 3, 1, 1}, 4, 3},
		{[]int{10}, 1, 10},
		{[]int{1, 1, 1, 1, 1}, 5, 1},
		{[]int{1, 1, 1, 1, 1}, 1, 5},
		{[]int{3, 3, 3}, 2, 6},
	}
	for _, tt := range tests {
		if got := ShipWithinDays(tt.weights, tt.days); got != tt.want {
			t.Errorf("ShipWithinDays(%v, %d) = %d, want %d", tt.weights, tt.days, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "slices"

// ShipWithinDays returns the minimum ship capacity to load all packages in
// at most days days.
func ShipWithinDays(weights []int, days int) int {
	lo := slices.Max(weights) // must at least fit the heaviest package
	hi := 0
	for _, w := range weights {
		hi += w // sum = capacity to ship everything in one day
	}
	for lo < hi {
		mid := lo + (hi-lo)/2
		if canShip(weights, days, mid) {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return lo
}

// canShip checks whether a ship with the given capacity can ship all weights in days.
func canShip(weights []int, days, cap int) bool {
	d, cur := 1, 0
	for _, w := range weights {
		if cur+w > cap {
			d++
			cur = 0
		}
		cur += w
	}
	return d <= days
}
`,
    hints: [
      'Same feasibility pattern as Koko Eating Bananas: binary search on capacity, feasibility checks whether we can ship in time.',
      'The minimum capacity is max(weights) (can\'t split a package). The maximum is sum(weights) (ship everything in one day).',
      'The feasibility function (canShip) is structurally identical to CanDistribute from "Can You Distribute Books?".',
    ],
  },

  // ─── 15. Split array largest sum ────────────────────────────────────────────
  {
    id: 'lc_410_split_array',
    title: 'Split Array Largest Sum',
    difficulty: 'hard',
    tags: ['Array', 'Binary Search', 'Dynamic Programming'],
    description: `Given an array \`nums\` and an integer \`k\`, split \`nums\` into \`k\` non-empty contiguous subarrays and minimise the largest sum among all subarrays. Return that minimum possible largest sum.

**Example 1:**
\`\`\`
Input: nums = [7, 2, 5, 10, 8], k = 2
Output: 18   (split as [7,2,5,10] | [8] gives max 24; [7,2,5] | [10,8] gives max 18)
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1, 2, 3, 4, 5], k = 2
Output: 9    ([1,2,3] | [4,5])
\`\`\`

**Constraints:**
- 1 <= k <= len(nums) <= 1000
- 0 <= nums[i] <= 10^6`,
    code: `package main

// SplitArray minimises the largest subarray sum when nums is split into k parts.
func SplitArray(nums []int, k int) int {
	// TODO: binary search on the answer; feasibility = can we keep all parts <= limit?
	return 0
}
`,
    testCode: `package main

import "testing"

func TestSplitArray(t *testing.T) {
	tests := []struct {
		nums []int
		k    int
		want int
	}{
		{[]int{7, 2, 5, 10, 8}, 2, 18},
		{[]int{1, 2, 3, 4, 5}, 2, 9},
		{[]int{1, 4, 4}, 3, 4},
		{[]int{1}, 1, 1},
		{[]int{1, 2, 3, 4, 5}, 5, 5},
		{[]int{10, 5, 13, 4, 8, 4, 5, 11, 14, 9, 16, 10, 20, 8}, 8, 25},
		{[]int{2, 3, 1, 1, 1, 1, 1}, 4, 3},
	}
	for _, tt := range tests {
		if got := SplitArray(tt.nums, tt.k); got != tt.want {
			t.Errorf("SplitArray(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "slices"

// SplitArray minimises the largest subarray sum when nums is split into k parts.
func SplitArray(nums []int, k int) int {
	lo := slices.Max(nums)
	hi := 0
	for _, n := range nums {
		hi += n
	}
	for lo < hi {
		mid := lo + (hi-lo)/2
		if canSplit(nums, k, mid) {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return lo
}

// canSplit checks whether nums can be split into at most k parts each summing to <= limit.
func canSplit(nums []int, k, limit int) bool {
	count, cur := 1, 0
	for _, n := range nums {
		if cur+n > limit {
			count++
			cur = 0
		}
		cur += n
	}
	return count <= k
}
`,
    hints: [
      'Binary search on the answer: the minimum-largest-sum lies in [max(nums), sum(nums)]. Binary search for the smallest value where canSplit returns true.',
      'canSplit greedily packs elements into groups, counting how many groups are needed — exactly the same as CanDistribute and canShip.',
      'Once you see the feasibility function is identical across Koko, Ship Packages and this problem, you realise the outer binary search is the only thing that changes.',
    ],
  },

  // ─── 16. Partition two sorted arrays ────────────────────────────────────────
  {
    id: 'bs_05_partition_intro',
    title: 'Find Kth Smallest in Two Sorted Arrays',
    difficulty: 'medium',
    tags: ['Array', 'Binary Search'],
    description: `Given two sorted arrays \`a\` and \`b\`, return the element at 0-indexed position \`k\` in the merged sorted sequence, without merging the arrays. Use O(log(min(len(a), len(b)))) time.

The key idea is binary search on how many elements from \`a\` go to the left of the k-th position, and derive the count from \`b\` algebraically.

**Example 1:**
\`\`\`
Input: a = [1, 3], b = [2, 4], k = 1
Output: 2   (merged = [1, 2, 3, 4]; index 1 = 2)
\`\`\`

**Example 2:**
\`\`\`
Input: a = [1, 2], b = [3, 4], k = 2
Output: 3   (merged = [1, 2, 3, 4]; index 2 = 3)
\`\`\`

**Constraints:**
- 0 <= k < len(a) + len(b)
- Both arrays are sorted in non-decreasing order`,
    code: `package main

// FindKthSmallest returns the element at 0-indexed position k in the
// merged sorted sequence of a and b, without merging.
func FindKthSmallest(a, b []int, k int) int {
	// TODO: binary search on i (elements of a on the left); j = k+1-i from b
	return 0
}
`,
    testCode: `package main

import "testing"

func TestFindKthSmallest(t *testing.T) {
	tests := []struct {
		a, b []int
		k    int
		want int
	}{
		{[]int{1, 3}, []int{2, 4}, 1, 2},
		{[]int{1, 2}, []int{3, 4}, 2, 3},
		{[]int{1, 3}, []int{2, 4}, 0, 1},
		{[]int{1, 3}, []int{2, 4}, 3, 4},
		{[]int{1}, []int{2}, 0, 1},
		{[]int{1}, []int{2}, 1, 2},
		{[]int{2, 4, 6}, []int{1, 3, 5}, 2, 3},
		{[]int{1, 3, 5}, []int{2, 4, 6}, 4, 5},
		{[]int{}, []int{1, 2, 3}, 1, 2},
	}
	for _, tt := range tests {
		if got := FindKthSmallest(tt.a, tt.b, tt.k); got != tt.want {
			t.Errorf("FindKthSmallest(a=%v, b=%v, k=%d) = %d, want %d",
				tt.a, tt.b, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "math"

// FindKthSmallest returns the element at 0-indexed position k in the
// merged sorted sequence of a and b, without merging.
func FindKthSmallest(a, b []int, k int) int {
	m, n := len(a), len(b)
	// We want i elements from a and j = k+1-i elements from b on the left side
	// (total k+1 elements), so the k-th element is max(a[i-1], b[j-1]).
	lo, hi := max(0, k+1-n), min(k+1, m)
	for lo <= hi {
		i := lo + (hi-lo)/2
		j := k + 1 - i
		leftA, rightA := math.MinInt, math.MaxInt
		leftB, rightB := math.MinInt, math.MaxInt
		if i > 0 {
			leftA = a[i-1]
		}
		if i < m {
			rightA = a[i]
		}
		if j > 0 {
			leftB = b[j-1]
		}
		if j < n {
			rightB = b[j]
		}
		if leftA <= rightB && leftB <= rightA {
			// Valid partition: the k-th element is the maximum of the left side.
			return max(leftA, leftB)
		} else if leftA > rightB {
			hi = i - 1 // too many from a
		} else {
			lo = i + 1 // too few from a
		}
	}
	return -1 // unreachable for valid input
}
`,
    hints: [
      'Binary search on i: how many elements of a are in a[0..i-1]. Then j = k+1-i must come from b. The valid range of i is [max(0, k+1-n), min(k+1, m)].',
      'A partition is valid when max(leftA, leftB) <= min(rightA, rightB). If leftA > rightB, i is too large (take fewer from a). If leftB > rightA, i is too small.',
      'Use math.MinInt and math.MaxInt as sentinels for missing left and right boundaries (when i=0 or i=m).',
    ],
  },

  // ─── 17. Median of two sorted arrays ────────────────────────────────────────
  {
    id: 'lc_004_median_sorted_arrays',
    title: 'Median of Two Sorted Arrays',
    difficulty: 'hard',
    tags: ['Array', 'Binary Search', 'Divide and Conquer'],
    description: `Given two sorted arrays \`nums1\` and \`nums2\`, return the median of the combined sorted array. The overall run time must be O(log(m + n)).

**Example 1:**
\`\`\`
Input: nums1 = [1, 3], nums2 = [2]
Output: 2.0   (merged = [1, 2, 3])
\`\`\`

**Example 2:**
\`\`\`
Input: nums1 = [1, 2], nums2 = [3, 4]
Output: 2.5   (merged = [1, 2, 3, 4]; median = (2+3)/2)
\`\`\`

**Constraints:**
- 0 <= len(nums1), len(nums2); at least one is non-empty
- Both arrays are sorted in non-decreasing order`,
    code: `package main

// FindMedianSortedArrays returns the median of the two sorted arrays combined.
func FindMedianSortedArrays(nums1, nums2 []int) float64 {
	// TODO: use binary search on a partition (see FindKthSmallest)
	return 0.0
}
`,
    testCode: `package main

import "testing"

func TestFindMedianSortedArrays(t *testing.T) {
	tests := []struct {
		nums1, nums2 []int
		want         float64
	}{
		{[]int{1, 3}, []int{2}, 2.0},
		{[]int{1, 2}, []int{3, 4}, 2.5},
		{[]int{0, 0}, []int{0, 0}, 0.0},
		{[]int{}, []int{1}, 1.0},
		{[]int{2}, []int{}, 2.0},
		{[]int{1, 3}, []int{2, 4}, 2.5},
		{[]int{1, 2, 3, 4, 5}, []int{6, 7, 8, 9, 10}, 5.5},
		{[]int{3}, []int{1, 2, 4}, 2.5},
		{[]int{1, 2}, []int{3}, 2.0},
	}
	for _, tt := range tests {
		got := FindMedianSortedArrays(tt.nums1, tt.nums2)
		if got != tt.want {
			t.Errorf("FindMedianSortedArrays(%v, %v) = %v, want %v",
				tt.nums1, tt.nums2, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "math"

// FindMedianSortedArrays returns the median of the two sorted arrays combined.
func FindMedianSortedArrays(nums1, nums2 []int) float64 {
	total := len(nums1) + len(nums2)
	if total%2 == 1 {
		return float64(findKthMedian(nums1, nums2, total/2))
	}
	lo := findKthMedian(nums1, nums2, total/2-1)
	hi := findKthMedian(nums1, nums2, total/2)
	return float64(lo+hi) / 2.0
}

// findKthMedian returns the element at 0-indexed position k in the merged sorted arrays.
func findKthMedian(a, b []int, k int) int {
	m, n := len(a), len(b)
	lo, hi := max(0, k+1-n), min(k+1, m)
	for lo <= hi {
		i := lo + (hi-lo)/2
		j := k + 1 - i
		leftA, rightA := math.MinInt, math.MaxInt
		leftB, rightB := math.MinInt, math.MaxInt
		if i > 0 {
			leftA = a[i-1]
		}
		if i < m {
			rightA = a[i]
		}
		if j > 0 {
			leftB = b[j-1]
		}
		if j < n {
			rightB = b[j]
		}
		if leftA <= rightB && leftB <= rightA {
			return max(leftA, leftB)
		} else if leftA > rightB {
			hi = i - 1
		} else {
			lo = i + 1
		}
	}
	return -1
}
`,
    hints: [
      'The median is the k-th element (or average of two middle elements) of the combined sorted array. Use the partition idea from Find Kth Smallest in Two Sorted Arrays.',
      'For even total length, call findKthMedian twice — once for each middle index — and average the results.',
      'The partition binary search runs on whichever array gives a smaller search space; the total work is O(log(m+n)) because each iteration halves the candidates.',
    ],
  },
]

export const BINARY_SEARCH_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  category: 'Binary Search',
  order: 10501 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
