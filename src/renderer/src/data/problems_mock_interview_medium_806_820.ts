import { Problem } from '../types'

export const PROBLEMS_MOCK_INTERVIEW_MEDIUM_806_820: Problem[] = [
  {
    id: 'lc_806_product_of_array_except_self',
    title: 'Product of Array Except Self',
    category: 'Arrays',
    difficulty: 'medium',
    order: 806,
    acceptanceRate: 62,
    totalAttempts: 4820,
    tags: ['Array', 'Prefix Sum', 'Interview'],
    description: `Given an integer array \`nums\`, return an array \`answer\` such that \`answer[i]\` is equal to the product of all the elements of \`nums\` except \`nums[i]\`.

You must write an algorithm that runs in O(n) time and without using the division operation.

**Example 1:**
\`\`\`
Input: nums = [1,2,3,4]
Output: [24,12,8,6]
Explanation: answer[0] = 2*3*4 = 24, answer[1] = 1*3*4 = 12, etc.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [-1,1,0,-3,3]
Output: [0,0,9,0,0]
\`\`\`

**Constraints:**
- 2 <= nums.length <= 10^5
- -30 <= nums[i] <= 30`,
    code: `package main

// ProductExceptSelf returns an array where each element is the product of all other elements.
// Time: O(n), Space: O(n) for output array only
func ProductExceptSelf(nums []int) []int {
	n := len(nums)
	answer := make([]int, n)

	// First pass: store left products
	// answer[i] = product of all elements to the left of i
	answer[0] = 1
	for i := 1; i < n; i++ {
		answer[i] = answer[i-1] * nums[i-1]
	}

	// Second pass: multiply by right products
	// right = product of all elements to the right
	right := 1
	for i := n - 1; i >= 0; i-- {
		answer[i] = answer[i] * right
		right *= nums[i]
	}

	return answer
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestProductExceptSelf(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want []int
	}{
		{
			name: "basic_positive",
			nums: []int{1, 2, 3, 4},
			want: []int{24, 12, 8, 6},
		},
		{
			name: "with_zero",
			nums: []int{-1, 1, 0, -3, 3},
			want: []int{0, 0, 9, 0, 0},
		},
		{
			name: "two_elements",
			nums: []int{5, 2},
			want: []int{2, 5},
		},
		{
			name: "all_ones",
			nums: []int{1, 1, 1, 1},
			want: []int{1, 1, 1, 1},
		},
		{
			name: "negative_numbers",
			nums: []int{-1, -2, -3},
			want: []int{6, 3, 2},
		},
		{
			name: "large_numbers",
			nums: []int{2, 3, 4, 5},
			want: []int{60, 40, 30, 24},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ProductExceptSelf(tt.nums)
			if !slices.Equal(got, tt.want) {
				t.Errorf("ProductExceptSelf(%v) = %v, want %v", tt.nums, got, tt.want)
			}
		})
	}
}

func TestProductExceptSelfLarge(t *testing.T) {
	nums := make([]int, 100)
	for i := 0; i < 100; i++ {
		nums[i] = i + 1
	}
	result := ProductExceptSelf(nums)
	if len(result) != 100 {
		t.Errorf("expected len 100, got %d", len(result))
	}
	// Verify first element is product of all others
	product := 1
	for i := 1; i < 100; i++ {
		product *= nums[i]
	}
	if result[0] != product {
		t.Errorf("result[0] = %d, want %d", result[0], product)
	}
}
`,
    solution: `package main

// ProductExceptSelf returns an array where each element is the product of all other elements.
// Time: O(n), Space: O(n) for output array only
func ProductExceptSelf(nums []int) []int {
	n := len(nums)
	answer := make([]int, n)

	// First pass: store left products
	// answer[i] = product of all elements to the left of i
	answer[0] = 1
	for i := 1; i < n; i++ {
		answer[i] = answer[i-1] * nums[i-1]
	}

	// Second pass: multiply by right products
	// right = product of all elements to the right
	right := 1
	for i := n - 1; i >= 0; i-- {
		answer[i] = answer[i] * right
		right *= nums[i]
	}

	return answer
}
`,
    hints: [
      'Think about the problem in two parts: products to the left and products to the right of each element.',
      'Use two passes: first accumulate products from left to right, then from right to left.',
      'You can use the answer array itself as temporary storage to save space (only output array counts toward space complexity).',
    ],
    requires: [],
    relatedProblems: ['lc_152_maximum_product_subarray'],
  },
  {
    id: 'lc_807_number_of_connected_components_in_undirected_graph',
    title: 'Number of Connected Components in an Undirected Graph',
    category: 'Graphs',
    difficulty: 'medium',
    order: 807,
    acceptanceRate: 58,
    totalAttempts: 3290,
    tags: ['Graph', 'DFS', 'Union Find', 'Interview'],
    description: `Given \`n\` nodes labeled from \`0\` to \`n - 1\` and a list of undirected edges (each edge is a pair of nodes), return the number of connected components in this graph.

**Example 1:**
\`\`\`
Input: n = 5, edges = [[0,1],[1,2],[3,4]]
Output: 2
Explanation:
  Component 1: 0-1-2
  Component 2: 3-4
\`\`\`

**Example 2:**
\`\`\`
Input: n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]
Output: 1
\`\`\`

**Constraints:**
- 1 <= n <= 2000
- 0 <= edges.length <= 5000
- edges[i].length == 2
- 0 <= edges[i][0] < edges[i][1] < n`,
    code: `package main

// CountComponents returns the number of connected components in the graph.
// Time: O(n + e) where e is number of edges, Space: O(n)
func CountComponents(n int, edges [][]int) int {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		u, v := edge[0], edge[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}

	visited := make([]bool, n)
	components := 0

	// DFS to find all connected components
	var dfs func(node int)
	dfs = func(node int) {
		visited[node] = true
		for _, neighbor := range adj[node] {
			if !visited[neighbor] {
				dfs(neighbor)
			}
		}
	}

	// Count components
	for i := 0; i < n; i++ {
		if !visited[i] {
			dfs(i)
			components++
		}
	}

	return components
}
`,
    testCode: `package main

import "testing"

func TestCountComponents(t *testing.T) {
	tests := []struct {
		name  string
		n     int
		edges [][]int
		want  int
	}{
		{
			name:  "two_components",
			n:     5,
			edges: [][]int{{0, 1}, {1, 2}, {3, 4}},
			want:  2,
		},
		{
			name:  "single_component",
			n:     5,
			edges: [][]int{{0, 1}, {1, 2}, {2, 3}, {3, 4}},
			want:  1,
		},
		{
			name:  "isolated_nodes",
			n:     3,
			edges: [][]int{},
			want:  3,
		},
		{
			name:  "single_node",
			n:     1,
			edges: [][]int{},
			want:  1,
		},
		{
			name:  "two_nodes_connected",
			n:     2,
			edges: [][]int{{0, 1}},
			want:  1,
		},
		{
			name:  "complex_graph",
			n:     6,
			edges: [][]int{{0, 1}, {2, 3}, {4, 5}, {1, 2}},
			want:  1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CountComponents(tt.n, tt.edges)
			if got != tt.want {
				t.Errorf("CountComponents(%d, %v) = %d, want %d", tt.n, tt.edges, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

// CountComponents returns the number of connected components in the graph.
// Time: O(n + e) where e is number of edges, Space: O(n)
func CountComponents(n int, edges [][]int) int {
	// Build adjacency list
	adj := make([][]int, n)
	for _, edge := range edges {
		u, v := edge[0], edge[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}

	visited := make([]bool, n)
	components := 0

	// DFS to find all connected components
	var dfs func(node int)
	dfs = func(node int) {
		visited[node] = true
		for _, neighbor := range adj[node] {
			if !visited[neighbor] {
				dfs(neighbor)
			}
		}
	}

	// Count components
	for i := 0; i < n; i++ {
		if !visited[i] {
			dfs(i)
			components++
		}
	}

	return components
}
`,
    hints: [
      'Build an adjacency list to represent the graph from the edge list.',
      'Use DFS or BFS to traverse each connected component and mark all visited nodes.',
      'Every time you start a new DFS/BFS from an unvisited node, you found a new component.',
    ],
    requires: [],
    relatedProblems: ['lc_130_surrounded_regions', 'lc_200_number_of_islands'],
  },
  {
    id: 'lc_808_longest_increasing_subsequence',
    title: 'Longest Increasing Subsequence',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 808,
    acceptanceRate: 54,
    totalAttempts: 5640,
    tags: ['DP', 'Array', 'Interview'],
    description: `Given an integer array \`nums\`, return the length of the longest strictly increasing subsequence.

A subsequence is a sequence that can be derived from an array by deleting some or no elements without changing the order of the remaining elements.

**Example 1:**
\`\`\`
Input: nums = [10,9,2,5,3,7,101,18]
Output: 4
Explanation: The LIS is [2,3,7,101], therefore the length is 4.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0,1,0,4,4,4,3,4,1]
Output: 2
\`\`\`

**Constraints:**
- 1 <= nums.length <= 2500
- -10^9 <= nums[i] <= 10^9`,
    code: `package main

// LengthOfLIS returns the length of the longest strictly increasing subsequence.
// Time: O(n^2), Space: O(n)
func LengthOfLIS(nums []int) int {
	n := len(nums)
	if n == 0 {
		return 0
	}

	// dp[i] = length of LIS ending at index i
	dp := make([]int, n)
	for i := 0; i < n; i++ {
		dp[i] = 1
	}

	// For each position i
	for i := 1; i < n; i++ {
		// Check all previous positions j
		for j := 0; j < i; j++ {
			// If we can extend the LIS ending at j
			if nums[j] < nums[i] {
				dp[i] = max(dp[i], dp[j]+1)
			}
		}
	}

	// Find the maximum LIS length
	maxLen := 1
	for i := 0; i < n; i++ {
		maxLen = max(maxLen, dp[i])
	}

	return maxLen
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
`,
    testCode: `package main

import "testing"

func TestLengthOfLIS(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example_1",
			nums: []int{10, 9, 2, 5, 3, 7, 101, 18},
			want: 4,
		},
		{
			name: "example_2",
			nums: []int{0, 1, 0, 4, 4, 4, 3, 4, 1},
			want: 2,
		},
		{
			name: "already_sorted",
			nums: []int{1, 2, 3, 4, 5},
			want: 5,
		},
		{
			name: "reverse_sorted",
			nums: []int{5, 4, 3, 2, 1},
			want: 1,
		},
		{
			name: "single_element",
			nums: []int{42},
			want: 1,
		},
		{
			name: "with_duplicates",
			nums: []int{3, 3, 3, 3},
			want: 1,
		},
		{
			name: "negative_numbers",
			nums: []int{-5, -3, -1, 0, 2},
			want: 5,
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
}
`,
    solution: `package main

// LengthOfLIS returns the length of the longest strictly increasing subsequence.
// Time: O(n^2), Space: O(n)
func LengthOfLIS(nums []int) int {
	n := len(nums)
	if n == 0 {
		return 0
	}

	// dp[i] = length of LIS ending at index i
	dp := make([]int, n)
	for i := 0; i < n; i++ {
		dp[i] = 1
	}

	// For each position i
	for i := 1; i < n; i++ {
		// Check all previous positions j
		for j := 0; j < i; j++ {
			// If we can extend the LIS ending at j
			if nums[j] < nums[i] {
				dp[i] = max(dp[i], dp[j]+1)
			}
		}
	}

	// Find the maximum LIS length
	maxLen := 1
	for i := 0; i < n; i++ {
		maxLen = max(maxLen, dp[i])
	}

	return maxLen
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
`,
    hints: [
      'Use dynamic programming where dp[i] represents the length of the LIS ending at index i.',
      'For each position i, look at all previous positions j where nums[j] < nums[i] and take the maximum dp[j] + 1.',
      'The answer is the maximum value in the dp array.',
    ],
    requires: [],
    relatedProblems: ['lc_354_russian_doll_envelopes'],
  },
  {
    id: 'lc_809_letter_combinations_of_phone_number',
    title: 'Letter Combinations of a Phone Number',
    category: 'Recursion',
    difficulty: 'medium',
    order: 809,
    acceptanceRate: 57,
    totalAttempts: 4120,
    tags: ['Recursion', 'Backtracking', 'Interview'],
    description: `Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent (like on a phone keypad).

A mapping of digits to letters (just like on the telephone buttons) is given below:
- 2: "abc"
- 3: "def"
- 4: "ghi"
- 5: "jkl"
- 6: "mno"
- 7: "pqrs"
- 8: "tuv"
- 9: "wxyz"

**Example 1:**
\`\`\`
Input: digits = "23"
Output: ["ad","ae","af","bd","be","bf","cd","ce","cf"]
\`\`\`

**Example 2:**
\`\`\`
Input: digits = "234"
Output: ["adg","adh","adi","aeg","aeh","aei","afg","afh","afi","bdg","bdh","bdi","beg","beh","bei","bfg","bfh","bfi","cdg","cdh","cdi","ceg","ceh","cei","cfg","cfh","cfi"]
\`\`\`

**Constraints:**
- 0 <= digits.length <= 4
- digits[i] is a digit in the range ['2', '9']`,
    code: `package main

// LetterCombinations returns all possible letter combinations for the given digits.
// Time: O(4^n) where n is the number of digits, Space: O(4^n) for output
func LetterCombinations(digits string) []string {
	if len(digits) == 0 {
		return []string{}
	}

	mapping := map[rune]string{
		'2': "abc",
		'3': "def",
		'4': "ghi",
		'5': "jkl",
		'6': "mno",
		'7': "pqrs",
		'8': "tuv",
		'9': "wxyz",
	}

	result := []string{}

	var backtrack func(index int, current string)
	backtrack = func(index int, current string) {
		// Base case: processed all digits
		if index == len(digits) {
			result = append(result, current)
			return
		}

		// Get letters for current digit
		digit := rune(digits[index])
		letters := mapping[digit]

		// Try each letter
		for _, letter := range letters {
			backtrack(index+1, current+string(letter))
		}
	}

	backtrack(0, "")
	return result
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestLetterCombinations(t *testing.T) {
	tests := []struct {
		name   string
		digits string
		want   []string
	}{
		{
			name:   "two_digits",
			digits: "23",
			want: []string{"ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"},
		},
		{
			name:   "empty",
			digits: "",
			want:   []string{},
		},
		{
			name:   "single_digit",
			digits: "2",
			want:   []string{"a", "b", "c"},
		},
		{
			name:   "single_digit_7",
			digits: "7",
			want:   []string{"p", "q", "r", "s"},
		},
		{
			name:   "three_digits",
			digits: "234",
			want: []string{"adg", "adh", "adi", "aeg", "aeh", "aei", "afg", "afh", "afi",
				"bdg", "bdh", "bdi", "beg", "beh", "bei", "bfg", "bfh", "bfi",
				"cdg", "cdh", "cdi", "ceg", "ceh", "cei", "cfg", "cfh", "cfi"},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LetterCombinations(tt.digits)
			if !slices.Equal(got, tt.want) {
				t.Errorf("LetterCombinations(%q) = %v, want %v", tt.digits, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

// LetterCombinations returns all possible letter combinations for the given digits.
// Time: O(4^n) where n is the number of digits, Space: O(4^n) for output
func LetterCombinations(digits string) []string {
	if len(digits) == 0 {
		return []string{}
	}

	mapping := map[rune]string{
		'2': "abc",
		'3': "def",
		'4': "ghi",
		'5': "jkl",
		'6': "mno",
		'7': "pqrs",
		'8': "tuv",
		'9': "wxyz",
	}

	result := []string{}

	var backtrack func(index int, current string)
	backtrack = func(index int, current string) {
		// Base case: processed all digits
		if index == len(digits) {
			result = append(result, current)
			return
		}

		// Get letters for current digit
		digit := rune(digits[index])
		letters := mapping[digit]

		// Try each letter
		for _, letter := range letters {
			backtrack(index+1, current+string(letter))
		}
	}

	backtrack(0, "")
	return result
}
`,
    hints: [
      'Create a mapping from digits to letters (like a phone keypad).',
      'Use backtracking/recursion to explore all combinations.',
      'At each digit, recursively process the next digit with each possible letter for the current digit.',
    ],
    requires: [],
    relatedProblems: ['lc_17_letter_combinations_of_phone_number'],
  },
  {
    id: 'lc_810_kth_largest_element_in_array',
    title: 'Kth Largest Element in an Array',
    category: 'Sorting',
    difficulty: 'medium',
    order: 810,
    acceptanceRate: 65,
    totalAttempts: 3940,
    tags: ['Sorting', 'Heap', 'Interview'],
    description: `Given an integer array \`nums\` and an integer \`k\`, return the kth largest element in the array.

Note that it is the kth largest element in the sorted order, not the kth distinct element.

**Example 1:**
\`\`\`
Input: nums = [3,2,1,5,6,4], k = 2
Output: 5
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,3,1,2,4,5,5,6], k = 4
Output: 4
\`\`\`

**Constraints:**
- 1 <= k <= nums.length <= 10^5
- -10^9 <= nums[i] <= 10^9`,
    code: `package main

import "sort"

// FindKthLargest returns the kth largest element in nums.
// Time: O(n log n) for sorting, Space: O(1) if sorting in-place
func FindKthLargest(nums []int, k int) int {
	// Sort in descending order
	sort.Slice(nums, func(i, j int) bool {
		return nums[i] > nums[j]
	})

	return nums[k-1]
}
`,
    testCode: `package main

import "testing"

func TestFindKthLargest(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want int
	}{
		{
			name: "example_1",
			nums: []int{3, 2, 1, 5, 6, 4},
			k:    2,
			want: 5,
		},
		{
			name: "example_2",
			nums: []int{3, 2, 3, 1, 2, 4, 5, 5, 6},
			k:    4,
			want: 4,
		},
		{
			name: "k_equals_1",
			nums: []int{1, 2, 3, 4, 5},
			k:    1,
			want: 5,
		},
		{
			name: "k_equals_length",
			nums: []int{1, 2, 3, 4, 5},
			k:    5,
			want: 1,
		},
		{
			name: "single_element",
			nums: []int{42},
			k:    1,
			want: 42,
		},
		{
			name: "duplicates",
			nums: []int{5, 5, 5, 5},
			k:    2,
			want: 5,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindKthLargest(tt.nums, tt.k)
			if got != tt.want {
				t.Errorf("FindKthLargest(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

import "sort"

// FindKthLargest returns the kth largest element in nums.
// Time: O(n log n) for sorting, Space: O(1) if sorting in-place
func FindKthLargest(nums []int, k int) int {
	// Sort in descending order
	sort.Slice(nums, func(i, j int) bool {
		return nums[i] > nums[j]
	})

	return nums[k-1]
}
`,
    hints: [
      'The simplest approach is to sort the array in descending order and return the element at index k-1.',
      'For better performance, consider using a min-heap of size k (use heap.Push and heap.Pop).',
      'Another approach: use quickselect algorithm which averages O(n) time.',
    ],
    requires: [],
    relatedProblems: ['lc_215_kth_largest_element_in_array'],
  },
  {
    id: 'lc_811_top_k_frequent_elements',
    title: 'Top K Frequent Elements',
    category: 'Hashing',
    difficulty: 'medium',
    order: 811,
    acceptanceRate: 63,
    totalAttempts: 4650,
    tags: ['Hash Map', 'Heap', 'Interview'],
    description: `Given an integer array \`nums\` and an integer \`k\`, return the \`k\` most frequent elements. You may return the answer in any order.

**Example 1:**
\`\`\`
Input: nums = [1,1,1,2,2,3], k = 2
Output: [1,2]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1], k = 1
Output: [1]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- -10^9 <= nums[i] <= 10^9
- 1 <= k <= number of unique elements
- It is guaranteed that the answer is unique.`,
    code: `package main

// TopKFrequent returns the k most frequent elements in nums.
// Time: O(n log k) where n is length of nums, Space: O(n)
func TopKFrequent(nums []int, k int) []int {
	// Count frequency of each element
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	// Create a bucket array where bucket[i] contains elements with frequency i
	buckets := make([][]int, len(nums)+1)
	for num, count := range freq {
		buckets[count] = append(buckets[count], num)
	}

	// Collect k most frequent elements from highest frequency buckets
	result := []int{}
	for i := len(buckets) - 1; i >= 0 && len(result) < k; i-- {
		for _, num := range buckets[i] {
			if len(result) < k {
				result = append(result, num)
			}
		}
	}

	return result
}
`,
    testCode: `package main

import (
	"slices"
	"sort"
	"testing"
)

func TestTopKFrequent(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want []int
	}{
		{
			name: "example_1",
			nums: []int{1, 1, 1, 2, 2, 3},
			k:    2,
			want: []int{1, 2},
		},
		{
			name: "example_2",
			nums: []int{1},
			k:    1,
			want: []int{1},
		},
		{
			name: "all_same",
			nums: []int{1, 1, 1, 1},
			k:    1,
			want: []int{1},
		},
		{
			name: "k_equals_unique_count",
			nums: []int{1, 2, 3, 4},
			k:    4,
			want: []int{1, 2, 3, 4},
		},
		{
			name: "multiple_frequencies",
			nums: []int{4, 1, 1, 1, 2, 2, 3},
			k:    2,
			want: []int{1, 2},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := TopKFrequent(tt.nums, tt.k)
			sort.Ints(got)
			sort.Ints(tt.want)
			if !slices.Equal(got, tt.want) {
				t.Errorf("TopKFrequent(%v, %d) = %v, want %v", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

// TopKFrequent returns the k most frequent elements in nums.
// Time: O(n log k) where n is length of nums, Space: O(n)
func TopKFrequent(nums []int, k int) []int {
	// Count frequency of each element
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	// Create a bucket array where bucket[i] contains elements with frequency i
	buckets := make([][]int, len(nums)+1)
	for num, count := range freq {
		buckets[count] = append(buckets[count], num)
	}

	// Collect k most frequent elements from highest frequency buckets
	result := []int{}
	for i := len(buckets) - 1; i >= 0 && len(result) < k; i-- {
		for _, num := range buckets[i] {
			if len(result) < k {
				result = append(result, num)
			}
		}
	}

	return result
}
`,
    hints: [
      'Count the frequency of each element using a hash map.',
      'Use bucket sort: create buckets indexed by frequency, where bucket[i] contains all elements with frequency i.',
      'Iterate from highest frequency buckets down to collect k elements.',
    ],
    requires: [],
    relatedProblems: ['lc_347_top_k_frequent_elements'],
  },
  {
    id: 'lc_812_maximum_subarray',
    title: 'Maximum Subarray',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 812,
    acceptanceRate: 69,
    totalAttempts: 5280,
    tags: ['DP', 'Array', 'Interview'],
    description: `Given an integer array \`nums\`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.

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
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- -10^4 <= nums[i] <= 10^4`,
    code: `package main

// MaxSubArray returns the sum of the contiguous subarray with the largest sum.
// Uses Kadane's algorithm for O(n) time complexity
// Time: O(n), Space: O(1)
func MaxSubArray(nums []int) int {
	maxCurrent := nums[0]
	maxGlobal := nums[0]

	for i := 1; i < len(nums); i++ {
		// Either extend the existing subarray or start a new one
		maxCurrent = max(nums[i], maxCurrent+nums[i])
		// Update the global maximum
		maxGlobal = max(maxGlobal, maxCurrent)
	}

	return maxGlobal
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
`,
    testCode: `package main

import "testing"

func TestMaxSubArray(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example_1",
			nums: []int{-2, 1, -3, 4, -1, 2, 1, -5, 4},
			want: 6,
		},
		{
			name: "example_2",
			nums: []int{5, 4, -1, 7, 8},
			want: 23,
		},
		{
			name: "single_positive",
			nums: []int{5},
			want: 5,
		},
		{
			name: "single_negative",
			nums: []int{-5},
			want: -5,
		},
		{
			name: "all_negative",
			nums: []int{-2, -1, -3, -4},
			want: -1,
		},
		{
			name: "all_positive",
			nums: []int{1, 2, 3, 4},
			want: 10,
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
}
`,
    solution: `package main

// MaxSubArray returns the sum of the contiguous subarray with the largest sum.
// Uses Kadane's algorithm for O(n) time complexity
// Time: O(n), Space: O(1)
func MaxSubArray(nums []int) int {
	maxCurrent := nums[0]
	maxGlobal := nums[0]

	for i := 1; i < len(nums); i++ {
		// Either extend the existing subarray or start a new one
		maxCurrent = max(nums[i], maxCurrent+nums[i])
		// Update the global maximum
		maxGlobal = max(maxGlobal, maxCurrent)
	}

	return maxGlobal
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
`,
    hints: [
      'At each position, decide: should I extend the current subarray or start a new one?',
      'Track the maximum sum of a subarray ending at the current position.',
      'Keep track of the overall maximum sum seen so far.',
    ],
    requires: [],
    relatedProblems: ['lc_53_maximum_subarray', 'lc_121_best_time_to_buy_and_sell_stock'],
  },
  {
    id: 'lc_813_merge_k_sorted_lists',
    title: 'Merge K Sorted Lists',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 813,
    acceptanceRate: 45,
    totalAttempts: 3560,
    tags: ['Linked List', 'Heap', 'Interview'],
    description: `You are given an array of \`k\` linked-lists \`lists\`, each linked-list is sorted in ascending order.

Merge all the linked-lists into one sorted linked-list and return it.

**Example 1:**
\`\`\`
Input: lists = [[1,4,5],[1,3,4],[2,6]]
Output: [1,1,2,1,3,4,4,5,6]
\`\`\`

**Example 2:**
\`\`\`
Input: lists = []
Output: []
\`\`\`

**Constraints:**
- k == lists.length
- 0 <= k <= 10^4
- 0 <= lists[i].length <= 500
- -10^4 <= lists[i][j] <= 10^4`,
    code: `package main

type ListNode struct {
	Val  int
	Next *ListNode
}

// MergeKLists merges k sorted linked lists into one sorted list.
// Time: O(n log k) where n is total nodes, Space: O(k) for heap
func MergeKLists(lists []*ListNode) *ListNode {
	if len(lists) == 0 {
		return nil
	}

	// Merge lists recursively using divide-and-conquer
	return mergeHelper(lists, 0, len(lists)-1)
}

func mergeHelper(lists []*ListNode, left, right int) *ListNode {
	if left == right {
		return lists[left]
	}

	if left > right {
		return nil
	}

	mid := (left + right) / 2
	l1 := mergeHelper(lists, left, mid)
	l2 := mergeHelper(lists, mid+1, right)

	return mergeTwoLists(l1, l2)
}

func mergeTwoLists(l1, l2 *ListNode) *ListNode {
	dummy := &ListNode{}
	current := dummy

	for l1 != nil && l2 != nil {
		if l1.Val < l2.Val {
			current.Next = l1
			l1 = l1.Next
		} else {
			current.Next = l2
			l2 = l2.Next
		}
		current = current.Next
	}

	if l1 != nil {
		current.Next = l1
	} else {
		current.Next = l2
	}

	return dummy.Next
}
`,
    testCode: `package main

import (
	"testing"
)

func TestMergeKLists(t *testing.T) {
	tests := []struct {
		name string
		lists []*ListNode
		want []int
	}{
		{
			name: "three_lists",
			lists: []*ListNode{
				createList([]int{1, 4, 5}),
				createList([]int{1, 3, 4}),
				createList([]int{2, 6}),
			},
			want: []int{1, 1, 2, 3, 4, 4, 5, 6},
		},
		{
			name: "empty",
			lists: []*ListNode{},
			want: []int{},
		},
		{
			name: "single_list",
			lists: []*ListNode{
				createList([]int{1, 2, 3}),
			},
			want: []int{1, 2, 3},
		},
		{
			name: "some_empty_lists",
			lists: []*ListNode{
				createList([]int{}),
				createList([]int{1}),
				createList([]int{}),
			},
			want: []int{1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MergeKLists(tt.lists)
			result := toSlice(got)
			if !slicesEqual(result, tt.want) {
				t.Errorf("MergeKLists(...) = %v, want %v", result, tt.want)
			}
		})
	}
}

func createList(vals []int) *ListNode {
	var head *ListNode
	var tail *ListNode
	for _, v := range vals {
		node := &ListNode{Val: v}
		if head == nil {
			head = node
			tail = node
		} else {
			tail.Next = node
			tail = node
		}
	}
	return head
}

func toSlice(head *ListNode) []int {
	var result []int
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func slicesEqual(a, b []int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if a[i] != b[i] {
			return false
		}
	}
	return true
}
`,
    solution: `package main

// MergeKLists merges k sorted linked lists into one sorted list.
// Time: O(n log k) where n is total nodes, Space: O(k) for heap
func MergeKLists(lists []*ListNode) *ListNode {
	if len(lists) == 0 {
		return nil
	}

	// Merge lists recursively using divide-and-conquer
	return mergeHelper(lists, 0, len(lists)-1)
}

func mergeHelper(lists []*ListNode, left, right int) *ListNode {
	if left == right {
		return lists[left]
	}

	if left > right {
		return nil
	}

	mid := (left + right) / 2
	l1 := mergeHelper(lists, left, mid)
	l2 := mergeHelper(lists, mid+1, right)

	return mergeTwoLists(l1, l2)
}

func mergeTwoLists(l1, l2 *ListNode) *ListNode {
	dummy := &ListNode{}
	current := dummy

	for l1 != nil && l2 != nil {
		if l1.Val < l2.Val {
			current.Next = l1
			l1 = l1.Next
		} else {
			current.Next = l2
			l2 = l2.Next
		}
		current = current.Next
	}

	if l1 != nil {
		current.Next = l1
	} else {
		current.Next = l2
	}

	return dummy.Next
}
`,
    hints: [
      'Use divide-and-conquer: merge the first half and second half, then merge the results.',
      'Alternatively, use a min-heap (priority queue) with all the head nodes, always extract minimum.',
      'After extracting a node, push its next node to the heap.',
    ],
    requires: [],
    relatedProblems: ['lc_21_merge_two_sorted_lists'],
  },
  {
    id: 'lc_814_binary_tree_level_order_traversal',
    title: 'Binary Tree Level Order Traversal',
    category: 'Trees',
    difficulty: 'medium',
    order: 814,
    acceptanceRate: 66,
    totalAttempts: 4420,
    tags: ['Tree', 'BFS', 'Interview'],
    description: `Given the \`root\` of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).

**Example 1:**
\`\`\`
Input: root = [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]
\`\`\`

**Example 2:**
\`\`\`
Input: root = [1]
Output: [[1]]
\`\`\`

**Constraints:**
- The number of nodes in the tree is in the range [0, 2000]
- -1000 <= Node.val <= 1000`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

// LevelOrder returns the level order traversal of the binary tree.
// Time: O(n) where n is number of nodes, Space: O(w) where w is max width
func LevelOrder(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}

	result := [][]int{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		levelSize := len(queue)
		level := []int{}

		// Process all nodes at current level
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]

			level = append(level, node.Val)

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}

		result = append(result, level)
	}

	return result
}
`,
    testCode: `package main

