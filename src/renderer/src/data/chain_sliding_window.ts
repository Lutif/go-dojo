import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 3 concept chain: Sliding Window.
//
// Every step introduces exactly one new idea and lists the earlier steps it
// builds on. Order in `steps` is the order the learner sees. Validate with
// `bun scripts/check-chains.ts --chain src/renderer/src/data/chain_sliding_window.ts`

export const SLIDING_WINDOW_CHAIN: ConceptChain = {
  stageId: 'sliding-window',
  steps: [
    {
      id: 'sw_01_max_sum_fixed_window',
      concept: 'Slide a fixed-size window by one step at a time: add the incoming element and drop the outgoing one.',
      requires: [],
    },
    {
      id: 'lc_1456_max_vowels_substring',
      concept: 'Fixed-size window with a count — increment when the new element satisfies the condition, decrement when the old one leaves.',
      requires: ['sw_01_max_sum_fixed_window'],
    },
    {
      id: 'lc_485_max_consecutive_ones',
      concept: 'A single-pass scan that resets its counter whenever it meets a "bad" element.',
      requires: ['sw_01_max_sum_fixed_window'],
    },
    {
      id: 'lc_209_minimum_size_subarray_sum',
      concept: 'Variable window: expand the right edge until the goal is met, then shrink the left edge as far as possible.',
      requires: ['sw_01_max_sum_fixed_window'],
    },
    {
      id: 'lc_1004_max_consecutive_ones_iii',
      concept: 'Variable window that tolerates up to k violations: shrink only when you have used more than k flips.',
      requires: ['lc_485_max_consecutive_ones', 'lc_209_minimum_size_subarray_sum'],
    },
    {
      id: 'lc_1493_longest_subarray_remove_one',
      concept: 'Special case of k = 1 flip; the answer shrinks by one because the removed element does not count.',
      requires: ['lc_1004_max_consecutive_ones_iii'],
    },
    {
      id: 'lc_003_longest_substring_without_repeating',
      concept: 'Variable window backed by a frequency map: shrink the left edge until the duplicate character is gone.',
      requires: ['lc_209_minimum_size_subarray_sum'],
    },
    {
      id: 'lc_159_longest_substring_two_distinct',
      concept: 'Generalise to at most k distinct characters: shrink until the map has at most k entries again.',
      requires: ['lc_003_longest_substring_without_repeating'],
    },
    {
      id: 'lc_424_longest_repeating_char_replacement',
      concept: 'Track the most-frequent character in the window; replacements needed = window size minus that count.',
      requires: ['lc_1004_max_consecutive_ones_iii', 'lc_003_longest_substring_without_repeating'],
    },
    {
      id: 'sw_02_permutation_check',
      concept: 'A [26]int count array lets you compare two sets of characters in O(1) after O(n) counting.',
      requires: ['sw_01_max_sum_fixed_window'],
    },
    {
      id: 'lc_567_permutation_in_string',
      concept: 'Slide a fixed-size window and update the count array incrementally; the window is a match when the two arrays are equal.',
      requires: ['sw_02_permutation_check', 'lc_1456_max_vowels_substring'],
    },
    {
      id: 'lc_438_find_all_anagrams',
      concept: 'Collect the starting index of every matching window instead of returning on the first hit.',
      requires: ['lc_567_permutation_in_string'],
    },
    {
      id: 'lc_076_minimum_window_substring',
      concept: 'Variable window that expands until all target characters are covered, then shrinks to minimise length; a "satisfied" counter avoids scanning the whole map on every step.',
      requires: ['lc_567_permutation_in_string', 'lc_159_longest_substring_two_distinct'],
    },
    {
      id: 'sw_03_sliding_window_minimum',
      concept: 'A monotonic deque whose back is discarded when it is not smaller than the new element; the front is always the window minimum.',
      requires: ['sw_01_max_sum_fixed_window'],
    },
    {
      id: 'lc_239_sliding_window_maximum',
      concept: 'Flip the deque from monotonic-increasing to monotonic-decreasing to track the window maximum instead of the minimum.',
      requires: ['sw_03_sliding_window_minimum', 'lc_1004_max_consecutive_ones_iii'],
    },
  ],
}

