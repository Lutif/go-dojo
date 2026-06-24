import { Problem } from '../types'

export const PROBLEMS_STRING_PATTERN_MATCHING_491_505: Problem[] = [
  {
    id: 'lc_491_wildcard_matching',
    title: 'Wildcard Matching',
    category: 'Strings',
    difficulty: 'hard',
    order: 491,
    acceptanceRate: 28,
    totalAttempts: 4200,
    tags: ['String', 'Pattern Matching', 'Dynamic Programming', 'Greedy'],
    description: `Implement wildcard pattern matching with support for '?' and '*' where:
- '?' Matches any single character.
- '*' Matches any sequence of characters (including the empty sequence).

Given an input string \`s\` and a pattern \`p\`, implement wildcard matching that returns true if the input string matches the entire pattern.

**Example 1:**
\`\`\`
Input: s = "aa", p = "a"
Output: false
Explanation: "a" does not match the entire string "aa".
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aa", p = "*"
Output: true
Explanation: '*' matches any sequence of characters.
\`\`\`

**Example 3:**
\`\`\`
Input: s = "cb", p = "?a"
Output: false
Explanation: '?' matches 'c', but the pattern requires 'a' next.
\`\`\`

**Constraints:**
- 0 <= s.length <= 2000
- 0 <= p.length <= 2000
- s and p only contain lowercase English letters and the characters '?' and '*'.`,
    code: `package main

// isMatch implements wildcard pattern matching with greedy backtracking.
// Time: O(s*p) worst case, Space: O(1)
func isMatch(s string, p string) bool {
	sLen, pLen := len(s), len(p)
	sIdx, pIdx := 0, 0
	starIdx, matchIdx := -1, -1

	for sIdx < sLen {
		// Characters match or pattern has '?'
		if pIdx < pLen && (p[pIdx] == '?' || s[sIdx] == p[pIdx]) {
			sIdx++
			pIdx++
		} else if pIdx < pLen && p[pIdx] == '*' {
			// Remember star position for potential backtracking
			starIdx = pIdx
			matchIdx = sIdx
			pIdx++
		} else if starIdx != -1 {
			// Backtrack: match one more character with the last '*'
			pIdx = starIdx + 1
			matchIdx++
			sIdx = matchIdx
		} else {
			return false
		}
	}

	// Check remaining characters in pattern (should all be '*')
	for pIdx < pLen && p[pIdx] == '*' {
		pIdx++
	}

	return pIdx == pLen
}`,
    testCode: `package main

import "testing"

func TestIsMatch(t *testing.T) {
	tests := []struct {
		name string
		s    string
		p    string
		want bool
	}{
		{
			name: "simple_star_match",
			s:    "aa",
			p:    "*",
			want: true,
		},
		{
			name: "question_mark_single",
			s:    "aa",
			p:    "a",
			want: false,
		},
		{
			name: "question_mark_match",
			s:    "cb",
			p:    "?a",
			want: false,
		},
		{
			name: "complex_pattern",
			s:    "mississippi",
			p:    "m*iss*p*..",
			want: false,
		},
		{
			name: "star_at_end",
			s:    "aa",
			p:    "*a",
			want: true,
		},
		{
			name: "star_in_middle",
			s:    "acdcb",
			p:    "a*c?b",
			want: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := isMatch(tt.s, tt.p)
			if got != tt.want {
				t.Errorf("isMatch(%q, %q) = %v, want %v", tt.s, tt.p, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// isMatch implements wildcard pattern matching with greedy backtracking.
// Time: O(s*p) worst case, Space: O(1)
func isMatch(s string, p string) bool {
	sLen, pLen := len(s), len(p)
	sIdx, pIdx := 0, 0
	starIdx, matchIdx := -1, -1

	for sIdx < sLen {
		// Characters match or pattern has '?'
		if pIdx < pLen && (p[pIdx] == '?' || s[sIdx] == p[pIdx]) {
			sIdx++
			pIdx++
		} else if pIdx < pLen && p[pIdx] == '*' {
			// Remember star position for potential backtracking
			starIdx = pIdx
			matchIdx = sIdx
			pIdx++
		} else if starIdx != -1 {
			// Backtrack: match one more character with the last '*'
			pIdx = starIdx + 1
			matchIdx++
			sIdx = matchIdx
		} else {
			return false
		}
	}

	// Check remaining characters in pattern (should all be '*')
	for pIdx < pLen && p[pIdx] == '*' {
		pIdx++
	}

	return pIdx == pLen
}`,
    hints: [
      'Use two pointers to track position in string and pattern.',
      'When you encounter a \'*\', remember its position and the current string position. This allows backtracking if the match fails later.',
      'If characters don\'t match and no \'*\' was seen before, the match fails. Otherwise, backtrack to the last \'*\' and try matching one more character.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_492_regular_expression',
    title: 'Regular Expression Matching',
    category: 'Strings',
    difficulty: 'hard',
    order: 492,
    acceptanceRate: 27,
    totalAttempts: 3800,
    tags: ['String', 'Pattern Matching', 'Dynamic Programming', 'Recursion'],
    description: `Given an input string \`s\` and a pattern \`p\`, implement regular expression matching with support for '.' and '*' where:
- '.' Matches any single character.
- '*' Matches zero or more of the preceding element.

The matching should cover the entire input string (not partial).

**Example 1:**
\`\`\`
Input: s = "aa", p = "a"
Output: false
Explanation: "a" does not match the entire string "aa".
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aa", p = "a*"
Output: true
Explanation: '*' means zero or more of the preceding element, 'a'.
Since we can match "aa" with "a*".
\`\`\`

**Example 3:**
\`\`\`
Input: s = "ab", p = ".*"
Output: true
Explanation: ".*" means "zero or more (*) of any character (.)".
\`\`\`

**Constraints:**
- 1 <= s.length <= 20
- 1 <= p.length <= 30
- s contains only lowercase letters.
- p contains only lowercase letters, '.', and '*'.`,
    code: `package main

// isMatch uses dynamic programming to match regex patterns.
// dp[i][j] = true if s[0:i] matches p[0:j]
// Time: O(s*p), Space: O(s*p)
func isMatch(s string, p string) bool {
	m, n := len(s), len(p)
	dp := make([][]bool, m+1)
	for i := range dp {
		dp[i] = make([]bool, n+1)
	}

	// Empty pattern matches empty string
	dp[0][0] = true

	// Handle patterns like a*, a*b*, etc. that can match empty string
	for j := 1; j <= n; j++ {
		if p[j-1] == '*' && dp[0][j-2] {
			dp[0][j] = true
		}
	}

	// Fill the DP table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if p[j-1] == '*' {
				// '*' can match zero of preceding: dp[i][j-2]
				// or one/more of preceding: dp[i-1][j] if s[i-1] matches p[j-2]
				dp[i][j] = dp[i][j-2]
				if p[j-2] == '.' || p[j-2] == s[i-1] {
					dp[i][j] = dp[i][j] || dp[i-1][j]
				}
			} else if p[j-1] == '.' || p[j-1] == s[i-1] {
				// '.' or exact character match
				dp[i][j] = dp[i-1][j-1]
			}
		}
	}

	return dp[m][n]
}`,
    testCode: `package main

import "testing"

func TestIsMatch_Regex(t *testing.T) {
	tests := []struct {
		name string
		s    string
		p    string
		want bool
	}{
		{
			name: "single_char_no_match",
			s:    "aa",
			p:    "a",
			want: false,
		},
		{
			name: "star_zero_match",
			s:    "aa",
			p:    "a*",
			want: true,
		},
		{
			name: "dot_star_any",
			s:    "ab",
			p:    ".*",
			want: true,
		},
		{
			name: "complex_match",
			s:    "mississippi",
			p:    "mis*is*p*.",
			want: false,
		},
		{
			name: "dot_single",
			s:    "ab",
			p:    ".",
			want: false,
		},
		{
			name: "multiple_stars",
			s:    "a",
			p:    "a*a*a*a*b",
			want: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := isMatch(tt.s, tt.p)
			if got != tt.want {
				t.Errorf("isMatch(%q, %q) = %v, want %v", tt.s, tt.p, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// isMatch uses dynamic programming to match regex patterns.
// dp[i][j] = true if s[0:i] matches p[0:j]
// Time: O(s*p), Space: O(s*p)
func isMatch(s string, p string) bool {
	m, n := len(s), len(p)
	dp := make([][]bool, m+1)
	for i := range dp {
		dp[i] = make([]bool, n+1)
	}

	// Empty pattern matches empty string
	dp[0][0] = true

	// Handle patterns like a*, a*b*, etc. that can match empty string
	for j := 1; j <= n; j++ {
		if p[j-1] == '*' && dp[0][j-2] {
			dp[0][j] = true
		}
	}

	// Fill the DP table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if p[j-1] == '*' {
				// '*' can match zero of preceding: dp[i][j-2]
				// or one/more of preceding: dp[i-1][j] if s[i-1] matches p[j-2]
				dp[i][j] = dp[i][j-2]
				if p[j-2] == '.' || p[j-2] == s[i-1] {
					dp[i][j] = dp[i][j] || dp[i-1][j]
				}
			} else if p[j-1] == '.' || p[j-1] == s[i-1] {
				// '.' or exact character match
				dp[i][j] = dp[i-1][j-1]
			}
		}
	}

	return dp[m][n]
}`,
    hints: [
      'Think of this as a dynamic programming problem where dp[i][j] represents whether s[0:i] matches p[0:j].',
      'Base case: empty string matches empty pattern. Empty string can match patterns ending with * (like "a*", "ab*c*").',
      'For each position, if the current characters match or pattern has \'.\', copy the diagonal result. If pattern has \'*\', it can match zero occurrences (use dp[i][j-2]) or one/more (use dp[i-1][j] if preceding matches).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_493_strstr_implement',
    title: 'Implement strStr()',
    category: 'Strings',
    difficulty: 'easy',
    order: 493,
    acceptanceRate: 44,
    totalAttempts: 2100,
    tags: ['String', 'Pattern Matching', 'KMP'],
    description: `Return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.

**Clarification:**
What should we return when needle is an empty string? This is a good question to ask during an interview.

For the purpose of this problem, return 0 when needle is an empty string. This is consistent with C's strstr() and Java's indexOf() function.

**Example 1:**
\`\`\`
Input: haystack = "hello", needle = "ll"
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: haystack = "aaaaa", needle = "bba"
Output: -1
\`\`\`

**Example 3:**
\`\`\`
Input: haystack = "", needle = ""
Output: 0
\`\`\`

**Constraints:**
- 0 <= haystack.length, needle.length <= 5000
- haystack and needle consist of only lowercase English characters.`,
    code: `package main

// strStr implements efficient pattern search using KMP algorithm.
// Time: O(n + m), Space: O(m) where n = len(haystack), m = len(needle)
func strStr(haystack string, needle string) int {
	if len(needle) == 0 {
		return 0
	}
	if len(haystack) < len(needle) {
		return -1
	}

	// Build KMP failure function
	failure := buildFailure(needle)

	j := 0
	for i := 0; i < len(haystack); i++ {
		for j > 0 && haystack[i] != needle[j] {
			j = failure[j-1]
		}
		if haystack[i] == needle[j] {
			j++
		}
		if j == len(needle) {
			return i - len(needle) + 1
		}
	}

	return -1
}

// buildFailure constructs the KMP failure function.
func buildFailure(pattern string) []int {
	failure := make([]int, len(pattern))
	j := 0
	for i := 1; i < len(pattern); i++ {
		for j > 0 && pattern[i] != pattern[j] {
			j = failure[j-1]
		}
		if pattern[i] == pattern[j] {
			j++
		}
		failure[i] = j
	}
	return failure
}`,
    testCode: `package main

import "testing"

func TestStrStr(t *testing.T) {
	tests := []struct {
		name    string
		haystack string
		needle  string
		want    int
	}{
		{
			name:     "found_in_middle",
			haystack: "hello",
			needle:   "ll",
			want:     2,
		},
		{
			name:     "not_found",
			haystack: "aaaaa",
			needle:   "bba",
			want:     -1,
		},
		{
			name:     "empty_needle",
			haystack: "",
			needle:   "",
			want:     0,
		},
		{
			name:     "empty_haystack",
			haystack: "",
			needle:   "a",
			want:     -1,
		},
		{
			name:     "at_beginning",
			haystack: "hello",
			needle:   "he",
			want:     0,
		},
		{
			name:     "entire_string",
			haystack: "hello",
			needle:   "hello",
			want:     0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := strStr(tt.haystack, tt.needle)
			if got != tt.want {
				t.Errorf("strStr(%q, %q) = %d, want %d", tt.haystack, tt.needle, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// strStr implements efficient pattern search using KMP algorithm.
// Time: O(n + m), Space: O(m) where n = len(haystack), m = len(needle)
func strStr(haystack string, needle string) int {
	if len(needle) == 0 {
		return 0
	}
	if len(haystack) < len(needle) {
		return -1
	}

	// Build KMP failure function
	failure := buildFailure(needle)

	j := 0
	for i := 0; i < len(haystack); i++ {
		for j > 0 && haystack[i] != needle[j] {
			j = failure[j-1]
		}
		if haystack[i] == needle[j] {
			j++
		}
		if j == len(needle) {
			return i - len(needle) + 1
		}
	}

	return -1
}

// buildFailure constructs the KMP failure function.
func buildFailure(pattern string) []int {
	failure := make([]int, len(pattern))
	j := 0
	for i := 1; i < len(pattern); i++ {
		for j > 0 && pattern[i] != pattern[j] {
			j = failure[j-1]
		}
		if pattern[i] == pattern[j] {
			j++
		}
		failure[i] = j
	}
	return failure
}`,
    hints: [
      'The naive solution scans haystack and checks if each position starts with needle. This is O(n*m).',
      'KMP (Knuth-Morris-Pratt) algorithm avoids redundant comparisons by using a failure function that tells you how far back to jump when a mismatch occurs.',
      'Build a failure function (or partial match table) for the needle that identifies the longest proper prefix that is also a suffix at each position.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_494_find_all_anagrams',
    title: 'Find All Anagrams in a String',
    category: 'Strings',
    difficulty: 'medium',
    order: 494,
    acceptanceRate: 52,
    totalAttempts: 2800,
    tags: ['String', 'Pattern Matching', 'Sliding Window', 'Hash Map'],
    description: `Given two strings \`s\` and \`p\`, return an array of all the start indices of \`p\`'s anagrams in \`s\`. You may return the answer in any order.

An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.

**Example 1:**
\`\`\`
Input: s = "cbaebabacd", p = "abc"
Output: [0,6]
Explanation:
The substring with start index 0 is "cba", which is an anagram of "abc".
The substring with start index 6 is "bac", which is an anagram of "abc".
\`\`\`

**Example 2:**
\`\`\`
Input: s = "abab", p = "ab"
Output: [0,1,2]
Explanation:
The substring with start index 0 is "ab", which is an anagram of "ab".
The substring with start index 1 is "ba", which is an anagram of "ab".
The substring with start index 2 is "ab", which is an anagram of "ab".
\`\`\`

**Constraints:**
- 1 <= s.length, p.length <= 3 * 10^4
- s and p consist of lowercase English letters.`,
    code: `package main

// findAnagrams finds all start indices of anagrams of p in s.
// Time: O(n) where n = len(s), Space: O(1) (26 lowercase letters max)
func findAnagrams(s string, p string) []int {
	if len(p) > len(s) {
		return []int{}
	}

	result := []int{}
	pCount := [26]int{}
	windowCount := [26]int{}

	// Count characters in p
	for _, c := range p {
		pCount[c-'a']++
	}

	// Sliding window
	for i := 0; i < len(s); i++ {
		// Add new character to window
		windowCount[s[i]-'a']++

		// Remove character that slid out of window
		if i >= len(p) {
			windowCount[s[i-len(p)]-'a']--
		}

		// Check if window matches p's anagram
		if windowCount == pCount {
			result = append(result, i-len(p)+1)
		}
	}

	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestFindAnagrams(t *testing.T) {
	tests := []struct {
		name string
		s    string
		p    string
		want []int
	}{
		{
			name: "basic",
			s:    "cbaebabacd",
			p:    "abc",
			want: []int{0, 6},
		},
		{
			name: "overlapping",
			s:    "abab",
			p:    "ab",
			want: []int{0, 1, 2},
		},
		{
			name: "no_match",
			s:    "eidhbwsuffgdno",
			p:    "ab",
			want: []int{},
		},
		{
			name: "single_char",
			s:    "aa",
			p:    "a",
			want: []int{0, 1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := findAnagrams(tt.s, tt.p)
			slices.Sort(got)
			slices.Sort(tt.want)
			if !slices.Equal(got, tt.want) {
				t.Errorf("findAnagrams(%q, %q) = %v, want %v", tt.s, tt.p, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// findAnagrams finds all start indices of anagrams of p in s.
// Time: O(n) where n = len(s), Space: O(1) (26 lowercase letters max)
func findAnagrams(s string, p string) []int {
	if len(p) > len(s) {
		return []int{}
	}

	result := []int{}
	pCount := [26]int{}
	windowCount := [26]int{}

	// Count characters in p
	for _, c := range p {
		pCount[c-'a']++
	}

	// Sliding window
	for i := 0; i < len(s); i++ {
		// Add new character to window
		windowCount[s[i]-'a']++

		// Remove character that slid out of window
		if i >= len(p) {
			windowCount[s[i-len(p)]-'a']--
		}

		// Check if window matches p's anagram
		if windowCount == pCount {
			result = append(result, i-len(p)+1)
		}
	}

	return result
}`,
    hints: [
      'Use a sliding window of size len(p) over string s.',
      'Maintain a frequency array (or map) for characters in the current window.',
      'Compare the window\'s frequency array with p\'s frequency array. When they match, you found an anagram.',
      'Slide the window one character at a time: add new character to the right, remove character that left from the left.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_495_shortest_palindrome',
    title: 'Shortest Palindrome',
    category: 'Strings',
    difficulty: 'hard',
    order: 495,
    acceptanceRate: 32,
    totalAttempts: 1900,
    tags: ['String', 'Pattern Matching', 'KMP', 'Palindrome'],
    description: `Given a string s, you can add characters in front of it to make it a palindrome. Find the shortest palindrome you can create this way.

**Example 1:**
\`\`\`
Input: s = "bab"
Output: "bab"
Explanation: "bab" is already a palindrome.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "abcd"
Output: "dcbabcd"
Explanation: We add "dcb" in front to create "dcbabcd" which is a palindrome.
\`\`\`

**Constraints:**
- 0 <= s.length <= 5 * 10^4
- s consists of lowercase English letters only.`,
    code: `package main

// shortestPalindrome uses KMP to find longest palindrome prefix.
// Time: O(n), Space: O(n)
func shortestPalindrome(s string) string {
	if len(s) == 0 {
		return ""
	}

	// Create combined string: s + "#" + reverse(s)
	reverse := ""
	for i := len(s) - 1; i >= 0; i-- {
		reverse += string(s[i])
	}

	combined := s + "#" + reverse

	// Build KMP failure function
	failure := buildFailureFunction(combined)

	// The value at the end tells us the longest palindrome prefix
	longestPalindromePrefix := failure[len(combined)-1]

	// Add reverse of non-palindrome suffix to front
	toAdd := s[longestPalindromePrefix:]
	result := ""
	for i := len(toAdd) - 1; i >= 0; i-- {
		result += string(toAdd[i])
	}

	return result + s
}

// buildFailureFunction constructs KMP failure function.
func buildFailureFunction(s string) []int {
	failure := make([]int, len(s))
	j := 0
	for i := 1; i < len(s); i++ {
		for j > 0 && s[i] != s[j] {
			j = failure[j-1]
		}
		if s[i] == s[j] {
			j++
		}
		failure[i] = j
	}
	return failure
}`,
    testCode: `package main

import "testing"

func TestShortestPalindrome(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want string
	}{
		{
			name: "already_palindrome",
			s:    "bab",
			want: "bab",
		},
		{
			name: "simple_add",
			s:    "abcd",
			want: "dcbabcd",
		},
		{
			name: "empty",
			s:    "",
			want: "",
		},
		{
			name: "single_char",
			s:    "a",
			want: "a",
		},
		{
			name: "two_chars",
			s:    "ab",
			want: "bab",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := shortestPalindrome(tt.s)
			if got != tt.want {
				t.Errorf("shortestPalindrome(%q) = %q, want %q", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// shortestPalindrome uses KMP to find longest palindrome prefix.
// Time: O(n), Space: O(n)
func shortestPalindrome(s string) string {
	if len(s) == 0 {
		return ""
	}

	// Create combined string: s + "#" + reverse(s)
	reverse := ""
	for i := len(s) - 1; i >= 0; i-- {
		reverse += string(s[i])
	}

	combined := s + "#" + reverse

	// Build KMP failure function
	failure := buildFailureFunction(combined)

	// The value at the end tells us the longest palindrome prefix
	longestPalindromePrefix := failure[len(combined)-1]

	// Add reverse of non-palindrome suffix to front
	toAdd := s[longestPalindromePrefix:]
	result := ""
	for i := len(toAdd) - 1; i >= 0; i-- {
		result += string(toAdd[i])
	}

	return result + s
}

// buildFailureFunction constructs KMP failure function.
func buildFailureFunction(s string) []int {
	failure := make([]int, len(s))
	j := 0
	for i := 1; i < len(s); i++ {
		for j > 0 && s[i] != s[j] {
			j = failure[j-1]
		}
		if s[i] == s[j] {
			j++
		}
		failure[i] = j
	}
	return failure
}`,
    hints: [
      'The goal is to find the longest palindrome that starts at index 0 of the string.',
      'Create a combined string: original + "#" + reverse(original). The delimiter prevents false matches.',
      'Use KMP algorithm on this combined string. The failure value at the end indicates the longest palindrome prefix.',
      'Append the reverse of the remaining non-palindrome suffix to the front.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_496_word_search_2',
    title: 'Word Search II',
    category: 'Strings',
    difficulty: 'hard',
    order: 496,
    acceptanceRate: 34,
    totalAttempts: 2200,
    tags: ['String', 'Pattern Matching', 'Trie', 'Backtracking', 'Grid'],
    description: `Given an m x n board of characters and a list of strings words, return all words that exist in the board. Each word must be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once in one word.

**Example:**
\`\`\`
Input: board = [["o","a","a"],["e","t","a"],["t","a","n"]], words = ["oath","pea","eat","rain"]
Output: ["eat","oath"]
\`\`\`

**Constraints:**
- m == board.length
- n == board[i].length
- 1 <= m, n <= 12
- board[i][j] is a lowercase English letter.
- 1 <= words.length <= 3 * 10^4
- 1 <= words[i].length <= 10
- words[i] consists of lowercase English letters.
- All the strings of words are unique.`,
    code: `package main

type TrieNode struct {
	children map[byte]*TrieNode
	word     string
}

// findWords finds all words from board using Trie-based backtracking.
// Time: O(N * 4^L) where N = board size, L = max word length
// Space: O(sum of word lengths) for Trie
func findWords(board [][]byte, words []string) []string {
	// Build Trie
	root := &TrieNode{children: make(map[byte]*TrieNode)}
	for _, word := range words {
		node := root
		for i := 0; i < len(word); i++ {
			c := word[i]
			if node.children[c] == nil {
				node.children[c] = &TrieNode{children: make(map[byte]*TrieNode)}
			}
			node = node.children[c]
		}
		node.word = word
	}

	result := []string{}
	visited := make([][]bool, len(board))
	for i := range visited {
		visited[i] = make([]bool, len(board[i]))
	}

	var dfs func(i, j int, node *TrieNode)
	dfs = func(i, j int, node *TrieNode) {
		if i < 0 || i >= len(board) || j < 0 || j >= len(board[0]) {
			return
		}
		if visited[i][j] {
			return
		}

		c := board[i][j]
		if _, ok := node.children[c]; !ok {
			return
		}

		visited[i][j] = true
		node = node.children[c]

		if node.word != "" {
			result = append(result, node.word)
			node.word = "" // Avoid duplicates
		}

		dfs(i+1, j, node)
		dfs(i-1, j, node)
		dfs(i, j+1, node)
		dfs(i, j-1, node)

		visited[i][j] = false
	}

	for i := 0; i < len(board); i++ {
		for j := 0; j < len(board[i]); j++ {
			dfs(i, j, root)
		}
	}

	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestFindWords(t *testing.T) {
	tests := []struct {
		name  string
		board [][]byte
		words []string
		want  []string
	}{
		{
			name: "basic",
			board: [][]byte{
				{'o', 'a', 'a'},
				{'e', 't', 'a'},
				{'t', 'a', 'n'},
			},
			words: []string{"oath", "pea", "eat", "rain"},
			want:  []string{"eat", "oath"},
		},
		{
			name: "single_word",
			board: [][]byte{
				{'a', 'b'},
				{'c', 'd'},
			},
			words: []string{"ab", "ba", "aaab", "abab", "baa"},
			want:  []string{"ab", "ba"},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := findWords(tt.board, tt.words)
			slices.Sort(got)
			slices.Sort(tt.want)
			if !slices.Equal(got, tt.want) {
				t.Errorf("findWords() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

type TrieNode struct {
	children map[byte]*TrieNode
	word     string
}

// findWords finds all words from board using Trie-based backtracking.
// Time: O(N * 4^L) where N = board size, L = max word length
// Space: O(sum of word lengths) for Trie
func findWords(board [][]byte, words []string) []string {
	// Build Trie
	root := &TrieNode{children: make(map[byte]*TrieNode)}
	for _, word := range words {
		node := root
		for i := 0; i < len(word); i++ {
			c := word[i]
			if node.children[c] == nil {
				node.children[c] = &TrieNode{children: make(map[byte]*TrieNode)}
			}
			node = node.children[c]
		}
		node.word = word
	}

	result := []string{}
	visited := make([][]bool, len(board))
	for i := range visited {
		visited[i] = make([]bool, len(board[i]))
	}

	var dfs func(i, j int, node *TrieNode)
	dfs = func(i, j int, node *TrieNode) {
		if i < 0 || i >= len(board) || j < 0 || j >= len(board[0]) {
			return
		}
		if visited[i][j] {
			return
		}

		c := board[i][j]
		if _, ok := node.children[c]; !ok {
			return
		}

		visited[i][j] = true
		node = node.children[c]

		if node.word != "" {
			result = append(result, node.word)
			node.word = "" // Avoid duplicates
		}

		dfs(i+1, j, node)
		dfs(i-1, j, node)
		dfs(i, j+1, node)
		dfs(i, j-1, node)

		visited[i][j] = false
	}

	for i := 0; i < len(board); i++ {
		for j := 0; j < len(board[i]); j++ {
			dfs(i, j, root)
		}
	}

	return result
}`,
    hints: [
      'Build a Trie (prefix tree) from all words in the input list.',
      'Use backtracking DFS starting from each cell in the board. At each step, try to extend the current path by moving to an adjacent cell.',
      'When traversing, maintain a visited set to prevent using the same cell twice in one word. Mark cells as visited before exploring, unmark when backtracking.',
      'If the current path matches a word in the Trie, add it to the result.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_497_repeated_substring',
    title: 'Repeated Substring Pattern',
    category: 'Strings',
    difficulty: 'easy',
    order: 497,
    acceptanceRate: 48,
    totalAttempts: 1800,
    tags: ['String', 'Pattern Matching', 'KMP'],
    description: `Given a string s, check if it can be constructed by taking a substring of it and repeating it.

**Example 1:**
\`\`\`
Input: s = "abab"
Output: true
Explanation: It is the substring "ab" repeated twice.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aba"
Output: false
\`\`\`

**Example 3:**
\`\`\`
Input: s = "abcabcabcabc"
Output: true
Explanation: It is the substring "abc" repeated 4 times.
\`\`\`

**Constraints:**
- 1 <= s.length <= 10^4
- s consists of lowercase English letters.`,
    code: `package main

// repeatedSubstringPattern checks if s is made of repeating pattern.
// Time: O(n) using KMP, Space: O(n)
// Elegant solution: (s+s)[1:len(s)-1] contains s iff s has repeating pattern
func repeatedSubstringPattern(s string) bool {
	// If string is repeated pattern, then (s+s) with middle char removed contains s
	// Example: "abab" -> "abab" + "abab" = "abababab", remove first and last -> "babababa" contains "abab" at index 1
	doubled := s + s
	return len(doubled)-1 > len(s) && contains(doubled[1:len(doubled)-1], s)
}

// contains checks if needle is substring of haystack using naive search
func contains(haystack, needle string) bool {
	for i := 0; i <= len(haystack)-len(needle); i++ {
		if haystack[i:i+len(needle)] == needle {
			return true
		}
	}
	return false
}`,
    testCode: `package main

import "testing"

func TestRepeatedSubstringPattern(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want bool
	}{
		{
			name: "ab_repeated",
			s:    "abab",
			want: true,
		},
		{
			name: "no_repeat",
			s:    "aba",
			want: false,
		},
		{
			name: "abc_repeated",
			s:    "abcabcabcabc",
			want: true,
		},
		{
			name: "single_char",
			s:    "a",
			want: false,
		},
		{
			name: "two_same",
			s:    "aa",
			want: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := repeatedSubstringPattern(tt.s)
			if got != tt.want {
				t.Errorf("repeatedSubstringPattern(%q) = %v, want %v", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// repeatedSubstringPattern checks if s is made of repeating pattern.
// Time: O(n) using KMP, Space: O(n)
// Elegant solution: (s+s)[1:len(s)-1] contains s iff s has repeating pattern
func repeatedSubstringPattern(s string) bool {
	// If string is repeated pattern, then (s+s) with middle char removed contains s
	// Example: "abab" -> "abab" + "abab" = "abababab", remove first and last -> "babababa" contains "abab" at index 1
	doubled := s + s
	return len(doubled)-1 > len(s) && contains(doubled[1:len(doubled)-1], s)
}

// contains checks if needle is substring of haystack using naive search
func contains(haystack, needle string) bool {
	for i := 0; i <= len(haystack)-len(needle); i++ {
		if haystack[i:i+len(needle)] == needle {
			return true
		}
	}
	return false
}`,
    hints: [
      'If a string is made of a repeating pattern, then the pattern length must divide the string length evenly.',
      'You can check each divisor length to see if repeating that substring gives the original string.',
      'There\'s an elegant KMP-based trick: if s is a repeating pattern, then s appears in (s+s) after removing the first and last character.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_498_longest_common_prefix',
    title: 'Longest Common Prefix',
    category: 'Strings',
    difficulty: 'easy',
    order: 498,
    acceptanceRate: 43,
    totalAttempts: 2100,
    tags: ['String', 'Pattern Matching', 'Horizontal Scanning'],
    description: `Write a function to find the longest common prefix string amongst an array of strings.

If there is no common prefix, return an empty string "".

**Example 1:**
\`\`\`
Input: strs = ["flower","flow","flight"]
Output: "fl"
\`\`\`

**Example 2:**
\`\`\`
Input: strs = ["dog","racecar","car"]
Output: ""
Explanation: There is no common prefix among the input strings.
\`\`\`

**Constraints:**
- 1 <= strs.length <= 200
- 0 <= strs[i].length <= 200
- strs[i] consists of only lowercase English letters.`,
    code: `package main

// longestCommonPrefix finds longest common prefix using vertical scanning.
// Time: O(n * m) where n = number of strings, m = min string length
// Space: O(1) if not counting output
func longestCommonPrefix(strs []string) string {
	if len(strs) == 0 {
		return ""
	}

	// Find minimum length
	minLen := len(strs[0])
	for _, s := range strs {
		if len(s) < minLen {
			minLen = len(s)
		}
	}

	// Vertical scanning: check each character position
	for i := 0; i < minLen; i++ {
		c := strs[0][i]
		for j := 1; j < len(strs); j++ {
			if strs[j][i] != c {
				return strs[0][:i]
			}
		}
	}

	return strs[0][:minLen]
}`,
    testCode: `package main

import "testing"

func TestLongestCommonPrefix(t *testing.T) {
	tests := []struct {
		name string
		strs []string
		want string
	}{
		{
			name: "basic",
			strs: []string{"flower", "flow", "flight"},
			want: "fl",
		},
		{
			name: "no_common",
			strs: []string{"dog", "racecar", "car"},
			want: "",
		},
		{
			name: "identical",
			strs: []string{"abc", "abc", "abc"},
			want: "abc",
		},
		{
			name: "empty_string",
			strs: []string{"", "a"},
			want: "",
		},
		{
			name: "single_string",
			strs: []string{"hello"},
			want: "hello",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := longestCommonPrefix(tt.strs)
			if got != tt.want {
				t.Errorf("longestCommonPrefix(%v) = %q, want %q", tt.strs, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// longestCommonPrefix finds longest common prefix using vertical scanning.
// Time: O(n * m) where n = number of strings, m = min string length
// Space: O(1) if not counting output
func longestCommonPrefix(strs []string) string {
	if len(strs) == 0 {
		return ""
	}

	// Find minimum length
	minLen := len(strs[0])
	for _, s := range strs {
		if len(s) < minLen {
			minLen = len(s)
		}
	}

	// Vertical scanning: check each character position
	for i := 0; i < minLen; i++ {
		c := strs[0][i]
		for j := 1; j < len(strs); j++ {
			if strs[j][i] != c {
				return strs[0][:i]
			}
		}
	}

	return strs[0][:minLen]
}`,
    hints: [
      'Compare all strings character by character at each position.',
      'Vertical scanning: for each character position, check that character in all strings.',
      'If any string has a different character at that position, the common prefix ends there.',
      'The common prefix can be at most as long as the shortest string.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_499_rotated_string',
    title: 'Rotate String',
    category: 'Strings',
    difficulty: 'easy',
    order: 499,
    acceptanceRate: 57,
    totalAttempts: 1400,
    tags: ['String', 'Pattern Matching', 'String Rotation'],
    description: `Given two strings s and goal, return true if s can be rotated to get goal.

A rotation of string s means:
- Remove some characters from the beginning of s and move them to the end of s.

**Example 1:**
\`\`\`
Input: s = "abcd", goal = "cdab"
Output: true
Explanation: Rotate s by 2 positions to get goal.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "abcd", goal = "dacb"
Output: false
\`\`\`

**Example 3:**
\`\`\`
Input: s = "abcd", goal = "abcd"
Output: true
\`\`\`

**Constraints:**
- 1 <= s.length, goal.length <= 100
- s and goal consist of lowercase English letters.`,
    code: `package main

// rotateString checks if goal is a rotation of s.
// Time: O(n) where n = len(s) + len(goal)
// Space: O(n)
func rotateString(s string, goal string) bool {
	if len(s) != len(goal) {
		return false
	}

	// If goal is a rotation of s, it will appear in s+s
	// Example: s = "abcd", s+s = "abcdabcd"
	// All rotations "cdab", "dabc", "bcda", "abcd" appear as substrings
	doubled := s + s
	return contains2(doubled, goal)
}

// contains2 checks if needle is a substring of haystack
func contains2(haystack, needle string) bool {
	for i := 0; i <= len(haystack)-len(needle); i++ {
		if haystack[i:i+len(needle)] == needle {
			return true
		}
	}
	return false
}`,
    testCode: `package main

import "testing"

func TestRotateString(t *testing.T) {
	tests := []struct {
		name string
		s    string
		goal string
		want bool
	}{
		{
			name: "rotation_2",
			s:    "abcd",
			goal: "cdab",
			want: true,
		},
		{
			name: "not_rotation",
			s:    "abcd",
			goal: "dacb",
			want: false,
		},
		{
			name: "identical",
			s:    "abcd",
			goal: "abcd",
			want: true,
		},
		{
			name: "single_char",
			s:    "a",
			goal: "a",
			want: true,
		},
		{
			name: "different_lengths",
			s:    "ab",
			goal: "abc",
			want: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := rotateString(tt.s, tt.goal)
			if got != tt.want {
				t.Errorf("rotateString(%q, %q) = %v, want %v", tt.s, tt.goal, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// rotateString checks if goal is a rotation of s.
// Time: O(n) where n = len(s) + len(goal)
// Space: O(n)
func rotateString(s string, goal string) bool {
	if len(s) != len(goal) {
		return false
	}

	// If goal is a rotation of s, it will appear in s+s
	// Example: s = "abcd", s+s = "abcdabcd"
	// All rotations "cdab", "dabc", "bcda", "abcd" appear as substrings
	doubled := s + s
	return contains2(doubled, goal)
}

// contains2 checks if needle is a substring of haystack
func contains2(haystack, needle string) bool {
	for i := 0; i <= len(haystack)-len(needle); i++ {
		if haystack[i:i+len(needle)] == needle {
			return true
		}
	}
	return false
}`,
    hints: [
      'If s can be rotated to form goal, they must have the same length.',
      'Key insight: all possible rotations of s appear as substrings in s+s. For "abcd", concatenated string is "abcdabcd" which contains "cdab", "dabc", etc.',
      'Simply check if goal is a substring of s+s.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_500_isomorphic_strings',
    title: 'Isomorphic Strings',
    category: 'Strings',
    difficulty: 'easy',
    order: 500,
    acceptanceRate: 42,
    totalAttempts: 1700,
    tags: ['String', 'Pattern Matching', 'Hash Map'],
    description: `Given two strings s and t, determine if they are isomorphic.

Two strings s and t are isomorphic if the characters in s can be replaced to get t.

All occurrences of a character must be replaced with another character while preserving the order of characters. No two characters may map to the same character, but a character may map to itself.

**Example 1:**
\`\`\`
Input: s = "egg", t = "add"
Output: true
Explanation: e -> a, g -> d
\`\`\`

**Example 2:**
\`\`\`
Input: s = "badc", t = "baba"
Output: false
\`\`\`

**Constraints:**
- 1 <= s.length <= 5 * 10^4
- t.length == s.length
- s and t consist of any valid ASCII character.`,
    code: `package main

// isIsomorphic checks if s and t are isomorphic.
// Time: O(n), Space: O(k) where k = size of character set (usually 256)
func isIsomorphic(s string, t string) bool {
	if len(s) != len(t) {
		return false
	}

	// Map from s to t
	s2t := make(map[byte]byte)
	// Map from t to s (ensures one-to-one mapping)
	t2s := make(map[byte]byte)

	for i := 0; i < len(s); i++ {
		sc, tc := s[i], t[i]

		// Check if sc already has a mapping
		if val, exists := s2t[sc]; exists {
			if val != tc {
				return false
			}
		} else {
			s2t[sc] = tc
		}

		// Check if tc already has a mapping (prevents multiple chars mapping to same target)
		if val, exists := t2s[tc]; exists {
			if val != sc {
				return false
			}
		} else {
			t2s[tc] = sc
		}
	}

	return true
}`,
    testCode: `package main

import "testing"

func TestIsIsomorphic(t *testing.T) {
	tests := []struct {
		name string
		s    string
		t    string
		want bool
	}{
		{
			name: "basic_isomorphic",
			s:    "egg",
			t:    "add",
			want: true,
		},
		{
			name: "not_isomorphic",
			s:    "badc",
			t:    "baba",
			want: false,
		},
		{
			name: "identical",
			s:    "abc",
			t:    "abc",
			want: true,
		},
		{
			name: "self_map",
			s:    "aa",
			t:    "bb",
			want: true,
		},
		{
			name: "two_to_one",
			s:    "ab",
			t:    "aa",
			want: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := isIsomorphic(tt.s, tt.t)
			if got != tt.want {
				t.Errorf("isIsomorphic(%q, %q) = %v, want %v", tt.s, tt.t, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// isIsomorphic checks if s and t are isomorphic.
// Time: O(n), Space: O(k) where k = size of character set (usually 256)
func isIsomorphic(s string, t string) bool {
	if len(s) != len(t) {
		return false
	}

	// Map from s to t
	s2t := make(map[byte]byte)
	// Map from t to s (ensures one-to-one mapping)
	t2s := make(map[byte]byte)

	for i := 0; i < len(s); i++ {
		sc, tc := s[i], t[i]

		// Check if sc already has a mapping
		if val, exists := s2t[sc]; exists {
			if val != tc {
				return false
			}
		} else {
			s2t[sc] = tc
		}

		// Check if tc already has a mapping (prevents multiple chars mapping to same target)
		if val, exists := t2s[tc]; exists {
			if val != sc {
				return false
			}
		} else {
			t2s[tc] = sc
		}
	}

	return true
}`,
    hints: [
      'For characters to map one-to-one, every character in s must consistently map to the same character in t.',
      'Additionally, no two different characters in s can map to the same character in t. Use a bidirectional map to enforce this.',
      'Create two maps: one from s to t, and one from t to s. Both must remain consistent as you iterate.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_501_word_pattern',
    title: 'Word Pattern',
    category: 'Strings',
    difficulty: 'easy',
    order: 501,
    acceptanceRate: 41,
    totalAttempts: 1600,
    tags: ['String', 'Pattern Matching', 'Hash Map'],
    description: `Given a pattern and a string s, find if s follows the same pattern.

Here follow means a full match, such that there is a bijection between a letter in pattern and a non-empty word in s. Specifically:
- Each letter in pattern maps to exactly one unique word in s.
- Each unique word in s maps to exactly one letter in pattern.
- No two letters map to the same word and no two words map to the same letter.

**Example 1:**
\`\`\`
Input: pattern = "abba", s = "redbluebluered"
Output: true
Explanation: a -> red, b -> blue
\`\`\`

**Example 2:**
\`\`\`
Input: pattern = "aaaa", s = "asdasdasdasd"
Output: false
Explanation: a maps to "asd", but "asdasdasdasd" has repeated word "asd".
\`\`\`

**Constraints:**
- 1 <= pattern.length <= 300
- pattern contains only lowercase English letters.
- 1 <= s.length <= 3000
- s consists of lowercase English letters and spaces ' '.`,
    code: `package main

import "strings"

// wordPattern checks if string s matches pattern with bijection.
// Time: O(n + m) where n = len(pattern), m = len(s)
// Space: O(n + k) where k = number of unique words
func wordPattern(pattern string, s string) bool {
	words := strings.Split(s, " ")

	if len(pattern) != len(words) {
		return false
	}

	// Bidirectional mapping
	p2w := make(map[rune]string)
	w2p := make(map[string]rune)

	for i, p := range pattern {
		word := words[i]

		// Check if pattern char already has a mapping
		if mapped, exists := p2w[p]; exists {
			if mapped != word {
				return false
			}
		} else {
			p2w[p] = word
		}

		// Check if word already has a mapping
		if mapped, exists := w2p[word]; exists {
			if mapped != p {
				return false
			}
		} else {
			w2p[word] = p
		}
	}

	return true
}`,
    testCode: `package main

import "testing"

func TestWordPattern(t *testing.T) {
	tests := []struct {
		name    string
		pattern string
		s       string
		want    bool
	}{
		{
			name:    "abba_match",
			pattern: "abba",
			s:       "red blue blue red",
			want:    true,
		},
		{
			name:    "aaaa_nomatch",
			pattern: "aaaa",
			s:       "asdasdasdasd",
			want:    false,
		},
		{
			name:    "single",
			pattern: "a",
			s:       "a",
			want:    true,
		},
		{
			name:    "length_mismatch",
			pattern: "ab",
			s:       "aa bb",
			want:    true,
		},
		{
			name:    "two_words_one_letter",
			pattern: "ab",
			s:       "aa bb cc",
			want:    false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := wordPattern(tt.pattern, tt.s)
			if got != tt.want {
				t.Errorf("wordPattern(%q, %q) = %v, want %v", tt.pattern, tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "strings"

// wordPattern checks if string s matches pattern with bijection.
// Time: O(n + m) where n = len(pattern), m = len(s)
// Space: O(n + k) where k = number of unique words
func wordPattern(pattern string, s string) bool {
	words := strings.Split(s, " ")

	if len(pattern) != len(words) {
		return false
	}

	// Bidirectional mapping
	p2w := make(map[rune]string)
	w2p := make(map[string]rune)

	for i, p := range pattern {
		word := words[i]

		// Check if pattern char already has a mapping
		if mapped, exists := p2w[p]; exists {
			if mapped != word {
				return false
			}
		} else {
			p2w[p] = word
		}

		// Check if word already has a mapping
		if mapped, exists := w2p[word]; exists {
			if mapped != p {
				return false
			}
		} else {
			w2p[word] = p
		}
	}

	return true
}`,
    hints: [
      'Split the string s by spaces to get individual words.',
      'The number of words must equal the length of the pattern.',
      'Create two maps to maintain the bijection: pattern char -> word and word -> pattern char.',
      'Check consistency: if a pattern character already has a mapping, the new word must match it. If a word already has a mapping, the new character must match it.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_502_group_anagrams',
    title: 'Group Anagrams',
    category: 'Strings',
    difficulty: 'medium',
    order: 502,
    acceptanceRate: 65,
    totalAttempts: 3200,
    tags: ['String', 'Pattern Matching', 'Hash Map', 'Sorting'],
    description: `Given an array of strings strs, group the anagrams together. You can return the answer in any order.

An anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.

**Example 1:**
\`\`\`
Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
\`\`\`

**Example 2:**
\`\`\`
Input: strs = [""]
Output: [[""]]
\`\`\`

**Constraints:**
- 1 <= strs.length <= 10^4
- 0 <= strs[i].length <= 100
- strs[i] consists of lowercase English letters.`,
    code: `package main

import (
	"sort"
)

// groupAnagrams groups anagrams using sorted string as key.
// Time: O(n * k log k) where n = len(strs), k = max length of string
// Space: O(n * k) for the hash map
func groupAnagrams(strs []string) [][]string {
	anagramMap := make(map[string][]string)

	for _, str := range strs {
		// Sort characters to get canonical form
		runes := []rune(str)
		sort.Slice(runes, func(i, j int) bool {
			return runes[i] < runes[j]
		})
		key := string(runes)

		anagramMap[key] = append(anagramMap[key], str)
	}

	result := [][]string{}
	for _, group := range anagramMap {
		result = append(result, group)
	}

	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestGroupAnagrams(t *testing.T) {
	tests := []struct {
		name string
		strs []string
		want [][]string
	}{
		{
			name: "basic",
			strs: []string{"eat", "tea", "tan", "ate", "nat", "bat"},
			want: [][]string{{"bat"}, {"nat", "tan"}, {"ate", "eat", "tea"}},
		},
		{
			name: "single_empty",
			strs: []string{""},
			want: [][]string{{""}},
		},
		{
			name: "no_anagrams",
			strs: []string{"a"},
			want: [][]string{{"a"}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := groupAnagrams(tt.strs)
			// Sort for comparison
		for _, group := range got {
				slices.Sort(group)
			}
		slices.SortFunc(got, func(a, b []string) int {
				if len(a) != len(b) {
					return len(a) - len(b)
				}
				if len(a) > 0 && a[0] != b[0] {
					if a[0] < b[0] {
						return -1
					}
					return 1
				}
				return 0
			})

			for _, group := range tt.want {
				slices.Sort(group)
			}
			slices.SortFunc(tt.want, func(a, b []string) int {
				if len(a) != len(b) {
					return len(a) - len(b)
				}
				if len(a) > 0 && a[0] != b[0] {
					if a[0] < b[0] {
						return -1
					}
					return 1
				}
				return 0
			})

			if len(got) != len(tt.want) {
				t.Errorf("groupAnagrams() = %v, want %v", got, tt.want)
				return
			}
			for i := range got {
				if !slices.Equal(got[i], tt.want[i]) {
					t.Errorf("groupAnagrams() group %d = %v, want %v", i, got[i], tt.want[i])
				}
			}
		})
	}
}`,
    solution: `package main

import (
	"sort"
)

// groupAnagrams groups anagrams using sorted string as key.
// Time: O(n * k log k) where n = len(strs), k = max length of string
// Space: O(n * k) for the hash map
func groupAnagrams(strs []string) [][]string {
	anagramMap := make(map[string][]string)

	for _, str := range strs {
		// Sort characters to get canonical form
		runes := []rune(str)
		sort.Slice(runes, func(i, j int) bool {
			return runes[i] < runes[j]
		})
		key := string(runes)

		anagramMap[key] = append(anagramMap[key], str)
	}

	result := [][]string{}
	for _, group := range anagramMap {
		result = append(result, group)
	}

	return result
}`,
    hints: [
      'Two strings are anagrams if they contain the same characters with the same frequencies.',
      'A canonical form for anagrams is the sorted string. All anagrams of a word will have the same sorted representation.',
      'Use a hash map with sorted string as key to group all anagrams together.',
      'Alternative: encode character frequencies (e.g., "a2b1c1") as the key instead of sorting.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_503_palindrome_permutation',
    title: 'Palindrome Permutation',
    category: 'Strings',
    difficulty: 'easy',
    order: 503,
    acceptanceRate: 65,
    totalAttempts: 1400,
    tags: ['String', 'Pattern Matching', 'Hash Map'],
    description: `Given a string s, determine if a permutation of the string could form a palindrome.

For a string to be permutable into a palindrome:
- If length is even, every character must appear an even number of times.
- If length is odd, all but one character must appear an even number of times (the odd one goes in the middle).

**Example 1:**
\`\`\`
Input: s = "abccccdd"
Output: true
Explanation: One of the palindromes permutations is "dccaccd".
\`\`\`

**Example 2:**
\`\`\`
Input: s = "abc"
Output: false
Explanation: No permutation of "abc" can form a palindrome.
\`\`\`

**Constraints:**
- 1 <= s.length <= 5000
- s consists of lowercase English letters.`,
    code: `package main

// canPermutePalindrome checks if s can be rearranged into a palindrome.
// Time: O(n), Space: O(1) (26 lowercase letters max)
func canPermutePalindrome(s string) bool {
	charCount := [26]int{}

	// Count frequencies
	for _, c := range s {
		charCount[c-'a']++
	}

	// Count characters with odd frequency
	oddCount := 0
	for _, count := range charCount {
		if count%2 == 1 {
			oddCount++
		}
	}

	// At most one character can have odd frequency
	return oddCount <= 1
}`,
    testCode: `package main

import "testing"

func TestCanPermutePalindrome(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want bool
	}{
		{
			name: "even_length",
			s:    "ccccdd",
			want: true,
		},
		{
			name: "no_palindrome",
			s:    "abc",
			want: false,
		},
		{
			name: "single_char",
			s:    "a",
			want: true,
		},
		{
			name: "two_different",
			s:    "ab",
			want: false,
		},
		{
			name: "all_same",
			s:    "aaaa",
			want: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := canPermutePalindrome(tt.s)
			if got != tt.want {
				t.Errorf("canPermutePalindrome(%q) = %v, want %v", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// canPermutePalindrome checks if s can be rearranged into a palindrome.
// Time: O(n), Space: O(1) (26 lowercase letters max)
func canPermutePalindrome(s string) bool {
	charCount := [26]int{}

	// Count frequencies
	for _, c := range s {
		charCount[c-'a']++
	}

	// Count characters with odd frequency
	oddCount := 0
	for _, count := range charCount {
		if count%2 == 1 {
			oddCount++
		}
	}

	// At most one character can have odd frequency
	return oddCount <= 1
}`,
    hints: [
      'For a string to form a palindrome through permutation, character frequencies must follow a pattern.',
      'In a palindrome, characters are mirrored around the center. This means most characters must appear an even number of times.',
      'Count the frequency of each character. At most one character can have an odd frequency (it goes in the middle).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_504_valid_anagram',
    title: 'Valid Anagram',
    category: 'Strings',
    difficulty: 'easy',
    order: 504,
    acceptanceRate: 68,
    totalAttempts: 2800,
    tags: ['String', 'Pattern Matching', 'Hash Map', 'Sorting'],
    description: `Given two strings s and t, return true if t is an anagram of s, and false otherwise.

An anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.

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
- 1 <= s.length, t.length <= 5 * 10^4
- s and t consist of lowercase English letters.`,
    code: `package main

// isAnagram checks if t is an anagram of s using frequency counting.
// Time: O(n), Space: O(1) (26 lowercase letters max)
func isAnagram(s string, t string) bool {
	if len(s) != len(t) {
		return false
	}

	charCount := [26]int{}

	// Count characters in s
	for _, c := range s {
		charCount[c-'a']++
	}

	// Decrement for characters in t
	for _, c := range t {
		charCount[c-'a']--
	}

	// All counts should be zero
	for _, count := range charCount {
		if count != 0 {
			return false
		}
	}

	return true
}`,
    testCode: `package main

import "testing"

func TestIsAnagram(t *testing.T) {
	tests := []struct {
		name string
		s    string
		t    string
		want bool
	}{
		{
			name: "valid_anagram",
			s:    "anagram",
			t:    "nagaram",
			want: true,
		},
		{
			name: "not_anagram",
			s:    "rat",
			t:    "car",
			want: false,
		},
		{
			name: "identical",
			s:    "abc",
			t:    "abc",
			want: true,
		},
		{
			name: "length_diff",
			s:    "ab",
			t:    "abc",
			want: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := isAnagram(tt.s, tt.t)
			if got != tt.want {
				t.Errorf("isAnagram(%q, %q) = %v, want %v", tt.s, tt.t, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// isAnagram checks if t is an anagram of s using frequency counting.
// Time: O(n), Space: O(1) (26 lowercase letters max)
func isAnagram(s string, t string) bool {
	if len(s) != len(t) {
		return false
	}

	charCount := [26]int{}

	// Count characters in s
	for _, c := range s {
		charCount[c-'a']++
	}

	// Decrement for characters in t
	for _, c := range t {
		charCount[c-'a']--
	}

	// All counts should be zero
	for _, count := range charCount {
		if count != 0 {
			return false
		}
	}

	return true
}`,
    hints: [
      'Two strings are anagrams if they have the same length and contain the same characters with the same frequencies.',
      'Count the frequency of each character in both strings and compare.',
      'Alternatively, sort both strings and check if they are equal.',
      'The frequency counting approach is optimal: O(n) time, O(1) space.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_505_decode_string',
    title: 'Decode String',
    category: 'Strings',
    difficulty: 'medium',
    order: 505,
    acceptanceRate: 58,
    totalAttempts: 2600,
    tags: ['String', 'Pattern Matching', 'Stack', 'Recursion'],
    description: `Given an encoded string, return its decoded string.

The encoding rule is: k[encoded_string], where the encoded_string inside the square brackets is being repeated exactly k times. Note that k is guaranteed to be a positive integer.

You may assume that the input string is always valid; there are no extra white spaces, square brackets are well-formed, etc. Furthermore, you can assume that the original data does not contain any digits and that digits are only for those repeat numbers, k. For example, there won't be input like 3a or 2[4].

**Example 1:**
\`\`\`
Input: s = "3[a2[c]]"
Output: "accaccacc"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "2[abc]3[cd]ef"
Output: "abcabccdcdcdef"
\`\`\`

**Constraints:**
- 1 <= s.length <= 30
- s consists of lowercase English letters, digits, and square brackets '[]'.
- It is guaranteed for each pair of square brackets, there is a corresponding number k.`,
    code: `package main

// decodeString decodes nested encoded strings using stack-based approach.
// Time: O(max_k * n) where max_k is largest multiplier, n is decoded length
// Space: O(sum of all decoded string lengths)
func decodeString(s string) string {
	type stackItem struct {
		isNum bool
		val   interface{}
	}

	stack := []stackItem{}
	i := 0

	for i < len(s) {
		c := s[i]

		if c >= '0' && c <= '9' {
			// Parse the number
			num := 0
			for i < len(s) && s[i] >= '0' && s[i] <= '9' {
				num = num*10 + int(s[i]-'0')
				i++
			}
			stack = append(stack, stackItem{true, num})
			continue
		} else if c == '[' {
			i++
		} else if c == ']' {
			i++
			// Pop and build string
			var str string
			for len(stack) > 0 && !stack[len(stack)-1].isNum {
				str = stack[len(stack)-1].val.(string) + str
				stack = stack[:len(stack)-1]
			}

			// Pop the number
			var num int
			if len(stack) > 0 && stack[len(stack)-1].isNum {
				num = stack[len(stack)-1].val.(int)
				stack = stack[:len(stack)-1]
			}

			// Repeat and push back
			result := ""
			for j := 0; j < num; j++ {
				result += str
			}
			stack = append(stack, stackItem{false, result})
		} else {
			// Regular character
			var str string
			for i < len(s) && s[i] != '[' && s[i] != ']' && (s[i] < '0' || s[i] > '9') {
				str += string(s[i])
				i++
			}
			stack = append(stack, stackItem{false, str})
		}
	}

	// Combine all strings in stack
	result := ""
	for _, item := range stack {
		if !item.isNum {
			result += item.val.(string)
		}
	}

	return result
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
			name: "nested",
			s:    "3[a2[c]]",
			want: "accaccacc",
		},
		{
			name: "multiple_groups",
			s:    "2[abc]3[cd]ef",
			want: "abcabccdcdcdef",
		},
		{
			name: "single_decode",
			s:    "2[a]",
			want: "aa",
		},
		{
			name: "complex_nesting",
			s:    "100[a]2[abc]3[cd]xyz",
			want: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabcabccdcdcdxyz",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := decodeString(tt.s)
			if got != tt.want {
				t.Errorf("decodeString(%q) = %q, want %q", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

// decodeString decodes nested encoded strings using stack-based approach.
// Time: O(max_k * n) where max_k is largest multiplier, n is decoded length
// Space: O(sum of all decoded string lengths)
func decodeString(s string) string {
	type stackItem struct {
		isNum bool
		val   interface{}
	}

	stack := []stackItem{}
	i := 0

	for i < len(s) {
		c := s[i]

		if c >= '0' && c <= '9' {
			// Parse the number
			num := 0
			for i < len(s) && s[i] >= '0' && s[i] <= '9' {
				num = num*10 + int(s[i]-'0')
				i++
			}
			stack = append(stack, stackItem{true, num})
			continue
		} else if c == '[' {
			i++
		} else if c == ']' {
			i++
			// Pop and build string
			var str string
			for len(stack) > 0 && !stack[len(stack)-1].isNum {
				str = stack[len(stack)-1].val.(string) + str
				stack = stack[:len(stack)-1]
			}

			// Pop the number
			var num int
			if len(stack) > 0 && stack[len(stack)-1].isNum {
				num = stack[len(stack)-1].val.(int)
				stack = stack[:len(stack)-1]
			}

			// Repeat and push back
			result := ""
			for j := 0; j < num; j++ {
				result += str
			}
			stack = append(stack, stackItem{false, result})
		} else {
			// Regular character
			var str string
			for i < len(s) && s[i] != '[' && s[i] != ']' && (s[i] < '0' || s[i] > '9') {
				str += string(s[i])
				i++
			}
			stack = append(stack, stackItem{false, str})
		}
	}

	// Combine all strings in stack
	result := ""
	for _, item := range stack {
		if !item.isNum {
			result += item.val.(string)
		}
	}

	return result
}`,
    hints: [
      'Use a stack to track current strings and multipliers as you parse the input.',
      'When you encounter a digit, parse the full number and push it to the stack.',
      'When you encounter \'[\', continue to parse the content inside.',
      'When you encounter \']\', pop from stack to get the string and its multiplier. Repeat the string and push the result back.',
      'Handle nested brackets by repeating the stack pop-and-push process for each closing bracket.',
    ],
    requires: [],
    relatedProblems: [],
  },
]
