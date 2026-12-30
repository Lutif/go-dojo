import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 4 concept chain: Hash Maps & Frequency Counting.
//
// Every step introduces exactly one new idea and lists the earlier steps it
// builds on. Order in `steps` is the order the learner sees. Validate with
// `bun scripts/check-chains.ts --chain src/renderer/src/data/chain_hash_map.ts`

export const HASH_MAP_CHAIN: ConceptChain = {
  stageId: 'hash-map',
  steps: [
    {
      id: 'lc_217_contains_duplicate',
      concept: 'A map used as a set: checking membership in O(1) to detect a repeated value.',
      requires: [],
    },
    {
      id: 'lc_001_two_sum',
      concept: 'Value-to-index map: store each element\'s index so the complement can be found in O(1).',
      requires: ['lc_217_contains_duplicate'],
    },
    {
      id: 'lc_242_valid_anagram',
      concept: 'Frequency counting: a map (or array) that tallies how many times each value appears.',
      requires: ['lc_217_contains_duplicate'],
    },
    {
      id: 'lc_387_first_unique_character',
      concept: 'Two-pass with a frequency table: count first, then scan to find the first with count 1.',
      requires: ['lc_242_valid_anagram'],
    },
    {
      id: 'lc_383_ransom_note',
      concept: 'Frequency as a budget: build a supply map, then check whether demand can be satisfied.',
      requires: ['lc_242_valid_anagram'],
    },
    {
      id: 'lc_169_majority_element',
      concept: 'Stopping as soon as a frequency threshold is crossed during the counting pass.',
      requires: ['lc_242_valid_anagram'],
    },
    {
      id: 'lc_205_isomorphic_strings',
      concept: 'Two parallel maps to encode a bijection: each character in s points to one in t, and vice versa.',
      requires: ['lc_001_two_sum'],
    },
    {
      id: 'lc_290_word_pattern',
      concept: 'The same bijection check applies when the tokens are whole words, not single characters.',
      requires: ['lc_205_isomorphic_strings'],
    },
    {
      id: 'lc_049_group_anagrams',
      concept: 'Computed map key: derive a canonical form from each string and use it to group strings together.',
      requires: ['lc_242_valid_anagram'],
    },
    {
      id: 'lc_128_longest_consecutive_sequence',
      concept: 'Set for O(1) neighbour lookup: load all numbers into a set, then walk each sequence only from its start.',
      requires: ['lc_217_contains_duplicate'],
    },
    {
      id: 'lc_347_top_k_frequent_elements',
      concept: 'Bucket sort by frequency: index a slice by count to avoid sorting and find top-k in O(n).',
      requires: ['lc_169_majority_element'],
    },
    {
      id: 'hm_01_running_sum',
      concept: 'Prefix sum: each output element is the sum of all inputs up to that position.',
      requires: ['lc_001_two_sum'],
    },
    {
      id: 'hm_02_range_sum_query',
      concept: 'Using a prefix array to answer arbitrary [left, right] range-sum queries in O(1) each.',
      requires: ['hm_01_running_sum'],
    },
    {
      id: 'lc_560_subarray_sum_equals_k',
      concept: 'Prefix sum + map: the complement lookup from Two Sum applied to running totals.',
      requires: ['hm_02_range_sum_query', 'lc_001_two_sum'],
    },
    {
      id: 'lc_525_contiguous_array',
      concept: 'Transforming the problem: mapping 0 → -1 turns "equal 0s and 1s" into "prefix sum equals 0".',
      requires: ['lc_560_subarray_sum_equals_k'],
    },
    {
      id: 'lc_974_subarray_sums_divisible_by_k',
      concept: 'Modular prefix sums: two subarrays whose prefix sums share a remainder differ by a multiple of k.',
      requires: ['lc_560_subarray_sum_equals_k'],
    },
    {
      id: 'lc_380_insert_delete_getrandom_o1',
      concept: 'Map + slice design: a map for O(1) lookup and a slice for O(1) random access, combined via swap-with-last delete.',
      requires: ['lc_128_longest_consecutive_sequence', 'lc_560_subarray_sum_equals_k'],
    },
  ],
}

