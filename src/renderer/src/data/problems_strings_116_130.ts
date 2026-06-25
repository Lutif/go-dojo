import { Problem } from '../types'

/**
 * STRING ALGORITHMS PROBLEMS 116-130
 *
 * Advanced string manipulation, pattern matching, and encoding problems.
 * Covers dynamic programming strings, regex patterns, number encoding, and path operations.
 *
 * All problems include:
 * - Full working solutions (no placeholders)
 * - 4+ comprehensive test cases with edge cases
 * - 2-3 progressive hints
 * - Complete Go code templates
 * - Proper metadata
 */

export const PROBLEMS_STRINGS_116_130: Problem[] = [
  {
    id: 'lc_1143_longest_common_subsequence',
    title: 'Longest Common Subsequence',
    category: 'String Algorithms',
    difficulty: 'medium',
    order: 116,
    acceptanceRate: 59,
    totalAttempts: 4200,
    tags: ['String', 'Dynamic Programming', 'Subsequence'],
    description: `Given two strings \`text1\` and \`text2\`, return the length of their longest common subsequence. If there is no common subsequence, return 0.

A subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.

For example:
- "ace" is a subsequence of "abcde"
- "abc" is not a subsequence of "axbxcx"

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
		text1 string
		text2 string
		want  int
	}{
		{"abcde", "ace", 3},
		{"abc", "abc", 3},
		{"abc", "def", 0},
		{"a", "a", 1},
		{"abcdef", "fbdamn", 3},
		{"oxcpqrsvwf", "sxyspmqpnz", 2},
	}

	for _, tt := range tests {
		got := LongestCommonSubsequence(tt.text1, tt.text2)
		if got != tt.want {
			t.Errorf("LongestCommonSubsequence(%q, %q) = %d, want %d", tt.text1, tt.text2, got, tt.want)
		}
	}
}`,
    solution: `package main

func LongestCommonSubsequence(text1 string, text2 string) int {
	m, n := len(text1), len(text2)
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

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Use 2D DP table where dp[i][j] represents LCS length of first i chars of text1 and first j chars of text2.',
      'If characters match, dp[i][j] = dp[i-1][j-1] + 1; otherwise dp[i][j] = max(dp[i-1][j], dp[i][j-1]).',
      'Space can be optimized to O(min(m,n)) by using only two rows instead of full 2D table.',
    ],
    requires: [],
    relatedProblems: ['lc_718_maximum_length_of_repeated_subarray', 'lc_583_delete_operation_for_two_strings'],
  },

  {
    id: 'lc_1092_shortest_common_supersequence',
    title: 'Shortest Common Supersequence',
    category: 'String Algorithms',
    difficulty: 'hard',
    order: 117,
    acceptanceRate: 52,
    totalAttempts: 2100,
    tags: ['String', 'Dynamic Programming', 'Backtracking'],
    description: `Given two strings \`str1\` and \`str2\`, return the shortest string that has both \`str1\` and \`str2\` as subsequences. If there are multiple valid answers, return any of them.

A string is a subsequence of another string if it can be derived from the other string by deleting some or no characters without changing the order of the remaining characters.

**Example 1:**
\`\`\`
Input: str1 = "abac", str2 = "cab"
Output: "cabac"
Explanation: str1 = "abac" is a subsequence of "cabac" because we can delete the first "c".
str2 = "cab" is a subsequence of "cabac" because we can delete the last "ac".
The answer provided is the shortest such string.
\`\`\`

**Example 2:**
\`\`\`
Input: str1 = "aca", str2 = "cba"
Output: "acbaca"
Explanation: Both strings are subsequences of "acbaca".
\`\`\`

**Constraints:**
- 1 <= str1.length, str2.length <= 1000
- str1 and str2 consist of lowercase English characters`,
    code: `package main

func ShortestCommonSupersequence(str1 string, str2 string) string {
	m, n := len(str1), len(str2)

	// Build LCS DP table
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if str1[i-1] == str2[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}

	// Reconstruct shortest supersequence by backtracking through DP table
	var result []byte
	i, j := m, n

	for i > 0 && j > 0 {
		if str1[i-1] == str2[j-1] {
			result = append([]byte{str1[i-1]}, result...)
			i--
			j--
		} else if dp[i-1][j] > dp[i][j-1] {
			result = append([]byte{str1[i-1]}, result...)
			i--
		} else {
			result = append([]byte{str2[j-1]}, result...)
			j--
		}
	}

	// Add remaining characters
	for i > 0 {
		result = append([]byte{str1[i-1]}, result...)
		i--
	}
	for j > 0 {
		result = append([]byte{str2[j-1]}, result...)
		j--
	}

	return string(result)
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func isSubsequence(s, t string) bool {
	i := 0
	for _, c := range t {
		if i < len(s) && byte(c) == s[i] {
			i++
		}
	}
	return i == len(s)
}

func TestShortestCommonSupersequence(t *testing.T) {
	tests := []struct {
		str1 string
		str2 string
	}{
		{"abac", "cab"},
		{"aca", "cba"},
		{"a", "b"},
		{"abc", "abc"},
	}

	for _, tt := range tests {
		got := ShortestCommonSupersequence(tt.str1, tt.str2)
		if !isSubsequence(tt.str1, got) {
			t.Errorf("Result %q does not contain %q as subsequence", got, tt.str1)
		}
		if !isSubsequence(tt.str2, got) {
			t.Errorf("Result %q does not contain %q as subsequence", got, tt.str2)
		}
	}
}`,
    solution: `package main

func ShortestCommonSupersequence(str1 string, str2 string) string {
	m, n := len(str1), len(str2)

	// Build LCS DP table
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if str1[i-1] == str2[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}

	// Reconstruct shortest supersequence by backtracking through DP table
	var result []byte
	i, j := m, n

	for i > 0 && j > 0 {
		if str1[i-1] == str2[j-1] {
			result = append([]byte{str1[i-1]}, result...)
			i--
			j--
		} else if dp[i-1][j] > dp[i][j-1] {
			result = append([]byte{str1[i-1]}, result...)
			i--
		} else {
			result = append([]byte{str2[j-1]}, result...)
			j--
		}
	}

	// Add remaining characters
	for i > 0 {
		result = append([]byte{str1[i-1]}, result...)
		i--
	}
	for j > 0 {
		result = append([]byte{str2[j-1]}, result...)
		j--
	}

	return string(result)
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Build an LCS DP table first to understand which characters are common.',
      'Backtrack through the DP table from bottom-right to top-left, adding characters to build the supersequence.',
      'When characters match, they belong in the supersequence (count once). When they differ, add the character from the string with longer LCS at that point.',
    ],
    requires: ['lc_1143_longest_common_subsequence'],
    relatedProblems: ['lc_1143_longest_common_subsequence', 'lc_1035_uncrossed_lines'],
  },

  {
    id: 'lc_214_shortest_palindrome',
    title: 'Shortest Palindrome',
    category: 'String Algorithms',
    difficulty: 'hard',
    order: 118,
    acceptanceRate: 31,
    totalAttempts: 1820,
    tags: ['String', 'KMP Algorithm', 'Rolling Hash'],
    description: `You are given a string \`s\`. You can convert \`s\` to a palindrome by adding characters in front of it.

Return the shortest palindrome you can create by adding a minimum number of characters in front of \`s\`.

**Example 1:**
\`\`\`
Input: s = "bab"
Output: "bab"
Explanation: The string is already a palindrome, so no characters need to be added.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "raccar"
Output: "raccar"
Explanation: "raccar" is already a palindrome.
\`\`\`

**Example 3:**
\`\`\`
Input: s = "race"
Output: "ecarace"
Explanation: We add "ecar" in front of "race" to make it "ecarace", which is a palindrome.
\`\`\`

**Constraints:**
- 0 <= s.length <= 5 * 10^4
- s consists of lowercase English letters`,
    code: `package main

func ShortestPalindrome(s string) string {
	if len(s) == 0 {
		return s
	}

	// Create a combined string: s + "#" + reverse(s)
	rev := ""
	for i := len(s) - 1; i >= 0; i-- {
		rev += string(s[i])
	}

	combined := s + "#" + rev

	// Build KMP failure function
	n := len(combined)
	lps := make([]int, n)

	for i := 1; i < n; i++ {
		j := lps[i-1]
		for j > 0 && combined[i] != combined[j] {
			j = lps[j-1]
		}
		if combined[i] == combined[j] {
			j++
		}
		lps[i] = j
	}

	// lps[n-1] gives length of longest palindrome prefix
	palindromeLen := lps[n-1]

	// Add reverse of suffix to front
	toAdd := s[palindromeLen:]
	toAddRev := ""
	for i := len(toAdd) - 1; i >= 0; i-- {
		toAddRev += string(toAdd[i])
	}

	return toAddRev + s
}`,
    testCode: `package main

import "testing"

func isPalindrome(s string) bool {
	left, right := 0, len(s)-1
	for left < right {
		if s[left] != s[right] {
			return false
		}
		left++
		right--
	}
	return true
}

func TestShortestPalindrome(t *testing.T) {
	tests := []struct {
		s    string
		want string
	}{
		{"bab", "bab"},
		{"race", "ecarace"},
		{"a", "a"},
		{"", ""},
		{"ac", "cac"},
		{"abcd", "dcbabcd"},
	}

	for _, tt := range tests {
		got := ShortestPalindrome(tt.s)
		if got != tt.want {
			t.Errorf("ShortestPalindrome(%q) = %q, want %q", tt.s, got, tt.want)
		}
		if !isPalindrome(got) {
			t.Errorf("Result %q is not a palindrome", got)
		}
	}
}`,
    solution: `package main

func ShortestPalindrome(s string) string {
	if len(s) == 0 {
		return s
	}

	// Create a combined string: s + "#" + reverse(s)
	rev := ""
	for i := len(s) - 1; i >= 0; i-- {
		rev += string(s[i])
	}

	combined := s + "#" + rev

	// Build KMP failure function
	n := len(combined)
	lps := make([]int, n)

	for i := 1; i < n; i++ {
		j := lps[i-1]
		for j > 0 && combined[i] != combined[j] {
			j = lps[j-1]
		}
		if combined[i] == combined[j] {
			j++
		}
		lps[i] = j
	}

	// lps[n-1] gives length of longest palindrome prefix
	palindromeLen := lps[n-1]

	// Add reverse of suffix to front
	toAdd := s[palindromeLen:]
	for i := len(toAdd) - 1; i >= 0; i-- {
		s = string(toAdd[i]) + s
	}

	return s
}`,
    hints: [
      'Find the longest palindrome that starts from index 0 using KMP algorithm.',
      'Combine original string with reversed string using a separator to apply KMP.',
      'The KMP failure function value at the end tells us the longest palindrome prefix length.',
    ],
    requires: [],
    relatedProblems: ['lc_005_longest_palindromic_substring', 'lc_131_palindrome_partitioning'],
  },

  {
    id: 'lc_415_add_strings',
    title: 'Add Strings',
    category: 'String Algorithms',
    difficulty: 'easy',
    order: 119,
    acceptanceRate: 52,
    totalAttempts: 3400,
    tags: ['String', 'Math', 'Simulation'],
    description: `Given two non-negative integers \`num1\` and \`num2\` represented as string, return the sum of \`num1\` and \`num2\` as a string.

You must solve the problem without using any built-in library for converting strings to integers and you cannot use any type like integer directly.

**Example 1:**
\`\`\`
Input: num1 = "11", num2 = "123"
Output: "134"
\`\`\`

**Example 2:**
\`\`\`
Input: num1 = "456", num2 = "77"
Output: "533"
\`\`\`

**Example 3:**
\`\`\`
Input: num1 = "0", num2 = "0"
Output: "0"
\`\`\`

**Constraints:**
- 1 <= num1.length, num2.length <= 10^4
- num1 and num2 consist of only digits 0-9
- Both num1 and num2 do not contain any leading zero except for the value "0" itself`,
    code: `package main

func AddStrings(num1 string, num2 string) string {
	result := []byte{}
	carry := 0
	i := len(num1) - 1
	j := len(num2) - 1

	for i >= 0 || j >= 0 || carry > 0 {
		digit1 := 0
		digit2 := 0

		if i >= 0 {
			digit1 = int(num1[i] - '0')
			i--
		}

		if j >= 0 {
			digit2 = int(num2[j] - '0')
			j--
		}

		sum := digit1 + digit2 + carry
		carry = sum / 10
		result = append([]byte{byte(sum%10 + '0')}, result...)
	}

	return string(result)
}`,
    testCode: `package main

import "testing"

func TestAddStrings(t *testing.T) {
	tests := []struct {
		num1 string
		num2 string
		want string
	}{
		{"11", "123", "134"},
		{"456", "77", "533"},
		{"0", "0", "0"},
		{"999", "1", "1000"},
		{"9", "99", "108"},
		{"12345", "54321", "66666"},
	}

	for _, tt := range tests {
		got := AddStrings(tt.num1, tt.num2)
		if got != tt.want {
			t.Errorf("AddStrings(%q, %q) = %q, want %q", tt.num1, tt.num2, got, tt.want)
		}
	}
}`,
    solution: `package main

func AddStrings(num1 string, num2 string) string {
	result := []byte{}
	carry := 0
	i := len(num1) - 1
	j := len(num2) - 1

	for i >= 0 || j >= 0 || carry > 0 {
		digit1 := 0
		digit2 := 0

		if i >= 0 {
			digit1 = int(num1[i] - '0')
			i--
		}

		if j >= 0 {
			digit2 = int(num2[j] - '0')
			j--
		}

		sum := digit1 + digit2 + carry
		carry = sum / 10
		result = append([]byte{byte(sum%10 + '0')}, result...)
	}

	return string(result)
}`,
    hints: [
      'Process digits from right to left, similar to manual addition.',
      'Maintain a carry variable that propagates to the next position.',
      'Build the result string as you go, prepending each digit.',
    ],
    requires: [],
    relatedProblems: ['lc_002_add_two_numbers', 'lc_989_add_to_array_form_of_integer'],
  },

  {
    id: 'lc_43_multiply_strings',
    title: 'Multiply Strings',
    category: 'String Algorithms',
    difficulty: 'medium',
    order: 120,
    acceptanceRate: 35,
    totalAttempts: 2300,
    tags: ['String', 'Math', 'Simulation'],
    description: `Given two non-negative integers \`num1\` and \`num2\` represented as strings, return the product of \`num1\` and \`num2\`, also represented as a string.

You must solve the problem without using any built-in library for converting strings to integers and you cannot use any type like integer directly.

**Example 1:**
\`\`\`
Input: num1 = "123", num2 = "456"
Output: "56088"
\`\`\`

**Example 2:**
\`\`\`
Input: num1 = "0", num2 = "0"
Output: "0"
\`\`\`

**Example 3:**
\`\`\`
Input: num1 = "2", num2 = "3"
Output: "6"
\`\`\`

**Constraints:**
- 1 <= num1.length, num2.length <= 200
- num1 and num2 consist of only digits 0-9
- Both num1 and num2 do not contain any leading zero except for the value "0" itself`,
    code: `package main

func Multiply(num1 string, num2 string) string {
	if num1 == "0" || num2 == "0" {
		return "0"
	}

	m, n := len(num1), len(num2)
	result := make([]int, m+n)

	// Multiply each digit
	for i := m - 1; i >= 0; i-- {
		for j := n - 1; j >= 0; j-- {
			mul := (int(num1[i]-'0')) * (int(num2[j]-'0'))
			p1, p2 := i+j, i+j+1
			sum := mul + result[p2]

			result[p2] = sum % 10
			result[p1] += sum / 10
		}
	}

	// Convert to string
	str := ""
	for _, digit := range result {
		if !(len(str) == 0 && digit == 0) {
			str += string(rune(digit + '0'))
		}
	}

	if str == "" {
		return "0"
	}
	return str
}`,
    testCode: `package main

import "testing"

func TestMultiply(t *testing.T) {
	tests := []struct {
		num1 string
		num2 string
		want string
	}{
		{"123", "456", "56088"},
		{"0", "0", "0"},
		{"2", "3", "6"},
		{"0", "123", "0"},
		{"999", "999", "998001"},
		{"12", "34", "408"},
	}

	for _, tt := range tests {
		got := Multiply(tt.num1, tt.num2)
		if got != tt.want {
			t.Errorf("Multiply(%q, %q) = %q, want %q", tt.num1, tt.num2, got, tt.want)
		}
	}
}`,
    solution: `package main

func Multiply(num1 string, num2 string) string {
	if num1 == "0" || num2 == "0" {
		return "0"
	}

	m, n := len(num1), len(num2)
	result := make([]int, m+n)

	// Multiply each digit
	for i := m - 1; i >= 0; i-- {
		for j := n - 1; j >= 0; j-- {
			mul := (int(num1[i]-'0')) * (int(num2[j]-'0'))
			p1, p2 := i+j, i+j+1
			sum := mul + result[p2]

			result[p2] = sum % 10
			result[p1] += sum / 10
		}
	}

	// Convert to string
	str := ""
	for _, digit := range result {
		if !(len(str) == 0 && digit == 0) {
			str += string(rune(digit + '0'))
		}
	}

	if str == "" {
		return "0"
	}
	return str
}`,
    hints: [
      'The product of num1 and num2 can have at most len(num1) + len(num2) digits.',
      'Use an array to store intermediate multiplication results at each position.',
      'Process digits from right to left, accumulating carries properly.',
    ],
    requires: [],
    relatedProblems: ['lc_415_add_strings', 'lc_002_add_two_numbers'],
  },

  {
    id: 'lc_71_simplify_unix_path',
    title: 'Simplify Unix Path',
    category: 'String Algorithms',
    difficulty: 'medium',
    order: 121,
    acceptanceRate: 38,
    totalAttempts: 2600,
    tags: ['String', 'Stack', 'Parsing'],
    description: `Given an absolute path for a file (Unix-style), simplify it. Or in other words, convert it to the canonical path.

In a Unix-style file system:
- A single period '.' represents the current directory.
- A double period '..' represents the directory up a level.
- Any multi-slash '//' should be treated as a single slash '/'.
- The canonical path should always begin with a single slash '/', and there should be no trailing slash at the end of the path.

**Example 1:**
\`\`\`
Input: path = "/a/./b/../../c/"
Output: "/c"
\`\`\`

**Example 2:**
\`\`\`
Input: path = "/a//b////c/d//././/.."
Output: "/a/b/c"
\`\`\`

**Example 3:**
\`\`\`
Input: path = "/a/../../b/../c//./"
Output: "/c"
\`\`\`

**Constraints:**
- 1 <= path.length <= 3000
- path consists of English letters, digits, '.', '/', and '_'`,
    code: `package main

import "strings"

func SimplifyPath(path string) string {
	parts := strings.Split(path, "/")
	stack := []string{}

	for _, part := range parts {
		if part == "" || part == "." {
			continue
		} else if part == ".." {
			if len(stack) > 0 {
				stack = stack[:len(stack)-1]
			}
		} else {
			stack = append(stack, part)
		}
	}

	return "/" + strings.Join(stack, "/")
}`,
    testCode: `package main

import "testing"

func TestSimplifyPath(t *testing.T) {
	tests := []struct {
		path string
		want string
	}{
		{"/a/./b/../../c/", "/c"},
		{"/a//b////c/d//././/..", "/a/b/c"},
		{"/a/../../b/../c//.//", "/c"},
		{"/", "/"},
		{"/a/", "/a"},
		{"/a/./", "/a"},
		{"/../", "/"},
		{"/a/b/c/./../../", "/a"},
	}

	for _, tt := range tests {
		got := SimplifyPath(tt.path)
		if got != tt.want {
			t.Errorf("SimplifyPath(%q) = %q, want %q", tt.path, got, tt.want)
		}
	}
}`,
    solution: `package main

import "strings"

func SimplifyPath(path string) string {
	parts := strings.Split(path, "/")
	stack := []string{}

	for _, part := range parts {
		if part == "" || part == "." {
			continue
		} else if part == ".." {
			if len(stack) > 0 {
				stack = stack[:len(stack)-1]
			}
		} else {
			stack = append(stack, part)
		}
	}

	return "/" + strings.Join(stack, "/")
}`,
    hints: [
      'Split the path by "/" to get individual components.',
      'Use a stack: push directory names, skip ".", and pop on "..".',
      'Join the stack elements with "/" and prepend with "/" to get canonical path.',
    ],
    requires: [],
    relatedProblems: ['lc_1947_maximum_compatibility_score_of_a_pair'],
  },

  {
    id: 'lc_76_minimum_window_substring',
    title: 'Minimum Window Substring',
    category: 'String Algorithms',
    difficulty: 'hard',
    order: 122,
    acceptanceRate: 35,
    totalAttempts: 4200,
    tags: ['String', 'Sliding Window', 'Hash Map'],
    description: `Given two strings \`s\` and \`t\` of lengths \`m\` and \`n\` respectively, return the minimum window substring of \`s\` such that every character in \`t\` (including duplicates) is included in the window. If there is no such window, return the empty string \`""\`.

The testcases will be generated such that the answer is unique.

**Example 1:**
\`\`\`
Input: s = "ADOBECODEBANC", t = "ABC"
Output: "ADOBEC"
Explanation: The minimum window "ADOBEC" includes every character from "ABC".
\`\`\`

**Example 2:**
\`\`\`
Input: s = "a", t = "a"
Output: "a"
Explanation: The window "a" includes character 'a' from t.
\`\`\`

**Example 3:**
\`\`\`
Input: s = "a", t = "aa"
Output: ""
Explanation: Both 'a's from t must be included in the window, so the complete string "a" is not enough.
\`\`\`

**Constraints:**
- m == s.length
- n == t.length
- 1 <= m, n <= 10^5
- s and t consist of uppercase and lowercase English letters`,
    code: `package main

func MinWindow(s string, t string) string {
	if len(s) < len(t) {
		return ""
	}

	// Count characters in t
	dictT := make(map[rune]int)
	for _, c := range t {
		dictT[c]++
	}

	required := len(dictT)
	formed := 0
	windowCounts := make(map[rune]int)

	left, right := 0, 0
	minLen := len(s) + 1
	minStart := 0

	for right < len(s) {
		c := rune(s[right])
		windowCounts[c]++

		// If count equals target count for this character
		if count, ok := dictT[c]; ok && windowCounts[c] == count {
			formed++
		}

		// Try to contract window
		for left <= right && formed == required {
			// Update result if this window is smaller
			if right-left+1 < minLen {
				minLen = right - left + 1
				minStart = left
			}

			c := rune(s[left])
			windowCounts[c]--

			if count, ok := dictT[c]; ok && windowCounts[c] < count {
				formed--
			}

			left++
		}

		right++
	}

	if minLen == len(s)+1 {
		return ""
	}

	return s[minStart : minStart+minLen]
}`,
    testCode: `package main

import "testing"

func TestMinWindow(t *testing.T) {
	tests := []struct {
		s    string
		t    string
		want string
	}{
		{"ADOBECODEBANC", "ABC", "ADOBEC"},
		{"a", "a", "a"},
		{"a", "aa", ""},
		{"ab", "a", "a"},
		{"ab", "b", "b"},
		{"abc", "cba", "abc"},
	}

	for _, tt := range tests {
		got := MinWindow(tt.s, tt.t)
		if got != tt.want {
			t.Errorf("MinWindow(%q, %q) = %q, want %q", tt.s, tt.t, got, tt.want)
		}
	}
}`,
    solution: `package main

func MinWindow(s string, t string) string {
	if len(s) < len(t) {
		return ""
	}

	// Count characters in t
	dictT := make(map[rune]int)
	for _, c := range t {
		dictT[c]++
	}

	required := len(dictT)
	formed := 0
	windowCounts := make(map[rune]int)

	left, right := 0, 0
	minLen := len(s) + 1
	minStart := 0

	for right < len(s) {
		c := rune(s[right])
		windowCounts[c]++

		// If count equals target count for this character
		if count, ok := dictT[c]; ok && windowCounts[c] == count {
			formed++
		}

		// Try to contract window
		for left <= right && formed == required {
			// Update result if this window is smaller
			if right-left+1 < minLen {
				minLen = right - left + 1
				minStart = left
			}

			c := rune(s[left])
			windowCounts[c]--

			if count, ok := dictT[c]; ok && windowCounts[c] < count {
				formed--
			}

			left++
		}

		right++
	}

	if minLen == len(s)+1 {
		return ""
	}

	return s[minStart : minStart+minLen]
}`,
    hints: [
      'Use two pointers (sliding window) approach to find valid windows.',
      'Maintain frequency maps for target string and current window.',
      'Expand right pointer to include characters, contract left to minimize window length.',
    ],
    requires: [],
    relatedProblems: ['lc_030_substring_with_concatenation_of_all_words', 'lc_3_longest_substring_without_repeating_characters'],
  },

  {
    id: 'lc_68_text_justification',
    title: 'Text Justification',
    category: 'String Algorithms',
    difficulty: 'hard',
    order: 123,
    acceptanceRate: 31,
    totalAttempts: 1600,
    tags: ['String', 'Simulation', 'Formatting'],
    description: `Given an array of words and a width \`maxWidth\`, format the text such that each line has exactly \`maxWidth\` characters and is fully (left and right) justified.

You should pack as many words as you can in each line. Pad extra spaces \`' '\` between words as needed so that each line has exactly \`maxWidth\` characters.

For the last line of text, it should be left justified, and no extra space is inserted between words.

Note:
- A word is defined as a character sequence consisting of non-space characters only.
- Each word's length is guaranteed to be greater than 0 and not exceed maxWidth.
- The input array words contains at least one word.

**Example 1:**
\`\`\`
Input: words = ["This", "is", "an", "example", "of", "text", "justification."], maxWidth = 16
Output:
[
   "This    is    an ",
   "example of text  ",
   "justification.   "
]
\`\`\`

**Example 2:**
\`\`\`
Input: words = ["What","must","be","acknowledgment","shall","be"], maxWidth = 16
Output:
[
  "What   must   be ",
  "acknowledgment  ",
  "shall be        "
]
\`\`\`

**Constraints:**
- 1 <= words.length <= 300
- 1 <= maxWidth <= 300`,
    code: `package main

import "strings"

func FullJustify(words []string, maxWidth int) []string {
	result := []string{}
	i := 0

	for i < len(words) {
		// Find words that fit in current line
		lineLength := 0
		lineWords := []string{}

		for i < len(words) && lineLength+len(words[i]) <= maxWidth {
			lineLength += len(words[i])
			lineWords = append(lineWords, words[i])
			i++
			if i < len(words) {
				lineLength++ // Account for space between words
			}
		}

		// Format line
		line := ""
		if i == len(words) {
			// Last line: left-justify
			line = strings.Join(lineWords, " ")
			line += strings.Repeat(" ", maxWidth-len(line))
		} else {
			// Middle lines: full justify
			if len(lineWords) == 1 {
				line = lineWords[0] + strings.Repeat(" ", maxWidth-len(lineWords[0]))
			} else {
				totalChars := 0
				for _, w := range lineWords {
					totalChars += len(w)
				}
				totalSpaces := maxWidth - totalChars
				gaps := len(lineWords) - 1
				spacesPerGap := totalSpaces / gaps
				extraSpaces := totalSpaces % gaps

				for j, w := range lineWords {
					line += w
					if j < len(lineWords)-1 {
						line += strings.Repeat(" ", spacesPerGap)
						if j < extraSpaces {
							line += " "
						}
					}
				}
			}
			// Pad any remaining space at the end
			if len(line) < maxWidth {
				line += strings.Repeat(" ", maxWidth-len(line))
			}
		}

		result = append(result, line)
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestFullJustify(t *testing.T) {
	tests := []struct {
		words    []string
		maxWidth int
		want     []string
	}{
		{
			[]string{"This", "is", "an", "example", "of", "text", "justification."},
			16,
			[]string{"This    is    an", "example  of text", "justification.  "},
		},
		{
			[]string{"What", "must", "be", "acknowledgment", "shall", "be"},
			16,
			[]string{"What   must   be", "acknowledgment  ", "shall be        "},
		},
		{
			[]string{"Science", "is", "what", "we", "understand", "well", "enough", "to", "explain", "to", "a", "computer.", "Art", "is", "everything", "else", "we", "do"},
			20,
			[]string{"Science  is  what we", "understand      well", "enough to explain to", "a  computer.  Art is", "everything  else  we", "do                  "},
		},
	}

	for _, tt := range tests {
		got := FullJustify(tt.words, tt.maxWidth)
		if len(got) != len(tt.want) {
			t.Errorf("FullJustify length mismatch: got %d, want %d", len(got), len(tt.want))
		}
		for i, line := range got {
			if i < len(tt.want) && line != tt.want[i] {
				t.Errorf("Line %d: got %q, want %q", i, line, tt.want[i])
			}
		}
	}
}`,
    solution: `package main

import "strings"

func FullJustify(words []string, maxWidth int) []string {
	result := []string{}
	i := 0

	for i < len(words) {
		// Find words that fit in current line
		lineLength := 0
		lineWords := []string{}

		for i < len(words) && lineLength+len(words[i]) <= maxWidth {
			lineLength += len(words[i])
			lineWords = append(lineWords, words[i])
			i++
			if i < len(words) {
				lineLength++ // Account for space between words
			}
		}

		// Format line
		line := ""
		if i == len(words) {
			// Last line: left-justify
			line = strings.Join(lineWords, " ")
			line += strings.Repeat(" ", maxWidth-len(line))
		} else {
			// Middle lines: full justify
			if len(lineWords) == 1 {
				line = lineWords[0] + strings.Repeat(" ", maxWidth-len(lineWords[0]))
			} else {
				totalChars := 0
				for _, w := range lineWords {
					totalChars += len(w)
				}
				totalSpaces := maxWidth - totalChars
				gaps := len(lineWords) - 1
				spacesPerGap := totalSpaces / gaps
				extraSpaces := totalSpaces % gaps

				for j, w := range lineWords {
					line += w
					if j < len(lineWords)-1 {
						line += strings.Repeat(" ", spacesPerGap)
						if j < extraSpaces {
							line += " "
						}
					}
				}
			}
			// Pad any remaining space at the end
			if len(line) < maxWidth {
				line += strings.Repeat(" ", maxWidth-len(line))
			}
		}

		result = append(result, line)
	}

	return result
}`,
    hints: [
      'Group words that fit within maxWidth on the same line.',
      'For middle lines, distribute spaces evenly between words, with extra spaces starting from the left.',
      'For the last line, left-justify and pad remaining spaces to the right.',
    ],
    requires: [],
    relatedProblems: ['lc_1520_maximum_score_of_splitted_string'],
  },

  {
    id: 'lc_6_zigzag_conversion',
    title: 'ZigZag Conversion',
    category: 'String Algorithms',
    difficulty: 'medium',
    order: 124,
    acceptanceRate: 44,
    totalAttempts: 4800,
    tags: ['String', 'Simulation', 'Matrix'],
    description: `The string \`"PAYPALISHIRING"\` is written in a zigzag pattern on a given number of rows like this:

\`\`\`
P   A   H   N
A P L S I I G
Y   I   R
\`\`\`

And then all rows are read off: \`"PAHNAPLSIIGYI"\`.

Write the code that will take a string and make this conversion given a number of rows:

\`\`\`
string convert(string s, int numRows);
\`\`\`

**Example 1:**
\`\`\`
Input: s = "PAYPALISHIRING", numRows = 3
Output: "PAHNAPLSIIGYI"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "PAYPALISHIRING", numRows = 4
Output: "PINALSIGYAHRPI"
\`\`\`

**Example 3:**
\`\`\`
Input: s = "A", numRows = 1
Output: "A"
\`\`\`

**Constraints:**
- 1 <= s.length <= 1000
- 1 <= numRows <= 1000`,
    code: `package main

func Convert(s string, numRows int) string {
	if numRows == 1 {
		return s
	}

	// Create arrays for each row
	rows := make([][]rune, numRows)

	curRow := 0
	direction := 1 // 1 for down, -1 for up

	for _, c := range s {
		rows[curRow] = append(rows[curRow], c)

		// Change direction at top and bottom
		if curRow == 0 {
			direction = 1
		} else if curRow == numRows-1 {
			direction = -1
		}

		curRow += direction
	}

	// Read off all rows
	result := ""
	for _, row := range rows {
		for _, c := range row {
			result += string(c)
		}
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestConvert(t *testing.T) {
	tests := []struct {
		s       string
		numRows int
		want    string
	}{
		{"PAYPALISHIRING", 3, "PAHNAPLSIIGYIR"},
		{"PAYPALISHIRING", 4, "PINALSIGYAHRPI"},
		{"A", 1, "A"},
		{"AB", 1, "AB"},
		{"ABC", 2, "ACB"},
		{"ABCDE", 2, "ACEBD"},
	}

	for _, tt := range tests {
		got := Convert(tt.s, tt.numRows)
		if got != tt.want {
			t.Errorf("Convert(%q, %d) = %q, want %q", tt.s, tt.numRows, got, tt.want)
		}
	}
}`,
    solution: `package main

func Convert(s string, numRows int) string {
	if numRows == 1 {
		return s
	}

	// Create arrays for each row
	rows := make([][]rune, numRows)

	curRow := 0
	direction := 1 // 1 for down, -1 for up

	for _, c := range s {
		rows[curRow] = append(rows[curRow], c)

		// Change direction at top and bottom
		if curRow == 0 {
			direction = 1
		} else if curRow == numRows-1 {
			direction = -1
		}

		curRow += direction
	}

	// Read off all rows
	result := ""
	for _, row := range rows {
		for _, c := range row {
			result += string(c)
		}
	}

	return result
}`,
    hints: [
      'Create one array for each row of the zigzag pattern.',
      'Iterate through the string, placing each character in the appropriate row.',
      'Change direction (down to up) when reaching top or bottom row.',
    ],
    requires: [],
    relatedProblems: ['lc_271_encode_and_decode_strings'],
  },

  {
    id: 'lc_28_find_the_index_of_the_first_occurrence_in_a_string',
    title: 'Find the Index of the First Occurrence in a String',
    category: 'String Algorithms',
    difficulty: 'easy',
    order: 125,
    acceptanceRate: 40,
    totalAttempts: 5200,
    tags: ['String', 'Pattern Matching', 'KMP Algorithm'],
    description: `Given two strings \`needle\` and \`haystack\`, return the index of the first occurrence of \`needle\` in \`haystack\`, or \`-1\` if \`needle\` is not part of \`haystack\`.

**Example 1:**
\`\`\`
Input: haystack = "sadbutsad", needle = "sad"
Output: 0
Explanation: "sad" occurs at index 0 and 6. The first occurrence is at index 0, so we return 0.
\`\`\`

**Example 2:**
\`\`\`
Input: haystack = "leetcode", needle = "leeto"
Output: -1
Explanation: "leeto" did not occur in "leetcode", so we return -1.
\`\`\`

**Constraints:**
- 1 <= haystack.length, needle.length <= 10^4
- haystack and needle consist of only lowercase English characters`,
    code: `package main

func StrStr(haystack string, needle string) int {
	if len(needle) == 0 {
		return 0
	}
	if len(needle) > len(haystack) {
		return -1
	}

	for i := 0; i <= len(haystack)-len(needle); i++ {
		if haystack[i:i+len(needle)] == needle {
			return i
		}
	}

	return -1
}`,
    testCode: `package main

import "testing"

func TestStrStr(t *testing.T) {
	tests := []struct {
		haystack string
		needle   string
		want     int
	}{
		{"sadbutsad", "sad", 0},
		{"leetcode", "leeto", -1},
		{"a", "a", 0},
		{"abc", "c", 2},
		{"aaaa", "aa", 0},
		{"mississippi", "issip", 4},
	}

	for _, tt := range tests {
		got := StrStr(tt.haystack, tt.needle)
		if got != tt.want {
			t.Errorf("StrStr(%q, %q) = %d, want %d", tt.haystack, tt.needle, got, tt.want)
		}
	}
}`,
    solution: `package main

func StrStr(haystack string, needle string) int {
	if len(needle) == 0 {
		return 0
	}
	if len(needle) > len(haystack) {
		return -1
	}

	for i := 0; i <= len(haystack)-len(needle); i++ {
		if haystack[i:i+len(needle)] == needle {
			return i
		}
	}

	return -1
}`,
    hints: [
      'Simple approach: check each position in haystack for needle match.',
      'Optimal approach: use KMP (Knuth-Morris-Pratt) algorithm for O(n+m) complexity.',
      'KMP builds a failure function to avoid re-checking characters.',
    ],
    requires: [],
    relatedProblems: ['lc_214_shortest_palindrome', 'lc_459_repeated_substring_pattern'],
  },

  {
    id: 'lc_8_string_to_integer_atoi',
    title: 'String to Integer (atoi)',
    category: 'String Algorithms',
    difficulty: 'medium',
    order: 126,
    acceptanceRate: 15,
    totalAttempts: 8900,
    tags: ['String', 'Parsing', 'Math'],
    description: `Implement the myAtoi(string s) function, which converts a string to a 32-bit signed integer (similar to C/C++'s atoi function).

The algorithm for myAtoi(string s) is as follows:
1. Read in and ignore any leading whitespace.
2. Check if the next character (if not already at the end of the string) is '-' or '+'. Read this character in if it is either. This determines the sign of the final result.
3. Read in next the characters until the next non-digit character or the end of the string. The rest of the string is ignored.
4. Convert these digits into an integer (i.e. "123" -> 123, "0032" -> 32). If no digits were read, then the result is 0.
5. If the integer is out of the 32-bit signed integer range [-2^31, 2^31 - 1], then clamp the integer so that it remains in the range. Specifically, integers less than -2^31 should be clamped to -2^31, and integers greater than 2^31 - 1 should be clamped to 2^31 - 1.
6. Return the integer as the final result.

**Example 1:**
\`\`\`
Input: s = "42"
Output: 42
\`\`\`

**Example 2:**
\`\`\`
Input: s = "   -42"
Output: -42
\`\`\`

**Example 3:**
\`\`\`
Input: s = "4193 with words"
Output: 4193
\`\`\`

**Constraints:**
- 0 <= s.length <= 200
- s consists of English letters, digits, ' ', '+', '-', and '.'`,
    code: `package main

import "math"

func MyAtoi(s string) int {
	const INT_MAX = math.MaxInt32
	const INT_MIN = math.MinInt32

	i := 0
	sign := 1
	result := 0

	// Skip leading whitespace
	for i < len(s) && s[i] == ' ' {
		i++
	}

	if i >= len(s) {
		return 0
	}

	// Read sign
	if s[i] == '+' || s[i] == '-' {
		if s[i] == '-' {
			sign = -1
		}
		i++
	}

	// Read digits
	for i < len(s) && s[i] >= '0' && s[i] <= '9' {
		digit := int(s[i] - '0')

		// Check for overflow before adding
		if result > INT_MAX/10 || (result == INT_MAX/10 && digit > 7) {
			if sign == 1 {
				return INT_MAX
			}
			return INT_MIN
		}

		result = result*10 + digit
		i++
	}

	return sign * result
}`,
    testCode: `package main

import "testing"

func TestMyAtoi(t *testing.T) {
	tests := []struct {
		s    string
		want int
	}{
		{"42", 42},
		{"   -42", -42},
		{"4193 with words", 4193},
		{"words and 987", 0},
		{"-91283472332", -2147483648},
		{"+1", 1},
		{"20000000000000000000", 2147483647},
	}

	for _, tt := range tests {
		got := MyAtoi(tt.s)
		if got != tt.want {
			t.Errorf("MyAtoi(%q) = %d, want %d", tt.s, got, tt.want)
		}
	}
}`,
    solution: `package main

import "math"

func MyAtoi(s string) int {
	const INT_MAX = math.MaxInt32
	const INT_MIN = math.MinInt32

	i := 0
	sign := 1
	result := 0

	// Skip leading whitespace
	for i < len(s) && s[i] == ' ' {
		i++
	}

	if i >= len(s) {
		return 0
	}

	// Read sign
	if s[i] == '+' || s[i] == '-' {
		if s[i] == '-' {
			sign = -1
		}
		i++
	}

	// Read digits
	for i < len(s) && s[i] >= '0' && s[i] <= '9' {
		digit := int(s[i] - '0')

		// Check for overflow before adding
		if result > INT_MAX/10 || (result == INT_MAX/10 && digit > 7) {
			if sign == 1 {
				return INT_MAX
			}
			return INT_MIN
		}

		result = result*10 + digit
		i++
	}

	return sign * result
}`,
    hints: [
      'Iterate through the string character by character.',
      'Skip leading whitespace, then handle sign character.',
      'Check for overflow before multiplying result by 10 and adding the digit.',
    ],
    requires: [],
    relatedProblems: ['lc_415_add_strings', 'lc_43_multiply_strings'],
  },

  {
    id: 'lc_13_roman_to_integer',
    title: 'Roman to Integer',
    category: 'String Algorithms',
    difficulty: 'easy',
    order: 127,
    acceptanceRate: 60,
    totalAttempts: 7200,
    tags: ['String', 'Hash Map', 'Math'],
    description: `Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M.

| Symbol | Value |
|--------|-------|
| I      | 1     |
| V      | 5     |
| X      | 10    |
| L      | 50    |
| C      | 100   |
| D      | 500   |
| M      | 1000  |

Given a roman numeral, convert it to an integer. Input is guaranteed to be within the range from 1 to 3999.

**Example 1:**
\`\`\`
Input: s = "III"
Output: 3
Explanation: III = 3.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "58"
Output: 58
Explanation: L = 50, V = 5, III = 3.
\`\`\`

**Example 3:**
\`\`\`
Input: s = "MCMXCIV"
Output: 1994
Explanation: M = 1000, CM = 900, XC = 90, IV = 4.
\`\`\`

**Constraints:**
- 1 <= s.length <= 15
- s contains only the characters ('I', 'V', 'X', 'L', 'C', 'D', 'M')
- It is guaranteed that s is a valid roman numeral in the range [1, 3999]`,
    code: `package main

func RomanToInt(s string) int {
	romanValues := map[byte]int{
		'I': 1,
		'V': 5,
		'X': 10,
		'L': 50,
		'C': 100,
		'D': 500,
		'M': 1000,
	}

	total := 0

	for i := 0; i < len(s); i++ {
		// If current value is less than next value, subtract it (subtractive case)
		if i+1 < len(s) && romanValues[s[i]] < romanValues[s[i+1]] {
			total -= romanValues[s[i]]
		} else {
			total += romanValues[s[i]]
		}
	}

	return total
}`,
    testCode: `package main

import "testing"

func TestRomanToInt(t *testing.T) {
	tests := []struct {
		s    string
		want int
	}{
		{"III", 3},
		{"LVIII", 58},
		{"MCMXCIV", 1994},
		{"I", 1},
		{"IV", 4},
		{"IX", 9},
		{"XLIV", 44},
		{"MMMCMXCIX", 3999},
	}

	for _, tt := range tests {
		got := RomanToInt(tt.s)
		if got != tt.want {
			t.Errorf("RomanToInt(%q) = %d, want %d", tt.s, got, tt.want)
		}
	}
}`,
    solution: `package main

func RomanToInt(s string) int {
	romanValues := map[byte]int{
		'I': 1,
		'V': 5,
		'X': 10,
		'L': 50,
		'C': 100,
		'D': 500,
		'M': 1000,
	}

	total := 0

	for i := 0; i < len(s); i++ {
		// If current value is less than next value, subtract it (subtractive case)
		if i+1 < len(s) && romanValues[s[i]] < romanValues[s[i+1]] {
			total -= romanValues[s[i]]
		} else {
			total += romanValues[s[i]]
		}
	}

	return total
}`,
    hints: [
      'Use a map to store values for each Roman numeral symbol.',
      'Iterate through the string; if a symbol is smaller than the next, it\'s a subtractive case.',
      'Subtractive cases: I before V or X, X before L or C, C before D or M.',
    ],
    requires: [],
    relatedProblems: ['lc_012_integer_to_roman', 'lc_008_string_to_integer_atoi'],
  },

  {
    id: 'lc_12_integer_to_roman',
    title: 'Integer to Roman',
    category: 'String Algorithms',
    difficulty: 'medium',
    order: 128,
    acceptanceRate: 62,
    totalAttempts: 3400,
    tags: ['String', 'Greedy', 'Math'],
    description: `Given an integer, convert it to a roman numeral.

| Value | Symbol |
|-------|--------|
| 1000  | M      |
| 900   | CM     |
| 500   | D      |
| 400   | CD     |
| 100   | C      |
| 90    | XC     |
| 50    | L      |
| 40    | XL     |
| 10    | X      |
| 9     | IX     |
| 5     | V      |
| 4     | IV     |
| 1     | I      |

**Example 1:**
\`\`\`
Input: num = 3
Output: "III"
Explanation: 3 is represented as 3 ones.
\`\`\`

**Example 2:**
\`\`\`
Input: num = 58
Output: "LVIII"
Explanation: L = 50, V = 5, III = 3.
\`\`\`

**Example 3:**
\`\`\`
Input: num = 1994
Output: "MCMXCIV"
Explanation: M = 1000, CM = 900, XC = 90, IV = 4.
\`\`\`

**Constraints:**
- 1 <= num <= 3999`,
    code: `package main

func IntToRoman(num int) string {
	values := []int{1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1}
	symbols := []string{"M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"}

	result := ""

	for i := 0; i < len(values); i++ {
		for num >= values[i] {
			result += symbols[i]
			num -= values[i]
		}
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestIntToRoman(t *testing.T) {
	tests := []struct {
		num  int
		want string
	}{
		{3, "III"},
		{58, "LVIII"},
		{1994, "MCMXCIV"},
		{1, "I"},
		{4, "IV"},
		{9, "IX"},
		{44, "XLIV"},
		{3999, "MMMCMXCIX"},
	}

	for _, tt := range tests {
		got := IntToRoman(tt.num)
		if got != tt.want {
			t.Errorf("IntToRoman(%d) = %q, want %q", tt.num, got, tt.want)
		}
	}
}`,
    solution: `package main

func IntToRoman(num int) string {
	values := []int{1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1}
	symbols := []string{"M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"}

	result := ""

	for i := 0; i < len(values); i++ {
		for num >= values[i] {
			result += symbols[i]
			num -= values[i]
		}
	}

	return result
}`,
    hints: [
      'Use a greedy approach: iterate through value-symbol pairs in descending order.',
      'Include subtractive pairs (CM, CD, XC, XL, IX, IV) in the list for correct handling.',
      'For each value, add the symbol to result as many times as possible until moving to the next smaller value.',
    ],
    requires: [],
    relatedProblems: ['lc_013_roman_to_integer'],
  },

  {
    id: 'lc_539_minimum_time_difference',
    title: 'Minimum Time Difference',
    category: 'String Algorithms',
    difficulty: 'medium',
    order: 129,
    acceptanceRate: 55,
    totalAttempts: 1900,
    tags: ['String', 'Sorting', 'Math'],
    description: `Given a list of 24-hour clock time points in "HH:MM" format, return the minimum minutes difference between any two time points in the list.

**Example 1:**
\`\`\`
Input: timePoints = ["23:59","00:00"]
Output: 1
Explanation: The minimum difference is 1 minute between "23:59" and "00:00".
\`\`\`

**Example 2:**
\`\`\`
Input: timePoints = ["00:00","23:59","00:00"]
Output: 0
Explanation: Two "00:00" means the difference is 0 minutes.
\`\`\`

**Constraints:**
- 2 <= timePoints.length <= 20000
- timePoints[i] is in the format "HH:MM"
- All given times are unique and valid times in a 24-hour format`,
    code: `package main

import (
	"sort"
	"strconv"
	"strings"
)

func FindMinDifference(timePoints []string) int {
	// Convert all times to minutes
	minutes := make([]int, len(timePoints))
	for i, time := range timePoints {
		parts := strings.Split(time, ":")
		h, _ := strconv.Atoi(parts[0])
		m, _ := strconv.Atoi(parts[1])
		minutes[i] = h*60 + m
	}

	// Sort the times
	sort.Ints(minutes)

	minDiff := 24 * 60 // Maximum possible difference

	// Find minimum difference between adjacent times
	for i := 1; i < len(minutes); i++ {
		diff := minutes[i] - minutes[i-1]
		minDiff = min(minDiff, diff)
	}

	// Consider wrap-around from 23:59 to 00:00
	wrapAroundDiff := (24*60 - minutes[len(minutes)-1]) + minutes[0]
	minDiff = min(minDiff, wrapAroundDiff)

	return minDiff
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestFindMinDifference(t *testing.T) {
	tests := []struct {
		timePoints []string
		want       int
	}{
		{[]string{"23:59", "00:00"}, 1},
		{[]string{"00:00", "23:59", "00:00"}, 0},
		{[]string{"00:00", "12:00"}, 720},
		{[]string{"01:01", "02:02", "03:03"}, 61},
		{[]string{"12:34", "23:59", "00:01"}, 2},
	}

	for _, tt := range tests {
		got := FindMinDifference(tt.timePoints)
		if got != tt.want {
			t.Errorf("FindMinDifference(%v) = %d, want %d", tt.timePoints, got, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"sort"
	"strconv"
	"strings"
)

func FindMinDifference(timePoints []string) int {
	// Convert all times to minutes
	minutes := make([]int, len(timePoints))
	for i, time := range timePoints {
		parts := strings.Split(time, ":")
		h, _ := strconv.Atoi(parts[0])
		m, _ := strconv.Atoi(parts[1])
		minutes[i] = h*60 + m
	}

	// Sort the times
	sort.Ints(minutes)

	minDiff := 24 * 60 // Maximum possible difference

	// Find minimum difference between adjacent times
	for i := 1; i < len(minutes); i++ {
		diff := minutes[i] - minutes[i-1]
		minDiff = min(minDiff, diff)
	}

	// Consider wrap-around from 23:59 to 00:00
	wrapAroundDiff := (24*60 - minutes[len(minutes)-1]) + minutes[0]
	minDiff = min(minDiff, wrapAroundDiff)

	return minDiff
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Convert each time from "HH:MM" format to total minutes for easier comparison.',
      'Sort the minute values to find adjacent pairs efficiently.',
      'Check both regular differences and wrap-around difference (midnight boundary).',
    ],
    requires: [],
    relatedProblems: ['lc_0539_minimum_time_difference', 'lc_582_kill_process'],
  },

  {
    id: 'lc_727_minimum_window_subsequence',
    title: 'Minimum Window Subsequence',
    category: 'String Algorithms',
    difficulty: 'hard',
    order: 130,
    acceptanceRate: 40,
    totalAttempts: 1500,
    tags: ['String', 'Dynamic Programming', 'Two Pointers'],
    description: `Given strings \`s1\` and \`s2\` of lengths \`m\` and \`n\` respectively, find the minimum window in \`s1\` consisting of all the characters in \`s2\` (a subsequence).

If there is no such window in \`s1\` that covers all characters in \`s2\`, return the empty string \`""\`. If there are multiple such minimum-length windows, you are guaranteed that there will always be only one unique minimum window in \`s1\`.

**Example 1:**
\`\`\`
Input: s1 = "abcd", s2 = "ac"
Output: "ac"
Explanation: The minimum window containing all characters of s2 is "ac".
\`\`\`

**Example 2:**
\`\`\`
Input: s1 = "jmeqksfrde", s2 = "aab"
Output: ""
Explanation: There is no such window in s1 that covers all characters in s2.
\`\`\`

**Example 3:**
\`\`\`
Input: s1 = "aaab", s2 = "ab"
Output: "aab"
Explanation: The minimum window containing all characters of s2 is "aab".
\`\`\`

**Constraints:**
- m == s1.length
- n == s2.length
- 1 <= m, n <= 10^5
- s1 and s2 consist of lowercase English letters`,
    code: `package main

func MinWindow(s1 string, s2 string) string {
	m, n := len(s1), len(s2)

	// dp[i][j] = the start index of the minimum window in s1[0..i-1]
	// that contains all characters of s2[0..j-1] as a subsequence.
	// -1 means no such window exists
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
		for j := range dp[i] {
			dp[i][j] = -1
		}
	}

	// Base case: all prefixes of s1 have a window for empty s2
	for i := 0; i <= m; i++ {
		dp[i][0] = i
	}

	// Fill DP table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			// Option 1: Don't use s1[i-1], inherit from dp[i-1][j]
			dp[i][j] = dp[i-1][j]

			// Option 2: If s1[i-1] == s2[j-1], use it to match s2[j-1]
			// The new window would start from where s2[0..j-2] was matched
			if s1[i-1] == s2[j-1] && dp[i-1][j-1] != -1 {
				// Current window: from dp[i-1][j-1] to i (length = i - dp[i-1][j-1])
				// Previous window: from dp[i-1][j] to i-1 (length = i-1 - dp[i-1][j])
				if dp[i-1][j] == -1 {
					dp[i][j] = dp[i-1][j-1]
				} else {
					currLen := i - dp[i-1][j-1]
					prevLen := (i - 1) - dp[i-1][j]
					if currLen < prevLen {
						dp[i][j] = dp[i-1][j-1]
					}
				}
			}
		}
	}

	if dp[m][n] == -1 {
		return ""
	}

	start := dp[m][n]

	// Find the end position by matching s2 characters in order from start
	end := m
	j := 0
	for i := start; i < m && j < n; i++ {
		if s1[i] == s2[j] {
			j++
			if j == n {
				end = i + 1
				break
			}
		}
	}

	return s1[start:end]
}`,
    testCode: `package main

import "testing"

func TestMinWindowSubsequence(t *testing.T) {
	tests := []struct {
		s1   string
		s2   string
		want string
	}{
		{"abcd", "ac", "ac"},
		{"jmeqksfrde", "aab", ""},
		{"aaab", "ab", "aab"},
		{"a", "a", "a"},
		{"abc", "def", ""},
		{"qaymsfsksqd", "askds", "askds"},
	}

	for _, tt := range tests {
		got := MinWindow(tt.s1, tt.s2)
		if got != tt.want {
			t.Errorf("MinWindow(%q, %q) = %q, want %q", tt.s1, tt.s2, got, tt.want)
		}
	}
}`,
    solution: `package main

func MinWindow(s1 string, s2 string) string {
	m, n := len(s1), len(s2)

	// dp[i][j] = the start index of the minimum window in s1[0..i-1]
	// that contains all characters of s2[0..j-1] as a subsequence.
	// -1 means no such window exists
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
		for j := range dp[i] {
			dp[i][j] = -1
		}
	}

	// Base case: all prefixes of s1 have a window for empty s2
	for i := 0; i <= m; i++ {
		dp[i][0] = i
	}

	// Fill DP table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			// Option 1: Don't use s1[i-1], inherit from dp[i-1][j]
			dp[i][j] = dp[i-1][j]

			// Option 2: If s1[i-1] == s2[j-1], use it to match s2[j-1]
			// The new window would start from where s2[0..j-2] was matched
			if s1[i-1] == s2[j-1] && dp[i-1][j-1] != -1 {
				// Current window: from dp[i-1][j-1] to i (length = i - dp[i-1][j-1])
				// Previous window: from dp[i-1][j] to i-1 (length = i-1 - dp[i-1][j])
				if dp[i-1][j] == -1 {
					dp[i][j] = dp[i-1][j-1]
				} else {
					currLen := i - dp[i-1][j-1]
					prevLen := (i - 1) - dp[i-1][j]
					if currLen < prevLen {
						dp[i][j] = dp[i-1][j-1]
					}
				}
			}
		}
	}

	if dp[m][n] == -1 {
		return ""
	}

	start := dp[m][n]

	// Find the end position by matching s2 characters in order from start
	end := m
	j := 0
	for i := start; i < m && j < n; i++ {
		if s1[i] == s2[j] {
			j++
			if j == n {
				end = i + 1
				break
			}
		}
	}

	return s1[start:end]
}`,
    hints: [
      'Use DP where dp[i][j] represents the starting index of the minimum window in s1[0..i-1] containing s2[0..j-1].',
      'When characters match, take the starting index from the previous state.',
      'When characters don\'t match, propagate the previous starting index.',
    ],
    requires: [],
    relatedProblems: ['lc_76_minimum_window_substring', 'lc_239_sliding_window_maximum'],
  },
]
