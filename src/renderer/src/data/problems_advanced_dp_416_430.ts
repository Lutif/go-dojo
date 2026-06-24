import { Problem } from '../types'

/**
 * Advanced Dynamic Programming Problems 416-430
 * Complex DP patterns including partitioning, subsequences, 2D strings, and optimization
 */
export const PROBLEMS_ADVANCED_DP_416_430: Problem[] = [
  {
    id: 'lc_416_partition_equal_subset_sum',
    title: 'Partition Equal Subset Sum',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 416,
    acceptanceRate: 48,
    totalAttempts: 7200,
    tags: ['Dynamic Programming', 'Subset', '0/1 Knapsack'],
    description: `Given a non-empty array \`nums\` containing only positive integers, determine if the array can be partitioned into two subsets such that the sum of elements in both subsets is equal.

**Example 1:**
\`\`\`
Input: nums = [1,5,11,5]
Output: true
Explanation: The array can be partitioned as [11] and [5,5,1].
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2,2,1,1]
Output: true
Explanation: The array can be partitioned as [2,1] and [2,1].
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [1,2,5]
Output: false
Explanation: The array cannot be partitioned into equal sum subsets.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 200
- 1 <= nums[i] <= 100`,
    code: `package main

func CanPartition(nums []int) bool {
	sum := 0
	for _, num := range nums {
		sum += num
	}

	// If total sum is odd, cannot partition into equal halves
	if sum%2 != 0 {
		return false
	}

	target := sum / 2
	// dp[i] = true if we can achieve sum i using subset of nums
	dp := make([]bool, target+1)
	dp[0] = true // We can always make sum 0 with empty subset

	// For each number in nums
	for _, num := range nums {
		// Traverse backwards to avoid using same element twice
		for i := target; i >= num; i-- {
			// If we can make sum (i-num), we can make sum i
			dp[i] = dp[i] || dp[i-num]
		}
	}

	return dp[target]
}`,
    testCode: `package main

import "testing"

func TestCanPartition(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want bool
	}{
		{
			name: "example 1",
			nums: []int{1, 5, 11, 5},
			want: true,
		},
		{
			name: "example 2",
			nums: []int{2, 2, 1, 1},
			want: true,
		},
		{
			name: "example 3",
			nums: []int{1, 2, 5},
			want: false,
		},
		{
			name: "even sum partition",
			nums: []int{2, 4, 6, 8},
			want: true,
		},
		{
			name: "single element",
			nums: []int{1},
			want: false,
		},
		{
			name: "two equal elements",
			nums: []int{5, 5},
			want: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CanPartition(tt.nums)
			if got != tt.want {
				t.Errorf("CanPartition(%v) = %v, want %v", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func CanPartition(nums []int) bool {
	sum := 0
	for _, num := range nums {
		sum += num
	}

	// If total sum is odd, cannot partition into equal halves
	if sum%2 != 0 {
		return false
	}

	target := sum / 2
	// dp[i] = true if we can achieve sum i using subset of nums
	dp := make([]bool, target+1)
	dp[0] = true // We can always make sum 0 with empty subset

	// For each number in nums
	for _, num := range nums {
		// Traverse backwards to avoid using same element twice
		for i := target; i >= num; i-- {
			// If we can make sum (i-num), we can make sum i
			dp[i] = dp[i] || dp[i-num]
		}
	}

	return dp[target]
}`,
    hints: [
      'If the total sum is odd, the array cannot be partitioned into two equal subsets.',
      'If the sum is even, find if there exists a subset with sum equal to sum/2.',
      'This is the 0/1 Knapsack problem: for each element, decide whether to include it.',
      'Use dp[i] = true if sum i is achievable. Traverse backwards to avoid using same element twice in one iteration.',
    ],
    requires: [],
    relatedProblems: ['lc_494_target_sum'],
  },
  {
    id: 'lc_516_longest_palindromic_subsequence',
    title: 'Longest Palindromic Subsequence',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 417,
    acceptanceRate: 55,
    totalAttempts: 4100,
    tags: ['Dynamic Programming', 'Palindrome', 'String'],
    description: `Given a string \`s\`, find the longest palindromic subsequence's length.

A palindromic subsequence is a subsequence that reads the same backward as forward.

**Example 1:**
\`\`\`
Input: s = "bbbab"
Output: 4
Explanation: "bbbb" is the longest palindromic subsequence.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "cbbd"
Output: 2
Explanation: "bb" is the longest palindromic subsequence.
\`\`\`

**Example 3:**
\`\`\`
Input: s = "a"
Output: 1
Explanation: "a" itself is a palindrome.
\`\`\`

**Constraints:**
- 1 <= s.length <= 1000
- s consists of lowercase English letters`,
    code: `package main

func LongestPalindromeSubseq(s string) int {
	// Longest palindromic subsequence of s = LCS(s, reverse(s))
	reversed := reverseString(s)
	return LCS(s, reversed)
}

func LCS(text1, text2 string) int {
	m, n := len(text1), len(text2)
	// dp[i][j] = length of LCS of text1[0:i] and text2[0:j]
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if text1[i-1] == text2[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}

	return dp[m][n]
}

func reverseString(s string) string {
	runes := []rune(s)
	for i, j := 0, len(runes)-1; i < j; i, j = i+1, j-1 {
		runes[i], runes[j] = runes[j], runes[i]
	}
	return string(runes)
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestLongestPalindromeSubseq(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "example 1",
			s:    "bbbab",
			want: 4,
		},
		{
			name: "example 2",
			s:    "cbbd",
			want: 2,
		},
		{
			name: "single character",
			s:    "a",
			want: 1,
		},
		{
			name: "no palindrome pair",
			s:    "ac",
			want: 1,
		},
		{
			name: "full palindrome",
			s:    "racecar",
			want: 7,
		},
		{
			name: "all same",
			s:    "aaaa",
			want: 4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LongestPalindromeSubseq(tt.s)
			if got != tt.want {
				t.Errorf("LongestPalindromeSubseq(%q) = %d, want %d", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func LongestPalindromeSubseq(s string) int {
	// Longest palindromic subsequence of s = LCS(s, reverse(s))
	reversed := reverseString(s)
	return LCS(s, reversed)
}

func LCS(text1, text2 string) int {
	m, n := len(text1), len(text2)
	// dp[i][j] = length of LCS of text1[0:i] and text2[0:j]
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if text1[i-1] == text2[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}

	return dp[m][n]
}

func reverseString(s string) string {
	runes := []rune(s)
	for i, j := 0, len(runes)-1; i < j; i, j = i+1, j-1 {
		runes[i], runes[j] = runes[j], runes[i]
	}
	return string(runes)
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'The longest palindromic subsequence of s is the same as the longest common subsequence (LCS) of s and its reverse.',
      'Use dynamic programming to compute LCS(s, reverse(s)).',
      'dp[i][j] represents the length of LCS of s[0:i] and reversed[0:j].',
      'If s[i-1] == reversed[j-1], extend the previous result. Otherwise, take the maximum from excluding one character.',
    ],
    requires: [],
    relatedProblems: ['lc_1143_longest_common_subsequence'],
  },
  {
    id: 'lc_1143_longest_common_subsequence',
    title: 'Longest Common Subsequence',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 418,
    acceptanceRate: 61,
    totalAttempts: 6800,
    tags: ['Dynamic Programming', 'String', 'Subsequence'],
    description: `Given two strings \`text1\` and \`text2\`, return the length of their longest common subsequence. If there is no common subsequence, return 0.

A subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.

**Example 1:**
\`\`\`
Input: text1 = "abcde", text2 = "ace"
Output: 3
Explanation: The longest common subsequence is "ace" and its length is 3.
\`\`\`

**Example 2:**
\`\`\`
Input: text1 = "abc", text2 = "abc"
Output: 3
Explanation: The longest common subsequence is "abc" and its length is 3.
\`\`\`

**Example 3:**
\`\`\`
Input: text1 = "abc", text2 = "def"
Output: 0
Explanation: There is no such common subsequence, so the result is 0.
\`\`\`

**Constraints:**
- 1 <= text1.length, text2.length <= 1000
- text1 and text2 consist of only lowercase English characters`,
    code: `package main

func LongestCommonSubsequence(text1 string, text2 string) int {
	m, n := len(text1), len(text2)
	// dp[i][j] = length of LCS of text1[0:i] and text2[0:j]
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	// Fill the dp table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if text1[i-1] == text2[j-1] {
				// Characters match: extend previous LCS
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				// Characters don't match: take max of excluding one char
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}

	return dp[m][n]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestLongestCommonSubsequence(t *testing.T) {
	tests := []struct {
		name  string
		text1 string
		text2 string
		want  int
	}{
		{
			name:  "example 1",
			text1: "abcde",
			text2: "ace",
			want:  3,
		},
		{
			name:  "example 2",
			text1: "abc",
			text2: "abc",
			want:  3,
		},
		{
			name:  "example 3",
			text1: "abc",
			text2: "def",
			want:  0,
		},
		{
			name:  "common subsequence",
			text1: "aggtab",
			text2: "gxtxayb",
			want:  5,
		},
		{
			name:  "single char match",
			text1: "a",
			text2: "a",
			want:  1,
		},
		{
			name:  "empty result",
			text1: "xy",
			text2: "ab",
			want:  0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LongestCommonSubsequence(tt.text1, tt.text2)
			if got != tt.want {
				t.Errorf("LongestCommonSubsequence(%q, %q) = %d, want %d", tt.text1, tt.text2, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func LongestCommonSubsequence(text1 string, text2 string) int {
	m, n := len(text1), len(text2)
	// dp[i][j] = length of LCS of text1[0:i] and text2[0:j]
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	// Fill the dp table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if text1[i-1] == text2[j-1] {
				// Characters match: extend previous LCS
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				// Characters don't match: take max of excluding one char
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}

	return dp[m][n]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Use dp[i][j] to represent the length of LCS between text1[0:i] and text2[0:j].',
      'Base case: if either string is empty, LCS is 0.',
      'If text1[i-1] == text2[j-1], we can extend the previous LCS: dp[i][j] = dp[i-1][j-1] + 1.',
      'If characters don\'t match, we choose the maximum LCS by excluding one character: dp[i][j] = max(dp[i-1][j], dp[i][j-1]).',
    ],
    requires: [],
    relatedProblems: ['lc_516_longest_palindromic_subsequence'],
  },
  {
    id: 'lc_97_interleaving_string',
    title: 'Interleaving String',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 419,
    acceptanceRate: 38,
    totalAttempts: 3200,
    tags: ['Dynamic Programming', 'String'],
    description: `Given strings \`s1\`, \`s2\`, and \`s3\`, find whether \`s3\` is formed by an interleaving of \`s1\` and \`s2\`.

An interleaving of two strings s and t is a configuration where s and t are divided into n and m substrings respectively, such that:
- s = s1 + s2 + ... + sn
- t = t1 + t2 + ... + tm
- |n - m| <= 1
- The interleaving is s1 + t1 + s2 + t2 + s3 + t3 + ... or t1 + s1 + t2 + s2 + t3 + s3 + ...

**Example 1:**
\`\`\`
Input: s1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"
Output: true
Explanation: "aa" + "dbbca" + "bcc" = "aadbbcbcac"
\`\`\`

**Example 2:**
\`\`\`
Input: s1 = "aabcc", s2 = "dbbca", s3 = "aadbbbaccc"
Output: false
\`\`\`

**Constraints:**
- 0 <= s1.length, s2.length <= 100
- 0 <= s3.length <= 200
- s1, s2, s3 consist of lowercase English letters`,
    code: `package main

func IsInterleave(s1 string, s2 string, s3 string) bool {
	if len(s1)+len(s2) != len(s3) {
		return false
	}

	m, n := len(s1), len(s2)
	// dp[i][j] = true if first i+j chars of s3 can be formed from first i chars of s1 and j chars of s2
	dp := make([][]bool, m+1)
	for i := range dp {
		dp[i] = make([]bool, n+1)
	}

	dp[0][0] = true

	// Fill first column (only s1 chars)
	for i := 1; i <= m; i++ {
		dp[i][0] = dp[i-1][0] && s1[i-1] == s3[i-1]
	}

	// Fill first row (only s2 chars)
	for j := 1; j <= n; j++ {
		dp[0][j] = dp[0][j-1] && s2[j-1] == s3[j-1]
	}

	// Fill the rest
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			// Check if we can extend from previous s1 position
			canFromS1 := dp[i-1][j] && s1[i-1] == s3[i+j-1]
			// Check if we can extend from previous s2 position
			canFromS2 := dp[i][j-1] && s2[j-1] == s3[i+j-1]
			dp[i][j] = canFromS1 || canFromS2
		}
	}

	return dp[m][n]
}`,
    testCode: `package main

import "testing"

func TestIsInterleave(t *testing.T) {
	tests := []struct {
		name string
		s1   string
		s2   string
		s3   string
		want bool
	}{
		{
			name: "example 1",
			s1:   "aabcc",
			s2:   "dbbca",
			s3:   "aadbbcbcac",
			want: true,
		},
		{
			name: "example 2",
			s1:   "aabcc",
			s2:   "dbbca",
			s3:   "aadbbbaccc",
			want: false,
		},
		{
			name: "simple interleave",
			s1:   "a",
			s2:   "b",
			s3:   "ab",
			want: true,
		},
		{
			name: "reverse interleave",
			s1:   "a",
			s2:   "b",
			s3:   "ba",
			want: true,
		},
		{
			name: "empty s1",
			s1:   "",
			s2:   "abc",
			s3:   "abc",
			want: true,
		},
		{
			name: "wrong length",
			s1:   "a",
			s2:   "b",
			s3:   "abc",
			want: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := IsInterleave(tt.s1, tt.s2, tt.s3)
			if got != tt.want {
				t.Errorf("IsInterleave(%q, %q, %q) = %v, want %v", tt.s1, tt.s2, tt.s3, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func IsInterleave(s1 string, s2 string, s3 string) bool {
	if len(s1)+len(s2) != len(s3) {
		return false
	}

	m, n := len(s1), len(s2)
	// dp[i][j] = true if first i+j chars of s3 can be formed from first i chars of s1 and j chars of s2
	dp := make([][]bool, m+1)
	for i := range dp {
		dp[i] = make([]bool, n+1)
	}

	dp[0][0] = true

	// Fill first column (only s1 chars)
	for i := 1; i <= m; i++ {
		dp[i][0] = dp[i-1][0] && s1[i-1] == s3[i-1]
	}

	// Fill first row (only s2 chars)
	for j := 1; j <= n; j++ {
		dp[0][j] = dp[0][j-1] && s2[j-1] == s3[j-1]
	}

	// Fill the rest
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			// Check if we can extend from previous s1 position
			canFromS1 := dp[i-1][j] && s1[i-1] == s3[i+j-1]
			// Check if we can extend from previous s2 position
			canFromS2 := dp[i][j-1] && s2[j-1] == s3[i+j-1]
			dp[i][j] = canFromS1 || canFromS2
		}
	}

	return dp[m][n]
}`,
    hints: [
      'First check if len(s1) + len(s2) == len(s3). If not, return false.',
      'Use dp[i][j] = true if first i+j characters of s3 can be formed by interleaving first i characters of s1 and j characters of s2.',
      'Base case: dp[0][0] = true (empty strings interleave to empty string).',
      'For each cell, check if we can extend from dp[i-1][j] (by adding s1[i-1]) or from dp[i][j-1] (by adding s2[j-1]), and the character must match s3[i+j-1].',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_72_edit_distance',
    title: 'Edit Distance',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 420,
    acceptanceRate: 58,
    totalAttempts: 7600,
    tags: ['Dynamic Programming', 'String', 'Edit Distance'],
    description: `Given two strings \`word1\` and \`word2\`, return the minimum number of operations required to convert word1 to word2.

You have the following three operations permitted on a word:
- Insert a character
- Delete a character
- Replace a character

**Example 1:**
\`\`\`
Input: word1 = "horse", word2 = "ros"
Output: 3
Explanation: horse -> rorse (replace 'h' with 'r') -> rose (delete 'r') -> ros (delete 'e')
\`\`\`

**Example 2:**
\`\`\`
Input: word1 = "intention", word2 = "execution"
Output: 5
Explanation: intention -> enention -> exention -> exection -> executon -> execution
\`\`\`

**Constraints:**
- 0 <= word1.length, word2.length <= 500
- word1 and word2 consist of lowercase English letters`,
    code: `package main

func MinDistance(word1 string, word2 string) int {
	m, n := len(word1), len(word2)
	// dp[i][j] = min operations to convert word1[0:i] to word2[0:j]
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	// Base cases: converting from/to empty string
	for i := 0; i <= m; i++ {
		dp[i][0] = i // Delete i characters
	}
	for j := 0; j <= n; j++ {
		dp[0][j] = j // Insert j characters
	}

	// Fill the dp table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if word1[i-1] == word2[j-1] {
				// Characters match, no operation needed
				dp[i][j] = dp[i-1][j-1]
			} else {
				// Three operations: replace, delete, insert
				dp[i][j] = 1 + min(
					dp[i-1][j-1], // Replace
					min(dp[i-1][j], dp[i][j-1]), // Delete or Insert
				)
			}
		}
	}

	return dp[m][n]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMinDistance(t *testing.T) {
	tests := []struct {
		name  string
		word1 string
		word2 string
		want  int
	}{
		{
			name:  "example 1",
			word1: "horse",
			word2: "ros",
			want:  3,
		},
		{
			name:  "example 2",
			word1: "intention",
			word2: "execution",
			want:  5,
		},
		{
			name:  "single to empty",
			word1: "a",
			word2: "",
			want:  1,
		},
		{
			name:  "empty to single",
			word1: "",
			word2: "a",
			want:  1,
		},
		{
			name:  "identical strings",
			word1: "abc",
			word2: "abc",
			want:  0,
		},
		{
			name:  "different strings",
			word1: "abc",
			word2: "xyz",
			want:  3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinDistance(tt.word1, tt.word2)
			if got != tt.want {
				t.Errorf("MinDistance(%q, %q) = %d, want %d", tt.word1, tt.word2, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MinDistance(word1 string, word2 string) int {
	m, n := len(word1), len(word2)
	// dp[i][j] = min operations to convert word1[0:i] to word2[0:j]
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	// Base cases: converting from/to empty string
	for i := 0; i <= m; i++ {
		dp[i][0] = i // Delete i characters
	}
	for j := 0; j <= n; j++ {
		dp[0][j] = j // Insert j characters
	}

	// Fill the dp table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if word1[i-1] == word2[j-1] {
				// Characters match, no operation needed
				dp[i][j] = dp[i-1][j-1]
			} else {
				// Three operations: replace, delete, insert
				dp[i][j] = 1 + min(
					dp[i-1][j-1], // Replace
					min(dp[i-1][j], dp[i][j-1]), // Delete or Insert
				)
			}
		}
	}

	return dp[m][n]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Use dp[i][j] to represent the minimum edit distance to convert word1[0:i] to word2[0:j].',
      'Base cases: dp[i][0] = i (delete all i characters), dp[0][j] = j (insert all j characters).',
      'If word1[i-1] == word2[j-1], no operation needed: dp[i][j] = dp[i-1][j-1].',
      'Otherwise, take minimum of three operations: 1 + min(replace with dp[i-1][j-1], delete with dp[i-1][j], insert with dp[i][j-1]).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_85_maximal_rectangle',
    title: 'Maximal Rectangle',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 421,
    acceptanceRate: 41,
    totalAttempts: 2800,
    tags: ['Dynamic Programming', 'Stack', 'Matrix'],
    description: `Given a rows x cols binary matrix filled with 0 and 1, find the largest rectangle containing only 1s and return its area.

**Example 1:**
\`\`\`
Input: matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]
Output: 6
Explanation: The maximal rectangle has area = 6.
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = [["0"]]
Output: 0
\`\`\`

**Example 3:**
\`\`\`
Input: matrix = [["1"]]
Output: 1
\`\`\`

**Constraints:**
- rows == matrix.length
- cols == matrix[i].length
- 1 <= rows, cols <= 200
- matrix[i][j] is '0' or '1'`,
    code: `package main

func MaximalRectangle(matrix [][]string) int {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return 0
	}

	rows := len(matrix)
	cols := len(matrix[0])
	heights := make([]int, cols)
	maxArea := 0

	// Process each row
	for i := 0; i < rows; i++ {
		// Update heights based on current row
		for j := 0; j < cols; j++ {
			if matrix[i][j] == "0" {
				heights[j] = 0
			} else {
				heights[j]++
			}
		}
		// Find largest rectangle in this histogram
		area := largestRectangleArea(heights)
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}

func largestRectangleArea(heights []int) int {
	maxArea := 0
	stack := []int{} // Stack of indices

	for i := 0; i < len(heights); i++ {
		// Pop from stack while current height is less than stack top
		for len(stack) > 0 && heights[i] < heights[stack[len(stack)-1]] {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]
			w := i
			if len(stack) > 0 {
				w = i - stack[len(stack)-1] - 1
			}
			area := h * w
			if area > maxArea {
				maxArea = area
			}
		}
		stack = append(stack, i)
	}

	// Process remaining elements in stack
	for len(stack) > 0 {
		h := heights[stack[len(stack)-1]]
		stack = stack[:len(stack)-1]
		w := len(heights)
		if len(stack) > 0 {
			w = len(heights) - stack[len(stack)-1] - 1
		}
		area := h * w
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
			name:   "example 1",
			matrix: [][]string{{"1", "0", "1", "0", "0"}, {"1", "0", "1", "1", "1"}, {"1", "1", "1", "1", "1"}, {"1", "0", "0", "1", "0"}},
			want:   6,
		},
		{
			name:   "all zeros",
			matrix: [][]string{{"0"}},
			want:   0,
		},
		{
			name:   "single one",
			matrix: [][]string{{"1"}},
			want:   1,
		},
		{
			name:   "all ones 2x2",
			matrix: [][]string{{"1", "1"}, {"1", "1"}},
			want:   4,
		},
		{
			name:   "no rectangle",
			matrix: [][]string{{"1", "0", "1"}},
			want:   1,
		},
		{
			name:   "full rectangle",
			matrix: [][]string{{"1", "1", "1"}, {"1", "1", "1"}},
			want:   6,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaximalRectangle(tt.matrix)
			if got != tt.want {
				t.Errorf("MaximalRectangle(%v) = %d, want %d", tt.matrix, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MaximalRectangle(matrix [][]string) int {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return 0
	}

	rows := len(matrix)
	cols := len(matrix[0])
	heights := make([]int, cols)
	maxArea := 0

	// Process each row
	for i := 0; i < rows; i++ {
		// Update heights based on current row
		for j := 0; j < cols; j++ {
			if matrix[i][j] == "0" {
				heights[j] = 0
			} else {
				heights[j]++
			}
		}
		// Find largest rectangle in this histogram
		area := largestRectangleArea(heights)
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}

func largestRectangleArea(heights []int) int {
	maxArea := 0
	stack := []int{} // Stack of indices

	for i := 0; i < len(heights); i++ {
		// Pop from stack while current height is less than stack top
		for len(stack) > 0 && heights[i] < heights[stack[len(stack)-1]] {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]
			w := i
			if len(stack) > 0 {
				w = i - stack[len(stack)-1] - 1
			}
			area := h * w
			if area > maxArea {
				maxArea = area
			}
		}
		stack = append(stack, i)
	}

	// Process remaining elements in stack
	for len(stack) > 0 {
		h := heights[stack[len(stack)-1]]
		stack = stack[:len(stack)-1]
		w := len(heights)
		if len(stack) > 0 {
			w = len(heights) - stack[len(stack)-1] - 1
		}
		area := h * w
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}`,
    hints: [
      'Treat each row as the base of a histogram: height[j] increases if matrix[i][j] == "1", otherwise resets to 0.',
      'For each row, solve the "Largest Rectangle in Histogram" problem on the current heights.',
      'Use a stack-based approach to find the largest rectangle in histogram in O(n) time.',
      'The final answer is the maximum area found across all rows.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_309_best_time_to_buy_and_sell_stock_with_cooldown',
    title: 'Best Time to Buy and Sell Stock with Cooldown',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 422,
    acceptanceRate: 52,
    totalAttempts: 4300,
    tags: ['Dynamic Programming', 'State Machine'],
    description: `You are given an array \`prices\` where prices[i] is the price of a given stock on the ith day.

Find the maximum profit you can achieve. You may complete as many transactions as you like (buy one and sell one share of the stock multiple times) with the following constraints:
- After you sell your stock, you cannot buy stock on the next day (you must wait a cooldown of 1 day).

Note: You cannot engage in multiple transactions simultaneously (ie. you must sell the stock before you buy again).

**Example 1:**
\`\`\`
Input: prices = [3,1,4]
Output: 0
Explanation: Buy on day 1, you cannot sell on day 2 because cooldown. If you sell on day 3, profit = 4-1 = 3. But you also need to buy again to have a transaction.
\`\`\`

**Example 2:**
\`\`\`
Input: prices = [1,2,3,0,2]
Output: 3
Explanation: Buy on day 1, sell on day 2 (profit 1), then buy on day 4, sell on day 5 (profit 2). Total profit = 1 + 2 = 3.
\`\`\`

**Constraints:**
- 1 <= prices.length <= 5000
- 0 <= prices[i] <= 1000`,
    code: `package main

func MaxProfitCooldown(prices []int) int {
	if len(prices) <= 1 {
		return 0
	}

	n := len(prices)
	// buy[i] = max profit after potentially buying at or before day i (currently holding)
	// sell[i] = max profit after potentially selling at or before day i (not holding)
	// cooldown[i] = max profit at day i (must cooldown, just sold)
	buy := make([]int, n)
	sell := make([]int, n)
	cooldown := make([]int, n)

	buy[0] = -prices[0] // Must buy on first day if we have any transaction
	sell[0] = 0
	cooldown[0] = 0

	for i := 1; i < n; i++ {
		// To buy: either we were holding before, or we cooldown and now buy
		buy[i] = max(buy[i-1], cooldown[i-1]-prices[i])
		// To be in cooldown (just sold): sell today at current price
		cooldown[i] = buy[i-1] + prices[i]
		// To sell/rest: either we don't sell (keep previous sell/cooldown max), or we just sold
		sell[i] = max(sell[i-1], cooldown[i])
	}

	return sell[n-1]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMaxProfitCooldown(t *testing.T) {
	tests := []struct {
		name   string
		prices []int
		want   int
	}{
		{
			name:   "example 1",
			prices: []int{3, 1, 4},
			want:   0,
		},
		{
			name:   "example 2",
			prices: []int{1, 2, 3, 0, 2},
			want:   3,
		},
		{
			name:   "single price",
			prices: []int{1},
			want:   0,
		},
		{
			name:   "increasing prices",
			prices: []int{2, 4},
			want:   2,
		},
		{
			name:   "decreasing prices",
			prices: []int{5, 4, 3, 2, 1},
			want:   0,
		},
		{
			name:   "multiple transactions",
			prices: []int{1, 2, 3, 4, 5},
			want:   4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxProfitCooldown(tt.prices)
			if got != tt.want {
				t.Errorf("MaxProfitCooldown(%v) = %d, want %d", tt.prices, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MaxProfitCooldown(prices []int) int {
	if len(prices) <= 1 {
		return 0
	}

	n := len(prices)
	// buy[i] = max profit after potentially buying at or before day i (currently holding)
	// sell[i] = max profit after potentially selling at or before day i (not holding)
	// cooldown[i] = max profit at day i (must cooldown, just sold)
	buy := make([]int, n)
	sell := make([]int, n)
	cooldown := make([]int, n)

	buy[0] = -prices[0] // Must buy on first day if we have any transaction
	sell[0] = 0
	cooldown[0] = 0

	for i := 1; i < n; i++ {
		// To buy: either we were holding before, or we cooldown and now buy
		buy[i] = max(buy[i-1], cooldown[i-1]-prices[i])
		// To be in cooldown (just sold): sell today at current price
		cooldown[i] = buy[i-1] + prices[i]
		// To sell/rest: either we don't sell (keep previous sell/cooldown max), or we just sold
		sell[i] = max(sell[i-1], cooldown[i])
	}

	return sell[n-1]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Model this as a state machine with three states: holding stock (buy), just sold (cooldown), and resting.',
      'buy[i] = maximum profit if you\'re holding stock after day i = max(buy[i-1], cooldown[i-1] - prices[i]).',
      'cooldown[i] = maximum profit if you just sold on day i = buy[i-1] + prices[i].',
      'sell[i] = maximum profit if you\'re not holding stock on day i = max(sell[i-1], cooldown[i]).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_188_best_time_to_buy_and_sell_stock_iv',
    title: 'Best Time to Buy and Sell Stock IV',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 423,
    acceptanceRate: 33,
    totalAttempts: 2100,
    tags: ['Dynamic Programming', 'State Machine', 'Greedy'],
    description: `You are given an integer array \`prices\` where prices[i] is the price of a given stock on the ith day, and an integer \`k\`.

Find the maximum profit you can achieve. You may complete at most k transactions: ie. you may buy and sell the stock multiple times but with at most k buy-sell pairs (open-close transactions). You may not engage in multiple transactions simultaneously (you must sell stock before buying again).

**Example 1:**
\`\`\`
Input: k = 2, prices = [3,2,6,5,0,3]
Output: 7
Explanation: Buy on day 2 (price=2) and sell on day 3 (price=6), profit = 6-2 = 4. Then buy on day 5 (price=0) and sell on day 6 (price=3), profit = 3-0 = 3.
\`\`\`

**Example 2:**
\`\`\`
Input: k = 2, prices = [1,2,3,4,5]
Output: 4
Explanation: Buy on day 1 and sell on day 5, profit = 5-1 = 4.
\`\`\`

**Constraints:**
- 1 <= k <= 100
- 1 <= prices.length <= 1000
- 0 <= prices[i] <= 1000`,
    code: `package main

func MaxProfitIV(k int, prices []int) int {
	if len(prices) <= 1 || k == 0 {
		return 0
	}

	n := len(prices)
	// If k >= n/2, we can do unlimited transactions
	if 2*k >= n {
		return maxProfitUnlimited(prices)
	}

	// dp[j][0] = max profit using at most j transactions, currently not holding
	// dp[j][1] = max profit using at most j transactions, currently holding
	dp := make([][]int, k+1)
	for i := range dp {
		dp[i] = make([]int, 2)
	}

	// Initialize: if holding, we must have bought, so negative profit
	for j := 0; j <= k; j++ {
		dp[j][1] = -prices[0]
	}

	// Process each day
	for i := 1; i < n; i++ {
		// Process transactions in reverse to avoid using same transaction twice
		for j := k; j >= 1; j-- {
			// Selling completes a transaction
			dp[j][0] = max(dp[j][0], dp[j][1]+prices[i])
			// Buying starts a new transaction (uses one of our k transactions)
			dp[j][1] = max(dp[j][1], dp[j-1][0]-prices[i])
		}
	}

	return dp[k][0]
}

func maxProfitUnlimited(prices []int) int {
	profit := 0
	for i := 1; i < len(prices); i++ {
		if prices[i] > prices[i-1] {
			profit += prices[i] - prices[i-1]
		}
	}
	return profit
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMaxProfitIV(t *testing.T) {
	tests := []struct {
		name   string
		k      int
		prices []int
		want   int
	}{
		{
			name:   "example 1",
			k:      2,
			prices: []int{3, 2, 6, 5, 0, 3},
			want:   7,
		},
		{
			name:   "example 2",
			k:      2,
			prices: []int{1, 2, 3, 4, 5},
			want:   4,
		},
		{
			name:   "single transaction",
			k:      1,
			prices: []int{3, 2, 6, 5, 0, 3},
			want:   4,
		},
		{
			name:   "single price",
			k:      1,
			prices: []int{1},
			want:   0,
		},
		{
			name:   "decreasing prices",
			k:      2,
			prices: []int{5, 4, 3, 2, 1},
			want:   0,
		},
		{
			name:   "unlimited transactions",
			k:      3,
			prices: []int{1, 2, 3, 4, 5},
			want:   4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxProfitIV(tt.k, tt.prices)
			if got != tt.want {
				t.Errorf("MaxProfitIV(%d, %v) = %d, want %d", tt.k, tt.prices, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MaxProfitIV(k int, prices []int) int {
	if len(prices) <= 1 || k == 0 {
		return 0
	}

	n := len(prices)
	// If k >= n/2, we can do unlimited transactions
	if 2*k >= n {
		return maxProfitUnlimited(prices)
	}

	// dp[j][0] = max profit using at most j transactions, currently not holding
	// dp[j][1] = max profit using at most j transactions, currently holding
	dp := make([][]int, k+1)
	for i := range dp {
		dp[i] = make([]int, 2)
	}

	// Initialize: if holding, we must have bought, so negative profit
	for j := 0; j <= k; j++ {
		dp[j][1] = -prices[0]
	}

	// Process each day
	for i := 1; i < n; i++ {
		// Process transactions in reverse to avoid using same transaction twice
		for j := k; j >= 1; j-- {
			// Selling completes a transaction
			dp[j][0] = max(dp[j][0], dp[j][1]+prices[i])
			// Buying starts a new transaction (uses one of our k transactions)
			dp[j][1] = max(dp[j][1], dp[j-1][0]-prices[i])
		}
	}

	return dp[k][0]
}

func maxProfitUnlimited(prices []int) int {
	profit := 0
	for i := 1; i < len(prices); i++ {
		if prices[i] > prices[i-1] {
			profit += prices[i] - prices[i-1]
		}
	}
	return profit
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'If k >= n/2, you can do unlimited transactions (each up-down pair is a transaction). Use greedy approach: buy before every increase.',
      'Otherwise, use dp[j][0/1] where j is the transaction count (0 = not holding, 1 = holding).',
      'Transition: dp[j][0] = max(dp[j][0], dp[j][1] + prices[i]) (sell or rest), dp[j][1] = max(dp[j][1], dp[j-1][0] - prices[i]) (buy or hold).',
      'Traverse j in reverse to avoid using the same transaction twice in one day.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_546_remove_boxes',
    title: 'Remove Boxes',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 424,
    acceptanceRate: 46,
    totalAttempts: 1800,
    tags: ['Dynamic Programming', 'Memoization', 'Interval DP'],
    description: `You are given several boxes with different colors represented by different positive numbers.
You may experience several rounds, and in each round you are choosing to remove boxes of the same color. The score you get is the number of boxes you remove squared.

Return the maximum points after removing all the boxes.

**Example 1:**
\`\`\`
Input: boxes = [1,3,2,2,2]
Output: 8
Explanation: Remove 3 boxes [2,2,2] at first round -> you get 3*3=9 points. But since you removed 2's, now only [1,3] left. In the second round, remove [1] at first -> you get 1*1=1 points. In the third round, remove [3] -> you get 1*1=1 points. In total = 9 + 1 + 1 = 11.
Actually, a better strategy is: remove [1] first -> 1 point. Then remove [2,2,2] -> 9 points. Then remove [3] -> 1 point. Total = 11 points.
\`\`\`

**Constraints:**
- 1 <= boxes.length <= 100
- 1 <= boxes[i] <= 100`,
    code: `package main

func RemoveBoxes(boxes []int) int {
	n := len(boxes)
	// dp[i][j][k] = max points removing boxes[i:j+1] with k extra boxes of same color as boxes[j]
	dp := make([][][]int, n)
	for i := range dp {
		dp[i] = make([][]int, n)
		for j := range dp[i] {
			dp[i][j] = make([]int, n)
		}
	}

	var solve func(int, int, int) int
	solve = func(i, j, k int) int {
		if i > j {
			return 0
		}

		if dp[i][j][k] > 0 {
			return dp[i][j][k]
		}

		// Option 1: remove boxes[j] with its k extra matching boxes immediately
		result := solve(i, j-1, 0) + (k+1)*(k+1)

		// Option 2: combine boxes[j] with boxes[r] of same color
		// Remove all boxes between r and j-1 first, then combine r with j and their accumulated matches
		for r := i; r < j; r++ {
			if boxes[r] == boxes[j] {
				result = max(result, solve(i, r, k+1)+solve(r+1, j-1, 0))
			}
		}

		dp[i][j][k] = result
		return result
	}

	return solve(0, n-1, 0)
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestRemoveBoxes(t *testing.T) {
	tests := []struct {
		name  string
		boxes []int
		want  int
	}{
		{
			name:  "example 1",
			boxes: []int{1, 3, 2, 2, 2},
			want:  8,
		},
		{
			name:  "all same",
			boxes: []int{1, 1, 1},
			want:  9,
		},
		{
			name:  "single box",
			boxes: []int{1},
			want:  1,
		},
		{
			name:  "two same",
			boxes: []int{2, 2},
			want:  4,
		},
		{
			name:  "different colors",
			boxes: []int{1, 2, 3},
			want:  3,
		},
		{
			name:  "interleaved same",
			boxes: []int{1, 2, 1, 2},
			want:  6,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := RemoveBoxes(tt.boxes)
			if got != tt.want {
				t.Errorf("RemoveBoxes(%v) = %d, want %d", tt.boxes, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func RemoveBoxes(boxes []int) int {
	n := len(boxes)
	// dp[i][j][k] = max points removing boxes[i:j+1] with k extra boxes of same color as boxes[j]
	dp := make([][][]int, n)
	for i := range dp {
		dp[i] = make([][]int, n)
		for j := range dp[i] {
			dp[i][j] = make([]int, n)
		}
	}

	var solve func(int, int, int) int
	solve = func(i, j, k int) int {
		if i > j {
			return 0
		}

		if dp[i][j][k] > 0 {
			return dp[i][j][k]
		}

		// Option 1: remove boxes[j] with its k extra matching boxes immediately
		result := solve(i, j-1, 0) + (k+1)*(k+1)

		// Option 2: combine boxes[j] with boxes[r] of same color
		// Remove all boxes between r and j-1 first, then combine r with j and their accumulated matches
		for r := i; r < j; r++ {
			if boxes[r] == boxes[j] {
				result = max(result, solve(i, r, k+1)+solve(r+1, j-1, 0))
			}
		}

		dp[i][j][k] = result
		return result
	}

	return solve(0, n-1, 0)
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Use interval DP with memoization: dp[i][j][k] = max points removing boxes[i:j+1] with k additional boxes that match boxes[j].',
      'Base case: if i > j, return 0.',
      'Option 1: Remove boxes[j] with all its k extra boxes immediately: dp[i][j-1][0] + (k+1)^2.',
      'Option 2: Find a box r in [i, j-1] with same color as boxes[j], remove middle boxes first, then combine: dp[i][r][k+1] + dp[r+1][j-1][0].',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_132_palindrome_partitioning_ii',
    title: 'Palindrome Partitioning II',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 425,
    acceptanceRate: 39,
    totalAttempts: 2600,
    tags: ['Dynamic Programming', 'Palindrome', 'String'],
    description: `Given a string \`s\`, partition \`s\` such that every substring of the partition is a palindrome.

Return the minimum cuts needed for a palindrome partitioning of \`s\`.

**Example 1:**
\`\`\`
Input: s = "nitin"
Output: 0
Explanation: "nitin" is a palindrome so no cuts needed.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "ababa"
Output: 1
Explanation: Split "ababa" -> ["ab", "aba"]. Both are palindromes.
\`\`\`

**Example 3:**
\`\`\`
Input: s = "nitik"
Output: 2
Explanation: "nitik" -> ["n", "i", "t", "i", "k"]. Each is palindrome.
\`\`\`

**Constraints:**
- 1 <= s.length <= 2000
- s consists of lowercase English letters`,
    code: `package main

func MinCut(s string) int {
	n := len(s)

	// isPalin[i][j] = true if s[i:j+1] is palindrome
	isPalin := make([][]bool, n)
	for i := range isPalin {
		isPalin[i] = make([]bool, n)
	}

	// Every single character is a palindrome
	for i := 0; i < n; i++ {
		isPalin[i][i] = true
	}

	// Check for palindromes of length 2 and more
	for len := 2; len <= n; len++ {
		for i := 0; i <= n-len; i++ {
			j := i + len - 1
			if s[i] == s[j] {
				if len == 2 {
					isPalin[i][j] = true
				} else {
					isPalin[i][j] = isPalin[i+1][j-1]
				}
			}
		}
	}

	// dp[i] = minimum cuts for s[0:i+1]
	dp := make([]int, n)

	for i := 0; i < n; i++ {
		// If s[0:i+1] is already a palindrome
		if isPalin[0][i] {
			dp[i] = 0
		} else {
			// Try all possible last palindromes
			dp[i] = i // Worst case: each character is a palindrome
			for j := 0; j < i; j++ {
				// If s[j+1:i+1] is palindrome, use cuts from s[0:j+1]
				if isPalin[j+1][i] {
					dp[i] = min(dp[i], dp[j]+1)
				}
			}
		}
	}

	return dp[n-1]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMinCut(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "palindrome",
			s:    "nitin",
			want: 0,
		},
		{
			name: "example 2",
			s:    "ababa",
			want: 0,
		},
		{
			name: "example 3",
			s:    "nitik",
			want: 2,
		},
		{
			name: "single char",
			s:    "a",
			want: 0,
		},
		{
			name: "no palindrome",
			s:    "abcde",
			want: 4,
		},
		{
			name: "two chars",
			s:    "aa",
			want: 0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinCut(tt.s)
			if got != tt.want {
				t.Errorf("MinCut(%q) = %d, want %d", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MinCut(s string) int {
	n := len(s)

	// isPalin[i][j] = true if s[i:j+1] is palindrome
	isPalin := make([][]bool, n)
	for i := range isPalin {
		isPalin[i] = make([]bool, n)
	}

	// Every single character is a palindrome
	for i := 0; i < n; i++ {
		isPalin[i][i] = true
	}

	// Check for palindromes of length 2 and more
	for len := 2; len <= n; len++ {
		for i := 0; i <= n-len; i++ {
			j := i + len - 1
			if s[i] == s[j] {
				if len == 2 {
					isPalin[i][j] = true
				} else {
					isPalin[i][j] = isPalin[i+1][j-1]
				}
			}
		}
	}

	// dp[i] = minimum cuts for s[0:i+1]
	dp := make([]int, n)

	for i := 0; i < n; i++ {
		// If s[0:i+1] is already a palindrome
		if isPalin[0][i] {
			dp[i] = 0
		} else {
			// Try all possible last palindromes
			dp[i] = i // Worst case: each character is a palindrome
			for j := 0; j < i; j++ {
				// If s[j+1:i+1] is palindrome, use cuts from s[0:j+1]
				if isPalin[j+1][i] {
					dp[i] = min(dp[i], dp[j]+1)
				}
			}
		}
	}

	return dp[n-1]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'First, precompute which substrings are palindromes using dp: isPalin[i][j] = (s[i] == s[j] && isPalin[i+1][j-1]).',
      'Use dp[i] = minimum cuts needed for s[0:i+1].',
      'For each position i, check all possible last palindromes ending at i.',
      'If s[j+1:i+1] is a palindrome, then dp[i] = min(dp[i], dp[j] + 1).',
    ],
    requires: [],
    relatedProblems: ['lc_131_palindrome_partitioning'],
  },
  {
    id: 'lc_174_dungeon_game',
    title: 'Dungeon Game',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 426,
    acceptanceRate: 41,
    totalAttempts: 2200,
    tags: ['Dynamic Programming', 'Matrix', 'Backward DP'],
    description: `The knight is placed on an empty chessboard. The knight moves in an "L" shape: two squares vertically and one square horizontally, or two squares horizontally and one square vertically.

Given a 3 x 3 chessboard represented by a dungeon matrix where dungeon[i][j] represents the net life gain/loss at that room. The knight starts at (0,0) and needs to reach (m-1, n-1).

Return the minimum initial health the knight must have to survive the journey.

Knight must have at least 1 health at every step. If at any point health <= 0, the knight dies.

**Example 1:**
\`\`\`
Input: dungeon = [[-3, 5, -4], [2, 0, -1], [5, -10, 8]]
Output: 7
Explanation: Enter with 7, go through room (0,0) -> health becomes 4. (0,1) -> health becomes 9. (0,2) -> health becomes 5. (1,2) -> health becomes 4. (2,2) -> health becomes 12. Exit with 1 health.
\`\`\`

**Constraints:**
- m == dungeon.length
- n == dungeon[i].length
- 1 <= m, n <= 200
- -1000 <= dungeon[i][j] <= 1000`,
    code: `package main

func CalculateMinimumHP(dungeon [][]int) int {
	if len(dungeon) == 0 || len(dungeon[0]) == 0 {
		return 1
	}

	m, n := len(dungeon), len(dungeon[0])
	// dp[i][j] = minimum health entering (i,j) to reach exit with health 1
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Base case: at exit, need enough health to survive the last room
	dp[m-1][n-1] = max(1, 1-dungeon[m-1][n-1])

	// Fill last column (can only go down)
	for i := m - 2; i >= 0; i-- {
		dp[i][n-1] = max(1, dp[i+1][n-1]-dungeon[i][n-1])
	}

	// Fill last row (can only go right)
	for j := n - 2; j >= 0; j-- {
		dp[m-1][j] = max(1, dp[m-1][j+1]-dungeon[m-1][j])
	}

	// Fill the rest bottom-up, right-to-left
	for i := m - 2; i >= 0; i-- {
		for j := n - 2; j >= 0; j-- {
			// Minimum health needed after this room (going down or right)
			minHealthOnExit := min(dp[i+1][j], dp[i][j+1])
			// Minimum health needed entering this room
			dp[i][j] = max(1, minHealthOnExit-dungeon[i][j])
		}
	}

	return dp[0][0]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestCalculateMinimumHP(t *testing.T) {
	tests := []struct {
		name    string
		dungeon [][]int
		want    int
	}{
		{
			name:    "example 1",
			dungeon: [][]int{{-3, 5, -4}, {2, 0, -1}, {5, -10, 8}},
			want:    7,
		},
		{
			name:    "zero damage",
			dungeon: [][]int{{0}},
			want:    1,
		},
		{
			name:    "positive gain",
			dungeon: [][]int{{1}},
			want:    1,
		},
		{
			name:    "negative damage",
			dungeon: [][]int{{-1}},
			want:    2,
		},
		{
			name:    "path with gains",
			dungeon: [][]int{{1, 2}, {3, 4}},
			want:    1,
		},
		{
			name:    "large negative",
			dungeon: [][]int{{-10, -10}, {-10, -10}},
			want:    40,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CalculateMinimumHP(tt.dungeon)
			if got != tt.want {
				t.Errorf("CalculateMinimumHP(%v) = %d, want %d", tt.dungeon, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func CalculateMinimumHP(dungeon [][]int) int {
	if len(dungeon) == 0 || len(dungeon[0]) == 0 {
		return 1
	}

	m, n := len(dungeon), len(dungeon[0])
	// dp[i][j] = minimum health entering (i,j) to reach exit with health 1
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Base case: at exit, need enough health to survive the last room
	dp[m-1][n-1] = max(1, 1-dungeon[m-1][n-1])

	// Fill last column (can only go down)
	for i := m - 2; i >= 0; i-- {
		dp[i][n-1] = max(1, dp[i+1][n-1]-dungeon[i][n-1])
	}

	// Fill last row (can only go right)
	for j := n - 2; j >= 0; j-- {
		dp[m-1][j] = max(1, dp[m-1][j+1]-dungeon[m-1][j])
	}

	// Fill the rest bottom-up, right-to-left
	for i := m - 2; i >= 0; i-- {
		for j := n - 2; j >= 0; j-- {
			// Minimum health needed after this room (going down or right)
			minHealthOnExit := min(dp[i+1][j], dp[i][j+1])
			// Minimum health needed entering this room
			dp[i][j] = max(1, minHealthOnExit-dungeon[i][j])
		}
	}

	return dp[0][0]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Work backwards from the exit (m-1, n-1) to the start (0, 0).',
      'dp[i][j] = minimum health needed entering cell (i,j) to reach exit with health >= 1.',
      'Base case: dp[m-1][n-1] = max(1, 1 - dungeon[m-1][n-1]) (must have at least 1 after last cell).',
      'Recurrence: dp[i][j] = max(1, min(dp[i+1][j], dp[i][j+1]) - dungeon[i][j]).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_446_arithmetic_slices_ii_subsequence',
    title: 'Arithmetic Slices II - Subsequence',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 427,
    acceptanceRate: 38,
    totalAttempts: 1600,
    tags: ['Dynamic Programming', 'Subsequence', 'HashMap'],
    description: `Given an integer array \`nums\`, return the number of all the arithmetic subsequences of \`nums\`.

A subsequence is a sequence that can be derived from the array by deleting some or no elements without changing the order of the remaining elements.

An arithmetic subsequence is a subsequence that forms an arithmetic progression, which is a sequence of numbers such that the difference between consecutive terms is constant. A subsequence of length 1 or 2 is trivially an arithmetic progression.

**Example 1:**
\`\`\`
Input: nums = [2, 4, 6, 8, 10]
Output: 7
Explanation: All arithmetic subsequences: [2,4,6], [4,6,8], [6,8,10], [2,4,6,8], [4,6,8,10], [2,4,6,8,10], [2,6,10]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [7, 10, 13, 14, 15, 16, 20]
Output: 12
\`\`\`

**Constraints:**
- 2 <= nums.length <= 1000
- -2^31 <= nums[i] <= 2^31 - 1`,
    code: `package main

func NumberOfArithmeticSlices(nums []int) int {
	n := len(nums)
	if n < 3 {
		return 0
	}

	// dp[i] is a map where dp[i][diff] = count of arithmetic sequences ending at index i with difference diff
	dp := make([]map[int64]int, n)
	for i := range dp {
		dp[i] = make(map[int64]int)
	}

	count := 0

	for i := 1; i < n; i++ {
		for j := 0; j < i; j++ {
			diff := int64(nums[i]) - int64(nums[j])

			// Extend existing sequences ending at j with this difference
			if cnt, exists := dp[j][diff]; exists {
				// All sequences of length >= 2 with this diff can be extended
				count += cnt
				dp[i][diff] += cnt
			}

			// Start a new 2-element sequence (j, i)
			dp[i][diff]++
		}
	}

	return count
}`,
    testCode: `package main

import "testing"

func TestNumberOfArithmeticSlices(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{2, 4, 6, 8, 10},
			want: 7,
		},
		{
			name: "example 2",
			nums: []int{7, 10, 13, 14, 15, 16, 20},
			want: 12,
		},
		{
			name: "simple progression",
			nums: []int{1, 2, 3},
			want: 1,
		},
		{
			name: "two elements",
			nums: []int{1, 2},
			want: 0,
		},
		{
			name: "all same",
			nums: []int{5, 5, 5, 5},
			want: 6,
		},
		{
			name: "no arithmetic sequence",
			nums: []int{1, 3, 5, 10},
			want: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := NumberOfArithmeticSlices(tt.nums)
			if got != tt.want {
				t.Errorf("NumberOfArithmeticSlices(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func NumberOfArithmeticSlices(nums []int) int {
	n := len(nums)
	if n < 3 {
		return 0
	}

	// dp[i] is a map where dp[i][diff] = count of arithmetic sequences ending at index i with difference diff
	dp := make([]map[int64]int, n)
	for i := range dp {
		dp[i] = make(map[int64]int)
	}

	count := 0

	for i := 1; i < n; i++ {
		for j := 0; j < i; j++ {
			diff := int64(nums[i]) - int64(nums[j])

			// Extend existing sequences ending at j with this difference
			if cnt, exists := dp[j][diff]; exists {
				// All sequences of length >= 2 with this diff can be extended
				count += cnt
				dp[i][diff] += cnt
			}

			// Start a new 2-element sequence (j, i)
			dp[i][diff]++
		}
	}

	return count
}`,
    hints: [
      'Use dp[i][diff] to store the count of arithmetic subsequences ending at index i with common difference diff.',
      'For each pair (j, i) where j < i, compute diff = nums[i] - nums[j].',
      'If there are existing sequences ending at j with difference diff, extend them all to i.',
      'Always add 1 to dp[i][diff] to account for the new 2-element sequence (j, i).',
      'A subsequence becomes a valid arithmetic slices once it has length >= 3.',
    ],
    requires: [],
    relatedProblems: ['lc_413_arithmetic_slices'],
  },
  {
    id: 'lc_1312_minimum_insertion_steps_to_make_a_string_palindrome',
    title: 'Minimum Insertion Steps to Make a String Palindrome',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 428,
    acceptanceRate: 66,
    totalAttempts: 1900,
    tags: ['Dynamic Programming', 'String', 'Palindrome'],
    description: `Given a string \`s\`. In one step you can insert any character at any index of the string.

Return the minimum number of steps to make \`s\` palindrome.

A palindrome String is one that reads the same backward as well as forward.

**Example 1:**
\`\`\`
Input: s = "zzazz"
Output: 0
Explanation: The string "zzazz" is already palindrome we don't need any insertions.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "mbadm"
Output: 2
Explanation: String can become "mdbabdm" or "dbbabbd" by 2 insertions.
\`\`\`

**Example 3:**
\`\`\`
Input: s = "leetcode"
Output: 5
Explanation: Inserting 5 characters the string becomes "leetcodocteel".
\`\`\`

**Constraints:**
- 1 <= s.length <= 500
- s consists of lowercase English letters`,
    code: `package main

func MinInsertions(s string) int {
	// The minimum number of insertions = length - LPS
	// where LPS is the longest palindromic subsequence
	// LPS(s) = LCS(s, reverse(s))
	reversed := reverseString(s)
	lps := longestCommonSubsequenceLength(s, reversed)
	return len(s) - lps
}

func longestCommonSubsequenceLength(s1, s2 string) int {
	m, n := len(s1), len(s2)
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if s1[i-1] == s2[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}

	return dp[m][n]
}

func reverseString(s string) string {
	runes := []rune(s)
	for i, j := 0, len(runes)-1; i < j; i, j = i+1, j-1 {
		runes[i], runes[j] = runes[j], runes[i]
	}
	return string(runes)
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMinInsertions(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "already palindrome",
			s:    "zzazz",
			want: 0,
		},
		{
			name: "example 2",
			s:    "mbadm",
			want: 2,
		},
		{
			name: "example 3",
			s:    "leetcode",
			want: 5,
		},
		{
			name: "single char",
			s:    "a",
			want: 0,
		},
		{
			name: "two same",
			s:    "aa",
			want: 0,
		},
		{
			name: "two different",
			s:    "ab",
			want: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinInsertions(tt.s)
			if got != tt.want {
				t.Errorf("MinInsertions(%q) = %d, want %d", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MinInsertions(s string) int {
	// The minimum number of insertions = length - LPS
	// where LPS is the longest palindromic subsequence
	// LPS(s) = LCS(s, reverse(s))
	reversed := reverseString(s)
	lps := longestCommonSubsequenceLength(s, reversed)
	return len(s) - lps
}

func longestCommonSubsequenceLength(s1, s2 string) int {
	m, n := len(s1), len(s2)
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if s1[i-1] == s2[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}

	return dp[m][n]
}

func reverseString(s string) string {
	runes := []rune(s)
	for i, j := 0, len(runes)-1; i < j; i, j = i+1, j-1 {
		runes[i], runes[j] = runes[j], runes[i]
	}
	return string(runes)
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'The minimum number of insertions to make a string palindrome equals the length minus the longest palindromic subsequence (LPS).',
      'LPS of a string = LCS(s, reverse(s)).',
      'Use dynamic programming to compute LCS.',
      'dp[i][j] = longest common subsequence length of s1[0:i] and s2[0:j].',
      'Answer = len(s) - LCS(s, reverse(s)).',
    ],
    requires: [],
    relatedProblems: ['lc_516_longest_palindromic_subsequence'],
  },
  {
    id: 'lc_1000_minimum_cost_to_merge_stones',
    title: 'Minimum Cost to Merge Stones',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 429,
    acceptanceRate: 48,
    totalAttempts: 1500,
    tags: ['Dynamic Programming', 'Interval DP', 'Memoization'],
    description: `There are n piles of stones arranged in a row. The cost of merging a group of consecutive piles into one pile is the sum of stones in those piles.

Merge the stones so that there is only 1 pile remaining. But you are only allowed to merge \`k\` consecutive piles at a time. Return the minimum cost to merge all piles of stones into one pile. If it is impossible, return -1.

**Example 1:**
\`\`\`
Input: stones = [3,2,4,1], k = 2
Output: 20
Explanation: Merge [3,2] -> cost 5. Merge [4,1] -> cost 5. Merge [5,5] -> cost 10. Total cost 20.
\`\`\`

**Example 2:**
\`\`\`
Input: stones = [3,2,4,1], k = 3
Output: -1
Explanation: After any merge, there are 2 piles left. We cannot merge exactly 3 piles, so it's impossible to merge to 1 pile.
\`\`\`

**Constraints:**
- n == stones.length
- 1 <= n <= 30
- 1 <= k <= n
- 1 <= stones[i] <= 100`,
    code: `'lc_1000_minimum_cost_to_merge_stones',
    title: 'Minimum Cost to Merge Stones',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 429,
    acceptanceRate: 48,
    totalAttempts: 1500,
    tags: ['Dynamic Programming', 'Interval DP', 'Memoization'],
    description: `There are n piles of stones arranged in a row. The cost of merging a group of consecutive piles into one pile is the sum of stones in those piles.

Merge the stones so that there is only 1 pile remaining. But you are only allowed to merge \`k\` consecutive piles at a time. Return the minimum cost to merge all piles of stones into one pile. If it is impossible, return -1.

**Example 1:**
\`\`\`
Input: stones = [3,2,4,1], k = 2
Output: 20
Explanation: Merge [3,2] -> cost 5. Merge [4,1] -> cost 5. Merge [5,5] -> cost 10. Total cost 20.
\`\`\`

**Example 2:**
\`\`\`
Input: stones = [3,2,4,1], k = 3
Output: -1
Explanation: After any merge, there are 2 piles left. We cannot merge exactly 3 piles, so it's impossible to merge to 1 pile.
\`\`\`

**Constraints:**
- n == stones.length
- 1 <= n <= 30
- 1 <= k <= n
- 1 <= stones[i] <= 100`,
    code: `package main

func MergeStones(stones []int, k int) int {
	// TODO: Return minimum cost to merge all stones into 1 pile (merge k consecutive at a time)
	// Use dp[i][j][m] = min cost to merge stones[i:j+1] into m piles
	// If (j-i)%(k-1) != 0, impossible to merge into 1 pile
	return -1
}

func main() {
	println(MergeStones([]int{3, 2, 4, 1}, 2))   // Expected: 20
	println(MergeStones([]int{3, 2, 4, 1}, 3))   // Expected: -1
	println(MergeStones([]int{1}, 1))            // Expected: 0
	println(MergeStones([]int{1, 1}, 2))         // Expected: 2
}`,
    testCode: `package main

import "testing"

func TestMergeStones(t *testing.T) {
	tests := []struct {
		name   string
		stones []int
		k      int
		want   int
	}{
		{
			name:   "example 1",
			stones: []int{3, 2, 4, 1},
			k:      2,
			want:   20,
		},
		{
			name:   "example 2",
			stones: []int{3, 2, 4, 1},
			k:      3,
			want:   -1,
		},
		{
			name:   "single stone",
			stones: []int{1},
			k:      1,
			want:   0,
		},
		{
			name:   "two stones k=2",
			stones: []int{1, 1},
			k:      2,
			want:   2,
		},
		{
			name:   "all same",
			stones: []int{1, 1, 1},
			k:      3,
			want:   3,
		},
		{
			name:   "impossible merge",
			stones: []int{1, 2, 3},
			k:      2,
			want:   -1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MergeStones(tt.stones, tt.k)
			if got != tt.want {
				t.Errorf("MergeStones(%v, %d) = %d, want %d", tt.stones, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: ``,
    testCode: `package main

import "testing"

func TestMergeStones(t *testing.T) {
	tests := []struct {
		name   string
		stones []int
		k      int
		want   int
	}{
		{
			name:   "example 1",
			stones: []int{3, 2, 4, 1},
			k:      2,
			want:   20,
		},
		{
			name:   "example 2",
			stones: []int{3, 2, 4, 1},
			k:      3,
			want:   -1,
		},
		{
			name:   "single stone",
			stones: []int{1},
			k:      1,
			want:   0,
		},
		{
			name:   "two stones k=2",
			stones: []int{1, 1},
			k:      2,
			want:   2,
		},
		{
			name:   "all same",
			stones: []int{1, 1, 1},
			k:      3,
			want:   3,
		},
		{
			name:   "impossible merge",
			stones: []int{1, 2, 3},
			k:      2,
			want:   -1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MergeStones(tt.stones, tt.k)
			if got != tt.want {
				t.Errorf("MergeStones(%v, %d) = %d, want %d", tt.stones, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MergeStones(stones []int, k int) int {
	n := len(stones)

	// Check if it's possible to merge into 1 pile
	if (n-1)%(k-1) != 0 {
		return -1
	}

	// Prefix sum for quick range sum calculation
	prefixSum := make([]int, n+1)
	for i := 0; i < n; i++ {
		prefixSum[i+1] = prefixSum[i] + stones[i]
	}

	// dp[i][j][m] = minimum cost to merge stones[i:j+1] into m piles
	dp := make([][][]int, n)
	for i := range dp {
		dp[i] = make([][]int, n)
		for j := range dp[i] {
			dp[j] = make([]int, k+1)
			for m := range dp[j] {
				dp[j][m] = 1<<31 - 1 // Initialize with max int
			}
		}
	}

	// Base case: 1 pile already
	for i := 0; i < n; i++ {
		dp[i][i][1] = 0
	}

	// Fill dp table by increasing interval length
	for len := 2; len <= n; len++ {
		for i := 0; i <= n-len; i++ {
			j := i + len - 1

			// Try to merge into m piles
			for m := 2; m <= k; m++ {
				// Split at position mid: left part becomes 1 pile, right part becomes m-1 piles
				for mid := i; mid < j; mid += k - 1 {
					dp[i][j][m] = min(dp[i][j][m], dp[i][mid][1]+dp[mid+1][j][m-1])
				}
			}

			// Merge m piles into 1 pile: cost = m piles cost + sum of range
			dp[i][j][1] = dp[i][j][k] + (prefixSum[j+1] - prefixSum[i])
		}
	}

	return dp[0][n-1][1]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Check if merging is possible: (n-1) % (k-1) must equal 0.',
      'Use dp[i][j][m] = minimum cost to merge stones[i:j+1] into m piles.',
      'Base case: dp[i][i][1] = 0 (single stone is already 1 pile).',
      'To merge into m piles: split at mid, left becomes 1 pile, right becomes m-1 piles.',
      'To merge m piles into 1: cost = dp[i][j][k] + sum(stones[i:j+1]).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_1106_parsing_a_boolean_expression',
    title: 'Parsing A Boolean Expression',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 430,
    acceptanceRate: 73,
    totalAttempts: 2400,
    tags: ['Dynamic Programming', 'Recursion', 'String Parsing'],
    description: `Return the evaluated result of the given boolean expression.

A boolean expression is an expression composed of variables, operators (\`!\`, \`&\`, \`|\`), and brackets (\'(\', \')\').

- \`!\` (NOT) returns the opposite boolean value.
- \`&\` (AND) returns true only if both operands are true.
- \`|\` (OR) returns true if at least one operand is true.

Variables are represented by lowercase letters and are always assigned to true.

**Example 1:**
\`\`\`
Input: expression = "!(f)"
Output: false
\`\`\`

**Example 2:**
\`\`\`
Input: expression = "|(f,t)"
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: expression = "&(|(f,f,t),!(r,f,t))"
Output: false
\`\`\`

**Constraints:**
- 1 <= expression.length <= 2 * 10^4
- expression[i] is one of: {'(', ')', ',', '!', '&', '|', 'a'-'z'}
- Exactly one valid boolean expression is given`,
    code: `package main

func ParseBoolExpr(expression string) bool {
	var parse func(int) (bool, int)

	parse = func(i int) (bool, int) {
		// Base case: variable (a-z always evaluates to true)
		if expression[i] >= 'a' && expression[i] <= 'z' {
			return true, i + 1
		}

		// Operator: !, &, |
		op := expression[i]
		i += 2 // Skip operator and opening '('

		var results []bool

		// Parse subexpressions until we hit ')'
		for expression[i] != ')' {
			if expression[i] == ',' {
				i++
				continue
			}

			var result bool
			result, i = parse(i)
			results = append(results, result)
		}

		i++ // Skip closing ')'

		// Apply operator
		if op == '!' {
			return !results[0], i
		} else if op == '&' {
			// AND: all must be true
			for _, r := range results {
				if !r {
					return false, i
				}
			}
			return true, i
		} else { // op == '|'
			// OR: at least one must be true
			for _, r := range results {
				if r {
					return true, i
				}
			}
			return false, i
		}
	}

	result, _ := parse(0)
	return result
}`,
    testCode: `package main

import "testing"

func TestParseBoolExpr(t *testing.T) {
	tests := []struct {
		name       string
		expression string
		want       bool
	}{
		{
			name:       "example 1",
			expression: "!(f)",
			want:       true,
		},
		{
			name:       "example 2",
			expression: "|(f,t)",
			want:       true,
		},
		{
			name:       "example 3",
			expression: "&(|(f,f,t),!(r,f,t))",
			want:       false,
		},
		{
			name:       "single variable",
			expression: "t",
			want:       true,
		},
		{
			name:       "and true",
			expression: "&(t,t,t)",
			want:       true,
		},
		{
			name:       "or false",
			expression: "|(f,f,f)",
			want:       false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ParseBoolExpr(tt.expression)
			if got != tt.want {
				t.Errorf("ParseBoolExpr(%q) = %v, want %v", tt.expression, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func ParseBoolExpr(expression string) bool {
	var parse func(int) (bool, int)

	parse = func(i int) (bool, int) {
		// Base case: variable (a-z always evaluates to true)
		if expression[i] >= 'a' && expression[i] <= 'z' {
			return true, i + 1
		}

		// Operator: !, &, |
		op := expression[i]
		i += 2 // Skip operator and opening '('

		var results []bool

		// Parse subexpressions until we hit ')'
		for expression[i] != ')' {
			if expression[i] == ',' {
				i++
				continue
			}

			var result bool
			result, i = parse(i)
			results = append(results, result)
		}

		i++ // Skip closing ')'

		// Apply operator
		if op == '!' {
			return !results[0], i
		} else if op == '&' {
			// AND: all must be true
			for _, r := range results {
				if !r {
					return false, i
				}
			}
			return true, i
		} else { // op == '|'
			// OR: at least one must be true
			for _, r := range results {
				if r {
					return true, i
				}
			}
			return false, i
		}
	}

	result, _ := parse(0)
	return result
}`,
    hints: [
      'Use recursive descent parsing: parse(i) returns the boolean result and the next index to parse.',
      'Base case: if character is a variable (a-z), it evaluates to true.',
      'For operators, skip the operator and \'(\', parse all subexpressions separated by commas, skip \')\', apply the operator.',
      'NOT (!): return negation of the single operand.',
      'AND (&): return true only if all operands are true.',
      'OR (|): return true if any operand is true.',
    ],
    requires: [],
    relatedProblems: [],
  },
]
