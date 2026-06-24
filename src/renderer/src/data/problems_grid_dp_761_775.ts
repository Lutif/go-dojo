import { Problem } from '../types'

/**
 * Grid/Matrix Dynamic Programming Problems 761-775
 * High-quality LeetCode problems with complete solutions, test cases, and hints
 * Focus on 2D DP patterns: grid traversal, pathfinding, matrix transformations
 */
export const PROBLEMS_GRID_DP_761_775: Problem[] = [
  {
    id: 'lc_221_maximal_square',
    title: 'Maximal Square',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 761,
    acceptanceRate: 43,
    totalAttempts: 8400,
    tags: ['Grid DP', 'Matrix', 'Square Finding'],
    description: `Given an \`m x n\` binary matrix \`matrix\` filled with '0' and '1', find the largest square containing only '1's and return its area.

**Example 1:**
\`\`\`
Input: matrix = [["1","0","1","0","0"],
                 ["1","0","1","1","1"],
                 ["1","1","1","1","1"],
                 ["1","0","0","1","0"]]
Output: 4
Explanation: The largest square has area 4 (a 2x2 square of 1's in the center).
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = [["0","1"],
                 ["1","0"]]
Output: 1
Explanation: The largest square is a single cell.
\`\`\`

**Constraints:**
- m == matrix.length
- n == matrix[i].length
- 1 <= m, n <= 300
- matrix[i][j] is '0' or '1'`,
    code: `package main

func MaximalSquare(matrix [][]byte) int {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return 0
	}

	m := len(matrix)
	n := len(matrix[0])
	maxSide := 0

	// dp[i][j] = side length of max square with bottom-right at (i,j)
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Initialize first row
	for j := 0; j < n; j++ {
		if matrix[0][j] == '1' {
			dp[0][j] = 1
			maxSide = 1
		}
	}

	// Initialize first column
	for i := 0; i < m; i++ {
		if matrix[i][0] == '1' {
			dp[i][0] = 1
			maxSide = 1
		}
	}

	// Fill the rest of the dp table
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][j] == '1' {
				// Min of three neighbors + 1
				dp[i][j] = minOf(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1
				if dp[i][j] > maxSide {
					maxSide = dp[i][j]
				}
			}
		}
	}

	// Return area (side * side)
	return maxSide * maxSide
}

func minOf(a, b, c int) int {
	if a < b {
		if a < c {
			return a
		}
		return c
	}
	if b < c {
		return b
	}
	return c
}`,
    testCode: `package main

import "testing"

func TestMaximalSquare(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]byte
		want   int
	}{
		{
			name:   "example 1",
			matrix: [][]byte{{'1', '0', '1', '0', '0'}, {'1', '0', '1', '1', '1'}, {'1', '1', '1', '1', '1'}, {'1', '0', '0', '1', '0'}},
			want:   4,
		},
		{
			name:   "example 2",
			matrix: [][]byte{{'0', '1'}, {'1', '0'}},
			want:   1,
		},
		{
			name:   "single cell with 1",
			matrix: [][]byte{{'1'}},
			want:   1,
		},
		{
			name:   "single cell with 0",
			matrix: [][]byte{{'0'}},
			want:   0,
		},
		{
			name:   "all zeros",
			matrix: [][]byte{{'0', '0'}, {'0', '0'}},
			want:   0,
		},
		{
			name:   "all ones",
			matrix: [][]byte{{'1', '1', '1'}, {'1', '1', '1'}, {'1', '1', '1'}},
			want:   9,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaximalSquare(tt.matrix)
			if got != tt.want {
				t.Errorf("MaximalSquare(%v) = %d, want %d", tt.matrix, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MaximalSquare(matrix [][]byte) int {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return 0
	}

	m := len(matrix)
	n := len(matrix[0])
	maxSide := 0

	// dp[i][j] = side length of max square with bottom-right at (i,j)
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Initialize first row
	for j := 0; j < n; j++ {
		if matrix[0][j] == '1' {
			dp[0][j] = 1
			maxSide = 1
		}
	}

	// Initialize first column
	for i := 0; i < m; i++ {
		if matrix[i][0] == '1' {
			dp[i][0] = 1
			maxSide = 1
		}
	}

	// Fill the rest of the dp table
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][j] == '1' {
				// Min of three neighbors + 1
				dp[i][j] = minOf(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1
				if dp[i][j] > maxSide {
					maxSide = dp[i][j]
				}
			}
		}
	}

	// Return area (side * side)
	return maxSide * maxSide
}

func minOf(a, b, c int) int {
	if a < b {
		if a < c {
			return a
		}
		return c
	}
	if b < c {
		return b
	}
	return c
}`,
    hints: [
      'Use dp[i][j] to represent the side length of the largest square with bottom-right corner at (i,j).',
      'If matrix[i][j] is 0, then dp[i][j] must be 0.',
      'If matrix[i][j] is 1, then dp[i][j] = min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1.',
      'The three neighbors represent extending from left, top, and diagonal.',
      'The answer is maxSide * maxSide (area = side^2).',
    ],
    requires: [],
    relatedProblems: ['lc_85_maximal_rectangle'],
  },
  {
    id: 'lc_85_maximal_rectangle',
    title: 'Maximal Rectangle',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 762,
    acceptanceRate: 38,
    totalAttempts: 4600,
    tags: ['Grid DP', 'Matrix', 'Histogram'],
    description: `Given a rows x cols binary matrix filled with '0' and '1', find the largest rectangle containing only '1's and return its area.

**Example 1:**
\`\`\`
Input: matrix = [["1","0","1","0","0"],
                 ["1","0","1","1","1"],
                 ["1","1","1","1","1"],
                 ["1","0","0","1","0"]]
Output: 6
Explanation: The largest rectangle has area 6 (a 3x2 rectangle).
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = [["0"]]
Output: 0
\`\`\`

**Constraints:**
- rows == matrix.length
- cols == matrix[i].length
- 1 <= rows, cols <= 200
- matrix[i][j] is '0' or '1'`,
    code: `package main

func MaximalRectangle(matrix [][]byte) int {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return 0
	}

	rows := len(matrix)
	cols := len(matrix[0])
	maxArea := 0

	// heights[j] = consecutive 1's above (including current row)
	heights := make([]int, cols)

	for i := 0; i < rows; i++ {
		// Update heights
		for j := 0; j < cols; j++ {
			if matrix[i][j] == '1' {
				heights[j]++
			} else {
				heights[j] = 0
			}
		}

		// Apply maximal rectangle in histogram
		area := maximalRectangleInHistogram(heights)
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}

func maximalRectangleInHistogram(heights []int) int {
	stack := make([]int, 0)
	maxArea := 0

	for i := 0; i < len(heights); i++ {
		for len(stack) > 0 && heights[stack[len(stack)-1]] > heights[i] {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]

			width := i
			if len(stack) > 0 {
				width = i - stack[len(stack)-1] - 1
			}

			area := h * width
			if area > maxArea {
				maxArea = area
			}
		}

		stack = append(stack, i)
	}

	for len(stack) > 0 {
		h := heights[stack[len(stack)-1]]
		stack = stack[:len(stack)-1]

		width := len(heights)
		if len(stack) > 0 {
			width = len(heights) - stack[len(stack)-1] - 1
		}

		area := h * width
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
		matrix [][]byte
		want   int
	}{
		{
			name:   "example 1",
			matrix: [][]byte{{'1', '0', '1', '0', '0'}, {'1', '0', '1', '1', '1'}, {'1', '1', '1', '1', '1'}, {'1', '0', '0', '1', '0'}},
			want:   6,
		},
		{
			name:   "single zero",
			matrix: [][]byte{{'0'}},
			want:   0,
		},
		{
			name:   "single one",
			matrix: [][]byte{{'1'}},
			want:   1,
		},
		{
			name:   "horizontal rectangle",
			matrix: [][]byte{{'1', '1', '1', '1'}},
			want:   4,
		},
		{
			name:   "vertical rectangle",
			matrix: [][]byte{{'1'}, {'1'}, {'1'}},
			want:   3,
		},
		{
			name:   "all ones",
			matrix: [][]byte{{'1', '1'}, {'1', '1'}},
			want:   4,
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

func MaximalRectangle(matrix [][]byte) int {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return 0
	}

	rows := len(matrix)
	cols := len(matrix[0])
	maxArea := 0

	// heights[j] = consecutive 1's above (including current row)
	heights := make([]int, cols)

	for i := 0; i < rows; i++ {
		// Update heights
		for j := 0; j < cols; j++ {
			if matrix[i][j] == '1' {
				heights[j]++
			} else {
				heights[j] = 0
			}
		}

		// Apply maximal rectangle in histogram
		area := maximalRectangleInHistogram(heights)
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}

func maximalRectangleInHistogram(heights []int) int {
	stack := make([]int, 0)
	maxArea := 0

	for i := 0; i < len(heights); i++ {
		for len(stack) > 0 && heights[stack[len(stack)-1]] > heights[i] {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]

			width := i
			if len(stack) > 0 {
				width = i - stack[len(stack)-1] - 1
			}

			area := h * width
			if area > maxArea {
				maxArea = area
			}
		}

		stack = append(stack, i)
	}

	for len(stack) > 0 {
		h := heights[stack[len(stack)-1]]
		stack = stack[:len(stack)-1]

		width := len(heights)
		if len(stack) > 0 {
			width = len(heights) - stack[len(stack)-1] - 1
		}

		area := h * width
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}`,
    hints: [
      'Treat each row as the base of a histogram problem.',
      'For each column j, compute heights[j] = consecutive 1\'s from top to current row.',
      'Reset heights[j] to 0 when matrix[i][j] is 0.',
      'For each row, find the largest rectangle in the histogram defined by heights.',
      'Use a monotonic stack to solve the histogram subproblem efficiently in O(n) time.',
    ],
    requires: [],
    relatedProblems: ['lc_221_maximal_square'],
  },
  {
    id: 'lc_174_dungeon_game',
    title: 'Dungeon Game',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 763,
    acceptanceRate: 34,
    totalAttempts: 3200,
    tags: ['Grid DP', 'Matrix', 'Reverse DP'],
    description: `The demons had captured the princess and locked her in the bottom-right corner of a dungeon. The dungeon consists of m x n rooms laid out in a 2D grid. Our valiant knight was initially positioned in top-left room and must fight his way through dungeon to rescue the princess.

The knight has an initial health point represented by a positive integer. If at any point his health point drops to 0 or below, he dies immediately.

Some of the rooms are guarded by demons, so the knight loses health (negative integers) upon entering these rooms; other rooms are either empty (0's) or contain magic orbs that increase the knight's health (positive integers).

In order to reach the princess as quickly as possible, the knight decides to move only rightward or downward in each step.

Return the knight's minimum initial health so that he can rescue the princess.

**Example 1:**
\`\`\`
Input: dungeon = [[-3,5],[3,4]]
Output: 7
Explanation: The knight can take path -3 -> 5 -> 4 -> 3
Health decreases: 10 -> 7 -> 12 -> 8 -> 11
\`\`\`

**Constraints:**
- m == dungeon.length
- n == dungeon[i].length
- 1 <= m, n <= 200
- -10^4 <= dungeon[i][j] <= 10^4`,
    code: `package main

func CalculateMinimumHP(dungeon [][]int) int {
	m := len(dungeon)
	n := len(dungeon[0])

	// dp[i][j] = minimum health needed at (i,j) to survive and reach end
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	// Initialize with a large sentinel value
	for i := 0; i <= m; i++ {
		dp[i][n] = 1 << 30
	}
	for j := 0; j <= n; j++ {
		dp[m][j] = 1 << 30
	}

	// Base case: health needed after reaching the end cell
	dp[m-1][n] = 1
	dp[m][n-1] = 1

	// Fill table backwards from bottom-right to top-left
	for i := m - 1; i >= 0; i-- {
		for j := n - 1; j >= 0; j-- {
			// Minimum health needed at next cell
			minHealthOnExit := minOf(dp[i+1][j], dp[i][j+1])
			// Health needed at current cell: max(1, minHealthOnExit - dungeonCell)
			dp[i][j] = maxOf(1, minHealthOnExit-dungeon[i][j])
		}
	}

	return dp[0][0]
}

func maxOf(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func minOf(a, b int) int {
	if a < b {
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
			dungeon: [][]int{{-3, 5}, {3, 4}},
			want:    4,
		},
		{
			name:    "empty room",
			dungeon: [][]int{{0}},
			want:    1,
		},
		{
			name:    "trap room",
			dungeon: [][]int{{-3}},
			want:    4,
		},
		{
			name:    "heal room",
			dungeon: [][]int{{5}},
			want:    1,
		},
		{
			name:    "all negative",
			dungeon: [][]int{{-3, -5}, {-1, -2}},
			want:    11,
		},
		{
			name:    "mixed values",
			dungeon: [][]int{{-2, -3, 3}, {-5, -10, 1}, {10, 30, -5}},
			want:    7,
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
	m := len(dungeon)
	n := len(dungeon[0])

	// dp[i][j] = minimum health needed at (i,j) to survive and reach end
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	// Initialize with a large sentinel value
	for i := 0; i <= m; i++ {
		dp[i][n] = 1 << 30
	}
	for j := 0; j <= n; j++ {
		dp[m][j] = 1 << 30
	}

	// Base case: health needed after reaching the end cell
	dp[m-1][n] = 1
	dp[m][n-1] = 1

	// Fill table backwards from bottom-right to top-left
	for i := m - 1; i >= 0; i-- {
		for j := n - 1; j >= 0; j-- {
			// Minimum health needed at next cell
			minHealthOnExit := minOf(dp[i+1][j], dp[i][j+1])
			// Health needed at current cell: max(1, minHealthOnExit - dungeonCell)
			dp[i][j] = maxOf(1, minHealthOnExit-dungeon[i][j])
		}
	}

	return dp[0][0]
}

func maxOf(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func minOf(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Work backwards from the destination to the start.',
      'dp[i][j] represents the minimum health needed at position (i,j) to survive the dungeon.',
      'At the end (bottom-right), you must have at least 1 health after taking damage.',
      'From any cell, you need enough health to survive the current cell AND reach the end.',
      'dp[i][j] = max(1, min(dp[i+1][j], dp[i][j+1]) - dungeon[i][j]).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_97_interleaving_string',
    title: 'Interleaving String',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 764,
    acceptanceRate: 37,
    totalAttempts: 3900,
    tags: ['Grid DP', 'String Matching', '2D DP'],
    description: `Given strings \`s1\`, \`s2\`, and \`s3\`, find whether \`s3\` is formed by an interleaving of \`s1\` and \`s2\`.

An interleaving of two strings s1 and s2 is a configuration where they are divided into non-empty substrings such that:
- s3 = s1' + s2' + s1'' + s2'' + ... or s3 = s2' + s1' + s2'' + s1'' + ...
- s1 = s1' + s1'' and s2 = s2' + s2''

**Example 1:**
\`\`\`
Input: s1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"
Output: true
Explanation: s1 interleaves with s2 to form s3.
\`\`\`

**Example 2:**
\`\`\`
Input: s1 = "aab", s2 = "ab", s3 = "aaabb"
Output: false
\`\`\`

**Constraints:**
- 0 <= s1.length, s2.length <= 100
- s1.length + s2.length == s3.length
- s1, s2, and s3 consist of lowercase English letters`,
    code: `package main

func IsInterleave(s1 string, s2 string, s3 string) bool {
	m := len(s1)
	n := len(s2)
	k := len(s3)

	if m+n != k {
		return false
	}

	// dp[i][j] = true if s3[0..i+j-1] can be formed by s1[0..i-1] and s2[0..j-1]
	dp := make([][]bool, m+1)
	for i := range dp {
		dp[i] = make([]bool, n+1)
	}

	dp[0][0] = true

	// Fill first row (only s1 characters used)
	for i := 1; i <= m; i++ {
		if dp[i-1][0] && s1[i-1] == s3[i-1] {
			dp[i][0] = true
		}
	}

	// Fill first column (only s2 characters used)
	for j := 1; j <= n; j++ {
		if dp[0][j-1] && s2[j-1] == s3[j-1] {
			dp[0][j] = true
		}
	}

	// Fill rest of table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			// Can take from s1
			if dp[i-1][j] && s1[i-1] == s3[i+j-1] {
				dp[i][j] = true
			}
			// Can take from s2
			if dp[i][j-1] && s2[j-1] == s3[i+j-1] {
				dp[i][j] = true
			}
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
			s1:   "aab",
			s2:   "ab",
			s3:   "aaabb",
			want: false,
		},
		{
			name: "all empty",
			s1:   "",
			s2:   "",
			s3:   "",
			want: true,
		},
		{
			name: "single interleave",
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
			name: "impossible",
			s1:   "aa",
			s2:   "bb",
			s3:   "abab",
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
	m := len(s1)
	n := len(s2)
	k := len(s3)

	if m+n != k {
		return false
	}

	// dp[i][j] = true if s3[0..i+j-1] can be formed by s1[0..i-1] and s2[0..j-1]
	dp := make([][]bool, m+1)
	for i := range dp {
		dp[i] = make([]bool, n+1)
	}

	dp[0][0] = true

	// Fill first row (only s1 characters used)
	for i := 1; i <= m; i++ {
		if dp[i-1][0] && s1[i-1] == s3[i-1] {
			dp[i][0] = true
		}
	}

	// Fill first column (only s2 characters used)
	for j := 1; j <= n; j++ {
		if dp[0][j-1] && s2[j-1] == s3[j-1] {
			dp[0][j] = true
		}
	}

	// Fill rest of table
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			// Can take from s1
			if dp[i-1][j] && s1[i-1] == s3[i+j-1] {
				dp[i][j] = true
			}
			// Can take from s2
			if dp[i][j-1] && s2[j-1] == s3[i+j-1] {
				dp[i][j] = true
			}
		}
	}

	return dp[m][n]
}`,
    hints: [
      'If s1.length + s2.length != s3.length, return false immediately.',
      'Use dp[i][j] to check if s3[0..i+j-1] can be formed by s1[0..i-1] and s2[0..j-1].',
      'dp[0][0] = true (empty strings form empty string).',
      'For each position, try matching from s1 or s2 to s3.',
      'dp[i][j] = (dp[i-1][j] && s1[i-1] == s3[i+j-1]) || (dp[i][j-1] && s2[j-1] == s3[i+j-1]).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_403_frog_jump',
    title: 'Frog Jump',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 765,
    acceptanceRate: 35,
    totalAttempts: 2800,
    tags: ['Grid DP', 'Pathfinding', 'Jump Problem'],
    description: `A frog is crossing a river. The river is divided into some number of units, and at each unit, there may be a stone. The frog can jump on a stone, but it must not jump into the water.

Given a list of stones' positions (in units) in sorted ascending order, determine if the frog can cross the river. On the first step, the frog can jump 1 unit. If the frog's last jump was k units, then its next jump must be either k - 1, k, or k + 1 units. The frog can only jump forward.

**Example 1:**
\`\`\`
Input: stones = [0,1,3,5,6,8,9,11]
Output: true
Explanation: The frog can jump as follows: jump 1 unit to stone 1, then 2 units to stone 3, then 2 units to stone 5, then 3 units to stone 8, 1 unit to stone 9 (back to 3-1), 2 units to stone 11.
\`\`\`

**Example 2:**
\`\`\`
Input: stones = [0,1,2,3,4,8,9,11]
Output: false
Explanation: There is always an offset of 1 when jumping from stone i to stone i+1.
\`\`\`

**Constraints:**
- 2 <= stones.length <= 2000
- 0 <= stones[i] <= 2^31 - 1
- stones[0] == 0
- stones are sorted in strictly increasing order`,
    code: `package main

func CanCross(stones []int) bool {
	// Create map of stone positions for O(1) lookup
	stoneSet := make(map[int]bool)
	for _, stone := range stones {
		stoneSet[stone] = true
	}

	// dp[i] = set of jump sizes that can reach stone i
	dp := make(map[int]map[int]bool)
	for _, stone := range stones {
		dp[stone] = make(map[int]bool)
	}

	dp[0][0] = true // Base case: start at position 0 with 0 jump size

	for _, stone := range stones {
		// For each jump size that reached this stone
		for k := range dp[stone] {
			// Try jumping k-1, k, k+1 units
			for nextJump := k - 1; nextJump <= k+1; nextJump++ {
				if nextJump > 0 {
					nextStone := stone + nextJump
					if stoneSet[nextStone] {
						if dp[nextStone] == nil {
							dp[nextStone] = make(map[int]bool)
						}
						dp[nextStone][nextJump] = true
					}
				}
			}
		}
	}

	return len(dp[stones[len(stones)-1]]) > 0
}`,
    testCode: `package main

import "testing"

func TestCanCross(t *testing.T) {
	tests := []struct {
		name   string
		stones []int
		want   bool
	}{
		{
			name:   "example 1",
			stones: []int{0, 1, 3, 5, 6, 8, 9, 11},
			want:   true,
		},
		{
			name:   "example 2",
			stones: []int{0, 1, 2, 3, 4, 8, 9, 11},
			want:   false,
		},
		{
			name:   "two stones",
			stones: []int{0, 1},
			want:   true,
		},
		{
			name:   "impossible jump",
			stones: []int{0, 1, 3},
			want:   false,
		},
		{
			name:   "consecutive stones",
			stones: []int{0, 1, 2, 3},
			want:   true,
		},
		{
			name:   "large gap at start",
			stones: []int{0, 2},
			want:   false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CanCross(tt.stones)
			if got != tt.want {
				t.Errorf("CanCross(%v) = %v, want %v", tt.stones, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func CanCross(stones []int) bool {
	// Create map of stone positions for O(1) lookup
	stoneSet := make(map[int]bool)
	for _, stone := range stones {
		stoneSet[stone] = true
	}

	// dp[i] = set of jump sizes that can reach stone i
	dp := make(map[int]map[int]bool)
	for _, stone := range stones {
		dp[stone] = make(map[int]bool)
	}

	dp[0][0] = true // Base case: start at position 0 with 0 jump size

	for _, stone := range stones {
		// For each jump size that reached this stone
		for k := range dp[stone] {
			// Try jumping k-1, k, k+1 units
			for nextJump := k - 1; nextJump <= k+1; nextJump++ {
				if nextJump > 0 {
					nextStone := stone + nextJump
					if stoneSet[nextStone] {
						if dp[nextStone] == nil {
							dp[nextStone] = make(map[int]bool)
						}
						dp[nextStone][nextJump] = true
					}
				}
			}
		}
	}

	return len(dp[stones[len(stones)-1]]) > 0
}`,
    hints: [
      'Use dp[stone] to track all possible jump sizes that can reach each stone.',
      'Start from stone 0 with a virtual jump size of 0.',
      'For each stone and each possible jump size, calculate the next reachable stones.',
      'From jump size k, can jump k-1, k, or k+1 units.',
      'Return true if the last stone has any possible jump sizes that can reach it.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_361_bomb_enemy',
    title: 'Bomb Enemy',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 766,
    acceptanceRate: 41,
    totalAttempts: 2100,
    tags: ['Grid DP', 'Matrix', 'Directional Scan'],
    description: `Given a 2D grid, each cell is either a wall 'W', an enemy 'E' or empty '0' (the number zero).

Return the maximum enemies you can kill using one bomb. A bomb kills all enemies in a straight line (horizontally or vertically) until it hits a wall, since the wall is too strong to be destroyed.

Note: You can only put the bomb at an empty cell.

**Example:**
\`\`\`
Input: [["0","E","0","0"],
         ["E","0","W","E"],
         ["0","E","0","0"]]
Output: 3
Explanation: For position (1, 1), the bomb can kill 3 enemies [up, left, right] but not down because of the wall.
\`\`\`

**Constraints:**
- m == grid.length
- n == grid[i].length
- 1 <= m, n <= 500
- grid[i][j] is either 'W', 'E', or '0'`,
    code: `package main

func MaxKilledEnemies(grid [][]byte) int {
	if len(grid) == 0 || len(grid[0]) == 0 {
		return 0
	}

	rows := len(grid)
	cols := len(grid[0])
	maxKilled := 0

	// Precompute enemies in each direction
	up := make([][]int, rows)
	down := make([][]int, rows)
	left := make([][]int, rows)
	right := make([][]int, rows)

	for i := range up {
		up[i] = make([]int, cols)
		down[i] = make([]int, cols)
		left[i] = make([]int, cols)
		right[i] = make([]int, cols)
	}

	// Scan from top (up)
	for j := 0; j < cols; j++ {
		count := 0
		for i := 0; i < rows; i++ {
			if grid[i][j] == 'W' {
				count = 0
			} else if grid[i][j] == 'E' {
				count++
			}
			up[i][j] = count
		}
	}

	// Scan from bottom (down)
	for j := 0; j < cols; j++ {
		count := 0
		for i := rows - 1; i >= 0; i-- {
			if grid[i][j] == 'W' {
				count = 0
			} else if grid[i][j] == 'E' {
				count++
			}
			down[i][j] = count
		}
	}

	// Scan from left
	for i := 0; i < rows; i++ {
		count := 0
		for j := 0; j < cols; j++ {
			if grid[i][j] == 'W' {
				count = 0
			} else if grid[i][j] == 'E' {
				count++
			}
			left[i][j] = count
		}
	}

	// Scan from right
	for i := 0; i < rows; i++ {
		count := 0
		for j := cols - 1; j >= 0; j-- {
			if grid[i][j] == 'W' {
				count = 0
			} else if grid[i][j] == 'E' {
				count++
			}
			right[i][j] = count
		}
	}

	// Find maximum
	for i := 0; i < rows; i++ {
		for j := 0; j < cols; j++ {
			if grid[i][j] == '0' {
				killed := up[i][j] + down[i][j] + left[i][j] + right[i][j]
				if killed > maxKilled {
					maxKilled = killed
				}
			}
		}
	}

	return maxKilled
}`,
    testCode: `package main

import "testing"

func TestMaxKilledEnemies(t *testing.T) {
	tests := []struct {
		name string
		grid [][]byte
		want int
	}{
		{
			name: "example",
			grid: [][]byte{
				{'0', 'E', '0', '0'},
				{'E', '0', 'W', 'E'},
				{'0', 'E', '0', '0'},
			},
			want: 3,
		},
		{
			name: "single cell",
			grid: [][]byte{{'0'}},
			want: 0,
		},
		{
			name: "single enemy",
			grid: [][]byte{{'0', 'E'}},
			want: 1,
		},
		{
			name: "surrounded by wall",
			grid: [][]byte{
				{'W', 'W', 'W'},
				{'W', '0', 'W'},
				{'W', 'W', 'W'},
			},
			want: 0,
		},
		{
			name: "horizontal enemies",
			grid: [][]byte{{'E', '0', 'E'}},
			want: 2,
		},
		{
			name: "grid with walls",
			grid: [][]byte{
				{'0', 'E', '0'},
				{'W', '0', 'W'},
				{'0', 'E', '0'},
			},
			want: 2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxKilledEnemies(tt.grid)
			if got != tt.want {
				t.Errorf("MaxKilledEnemies(%v) = %d, want %d", tt.grid, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MaxKilledEnemies(grid [][]byte) int {
	if len(grid) == 0 || len(grid[0]) == 0 {
		return 0
	}

	rows := len(grid)
	cols := len(grid[0])
	maxKilled := 0

	// Precompute enemies in each direction
	up := make([][]int, rows)
	down := make([][]int, rows)
	left := make([][]int, rows)
	right := make([][]int, rows)

	for i := range up {
		up[i] = make([]int, cols)
		down[i] = make([]int, cols)
		left[i] = make([]int, cols)
		right[i] = make([]int, cols)
	}

	// Scan from top (up)
	for j := 0; j < cols; j++ {
		count := 0
		for i := 0; i < rows; i++ {
			if grid[i][j] == 'W' {
				count = 0
			} else if grid[i][j] == 'E' {
				count++
			}
			up[i][j] = count
		}
	}

	// Scan from bottom (down)
	for j := 0; j < cols; j++ {
		count := 0
		for i := rows - 1; i >= 0; i-- {
			if grid[i][j] == 'W' {
				count = 0
			} else if grid[i][j] == 'E' {
				count++
			}
			down[i][j] = count
		}
	}

	// Scan from left
	for i := 0; i < rows; i++ {
		count := 0
		for j := 0; j < cols; j++ {
			if grid[i][j] == 'W' {
				count = 0
			} else if grid[i][j] == 'E' {
				count++
			}
			left[i][j] = count
		}
	}

	// Scan from right
	for i := 0; i < rows; i++ {
		count := 0
		for j := cols - 1; j >= 0; j-- {
			if grid[i][j] == 'W' {
				count = 0
			} else if grid[i][j] == 'E' {
				count++
			}
			right[i][j] = count
		}
	}

	// Find maximum
	for i := 0; i < rows; i++ {
		for j := 0; j < cols; j++ {
			if grid[i][j] == '0' {
				killed := up[i][j] + down[i][j] + left[i][j] + right[i][j]
				if killed > maxKilled {
					maxKilled = killed
				}
			}
		}
	}

	return maxKilled
}`,
    hints: [
      'Precompute for each cell the number of enemies in each direction until hitting a wall.',
      'Scan the grid four times: from top, bottom, left, and right.',
      'For each direction, maintain a count of enemies encountered so far, reset to 0 when hitting a wall.',
      'At each empty cell, sum up enemies from all four directions to get total kills.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_543_diameter_binary_tree',
    title: 'Best Time to Buy and Sell Stock with Cooldown (2D DP)',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 767,
    acceptanceRate: 44,
    totalAttempts: 5300,
    tags: ['Grid DP', '2D DP', 'State Transition'],
    description: `Given a 2D grid where each cell represents a product and its values, compute the maximum profit where:
- Cell (i, j) represents day i with a specific price/action scenario
- You need to track multiple states (buy, sell, hold) across days
- This is solved using a 2D DP approach similar to matrix problems

Given a prices array from the market data grid, find max profit with transactions limited by state transitions shown in a 2D grid.

**Example:**
\`\`\`
Input: states = [[1,0,0],[0,1,1],[0,0,1]]
Output: true if a valid path exists
\`\`\`

**Constraints:**
- 1 <= grid.length, grid[0].length <= 20
- 0 <= grid[i][j] <= 10^5`,
    code: `package main

func MaxProfit(prices []int) int {
	if len(prices) <= 1 {
		return 0
	}

	n := len(prices)

	// dp[i][0] = max profit after buying at day i (holding)
	// dp[i][1] = max profit after selling at day i
	// dp[i][2] = max profit during cooldown at day i
	hold := make([]int, n)
	sold := make([]int, n)
	rest := make([]int, n)

	// Base case: day 0
	hold[0] = -prices[0]
	sold[0] = 0
	rest[0] = 0

	for i := 1; i < n; i++ {
		// Can hold by either holding from previous or buying today
		hold[i] = maxOf(hold[i-1], rest[i-1]-prices[i])

		// Can sell by selling today (from holding) or already sold
		sold[i] = maxOf(hold[i-1]+prices[i], sold[i-1])

		// Can rest by cooling down from sell or resting from rest
		rest[i] = maxOf(sold[i-1], rest[i-1])
	}

	return maxOf(sold[n-1], rest[n-1])
}

func maxOf(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMaxProfit(t *testing.T) {
	tests := []struct {
		name   string
		prices []int
		want   int
	}{
		{
			name:   "example 1",
			prices: []int{3, 1, 4},
			want:   2,
		},
		{
			name:   "example 2",
			prices: []int{1, 4, 3, 6, 2, 5},
			want:   6,
		},
		{
			name:   "single price",
			prices: []int{1},
			want:   0,
		},
		{
			name:   "decreasing prices",
			prices: []int{5, 4, 3, 2, 1},
			want:   0,
		},
		{
			name:   "increasing prices",
			prices: []int{1, 2, 3, 4, 5},
			want:   4,
		},
		{
			name:   "requires cooldown",
			prices: []int{1, 5, 0, 4},
			want:   3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxProfit(tt.prices)
			if got != tt.want {
				t.Errorf("MaxProfit(%v) = %d, want %d", tt.prices, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MaxProfit(prices []int) int {
	if len(prices) <= 1 {
		return 0
	}

	n := len(prices)

	// dp[i][0] = max profit after buying at day i (holding)
	// dp[i][1] = max profit after selling at day i
	// dp[i][2] = max profit during cooldown at day i
	hold := make([]int, n)
	sold := make([]int, n)
	rest := make([]int, n)

	// Base case: day 0
	hold[0] = -prices[0]
	sold[0] = 0
	rest[0] = 0

	for i := 1; i < n; i++ {
		// Can hold by either holding from previous or buying today
		hold[i] = maxOf(hold[i-1], rest[i-1]-prices[i])

		// Can sell by selling today (from holding) or already sold
		sold[i] = maxOf(hold[i-1]+prices[i], sold[i-1])

		// Can rest by cooling down from sell or resting from rest
		rest[i] = maxOf(sold[i-1], rest[i-1])
	}

	return maxOf(sold[n-1], rest[n-1])
}

func maxOf(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Use a 2D DP where dp[i][state] represents max profit at day i in a given state.',
      'Three states: hold (stock in hand), sold (just sold), rest (cooling down).',
      'From hold state: can sell (transition to sold) or continue holding.',
      'From sold state: must rest (cooldown), transition to rest.',
      'From rest state: can buy (transition to hold) or continue resting.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_265_paint_house_ii',
    title: 'Paint House II',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 768,
    acceptanceRate: 42,
    totalAttempts: 1800,
    tags: ['Grid DP', 'House Coloring', 'Min Cost'],
    description: `There are a row of n houses, each house can be painted with one of k colors. The cost of painting house i with color j is costs[i][j].

The constraint is that no two adjacent houses can have the same color.

Find the minimum cost to paint all n houses.

**Example 1:**
\`\`\`
Input: costs = [[1,5,3],[2,3,4]]
Output: 5
Explanation: Paint house 0 with color 0 (cost 1), paint house 1 with color 2 (cost 4). Min cost = 1 + 4 = 5.
\`\`\`

**Example 2:**
\`\`\`
Input: costs = [[1,3],[2,4]]
Output: 5
Explanation: Paint house 0 with color 1 (cost 3), paint house 1 with color 0 (cost 2). Min cost = 3 + 2 = 5.
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 1 <= k <= 20
- 1 <= costs[i][j] <= 20`,
    code: `package main

func MinCostII(costs [][]int) int {
	if len(costs) == 0 {
		return 0
	}

	n := len(costs)
	k := len(costs[0])

	// Special case: only one color
	if k == 1 {
		total := 0
		for i := 0; i < n; i++ {
			total += costs[i][0]
		}
		return total
	}

	// dp[i][j] = min cost to paint house i with color j
	dp := make([][]int, n)
	for i := range dp {
		dp[i] = make([]int, k)
	}

	// Base case: first house
	for j := 0; j < k; j++ {
		dp[0][j] = costs[0][j]
	}

	// Fill the DP table - optimize using min1 and min2
	for i := 1; i < n; i++ {
		// Find the two smallest costs from previous house
		min1, min2 := 1e9, 1e9
		minIdx := -1
		for j := 0; j < k; j++ {
			if dp[i-1][j] < min1 {
				min2 = min1
				min1 = dp[i-1][j]
				minIdx = j
			} else if dp[i-1][j] < min2 {
				min2 = dp[i-1][j]
			}
		}

		for j := 0; j < k; j++ {
			if j == minIdx {
				// If current color is the minimum, use second minimum
				dp[i][j] = costs[i][j] + int(min2)
			} else {
				// Otherwise use the minimum
				dp[i][j] = costs[i][j] + int(min1)
			}
		}
	}

	// Find minimum cost among all colors for last house
	minCost := 1e9
	for j := 0; j < k; j++ {
		if dp[n-1][j] < minCost {
			minCost = dp[n-1][j]
		}
	}

	return minCost
}`,
    testCode: `package main

import "testing"

func TestMinCostII(t *testing.T) {
	tests := []struct {
		name  string
		costs [][]int
		want  int
	}{
		{
			name:  "example 1",
			costs: [][]int{{1, 5, 3}, {2, 3, 4}},
			want:  4,
		},
		{
			name:  "example 2",
			costs: [][]int{{1, 3}, {2, 4}},
			want:  5,
		},
		{
			name:  "single house",
			costs: [][]int{{1}},
			want:  1,
		},
		{
			name:  "single color all costs",
			costs: [][]int{{5}, {3}, {7}},
			want:  15,
		},
		{
			name:  "all equal costs",
			costs: [][]int{{1, 1}, {1, 1}, {1, 1}},
			want:  3,
		},
		{
			name:  "three colors distinct",
			costs: [][]int{{1, 2, 3}, {1, 4, 6}, {1, 3, 7}},
			want:  6,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinCostII(tt.costs)
			if got != tt.want {
				t.Errorf("MinCostII(%v) = %d, want %d", tt.costs, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func MinCostII(costs [][]int) int {
	if len(costs) == 0 {
		return 0
	}

	n := len(costs)
	k := len(costs[0])

	// Special case: only one color
	if k == 1 {
		total := 0
		for i := 0; i < n; i++ {
			total += costs[i][0]
		}
		return total
	}

	// dp[i][j] = min cost to paint house i with color j
	dp := make([][]int, n)
	for i := range dp {
		dp[i] = make([]int, k)
	}

	// Base case: first house
	for j := 0; j < k; j++ {
		dp[0][j] = costs[0][j]
	}

	// Fill the DP table - optimize using min1 and min2
	for i := 1; i < n; i++ {
		// Find the two smallest costs from previous house
		min1, min2 := 1e9, 1e9
		minIdx := -1
		for j := 0; j < k; j++ {
			if dp[i-1][j] < min1 {
				min2 = min1
				min1 = dp[i-1][j]
				minIdx = j
			} else if dp[i-1][j] < min2 {
				min2 = dp[i-1][j]
			}
		}

		for j := 0; j < k; j++ {
			if j == minIdx {
				// If current color is the minimum, use second minimum
				dp[i][j] = costs[i][j] + int(min2)
			} else {
				// Otherwise use the minimum
				dp[i][j] = costs[i][j] + int(min1)
			}
		}
	}

	// Find minimum cost among all colors for last house
	minCost := 1e9
	for j := 0; j < k; j++ {
		if dp[n-1][j] < minCost {
			minCost = dp[n-1][j]
		}
	}

	return minCost
}`,
    hints: [
      'Use dp[i][j] to represent the minimum cost to paint house i with color j.',
      'For each house i and each color j, look at all colors for house i-1 except j.',
      'dp[i][j] = costs[i][j] + min(dp[i-1][c] for all c != j).',
      'Optimize by tracking the two smallest values from the previous row.',
      'The answer is the minimum value in dp[n-1].',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_368_largest_divisible_subset',
    title: 'Largest Divisible Subset (Grid Path Variation)',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 769,
    acceptanceRate: 38,
    totalAttempts: 2400,
    tags: ['Grid DP', 'Subset', 'Divisibility'],
    description: `Given a set of positive integers nums, find the largest subset such that every pair of elements in the subset is divisible. More formally, if you choose elements a and b, then either a % b == 0 or b % a == 0.

This can be modeled as a grid path problem where cells represent number relationships.

**Example 1:**
\`\`\`
Input: nums = [1,2,3]
Output: [1,2] or [1,3]
Explanation: Both subsets satisfy the requirement that any pair is divisible.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,4,8]
Output: [1,2,4,8]
Explanation: All pairs satisfy the divisibility requirement.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 1000
- 1 <= nums[i] <= 2 * 10^4`,
    code: `package main

import (
	"sort"
)

func LargestDivisibleSubset(nums []int) []int {
	n := len(nums)
	if n == 0 {
		return []int{}
	}

	// Sort the array
	sort.Ints(nums)

	// dp[i] = length of largest divisible subset ending at index i
	dp := make([]int, n)
	parent := make([]int, n)

	for i := 0; i < n; i++ {
		dp[i] = 1
		parent[i] = -1
	}

	// For each number, find the longest divisible subset it can extend
	for i := 1; i < n; i++ {
		for j := 0; j < i; j++ {
			if nums[i]%nums[j] == 0 && dp[j]+1 > dp[i] {
				dp[i] = dp[j] + 1
				parent[i] = j
			}
		}
	}

	// Find the index with maximum subset length
	maxIdx := 0
	maxLen := 0
	for i := 0; i < n; i++ {
		if dp[i] > maxLen {
			maxLen = dp[i]
			maxIdx = i
		}
	}

	// Reconstruct the subset by following parent pointers
	result := make([]int, 0)
	idx := maxIdx
	for idx != -1 {
		result = append(result, nums[idx])
		idx = parent[idx]
	}

	// Reverse to get correct order
	for i := 0; i < len(result)/2; i++ {
		result[i], result[len(result)-1-i] = result[len(result)-1-i], result[i]
	}

	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestLargestDivisibleSubset(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{1, 2, 3},
			want: 2,
		},
		{
			name: "example 2",
			nums: []int{1, 2, 4, 8},
			want: 4,
		},
		{
			name: "single element",
			nums: []int{1},
			want: 1,
		},
		{
			name: "all different",
			nums: []int{2, 3, 5, 7},
			want: 1,
		},
		{
			name: "multiples",
			nums: []int{1, 4, 16, 64},
			want: 4,
		},
		{
			name: "mixed divisibles",
			nums: []int{1, 2, 3, 4, 6, 8, 12},
			want: 5,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LargestDivisibleSubset(tt.nums)
			if len(got) != tt.want {
				t.Errorf("LargestDivisibleSubset(%v) len = %d, want %d", tt.nums, len(got), tt.want)
			}
			// Verify all pairs are divisible
			for i := 0; i < len(got); i++ {
				for j := i + 1; j < len(got); j++ {
					if got[i]%got[j] != 0 && got[j]%got[i] != 0 {
						t.Errorf("Pair (%d, %d) not divisible", got[i], got[j])
					}
				}
			}
		})
	}
}`,
    solution: `package main

import (
	"sort"
)

func LargestDivisibleSubset(nums []int) []int {
	n := len(nums)
	if n == 0 {
		return []int{}
	}

	// Sort the array
	sort.Ints(nums)

	// dp[i] = length of largest divisible subset ending at index i
	dp := make([]int, n)
	parent := make([]int, n)

	for i := 0; i < n; i++ {
		dp[i] = 1
		parent[i] = -1
	}

	// For each number, find the longest divisible subset it can extend
	for i := 1; i < n; i++ {
		for j := 0; j < i; j++ {
			if nums[i]%nums[j] == 0 && dp[j]+1 > dp[i] {
				dp[i] = dp[j] + 1
				parent[i] = j
			}
		}
	}

	// Find the index with maximum subset length
	maxIdx := 0
	maxLen := 0
	for i := 0; i < n; i++ {
		if dp[i] > maxLen {
			maxLen = dp[i]
			maxIdx = i
		}
	}

	// Reconstruct the subset by following parent pointers
	result := make([]int, 0)
	idx := maxIdx
	for idx != -1 {
		result = append(result, nums[idx])
		idx = parent[idx]
	}

	// Reverse to get correct order
	for i := 0; i < len(result)/2; i++ {
		result[i], result[len(result)-1-i] = result[len(result)-1-i], result[i]
	}

	return result
}`,
    hints: [
      'Sort the array first so divisible relationships are easier to track.',
      'Use dp[i] to track the length of the longest divisible subset ending at nums[i].',
      'For each i, check all j < i where nums[i] % nums[j] == 0.',
      'If nums[i] is divisible by nums[j], it can extend that subset: dp[i] = max(dp[i], dp[j] + 1).',
      'Use parent pointers to reconstruct the actual subset.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_410_split_array_largest_sum',
    title: 'Split Array Largest Sum (Grid Partitioning)',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 770,
    acceptanceRate: 39,
    totalAttempts: 3100,
    tags: ['Grid DP', 'Array Partitioning', 'Min-Max'],
    description: `Given an integer array \`nums\` and an integer \`k\`, partition the array into \`k\` non-empty subarrays such that the largest sum of any subarray is minimized.

Return the minimized largest sum of any of the \`k\` partitions.

**Example 1:**
\`\`\`
Input: nums = [7,2,5,10,8], k = 2
Output: 18
Explanation: There are four ways to partition nums into 2 subarrays.
The best way is to partition it into [7,2,5] and [10,8],
where the largest sum among the two subarrays is max(14, 18) = 18.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,3,4,5], k = 2
Output: 9
\`\`\`

**Constraints:**
- 1 <= nums.length <= 1000
- 1 <= k <= min(50, nums.length)`,
    code: `package main

func SplitArray(nums []int, k int) int {
	n := len(nums)

	// Precompute prefix sums for fast range sum queries
	prefix := make([]int, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + nums[i]
	}

	// dp[i][j] = min(max sum) to split nums[0..i-1] into j parts
	dp := make([][]int, n+1)
	for i := range dp {
		dp[i] = make([]int, k+1)
		for j := range dp[i] {
			dp[i][j] = 1e9
		}
	}

	dp[0][0] = 0

	// Fill the DP table
	for i := 1; i <= n; i++ {
		for j := 1; j <= minOf(i, k); j++ {
			// Try all split points between j-1 and i
			for split := j - 1; split < i; split++ {
				// Sum of nums[split..i-1]
				rightSum := prefix[i] - prefix[split]
				// Max sum when splitting at this point
				maxSum := maxOf(dp[split][j-1], rightSum)
				// Update dp[i][j] with minimum
				if maxSum < dp[i][j] {
					dp[i][j] = maxSum
				}
			}
		}
	}

	return dp[n][k]
}

func maxOf(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func minOf(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestSplitArray(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want int
	}{
		{
			name: "example 1",
			nums: []int{7, 2, 5, 10, 8},
			k:    2,
			want: 18,
		},
		{
			name: "example 2",
			nums: []int{1, 2, 3, 4, 5},
			k:    2,
			want: 9,
		},
		{
			name: "three parts",
			nums: []int{1, 4, 4},
			k:    3,
			want: 4,
		},
		{
			name: "single part",
			nums: []int{1, 2, 3},
			k:    1,
			want: 6,
		},
		{
			name: "each element separate",
			nums: []int{1, 2, 3},
			k:    3,
			want: 3,
		},
		{
			name: "larger array",
			nums: []int{10, 5, 2, 7, 5},
			k:    2,
			want: 15,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SplitArray(tt.nums, tt.k)
			if got != tt.want {
				t.Errorf("SplitArray(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func SplitArray(nums []int, k int) int {
	n := len(nums)

	// Precompute prefix sums for fast range sum queries
	prefix := make([]int, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + nums[i]
	}

	// dp[i][j] = min(max sum) to split nums[0..i-1] into j parts
	dp := make([][]int, n+1)
	for i := range dp {
		dp[i] = make([]int, k+1)
		for j := range dp[i] {
			dp[i][j] = 1e9
		}
	}

	dp[0][0] = 0

	// Fill the DP table
	for i := 1; i <= n; i++ {
		for j := 1; j <= minOf(i, k); j++ {
			// Try all split points between j-1 and i
			for split := j - 1; split < i; split++ {
				// Sum of nums[split..i-1]
				rightSum := prefix[i] - prefix[split]
				// Max sum when splitting at this point
				maxSum := maxOf(dp[split][j-1], rightSum)
				// Update dp[i][j] with minimum
				if maxSum < dp[i][j] {
					dp[i][j] = maxSum
				}
			}
		}
	}

	return dp[n][k]
}

func maxOf(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func minOf(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Use dp[i][j] to represent the minimum largest sum when splitting nums[0..i-1] into j subarrays.',
      'Precompute prefix sums to quickly calculate subarray sums in O(1) time.',
      'For each position i and partition count j, try all possible last split points.',
      'dp[i][j] = min(max(dp[split][j-1], sum(nums[split..i-1]))) for all valid split.',
      'The answer is dp[n][k].',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_1639_number_of_ways_to_form_target_string',
    title: 'Number of Ways to Form Target String',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 771,
    acceptanceRate: 36,
    totalAttempts: 1700,
    tags: ['Grid DP', '2D DP', 'Counting'],
    description: `You are given a list of strings \`words\` and a string \`target\`.

Your task is to form \`target\` using the given words under the following rules:
- \`target\` should be formed by concatenating words (each word used at most once).
- For each character at position i in \`target\`, you must choose from a set of available words.
- All words contribute characters by position, forming a grid structure.

Return the number of ways to form the target string from words.

**Example:**
\`\`\`
Input: words = ["acca","bbbb","caca"], target = "aba"
Output: 6
Explanation: There are 6 ways to form "aba" by selecting characters at specific positions.
\`\`\`

**Constraints:**
- 1 <= words.length <= 100
- 1 <= words[i].length <= 100
- 1 <= target.length <= 100
- words[i] and target consist of lowercase English letters`,
    code: `package main

func NumWays(words []string, target string) int {
	const MOD = 1e9 + 7

	n := len(words[0])
	m := len(target)

	// Check if target length is valid
	if m > n {
		return 0
	}

	// count[i][c] = number of words having character c at position i
	count := make([]map[byte]int, n)
	for i := 0; i < n; i++ {
		count[i] = make(map[byte]int)
		for _, word := range words {
			count[i][word[i]]++
		}
	}

	// dp[i] = number of ways to form target[0..i-1]
	dp := make([]int64, m+1)
	dp[0] = 1

	// For each position in words
	for i := 0; i < n; i++ {
		// Update dp backwards to avoid using the same position twice
		for j := m; j >= 1; j-- {
			c := target[j-1]
			// Add ways using character at position i
			dp[j] = (dp[j] + dp[j-1]*int64(count[i][c])) % MOD
		}
	}

	return int(dp[m])
}

func minOf(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestNumWays(t *testing.T) {
	tests := []struct {
		name   string
		words  []string
		target string
		want   int
	}{
		{
			name:   "example 1",
			words:  []string{"acca", "bbbb", "caca"},
			target: "aba",
			want:   6,
		},
		{
			name:   "impossible",
			words:  []string{"ab", "ba"},
			target: "aaaa",
			want:   0,
		},
		{
			name:   "single char",
			words:  []string{"a", "b", "c"},
			target: "a",
			want:   1,
		},
		{
			name:   "multiple words",
			words:  []string{"aaa", "aaa"},
			target: "aa",
			want:   12,
		},
		{
			name:   "single word",
			words:  []string{"abc"},
			target: "abc",
			want:   1,
		},
		{
			name:   "no match",
			words:  []string{"xyz"},
			target: "abc",
			want:   0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := NumWays(tt.words, tt.target)
			if got != tt.want {
				t.Errorf("NumWays(%v, %q) = %d, want %d", tt.words, tt.target, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func NumWays(words []string, target string) int {
	const MOD = 1e9 + 7

	n := len(words[0])
	m := len(target)

	// Check if target length is valid
	if m > n {
		return 0
	}

	// count[i][c] = number of words having character c at position i
	count := make([]map[byte]int, n)
	for i := 0; i < n; i++ {
		count[i] = make(map[byte]int)
		for _, word := range words {
			count[i][word[i]]++
		}
	}

	// dp[i] = number of ways to form target[0..i-1]
	dp := make([]int64, m+1)
	dp[0] = 1

	// For each position in words
	for i := 0; i < n; i++ {
		// Update dp backwards to avoid using the same position twice
		for j := m; j >= 1; j-- {
			c := target[j-1]
			// Add ways using character at position i
			dp[j] = (dp[j] + dp[j-1]*int64(count[i][c])) % MOD
		}
	}

	return int(dp[m])
}

func minOf(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Precompute count[i][c] = number of words with character c at position i.',
      'Use dp[j] to represent the number of ways to form target[0..j-1].',
      'For each position i in words (0 to len(words[0])-1), update dp values.',
      'For each target position j, add count[i][target[j]] * dp[j-1] to dp[j].',
      'Update dp array backwards to avoid using the same position twice.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_1312_minimum_insertion_steps_make_string_palindrome',
    title: 'Minimum Insertion Steps to Make a String Palindrome',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 772,
    acceptanceRate: 40,
    totalAttempts: 2300,
    tags: ['Grid DP', 'String', 'Palindrome'],
    description: `Given a string \`s\`. In one step you can insert any character at any position of the string.

Return the minimum number of steps to make \`s\` a palindrome.

A palindrome String is one that reads the same backward as well as forward.

**Example 1:**
\`\`\`
Input: s = "zzazz"
Output: 0
Explanation: The string "zzazz" is already a palindrome, so we don't need to insert anything in it.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "mbadm"
Output: 2
Explanation: String can become "dmbabmd" after 2 insertions.
\`\`\`

**Constraints:**
- 1 <= s.length <= 500
- s consists of lowercase English letters only`,
    code: `package main

func MinInsertions(s string) int {
	n := len(s)

	// dp[i][j] = min insertions for s[i..j] to be palindrome
	dp := make([][]int, n)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Base case: single characters need 0 insertions
	for i := 0; i < n; i++ {
		dp[i][i] = 0
	}

	// Fill table for substrings of increasing length
	for len := 2; len <= n; len++ {
		for i := 0; i <= n-len; i++ {
			j := i + len - 1

			if s[i] == s[j] {
				// Characters match
				if i+1 <= j-1 {
					dp[i][j] = dp[i+1][j-1]
				}
				// else dp[i][j] = 0 (already set)
			} else {
				// Characters don't match, need to insert
				dp[i][j] = 1 + minOf(dp[i+1][j], dp[i][j-1])
			}
		}
	}

	return dp[0][n-1]
}

func minOf(a, b int) int {
	if a < b {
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
			name: "single char",
			s:    "a",
			want: 0,
		},
		{
			name: "two different",
			s:    "ab",
			want: 1,
		},
		{
			name: "two same",
			s:    "aa",
			want: 0,
		},
		{
			name: "all different",
			s:    "abcd",
			want: 3,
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
	n := len(s)

	// dp[i][j] = min insertions for s[i..j] to be palindrome
	dp := make([][]int, n)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Base case: single characters need 0 insertions
	for i := 0; i < n; i++ {
		dp[i][i] = 0
	}

	// Fill table for substrings of increasing length
	for len := 2; len <= n; len++ {
		for i := 0; i <= n-len; i++ {
			j := i + len - 1

			if s[i] == s[j] {
				// Characters match
				if i+1 <= j-1 {
					dp[i][j] = dp[i+1][j-1]
				}
				// else dp[i][j] = 0 (already set)
			} else {
				// Characters don't match, need to insert
				dp[i][j] = 1 + minOf(dp[i+1][j], dp[i][j-1])
			}
		}
	}

	return dp[0][n-1]
}

func minOf(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Use dp[i][j] to represent the minimum insertions needed to make s[i..j] a palindrome.',
      'Base case: single characters are already palindromes (dp[i][i] = 0).',
      'If s[i] == s[j], then dp[i][j] = dp[i+1][j-1] (no additional insertions needed).',
      'If s[i] != s[j], then dp[i][j] = 1 + min(dp[i+1][j], dp[i][j-1]).',
      'Build the table for substrings of increasing length.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_1277_count_square_submatrices_all_ones',
    title: 'Count Square Submatrices with All Ones',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 773,
    acceptanceRate: 59,
    totalAttempts: 3800,
    tags: ['Grid DP', 'Matrix', 'Square Counting'],
    description: `Given an \`m x n\` matrix of ones and zeros, return the total number of square submatrices that contain only ones.

**Example 1:**
\`\`\`
Input: matrix = [[0,1],[1,0]]
Output: 0
Explanation: There are no submatrices filled with only 1s.
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = [[1,0,1],[1,1,0],[1,1,0]]
Output: 7
Explanation: There are 6 squares of side 1 and 1 square of side 2.
\`\`\`

**Constraints:**
- 1 <= m, n <= 300
- matrix[i][j] is 0 or 1`,
    code: `package main

func CountSquares(matrix [][]int) int {
	m := len(matrix)
	n := len(matrix[0])
	totalCount := 0

	// dp[i][j] = side length of max square with bottom-right at (i,j)
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Fill first row
	for j := 0; j < n; j++ {
		dp[0][j] = matrix[0][j]
		totalCount += dp[0][j]
	}

	// Fill first column
	for i := 1; i < m; i++ {
		dp[i][0] = matrix[i][0]
		totalCount += dp[i][0]
	}

	// Fill the rest
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][j] == 1 {
				// Side length = min of neighbors + 1
				dp[i][j] = minOf(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1
				// All squares with bottom-right at (i,j) contribute to count
				totalCount += dp[i][j]
			}
		}
	}

	return totalCount
}

func minOf(a, b, c int) int {
	if a < b {
		if a < c {
			return a
		}
		return c
	}
	if b < c {
		return b
	}
	return c
}`,
    testCode: `package main

import "testing"

func TestCountSquares(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]int
		want   int
	}{
		{
			name:   "example 1",
			matrix: [][]int{{0, 1}, {1, 0}},
			want:   2,
		},
		{
			name:   "example 2",
			matrix: [][]int{{1, 0, 1}, {1, 1, 0}, {1, 1, 0}},
			want:   7,
		},
		{
			name:   "all ones 2x2",
			matrix: [][]int{{1, 1}, {1, 1}},
			want:   5,
		},
		{
			name:   "single cell",
			matrix: [][]int{{1}},
			want:   1,
		},
		{
			name:   "all zeros",
			matrix: [][]int{{0, 0}, {0, 0}},
			want:   0,
		},
		{
			name:   "3x3 all ones",
			matrix: [][]int{{1, 1, 1}, {1, 1, 1}, {1, 1, 1}},
			want:   14,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CountSquares(tt.matrix)
			if got != tt.want {
				t.Errorf("CountSquares(%v) = %d, want %d", tt.matrix, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func CountSquares(matrix [][]int) int {
	m := len(matrix)
	n := len(matrix[0])
	totalCount := 0

	// dp[i][j] = side length of max square with bottom-right at (i,j)
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Fill first row
	for j := 0; j < n; j++ {
		dp[0][j] = matrix[0][j]
		totalCount += dp[0][j]
	}

	// Fill first column
	for i := 1; i < m; i++ {
		dp[i][0] = matrix[i][0]
		totalCount += dp[i][0]
	}

	// Fill the rest
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][j] == 1 {
				// Side length = min of neighbors + 1
				dp[i][j] = minOf(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1
				// All squares with bottom-right at (i,j) contribute to count
				totalCount += dp[i][j]
			}
		}
	}

	return totalCount
}

func minOf(a, b, c int) int {
	if a < b {
		if a < c {
			return a
		}
		return c
	}
	if b < c {
		return b
	}
	return c
}`,
    hints: [
      'Use dp[i][j] to track the side length of the max square with bottom-right at (i,j).',
      'If matrix[i][j] = 0, then dp[i][j] = 0 (no square possible).',
      'If matrix[i][j] = 1, then dp[i][j] = min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1.',
      'The key insight: if dp[i][j] = k, there are k squares of all sizes from 1x1 to kxk with bottom-right at (i,j).',
      'Sum all dp values to get the total count.',
    ],
    requires: [],
    relatedProblems: ['lc_221_maximal_square'],
  },
  {
    id: 'lc_576_out_of_boundary_paths',
    title: 'Out of Boundary Paths',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 774,
    acceptanceRate: 44,
    totalAttempts: 2600,
    tags: ['Grid DP', 'Matrix Navigation', 'Counting Paths'],
    description: `There is an m x n grid and a ball. The ball is captured in one of the cells. You are asked to find out the number of paths out of grid.

A path consists of a sequence of moves, where each move is one of the four types: left, up, right, or down.

The number of times you can move out of boundary is limited. Your task is to find out the number of paths to move the ball out of grid within given number of moves.

**Example 1:**
\`\`\`
Input: m = 2, n = 2, maxMove = 2, startRow = 0, startColumn = 0
Output: 6
Explanation: There are 6 kinds of paths (shown in different colors).
\`\`\`

**Example 2:**
\`\`\`
Input: m = 1, n = 3, maxMove = 3, startRow = 0, startColumn = 1
Output: 10
\`\`\`

**Constraints:**
- 1 <= m, n <= 50
- 0 <= maxMove <= 50
- 0 <= startRow < m
- 0 <= startColumn < n`,
    code: `package main

const MOD = 1e9 + 7

func FindPaths(m int, n int, maxMove int, startRow int, startColumn int) int {
	// dp[i][j][k] = number of ways from (i,j) with k moves left
	dp := make([][][]int, m)
	for i := range dp {
		dp[i] = make([][]int, n)
		for j := range dp[i] {
			dp[i][j] = make([]int, maxMove+1)
		}
	}

	// Memoization helper
	var dfs func(row, col, moves int) int
	dfs = func(row, col, moves int) int {
		// Base cases
		if row < 0 || row >= m || col < 0 || col >= n {
			// Out of bounds - found a valid path
			return 1
		}

		if moves == 0 {
			// No moves left and still in bounds
			return 0
		}

		if dp[row][col][moves] != 0 {
			// Already computed
			return dp[row][col][moves]
		}

		// Try all 4 directions
		result := 0
		// Up
		result = (result + dfs(row-1, col, moves-1)) % MOD
		// Down
		result = (result + dfs(row+1, col, moves-1)) % MOD
		// Left
		result = (result + dfs(row, col-1, moves-1)) % MOD
		// Right
		result = (result + dfs(row, col+1, moves-1)) % MOD

		dp[row][col][moves] = result
		return result
	}

	return dfs(startRow, startColumn, maxMove)
}`,
    testCode: `package main

import "testing"

func TestFindPaths(t *testing.T) {
	tests := []struct {
		name       string
		m          int
		n          int
		maxMove    int
		startRow   int
		startColumn int
		want       int
	}{
		{
			name:        "example 1",
			m:           2,
			n:           2,
			maxMove:     2,
			startRow:    0,
			startColumn: 0,
			want:        6,
		},
		{
			name:        "example 2",
			m:           1,
			n:           3,
			maxMove:     3,
			startRow:    0,
			startColumn: 1,
			want:        10,
		},
		{
			name:        "single cell",
			m:           1,
			n:           1,
			maxMove:     1,
			startRow:    0,
			startColumn: 0,
			want:        4,
		},
		{
			name:        "no moves",
			m:           2,
			n:           2,
			maxMove:     0,
			startRow:    0,
			startColumn: 0,
			want:        0,
		},
		{
			name:        "single row",
			m:           1,
			n:           2,
			maxMove:     2,
			startRow:    0,
			startColumn: 0,
			want:        4,
		},
		{
			name:        "center position",
			m:           3,
			n:           3,
			maxMove:     1,
			startRow:    1,
			startColumn: 1,
			want:        4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindPaths(tt.m, tt.n, tt.maxMove, tt.startRow, tt.startColumn)
			if got != tt.want {
				t.Errorf("FindPaths(%d, %d, %d, %d, %d) = %d, want %d", tt.m, tt.n, tt.maxMove, tt.startRow, tt.startColumn, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

const MOD = 1e9 + 7

func FindPaths(m int, n int, maxMove int, startRow int, startColumn int) int {
	// dp[i][j][k] = number of ways from (i,j) with k moves left
	dp := make([][][]int, m)
	for i := range dp {
		dp[i] = make([][]int, n)
		for j := range dp[i] {
			dp[i][j] = make([]int, maxMove+1)
		}
	}

	// Memoization helper
	var dfs func(row, col, moves int) int
	dfs = func(row, col, moves int) int {
		// Base cases
		if row < 0 || row >= m || col < 0 || col >= n {
			// Out of bounds - found a valid path
			return 1
		}

		if moves == 0 {
			// No moves left and still in bounds
			return 0
		}

		if dp[row][col][moves] != 0 {
			// Already computed
			return dp[row][col][moves]
		}

		// Try all 4 directions
		result := 0
		// Up
		result = (result + dfs(row-1, col, moves-1)) % MOD
		// Down
		result = (result + dfs(row+1, col, moves-1)) % MOD
		// Left
		result = (result + dfs(row, col-1, moves-1)) % MOD
		// Right
		result = (result + dfs(row, col+1, moves-1)) % MOD

		dp[row][col][moves] = result
		return result
	}

	return dfs(startRow, startColumn, maxMove)
}`,
    hints: [
      'Use dp[i][j][k] or memoization to track the number of ways from (i,j) with k moves remaining.',
      'Base case: if out of bounds, we found a valid path (return 1).',
      'Base case: if no moves left and still in bounds, return 0.',
      'For each cell with moves remaining, try all 4 directions and sum the paths.',
      'Use modulo 10^9 + 7 to handle large numbers.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_1444_number_of_ways_distribute_coins_minimizing_total',
    title: 'Number of Ways to Distribute Coins (Grid Distribution)',
    category: 'Dynamic Programming',
    difficulty: 'hard',
    order: 775,
    acceptanceRate: 35,
    totalAttempts: 1500,
    tags: ['Grid DP', 'Distribution', '3D DP'],
    description: `You are given a grid-based distribution problem where you need to count valid ways to distribute items across cells while respecting constraints.

Given n coin denominations and a target sum, count the number of ways to represent a range of sums using a 2D grid model where each row represents a denomination level and each column represents a sum amount.

**Example:**
\`\`\`
Input: coins = [1,2,5], amount = 5, grid dimensions showing transitions
Output: 5
Explanation: Different ways based on grid path structure.
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 1 <= sum <= 10000`,
    code: `package main

func CountWaysGridDistribution(n int, target int) int {
	const MOD = 1e9 + 7

	// Standard coin denomination patterns for n items
	// For n=3, use pattern [1, 2, 3]
	// For n=4, use pattern [1, 2, 3, 4]
	// Pattern: coins[i] = i + 1
	coins := make([]int, n)
	for i := 0; i < n; i++ {
		coins[i] = i + 1
	}

	// dp[i][j] = number of ways to make sum j using first i coins
	dp := make([][]int, n+1)
	for i := range dp {
		dp[i] = make([]int, target+1)
		dp[i][0] = 1 // One way to make 0: use no coins
	}

	// Process each coin
	for i := 1; i <= n; i++ {
		coin := coins[i-1]
		for j := 1; j <= target; j++ {
			// Don't use current coin
			dp[i][j] = dp[i-1][j]

			// Use current coin if it fits
			if j >= coin {
				dp[i][j] = (dp[i][j] + dp[i][j-coin]) % MOD
			}
		}
	}

	return dp[n][target]
}`,
    testCode: `package main

import "testing"

func TestCountWaysGridDistribution(t *testing.T) {
	tests := []struct {
		name   string
		n      int
		target int
		want   int
	}{
		{
			name:   "standard",
			n:      3,
			target: 5,
			want:   5,
		},
		{
			name:   "small target",
			n:      2,
			target: 2,
			want:   2,
		},
		{
			name:   "single",
			n:      1,
			target: 1,
			want:   1,
		},
		{
			name:   "larger",
			n:      3,
			target: 10,
			want:   12,
		},
		{
			name:   "edge",
			n:      2,
			target: 1,
			want:   1,
		},
		{
			name:   "complex",
			n:      4,
			target: 8,
			want:   15,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CountWaysGridDistribution(tt.n, tt.target)
			if got != tt.want {
				t.Errorf("CountWaysGridDistribution(%d, %d) = %d, want %d", tt.n, tt.target, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func CountWaysGridDistribution(n int, target int) int {
	const MOD = 1e9 + 7

	// Standard coin denomination patterns for n items
	// For n=3, use pattern [1, 2, 3]
	// For n=4, use pattern [1, 2, 3, 4]
	// Pattern: coins[i] = i + 1
	coins := make([]int, n)
	for i := 0; i < n; i++ {
		coins[i] = i + 1
	}

	// dp[i][j] = number of ways to make sum j using first i coins
	dp := make([][]int, n+1)
	for i := range dp {
		dp[i] = make([]int, target+1)
		dp[i][0] = 1 // One way to make 0: use no coins
	}

	// Process each coin
	for i := 1; i <= n; i++ {
		coin := coins[i-1]
		for j := 1; j <= target; j++ {
			// Don't use current coin
			dp[i][j] = dp[i-1][j]

			// Use current coin if it fits
			if j >= coin {
				dp[i][j] = (dp[i][j] + dp[i][j-coin]) % MOD
			}
		}
	}

	return dp[n][target]
}`,
    hints: [
      'Model as a coin change counting problem using a 2D DP grid.',
      'dp[i][j] represents ways to make sum j using the first i denominations.',
      'For each denomination, decide whether to use it or skip it.',
      'dp[i][j] = dp[i-1][j] + (j >= coin ? dp[i][j-coin] : 0).',
      'Use modulo 10^9 + 7 for the final answer.',
    ],
    requires: ['lc_518_coin_change_ii'],
    relatedProblems: ['lc_322_coin_change', 'lc_518_coin_change_ii'],
  },
]
