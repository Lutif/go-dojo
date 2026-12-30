import type { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 7 concept chain: Dynamic Programming — 1D.
//
// Each step introduces exactly one new DP idea and names the earlier steps it
// builds on. Validate with `bun scripts/check-chains.ts --chain src/renderer/src/data/chain_dp_1d.ts`.

export const DP_1D_CHAIN: ConceptChain = {
  stageId: 'dynamic-programming-1d',
  steps: [
    {
      id: 'dp_01_fib_memo',
      concept: 'Store each recursive result in a cache so overlapping subproblems are only solved once — this is memoisation.',
      requires: [],
    },
    {
      id: 'lc_070_climbing_stairs',
      concept: 'Eliminate recursion entirely: fill dp[0], dp[1], …, dp[n] in order from smaller to larger subproblems (bottom-up DP).',
      requires: ['dp_01_fib_memo'],
    },
    {
      id: 'lc_746_min_cost_climbing_stairs',
      concept: 'Extend the recurrence to carry a cost: dp[i] = cheapest total to reach step i, choosing the cheaper of the two paths.',
      requires: ['lc_070_climbing_stairs'],
    },
    {
      id: 'lc_198_house_robber',
      concept: 'Take-or-skip decision: at each house either rob it (add its value and jump over the neighbour) or skip it, keeping whichever is larger.',
      requires: ['lc_070_climbing_stairs'],
    },
    {
      id: 'lc_213_house_robber_ii',
      concept: 'Handle a circular constraint by running the same linear DP twice on two non-overlapping ranges and taking the better result.',
      requires: ['lc_198_house_robber'],
    },
    {
      id: 'lc_053_maximum_subarray',
      concept: '"Best ending here": dp[i] = max subarray sum that ends at index i; extend the best previous subarray or start fresh at i.',
      requires: ['lc_198_house_robber'],
    },
    {
      id: 'lc_152_maximum_product_subarray',
      concept: 'Track both the maximum and minimum product ending at i, because multiplying by a negative flips which one you want.',
      requires: ['lc_053_maximum_subarray'],
    },
    {
      id: 'lc_091_decode_ways',
      concept: 'Count valid ways to partition a string by building dp[i] = number of decodings for s[0..i-1], adding transitions only when the one- or two-character suffix is a valid code.',
      requires: ['lc_070_climbing_stairs'],
    },
    {
      id: 'lc_322_coin_change',
      concept: 'Unbounded choices over a target: build dp[0..amount] where dp[j] = fewest coins to make j, trying every coin denomination at each position.',
      requires: ['lc_070_climbing_stairs'],
    },
    {
      id: 'lc_518_coin_change_ii',
      concept: 'Count distinct combinations (not permutations): loop coins on the outside and amounts on the inside so each coin is considered once per capacity, giving unlimited-use combinations without duplicates.',
      requires: ['lc_322_coin_change'],
    },
    {
      id: 'dp_02_subset_sum',
      concept: '0/1 knapsack: each item can be used at most once, so the inner loop runs backwards to prevent an item from being counted twice in the same pass.',
      requires: ['lc_322_coin_change'],
    },
    {
      id: 'lc_416_partition_equal_subset_sum',
      concept: 'Reduce partition to subset-sum: if the total is even, check whether any subset sums to exactly half.',
      requires: ['dp_02_subset_sum'],
    },
    {
      id: 'lc_139_word_break',
      concept: 'dp[i] depends on all earlier positions j: set dp[i] = true whenever dp[j] is true and s[j..i-1] is in the dictionary, for every j < i.',
      requires: ['lc_091_decode_ways'],
    },
    {
      id: 'lc_300_longest_increasing_subsequence',
      concept: 'dp[i] = length of the longest strictly increasing subsequence ending at i; compute it by scanning all earlier j where nums[j] < nums[i] — the classic O(n²) DP.',
      requires: ['lc_139_word_break'],
    },
    {
      id: 'dp_03_lis_nlogn',
      concept: 'Replace the O(n²) scan with a sorted "tails" array maintained by binary search: tails[k] = smallest tail of any IS of length k+1 seen so far, giving O(n log n).',
      requires: ['lc_300_longest_increasing_subsequence'],
    },
    {
      id: 'lc_354_russian_doll_envelopes',
      concept: 'Reduce a 2-D nesting problem to 1-D LIS: sort by width ascending then height descending for the same width, then find the LIS on heights — the descending-height trick prevents using two envelopes of equal width.',
      requires: ['dp_03_lis_nlogn'],
    },
  ],
}

type Draft = Omit<Problem, 'category' | 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ─── 1 ──────────────────────────────────────────────────────────────────────
  {
    id: 'dp_01_fib_memo',
    title: 'Fibonacci with Memoisation',
    difficulty: 'easy',
    tags: ['Dynamic Programming', 'Recursion', 'Memoisation'],
    description: `The n-th Fibonacci number is defined as fib(0) = 0, fib(1) = 1, and fib(n) = fib(n-1) + fib(n-2) for n ≥ 2. A naïve recursive solution recomputes the same values exponentially many times.

Implement \`FibMemo(n int) int\` using **memoisation**: before recursing, check whether the answer for \`n\` is already cached; if so, return it. Otherwise compute it, store it, and return it.

**Example 1:**
\`\`\`
Input: n = 5
Output: 5
Explanation: 0, 1, 1, 2, 3, 5 — fib(5) = 5
\`\`\`

**Example 2:**
\`\`\`
Input: n = 10
Output: 55
\`\`\`

**Constraints:**
- 0 ≤ n ≤ 30`,
    code: `package main

// FibMemo returns the n-th Fibonacci number using a memoisation cache.
// fib(0) = 0, fib(1) = 1, fib(n) = fib(n-1) + fib(n-2).
func FibMemo(n int) int {
	// TODO: allocate a memo slice of length n+1, fill entries with -1,
	// then define a recursive helper that checks the cache before computing.
	return 0
}
`,
    testCode: `package main

import "testing"

func TestFibMemo(t *testing.T) {
	tests := []struct {
		n    int
		want int
	}{
		{0, 0},
		{1, 1},
		{2, 1},
		{5, 5},
		{10, 55},
		{15, 610},
		{20, 6765},
		{30, 832040},
	}
	for _, tt := range tests {
		if got := FibMemo(tt.n); got != tt.want {
			t.Errorf("FibMemo(%d) = %d, want %d", tt.n, got, tt.want)
		}
	}
}
`,
    solution: `package main

// FibMemo returns the n-th Fibonacci number using a memoisation cache.
func FibMemo(n int) int {
	memo := make([]int, n+1)
	for i := range memo {
		memo[i] = -1
	}
	var dp func(int) int
	dp = func(i int) int {
		if i <= 1 {
			return i
		}
		if memo[i] != -1 {
			return memo[i]
		}
		memo[i] = dp(i-1) + dp(i-2)
		return memo[i]
	}
	return dp(n)
}
`,
    hints: [
      'Create a slice memo of length n+1 and fill every entry with -1 to mark "not yet computed".',
      'Inside the helper, return memo[i] immediately when it is not -1. Otherwise compute dp(i-1)+dp(i-2), store the result in memo[i], then return it.',
      'The base cases are i==0 → 0 and i==1 → 1. With the cache, each value is computed exactly once, so the total work is O(n).',
    ],
  },

  // ─── 2 ──────────────────────────────────────────────────────────────────────
  {
    id: 'lc_070_climbing_stairs',
    title: 'Climbing Stairs',
    difficulty: 'easy',
    tags: ['Dynamic Programming'],
    description: `You are climbing a staircase with \`n\` steps. Each move you can climb 1 or 2 steps. Return the number of distinct ways to reach the top.

**Example 1:**
\`\`\`
Input: n = 2
Output: 2
Explanation: (1 step, 1 step) or (2 steps)
\`\`\`

**Example 2:**
\`\`\`
Input: n = 4
Output: 5
Explanation: (1,1,1,1), (1,1,2), (1,2,1), (2,1,1), (2,2)
\`\`\`

**Constraints:**
- 1 ≤ n ≤ 45`,
    code: `package main

// ClimbStairs returns the number of distinct ways to climb n steps,
// taking 1 or 2 steps at a time.
func ClimbStairs(n int) int {
	// TODO: ways(n) = ways(n-1) + ways(n-2); build bottom-up with two variables
	return 0
}
`,
    testCode: `package main

import "testing"

func TestClimbStairs(t *testing.T) {
	tests := []struct {
		n    int
		want int
	}{
		{1, 1},
		{2, 2},
		{3, 3},
		{4, 5},
		{5, 8},
		{10, 89},
		{20, 10946},
		{45, 1836311903},
	}
	for _, tt := range tests {
		if got := ClimbStairs(tt.n); got != tt.want {
			t.Errorf("ClimbStairs(%d) = %d, want %d", tt.n, got, tt.want)
		}
	}
}
`,
    solution: `package main

// ClimbStairs returns the number of distinct ways to climb n steps,
// taking 1 or 2 steps at a time.
func ClimbStairs(n int) int {
	if n <= 2 {
		return n
	}
	a, b := 1, 2 // ways to reach step 1 and step 2
	for i := 3; i <= n; i++ {
		a, b = b, a+b
	}
	return b
}
`,
    hints: [
      'To reach step n you must have come from step n-1 (one step) or step n-2 (two steps), so ways(n) = ways(n-1) + ways(n-2).',
      'This is the same recurrence as Fibonacci. Instead of a cache, two variables a and b are enough: a holds ways(i-2) and b holds ways(i-1).',
      'Base cases: ways(1) = 1, ways(2) = 2. Loop from 3 to n updating a, b = b, a+b each iteration.',
    ],
  },

  // ─── 3 ──────────────────────────────────────────────────────────────────────
  {
    id: 'lc_746_min_cost_climbing_stairs',
    title: 'Min Cost Climbing Stairs',
    difficulty: 'easy',
    tags: ['Dynamic Programming', 'Arrays'],
    description: `You are given an integer slice \`cost\` where \`cost[i]\` is the cost to step onto stair \`i\`. Once you pay the cost you can climb 1 or 2 stairs. You may start from stair 0 or stair 1. Return the minimum cost to reach the top (one step past the last index).

**Example 1:**
\`\`\`
Input: cost = [10, 15, 20]
Output: 15
Explanation: start at index 1 (pay 15), jump 2 steps to the top.
\`\`\`

**Example 2:**
\`\`\`
Input: cost = [1, 100, 1, 1, 1, 100, 1, 1, 100, 1]
Output: 6
\`\`\`

**Constraints:**
- 2 ≤ len(cost) ≤ 1000
- 0 ≤ cost[i] ≤ 999`,
    code: `package main

// MinCostClimbingStairs returns the minimum total cost to reach the top.
func MinCostClimbingStairs(cost []int) int {
	// TODO: dp[i] = min cost to reach step i; start for free at 0 or 1.
	// dp[i] = min(dp[i-1]+cost[i-1], dp[i-2]+cost[i-2]); answer is dp[n].
	return 0
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestMinCostClimbingStairs(t *testing.T) {
	tests := []struct {
		cost []int
		want int
	}{
		{[]int{10, 15, 20}, 15},
		{[]int{1, 100, 1, 1, 1, 100, 1, 1, 100, 1}, 6},
		{[]int{0, 0}, 0},
		{[]int{1, 2}, 1},
		{[]int{10, 10}, 10},
		{[]int{0, 1, 2, 2}, 2},
		{[]int{5, 5, 5, 5, 5}, 10},
	}
	for _, tt := range tests {
		in := slices.Clone(tt.cost)
		if got := MinCostClimbingStairs(in); got != tt.want {
			t.Errorf("MinCostClimbingStairs(%v) = %d, want %d", tt.cost, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MinCostClimbingStairs returns the minimum total cost to reach the top.
//
// dp[i] = minimum cost to arrive at step i (we start for free at 0 or 1).
// From step i we pay cost[i] then jump to i+1 or i+2.
func MinCostClimbingStairs(cost []int) int {
	n := len(cost)
	dp := make([]int, n+1)
	// dp[0] = 0, dp[1] = 0: starting steps are free
	for i := 2; i <= n; i++ {
		dp[i] = min(dp[i-1]+cost[i-1], dp[i-2]+cost[i-2])
	}
	return dp[n]
}
`,
    hints: [
      'Define dp[i] as the minimum cost to reach step i. The top is step n (one past the last index). We start at step 0 or 1 for free, so dp[0] = dp[1] = 0.',
      'To reach step i we pay cost[i-1] from step i-1, or cost[i-2] from step i-2. So dp[i] = min(dp[i-1]+cost[i-1], dp[i-2]+cost[i-2]).',
      'Loop i from 2 to n (inclusive). The answer is dp[n]. You can compress space to two variables just like in Climbing Stairs.',
    ],
  },

  // ─── 4 ──────────────────────────────────────────────────────────────────────
  {
    id: 'lc_198_house_robber',
    title: 'House Robber',
    difficulty: 'medium',
    tags: ['Dynamic Programming', 'Arrays'],
    description: `You are a robber planning to rob houses along a street. \`nums[i]\` is the amount of money in house i. Adjacent houses have a security system: you cannot rob two houses next to each other. Return the maximum amount you can rob without triggering an alarm.

**Example 1:**
\`\`\`
Input: nums = [1, 2, 3, 1]
Output: 4
Explanation: rob house 0 (1) and house 2 (3)
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2, 7, 9, 3, 1]
Output: 12
Explanation: rob house 0 (2), house 2 (9), house 4 (1)
\`\`\`

**Constraints:**
- 1 ≤ len(nums) ≤ 100
- 0 ≤ nums[i] ≤ 400`,
    code: `package main

// Rob returns the maximum amount that can be robbed without taking
// from two adjacent houses.
func Rob(nums []int) int {
	// TODO: at each house, choose the max of (skip it) or (rob it + best two houses back)
	return 0
}
`,
    testCode: `package main

import "testing"

func TestRob(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{1, 2, 3, 1}, 4},
		{[]int{2, 7, 9, 3, 1}, 12},
		{[]int{1}, 1},
		{[]int{2, 1}, 2},
		{[]int{1, 2}, 2},
		{[]int{0, 0, 0}, 0},
		{[]int{5, 1, 1, 5}, 10},
		{[]int{2, 1, 1, 2}, 4},
	}
	for _, tt := range tests {
		if got := Rob(tt.nums); got != tt.want {
			t.Errorf("Rob(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Rob returns the maximum amount that can be robbed without taking
// from two adjacent houses.
//
// dp recurrence: best(i) = max(best(i-1), best(i-2) + nums[i])
// We only need the last two values, so use two variables.
func Rob(nums []int) int {
	if len(nums) == 1 {
		return nums[0]
	}
	a, b := nums[0], max(nums[0], nums[1])
	for i := 2; i < len(nums); i++ {
		a, b = b, max(b, a+nums[i])
	}
	return b
}
`,
    hints: [
      'Let best(i) = the most money you can rob from houses 0..i. At house i you either skip it (best(i) = best(i-1)) or rob it (best(i) = best(i-2) + nums[i]). Take the max.',
      'You only need best(i-1) and best(i-2) at any time, so keep two variables a and b instead of a full array.',
      'Initialise a = nums[0] (best of one house) and b = max(nums[0], nums[1]) (best of two houses), then loop from index 2 updating a, b = b, max(b, a+nums[i]).',
    ],
  },

  // ─── 5 ──────────────────────────────────────────────────────────────────────
  {
    id: 'lc_213_house_robber_ii',
    title: 'House Robber II',
    difficulty: 'medium',
    tags: ['Dynamic Programming', 'Arrays'],
    description: `Same rules as House Robber, but now the houses form a **circle**: the first and last house are adjacent. Return the maximum amount you can rob.

**Example 1:**
\`\`\`
Input: nums = [2, 3, 2]
Output: 3
Explanation: you cannot rob both house 0 and house 2 (they are adjacent in the circle)
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1, 2, 3]
Output: 3
\`\`\`

**Constraints:**
- 1 ≤ len(nums) ≤ 100
- 0 ≤ nums[i] ≤ 1000`,
    code: `package main

// Rob returns the maximum amount that can be robbed from circular houses.
func Rob(nums []int) int {
	// TODO: run the linear House Robber twice — once excluding the last house,
	// once excluding the first house — and take the larger result.
	return 0
}
`,
    testCode: `package main

import "testing"

func TestRob(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{2, 3, 2}, 3},
		{[]int{1, 2, 3}, 3},
		{[]int{1}, 1},
		{[]int{1, 2}, 2},
		{[]int{5, 1, 1, 5}, 6},
		{[]int{1, 3, 1, 3, 100}, 103},
		{[]int{0, 0, 0}, 0},
		{[]int{200, 3, 140, 20, 10}, 340},
	}
	for _, tt := range tests {
		if got := Rob(tt.nums); got != tt.want {
			t.Errorf("Rob(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Rob returns the maximum amount that can be robbed from circular houses.
//
// Because house 0 and house n-1 are adjacent, we cannot include both.
// Run the linear rob twice: once on [0, n-2] and once on [1, n-1].
func Rob(nums []int) int {
	n := len(nums)
	if n == 1 {
		return nums[0]
	}
	return max(robRange(nums, 0, n-2), robRange(nums, 1, n-1))
}

func robRange(nums []int, start, end int) int {
	a, b := 0, 0
	for i := start; i <= end; i++ {
		a, b = b, max(b, a+nums[i])
	}
	return b
}
`,
    hints: [
      'The circle means house 0 and house n-1 cannot both be robbed. So in any optimal solution, at least one of them is skipped.',
      'Split into two independent linear subproblems: houses 0..n-2 (exclude the last) and houses 1..n-1 (exclude the first). The answer is the larger of the two.',
      'Extract the linear House Robber logic into a helper robRange(nums, start, end) so you can call it twice. The two-variable approach from the previous problem works here too.',
    ],
  },

  // ─── 6 ──────────────────────────────────────────────────────────────────────
  {
    id: 'lc_053_maximum_subarray',
    title: 'Maximum Subarray',
    difficulty: 'medium',
    tags: ['Dynamic Programming', 'Arrays'],
    description: `Given an integer slice \`nums\`, return the largest sum of any contiguous subarray (Kadane's algorithm).

**Example 1:**
\`\`\`
Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
Output: 6
Explanation: subarray [4, -1, 2, 1] has sum 6
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [5, 4, -1, 7, 8]
Output: 23
\`\`\`

**Constraints:**
- 1 ≤ len(nums) ≤ 10^5
- -10^4 ≤ nums[i] ≤ 10^4`,
    code: `package main

// MaxSubArray returns the largest sum of any contiguous subarray.
func MaxSubArray(nums []int) int {
	// TODO: cur = max subarray sum ending here; either extend the previous or start fresh.
	// best tracks the overall maximum.
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMaxSubArray(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{-2, 1, -3, 4, -1, 2, 1, -5, 4}, 6},
		{[]int{1}, 1},
		{[]int{5, 4, -1, 7, 8}, 23},
		{[]int{-1}, -1},
		{[]int{-2, -1}, -1},
		{[]int{0, -3, 1, 1}, 2},
		{[]int{1, -1, 1, -1, 1}, 1},
		{[]int{-10, 5, -3, 5}, 7},
	}
	for _, tt := range tests {
		if got := MaxSubArray(tt.nums); got != tt.want {
			t.Errorf("MaxSubArray(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaxSubArray returns the largest sum of any contiguous subarray.
//
// Kadane's algorithm: cur = max subarray sum ending at the current index.
// At each step: extend the previous subarray or start a new one at this index.
func MaxSubArray(nums []int) int {
	best := nums[0]
	cur := nums[0]
	for _, v := range nums[1:] {
		cur = max(v, cur+v) // extend or restart
		best = max(best, cur)
	}
	return best
}
`,
    hints: [
      'Define cur as the maximum subarray sum that ends at the current position. At each new element v: either extend the previous subarray (cur+v) or start a new one (just v). Take the max.',
      'This is a "best ending here" DP: the previous best-ending-here value is all you need from the past.',
      'Keep a separate best variable for the overall answer. Initialise both cur and best to nums[0] (a single element is a valid subarray). Then loop from index 1.',
    ],
  },

  // ─── 7 ──────────────────────────────────────────────────────────────────────
  {
    id: 'lc_152_maximum_product_subarray',
    title: 'Maximum Product Subarray',
    difficulty: 'medium',
    tags: ['Dynamic Programming', 'Arrays'],
    description: `Given an integer slice \`nums\`, return the largest product of any contiguous subarray.

**Example 1:**
\`\`\`
Input: nums = [2, 3, -2, 4]
Output: 6
Explanation: subarray [2, 3] has product 6
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [-2, 3, -4]
Output: 24
Explanation: subarray [-2, 3, -4] = 24
\`\`\`

**Constraints:**
- 1 ≤ len(nums) ≤ 2 × 10^4
- -10 ≤ nums[i] ≤ 10
- The answer fits in a 32-bit signed integer`,
    code: `package main

// MaxProduct returns the largest product of any contiguous subarray.
func MaxProduct(nums []int) int {
	// TODO: track both curMax and curMin ending here, because a negative × negative
	// can flip the minimum into the maximum.
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMaxProduct(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{2, 3, -2, 4}, 6},
		{[]int{-2, 0, -1}, 0},
		{[]int{-2, 3, -4}, 24},
		{[]int{2, -5, -2, -4, 3}, 24},
		{[]int{0, 2}, 2},
		{[]int{-2}, -2},
		{[]int{3, -1, 4}, 4},
		{[]int{-1, -2, -3}, 6},
	}
	for _, tt := range tests {
		if got := MaxProduct(tt.nums); got != tt.want {
			t.Errorf("MaxProduct(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaxProduct returns the largest product of any contiguous subarray.
//
// At each index we track the maximum AND minimum product ending here.
// When we encounter a negative number we swap them, because multiplying
// the minimum (most negative) by a negative gives the new maximum.
func MaxProduct(nums []int) int {
	best := nums[0]
	curMin, curMax := nums[0], nums[0]
	for _, v := range nums[1:] {
		if v < 0 {
			curMin, curMax = curMax, curMin
		}
		curMax = max(v, curMax*v)
		curMin = min(v, curMin*v)
		best = max(best, curMax)
	}
	return best
}
`,
    hints: [
      'Unlike sum, product can jump from very negative to very positive with one negative factor. So tracking only the max ending here is not enough — you also need the min.',
      'When v < 0, swap curMin and curMax before multiplying: the old minimum (most negative) × negative gives the new maximum, and vice versa.',
      'Then: curMax = max(v, curMax×v) and curMin = min(v, curMin×v). Starting a fresh subarray at v accounts for 0s or cases where extending hurts.',
    ],
  },

  // ─── 8 ──────────────────────────────────────────────────────────────────────
  {
    id: 'lc_091_decode_ways',
    title: 'Decode Ways',
    difficulty: 'medium',
    tags: ['Dynamic Programming', 'Strings'],
    description: `A message is encoded by mapping 'A'→"1", 'B'→"2", …, 'Z'→"26". Given a string \`s\` of digits, return the number of ways to decode it. The string may have leading digits that make some decodings impossible.

**Example 1:**
\`\`\`
Input: s = "12"
Output: 2
Explanation: "AB" (1,2) or "L" (12)
\`\`\`

**Example 2:**
\`\`\`
Input: s = "226"
Output: 3
Explanation: "BZ" (2,26), "VF" (22,6), "BBF" (2,2,6)
\`\`\`

**Constraints:**
- 1 ≤ len(s) ≤ 100
- s contains only digits
- s may contain '0'`,
    code: `package main

// NumDecodings returns the number of ways to decode the digit string s.
func NumDecodings(s string) int {
	// TODO: dp[i] = ways to decode s[0..i-1].
	// Add dp[i-1] when s[i-1] != '0' (single-digit decode).
	// Add dp[i-2] when s[i-2:i] is between "10" and "26" (two-digit decode).
	return 0
}
`,
    testCode: `package main

import "testing"

func TestNumDecodings(t *testing.T) {
	tests := []struct {
		s    string
		want int
	}{
		{"12", 2},
		{"226", 3},
		{"06", 0},
		{"11106", 2},
		{"1", 1},
		{"10", 1},
		{"30", 0},
		{"2101", 1},
		{"111", 3},
	}
	for _, tt := range tests {
		if got := NumDecodings(tt.s); got != tt.want {
			t.Errorf("NumDecodings(%q) = %d, want %d", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// NumDecodings returns the number of ways to decode the digit string s.
//
// dp[i] = number of valid decodings of s[0..i-1].
// Two transitions per position:
//   single: s[i-1] != '0'  → dp[i] += dp[i-1]
//   double: s[i-2:i] in 10..26 → dp[i] += dp[i-2]
func NumDecodings(s string) int {
	n := len(s)
	dp := make([]int, n+1)
	dp[0] = 1 // empty string: one way
	if s[0] != '0' {
		dp[1] = 1
	}
	for i := 2; i <= n; i++ {
		if s[i-1] != '0' {
			dp[i] += dp[i-1]
		}
		two := int(s[i-2]-'0')*10 + int(s[i-1]-'0')
		if two >= 10 && two <= 26 {
			dp[i] += dp[i-2]
		}
	}
	return dp[n]
}
`,
    hints: [
      'This is Climbing Stairs with conditions. dp[i] counts ways to fully decode s[0..i-1]. dp[0]=1 (empty prefix), dp[1]=1 iff s[0]!="0".',
      'At position i (1-based): if s[i-1] is not \'0\', the last character is a valid single-digit code — add dp[i-1]. If s[i-2:i] is between "10" and "26", it is a valid two-digit code — add dp[i-2].',
      'Compute the numeric value of the two-digit candidate as int(s[i-2]-\'0\')×10 + int(s[i-1]-\'0\'). The check two >= 10 also ensures s[i-2] != \'0\', ruling out illegal codes like "06".',
    ],
  },

  // ─── 9 ──────────────────────────────────────────────────────────────────────
  {
    id: 'lc_322_coin_change',
    title: 'Coin Change',
    difficulty: 'medium',
    tags: ['Dynamic Programming', 'Arrays'],
    description: `You have coins of the denominations given in \`coins\` (each available in unlimited quantity). Return the fewest coins needed to make up \`amount\`, or -1 if it is impossible.

**Example 1:**
\`\`\`
Input: coins = [1, 2, 5], amount = 11
Output: 3
Explanation: 5 + 5 + 1 = 11
\`\`\`

**Example 2:**
\`\`\`
Input: coins = [2], amount = 3
Output: -1
\`\`\`

**Constraints:**
- 1 ≤ len(coins) ≤ 12
- 1 ≤ coins[i] ≤ 2^31 - 1
- 0 ≤ amount ≤ 10^4`,
    code: `package main

// CoinChange returns the minimum number of coins needed to make amount,
// or -1 if no combination works.
func CoinChange(coins []int, amount int) int {
	// TODO: build dp[0..amount] where dp[j] = fewest coins to make j.
	// For each j, try every coin and take dp[j-coin]+1 if that is smaller.
	return 0
}
`,
    testCode: `package main

import "testing"

func TestCoinChange(t *testing.T) {
	tests := []struct {
		coins  []int
		amount int
		want   int
	}{
		{[]int{1, 2, 5}, 11, 3},
		{[]int{2}, 3, -1},
		{[]int{1}, 0, 0},
		{[]int{1, 5, 10, 25}, 30, 2},
		{[]int{1}, 1, 1},
		{[]int{2, 5, 10}, 3, -1},
		{[]int{1, 2, 5}, 100, 20},
		{[]int{3, 7}, 14, 2},
	}
	for _, tt := range tests {
		if got := CoinChange(tt.coins, tt.amount); got != tt.want {
			t.Errorf("CoinChange(%v, %d) = %d, want %d", tt.coins, tt.amount, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CoinChange returns the minimum number of coins needed to make amount,
// or -1 if no combination works.
//
// dp[j] = fewest coins to reach total j.
// Initialise to amount+1 (a sentinel larger than any valid answer) except dp[0]=0.
func CoinChange(coins []int, amount int) int {
	dp := make([]int, amount+1)
	for i := range dp {
		dp[i] = amount + 1
	}
	dp[0] = 0
	for j := 1; j <= amount; j++ {
		for _, c := range coins {
			if c <= j && dp[j-c]+1 < dp[j] {
				dp[j] = dp[j-c] + 1
			}
		}
	}
	if dp[amount] > amount {
		return -1
	}
	return dp[amount]
}
`,
    hints: [
      'Build dp[0..amount] bottom-up. dp[0] = 0 (zero coins to make 0). Fill the rest with a large sentinel (amount+1 works since we can never need more coins than that).',
      'For each target j, try every coin c. If c ≤ j, then dp[j] = min(dp[j], dp[j-c]+1). After the fill, dp[amount] > amount means impossible.',
      'This is "unbounded knapsack": coins can be reused, so the inner loop over coins does not need to run backwards — unlike the 0/1 case you will see later.',
    ],
  },

  // ─── 10 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_518_coin_change_ii',
    title: 'Coin Change II',
    difficulty: 'medium',
    tags: ['Dynamic Programming', 'Arrays', 'Combinatorics'],
    description: `You have coins of the denominations given in \`coins\` (unlimited supply). Return the number of distinct **combinations** (not permutations) of coins that sum to \`amount\`. Two combinations are the same if they use the same coin counts, regardless of order.

**Example 1:**
\`\`\`
Input: amount = 5, coins = [1, 2, 5]
Output: 4
Explanation: 5; 2+2+1; 2+1+1+1; 1+1+1+1+1
\`\`\`

**Example 2:**
\`\`\`
Input: amount = 3, coins = [2]
Output: 0
\`\`\`

**Constraints:**
- 1 ≤ len(coins) ≤ 300
- 1 ≤ coins[i] ≤ 5000; all distinct
- 0 ≤ amount ≤ 5000`,
    code: `package main

// Change returns the number of distinct coin combinations summing to amount.
func Change(amount int, coins []int) int {
	// TODO: outer loop over coins, inner loop over amounts 1..amount.
	// dp[j] += dp[j-c] for each coin c. This loop order counts combinations, not permutations.
	return 0
}
`,
    testCode: `package main

import "testing"

func TestChange(t *testing.T) {
	tests := []struct {
		amount int
		coins  []int
		want   int
	}{
		{5, []int{1, 2, 5}, 4},
		{3, []int{2}, 0},
		{10, []int{10}, 1},
		{0, []int{1, 2, 3}, 1},
		{2, []int{1, 2, 5}, 2},
		{5, []int{5}, 1},
		{4, []int{1, 2, 3}, 4},
		{500, []int{1, 2, 5}, 12701},
	}
	for _, tt := range tests {
		if got := Change(tt.amount, tt.coins); got != tt.want {
			t.Errorf("Change(%d, %v) = %d, want %d", tt.amount, tt.coins, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Change returns the number of distinct coin combinations summing to amount.
//
// Key insight: loop coins on the OUTSIDE, amounts on the INSIDE.
// This way, when we process coin c, all combinations using c as the
// "last added" coin are grouped together — we never count [1,2] and [2,1]
// separately because we have already finished with coin 1 before coin 2.
func Change(amount int, coins []int) int {
	dp := make([]int, amount+1)
	dp[0] = 1 // one way to make 0: use no coins
	for _, c := range coins {
		for j := c; j <= amount; j++ {
			dp[j] += dp[j-c]
		}
	}
	return dp[amount]
}
`,
    hints: [
      'If you loop amounts on the outside and coins on the inside (like Coin Change I), you count permutations: [1,2] and [2,1] are counted separately. For combinations, reverse the loop order.',
      'Loop coins on the outside. For a fixed coin c, update dp[j] += dp[j-c] for j from c to amount. Because we process each coin in its own pass, we never revisit it — so each coin is added only in one "direction".',
      'dp[0] = 1 always (one way to make 0). After processing all coins, dp[amount] holds the number of distinct combinations.',
    ],
  },

  // ─── 11 ─────────────────────────────────────────────────────────────────────
  {
    id: 'dp_02_subset_sum',
    title: 'Subset Sum',
    difficulty: 'medium',
    tags: ['Dynamic Programming', 'Arrays'],
    description: `Given a slice of non-negative integers \`nums\` and a \`target\`, return true if any subset of \`nums\` sums to exactly \`target\`. Each number may be used **at most once**.

**Example 1:**
\`\`\`
Input: nums = [1, 2, 3, 4], target = 6
Output: true
Explanation: 2 + 4 = 6
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3, 7, 11], target = 5
Output: false
\`\`\`

**Constraints:**
- 0 ≤ len(nums) ≤ 200
- 0 ≤ nums[i] ≤ 1000
- 0 ≤ target ≤ 1000`,
    code: `package main

// CanMakeSum reports whether any subset of nums sums to target.
// Each element may be used at most once.
func CanMakeSum(nums []int, target int) bool {
	// TODO: dp[j] = can we reach sum j using items seen so far?
	// Inner loop must run BACKWARDS to prevent using an item twice.
	return false
}
`,
    testCode: `package main

import "testing"

func TestCanMakeSum(t *testing.T) {
	tests := []struct {
		nums   []int
		target int
		want   bool
	}{
		{[]int{1, 5, 11, 5}, 11, true},
		{[]int{3, 7, 11}, 5, false},
		{[]int{1, 2, 3, 4}, 6, true},
		{[]int{}, 0, true},
		{[]int{5}, 5, true},
		{[]int{5}, 3, false},
		{[]int{1, 1, 1, 1}, 4, true},
		{[]int{2, 3, 7, 8, 10}, 11, true},
	}
	for _, tt := range tests {
		if got := CanMakeSum(tt.nums, tt.target); got != tt.want {
			t.Errorf("CanMakeSum(%v, %d) = %v, want %v", tt.nums, tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CanMakeSum reports whether any subset of nums sums to target.
//
// 0/1 knapsack: for each number v, update dp running from target DOWN to v.
// The backward scan ensures that dp[j] is updated using the dp values from
// BEFORE v was added — so v cannot be counted twice in the same pass.
func CanMakeSum(nums []int, target int) bool {
	dp := make([]bool, target+1)
	dp[0] = true // empty subset sums to 0
	for _, v := range nums {
		for j := target; j >= v; j-- {
			dp[j] = dp[j] || dp[j-v]
		}
	}
	return dp[target]
}
`,
    hints: [
      'Compare to Coin Change (unbounded): there the inner loop ran forwards. Here each item can be used at most once, so run the inner loop BACKWARDS — from target down to v.',
      'The backward scan reads dp[j-v] from the previous iteration (before v was processed), preventing v from being used twice in a single pass.',
      'dp[0] = true (empty subset). After processing all items, dp[target] is the answer. If target is 0 the answer is immediately true.',
    ],
  },

  // ─── 12 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_416_partition_equal_subset_sum',
    title: 'Partition Equal Subset Sum',
    difficulty: 'medium',
    tags: ['Dynamic Programming', 'Arrays'],
    description: `Given a non-empty slice \`nums\` of positive integers, determine whether it can be partitioned into two subsets with equal sum.

**Example 1:**
\`\`\`
Input: nums = [1, 5, 11, 5]
Output: true
Explanation: [1, 5, 5] and [11] both sum to 11
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1, 2, 3, 5]
Output: false
\`\`\`

**Constraints:**
- 1 ≤ len(nums) ≤ 200
- 1 ≤ nums[i] ≤ 100`,
    code: `package main

// CanPartition reports whether nums can be split into two subsets of equal sum.
func CanPartition(nums []int) bool {
	// TODO: if the total is odd, return false immediately.
	// Otherwise check whether any subset sums to total/2 (0/1 knapsack, inner loop backwards).
	return false
}
`,
    testCode: `package main

import "testing"

func TestCanPartition(t *testing.T) {
	tests := []struct {
		nums []int
		want bool
	}{
		{[]int{1, 5, 11, 5}, true},
		{[]int{1, 2, 3, 5}, false},
		{[]int{1, 1}, true},
		{[]int{1, 2, 5}, false},
		{[]int{3, 3, 3, 4, 5}, true},
		{[]int{2, 2, 1, 1}, true},
		{[]int{1}, false},
		{[]int{100}, false},
	}
	for _, tt := range tests {
		if got := CanPartition(tt.nums); got != tt.want {
			t.Errorf("CanPartition(%v) = %v, want %v", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CanPartition reports whether nums can be split into two subsets of equal sum.
//
// If we find one subset that sums to total/2, the remaining elements
// automatically form the other subset with the same sum.
func CanPartition(nums []int) bool {
	total := 0
	for _, v := range nums {
		total += v
	}
	if total%2 != 0 {
		return false
	}
	target := total / 2
	dp := make([]bool, target+1)
	dp[0] = true
	for _, v := range nums {
		for j := target; j >= v; j-- {
			dp[j] = dp[j] || dp[j-v]
		}
	}
	return dp[target]
}
`,
    hints: [
      'If the total sum is odd, it is impossible to split into two equal halves — return false immediately.',
      'The problem reduces to Subset Sum with target = total/2. Use the same backward-scanning 0/1 knapsack from the previous problem.',
      'If any subset sums to target, the other elements must sum to total - target = target, so both halves are equal.',
    ],
  },

  // ─── 13 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_139_word_break',
    title: 'Word Break',
    difficulty: 'medium',
    tags: ['Dynamic Programming', 'Strings', 'Hash Map'],
    description: `Given a string \`s\` and a list of words \`wordDict\`, return true if \`s\` can be segmented into a sequence of one or more dictionary words (words may be reused).

**Example 1:**
\`\`\`
Input: s = "leetcode", wordDict = ["leet", "code"]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: s = "catsandog", wordDict = ["cats", "dog", "sand", "and", "cat"]
Output: false
\`\`\`

**Constraints:**
- 1 ≤ len(s) ≤ 300
- 1 ≤ len(wordDict) ≤ 1000
- 1 ≤ len(wordDict[i]) ≤ 20`,
    code: `package main

// WordBreak reports whether s can be split into words all present in wordDict.
func WordBreak(s string, wordDict []string) bool {
	// TODO: dp[i] = can we partition s[0..i-1] into dictionary words?
	// For each i, try every j < i: if dp[j] && s[j:i] is in the dict, set dp[i] = true.
	return false
}
`,
    testCode: `package main

import "testing"

func TestWordBreak(t *testing.T) {
	tests := []struct {
		s        string
		wordDict []string
		want     bool
	}{
		{"leetcode", []string{"leet", "code"}, true},
		{"applepenapple", []string{"apple", "pen"}, true},
		{"catsandog", []string{"cats", "dog", "sand", "and", "cat"}, false},
		{"a", []string{"a"}, true},
		{"ab", []string{"a", "b"}, true},
		{"hello", []string{"hell", "hello", "ell"}, true},
		{"aaaaab", []string{"a", "aa", "aaa"}, false},
		{"cars", []string{"car", "ca", "rs"}, true},
	}
	for _, tt := range tests {
		if got := WordBreak(tt.s, tt.wordDict); got != tt.want {
			t.Errorf("WordBreak(%q, %v) = %v, want %v", tt.s, tt.wordDict, got, tt.want)
		}
	}
}
`,
    solution: `package main

// WordBreak reports whether s can be split into words all present in wordDict.
//
// dp[i] = true if s[0..i-1] can be fully segmented.
// Transition: for every split point j < i, if dp[j] is true and s[j:i] is in
// the dictionary, then dp[i] = true.
func WordBreak(s string, wordDict []string) bool {
	words := make(map[string]bool, len(wordDict))
	for _, w := range wordDict {
		words[w] = true
	}
	n := len(s)
	dp := make([]bool, n+1)
	dp[0] = true
	for i := 1; i <= n; i++ {
		for j := 0; j < i; j++ {
			if dp[j] && words[s[j:i]] {
				dp[i] = true
				break
			}
		}
	}
	return dp[n]
}
`,
    hints: [
      'Unlike Decode Ways (which only looked 1 or 2 characters back), here dp[i] may depend on any earlier position j. The pattern is: for each i, scan all j from 0 to i-1.',
      'Put all dictionary words in a map so each lookup is O(1). Then dp[i] = true if dp[j] is true for some j and s[j:i] is in the map.',
      'dp[0] = true (the empty prefix is trivially segmented). The answer is dp[len(s)].',
    ],
  },

  // ─── 14 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_300_longest_increasing_subsequence',
    title: 'Longest Increasing Subsequence',
    difficulty: 'medium',
    tags: ['Dynamic Programming', 'Arrays', 'Binary Search'],
    description: `Given an integer slice \`nums\`, return the length of the longest strictly increasing subsequence. A subsequence may skip elements but must preserve order.

**Example 1:**
\`\`\`
Input: nums = [10, 9, 2, 5, 3, 7, 101, 18]
Output: 4
Explanation: [2, 3, 7, 101] or [2, 5, 7, 101]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0, 1, 0, 3, 2, 3]
Output: 4
\`\`\`

**Constraints:**
- 1 ≤ len(nums) ≤ 2500
- -10^4 ≤ nums[i] ≤ 10^4`,
    code: `package main

// LengthOfLIS returns the length of the longest strictly increasing
// subsequence of nums (O(n²) DP solution).
func LengthOfLIS(nums []int) int {
	// TODO: dp[i] = length of LIS ending at index i.
	// For each i, scan all j < i where nums[j] < nums[i] and take dp[j]+1.
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLengthOfLIS(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{10, 9, 2, 5, 3, 7, 101, 18}, 4},
		{[]int{0, 1, 0, 3, 2, 3}, 4},
		{[]int{7, 7, 7, 7, 7, 7, 7}, 1},
		{[]int{1}, 1},
		{[]int{1, 2}, 2},
		{[]int{2, 1}, 1},
		{[]int{1, 3, 6, 7, 9, 4, 10}, 6},
		{[]int{3, 10, 2, 1, 20}, 3},
	}
	for _, tt := range tests {
		if got := LengthOfLIS(tt.nums); got != tt.want {
			t.Errorf("LengthOfLIS(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LengthOfLIS returns the length of the longest strictly increasing
// subsequence of nums.
//
// dp[i] = length of LIS ending at index i.
// Every element starts a subsequence of length 1; extend from any earlier j
// where nums[j] < nums[i].
func LengthOfLIS(nums []int) int {
	n := len(nums)
	dp := make([]int, n)
	for i := range dp {
		dp[i] = 1
	}
	best := 1
	for i := 1; i < n; i++ {
		for j := 0; j < i; j++ {
			if nums[j] < nums[i] && dp[j]+1 > dp[i] {
				dp[i] = dp[j] + 1
			}
		}
		if dp[i] > best {
			best = dp[i]
		}
	}
	return best
}
`,
    hints: [
      'dp[i] = length of the longest strictly increasing subsequence that ends at index i. Every element is a valid LIS of length 1 by itself.',
      'To compute dp[i], scan all j < i. If nums[j] < nums[i], we can extend the LIS ending at j by one more. dp[i] = max(dp[i], dp[j]+1).',
      'The final answer is the maximum over all dp[i], not just dp[n-1] — the longest LIS may end anywhere.',
    ],
  },

  // ─── 15 ─────────────────────────────────────────────────────────────────────
  {
    id: 'dp_03_lis_nlogn',
    title: 'LIS in O(n log n)',
    difficulty: 'hard',
    tags: ['Dynamic Programming', 'Arrays', 'Binary Search'],
    description: `Solve the Longest Increasing Subsequence problem in **O(n log n)** time using a patience-sort "tails" array and binary search.

Maintain a slice \`tails\` where \`tails[k]\` is the **smallest tail element** of any increasing subsequence of length \`k+1\` seen so far. For each new value \`v\`:
- Binary-search \`tails\` for the first position \`pos\` where \`tails[pos] ≥ v\`.
- If \`pos == len(tails)\`, append \`v\` (a new longer LIS has been found).
- Otherwise replace \`tails[pos]\` with \`v\` (a smaller tail is always better).

The length of \`tails\` at the end equals the LIS length. Note: \`tails\` itself is not an actual subsequence.

**Example 1:**
\`\`\`
Input: nums = [10, 9, 2, 5, 3, 7, 101, 18]
Output: 4
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0, 1, 0, 3, 2, 3]
Output: 4
\`\`\`

**Constraints:**
- 1 ≤ len(nums) ≤ 10^5
- -10^4 ≤ nums[i] ≤ 10^4`,
    code: `package main

import "sort"

// LengthOfLISFast returns the LIS length in O(n log n) using a tails array.
func LengthOfLISFast(nums []int) int {
	_ = sort.SearchInts // hint: use sort.SearchInts(tails, v) to binary-search
	// TODO: maintain tails; for each v, find pos with SearchInts, then
	// append if pos==len(tails), else replace tails[pos] with v.
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLengthOfLISFast(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{10, 9, 2, 5, 3, 7, 101, 18}, 4},
		{[]int{0, 1, 0, 3, 2, 3}, 4},
		{[]int{7, 7, 7, 7, 7, 7, 7}, 1},
		{[]int{1}, 1},
		{[]int{1, 2}, 2},
		{[]int{2, 1}, 1},
		{[]int{1, 3, 6, 7, 9, 4, 10}, 6},
		{[]int{4, 10, 4, 3, 8, 9}, 3},
	}
	for _, tt := range tests {
		if got := LengthOfLISFast(tt.nums); got != tt.want {
			t.Errorf("LengthOfLISFast(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "sort"

// LengthOfLISFast returns the LIS length in O(n log n).
//
// tails[k] = smallest tail of any IS of length k+1 seen so far.
// tails is always sorted, so binary search gives the insertion point.
// Replacing tails[pos] with a smaller value never breaks existing LIS lengths —
// it just opens up future extensions with more room.
func LengthOfLISFast(nums []int) int {
	tails := []int{}
	for _, v := range nums {
		pos := sort.SearchInts(tails, v) // first index where tails[pos] >= v
		if pos == len(tails) {
			tails = append(tails, v)
		} else {
			tails[pos] = v
		}
	}
	return len(tails)
}
`,
    hints: [
      'The O(n²) DP builds dp[i] by scanning all earlier j. The bottleneck is that scan. Replace it by keeping a sorted auxiliary structure.',
      'tails[k] records the smallest final element of any IS of length k+1 found so far. tails is always sorted ascending. Use sort.SearchInts(tails, v) to find the leftmost position where tails[pos] >= v.',
      'If pos equals len(tails), v extends the longest subsequence — append. Otherwise tails[pos] ≥ v, so v is a better (smaller) tail for subsequences of length pos+1 — replace. The length of tails is the answer.',
    ],
  },

  // ─── 16 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_354_russian_doll_envelopes',
    title: 'Russian Doll Envelopes',
    difficulty: 'hard',
    tags: ['Dynamic Programming', 'Arrays', 'Binary Search', 'Sorting'],
    description: `You are given a list of envelopes where \`envelopes[i] = [w, h]\` (width, height). Envelope A fits strictly inside envelope B when \`w_A < w_B\` and \`h_A < h_B\`. Return the maximum number of envelopes you can nest (like Russian dolls).

**Example 1:**
\`\`\`
Input: envelopes = [[5,4],[6,4],[6,7],[2,3]]
Output: 3
Explanation: [2,3] → [5,4] → [6,7]
\`\`\`

**Example 2:**
\`\`\`
Input: envelopes = [[1,1],[1,1],[1,1]]
Output: 1
\`\`\`

**Constraints:**
- 1 ≤ len(envelopes) ≤ 10^5
- 1 ≤ w, h ≤ 10^5`,
    code: `package main

import "sort"

// MaxEnvelopes returns the maximum number of envelopes that can be nested.
func MaxEnvelopes(envelopes [][]int) int {
	_ = sort.SearchInts
	// TODO: sort by width asc, then by height DESC for the same width.
	// Then find the LIS on heights using the O(n log n) tails approach.
	// The descending-height trick prevents using two envelopes of the same width.
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMaxEnvelopes(t *testing.T) {
	tests := []struct {
		envelopes [][]int
		want      int
	}{
		{[][]int{{5, 4}, {6, 4}, {6, 7}, {2, 3}}, 3},
		{[][]int{{1, 1}, {1, 1}, {1, 1}}, 1},
		{[][]int{{2, 3}, {5, 4}, {6, 7}}, 3},
		{[][]int{{4, 4}, {5, 5}, {6, 6}}, 3},
		{[][]int{{1, 1}}, 1},
		{[][]int{{1, 2}, {2, 3}, {3, 4}, {3, 5}, {4, 5}, {5, 5}, {5, 6}}, 5},
		{[][]int{{10, 8}, {1, 3}, {5, 10}, {3, 4}}, 3},
	}
	for _, tt := range tests {
		// Clone the outer slice so sorting doesn't affect the original.
		env := append([][]int{}, tt.envelopes...)
		if got := MaxEnvelopes(env); got != tt.want {
			t.Errorf("MaxEnvelopes(%v) = %d, want %d", tt.envelopes, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "sort"

// MaxEnvelopes returns the maximum number of envelopes that can be nested.
//
// Reduction to 1-D LIS:
//   1. Sort by width ascending.
//   2. For equal widths sort by height DESCENDING — this ensures that among
//      envelopes with the same width, at most one can appear in the LIS on
//      heights, because heights are strictly decreasing for that width group.
//   3. Find the LIS on the heights array in O(n log n).
func MaxEnvelopes(envelopes [][]int) int {
	sort.Slice(envelopes, func(i, j int) bool {
		if envelopes[i][0] != envelopes[j][0] {
			return envelopes[i][0] < envelopes[j][0]
		}
		return envelopes[i][1] > envelopes[j][1] // desc height for same width
	})
	tails := []int{}
	for _, e := range envelopes {
		h := e[1]
		pos := sort.SearchInts(tails, h)
		if pos == len(tails) {
			tails = append(tails, h)
		} else {
			tails[pos] = h
		}
	}
	return len(tails)
}
`,
    hints: [
      'Sorting by width alone and then finding LIS on heights does not handle equal widths: two envelopes with the same width cannot nest, but a standard LIS would include them both if their heights increase.',
      'The fix is to sort equal-width envelopes by height descending. Within a group of same-width envelopes, the heights are decreasing, so the LIS algorithm (which needs strictly increasing) can pick at most one from each group.',
      'After sorting, extract the heights into the O(n log n) LIS tails algorithm from the previous problem. The length of tails is the answer.',
    ],
  },
]

// ─── assemble DP_1D_PROBLEMS ──────────────────────────────────────────────────

export const DP_1D_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  category: 'Dynamic Programming',
  order: 10701 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