import (
	"testing"
)

func TestLevelOrder(t *testing.T) {
	tests := []struct {
		name string
		root *TreeNode
		want [][]int
	}{
		{
			name: "example_1",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{Val: 9},
				Right: &TreeNode{
					Val:   20,
					Left:  &TreeNode{Val: 15},
					Right: &TreeNode{Val: 7},
				},
			},
			want: [][]int{{3}, {9, 20}, {15, 7}},
		},
		{
			name: "single_node",
			root: &TreeNode{Val: 1},
			want: [][]int{{1}},
		},
		{
			name: "empty",
			root: nil,
			want: [][]int{},
		},
		{
			name: "linear_tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
				},
			},
			want: [][]int{{1}, {2}, {3}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LevelOrder(tt.root)
			if !levelOrdersEqual(got, tt.want) {
				t.Errorf("LevelOrder(...) = %v, want %v", got, tt.want)
			}
		})
	}
}

func levelOrdersEqual(a, b [][]int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if len(a[i]) != len(b[i]) {
			return false
		}
		for j := range a[i] {
			if a[i][j] != b[i][j] {
				return false
			}
		}
	}
	return true
}
`,
    solution: `package main

// LevelOrder returns the level order traversal of the binary tree.
// Time: O(n) where n is number of nodes, Space: O(w) where w is max width
func LevelOrder(root *TreeNode) [][]int {
	if root == nil {
		return [][]int{}
	}

	result := [][]int{}
	queue := []*TreeNode{root}

	for len(queue) > 0 {
		levelSize := len(queue)
		level := []int{}

		// Process all nodes at current level
		for i := 0; i < levelSize; i++ {
			node := queue[0]
			queue = queue[1:]

			level = append(level, node.Val)

			if node.Left != nil {
				queue = append(queue, node.Left)
			}
			if node.Right != nil {
				queue = append(queue, node.Right)
			}
		}

		result = append(result, level)
	}

	return result
}
`,
    hints: [
      'Use BFS (breadth-first search) with a queue to traverse level by level.',
      'For each level, process all nodes currently in the queue.',
      'Add children of current level to the queue for the next level.',
    ],
    requires: [],
    relatedProblems: ['lc_107_binary_tree_level_order_traversal_ii'],
  },
  {
    id: 'lc_815_word_break',
    title: 'Word Break',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 815,
    acceptanceRate: 56,
    totalAttempts: 4880,
    tags: ['DP', 'String', 'Interview'],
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
\`\`\`

**Example 3:**
\`\`\`
Input: s = "catsandog", wordDict = ["cat","cats","and","sand","dog"]
Output: false
\`\`\`

**Constraints:**
- 1 <= s.length <= 300
- 1 <= wordDict.length <= 1000
- 1 <= wordDict[i].length <= 20
- s and wordDict[i] consist of only lowercase English letters`,
    code: `package main

// WordBreak returns true if s can be segmented using words from wordDict.
// Time: O(n^2 * m) where n is len(s), m is average word length, Space: O(n)
func WordBreak(s string, wordDict []string) bool {
	// Convert wordDict to a set for O(1) lookup
	wordSet := make(map[string]bool)
	for _, word := range wordDict {
		wordSet[word] = true
	}

	n := len(s)
	// dp[i] = true if s[0:i] can be segmented
	dp := make([]bool, n+1)
	dp[0] = true

	for i := 1; i <= n; i++ {
		// Check all possible last words ending at position i
		for j := 0; j < i; j++ {
			// If s[0:j] can be segmented and s[j:i] is a word
			if dp[j] && wordSet[s[j:i]] {
				dp[i] = true
				break
			}
		}
	}

	return dp[n]
}
`,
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
			name:     "example_1",
			s:        "leetcode",
			wordDict: []string{"leet", "code"},
			want:     true,
		},
		{
			name:     "example_2",
			s:        "applepenapple",
			wordDict: []string{"apple", "pen"},
			want:     true,
		},
		{
			name:     "example_3",
			s:        "catsandog",
			wordDict: []string{"cat", "cats", "and", "sand", "dog"},
			want:     false,
		},
		{
			name:     "single_word",
			s:        "hello",
			wordDict: []string{"hello"},
			want:     true,
		},
		{
			name:     "empty_dict",
			s:        "hello",
			wordDict: []string{},
			want:     false,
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
}
`,
    solution: `package main

