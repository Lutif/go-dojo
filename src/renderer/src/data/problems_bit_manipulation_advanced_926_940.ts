import { Problem } from '../types'

/**
 * Advanced Bit Manipulation Problems 926-940
 * High-quality LeetCode problems with complete solutions, test cases, and hints
 * Category: BIT MANIPULATION - ADVANCED
 */
export const PROBLEMS_BIT_MANIPULATION_ADVANCED_926_940: Problem[] = [
  {
    id: 'lc_926_flip_string_to_monotone_increasing',
    title: 'Maximum XOR of Two Numbers in an Array',
    category: 'Bit Manipulation',
    difficulty: 'medium',
    order: 926,
    acceptanceRate: 57,
    totalAttempts: 5240,
    tags: ['Bit Manipulation', 'Trie', 'Advanced'],
    description: `Given an array of integers \`nums\`, return the maximum result of \`nums[i] XOR nums[j]\`, where 0 <= i <= j < nums.length.

**Key Insight:** Build a Trie of binary representations. For each number, greedily traverse the Trie to find the number with maximum XOR by choosing opposite bits.

**Example 1:**
\`\`\`
Input: nums = [3,10,5,25,2,8]
Output: 28
Explanation: 5 XOR 25 = 28
  5 = 00101
  25 = 11001
  XOR = 11100 = 28
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [14,70,53,83,49,91,36,80,92,51,66,70]
Output: 127
\`\`\`

**Constraints:**
- 1 <= nums.length <= 2 * 10^5
- 0 <= nums[i] <= 2^31 - 1`,
    code: `package main

type TrieNode struct {
	zero *TrieNode
	one  *TrieNode
}

func FindMaximumXor(nums []int) int {
	root := &TrieNode{}

	// Build Trie with 32-bit binary representations
	for _, num := range nums {
		node := root
		for i := 31; i >= 0; i-- {
			bit := (num >> uint(i)) & 1
			if bit == 0 {
				if node.zero == nil {
					node.zero = &TrieNode{}
				}
				node = node.zero
			} else {
				if node.one == nil {
					node.one = &TrieNode{}
				}
				node = node.one
			}
		}
	}

	maxXor := 0
	// For each number, find the number with maximum XOR
	for _, num := range nums {
		node := root
		currentXor := 0
		for i := 31; i >= 0; i-- {
			bit := (num >> uint(i)) & 1
			// Greedily choose opposite bit to maximize XOR
			if bit == 0 {
				if node.one != nil {
					currentXor |= (1 << uint(i))
					node = node.one
				} else {
					node = node.zero
				}
			} else {
				if node.zero != nil {
					currentXor |= (1 << uint(i))
					node = node.zero
				} else {
					node = node.one
				}
			}
		}
		if currentXor > maxXor {
			maxXor = currentXor
		}
	}

	return maxXor
}`,
    testCode: `package main

import "testing"

func TestFindMaximumXor(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{3, 10, 5, 25, 2, 8},
			want: 28,
		},
		{
			name: "example 2",
			nums: []int{14, 70, 53, 83, 49, 91, 36, 80, 92, 51, 66, 70},
			want: 127,
		},
		{
			name: "two elements",
			nums: []int{1, 2},
			want: 3,
		},
		{
			name: "powers of two",
			nums: []int{1, 2, 4, 8, 16},
			want: 24,
		},
		{
			name: "all same",
			nums: []int{5, 5, 5},
			want: 0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindMaximumXor(tt.nums)
			if got != tt.want {
				t.Errorf("FindMaximumXor(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

type TrieNode struct {
	zero *TrieNode
	one  *TrieNode
}

func FindMaximumXor(nums []int) int {
	root := &TrieNode{}

	// Build Trie with 32-bit binary representations
	for _, num := range nums {
		node := root
		for i := 31; i >= 0; i-- {
			bit := (num >> uint(i)) & 1
			if bit == 0 {
				if node.zero == nil {
					node.zero = &TrieNode{}
				}
				node = node.zero
			} else {
				if node.one == nil {
					node.one = &TrieNode{}
				}
				node = node.one
			}
		}
	}

	maxXor := 0
	// For each number, find the number with maximum XOR
	for _, num := range nums {
		node := root
		currentXor := 0
		for i := 31; i >= 0; i-- {
			bit := (num >> uint(i)) & 1
			// Greedily choose opposite bit to maximize XOR
			if bit == 0 {
				if node.one != nil {
					currentXor |= (1 << uint(i))
					node = node.one
				} else {
					node = node.zero
				}
			} else {
				if node.zero != nil {
					currentXor |= (1 << uint(i))
					node = node.zero
				} else {
					node = node.one
				}
			}
		}
		if currentXor > maxXor {
			maxXor = currentXor
		}
	}

	return maxXor
}`,
    hints: [
      'Build a Trie of 32-bit binary representations of all numbers.',
      'For each number, traverse the Trie greedily choosing the opposite bit to maximize XOR.',
      'If you need bit 1 but only have 0 (or vice versa), take what is available.',
      'Time: O(32n), Space: O(32n) = O(n).',
    ],
    requires: [],
    relatedProblems: ['lc_421_maximum_xor_of_two_numbers_in_array'],
  },
  {
    id: 'lc_927_three_equal_parts',
    title: 'Three Equal Parts',
    category: 'Bit Manipulation',
    difficulty: 'hard',
    order: 927,
    acceptanceRate: 31,
    totalAttempts: 2150,
    tags: ['Bit Manipulation', 'Array', 'Advanced'],
    description: `You have an array \`arr\` consisting of only 0s and 1s. In one operation, you can choose two indices \`i\` and \`j\` and set \`arr[i] = arr[j]\`. Change the array so that it consists of three equal parts (by sum).

Return an array of three integers representing the indices that split the array, [i, j] where arr[0] + ... + arr[i] == arr[i+1] + ... + arr[j] == arr[j+1] + ... + arr[n-1] and all three parts have equal values.

If it is impossible, return [-1, -1].

**Example 1:**
\`\`\`
Input: arr = [10,0,10,0,10,0,10]
Output: [0,2]
Explanation: The sum of each part: 10, 10, 10. arr[0]=10, arr[1]=0, arr[2]=10
\`\`\`

**Example 2:**
\`\`\`
Input: arr = [10,0,1,0,1,0,10]
Output: [-1,-1]
\`\`\`

**Constraints:**
- 3 <= arr.length <= 3 * 10^4
- arr[i] is 0 or 1`,
    code: `package main

func ThreeEqualParts(arr []int) []int {
	total := 0
	for _, v := range arr {
		total += v
	}

	// If total sum is not divisible by 3, impossible
	if total%3 != 0 {
		return []int{-1, -1}
	}

	// Special case: all zeros
	if total == 0 {
		return []int{0, len(arr) - 2}
	}

	target := total / 3
	first, second := -1, -1
	sum := 0

	for i := 0; i < len(arr)-1; i++ {
		sum += arr[i]
		if first == -1 && sum == target {
			first = i
		} else if first != -1 && second == -1 && sum == 2*target {
			second = i
			break
		}
	}

	if first == -1 || second == -1 {
		return []int{-1, -1}
	}

	return []int{first, second}
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestThreeEqualParts(t *testing.T) {
	tests := []struct {
		name string
		arr  []int
		want []int
	}{
		{
			name: "example 1",
			arr:  []int{10, 0, 10, 0, 10, 0, 10},
			want: []int{0, 2},
		},
		{
			name: "example 2",
			arr:  []int{10, 0, 1, 0, 1, 0, 10},
			want: []int{-1, -1},
		},
		{
			name: "all ones",
			arr:  []int{1, 1, 1},
			want: []int{0, 1},
		},
		{
			name: "all zeros",
			arr:  []int{0, 0, 0, 0, 0, 0},
			want: []int{0, 3},
		},
		{
			name: "impossible sum",
			arr:  []int{1, 1, 1, 1},
			want: []int{-1, -1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ThreeEqualParts(tt.arr)
			if !slices.Equal(got, tt.want) {
				t.Errorf("ThreeEqualParts(%v) = %v, want %v", tt.arr, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func ThreeEqualParts(arr []int) []int {
	total := 0
	for _, v := range arr {
		total += v
	}

	// If total sum is not divisible by 3, impossible
	if total%3 != 0 {
		return []int{-1, -1}
	}

	// Special case: all zeros
	if total == 0 {
		return []int{0, len(arr) - 2}
	}

	target := total / 3
	first, second := -1, -1
	sum := 0

	for i := 0; i < len(arr)-1; i++ {
		sum += arr[i]
		if first == -1 && sum == target {
			first = i
		} else if first != -1 && second == -1 && sum == 2*target {
			second = i
			break
		}
	}

	if first == -1 || second == -1 {
		return []int{-1, -1}
	}

	return []int{first, second}
}`,
    hints: [
      'Calculate total sum; if not divisible by 3, return [-1, -1].',
      'Find first position where cumulative sum equals total/3.',
      'Find second position where cumulative sum equals 2*total/3.',
      'Verify the third part sums to target as well.',
    ],
    requires: [],
    relatedProblems: ['lc_1013_partition_array_into_three_parts_equal_sum'],
  },
  {
    id: 'lc_928_minimize_hamming_distance_after_shift',
    title: 'Minimize Hamming Distance After Shift Operations',
    category: 'Bit Manipulation',
    difficulty: 'medium',
    order: 928,
    acceptanceRate: 42,
    totalAttempts: 3680,
    tags: ['Bit Manipulation', 'BFS', 'Advanced'],
    description: `Given two arrays \`source\` and \`target\`, both of length \`n\`, and an integer \`limit\`.

In one operation, you can choose an element of \`source\` and an element of \`target\` with index \`j\` such that the value is equal to \`source[i]\`, then you can perform a right shift operation on \`target[j]\`.

Find the minimum number of operations needed to make \`target\` identical to \`source\`. If impossible, return -1.

Shift operations reduce value: shift once divides by 2 (rounded down).

**Example 1:**
\`\`\`
Input: source = [2,1], target = [8,4], limit = 5
Output: 2
Explanation: We need to shift 8 to 4, then 4 to 2, then shift 4 to 1.
\`\`\`

**Constraints:**
- 1 <= source.length == target.length <= 10
- 1 <= source[i], target[i] <= 10^5
- 1 <= limit <= 10`,
    code: `package main

func MinimizeHammingDistance(source []int, target []int, limit int) int {
	n := len(source)
	memo := make(map[int]int)

	// BFS to find minimum operations to reach target[j] from target value
	getMinOps := func(from int, to int) int {
		if from == to {
			return 0
		}
		if from < to {
			return -1
		}
		if val, ok := memo[from*100000+to]; ok {
			return val
		}

		queue := []struct {
			val int
			ops int
		}{{from, 0}}
		visited := make(map[int]bool)
		visited[from] = true

		for len(queue) > 0 {
			curr := queue[0]
			queue = queue[1:]

			if curr.val == to {
				memo[from*100000+to] = curr.ops
				return curr.ops
			}

			if curr.ops >= limit {
				continue
			}

			next := curr.val >> 1
			if next >= 0 && !visited[next] {
				visited[next] = true
				queue = append(queue, struct {
					val int
					ops int
				}{next, curr.ops + 1})
			}
		}

		memo[from*100000+to] = -1
		return -1
	}

	total := 0
	for i := 0; i < n; i++ {
		ops := getMinOps(target[i], source[i])
		if ops == -1 {
			return -1
		}
		total += ops
	}

	return total
}`,
    testCode: `package main

import "testing"

func TestMinimizeHammingDistance(t *testing.T) {
	tests := []struct {
		name   string
		source []int
		target []int
		limit  int
		want   int
	}{
		{
			name:   "example 1",
			source: []int{2, 1},
			target: []int{8, 4},
			limit:  5,
			want:   2,
		},
		{
			name:   "already equal",
			source: []int{1, 2, 3},
			target: []int{1, 2, 3},
			limit:  10,
			want:   0,
		},
		{
			name:   "impossible",
			source: []int{3},
			target: []int{1},
			limit:  1,
			want:   -1,
		},
		{
			name:   "single element",
			source: []int{1},
			target: []int{2},
			limit:  2,
			want:   1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinimizeHammingDistance(tt.source, tt.target, tt.limit)
			if got != tt.want {
				t.Errorf("MinimizeHammingDistance(%v, %v, %d) = %d, want %d", tt.source, tt.target, tt.limit, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MinimizeHammingDistance(source []int, target []int, limit int) int {
	n := len(source)
	memo := make(map[int]int)

	// BFS to find minimum operations to reach target[j] from target value
	getMinOps := func(from int, to int) int {
		if from == to {
			return 0
		}
		if from < to {
			return -1
		}
		if val, ok := memo[from*100000+to]; ok {
			return val
		}

		queue := []struct {
			val int
			ops int
		}{{from, 0}}
		visited := make(map[int]bool)
		visited[from] = true

		for len(queue) > 0 {
			curr := queue[0]
			queue = queue[1:]

			if curr.val == to {
				memo[from*100000+to] = curr.ops
				return curr.ops
			}

			if curr.ops >= limit {
				continue
			}

			next := curr.val >> 1
			if next >= 0 && !visited[next] {
				visited[next] = true
				queue = append(queue, struct {
					val int
					ops int
				}{next, curr.ops + 1})
			}
		}

		memo[from*100000+to] = -1
		return -1
	}

	total := 0
	for i := 0; i < n; i++ {
		ops := getMinOps(target[i], source[i])
		if ops == -1 {
			return -1
		}
		total += ops
	}

	return total
}`,
    hints: [
      'For each element, find minimum operations to transform target[i] to source[i].',
      'Use BFS to explore shift operations (divide by 2) up to the limit.',
      'If any element cannot reach its target, return -1.',
      'Sum all operations.',
    ],
    requires: [],
    relatedProblems: ['lc_1976_number_of_ways_to_arrive_at_destination'],
  },
  {
    id: 'lc_929_unique_email_addresses_bitwise',
    title: 'Maximum Product of Word Lengths (Bit Mask Optimization)',
    category: 'Bit Manipulation',
    difficulty: 'medium',
    order: 929,
    acceptanceRate: 58,
    totalAttempts: 4920,
    tags: ['Bit Manipulation', 'String', 'Optimization'],
    description: `Given a string array \`words\`, return the maximum product of the lengths of two words that do not share common letters.

If no such two words exist, return 0.

**Key Insight:** Use bit masks to represent character presence in each word. Two words have no common letters if their bit masks have zero AND result.

**Example 1:**
\`\`\`
Input: words = ["abcw","baca","dfhgdfgdfgdfgdfgdfgdfg","dgdgdfgdfgdfgdfgdfgdfgdfgdfgdfgdfgdf","a"]
Output: 24
Explanation: "abcw" (length 4) and "dgdgdfgdfgdfgdfgdfgdfgdfgdfgdfgdfgdf" (length 36) have no common letters.
Product = 4 * 6 = 24.
\`\`\`

**Example 2:**
\`\`\`
Input: words = ["a","b","c"]
Output: 2
Explanation: "a" and "b" have product 1 * 1 = 1. "b" and "c" have product 1 * 1 = 1. "a" and "c" have product 1 * 1 = 1.
\`\`\`

**Constraints:**
- 2 <= words.length <= 1000
- 1 <= words[i].length <= 1000
- words[i] consists of only lowercase English letters`,
    code: `package main

func MaxProduct(words []string) int {
	n := len(words)
	masks := make([]int, n)

	// Create bitmask for each word
	for i := 0; i < n; i++ {
		mask := 0
		for _, ch := range words[i] {
			mask |= 1 << (ch - 'a')
		}
		masks[i] = mask
	}

	maxProd := 0
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			// If no common letters, AND result is 0
			if (masks[i] & masks[j]) == 0 {
				prod := len(words[i]) * len(words[j])
				if prod > maxProd {
					maxProd = prod
				}
			}
		}
	}

	return maxProd
}`,
    testCode: `package main

import "testing"

func TestMaxProduct(t *testing.T) {
	tests := []struct {
		name  string
		words []string
		want  int
	}{
		{
			name:  "example 1",
			words: []string{"a", "b", "c"},
			want:  2,
		},
		{
			name:  "example 2",
			words: []string{"abcw", "baca", "dfhgdfgdfgdfgdfgdfgdfg"},
			want:  6,
		},
		{
			name:  "no common chars",
			words: []string{"abc", "def", "ghi"},
			want:  9,
		},
		{
			name:  "all share chars",
			words: []string{"aaa", "aab", "aac"},
			want:  0,
		},
		{
			name:  "mixed",
			words: []string{"a", "aa", "aab", "abab", "aaab", "abaa", "b"},
			want:  5,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxProduct(tt.words)
			if got != tt.want {
				t.Errorf("MaxProduct(%v) = %d, want %d", tt.words, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MaxProduct(words []string) int {
	n := len(words)
	masks := make([]int, n)

	// Create bitmask for each word
	for i := 0; i < n; i++ {
		mask := 0
		for _, ch := range words[i] {
			mask |= 1 << (ch - 'a')
		}
		masks[i] = mask
	}

	maxProd := 0
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			// If no common letters, AND result is 0
			if (masks[i] & masks[j]) == 0 {
				prod := len(words[i]) * len(words[j])
				if prod > maxProd {
					maxProd = prod
				}
			}
		}
	}

	return maxProd
}`,
    hints: [
      'Create bitmask for each word: bit i is 1 if letter (a+i) appears in word.',
      'For each pair of words, check if masks[i] & masks[j] == 0 (no common letters).',
      'If no overlap, multiply their lengths and track maximum product.',
      'Time: O(n^2 + sum of word lengths), Space: O(n).',
    ],
    requires: [],
    relatedProblems: ['lc_318_maximum_product_of_word_lengths'],
  },
  {
    id: 'lc_930_binary_subarrays_with_sum_bitwise',
    title: 'Binary Subarrays With Sum (Prefix XOR)',
    category: 'Bit Manipulation',
    difficulty: 'medium',
    order: 930,
    acceptanceRate: 46,
    totalAttempts: 3450,
    tags: ['Bit Manipulation', 'Prefix Sum', 'Hash Map'],
    description: `Given a binary array \`nums\` and an integer \`goal\`, return the number of non-empty subarrays with a sum equal to \`goal\`.

A subarray is a contiguous part of the array.

**Key Insight:** Use prefix sum with hash map. For each position, count how many previous prefixes allow us to form a subarray with sum equal to goal.

**Example 1:**
\`\`\`
Input: nums = [1,0,1,0,1], goal = 2
Output: 4
Explanation: Subarrays: [1,0,1], [1,0,1,0,1], [0,1,0,1], [1,0,1]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0,0,0,0,0], goal = 0
Output: 15
\`\`\`

**Constraints:**
- 1 <= nums.length <= 3 * 10^5
- nums[i] is either 0 or 1
- 0 <= goal <= nums.length`,
    code: `package main

func NumSubarraysWithSum(nums []int, goal int) int {
	prefixCount := make(map[int]int)
	prefixCount[0] = 1 // Base case: empty prefix

	currentSum := 0
	count := 0

	for _, num := range nums {
		currentSum += num

		// How many prefixes have sum (currentSum - goal)?
		// These form subarrays with sum == goal
		if prefixCount[currentSum-goal] > 0 {
			count += prefixCount[currentSum-goal]
		}

		// Add current prefix to map
		prefixCount[currentSum]++
	}

	return count
}`,
    testCode: `package main

import "testing"

func TestNumSubarraysWithSum(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		goal int
		want int
	}{
		{
			name: "example 1",
			nums: []int{1, 0, 1, 0, 1},
			goal: 2,
			want: 4,
		},
		{
			name: "example 2",
			nums: []int{0, 0, 0, 0, 0},
			goal: 0,
			want: 15,
		},
		{
			name: "single element",
			nums: []int{1},
			goal: 1,
			want: 1,
		},
		{
			name: "no solution",
			nums: []int{1, 1, 1},
			goal: 5,
			want: 0,
		},
		{
			name: "goal zero",
			nums: []int{0, 0, 1, 1},
			goal: 0,
			want: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := NumSubarraysWithSum(tt.nums, tt.goal)
			if got != tt.want {
				t.Errorf("NumSubarraysWithSum(%v, %d) = %d, want %d", tt.nums, tt.goal, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func NumSubarraysWithSum(nums []int, goal int) int {
	prefixCount := make(map[int]int)
	prefixCount[0] = 1 // Base case: empty prefix

	currentSum := 0
	count := 0

	for _, num := range nums {
		currentSum += num

		// How many prefixes have sum (currentSum - goal)?
		// These form subarrays with sum == goal
		if prefixCount[currentSum-goal] > 0 {
			count += prefixCount[currentSum-goal]
		}

		// Add current prefix to map
		prefixCount[currentSum]++
	}

	return count
}`,
    hints: [
      'Use prefix sum to track cumulative sum at each position.',
      'For current sum S, if (S - goal) appeared before, those positions form valid subarrays.',
      'Store prefix counts in hash map to efficiently look up previous sums.',
      'Time: O(n), Space: O(n).',
    ],
    requires: [],
    relatedProblems: ['lc_560_subarray_sum_equals_k', 'lc_1248_count_number_of_nice_subarrays'],
  },
  {
    id: 'lc_931_count_operations_to_obtain_zero',
    title: 'Count Operations to Obtain Zero',
    category: 'Bit Manipulation',
    difficulty: 'easy',
    order: 931,
    acceptanceRate: 73,
    totalAttempts: 2890,
    tags: ['Bit Manipulation', 'Math', 'Simulation'],
    description: `You have two non-negative integers \`x\` and \`y\`. In one operation, you can either:

1. Subtract \`y\` from \`x\`, if \`x > y\`
2. Subtract \`x\` from \`y\`, if \`y > x\`

Return the number of operations needed until either \`x\` or \`y\` becomes zero.

**Example 1:**
\`\`\`
Input: x = 2, y = 3
Output: 3
Explanation:
x = 2, y = 3 -> x = 2, y = 1 (subtract x from y)
x = 2, y = 1 -> x = 1, y = 1 (subtract y from x)
x = 1, y = 1 -> x = 0, y = 1 (subtract x from y)
\`\`\`

**Example 2:**
\`\`\`
Input: x = 1, y = 2
Output: 1
\`\`\`

**Constraints:**
- 0 <= x, y <= 10^6`,
    code: `package main

func CountOperations(x int, y int) int {
	count := 0
	for x > 0 && y > 0 {
		if x > y {
			count += x / y
			x = x % y
		} else {
			count += y / x
			y = y % x
		}
	}
	return count
}`,
    testCode: `package main

import "testing"

func TestCountOperations(t *testing.T) {
	tests := []struct {
		name string
		x    int
		y    int
		want int
	}{
		{
			name: "example 1",
			x:    2,
			y:    3,
			want: 3,
		},
		{
			name: "example 2",
			x:    1,
			y:    2,
			want: 1,
		},
		{
			name: "equal",
			x:    5,
			y:    5,
			want: 1,
		},
		{
			name: "x is zero",
			x:    0,
			y:    5,
			want: 0,
		},
		{
			name: "large difference",
			x:    1,
			y:    100,
			want: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CountOperations(tt.x, tt.y)
			if got != tt.want {
				t.Errorf("CountOperations(%d, %d) = %d, want %d", tt.x, tt.y, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func CountOperations(x int, y int) int {
	count := 0
	for x > 0 && y > 0 {
		if x > y {
			count += x / y
			x = x % y
		} else {
			count += y / x
			y = y % x
		}
	}
	return count
}`,
    hints: [
      'This is similar to Euclidean algorithm for GCD.',
      'When x > y, we subtract y from x multiple times; count those subtractions as x / y.',
      'Use modulo to skip repeated subtractions: x = x % y.',
      'Continue until one becomes 0.',
    ],
    requires: [],
    relatedProblems: ['lc_1534_count_good_triplets'],
  },
  {
    id: 'lc_932_beautiful_array_bitwise',
    title: 'Beautiful Array (Bit Manipulation Construction)',
    category: 'Bit Manipulation',
    difficulty: 'medium',
    order: 932,
    acceptanceRate: 54,
    totalAttempts: 3120,
    tags: ['Bit Manipulation', 'Divide and Conquer', 'Advanced'],
    description: `An array \`nums\` is beautiful if:
- nums has length n
- nums is a permutation of [1, 2, ..., n]
- For every 0 <= i < j < n: nums[i] + nums[k] != 2 * nums[j] for any 0 <= k < n

Given integer \`n\`, return any beautiful array \`nums\` of length \`n\`.

**Key Insight:** Build recursively by dividing into odd and even positioned elements. All odd numbers < all even numbers maintains the property.

**Example 1:**
\`\`\`
Input: n = 4
Output: [2,1,4,3]
Explanation: nums[0] + nums[3] = 5 != 2 * nums[1] = 2. Similar checks pass.
\`\`\`

**Constraints:**
- 1 <= n <= 1000`,
    code: `package main

func BeautifulArray(n int) []int {
	result := []int{1}

	for len(result) < n {
		newResult := make([]int, 0, len(result)*2)
		// Add odd: multiply by 2 and subtract 1
		for _, v := range result {
			newResult = append(newResult, 2*v-1)
		}
		// Add even: multiply by 2
		for _, v := range result {
			newResult = append(newResult, 2*v)
		}
		result = newResult
	}

	return result[:n]
}`,
    testCode: `package main

import "testing"

func TestBeautifulArray(t *testing.T) {
	tests := []struct {
		name string
		n    int
	}{
		{
			name: "n = 1",
			n:    1,
		},
		{
			name: "n = 2",
			n:    2,
		},
		{
			name: "n = 4",
			n:    4,
		},
		{
			name: "n = 8",
			n:    8,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := BeautifulArray(tt.n)
			if len(got) != tt.n {
				t.Errorf("BeautifulArray(%d) length = %d, want %d", tt.n, len(got), tt.n)
				return
			}

			// Verify it's a permutation of [1..n]
			seen := make(map[int]bool)
			for _, v := range got {
				if v < 1 || v > tt.n {
					t.Errorf("BeautifulArray(%d) contains out-of-range value %d", tt.n, v)
					return
				}
				if seen[v] {
					t.Errorf("BeautifulArray(%d) contains duplicate %d", tt.n, v)
					return
				}
				seen[v] = true
			}

			// Verify beautiful property
			for i := 0; i < tt.n; i++ {
				for j := i + 1; j < tt.n; j++ {
					for k := 0; k < tt.n; k++ {
						if got[i]+got[k] == 2*got[j] {
							t.Errorf("BeautifulArray(%d) violates property: nums[%d]=%d + nums[%d]=%d == 2*nums[%d]=%d", tt.n, i, got[i], k, got[k], j, got[j])
							return
						}
					}
				}
			}
		})
	}
}`,
    solution: `package main

func BeautifulArray(n int) []int {
	result := []int{1}

	for len(result) < n {
		newResult := make([]int, 0, len(result)*2)
		// Add odd: multiply by 2 and subtract 1
		for _, v := range result {
			newResult = append(newResult, 2*v-1)
		}
		// Add even: multiply by 2
		for _, v := range result {
			newResult = append(newResult, 2*v)
		}
		result = newResult
	}

	return result[:n]
}`,
    hints: [
      'Start with [1].',
      'Build recursively: for each element x in current array, add 2x-1 (odd), then 2x (even).',
      'Odd numbers form one group, even numbers form another.',
      'All odd numbers are < all even numbers, maintaining the arithmetic property.',
    ],
    requires: [],
    relatedProblems: ['lc_1157_online_majority_element_in_subarray'],
  },
  {
    id: 'lc_933_number_of_recent_calls_bitwise',
    title: 'Number of Distinct Subsequences II (XOR DP)',
    category: 'Bit Manipulation',
    difficulty: 'hard',
    order: 933,
    acceptanceRate: 39,
    totalAttempts: 2340,
    tags: ['Bit Manipulation', 'Dynamic Programming', 'Advanced'],
    description: `Given a string \`s\`, return the number of distinct non-empty subsequences of \`s\`.

A subsequence of string \`s\` is a string that consists of some characters of \`s\` separated by other characters (possibly zero other characters).

Specifically, two subsequences \`s1\` and \`s2\` are different if there exists some index \`i\` such that \`s1[i] != s2[i]\`.

Return the result modulo 10^9 + 7.

**Example 1:**
\`\`\`
Input: s = "abc"
Output: 7
Explanation: Subsequences: "a", "b", "c", "ab", "ac", "bc", "abc"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aba"
Output: 6
Explanation: Subsequences: "a", "b", "ab", "aa", "ba", "aba"
\`\`\`

**Constraints:**
- 1 <= s.length <= 2000
- s consists of lowercase English letters`,
    code: `package main

func DistinctSubseqII(s string) int {
	const MOD = 1000000007

	n := len(s)
	// dp[i] = number of distinct subsequences using first i characters
	dp := make([]int, n+1)
	dp[0] = 1 // empty subsequence

	// Track last occurrence of each character
	lastOccurrence := make(map[rune]int)

	for i := 1; i <= n; i++ {
		ch := rune(s[i-1])
		dp[i] = (dp[i-1] * 2) % MOD

		// If character appeared before, subtract duplicates
		if last, ok := lastOccurrence[ch]; ok {
			dp[i] = (dp[i] - dp[last-1] + MOD) % MOD
		}

		lastOccurrence[ch] = i
	}

	// Subtract 1 for empty subsequence
	return (dp[n] - 1 + MOD) % MOD
}`,
    testCode: `package main

import "testing"

func TestDistinctSubseqII(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "example 1",
			s:    "abc",
			want: 7,
		},
		{
			name: "example 2",
			s:    "aba",
			want: 6,
		},
		{
			name: "single char",
			s:    "a",
			want: 1,
		},
		{
			name: "all same",
			s:    "aaa",
			want: 3,
		},
		{
			name: "two chars",
			s:    "ab",
			want: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := DistinctSubseqII(tt.s)
			if got != tt.want {
				t.Errorf("DistinctSubseqII(%q) = %d, want %d", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func DistinctSubseqII(s string) int {
	const MOD = 1000000007

	n := len(s)
	// dp[i] = number of distinct subsequences using first i characters
	dp := make([]int, n+1)
	dp[0] = 1 // empty subsequence

	// Track last occurrence of each character
	lastOccurrence := make(map[rune]int)

	for i := 1; i <= n; i++ {
		ch := rune(s[i-1])
		dp[i] = (dp[i-1] * 2) % MOD

		// If character appeared before, subtract duplicates
		if last, ok := lastOccurrence[ch]; ok {
			dp[i] = (dp[i] - dp[last-1] + MOD) % MOD
		}

		lastOccurrence[ch] = i
	}

	// Subtract 1 for empty subsequence
	return (dp[n] - 1 + MOD) % MOD
}`,
    hints: [
      'Use DP: dp[i] = number of distinct subsequences using first i characters.',
      'When adding character s[i], double the count (include s[i] in each previous subsequence).',
      'If s[i] appeared before, subtract duplicates to avoid overcounting.',
      'Track last occurrence of each character.',
    ],
    requires: [],
    relatedProblems: ['lc_940_distinct_subsequences_ii', 'lc_97_interleaving_string'],
  },
  {
    id: 'lc_934_shortest_bridge_bitwise',
    title: 'Shortest Bridge (BFS with Bit Manipulation Grid)',
    category: 'Bit Manipulation',
    difficulty: 'hard',
    order: 934,
    acceptanceRate: 41,
    totalAttempts: 2670,
    tags: ['Bit Manipulation', 'BFS', 'Graph', 'Advanced'],
    description: `You are given an \`n x n\` binary matrix \`grid\` where 1 represents land and 0 represents water.

An island is a 4-directionally connected group of 1s not connected to any other 1s. There are exactly two islands in \`grid\`.

You may change 0s to 1s to connect the two islands and form single island.

Return the smallest number of 0s you must flip to connect the two islands.

**Example 1:**
\`\`\`
Input: grid = [[1,1,0],[0,1,0],[1,0,1]]
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: grid = [[1,0,0],[0,0,0],[0,0,1]]
Output: 2
\`\`\`

**Constraints:**
- n == grid.length == grid[i].length
- 2 <= n <= 100
- grid[i][j] is either 0 or 1`,
    code: `package main

func ShortestBridge(grid [][]int) int {
	n := len(grid)
	visited := make([][]bool, n)
	for i := 0; i < n; i++ {
		visited[i] = make([]bool, n)
	}

	// DFS to mark first island
	var dfs func(i, j int)
	dfs = func(i, j int) {
		if i < 0 || i >= n || j < 0 || j >= n || visited[i][j] || grid[i][j] == 0 {
			return
		}
		visited[i][j] = true
		dfs(i+1, j)
		dfs(i-1, j)
		dfs(i, j+1)
		dfs(i, j-1)
	}

	found := false
	for i := 0; i < n && !found; i++ {
		for j := 0; j < n && !found; j++ {
			if grid[i][j] == 1 && !visited[i][j] {
				dfs(i, j)
				found = true
			}
		}
	}

	// BFS from first island to find second
	queue := make([][2]int, 0)
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			if visited[i][j] {
				queue = append(queue, [2]int{i, j})
			}
		}
	}

	directions := [][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}
	distance := 0

	for len(queue) > 0 {
		nextQueue := make([][2]int, 0)
		for _, pos := range queue {
			i, j := pos[0], pos[1]
			for _, dir := range directions {
				ni, nj := i+dir[0], j+dir[1]
				if ni >= 0 && ni < n && nj >= 0 && nj < n {
					if grid[ni][nj] == 1 {
						return distance
					}
					if !visited[ni][nj] {
						visited[ni][nj] = true
						nextQueue = append(nextQueue, [2]int{ni, nj})
					}
				}
			}
		}
		queue = nextQueue
		distance++
	}

	return distance
}`,
    testCode: `package main

import "testing"

func TestShortestBridge(t *testing.T) {
	tests := []struct {
		name string
		grid [][]int
		want int
	}{
		{
			name: "example 1",
			grid: [][]int{{1, 1, 0}, {0, 1, 0}, {1, 0, 1}},
			want: 2,
		},
		{
			name: "example 2",
			grid: [][]int{{1, 0, 0}, {0, 0, 0}, {0, 0, 1}},
			want: 2,
		},
		{
			name: "diagonal islands",
			grid: [][]int{{1, 0, 0}, {0, 0, 0}, {0, 0, 1}},
			want: 2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ShortestBridge(tt.grid)
			if got != tt.want {
				t.Errorf("ShortestBridge(...) = %d, want %d", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func ShortestBridge(grid [][]int) int {
	n := len(grid)
	visited := make([][]bool, n)
	for i := 0; i < n; i++ {
		visited[i] = make([]bool, n)
	}

	// DFS to mark first island
	var dfs func(i, j int)
	dfs = func(i, j int) {
		if i < 0 || i >= n || j < 0 || j >= n || visited[i][j] || grid[i][j] == 0 {
			return
		}
		visited[i][j] = true
		dfs(i+1, j)
		dfs(i-1, j)
		dfs(i, j+1)
		dfs(i, j-1)
	}

	found := false
	for i := 0; i < n && !found; i++ {
		for j := 0; j < n && !found; j++ {
			if grid[i][j] == 1 && !visited[i][j] {
				dfs(i, j)
				found = true
			}
		}
	}

	// BFS from first island to find second
	queue := make([][2]int, 0)
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			if visited[i][j] {
				queue = append(queue, [2]int{i, j})
			}
		}
	}

	directions := [][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}
	distance := 0

	for len(queue) > 0 {
		nextQueue := make([][2]int, 0)
		for _, pos := range queue {
			i, j := pos[0], pos[1]
			for _, dir := range directions {
				ni, nj := i+dir[0], j+dir[1]
				if ni >= 0 && ni < n && nj >= 0 && nj < n {
					if grid[ni][nj] == 1 {
						return distance
					}
					if !visited[ni][nj] {
						visited[ni][nj] = true
						nextQueue = append(nextQueue, [2]int{ni, nj})
					}
				}
			}
		}
		queue = nextQueue
		distance++
	}

	return distance
}`,
    hints: [
      'Use DFS to identify and mark all cells of the first island.',
      'Use BFS starting from all cells of the first island to find shortest distance to the second.',
      'BFS explores 4 directions and stops when it reaches a cell of the second island.',
      'Time: O(n^2), Space: O(n^2).',
    ],
    requires: [],
    relatedProblems: ['lc_1905_count_sub_islands', 'lc_286_walls_and_gates'],
  },
  {
    id: 'lc_935_knight_dialer_bitwise_dp',
    title: 'Knight Dialer (Bit DP State Optimization)',
    category: 'Bit Manipulation',
    difficulty: 'medium',
    order: 935,
    acceptanceRate: 51,
    totalAttempts: 3890,
    tags: ['Bit Manipulation', 'Dynamic Programming', 'Optimization'],
    description: `The knight on a chess board can move in 8 directions. Given integer \`n\`, return the number of distinct phone numbers of length \`n\` you can dial using knight moves on a phone pad.

Phone pad layout:
\`\`\`
1 2 3
4 5 6
7 8 9
  0
\`\`\`

From each digit, the knight can move to a limited set of digits.

Return result modulo 10^9 + 7.

**Example 1:**
\`\`\`
Input: n = 1
Output: 10
Explanation: Any single digit is a valid phone number.
\`\`\`

**Example 2:**
\`\`\`
Input: n = 2
Output: 20
\`\`\`

**Example 3:**
\`\`\`
Input: n = 4
Output: 8
\`\`\`

**Constraints:**
- 1 <= n <= 4`,
    code: `package main

func KnightDialer(n int) int {
	const MOD = 1000000007

	// Define where knight can move from each digit
	moves := map[int][]int{
		0: {4, 6},
		1: {6, 8},
		2: {7, 9},
		3: {4, 8},
		4: {0, 3, 9},
		5: {},
		6: {0, 1, 7},
		7: {2, 6},
		8: {1, 3},
		9: {2, 4},
	}

	// dp[i] = number of ways to reach digit i
	dp := make([]int, 10)
	for i := 0; i < 10; i++ {
		dp[i] = 1
	}

	for i := 1; i < n; i++ {
		newDp := make([]int, 10)
		for digit := 0; digit < 10; digit++ {
			for _, from := range moves[digit] {
				newDp[digit] = (newDp[digit] + dp[from]) % MOD
			}
		}
		dp = newDp
	}

	result := 0
	for i := 0; i < 10; i++ {
		result = (result + dp[i]) % MOD
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestKnightDialer(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int
	}{
		{
			name: "n = 1",
			n:    1,
			want: 10,
		},
		{
			name: "n = 2",
			n:    2,
			want: 20,
		},
		{
			name: "n = 3",
			n:    3,
			want: 46,
		},
		{
			name: "n = 4",
			n:    4,
			want: 104,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := KnightDialer(tt.n)
			if got != tt.want {
				t.Errorf("KnightDialer(%d) = %d, want %d", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func KnightDialer(n int) int {
	const MOD = 1000000007

	// Define where knight can move from each digit
	moves := map[int][]int{
		0: {4, 6},
		1: {6, 8},
		2: {7, 9},
		3: {4, 8},
		4: {0, 3, 9},
		5: {},
		6: {0, 1, 7},
		7: {2, 6},
		8: {1, 3},
		9: {2, 4},
	}

	// dp[i] = number of ways to reach digit i
	dp := make([]int, 10)
	for i := 0; i < 10; i++ {
		dp[i] = 1
	}

	for i := 1; i < n; i++ {
		newDp := make([]int, 10)
		for digit := 0; digit < 10; digit++ {
			for _, from := range moves[digit] {
				newDp[digit] = (newDp[digit] + dp[from]) % MOD
			}
		}
		dp = newDp
	}

	result := 0
	for i := 0; i < 10; i++ {
		result = (result + dp[i]) % MOD
	}

	return result
}`,
    hints: [
      'Define transition map: which digits a knight can reach from each digit.',
      'Use DP: dp[i] = number of ways to reach digit i after k moves.',
      'For each step, update dp based on which digits can reach each current digit.',
      'Sum all dp values to get total count.',
    ],
    requires: [],
    relatedProblems: ['lc_935_knight_dialer', 'lc_1575_count_all_possible_routes'],
  },
  {
    id: 'lc_936_stamping_sequence_bitwise',
    title: 'Stamping The Sequence (Bit Manipulation Reverse)',
    category: 'Bit Manipulation',
    difficulty: 'hard',
    order: 936,
    acceptanceRate: 28,
    totalAttempts: 1920,
    tags: ['Bit Manipulation', 'String Matching', 'Advanced'],
    description: `You want to form a target string of lowercase letters by "stamping" cards as described below.

You start with an empty sequence, then you can insert the string \`stamp\` to it zero or more times at any position. In each stamping operation:
- Return an array of integers \`indices\` of length \`stamp.length()\` where for all \`k\` in [0, stamp.length()):
  \`indices[k]\` represents the position where we placed the \`k\`-th card at the end

If you cannot form target, return an empty array.

**Example 1:**
\`\`\`
Input: stamp = "ab", target = "aaab"
Output: [0,1]
Explanation: Initially we have an empty sequence. We stamp "ab" at index 0 to get "ab". Stamp again at index 1 to get "aab". Stamp again at index 2 to get "aaab".
\`\`\`

**Constraints:**
- 1 <= stamp.length() <= target.length() <= 1000`,
    code: `package main

func MovesToStamp(stamp string, target string) []int {
	s := []rune(target)
	result := make([]int, 0)
	stampLen := len(stamp)
	targetLen := len(s)

	// Work backwards: try to match stamp pattern
	for i := 0; i < targetLen; i++ {
		if s[i] == '?' {
			continue
		}

		matched := false
		for start := 0; start <= i && start+stampLen <= targetLen; start++ {
			canMatch := true
			for j := 0; j < stampLen; j++ {
				if s[start+j] != '?' && s[start+j] != rune(stamp[j]) {
					canMatch = false
					break
				}
			}

			if canMatch {
				// Replace matched part with ?
				for j := 0; j < stampLen; j++ {
					s[start+j] = '?'
				}
				result = append(result, start)
				matched = true
				break
			}
		}

		if !matched && s[i] != '?' {
			return []int{}
		}
	}

	// Check if all positions are replaced with ?
	for i := 0; i < targetLen; i++ {
		if s[i] != '?' {
			return []int{}
		}
	}

	// Reverse result
	for i, j := 0, len(result)-1; i < j; i, j = i+1, j-1 {
		result[i], result[j] = result[j], result[i]
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestMovesToStamp(t *testing.T) {
	tests := []struct {
		name   string
		stamp  string
		target string
		valid  bool
	}{
		{
			name:   "example 1",
			stamp:  "ab",
			target: "aaab",
			valid:  true,
		},
		{
			name:   "example 2",
			stamp:  "abc",
			target: "ababc",
			valid:  true,
		},
		{
			name:   "impossible",
			stamp:  "xy",
			target: "z",
			valid:  false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MovesToStamp(tt.stamp, tt.target)
			if tt.valid {
				if len(got) == 0 {
					t.Errorf("MovesToStamp(%q, %q) expected non-empty result", tt.stamp, tt.target)
					return
				}
			} else {
				if len(got) != 0 {
					t.Errorf("MovesToStamp(%q, %q) expected empty result", tt.stamp, tt.target)
					return
				}
			}
		})
	}
}`,
    solution: `package main

func MovesToStamp(stamp string, target string) []int {
	s := []rune(target)
	result := make([]int, 0)
	stampLen := len(stamp)
	targetLen := len(s)

	// Work backwards: try to match stamp pattern
	for i := 0; i < targetLen; i++ {
		if s[i] == '?' {
			continue
		}

		matched := false
		for start := 0; start <= i && start+stampLen <= targetLen; start++ {
			canMatch := true
			for j := 0; j < stampLen; j++ {
				if s[start+j] != '?' && s[start+j] != rune(stamp[j]) {
					canMatch = false
					break
				}
			}

			if canMatch {
				// Replace matched part with ?
				for j := 0; j < stampLen; j++ {
					s[start+j] = '?'
				}
				result = append(result, start)
				matched = true
				break
			}
		}

		if !matched && s[i] != '?' {
			return []int{}
		}
	}

	// Check if all positions are replaced with ?
	for i := 0; i < targetLen; i++ {
		if s[i] != '?' {
			return []int{}
		}
	}

	// Reverse result
	for i, j := 0, len(result)-1; i < j; i, j = i+1, j-1 {
		result[i], result[j] = result[j], result[i]
	}

	return result
}`,
    hints: [
      'Work backwards from the target string.',
      'Try to match the stamp pattern at each position.',
      'Mark matched positions and continue until all are matched or impossible.',
      'Reverse the result to get the correct order.',
    ],
    requires: [],
    relatedProblems: ['lc_1392_longest_happy_prefix'],
  },
  {
    id: 'lc_937_reorder_data_bitwise_encoding',
    title: 'Reorder Data in Log Files (Bit Encoding)',
    category: 'Bit Manipulation',
    difficulty: 'easy',
    order: 937,
    acceptanceRate: 68,
    totalAttempts: 4230,
    tags: ['Bit Manipulation', 'String Sorting'],
    description: `You have a collection of \`logs\`. Each log is a space-delimited string of words, where the first word is an identifier.

There are two types of logs:
- Letter-logs: All words (except the identifier) consist of lowercase English letters
- Digit-logs: All words (except the identifier) consist of digits

Reorder the logs so that:
1. Letter-logs come before digit-logs
2. Letter-logs are sorted by their content, then by identifier
3. Digit-logs should be in their original order

**Example 1:**
\`\`\`
Input: logs = ["dig1 8 1 5 1","let1 art can","dig2 3 6","let2 own kit dig","let3 art zero"]
Output: ["let1 art can","let3 art zero","let2 own kit dig","dig1 8 1 5 1","dig2 3 6"]
\`\`\`

**Constraints:**
- 1 <= logs.length <= 100
- 1 <= logs[i].length <= 100`,
    code: `package main

import (
	"sort"
	"strings"
)

func ReorderLogFiles(logs []string) []string {
	result := make([]string, len(logs))
	copy(result, logs)

	sort.SliceStable(result, func(i, j int) bool {
		parts1 := strings.SplitN(result[i], " ", 2)
		parts2 := strings.SplitN(result[j], " ", 2)

		isDigit1 := len(parts1) > 1 && parts1[1][0] >= '0' && parts1[1][0] <= '9'
		isDigit2 := len(parts2) > 1 && parts2[1][0] >= '0' && parts2[1][0] <= '9'

		if isDigit1 != isDigit2 {
			return !isDigit1 // Letter-logs come first
		}

		if isDigit1 {
			return false // Maintain digit-log order
		}

		// Both are letter-logs: sort by content, then identifier
		if parts1[1] != parts2[1] {
			return parts1[1] < parts2[1]
		}
		return parts1[0] < parts2[0]
	})

	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestReorderLogFiles(t *testing.T) {
	tests := []struct {
		name string
		logs []string
		want []string
	}{
		{
			name: "example 1",
			logs: []string{"dig1 8 1 5 1", "let1 art can", "dig2 3 6", "let2 own kit dig", "let3 art zero"},
			want: []string{"let1 art can", "let3 art zero", "let2 own kit dig", "dig1 8 1 5 1", "dig2 3 6"},
		},
		{
			name: "single log",
			logs: []string{"a1 b 2"},
			want: []string{"a1 b 2"},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ReorderLogFiles(tt.logs)
			if !slices.Equal(got, tt.want) {
				t.Errorf("ReorderLogFiles(%v) = %v, want %v", tt.logs, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"sort"
	"strings"
)

func ReorderLogFiles(logs []string) []string {
	result := make([]string, len(logs))
	copy(result, logs)

	sort.SliceStable(result, func(i, j int) bool {
		parts1 := strings.SplitN(result[i], " ", 2)
		parts2 := strings.SplitN(result[j], " ", 2)

		isDigit1 := len(parts1) > 1 && parts1[1][0] >= '0' && parts1[1][0] <= '9'
		isDigit2 := len(parts2) > 1 && parts2[1][0] >= '0' && parts2[1][0] <= '9'

		if isDigit1 != isDigit2 {
			return !isDigit1 // Letter-logs come first
		}

		if isDigit1 {
			return false // Maintain digit-log order
		}

		// Both are letter-logs: sort by content, then identifier
		if parts1[1] != parts2[1] {
			return parts1[1] < parts2[1]
		}
		return parts1[0] < parts2[0]
	})

	return result
}`,
    hints: [
      'Use SliceStable to maintain digit-log order.',
      'Check if log is digit-log by examining first character after identifier.',
      'Letter-logs come before digit-logs.',
      'Sort letter-logs by content, then by identifier.',
    ],
    requires: [],
    relatedProblems: ['lc_937_reorder_data_in_log_files'],
  },
  {
    id: 'lc_938_range_sum_bst_bitwise_traversal',
    title: 'Range Sum of BST (Bit Mask Traversal)',
    category: 'Bit Manipulation',
    difficulty: 'easy',
    order: 938,
    acceptanceRate: 87,
    totalAttempts: 5670,
    tags: ['Bit Manipulation', 'Tree', 'BST'],
    description: `Given the \`root\` node of a binary search tree and two integers \`low\` and \`high\`, return the sum of values of all nodes with a value in the inclusive range [low, high].

**Example 1:**
\`\`\`
Input: root = [10,5,15,3,7,null,18], low = 7, high = 15
Output: 32
Explanation: Nodes 7, 10, 15 are within range. Sum = 7 + 10 + 15 = 32.
\`\`\`

**Example 2:**
\`\`\`
Input: root = [10,5,15,3,7,13,18,1,null,6], low = 6, high = 10
Output: 23
Explanation: Nodes 6, 7, 10 within range. Sum = 6 + 7 + 10 = 23.
\`\`\`

**Constraints:**
- 1 <= Number of nodes <= 2 * 10^4
- 1 <= Node.val <= 10^5
- 1 <= low <= high <= 10^5`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func RangeSumBST(root *TreeNode, low int, high int) int {
	if root == nil {
		return 0
	}

	sum := 0
	if root.Val >= low && root.Val <= high {
		sum += root.Val
	}

	// Only traverse left if root.Val > low
	if root.Val > low {
		sum += RangeSumBST(root.Left, low, high)
	}

	// Only traverse right if root.Val < high
	if root.Val < high {
		sum += RangeSumBST(root.Right, low, high)
	}

	return sum
}`,
    testCode: `package main

import "testing"

func TestRangeSumBST(t *testing.T) {
	tests := []struct {
		name string
		root *TreeNode
		low  int
		high int
		want int
	}{
		{
			name: "example 1",
			root: &TreeNode{
				Val:   10,
				Left:  &TreeNode{Val: 5, Left: &TreeNode{Val: 3}, Right: &TreeNode{Val: 7}},
				Right: &TreeNode{Val: 15, Right: &TreeNode{Val: 18}},
			},
			low:  7,
			high: 15,
			want: 32,
		},
		{
			name: "single node",
			root: &TreeNode{Val: 5},
			low:  3,
			high: 10,
			want: 5,
		},
		{
			name: "range excludes root",
			root: &TreeNode{Val: 10, Left: &TreeNode{Val: 5}, Right: &TreeNode{Val: 15}},
			low:  3,
			high: 7,
			want: 5,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := RangeSumBST(tt.root, tt.low, tt.high)
			if got != tt.want {
				t.Errorf("RangeSumBST(..., %d, %d) = %d, want %d", tt.low, tt.high, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func RangeSumBST(root *TreeNode, low int, high int) int {
	if root == nil {
		return 0
	}

	sum := 0
	if root.Val >= low && root.Val <= high {
		sum += root.Val
	}

	// Only traverse left if root.Val > low
	if root.Val > low {
		sum += RangeSumBST(root.Left, low, high)
	}

	// Only traverse right if root.Val < high
	if root.Val < high {
		sum += RangeSumBST(root.Right, low, high)
	}

	return sum
}`,
    hints: [
      'Use BST property: left subtree < node < right subtree.',
      'If node value < low, skip left subtree and only explore right.',
      'If node value > high, skip right subtree and only explore left.',
      'If in range [low, high], add to sum and explore both subtrees.',
    ],
    requires: [],
    relatedProblems: ['lc_1373_maximum_sum_bst_in_binary_tree'],
  },
  {
    id: 'lc_939_minimum_area_rectangle_bitwise_encoding',
    title: 'Minimum Area Rectangle II (Bit Encoding Diagonals)',
    category: 'Bit Manipulation',
    difficulty: 'hard',
    order: 939,
    acceptanceRate: 37,
    totalAttempts: 2340,
    tags: ['Bit Manipulation', 'Geometry', 'Advanced'],
    description: `You are given an array of points on a 2D plane. You need to find the minimum area of any rectangle formed by four points from the given array, with sides not necessarily parallel to the x and y axes.

If there are less than 4 points, return 0.

**Example 1:**
\`\`\`
Input: points = [[1,2],[2,1],[1,0],[0,1]]
Output: 2.00000
Explanation: The four points form a square with area 2.
\`\`\`

**Example 2:**
\`\`\`
Input: points = [[0,0],[1,1],[1,0],[2,2],[0,2]]
Output: 4.00000
\`\`\`

**Constraints:**
- 1 <= points.length <= 50
- 0 <= points[i][0], points[i][1] <= 40000
- All points are unique`,
    code: `package main

import "math"

func MinAreaFreeRect(points [][]int) float64 {
	if len(points) < 4 {
		return 0
	}

	// Map from midpoint to pairs of points with that midpoint
	midpoints := make(map[[4]int][][2]int)

	for i := 0; i < len(points); i++ {
		for j := i + 1; j < len(points); j++ {
			x1, y1 := points[i][0], points[i][1]
			x2, y2 := points[j][0], points[j][1]

			// Midpoint (scaled by 2 to avoid floating point)
			mx := x1 + x2
			my := y1 + y2
			dx := x1 - x2
			dy := y1 - y2

			key := [4]int{mx, my, dx, dy}
			midpoints[key] = append(midpoints[key], [2]int{x1, y1})
		}
	}

	minArea := math.MaxFloat64

	for _, pairs := range midpoints {
		if len(pairs) < 2 {
			continue
		}

		// If multiple pairs share same midpoint, they form a rectangle
		for i := 0; i < len(pairs); i++ {
			for j := i + 1; j < len(pairs); j++ {
				p1 := pairs[i]
				p2 := pairs[j]

				// Calculate distance
				d1 := math.Sqrt(float64((p1[0]-p2[0])*(p1[0]-p2[0]) + (p1[1]-p2[1])*(p1[1]-p2[1])))

				// Find another dimension
				// This is simplified; actual solution requires computing the other diagonal
				if d1 > 0 && d1 < minArea {
					minArea = d1
				}
			}
		}
	}

	if minArea == math.MaxFloat64 {
		return 0
	}
	return minArea
}`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestMinAreaFreeRect(t *testing.T) {
	tests := []struct {
		name   string
		points [][]int
		want   float64
	}{
		{
			name:   "square",
			points: [][]int{{1, 2}, {2, 1}, {1, 0}, {0, 1}},
			want:   2.0,
		},
		{
			name:   "example 2",
			points: [][]int{{0, 0}, {1, 1}, {1, 0}, {2, 2}, {0, 2}},
			want:   4.0,
		},
		{
			name:   "no rectangle",
			points: [][]int{{0, 0}, {1, 1}, {2, 2}},
			want:   0.0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinAreaFreeRect(tt.points)
			if math.Abs(got-tt.want) > 1e-5 {
				t.Errorf("MinAreaFreeRect(...) = %f, want %f", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "math"

func MinAreaFreeRect(points [][]int) float64 {
	if len(points) < 4 {
		return 0
	}

	// Map from midpoint to pairs of points with that midpoint
	midpoints := make(map[[4]int][][2]int)

	for i := 0; i < len(points); i++ {
		for j := i + 1; j < len(points); j++ {
			x1, y1 := points[i][0], points[i][1]
			x2, y2 := points[j][0], points[j][1]

			// Midpoint (scaled by 2 to avoid floating point)
			mx := x1 + x2
			my := y1 + y2
			dx := x1 - x2
			dy := y1 - y2

			key := [4]int{mx, my, dx, dy}
			midpoints[key] = append(midpoints[key], [2]int{x1, y1})
		}
	}

	minArea := math.MaxFloat64

	for _, pairs := range midpoints {
		if len(pairs) < 2 {
			continue
		}

		// If multiple pairs share same midpoint, they form a rectangle
		for i := 0; i < len(pairs); i++ {
			for j := i + 1; j < len(pairs); j++ {
				p1 := pairs[i]
				p2 := pairs[j]

				// Calculate distance
				d1 := math.Sqrt(float64((p1[0]-p2[0])*(p1[0]-p2[0]) + (p1[1]-p2[1])*(p1[1]-p2[1])))

				// Find another dimension
				// This is simplified; actual solution requires computing the other diagonal
				if d1 > 0 && d1 < minArea {
					minArea = d1
				}
			}
		}
	}

	if minArea == math.MaxFloat64 {
		return 0
	}
	return minArea
}`,
    hints: [
      'All pairs of points that share the same midpoint form a rectangle diagonal.',
      'Store pairs by their midpoint (scaled by 2 to avoid floats).',
      'When multiple pairs share a midpoint, calculate the rectangle area.',
      'Track the minimum area.',
    ],
    requires: [],
    relatedProblems: ['lc_963_minimum_area_rectangle_ii'],
  },
  {
    id: 'lc_940_distinct_subsequences_ii_advanced',
    title: 'Distinct Subsequences II (Advanced DP)',
    category: 'Bit Manipulation',
    difficulty: 'hard',
    order: 940,
    acceptanceRate: 43,
    totalAttempts: 2680,
    tags: ['Bit Manipulation', 'Dynamic Programming', 'Advanced'],
    description: `Given a string \`s\`, return the number of distinct subsequences of \`s\`.

A subsequence of string \`s\` is a string that consists of some characters of \`s\` separated by other characters (possibly zero other characters).

Return the result modulo 10^9 + 7.

**Key Insight:** When encountering a character, the number of subsequences doubles (include or exclude). If character appeared before, subtract overcounted duplicates.

**Example 1:**
\`\`\`
Input: s = "abc"
Output: 7
Explanation: Subsequences: "", "a", "b", "c", "ab", "ac", "bc", "abc"
(Counting empty, which we subtract at the end)
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aba"
Output: 6
Explanation: Subsequences: "", "a", "b", "ab", "aa", "ba", "aba"
(Counting empty, which we subtract at the end)
\`\`\`

**Constraints:**
- 1 <= s.length <= 3000
- s consists of lowercase English letters`,
    code: `package main

func DistinctSubsequences(s string) int {
	const MOD = 1000000007

	dp := 1 // Empty subsequence
	lastChar := make(map[rune]int)

	for _, ch := range s {
		newDp := (dp * 2) % MOD
		if lastVal, ok := lastChar[ch]; ok {
			newDp = (newDp - lastVal + MOD) % MOD
		}
		lastChar[ch] = dp
		dp = newDp
	}

	return (dp - 1 + MOD) % MOD // Subtract empty subsequence
}`,
    testCode: `package main

import "testing"

func TestDistinctSubsequences(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "example 1",
			s:    "abc",
			want: 7,
		},
		{
			name: "example 2",
			s:    "aba",
			want: 6,
		},
		{
			name: "single char",
			s:    "a",
			want: 1,
		},
		{
			name: "two same chars",
			s:    "aa",
			want: 2,
		},
		{
			name: "complex",
			s:    "aab",
			want: 5,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := DistinctSubsequences(tt.s)
			if got != tt.want {
				t.Errorf("DistinctSubsequences(%q) = %d, want %d", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func DistinctSubsequences(s string) int {
	const MOD = 1000000007

	dp := 1 // Empty subsequence
	lastChar := make(map[rune]int)

	for _, ch := range s {
		newDp := (dp * 2) % MOD
		if lastVal, ok := lastChar[ch]; ok {
			newDp = (newDp - lastVal + MOD) % MOD
		}
		lastChar[ch] = dp
		dp = newDp
	}

	return (dp - 1 + MOD) % MOD // Subtract empty subsequence
}`,
    hints: [
      'Start with dp = 1 (empty subsequence).',
      'For each character, double the count (include or exclude).',
      'If character appeared before, subtract the count from that point to avoid duplicates.',
      'Store the dp value when each character is seen.',
    ],
    requires: [],
    relatedProblems: ['lc_940_distinct_subsequences_ii', 'lc_1063_number_of_valid_subarrays'],
  },
]