type Draft = Omit<Problem, 'category' | 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ── 1 ─────────────────────────────────────────────────────────────────────
  {
    id: 'sw_01_max_sum_fixed_window',
    title: 'Maximum Sum of k Consecutive Elements',
    difficulty: 'easy',
    tags: ['Array', 'Sliding Window'],
    description: `Given a slice of integers \`nums\` and a positive integer \`k\`, return the maximum sum of any contiguous subslice of exactly \`k\` elements. If \`len(nums) < k\`, return 0.

**Example 1:**
\`\`\`
Input: nums = [2, 1, 5, 1, 3, 2], k = 3
Output: 9
Explanation: subslice [5, 1, 3] has sum 9
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2, 3, 4, 1, 5], k = 2
Output: 7
Explanation: subslice [3, 4] has sum 7
\`\`\`

**Constraints:**
- 1 <= k <= 10^5
- -10^4 <= nums[i] <= 10^4
- Solve in O(n) time`,
    code: `package main

// MaxSumFixed returns the largest sum of any k consecutive elements in nums.
// Returns 0 when len(nums) < k.
func MaxSumFixed(nums []int, k int) int {
	// TODO: compute the first window's sum, then slide one step at a time
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMaxSumFixed(t *testing.T) {
	tests := []struct {
		nums []int
		k    int
		want int
	}{
		{[]int{2, 1, 5, 1, 3, 2}, 3, 9},
		{[]int{2, 3, 4, 1, 5}, 2, 7},
		{[]int{1, 2, 3, 4, 5}, 2, 9},
		{[]int{-1, -2, -3, -4}, 2, -3},
		{[]int{5}, 1, 5},
		{[]int{1, 1, 1, 1, 1}, 1, 1},
		{[]int{3, 3, 3}, 3, 9},
		{[]int{1, 2}, 3, 0},
	}
	for _, tt := range tests {
		if got := MaxSumFixed(tt.nums, tt.k); got != tt.want {
			t.Errorf("MaxSumFixed(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaxSumFixed returns the largest sum of any k consecutive elements in nums.
// Returns 0 when len(nums) < k.
// Time O(n), space O(1).
func MaxSumFixed(nums []int, k int) int {
	if len(nums) < k {
		return 0
	}
	sum := 0
	for i := 0; i < k; i++ {
		sum += nums[i]
	}
	best := sum
	for i := k; i < len(nums); i++ {
		sum += nums[i] - nums[i-k]
		if sum > best {
			best = sum
		}
	}
	return best
}
`,
    hints: [
      'Compute the sum of the first k elements by hand, then enter the loop.',
      'At each step i, the outgoing element is nums[i-k] and the incoming element is nums[i]; update the sum in O(1) instead of re-summing.',
      'Track a best variable and update it whenever the new sum exceeds it.',
    ],
  },

  // ── 2 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_1456_max_vowels_substring',
    title: 'Maximum Number of Vowels in a Substring of Given Length',
    difficulty: 'easy',
    tags: ['String', 'Sliding Window'],
    description: `Given a string \`s\` and an integer \`k\`, return the maximum number of vowel characters in any substring of \`s\` with length exactly \`k\`. Vowels are \`a\`, \`e\`, \`i\`, \`o\`, \`u\`.

**Example 1:**
\`\`\`
Input: s = "abciiidef", k = 3
Output: 3
Explanation: substring "iii" contains 3 vowels
\`\`\`

**Example 2:**
\`\`\`
Input: s = "leetcode", k = 3
Output: 2
Explanation: "lee" and "eet" and "ode" each have 2 vowels
\`\`\`

**Constraints:**
- 1 <= k <= len(s) <= 10^5
- s contains only lowercase English letters`,
    code: `package main

// MaxVowels returns the maximum number of vowels in any substring of length k.
func MaxVowels(s string, k int) int {
	// TODO: use the fixed-window technique from Maximum Sum of k Consecutive Elements
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMaxVowels(t *testing.T) {
	tests := []struct {
		s    string
		k    int
		want int
	}{
		{"abciiidef", 3, 3},
		{"leetcode", 3, 2},
		{"aeiou", 2, 2},
		{"rhythms", 4, 0},
		{"a", 1, 1},
		{"hello", 1, 1},
		{"hello", 2, 1},
		{"aabbcc", 2, 2},
	}
	for _, tt := range tests {
		if got := MaxVowels(tt.s, tt.k); got != tt.want {
			t.Errorf("MaxVowels(%q, %d) = %d, want %d", tt.s, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaxVowels returns the maximum number of vowels in any substring of length k.
// Time O(n), space O(1).
func MaxVowels(s string, k int) int {
	isVowel := func(c byte) bool {
		return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'
	}
	count := 0
	for i := 0; i < k; i++ {
		if isVowel(s[i]) {
			count++
		}
	}
	best := count
	for i := k; i < len(s); i++ {
		if isVowel(s[i]) {
			count++
		}
		if isVowel(s[i-k]) {
			count--
		}
		if count > best {
			best = count
		}
	}
	return best
}
`,
    hints: [
      'Same fixed-window pattern as Maximum Sum of k Consecutive Elements — just replace "add the number" with "add 1 if the character is a vowel".',
      'Build a small helper isVowel(c byte) bool to keep the loop clean.',
      'When the window slides, the character leaving is s[i-k]; decrement the count if it was a vowel.',
    ],
  },

  // ── 3 ──────────────────────────────────────────────────────────────────── //
  {
    id: 'lc_485_max_consecutive_ones',
    title: 'Max Consecutive Ones',
    difficulty: 'easy',
    tags: ['Array', 'Sliding Window'],
    description: `Given a binary array \`nums\` (containing only 0s and 1s), return the maximum number of consecutive 1s.

**Example 1:**
\`\`\`
Input: nums = [1, 1, 0, 1, 1, 1]
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1, 0, 1, 1, 0, 1]
Output: 2
\`\`\`

**Constraints:**
- 0 <= len(nums) <= 10^5
- nums[i] is either 0 or 1`,
    code: `package main

// FindMaxConsecutiveOnes returns the length of the longest run of 1s.
func FindMaxConsecutiveOnes(nums []int) int {
	// TODO: scan left to right, reset your counter whenever you see a 0
	return 0
}
`,
    testCode: `package main

import "testing"

func TestFindMaxConsecutiveOnes(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{1, 1, 0, 1, 1, 1}, 3},
		{[]int{1, 0, 1, 1, 0, 1}, 2},
		{[]int{0, 0, 0}, 0},
		{[]int{1, 1, 1}, 3},
		{[]int{1}, 1},
		{[]int{0}, 0},
		{[]int{}, 0},
		{[]int{0, 1, 0, 1, 0}, 1},
	}
	for _, tt := range tests {
		if got := FindMaxConsecutiveOnes(tt.nums); got != tt.want {
			t.Errorf("FindMaxConsecutiveOnes(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// FindMaxConsecutiveOnes returns the length of the longest run of 1s.
// Time O(n), space O(1).
func FindMaxConsecutiveOnes(nums []int) int {
	best, cur := 0, 0
	for _, v := range nums {
		if v == 1 {
			cur++
		} else {
			cur = 0
		}
		if cur > best {
			best = cur
		}
	}
	return best
}
`,
    hints: [
      'Keep two integers: cur is the current run length, best is the longest seen so far.',
      'When you see a 1, increment cur; when you see a 0, reset cur to 0.',
      'Update best after every element, not only when you reset.',
    ],
  },

  // ── 4 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_209_minimum_size_subarray_sum',
    title: 'Minimum Size Subarray Sum',
    difficulty: 'medium',
    tags: ['Array', 'Sliding Window'],
    description: `Given an array of positive integers \`nums\` and a positive integer \`target\`, return the length of the shortest contiguous subarray whose sum is at least \`target\`. Return 0 if no such subarray exists.

**Example 1:**
\`\`\`
Input: target = 7, nums = [2, 3, 1, 2, 4, 3]
Output: 2
Explanation: [4, 3] sums to 7 and has length 2
\`\`\`

**Example 2:**
\`\`\`
Input: target = 4, nums = [1, 4, 4]
Output: 1
\`\`\`

**Constraints:**
- 1 <= target <= 10^9
- 1 <= nums[i] <= 10^4
- Solve in O(n) time`,
    code: `package main

// MinSubarrayLen returns the length of the shortest subarray with sum >= target,
// or 0 if none exists.
func MinSubarrayLen(target int, nums []int) int {
	// TODO: grow the right edge until the sum meets target,
	// then shrink the left as far as possible, then repeat
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMinSubarrayLen(t *testing.T) {
	tests := []struct {
		target int
		nums   []int
		want   int
	}{
		{7, []int{2, 3, 1, 2, 4, 3}, 2},
		{4, []int{1, 4, 4}, 1},
		{11, []int{1, 1, 1, 1, 1, 1, 1, 1}, 0},
		{15, []int{1, 2, 3, 4, 5}, 5},
		{1, []int{1}, 1},
		{100, []int{1, 2, 3, 4, 5}, 0},
		{5, []int{2, 3, 1, 1, 1, 1}, 2},
		{7, []int{7}, 1},
	}
	for _, tt := range tests {
		if got := MinSubarrayLen(tt.target, tt.nums); got != tt.want {
			t.Errorf("MinSubarrayLen(%d, %v) = %d, want %d", tt.target, tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MinSubarrayLen returns the length of the shortest subarray with sum >= target,
// or 0 if none exists.
// Time O(n), space O(1) — each element enters and leaves the window at most once.
func MinSubarrayLen(target int, nums []int) int {
	left, sum := 0, 0
	best := len(nums) + 1
	for right := 0; right < len(nums); right++ {
		sum += nums[right]
		for sum >= target {
			if right-left+1 < best {
				best = right - left + 1
			}
			sum -= nums[left]
			left++
		}
	}
	if best == len(nums)+1 {
		return 0
	}
	return best
}
`,
    hints: [
      'Unlike the fixed window, let right grow freely; only move left when the window already satisfies the goal.',
      'The inner loop shrinks the window as long as sum >= target — record the length before each shrink.',
      'If best was never updated (still len(nums)+1), no valid subarray exists; return 0.',
    ],
  },

  // ── 5 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_1004_max_consecutive_ones_iii',
    title: 'Max Consecutive Ones III',
    difficulty: 'medium',
    tags: ['Array', 'Sliding Window'],
    description: `Given a binary array \`nums\` and an integer \`k\`, return the length of the longest contiguous subarray that contains at most \`k\` zeros (you may flip those zeros to ones).

**Example 1:**
\`\`\`
Input: nums = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k = 2
Output: 6
Explanation: flip indices 3 and 4; window [1,1,0,0,1,1,1,1] becomes six 1s
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1], k = 3
Output: 10
\`\`\`

**Constraints:**
- 0 <= k <= len(nums) <= 10^5
- nums[i] is 0 or 1`,
    code: `package main

// LongestOnes returns the length of the longest subarray with at most k zeros.
func LongestOnes(nums []int, k int) int {
	// TODO: same variable-window idea as Minimum Size Subarray Sum:
	// expand right freely, shrink left only when zeros > k
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLongestOnes(t *testing.T) {
	tests := []struct {
		nums []int
		k    int
		want int
	}{
		{[]int{1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0}, 2, 6},
		{[]int{0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1}, 3, 10},
		{[]int{1, 1, 1}, 0, 3},
		{[]int{0, 0, 0}, 0, 0},
		{[]int{0}, 1, 1},
		{[]int{1}, 0, 1},
		{[]int{0, 0, 0}, 3, 3},
		{[]int{1, 0, 1, 0, 1}, 1, 3},
	}
	for _, tt := range tests {
		if got := LongestOnes(tt.nums, tt.k); got != tt.want {
			t.Errorf("LongestOnes(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LongestOnes returns the length of the longest subarray with at most k zeros.
// Time O(n), space O(1).
func LongestOnes(nums []int, k int) int {
	left, zeros, best := 0, 0, 0
	for right := 0; right < len(nums); right++ {
		if nums[right] == 0 {
			zeros++
		}
		// Window invalid: too many zeros — shrink from the left.
		for zeros > k {
			if nums[left] == 0 {
				zeros--
			}
			left++
		}
		if right-left+1 > best {
			best = right - left + 1
		}
	}
	return best
}
`,
    hints: [
      'This extends Max Consecutive Ones: instead of a hard reset on 0, count zeros and only shrink when that count exceeds k.',
      'The shrink loop mirrors Minimum Size Subarray Sum: move left until the window is valid again (zeros <= k).',
      'Record the window length after every expand step, not only after shrinking.',
    ],
  },

  // ── 6 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_1493_longest_subarray_remove_one',
    title: 'Longest Subarray of 1s After Removing One Element',
    difficulty: 'medium',
    tags: ['Array', 'Sliding Window'],
    description: `Given a binary array \`nums\`, you must delete exactly one element from it. Return the length of the longest subarray of 1s in the resulting array.

**Example 1:**
\`\`\`
Input: nums = [1, 1, 1, 0, 1]
Output: 4
Explanation: delete the 0 at index 3; the remaining array has four consecutive 1s
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0, 1, 1, 1, 0, 1, 1, 0, 1]
Output: 5
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^5
- nums[i] is 0 or 1`,
    code: `package main

// LongestSubarray returns the length of the longest subarray of 1s
// after deleting exactly one element.
func LongestSubarray(nums []int) int {
	// TODO: use the k=1 case of Max Consecutive Ones III, then subtract 1
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLongestSubarray(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{1, 1, 1, 0, 1}, 4},
		{[]int{0, 1, 1, 1, 0, 1, 1, 0, 1}, 5},
		{[]int{1, 1, 1}, 2},
		{[]int{0, 0, 0, 0}, 0},
		{[]int{1}, 0},
		{[]int{1, 0, 1}, 2},
		{[]int{0, 1}, 1},
		{[]int{1, 1, 0, 1, 1, 1, 0, 1}, 5},
	}
	for _, tt := range tests {
		if got := LongestSubarray(tt.nums); got != tt.want {
			t.Errorf("LongestSubarray(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LongestSubarray returns the length of the longest subarray of 1s
// after deleting exactly one element.
// This is Max Consecutive Ones III with k=1, minus 1 for the deleted element.
// Time O(n), space O(1).
func LongestSubarray(nums []int) int {
	left, zeros, best := 0, 0, 0
	for right := 0; right < len(nums); right++ {
		if nums[right] == 0 {
			zeros++
		}
		for zeros > 1 {
			if nums[left] == 0 {
				zeros--
			}
			left++
		}
		// Window size right-left+1 always loses one element to deletion,
		// so the kept length is right-left.
		if right-left > best {
			best = right - left
		}
	}
	return best
}
`,
    hints: [
      'Reuse the Max Consecutive Ones III solution with k = 1; the only twist is that one element must always be removed.',
      'Even if the window has no zeros you still delete one element (a 1), so the kept count is window size minus 1 = right - left.',
      'Edge case: a single-element array must delete that element, leaving an empty result with length 0.',
    ],
  },

  // ── 7 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_003_longest_substring_without_repeating',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'medium',
    tags: ['String', 'Sliding Window', 'Hash Map'],
    description: `Given a string \`s\`, return the length of the longest substring that contains no repeated characters.

**Example 1:**
\`\`\`
Input: s = "abcabcbb"
Output: 3
Explanation: "abc" has length 3
\`\`\`

**Example 2:**
\`\`\`
Input: s = "pwwkew"
Output: 3
Explanation: "wke" has length 3
\`\`\`

**Constraints:**
- 0 <= len(s) <= 5 × 10^4
- s contains English letters, digits, symbols and spaces`,
    code: `package main

// LengthOfLongestSubstring returns the length of the longest substring
// with all distinct characters.
func LengthOfLongestSubstring(s string) int {
	// TODO: variable window — when the new character already appears in the
	// window, shrink the left until it is gone
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLengthOfLongestSubstring(t *testing.T) {
	tests := []struct {
		s    string
		want int
	}{
		{"abcabcbb", 3},
		{"bbbbb", 1},
		{"pwwkew", 3},
		{"", 0},
		{"a", 1},
		{"au", 2},
		{"dvdf", 3},
		{" ", 1},
		{"aab", 2},
	}
	for _, tt := range tests {
		if got := LengthOfLongestSubstring(tt.s); got != tt.want {
			t.Errorf("LengthOfLongestSubstring(%q) = %d, want %d", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LengthOfLongestSubstring returns the length of the longest substring
// with all distinct characters.
// Time O(n), space O(1) — the alphabet is bounded.
func LengthOfLongestSubstring(s string) int {
	var freq [128]int
	left, best := 0, 0
	for right := 0; right < len(s); right++ {
		freq[s[right]]++
		// Shrink until the duplicate is gone.
		for freq[s[right]] > 1 {
			freq[s[left]]--
			left++
		}
		if right-left+1 > best {
			best = right - left + 1
		}
	}
	return best
}
`,
    hints: [
      'Use an integer array of size 128 (ASCII) as a frequency map; it is faster than a hash map for bounded alphabets.',
      'When you add s[right] and its count exceeds 1, keep shrinking the left until s[right] appears only once.',
      'The window is always valid after the inner loop, so update best immediately.',
    ],
  },

  // ── 8 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_159_longest_substring_two_distinct',
    title: 'Longest Substring with At Most Two Distinct Characters',
    difficulty: 'medium',
    tags: ['String', 'Sliding Window', 'Hash Map'],
    description: `Given a string \`s\`, return the length of the longest substring that contains at most two distinct characters.

**Example 1:**
\`\`\`
Input: s = "eceba"
Output: 3
Explanation: "ece" has two distinct characters and length 3
\`\`\`

**Example 2:**
\`\`\`
Input: s = "ccaabbb"
Output: 5
Explanation: "aabbb" has two distinct characters and length 5
\`\`\`

**Constraints:**
- 0 <= len(s) <= 5 × 10^4
- s contains only English letters`,
    code: `package main

// LengthOfLongestSubstringTwoDistinct returns the length of the longest
// substring with at most two distinct characters.
func LengthOfLongestSubstringTwoDistinct(s string) int {
	// TODO: same pattern as Longest Substring Without Repeating Characters,
	// but shrink when len(map) > 2 instead of when any char repeats
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLengthOfLongestSubstringTwoDistinct(t *testing.T) {
	tests := []struct {
		s    string
		want int
	}{
		{"eceba", 3},
		{"ccaabbb", 5},
		{"aa", 2},
		{"abc", 2},
		{"", 0},
		{"a", 1},
		{"aabbcc", 4},
		{"abaccc", 4},
	}
	for _, tt := range tests {
		if got := LengthOfLongestSubstringTwoDistinct(tt.s); got != tt.want {
			t.Errorf("LengthOfLongestSubstringTwoDistinct(%q) = %d, want %d", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LengthOfLongestSubstringTwoDistinct returns the length of the longest
// substring with at most two distinct characters.
// Time O(n), space O(1) — the map holds at most 3 entries at a time.
func LengthOfLongestSubstringTwoDistinct(s string) int {
	freq := map[byte]int{}
	left, best := 0, 0
	for right := 0; right < len(s); right++ {
		freq[s[right]]++
		for len(freq) > 2 {
			freq[s[left]]--
			if freq[s[left]] == 0 {
				delete(freq, s[left])
			}
			left++
		}
		if right-left+1 > best {
			best = right - left + 1
		}
	}
	return best
}
`,
    hints: [
      'Reuse the Longest Substring Without Repeating Characters structure: variable window with a frequency map.',
      'The shrink condition changes from "count > 1" to "len(map) > 2" — shrink until at most two keys remain.',
      'Delete the key when its count drops to 0 so len(map) reflects distinct characters correctly.',
    ],
  },

  // ── 9 ─────────────────────────────────────────────────────────────────────
  {
    id: 'lc_424_longest_repeating_char_replacement',
    title: 'Longest Repeating Character Replacement',
    difficulty: 'medium',
    tags: ['String', 'Sliding Window'],
    description: `Given a string \`s\` of uppercase English letters and an integer \`k\`, you may change any \`k\` characters to any letter. Return the length of the longest substring you can make consist of a single repeated character.

**Example 1:**
\`\`\`
Input: s = "ABAB", k = 2
Output: 4
Explanation: replace both Bs (or both As); the whole string is one character
\`\`\`

**Example 2:**
\`\`\`
Input: s = "AABABBA", k = 1
Output: 4
\`\`\`

**Constraints:**
- 0 <= k <= len(s) <= 10^5
- s contains only uppercase English letters`,
    code: `package main

// CharacterReplacement returns the length of the longest substring achievable
// by changing at most k characters to one chosen letter.
func CharacterReplacement(s string, k int) int {
	// TODO: replacements needed = window size - count of the most frequent char;
	// shrink the left only when replacements needed exceeds k
	return 0
}
`,
    testCode: `package main

import "testing"

func TestCharacterReplacement(t *testing.T) {
	tests := []struct {
		s    string
		k    int
		want int
	}{
		{"ABAB", 2, 4},
		{"AABABBA", 1, 4},
		{"AAAA", 0, 4},
		{"AABCD", 2, 4},
		{"A", 0, 1},
		{"BBBA", 2, 4},
		{"AABB", 0, 2},
		{"ABCDE", 1, 2},
	}
	for _, tt := range tests {
		if got := CharacterReplacement(tt.s, tt.k); got != tt.want {
			t.Errorf("CharacterReplacement(%q, %d) = %d, want %d", tt.s, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CharacterReplacement returns the length of the longest substring achievable
// by changing at most k characters to one chosen letter.
// Time O(n), space O(1).
func CharacterReplacement(s string, k int) int {
	var freq [26]int
	left, maxFreq, best := 0, 0, 0
	for right := 0; right < len(s); right++ {
		freq[s[right]-'A']++
		if freq[s[right]-'A'] > maxFreq {
			maxFreq = freq[s[right]-'A']
		}
		// replacements needed = window size - most frequent char count
		for right-left+1-maxFreq > k {
			freq[s[left]-'A']--
			left++
			// maxFreq is not decreased: a larger window can only form if maxFreq
			// grows, so keeping the stale value is a correct optimisation.
		}
		if right-left+1 > best {
			best = right - left + 1
		}
	}
	return best
}
`,
    hints: [
      'The key insight: in a window of size w with the most-frequent character appearing maxFreq times, you need w - maxFreq replacements.',
      'Reuse Max Consecutive Ones III\'s shrink pattern — here the "violation count" is window size minus maxFreq.',
      'You do not need to recompute maxFreq when shrinking: the window only grows when maxFreq increases, so a stale (too-large) value only skips invalid windows safely.',
    ],
  },

  // ── 10 ────────────────────────────────────────────────────────────────────
  {
    id: 'sw_02_permutation_check',
    title: 'Permutation Check via Count Array',
    difficulty: 'medium',
    tags: ['String', 'Hash Map'],
    description: `Given two strings \`s\` and \`t\` that contain only lowercase English letters, return true if \`s\` is a rearrangement (permutation) of \`t\`, and false otherwise. Both strings may have different lengths.

**Example 1:**
\`\`\`
Input: s = "anagram", t = "nagaram"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: s = "rat", t = "car"
Output: false
\`\`\`

**Constraints:**
- 0 <= len(s), len(t) <= 5 × 10^4
- Solve in O(n) time and O(1) extra space`,
    code: `package main

// PermutationCheck returns true if s is a permutation of t.
// Both strings contain only lowercase English letters.
func PermutationCheck(s, t string) bool {
	// TODO: count character frequencies using a [26]int array,
	// then check that all entries are zero
	return false
}
`,
    testCode: `package main

import "testing"

func TestPermutationCheck(t *testing.T) {
	tests := []struct {
		s, tt string
		want  bool
	}{
		{"anagram", "nagaram", true},
		{"rat", "car", false},
		{"ab", "ba", true},
		{"a", "b", false},
		{"aa", "aa", true},
		{"", "", true},
		{"a", "ab", false},
		{"aab", "baa", true},
	}
	for _, tc := range tests {
		if got := PermutationCheck(tc.s, tc.tt); got != tc.want {
			t.Errorf("PermutationCheck(%q, %q) = %v, want %v", tc.s, tc.tt, got, tc.want)
		}
	}
}
`,
    solution: `package main

// PermutationCheck returns true if s is a permutation of t.
// Time O(n), space O(1) — the alphabet has 26 letters.
func PermutationCheck(s, t string) bool {
	if len(s) != len(t) {
		return false
	}
	var delta [26]int
	for i := 0; i < len(s); i++ {
		delta[s[i]-'a']++
		delta[t[i]-'a']--
	}
	for _, v := range delta {
		if v != 0 {
			return false
		}
	}
	return true
}
`,
    hints: [
      'Two strings are permutations of each other when every character appears the same number of times in each.',
      'Use a single [26]int delta: increment for each character in s, decrement for each character in t.',
      'After processing both strings, every entry in delta must be 0; any non-zero entry means a mismatch.',
    ],
  },

  // ── 11 ────────────────────────────────────────────────────────────────────
  {
    id: 'lc_567_permutation_in_string',
    title: 'Permutation in String',
    difficulty: 'medium',
    tags: ['String', 'Sliding Window', 'Hash Map'],
    description: `Given two strings \`s1\` and \`s2\`, return true if any permutation of \`s1\` appears as a contiguous substring of \`s2\`.

**Example 1:**
\`\`\`
Input: s1 = "ab", s2 = "eidbaooo"
Output: true
Explanation: "ba" is a permutation of "ab"
\`\`\`

**Example 2:**
\`\`\`
Input: s1 = "ab", s2 = "eidboaoo"
Output: false
\`\`\`

**Constraints:**
- 1 <= len(s1) <= len(s2) <= 10^4
- Both strings contain only lowercase English letters`,
    code: `package main

// CheckInclusion returns true if any permutation of s1 is a substring of s2.
func CheckInclusion(s1, s2 string) bool {
	// TODO: slide a fixed window of len(s1) over s2 and compare count arrays
	return false
}
`,
    testCode: `package main

import "testing"

func TestCheckInclusion(t *testing.T) {
	tests := []struct {
		s1, s2 string
		want   bool
	}{
		{"ab", "eidbaooo", true},
		{"ab", "eidboaoo", false},
		{"adc", "dcda", true},
		{"a", "a", true},
		{"a", "b", false},
		{"abc", "bbbca", true},
		{"abc", "cbabc", true},
		{"hello", "ooolleoooleh", false},
	}
	for _, tt := range tests {
		if got := CheckInclusion(tt.s1, tt.s2); got != tt.want {
			t.Errorf("CheckInclusion(%q, %q) = %v, want %v", tt.s1, tt.s2, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CheckInclusion returns true if any permutation of s1 is a substring of s2.
// Time O(n), space O(1).
func CheckInclusion(s1, s2 string) bool {
	if len(s1) > len(s2) {
		return false
	}
	var need, have [26]int
	for i := 0; i < len(s1); i++ {
		need[s1[i]-'a']++
		have[s2[i]-'a']++
	}
	if need == have {
		return true
	}
	for i := len(s1); i < len(s2); i++ {
		have[s2[i]-'a']++
		have[s2[i-len(s1)]-'a']--
		if need == have {
			return true
		}
	}
	return false
}
`,
    hints: [
      'Build the count arrays for s1 and for the first window in s2 using the technique from Permutation Check.',
      'Slide the window one step: increment the count for the new right character, decrement for the character leaving the left.',
      'Go allows comparing two arrays directly with ==; check need == have after each slide.',
    ],
  },

  // ── 12 ────────────────────────────────────────────────────────────────────
  {
    id: 'lc_438_find_all_anagrams',
    title: 'Find All Anagrams in a String',
    difficulty: 'medium',
    tags: ['String', 'Sliding Window', 'Hash Map'],
    description: `Given strings \`s\` and \`p\`, return a slice of all starting indices in \`s\` where a permutation of \`p\` begins. The result may be in any order.

**Example 1:**
\`\`\`
Input: s = "cbaebabacd", p = "abc"
Output: [0, 6]
Explanation: s[0:3]="cba" and s[6:9]="bac" are both permutations of "abc"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "abab", p = "ab"
Output: [0, 1, 2]
\`\`\`

**Constraints:**
- 1 <= len(p) <= len(s) <= 3 × 10^4
- Both strings contain only lowercase English letters`,
    code: `package main

// FindAnagrams returns all starting indices in s where a permutation of p begins.
func FindAnagrams(s, p string) []int {
	// TODO: same sliding window as Permutation in String, but collect every match
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestFindAnagrams(t *testing.T) {
	tests := []struct {
		s, p string
		want []int
	}{
		{"cbaebabacd", "abc", []int{0, 6}},
		{"abab", "ab", []int{0, 1, 2}},
		{"aa", "aa", []int{0}},
		{"baa", "aa", []int{1}},
		{"a", "b", []int{}},
		{"ab", "ab", []int{0}},
	}
	for _, tt := range tests {
		got := FindAnagrams(tt.s, tt.p)
		if got == nil {
			got = []int{}
		}
		slices.Sort(got)
		want := slices.Clone(tt.want)
		slices.Sort(want)
		if !slices.Equal(got, want) {
			t.Errorf("FindAnagrams(%q, %q) = %v, want %v", tt.s, tt.p, got, tt.want)
		}
	}
}
`,
    solution: `package main

// FindAnagrams returns all starting indices in s where a permutation of p begins.
// Time O(n), space O(1).
func FindAnagrams(s, p string) []int {
	if len(p) > len(s) {
		return nil
	}
	var need, have [26]int
	for i := 0; i < len(p); i++ {
		need[p[i]-'a']++
		have[s[i]-'a']++
	}
	var result []int
	if need == have {
		result = append(result, 0)
	}
	for i := len(p); i < len(s); i++ {
		have[s[i]-'a']++
		have[s[i-len(p)]-'a']--
		if need == have {
			result = append(result, i-len(p)+1)
		}
	}
	return result
}
`,
    hints: [
      'This is Permutation in String with one change: instead of returning on the first match, append the start index i-len(p)+1 to a result slice.',
      'Initialise result as nil; return nil when len(p) > len(s) so the caller gets an empty slice, not a panic.',
      'The start index of the window ending at i is i - len(p) + 1.',
    ],
  },

  // ── 13 ────────────────────────────────────────────────────────────────────
  {
    id: 'lc_076_minimum_window_substring',
    title: 'Minimum Window Substring',
    difficulty: 'hard',
    tags: ['String', 'Sliding Window', 'Hash Map'],
    description: `Given strings \`s\` and \`t\`, return the shortest substring of \`s\` that contains every character of \`t\` (including duplicates). If no such substring exists, return \`""\`.

**Example 1:**
\`\`\`
Input: s = "ADOBECODEBANC", t = "ABC"
Output: "BANC"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "a", t = "a"
Output: "a"
\`\`\`

**Example 3:**
\`\`\`
Input: s = "a", t = "aa"
Output: ""
\`\`\`

**Constraints:**
- 1 <= len(t) <= len(s) <= 10^5
- s and t contain uppercase and lowercase English letters`,
    code: `package main

// MinWindow returns the shortest substring of s containing all characters of t.
// Returns "" if no such substring exists.
func MinWindow(s, t string) string {
	// TODO: expand right until all t characters are covered (track with a
	// "satisfied" counter), then shrink left to minimise the window, then repeat
	return ""
}
`,
    testCode: `package main

import "testing"

func TestMinWindow(t *testing.T) {
	tests := []struct {
		s, tt string
		want  string
	}{
		{"ADOBECODEBANC", "ABC", "BANC"},
		{"a", "a", "a"},
		{"a", "aa", ""},
		{"aa", "aa", "aa"},
		{"ab", "b", "b"},
		{"bdab", "ab", "ab"},
		{"ADOBECODEBANC", "AABC", "ADOBECODEBA"},
	}
	for _, tc := range tests {
		if got := MinWindow(tc.s, tc.tt); got != tc.want {
			t.Errorf("MinWindow(%q, %q) = %q, want %q", tc.s, tc.tt, got, tc.want)
		}
	}
}
`,
    solution: `package main

// MinWindow returns the shortest substring of s containing all characters of t.
// Time O(n), space O(1) — the alphabet is bounded.
func MinWindow(s, t string) string {
	need := map[byte]int{}
	for i := 0; i < len(t); i++ {
		need[t[i]]++
	}
	have := map[byte]int{}
	satisfied, total := 0, len(need)
	left := 0
	best := ""
	for right := 0; right < len(s); right++ {
		c := s[right]
		have[c]++
		// A character becomes "satisfied" the moment have reaches need.
		if need[c] > 0 && have[c] == need[c] {
			satisfied++
		}
		for satisfied == total {
			w := s[left : right+1]
			if best == "" || len(w) < len(best) {
				best = w
			}
			lc := s[left]
			have[lc]--
			if need[lc] > 0 && have[lc] < need[lc] {
				satisfied--
			}
			left++
		}
	}
	return best
}
`,
    hints: [
      'Use the same variable-window expand/shrink loop as Longest Substring with At Most Two Distinct Characters, but the validity condition is now: every character in t appears at least as often in the window.',
      'A "satisfied" integer counts distinct characters whose window frequency meets the required frequency; shrink is only triggered when satisfied == len(need), avoiding a full map scan each step.',
      'The pattern from Permutation in String applies here too: need[c] is the target frequency; a character is newly satisfied when have[c] reaches exactly need[c].',
    ],
  },

  // ── 14 ────────────────────────────────────────────────────────────────────
  {
    id: 'sw_03_sliding_window_minimum',
    title: 'Sliding Window Minimum',
    difficulty: 'medium',
    tags: ['Array', 'Sliding Window'],
    description: `Given an integer array \`nums\` and a window size \`k\`, return a slice where the i-th element is the minimum value in \`nums[i : i+k]\`. The output has \`len(nums) - k + 1\` elements.

**Example 1:**
\`\`\`
Input: nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3
Output: [-1, -3, -3, -3, 3, 3]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2, 1, 4, 3], k = 2
Output: [1, 1, 3]
\`\`\`

**Constraints:**
- 1 <= k <= len(nums) <= 10^5
- Solve in O(n) time`,
    code: `package main

// SlidingWindowMinimum returns the minimum of each window of size k.
func SlidingWindowMinimum(nums []int, k int) []int {
	// TODO: maintain a monotonic deque of indices whose values are increasing
	// from front to back; the front is always the window minimum
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestSlidingWindowMinimum(t *testing.T) {
	tests := []struct {
		nums []int
		k    int
		want []int
	}{
		{[]int{1, 3, -1, -3, 5, 3, 6, 7}, 3, []int{-1, -3, -3, -3, 3, 3}},
		{[]int{2, 1, 4, 3}, 2, []int{1, 1, 3}},
		{[]int{5, 3, 1, 2, 4}, 1, []int{5, 3, 1, 2, 4}},
		{[]int{1}, 1, []int{1}},
		{[]int{4, 2, 5, 1, 3}, 3, []int{2, 1, 1}},
		{[]int{3, 1, 2}, 2, []int{1, 1}},
	}
	for _, tt := range tests {
		got := SlidingWindowMinimum(tt.nums, tt.k)
		if !slices.Equal(got, tt.want) {
			t.Errorf("SlidingWindowMinimum(%v, %d) = %v, want %v", tt.nums, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

// SlidingWindowMinimum returns the minimum of each window of size k.
// Uses a monotonic increasing deque of indices.
// Time O(n), space O(k).
func SlidingWindowMinimum(nums []int, k int) []int {
	n := len(nums)
	result := make([]int, 0, n-k+1)
	// deque stores indices; nums[deque[0]] is always the window minimum.
	deque := make([]int, 0, k)
	for i := 0; i < n; i++ {
		// Remove indices that have left the window.
		for len(deque) > 0 && deque[0] <= i-k {
			deque = deque[1:]
		}
		// Maintain monotonic increasing: discard back elements that are >= nums[i],
		// because they can never be the minimum while nums[i] is in the window.
		for len(deque) > 0 && nums[deque[len(deque)-1]] >= nums[i] {
			deque = deque[:len(deque)-1]
		}
		deque = append(deque, i)
		if i >= k-1 {
			result = append(result, nums[deque[0]])
		}
	}
	return result
}
`,
    hints: [
      'A deque (double-ended queue, here a slice) lets you add to the back and remove from either end in O(1).',
      'Store indices, not values: you need the index to know when an element has left the window (index <= i-k).',
      'Keep the deque monotonic increasing: when you add index i, pop from the back any index whose value is >= nums[i]; those elements will never be the minimum while i is still in the window.',
    ],
  },

  // ── 15 ────────────────────────────────────────────────────────────────────
  {
    id: 'lc_239_sliding_window_maximum',
    title: 'Sliding Window Maximum',
    difficulty: 'hard',
    tags: ['Array', 'Sliding Window'],
    description: `Given an integer array \`nums\` and a sliding window of size \`k\` that moves one step right at a time, return the maximum value in each window position. The output has \`len(nums) - k + 1\` elements.

**Example 1:**
\`\`\`
Input: nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3
Output: [3, 3, 5, 5, 6, 7]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [9, 11], k = 2
Output: [11]
\`\`\`

**Constraints:**
- 1 <= k <= len(nums) <= 10^5
- Solve in O(n) time`,
    code: `package main

// MaxSlidingWindow returns the maximum of each window of size k.
func MaxSlidingWindow(nums []int, k int) []int {
	// TODO: same monotonic deque as Sliding Window Minimum, but keep the
	// deque monotonic decreasing so the front is the maximum
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestMaxSlidingWindow(t *testing.T) {
	tests := []struct {
		nums []int
		k    int
		want []int
	}{
		{[]int{1, 3, -1, -3, 5, 3, 6, 7}, 3, []int{3, 3, 5, 5, 6, 7}},
		{[]int{9, 11}, 2, []int{11}},
		{[]int{4, -2}, 2, []int{4}},
		{[]int{1}, 1, []int{1}},
		{[]int{1, 3, 1, 2, 0, 5}, 3, []int{3, 3, 2, 5}},
		{[]int{7, 2, 4}, 2, []int{7, 4}},
	}
	for _, tt := range tests {
		got := MaxSlidingWindow(tt.nums, tt.k)
		if !slices.Equal(got, tt.want) {
			t.Errorf("MaxSlidingWindow(%v, %d) = %v, want %v", tt.nums, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaxSlidingWindow returns the maximum of each window of size k.
// Uses a monotonic decreasing deque of indices.
// Time O(n), space O(k).
func MaxSlidingWindow(nums []int, k int) []int {
	n := len(nums)
	result := make([]int, 0, n-k+1)
	deque := make([]int, 0, k) // indices; nums[deque[0]] is always the window maximum
	for i := 0; i < n; i++ {
		// Remove indices that have left the window.
		for len(deque) > 0 && deque[0] <= i-k {
			deque = deque[1:]
		}
		// Maintain monotonic decreasing: discard back elements whose value is <= nums[i].
		for len(deque) > 0 && nums[deque[len(deque)-1]] <= nums[i] {
			deque = deque[:len(deque)-1]
		}
		deque = append(deque, i)
		if i >= k-1 {
			result = append(result, nums[deque[0]])
		}
	}
	return result
}
`,
    hints: [
      'This is Sliding Window Minimum with one sign flip: change >= to <= when trimming from the back so the deque stays monotonic decreasing instead of increasing.',
      'The front of the deque is always the index of the largest element in the current window.',
      'Everything else — expiry check on the front, appending to result only once i >= k-1 — is identical to the minimum version.',
    ],
  },
]

export const SLIDING_WINDOW_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  category: 'Sliding Window' as const,
  order: 10301 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
