import { Problem } from '../types'

/**
 * Dynamic Programming Problems 71-85
 * High-quality LeetCode problems with complete solutions, test cases, and hints
 */
export const PROBLEMS_DP_71_85: Problem[] = [
  {
    id: 'lc_322_coin_change',
    title: 'Coin Change',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 71,
    acceptanceRate: 42,
    totalAttempts: 8920,
    tags: ['Dynamic Programming', 'BFS', 'Greedy'],
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return \`-1\`.

You may assume that you have an infinite number of each kind of coin.

**Example 1:**
\`\`\`
Input: coins = [1,2,5], amount = 5
Output: 2
Explanation: 5 = 5 (1 coin) or 5 = 2 + 2 + 1 (3 coins), so minimum is 1 coin
\`\`\`

**Example 2:**
\`\`\`
Input: coins = [2], amount = 3
Output: -1
\`\`\`

**Example 3:**
\`\`\`
Input: coins = [10], amount = 10
Output: 1
\`\`\`

**Constraints:**
- 1 <= coins.length <= 12
- 1 <= coins[i] <= 2^31 - 1
- 0 <= amount <= 10^4`,
    code: `package main

import "math"

func CoinChange(coins []int, amount int) int {
	// dp[i] represents minimum coins needed to make amount i
	dp := make([]int, amount+1)

	// Initialize dp array with max value (infinity)
	for i := range dp {
		dp[i] = math.MaxInt32
	}
	dp[0] = 0 // 0 coins needed to make amount 0

	// For each amount from 1 to target
	for i := 1; i <= amount; i++ {
		// Try each coin
		for _, coin := range coins {
			if coin <= i && dp[i-coin] != math.MaxInt32 {
				dp[i] = min(dp[i], dp[i-coin]+1)
			}
		}
	}

	if dp[amount] == math.MaxInt32 {
		return -1
	}
	return dp[amount]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestCoinChange(t *testing.T) {
	tests := []struct {
		name   string
		coins  []int
		amount int
		want   int
	}{
		{
			name:   "basic example 1",
			coins:  []int{1, 2, 5},
			amount: 5,
			want:   1,
		},
		{
			name:   "impossible change",
			coins:  []int{2},
			amount: 3,
			want:   -1,
		},
		{
			name:   "single coin exact",
			coins:  []int{10},
			amount: 10,
			want:   1,
		},
		{
			name:   "multiple coins needed",
			coins:  []int{1, 2, 5},
			amount: 12,
			want:   3,
		},
		{
			name:   "zero amount",
			coins:  []int{1, 2, 5},
			amount: 0,
			want:   0,
		},
		{
			name:   "large amount with small coins",
			coins:  []int{1, 3, 4},
			amount: 6,
			want:   2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CoinChange(tt.coins, tt.amount)
			if got != tt.want {
				t.Errorf("CoinChange(%v, %d) = %d, want %d", tt.coins, tt.amount, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "math"

func CoinChange(coins []int, amount int) int {
	// dp[i] represents minimum coins needed to make amount i
	dp := make([]int, amount+1)

	// Initialize dp array with max value (infinity)
	for i := range dp {
		dp[i] = math.MaxInt32
	}
	dp[0] = 0 // 0 coins needed to make amount 0

	// For each amount from 1 to target
	for i := 1; i <= amount; i++ {
		// Try each coin
		for _, coin := range coins {
			if coin <= i && dp[i-coin] != math.MaxInt32 {
				dp[i] = min(dp[i], dp[i-coin]+1)
			}
		}
	}

	if dp[amount] == math.MaxInt32 {
		return -1
	}
	return dp[amount]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Create a DP array where dp[i] represents the minimum coins needed to make amount i.',
      'Initialize dp[0] = 0 (zero coins for zero amount) and all others to infinity.',
      'For each amount from 1 to target, try all coins: if coin fits, update dp[amount] = min(dp[amount], dp[amount-coin] + 1).',
      'Handle the impossible case by checking if dp[amount] is still infinity at the end.',
    ],
    requires: [],
    relatedProblems: ['lc_518_coin_change_ii'],
  },
  {
    id: 'lc_518_coin_change_ii',
    title: 'Coin Change II',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 72,
    acceptanceRate: 56,
    totalAttempts: 5400,
    tags: ['Dynamic Programming', 'Combinatorics'],
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return the number of combinations that make up that amount. If that amount of money cannot be made up by any combination of the coins, return \`0\`.

You may assume that you have an infinite number of each kind of coin.

The answer is guaranteed to fit into a signed 32-bit integer.

**Example 1:**
\`\`\`
Input: amount = 5, coins = [1,2,5]
Output: 4
Explanation: There are four ways to make amount 5:
- 5=5
- 5=2+2+1
- 5=2+1+1+1
- 5=1+1+1+1+1
\`\`\`

**Example 2:**
\`\`\`
Input: amount = 3, coins = [2]
Output: 0
\`\`\`

**Constraints:**
- 1 <= coins.length <= 300
- 1 <= coins[i] <= 5000
- 0 <= amount <= 5000`,
    code: `package main

func Change(amount int, coins []int) int {
	// dp[i] = number of ways to make amount i
	dp := make([]int, amount+1)
	dp[0] = 1 // one way to make 0: use no coins

	// Process each coin (prevents counting same combination multiple times)
	for _, coin := range coins {
		// Update all amounts that can be made with this coin
		for i := coin; i <= amount; i++ {
			dp[i] += dp[i-coin]
		}
	}

	return dp[amount]
}`,
    testCode: `package main

import "testing"

func TestChange(t *testing.T) {
	tests := []struct {
		name   string
		amount int
		coins  []int
		want   int
	}{
		{
			name:   "example 1",
			amount: 5,
			coins:  []int{1, 2, 5},
			want:   4,
		},
		{
			name:   "example 2",
			amount: 3,
			coins:  []int{2},
			want:   0,
		},
		{
			name:   "exact single coin",
			amount: 10,
			coins:  []int{10},
			want:   1,
		},
		{
			name:   "zero amount",
			amount: 0,
			coins:  []int{1, 2, 5},
			want:   1,
		},
		{
			name:   "multiple ways",
			amount: 4,
			coins:  []int{1, 2},
			want:   3,
		},
		{
			name:   "no solution",
			amount: 7,
			coins:  []int{3, 5},
			want:   0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Change(tt.amount, tt.coins)
			if got != tt.want {
				t.Errorf("Change(%d, %v) = %d, want %d", tt.amount, tt.coins, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func Change(amount int, coins []int) int {
	// dp[i] = number of ways to make amount i
	dp := make([]int, amount+1)
	dp[0] = 1 // one way to make 0: use no coins

	// Process each coin (prevents counting same combination multiple times)
	for _, coin := range coins {
		// Update all amounts that can be made with this coin
		for i := coin; i <= amount; i++ {
			dp[i] += dp[i-coin]
		}
	}

	return dp[amount]
}`,
    hints: [
      'Use dp[i] to track the number of ways to make amount i.',
      'Initialize dp[0] = 1 (one way to make 0: no coins).',
      'Iterate through each coin in the outer loop to avoid counting duplicate combinations.',
      'For each coin, update all amounts: dp[i] += dp[i-coin] for all i >= coin.',
    ],
    requires: ['lc_322_coin_change'],
    relatedProblems: ['lc_322_coin_change'],
  },
  {
    id: 'lc_300_longest_increasing_subsequence',
    title: 'Longest Increasing Subsequence',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 73,
    acceptanceRate: 52,
    totalAttempts: 9200,
    tags: ['Dynamic Programming', 'Binary Search'],
    description: `Given an integer array \`nums\`, return the length of the longest strictly increasing subsequence.

A subsequence is a sequence that can be derived from an array by deleting some or no elements without changing the order of the remaining elements.

**Example 1:**
\`\`\`
Input: nums = [10,9,2,5,3,7,101,18]
Output: 4
Explanation: The longest increasing subsequence is [2,3,7,101], therefore the length is 4.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0,1,0,4,4,4,3,4,1]
Output: 3
Explanation: The longest increasing subsequence is [0,1,4,...] with length 3.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 2500
- -10^4 <= nums[i] <= 10^4`,
    code: `package main

func LengthOfLIS(nums []int) int {
	if len(nums) == 0 {
		return 0
	}

	// dp[i] = length of LIS ending at index i
	dp := make([]int, len(nums))

	// Every element is at least a subsequence of length 1
	for i := range dp {
		dp[i] = 1
	}

	// For each element, check all previous elements
	for i := 1; i < len(nums); i++ {
		for j := 0; j < i; j++ {
			// If nums[j] < nums[i], we can extend the LIS ending at j
			if nums[j] < nums[i] {
				dp[i] = max(dp[i], dp[j]+1)
			}
		}
	}

	// Return the maximum LIS length found
	maxLen := 0
	for _, len := range dp {
		if len > maxLen {
			maxLen = len
		}
	}
	return maxLen
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func main() {
	println(LengthOfLIS([]int{10, 9, 2, 5, 3, 7, 101, 18})) // Expected: 4
	println(LengthOfLIS([]int{0, 1, 0, 4, 4, 4, 3, 4, 1}))  // Expected: 3
	println(LengthOfLIS([]int{1}))                           // Expected: 1
}`,
    testCode: `package main

import "testing"

func TestLengthOfLIS(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{10, 9, 2, 5, 3, 7, 101, 18},
			want: 4,
		},
		{
			name: "example 2",
			nums: []int{0, 1, 0, 4, 4, 4, 3, 4, 1},
			want: 4,
		},
		{
			name: "single element",
			nums: []int{1},
			want: 1,
		},
		{
			name: "decreasing sequence",
			nums: []int{5, 4, 3, 2, 1},
			want: 1,
		},
		{
			name: "increasing sequence",
			nums: []int{1, 2, 3, 4, 5},
			want: 5,
		},
		{
			name: "duplicates",
			nums: []int{1, 1, 1, 1},
			want: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LengthOfLIS(tt.nums)
			if got != tt.want {
				t.Errorf("LengthOfLIS(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func LengthOfLIS(nums []int) int {
	if len(nums) == 0 {
		return 0
	}

	// dp[i] = length of LIS ending at index i
	dp := make([]int, len(nums))

	// Every element is at least a subsequence of length 1
	for i := range dp {
		dp[i] = 1
	}

	// For each element, check all previous elements
	for i := 1; i < len(nums); i++ {
		for j := 0; j < i; j++ {
			// If nums[j] < nums[i], we can extend the LIS ending at j
			if nums[j] < nums[i] {
				dp[i] = max(dp[i], dp[j]+1)
			}
		}
	}

	// Return the maximum LIS length found
	maxLen := 0
	for _, len := range dp {
		if len > maxLen {
			maxLen = len
		}
	}
	return maxLen
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Use dp[i] to represent the length of the longest increasing subsequence ending at index i.',
      'Initialize all dp values to 1 (each element is a subsequence of length 1).',
      'For each element at index i, look at all previous elements j where j < i.',
      'If nums[j] < nums[i], you can extend the subsequence: dp[i] = max(dp[i], dp[j] + 1).',
      'The answer is the maximum value in the dp array.',
    ],
    requires: [],
    relatedProblems: ['lc_674_longest_continuous_increasing_subsequence'],
  },
  {
    id: 'lc_674_longest_continuous_increasing_subsequence',
    title: 'Longest Continuous Increasing Subsequence',
    category: 'Dynamic Programming',
    difficulty: 'easy',
    order: 74,
    acceptanceRate: 58,
    totalAttempts: 4100,
    tags: ['Dynamic Programming', 'Array'],
    description: `Given an unsorted array of integers \`nums\`, return the length of the longest continuous increasing subsequence.

A continuous increasing subsequence is defined by two indices \`l\` and \`r\` where \`l < r\`, \`nums[l] < nums[l + 1] < ... < nums[r]\`.

**Example 1:**
\`\`\`
Input: nums = [1,3,0,4,4,5]
Output: 3
Explanation: The longest continuous increasing subsequence is [1,3,4,5], therefore the length is 4.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2,2,2,2,2]
Output: 1
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9`,
    code: `package main

func FindLengthOfLCIS(nums []int) int {
	if len(nums) == 0 {
		return 0
	}

	maxLen := 1
	currentLen := 1

	for i := 1; i < len(nums); i++ {
		if nums[i] > nums[i-1] {
			// Continuing the increasing sequence
			currentLen++
			if currentLen > maxLen {
				maxLen = currentLen
			}
		} else {
			// Sequence broken, reset counter
			currentLen = 1
		}
	}

	return maxLen
}

func main() {
	println(FindLengthOfLCIS([]int{1, 3, 0, 4, 4, 5}))  // Expected: 3
	println(FindLengthOfLCIS([]int{2, 2, 2, 2, 2}))     // Expected: 1
	println(FindLengthOfLCIS([]int{1, 2, 3, 4, 5}))     // Expected: 5
}`,
    testCode: `package main

import "testing"

func TestFindLengthOfLCIS(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{1, 3, 0, 4, 4, 5},
			want: 2,
		},
		{
			name: "example 2",
			nums: []int{2, 2, 2, 2, 2},
			want: 1,
		},
		{
			name: "fully increasing",
			nums: []int{1, 2, 3, 4, 5},
			want: 5,
		},
		{
			name: "single element",
			nums: []int{1},
			want: 1,
		},
		{
			name: "decreasing",
			nums: []int{5, 4, 3, 2, 1},
			want: 1,
		},
		{
			name: "multiple streaks",
			nums: []int{1, 3, 2, 5, 7, 6},
			want: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindLengthOfLCIS(tt.nums)
			if got != tt.want {
				t.Errorf("FindLengthOfLCIS(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func FindLengthOfLCIS(nums []int) int {
	if len(nums) == 0 {
		return 0
	}

	maxLen := 1
	currentLen := 1

	for i := 1; i < len(nums); i++ {
		if nums[i] > nums[i-1] {
			// Continuing the increasing sequence
			currentLen++
			if currentLen > maxLen {
				maxLen = currentLen
			}
		} else {
			// Sequence broken, reset counter
			currentLen = 1
		}
	}

	return maxLen
}`,
    hints: [
      'Use a single pass through the array tracking the current streak length.',
      'When nums[i] > nums[i-1], increment the current streak length.',
      'When the streak breaks, reset the counter to 1.',
      'Keep track of the maximum streak length seen.',
    ],
    requires: [],
    relatedProblems: ['lc_300_longest_increasing_subsequence'],
  },
  {
    id: 'lc_053_maximum_subarray',
    title: 'Maximum Subarray',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 75,
    acceptanceRate: 47,
    totalAttempts: 11200,
    tags: ['Dynamic Programming', 'Divide & Conquer'],
    description: `Given an integer array \`nums\`, find the contiguous subarray within an array which has the largest sum and return its sum.

A subarray is a contiguous part of an array.

**Example 1:**
\`\`\`
Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
Output: 6
Explanation: [4,-1,2,1] has the largest sum = 6.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [5,4,-1,7,8]
Output: 23
Explanation: [5,4,-1,7,8] has the largest sum = 23.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- -10^4 <= nums[i] <= 10^4`,
    code: `package main

func MaxSubArray(nums []int) int {
	maxSoFar := nums[0]
	maxEndingHere := nums[0]

	for i := 1; i < len(nums); i++ {
		// At each position, decide: extend existing subarray or start new one
		if maxEndingHere < 0 {
			maxEndingHere = nums[i]
		} else {
			maxEndingHere += nums[i]
		}

		// Update global maximum
		if maxEndingHere > maxSoFar {
			maxSoFar = maxEndingHere
		}
	}

	return maxSoFar
}`,
    testCode: `package main

import "testing"

func TestMaxSubArray(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{-2, 1, -3, 4, -1, 2, 1, -5, 4},
			want: 6,
		},
		{
			name: "example 2",
			nums: []int{5, 4, -1, 7, 8},
			want: 23,
		},
		{
			name: "single negative",
			nums: []int{-1},
			want: -1,
		},
		{
			name: "all positive",
			nums: []int{1, 2, 3, 4, 5},
			want: 15,
		},
		{
			name: "all negative",
			nums: []int{-5, -2, -8, -1, -4},
			want: -1,
		},
		{
			name: "mixed values",
			nums: []int{-2, 1},
			want: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxSubArray(tt.nums)
			if got != tt.want {
				t.Errorf("MaxSubArray(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MaxSubArray(nums []int) int {
	maxSoFar := nums[0]
	maxEndingHere := nums[0]

	for i := 1; i < len(nums); i++ {
		// At each position, decide: extend existing subarray or start new one
		if maxEndingHere < 0 {
			maxEndingHere = nums[i]
		} else {
			maxEndingHere += nums[i]
		}

		// Update global maximum
		if maxEndingHere > maxSoFar {
			maxSoFar = maxEndingHere
		}
	}

	return maxSoFar
}`,
    hints: [
      'Use Kadane\'s algorithm: maintain maxEndingHere (best sum ending at current position) and maxSoFar (best overall).',
      'At each position, decide whether to extend the current subarray or start fresh.',
      'If maxEndingHere becomes negative, starting fresh is better than continuing.',
      'Update the global maximum at each step.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_198_house_robber',
    title: 'House Robber',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 76,
    acceptanceRate: 54,
    totalAttempts: 8900,
    tags: ['Dynamic Programming'],
    description: `You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. All houses at this place are arranged in a circle such that the house at both ends of the street are neighbors.

You cannot rob two adjacent houses. Your goal is to determine the maximum amount of money you can rob without alerting the police.

Constraint: houses are in a LINE (not circular).

**Example 1:**
\`\`\`
Input: nums = [1,2,3,1]
Output: 4
Explanation: Rob house 1 (money = 1) and then rob house 3 (money = 3). Total = 1 + 3 = 4.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2,7,9,3,1]
Output: 12
Explanation: Rob house 1 (money = 2), house 3 (money = 9), house 5 (money = 1). Total = 2 + 9 + 1 = 12.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 100
- 0 <= nums[i] <= 400`,
    code: `package main

func Rob(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	if len(nums) == 1 {
		return nums[0]
	}

	// dp[i] = max money when considering houses 0..i
	dp := make([]int, len(nums))
	dp[0] = nums[0]
	dp[1] = max(nums[0], nums[1])

	// For each house, decide: rob it or skip it
	for i := 2; i < len(nums); i++ {
		// Rob current house + best from i-2, or skip current + best from i-1
		dp[i] = max(dp[i-1], dp[i-2]+nums[i])
	}

	return dp[len(nums)-1]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestRob(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{1, 2, 3, 1},
			want: 4,
		},
		{
			name: "example 2",
			nums: []int{2, 7, 9, 3, 1},
			want: 12,
		},
		{
			name: "single house",
			nums: []int{5},
			want: 5,
		},
		{
			name: "two houses",
			nums: []int{2, 1},
			want: 2,
		},
		{
			name: "higher second",
			nums: []int{1, 3},
			want: 3,
		},
		{
			name: "longer sequence",
			nums: []int{5, 3, 4, 11, 2},
			want: 16,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Rob(tt.nums)
			if got != tt.want {
				t.Errorf("Rob(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func Rob(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	if len(nums) == 1 {
		return nums[0]
	}

	// dp[i] = max money when considering houses 0..i
	dp := make([]int, len(nums))
	dp[0] = nums[0]
	dp[1] = max(nums[0], nums[1])

	// For each house, decide: rob it or skip it
	for i := 2; i < len(nums); i++ {
		// Rob current house + best from i-2, or skip current + best from i-1
		dp[i] = max(dp[i-1], dp[i-2]+nums[i])
	}

	return dp[len(nums)-1]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Create a dp array where dp[i] represents the maximum money you can rob from houses 0 to i.',
      'At each house, you have two choices: rob it or skip it.',
      'If you rob house i, you get nums[i] + dp[i-2] (best from two houses back).',
      'If you skip house i, you get dp[i-1] (best from previous house).',
      'dp[i] = max(dp[i-1], dp[i-2] + nums[i]).',
    ],
    requires: [],
    relatedProblems: ['lc_213_house_robber_ii'],
  },
  {
    id: 'lc_213_house_robber_ii',
    title: 'House Robber II',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 77,
    acceptanceRate: 45,
    totalAttempts: 5200,
    tags: ['Dynamic Programming'],
    description: `You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. Houses are arranged in a CIRCLE (first and last house are neighbors).

You cannot rob two adjacent houses. Your goal is to determine the maximum amount of money you can rob without alerting the police.

**Example 1:**
\`\`\`
Input: nums = [1,2,3,1]
Output: 3
Explanation: Rob house 3 (money = 3). Cannot rob house 1 and house 4 (circular).
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2,7,9,3,1]
Output: 11
Explanation: Rob house 1 (money = 2) and house 3 (money = 9). Total = 2 + 9 = 11.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 100
- 0 <= nums[i] <= 1000`,
    code: `package main

func Rob2(nums []int) int {
	if len(nums) == 1 {
		return nums[0]
	}

	// Case 1: Rob houses 0..n-2 (exclude last house)
	case1 := robHelper(nums[:len(nums)-1])

	// Case 2: Rob houses 1..n-1 (exclude first house)
	case2 := robHelper(nums[1:])

	// Return the maximum of both cases
	return max(case1, case2)
}

// Helper function for linear house robber problem
func robHelper(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	if len(nums) == 1 {
		return nums[0]
	}

	dp := make([]int, len(nums))
	dp[0] = nums[0]
	dp[1] = max(nums[0], nums[1])

	for i := 2; i < len(nums); i++ {
		dp[i] = max(dp[i-1], dp[i-2]+nums[i])
	}

	return dp[len(nums)-1]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func main() {
	println(Rob2([]int{1, 2, 3, 1}))       // Expected: 3
	println(Rob2([]int{2, 7, 9, 3, 1}))    // Expected: 11
	println(Rob2([]int{1}))                // Expected: 1
}`,
    testCode: `package main

import "testing"

func TestRob2(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{1, 2, 3, 1},
			want: 4,
		},
		{
			name: "example 2",
			nums: []int{2, 7, 9, 3, 1},
			want: 11,
		},
		{
			name: "single house",
			nums: []int{1},
			want: 1,
		},
		{
			name: "two houses",
			nums: []int{1, 2},
			want: 2,
		},
		{
			name: "three houses",
			nums: []int{1, 2, 1},
			want: 2,
		},
		{
			name: "five houses",
			nums: []int{5, 3, 4, 11, 2},
			want: 16,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Rob2(tt.nums)
			if got != tt.want {
				t.Errorf("Rob2(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func Rob2(nums []int) int {
	if len(nums) == 1 {
		return nums[0]
	}

	// Case 1: Rob houses 0..n-2 (exclude last house)
	case1 := robHelper(nums[:len(nums)-1])

	// Case 2: Rob houses 1..n-1 (exclude first house)
	case2 := robHelper(nums[1:])

	// Return the maximum of both cases
	return max(case1, case2)
}

// Helper function for linear house robber problem
func robHelper(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	if len(nums) == 1 {
		return nums[0]
	}

	dp := make([]int, len(nums))
	dp[0] = nums[0]
	dp[1] = max(nums[0], nums[1])

	for i := 2; i < len(nums); i++ {
		dp[i] = max(dp[i-1], dp[i-2]+nums[i])
	}

	return dp[len(nums)-1]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'The circular constraint means you cannot rob both the first and last houses.',
      'Split into two independent problems: (1) rob houses 0..n-2, (2) rob houses 1..n-1.',
      'Solve both using the linear house robber algorithm.',
      'Return the maximum result from both cases.',
    ],
    requires: ['lc_198_house_robber'],
    relatedProblems: ['lc_198_house_robber'],
  },
  {
    id: 'lc_070_climbing_stairs',
    title: 'Climbing Stairs',
    category: 'Dynamic Programming',
    difficulty: 'easy',
    order: 78,
    acceptanceRate: 62,
    totalAttempts: 12500,
    tags: ['Dynamic Programming', 'Math'],
    description: `You are climbing a staircase. It takes \`n\` steps to reach the top. Each time you can either climb \`1\` or \`2\` steps. In how many distinct ways can you climb to the top?

**Example 1:**
\`\`\`
Input: n = 2
Output: 2
Explanation: 1 step + 1 step, or 2 steps
\`\`\`

**Example 2:**
\`\`\`
Input: n = 3
Output: 3
Explanation: 1+1+1, 1+2, 2+1
\`\`\`

**Constraints:**
- 1 <= n <= 45`,
    code: `package main

func ClimbStairs(n int) int {
	if n == 1 {
		return 1
	}
	if n == 2 {
		return 2
	}

	// dp[i] = number of ways to reach step i
	dp := make([]int, n+1)
	dp[1] = 1 // one way to reach step 1: take 1 step
	dp[2] = 2 // two ways to reach step 2: 1+1 or 2

	// From step i, you can only reach from step i-1 (1 step) or step i-2 (2 steps)
	for i := 3; i <= n; i++ {
		dp[i] = dp[i-1] + dp[i-2]
	}

	return dp[n]
}`,
    testCode: `package main

import "testing"

func TestClimbStairs(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int
	}{
		{
			name: "two steps",
			n:    2,
			want: 2,
		},
		{
			name: "three steps",
			n:    3,
			want: 3,
		},
		{
			name: "four steps",
			n:    4,
			want: 5,
		},
		{
			name: "five steps",
			n:    5,
			want: 8,
		},
		{
			name: "single step",
			n:    1,
			want: 1,
		},
		{
			name: "six steps",
			n:    6,
			want: 13,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ClimbStairs(tt.n)
			if got != tt.want {
				t.Errorf("ClimbStairs(%d) = %d, want %d", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func ClimbStairs(n int) int {
	if n == 1 {
		return 1
	}
	if n == 2 {
		return 2
	}

	// dp[i] = number of ways to reach step i
	dp := make([]int, n+1)
	dp[1] = 1 // one way to reach step 1: take 1 step
	dp[2] = 2 // two ways to reach step 2: 1+1 or 2

	// From step i, you can only reach from step i-1 (1 step) or step i-2 (2 steps)
	for i := 3; i <= n; i++ {
		dp[i] = dp[i-1] + dp[i-2]
	}

	return dp[n]
}`,
    hints: [
      'Recognize this as a combinatorial problem: at each step i, you can only come from step i-1 (took 1 step) or i-2 (took 2 steps).',
      'Use dp[i] = number of ways to reach step i.',
      'Base cases: dp[1] = 1, dp[2] = 2.',
      'Recurrence: dp[i] = dp[i-1] + dp[i-2] (Fibonacci!).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_055_jump_game',
    title: 'Jump Game',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 79,
    acceptanceRate: 41,
    totalAttempts: 7800,
    tags: ['Dynamic Programming', 'Greedy'],
    description: `You are given an integer array \`nums\`. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length from that position.

Determine if you can reach the last index of the array. Return \`true\` if you can reach the last index, or \`false\` otherwise.

**Example 1:**
\`\`\`
Input: nums = [2,3,1,1,4]
Output: true
Explanation: Jump 1 step from index 0 to 1, then 3 steps to the last index.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,1,0,4]
Output: false
Explanation: You will always arrive at index 3, whose maximum jump length is 0.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- 0 <= nums[i] <= 10^5`,
    code: `package main

func CanJump(nums []int) bool {
	// Track the farthest index we can reach
	maxReach := 0

	for i := 0; i < len(nums); i++ {
		// If current index is beyond what we can reach, we're stuck
		if i > maxReach {
			return false
		}

		// Update the farthest index we can reach from position i
		if i+nums[i] > maxReach {
			maxReach = i + nums[i]
		}

		// If we can reach the last index, we're done
		if maxReach >= len(nums)-1 {
			return true
		}
	}

	return false
}`,
    testCode: `package main

import "testing"

func TestCanJump(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want bool
	}{
		{
			name: "example 1",
			nums: []int{2, 3, 1, 1, 4},
			want: true,
		},
		{
			name: "example 2",
			nums: []int{3, 2, 1, 0, 4},
			want: false,
		},
		{
			name: "single element",
			nums: []int{0},
			want: true,
		},
		{
			name: "can jump to end",
			nums: []int{2, 0, 0},
			want: true,
		},
		{
			name: "large jump",
			nums: []int{100, 1, 1, 1, 1},
			want: true,
		},
		{
			name: "blocked by zero",
			nums: []int{0, 1},
			want: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CanJump(tt.nums)
			if got != tt.want {
				t.Errorf("CanJump(%v) = %v, want %v", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func CanJump(nums []int) bool {
	// Track the farthest index we can reach
	maxReach := 0

	for i := 0; i < len(nums); i++ {
		// If current index is beyond what we can reach, we're stuck
		if i > maxReach {
			return false
		}

		// Update the farthest index we can reach from position i
		if i+nums[i] > maxReach {
			maxReach = i + nums[i]
		}

		// If we can reach the last index, we're done
		if maxReach >= len(nums)-1 {
			return true
		}
	}

	return false
}`,
    hints: [
      'Use a greedy approach: track the farthest index you can reach as you traverse.',
      'At each position i, you can jump to any index from i+1 to i+nums[i].',
      'Maintain maxReach = the farthest index reachable so far.',
      'If maxReach >= n-1, you can reach the end. If i > maxReach, you\'re stuck.',
    ],
    requires: [],
    relatedProblems: ['lc_045_jump_game_ii'],
  },
  {
    id: 'lc_045_jump_game_ii',
    title: 'Jump Game II',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 80,
    acceptanceRate: 38,
    totalAttempts: 5100,
    tags: ['Dynamic Programming', 'Greedy'],
    description: `Given an integer array \`nums\` where you are initially positioned at the array's first index. Each element represents your maximum jump length from that position.

Your goal is to reach the last index in the minimum number of jumps. Return the minimum number of jumps to reach nums[n - 1].

**Example 1:**
\`\`\`
Input: nums = [2,3,1,1,4]
Output: 2
Explanation: Jump 1 step from index 0 to 1, then 3 steps to the last index.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2,3,0,6,9]
Output: 2
Explanation: Jump 1 step from index 0 to 1, then 3 steps to index 4.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- 0 <= nums[i] <= 1000`,
    code: `package main

func Jump(nums []int) int {
	if len(nums) <= 1 {
		return 0
	}

	jumps := 0
	currentEnd := 0      // End of range for current jump
	farthest := 0        // Farthest index reachable with next jump

	// No need to jump from last element
	for i := 0; i < len(nums)-1; i++ {
		// Update farthest index we can reach
		if i+nums[i] > farthest {
			farthest = i + nums[i]
		}

		// When we've exhausted current jump range, make a new jump
		if i == currentEnd {
			jumps++
			currentEnd = farthest
		}
	}

	return jumps
}`,
    testCode: `package main

import "testing"

func TestJump(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{2, 3, 1, 1, 4},
			want: 2,
		},
		{
			name: "example 2",
			nums: []int{2, 3, 0, 6, 9},
			want: 2,
		},
		{
			name: "single element",
			nums: []int{1},
			want: 0,
		},
		{
			name: "one step per jump",
			nums: []int{1, 1, 1, 1},
			want: 3,
		},
		{
			name: "large first jump",
			nums: []int{10, 1, 1, 1, 1},
			want: 1,
		},
		{
			name: "mixed jumps",
			nums: []int{2, 1, 1, 1, 1},
			want: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Jump(tt.nums)
			if got != tt.want {
				t.Errorf("Jump(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func Jump(nums []int) int {
	if len(nums) <= 1 {
		return 0
	}

	jumps := 0
	currentEnd := 0      // End of range for current jump
	farthest := 0        // Farthest index reachable with next jump

	// No need to jump from last element
	for i := 0; i < len(nums)-1; i++ {
		// Update farthest index we can reach
		if i+nums[i] > farthest {
			farthest = i + nums[i]
		}

		// When we've exhausted current jump range, make a new jump
		if i == currentEnd {
			jumps++
			currentEnd = farthest
		}
	}

	return jumps
}`,
    hints: [
      'Use a greedy approach with two boundaries: currentEnd and farthest.',
      'currentEnd is the farthest we can reach with the current number of jumps.',
      'farthest is the farthest we can reach with one more jump.',
      'When i reaches currentEnd, we must make another jump, so increment jump count and update currentEnd to farthest.',
    ],
    requires: ['lc_055_jump_game'],
    relatedProblems: ['lc_055_jump_game'],
  },
  {
    id: 'lc_062_unique_paths',
    title: 'Unique Paths',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 81,
    acceptanceRate: 61,
    totalAttempts: 6200,
    tags: ['Dynamic Programming', 'Combinatorics'],
    description: `There is an \`m x n\` grid. A robot is located at the top-left corner of the grid (marked Start). The robot wants to reach the bottom-right corner of the grid (marked Finish).

The robot can only move either down or right at any point in time. How many possible unique paths are there?

**Example 1:**
\`\`\`
Input: m = 3, n = 2
Output: 3
Explanation: From the top-left corner, there are a total of 3 ways to reach the bottom-right corner:
1. Right -> Down
2. Down -> Right
3. Down -> Down (not possible in 3x2 grid, only 2x3)
\`\`\`

**Example 2:**
\`\`\`
Input: m = 3, n = 3
Output: 6
\`\`\`

**Constraints:**
- 1 <= m, n <= 100`,
    code: `package main

func UniquePaths(m int, n int) int {
	// dp[i][j] = number of ways to reach cell (i,j)
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Base case: only one way to reach any cell in first row or column
	for i := 0; i < m; i++ {
		dp[i][0] = 1
	}
	for j := 0; j < n; j++ {
		dp[0][j] = 1
	}

	// Fill the dp table
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			// Can reach (i,j) from (i-1,j) (down) or (i,j-1) (right)
			dp[i][j] = dp[i-1][j] + dp[i][j-1]
		}
	}

	return dp[m-1][n-1]
}`,
    testCode: `package main

import "testing"

func TestUniquePaths(t *testing.T) {
	tests := []struct {
		name string
		m    int
		n    int
		want int
	}{
		{
			name: "3x2 grid",
			m:    3,
			n:    2,
			want: 3,
		},
		{
			name: "3x3 grid",
			m:    3,
			n:    3,
			want: 6,
		},
		{
			name: "single cell",
			m:    1,
			n:    1,
			want: 1,
		},
		{
			name: "single row",
			m:    1,
			n:    3,
			want: 1,
		},
		{
			name: "single column",
			m:    3,
			n:    1,
			want: 1,
		},
		{
			name: "larger grid",
			m:    10,
			n:    10,
			want: 48620,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := UniquePaths(tt.m, tt.n)
			if got != tt.want {
				t.Errorf("UniquePaths(%d, %d) = %d, want %d", tt.m, tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func UniquePaths(m int, n int) int {
	// dp[i][j] = number of ways to reach cell (i,j)
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Base case: only one way to reach any cell in first row or column
	for i := 0; i < m; i++ {
		dp[i][0] = 1
	}
	for j := 0; j < n; j++ {
		dp[0][j] = 1
	}

	// Fill the dp table
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			// Can reach (i,j) from (i-1,j) (down) or (i,j-1) (right)
			dp[i][j] = dp[i-1][j] + dp[i][j-1]
		}
	}

	return dp[m-1][n-1]
}`,
    hints: [
      'Recognize that to reach cell (i,j), you can only come from (i-1,j) or (i,j-1).',
      'Use dp[i][j] to represent the number of ways to reach cell (i,j).',
      'Base cases: first row and first column each have only one way to reach.',
      'Recurrence: dp[i][j] = dp[i-1][j] + dp[i][j-1].',
    ],
    requires: [],
    relatedProblems: ['lc_063_unique_paths_ii'],
  },
  {
    id: 'lc_063_unique_paths_ii',
    title: 'Unique Paths II',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 82,
    acceptanceRate: 39,
    totalAttempts: 4900,
    tags: ['Dynamic Programming'],
    description: `You are given an \`m x n\` integer array \`grid\`. There is a robot located at the top-left corner (grid[0][0]). The robot tries to move to the bottom-right corner (grid[m - 1][n - 1]).

The robot can only move either down or right at any point in time. An obstacle and space will be marked as \`1\` or \`0\` respectively in grid.

A path that the robot takes cannot include any cell that is an obstacle. Return the number of unique paths in the grid with obstacles.

**Example 1:**
\`\`\`
Input: obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]
Output: 2
Explanation: There is one obstacle in the middle of the 3x3 grid above.
There are two ways to reach the bottom-right corner:
1. Right -> Right -> Down -> Down
2. Down -> Down -> Right -> Right
\`\`\`

**Constraints:**
- m == obstacleGrid.length
- n == obstacleGrid[i].length
- 1 <= m, n <= 100
- obstacleGrid[i][j] is 0 or 1`,
    code: `package main

func UniquePathsWithObstacles(obstacleGrid [][]int) int {
	m := len(obstacleGrid)
	n := len(obstacleGrid[0])

	// If start or end is blocked, no paths exist
	if obstacleGrid[0][0] == 1 || obstacleGrid[m-1][n-1] == 1 {
		return 0
	}

	// dp[i][j] = number of ways to reach cell (i,j)
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	dp[0][0] = 1 // Starting position

	// Fill first column
	for i := 1; i < m; i++ {
		if obstacleGrid[i][0] == 0 {
			dp[i][0] = dp[i-1][0]
		}
	}

	// Fill first row
	for j := 1; j < n; j++ {
		if obstacleGrid[0][j] == 0 {
			dp[0][j] = dp[0][j-1]
		}
	}

	// Fill the rest of the dp table
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if obstacleGrid[i][j] == 0 {
				dp[i][j] = dp[i-1][j] + dp[i][j-1]
			}
		}
	}

	return dp[m-1][n-1]
}`,
    testCode: `package main

import "testing"

func TestUniquePathsWithObstacles(t *testing.T) {
	tests := []struct {
		name string
		grid [][]int
		want int
	}{
		{
			name: "3x3 with center obstacle",
			grid: [][]int{{0, 0, 0}, {0, 1, 0}, {0, 0, 0}},
			want: 2,
		},
		{
			name: "2x2 with bottom-left obstacle",
			grid: [][]int{{0, 1}, {0, 0}},
			want: 1,
		},
		{
			name: "single cell",
			grid: [][]int{{0}},
			want: 1,
		},
		{
			name: "obstacle at start",
			grid: [][]int{{1, 0}, {0, 0}},
			want: 0,
		},
		{
			name: "no obstacles",
			grid: [][]int{{0, 0, 0}, {0, 0, 0}, {0, 0, 0}},
			want: 6,
		},
		{
			name: "obstacle at end",
			grid: [][]int{{0, 0}, {0, 1}},
			want: 0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := UniquePathsWithObstacles(tt.grid)
			if got != tt.want {
				t.Errorf("UniquePathsWithObstacles(%v) = %d, want %d", tt.grid, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func UniquePathsWithObstacles(obstacleGrid [][]int) int {
	m := len(obstacleGrid)
	n := len(obstacleGrid[0])

	// If start or end is blocked, no paths exist
	if obstacleGrid[0][0] == 1 || obstacleGrid[m-1][n-1] == 1 {
		return 0
	}

	// dp[i][j] = number of ways to reach cell (i,j)
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	dp[0][0] = 1 // Starting position

	// Fill first column
	for i := 1; i < m; i++ {
		if obstacleGrid[i][0] == 0 {
			dp[i][0] = dp[i-1][0]
		}
	}

	// Fill first row
	for j := 1; j < n; j++ {
		if obstacleGrid[0][j] == 0 {
			dp[0][j] = dp[0][j-1]
		}
	}

	// Fill the rest of the dp table
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if obstacleGrid[i][j] == 0 {
				dp[i][j] = dp[i-1][j] + dp[i][j-1]
			}
		}
	}

	return dp[m-1][n-1]
}`,
    hints: [
      'Similar to Unique Paths, but check for obstacles (value = 1).',
      'If a cell is an obstacle, the number of ways to reach it is 0.',
      'Check if start or end is blocked as a special case.',
      'For non-obstacle cells: dp[i][j] = dp[i-1][j] + dp[i][j-1].',
    ],
    requires: ['lc_062_unique_paths'],
    relatedProblems: ['lc_062_unique_paths'],
  },
  {
    id: 'lc_064_minimum_path_sum',
    title: 'Minimum Path Sum',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 83,
    acceptanceRate: 58,
    totalAttempts: 5600,
    tags: ['Dynamic Programming'],
    description: `Given an \`m x n\` \`grid\` filled with non-negative numbers, find a path from top-left to bottom-right, which minimizes the sum of all numbers along its path.

You can only move either down or right at any point in time.

**Example 1:**
\`\`\`
Input: grid = [[1,3,1],[1,5,1],[4,2,1]]
Output: 7
Explanation: Because the path 1 → 3 → 1 → 1 → 1 sums to 7.
\`\`\`

**Example 2:**
\`\`\`
Input: grid = [[1,2,3],[4,5,6]]
Output: 12
Explanation: Because the path 1 → 2 → 3 → 6 sums to 12.
\`\`\`

**Constraints:**
- m == grid.length
- n == grid[i].length
- 1 <= m, n <= 200
- 0 <= grid[i][j] <= 200`,
    code: `package main

func MinPathSum(grid [][]int) int {
	m := len(grid)
	n := len(grid[0])

	// dp[i][j] = minimum sum to reach cell (i,j)
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Base case
	dp[0][0] = grid[0][0]

	// Fill first column (can only come from above)
	for i := 1; i < m; i++ {
		dp[i][0] = dp[i-1][0] + grid[i][0]
	}

	// Fill first row (can only come from left)
	for j := 1; j < n; j++ {
		dp[0][j] = dp[0][j-1] + grid[0][j]
	}

	// Fill the rest
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			// Come from either above or left, choose the minimum path
			dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])
		}
	}

	return dp[m-1][n-1]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func main() {
	grid1 := [][]int{{1, 3, 1}, {1, 5, 1}, {4, 2, 1}}
	println(MinPathSum(grid1))  // Expected: 7

	grid2 := [][]int{{1, 2, 3}, {4, 5, 6}}
	println(MinPathSum(grid2))  // Expected: 12

	grid3 := [][]int{{1}}
	println(MinPathSum(grid3))  // Expected: 1
}`,
    testCode: `package main

import "testing"

func TestMinPathSum(t *testing.T) {
	tests := []struct {
		name string
		grid [][]int
		want int
	}{
		{
			name: "3x3 grid",
			grid: [][]int{{1, 3, 1}, {1, 5, 1}, {4, 2, 1}},
			want: 7,
		},
		{
			name: "2x3 grid",
			grid: [][]int{{1, 2, 3}, {4, 5, 6}},
			want: 12,
		},
		{
			name: "single cell",
			grid: [][]int{{1}},
			want: 1,
		},
		{
			name: "single row",
			grid: [][]int{{1, 2, 3}},
			want: 6,
		},
		{
			name: "single column",
			grid: [][]int{{1}, {2}, {3}},
			want: 6,
		},
		{
			name: "larger grid",
			grid: [][]int{{1, 2, 4}, {3, 5, 6}, {7, 8, 9}},
			want: 22,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinPathSum(tt.grid)
			if got != tt.want {
				t.Errorf("MinPathSum(%v) = %d, want %d", tt.grid, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MinPathSum(grid [][]int) int {
	m := len(grid)
	n := len(grid[0])

	// dp[i][j] = minimum sum to reach cell (i,j)
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Base case
	dp[0][0] = grid[0][0]

	// Fill first column (can only come from above)
	for i := 1; i < m; i++ {
		dp[i][0] = dp[i-1][0] + grid[i][0]
	}

	// Fill first row (can only come from left)
	for j := 1; j < n; j++ {
		dp[0][j] = dp[0][j-1] + grid[0][j]
	}

	// Fill the rest
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			// Come from either above or left, choose the minimum path
			dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])
		}
	}

	return dp[m-1][n-1]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'To reach (i,j), you can come from (i-1,j) (down) or (i,j-1) (right).',
      'dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1]).',
      'First row and column are special cases (only one path possible).',
      'Fill the DP table row by row, left to right.',
    ],
    requires: [],
    relatedProblems: ['lc_062_unique_paths'],
  },
  {
    id: 'lc_115_distinct_subsequences',
    title: 'Distinct Subsequences',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 84,
    acceptanceRate: 47,
    totalAttempts: 3800,
    tags: ['Dynamic Programming', 'String'],
    description: `Given two strings \`s\` and \`t\`, return the number of distinct subsequences of \`s\` which equals \`t\`.

A subsequence of a string is a new string which is formed from the original string by deleting some (not necessarily consecutive) characters without disturbing the relative positions of the remaining characters.

**Example 1:**
\`\`\`
Input: s = "rabbbit", t = "rabbit"
Output: 3
Explanation: There are 3 ways you can generate "rabbit" from s = "rabbbit":
- "rabbbit"
- "rabbbit"
- "rabbbit"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "babgbag", t = "bag"
Output: 5
Explanation: There are 5 ways you can generate "bag" from s = "babgbag":
- "babgbag"
- "babgbag"
- "babgbag"
- "babgbag"
- "babgbag"
\`\`\`

**Constraints:**
- 0 <= s.length, t.length <= 1000
- s and t consist of English lowercase letters`,
    code: `package main

func NumDistinct(s string, t string) int {
	m := len(s)
	n := len(t)

	// dp[i][j] = number of ways to form t[0..j-1] from s[0..i-1]
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	// Base case: empty target can be formed from any source in one way (delete all)
	for i := 0; i <= m; i++ {
		dp[i][0] = 1
	}

	// Fill the dp table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			// Always have the option to skip s[i-1]
			dp[i][j] = dp[i-1][j]

			// If characters match, can also use s[i-1] to match t[j-1]
			if s[i-1] == t[j-1] {
				dp[i][j] += dp[i-1][j-1]
			}
		}
	}

	return dp[m][n]
}`,
    testCode: `package main

import "testing"

func TestNumDistinct(t *testing.T) {
	tests := []struct {
		name string
		s    string
		t    string
		want int
	}{
		{
			name: "example 1",
			s:    "rabbbit",
			t:    "rabbit",
			want: 3,
		},
		{
			name: "example 2",
			s:    "babgbag",
			t:    "bag",
			want: 5,
		},
		{
			name: "exact match",
			s:    "a",
			t:    "a",
			want: 1,
		},
		{
			name: "no match",
			s:    "a",
			t:    "b",
			want: 0,
		},
		{
			name: "empty target",
			s:    "abc",
			t:    "",
			want: 1,
		},
		{
			name: "empty source",
			s:    "",
			t:    "a",
			want: 0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := NumDistinct(tt.s, tt.t)
			if got != tt.want {
				t.Errorf("NumDistinct(%q, %q) = %d, want %d", tt.s, tt.t, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func NumDistinct(s string, t string) int {
	m := len(s)
	n := len(t)

	// dp[i][j] = number of ways to form t[0..j-1] from s[0..i-1]
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	// Base case: empty target can be formed from any source in one way (delete all)
	for i := 0; i <= m; i++ {
		dp[i][0] = 1
	}

	// Fill the dp table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			// Always have the option to skip s[i-1]
			dp[i][j] = dp[i-1][j]

			// If characters match, can also use s[i-1] to match t[j-1]
			if s[i-1] == t[j-1] {
				dp[i][j] += dp[i-1][j-1]
			}
		}
	}

	return dp[m][n]
}`,
    hints: [
      'Use dp[i][j] to represent the number of ways to form t[0..j-1] as a subsequence of s[0..i-1].',
      'Base case: empty string t can always be formed in exactly one way (by using no characters).',
      'For each character s[i-1], you can either skip it (dp[i-1][j]) or use it if it matches t[j-1] (add dp[i-1][j-1]).',
      'dp[i][j] = dp[i-1][j] + (s[i-1] == t[j-1] ? dp[i-1][j-1] : 0).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_139_word_break',
    title: 'Word Break',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 85,
    acceptanceRate: 43,
    totalAttempts: 7600,
    tags: ['Dynamic Programming', 'Breadth-First Search'],
    description: `Given a string \`s\` and a dictionary of strings \`wordDict\`, return \`true\` if \`s\` can be segmented into a space-separated sequence of dictionary words.

Note that the same word in the dictionary may be reused multiple times in the segmentation.

**Example 1:**
\`\`\`
Input: s = "leetcode", wordDict = ["leet","code"]
Output: true
Explanation: Return true because "leetcode" can be segmented as "leet code".
\`\`\`

**Example 2:**
\`\`\`
Input: s = "applepenapple", wordDict = ["apple","pen"]
Output: true
Explanation: Return true because "applepenapple" can be segmented as "apple pen apple".
\`\`\`

**Example 3:**
\`\`\`
Input: s = "catsandsandboxdog", wordDict = ["cat","cats","and","sand","dog"]
Output: false
\`\`\`

**Constraints:**
- 1 <= s.length <= 300
- 1 <= wordDict.length <= 1000
- 1 <= wordDict[i].length <= 20
- s and wordDict[i] consist of only lowercase English letters
- All the strings of wordDict are unique`,
    code: `package main

func WordBreak(s string, wordDict []string) bool {
	// Create a set for O(1) lookup
	wordSet := make(map[string]bool)
	for _, word := range wordDict {
		wordSet[word] = true
	}

	// dp[i] = true if s[0..i-1] can be segmented
	dp := make([]bool, len(s)+1)
	dp[0] = true // Empty string is always valid

	// For each position in the string
	for i := 1; i <= len(s); i++ {
		// Check all possible words ending at position i
		for j := 0; j < i; j++ {
			// If s[0..j-1] can be segmented and s[j..i-1] is a word
			if dp[j] && wordSet[s[j:i]] {
				dp[i] = true
				break
			}
		}
	}

	return dp[len(s)]
}`,
    testCode: `package main

import "testing"

func TestWordBreak(t *testing.T) {
	tests := []struct {
		name     string
		s        string
		wordDict []string
		want     bool
	}{
		{
			name:     "example 1",
			s:        "leetcode",
			wordDict: []string{"leet", "code"},
			want:     true,
		},
		{
			name:     "example 2",
			s:        "applepenapple",
			wordDict: []string{"apple", "pen"},
			want:     true,
		},
		{
			name:     "example 3",
			s:        "catsandsandboxdog",
			wordDict: []string{"cat", "cats", "and", "sand", "dog"},
			want:     false,
		},
		{
			name:     "no match",
			s:        "a",
			wordDict: []string{"b"},
			want:     false,
		},
		{
			name:     "single word",
			s:        "cat",
			wordDict: []string{"cat"},
			want:     true,
		},
		{
			name:     "reuse word",
			s:        "aaaa",
			wordDict: []string{"a", "aa"},
			want:     true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := WordBreak(tt.s, tt.wordDict)
			if got != tt.want {
				t.Errorf("WordBreak(%q, %v) = %v, want %v", tt.s, tt.wordDict, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func WordBreak(s string, wordDict []string) bool {
	// Create a set for O(1) lookup
	wordSet := make(map[string]bool)
	for _, word := range wordDict {
		wordSet[word] = true
	}

	// dp[i] = true if s[0..i-1] can be segmented
	dp := make([]bool, len(s)+1)
	dp[0] = true // Empty string is always valid

	// For each position in the string
	for i := 1; i <= len(s); i++ {
		// Check all possible words ending at position i
		for j := 0; j < i; j++ {
			// If s[0..j-1] can be segmented and s[j..i-1] is a word
			if dp[j] && wordSet[s[j:i]] {
				dp[i] = true
				break
			}
		}
	}

	return dp[len(s)]
}`,
    hints: [
      'Create a set from wordDict for O(1) word lookup.',
      'Use dp[i] to indicate whether s[0..i-1] can be segmented into dictionary words.',
      'dp[0] = true (empty string is always valid).',
      'For each position i, check all possible last words: if s[0..j-1] is valid and s[j..i-1] is in the dictionary, then s[0..i-1] is valid.',
      'Recurrence: dp[i] = true if there exists j such that dp[j] && s[j:i] in wordDict.',
    ],
    requires: [],
    relatedProblems: [],
  },
]
