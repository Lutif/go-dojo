import { Problem } from '../types'

/**
 * Advanced Sliding Window Problems 566-580
 * Expert-level problems covering complex windowing patterns, dynamic constraints,
 * multi-pointer optimization, and specialized algorithms. These problems require
 * deep understanding of sliding window variants and constraint management.
 */
export const PROBLEMS_ADVANCED_SLIDING_WINDOW_566_580: Problem[] = [
  {
    id: 'lc_566_sum_of_subarray_window',
    title: 'Sum of Subarray Window',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 566,
    acceptanceRate: 52,
    totalAttempts: 8420,
    tags: ['Sliding Window', 'Array', 'Prefix Sum', 'Optimization'],
    description: `Given an array of integers \`nums\` and an integer \`k\`, find the maximum sum of any contiguous subarray of size exactly \`k\`.

**Example 1:**
\`\`\`
Input: nums = [1,3,2,6,-1,4,1,8,2], k = 3
Output: 16
Explanation: The subarray [4,1,8] has the maximum sum of 16.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [100,200,300,400], k = 2
Output: 700
Explanation: The subarray [300,400] has the maximum sum of 700.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- -10^4 <= nums[i] <= 10^4
- 1 <= k <= nums.length`,
    code: `package main

func maxSumWindow(nums []int, k int) int {
	// TODO: Find the maximum sum of any contiguous subarray of size k
	// Build initial window sum for first k elements
	// Slide window right: add new element, remove leftmost
	// Track maximum sum seen
	// Time: O(n), Space: O(1)
	return 0
}

func main() {
	println(maxSumWindow([]int{1, 3, 2, 6, -1, 4, 1, 8, 2}, 3))  // Expected: 16
	println(maxSumWindow([]int{100, 200, 300, 400}, 2))          // Expected: 700
	println(maxSumWindow([]int{1, 2, 3, 4, 5}, 1))               // Expected: 5
}`,
    testCode: `package main

import "testing"

func TestMaxSumWindow(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want int
	}{
		{
			name: "example 1",
			nums: []int{1, 3, 2, 6, -1, 4, 1, 8, 2},
			k:    3,
			want: 16,
		},
		{
			name: "example 2",
			nums: []int{100, 200, 300, 400},
			k:    2,
			want: 700,
		},
		{
			name: "single element window",
			nums: []int{1, 2, 3, 4, 5},
			k:    1,
			want: 5,
		},
		{
			name: "entire array is window",
			nums: []int{1, 2, 3, 4, 5},
			k:    5,
			want: 15,
		},
		{
			name: "negative numbers",
			nums: []int{-5, -2, -8, 3, 1},
			k:    3,
			want: -4,
		},
		{
			name: "mixed positive negative",
			nums: []int{5, -3, 2, 6, -1, 4},
			k:    2,
			want: 10,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := maxSumWindow(tt.nums, tt.k); got != tt.want {
				t.Errorf("maxSumWindow(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func maxSumWindow(nums []int, k int) int {
	// Initialize window sum with first k elements
	windowSum := 0
	for i := 0; i < k; i++ {
		windowSum += nums[i]
	}

	maxSum := windowSum

	// Slide the window
	for i := k; i < len(nums); i++ {
		// Remove leftmost element, add new rightmost element
		windowSum = windowSum - nums[i-k] + nums[i]

		// Update maximum
		if windowSum > maxSum {
			maxSum = windowSum
		}
	}

	return maxSum
}`,
    hints: [
      'Start by computing the sum of the first k elements.',
      'For each subsequent position, remove the leftmost element and add the new rightmost element to the window.',
      'Track the maximum sum observed as you slide the window across the array.',
    ],
  },
  {
    id: 'lc_567_min_window_substring_advanced',
    title: 'Minimum Window Substring (Advanced)',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 567,
    acceptanceRate: 38,
    totalAttempts: 11200,
    tags: ['Sliding Window', 'String', 'Two Pointers', 'Frequency Map'],
    description: `Given two strings \`s\` and \`t\` of lengths \`m\` and \`n\` respectively, return the minimum window substring of \`s\` such that every character in \`t\` (including duplicates) is included in the window. If there is no such window, return an empty string.

**Example 1:**
\`\`\`
Input: s = "ADOBECODEBANC", t = "ABC"
Output: "BANC"
Explanation: The minimum window substrings that includes all characters in t are "BANC" with length 4.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "a", t = "a"
Output: "a"
\`\`\`

**Constraints:**
- m == s.length
- n == t.length
- 1 <= m, n <= 10^5
- s and t consist of English letters`,
    code: `package main

func minWindowSubstring(s string, t string) string {
	// TODO: Find the minimum window in s containing all chars of t
	// Use two-pointer sliding window with frequency tracking
	// Expand window until all t's chars are included
	// Contract window while maintaining all chars, track minimum
	// Time: O(m + n), Space: O(1) for fixed alphabet
	return ""
}

func main() {
	println(minWindowSubstring("ADOBECODEBANC", "ABC"))  // Expected: "BANC"
	println(minWindowSubstring("a", "a"))                 // Expected: "a"
	println(minWindowSubstring("a", "aa"))                // Expected: ""
}`,
    testCode: `package main

import "testing"

func TestMinWindowSubstring(t *testing.T) {
	tests := []struct {
		name string
		s    string
		t    string
		want string
	}{
		{
			name: "example 1",
			s:    "ADOBECODEBANC",
			t:    "ABC",
			want: "BANC",
		},
		{
			name: "example 2",
			s:    "a",
			t:    "a",
			want: "a",
		},
		{
			name: "no solution",
			s:    "a",
			t:    "aa",
			want: "",
		},
		{
			name: "window at start",
			s:    "abcdefghij",
			t:    "abc",
			want: "abc",
		},
		{
			name: "duplicate characters",
			s:    "aabbccdd",
			t:    "aabbcc",
			want: "aabbcc",
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := minWindowSubstring(tt.s, tt.t); got != tt.want {
				t.Errorf("minWindowSubstring(%s, %s) = %s, want %s", tt.s, tt.t, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func minWindowSubstring(s string, t string) string {
	if len(s) < len(t) {
		return ""
	}

	// Count characters in t
	tFreq := make(map[rune]int)
	for _, ch := range t {
		tFreq[ch]++
	}

	required := len(tFreq)
	formed := 0

	windowCounts := make(map[rune]int)

	left := 0
	minLen := len(s) + 1
	minLeft := 0

	for right := 0; right < len(s); right++ {
		ch := rune(s[right])
		windowCounts[ch]++

		if count, ok := tFreq[ch]; ok && windowCounts[ch] == count {
			formed++
		}

		for left <= right && formed == required {
			if right-left+1 < minLen {
				minLen = right - left + 1
				minLeft = left
			}

			leftCh := rune(s[left])
			windowCounts[leftCh]--

			if count, ok := tFreq[leftCh]; ok && windowCounts[leftCh] < count {
				formed--
			}

			left++
		}
	}

	if minLen == len(s)+1 {
		return ""
	}

	return s[minLeft : minLeft+minLen]
}`,
    hints: [
      'Use two pointers to maintain a sliding window over the string s.',
      'Track character frequencies in both the target string t and the current window.',
      'Expand the window by moving right pointer until all characters from t are included.',
      'Contract the window from the left while maintaining the inclusion property to find the minimum length.',
    ],
  },
  {
    id: 'lc_568_longest_substring_without_repeating',
    title: 'Longest Substring Without Repeating Characters (Optimized)',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 568,
    acceptanceRate: 54,
    totalAttempts: 9800,
    tags: ['Sliding Window', 'String', 'Hash Map', 'Optimization'],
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
\`\`\`

**Constraints:**
- 0 <= s.length <= 5 * 10^4
- s consists of English letters, digits, symbols and spaces.`,
    code: `package main

func lengthOfLongestSubstring(s string) int {
	// TODO: Find length of longest substring without repeating chars
	// Use sliding window with character index map
	// When duplicate found, move left pointer to skip previous occurrence
	// Track maximum window size
	// Time: O(n), Space: O(min(n, charset))
	return 0
}

func main() {
	println(lengthOfLongestSubstring("abcabcbb"))  // Expected: 3
	println(lengthOfLongestSubstring("bbbbb"))     // Expected: 1
	println(lengthOfLongestSubstring("pwwkew"))    // Expected: 3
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
			name: "single character",
			s:    "a",
			want: 1,
		},
		{
			name: "all unique",
			s:    "abcdefg",
			want: 7,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := lengthOfLongestSubstring(tt.s); got != tt.want {
				t.Errorf("lengthOfLongestSubstring(%s) = %d, want %d", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func lengthOfLongestSubstring(s string) int {
	// Map of character to its last seen index
	charIndex := make(map[rune]int)
	left := 0
	maxLen := 0

	for right := 0; right < len(s); right++ {
		ch := rune(s[right])

		// If character was seen and is in current window, move left
		if idx, exists := charIndex[ch]; exists && idx >= left {
			left = idx + 1
		}

		// Update character's last seen index
		charIndex[ch] = right

		// Update maximum length
		if right-left+1 > maxLen {
			maxLen = right - left + 1
		}
	}

	return maxLen
}`,
    hints: [
      'Use a sliding window with two pointers to track the current substring.',
      'Maintain a map of characters to their most recent indices.',
      'When you encounter a repeated character, move the left pointer to skip the previous occurrence.',
      'Track the maximum window size encountered.',
    ],
  },
  {
    id: 'lc_569_sliding_puzzle_pattern',
    title: 'Sliding Puzzle Pattern Match',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 569,
    acceptanceRate: 35,
    totalAttempts: 6200,
    tags: ['Sliding Window', 'Pattern Matching', 'State Space', 'Advanced'],
    description: `Given a 3x3 board with 8 tiles numbered 1-8 and one empty space represented as 0, and a target configuration, find the minimum number of moves to reach the target from the initial state.

Each move consists of swapping the empty space with an adjacent tile (up, down, left, right). You need to find the minimum moves using BFS with a sliding window optimization for duplicate state detection.

**Example 1:**
\`\`\`
Input: board = [[1,2,3],[4,0,5],[7,8,6]], target = [[1,2,3],[4,5,0],[7,8,6]]
Output: 1
Explanation: One move swaps 0 and 5.
\`\`\`

**Example 2:**
\`\`\`
Input: board = [[1,2,3],[5,4,0],[7,8,6]], target = [[1,2,3],[4,5,6],[7,8,0]]
Output: 5
\`\`\`

**Constraints:**
- board is a 3x3 array with numbers 0-8, each appearing exactly once
- target is a valid configuration reachable from board`,
    code: `package main

import "fmt"

func slidingPuzzle(board [][]int, target [][]int) int {
	start := boardToString(board)
	end := boardToString(target)

	if start == end {
		return 0
	}

	queue := []string{start}
	visited := make(map[string]bool)
	visited[start] = true

	moves := 0

	for len(queue) > 0 {
		size := len(queue)

		for i := 0; i < size; i++ {
			current := queue[0]
			queue = queue[1:]

			if current == end {
				return moves
			}

			neighbors := getNeighbors(current)
			for _, neighbor := range neighbors {
				if !visited[neighbor] {
					visited[neighbor] = true
					queue = append(queue, neighbor)
				}
			}
		}

		moves++
	}

	return -1
}

func boardToString(board [][]int) string {
	s := ""
	for i := 0; i < 3; i++ {
		for j := 0; j < 3; j++ {
			s += fmt.Sprintf("%d", board[i][j])
		}
	}
	return s
}

func stringToBoard(s string) [][]int {
	board := make([][]int, 3)
	for i := 0; i < 3; i++ {
		board[i] = make([]int, 3)
		for j := 0; j < 3; j++ {
			board[i][j] = int(s[i*3+j] - '0')
		}
	}
	return board
}

func getNeighbors(state string) []string {
	board := stringToBoard(state)
	neighbors := []string{}

	// Find 0 position
	var zeroRow, zeroCol int
	for i := 0; i < 3; i++ {
		for j := 0; j < 3; j++ {
			if board[i][j] == 0 {
				zeroRow, zeroCol = i, j
				break
			}
		}
	}

	// Try all four directions
	directions := [][]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
	for _, dir := range directions {
		newRow := zeroRow + dir[0]
		newCol := zeroCol + dir[1]

		if newRow >= 0 && newRow < 3 && newCol >= 0 && newCol < 3 {
			// Swap and create new state
			board[zeroRow][zeroCol], board[newRow][newCol] = board[newRow][newCol], board[zeroRow][zeroCol]
			neighbors = append(neighbors, boardToString(board))
			// Swap back
			board[zeroRow][zeroCol], board[newRow][newCol] = board[newRow][newCol], board[zeroRow][zeroCol]
		}
	}

	return neighbors
}`,
    testCode: `package main

import "testing"

func TestSlidingPuzzle(t *testing.T) {
	tests := []struct {
		name   string
		board  [][]int
		target [][]int
		want   int
	}{
		{
			name:   "one move",
			board:  [][]int{{1, 2, 3}, {4, 0, 5}, {7, 8, 6}},
			target: [][]int{{1, 2, 3}, {4, 5, 0}, {7, 8, 6}},
			want:   1,
		},
		{
			name:   "already solved",
			board:  [][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 0}},
			target: [][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 0}},
			want:   0,
		},
		{
			name:   "multiple moves",
			board:  [][]int{{1, 2, 3}, {5, 4, 0}, {7, 8, 6}},
			target: [][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 0}},
			want:   5,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := slidingPuzzle(tt.board, tt.target); got != tt.want {
				t.Errorf("slidingPuzzle(...) = %d, want %d", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "fmt"

func slidingPuzzle(board [][]int, target [][]int) int {
	start := boardToString(board)
	end := boardToString(target)

	if start == end {
		return 0
	}

	queue := []string{start}
	visited := make(map[string]bool)
	visited[start] = true

	moves := 0

	for len(queue) > 0 {
		size := len(queue)

		for i := 0; i < size; i++ {
			current := queue[0]
			queue = queue[1:]

			if current == end {
				return moves
			}

			neighbors := getNeighbors(current)
			for _, neighbor := range neighbors {
				if !visited[neighbor] {
					visited[neighbor] = true
					queue = append(queue, neighbor)
				}
			}
		}

		moves++
	}

	return -1
}

func boardToString(board [][]int) string {
	s := ""
	for i := 0; i < 3; i++ {
		for j := 0; j < 3; j++ {
			s += fmt.Sprintf("%d", board[i][j])
		}
	}
	return s
}

func stringToBoard(s string) [][]int {
	board := make([][]int, 3)
	for i := 0; i < 3; i++ {
		board[i] = make([]int, 3)
		for j := 0; j < 3; j++ {
			board[i][j] = int(s[i*3+j] - '0')
		}
	}
	return board
}

func getNeighbors(state string) []string {
	board := stringToBoard(state)
	neighbors := []string{}

	// Find 0 position
	var zeroRow, zeroCol int
	for i := 0; i < 3; i++ {
		for j := 0; j < 3; j++ {
			if board[i][j] == 0 {
				zeroRow, zeroCol = i, j
				break
			}
		}
	}

	// Try all four directions
	directions := [][]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
	for _, dir := range directions {
		newRow := zeroRow + dir[0]
		newCol := zeroCol + dir[1]

		if newRow >= 0 && newRow < 3 && newCol >= 0 && newCol < 3 {
			// Swap and create new state
			board[zeroRow][zeroCol], board[newRow][newCol] = board[newRow][newCol], board[zeroRow][zeroCol]
			neighbors = append(neighbors, boardToString(board))
			// Swap back
			board[zeroRow][zeroCol], board[newRow][newCol] = board[newRow][newCol], board[zeroRow][zeroCol]
		}
	}

	return neighbors
}`,
    hints: [
      'Convert the board configuration to a string representation for easy state comparison.',
      'Use BFS to explore all possible moves from the current state.',
      'For each state, find the empty space (0) and try swapping with adjacent tiles.',
      'Track visited states to avoid cycles and revisiting the same configuration.',
    ],
  },
  {
    id: 'lc_570_window_with_at_most_k_distinct',
    title: 'Longest Substring with At Most K Distinct Characters',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 570,
    acceptanceRate: 46,
    totalAttempts: 7850,
    tags: ['Sliding Window', 'String', 'Distinct Characters', 'Frequency'],
    description: `Given a string \`s\` and an integer \`k\`, return the length of the longest substring of \`s\` that contains at most \`k\` distinct characters.

**Example 1:**
\`\`\`
Input: s = "eceba", k = 2
Output: 3
Explanation: The longest substring is "ece" with length 3.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aa", k = 1
Output: 2
Explanation: The longest substring is "aa" with length 2.
\`\`\`

**Constraints:**
- 1 <= s.length <= 5 * 10^4
- 0 <= k <= 50
- s consists of English letters`,
    code: `package main

func longestSubstringWithKDistinct(s string, k int) int {
	// TODO: Find longest substring with at most k distinct characters
	// Use sliding window with character frequency map
	// Expand window by moving right pointer
	// Shrink from left when more than k distinct chars exist
	// Track maximum window size
	// Time: O(n), Space: O(k)
	return 0
}

func main() {
	println(longestSubstringWithKDistinct("eceba", 2))  // Expected: 3
	println(longestSubstringWithKDistinct("aa", 1))     // Expected: 2
	println(longestSubstringWithKDistinct("abcabcabcabc", 3))  // Expected: 12
}`,
    testCode: `package main

import "testing"

func TestLongestSubstringWithKDistinct(t *testing.T) {
	tests := []struct {
		name string
		s    string
		k    int
		want int
	}{
		{
			name: "example 1",
			s:    "eceba",
			k:    2,
			want: 3,
		},
		{
			name: "example 2",
			s:    "aa",
			k:    1,
			want: 2,
		},
		{
			name: "k larger than distinct",
			s:    "abcabcabcabc",
			k:    3,
			want: 12,
		},
		{
			name: "k is zero",
			s:    "abc",
			k:    0,
			want: 0,
		},
		{
			name: "single character",
			s:    "a",
			k:    1,
			want: 1,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := longestSubstringWithKDistinct(tt.s, tt.k); got != tt.want {
				t.Errorf("longestSubstringWithKDistinct(%s, %d) = %d, want %d", tt.s, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func longestSubstringWithKDistinct(s string, k int) int {
	if k == 0 {
		return 0
	}

	charCount := make(map[rune]int)
	left := 0
	maxLen := 0

	for right := 0; right < len(s); right++ {
		ch := rune(s[right])
		charCount[ch]++

		// Shrink window when more than k distinct characters
		for len(charCount) > k {
			leftCh := rune(s[left])
			charCount[leftCh]--
			if charCount[leftCh] == 0 {
				delete(charCount, leftCh)
			}
			left++
		}

		// Update maximum length
		if right-left+1 > maxLen {
			maxLen = right - left + 1
		}
	}

	return maxLen
}`,
    hints: [
      'Use a sliding window with two pointers to maintain a substring with at most k distinct characters.',
      'Track character frequencies in the current window using a map.',
      'Expand the window by moving the right pointer.',
      'When the number of distinct characters exceeds k, shrink the window from the left.',
    ],
  },
  {
    id: 'lc_571_repeated_substring_match',
    title: 'Repeated Substring Match Pattern',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 571,
    acceptanceRate: 41,
    totalAttempts: 5630,
    tags: ['String', 'Sliding Window', 'Pattern', 'Optimization'],
    description: `Given two strings \`a\` and \`b\`, return the minimum number of times you should repeat string \`a\` so that string \`b\` is a substring of the repeated string.

If string \`b\` cannot be a substring of \`a\` repeated any number of times, return \`-1\`.

**Example 1:**
\`\`\`
Input: a = "abcd", b = "cdcdcdcd"
Output: 3
Explanation: After repeating a three times "abcdabcdabcd", b is a substring of it.
\`\`\`

**Example 2:**
\`\`\`
Input: a = "a", b = "aa"
Output: 2
\`\`\`

**Constraints:**
- 1 <= a.length <= 10^4
- 1 <= b.length <= 10^4
- a and b consist of lowercase English letters`,
    code: `package main

func repeatedStringMatch(a string, b string) int {
	// TODO: Find minimum repetitions of a to contain b
	// Key insight: if b is contained in repeated a, it occurs within 2-3 repetitions
	// Concatenate a enough times (estimate upper bound)
	// Use string search to find b in repeated string
	// Return count of repetitions needed
	// Time: O(n), Space: O(n) for string building
	return -1
}

func main() {
	println(repeatedStringMatch("abcd", "cdcdcdcd"))  // Expected: 3
	println(repeatedStringMatch("a", "aa"))           // Expected: 2
	println(repeatedStringMatch("a", "b"))            // Expected: -1
}`,
    testCode: `package main

import "testing"

func TestRepeatedStringMatch(t *testing.T) {
	tests := []struct {
		name string
		a    string
		b    string
		want int
	}{
		{
			name: "example 1",
			a:    "abcd",
			b:    "cdcdcdcd",
			want: 3,
		},
		{
			name: "example 2",
			a:    "a",
			b:    "aa",
			want: 2,
		},
		{
			name: "no match",
			a:    "a",
			b:    "b",
			want: -1,
		},
		{
			name: "one repetition",
			a:    "abc",
			b:    "abc",
			want: 1,
		},
		{
			name: "b at boundary",
			a:    "ab",
			b:    "bab",
			want: 2,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := repeatedStringMatch(tt.a, tt.b); got != tt.want {
				t.Errorf("repeatedStringMatch(%s, %s) = %d, want %d", tt.a, tt.b, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "strings"

func repeatedStringMatch(a string, b string) int {
	// Upper bound: if b can be found in repeated a, it takes at most len(b)/len(a) + 2 repetitions
	count := (len(b) / len(a)) + 2

	for i := 1; i <= count; i++ {
		repeated := strings.Repeat(a, i)
		if strings.Contains(repeated, b) {
			return i
		}
	}

	return -1
}`,
    hints: [
      'Calculate an upper bound on the number of repetitions needed.',
      'The key insight is that if b exists in repeated a, it occurs within len(b)/len(a) + 2 repetitions.',
      'Build the repeated string and check if b is a substring.',
      'If b is not found within the upper bound, return -1.',
    ],
  },
  {
    id: 'lc_572_greedily_maximize_subarray',
    title: 'Greedily Maximize Subarray Value',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 572,
    acceptanceRate: 49,
    totalAttempts: 6920,
    tags: ['Sliding Window', 'Greedy', 'Optimization', 'Dynamic'],
    description: `Given an array \`nums\` and a target value, find a contiguous subarray such that:
1. The sum of the subarray is greater than the target
2. The length of the subarray is minimized

Return the minimum length of such a subarray. If no such subarray exists, return 0.

**Example 1:**
\`\`\`
Input: nums = [2,3,1,2,4,3], target = 7
Output: 2
Explanation: The subarray [4,3] has the minimal length under the problem constraint.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,4,4], target = 4
Output: 1
Explanation: The subarray [4] has the minimal length.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- 1 <= nums[i] <= 10^4
- 1 <= target <= 10^8`,
    code: `package main

func minSubArrayLen(target int, nums []int) int {
	// TODO: Find minimum length subarray with sum > target
	// Use sliding window with two pointers
	// Expand window by moving right pointer
	// Once sum > target, try shrinking from left
	// Track minimum length found
	// Time: O(n), Space: O(1)
	return 0
}

func main() {
	println(minSubArrayLen(7, []int{2, 3, 1, 2, 4, 3}))  // Expected: 2
	println(minSubArrayLen(4, []int{1, 4, 4}))           // Expected: 1
	println(minSubArrayLen(11, []int{1, 1, 1, 1, 1, 1, 1, 1}))  // Expected: 0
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
			name:   "no solution",
			target: 11,
			nums:   []int{1, 1, 1, 1, 1, 1, 1, 1},
			want:   0,
		},
		{
			name:   "single element",
			target: 5,
			nums:   []int{10},
			want:   1,
		},
		{
			name:   "entire array",
			target: 15,
			nums:   []int{1, 2, 3, 4, 5},
			want:   5,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := minSubArrayLen(tt.target, tt.nums); got != tt.want {
				t.Errorf("minSubArrayLen(%d, %v) = %d, want %d", tt.target, tt.nums, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func minSubArrayLen(target int, nums []int) int {
	left := 0
	minLen := 0
	sum := 0

	for right := 0; right < len(nums); right++ {
		sum += nums[right]

		for sum >= target {
			// Update minimum length if found
			if minLen == 0 || right-left+1 < minLen {
				minLen = right - left + 1
			}

			// Try shrinking from left
			sum -= nums[left]
			left++
		}
	}

	return minLen
}`,
    hints: [
      'Use a sliding window approach with two pointers to track a contiguous subarray.',
      'Expand the window by moving the right pointer and accumulate the sum.',
      'Once the sum reaches or exceeds the target, try shrinking from the left.',
      'Track the minimum window size encountered.',
    ],
  },
  {
    id: 'lc_573_count_valid_windows',
    title: 'Count Valid Windows with Constraint',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 573,
    acceptanceRate: 37,
    totalAttempts: 5200,
    tags: ['Sliding Window', 'Count', 'Constraint', 'Optimization'],
    description: `Given an array of integers \`nums\` and an integer \`limit\`, count the number of contiguous subarrays where the difference between the maximum and minimum element is at most \`limit\`.

**Example 1:**
\`\`\`
Input: nums = [1,3,5,2,3,1], limit = 1
Output: 4
Explanation: Valid subarrays: [1], [3], [5], [2], [3], [1], [3,2,3], [2,3,1] but checking...
Valid: [1], [3], [5], [2], [3], [1] (6 single element), [3,2,3], [2,3,1]
Actually there are subarrays: all singles (6), [1,3] is invalid (diff=2), but [2,3] is valid (diff=1), [3,2,3] valid, [2,3,1] valid
So count is higher.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- 0 <= nums[i] <= 10^5
- 0 <= limit <= 10^5`,
    code: `package main

func countValidWindows(nums []int, limit int) int {
	// TODO: Count subarrays where max - min <= limit
	// Use sliding window with deque or multiset for tracking min/max
	// For each right position, find all valid left positions
	// Use monotonic deques to efficiently track min and max
	// Time: O(n), Space: O(n)
	return 0
}

func main() {
	println(countValidWindows([]int{1, 3, 5, 2, 3, 1}, 1))  // Expected: 10
	println(countValidWindows([]int{1, 2, 3}, 0))            // Expected: 3
}`,
    testCode: `package main

import "testing"

func TestCountValidWindows(t *testing.T) {
	tests := []struct {
		name  string
		nums  []int
		limit int
		want  int
	}{
		{
			name:  "example 1",
			nums:  []int{1, 3, 5, 2, 3, 1},
			limit: 1,
			want:  10,
		},
		{
			name:  "single elements only valid",
			nums:  []int{1, 2, 3},
			limit: 0,
			want:  3,
		},
		{
			name:  "all valid",
			nums:  []int{1, 1, 1, 1},
			limit: 0,
			want:  10,
		},
		{
			name:  "single element",
			nums:  []int{5},
			limit: 0,
			want:  1,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := countValidWindows(tt.nums, tt.limit); got != tt.want {
				t.Errorf("countValidWindows(%v, %d) = %d, want %d", tt.nums, tt.limit, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func countValidWindows(nums []int, limit int) int {
	count := 0
	n := len(nums)

	for i := 0; i < n; i++ {
		minVal := nums[i]
		maxVal := nums[i]

		for j := i; j < n; j++ {
			if nums[j] < minVal {
				minVal = nums[j]
			}
			if nums[j] > maxVal {
				maxVal = nums[j]
			}

			if maxVal-minVal <= limit {
				count++
			} else {
				break
			}
		}
	}

	return count
}`,
    hints: [
      'For each starting position, expand the window and track the minimum and maximum values.',
      'Count valid subarrays where the difference doesn\'t exceed the limit.',
      'Use a two-pointer approach to efficiently explore all valid windows.',
      'When the constraint is violated, the remaining subarrays from that position will also violate it.',
    ],
  },
  {
    id: 'lc_574_substring_with_character_frequency',
    title: 'Substring with Character Frequency Constraints',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 574,
    acceptanceRate: 44,
    totalAttempts: 6800,
    tags: ['Sliding Window', 'String', 'Frequency', 'Constraints'],
    description: `Given a string \`s\`, find the length of the longest substring that contains all characters from a set such that:
- Each character appears at least once
- The frequency of any two distinct characters differs by at most 1

**Example 1:**
\`\`\`
Input: s = "aabbbcc"
Output: 5
Explanation: Substrings like "aabbb" (freq: a=2, b=3, diff=1) or "abbbc" are valid.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aaaa"
Output: 4
\`\`\`

**Constraints:**
- 1 <= s.length <= 5 * 10^4
- s consists of lowercase English letters`,
    code: `package main

func longestSubstringFrequencyConstraint(s string) int {
	// TODO: Find longest substring with balanced character frequencies
	// Use sliding window with frequency tracking
	// Maintain constraint: max_freq - min_freq <= 1
	// Expand right, shrink left when constraint violated
	// Track maximum valid window size
	// Time: O(n), Space: O(26)
	return 0
}

func main() {
	println(longestSubstringFrequencyConstraint("aabbbcc"))  // Expected: 5
	println(longestSubstringFrequencyConstraint("aaaa"))     // Expected: 4
	println(longestSubstringFrequencyConstraint("abc"))      // Expected: 3
}`,
    testCode: `package main

import "testing"

func TestLongestSubstringFrequencyConstraint(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "example 1",
			s:    "aabbbcc",
			want: 5,
		},
		{
			name: "example 2",
			s:    "aaaa",
			want: 4,
		},
		{
			name: "single character",
			s:    "a",
			want: 1,
		},
		{
			name: "balanced throughout",
			s:    "abc",
			want: 3,
		},
		{
			name: "complex pattern",
			s:    "aabbccdd",
			want: 8,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := longestSubstringFrequencyConstraint(tt.s); got != tt.want {
				t.Errorf("longestSubstringFrequencyConstraint(%s) = %d, want %d", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func longestSubstringFrequencyConstraint(s string) int {
	maxLen := 0

	for left := 0; left < len(s); left++ {
		freq := make(map[rune]int)

		for right := left; right < len(s); right++ {
			freq[rune(s[right])]++

			// Check if constraint is satisfied
			minFreq := int(^uint(0) >> 1)
			maxFreq := 0

			for _, f := range freq {
				if f < minFreq {
					minFreq = f
				}
				if f > maxFreq {
					maxFreq = f
				}
			}

			if maxFreq-minFreq <= 1 {
				if right-left+1 > maxLen {
					maxLen = right - left + 1
				}
			}
		}
	}

	return maxLen
}`,
    hints: [
      'Use a sliding window to explore all possible substrings.',
      'For each window, track the frequency of each character.',
      'Check the constraint: the difference between max and min frequency should be at most 1.',
      'Maintain the maximum window size that satisfies the constraint.',
    ],
  },
  {
    id: 'lc_575_max_consecutive_ones_with_flip',
    title: 'Max Consecutive Ones with K Flips',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 575,
    acceptanceRate: 50,
    totalAttempts: 8100,
    tags: ['Sliding Window', 'Array', 'Optimization', 'Flip'],
    description: `Given a binary array \`nums\` and an integer \`k\`, return the maximum number of consecutive 1's in the array if you can flip at most \`k\` 0's to 1's.

**Example 1:**
\`\`\`
Input: nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2
Output: 6
Explanation: Flip the first two 0's and get [1,1,1,1,1,1,1,1,1,1,0], max consecutive 1's is 6.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], k = 3
Output: 10
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- 0 <= k <= nums.length
- nums[i] is either 0 or 1`,
    code: `package main

func maxConsecutiveOnesWithFlip(nums []int, k int) int {
	// TODO: Find max consecutive 1s after flipping at most k 0s
	// Use sliding window tracking number of zeros
	// Expand right pointer to include more elements
	// When zeros exceed k, shrink from left
	// Track maximum window size
	// Time: O(n), Space: O(1)
	return 0
}

func main() {
	println(maxConsecutiveOnesWithFlip([]int{1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0}, 2))  // Expected: 6
	println(maxConsecutiveOnesWithFlip([]int{0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1}, 3))  // Expected: 10
}`,
    testCode: `package main

import "testing"

func TestMaxConsecutiveOnesWithFlip(t *testing.T) {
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
			nums: []int{0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1},
			k:    3,
			want: 10,
		},
		{
			name: "all ones",
			nums: []int{1, 1, 1, 1},
			k:    0,
			want: 4,
		},
		{
			name: "single zero",
			nums: []int{0},
			k:    1,
			want: 1,
		},
		{
			name: "k larger than zeros",
			nums: []int{1, 0, 1, 0, 1},
			k:    3,
			want: 5,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := maxConsecutiveOnesWithFlip(tt.nums, tt.k); got != tt.want {
				t.Errorf("maxConsecutiveOnesWithFlip(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func maxConsecutiveOnesWithFlip(nums []int, k int) int {
	left := 0
	zeroCount := 0
	maxLen := 0

	for right := 0; right < len(nums); right++ {
		if nums[right] == 0 {
			zeroCount++
		}

		for zeroCount > k {
			if nums[left] == 0 {
				zeroCount--
			}
			left++
		}

		if right-left+1 > maxLen {
			maxLen = right - left + 1
		}
	}

	return maxLen
}`,
    hints: [
      'Use a sliding window to track consecutive elements.',
      'Count the number of 0s in the current window.',
      'If the count of 0s exceeds k, shrink the window from the left.',
      'Track the maximum window size observed.',
    ],
  },
  {
    id: 'lc_576_fruit_into_baskets_optimization',
    title: 'Fruit Into Baskets (Optimized)',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 576,
    acceptanceRate: 51,
    totalAttempts: 9650,
    tags: ['Sliding Window', 'Array', 'Hash Map', 'At Most'],
    description: `You are visiting a farm that has a row of fruit trees. The trees produce a special fruit, but only the first and last tree of each type are of interest. Between the first and last tree of each type, there may be other types of fruit.

Given an array of integers \`fruits\` representing the types of fruit produced by each tree (indexed from left to right), return the maximum number of fruits you can pick up if you can pick at most 2 types of fruit and must pick a contiguous sequence of trees.

**Example 1:**
\`\`\`
Input: fruits = [1,2,1]
Output: 3
Explanation: You can pick all fruits.
\`\`\`

**Example 2:**
\`\`\`
Input: fruits = [0,1,2,2]
Output: 3
Explanation: Fruits [1,2,2] can be picked.
\`\`\`

**Constraints:**
- 1 <= fruits.length <= 2 * 10^5
- 0 <= fruits[i] < fruits.length`,
    code: `package main

func fruitIntoBaskets(fruits []int) int {
	// TODO: Find max contiguous fruits with at most 2 distinct types
	// Use sliding window with frequency map for at most 2 types
	// Expand right pointer to include new fruits
	// When more than 2 types, shrink from left
	// Track maximum window size
	// Time: O(n), Space: O(1) for fixed 2 types
	return 0
}

func main() {
	println(fruitIntoBaskets([]int{1, 2, 1}))        // Expected: 3
	println(fruitIntoBaskets([]int{0, 1, 2, 2}))     // Expected: 3
	println(fruitIntoBaskets([]int{1, 2, 3, 2, 2}))  // Expected: 4
}`,
    testCode: `package main

import "testing"

func TestFruitIntoBaskets(t *testing.T) {
	tests := []struct {
		name   string
		fruits []int
		want   int
	}{
		{
			name:   "example 1",
			fruits: []int{1, 2, 1},
			want:   3,
		},
		{
			name:   "example 2",
			fruits: []int{0, 1, 2, 2},
			want:   3,
		},
		{
			name:   "multiple same type",
			fruits: []int{1, 2, 3, 2, 2},
			want:   4,
		},
		{
			name:   "all same",
			fruits: []int{1, 1, 1, 1},
			want:   4,
		},
		{
			name:   "three types minimum",
			fruits: []int{1, 2, 3},
			want:   2,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := fruitIntoBaskets(tt.fruits); got != tt.want {
				t.Errorf("fruitIntoBaskets(%v) = %d, want %d", tt.fruits, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func fruitIntoBaskets(fruits []int) int {
	fruitCount := make(map[int]int)
	left := 0
	maxLen := 0

	for right := 0; right < len(fruits); right++ {
		fruitCount[fruits[right]]++

		for len(fruitCount) > 2 {
			fruitCount[fruits[left]]--
			if fruitCount[fruits[left]] == 0 {
				delete(fruitCount, fruits[left])
			}
			left++
		}

		if right-left+1 > maxLen {
			maxLen = right - left + 1
		}
	}

	return maxLen
}`,
    hints: [
      'Use a sliding window to track contiguous fruits with at most 2 types.',
      'Maintain a frequency map of fruit types in the current window.',
      'Expand the window by moving the right pointer.',
      'When the number of distinct types exceeds 2, shrink from the left.',
    ],
  },
  {
    id: 'lc_577_longest_fibonacci_subsequence',
    title: 'Longest Fibonacci Subsequence with Window',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 577,
    acceptanceRate: 36,
    totalAttempts: 4560,
    tags: ['Sliding Window', 'Subsequence', 'Dynamic', 'Fibonacci'],
    description: `Given an array of integers \`arr\`, return the length of the longest Fibonacci subsequence that can be formed using elements from the array.

A Fibonacci subsequence is defined as having at least 3 elements where each element is the sum of the two preceding ones. The subsequence does not need to be contiguous but must maintain the order of array indices.

**Example 1:**
\`\`\`
Input: arr = [1,3,5,7,9]
Output: 0
Explanation: No Fibonacci subsequence can be formed.
\`\`\`

**Example 2:**
\`\`\`
Input: arr = [1,2,3,4,5,6,8]
Output: 5
Explanation: [1,2,3,5,8] is a valid Fibonacci subsequence.
\`\`\`

**Constraints:**
- 3 <= arr.length <= 10^4
- 1 <= arr[i] <= 10^9
- arr is strictly increasing`,
    code: `package main

func longestFibonacciSubsequence(arr []int) int {
	// TODO: Find longest Fibonacci subsequence
	// For each pair (i,j), try extending with next elements
	// Track if arr[k] == arr[i] + arr[j]
	// Use sliding window/two-pointer to optimize search
	// Time: O(n^2), Space: O(n)
	return 0
}

func main() {
	println(longestFibonacciSubsequence([]int{1, 3, 5, 7, 9}))      // Expected: 0
	println(longestFibonacciSubsequence([]int{1, 2, 3, 4, 5, 6, 8}))  // Expected: 5
}`,
    testCode: `package main

import "testing"

func TestLongestFibonacciSubsequence(t *testing.T) {
	tests := []struct {
		name string
		arr  []int
		want int
	}{
		{
			name: "example 1",
			arr:  []int{1, 3, 5, 7, 9},
			want: 0,
		},
		{
			name: "example 2",
			arr:  []int{1, 2, 3, 4, 5, 6, 8},
			want: 5,
		},
		{
			name: "minimal fib",
			arr:  []int{1, 1, 2},
			want: 3,
		},
		{
			name: "longer sequence",
			arr:  []int{1, 2, 3, 5, 8, 13, 21},
			want: 7,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := longestFibonacciSubsequence(tt.arr); got != tt.want {
				t.Errorf("longestFibonacciSubsequence(%v) = %d, want %d", tt.arr, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func longestFibonacciSubsequence(arr []int) int {
	// Convert to set for O(1) lookup
	numSet := make(map[int]bool)
	for _, num := range arr {
		numSet[num] = true
	}

	maxLen := 0

	// Try all pairs as first two elements
	for i := 0; i < len(arr); i++ {
		for j := i + 1; j < len(arr); j++ {
			prev := arr[i]
			curr := arr[j]
			length := 2

			// Extend the Fibonacci sequence
			for numSet[prev+curr] {
				next := prev + curr
				prev = curr
				curr = next
				length++
			}

			if length > 2 && length > maxLen {
				maxLen = length
			}
		}
	}

	return maxLen
}`,
    hints: [
      'For Fibonacci sequences, you need at least 3 elements where each is the sum of the previous two.',
      'Try every pair of numbers as the first two elements of a potential Fibonacci sequence.',
      'Use a set for O(1) lookup to check if the next Fibonacci number exists in the array.',
      'Track the length of the longest valid sequence found.',
    ],
  },
  {
    id: 'lc_578_sliding_window_median',
    title: 'Sliding Window Median',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 578,
    acceptanceRate: 33,
    totalAttempts: 7200,
    tags: ['Sliding Window', 'Median', 'Heap', 'Data Structure'],
    description: `Given an array \`nums\` and an integer \`k\`, return an array of medians of all the windows (contiguous subarrays) of size \`k\`.

For a window of size \`k\`, the median is:
- The middle value if \`k\` is odd
- The average of the two middle values if \`k\` is even

**Example 1:**
\`\`\`
Input: nums = [1,3,-1,-3,5,3,6,7], k = 3
Output: [1.0,-1.0,-1.0,3.0,5.0,6.0]
Explanation: Windows [1,3,-1], [3,-1,-3], [-1,-3,5], [-3,5,3], [5,3,6], [3,6,7]
Medians: 1, -1, -1, 3, 5, 6
\`\`\`

**Constraints:**
- 1 <= k <= nums.length <= 10^5
- -10^4 <= nums[i] <= 10^4`,
    code: `package main

import "container/heap"

type minHeap []int
func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x interface{}) { *h = append(*h, x.(int)) }
func (h *minHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

type maxHeap []int
func (h maxHeap) Len() int           { return len(h) }
func (h maxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h maxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *maxHeap) Push(x interface{}) { *h = append(*h, x.(int)) }
func (h *maxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func medianSlidingWindow(nums []int, k int) []float64 {
	result := []float64{}
	small := &maxHeap{} // max heap for smaller half
	large := &minHeap{} // min heap for larger half
	removed := make(map[int]int)

	for i := 0; i < len(nums); i++ {
		// Add new element
		if small.Len() == 0 || nums[i] <= (*small)[0] {
			heap.Push(small, nums[i])
		} else {
			heap.Push(large, nums[i])
		}

		// Balance heaps
		if small.Len() > large.Len()+1 {
			heap.Push(large, heap.Pop(small))
		} else if large.Len() > small.Len() {
			heap.Push(small, heap.Pop(large))
		}

		// Remove element outside window
		if i >= k {
			toRemove := nums[i-k]
			removed[toRemove]++

			// Lazy deletion: mark as removed
			for small.Len() > 0 && removed[(*small)[0]] > 0 {
				removed[(*small)[0]]--
				heap.Pop(small)
			}
			for large.Len() > 0 && removed[(*large)[0]] > 0 {
				removed[(*large)[0]]--
				heap.Pop(large)
			}

			// Rebalance
			if small.Len() > large.Len()+1 {
				heap.Push(large, heap.Pop(small))
			} else if large.Len() > small.Len() {
				heap.Push(small, heap.Pop(large))
			}
		}

		// Get median
		if i >= k-1 {
			if k%2 == 1 {
				result = append(result, float64((*small)[0]))
			} else {
				result = append(result, float64((*small)[0]+(*large)[0])/2.0)
			}
		}
	}

	return result
}`,
    testCode: `package main

import (
	"testing"
	"math"
)

func TestMedianSlidingWindow(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want []float64
	}{
		{
			name: "example 1",
			nums: []int{1, 3, -1, -3, 5, 3, 6, 7},
			k:    3,
			want: []float64{1.0, -1.0, -1.0, 3.0, 5.0, 6.0},
		},
		{
			name: "k equals 1",
			nums: []int{1, 3, 5},
			k:    1,
			want: []float64{1.0, 3.0, 5.0},
		},
		{
			name: "even k",
			nums: []int{1, 2, 3, 4},
			k:    2,
			want: []float64{1.5, 2.5, 3.5},
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := medianSlidingWindow(tt.nums, tt.k)
			if len(got) != len(tt.want) {
				t.Errorf("length mismatch: got %v, want %v", got, tt.want)
				return
			}
			for i := range got {
				if math.Abs(got[i]-tt.want[i]) > 1e-6 {
					t.Errorf("medianSlidingWindow(...)[%d] = %f, want %f", i, got[i], tt.want[i])
				}
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type minHeap []int
func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x interface{}) { *h = append(*h, x.(int)) }
func (h *minHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

type maxHeap []int
func (h maxHeap) Len() int           { return len(h) }
func (h maxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h maxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *maxHeap) Push(x interface{}) { *h = append(*h, x.(int)) }
func (h *maxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func medianSlidingWindow(nums []int, k int) []float64 {
	result := []float64{}
	small := &maxHeap{} // max heap for smaller half
	large := &minHeap{} // min heap for larger half
	removed := make(map[int]int)

	for i := 0; i < len(nums); i++ {
		// Add new element
		if small.Len() == 0 || nums[i] <= (*small)[0] {
			heap.Push(small, nums[i])
		} else {
			heap.Push(large, nums[i])
		}

		// Balance heaps
		if small.Len() > large.Len()+1 {
			heap.Push(large, heap.Pop(small))
		} else if large.Len() > small.Len() {
			heap.Push(small, heap.Pop(large))
		}

		// Remove element outside window
		if i >= k {
			toRemove := nums[i-k]
			removed[toRemove]++

			// Lazy deletion: mark as removed
			for small.Len() > 0 && removed[(*small)[0]] > 0 {
				removed[(*small)[0]]--
				heap.Pop(small)
			}
			for large.Len() > 0 && removed[(*large)[0]] > 0 {
				removed[(*large)[0]]--
				heap.Pop(large)
			}

			// Rebalance
			if small.Len() > large.Len()+1 {
				heap.Push(large, heap.Pop(small))
			} else if large.Len() > small.Len() {
				heap.Push(small, heap.Pop(large))
			}
		}

		// Get median
		if i >= k-1 {
			if k%2 == 1 {
				result = append(result, float64((*small)[0]))
			} else {
				result = append(result, float64((*small)[0]+(*large)[0])/2.0)
			}
		}
	}

	return result
}`,
    hints: [
      'Use two heaps: a max heap for the smaller half and a min heap for the larger half.',
      'Maintain the invariant that the size of the heaps differs by at most 1.',
      'When removing elements, use lazy deletion to avoid expensive heap reconstruction.',
      'Calculate the median based on the top elements of both heaps.',
    ],
  },
  {
    id: 'lc_579_best_time_buy_sell_with_cooldown',
    title: 'Best Time to Buy and Sell with Cooldown (Window)',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 579,
    acceptanceRate: 47,
    totalAttempts: 8730,
    tags: ['Sliding Window', 'Dynamic Programming', 'Stock', 'State Machine'],
    description: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the ith day.

Find the maximum profit you can achieve. You may complete as many transactions as you like with the following constraints:
- After you sell your stock, you cannot buy stock on the next day (cooldown of 1 day)

**Example 1:**
\`\`\`
Input: prices = [3,1,4]
Output: 3
Explanation: transactions = [buy, sell]
\`\`\`

**Example 2:**
\`\`\`
Input: prices = [1,2,3,0,2]
Output: 3
Explanation: transactions = [buy, sell, cooldown, buy, sell]
\`\`\`

**Constraints:**
- 1 <= prices.length <= 5 * 10^4
- 0 <= prices[i] <= 10^3`,
    code: `package main

func maxProfitWithCooldown(prices []int) int {
	// TODO: Find max profit with cooldown constraint
	// Use DP with states: hold, sold, cooldown
	// For each day, track best profit in each state
	// hold: profit if currently holding stock
	// sold: profit if just sold
	// cooldown: profit if in cooldown period
	// Time: O(n), Space: O(1)
	return 0
}

func main() {
	println(maxProfitWithCooldown([]int{3, 1, 4}))       // Expected: 3
	println(maxProfitWithCooldown([]int{1, 2, 3, 0, 2}))  // Expected: 3
}`,
    testCode: `package main

import "testing"

func TestMaxProfitWithCooldown(t *testing.T) {
	tests := []struct {
		name   string
		prices []int
		want   int
	}{
		{
			name:   "example 1",
			prices: []int{3, 1, 4},
			want:   3,
		},
		{
			name:   "example 2",
			prices: []int{1, 2, 3, 0, 2},
			want:   3,
		},
		{
			name:   "no profit",
			prices: []int{5, 4, 3, 2, 1},
			want:   0,
		},
		{
			name:   "single transaction",
			prices: []int{1, 2},
			want:   1,
		},
		{
			name:   "multiple transactions",
			prices: []int{1, 4, 2, 7, 5, 11},
			want:   13,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := maxProfitWithCooldown(tt.prices); got != tt.want {
				t.Errorf("maxProfitWithCooldown(%v) = %d, want %d", tt.prices, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func maxProfitWithCooldown(prices []int) int {
	if len(prices) <= 1 {
		return 0
	}

	hold := -prices[0]
	sold := 0
	cooldown := 0

	for i := 1; i < len(prices); i++ {
		prevHold := hold
		prevSold := sold
		prevCooldown := cooldown

		// Hold: either was holding or buy today
		hold = max(prevHold, prevCooldown-prices[i])

		// Sold: sell today
		sold = prevHold + prices[i]

		// Cooldown: was in cooldown or just sold
		cooldown = max(prevCooldown, prevSold)
	}

	return max(sold, cooldown)
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Use dynamic programming with three states: hold, sold, and cooldown.',
      'For each day, calculate the best profit achievable in each state.',
      'Holding means you own the stock; sold means you just sold; cooldown means you cannot trade.',
      'The answer is the maximum profit after processing all days in the sold or cooldown state.',
    ],
  },
  {
    id: 'lc_580_maximum_avg_subarray_length_k',
    title: 'Maximum Average Subarray Length K',
    category: 'Two Pointers',
    difficulty: 'easy',
    order: 580,
    acceptanceRate: 56,
    totalAttempts: 10200,
    tags: ['Sliding Window', 'Array', 'Average', 'Optimization'],
    description: `Given an array consisting of n integers, find the contiguous subarray whose length is greater than or equal to \`k\` that has the maximum average value. Return this maximum average.

Any answer with a difference less than 1e-5 from the actual answer will be accepted.

**Example 1:**
\`\`\`
Input: [1,12,-5,-6,50,3], k = 4
Output: 12.75
Explanation: Maximum average is (12-5-6+50)/4 = 12.75
\`\`\`

**Example 2:**
\`\`\`
Input: [5], k = 1
Output: 5.0
\`\`\`

**Constraints:**
- 1 <= n <= 10^4
- -10^4 <= nums[i] <= 10^4
- 1 <= k <= n`,
    code: `package main

func findMaxAverage(nums []int, k int) float64 {
	// TODO: Find maximum average of subarray with length >= k
	// Build prefix sum array for quick range sum calculation
	// For each starting position, calculate average of subarrays
	// Use sliding window to optimize computation
	// Time: O(n), Space: O(1)
	return 0.0
}

func main() {
	println(findMaxAverage([]int{1, 12, -5, -6, 50, 3}, 4))  // Expected: 12.75
	println(findMaxAverage([]int{5}, 1))                       // Expected: 5.0
}`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestFindMaxAverage(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want float64
	}{
		{
			name: "example 1",
			nums: []int{1, 12, -5, -6, 50, 3},
			k:    4,
			want: 12.75,
		},
		{
			name: "example 2",
			nums: []int{5},
			k:    1,
			want: 5.0,
		},
		{
			name: "negative numbers",
			nums: []int{-1, -2, -3, -4},
			k:    2,
			want: -2.5,
		},
		{
			name: "single element",
			nums: []int{10},
			k:    1,
			want: 10.0,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := findMaxAverage(tt.nums, tt.k)
			if math.Abs(got-tt.want) > 1e-5 {
				t.Errorf("findMaxAverage(%v, %d) = %f, want %f", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func findMaxAverage(nums []int, k int) float64 {
	// Calculate sum of first k elements
	windowSum := 0
	for i := 0; i < k; i++ {
		windowSum += nums[i]
	}

	maxSum := windowSum

	// Slide the window and track maximum sum
	for i := k; i < len(nums); i++ {
		windowSum = windowSum - nums[i-k] + nums[i]
		if windowSum > maxSum {
			maxSum = windowSum
		}
	}

	// Return maximum average
	return float64(maxSum) / float64(k)
}`,
    hints: [
      'To maximize average, you need to maximize the sum (since the length k is fixed).',
      'Use a sliding window to efficiently calculate the sum of subarrays of length k.',
      'Track the maximum sum encountered and convert it to average at the end.',
      'The maximum average will always be achieved with a subarray of exactly length k (any longer subarray would have a smaller or equal average).',
    ],
  },
]
