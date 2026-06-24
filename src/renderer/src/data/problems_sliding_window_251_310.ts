import { Problem } from '../types'

/**
 * Sliding Window & Dynamic Window Problems 296-310
 * Advanced problems covering variable-length window techniques, pattern matching,
 * anagram detection, substring optimization, and maximum/minimum subarray queries.
 * All problems leverage two-pointer/sliding window patterns for O(n) solutions.
 */
export const PROBLEMS_SLIDING_WINDOW_296_310: Problem[] = [
  {
    id: 'lc_567_permutation_in_string',
    title: 'Permutation in String',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 296,
    acceptanceRate: 48,
    totalAttempts: 12850,
    tags: ['Sliding Window', 'String', 'Permutation', 'Two Pointers'],
    description: `Given two strings \`s1\` and \`s2\`, return \`true\` if \`s2\` contains a permutation of \`s1\`, or \`false\` otherwise.

In other words, return \`true\` if one of s1's permutations is the substring of s2.

**Example 1:**
\`\`\`
Input: s1 = "ab", s2 = "eidbaooo"
Output: true
Explanation: s2 contains one permutation of s1 ("ba").
\`\`\`

**Example 2:**
\`\`\`
Input: s1 = "ab", s2 = "ab"
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: s1 = "ab", s2 = "a"
Output: false
\`\`\`

**Constraints:**
- 1 <= s1.length, s2.length <= 10^4
- s1 and s2 consist of lowercase English letters.`,
    code: `package main

func checkInclusion(s1 string, s2 string) bool {
	if len(s1) > len(s2) {
		return false
	}

	// Count frequencies of characters in s1
	s1Freq := make([]int, 26)
	for _, ch := range s1 {
		s1Freq[ch-'a']++
	}

	// Sliding window of size len(s1)
	windowFreq := make([]int, 26)
	for i := 0; i < len(s1); i++ {
		windowFreq[s2[i]-'a']++
	}

	// Check if initial window matches
	if arraysEqual(s1Freq, windowFreq) {
		return true
	}

	// Slide the window
	for i := len(s1); i < len(s2); i++ {
		// Add new character
		windowFreq[s2[i]-'a']++

		// Remove leftmost character
		windowFreq[s2[i-len(s1)]-'a']--

		// Check if current window matches
		if arraysEqual(s1Freq, windowFreq) {
			return true
		}
	}

	return false
}

func arraysEqual(a, b []int) bool {
	for i := 0; i < len(a); i++ {
		if a[i] != b[i] {
			return false
		}
	}
	return true
}`,
    testCode: `package main

import "testing"

func TestCheckInclusion(t *testing.T) {
	tests := []struct {
		name string
		s1   string
		s2   string
		want bool
	}{
		{
			name: "example 1",
			s1:   "ab",
			s2:   "eidbaooo",
			want: true,
		},
		{
			name: "example 2",
			s1:   "ab",
			s2:   "ab",
			want: true,
		},
		{
			name: "example 3",
			s1:   "ab",
			s2:   "a",
			want: false,
		},
		{
			name: "s1 longer than s2",
			s1:   "abcd",
			s2:   "abc",
			want: false,
		},
		{
			name: "matching permutation at end",
			s1:   "ab",
			s2:   "aaab",
			want: true,
		},
		{
			name: "single character",
			s1:   "a",
			s2:   "a",
			want: true,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := checkInclusion(tt.s1, tt.s2); got != tt.want {
				t.Errorf("checkInclusion(%s, %s) = %v, want %v", tt.s1, tt.s2, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func checkInclusion(s1 string, s2 string) bool {
	if len(s1) > len(s2) {
		return false
	}

	// Count frequencies of characters in s1
	s1Freq := make([]int, 26)
	for _, ch := range s1 {
		s1Freq[ch-'a']++
	}

	// Sliding window of size len(s1)
	windowFreq := make([]int, 26)
	for i := 0; i < len(s1); i++ {
		windowFreq[s2[i]-'a']++
	}

	// Check if initial window matches
	if arraysEqual(s1Freq, windowFreq) {
		return true
	}

	// Slide the window
	for i := len(s1); i < len(s2); i++ {
		// Add new character
		windowFreq[s2[i]-'a']++

		// Remove leftmost character
		windowFreq[s2[i-len(s1)]-'a']--

		// Check if current window matches
		if arraysEqual(s1Freq, windowFreq) {
			return true
		}
	}

	return false
}

func arraysEqual(a, b []int) bool {
	for i := 0; i < len(a); i++ {
		if a[i] != b[i] {
			return false
		}
	}
	return true
}`,
    hints: [
      'Create a frequency map of characters in s1.',
      'Use a sliding window of size len(s1) on s2.',
      'For each window position, compare character frequencies with s1.',
      'A permutation has the same character frequencies regardless of order.',
    ],
  },
  {
    id: 'lc_438_find_all_anagrams',
    title: 'Find All Anagrams in String',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 297,
    acceptanceRate: 52,
    totalAttempts: 9240,
    tags: ['Sliding Window', 'String', 'Anagram', 'Frequency Map'],
    description: `Given two strings \`s\` and \`p\`, return an array of all the start indices of \`p\`'s anagrams in \`s\`. You may return the answer in any order.

An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.

**Example 1:**
\`\`\`
Input: s = "cbaebabacd", p = "abc"
Output: [0,6]
Explanation:
- The substring with start index = 0 is "cba", which is an anagram of "abc".
- The substring with start index = 6 is "bac", which is an anagram of "abc".
\`\`\`

**Example 2:**
\`\`\`
Input: s = "abab", p = "ab"
Output: [0,1,2]
Explanation:
- The substring with start index = 0 is "ab", which is an anagram of "ab".
- The substring with start index = 1 is "ba", which is an anagram of "ab".
- The substring with start index = 2 is "ab", which is an anagram of "ab".
\`\`\`

**Constraints:**
- 1 <= s.length, p.length <= 3 * 10^4
- s and p consist of lowercase English letters.`,
    code: `package main

func findAnagrams(s string, p string) []int {
	if len(p) > len(s) {
		return []int{}
	}

	result := []int{}

	// Frequency maps
	pFreq := make([]int, 26)
	for _, ch := range p {
		pFreq[ch-'a']++
	}

	windowFreq := make([]int, 26)
	for i := 0; i < len(p); i++ {
		windowFreq[s[i]-'a']++
	}

	if arraysEqual(pFreq, windowFreq) {
		result = append(result, 0)
	}

	// Slide the window
	for i := len(p); i < len(s); i++ {
		// Add new character
		windowFreq[s[i]-'a']++

		// Remove leftmost character
		windowFreq[s[i-len(p)]-'a']--

		// Check if current window is anagram
		if arraysEqual(pFreq, windowFreq) {
			result = append(result, i-len(p)+1)
		}
	}

	return result
}

func arraysEqual(a, b []int) bool {
	for i := 0; i < len(a); i++ {
		if a[i] != b[i] {
			return false
		}
	}
	return true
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
			name: "example 1",
			s:    "cbaebabacd",
			p:    "abc",
			want: []int{0, 6},
		},
		{
			name: "example 2",
			s:    "abab",
			p:    "ab",
			want: []int{0, 1, 2},
		},
		{
			name: "no anagrams",
			s:    "xyz",
			p:    "abc",
			want: []int{},
		},
		{
			name: "single character",
			s:    "aaaaaaaaaa",
			p:    "aa",
			want: []int{0, 1, 2, 3, 4, 5, 6, 7, 8},
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := findAnagrams(tt.s, tt.p)
			slices.Sort(got)
			slices.Sort(tt.want)
			if !slices.Equal(got, tt.want) {
				t.Errorf("findAnagrams(%s, %s) = %v, want %v", tt.s, tt.p, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func findAnagrams(s string, p string) []int {
	if len(p) > len(s) {
		return []int{}
	}

	result := []int{}

	// Frequency maps
	pFreq := make([]int, 26)
	for _, ch := range p {
		pFreq[ch-'a']++
	}

	windowFreq := make([]int, 26)
	for i := 0; i < len(p); i++ {
		windowFreq[s[i]-'a']++
	}

	if arraysEqual(pFreq, windowFreq) {
		result = append(result, 0)
	}

	// Slide the window
	for i := len(p); i < len(s); i++ {
		// Add new character
		windowFreq[s[i]-'a']++

		// Remove leftmost character
		windowFreq[s[i-len(p)]-'a']--

		// Check if current window is anagram
		if arraysEqual(pFreq, windowFreq) {
			result = append(result, i-len(p)+1)
		}
	}

	return result
}

func arraysEqual(a, b []int) bool {
	for i := 0; i < len(a); i++ {
		if a[i] != b[i] {
			return false
		}
	}
	return true
}`,
    hints: [
      'Build a frequency array for the pattern p.',
      'Use a sliding window of size len(p) over string s.',
      'For each position, check if the window is an anagram of p.',
      'Two strings are anagrams if they have identical character frequencies.',
    ],
  },
  {
    id: 'lc_485_max_consecutive_ones',
    title: 'Max Consecutive Ones',
    category: 'Two Pointers',
    difficulty: 'easy',
    order: 298,
    acceptanceRate: 78,
    totalAttempts: 8520,
    tags: ['Sliding Window', 'Array', 'Counting', 'Linear Scan'],
    description: `Given a binary array \`nums\`, return the maximum number of consecutive 1's in the array.

**Example 1:**
\`\`\`
Input: nums = [1,1,0,1,1,1]
Output: 3
Explanation: The first two digits or the last three digits are consecutive 1's.
The maximum number of consecutive 1's is 3.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,0,1,1,0,1]
Output: 2
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- nums[i] is either 0 or 1.`,
    code: `package main

func findMaxConsecutiveOnes(nums []int) int {
	maxCount := 0
	currentCount := 0

	for _, num := range nums {
		if num == 1 {
			currentCount++
			if currentCount > maxCount {
				maxCount = currentCount
			}
		} else {
			currentCount = 0
		}
	}

	return maxCount
}`,
    testCode: `package main

import "testing"

func TestFindMaxConsecutiveOnes(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{1, 1, 0, 1, 1, 1},
			want: 3,
		},
		{
			name: "example 2",
			nums: []int{1, 0, 1, 1, 0, 1},
			want: 2,
		},
		{
			name: "all zeros",
			nums: []int{0},
			want: 0,
		},
		{
			name: "all ones",
			nums: []int{1, 1, 1},
			want: 3,
		},
		{
			name: "single one",
			nums: []int{1},
			want: 1,
		},
		{
			name: "ones at end",
			nums: []int{0, 1, 1, 1},
			want: 3,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := findMaxConsecutiveOnes(tt.nums); got != tt.want {
				t.Errorf("findMaxConsecutiveOnes(%v) = %v, want %v", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func findMaxConsecutiveOnes(nums []int) int {
	maxCount := 0
	currentCount := 0

	for _, num := range nums {
		if num == 1 {
			currentCount++
			if currentCount > maxCount {
				maxCount = currentCount
			}
		} else {
			currentCount = 0
		}
	}

	return maxCount
}`,
    hints: [
      'Iterate through the array once, maintaining a counter for consecutive 1s.',
      'When you encounter a 0, reset the counter.',
      'Track the maximum count seen so far.',
      'Time complexity is O(n), space is O(1).',
    ],
  },
  {
    id: 'lc_1493_longest_subarray_remove_one',
    title: 'Longest Subarray of 1s After Removing One Element',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 299,
    acceptanceRate: 65,
    totalAttempts: 7340,
    tags: ['Sliding Window', 'Array', 'Two Pointers', 'Optimization'],
    description: `Given a binary array \`nums\`, you should delete one element from the array.

Return the size of the longest non-empty subarray containing only 1's in the resulting array. Return 0 if the array will contain no 1's after deleting one element.

**Example 1:**
\`\`\`
Input: nums = [1,1,0,1]
Output: 3
Explanation: After deleting the index 2, nums = [1,1,1].
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0,1,1,1,0,1,1,0,1]
Output: 5
Explanation: After deleting the index 4, nums = [0,1,1,1,1,1,0,1] and the longest subarray of 1's has size 5.
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [1,1,1]
Output: 2
Explanation: You must delete one element.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- nums[i] is either 0 or 1.`,
    code: `package main

func longestSubarray(nums []int) int {
	left := 0
	zeroCount := 0
	maxLength := 0

	for right := 0; right < len(nums); right++ {
		if nums[right] == 0 {
			zeroCount++
		}

		// Shrink window if more than one zero
		for zeroCount > 1 {
			if nums[left] == 0 {
				zeroCount--
			}
			left++
		}

		// Track the longest window (subtract 1 for mandatory removal)
		maxLength = max(maxLength, right-left)
	}

	return maxLength
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestLongestSubarray(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{1, 1, 0, 1},
			want: 3,
		},
		{
			name: "example 2",
			nums: []int{0, 1, 1, 1, 0, 1, 1, 0, 1},
			want: 5,
		},
		{
			name: "example 3",
			nums: []int{1, 1, 1},
			want: 2,
		},
		{
			name: "all zeros",
			nums: []int{0, 0},
			want: 0,
		},
		{
			name: "single one",
			nums: []int{1},
			want: 0,
		},
		{
			name: "single zero",
			nums: []int{0},
			want: 0,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := longestSubarray(tt.nums); got != tt.want {
				t.Errorf("longestSubarray(%v) = %v, want %v", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func longestSubarray(nums []int) int {
	left := 0
	zeroCount := 0
	maxLength := 0

	for right := 0; right < len(nums); right++ {
		if nums[right] == 0 {
			zeroCount++
		}

		// Shrink window if more than one zero
		for zeroCount > 1 {
			if nums[left] == 0 {
				zeroCount--
			}
			left++
		}

		// Track the longest window (subtract 1 for mandatory removal)
		maxLength = max(maxLength, right-left)
	}

	return maxLength
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Use a sliding window to track the longest subarray with at most one 0.',
      'The answer is the length of this window minus 1 (for the mandatory deletion).',
      'Expand the window by moving right pointer.',
      'Shrink from left when you have more than one 0 in the window.',
    ],
  },
  {
    id: 'lc_3_longest_substring_without_repeating',
    title: 'Longest Substring Without Repeating Characters',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 300,
    acceptanceRate: 45,
    totalAttempts: 18420,
    tags: ['Sliding Window', 'String', 'Hash Map', 'Two Pointers'],
    description: `Given a string \`s\`, find the length of the longest substring without repeating characters.

**Example 1:**
\`\`\`
Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with the length of 3.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "bbbbb"
Output: 1
Explanation: The answer is "b", with the length of 1.
\`\`\`

**Example 3:**
\`\`\`
Input: s = "pwwkew"
Output: 3
Explanation: The answer is "wke", with the length of 3.
Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.
\`\`\`

**Constraints:**
- 0 <= s.length <= 5 * 10^4
- s consists of English letters, digits, symbols and spaces.`,
    code: `package main

func lengthOfLongestSubstring(s string) int {
	if len(s) == 0 {
		return 0
	}

	charIndex := make(map[rune]int)
	maxLength := 0
	left := 0

	for right, char := range s {
		// If character already in window, move left pointer
		if idx, exists := charIndex[char]; exists && idx >= left {
			left = idx + 1
		}

		// Update character position
		charIndex[char] = right

		// Update max length
		length := right - left + 1
		if length > maxLength {
			maxLength = length
		}
	}

	return maxLength
}`,
    testCode: `package main

import "testing"

func TestLengthOfLongestSubstring(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "example 1",
			s:    "abcabcbb",
			want: 3,
		},
		{
			name: "example 2",
			s:    "bbbbb",
			want: 1,
		},
		{
			name: "example 3",
			s:    "pwwkew",
			want: 3,
		},
		{
			name: "empty string",
			s:    "",
			want: 0,
		},
		{
			name: "two chars",
			s:    "au",
			want: 2,
		},
		{
			name: "all unique",
			s:    "abcdefg",
			want: 7,
		},
		{
			name: "repeat at end",
			s:    "dvdf",
			want: 3,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := lengthOfLongestSubstring(tt.s); got != tt.want {
				t.Errorf("lengthOfLongestSubstring(%s) = %v, want %v", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func lengthOfLongestSubstring(s string) int {
	if len(s) == 0 {
		return 0
	}

	charIndex := make(map[rune]int)
	maxLength := 0
	left := 0

	for right, char := range s {
		// If character already in window, move left pointer
		if idx, exists := charIndex[char]; exists && idx >= left {
			left = idx + 1
		}

		// Update character position
		charIndex[char] = right

		// Update max length
		length := right - left + 1
		if length > maxLength {
			maxLength = length
		}
	}

	return maxLength
}`,
    hints: [
      'Use a hash map to store the most recent index of each character.',
      'Maintain a sliding window [left, right] with unique characters.',
      'When you encounter a duplicate, move left pointer to skip the previous occurrence.',
      'Track the maximum window size seen.',
    ],
  },
  {
    id: 'lc_159_longest_substring_two_distinct',
    title: 'Longest Substring with At Most Two Distinct Characters',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 301,
    acceptanceRate: 52,
    totalAttempts: 6420,
    tags: ['Sliding Window', 'String', 'Hash Map', 'Optimization'],
    description: `Given a string \`s\`, return the length of the longest substring that contains at most two distinct characters.

**Example 1:**
\`\`\`
Input: s = "eceba"
Output: 3
Explanation: t is "ece" which its length is 3.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "ccaabbb"
Output: 5
Explanation: t is "aabbb" which its length is 5.
\`\`\`

**Constraints:**
- 1 <= s.length <= 3 * 10^4
- s consists of English letters.`,
    code: `package main

func lengthOfLongestSubstringTwoDistinct(s string) int {
	charFreq := make(map[rune]int)
	maxLength := 0
	left := 0

	for right, char := range s {
		charFreq[char]++

		// Shrink window if more than 2 distinct characters
		for len(charFreq) > 2 {
			leftChar := rune(s[left])
			charFreq[leftChar]--
			if charFreq[leftChar] == 0 {
				delete(charFreq, leftChar)
			}
			left++
		}

		// Update max length
		length := right - left + 1
		if length > maxLength {
			maxLength = length
		}
	}

	return maxLength
}`,
    testCode: `package main

import "testing"

func TestLengthOfLongestSubstringTwoDistinct(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "example 1",
			s:    "eceba",
			want: 3,
		},
		{
			name: "example 2",
			s:    "ccaabbb",
			want: 5,
		},
		{
			name: "single character",
			s:    "a",
			want: 1,
		},
		{
			name: "two same characters",
			s:    "aa",
			want: 2,
		},
		{
			name: "more than two distinct",
			s:    "abcabcabc",
			want: 2,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := lengthOfLongestSubstringTwoDistinct(tt.s); got != tt.want {
				t.Errorf("lengthOfLongestSubstringTwoDistinct(%s) = %v, want %v", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func lengthOfLongestSubstringTwoDistinct(s string) int {
	charFreq := make(map[rune]int)
	maxLength := 0
	left := 0

	for right, char := range s {
		charFreq[char]++

		// Shrink window if more than 2 distinct characters
		for len(charFreq) > 2 {
			leftChar := rune(s[left])
			charFreq[leftChar]--
			if charFreq[leftChar] == 0 {
				delete(charFreq, leftChar)
			}
			left++
		}

		// Update max length
		length := right - left + 1
		if length > maxLength {
			maxLength = length
		}
	}

	return maxLength
}`,
    hints: [
      'Use a hash map to track character frequencies in the current window.',
      'Expand window by moving right pointer.',
      'When more than 2 distinct characters appear, shrink from left until valid.',
      'Track the maximum valid window size.',
    ],
  },
  {
    id: 'lc_1004_max_consecutive_ones_iii',
    title: 'Max Consecutive Ones III',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 302,
    acceptanceRate: 62,
    totalAttempts: 5840,
    tags: ['Sliding Window', 'Array', 'Greedy', 'Optimization'],
    description: `Given a binary array \`nums\` and an integer \`k\`, you can flip at most \`k\` zeros in the array. Find the length of the longest contiguous subarray that contains only ones after flipping.

**Example 1:**
\`\`\`
Input: nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2
Output: 6
Explanation: [1,1,1,0,0,1,1,1,1,0,1] -> longest is 6 ones at indices 3-8 after flipping two 0s.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0,0,1,1,0,0,0,1,1,1,1,1,0,0,0,1,1,1,1], k = 3
Output: 10
Explanation: Flip all three 0s in the last subarray to get ones from index 3 to 17.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- nums[i] is either 0 or 1.
- 0 <= k <= nums.length`,
    code: `package main

func longestOnes(nums []int, k int) int {
	left := 0
	zeroCount := 0
	maxLength := 0

	for right := 0; right < len(nums); right++ {
		if nums[right] == 0 {
			zeroCount++
		}

		// Shrink window if zeros exceed k
		for zeroCount > k {
			if nums[left] == 0 {
				zeroCount--
			}
			left++
		}

		// Update max length
		length := right - left + 1
		if length > maxLength {
			maxLength = length
		}
	}

	return maxLength
}`,
    testCode: `package main

import "testing"

func TestLongestOnes(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want int
	}{
		{
			name: "example 1",
			nums: []int{1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0},
			k:    2,
			want: 6,
		},
		{
			name: "example 2",
			nums: []int{0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1},
			k:    3,
			want: 12,
		},
		{
			name: "single zero no flip",
			nums: []int{0},
			k:    0,
			want: 0,
		},
		{
			name: "all ones no flip",
			nums: []int{1, 1, 1},
			k:    0,
			want: 3,
		},
		{
			name: "can flip all",
			nums: []int{0, 0, 0},
			k:    3,
			want: 3,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := longestOnes(tt.nums, tt.k); got != tt.want {
				t.Errorf("longestOnes(%v, %d) = %v, want %v", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func longestOnes(nums []int, k int) int {
	left := 0
	zeroCount := 0
	maxLength := 0

	for right := 0; right < len(nums); right++ {
		if nums[right] == 0 {
			zeroCount++
		}

		// Shrink window if zeros exceed k
		for zeroCount > k {
			if nums[left] == 0 {
				zeroCount--
			}
			left++
		}

		// Update max length
		length := right - left + 1
		if length > maxLength {
			maxLength = length
		}
	}

	return maxLength
}`,
    hints: [
      'Use sliding window to track a subarray with at most k zeros.',
      'Expand window by moving right pointer.',
      'When zeros exceed k, shrink from left until valid.',
      'The maximum valid window size is the answer.',
    ],
  },
  {
    id: 'lc_1358_min_operations_char_frequencies',
    title: 'Number of Substrings Containing All Three Characters',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 303,
    acceptanceRate: 68,
    totalAttempts: 4260,
    tags: ['Sliding Window', 'String', 'Counting'],
    description: `Given a string s consisting of only characters 'a', 'b', and 'c', return the number of substrings of s that contain all three characters.

**Example 1:**
\`\`\`
Input: s = "abcabc"
Output: 10
Explanation: Substrings containing all three characters: abc, abca, abcab, abcabc, bca, bcab, bcabc, cab, cabc, abc
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aaacb"
Output: 3
Explanation: Substrings: aacb, acb, cb
\`\`\`

**Example 3:**
\`\`\`
Input: s = "abc"
Output: 1
\`\`\`

**Constraints:**
- 3 <= s.length <= 5 * 10^4
- s consists only of 'a', 'b', and 'c'.`,
    code: `package main

func numberOfSubstrings(s string) int {
	lastPos := make(map[byte]int)
	lastPos['a'] = -1
	lastPos['b'] = -1
	lastPos['c'] = -1

	count := 0

	for i := 0; i < len(s); i++ {
		// Update last position of current character
		lastPos[s[i]] = i

		// Find the minimum of all last positions
		minPos := min(lastPos['a'], min(lastPos['b'], lastPos['c']))

		// All substrings ending at i and starting at or after minPos contain all three chars
		// Valid starting positions: 0 to minPos
		count += minPos + 1
	}

	return count
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestNumberOfSubstrings(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "example 1",
			s:    "abcabc",
			want: 10,
		},
		{
			name: "example 2",
			s:    "aaacb",
			want: 3,
		},
		{
			name: "example 3",
			s:    "abc",
			want: 1,
		},
		{
			name: "missing character",
			s:    "aabb",
			want: 0,
		},
		{
			name: "repeated pattern",
			s:    "abcabcabc",
			want: 28,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := numberOfSubstrings(tt.s); got != tt.want {
				t.Errorf("numberOfSubstrings(%s) = %v, want %v", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func numberOfSubstrings(s string) int {
	lastPos := make(map[byte]int)
	lastPos['a'] = -1
	lastPos['b'] = -1
	lastPos['c'] = -1

	count := 0

	for i := 0; i < len(s); i++ {
		// Update last position of current character
		lastPos[s[i]] = i

		// Find the minimum of all last positions
		minPos := min(lastPos['a'], min(lastPos['b'], lastPos['c']))

		// All substrings ending at i and starting at or after minPos contain all three chars
		// Valid starting positions: 0 to minPos
		count += minPos + 1
	}

	return count
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Track the last occurrence position of each character a, b, and c.',
      'For each position i, all substrings ending at i and starting up to the minimum last position are valid.',
      'The valid count for position i is minLastPos + 1.',
      'Sum these counts for all positions.',
    ],
  },
  {
    id: 'lc_424_longest_repeating_char_replacement',
    title: 'Longest Repeating Character Replacement',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 304,
    acceptanceRate: 58,
    totalAttempts: 8920,
    tags: ['Sliding Window', 'String', 'Greedy'],
    description: `You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.

Return the length of the longest substring containing the same letter you can get after performing the above operations.

**Example 1:**
\`\`\`
Input: s = "ABAB", k = 2
Output: 4
Explanation: Replace the two 'A's with two 'B's or vice versa.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "AABABBA", k = 1
Output: 4
Explanation: Replace the one 'A' in the middle with 'B' and form "AABBBBA".
The substring "BBBB" has the longest repeating letter, which is 4.
\`\`\`

**Constraints:**
- 1 <= s.length <= 10^5
- s consists of only uppercase English letters.
- 0 <= k <= s.length`,
    code: `package main

func characterReplacement(s string, k int) int {
	charFreq := make(map[rune]int)
	maxFreq := 0
	maxLength := 0
	left := 0

	for right, char := range s {
		charFreq[char]++

		// Update max frequency of any character
		if charFreq[char] > maxFreq {
			maxFreq = charFreq[char]
		}

		// If current window needs more than k replacements, shrink it
		windowSize := right - left + 1
		if windowSize-maxFreq > k {
			leftChar := rune(s[left])
			charFreq[leftChar]--
			left++
		}

		// Update max length
		length := right - left + 1
		if length > maxLength {
			maxLength = length
		}
	}

	return maxLength
}`,
    testCode: `package main

import "testing"

func TestCharacterReplacement(t *testing.T) {
	tests := []struct {
		name string
		s    string
		k    int
		want int
	}{
		{
			name: "example 1",
			s:    "ABAB",
			k:    2,
			want: 4,
		},
		{
			name: "example 2",
			s:    "AABABBA",
			k:    1,
			want: 4,
		},
		{
			name: "single character",
			s:    "A",
			k:    1,
			want: 1,
		},
		{
			name: "zero replacements",
			s:    "AAAA",
			k:    0,
			want: 4,
		},
		{
			name: "all different",
			s:    "ABCDA",
			k:    2,
			want: 3,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := characterReplacement(tt.s, tt.k); got != tt.want {
				t.Errorf("characterReplacement(%s, %d) = %v, want %v", tt.s, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func characterReplacement(s string, k int) int {
	charFreq := make(map[rune]int)
	maxFreq := 0
	maxLength := 0
	left := 0

	for right, char := range s {
		charFreq[char]++

		// Update max frequency of any character
		if charFreq[char] > maxFreq {
			maxFreq = charFreq[char]
		}

		// If current window needs more than k replacements, shrink it
		windowSize := right - left + 1
		if windowSize-maxFreq > k {
			leftChar := rune(s[left])
			charFreq[leftChar]--
			left++
		}

		// Update max length
		length := right - left + 1
		if length > maxLength {
			maxLength = length
		}
	}

	return maxLength
}`,
    hints: [
      'Use sliding window with character frequency map.',
      'Track the maximum frequency of any character in the current window.',
      'A window is valid if (length - maxFreq) <= k (replacements needed).',
      'Shrink from left when window becomes invalid.',
    ],
  },
  {
    id: 'lc_76_minimum_window_substring',
    title: 'Minimum Window Substring',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 305,
    acceptanceRate: 42,
    totalAttempts: 10240,
    tags: ['Sliding Window', 'String', 'Hash Map', 'Two Pointers'],
    description: `Given two strings \`s\` and \`t\` of lengths \`m\` and \`n\` respectively, return the minimum window substring of \`s\` such that every character in \`t\` (including duplicates) is included in the window. If there is no such window, return the empty string \`""\`.

The testcases will be generated such that the answer is unique.

**Example 1:**
\`\`\`
Input: s = "ADOBECODEBANC", t = "ABC"
Output: "ADOBEC"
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
- m == s.length
- n == t.length
- 1 <= m, n <= 10^5
- s and t consist of uppercase and lowercase English letters.`,
    code: `package main

func minWindow(s string, t string) string {
	if len(s) < len(t) {
		return ""
	}

	// Build requirement map for t
	required := make(map[byte]int)
	for i := 0; i < len(t); i++ {
		required[t[i]]++
	}

	// Sliding window
	left := 0
	formed := 0 // Number of unique characters in t with desired frequency in window
	windowCounts := make(map[byte]int)

	minLength := int(^uint(0) >> 1) // Max int
	minLeft := 0

	for right := 0; right < len(s); right++ {
		// Add character from right
		char := s[right]
		windowCounts[char]++

		// If frequency of current character matches required frequency
		if required[char] > 0 && windowCounts[char] == required[char] {
			formed++
		}

		// Try to shrink window from left
		for left <= right && formed == len(required) {
			// Update result if current window is smaller
			if right-left+1 < minLength {
				minLength = right - left + 1
				minLeft = left
			}

			// Remove character from left
			char := s[left]
			windowCounts[char]--

			if required[char] > 0 && windowCounts[char] < required[char] {
				formed--
			}

			left++
		}
	}

	if minLength == int(^uint(0)>>1) {
		return ""
	}
	return s[minLeft : minLeft+minLength]
}`,
    testCode: `package main

import "testing"

func TestMinWindow(t *testing.T) {
	tests := []struct {
		name string
		s    string
		target string
		want string
	}{
		{
			name:   "example 1",
			s:      "ADOBECODEBANC",
			target: "ABC",
			want:   "ADOBEC",
		},
		{
			name:   "example 2",
			s:      "a",
			target: "a",
			want:   "a",
		},
		{
			name:   "example 3",
			s:      "a",
			target: "aa",
			want:   "",
		},
		{
			name:   "single char in string",
			s:      "ab",
			target: "b",
			want:   "b",
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := minWindow(tt.s, tt.target); got != tt.want {
				t.Errorf("minWindow(%s, %s) = %s, want %s", tt.s, tt.target, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func minWindow(s string, t string) string {
	if len(s) < len(t) {
		return ""
	}

	// Build requirement map for t
	required := make(map[byte]int)
	for i := 0; i < len(t); i++ {
		required[t[i]]++
	}

	// Sliding window
	left := 0
	formed := 0 // Number of unique characters in t with desired frequency in window
	windowCounts := make(map[byte]int)

	minLength := int(^uint(0) >> 1) // Max int
	minLeft := 0

	for right := 0; right < len(s); right++ {
		// Add character from right
		char := s[right]
		windowCounts[char]++

		// If frequency of current character matches required frequency
		if required[char] > 0 && windowCounts[char] == required[char] {
			formed++
		}

		// Try to shrink window from left
		for left <= right && formed == len(required) {
			// Update result if current window is smaller
			if right-left+1 < minLength {
				minLength = right - left + 1
				minLeft = left
			}

			// Remove character from left
			char := s[left]
			windowCounts[char]--

			if required[char] > 0 && windowCounts[char] < required[char] {
				formed--
			}

			left++
		}
	}

	if minLength == int(^uint(0)>>1) {
		return ""
	}
	return s[minLeft : minLeft+minLength]
}`,
    hints: [
      'Build a frequency map of required characters from t.',
      'Use sliding window to find substring containing all required characters.',
      'Expand right pointer to include characters.',
      'When all requirements are met, try to shrink from left to minimize window.',
      'Track the minimum window found.',
    ],
  },
  {
    id: 'lc_209_minimum_size_subarray_sum',
    title: 'Minimum Size Subarray Sum',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 306,
    acceptanceRate: 57,
    totalAttempts: 9180,
    tags: ['Sliding Window', 'Array', 'Two Pointers'],
    description: `Given an array of positive integers \`nums\` and a positive integer \`target\`, return the minimal length of a subarray whose sum is greater than or equal to \`target\`. If there is no such subarray, return \`0\` instead.

**Example 1:**
\`\`\`
Input: target = 7, nums = [2,3,1,2,4,3]
Output: 2
Explanation: The subarray [4,3] has the minimal length under the problem constraint.
\`\`\`

**Example 2:**
\`\`\`
Input: target = 4, nums = [1,4,4]
Output: 1
\`\`\`

**Example 3:**
\`\`\`
Input: target = 11, nums = [1,1,1,1,1,1,1,1]
Output: 0
\`\`\`

**Constraints:**
- 1 <= target <= 10^9
- 1 <= nums.length <= 10^5
- 1 <= nums[i] <= 10^9`,
    code: `package main

func minSubArrayLen(target int, nums []int) int {
	minLength := int(^uint(0) >> 1) // Max int
	left := 0
	sum := 0

	for right := 0; right < len(nums); right++ {
		sum += nums[right]

		// Shrink window from left while sum >= target
		for sum >= target {
			// Update minimum length
			if right-left+1 < minLength {
				minLength = right - left + 1
			}

			sum -= nums[left]
			left++
		}
	}

	if minLength == int(^uint(0)>>1) {
		return 0
	}
	return minLength
}`,
    testCode: `package main

import "testing"

func TestMinSubArrayLen(t *testing.T) {
	tests := []struct {
		name   string
		target int
		nums   []int
		want   int
	}{
		{
			name:   "example 1",
			target: 7,
			nums:   []int{2, 3, 1, 2, 4, 3},
			want:   2,
		},
		{
			name:   "example 2",
			target: 4,
			nums:   []int{1, 4, 4},
			want:   1,
		},
		{
			name:   "example 3",
			target: 11,
			nums:   []int{1, 1, 1, 1, 1, 1, 1, 1},
			want:   0,
		},
		{
			name:   "single element",
			target: 3,
			nums:   []int{1, 2, 3},
			want:   1,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := minSubArrayLen(tt.target, tt.nums); got != tt.want {
				t.Errorf("minSubArrayLen(%d, %v) = %v, want %v", tt.target, tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func minSubArrayLen(target int, nums []int) int {
	minLength := int(^uint(0) >> 1) // Max int
	left := 0
	sum := 0

	for right := 0; right < len(nums); right++ {
		sum += nums[right]

		// Shrink window from left while sum >= target
		for sum >= target {
			// Update minimum length
			if right-left+1 < minLength {
				minLength = right - left + 1
			}

			sum -= nums[left]
			left++
		}
	}

	if minLength == int(^uint(0)>>1) {
		return 0
	}
	return minLength
}`,
    hints: [
      'Use two pointers to maintain a sliding window.',
      'Expand right pointer to add elements to the window.',
      'When sum >= target, try to shrink from left to minimize length.',
      'Track the minimum length found.',
    ],
  },
  {
    id: 'lc_1658_min_operations_reduce_x',
    title: 'Minimum Operations to Reduce X to Zero',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 307,
    acceptanceRate: 41,
    totalAttempts: 4820,
    tags: ['Sliding Window', 'Array', 'Prefix Sum'],
    description: `You are given an integer array \`nums\` and an integer \`x\`. In one operation, you can either remove the leftmost or the rightmost element from the array and subtract its value from \`x\`. Note that this modifies the array for future operations.

Return the minimum number of operations to reduce \`x\` to exactly \`0\`. If it is impossible, return \`-1\`.

**Example 1:**
\`\`\`
Input: nums = [1,1,4,2,3], x = 5
Output: 2
Explanation: The optimal solution is to remove the last two elements to get the array [1,1,4].
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [5,6,7,8,9], x = 4
Output: -1
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [3,2,20,15,100,100,6], x = 150
Output: 2
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- 1 <= nums[i] <= 10^6
- 1 <= x <= 10^9`,
    code: `package main

func minOperations(nums []int, x int) int {
	// Calculate total sum
	totalSum := 0
	for _, num := range nums {
		totalSum += num
	}

	// Find maximum subarray with sum = totalSum - x
	target := totalSum - x

	if target < 0 {
		return -1
	}

	if target == 0 {
		return len(nums)
	}

	// Sliding window to find longest subarray with target sum
	left := 0
	sum := 0
	maxLength := -1

	for right := 0; right < len(nums); right++ {
		sum += nums[right]

		for sum > target {
			sum -= nums[left]
			left++
		}

		if sum == target {
			maxLength = max(maxLength, right-left+1)
		}
	}

	if maxLength == -1 {
		return -1
	}

	return len(nums) - maxLength
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMinOperations(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		x    int
		want int
	}{
		{
			name: "example 1",
			nums: []int{1, 1, 4, 2, 3},
			x:    5,
			want: 2,
		},
		{
			name: "example 2",
			nums: []int{5, 6, 7, 8, 9},
			x:    4,
			want: -1,
		},
		{
			name: "example 3",
			nums: []int{3, 2, 20, 15, 100, 100, 6},
			x:    150,
			want: 2,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := minOperations(tt.nums, tt.x); got != tt.want {
				t.Errorf("minOperations(%v, %d) = %v, want %v", tt.nums, tt.x, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func minOperations(nums []int, x int) int {
	// Calculate total sum
	totalSum := 0
	for _, num := range nums {
		totalSum += num
	}

	// Find maximum subarray with sum = totalSum - x
	target := totalSum - x

	if target < 0 {
		return -1
	}

	if target == 0 {
		return len(nums)
	}

	// Sliding window to find longest subarray with target sum
	left := 0
	sum := 0
	maxLength := -1

	for right := 0; right < len(nums); right++ {
		sum += nums[right]

		for sum > target {
			sum -= nums[left]
			left++
		}

		if sum == target {
			maxLength = max(maxLength, right-left+1)
		}
	}

	if maxLength == -1 {
		return -1
	}

	return len(nums) - maxLength
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Think of it as: find longest middle subarray with sum = totalSum - x.',
      'Elements removed from left and right sum to x.',
      'Find maximum length subarray with target sum using sliding window.',
      'Answer is len(nums) - maxMiddleLength.',
    ],
  },
  {
    id: 'lc_1456_max_vowels_substring',
    title: 'Maximum Number of Vowels in a Substring of Given Length',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 308,
    acceptanceRate: 71,
    totalAttempts: 5140,
    tags: ['Sliding Window', 'String', 'Fixed Window'],
    description: `Given a string s and an integer k, return the maximum number of vowels in any substring of s with length k.

Vowels are 'a', 'e', 'i', 'o', and 'u'.

**Example 1:**
\`\`\`
Input: s = "abciiidef", k = 3
Output: 3
Explanation: The substring "iii" contains 3 vowels.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aeiou", k = 2
Output: 2
\`\`\`

**Example 3:**
\`\`\`
Input: s = "zzzzz", k = 2
Output: 0
\`\`\`

**Constraints:**
- 1 <= s.length <= 10^5
- s consists of lowercase English letters.
- 1 <= k <= s.length`,
    code: `package main

func maxVowels(s string, k int) int {
	isVowel := func(ch byte) bool {
		return ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u'
	}

	// Count vowels in first window
	count := 0
	for i := 0; i < k; i++ {
		if isVowel(s[i]) {
			count++
		}
	}

	maxCount := count

	// Slide the window
	for i := k; i < len(s); i++ {
		// Add new character
		if isVowel(s[i]) {
			count++
		}

		// Remove leftmost character
		if isVowel(s[i-k]) {
			count--
		}

		// Update max
		if count > maxCount {
			maxCount = count
		}
	}

	return maxCount
}`,
    testCode: `package main

import "testing"

func TestMaxVowels(t *testing.T) {
	tests := []struct {
		name string
		s    string
		k    int
		want int
	}{
		{
			name: "example 1",
			s:    "abciiidef",
			k:    3,
			want: 3,
		},
		{
			name: "example 2",
			s:    "aeiou",
			k:    2,
			want: 2,
		},
		{
			name: "example 3",
			s:    "zzzzz",
			k:    2,
			want: 0,
		},
		{
			name: "k equals length",
			s:    "aeiou",
			k:    5,
			want: 5,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := maxVowels(tt.s, tt.k); got != tt.want {
				t.Errorf("maxVowels(%s, %d) = %v, want %v", tt.s, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func maxVowels(s string, k int) int {
	isVowel := func(ch byte) bool {
		return ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u'
	}

	// Count vowels in first window
	count := 0
	for i := 0; i < k; i++ {
		if isVowel(s[i]) {
			count++
		}
	}

	maxCount := count

	// Slide the window
	for i := k; i < len(s); i++ {
		// Add new character
		if isVowel(s[i]) {
			count++
		}

		// Remove leftmost character
		if isVowel(s[i-k]) {
			count--
		}

		// Update max
		if count > maxCount {
			maxCount = count
		}
	}

	return maxCount
}`,
    hints: [
      'Use a fixed-size sliding window of length k.',
      'Count vowels in the first window.',
      'Slide the window and update vowel count by adding new element and removing old.',
      'Track the maximum count.',
    ],
  },
  {
    id: 'lc_1031_max_sum_two_non_overlapping_subarrays',
    title: 'Maximum Sum of Two Non-Overlapping Subarrays',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 309,
    acceptanceRate: 54,
    totalAttempts: 3920,
    tags: ['Sliding Window', 'Array', 'Dynamic Programming'],
    description: `Given an integer array nums and two integers firstLen and secondLen, return the maximum sum of elements in two non-overlapping subarrays with lengths firstLen and secondLen.

The two subarrays must be disjoint, and the order does not matter.

**Example 1:**
\`\`\`
Input: nums = [0,6,5,2,2,5,1,9,4], firstLen = 1, secondLen = 2
Output: 20
Explanation: One choice of subarrays is [9] (sum = 9) and [6,5] (sum = 11).
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,1,5,8], firstLen = 1, secondLen = 1
Output: 13
Explanation: One choice of subarrays is [5] (sum = 5) and [8] (sum = 8).
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- 1 <= firstLen, secondLen <= 10^5
- firstLen + secondLen <= nums.length
- 0 <= nums[i] <= 10^4`,
    code: `package main

func maxSumTwoNoOverlap(nums []int, firstLen int, secondLen int) int {
	return max(maxSumHelper(nums, firstLen, secondLen), maxSumHelper(nums, secondLen, firstLen))
}

func maxSumHelper(nums []int, firstLen int, secondLen int) int {
	// Precompute max sum of firstLen subarray up to each position
	maxFirstUpTo := make([]int, len(nums))
	sum := 0
	for i := 0; i < firstLen; i++ {
		sum += nums[i]
	}
	maxFirstUpTo[firstLen-1] = sum

	for i := firstLen; i < len(nums); i++ {
		sum = sum - nums[i-firstLen] + nums[i]
		maxFirstUpTo[i] = max(maxFirstUpTo[i-1], sum)
	}

	// Precompute max sum of secondLen subarray from each position onwards
	maxSecondFrom := make([]int, len(nums))
	sum = 0
	for i := len(nums) - 1; i >= len(nums)-secondLen; i-- {
		sum += nums[i]
	}
	maxSecondFrom[len(nums)-secondLen] = sum

	for i := len(nums) - secondLen - 1; i >= 0; i-- {
		sum = sum - nums[i+secondLen] + nums[i]
		maxSecondFrom[i] = max(maxSecondFrom[i+1], sum)
	}

	// Find max sum combining both
	result := 0
	for i := firstLen - 1; i < len(nums)-secondLen; i++ {
		result = max(result, maxFirstUpTo[i]+maxSecondFrom[i+1])
	}

	return result
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMaxSumTwoNoOverlap(t *testing.T) {
	tests := []struct {
		name      string
		nums      []int
		firstLen  int
		secondLen int
		want      int
	}{
		{
			name:      "example 1",
			nums:      []int{0, 6, 5, 2, 2, 5, 1, 9, 4},
			firstLen:  1,
			secondLen: 2,
			want:      20,
		},
		{
			name:      "example 2",
			nums:      []int{3, 2, 1, 5, 8},
			firstLen:  1,
			secondLen: 1,
			want:      13,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := maxSumTwoNoOverlap(tt.nums, tt.firstLen, tt.secondLen); got != tt.want {
				t.Errorf("maxSumTwoNoOverlap(%v, %d, %d) = %v, want %v", tt.nums, tt.firstLen, tt.secondLen, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func maxSumTwoNoOverlap(nums []int, firstLen int, secondLen int) int {
	return max(maxSumHelper(nums, firstLen, secondLen), maxSumHelper(nums, secondLen, firstLen))
}

func maxSumHelper(nums []int, firstLen int, secondLen int) int {
	// Precompute max sum of firstLen subarray up to each position
	maxFirstUpTo := make([]int, len(nums))
	sum := 0
	for i := 0; i < firstLen; i++ {
		sum += nums[i]
	}
	maxFirstUpTo[firstLen-1] = sum

	for i := firstLen; i < len(nums); i++ {
		sum = sum - nums[i-firstLen] + nums[i]
		maxFirstUpTo[i] = max(maxFirstUpTo[i-1], sum)
	}

	// Precompute max sum of secondLen subarray from each position onwards
	maxSecondFrom := make([]int, len(nums))
	sum = 0
	for i := len(nums) - 1; i >= len(nums)-secondLen; i-- {
		sum += nums[i]
	}
	maxSecondFrom[len(nums)-secondLen] = sum

	for i := len(nums) - secondLen - 1; i >= 0; i-- {
		sum = sum - nums[i+secondLen] + nums[i]
		maxSecondFrom[i] = max(maxSecondFrom[i+1], sum)
	}

	// Find max sum combining both
	result := 0
	for i := firstLen - 1; i < len(nums)-secondLen; i++ {
		result = max(result, maxFirstUpTo[i]+maxSecondFrom[i+1])
	}

	return result
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Precompute maximum subarray sum of length firstLen ending at each position.',
      'Precompute maximum subarray sum of length secondLen starting from each position.',
      'For each position i, combine maxFirstUpTo[i] with maxSecondFrom[i+1] to ensure no overlap.',
      'Return the maximum combination found.',
    ],
  },
  {
    id: 'lc_992_subarrays_k_different_integers',
    title: 'Subarrays with K Different Integers',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 310,
    acceptanceRate: 48,
    totalAttempts: 5320,
    tags: ['Sliding Window', 'Array', 'Hash Map', 'At Most K'],
    description: `Given an integer array nums and an integer k, return the number of subarrays of nums with exactly k distinct integers.

**Example 1:**
\`\`\`
Input: nums = [1,2,1,2,3], k = 2
Output: 7
Explanation: Subarrays with exactly 2 different integers: [1,2], [2,1], [1,2], [2,3], [1,2,1], [2,1,2], [1,2,1,2]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,1,3,4], k = 3
Output: 3
Explanation: Subarrays with exactly 3 different integers: [1,2,1,3], [2,1,3], [1,3,4]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 2 * 10^4
- 1 <= nums[i] <= nums.length
- 1 <= k <= nums.length`,
    code: `package main

func subarraysWithKDistinct(nums []int, k int) int {
	return atMostKDistinct(nums, k) - atMostKDistinct(nums, k-1)
}

func atMostKDistinct(nums []int, k int) int {
	count := make(map[int]int)
	left := 0
	result := 0

	for right := 0; right < len(nums); right++ {
		count[nums[right]]++

		// Shrink window if more than k distinct
		for len(count) > k {
			count[nums[left]]--
			if count[nums[left]] == 0 {
				delete(count, nums[left])
			}
			left++
		}

		// All subarrays ending at right with distinct <= k
		result += right - left + 1
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestSubarraysWithKDistinct(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want int
	}{
		{
			name: "example 1",
			nums: []int{1, 2, 1, 2, 3},
			k:    2,
			want: 7,
		},
		{
			name: "example 2",
			nums: []int{1, 2, 1, 3, 4},
			k:    3,
			want: 3,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := subarraysWithKDistinct(tt.nums, tt.k); got != tt.want {
				t.Errorf("subarraysWithKDistinct(%v, %d) = %v, want %v", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func subarraysWithKDistinct(nums []int, k int) int {
	return atMostKDistinct(nums, k) - atMostKDistinct(nums, k-1)
}

func atMostKDistinct(nums []int, k int) int {
	count := make(map[int]int)
	left := 0
	result := 0

	for right := 0; right < len(nums); right++ {
		count[nums[right]]++

		// Shrink window if more than k distinct
		for len(count) > k {
			count[nums[left]]--
			if count[nums[left]] == 0 {
				delete(count, nums[left])
			}
			left++
		}

		// All subarrays ending at right with distinct <= k
		result += right - left + 1
	}

	return result
}`,
    hints: [
      'Use the technique: exactly(k) = atMostK(k) - atMostK(k-1).',
      'Implement a helper to count subarrays with at most k distinct integers.',
      'For each position right, count all valid subarrays ending there.',
      'Subtract results to get exactly k distinct.',
    ],
  },
]
