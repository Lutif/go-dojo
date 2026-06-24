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
\tsLen, pLen := len(s), len(p)
\tsIdx, pIdx := 0, 0
\tstarIdx, matchIdx := -1, -1

\tfor sIdx < sLen {
\t\t// Characters match or pattern has '?'
\t\tif pIdx < pLen && (p[pIdx] == '?' || s[sIdx] == p[pIdx]) {
\t\t\tsIdx++
\t\t\tpIdx++
\t\t} else if pIdx < pLen && p[pIdx] == '*' {
\t\t\t// Remember star position for potential backtracking
\t\t\tstarIdx = pIdx
\t\t\tmatchIdx = sIdx
\t\t\tpIdx++
\t\t} else if starIdx != -1 {
\t\t\t// Backtrack: match one more character with the last '*'
\t\t\tpIdx = starIdx + 1
\t\t\tmatchIdx++
\t\t\tsIdx = matchIdx
\t\t} else {
\t\t\treturn false
\t\t}
\t}

\t// Check remaining characters in pattern (should all be '*')
\tfor pIdx < pLen && p[pIdx] == '*' {
\t\tpIdx++
\t}

\treturn pIdx == pLen
}`,
    testCode: `package main

import "testing"

func TestIsMatch(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\ts    string
\t\tp    string
\t\twant bool
\t}{
\t\t{
\t\t\tname: "simple_star_match",
\t\t\ts:    "aa",
\t\t\tp:    "*",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "question_mark_single",
\t\t\ts:    "aa",
\t\t\tp:    "a",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "question_mark_match",
\t\t\ts:    "cb",
\t\t\tp:    "?a",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "complex_pattern",
\t\t\ts:    "mississippi",
\t\t\tp:    "m*iss*p*..",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "star_at_end",
\t\t\ts:    "aa",
\t\t\tp:    "*a",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "star_in_middle",
\t\t\ts:    "acdcb",
\t\t\tp:    "a*c?b",
\t\t\twant: false,
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := isMatch(tt.s, tt.p)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("isMatch(%q, %q) = %v, want %v", tt.s, tt.p, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// isMatch implements wildcard pattern matching with greedy backtracking.
// Time: O(s*p) worst case, Space: O(1)
func isMatch(s string, p string) bool {
\tsLen, pLen := len(s), len(p)
\tsIdx, pIdx := 0, 0
\tstarIdx, matchIdx := -1, -1

\tfor sIdx < sLen {
\t\t// Characters match or pattern has '?'
\t\tif pIdx < pLen && (p[pIdx] == '?' || s[sIdx] == p[pIdx]) {
\t\t\tsIdx++
\t\t\tpIdx++
\t\t} else if pIdx < pLen && p[pIdx] == '*' {
\t\t\t// Remember star position for potential backtracking
\t\t\tstarIdx = pIdx
\t\t\tmatchIdx = sIdx
\t\t\tpIdx++
\t\t} else if starIdx != -1 {
\t\t\t// Backtrack: match one more character with the last '*'
\t\t\tpIdx = starIdx + 1
\t\t\tmatchIdx++
\t\t\tsIdx = matchIdx
\t\t} else {
\t\t\treturn false
\t\t}
\t}

\t// Check remaining characters in pattern (should all be '*')
\tfor pIdx < pLen && p[pIdx] == '*' {
\t\tpIdx++
\t}

\treturn pIdx == pLen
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
\tm, n := len(s), len(p)
\tdp := make([][]bool, m+1)
\tfor i := range dp {
\t\tdp[i] = make([]bool, n+1)
\t}

\t// Empty pattern matches empty string
\tdp[0][0] = true

\t// Handle patterns like a*, a*b*, etc. that can match empty string
\tfor j := 1; j <= n; j++ {
\t\tif p[j-1] == '*' && dp[0][j-2] {
\t\t\tdp[0][j] = true
\t\t}
\t}

\t// Fill the DP table
\tfor i := 1; i <= m; i++ {
\t\tfor j := 1; j <= n; j++ {
\t\t\tif p[j-1] == '*' {
\t\t\t\t// '*' can match zero of preceding: dp[i][j-2]
\t\t\t\t// or one/more of preceding: dp[i-1][j] if s[i-1] matches p[j-2]
\t\t\t\tdp[i][j] = dp[i][j-2]
\t\t\t\tif p[j-2] == '.' || p[j-2] == s[i-1] {
\t\t\t\t\tdp[i][j] = dp[i][j] || dp[i-1][j]
\t\t\t\t}
\t\t\t} else if p[j-1] == '.' || p[j-1] == s[i-1] {
\t\t\t\t// '.' or exact character match
\t\t\t\tdp[i][j] = dp[i-1][j-1]
\t\t\t}
\t\t}
\t}

\treturn dp[m][n]
}`,
    testCode: `package main

import "testing"

func TestIsMatch_Regex(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\ts    string
\t\tp    string
\t\twant bool
\t}{
\t\t{
\t\t\tname: "single_char_no_match",
\t\t\ts:    "aa",
\t\t\tp:    "a",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "star_zero_match",
\t\t\ts:    "aa",
\t\t\tp:    "a*",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "dot_star_any",
\t\t\ts:    "ab",
\t\t\tp:    ".*",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "complex_match",
\t\t\ts:    "mississippi",
\t\t\tp:    "mis*is*p*.",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "dot_single",
\t\t\ts:    "ab",
\t\t\tp:    ".",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "multiple_stars",
\t\t\ts:    "a",
\t\t\tp:    "a*a*a*a*b",
\t\t\twant: false,
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := isMatch(tt.s, tt.p)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("isMatch(%q, %q) = %v, want %v", tt.s, tt.p, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// isMatch uses dynamic programming to match regex patterns.
// dp[i][j] = true if s[0:i] matches p[0:j]
// Time: O(s*p), Space: O(s*p)
func isMatch(s string, p string) bool {
\tm, n := len(s), len(p)
\tdp := make([][]bool, m+1)
\tfor i := range dp {
\t\tdp[i] = make([]bool, n+1)
\t}

\t// Empty pattern matches empty string
\tdp[0][0] = true

\t// Handle patterns like a*, a*b*, etc. that can match empty string
\tfor j := 1; j <= n; j++ {
\t\tif p[j-1] == '*' && dp[0][j-2] {
\t\t\tdp[0][j] = true
\t\t}
\t}

\t// Fill the DP table
\tfor i := 1; i <= m; i++ {
\t\tfor j := 1; j <= n; j++ {
\t\t\tif p[j-1] == '*' {
\t\t\t\t// '*' can match zero of preceding: dp[i][j-2]
\t\t\t\t// or one/more of preceding: dp[i-1][j] if s[i-1] matches p[j-2]
\t\t\t\tdp[i][j] = dp[i][j-2]
\t\t\t\tif p[j-2] == '.' || p[j-2] == s[i-1] {
\t\t\t\t\tdp[i][j] = dp[i][j] || dp[i-1][j]
\t\t\t\t}
\t\t\t} else if p[j-1] == '.' || p[j-1] == s[i-1] {
\t\t\t\t// '.' or exact character match
\t\t\t\tdp[i][j] = dp[i-1][j-1]
\t\t\t}
\t\t}
\t}

\treturn dp[m][n]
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
\tif len(needle) == 0 {
\t\treturn 0
\t}
\tif len(haystack) < len(needle) {
\t\treturn -1
\t}

\t// Build KMP failure function
\tfailure := buildFailure(needle)

\tj := 0
\tfor i := 0; i < len(haystack); i++ {
\t\tfor j > 0 && haystack[i] != needle[j] {
\t\t\tj = failure[j-1]
\t\t}
\t\tif haystack[i] == needle[j] {
\t\t\tj++
\t\t}
\t\tif j == len(needle) {
\t\t\treturn i - len(needle) + 1
\t\t}
\t}

\treturn -1
}

// buildFailure constructs the KMP failure function.
func buildFailure(pattern string) []int {
\tfailure := make([]int, len(pattern))
\tj := 0
\tfor i := 1; i < len(pattern); i++ {
\t\tfor j > 0 && pattern[i] != pattern[j] {
\t\t\tj = failure[j-1]
\t\t}
\t\tif pattern[i] == pattern[j] {
\t\t\tj++
\t\t}
\t\tfailure[i] = j
\t}
\treturn failure
}`,
    testCode: `package main

import "testing"

func TestStrStr(t *testing.T) {
\ttests := []struct {
\t\tname    string
\t\thaystack string
\t\tneedle  string
\t\twant    int
\t}{
\t\t{
\t\t\tname:     "found_in_middle",
\t\t\thaystack: "hello",
\t\t\tneedle:   "ll",
\t\t\twant:     2,
\t\t},
\t\t{
\t\t\tname:     "not_found",
\t\t\thaystack: "aaaaa",
\t\t\tneedle:   "bba",
\t\t\twant:     -1,
\t\t},
\t\t{
\t\t\tname:     "empty_needle",
\t\t\thaystack: "",
\t\t\tneedle:   "",
\t\t\twant:     0,
\t\t},
\t\t{
\t\t\tname:     "empty_haystack",
\t\t\thaystack: "",
\t\t\tneedle:   "a",
\t\t\twant:     -1,
\t\t},
\t\t{
\t\t\tname:     "at_beginning",
\t\t\thaystack: "hello",
\t\t\tneedle:   "he",
\t\t\twant:     0,
\t\t},
\t\t{
\t\t\tname:     "entire_string",
\t\t\thaystack: "hello",
\t\t\tneedle:   "hello",
\t\t\twant:     0,
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := strStr(tt.haystack, tt.needle)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("strStr(%q, %q) = %d, want %d", tt.haystack, tt.needle, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// strStr implements efficient pattern search using KMP algorithm.
// Time: O(n + m), Space: O(m) where n = len(haystack), m = len(needle)
func strStr(haystack string, needle string) int {
\tif len(needle) == 0 {
\t\treturn 0
\t}
\tif len(haystack) < len(needle) {
\t\treturn -1
\t}

\t// Build KMP failure function
\tfailure := buildFailure(needle)

\tj := 0
\tfor i := 0; i < len(haystack); i++ {
\t\tfor j > 0 && haystack[i] != needle[j] {
\t\t\tj = failure[j-1]
\t\t}
\t\tif haystack[i] == needle[j] {
\t\t\tj++
\t\t}
\t\tif j == len(needle) {
\t\t\treturn i - len(needle) + 1
\t\t}
\t}

\treturn -1
}

// buildFailure constructs the KMP failure function.
func buildFailure(pattern string) []int {
\tfailure := make([]int, len(pattern))
\tj := 0
\tfor i := 1; i < len(pattern); i++ {
\t\tfor j > 0 && pattern[i] != pattern[j] {
\t\t\tj = failure[j-1]
\t\t}
\t\tif pattern[i] == pattern[j] {
\t\t\tj++
\t\t}
\t\tfailure[i] = j
\t}
\treturn failure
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
\tif len(p) > len(s) {
\t\treturn []int{}
\t}

\tresult := []int{}
\tpCount := [26]int{}
\twindowCount := [26]int{}

\t// Count characters in p
\tfor _, c := range p {
\t\tpCount[c-'a']++
\t}

\t// Sliding window
\tfor i := 0; i < len(s); i++ {
\t\t// Add new character to window
\t\twindowCount[s[i]-'a']++

\t\t// Remove character that slid out of window
\t\tif i >= len(p) {
\t\t\twindowCount[s[i-len(p)]-'a']--
\t\t}

\t\t// Check if window matches p's anagram
\t\tif windowCount == pCount {
\t\t\tresult = append(result, i-len(p)+1)
\t\t}
\t}

\treturn result
}`,
    testCode: `package main

import (
\t"slices"
\t"testing"
)

func TestFindAnagrams(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\ts    string
\t\tp    string
\t\twant []int
\t}{
\t\t{
\t\t\tname: "basic",
\t\t\ts:    "cbaebabacd",
\t\t\tp:    "abc",
\t\t\twant: []int{0, 6},
\t\t},
\t\t{
\t\t\tname: "overlapping",
\t\t\ts:    "abab",
\t\t\tp:    "ab",
\t\t\twant: []int{0, 1, 2},
\t\t},
\t\t{
\t\t\tname: "no_match",
\t\t\ts:    "eidhbwsuffgdno",
\t\t\tp:    "ab",
\t\t\twant: []int{},
\t\t},
\t\t{
\t\t\tname: "single_char",
\t\t\ts:    "aa",
\t\t\tp:    "a",
\t\t\twant: []int{0, 1},
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := findAnagrams(tt.s, tt.p)
\t\t\tslices.Sort(got)
\t\t\tslices.Sort(tt.want)
\t\t\tif !slices.Equal(got, tt.want) {
\t\t\t\tt.Errorf("findAnagrams(%q, %q) = %v, want %v", tt.s, tt.p, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// findAnagrams finds all start indices of anagrams of p in s.
// Time: O(n) where n = len(s), Space: O(1) (26 lowercase letters max)
func findAnagrams(s string, p string) []int {
\tif len(p) > len(s) {
\t\treturn []int{}
\t}

\tresult := []int{}
\tpCount := [26]int{}
\twindowCount := [26]int{}

\t// Count characters in p
\tfor _, c := range p {
\t\tpCount[c-'a']++
\t}

\t// Sliding window
\tfor i := 0; i < len(s); i++ {
\t\t// Add new character to window
\t\twindowCount[s[i]-'a']++

\t\t// Remove character that slid out of window
\t\tif i >= len(p) {
\t\t\twindowCount[s[i-len(p)]-'a']--
\t\t}

\t\t// Check if window matches p's anagram
\t\tif windowCount == pCount {
\t\t\tresult = append(result, i-len(p)+1)
\t\t}
\t}

\treturn result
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
\tif len(s) == 0 {
\t\treturn ""
\t}

\t// Create combined string: s + "#" + reverse(s)
\treverse := ""
\tfor i := len(s) - 1; i >= 0; i-- {
\t\treverse += string(s[i])
\t}

\tcombined := s + "#" + reverse

\t// Build KMP failure function
\tfailure := buildFailureFunction(combined)

\t// The value at the end tells us the longest palindrome prefix
\tlongestPalindromePrefix := failure[len(combined)-1]

\t// Add reverse of non-palindrome suffix to front
\ttoAdd := s[longestPalindromePrefix:]
\tresult := ""
\tfor i := len(toAdd) - 1; i >= 0; i-- {
\t\tresult += string(toAdd[i])
\t}

\treturn result + s
}

// buildFailureFunction constructs KMP failure function.
func buildFailureFunction(s string) []int {
\tfailure := make([]int, len(s))
\tj := 0
\tfor i := 1; i < len(s); i++ {
\t\tfor j > 0 && s[i] != s[j] {
\t\t\tj = failure[j-1]
\t\t}
\t\tif s[i] == s[j] {
\t\t\tj++
\t\t}
\t\tfailure[i] = j
\t}
\treturn failure
}`,
    testCode: `package main

import "testing"

func TestShortestPalindrome(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\ts    string
\t\twant string
\t}{
\t\t{
\t\t\tname: "already_palindrome",
\t\t\ts:    "bab",
\t\t\twant: "bab",
\t\t},
\t\t{
\t\t\tname: "simple_add",
\t\t\ts:    "abcd",
\t\t\twant: "dcbabcd",
\t\t},
\t\t{
\t\t\tname: "empty",
\t\t\ts:    "",
\t\t\twant: "",
\t\t},
\t\t{
\t\t\tname: "single_char",
\t\t\ts:    "a",
\t\t\twant: "a",
\t\t},
\t\t{
\t\t\tname: "two_chars",
\t\t\ts:    "ab",
\t\t\twant: "bab",
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := shortestPalindrome(tt.s)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("shortestPalindrome(%q) = %q, want %q", tt.s, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// shortestPalindrome uses KMP to find longest palindrome prefix.
// Time: O(n), Space: O(n)
func shortestPalindrome(s string) string {
\tif len(s) == 0 {
\t\treturn ""
\t}

\t// Create combined string: s + "#" + reverse(s)
\treverse := ""
\tfor i := len(s) - 1; i >= 0; i-- {
\t\treverse += string(s[i])
\t}

\tcombined := s + "#" + reverse

\t// Build KMP failure function
\tfailure := buildFailureFunction(combined)

\t// The value at the end tells us the longest palindrome prefix
\tlongestPalindromePrefix := failure[len(combined)-1]

\t// Add reverse of non-palindrome suffix to front
\ttoAdd := s[longestPalindromePrefix:]
\tresult := ""
\tfor i := len(toAdd) - 1; i >= 0; i-- {
\t\tresult += string(toAdd[i])
\t}

\treturn result + s
}

// buildFailureFunction constructs KMP failure function.
func buildFailureFunction(s string) []int {
\tfailure := make([]int, len(s))
\tj := 0
\tfor i := 1; i < len(s); i++ {
\t\tfor j > 0 && s[i] != s[j] {
\t\t\tj = failure[j-1]
\t\t}
\t\tif s[i] == s[j] {
\t\t\tj++
\t\t}
\t\tfailure[i] = j
\t}
\treturn failure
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
\tchildren map[byte]*TrieNode
\tword     string
}

// findWords finds all words from board using Trie-based backtracking.
// Time: O(N * 4^L) where N = board size, L = max word length
// Space: O(sum of word lengths) for Trie
func findWords(board [][]byte, words []string) []string {
\t// Build Trie
\troot := &TrieNode{children: make(map[byte]*TrieNode)}
\tfor _, word := range words {
\t\tnode := root
\t\tfor i := 0; i < len(word); i++ {
\t\t\tc := word[i]
\t\t\tif node.children[c] == nil {
\t\t\t\tnode.children[c] = &TrieNode{children: make(map[byte]*TrieNode)}
\t\t\t}
\t\t\tnode = node.children[c]
\t\t}
\t\tnode.word = word
\t}

\tresult := []string{}
\tvisited := make([][]bool, len(board))
\tfor i := range visited {
\t\tvisited[i] = make([]bool, len(board[i]))
\t}

\tvar dfs func(i, j int, node *TrieNode)
\tdfs = func(i, j int, node *TrieNode) {
\t\tif i < 0 || i >= len(board) || j < 0 || j >= len(board[0]) {
\t\t\treturn
\t\t}
\t\tif visited[i][j] {
\t\t\treturn
\t\t}

\t\tc := board[i][j]
\t\tif _, ok := node.children[c]; !ok {
\t\t\treturn
\t\t}

\t\tvisited[i][j] = true
\t\tnode = node.children[c]

\t\tif node.word != "" {
\t\t\tresult = append(result, node.word)
\t\t\tnode.word = "" // Avoid duplicates
\t\t}

\t\tdfs(i+1, j, node)
\t\tdfs(i-1, j, node)
\t\tdfs(i, j+1, node)
\t\tdfs(i, j-1, node)

\t\tvisited[i][j] = false
\t}

\tfor i := 0; i < len(board); i++ {
\t\tfor j := 0; j < len(board[i]); j++ {
\t\t\tdfs(i, j, root)
\t\t}
\t}

\treturn result
}`,
    testCode: `package main

import (
\t"slices"
\t"testing"
)

func TestFindWords(t *testing.T) {
\ttests := []struct {
\t\tname  string
\t\tboard [][]byte
\t\twords []string
\t\twant  []string
\t}{
\t\t{
\t\t\tname: "basic",
\t\t\tboard: [][]byte{
\t\t\t\t{'o', 'a', 'a'},
\t\t\t\t{'e', 't', 'a'},
\t\t\t\t{'t', 'a', 'n'},
\t\t\t},
\t\t\twords: []string{"oath", "pea", "eat", "rain"},
\t\t\twant:  []string{"eat", "oath"},
\t\t},
\t\t{
\t\t\tname: "single_word",
\t\t\tboard: [][]byte{
\t\t\t\t{'a', 'b'},
\t\t\t\t{'c', 'd'},
\t\t\t},
\t\t\twords: []string{"ab", "ba", "aaab", "abab", "baa"},
\t\t\twant:  []string{"ab", "ba"},
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := findWords(tt.board, tt.words)
\t\t\tslices.Sort(got)
\t\t\tslices.Sort(tt.want)
\t\t\tif !slices.Equal(got, tt.want) {
\t\t\t\tt.Errorf("findWords() = %v, want %v", got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

type TrieNode struct {
\tchildren map[byte]*TrieNode
\tword     string
}

// findWords finds all words from board using Trie-based backtracking.
// Time: O(N * 4^L) where N = board size, L = max word length
// Space: O(sum of word lengths) for Trie
func findWords(board [][]byte, words []string) []string {
\t// Build Trie
\troot := &TrieNode{children: make(map[byte]*TrieNode)}
\tfor _, word := range words {
\t\tnode := root
\t\tfor i := 0; i < len(word); i++ {
\t\t\tc := word[i]
\t\t\tif node.children[c] == nil {
\t\t\t\tnode.children[c] = &TrieNode{children: make(map[byte]*TrieNode)}
\t\t\t}
\t\t\tnode = node.children[c]
\t\t}
\t\tnode.word = word
\t}

\tresult := []string{}
\tvisited := make([][]bool, len(board))
\tfor i := range visited {
\t\tvisited[i] = make([]bool, len(board[i]))
\t}

\tvar dfs func(i, j int, node *TrieNode)
\tdfs = func(i, j int, node *TrieNode) {
\t\tif i < 0 || i >= len(board) || j < 0 || j >= len(board[0]) {
\t\t\treturn
\t\t}
\t\tif visited[i][j] {
\t\t\treturn
\t\t}

\t\tc := board[i][j]
\t\tif _, ok := node.children[c]; !ok {
\t\t\treturn
\t\t}

\t\tvisited[i][j] = true
\t\tnode = node.children[c]

\t\tif node.word != "" {
\t\t\tresult = append(result, node.word)
\t\t\tnode.word = "" // Avoid duplicates
\t\t}

\t\tdfs(i+1, j, node)
\t\tdfs(i-1, j, node)
\t\tdfs(i, j+1, node)
\t\tdfs(i, j-1, node)

\t\tvisited[i][j] = false
\t}

\tfor i := 0; i < len(board); i++ {
\t\tfor j := 0; j < len(board[i]); j++ {
\t\t\tdfs(i, j, root)
\t\t}
\t}

\treturn result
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
\t// If string is repeated pattern, then (s+s) with middle char removed contains s
\t// Example: "abab" -> "abab" + "abab" = "abababab", remove first and last -> "babababa" contains "abab" at index 1
\tdoubled := s + s
\treturn len(doubled)-1 > len(s) && contains(doubled[1:len(doubled)-1], s)
}

// contains checks if needle is substring of haystack using naive search
func contains(haystack, needle string) bool {
\tfor i := 0; i <= len(haystack)-len(needle); i++ {
\t\tif haystack[i:i+len(needle)] == needle {
\t\t\treturn true
\t\t}
\t}
\treturn false
}`,
    testCode: `package main

import "testing"

func TestRepeatedSubstringPattern(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\ts    string
\t\twant bool
\t}{
\t\t{
\t\t\tname: "ab_repeated",
\t\t\ts:    "abab",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "no_repeat",
\t\t\ts:    "aba",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "abc_repeated",
\t\t\ts:    "abcabcabcabc",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "single_char",
\t\t\ts:    "a",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "two_same",
\t\t\ts:    "aa",
\t\t\twant: true,
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := repeatedSubstringPattern(tt.s)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("repeatedSubstringPattern(%q) = %v, want %v", tt.s, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// repeatedSubstringPattern checks if s is made of repeating pattern.
// Time: O(n) using KMP, Space: O(n)
// Elegant solution: (s+s)[1:len(s)-1] contains s iff s has repeating pattern
func repeatedSubstringPattern(s string) bool {
\t// If string is repeated pattern, then (s+s) with middle char removed contains s
\t// Example: "abab" -> "abab" + "abab" = "abababab", remove first and last -> "babababa" contains "abab" at index 1
\tdoubled := s + s
\treturn len(doubled)-1 > len(s) && contains(doubled[1:len(doubled)-1], s)
}

// contains checks if needle is substring of haystack using naive search
func contains(haystack, needle string) bool {
\tfor i := 0; i <= len(haystack)-len(needle); i++ {
\t\tif haystack[i:i+len(needle)] == needle {
\t\t\treturn true
\t\t}
\t}
\treturn false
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
\tif len(strs) == 0 {
\t\treturn ""
\t}

\t// Find minimum length
\tminLen := len(strs[0])
\tfor _, s := range strs {
\t\tif len(s) < minLen {
\t\t\tminLen = len(s)
\t\t}
\t}

\t// Vertical scanning: check each character position
\tfor i := 0; i < minLen; i++ {
\t\tc := strs[0][i]
\t\tfor j := 1; j < len(strs); j++ {
\t\t\tif strs[j][i] != c {
\t\t\t\treturn strs[0][:i]
\t\t\t}
\t\t}
\t}

\treturn strs[0][:minLen]
}`,
    testCode: `package main

import "testing"

func TestLongestCommonPrefix(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\tstrs []string
\t\twant string
\t}{
\t\t{
\t\t\tname: "basic",
\t\t\tstrs: []string{"flower", "flow", "flight"},
\t\t\twant: "fl",
\t\t},
\t\t{
\t\t\tname: "no_common",
\t\t\tstrs: []string{"dog", "racecar", "car"},
\t\t\twant: "",
\t\t},
\t\t{
\t\t\tname: "identical",
\t\t\tstrs: []string{"abc", "abc", "abc"},
\t\t\twant: "abc",
\t\t},
\t\t{
\t\t\tname: "empty_string",
\t\t\tstrs: []string{"", "a"},
\t\t\twant: "",
\t\t},
\t\t{
\t\t\tname: "single_string",
\t\t\tstrs: []string{"hello"},
\t\t\twant: "hello",
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := longestCommonPrefix(tt.strs)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("longestCommonPrefix(%v) = %q, want %q", tt.strs, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// longestCommonPrefix finds longest common prefix using vertical scanning.
// Time: O(n * m) where n = number of strings, m = min string length
// Space: O(1) if not counting output
func longestCommonPrefix(strs []string) string {
\tif len(strs) == 0 {
\t\treturn ""
\t}

\t// Find minimum length
\tminLen := len(strs[0])
\tfor _, s := range strs {
\t\tif len(s) < minLen {
\t\t\tminLen = len(s)
\t\t}
\t}

\t// Vertical scanning: check each character position
\tfor i := 0; i < minLen; i++ {
\t\tc := strs[0][i]
\t\tfor j := 1; j < len(strs); j++ {
\t\t\tif strs[j][i] != c {
\t\t\t\treturn strs[0][:i]
\t\t\t}
\t\t}
\t}

\treturn strs[0][:minLen]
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
\tif len(s) != len(goal) {
\t\treturn false
\t}

\t// If goal is a rotation of s, it will appear in s+s
\t// Example: s = "abcd", s+s = "abcdabcd"
\t// All rotations "cdab", "dabc", "bcda", "abcd" appear as substrings
\tdoubled := s + s
\treturn contains2(doubled, goal)
}

// contains2 checks if needle is a substring of haystack
func contains2(haystack, needle string) bool {
\tfor i := 0; i <= len(haystack)-len(needle); i++ {
\t\tif haystack[i:i+len(needle)] == needle {
\t\t\treturn true
\t\t}
\t}
\treturn false
}`,
    testCode: `package main

import "testing"

func TestRotateString(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\ts    string
\t\tgoal string
\t\twant bool
\t}{
\t\t{
\t\t\tname: "rotation_2",
\t\t\ts:    "abcd",
\t\t\tgoal: "cdab",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "not_rotation",
\t\t\ts:    "abcd",
\t\t\tgoal: "dacb",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "identical",
\t\t\ts:    "abcd",
\t\t\tgoal: "abcd",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "single_char",
\t\t\ts:    "a",
\t\t\tgoal: "a",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "different_lengths",
\t\t\ts:    "ab",
\t\t\tgoal: "abc",
\t\t\twant: false,
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := rotateString(tt.s, tt.goal)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("rotateString(%q, %q) = %v, want %v", tt.s, tt.goal, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// rotateString checks if goal is a rotation of s.
// Time: O(n) where n = len(s) + len(goal)
// Space: O(n)
func rotateString(s string, goal string) bool {
\tif len(s) != len(goal) {
\t\treturn false
\t}

\t// If goal is a rotation of s, it will appear in s+s
\t// Example: s = "abcd", s+s = "abcdabcd"
\t// All rotations "cdab", "dabc", "bcda", "abcd" appear as substrings
\tdoubled := s + s
\treturn contains2(doubled, goal)
}

// contains2 checks if needle is a substring of haystack
func contains2(haystack, needle string) bool {
\tfor i := 0; i <= len(haystack)-len(needle); i++ {
\t\tif haystack[i:i+len(needle)] == needle {
\t\t\treturn true
\t\t}
\t}
\treturn false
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
\tif len(s) != len(t) {
\t\treturn false
\t}

\t// Map from s to t
\ts2t := make(map[byte]byte)
\t// Map from t to s (ensures one-to-one mapping)
\tt2s := make(map[byte]byte)

\tfor i := 0; i < len(s); i++ {
\t\tsc, tc := s[i], t[i]

\t\t// Check if sc already has a mapping
\t\tif val, exists := s2t[sc]; exists {
\t\t\tif val != tc {
\t\t\t\treturn false
\t\t\t}
\t\t} else {
\t\t\ts2t[sc] = tc
\t\t}

\t\t// Check if tc already has a mapping (prevents multiple chars mapping to same target)
\t\tif val, exists := t2s[tc]; exists {
\t\t\tif val != sc {
\t\t\t\treturn false
\t\t\t}
\t\t} else {
\t\t\tt2s[tc] = sc
\t\t}
\t}

\treturn true
}`,
    testCode: `package main

import "testing"

func TestIsIsomorphic(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\ts    string
\t\tt    string
\t\twant bool
\t}{
\t\t{
\t\t\tname: "basic_isomorphic",
\t\t\ts:    "egg",
\t\t\tt:    "add",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "not_isomorphic",
\t\t\ts:    "badc",
\t\t\tt:    "baba",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "identical",
\t\t\ts:    "abc",
\t\t\tt:    "abc",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "self_map",
\t\t\ts:    "aa",
\t\t\tt:    "bb",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "two_to_one",
\t\t\ts:    "ab",
\t\t\tt:    "aa",
\t\t\twant: false,
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := isIsomorphic(tt.s, tt.t)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("isIsomorphic(%q, %q) = %v, want %v", tt.s, tt.t, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// isIsomorphic checks if s and t are isomorphic.
// Time: O(n), Space: O(k) where k = size of character set (usually 256)
func isIsomorphic(s string, t string) bool {
\tif len(s) != len(t) {
\t\treturn false
\t}

\t// Map from s to t
\ts2t := make(map[byte]byte)
\t// Map from t to s (ensures one-to-one mapping)
\tt2s := make(map[byte]byte)

\tfor i := 0; i < len(s); i++ {
\t\tsc, tc := s[i], t[i]

\t\t// Check if sc already has a mapping
\t\tif val, exists := s2t[sc]; exists {
\t\t\tif val != tc {
\t\t\t\treturn false
\t\t\t}
\t\t} else {
\t\t\ts2t[sc] = tc
\t\t}

\t\t// Check if tc already has a mapping (prevents multiple chars mapping to same target)
\t\tif val, exists := t2s[tc]; exists {
\t\t\tif val != sc {
\t\t\t\treturn false
\t\t\t}
\t\t} else {
\t\t\tt2s[tc] = sc
\t\t}
\t}

\treturn true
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
\twords := strings.Split(s, " ")

\tif len(pattern) != len(words) {
\t\treturn false
\t}

\t// Bidirectional mapping
\np2w := make(map[rune]string)
\tw2p := make(map[string]rune)

\tfor i, p := range pattern {
\t\tword := words[i]

\t\t// Check if pattern char already has a mapping
\t\tif mapped, exists := p2w[p]; exists {
\t\t\tif mapped != word {
\t\t\t\treturn false
\t\t\t}
\t\t} else {
\t\t\tp2w[p] = word
\t\t}

\t\t// Check if word already has a mapping
\t\tif mapped, exists := w2p[word]; exists {
\t\t\tif mapped != p {
\t\t\t\treturn false
\t\t\t}
\t\t} else {
\t\t\tw2p[word] = p
\t\t}
\t}

\treturn true
}`,
    testCode: `package main

import "testing"

func TestWordPattern(t *testing.T) {
\ttests := []struct {
\t\tname    string
\t\tpattern string
\t\ts       string
\t\twant    bool
\t}{
\t\t{
\t\t\tname:    "abba_match",
\t\t\tpattern: "abba",
\t\t\ts:       "redbluebluered",
\t\t\twant:    true,
\t\t},
\t\t{
\t\t\tname:    "aaaa_nomatch",
\t\t\tpattern: "aaaa",
\t\t\ts:       "asdasdasdasd",
\t\t\twant:    false,
\t\t},
\t\t{
\t\t\tname:    "single",
\t\t\tpattern: "a",
\t\t\ts:       "a",
\t\t\twant:    false,
\t\t},
\t\t{
\t\t\tname:    "length_mismatch",
\t\t\tpattern: "ab",
\t\t\ts:       "aa bb",
\t\t\twant:    true,
\t\t},
\t\t{
\t\t\tname:    "two_words_one_letter",
\t\t\tpattern: "ab",
\t\t\ts:       "aa bb cc",
\t\t\twant:    false,
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := wordPattern(tt.pattern, tt.s)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("wordPattern(%q, %q) = %v, want %v", tt.pattern, tt.s, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

import "strings"

// wordPattern checks if string s matches pattern with bijection.
// Time: O(n + m) where n = len(pattern), m = len(s)
// Space: O(n + k) where k = number of unique words
func wordPattern(pattern string, s string) bool {
\twords := strings.Split(s, " ")

\tif len(pattern) != len(words) {
\t\treturn false
\t}

\t// Bidirectional mapping
\np2w := make(map[rune]string)
\tw2p := make(map[string]rune)

\tfor i, p := range pattern {
\t\tword := words[i]

\t\t// Check if pattern char already has a mapping
\t\tif mapped, exists := p2w[p]; exists {
\t\t\tif mapped != word {
\t\t\t\treturn false
\t\t\t}
\t\t} else {
\t\t\tp2w[p] = word
\t\t}

\t\t// Check if word already has a mapping
\t\tif mapped, exists := w2p[word]; exists {
\t\t\tif mapped != p {
\t\t\t\treturn false
\t\t\t}
\t\t} else {
\t\t\tw2p[word] = p
\t\t}
\t}

\treturn true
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
\t"sort"
)

// groupAnagrams groups anagrams using sorted string as key.
// Time: O(n * k log k) where n = len(strs), k = max length of string
// Space: O(n * k) for the hash map
func groupAnagrams(strs []string) [][]string {
\tanagramMap := make(map[string][]string)

\tfor _, str := range strs {
\t\t// Sort characters to get canonical form
\t\trunes := []rune(str)
\t\tsort.Slice(runes, func(i, j int) bool {
\t\t\treturn runes[i] < runes[j]
\t\t})
\t\tkey := string(runes)

\t\tanagramMap[key] = append(anagramMap[key], str)
\t}

\tresult := [][]string{}
\tfor _, group := range anagramMap {
\t\tresult = append(result, group)
\t}

\treturn result
}`,
    testCode: `package main

import (
\t"slices"
\t"testing"
)

func TestGroupAnagrams(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\tstrs []string
\t\twant [][]string
\t}{
\t\t{
\t\t\tname: "basic",
\t\t\tstrs: []string{"eat", "tea", "tan", "ate", "nat", "bat"},
\t\t\twant: [][]string{{"bat"}, {"nat", "tan"}, {"ate", "eat", "tea"}},
\t\t},
\t\t{
\t\t\tname: "single_empty",
\t\t\tstrs: []string{""},
\t\t\twant: [][]string{{""}},
\t\t},
\t\t{
\t\t\tname: "no_anagrams",
\t\t\tstrs: []string{"a"},
\t\t\twant: [][]string{{"a"}},
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := groupAnagrams(tt.strs)
\t\t\t// Sort for comparison
\t\tfor _, group := range got {
\t\t\t\tslices.Sort(group)
\t\t\t}
\t\tslices.SortFunc(got, func(a, b []string) int {
\t\t\t\tif len(a) != len(b) {
\t\t\t\t\treturn len(a) - len(b)
\t\t\t\t}
\t\t\t\tif len(a) > 0 && a[0] != b[0] {
\t\t\t\t\tif a[0] < b[0] {
\t\t\t\t\t\treturn -1
\t\t\t\t\t}
\t\t\t\t\treturn 1
\t\t\t\t}
\t\t\t\treturn 0
\t\t\t})

\t\t\tfor _, group := range tt.want {
\t\t\t\tslices.Sort(group)
\t\t\t}
\t\t\tslices.SortFunc(tt.want, func(a, b []string) int {
\t\t\t\tif len(a) != len(b) {
\t\t\t\t\treturn len(a) - len(b)
\t\t\t\t}
\t\t\t\tif len(a) > 0 && a[0] != b[0] {
\t\t\t\t\tif a[0] < b[0] {
\t\t\t\t\t\treturn -1
\t\t\t\t\t}
\t\t\t\t\treturn 1
\t\t\t\t}
\t\t\t\treturn 0
\t\t\t})

\t\t\tif len(got) != len(tt.want) {
\t\t\t\tt.Errorf("groupAnagrams() = %v, want %v", got, tt.want)
\t\t\t\treturn
\t\t\t}
\t\t\tfor i := range got {
\t\t\t\tif !slices.Equal(got[i], tt.want[i]) {
\t\t\t\t\tt.Errorf("groupAnagrams() group %d = %v, want %v", i, got[i], tt.want[i])
\t\t\t\t}
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

import (
\t"sort"
)

// groupAnagrams groups anagrams using sorted string as key.
// Time: O(n * k log k) where n = len(strs), k = max length of string
// Space: O(n * k) for the hash map
func groupAnagrams(strs []string) [][]string {
\tanagramMap := make(map[string][]string)

\tfor _, str := range strs {
\t\t// Sort characters to get canonical form
\t\trunes := []rune(str)
\t\tsort.Slice(runes, func(i, j int) bool {
\t\t\treturn runes[i] < runes[j]
\t\t})
\t\tkey := string(runes)

\t\tanagramMap[key] = append(anagramMap[key], str)
\t}

\tresult := [][]string{}
\tfor _, group := range anagramMap {
\t\tresult = append(result, group)
\t}

\treturn result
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
\tcharCount := [26]int{}

\t// Count frequencies
\tfor _, c := range s {
\t\tcharCount[c-'a']++
\t}

\t// Count characters with odd frequency
\toddCount := 0
\tfor _, count := range charCount {
\t\tif count%2 == 1 {
\t\t\toddCount++
\t\t}
\t}

\t// At most one character can have odd frequency
\treturn oddCount <= 1
}`,
    testCode: `package main

import "testing"

func TestCanPermutePalindrome(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\ts    string
\t\twant bool
\t}{
\t\t{
\t\t\tname: "even_length",
\t\t\ts:    "abccccdd",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "no_palindrome",
\t\t\ts:    "abc",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "single_char",
\t\t\ts:    "a",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "two_different",
\t\t\ts:    "ab",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "all_same",
\t\t\ts:    "aaaa",
\t\t\twant: true,
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := canPermutePalindrome(tt.s)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("canPermutePalindrome(%q) = %v, want %v", tt.s, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// canPermutePalindrome checks if s can be rearranged into a palindrome.
// Time: O(n), Space: O(1) (26 lowercase letters max)
func canPermutePalindrome(s string) bool {
\tcharCount := [26]int{}

\t// Count frequencies
\tfor _, c := range s {
\t\tcharCount[c-'a']++
\t}

\t// Count characters with odd frequency
\toddCount := 0
\tfor _, count := range charCount {
\t\tif count%2 == 1 {
\t\t\toddCount++
\t\t}
\t}

\t// At most one character can have odd frequency
\treturn oddCount <= 1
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
\tif len(s) != len(t) {
\t\treturn false
\t}

\tcharCount := [26]int{}

\t// Count characters in s
\tfor _, c := range s {
\t\tcharCount[c-'a']++
\t}

\t// Decrement for characters in t
\tfor _, c := range t {
\t\tcharCount[c-'a']--
\t}

\t// All counts should be zero
\tfor _, count := range charCount {
\t\tif count != 0 {
\t\t\treturn false
\t\t}
\t}

\treturn true
}`,
    testCode: `package main

import "testing"

func TestIsAnagram(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\ts    string
\t\tt    string
\t\twant bool
\t}{
\t\t{
\t\t\tname: "valid_anagram",
\t\t\ts:    "anagram",
\t\t\tt:    "nagaram",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "not_anagram",
\t\t\ts:    "rat",
\t\t\tt:    "car",
\t\t\twant: false,
\t\t},
\t\t{
\t\t\tname: "identical",
\t\t\ts:    "abc",
\t\t\tt:    "abc",
\t\t\twant: true,
\t\t},
\t\t{
\t\t\tname: "length_diff",
\t\t\ts:    "ab",
\t\t\tt:    "abc",
\t\t\twant: false,
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := isAnagram(tt.s, tt.t)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("isAnagram(%q, %q) = %v, want %v", tt.s, tt.t, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// isAnagram checks if t is an anagram of s using frequency counting.
// Time: O(n), Space: O(1) (26 lowercase letters max)
func isAnagram(s string, t string) bool {
\tif len(s) != len(t) {
\t\treturn false
\t}

\tcharCount := [26]int{}

\t// Count characters in s
\tfor _, c := range s {
\t\tcharCount[c-'a']++
\t}

\t// Decrement for characters in t
\tfor _, c := range t {
\t\tcharCount[c-'a']--
\t}

\t// All counts should be zero
\tfor _, count := range charCount {
\t\tif count != 0 {
\t\t\treturn false
\t\t}
\t}

\treturn true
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
\ttype stackItem struct {
\t\tisNum bool
\t\tval   interface{}
\t}

\tstack := []stackItem{}
\ti := 0

\tfor i < len(s) {
\t\tc := s[i]

\t\tif c >= '0' && c <= '9' {
\t\t\t// Parse the number
\t\t\tnum := 0
\t\t\tfor i < len(s) && s[i] >= '0' && s[i] <= '9' {
\t\t\t\tnum = num*10 + int(s[i]-'0')
\t\t\t\ti++
\t\t\t}
\t\t\tstack = append(stack, stackItem{true, num})
\t\t\tcontinue
\t\t} else if c == '[' {
\t\t\ti++
\t\t} else if c == ']' {
\t\t\ti++
\t\t\t// Pop and build string
\t\t\tvar str string
\t\t\tfor len(stack) > 0 && !stack[len(stack)-1].isNum {
\t\t\t\tstr = stack[len(stack)-1].val.(string) + str
\t\t\t\tstack = stack[:len(stack)-1]
\t\t\t}

\t\t\t// Pop the number
\t\t\tvar num int
\t\t\tif len(stack) > 0 && stack[len(stack)-1].isNum {
\t\t\t\tnum = stack[len(stack)-1].val.(int)
\t\t\t\tstack = stack[:len(stack)-1]
\t\t\t}

\t\t\t// Repeat and push back
\t\t\tresult := ""
\t\t\tfor j := 0; j < num; j++ {
\t\t\t\tresult += str
\t\t\t}
\t\t\tstack = append(stack, stackItem{false, result})
\t\t} else {
\t\t\t// Regular character
\t\t\tvar str string
\t\t\tfor i < len(s) && s[i] != '[' && s[i] != ']' && (s[i] < '0' || s[i] > '9') {
\t\t\t\tstr += string(s[i])
\t\t\t\ti++
\t\t\t}
\t\t\tstack = append(stack, stackItem{false, str})
\t\t}
\t}

\t// Combine all strings in stack
\tresult := ""
\tfor _, item := range stack {
\t\tif !item.isNum {
\t\t\tresult += item.val.(string)
\t\t}
\t}

\treturn result
}`,
    testCode: `package main

import "testing"

func TestDecodeString(t *testing.T) {
\ttests := []struct {
\t\tname string
\t\ts    string
\t\twant string
\t}{
\t\t{
\t\t\tname: "nested",
\t\t\ts:    "3[a2[c]]",
\t\t\twant: "accaccacc",
\t\t},
\t\t{
\t\t\tname: "multiple_groups",
\t\t\ts:    "2[abc]3[cd]ef",
\t\t\twant: "abcabccdcdcdef",
\t\t},
\t\t{
\t\t\tname: "single_decode",
\t\t\ts:    "2[a]",
\t\t\twant: "aa",
\t\t},
\t\t{
\t\t\tname: "complex_nesting",
\t\t\ts:    "100[a]2[abc]3[cd]xyz",
\t\t\twant: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabcabccdcdcdxyz",
\t\t},
\t}

\tfor _, tt := range tests {
\t\tt.Run(tt.name, func(t *testing.T) {
\t\t\tgot := decodeString(tt.s)
\t\t\tif got != tt.want {
\t\t\t\tt.Errorf("decodeString(%q) = %q, want %q", tt.s, got, tt.want)
\t\t\t}
\t\t})
\t}
}`,
    solution: `package main

// decodeString decodes nested encoded strings using stack-based approach.
// Time: O(max_k * n) where max_k is largest multiplier, n is decoded length
// Space: O(sum of all decoded string lengths)
func decodeString(s string) string {
\ttype stackItem struct {
\t\tisNum bool
\t\tval   interface{}
\t}

\tstack := []stackItem{}
\ti := 0

\tfor i < len(s) {
\t\tc := s[i]

\t\tif c >= '0' && c <= '9' {
\t\t\t// Parse the number
\t\t\tnum := 0
\t\t\tfor i < len(s) && s[i] >= '0' && s[i] <= '9' {
\t\t\t\tnum = num*10 + int(s[i]-'0')
\t\t\t\ti++
\t\t\t}
\t\t\tstack = append(stack, stackItem{true, num})
\t\t\tcontinue
\t\t} else if c == '[' {
\t\t\ti++
\t\t} else if c == ']' {
\t\t\ti++
\t\t\t// Pop and build string
\t\t\tvar str string
\t\t\tfor len(stack) > 0 && !stack[len(stack)-1].isNum {
\t\t\t\tstr = stack[len(stack)-1].val.(string) + str
\t\t\t\tstack = stack[:len(stack)-1]
\t\t\t}

\t\t\t// Pop the number
\t\t\tvar num int
\t\t\tif len(stack) > 0 && stack[len(stack)-1].isNum {
\t\t\t\tnum = stack[len(stack)-1].val.(int)
\t\t\t\tstack = stack[:len(stack)-1]
\t\t\t}

\t\t\t// Repeat and push back
\t\t\tresult := ""
\t\t\tfor j := 0; j < num; j++ {
\t\t\t\tresult += str
\t\t\t}
\t\t\tstack = append(stack, stackItem{false, result})
\t\t} else {
\t\t\t// Regular character
\t\t\tvar str string
\t\t\tfor i < len(s) && s[i] != '[' && s[i] != ']' && (s[i] < '0' || s[i] > '9') {
\t\t\t\tstr += string(s[i])
\t\t\t\ti++
\t\t\t}
\t\t\tstack = append(stack, stackItem{false, str})
\t\t}
\t}

\t// Combine all strings in stack
\tresult := ""
\tfor _, item := range stack {
\t\tif !item.isNum {
\t\t\tresult += item.val.(string)
\t\t}
\t}

\treturn result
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
