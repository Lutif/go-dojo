import { Problem } from '../types'

const problems: Problem[] = [
  {
    id: 'lc_521_word_distance',
    title: 'Shortest Word Distance',
    category: 'Hash Map',
    difficulty: 'easy',
    order: 521,
    description: `Given an array of strings representing words and two different words word1 and word2, return the shortest distance between these two words in the array.

The distance between two words is the number of steps between them (not including the words themselves).

**Example:**
\`\`\`
words = ["practice", "makes", "perfect", "coding", "makes"]
word1 = "coding"
word2 = "practice"
Output: 3 (distance from index 3 to index 0)
\`\`\`

**Constraints:**
- words.length >= 2
- word1 != word2
- Both words exist in the array

**Your task:** Write ShortestDistance to find the minimum distance between two words efficiently.`,
    code: `package main

func ShortestDistance(words []string, word1, word2 string) int {
	lastIdx1, lastIdx2 := -1, -1
	minDist := len(words)

	for i, word := range words {
		if word == word1 {
			lastIdx1 = i
		} else if word == word2 {
			lastIdx2 = i
		}

		// Only calculate distance if we've seen both words
		if lastIdx1 != -1 && lastIdx2 != -1 {
			dist := abs(lastIdx1 - lastIdx2)
			if dist < minDist {
				minDist = dist
			}
		}
	}

	return minDist
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
`,
    testCode: `package main

import "testing"

func TestShortestDistance(t *testing.T) {
	tests := []struct {
		name  string
		words []string
		word1 string
		word2 string
		want  int
	}{
		{
			name:  "basic",
			words: []string{"practice", "makes", "perfect", "coding", "makes"},
			word1: "coding",
			word2: "practice",
			want:  3,
		},
		{
			name:  "adjacent",
			words: []string{"a", "b", "c", "d"},
			word1: "a",
			word2: "b",
			want:  1,
		},
		{
			name:  "duplicate words",
			words: []string{"cat", "dog", "cat", "mouse", "dog"},
			word1: "cat",
			word2: "dog",
			want:  1,
		},
		{
			name:  "far apart",
			words: []string{"word1", "x", "x", "x", "x", "x", "x", "word2"},
			word1: "word1",
			word2: "word2",
			want:  7,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ShortestDistance(tt.words, tt.word1, tt.word2)
			if got != tt.want {
				t.Errorf("ShortestDistance(...) = %d, want %d", got, tt.want)
			}
		})
	}
}

func TestShortestDistanceEdgeCases(t *testing.T) {
	words := []string{"a", "b", "a", "c", "a", "d"}
	// Shortest distance between "a" and "c" is 1 (from index 2 to index 3)
	if got := ShortestDistance(words, "a", "c"); got != 1 {
		t.Errorf("got %d, want 1", got)
	}
}
`,
    solution: `package main

func ShortestDistance(words []string, word1, word2 string) int {
	lastIdx1, lastIdx2 := -1, -1
	minDist := len(words)

	for i, word := range words {
		if word == word1 {
			lastIdx1 = i
		} else if word == word2 {
			lastIdx2 = i
		}

		// Only calculate distance if we've seen both words
		if lastIdx1 != -1 && lastIdx2 != -1 {
			dist := abs(lastIdx1 - lastIdx2)
			if dist < minDist {
				minDist = dist
			}
		}
	}

	return minDist
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
`,
    hints: [
      'Track the last position where you saw each word as you iterate.',
      'Whenever you find either word, update its position and calculate the distance.',
      'The minimum distance is the smallest gap between any two occurrences.',
    ],
    acceptanceRate: 48.5,
    totalAttempts: 1240,
    tags: ['Hash Map', 'Array', 'String Matching'],
  },
  {
    id: 'lc_522_longest_duplicate_substring',
    title: 'Longest Duplicate Substring',
    category: 'Hash Map',
    difficulty: 'hard',
    order: 522,
    description: `Given a string s of length n, find the longest substring that occurs at least twice in s. Return the longest duplicate substring; if no such substring exists, return "".

**Example:**
\`\`\`
s = "banana"
Output: "ana" (occurs at indices 1 and 3)

s = "abcd"
Output: ""
\`\`\`

**Constraints:**
- n = s.length
- 2 <= n <= 3 * 10⁴
- s consists of lowercase English letters

**Your task:** Write LongestDuplicateSubstring to find the longest substring occurring at least twice. Use rolling hash for efficiency.`,
    code: `package main

func LongestDuplicateSubstring(s string) string {
	if len(s) < 2 {
		return ""
	}

	const base = 256
	const mod = 1000000007

	left, right := 1, len(s)-1
	var result string

	for left <= right {
		mid := (left + right) / 2
		dup := findDuplicate(s, mid, base, mod)
		if dup != "" {
			result = dup
			left = mid + 1
		} else {
			right = mid - 1
		}
	}

	return result
}

func findDuplicate(s string, length, base, mod int) string {
	if length > len(s) {
		return ""
	}

	hash := 0
	for i := 0; i < length; i++ {
		hash = (hash*base + int(s[i])) % mod
	}

	seen := make(map[int][]int)
	seen[hash] = append(seen[hash], 0)

	basePower := 1
	for i := 0; i < length-1; i++ {
		basePower = (basePower * base) % mod
	}

	for i := 1; i <= len(s)-length; i++ {
		hash = (hash - int(s[i-1])*basePower%mod + mod) % mod
		hash = (hash*base + int(s[i+length-1])) % mod

		if indices, ok := seen[hash]; ok {
			for _, idx := range indices {
				if s[idx:idx+length] == s[i:i+length] {
					return s[i : i+length]
				}
			}
		}
		seen[hash] = append(seen[hash], i)
	}

	return ""
}
`,
    testCode: `package main

import "testing"

func TestLongestDuplicateSubstring(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want string
	}{
		{
			name: "banana",
			s:    "banana",
			want: "ana",
		},
		{
			name: "no duplicate",
			s:    "abcd",
			want: "",
		},
		{
			name: "aa",
			s:    "aa",
			want: "a",
		},
		{
			name: "repeated chars",
			s:    "aaabbbccc",
			want: "bbb",
		},
		{
			name: "single char repeat",
			s:    "aaaaaa",
			want: "aaaa",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LongestDuplicateSubstring(tt.s)
			if got != tt.want {
				t.Errorf("LongestDuplicateSubstring(%q) = %q, want %q", tt.s, got, tt.want)
			}
		})
	}
}

func TestLongestDuplicateSubstringLarge(t *testing.T) {
	// Test performance with larger input
	s := "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz"
	got := LongestDuplicateSubstring(s)
	if len(got) == 0 {
		t.Errorf("expected non-empty result for repeated alphabet")
	}
}
`,
    solution: `package main

func LongestDuplicateSubstring(s string) string {
	if len(s) < 2 {
		return ""
	}

	const base = 256
	const mod = 1000000007

	left, right := 1, len(s)-1
	var result string

	for left <= right {
		mid := (left + right) / 2
		dup := findDuplicate(s, mid, base, mod)
		if dup != "" {
			result = dup
			left = mid + 1
		} else {
			right = mid - 1
		}
	}

	return result
}

func findDuplicate(s string, length, base, mod int) string {
	if length > len(s) {
		return ""
	}

	hash := 0
	for i := 0; i < length; i++ {
		hash = (hash*base + int(s[i])) % mod
	}

	seen := make(map[int][]int)
	seen[hash] = append(seen[hash], 0)

	basePower := 1
	for i := 0; i < length-1; i++ {
		basePower = (basePower * base) % mod
	}

	for i := 1; i <= len(s)-length; i++ {
		hash = (hash - int(s[i-1])*basePower%mod + mod) % mod
		hash = (hash*base + int(s[i+length-1])) % mod

		if indices, ok := seen[hash]; ok {
			for _, idx := range indices {
				if s[idx:idx+length] == s[i:i+length] {
					return s[i : i+length]
				}
			}
		}
		seen[hash] = append(seen[hash], i)
	}

	return ""
}
`,
    hints: [
      'Use binary search on the substring length to find the longest duplicate.',
      'For each length, use rolling hash to efficiently detect duplicate substrings.',
      'Store hash values and their positions in a map to find collisions.',
    ],
    acceptanceRate: 28.3,
    totalAttempts: 3450,
    tags: ['Hash Map', 'Rolling Hash', 'Binary Search', 'Advanced'],
  },
  {
    id: 'lc_523_intersection_of_two_arrays_ii',
    title: 'Intersection of Two Arrays II',
    category: 'Hash Map',
    difficulty: 'easy',
    order: 523,
    description: `Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result must appear as many times as it shows in both arrays, and you may return the result in any order.

**Example:**
\`\`\`
nums1 = [1,2,2,1], nums2 = [2,2]
Output: [2,2]

nums1 = [4,9,5], nums2 = [9,4,9,8,4]
Output: [4,9] or [9,4]
\`\`\`

**Follow-up:**
- What if the given array is already sorted? How would you optimize your algorithm?
- What if nums1's size is small compared to nums2's size? Which algorithm is better?

**Your task:** Write Intersect to find the intersection with frequency matching.`,
    code: `package main

func Intersect(nums1, nums2 []int) []int {
	// Use the smaller array to build the frequency map
	if len(nums1) > len(nums2) {
		return Intersect(nums2, nums1)
	}

	freq := make(map[int]int)
	for _, num := range nums1 {
		freq[num]++
	}

	result := make([]int, 0)
	for _, num := range nums2 {
		if count, ok := freq[num]; ok && count > 0 {
			result = append(result, num)
			freq[num]--
		}
	}

	return result
}
`,
    testCode: `package main

import (
	"sort"
	"testing"
)

func TestIntersect(t *testing.T) {
	tests := []struct {
		name   string
		nums1  []int
		nums2  []int
		wantLen int
	}{
		{
			name:   "basic",
			nums1:  []int{1, 2, 2, 1},
			nums2:  []int{2, 2},
			wantLen: 2,
		},
		{
			name:   "multiple common",
			nums1:  []int{4, 9, 5},
			nums2:  []int{9, 4, 9, 8, 4},
			wantLen: 2,
		},
		{
			name:   "no intersection",
			nums1:  []int{1, 2, 3},
			nums2:  []int{4, 5, 6},
			wantLen: 0,
		},
		{
			name:   "frequency matters",
			nums1:  []int{1, 1, 1},
			nums2:  []int{1, 1},
			wantLen: 2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Intersect(tt.nums1, tt.nums2)
			if len(got) != tt.wantLen {
				t.Errorf("Intersect(...) returned %d elements, want %d", len(got), tt.wantLen)
			}
			sort.Ints(got)
			for _, num := range got {
				found := false
				for i, n := range tt.nums1 {
					if n == num {
						tt.nums1 = append(tt.nums1[:i], tt.nums1[i+1:]...)
						found = true
						break
					}
				}
				if !found {
					t.Errorf("element %d in result but not in nums1", num)
				}
			}
		})
	}
}

func TestIntersectEmpty(t *testing.T) {
	got := Intersect([]int{}, []int{1, 2})
	if len(got) != 0 {
		t.Errorf("empty input should return empty result")
	}
}
`,
    solution: `package main

func Intersect(nums1, nums2 []int) []int {
	// Use the smaller array to build the frequency map
	if len(nums1) > len(nums2) {
		return Intersect(nums2, nums1)
	}

	freq := make(map[int]int)
	for _, num := range nums1 {
		freq[num]++
	}

	result := make([]int, 0)
	for _, num := range nums2 {
		if count, ok := freq[num]; ok && count > 0 {
			result = append(result, num)
			freq[num]--
		}
	}

	return result
}
`,
    hints: [
      'Use a frequency map to count occurrences of elements in the smaller array.',
      'Iterate through the larger array and collect elements present in the map.',
      'Decrement the count as you find matches to handle frequency correctly.',
    ],
    acceptanceRate: 55.8,
    totalAttempts: 2150,
    tags: ['Hash Map', 'Array', 'Two Pointers'],
  },
  {
    id: 'lc_524_design_word_dictionary',
    title: 'Design Word Dictionary (Trie-like with Hash)',
    category: 'Hash Map',
    difficulty: 'medium',
    order: 524,
    description: `Design a data structure that supports adding words and searching for words with pattern matching. A '.' in the pattern can represent any single character.

**Example:**
\`\`\`
WordDictionary wd;
wd.AddWord("bad");
wd.AddWord("dad");
wd.AddWord("mad");
wd.Search("pad"); // returns false
wd.Search("bad"); // returns true
wd.Search(".ad"); // returns true (matches "bad", "dad", "mad")
wd.Search("b.."); // returns true (matches "bad")
\`\`\`

**Your task:** Implement WordDictionary with AddWord and Search methods. Use a hash map combined with pattern matching.`,
    code: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	isWord   bool
}

type WordDictionary struct {
	root *TrieNode
}

func NewWordDictionary() *WordDictionary {
	return &WordDictionary{
		root: &TrieNode{
			children: make(map[rune]*TrieNode),
		},
	}
}

func (wd *WordDictionary) AddWord(word string) {
	node := wd.root
	for _, ch := range word {
		if _, exists := node.children[ch]; !exists {
			node.children[ch] = &TrieNode{
				children: make(map[rune]*TrieNode),
			}
		}
		node = node.children[ch]
	}
	node.isWord = true
}

func (wd *WordDictionary) Search(pattern string) bool {
	return wd.searchHelper(pattern, 0, wd.root)
}

func (wd *WordDictionary) searchHelper(pattern string, idx int, node *TrieNode) bool {
	if idx == len(pattern) {
		return node.isWord
	}

	ch := rune(pattern[idx])
	if ch == '.' {
		for _, child := range node.children {
			if wd.searchHelper(pattern, idx+1, child) {
				return true
			}
		}
		return false
	}

	child, exists := node.children[ch]
	if !exists {
		return false
	}
	return wd.searchHelper(pattern, idx+1, child)
}
`,
    testCode: `package main

import "testing"

func TestWordDictionary(t *testing.T) {
	wd := NewWordDictionary()

	wd.AddWord("bad")
	wd.AddWord("dad")
	wd.AddWord("mad")

	tests := []struct {
		pattern string
		want    bool
	}{
		{"pad", false},
		{"bad", true},
		{".ad", true},
		{"b..", true},
		{"...", true},
		{"d.d", true},
		{"m.d", true},
		{"rad", false},
	}

	for _, tt := range tests {
		if got := wd.Search(tt.pattern); got != tt.want {
			t.Errorf("Search(%q) = %v, want %v", tt.pattern, got, tt.want)
		}
	}
}

func TestWordDictionaryMultiple(t *testing.T) {
	wd := NewWordDictionary()
	wd.AddWord("a")
	wd.AddWord("ab")
	wd.AddWord("abc")

	if !wd.Search("a") {
		t.Error("Search(\"a\") failed")
	}
	if !wd.Search(".") {
		t.Error("Search(\".\") failed")
	}
	if !wd.Search("a.") {
		t.Error("Search(\"a.\") failed")
	}
	if !wd.Search("..") {
		t.Error("Search(\"..\") failed")
	}
	if !wd.Search("...") {
		t.Error("Search(\"...\") failed")
	}
	if wd.Search("....") {
		t.Error("Search(\"....\") should be false")
	}
}
`,
    solution: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	isWord   bool
}

type WordDictionary struct {
	root *TrieNode
}

func NewWordDictionary() *WordDictionary {
	return &WordDictionary{
		root: &TrieNode{
			children: make(map[rune]*TrieNode),
		},
	}
}

func (wd *WordDictionary) AddWord(word string) {
	node := wd.root
	for _, ch := range word {
		if _, exists := node.children[ch]; !exists {
			node.children[ch] = &TrieNode{
				children: make(map[rune]*TrieNode),
			}
		}
		node = node.children[ch]
	}
	node.isWord = true
}

func (wd *WordDictionary) Search(pattern string) bool {
	return wd.searchHelper(pattern, 0, wd.root)
}

func (wd *WordDictionary) searchHelper(pattern string, idx int, node *TrieNode) bool {
	if idx == len(pattern) {
		return node.isWord
	}

	ch := rune(pattern[idx])
	if ch == '.' {
		for _, child := range node.children {
			if wd.searchHelper(pattern, idx+1, child) {
				return true
			}
		}
		return false
	}

	child, exists := node.children[ch]
	if !exists {
		return false
	}
	return wd.searchHelper(pattern, idx+1, child)
}
`,
    hints: [
      'Use a Trie structure with a map at each node to store children.',
      'For the dot wildcard, explore all child nodes recursively.',
      'Mark terminal nodes to distinguish between prefixes and complete words.',
    ],
    acceptanceRate: 42.7,
    totalAttempts: 1890,
    tags: ['Hash Map', 'Trie', 'Design', 'DFS'],
  },
  {
    id: 'lc_525_most_frequent_k_elements',
    title: 'Top K Frequent Elements',
    category: 'Hash Map',
    difficulty: 'medium',
    order: 525,
    description: `Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.

**Example:**
\`\`\`
nums = [1,1,1,2,2,3], k = 2
Output: [1,2]

nums = [1], k = 1
Output: [1]
\`\`\`

**Constraints:**
- 1 <= k <= n
- n = nums.length
- -10⁴ <= nums[i] <= 10⁴
- It is guaranteed that the answer is unique.

**Your task:** Write TopKFrequent to return the k most frequent elements efficiently.`,
    code: `package main

func TopKFrequent(nums []int, k int) []int {
	// Count frequencies
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	// Bucket sort: index i contains all elements with frequency i
	buckets := make([][]int, len(nums)+1)
	for num, count := range freq {
		buckets[count] = append(buckets[count], num)
	}

	// Collect k most frequent from highest frequency bucket
	result := make([]int, 0, k)
	for i := len(buckets) - 1; i >= 0 && len(result) < k; i-- {
		result = append(result, buckets[i]...)
	}

	return result[:k]
}
`,
    testCode: `package main

import (
	"sort"
	"testing"
)

func TestTopKFrequent(t *testing.T) {
	tests := []struct {
		name   string
		nums   []int
		k      int
		wantLen int
	}{
		{
			name:    "basic",
			nums:    []int{1, 1, 1, 2, 2, 3},
			k:       2,
			wantLen: 2,
		},
		{
			name:    "single element",
			nums:    []int{1},
			k:       1,
			wantLen: 1,
		},
		{
			name:    "all unique",
			nums:    []int{1, 2, 3, 4},
			k:       2,
			wantLen: 2,
		},
		{
			name:    "all same",
			nums:    []int{1, 1, 1, 1},
			k:       1,
			wantLen: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := TopKFrequent(tt.nums, tt.k)
			if len(got) != tt.wantLen {
				t.Errorf("TopKFrequent(..., %d) returned %d elements, want %d", tt.k, len(got), tt.wantLen)
			}

			// Verify all returned elements are in original array
			numSet := make(map[int]bool)
			for _, num := range tt.nums {
				numSet[num] = true
			}
			for _, num := range got {
				if !numSet[num] {
					t.Errorf("result contains %d not in input", num)
				}
			}
		})
	}
}

func TestTopKFrequentCorrectness(t *testing.T) {
	nums := []int{1, 1, 1, 2, 2, 3, 3, 3, 3}
	result := TopKFrequent(nums, 2)
	sort.Ints(result)

	// Top 2 should be: 3 (freq 4) and 1 (freq 3)
	expected := []int{1, 3}
	sort.Ints(expected)

	if len(result) != len(expected) {
		t.Fatalf("wrong length")
	}
	for i := range result {
		if result[i] != expected[i] {
			t.Errorf("got %v, want %v", result, expected)
		}
	}
}
`,
    solution: `package main

func TopKFrequent(nums []int, k int) []int {
	// Count frequencies
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	// Bucket sort: index i contains all elements with frequency i
	buckets := make([][]int, len(nums)+1)
	for num, count := range freq {
		buckets[count] = append(buckets[count], num)
	}

	// Collect k most frequent from highest frequency bucket
	result := make([]int, 0, k)
	for i := len(buckets) - 1; i >= 0 && len(result) < k; i-- {
		result = append(result, buckets[i]...)
	}

	return result[:k]
}
`,
    hints: [
      'First, count the frequency of each element using a hash map.',
      'Use bucket sort where the index represents frequency and the value is the element.',
      'Iterate from the highest frequency bucket backwards to collect k elements.',
    ],
    acceptanceRate: 58.3,
    totalAttempts: 2840,
    tags: ['Hash Map', 'Sorting', 'Heap', 'Bucket Sort'],
  },
  {
    id: 'lc_526_k_diff_pairs',
    title: 'K-diff Pairs in an Array',
    category: 'Hash Map',
    difficulty: 'medium',
    order: 526,
    description: `Given an array of integers nums and an integer k, return the number of unique k-diff pairs in the array.

A k-diff pair is an integer pair (nums[i], nums[j]) where:
- nums[i] - nums[j] = k
- i != j

The pairs should be counted only once (both (a,b) and (b,a) count as one pair).

**Example:**
\`\`\`
nums = [3, 1, 4, 1, 5], k = 2
Output: 2 (pairs are (1,3) and (3,5))

nums = [1, 2, 3, 4, 5], k = 1
Output: 4
\`\`\`

**Your task:** Write FindPairs to count unique k-diff pairs.`,
    code: `package main

func FindPairs(nums []int, k int) int {
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	count := 0
	for num := range freq {
		if k == 0 {
			// For k=0, we need two instances of the same number
			if freq[num] >= 2 {
				count++
			}
		} else {
			// Check if complement exists
			if _, exists := freq[num+k]; exists {
				count++
			}
		}
	}

	return count
}
`,
    testCode: `package main

import "testing"

func TestFindPairs(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want int
	}{
		{
			name: "basic",
			nums: []int{3, 1, 4, 1, 5},
			k:    2,
			want: 2,
		},
		{
			name: "sequence",
			nums: []int{1, 2, 3, 4, 5},
			k:    1,
			want: 4,
		},
		{
			name: "no pairs",
			nums: []int{1, 2, 3},
			k:    3,
			want: 0,
		},
		{
			name: "k is zero",
			nums: []int{1, 1, 1, 2, 2},
			k:    0,
			want: 2,
		},
		{
			name: "negative numbers",
			nums: []int{-1, -2, -3, 0, 1},
			k:    1,
			want: 4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindPairs(tt.nums, tt.k)
			if got != tt.want {
				t.Errorf("FindPairs(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}

func TestFindPairsLarge(t *testing.T) {
	nums := make([]int, 100)
	for i := 0; i < 100; i++ {
		nums[i] = i
	}
	// Should find 99 pairs with k=1: (0,1), (1,2), ..., (98,99)
	if got := FindPairs(nums, 1); got != 99 {
		t.Errorf("got %d, want 99", got)
	}
}
`,
    solution: `package main

func FindPairs(nums []int, k int) int {
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	count := 0
	for num := range freq {
		if k == 0 {
			// For k=0, we need two instances of the same number
			if freq[num] >= 2 {
				count++
			}
		} else {
			// Check if complement exists
			if _, exists := freq[num+k]; exists {
				count++
			}
		}
	}

	return count
}
`,
    hints: [
      'Build a frequency map to count occurrences of each number.',
      'For k != 0, check if (num + k) exists in the map.',
      'For k == 0, a pair requires at least 2 instances of the same number.',
    ],
    acceptanceRate: 45.2,
    totalAttempts: 1650,
    tags: ['Hash Map', 'Two Sum Variant', 'Counting'],
  },
  {
    id: 'lc_527_happy_number',
    title: 'Happy Number',
    category: 'Hash Map',
    difficulty: 'easy',
    order: 527,
    description: `Write an algorithm to determine if a number n is happy.

A happy number is defined by the following process:
- Start with any positive integer
- Replace the number by the sum of the squares of its digits
- Repeat the process until it equals 1 (happy) or it loops endlessly in a cycle (not happy)

**Example:**
\`\`\`
n = 19
1² + 9² = 82
8² + 2² = 68
6² + 8² = 100
1² + 0² + 0² = 1 (happy!)
Output: true

n = 2 (2 → 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4, loops)
Output: false
\`\`\`

**Your task:** Write IsHappy to detect cycles using a hash set.`,
    code: `package main

func IsHappy(n int) bool {
	seen := make(map[int]bool)

	for n != 1 && !seen[n] {
		seen[n] = true
		n = sumOfSquares(n)
	}

	return n == 1
}

func sumOfSquares(n int) int {
	sum := 0
	for n > 0 {
		digit := n % 10
		sum += digit * digit
		n /= 10
	}
	return sum
}
`,
    testCode: `package main

import "testing"

func TestIsHappy(t *testing.T) {
	tests := []struct {
		n    int
		want bool
	}{
		{19, true},
		{2, false},
		{7, true},
		{1, true},
		{10, true},
		{4, false},
	}

	for _, tt := range tests {
		if got := IsHappy(tt.n); got != tt.want {
			t.Errorf("IsHappy(%d) = %v, want %v", tt.n, got, tt.want)
		}
	}
}

func TestIsHappySingleDigit(t *testing.T) {
	// Test single digits
	happyDigits := []int{1, 7}
	for _, n := range happyDigits {
		if !IsHappy(n) {
			t.Errorf("IsHappy(%d) should be true", n)
		}
	}

	unhappyDigits := []int{2, 3, 4, 5, 6, 8, 9}
	for _, n := range unhappyDigits {
		if IsHappy(n) {
			t.Errorf("IsHappy(%d) should be false", n)
		}
	}
}
`,
    solution: `package main

func IsHappy(n int) bool {
	seen := make(map[int]bool)

	for n != 1 && !seen[n] {
		seen[n] = true
		n = sumOfSquares(n)
	}

	return n == 1
}

func sumOfSquares(n int) int {
	sum := 0
	for n > 0 {
		digit := n % 10
		sum += digit * digit
		n /= 10
	}
	return sum
}
`,
    hints: [
      'Use a set to track numbers you\'ve seen during the process.',
      'Repeatedly compute the sum of squares of digits.',
      'If you reach 1, the number is happy. If you see a number twice, it\'s in a cycle.',
    ],
    acceptanceRate: 54.6,
    totalAttempts: 1420,
    tags: ['Hash Map', 'Cycle Detection', 'Math'],
  },
  {
    id: 'lc_528_isomorphic_strings',
    title: 'Isomorphic Strings',
    category: 'Hash Map',
    difficulty: 'easy',
    order: 528,
    description: `Two strings s and t are isomorphic if the characters in s can be replaced to get t.

All occurrences of a character must be replaced with another character while preserving the order of characters. No two characters may map to the same character, but a character may map to itself.

**Example:**
\`\`\`
s = "egg", t = "add"
Output: true (e→a, g→d)

s = "badc", t = "baba"
Output: false (a→b and a→a conflicts)
\`\`\`

**Your task:** Write IsIsomorphic to verify character mapping consistency.`,
    code: `package main

func IsIsomorphic(s, t string) bool {
	if len(s) != len(t) {
		return false
	}

	// s[char] -> t[char] mapping
	sToT := make(map[rune]rune)
	// Reverse mapping to ensure one-to-one
	tToS := make(map[rune]rune)

	for i := 0; i < len(s); i++ {
		sc := rune(s[i])
		tc := rune(t[i])

		// Check consistency of s->t mapping
		if mapped, exists := sToT[sc]; exists {
			if mapped != tc {
				return false
			}
		} else {
			sToT[sc] = tc
		}

		// Check consistency of t->s mapping (prevent collisions)
		if mapped, exists := tToS[tc]; exists {
			if mapped != sc {
				return false
			}
		} else {
			tToS[tc] = sc
		}
	}

	return true
}
`,
    testCode: `package main

import "testing"

func TestIsIsomorphic(t *testing.T) {
	tests := []struct {
		s    string
		t    string
		want bool
	}{
		{"egg", "add", true},
		{"badc", "baba", false},
		{"paper", "title", true},
		{"foo", "bar", false},
		{"a", "a", true},
		{"ab", "aa", false},
	}

	for _, tt := range tests {
		if got := IsIsomorphic(tt.s, tt.t); got != tt.want {
			t.Errorf("IsIsomorphic(%q, %q) = %v, want %v", tt.s, tt.t, got, tt.want)
		}
	}
}

func TestIsIsomorphicLonger(t *testing.T) {
	if !IsIsomorphic("barraca", "bazzaza") {
		t.Error("barraca and bazzaza should be isomorphic")
	}
	if IsIsomorphic("barraca", "bazzdua") {
		t.Error("barraca and bazzdua should not be isomorphic")
	}
}
`,
    solution: `package main

func IsIsomorphic(s, t string) bool {
	if len(s) != len(t) {
		return false
	}

	// s[char] -> t[char] mapping
	sToT := make(map[rune]rune)
	// Reverse mapping to ensure one-to-one
	tToS := make(map[rune]rune)

	for i := 0; i < len(s); i++ {
		sc := rune(s[i])
		tc := rune(t[i])

		// Check consistency of s->t mapping
		if mapped, exists := sToT[sc]; exists {
			if mapped != tc {
				return false
			}
		} else {
			sToT[sc] = tc
		}

		// Check consistency of t->s mapping (prevent collisions)
		if mapped, exists := tToS[tc]; exists {
			if mapped != sc {
				return false
			}
		} else {
			tToS[tc] = sc
		}
	}

	return true
}
`,
    hints: [
      'Maintain two maps: one for s→t and one for t→s mapping.',
      'Ensure each character maps consistently (same source always maps to same target).',
      'Ensure no two characters map to the same target (bidirectional check).',
    ],
    acceptanceRate: 52.1,
    totalAttempts: 1820,
    tags: ['Hash Map', 'String Matching', 'Character Mapping'],
  },
  {
    id: 'lc_529_contains_duplicate_ii',
    title: 'Contains Duplicate II',
    category: 'Hash Map',
    difficulty: 'easy',
    order: 529,
    description: `Given an integer array nums and an integer k, return true if there are two distinct indices i and j in the array such that:
- nums[i] == nums[j]
- abs(i - j) < k

**Example:**
\`\`\`
nums = [99,99], k = 2
Output: true

nums = [99,99], k = 1
Output: false

nums = [1,2,99,99], k = 2
Output: true (indices 2 and 3, distance = 1)
\`\`\`

**Your task:** Write ContainsNearbyDuplicate to check for duplicates within distance k.`,
    code: `package main

func ContainsNearbyDuplicate(nums []int, k int) bool {
	window := make(map[int]bool)

	for i, num := range nums {
		// Remove element that is now out of range (index difference >= k)
		if i >= k {
			delete(window, nums[i-k])
		}

		// Check if current element is in window (within distance < k)
		if window[num] {
			return true
		}

		// Add current element to window
		window[num] = true
	}

	return false
}
`,
    testCode: `package main

import "testing"

func TestContainsNearbyDuplicate(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want bool
	}{
		{"basic", []int{99, 99}, 2, true},
		{"too far", []int{99, 99}, 1, false},
		{"middle", []int{1, 2, 99, 99}, 2, true},
		{"no duplicate", []int{1, 2, 3, 1}, 0, false},
		{"all unique", []int{1, 2, 3, 4}, 5, false},
		{"same element", []int{1}, 1, false},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ContainsNearbyDuplicate(tt.nums, tt.k)
			if got != tt.want {
				t.Errorf("ContainsNearbyDuplicate(%v, %d) = %v, want %v", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}

func TestContainsNearbyDuplicateLargeK(t *testing.T) {
	nums := []int{1, 2, 3, 4, 5, 1}
	if !ContainsNearbyDuplicate(nums, 10) {
		t.Error("should find duplicate within large k")
	}
}
`,
    solution: `package main

func ContainsNearbyDuplicate(nums []int, k int) bool {
	window := make(map[int]bool)

	for i, num := range nums {
		// Remove element that is now out of range (index difference >= k)
		if i >= k {
			delete(window, nums[i-k])
		}

		// Check if current element is in window (within distance < k)
		if window[num] {
			return true
		}

		// Add current element to window
		window[num] = true
	}

	return false
}
`,
    hints: [
      'Use a sliding window of size k with a hash map or set.',
      'For each element, check if it exists in the current window.',
      'Maintain window size by removing the element that falls out of range.',
    ],
    acceptanceRate: 51.3,
    totalAttempts: 1970,
    tags: ['Hash Map', 'Sliding Window', 'Array'],
  },
  {
    id: 'lc_530_valid_sudoku',
    title: 'Valid Sudoku',
    category: 'Hash Map',
    difficulty: 'medium',
    order: 530,
    description: `Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated according to the following rules:

- Each row must contain the digits 1-9 without repetition.
- Each column must contain the digits 1-9 without repetition.
- Each of the nine 3 x 3 sub-boxes of the grid must contain the digits 1-9 without repetition.

Note: The board may be only partially filled, so the validation is for the current state.

**Your task:** Write IsValidSudoku to validate the board using hash maps/sets.`,
    code: `package main

func IsValidSudoku(board [][]byte) bool {
	// Maps to track seen values in rows, columns, and boxes
	rows := make([]map[byte]bool, 9)
	cols := make([]map[byte]bool, 9)
	boxes := make([]map[byte]bool, 9)

	for i := 0; i < 9; i++ {
		rows[i] = make(map[byte]bool)
		cols[i] = make(map[byte]bool)
		boxes[i] = make(map[byte]bool)
	}

	for r := 0; r < 9; r++ {
		for c := 0; c < 9; c++ {
			if board[r][c] == '.' {
				continue
			}

			val := board[r][c]
			boxIdx := (r/3)*3 + (c / 3)

			// Check row
			if rows[r][val] {
				return false
			}
			rows[r][val] = true

			// Check column
			if cols[c][val] {
				return false
			}
			cols[c][val] = true

			// Check 3x3 box
			if boxes[boxIdx][val] {
				return false
			}
			boxes[boxIdx][val] = true
		}
	}

	return true
}
`,
    testCode: `package main

import "testing"

func TestIsValidSudoku(t *testing.T) {
	validBoard := [][]byte{
		{'5', '3', '.', '.', '7', '.', '.', '.', '.'},
		{'6', '.', '.', '1', '9', '5', '.', '.', '.'},
		{'.', '9', '8', '.', '.', '.', '.', '6', '.'},
		{'8', '.', '.', '.', '6', '.', '.', '.', '3'},
		{'4', '.', '.', '8', '.', '3', '.', '.', '1'},
		{'7', '.', '.', '.', '2', '.', '.', '.', '6'},
		{'.', '6', '.', '.', '.', '.', '2', '8', '.'},
		{'.', '.', '.', '4', '1', '9', '.', '.', '5'},
		{'.', '.', '.', '.', '8', '.', '.', '7', '9'},
	}

	invalidBoard := [][]byte{
		{'8', '3', '.', '.', '7', '.', '.', '.', '.'},
		{'6', '.', '.', '1', '9', '5', '.', '.', '.'},
		{'.', '9', '8', '.', '.', '.', '.', '6', '.'},
		{'8', '.', '.', '.', '6', '.', '.', '.', '3'},
		{'4', '.', '.', '8', '.', '3', '.', '.', '1'},
		{'7', '.', '.', '.', '2', '.', '.', '.', '6'},
		{'.', '6', '.', '.', '.', '.', '2', '8', '.'},
		{'.', '.', '.', '4', '1', '9', '.', '.', '5'},
		{'.', '.', '.', '.', '8', '.', '.', '7', '9'},
	}

	if !IsValidSudoku(validBoard) {
		t.Error("valid board marked as invalid")
	}
	if IsValidSudoku(invalidBoard) {
		t.Error("invalid board marked as valid (8 appears twice in col 0)")
	}
}

func TestIsValidSudokuSmall(t *testing.T) {
	board := [][]byte{
		{'.', '.', '.', '.', '.', '.', '.', '.', '.'},
		{'.', '.', '.', '.', '.', '.', '.', '.', '.'},
		{'.', '.', '.', '.', '.', '.', '.', '.', '.'},
		{'.', '.', '.', '.', '.', '.', '.', '.', '.'},
		{'.', '.', '.', '.', '.', '.', '.', '.', '.'},
		{'.', '.', '.', '.', '.', '.', '.', '.', '.'},
		{'.', '.', '.', '.', '.', '.', '.', '.', '.'},
		{'.', '.', '.', '.', '.', '.', '.', '.', '.'},
		{'.', '.', '.', '.', '.', '.', '.', '.', '.'},
	}
	if !IsValidSudoku(board) {
		t.Error("empty board should be valid")
	}
}
`,
    solution: `package main

func IsValidSudoku(board [][]byte) bool {
	// Maps to track seen values in rows, columns, and boxes
	rows := make([]map[byte]bool, 9)
	cols := make([]map[byte]bool, 9)
	boxes := make([]map[byte]bool, 9)

	for i := 0; i < 9; i++ {
		rows[i] = make(map[byte]bool)
		cols[i] = make(map[byte]bool)
		boxes[i] = make(map[byte]bool)
	}

	for r := 0; r < 9; r++ {
		for c := 0; c < 9; c++ {
			if board[r][c] == '.' {
				continue
			}

			val := board[r][c]
			boxIdx := (r/3)*3 + (c / 3)

			// Check row
			if rows[r][val] {
				return false
			}
			rows[r][val] = true

			// Check column
			if cols[c][val] {
				return false
			}
			cols[c][val] = true

			// Check 3x3 box
			if boxes[boxIdx][val] {
				return false
			}
			boxes[boxIdx][val] = true
		}
	}

	return true
}
`,
    hints: [
      'Maintain three sets of maps: one for each row, each column, and each 3x3 box.',
      'For each cell, check if the value already exists in its row, column, or box.',
      'The box index is calculated as (row/3)*3 + (col/3).',
    ],
    acceptanceRate: 62.1,
    totalAttempts: 2310,
    tags: ['Hash Map', 'Matrix', 'Sudoku'],
  },
  {
    id: 'lc_531_alien_dictionary_order',
    title: 'Alien Dictionary Order',
    category: 'Hash Map',
    difficulty: 'hard',
    order: 531,
    description: `There is a new alien language that uses the English alphabet. However, the order among letters is different from the normal English alphabetical order.

Given a list of words written in the alien language, and given the order of the alphabet, derive the order of letters in this alien language.

**Example:**
\`\`\`
words = ["wrt", "wrf", "er", "ett", "rftt"]
alien_order = "wertf"

words = ["z", "x"]
alien_order = "zx"

words = ["z", "x", "z"] (invalid: z before x and x before z)
alien_order = "" (invalid)
\`\`\`

**Your task:** Write AlienDictionary to derive the character ordering using topological sort with hash maps.`,
    code: `package main

func AlienDictionary(words []string) string {
	// Build adjacency list and in-degree map
	graph := make(map[rune][]rune)
	inDegree := make(map[rune]int)

	for _, word := range words {
		for _, ch := range word {
			if _, exists := inDegree[ch]; !exists {
				inDegree[ch] = 0
				graph[ch] = []rune{}
			}
		}
	}

	// Build graph edges from word pairs
	for i := 0; i < len(words)-1; i++ {
		w1, w2 := words[i], words[i+1]
		minLen := len(w1)
		if len(w2) < minLen {
			minLen = len(w2)
		}

		for j := 0; j < minLen; j++ {
			if w1[j] != w2[j] {
				from := rune(w1[j])
				to := rune(w2[j])
				if len(graph[from]) == 0 || graph[from][len(graph[from])-1] != to {
					graph[from] = append(graph[from], to)
					inDegree[to]++
				}
				break
			}
		}

		// Invalid if w1 is prefix of w2 but longer
		if len(w1) > len(w2) && w1[:len(w2)] == w2 {
			return ""
		}
	}

	// Kahn's algorithm for topological sort
	queue := []rune{}
	for ch, degree := range inDegree {
		if degree == 0 {
			queue = append(queue, ch)
		}
	}

	result := []rune{}
	for len(queue) > 0 {
		ch := queue[0]
		queue = queue[1:]
		result = append(result, ch)

		for _, neighbor := range graph[ch] {
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	if len(result) != len(inDegree) {
		return "" // Cycle detected
	}

	return string(result)
}
`,
    testCode: `package main

import "testing"

func TestAlienDictionary(t *testing.T) {
	tests := []struct {
		name  string
		words []string
		want  string
	}{
		{
			name:  "basic",
			words: []string{"wrt", "wrf", "er", "ett", "rftt"},
			want:  "wertf",
		},
		{
			name:  "simple",
			words: []string{"z", "x"},
			want:  "zx",
		},
		{
			name:  "abc",
			words: []string{"abc", "ab"},
			want:  "",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := AlienDictionary(tt.words)
			if got != tt.want {
				t.Errorf("AlienDictionary(%v) = %q, want %q", tt.words, got, tt.want)
			}
		})
	}
}

func TestAlienDictionaryNoOrder(t *testing.T) {
	words := []string{"a", "b", "a"}
	if got := AlienDictionary(words); got != "" {
		t.Errorf("should return empty string for contradictory order, got %q", got)
	}
}
`,
    solution: `package main

func AlienDictionary(words []string) string {
	// Build adjacency list and in-degree map
	graph := make(map[rune][]rune)
	inDegree := make(map[rune]int)

	for _, word := range words {
		for _, ch := range word {
			if _, exists := inDegree[ch]; !exists {
				inDegree[ch] = 0
				graph[ch] = []rune{}
			}
		}
	}

	// Build graph edges from word pairs
	for i := 0; i < len(words)-1; i++ {
		w1, w2 := words[i], words[i+1]
		minLen := len(w1)
		if len(w2) < minLen {
			minLen = len(w2)
		}

		for j := 0; j < minLen; j++ {
			if w1[j] != w2[j] {
				from := rune(w1[j])
				to := rune(w2[j])
				if len(graph[from]) == 0 || graph[from][len(graph[from])-1] != to {
					graph[from] = append(graph[from], to)
					inDegree[to]++
				}
				break
			}
		}

		// Invalid if w1 is prefix of w2 but longer
		if len(w1) > len(w2) && w1[:len(w2)] == w2 {
			return ""
		}
	}

	// Kahn's algorithm for topological sort
	queue := []rune{}
	for ch, degree := range inDegree {
		if degree == 0 {
			queue = append(queue, ch)
		}
	}

	result := []rune{}
	for len(queue) > 0 {
		ch := queue[0]
		queue = queue[1:]
		result = append(result, ch)

		for _, neighbor := range graph[ch] {
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	if len(result) != len(inDegree) {
		return "" // Cycle detected
	}

	return string(result)
}
`,
    hints: [
      'Build a directed graph by comparing adjacent words character by character.',
      'Use Kahn\'s algorithm (BFS topological sort) with in-degree tracking.',
      'If the result contains fewer characters than unique characters, a cycle exists.',
    ],
    acceptanceRate: 35.8,
    totalAttempts: 2780,
    tags: ['Hash Map', 'Graph', 'Topological Sort', 'Advanced'],
  },
  {
    id: 'lc_532_min_index_sum_restaurant_list',
    title: 'Minimum Index Sum of Two Lists',
    category: 'Hash Map',
    difficulty: 'easy',
    order: 532,
    description: `Suppose Andy and Doris want to choose a restaurant for dinner, and they both have a list of favorite restaurants represented by strings.

You need to find out a list of common restaurants in both lists with the minimum index sum. If there are multiple restaurants with the same minimum index sum, return them in the order they appear in list1.

**Example:**
\`\`\`
list1 = ["Shogun","Tapioca Express","Burger King","KFC"]
list2 = ["Piatti","The Grill at Torrey Pines","Hungry Hunter Steakhouse","Shogun"]
Output: ["Shogun"] (index 0 in list1, index 3 in list2, sum = 3)

list1 = ["Shogun","Tapioca Express","Burger King","KFC"]
list2 = ["KFC","Shogun","Burger King"]
Output: ["Shogun"] (sum = 0+1 = 1 is minimal)
\`\`\`

**Your task:** Write FindRestaurant to find common restaurants with minimum index sum.`,
    code: `package main

func FindRestaurant(list1, list2 []string) []string {
	// Map restaurants in list1 to their indices
	indexMap := make(map[string]int)
	for i, restaurant := range list1 {
		indexMap[restaurant] = i
	}

	minSum := len(list1) + len(list2) // Maximum possible sum
	result := []string{}

	for j, restaurant := range list2 {
		if i, ok := indexMap[restaurant]; ok {
			sum := i + j
			if sum < minSum {
				minSum = sum
				result = []string{restaurant}
			} else if sum == minSum {
				result = append(result, restaurant)
			}
		}
	}

	return result
}
`,
    testCode: `package main

import "testing"

func TestFindRestaurant(t *testing.T) {
	tests := []struct {
		name  string
		list1 []string
		list2 []string
		want  []string
	}{
		{
			name:  "example1",
			list1: []string{"Shogun", "Tapioca Express", "Burger King", "KFC"},
			list2: []string{"Piatti", "The Grill at Torrey Pines", "Hungry Hunter Steakhouse", "Shogun"},
			want:  []string{"Shogun"},
		},
		{
			name:  "example2",
			list1: []string{"Shogun", "Tapioca Express", "Burger King", "KFC"},
			list2: []string{"KFC", "Shogun", "Burger King"},
			want:  []string{"Shogun"},
		},
		{
			name:  "no common",
			list1: []string{"a", "b", "c"},
			list2: []string{"d", "e", "f"},
			want:  []string{},
		},
		{
			name:  "multiple same sum",
			list1: []string{"a", "b", "c"},
			list2: []string{"c", "a", "b"},
			want:  []string{"a", "b"},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindRestaurant(tt.list1, tt.list2)
			if len(got) != len(tt.want) {
				t.Errorf("FindRestaurant(...) returned %v, want %v", got, tt.want)
				return
			}
			for i := range got {
				if got[i] != tt.want[i] {
					t.Errorf("FindRestaurant(...) returned %v, want %v", got, tt.want)
				}
			}
		})
	}
}
`,
    solution: `package main

func FindRestaurant(list1, list2 []string) []string {
	// Map restaurants in list1 to their indices
	indexMap := make(map[string]int)
	for i, restaurant := range list1 {
		indexMap[restaurant] = i
	}

	minSum := len(list1) + len(list2) // Maximum possible sum
	result := []string{}

	for j, restaurant := range list2 {
		if i, ok := indexMap[restaurant]; ok {
			sum := i + j
			if sum < minSum {
				minSum = sum
				result = []string{restaurant}
			} else if sum == minSum {
				result = append(result, restaurant)
			}
		}
	}

	return result
}
`,
    hints: [
      'Store all restaurants from list1 with their indices in a hash map.',
      'Iterate through list2 and check which restaurants are in the map.',
      'Track the minimum index sum and collect restaurants with that sum.',
    ],
    acceptanceRate: 57.4,
    totalAttempts: 1540,
    tags: ['Hash Map', 'Array', 'Indexing'],
  },
  {
    id: 'lc_533_majority_element_ii',
    title: 'Majority Element II (Boyer-Moore Voting)',
    category: 'Hash Map',
    difficulty: 'medium',
    order: 533,
    description: `Given an integer array of size n, find all elements that appear more than floor(n/3) times. You can assume that the array is non-empty and numbers are in the range [-2³¹, 2³¹ - 1].

**Note:** The solution should run in linear time and space complexity of O(1) (excluding the output array).

**Example:**
\`\`\`
nums = [3, 2, 3]
Output: [3]

nums = [1]
Output: [1]

nums = [0, -1, -1]
Output: [-1]
\`\`\`

**Your task:** Write MajorityElementII using Boyer-Moore Voting algorithm with hash map.`,
    code: `package main

func MajorityElementII(nums []int) []int {
	// At most 2 elements can appear > n/3 times
	candidate1, candidate2 := 0, 0
	count1, count2 := 0, 0

	// First pass: find candidates using Boyer-Moore
	for _, num := range nums {
		if num == candidate1 {
			count1++
		} else if num == candidate2 {
			count2++
		} else if count1 == 0 {
			candidate1 = num
			count1 = 1
		} else if count2 == 0 {
			candidate2 = num
			count2 = 1
		} else {
			count1--
			count2--
		}
	}

	// Second pass: verify candidates
	count1, count2 = 0, 0
	for _, num := range nums {
		if num == candidate1 {
			count1++
		} else if num == candidate2 {
			count2++
		}
	}

	result := []int{}
	threshold := len(nums) / 3
	if count1 > threshold {
		result = append(result, candidate1)
	}
	if count2 > threshold {
		result = append(result, candidate2)
	}

	return result
}
`,
    testCode: `package main

import (
	"sort"
	"testing"
)

func TestMajorityElementII(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want []int
	}{
		{
			name: "example1",
			nums: []int{3, 2, 3},
			want: []int{3},
		},
		{
			name: "single",
			nums: []int{1},
			want: []int{1},
		},
		{
			name: "three elements",
			nums: []int{0, -1, -1},
			want: []int{-1},
		},
		{
			name: "two candidates",
			nums: []int{1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4},
			want: []int{1, 2},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MajorityElementII(tt.nums)
			sort.Ints(got)
			sort.Ints(tt.want)
			if len(got) != len(tt.want) {
				t.Errorf("length mismatch: got %v, want %v", got, tt.want)
				return
			}
			for i := range got {
				if got[i] != tt.want[i] {
					t.Errorf("got %v, want %v", got, tt.want)
				}
			}
		})
	}
}

func TestMajorityElementIILarge(t *testing.T) {
	nums := []int{1, 1, 1, 1, 1, 2, 2, 2, 3, 3}
	got := MajorityElementII(nums)
	if len(got) != 1 || got[0] != 1 {
		t.Errorf("got %v, want [1]", got)
	}
}
`,
    solution: `package main

func MajorityElementII(nums []int) []int {
	// At most 2 elements can appear > n/3 times
	candidate1, candidate2 := 0, 0
	count1, count2 := 0, 0

	// First pass: find candidates using Boyer-Moore
	for _, num := range nums {
		if num == candidate1 {
			count1++
		} else if num == candidate2 {
			count2++
		} else if count1 == 0 {
			candidate1 = num
			count1 = 1
		} else if count2 == 0 {
			candidate2 = num
			count2 = 1
		} else {
			count1--
			count2--
		}
	}

	// Second pass: verify candidates
	count1, count2 = 0, 0
	for _, num := range nums {
		if num == candidate1 {
			count1++
		} else if num == candidate2 {
			count2++
		}
	}

	result := []int{}
	threshold := len(nums) / 3
	if count1 > threshold {
		result = append(result, candidate1)
	}
	if count2 > threshold {
		result = append(result, candidate2)
	}

	return result
}
`,
    hints: [
      'At most 2 elements can appear more than n/3 times in an array.',
      'Use Boyer-Moore voting: track two candidates and their occurrence counts.',
      'Decrement both counts when you see an element that\'s neither candidate.',
      'Verify final candidates with a second pass through the array.',
    ],
    acceptanceRate: 39.5,
    totalAttempts: 1850,
    tags: ['Hash Map', 'Boyer-Moore', 'Voting Algorithm', 'Advanced'],
  },
  {
    id: 'lc_534_first_unique_character',
    title: 'First Unique Character in a String',
    category: 'Hash Map',
    difficulty: 'easy',
    order: 534,
    description: `Given a string s, find the first non-repeating character in it and return its index. If the string does not contain a non-repeating character, return -1.

**Example:**
\`\`\`
s = "leetcode"
Output: 0

s = "loveleetcode"
Output: 2

s = "aabb"
Output: -1
\`\`\`

**Your task:** Write FirstUniqChar to find the first unique character index using a hash map.`,
    code: `package main

func FirstUniqChar(s string) int {
	freq := make(map[rune]int)

	// Count frequencies
	for _, ch := range s {
		freq[ch]++
	}

	// Find first unique character
	for i, ch := range s {
		if freq[ch] == 1 {
			return i
		}
	}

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
		{"a", 0},
		{"au", 0},
		{"aau", 2},
	}

	for _, tt := range tests {
		if got := FirstUniqChar(tt.s); got != tt.want {
			t.Errorf("FirstUniqChar(%q) = %d, want %d", tt.s, got, tt.want)
		}
	}
}

func TestFirstUniqCharLonger(t *testing.T) {
	if got := FirstUniqChar("abcdefghijklmnopqrstuvwxyzabc"); got != 3 {
		t.Errorf("got %d, want 3", got)
	}
}
`,
    solution: `package main

func FirstUniqChar(s string) int {
	freq := make(map[rune]int)

	// Count frequencies
	for _, ch := range s {
		freq[ch]++
	}

	// Find first unique character
	for i, ch := range s {
		if freq[ch] == 1 {
			return i
		}
	}

	return -1
}
`,
    hints: [
      'First pass: count the frequency of each character in a hash map.',
      'Second pass: iterate through the string and return the first character with count 1.',
    ],
    acceptanceRate: 61.2,
    totalAttempts: 2640,
    tags: ['Hash Map', 'String', 'Counting'],
  },
  {
    id: 'lc_535_encode_decode_tinyurl',
    title: 'Encode and Decode TinyURL',
    category: 'Hash Map',
    difficulty: 'medium',
    order: 535,
    description: `TinyURL is a URL shortening service where you enter a URL such as https://leetcode.com/problems/design-tinyurl and it returns a short URL such as http://tinyurl.com/4e9iAk.

Design a class to encode a URL and decode a tiny URL.

**Requirements:**
- Implement: encode(longUrl) → tinyUrl
- Implement: decode(tinyUrl) → longUrl
- The tinyUrl should be as short as possible.
- Each longUrl can have multiple tinyUrls (but each tinyUrl maps to only one longUrl).
- tinyUrl's are permutations of digits and lowercase letters.

**Example:**
\`\`\`
codec := NewCodec()
tiny := codec.Encode("https://leetcode.com/problems/design-tinyurl")
long := codec.Decode(tiny)
Output: long == "https://leetcode.com/problems/design-tinyurl"
\`\`\`

**Your task:** Implement Codec with encode and decode using hash maps and ID generation.`,
    code: `package main

import (
	"crypto/md5"
	"fmt"
)

type Codec struct {
	urlToShort map[string]string
	shortToUrl map[string]string
	counter    int
}

func NewCodec() *Codec {
	return &Codec{
		urlToShort: make(map[string]string),
		shortToUrl: make(map[string]string),
		counter:    0,
	}
}

func (c *Codec) Encode(longUrl string) string {
	// Check if already encoded
	if short, exists := c.urlToShort[longUrl]; exists {
		return short
	}

	// Generate unique short URL using counter-based ID
	short := fmt.Sprintf("http://tinyurl.com/%x", c.counter)
	c.counter++

	c.urlToShort[longUrl] = short
	c.shortToUrl[short] = longUrl

	return short
}

func (c *Codec) Decode(shortUrl string) string {
	return c.shortToUrl[shortUrl]
}

// Alternative: hash-based approach
func hashEncode(longUrl string) string {
	hash := md5.Sum([]byte(longUrl))
	// Take first 6 bytes and convert to alphanumeric
	result := ""
	chars := "0123456789abcdefghijklmnopqrstuvwxyz"
	val := 0
	for i := 0; i < 6; i++ {
		val = val*256 + int(hash[i])
	}
	for i := 0; i < 6; i++ {
		result = string(chars[val%len(chars)]) + result
		val /= len(chars)
	}
	return "http://tinyurl.com/" + result
}
`,
    testCode: `package main

import (
	"strings"
	"testing"
)

func TestCodec(t *testing.T) {
	codec := NewCodec()

	testURLs := []string{
		"https://leetcode.com/problems/design-tinyurl",
		"https://www.google.com",
		"https://github.com/golang/go",
	}

	for _, longUrl := range testURLs {
		tinyUrl := codec.Encode(longUrl)
		decoded := codec.Decode(tinyUrl)

		if decoded != longUrl {
			t.Errorf("Encode-Decode failed: %s -> %s -> %s", longUrl, tinyUrl, decoded)
		}

		// Verify short URL is actually shorter
		if len(tinyUrl) >= len(longUrl) {
			t.Errorf("TinyURL not shorter: %d vs %d", len(tinyUrl), len(longUrl))
		}

		// Verify TinyURL format (should be ~10 chars)
		if len(tinyUrl) > 20 {
			t.Errorf("TinyURL too long: %d chars", len(tinyUrl))
		}
	}
}

func TestCodecDuplicateEncodes(t *testing.T) {
	codec := NewCodec()
	url := "https://example.com"

	tiny1 := codec.Encode(url)
	tiny2 := codec.Encode(url)

	// Both should decode to the same URL
	if codec.Decode(tiny1) != url || codec.Decode(tiny2) != url {
		t.Error("Duplicate encoding failed")
	}

	// They might or might not be the same tiny URL (depends on implementation)
	// but both should work
}

func TestCodecMultipleDecodeSame(t *testing.T) {
	codec := NewCodec()

	longUrl := "https://test.com"
	tiny := codec.Encode(longUrl)

	// Decoding the same tiny URL multiple times should give same result
	for i := 0; i < 5; i++ {
		if decoded := codec.Decode(tiny); decoded != longUrl {
			t.Errorf("iteration %d: decode failed", i)
		}
	}
}
`,
    solution: `package main

import (
	"crypto/md5"
	"fmt"
)

type Codec struct {
	urlToShort map[string]string
	shortToUrl map[string]string
	counter    int
}

func NewCodec() *Codec {
	return &Codec{
		urlToShort: make(map[string]string),
		shortToUrl: make(map[string]string),
		counter:    0,
	}
}

func (c *Codec) Encode(longUrl string) string {
	// Check if already encoded
	if short, exists := c.urlToShort[longUrl]; exists {
		return short
	}

	// Generate unique short URL using counter-based ID
	short := fmt.Sprintf("http://tinyurl.com/%x", c.counter)
	c.counter++

	c.urlToShort[longUrl] = short
	c.shortToUrl[short] = longUrl

	return short
}

func (c *Codec) Decode(shortUrl string) string {
	return c.shortToUrl[shortUrl]
}

// Alternative: hash-based approach
func hashEncode(longUrl string) string {
	hash := md5.Sum([]byte(longUrl))
	// Take first 6 bytes and convert to alphanumeric
	result := ""
	chars := "0123456789abcdefghijklmnopqrstuvwxyz"
	val := 0
	for i := 0; i < 6; i++ {
		val = val*256 + int(hash[i])
	}
	for i := 0; i < 6; i++ {
		result = string(chars[val%len(chars)]) + result
		val /= len(chars)
	}
	return "http://tinyurl.com/" + result
}
`,
    hints: [
      'Use two hash maps: one to map long URLs to short, another for short to long.',
      'Generate unique IDs using a counter, MD5 hash, or random string generation.',
      'For efficiency, cache short URLs to avoid regenerating for the same long URL.',
      'Verify the short URL is indeed shorter than the original.',
    ],
    acceptanceRate: 47.8,
    totalAttempts: 2190,
    tags: ['Hash Map', 'Design', 'String Encoding', 'Advanced'],
  },
]

export default problems