// WordBreak returns true if s can be segmented using words from wordDict.
// Time: O(n^2 * m) where n is len(s), m is average word length, Space: O(n)
func WordBreak(s string, wordDict []string) bool {
	// Convert wordDict to a set for O(1) lookup
	wordSet := make(map[string]bool)
	for _, word := range wordDict {
		wordSet[word] = true
	}

	n := len(s)
	// dp[i] = true if s[0:i] can be segmented
	dp := make([]bool, n+1)
	dp[0] = true

	for i := 1; i <= n; i++ {
		// Check all possible last words ending at position i
		for j := 0; j < i; j++ {
			// If s[0:j] can be segmented and s[j:i] is a word
			if dp[j] && wordSet[s[j:i]] {
				dp[i] = true
				break
			}
		}
	}

	return dp[n]
}
`,
    hints: [
      'Use dynamic programming where dp[i] represents if the substring s[0:i] can be segmented.',
      'For each position i, check if any substring s[j:i] is in the dictionary and s[0:j] is already segmentable.',
      'Convert wordDict to a map/set for O(1) lookup time.',
    ],
    requires: [],
    relatedProblems: ['lc_140_word_break_ii'],
  },
  {
    id: 'lc_816_remove_duplicates_sorted_array',
    title: 'Remove Duplicates from Sorted Array',
    category: 'Arrays',
    difficulty: 'medium',
    order: 816,
    acceptanceRate: 60,
    totalAttempts: 3240,
    tags: ['Array', 'Two Pointers', 'Interview'],
    description: `Given an integer array \`nums\` sorted in non-decreasing order, remove some duplicates in-place such that each unique element appears at most twice. Return the number of elements after removal.

Do not allocate extra space for another array; you must do this by modifying the input array in-place with O(1) extra memory.

**Example 1:**
\`\`\`
Input: nums = [1,1,1,2,2,3]
Output: 5, nums = [1,1,2,2,3,_]
Explanation: Your function should return k = 5, with the first five elements of nums being [1,1,2,2,3]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0,0,1,1,1,1,2,3,3]
Output: 7, nums = [0,0,1,1,2,3,3,_,_]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 3 * 10^4
- -10^4 <= nums[i] <= 10^4
- nums is sorted in non-decreasing order`,
    code: `package main

// RemoveDuplicates removes duplicates so each element appears at most twice.
// Modifies the array in-place and returns the new length.
// Time: O(n), Space: O(1)
func RemoveDuplicates(nums []int) int {
	if len(nums) <= 2 {
		return len(nums)
	}

	k := 2 // pointer for placing next valid element

	for i := 2; i < len(nums); i++ {
		// If current element is different from the element 2 positions back
		// it means we can add it (at most 2 occurrences allowed)
		if nums[i] != nums[k-2] {
			nums[k] = nums[i]
			k++
		}
	}

	return k
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestRemoveDuplicates(t *testing.T) {
	tests := []struct {
		name      string
		nums      []int
		want      int
		wantArray []int
	}{
		{
			name:      "example_1",
			nums:      []int{1, 1, 1, 2, 2, 3},
			want:      5,
			wantArray: []int{1, 1, 2, 2, 3},
		},
		{
			name:      "example_2",
			nums:      []int{0, 0, 1, 1, 1, 1, 2, 3, 3},
			want:      7,
			wantArray: []int{0, 0, 1, 1, 2, 3, 3},
		},
		{
			name:      "no_duplicates",
			nums:      []int{1, 2, 3, 4},
			want:      4,
			wantArray: []int{1, 2, 3, 4},
		},
		{
			name:      "single_element",
			nums:      []int{1},
			want:      1,
			wantArray: []int{1},
		},
		{
			name:      "all_same",
			nums:      []int{1, 1, 1, 1},
			want:      2,
			wantArray: []int{1, 1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			numsCopy := make([]int, len(tt.nums))
			copy(numsCopy, tt.nums)
			got := RemoveDuplicates(numsCopy)
			if got != tt.want {
				t.Errorf("RemoveDuplicates(...) returned %d, want %d", got, tt.want)
			}
			if !slices.Equal(numsCopy[:got], tt.wantArray) {
				t.Errorf("RemoveDuplicates(...) modified array to %v, want %v", numsCopy[:got], tt.wantArray)
			}
		})
	}
}
`,
    solution: `package main

// RemoveDuplicates removes duplicates so each element appears at most twice.
// Modifies the array in-place and returns the new length.
// Time: O(n), Space: O(1)
func RemoveDuplicates(nums []int) int {
	if len(nums) <= 2 {
		return len(nums)
	}

	k := 2 // pointer for placing next valid element

	for i := 2; i < len(nums); i++ {
		// If current element is different from the element 2 positions back
		// it means we can add it (at most 2 occurrences allowed)
		if nums[i] != nums[k-2] {
			nums[k] = nums[i]
			k++
		}
	}

	return k
}
`,
    hints: [
      'Use two pointers: one for reading (i) and one for writing (k) the position of next valid element.',
      'Since duplicates are allowed up to 2 times, compare current element with the element 2 positions back.',
      'If they are different, the current element is safe to add.',
    ],
    requires: [],
    relatedProblems: ['lc_26_remove_duplicates_from_sorted_array'],
  },
  {
    id: 'lc_817_course_schedule',
    title: 'Course Schedule',
    category: 'Graphs',
    difficulty: 'medium',
    order: 817,
    acceptanceRate: 55,
    totalAttempts: 4640,
    tags: ['Graph', 'DFS', 'Topological Sort', 'Interview'],
    description: `There are a total of \`numCourses\` courses you have to take, labeled from \`0\` to \`numCourses - 1\`. You are given an array \`prerequisites\` where \`prerequisites[i] = [ai, bi]\` indicates that you must take course \`bi\` first if you want to take course \`ai\`.

Return \`true\` if you can finish all courses. Otherwise, return \`false\`.

**Example 1:**
\`\`\`
Input: numCourses = 2, prerequisites = [[1,0]]
Output: true
Explanation: Take course 0 first, then course 1.
\`\`\`

**Example 2:**
\`\`\`
Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
Output: false
Explanation: Circular dependency detected.
\`\`\`

**Constraints:**
- 1 <= numCourses <= 2000
- 0 <= prerequisites.length <= 5000
- prerequisites[i].length == 2
- 0 <= ai, bi < numCourses
- ai != bi
- All prerequisites[i][ai] are unique`,
    code: `package main

// CanFinish returns true if all courses can be completed without circular dependencies.
// Time: O(n + e) where n is courses, e is prerequisites, Space: O(n + e)
func CanFinish(numCourses int, prerequisites [][]int) bool {
	// Build adjacency list
	adj := make([][]int, numCourses)
	for _, pre := range prerequisites {
		course := pre[0]
		prerequisite := pre[1]
		adj[prerequisite] = append(adj[prerequisite], course)
	}

	// Color: 0 = white (unvisited), 1 = gray (in progress), 2 = black (done)
	color := make([]int, numCourses)

	var hasCycle func(node int) bool
	hasCycle = func(node int) bool {
		if color[node] == 1 {
			return true // Found a back edge (cycle)
		}
		if color[node] == 2 {
			return false // Already processed
		}

		color[node] = 1 // Mark as in progress

		for _, neighbor := range adj[node] {
			if hasCycle(neighbor) {
				return true
			}
		}

		color[node] = 2 // Mark as done
		return false
	}

	// Check all courses for cycles
	for i := 0; i < numCourses; i++ {
		if color[i] == 0 {
			if hasCycle(i) {
				return false
			}
		}
	}

	return true
}
`,
    testCode: `package main

import "testing"

func TestCanFinish(t *testing.T) {
	tests := []struct {
		name          string
		numCourses    int
		prerequisites [][]int
		want          bool
	}{
		{
			name:          "example_1",
			numCourses:    2,
			prerequisites: [][]int{{1, 0}},
			want:          true,
		},
		{
			name:          "example_2",
			numCourses:    2,
			prerequisites: [][]int{{1, 0}, {0, 1}},
			want:          false,
		},
		{
			name:          "single_course",
			numCourses:    1,
			prerequisites: [][]int{},
			want:          true,
		},
		{
			name:          "no_prerequisites",
			numCourses:    3,
			prerequisites: [][]int{},
			want:          true,
		},
		{
			name:          "linear_chain",
			numCourses:    4,
			prerequisites: [][]int{{1, 0}, {2, 1}, {3, 2}},
			want:          true,
		},
		{
			name:          "self_loop",
			numCourses:    1,
			prerequisites: [][]int{{0, 0}},
			want:          false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CanFinish(tt.numCourses, tt.prerequisites)
			if got != tt.want {
				t.Errorf("CanFinish(%d, %v) = %v, want %v", tt.numCourses, tt.prerequisites, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

// CanFinish returns true if all courses can be completed without circular dependencies.
// Time: O(n + e) where n is courses, e is prerequisites, Space: O(n + e)
func CanFinish(numCourses int, prerequisites [][]int) bool {
	// Build adjacency list
	adj := make([][]int, numCourses)
	for _, pre := range prerequisites {
		course := pre[0]
		prerequisite := pre[1]
		adj[prerequisite] = append(adj[prerequisite], course)
	}

	// Color: 0 = white (unvisited), 1 = gray (in progress), 2 = black (done)
	color := make([]int, numCourses)

	var hasCycle func(node int) bool
	hasCycle = func(node int) bool {
		if color[node] == 1 {
			return true // Found a back edge (cycle)
		}
		if color[node] == 2 {
			return false // Already processed
		}

		color[node] = 1 // Mark as in progress

		for _, neighbor := range adj[node] {
			if hasCycle(neighbor) {
				return true
			}
		}

		color[node] = 2 // Mark as done
		return false
	}

	// Check all courses for cycles
	for i := 0; i < numCourses; i++ {
		if color[i] == 0 {
			if hasCycle(i) {
				return false
			}
		}
	}

	return true
}
`,
    hints: [
      'Model this as a directed graph where an edge from b to a means "take b before a".',
      'Detect cycles in the graph using DFS with color coding (white/gray/black).',
      'If any node has a back edge pointing to a gray node, a cycle exists.',
    ],
    requires: [],
    relatedProblems: ['lc_210_course_schedule_ii'],
  },
  {
    id: 'lc_818_rotate_image',
    title: 'Rotate Image',
    category: 'Arrays',
    difficulty: 'medium',
    order: 818,
    acceptanceRate: 61,
    totalAttempts: 3890,
    tags: ['Array', 'Matrix', 'Interview'],
    description: `You are given an \`n x n\` 2D matrix \`matrix\` representing an image, rotate the image by 90 degrees (clockwise).

You have to rotate the image in-place, which means you have to modify the input 2D matrix directly. DO NOT allocate another 2D matrix and do the rotation.

**Example 1:**
\`\`\`
Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]
Output: [[7,4,1],[8,5,2],[9,6,3]]
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = [[5,1],[2,3]]
Output: [[2,5],[3,1]]
\`\`\`

**Constraints:**
- n == matrix.length == matrix[i].length
- 1 <= n <= 20
- -1000 <= matrix[i][j] <= 1000`,
    code: `package main

// Rotate rotates the matrix 90 degrees clockwise in-place.
// Time: O(n^2), Space: O(1)
func Rotate(matrix [][]int) {
	n := len(matrix)

	// Transpose the matrix
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
		}
	}

	// Reverse each row
	for i := 0; i < n; i++ {
		for j := 0; j < n/2; j++ {
			matrix[i][j], matrix[i][n-1-j] = matrix[i][n-1-j], matrix[i][j]
		}
	}
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestRotate(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]int
		want   [][]int
	}{
		{
			name: "3x3",
			matrix: [][]int{
				{1, 2, 3},
				{4, 5, 6},
				{7, 8, 9},
			},
			want: [][]int{
				{7, 4, 1},
				{8, 5, 2},
				{9, 6, 3},
			},
		},
		{
			name: "2x2",
			matrix: [][]int{
				{5, 1},
				{2, 3},
			},
			want: [][]int{
				{2, 5},
				{3, 1},
			},
		},
		{
			name: "1x1",
			matrix: [][]int{
				{1},
			},
			want: [][]int{
				{1},
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			matrix := make([][]int, len(tt.matrix))
			for i := range tt.matrix {
				matrix[i] = make([]int, len(tt.matrix[i]))
				copy(matrix[i], tt.matrix[i])
			}
			Rotate(matrix)
			for i := range matrix {
				if !slices.Equal(matrix[i], tt.want[i]) {
					t.Errorf("Rotate(...) = %v, want %v", matrix, tt.want)
					return
				}
			}
		})
	}
}
`,
    solution: `package main

// Rotate rotates the matrix 90 degrees clockwise in-place.
// Time: O(n^2), Space: O(1)
func Rotate(matrix [][]int) {
	n := len(matrix)

	// Transpose the matrix
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
		}
	}

	// Reverse each row
	for i := 0; i < n; i++ {
		for j := 0; j < n/2; j++ {
			matrix[i][j], matrix[i][n-1-j] = matrix[i][n-1-j], matrix[i][j]
		}
	}
}
`,
    hints: [
      'Think about what happens to each element: (i, j) becomes (j, n-1-i) after a 90-degree clockwise rotation.',
      'A simpler approach: transpose the matrix (swap element at (i,j) with (j,i)), then reverse each row.',
      'Alternatively, rotate the matrix layer by layer from the outside in.',
    ],
    requires: [],
    relatedProblems: ['lc_48_rotate_image'],
  },
  {
    id: 'lc_819_container_with_most_water',
    title: 'Container With Most Water',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 819,
    acceptanceRate: 62,
    totalAttempts: 4360,
    tags: ['Array', 'Two Pointers', 'Interview'],
    description: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the ith line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store.

Notice that you may not slant the container.

**Example 1:**
\`\`\`
Input: height = [1,8,6,2,5,4,8,3,7]
Output: 49
Explanation: The vertical lines are at indices 1 and 8. The container can hold 49 units of water.
\`\`\`

**Example 2:**
\`\`\`
Input: height = [1,1]
Output: 1
\`\`\`

**Constraints:**
- n == height.length
- 2 <= n <= 10^5
- 0 <= height[i] <= 10^4`,
    code: `package main

// MaxArea returns the maximum area of water that can be contained.
// Time: O(n), Space: O(1)
func MaxArea(height []int) int {
	left := 0
	right := len(height) - 1
	maxArea := 0

	for left < right {
		// Calculate area with current two pointers
		width := right - left
		h := min(height[left], height[right])
		area := width * h
		maxArea = max(maxArea, area)

		// Move the pointer with smaller height inward
		// because moving the taller pointer can only decrease area
		if height[left] < height[right] {
			left++
		} else {
			right--
		}
	}

	return maxArea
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
}
`,
    testCode: `package main

import "testing"

func TestMaxArea(t *testing.T) {
	tests := []struct {
		name   string
		height []int
		want   int
	}{
		{
			name:   "example_1",
			height: []int{1, 8, 6, 2, 5, 4, 8, 3, 7},
			want:   49,
		},
		{
			name:   "example_2",
			height: []int{1, 1},
			want:   1,
		},
		{
			name:   "increasing",
			height: []int{1, 2, 3, 4, 5},
			want:   8,
		},
		{
			name:   "decreasing",
			height: []int{5, 4, 3, 2, 1},
			want:   8,
		},
		{
			name:   "tall_ends",
			height: []int{10, 1, 1, 1, 10},
			want:   40,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxArea(tt.height)
			if got != tt.want {
				t.Errorf("MaxArea(%v) = %d, want %d", tt.height, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

// MaxArea returns the maximum area of water that can be contained.
// Time: O(n), Space: O(1)
func MaxArea(height []int) int {
	left := 0
	right := len(height) - 1
	maxArea := 0

	for left < right {
		// Calculate area with current two pointers
		width := right - left
		h := min(height[left], height[right])
		area := width * h
		maxArea = max(maxArea, area)

		// Move the pointer with smaller height inward
		// because moving the taller pointer can only decrease area
		if height[left] < height[right] {
			left++
		} else {
			right--
		}
	}

	return maxArea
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
}
`,
    hints: [
      'Use two pointers starting from both ends of the array.',
      'The area is calculated as width * min(height[left], height[right]).',
      'Always move the pointer pointing to the shorter line inward, as moving the taller one can only make the area smaller.',
    ],
    requires: [],
    relatedProblems: ['lc_11_container_with_most_water'],
  },
  {
    id: 'lc_820_find_the_duplicate_number',
    title: 'Find the Duplicate Number',
    category: 'Arrays',
    difficulty: 'medium',
    order: 820,
    acceptanceRate: 58,
    totalAttempts: 4750,
    tags: ['Array', 'Floyd Cycle', 'Interview'],
    description: `Given an array of integers \`nums\` containing \`n + 1\` integers where each integer is in the range [1, n] inclusive.

There is only one repeated number in \`nums\`, but it is repeated more than once. Return the repeated number.

You must solve the problem without modifying the array \`nums\` and using only O(1) extra space.

**Example 1:**
\`\`\`
Input: nums = [1,3,4,2,2]
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,1,3,4,2]
Output: 3
\`\`\`

**Constraints:**
- 1 <= n <= 10^5
- nums.length == n + 1
- 1 <= nums[i] <= n
- All the integers in nums appear only once except for one integer which appears two or more times.`,
    code: `package main

// FindDuplicate returns the repeated number in nums using Floyd's cycle detection.
// Time: O(n), Space: O(1)
func FindDuplicate(nums []int) int {
	// Treat array as a linked list:
	// nums[i] is the value at position i
	// We follow the chain: start -> nums[start] -> nums[nums[start]] -> ...

	// Phase 1: Detect cycle using slow and fast pointers
	slow := nums[0]
	fast := nums[0]

	// Move slow by 1, fast by 2 until they meet
	for {
		slow = nums[slow]
		fast = nums[nums[fast]]
		if slow == fast {
			break
		}
	}

	// Phase 2: Find cycle start (the duplicate number)
	// Reset slow to start, keep fast at meeting point
	slow = nums[0]
	for slow != fast {
		slow = nums[slow]
		fast = nums[fast]
	}

	return slow
}
`,
    testCode: `package main

import "testing"

func TestFindDuplicate(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example_1",
			nums: []int{1, 3, 4, 2, 2},
			want: 2,
		},
		{
			name: "example_2",
			nums: []int{3, 1, 3, 4, 2},
			want: 3,
		},
		{
			name: "duplicate_at_start",
			nums: []int{1, 1, 2},
			want: 1,
		},
		{
			name: "duplicate_at_end",
			nums: []int{2, 5, 9, 4, 3, 5, 8, 7, 1, 6},
			want: 5,
		},
		{
			name: "many_duplicates",
			nums: []int{1, 4, 4, 2, 4},
			want: 4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindDuplicate(tt.nums)
			if got != tt.want {
				t.Errorf("FindDuplicate(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}

func TestFindDuplicateLarge(t *testing.T) {
	// Test with larger array
	nums := make([]int, 1000)
	for i := 0; i < 1000; i++ {
		nums[i] = (i % 999) + 1
	}
	got := FindDuplicate(nums)
	if got < 1 || got > 999 {
		t.Errorf("FindDuplicate(large) = %d, expected in range [1, 999]", got)
	}
}
`,
    solution: `package main

// FindDuplicate returns the repeated number in nums using Floyd's cycle detection.
// Time: O(n), Space: O(1)
func FindDuplicate(nums []int) int {
	// Treat array as a linked list:
	// nums[i] is the value at position i
	// We follow the chain: start -> nums[start] -> nums[nums[start]] -> ...

	// Phase 1: Detect cycle using slow and fast pointers
	slow := nums[0]
	fast := nums[0]

	// Move slow by 1, fast by 2 until they meet
	for {
		slow = nums[slow]
		fast = nums[nums[fast]]
		if slow == fast {
			break
		}
	}

	// Phase 2: Find cycle start (the duplicate number)
	// Reset slow to start, keep fast at meeting point
	slow = nums[0]
	for slow != fast {
		slow = nums[slow]
		fast = nums[fast]
	}

	return slow
}
`,
    hints: [
      'Think of the array as a linked list where index i points to index nums[i].',
      'Use Floyd\'s cycle detection algorithm: if there\'s a duplicate, there must be a cycle.',
      'Find the cycle start using two phases: first detect the cycle, then find where it starts.',
    ],
    requires: [],
    relatedProblems: ['lc_287_find_the_duplicate_number'],
  },
]