type Draft = Omit<Problem, 'category' | 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ─── 1. Contains Duplicate ───────────────────────────────────────────────
  {
    id: 'lc_217_contains_duplicate',
    title: 'Contains Duplicate',
    difficulty: 'easy',
    tags: ['Array', 'Hash Map'],
    description: `Given an integer slice \`nums\`, return \`true\` if any value appears more than once, and \`false\` if every element is distinct.

**Example 1:**
\`\`\`
Input:  nums = [1, 2, 3, 1]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [1, 2, 3, 4]
Output: false
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^5
- -10^9 <= nums[i] <= 10^9`,
    code: `package main

// ContainsDuplicate reports whether any value in nums appears more than once.
func ContainsDuplicate(nums []int) bool {
	// TODO: add each number to a map; return true the moment you see one already there
	return false
}
`,
    testCode: `package main

import "testing"

func TestContainsDuplicate(t *testing.T) {
	tests := []struct {
		nums []int
		want bool
	}{
		{[]int{1, 2, 3, 1}, true},
		{[]int{1, 2, 3, 4}, false},
		{[]int{1, 1, 1, 3, 3, 4, 3, 2, 4, 2}, true},
		{[]int{1}, false},
		{[]int{2, 2}, true},
		{[]int{-1, -1}, true},
		{[]int{0, 0, 0}, true},
		{[]int{-1, 0, 1}, false},
	}
	for _, tt := range tests {
		if got := ContainsDuplicate(tt.nums); got != tt.want {
			t.Errorf("ContainsDuplicate(%v) = %v, want %v", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// ContainsDuplicate reports whether any value in nums appears more than once.
func ContainsDuplicate(nums []int) bool {
	seen := make(map[int]bool)
	for _, n := range nums {
		if seen[n] {
			return true
		}
		seen[n] = true
	}
	return false
}
`,
    hints: [
      'Create a map[int]bool. For each number, check whether it is already a key in the map before adding it.',
      'If seen[n] is true when you read n, you have found a duplicate — return true immediately.',
      'If the loop finishes without finding a duplicate, every element is distinct: return false.',
    ],
  },

  // ─── 2. Two Sum ─────────────────────────────────────────────────────────
  {
    id: 'lc_001_two_sum',
    title: 'Two Sum',
    difficulty: 'easy',
    tags: ['Array', 'Hash Map'],
    description: `Given an integer slice \`nums\` and a target integer \`target\`, return the indices \`[i, j]\` of the two numbers that add up to \`target\`. Each input has exactly one solution. You may not use the same element twice.

**Example 1:**
\`\`\`
Input:  nums = [2, 7, 11, 15], target = 9
Output: [0, 1]   // 2 + 7 = 9
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [3, 2, 4], target = 6
Output: [1, 2]   // 2 + 4 = 6
\`\`\`

**Constraints:**
- 2 <= len(nums) <= 10^4
- Exactly one valid pair exists
- Use O(n) time`,
    code: `package main

// TwoSum returns the indices of the two numbers that add up to target.
func TwoSum(nums []int, target int) []int {
	// TODO: store each number's index in a map; for each new number look up target - number
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestTwoSum(t *testing.T) {
	tests := []struct {
		nums   []int
		target int
		want   []int
	}{
		{[]int{2, 7, 11, 15}, 9, []int{0, 1}},
		{[]int{3, 2, 4}, 6, []int{1, 2}},
		{[]int{3, 3}, 6, []int{0, 1}},
		{[]int{1, 2, 3, 4, 5}, 9, []int{3, 4}},
		{[]int{-1, -2, -3, -4, -5}, -8, []int{2, 4}},
		{[]int{0, 4, 3, 0}, 0, []int{0, 3}},
	}
	for _, tt := range tests {
		got := TwoSum(tt.nums, tt.target)
		if !slices.Equal(got, tt.want) {
			t.Errorf("TwoSum(%v, %d) = %v, want %v", tt.nums, tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TwoSum returns the indices of the two numbers that add up to target.
func TwoSum(nums []int, target int) []int {
	// index maps each value to the position where it was last seen.
	index := make(map[int]int)
	for i, n := range nums {
		if j, ok := index[target-n]; ok {
			return []int{j, i}
		}
		index[n] = i
	}
	return nil
}
`,
    hints: [
      'For each nums[i], the number you need to pair it with is target - nums[i]. If you have stored all earlier values in a map, you can check for the complement in O(1).',
      'Build a map[int]int from value to index. Before storing nums[i], check if index[target-nums[i]] exists.',
      'Return []int{j, i} where j = index[target-nums[i]] and i is the current position. The problem guarantees exactly one answer, so the loop always finds it.',
    ],
  },

  // ─── 3. Valid Anagram ────────────────────────────────────────────────────
  {
    id: 'lc_242_valid_anagram',
    title: 'Valid Anagram',
    difficulty: 'easy',
    tags: ['Strings', 'Hash Map'],
    description: `Given two strings \`s\` and \`t\`, return \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise. An anagram uses exactly the same characters in the same quantities, in any order. The strings contain only lowercase English letters.

**Example 1:**
\`\`\`
Input:  s = "anagram", t = "nagaram"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input:  s = "rat", t = "car"
Output: false
\`\`\`

**Constraints:**
- 1 <= len(s), len(t) <= 5 × 10^4
- s and t consist of lowercase English letters only`,
    code: `package main

// IsAnagram reports whether t is an anagram of s.
func IsAnagram(s, t string) bool {
	// TODO: count character frequencies; both strings must produce the same counts
	return false
}
`,
    testCode: `package main

import "testing"

func TestIsAnagram(t *testing.T) {
	tests := []struct {
		s, v string
		want bool
	}{
		{"anagram", "nagaram", true},
		{"rat", "car", false},
		{"", "", true},
		{"a", "a", true},
		{"a", "b", false},
		{"ab", "ba", true},
		{"aacc", "ccac", false},
		{"listen", "silent", true},
		{"hello", "world", false},
	}
	for _, tt := range tests {
		if got := IsAnagram(tt.s, tt.v); got != tt.want {
			t.Errorf("IsAnagram(%q, %q) = %v, want %v", tt.s, tt.v, got, tt.want)
		}
	}
}
`,
    solution: `package main

// IsAnagram reports whether t is an anagram of s.
func IsAnagram(s, t string) bool {
	if len(s) != len(t) {
		return false
	}
	var count [26]int
	for i := 0; i < len(s); i++ {
		count[s[i]-'a']++
		count[t[i]-'a']--
	}
	for _, v := range count {
		if v != 0 {
			return false
		}
	}
	return true
}
`,
    hints: [
      'If the lengths differ, the answer is immediately false — no need to count.',
      'Use a [26]int array indexed by character (s[i] - \'a\'). Increment for each char in s and decrement for each char in t in one pass.',
      'After the loop, every element of the array must be zero. A non-zero entry means one string has a character the other does not.',
    ],
  },

  // ─── 4. First Unique Character ───────────────────────────────────────────
  {
    id: 'lc_387_first_unique_character',
    title: 'First Unique Character in a String',
    difficulty: 'easy',
    tags: ['Strings', 'Hash Map'],
    description: `Given a string \`s\` of lowercase letters, return the index of the first character that appears exactly once. If no such character exists, return \`-1\`.

**Example 1:**
\`\`\`
Input:  s = "leetcode"
Output: 0   // 'l' appears once; it is the first such character
\`\`\`

**Example 2:**
\`\`\`
Input:  s = "loveleetcode"
Output: 2   // 'v' at index 2 is the first character that appears only once
\`\`\`

**Constraints:**
- 1 <= len(s) <= 10^5
- s consists of lowercase English letters only`,
    code: `package main

// FirstUniqChar returns the index of the first character in s that appears
// exactly once, or -1 if no such character exists.
func FirstUniqChar(s string) int {
	// TODO: count all character frequencies, then scan s to find the first with count 1
	return -1
}
`,
    testCode: `package main

import "testing"

func TestFirstUniqChar(t *testing.T) {
	tests := []struct {
		s    string
		want int
	}{
		{"leetcode", 0},
		{"loveleetcode", 2},
		{"aabb", -1},
		{"z", 0},
		{"aab", 2},
		{"aadadaad", -1},
		{"abcdef", 0},
		{"aabbccd", 6},
	}
	for _, tt := range tests {
		if got := FirstUniqChar(tt.s); got != tt.want {
			t.Errorf("FirstUniqChar(%q) = %d, want %d", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// FirstUniqChar returns the index of the first character in s that appears
// exactly once, or -1 if no such character exists.
func FirstUniqChar(s string) int {
	var count [26]int
	for _, c := range s {
		count[c-'a']++
	}
	for i, c := range s {
		if count[c-'a'] == 1 {
			return i
		}
	}
	return -1
}
`,
    hints: [
      'Same frequency-counting approach as Valid Anagram: build a [26]int count array in one pass over s.',
      'In a second pass, return the index of the first character whose count is exactly 1.',
      'If the second pass finishes without finding such a character, return -1. The two-pass approach is O(n) and O(1) extra space.',
    ],
  },

  // ─── 5. Ransom Note ──────────────────────────────────────────────────────
  {
    id: 'lc_383_ransom_note',
    title: 'Ransom Note',
    difficulty: 'easy',
    tags: ['Strings', 'Hash Map'],
    description: `Given two strings \`ransomNote\` and \`magazine\`, return \`true\` if \`ransomNote\` can be constructed using letters from \`magazine\`. Each letter in \`magazine\` may be used only once. Both strings contain only lowercase English letters.

**Example 1:**
\`\`\`
Input:  ransomNote = "aa", magazine = "aab"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input:  ransomNote = "aa", magazine = "ab"
Output: false   // only one 'a' available
\`\`\`

**Constraints:**
- 1 <= len(ransomNote), len(magazine) <= 10^5`,
    code: `package main

// CanConstruct reports whether ransomNote can be built from the letters of magazine.
func CanConstruct(ransomNote, magazine string) bool {
	// TODO: count available letters in magazine; check that ransomNote does not exceed any count
	return false
}
`,
    testCode: `package main

import "testing"

func TestCanConstruct(t *testing.T) {
	tests := []struct {
		note, mag string
		want      bool
	}{
		{"a", "b", false},
		{"aa", "ab", false},
		{"aa", "aab", true},
		{"", "anything", true},
		{"abc", "cba", true},
		{"aab", "aabb", true},
		{"cat", "cata", true},
		{"xyz", "xxy", false},
	}
	for _, tt := range tests {
		if got := CanConstruct(tt.note, tt.mag); got != tt.want {
			t.Errorf("CanConstruct(%q, %q) = %v, want %v", tt.note, tt.mag, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CanConstruct reports whether ransomNote can be built from the letters of magazine.
func CanConstruct(ransomNote, magazine string) bool {
	var have [26]int
	for _, c := range magazine {
		have[c-'a']++
	}
	for _, c := range ransomNote {
		have[c-'a']--
		if have[c-'a'] < 0 {
			return false // ran out of this letter
		}
	}
	return true
}
`,
    hints: [
      'Count the frequency of each letter in magazine — that is your supply. Same counting technique as Valid Anagram.',
      'Walk ransomNote and decrement the supply for each letter needed. If a count goes below zero, the magazine cannot supply enough of that letter.',
      'Return false the moment a count drops below zero; return true if you get through all of ransomNote.',
    ],
  },

  // ─── 6. Majority Element ─────────────────────────────────────────────────
  {
    id: 'lc_169_majority_element',
    title: 'Majority Element',
    difficulty: 'easy',
    tags: ['Array', 'Hash Map'],
    description: `Given a slice \`nums\` of length \`n\`, return the element that appears more than \`n/2\` times. Such an element is guaranteed to exist.

**Example 1:**
\`\`\`
Input:  nums = [3, 2, 3]
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [2, 2, 1, 1, 1, 2, 2]
Output: 2
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 5 × 10^4
- The majority element always exists`,
    code: `package main

// MajorityElement returns the element that appears more than len(nums)/2 times.
func MajorityElement(nums []int) int {
	// TODO: count frequencies; return as soon as a count exceeds len(nums)/2
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMajorityElement(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{3, 2, 3}, 3},
		{[]int{2, 2, 1, 1, 1, 2, 2}, 2},
		{[]int{1}, 1},
		{[]int{1, 1}, 1},
		{[]int{3, 3, 4, 3, 2, 2, 3, 3, 4}, 3},
		{[]int{6, 5, 5}, 5},
		{[]int{-1, -1, -1, 2, 2}, -1},
	}
	for _, tt := range tests {
		if got := MajorityElement(tt.nums); got != tt.want {
			t.Errorf("MajorityElement(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MajorityElement returns the element that appears more than len(nums)/2 times.
func MajorityElement(nums []int) int {
	count := make(map[int]int)
	threshold := len(nums) / 2
	for _, n := range nums {
		count[n]++
		if count[n] > threshold {
			return n
		}
	}
	return -1 // unreachable: problem guarantees a majority element exists
}
`,
    hints: [
      'Count frequencies with a map[int]int — same approach as Valid Anagram but on integers.',
      'The majority element appears more than len(nums)/2 times. Keep a threshold variable so you do not recompute it inside the loop.',
      'As soon as a count exceeds the threshold, return that element immediately — no need to finish the loop.',
    ],
  },

  // ─── 7. Isomorphic Strings ───────────────────────────────────────────────
  {
    id: 'lc_205_isomorphic_strings',
    title: 'Isomorphic Strings',
    difficulty: 'easy',
    tags: ['Strings', 'Hash Map'],
    description: `Two strings \`s\` and \`t\` are isomorphic if each character in \`s\` can be replaced with one fixed character to produce \`t\`, and vice versa. No two different characters in \`s\` may map to the same character in \`t\`. Both strings have the same length.

**Example 1:**
\`\`\`
Input:  s = "egg", t = "add"
Output: true   // e → a, g → d
\`\`\`

**Example 2:**
\`\`\`
Input:  s = "foo", t = "bar"
Output: false   // o maps to both 'a' and 'r'
\`\`\`

**Constraints:**
- 1 <= len(s) == len(t) <= 5 × 10^4
- s and t consist of ASCII printable characters`,
    code: `package main

// IsIsomorphic reports whether s and t are isomorphic.
func IsIsomorphic(s, t string) bool {
	// TODO: maintain two maps — one for each direction of the character mapping
	return false
}
`,
    testCode: `package main

import "testing"

func TestIsIsomorphic(t *testing.T) {
	tests := []struct {
		s, v string
		want bool
	}{
		{"egg", "add", true},
		{"foo", "bar", false},
		{"paper", "title", true},
		{"", "", true},
		{"a", "a", true},
		{"ab", "aa", false},
		{"aa", "ab", false},
		{"badc", "baba", false},
	}
	for _, tt := range tests {
		if got := IsIsomorphic(tt.s, tt.v); got != tt.want {
			t.Errorf("IsIsomorphic(%q, %q) = %v, want %v", tt.s, tt.v, got, tt.want)
		}
	}
}
`,
    solution: `package main

// IsIsomorphic reports whether s and t are isomorphic.
func IsIsomorphic(s, t string) bool {
	sToT := make(map[byte]byte)
	tToS := make(map[byte]byte)
	for i := 0; i < len(s); i++ {
		sc, tc := s[i], t[i]
		if mapped, ok := sToT[sc]; ok {
			if mapped != tc {
				return false // s char already mapped to a different t char
			}
		} else {
			if _, used := tToS[tc]; used {
				return false // t char already claimed by a different s char
			}
			sToT[sc] = tc
			tToS[tc] = sc
		}
	}
	return true
}
`,
    hints: [
      'You need to enforce a one-to-one mapping in both directions. This calls for two maps: sToT (s char → t char) and tToS (t char → s char). Same idea as Two Sum — a lookup tells you what was established earlier.',
      'For each position i, check whether sToT[s[i]] is already set. If it is and does not equal t[i], return false.',
      'Also check tToS[t[i]]: if t[i] is already claimed by a different s character, return false. Only when neither check fails do you establish the new mapping in both maps.',
    ],
  },

  // ─── 8. Word Pattern ─────────────────────────────────────────────────────
  {
    id: 'lc_290_word_pattern',
    title: 'Word Pattern',
    difficulty: 'easy',
    tags: ['Strings', 'Hash Map'],
    description: `Given a \`pattern\` string and a string \`s\`, return \`true\` if \`s\` follows the same pattern. Here "follow" means there is a bijection between each letter in \`pattern\` and each word in \`s\` (separated by single spaces).

**Example 1:**
\`\`\`
Input:  pattern = "abba", s = "dog cat cat dog"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input:  pattern = "abba", s = "dog cat cat fish"
Output: false
\`\`\`

**Constraints:**
- 1 <= len(pattern) <= 300
- pattern contains only lowercase English letters
- s contains only lowercase English letters separated by single spaces`,
    code: `package main

// WordPattern reports whether s follows the given pattern.
func WordPattern(pattern string, s string) bool {
	// TODO: split s into words, then apply the same two-map bijection check as Isomorphic Strings
	return false
}
`,
    testCode: `package main

import "testing"

func TestWordPattern(t *testing.T) {
	tests := []struct {
		pattern, s string
		want       bool
	}{
		{"abba", "dog cat cat dog", true},
		{"abba", "dog cat cat fish", false},
		{"aaaa", "dog cat cat dog", false},
		{"abba", "dog dog dog dog", false},
		{"a", "dog", true},
		{"ab", "aa", false},
		{"ab", "dog cat", true},
		{"aaa", "aa", false},
	}
	for _, tt := range tests {
		if got := WordPattern(tt.pattern, tt.s); got != tt.want {
			t.Errorf("WordPattern(%q, %q) = %v, want %v", tt.pattern, tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "strings"

// WordPattern reports whether s follows the given pattern.
func WordPattern(pattern string, s string) bool {
	words := strings.Fields(s)
	if len(words) != len(pattern) {
		return false
	}
	pToW := make(map[byte]string)
	wToP := make(map[string]byte)
	for i := 0; i < len(pattern); i++ {
		p, w := pattern[i], words[i]
		if mapped, ok := pToW[p]; ok {
			if mapped != w {
				return false
			}
		} else {
			if _, used := wToP[w]; used {
				return false
			}
			pToW[p] = w
			wToP[w] = p
		}
	}
	return true
}
`,
    hints: [
      'Start with strings.Fields(s) to split s into words. If len(words) != len(pattern), return false immediately.',
      'The bijection logic is identical to Isomorphic Strings — just replace "byte from t" with "word from s". Use map[byte]string and map[string]byte.',
      'At each position i, check pToW[pattern[i]] and wToP[words[i]] the same way: if either mapping conflicts with what was established earlier, return false.',
    ],
  },

  // ─── 9. Group Anagrams ───────────────────────────────────────────────────
  {
    id: 'lc_049_group_anagrams',
    title: 'Group Anagrams',
    difficulty: 'medium',
    tags: ['Strings', 'Hash Map'],
    description: `Given a slice of strings \`strs\`, group the anagrams together and return all groups. The order of the groups and the order within each group do not matter.

**Example 1:**
\`\`\`
Input:  strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["eat","tea","ate"], ["tan","nat"], ["bat"]]
\`\`\`

**Example 2:**
\`\`\`
Input:  strs = ["a"]
Output: [["a"]]
\`\`\`

**Constraints:**
- 1 <= len(strs) <= 10^4
- 0 <= len(strs[i]) <= 100
- strs[i] consists of lowercase English letters`,
    code: `package main

// GroupAnagrams groups the strings in strs so that each group contains
// exactly the anagrams of one another.
func GroupAnagrams(strs []string) [][]string {
	// TODO: derive a canonical key from each string (e.g. sort its bytes) and use it as a map key
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"strings"
	"testing"
)

func normalizeGroups(groups [][]string) []string {
	result := make([]string, len(groups))
	for i, g := range groups {
		sorted := slices.Clone(g)
		slices.Sort(sorted)
		result[i] = strings.Join(sorted, "|")
	}
	slices.Sort(result)
	return result
}

func TestGroupAnagrams(t *testing.T) {
	tests := []struct {
		strs []string
		want [][]string
	}{
		{
			[]string{"eat", "tea", "tan", "ate", "nat", "bat"},
			[][]string{{"ate", "eat", "tea"}, {"nat", "tan"}, {"bat"}},
		},
		{[]string{"a"}, [][]string{{"a"}}},
		{[]string{""}, [][]string{{""}}},
		{[]string{"", ""}, [][]string{{"", ""}}},
		{[]string{"ab", "ba", "abc", "cab", "bac"}, [][]string{{"ab", "ba"}, {"abc", "bac", "cab"}}},
		{[]string{"z"}, [][]string{{"z"}}},
	}
	for _, tt := range tests {
		got := GroupAnagrams(tt.strs)
		if !slices.Equal(normalizeGroups(got), normalizeGroups(tt.want)) {
			t.Errorf("GroupAnagrams(%v) = %v, want %v", tt.strs, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "slices"

// GroupAnagrams groups the strings in strs so that each group contains
// exactly the anagrams of one another.
func GroupAnagrams(strs []string) [][]string {
	groups := make(map[string][]string)
	for _, s := range strs {
		key := sortedBytes(s)
		groups[key] = append(groups[key], s)
	}
	result := make([][]string, 0, len(groups))
	for _, g := range groups {
		result = append(result, g)
	}
	return result
}

// sortedBytes returns a string whose bytes are s's bytes sorted in order.
// Two strings are anagrams iff they produce the same key.
func sortedBytes(s string) string {
	b := []byte(s)
	slices.Sort(b)
	return string(b)
}
`,
    hints: [
      'Anagrams contain exactly the same characters. If you sort the bytes of two anagram strings, the sorted results are identical — that sorted string is the canonical key.',
      'Build a map[string][]string. For each string in strs, compute its sorted-bytes key and append the original string to groups[key].',
      'After processing all strings, collect the map\'s values into the result slice. The test normalises order, so any arrangement is accepted.',
    ],
  },

  // ─── 10. Longest Consecutive Sequence ───────────────────────────────────
  {
    id: 'lc_128_longest_consecutive_sequence',
    title: 'Longest Consecutive Sequence',
    difficulty: 'medium',
    tags: ['Array', 'Hash Map'],
    description: `Given an unsorted integer slice \`nums\`, return the length of the longest sequence of consecutive integers (e.g. 1, 2, 3, 4). The algorithm must run in O(n) time.

**Example 1:**
\`\`\`
Input:  nums = [100, 4, 200, 1, 3, 2]
Output: 4   // the sequence 1, 2, 3, 4
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]
Output: 9   // the sequence 0, 1, 2, 3, 4, 5, 6, 7, 8
\`\`\`

**Constraints:**
- 0 <= len(nums) <= 10^5
- -10^9 <= nums[i] <= 10^9`,
    code: `package main

// LongestConsecutive returns the length of the longest consecutive integer sequence in nums.
func LongestConsecutive(nums []int) int {
	// TODO: load all numbers into a set; for each sequence start (n-1 not in set), count the streak
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLongestConsecutive(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{100, 4, 200, 1, 3, 2}, 4},
		{[]int{0, 3, 7, 2, 5, 8, 4, 6, 0, 1}, 9},
		{[]int{}, 0},
		{[]int{1}, 1},
		{[]int{1, 2, 3, 4, 5}, 5},
		{[]int{1, 3, 5, 7}, 1},
		{[]int{-3, -2, -1, 0, 1}, 5},
		{[]int{9, 1, 4, 7, 3, -1, 0, 5, 8, -1, 6}, 7},
	}
	for _, tt := range tests {
		if got := LongestConsecutive(tt.nums); got != tt.want {
			t.Errorf("LongestConsecutive(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LongestConsecutive returns the length of the longest consecutive integer sequence in nums.
func LongestConsecutive(nums []int) int {
	set := make(map[int]bool)
	for _, n := range nums {
		set[n] = true
	}
	best := 0
	for n := range set {
		if set[n-1] {
			continue // n is not the start of a sequence
		}
		length := 1
		for set[n+length] {
			length++
		}
		if length > best {
			best = length
		}
	}
	return best
}
`,
    hints: [
      'Load all numbers into a map[int]bool (a set). This lets you check "is n+1 in nums?" in O(1). Same membership check as Contains Duplicate.',
      'Only start counting a sequence from n if n-1 is NOT in the set — that means n is the first element of the sequence. This avoids re-counting the same sequence from every member.',
      'From each sequence start, increment a counter while (n + counter) is in the set. Track the global maximum.',
    ],
  },

  // ─── 11. Top K Frequent Elements ────────────────────────────────────────
  {
    id: 'lc_347_top_k_frequent_elements',
    title: 'Top K Frequent Elements',
    difficulty: 'medium',
    tags: ['Array', 'Hash Map'],
    description: `Given an integer slice \`nums\` and an integer \`k\`, return the \`k\` most frequent elements. The result may be in any order.

**Example 1:**
\`\`\`
Input:  nums = [1, 1, 1, 2, 2, 3], k = 2
Output: [1, 2]
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [1], k = 1
Output: [1]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^5
- k is in the range [1, number of unique elements]
- The answer is unique (no ties at position k in the test cases)`,
    code: `package main

// TopKFrequent returns the k most frequently occurring elements in nums.
func TopKFrequent(nums []int, k int) []int {
	// TODO: count frequencies, then use bucket sort (a slice indexed by count) to find top-k in O(n)
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestTopKFrequent(t *testing.T) {
	tests := []struct {
		nums []int
		k    int
		want []int
	}{
		{[]int{1, 1, 1, 2, 2, 3}, 2, []int{1, 2}},
		{[]int{1}, 1, []int{1}},
		{[]int{4, 4, 4, 2, 2, 1}, 1, []int{4}},
		{[]int{1, 2, 1, 3, 2, 1}, 2, []int{1, 2}},
		{[]int{5, 5, 4, 4, 4, 3, 3, 3, 3, 2}, 1, []int{3}},
		{[]int{1, 2, 3}, 3, []int{1, 2, 3}},
	}
	for _, tt := range tests {
		got := TopKFrequent(tt.nums, tt.k)
		slices.Sort(got)
		want := slices.Clone(tt.want)
		slices.Sort(want)
		if !slices.Equal(got, want) {
			t.Errorf("TopKFrequent(%v, %d) = %v, want %v", tt.nums, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

// TopKFrequent returns the k most frequently occurring elements in nums.
func TopKFrequent(nums []int, k int) []int {
	// Step 1: count frequencies.
	count := make(map[int]int)
	for _, n := range nums {
		count[n]++
	}
	// Step 2: bucket sort — buckets[i] holds all numbers with frequency i.
	// Maximum possible frequency is len(nums).
	buckets := make([][]int, len(nums)+1)
	for n, c := range count {
		buckets[c] = append(buckets[c], n)
	}
	// Step 3: collect from the highest-frequency bucket downward.
	result := make([]int, 0, k)
	for i := len(buckets) - 1; i >= 0 && len(result) < k; i-- {
		result = append(result, buckets[i]...)
	}
	return result[:k]
}
`,
    hints: [
      'Count all frequencies with a map[int]int — same as Majority Element. The goal is to find the k entries with the highest counts.',
      'Instead of sorting the map (O(n log n)), use bucket sort: allocate a slice of length len(nums)+1, and place each number into the bucket at index equal to its frequency.',
      'Walk the buckets from the end (highest frequency) down, collecting numbers until you have k. This whole approach is O(n).',
    ],
  },

  // ─── 12. Running Sum ─────────────────────────────────────────────────────
  {
    id: 'hm_01_running_sum',
    title: 'Running Sum of a 1D Array',
    difficulty: 'easy',
    tags: ['Array', 'Hash Map'],
    description: `Given a slice \`nums\`, return a new slice \`result\` where \`result[i]\` is the sum of \`nums[0]\` through \`nums[i]\` inclusive.

**Example 1:**
\`\`\`
Input:  nums = [1, 2, 3, 4]
Output: [1, 3, 6, 10]
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [3, 1, 4, 1, 5]
Output: [3, 4, 8, 9, 14]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^4
- -10^4 <= nums[i] <= 10^4`,
    code: `package main

// RunningSum returns a slice where each element is the cumulative sum of nums up to that index.
func RunningSum(nums []int) []int {
	// TODO: keep a running total; store it at each position in the output slice
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestRunningSum(t *testing.T) {
	tests := []struct {
		nums []int
		want []int
	}{
		{[]int{1, 2, 3, 4}, []int{1, 3, 6, 10}},
		{[]int{1, 1, 1, 1, 1}, []int{1, 2, 3, 4, 5}},
		{[]int{3, 1, 4, 1, 5}, []int{3, 4, 8, 9, 14}},
		{[]int{1}, []int{1}},
		{[]int{-1, 2, -3, 4}, []int{-1, 1, -2, 2}},
		{[]int{0, 0, 0}, []int{0, 0, 0}},
		{[]int{5, -5, 5, -5}, []int{5, 0, 5, 0}},
	}
	for _, tt := range tests {
		got := RunningSum(slices.Clone(tt.nums))
		if !slices.Equal(got, tt.want) {
			t.Errorf("RunningSum(%v) = %v, want %v", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// RunningSum returns a slice where each element is the cumulative sum of nums up to that index.
func RunningSum(nums []int) []int {
	out := make([]int, len(nums))
	sum := 0
	for i, n := range nums {
		sum += n
		out[i] = sum
	}
	return out
}
`,
    hints: [
      'Maintain a single accumulator variable sum. Start it at 0.',
      'At each index i, add nums[i] to sum and write the result into out[i].',
      'The output at index i equals sum(nums[0..i]). This is called a prefix sum array and you will use it in the next few problems.',
    ],
  },

  // ─── 13. Range Sum Query ─────────────────────────────────────────────────
  {
    id: 'hm_02_range_sum_query',
    title: 'Range Sum Query',
    difficulty: 'easy',
    tags: ['Array', 'Hash Map'],
    description: `Given an integer slice \`nums\` and a list of queries, where each query is a pair \`[left, right]\`, return a slice of answers where each answer is the sum of \`nums[left]\` through \`nums[right]\` inclusive. Build a prefix sum table once, then answer every query in O(1).

**Example 1:**
\`\`\`
Input:  nums = [1, 2, 3, 4, 5], queries = [[0,2],[1,3],[0,4]]
Output: [6, 9, 15]
Explanation: 1+2+3=6, 2+3+4=9, 1+2+3+4+5=15
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [-1, 2, -3], queries = [[0,2],[0,1],[1,2]]
Output: [-2, 1, -1]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^4
- 0 <= left <= right < len(nums)
- Each query answer fits in an int`,
    code: `package main

// RangeSumQuery builds a prefix sum table from nums and uses it to answer
// each [left, right] query in O(1). Returns the sums in query order.
func RangeSumQuery(nums []int, queries [][2]int) []int {
	// TODO: build prefix[i+1] = prefix[i] + nums[i]; then each answer is prefix[right+1] - prefix[left]
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestRangeSumQuery(t *testing.T) {
	tests := []struct {
		nums    []int
		queries [][2]int
		want    []int
	}{
		{
			[]int{1, 2, 3, 4, 5},
			[][2]int{{0, 2}, {1, 3}, {0, 4}},
			[]int{6, 9, 15},
		},
		{
			[]int{-1, 2, -3},
			[][2]int{{0, 2}, {0, 1}, {1, 2}},
			[]int{-2, 1, -1},
		},
		{
			[]int{5},
			[][2]int{{0, 0}},
			[]int{5},
		},
		{
			[]int{1, 2, 3, 4, 5},
			[][2]int{{2, 2}, {0, 0}, {4, 4}},
			[]int{3, 1, 5},
		},
		{
			[]int{10, -10, 10, -10},
			[][2]int{{0, 3}, {0, 1}, {1, 2}},
			[]int{0, 0, 0},
		},
	}
	for _, tt := range tests {
		got := RangeSumQuery(slices.Clone(tt.nums), tt.queries)
		if !slices.Equal(got, tt.want) {
			t.Errorf("RangeSumQuery(%v, %v) = %v, want %v", tt.nums, tt.queries, got, tt.want)
		}
	}
}
`,
    solution: `package main

// RangeSumQuery builds a prefix sum table from nums and uses it to answer
// each [left, right] query in O(1). Returns the sums in query order.
func RangeSumQuery(nums []int, queries [][2]int) []int {
	// prefix[i] = sum of nums[0..i-1]; prefix[0] = 0
	prefix := make([]int, len(nums)+1)
	for i, n := range nums {
		prefix[i+1] = prefix[i] + n
	}
	out := make([]int, len(queries))
	for i, q := range queries {
		// sum of nums[left..right] = prefix[right+1] - prefix[left]
		out[i] = prefix[q[1]+1] - prefix[q[0]]
	}
	return out
}
`,
    hints: [
      'Build a prefix array of length len(nums)+1. Set prefix[0] = 0, and prefix[i+1] = prefix[i] + nums[i]. This extends Running Sum by one sentinel element at the front.',
      'The sum of nums[left..right] equals prefix[right+1] - prefix[left]. Think of it as: total up to right+1, minus total up to left.',
      'Build the prefix array once (O(n)), then answer each query in O(1) with that subtraction. This scales to millions of queries on the same nums.',
    ],
  },

  // ─── 14. Subarray Sum Equals K ───────────────────────────────────────────
  {
    id: 'lc_560_subarray_sum_equals_k',
    title: 'Subarray Sum Equals K',
    difficulty: 'medium',
    tags: ['Array', 'Hash Map'],
    description: `Given an integer slice \`nums\` and an integer \`k\`, return the total number of contiguous subarrays whose elements sum to \`k\`. The array may contain negative numbers.

**Example 1:**
\`\`\`
Input:  nums = [1, 1, 1], k = 2
Output: 2   // [1,1] at positions 0-1 and [1,1] at positions 1-2
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [1, 2, 3], k = 3
Output: 2   // [1,2] and [3]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 2 × 10^4
- -1000 <= nums[i] <= 1000
- -10^7 <= k <= 10^7`,
    code: `package main

// SubarraySum counts the number of contiguous subarrays that sum to k.
func SubarraySum(nums []int, k int) int {
	// TODO: maintain a running prefix sum; use a map to count how many earlier prefixes equal (prefix - k)
	return 0
}
`,
    testCode: `package main

import "testing"

func TestSubarraySum(t *testing.T) {
	tests := []struct {
		nums []int
		k    int
		want int
	}{
		{[]int{1, 1, 1}, 2, 2},
		{[]int{1, 2, 3}, 3, 2},
		{[]int{1}, 1, 1},
		{[]int{1, 2, 1, 2, 1}, 3, 4},
		{[]int{-1, -1, 1}, 0, 1},
		{[]int{3, 4, 7, 2, -3, 1, 4, 2}, 7, 4},
		{[]int{1, -1, 1, -1, 1}, 0, 6},
	}
	for _, tt := range tests {
		if got := SubarraySum(tt.nums, tt.k); got != tt.want {
			t.Errorf("SubarraySum(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

// SubarraySum counts the number of contiguous subarrays that sum to k.
func SubarraySum(nums []int, k int) int {
	// count[s] = how many times prefix sum s has been seen so far.
	// Initialise with count[0] = 1 to handle subarrays that start at index 0.
	count := map[int]int{0: 1}
	prefix, result := 0, 0
	for _, n := range nums {
		prefix += n
		// If (prefix - k) was seen before, those earlier positions start
		// subarrays that end here and sum to k.
		result += count[prefix-k]
		count[prefix]++
	}
	return result
}
`,
    hints: [
      'sum(nums[i..j]) = prefix[j+1] - prefix[i]. You need prefix[j+1] - prefix[i] == k, i.e. prefix[i] == prefix[j+1] - k. This is the same complement lookup as Two Sum — just on running totals.',
      'Maintain a map count[s] = how many times prefix sum s has occurred. Start with count[0] = 1 (the empty prefix before the array).',
      'For each new prefix, add count[prefix - k] to the result, then increment count[prefix]. The order matters: add to result before updating the map so you do not count a subarray that starts and ends at the same position.',
    ],
  },

  // ─── 15. Contiguous Array ────────────────────────────────────────────────
  {
    id: 'lc_525_contiguous_array',
    title: 'Contiguous Array',
    difficulty: 'medium',
    tags: ['Array', 'Hash Map'],
    description: `Given a binary slice \`nums\` (containing only 0s and 1s), return the length of the longest contiguous subarray that has an equal number of 0s and 1s.

**Example 1:**
\`\`\`
Input:  nums = [0, 1]
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [0, 0, 1, 1, 0]
Output: 4   // [0,0,1,1] or [0,1,1,0]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 5 × 10^4
- nums[i] is 0 or 1`,
    code: `package main

// FindMaxLength returns the length of the longest subarray with equal 0s and 1s.
func FindMaxLength(nums []int) int {
	// TODO: map 0 -> -1 and 1 -> +1; then find the longest subarray with prefix sum 0
	return 0
}
`,
    testCode: `package main

import "testing"

func TestFindMaxLength(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{0, 1}, 2},
		{[]int{0, 1, 0}, 2},
		{[]int{0, 0, 1, 1, 0}, 4},
		{[]int{0, 1, 0, 1}, 4},
		{[]int{1}, 0},
		{[]int{0, 0}, 0},
		{[]int{0, 1, 1, 0, 1, 1, 1, 0}, 4},
		{[]int{0, 0, 0, 1, 1, 1}, 6},
	}
	for _, tt := range tests {
		if got := FindMaxLength(tt.nums); got != tt.want {
			t.Errorf("FindMaxLength(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// FindMaxLength returns the length of the longest subarray with equal 0s and 1s.
func FindMaxLength(nums []int) int {
	// Map 0 → -1 so equal 0s and 1s means prefix sum returns to 0.
	// firstSeen[s] = earliest index where prefix sum s was seen.
	firstSeen := map[int]int{0: -1}
	prefix, best := 0, 0
	for i, n := range nums {
		if n == 0 {
			prefix--
		} else {
			prefix++
		}
		if j, ok := firstSeen[prefix]; ok {
			// subarray nums[j+1..i] has equal 0s and 1s
			if i-j > best {
				best = i - j
			}
		} else {
			firstSeen[prefix] = i
		}
	}
	return best
}
`,
    hints: [
      'Replace each 0 with -1. Now "equal 0s and 1s" means the subarray sum is 0, which means the prefix sum at the right end equals the prefix sum just before the left end.',
      'Store the first time each prefix sum value is seen in a map (firstSeen). Start with firstSeen[0] = -1 (the virtual index before the array).',
      'At index i, if prefix is already in firstSeen, the subarray from firstSeen[prefix]+1 to i has sum 0. Update best if i - firstSeen[prefix] is larger. Same idea as Subarray Sum Equals K with k = 0.',
    ],
  },

  // ─── 16. Subarray Sums Divisible by K ───────────────────────────────────
  {
    id: 'lc_974_subarray_sums_divisible_by_k',
    title: 'Subarray Sums Divisible by K',
    difficulty: 'medium',
    tags: ['Array', 'Hash Map'],
    description: `Given an integer slice \`nums\` and a positive integer \`k\`, return the number of contiguous subarrays whose sum is divisible by \`k\`.

**Example 1:**
\`\`\`
Input:  nums = [4, 5, 0, -2, -3, 1], k = 5
Output: 7
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [1, 2, 3, 4, 5], k = 5
Output: 4
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 3 × 10^4
- -10^4 <= nums[i] <= 10^4
- 2 <= k <= 10^4`,
    code: `package main

// SubarraysDivByK counts contiguous subarrays whose sum is divisible by k.
func SubarraysDivByK(nums []int, k int) int {
	// TODO: count how many prefix sums share the same remainder mod k; any two such prefixes bound a valid subarray
	return 0
}
`,
    testCode: `package main

import "testing"

func TestSubarraysDivByK(t *testing.T) {
	tests := []struct {
		nums []int
		k    int
		want int
	}{
		{[]int{4, 5, 0, -2, -3, 1}, 5, 7},
		{[]int{5}, 9, 0},
		{[]int{1, 2, 3, 4, 5}, 5, 4},
		{[]int{-1, 2, 9}, 2, 2},
		{[]int{0}, 1, 1},
		{[]int{5, 2, 3}, 5, 3},
	}
	for _, tt := range tests {
		if got := SubarraysDivByK(tt.nums, tt.k); got != tt.want {
			t.Errorf("SubarraysDivByK(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

// SubarraysDivByK counts contiguous subarrays whose sum is divisible by k.
func SubarraysDivByK(nums []int, k int) int {
	// count[r] = how many prefix sums have remainder r when divided by k.
	count := map[int]int{0: 1}
	prefix, result := 0, 0
	for _, n := range nums {
		prefix += n
		// Go's % can produce negative remainders; normalise to [0, k-1].
		rem := ((prefix % k) + k) % k
		result += count[rem]
		count[rem]++
	}
	return result
}
`,
    hints: [
      'If two prefix sums have the same remainder mod k, the subarray between them has a sum divisible by k. Count how many prefix sums share each remainder — same counting map as Subarray Sum Equals K.',
      'Maintain a map count[remainder] initialised to {0: 1}. For each new prefix sum, compute rem = ((prefix % k) + k) % k (the + k handles negative remainders in Go).',
      'Add count[rem] to result, then increment count[rem]. Each previously seen prefix with the same remainder pairs with the current position to form a valid subarray.',
    ],
  },

  // ─── 17. Insert Delete GetRandom O(1) ───────────────────────────────────
  {
    id: 'lc_380_insert_delete_getrandom_o1',
    title: 'Insert Delete GetRandom O(1)',
    difficulty: 'medium',
    tags: ['Array', 'Hash Map'],
    description: `Design a data structure that supports three operations, each in O(1) average time:

- **Insert(val)** — adds \`val\` to the set if not already present. Returns \`true\` if the set changed.
- **Remove(val)** — removes \`val\` from the set if present. Returns \`true\` if the set changed.
- **GetRandom()** — returns a random element from the set, with every element equally likely.

**Example:**
\`\`\`
rs := NewRandomizedSet()
rs.Insert(1)   // returns true
rs.Remove(2)   // returns false (2 is not in the set)
rs.Insert(2)   // returns true
rs.GetRandom() // returns 1 or 2 with equal probability
rs.Remove(1)   // returns true
rs.GetRandom() // returns 2
\`\`\`

**Constraints:**
- -2^31 <= val <= 2^31 - 1
- At most 2 × 10^5 operations
- GetRandom is called only when at least one element is in the set`,
    code: `package main

// RandomizedSet stores integers and supports O(1) insert, remove, and random pick.
type RandomizedSet struct {
	// TODO: a slice to pick from at random, and a map to find elements in O(1)
}

// NewRandomizedSet creates an empty RandomizedSet.
func NewRandomizedSet() *RandomizedSet {
	return &RandomizedSet{}
}

// Insert adds val to the set if not already present. Returns true if the set changed.
func (s *RandomizedSet) Insert(val int) bool {
	// TODO: check the map first; if absent, append to the slice and record the index in the map
	return false
}

// Remove deletes val from the set if present. Returns true if the set changed.
func (s *RandomizedSet) Remove(val int) bool {
	// TODO: swap val with the last element, shrink the slice, and update the map
	return false
}

// GetRandom returns any element of the set with equal probability.
func (s *RandomizedSet) GetRandom() int {
	// TODO: use rand.Intn(len(s.vals)) to pick a random index
	return 0
}
`,
    testCode: `package main

import "testing"

func TestRandomizedSet(t *testing.T) {
	rs := NewRandomizedSet()

	if !rs.Insert(1) {
		t.Error("Insert(1) first time = false, want true")
	}
	if rs.Insert(1) {
		t.Error("Insert(1) second time = true, want false (already present)")
	}
	if rs.Remove(2) {
		t.Error("Remove(2) when absent = true, want false")
	}
	if !rs.Remove(1) {
		t.Error("Remove(1) when present = false, want true")
	}
	if rs.Remove(1) {
		t.Error("Remove(1) after removal = true, want false")
	}

	// Build a set {10, 20, 30, 40, 50} and verify GetRandom stays in bounds.
	rs2 := NewRandomizedSet()
	for i := 1; i <= 5; i++ {
		rs2.Insert(i * 10)
	}
	valid := map[int]bool{10: true, 20: true, 30: true, 40: true, 50: true}
	for trial := 0; trial < 30; trial++ {
		got := rs2.GetRandom()
		if !valid[got] {
			t.Errorf("GetRandom() = %d, not in {10,20,30,40,50}", got)
		}
	}

	// Test remove-then-get: remove 30, then 50 must not appear.
	rs2.Remove(30)
	rs2.Remove(50)
	valid = map[int]bool{10: true, 20: true, 40: true}
	for trial := 0; trial < 30; trial++ {
		got := rs2.GetRandom()
		if !valid[got] {
			t.Errorf("After removes, GetRandom() = %d, not in {10,20,40}", got)
		}
	}
}
`,
    solution: `package main

import "math/rand"

// RandomizedSet stores integers and supports O(1) insert, remove, and random pick.
type RandomizedSet struct {
	vals []int
	idx  map[int]int // value -> index in vals
}

// NewRandomizedSet creates an empty RandomizedSet.
func NewRandomizedSet() *RandomizedSet {
	return &RandomizedSet{idx: make(map[int]int)}
}

// Insert adds val to the set if not already present. Returns true if the set changed.
func (s *RandomizedSet) Insert(val int) bool {
	if _, ok := s.idx[val]; ok {
		return false
	}
	s.idx[val] = len(s.vals)
	s.vals = append(s.vals, val)
	return true
}

// Remove deletes val from the set if present. Returns true if the set changed.
func (s *RandomizedSet) Remove(val int) bool {
	i, ok := s.idx[val]
	if !ok {
		return false
	}
	// Swap val with the last element so we can shrink the slice in O(1).
	last := s.vals[len(s.vals)-1]
	s.vals[i] = last
	s.vals = s.vals[:len(s.vals)-1]
	delete(s.idx, val)
	if last != val {
		// Update the moved element's index entry.
		s.idx[last] = i
	}
	return true
}

// GetRandom returns any element of the set with equal probability.
func (s *RandomizedSet) GetRandom() int {
	return s.vals[rand.Intn(len(s.vals))]
}
`,
    hints: [
      'GetRandom in O(1) requires indexing into a slice (arrays support random access; maps do not). Insert is easy with append. The challenge is Remove: deleting from the middle of a slice is O(n).',
      'Solve Remove in O(1) with the swap-with-last trick: look up the index of val in a map, overwrite that position with the last element, shrink the slice by one, and update the map for the moved element. Same map membership check as Longest Consecutive Sequence.',
      'Edge case in Remove: if val is already the last element, last == val after the swap, so do NOT update s.idx[last] — the entry was just deleted. Guard with if last != val before writing s.idx[last] = i.',
    ],
  },
]

export const HASH_MAP_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  category: 'Hash Map',
  order: 10401 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
