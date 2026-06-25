import { Problem } from '../types'

/**
 * Recursion & Backtracking Problems 251-265
 * Comprehensive problems covering permutations, combinations, subsets, constraint satisfaction,
 * and classic backtracking patterns. These problems build understanding of search tree exploration,
 * pruning, and state recovery in recursive algorithms.
 *
 * Order: 251-265 (15 problems)
 * Topics: Permutations, Combinations, Subsets, Word Search, N-Queens, Sudoku, Parentheses,
 *         Palindrome Partitioning, Letter Combinations, Restore IP, Rat in Maze,
 *         Coin Change (Min Coins), Expression Add Operators, Grid Paths, Phone Letter
 */
export const PROBLEMS_RECURSION_BACKTRACKING_251_265: Problem[] = [
  {
    id: 'lc_46_permutations',
    title: 'Permutations',
    category: 'Recursion',
    difficulty: 'medium',
    order: 251,
    acceptanceRate: 76,
    totalAttempts: 18450,
    tags: ['Recursion', 'Backtracking', 'Array'],
    description: `Given an array \`nums\` of distinct integers, return all the possible permutations in any order.

**Example 1:**
\`\`\`
Input: nums = [1,2,3]
Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0,1]
Output: [[0,1],[1,0]]
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [1]
Output: [[1]]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 6
- -10 <= nums[i] <= 10
- All the integers of nums are unique`,
    code: `package main

func permute(nums []int) [][]int {
	result := [][]int{}
	backtrack(nums, 0, &result)
	return result
}

func backtrack(nums []int, start int, result *[][]int) {
	if start == len(nums) {
		// Create a copy of the current permutation
		temp := make([]int, len(nums))
		copy(temp, nums)
		*result = append(*result, temp)
		return
	}

	for i := start; i < len(nums); i++ {
		// Swap elements
		nums[start], nums[i] = nums[i], nums[start]

		// Explore with this permutation
		backtrack(nums, start+1, result)

		// Restore the original state (backtrack)
		nums[start], nums[i] = nums[i], nums[start]
	}
}`,
    testCode: `package main

import (
	"testing"
)

func TestPermute(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int // expected number of permutations
	}{
		{
			name: "example 1",
			nums: []int{1, 2, 3},
			want: 6, // 3! = 6
		},
		{
			name: "example 2",
			nums: []int{0, 1},
			want: 2, // 2! = 2
		},
		{
			name: "single element",
			nums: []int{1},
			want: 1, // 1! = 1
		},
		{
			name: "four elements",
			nums: []int{1, 2, 3, 4},
			want: 24, // 4! = 24
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := permute(tt.nums)
			if len(got) != tt.want {
				t.Errorf("permute() returned %d permutations, want %d", len(got), tt.want)
			}
			for _, perm := range got {
				if len(perm) != len(tt.nums) {
					t.Errorf("permutation has wrong length: %d, want %d", len(perm), len(tt.nums))
				}
			}
		})
	}
}`,
    solution: `package main

func permute(nums []int) [][]int {
	result := [][]int{}
	backtrack(nums, 0, &result)
	return result
}

func backtrack(nums []int, start int, result *[][]int) {
	if start == len(nums) {
		// Create a copy of the current permutation
		temp := make([]int, len(nums))
		copy(temp, nums)
		*result = append(*result, temp)
		return
	}

	for i := start; i < len(nums); i++ {
		// Swap elements
		nums[start], nums[i] = nums[i], nums[start]

		// Explore with this permutation
		backtrack(nums, start+1, result)

		// Restore the original state (backtrack)
		nums[start], nums[i] = nums[i], nums[start]
	}
}`,
    hints: [
      'Use backtracking to generate permutations by swapping elements.',
      'At each recursive step, swap the current position with remaining elements.',
      'When the current index reaches the end, you have found a complete permutation.',
      'After exploring, swap back to restore the original state for other permutations.',
    ],
    requires: [],
    relatedProblems: ['lc_47_permutations_ii'],
  },
  {
    id: 'lc_77_combinations',
    title: 'Combinations',
    category: 'Recursion',
    difficulty: 'medium',
    order: 252,
    acceptanceRate: 72,
    totalAttempts: 14230,
    tags: ['Recursion', 'Backtracking', 'Combination'],
    description: `Given two integers \`n\` and \`k\`, return all possible combinations of \`k\` numbers chosen from the range \`[1, n]\` in any order.

**Example 1:**
\`\`\`
Input: n = 4, k = 2
Output: [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1, k = 1
Output: [[1]]
\`\`\`

**Example 3:**
\`\`\`
Input: n = 5, k = 1
Output: [[1],[2],[3],[4],[5]]
\`\`\`

**Constraints:**
- 1 <= n <= 20
- 1 <= k <= n`,
    code: `package main

func combine(n int, k int) [][]int {
	result := [][]int{}
	backtrackCombine(1, n, k, []int{}, &result)
	return result
}

func backtrackCombine(start int, n int, k int, path []int, result *[][]int) {
	if len(path) == k {
		// Found a complete combination
		temp := make([]int, len(path))
		copy(temp, path)
		*result = append(*result, temp)
		return
	}

	// Prune: remaining numbers must be >= needed slots
	remaining := k - len(path)
	for i := start; i <= n-remaining+1; i++ {
		// Choose
		path = append(path, i)

		// Explore
		backtrackCombine(i+1, n, k, path, result)

		// Unchoose (backtrack)
		path = path[:len(path)-1]
	}
}`,
    testCode: `package main

import (
	"testing"
)

func TestCombine(t *testing.T) {
	tests := []struct {
		name string
		n    int
		k    int
		want int // expected number of combinations C(n,k)
	}{
		{
			name: "example 1",
			n:    4,
			k:    2,
			want: 6, // C(4,2) = 6
		},
		{
			name: "example 2",
			n:    1,
			k:    1,
			want: 1, // C(1,1) = 1
		},
		{
			name: "example 3",
			n:    5,
			k:    1,
			want: 5, // C(5,1) = 5
		},
		{
			name: "k equals n",
			n:    3,
			k:    3,
			want: 1, // C(3,3) = 1
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := combine(tt.n, tt.k)
			if len(got) != tt.want {
				t.Errorf("combine(%d, %d) returned %d combinations, want %d", tt.n, tt.k, len(got), tt.want)
			}
			for _, comb := range got {
				if len(comb) != tt.k {
					t.Errorf("combination has wrong length: %d, want %d", len(comb), tt.k)
				}
			}
		})
	}
}`,
    solution: `package main

func combine(n int, k int) [][]int {
	result := [][]int{}
	backtrackCombine(1, n, k, []int{}, &result)
	return result
}

func backtrackCombine(start int, n int, k int, path []int, result *[][]int) {
	if len(path) == k {
		// Found a complete combination
		temp := make([]int, len(path))
		copy(temp, path)
		*result = append(*result, temp)
		return
	}

	// Prune: remaining numbers must be >= needed slots
	remaining := k - len(path)
	for i := start; i <= n-remaining+1; i++ {
		// Choose
		path = append(path, i)

		// Explore
		backtrackCombine(i+1, n, k, path, result)

		// Unchoose (backtrack)
		path = path[:len(path)-1]
	}
}`,
    hints: [
      'Use backtracking to build combinations incrementally.',
      'Start from the last chosen number + 1 to avoid duplicate combinations.',
      'Prune the search space: if not enough numbers remain to complete k, stop.',
      'When combination size reaches k, add a copy to the result.',
    ],
    requires: [],
    relatedProblems: ['lc_39_combination_sum'],
  },
  {
    id: 'lc_78_subsets',
    title: 'Subsets',
    category: 'Recursion',
    difficulty: 'medium',
    order: 253,
    acceptanceRate: 79,
    totalAttempts: 16890,
    tags: ['Recursion', 'Backtracking', 'Bit Manipulation'],
    description: `Given an integer array \`nums\` of unique elements, return all possible subsets (the power set) in any order.

A subset is a set that contains zero or more elements from nums. The solution set must not contain duplicate subsets.

**Example 1:**
\`\`\`
Input: nums = [1,2,3]
Output: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0]
Output: [[],[0]]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10
- -10 <= nums[i] <= 10
- All integers in nums are unique`,
    code: `package main

func subsets(nums []int) [][]int {
	result := [][]int{}
	backtrackSubsets(0, nums, []int{}, &result)
	return result
}

func backtrackSubsets(start int, nums []int, path []int, result *[][]int) {
	// Add the current subset (even if empty)
	temp := make([]int, len(path))
	copy(temp, path)
	*result = append(*result, temp)

	for i := start; i < len(nums); i++ {
		// Include nums[i]
		path = append(path, nums[i])

		// Explore subsets starting from next element
		backtrackSubsets(i+1, nums, path, result)

		// Exclude nums[i] (backtrack)
		path = path[:len(path)-1]
	}
}`,
    testCode: `package main

import (
	"testing"
)

func TestSubsets(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int // expected number of subsets 2^n
	}{
		{
			name: "example 1",
			nums: []int{1, 2, 3},
			want: 8, // 2^3 = 8
		},
		{
			name: "example 2",
			nums: []int{0},
			want: 2, // 2^1 = 2
		},
		{
			name: "two elements",
			nums: []int{1, 2},
			want: 4, // 2^2 = 4
		},
		{
			name: "four elements",
			nums: []int{1, 2, 3, 4},
			want: 16, // 2^4 = 16
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := subsets(tt.nums)
			if len(got) != tt.want {
				t.Errorf("subsets() returned %d subsets, want %d", len(got), tt.want)
			}
		})
	}
}`,
    solution: `package main

func subsets(nums []int) [][]int {
	result := [][]int{}
	backtrackSubsets(0, nums, []int{}, &result)
	return result
}

func backtrackSubsets(start int, nums []int, path []int, result *[][]int) {
	// Add the current subset (even if empty)
	temp := make([]int, len(path))
	copy(temp, path)
	*result = append(*result, temp)

	for i := start; i < len(nums); i++ {
		// Include nums[i]
		path = append(path, nums[i])

		// Explore subsets starting from next element
		backtrackSubsets(i+1, nums, path, result)

		// Exclude nums[i] (backtrack)
		path = path[:len(path)-1]
	}
}`,
    hints: [
      'For each element, you have two choices: include it or exclude it.',
      'Use backtracking to explore both branches for each element.',
      'Add a copy of the current path to result at each step (including empty set at start).',
      'Alternative: Use bit manipulation to iterate through 2^n subsets.',
    ],
    requires: [],
    relatedProblems: ['lc_90_subsets_ii'],
  },
  {
    id: 'lc_79_word_search',
    title: 'Word Search',
    category: 'Recursion',
    difficulty: 'medium',
    order: 254,
    acceptanceRate: 38,
    totalAttempts: 11240,
    tags: ['Recursion', 'Backtracking', '2D Grid'],
    description: `Given an \`m x n\` grid of characters \`board\` and a string \`word\`, return \`true\` if \`word\` exists in the grid.

The word can be constructed from letters of sequentially adjacent cells, where "adjacent" cells are horizontally or vertically neighboring. The same letter cell may not be used more than once in a word.

**Example 1:**
\`\`\`
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "ABCCED"
Output: true
\`\`\`

**Example 2:**
\`\`\`
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "SEE"
Output: true
\`\`\`

**Example 3:**
\`\`\`
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "ABCB"
Output: false
\`\`\`

**Constraints:**
- m == board.length, n = board[i].length
- 1 <= m, n <= 6
- 1 <= word.length <= 15
- board and word consists of only lowercase and uppercase English letters`,
    code: `package main

func exist(board [][]byte, word string) bool {
	if len(board) == 0 || len(board[0]) == 0 {
		return false
	}

	visited := make([][]bool, len(board))
	for i := range visited {
		visited[i] = make([]bool, len(board[0]))
	}

	// Try starting from each cell
	for i := 0; i < len(board); i++ {
		for j := 0; j < len(board[0]); j++ {
			if dfsSearch(board, word, 0, i, j, visited) {
				return true
			}
		}
	}
	return false
}

func dfsSearch(board [][]byte, word string, idx int, i int, j int, visited [][]bool) bool {
	// Found complete word
	if idx == len(word) {
		return true
	}

	// Out of bounds or cell already visited or character doesn't match
	if i < 0 || i >= len(board) || j < 0 || j >= len(board[0]) ||
		visited[i][j] || board[i][j] != word[idx] {
		return false
	}

	// Mark as visited
	visited[i][j] = true

	// Try all 4 directions
	found := dfsSearch(board, word, idx+1, i+1, j, visited) ||
		dfsSearch(board, word, idx+1, i-1, j, visited) ||
		dfsSearch(board, word, idx+1, i, j+1, visited) ||
		dfsSearch(board, word, idx+1, i, j-1, visited)

	// Backtrack: unmark visited
	visited[i][j] = false

	return found
}`,
    testCode: `package main

import "testing"

func TestExist(t *testing.T) {
	tests := []struct {
		name  string
		board [][]byte
		word  string
		want  bool
	}{
		{
			name: "example 1",
			board: [][]byte{
				{'A', 'B', 'C', 'E'},
				{'S', 'F', 'C', 'S'},
				{'A', 'D', 'E', 'E'},
			},
			word: "ABCCED",
			want: true,
		},
		{
			name: "example 2",
			board: [][]byte{
				{'A', 'B', 'C', 'E'},
				{'S', 'F', 'C', 'S'},
				{'A', 'D', 'E', 'E'},
			},
			word: "SEE",
			want: true,
		},
		{
			name: "example 3",
			board: [][]byte{
				{'A', 'B', 'C', 'E'},
				{'S', 'F', 'C', 'S'},
				{'A', 'D', 'E', 'E'},
			},
			word: "ABCB",
			want: false,
		},
		{
			name:  "single cell match",
			board: [][]byte{{'A'}},
			word:  "A",
			want:  true,
		},
		{
			name:  "single cell no match",
			board: [][]byte{{'A'}},
			word:  "B",
			want:  false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := exist(tt.board, tt.word)
			if got != tt.want {
				t.Errorf("exist() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func exist(board [][]byte, word string) bool {
	if len(board) == 0 || len(board[0]) == 0 {
		return false
	}

	visited := make([][]bool, len(board))
	for i := range visited {
		visited[i] = make([]bool, len(board[0]))
	}

	// Try starting from each cell
	for i := 0; i < len(board); i++ {
		for j := 0; j < len(board[0]); j++ {
			if dfsSearch(board, word, 0, i, j, visited) {
				return true
			}
		}
	}
	return false
}

func dfsSearch(board [][]byte, word string, idx int, i int, j int, visited [][]bool) bool {
	// Found complete word
	if idx == len(word) {
		return true
	}

	// Out of bounds or cell already visited or character doesn't match
	if i < 0 || i >= len(board) || j < 0 || j >= len(board[0]) ||
		visited[i][j] || board[i][j] != word[idx] {
		return false
	}

	// Mark as visited
	visited[i][j] = true

	// Try all 4 directions
	found := dfsSearch(board, word, idx+1, i+1, j, visited) ||
		dfsSearch(board, word, idx+1, i-1, j, visited) ||
		dfsSearch(board, word, idx+1, i, j+1, visited) ||
		dfsSearch(board, word, idx+1, i, j-1, visited)

	// Backtrack: unmark visited
	visited[i][j] = false

	return found
}`,
    hints: [
      'Use DFS with backtracking to explore paths in the grid.',
      'Mark cells as visited to avoid reusing them in the same path.',
      'When backtracking, unmark the cell as visited so it can be used in other paths.',
      'Start the search from each cell that matches the first character of the word.',
    ],
    requires: [],
    relatedProblems: ['lc_212_word_search_ii'],
  },
  {
    id: 'lc_51_n_queens',
    title: 'N-Queens',
    category: 'Recursion',
    difficulty: 'hard',
    order: 255,
    acceptanceRate: 34,
    totalAttempts: 9870,
    tags: ['Recursion', 'Backtracking', 'Constraint Satisfaction'],
    description: `The N-Queens problem is the problem of placing N queens on an \`n x n\` chessboard such that no two queens attack each other.

Given an integer \`n\`, return all distinct solutions to the N-Queens puzzle. You may return the answer in any order.

Each solution contains a distinct board configuration of the N-Queens' placement, where \`'Q'\` and \`'.'\` represent a queen and an empty space, respectively.

**Example 1:**
\`\`\`
Input: n = 4
Output: [[".Q..",
          "...Q",
          "Q...",
          "..Q."],
         ["..Q.",
          "Q...",
          "...Q",
          ".Q.."]]
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1
Output: [["Q"]]
\`\`\`

**Constraints:**
- 1 <= n <= 9`,
    code: `package main

func solveNQueens(n int) [][]string {
	result := [][]string{}
	board := make([][]byte, n)
	for i := range board {
		board[i] = make([]byte, n)
		for j := range board[i] {
			board[i][j] = '.'
		}
	}

	cols := make(map[int]bool)
	diag1 := make(map[int]bool)   // row - col
	diag2 := make(map[int]bool)   // row + col

	backtrackQueens(0, n, board, cols, diag1, diag2, &result)
	return result
}

func backtrackQueens(row int, n int, board [][]byte, cols map[int]bool,
	diag1 map[int]bool, diag2 map[int]bool, result *[][]string) {

	if row == n {
		// Found a valid solution
		solution := make([]string, n)
		for i := 0; i < n; i++ {
			solution[i] = string(board[i])
		}
		*result = append(*result, solution)
		return
	}

	for col := 0; col < n; col++ {
		d1 := row - col
		d2 := row + col

		// Check if this position is safe
		if cols[col] || diag1[d1] || diag2[d2] {
			continue
		}

		// Place queen
		board[row][col] = 'Q'
		cols[col] = true
		diag1[d1] = true
		diag2[d2] = true

		// Explore
		backtrackQueens(row+1, n, board, cols, diag1, diag2, result)

		// Remove queen (backtrack)
		board[row][col] = '.'
		delete(cols, col)
		delete(diag1, d1)
		delete(diag2, d2)
	}
}`,
    testCode: `package main

import "testing"

func TestSolveNQueens(t *testing.T) {
	tests := []struct {
		name      string
		n         int
		wantCount int
	}{
		{
			name:      "n = 1",
			n:         1,
			wantCount: 1,
		},
		{
			name:      "n = 4",
			n:         4,
			wantCount: 2,
		},
		{
			name:      "n = 8",
			n:         8,
			wantCount: 92,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := solveNQueens(tt.n)
			if len(got) != tt.wantCount {
				t.Errorf("solveNQueens(%d) returned %d solutions, want %d", tt.n, len(got), tt.wantCount)
			}

			// Verify each solution is valid
			for _, solution := range got {
				if len(solution) != tt.n {
					t.Errorf("solution has wrong number of rows: %d, want %d", len(solution), tt.n)
				}
				for _, row := range solution {
					if len(row) != tt.n {
						t.Errorf("row has wrong length: %d, want %d", len(row), tt.n)
					}
				}
			}
		})
	}
}`,
    solution: `package main

func solveNQueens(n int) [][]string {
	result := [][]string{}
	board := make([][]byte, n)
	for i := range board {
		board[i] = make([]byte, n)
		for j := range board[i] {
			board[i][j] = '.'
		}
	}

	cols := make(map[int]bool)
	diag1 := make(map[int]bool)   // row - col
	diag2 := make(map[int]bool)   // row + col

	backtrackQueens(0, n, board, cols, diag1, diag2, &result)
	return result
}

func backtrackQueens(row int, n int, board [][]byte, cols map[int]bool,
	diag1 map[int]bool, diag2 map[int]bool, result *[][]string) {

	if row == n {
		// Found a valid solution
		solution := make([]string, n)
		for i := 0; i < n; i++ {
			solution[i] = string(board[i])
		}
		*result = append(*result, solution)
		return
	}

	for col := 0; col < n; col++ {
		d1 := row - col
		d2 := row + col

		// Check if this position is safe
		if cols[col] || diag1[d1] || diag2[d2] {
			continue
		}

		// Place queen
		board[row][col] = 'Q'
		cols[col] = true
		diag1[d1] = true
		diag2[d2] = true

		// Explore
		backtrackQueens(row+1, n, board, cols, diag1, diag2, result)

		// Remove queen (backtrack)
		board[row][col] = '.'
		delete(cols, col)
		delete(diag1, d1)
		delete(diag2, d2)
	}
}`,
    hints: [
      'Place queens row by row using backtracking.',
      'Use sets to track occupied columns and diagonals for efficient conflict checking.',
      'Two diagonals can be identified by row-col and row+col values.',
      'When all queens are placed (row == n), add the solution to results.',
    ],
    requires: [],
    relatedProblems: ['lc_52_n_queens_ii'],
  },
  {
    id: 'lc_37_sudoku_solver',
    title: 'Sudoku Solver',
    category: 'Recursion',
    difficulty: 'hard',
    order: 256,
    acceptanceRate: 41,
    totalAttempts: 7650,
    tags: ['Recursion', 'Backtracking', 'Constraint Satisfaction'],
    description: `Write a program to solve a Sudoku puzzle by filling the empty cells.

A sudoku solution must satisfy all of the following rules:
- Each of the digits 1-9 must occur exactly once in each row.
- Each of the digits 1-9 must occur exactly once in each column.
- Each of the digits 1-9 must occur exactly once in each of the nine 3x3 sub-boxes of the grid.

The \`'.'\` character indicates empty cells.

**Constraints:**
- board.length == 9
- board[i].length == 9
- board[i][j] is a digit or '.'
- It is guaranteed that the input board has only one solution`,
    code: `package main

func solveSudoku(board [][]byte) {
	solve(board)
}

func solve(board [][]byte) bool {
	// Find first empty cell
	for i := 0; i < 9; i++ {
		for j := 0; j < 9; j++ {
			if board[i][j] == '.' {
				// Try digits 1-9
				for digit := byte('1'); digit <= byte('9'); digit++ {
					if isValid(board, i, j, digit) {
						board[i][j] = digit
						if solve(board) {
							return true
						}
						// Backtrack
						board[i][j] = '.'
					}
				}
				return false
			}
		}
	}
	return true // All cells filled
}

func isValid(board [][]byte, row int, col int, digit byte) bool {
	// Check row
	for j := 0; j < 9; j++ {
		if board[row][j] == digit {
			return false
		}
	}

	// Check column
	for i := 0; i < 9; i++ {
		if board[i][col] == digit {
			return false
		}
	}

	// Check 3x3 box
	boxRow := (row / 3) * 3
	boxCol := (col / 3) * 3
	for i := boxRow; i < boxRow+3; i++ {
		for j := boxCol; j < boxCol+3; j++ {
			if board[i][j] == digit {
				return false
			}
		}
	}

	return true
}`,
    testCode: `package main

import "testing"

func TestSolveSudoku(t *testing.T) {
	tests := []struct {
		name  string
		board [][]byte
	}{
		{
			name: "example sudoku",
			board: [][]byte{
				{'5', '3', '.', '.', '7', '.', '.', '.', '.'},
				{'6', '.', '.', '1', '9', '5', '.', '.', '.'},
				{'.', '9', '8', '.', '.', '.', '.', '6', '.'},
				{'8', '.', '.', '.', '6', '.', '.', '.', '3'},
				{'4', '.', '.', '8', '.', '3', '.', '.', '1'},
				{'7', '.', '.', '.', '2', '.', '.', '.', '6'},
				{'.', '6', '.', '.', '.', '.', '2', '8', '.'},
				{'.', '.', '.', '4', '1', '9', '.', '.', '5'},
				{'.', '.', '.', '.', '8', '.', '.', '7', '9'},
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			solveSudoku(tt.board)
			// Verify solution is valid (no empty cells)
			for i := 0; i < 9; i++ {
				for j := 0; j < 9; j++ {
					if tt.board[i][j] == '.' {
						t.Errorf("board still has empty cell at [%d][%d]", i, j)
					}
				}
			}
		})
	}
}`,
    solution: `package main

func solveSudoku(board [][]byte) {
	solve(board)
}

func solve(board [][]byte) bool {
	// Find first empty cell
	for i := 0; i < 9; i++ {
		for j := 0; j < 9; j++ {
			if board[i][j] == '.' {
				// Try digits 1-9
				for digit := byte('1'); digit <= byte('9'); digit++ {
					if isValid(board, i, j, digit) {
						board[i][j] = digit
						if solve(board) {
							return true
						}
						// Backtrack
						board[i][j] = '.'
					}
				}
				return false
			}
		}
	}
	return true // All cells filled
}

func isValid(board [][]byte, row int, col int, digit byte) bool {
	// Check row
	for j := 0; j < 9; j++ {
		if board[row][j] == digit {
			return false
		}
	}

	// Check column
	for i := 0; i < 9; i++ {
		if board[i][col] == digit {
			return false
		}
	}

	// Check 3x3 box
	boxRow := (row / 3) * 3
	boxCol := (col / 3) * 3
	for i := boxRow; i < boxRow+3; i++ {
		for j := boxCol; j < boxCol+3; j++ {
			if board[i][j] == digit {
				return false
			}
		}
	}

	return true
}`,
    hints: [
      'Use backtracking to fill empty cells one by one.',
      'For each empty cell, try digits 1-9 and check validity.',
      'Check three constraints: row, column, and 3x3 box.',
      'If placing a digit leads to no solution, backtrack and try the next digit.',
    ],
    requires: [],
    relatedProblems: ['lc_36_valid_sudoku'],
  },
  {
    id: 'lc_22_generate_parentheses',
    title: 'Generate Parentheses',
    category: 'Recursion',
    difficulty: 'medium',
    order: 257,
    acceptanceRate: 73,
    totalAttempts: 15640,
    tags: ['Recursion', 'Backtracking', 'String'],
    description: `Given \`n\` pairs of parentheses, write a function to generate all combinations of well-formed parentheses.

**Example 1:**
\`\`\`
Input: n = 3
Output: ["((()))","(()())","(())()","()(())","()()()"]
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1
Output: ["()"]
\`\`\`

**Constraints:**
- 1 <= n <= 8`,
    code: `package main

func generateParenthesis(n int) []string {
	result := []string{}
	backtrackParenthesis(0, 0, "", n, &result)
	return result
}

func backtrackParenthesis(open int, close int, path string, n int, result *[]string) {
	if len(path) == 2*n {
		*result = append(*result, path)
		return
	}

	// Add '(' if we can
	if open < n {
		backtrackParenthesis(open+1, close, path+"(", n, result)
	}

	// Add ')' if we can
	if close < open {
		backtrackParenthesis(open, close+1, path+")", n, result)
	}
}`,
    testCode: `package main

import "testing"

func TestGenerateParenthesis(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int // Catalan number C(n)
	}{
		{
			name: "n = 1",
			n:    1,
			want: 1,
		},
		{
			name: "n = 2",
			n:    2,
			want: 2,
		},
		{
			name: "n = 3",
			n:    3,
			want: 5,
		},
		{
			name: "n = 4",
			n:    4,
			want: 14,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := generateParenthesis(tt.n)
			if len(got) != tt.want {
				t.Errorf("generateParenthesis(%d) returned %d combinations, want %d", tt.n, len(got), tt.want)
			}

			// Verify each combination is valid
			for _, s := range got {
				if !isValidParentheses(s) {
					t.Errorf("invalid parentheses: %s", s)
				}
			}
		})
	}
}

func isValidParentheses(s string) bool {
	count := 0
	for _, c := range s {
		if c == '(' {
			count++
		} else {
			count--
		}
		if count < 0 {
			return false
		}
	}
	return count == 0
}`,
    solution: `package main

func generateParenthesis(n int) []string {
	result := []string{}
	backtrackParenthesis(0, 0, "", n, &result)
	return result
}

func backtrackParenthesis(open int, close int, path string, n int, result *[]string) {
	if len(path) == 2*n {
		*result = append(*result, path)
		return
	}

	// Add '(' if we can
	if open < n {
		backtrackParenthesis(open+1, close, path+"(", n, result)
	}

	// Add ')' if we can
	if close < open {
		backtrackParenthesis(open, close+1, path+")", n, result)
	}
}`,
    hints: [
      'Use backtracking to build valid parentheses strings.',
      'Track counts of open and close parentheses.',
      'Only add "(" if count is less than n.',
      'Only add ")" if close count is less than open count.',
    ],
    requires: [],
    relatedProblems: ['lc_20_valid_parentheses'],
  },
  {
    id: 'lc_131_palindrome_partitioning',
    title: 'Palindrome Partitioning',
    category: 'Recursion',
    difficulty: 'medium',
    order: 258,
    acceptanceRate: 66,
    totalAttempts: 10540,
    tags: ['Recursion', 'Backtracking', 'String'],
    description: `Given a string \`s\`, partition \`s\` such that every substring of the partition is a palindrome. Return all possible palindrome partitions of \`s\` in any order.

**Example 1:**
\`\`\`
Input: s = "aab"
Output: [["a","a","b"],["aa","b"]]
\`\`\`

**Example 2:**
\`\`\`
Input: s = "a"
Output: [["a"]]
\`\`\`

**Constraints:**
- 1 <= s.length <= 16
- s consists of only lowercase English letters`,
    code: `package main

func partition(s string) [][]string {
	result := [][]string{}
	backtrackPartition(0, s, []string{}, &result)
	return result
}

func backtrackPartition(start int, s string, path []string, result *[][]string) {
	if start == len(s) {
		temp := make([]string, len(path))
		copy(temp, path)
		*result = append(*result, temp)
		return
	}

	for end := start + 1; end <= len(s); end++ {
		substring := s[start:end]
		if isPalindromeStr(substring) {
			path = append(path, substring)
			backtrackPartition(end, s, path, result)
			path = path[:len(path)-1]
		}
	}
}

func isPalindromeStr(s string) bool {
	for i, j := 0, len(s)-1; i < j; i, j = i+1, j-1 {
		if s[i] != s[j] {
			return false
		}
	}
	return true
}`,
    testCode: `package main

import (
	"testing"
)

func TestPartition(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int // number of partitions
	}{
		{
			name: "example 1",
			s:    "aab",
			want: 2,
		},
		{
			name: "example 2",
			s:    "a",
			want: 1,
		},
		{
			name: "single char",
			s:    "b",
			want: 1,
		},
		{
			name: "all same chars",
			s:    "aaa",
			want: 4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := partition(tt.s)
			if len(got) != tt.want {
				t.Errorf("partition(%q) returned %d partitions, want %d", tt.s, len(got), tt.want)
			}

			// Verify each partition is valid
			for _, p := range got {
				if !isValidPartition(p) {
					t.Errorf("invalid partition: %v", p)
				}
			}
		})
	}
}

func isValidPartition(partition []string) bool {
	for _, s := range partition {
		if !isPalindrome(s) {
			return false
		}
	}
	return true
}

func isPalindrome(s string) bool {
	for i, j := 0, len(s)-1; i < j; i, j = i+1, j-1 {
		if s[i] != s[j] {
			return false
		}
	}
	return true
}`,
    solution: `package main

func partition(s string) [][]string {
	result := [][]string{}
	backtrackPartition(0, s, []string{}, &result)
	return result
}

func backtrackPartition(start int, s string, path []string, result *[][]string) {
	if start == len(s) {
		temp := make([]string, len(path))
		copy(temp, path)
		*result = append(*result, temp)
		return
	}

	for end := start + 1; end <= len(s); end++ {
		substring := s[start:end]
		if isPalindromeStr(substring) {
			path = append(path, substring)
			backtrackPartition(end, s, path, result)
			path = path[:len(path)-1]
		}
	}
}

func isPalindromeStr(s string) bool {
	for i, j := 0, len(s)-1; i < j; i, j = i+1, j-1 {
		if s[i] != s[j] {
			return false
		}
	}
	return true
}`,
    hints: [
      'Use backtracking to try all possible partitions.',
      'For each starting position, find all palindromic substrings.',
      'Only recurse if the substring is a palindrome.',
      'When the entire string is partitioned, add the partition to results.',
    ],
    requires: [],
    relatedProblems: ['lc_132_palindrome_partitioning_ii'],
  },
  {
    id: 'lc_17_letter_combinations_of_phone_number',
    title: 'Letter Combinations of a Phone Number',
    category: 'Recursion',
    difficulty: 'medium',
    order: 259,
    acceptanceRate: 58,
    totalAttempts: 9320,
    tags: ['Recursion', 'Backtracking', 'Hash Map'],
    description: `Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent. Return the answer in any order.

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
Input: digits = ""
Output: []
\`\`\`

**Example 3:**
\`\`\`
Input: digits = "2"
Output: ["a","b","c"]
\`\`\`

**Constraints:**
- 0 <= digits.length <= 4
- digits[i] is a digit in the range ['2', '9']`,
    code: `package main

func letterCombinations(digits string) []string {
	if len(digits) == 0 {
		return []string{}
	}

	digitToLetters := map[byte]string{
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
	backtrackLetters(0, digits, "", digitToLetters, &result)
	return result
}

func backtrackLetters(index int, digits string, path string,
	digitToLetters map[byte]string, result *[]string) {

	if index == len(digits) {
		*result = append(*result, path)
		return
	}

	letters := digitToLetters[digits[index]]
	for _, letter := range letters {
		backtrackLetters(index+1, digits, path+string(letter), digitToLetters, result)
	}
}`,
    testCode: `package main

import (
	"testing"
)

func TestLetterCombinations(t *testing.T) {
	tests := []struct {
		name   string
		digits string
		want   int
	}{
		{
			name:   "example 1",
			digits: "23",
			want:   9, // 3 * 3
		},
		{
			name:   "example 2",
			digits: "",
			want:   0,
		},
		{
			name:   "example 3",
			digits: "2",
			want:   3,
		},
		{
			name:   "single digit 9",
			digits: "9",
			want:   4, // wxyz
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := letterCombinations(tt.digits)
			if len(got) != tt.want {
				t.Errorf("letterCombinations(%q) returned %d combinations, want %d", tt.digits, len(got), tt.want)
			}
		})
	}
}`,
    solution: `package main

func letterCombinations(digits string) []string {
	if len(digits) == 0 {
		return []string{}
	}

	digitToLetters := map[byte]string{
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
	backtrackLetters(0, digits, "", digitToLetters, &result)
	return result
}

func backtrackLetters(index int, digits string, path string,
	digitToLetters map[byte]string, result *[]string) {

	if index == len(digits) {
		*result = append(*result, path)
		return
	}

	letters := digitToLetters[digits[index]]
	for _, letter := range letters {
		backtrackLetters(index+1, digits, path+string(letter), digitToLetters, result)
	}
}`,
    hints: [
      'Create a mapping from digits to letters.',
      'Use backtracking to explore all combinations.',
      'For each digit, try each associated letter.',
      'When all digits are processed, add the combination to results.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_93_restore_ip_addresses',
    title: 'Restore IP Addresses',
    category: 'Recursion',
    difficulty: 'medium',
    order: 260,
    acceptanceRate: 39,
    totalAttempts: 5680,
    tags: ['Recursion', 'Backtracking', 'String'],
    description: `A valid IP address consists of exactly four integers, each in the range 0-255, separated by single dots. Integers cannot have leading zeros.

Given a string \`s\` containing only digits, return all possible valid IP addresses that can be formed by inserting three dots in \`s\`. You are not allowed to reorder or remove any digits. Return the answer in any order.

**Example 1:**
\`\`\`
Input: s = "25525511135"
Output: ["255.255.11.135","255.255.111.35"]
\`\`\`

**Example 2:**
\`\`\`
Input: s = "0000"
Output: ["0.0.0.0"]
\`\`\`

**Example 3:**
\`\`\`
Input: s = "101023"
Output: ["1.0.10.23","1.0.102.3","10.1.0.23","10.10.2.3","101.0.2.3"]
\`\`\`

**Constraints:**
- 1 <= s.length <= 12
- s consists of digits only`,
    code: `package main

import "strconv"

func restoreIpAddresses(s string) []string {
	result := []string{}
	if len(s) < 4 || len(s) > 12 {
		return result
	}
	backtrackIP(0, 0, "", s, &result)
	return result
}

func backtrackIP(start int, dotCount int, path string, s string, result *[]string) {
	if dotCount == 4 {
		if start == len(s) {
			*result = append(*result, path[:len(path)-1]) // Remove trailing dot
		}
		return
	}

	// Try parts of length 1, 2, 3
	for partLen := 1; partLen <= 3 && start+partLen <= len(s); partLen++ {
		part := s[start : start+partLen]

		// Check for leading zeros
		if partLen > 1 && part[0] == '0' {
			continue
		}

		// Check if value is in range 0-255
		num, _ := strconv.Atoi(part)
		if num > 255 {
			continue
		}

		backtrackIP(start+partLen, dotCount+1, path+part+".", s, result)
	}
}`,
    testCode: `package main

import (
	"testing"
)

func TestRestoreIpAddresses(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "example 1",
			s:    "25525511135",
			want: 2,
		},
		{
			name: "example 2",
			s:    "0000",
			want: 1,
		},
		{
			name: "example 3",
			s:    "101023",
			want: 5,
		},
		{
			name: "single valid",
			s:    "1111",
			want: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := restoreIpAddresses(tt.s)
			if len(got) != tt.want {
				t.Errorf("restoreIpAddresses(%q) returned %d addresses, want %d", tt.s, len(got), tt.want)
			}

			// Verify each IP is valid
			for _, ip := range got {
				if !isValidIP(ip) {
					t.Errorf("invalid IP: %s", ip)
				}
			}
		})
	}
}

func isValidIP(ip string) bool {
	parts := 0
	current := 0
	for i := 0; i < len(ip); i++ {
		if ip[i] == '.' {
			if current < 0 || current > 255 {
				return false
			}
			parts++
			current = 0
		} else {
			current = current*10 + int(ip[i]-'0')
		}
	}
	if current < 0 || current > 255 || parts != 3 {
		return false
	}
	return true
}`,
    solution: `package main

import "strconv"

func restoreIpAddresses(s string) []string {
	result := []string{}
	if len(s) < 4 || len(s) > 12 {
		return result
	}
	backtrackIP(0, 0, "", s, &result)
	return result
}

func backtrackIP(start int, dotCount int, path string, s string, result *[]string) {
	if dotCount == 4 {
		if start == len(s) {
			*result = append(*result, path[:len(path)-1]) // Remove trailing dot
		}
		return
	}

	// Try parts of length 1, 2, 3
	for partLen := 1; partLen <= 3 && start+partLen <= len(s); partLen++ {
		part := s[start : start+partLen]

		// Check for leading zeros
		if partLen > 1 && part[0] == '0' {
			continue
		}

		// Check if value is in range 0-255
		num, _ := strconv.Atoi(part)
		if num > 255 {
			continue
		}

		backtrackIP(start+partLen, dotCount+1, path+part+".", s, result)
	}
}`,
    hints: [
      'Use backtracking to try all possible ways to partition the string into 4 parts.',
      'Validate each part: must be 1-3 digits, in range 0-255, no leading zeros.',
      'After placing 4 dots, check if the entire string is consumed.',
      'Prune branches early if a part violates constraints.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_62_unique_paths',
    title: 'Unique Paths (Grid Traversal)',
    category: 'Recursion',
    difficulty: 'medium',
    order: 261,
    acceptanceRate: 62,
    totalAttempts: 11250,
    tags: ['Recursion', 'Dynamic Programming', 'Backtracking'],
    description: `There is an \`m x n\` grid. A robot is located at the top-left corner (grid[0][0]). The robot can only move either down or right at any point in time. The robot is trying to reach the bottom-right corner (grid[m-1][n-1]).

How many unique paths are there?

**Example 1:**
\`\`\`
Input: m = 3, n = 7
Output: 28
\`\`\`

**Example 2:**
\`\`\`
Input: m = 3, n = 2
Output: 3
Explanation:
From the top-left corner, there are a total of 3 ways to reach the bottom-right corner:
1. Right -> Down -> Down
2. Down -> Right -> Down
3. Down -> Down -> Right
\`\`\`

**Constraints:**
- 1 <= m, n <= 100`,
    code: `package main

func uniquePaths(m int, n int) int {
	memo := make([][]int, m)
	for i := range memo {
		memo[i] = make([]int, n)
		for j := range memo[i] {
			memo[i][j] = -1
		}
	}
	return dfsUniquePaths(0, 0, m, n, memo)
}

func dfsUniquePaths(i int, j int, m int, n int, memo [][]int) int {
	if i == m-1 && j == n-1 {
		return 1
	}

	if i >= m || j >= n {
		return 0
	}

	if memo[i][j] != -1 {
		return memo[i][j]
	}

	// Move down or right
	result := dfsUniquePaths(i+1, j, m, n, memo) + dfsUniquePaths(i, j+1, m, n, memo)
	memo[i][j] = result
	return result
}`,
    testCode: `package main

import "testing"

func TestUniquePaths(t *testing.T) {
	tests := []struct {
		name string
		m    int
		n    int
		want int
	}{
		{
			name: "example 1",
			m:    3,
			n:    7,
			want: 28,
		},
		{
			name: "example 2",
			m:    3,
			n:    2,
			want: 3,
		},
		{
			name: "1x1",
			m:    1,
			n:    1,
			want: 1,
		},
		{
			name: "1xn",
			m:    1,
			n:    10,
			want: 1,
		},
		{
			name: "mx1",
			m:    10,
			n:    1,
			want: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := uniquePaths(tt.m, tt.n)
			if got != tt.want {
				t.Errorf("uniquePaths(%d, %d) = %d, want %d", tt.m, tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func uniquePaths(m int, n int) int {
	memo := make([][]int, m)
	for i := range memo {
		memo[i] = make([]int, n)
		for j := range memo[i] {
			memo[i][j] = -1
		}
	}
	return dfsUniquePaths(0, 0, m, n, memo)
}

func dfsUniquePaths(i int, j int, m int, n int, memo [][]int) int {
	if i == m-1 && j == n-1 {
		return 1
	}

	if i >= m || j >= n {
		return 0
	}

	if memo[i][j] != -1 {
		return memo[i][j]
	}

	// Move down or right
	result := dfsUniquePaths(i+1, j, m, n, memo) + dfsUniquePaths(i, j+1, m, n, memo)
	memo[i][j] = result
	return result
}`,
    hints: [
      'Use recursion with memoization to count paths.',
      'From each cell, you can only move right or down.',
      'Base case: when you reach the bottom-right corner, return 1.',
      'Out of bounds or already computed: return cached result.',
    ],
    requires: [],
    relatedProblems: ['lc_63_unique_paths_ii'],
  },
  {
    id: 'lc_698_partition_to_k_equal_sum_subsets',
    title: 'Partition to K Equal Sum Subsets',
    category: 'Recursion',
    difficulty: 'medium',
    order: 262,
    acceptanceRate: 42,
    totalAttempts: 6470,
    tags: ['Recursion', 'Backtracking', 'Array'],
    description: `Given an integer array \`nums\` and an integer \`k\`, return \`true\` if \`nums\` can be partitioned into \`k\` non-empty subsets whose sums are all equal. Otherwise, return \`false\`.

**Example 1:**
\`\`\`
Input: nums = [4,3,2,3,5,2,1], k = 4
Output: true
Explanation: It is possible to partition the array into 4 subsets (5), (1,4), (2,3), (2,3) with equal sum.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,5], k = 2
Output: false
\`\`\`

**Constraints:**
- 1 <= k <= nums.length <= 16
- 1 <= nums[i] <= 10^4`,
    code: `package main

func canPartitionKSubsets(nums []int, k int) bool {
	sum := 0
	for _, num := range nums {
		sum += num
	}

	if sum%k != 0 {
		return false
	}

	target := sum / k
	buckets := make([]int, k)

	// Sort in descending order for better pruning
	quickSort(nums, 0, len(nums)-1)

	if nums[0] > target {
		return false
	}

	return backtrackKSubsets(0, nums, buckets, target)
}

func backtrackKSubsets(index int, nums []int, buckets []int, target int) bool {
	if index == len(nums) {
		for _, bucket := range buckets {
			if bucket != target {
				return false
			}
		}
		return true
	}

	for i := range buckets {
		if buckets[i]+nums[index] <= target {
			buckets[i] += nums[index]
			if backtrackKSubsets(index+1, nums, buckets, target) {
				return true
			}
			buckets[i] -= nums[index]
		}

		// Pruning: if this bucket is empty, no point trying other empty buckets
		if buckets[i] == 0 {
			break
		}
	}
	return false
}

func quickSort(nums []int, low int, high int) {
	if low < high {
		pi := partition(nums, low, high)
		quickSort(nums, low, pi-1)
		quickSort(nums, pi+1, high)
	}
}

func partition(nums []int, low int, high int) int {
	pivot := nums[high]
	i := low - 1
	for j := low; j < high; j++ {
		if nums[j] > pivot { // Descending order
			i++
			nums[i], nums[j] = nums[j], nums[i]
		}
	}
	nums[i+1], nums[high] = nums[high], nums[i+1]
	return i + 1
}`,
    testCode: `package main

import "testing"

func TestCanPartitionKSubsets(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want bool
	}{
		{
			name: "example 1",
			nums: []int{4, 3, 2, 3, 5, 2, 1},
			k:    4,
			want: true,
		},
		{
			name: "example 2",
			nums: []int{1, 2, 5},
			k:    2,
			want: false,
		},
		{
			name: "k = 1",
			nums: []int{1, 2, 3},
			k:    1,
			want: true,
		},
		{
			name: "single element per subset",
			nums: []int{1, 1, 1, 1},
			k:    4,
			want: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := canPartitionKSubsets(tt.nums, tt.k)
			if got != tt.want {
				t.Errorf("canPartitionKSubsets(%v, %d) = %v, want %v", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func canPartitionKSubsets(nums []int, k int) bool {
	sum := 0
	for _, num := range nums {
		sum += num
	}

	if sum%k != 0 {
		return false
	}

	target := sum / k
	buckets := make([]int, k)

	// Sort in descending order for better pruning
	quickSort(nums, 0, len(nums)-1)

	if nums[0] > target {
		return false
	}

	return backtrackKSubsets(0, nums, buckets, target)
}

func backtrackKSubsets(index int, nums []int, buckets []int, target int) bool {
	if index == len(nums) {
		for _, bucket := range buckets {
			if bucket != target {
				return false
			}
		}
		return true
	}

	for i := range buckets {
		if buckets[i]+nums[index] <= target {
			buckets[i] += nums[index]
			if backtrackKSubsets(index+1, nums, buckets, target) {
				return true
			}
			buckets[i] -= nums[index]
		}

		// Pruning: if this bucket is empty, no point trying other empty buckets
		if buckets[i] == 0 {
			break
		}
	}
	return false
}

func quickSort(nums []int, low int, high int) {
	if low < high {
		pi := partition(nums, low, high)
		quickSort(nums, low, pi-1)
		quickSort(nums, pi+1, high)
	}
}

func partition(nums []int, low int, high int) int {
	pivot := nums[high]
	i := low - 1
	for j := low; j < high; j++ {
		if nums[j] > pivot { // Descending order
			i++
			nums[i], nums[j] = nums[j], nums[i]
		}
	}
	nums[i+1], nums[high] = nums[high], nums[i+1]
	return i + 1
}`,
    hints: [
      'Calculate the target sum per subset: total_sum / k.',
      'Use backtracking to try placing each number in each subset.',
      'Prune: if a number exceeds the target, partition is impossible.',
      'Sort numbers in descending order for better pruning efficiency.',
    ],
    requires: [],
    relatedProblems: ['lc_416_partition_equal_subset_sum'],
  },
  {
    id: 'lc_39_combination_sum',
    title: 'Combination Sum',
    category: 'Recursion',
    difficulty: 'medium',
    order: 263,
    acceptanceRate: 68,
    totalAttempts: 13560,
    tags: ['Recursion', 'Backtracking', 'Array'],
    description: `Given an array of distinct integers \`candidates\` and a target integer \`target\`, return a list of all unique combinations of \`candidates\` where the chosen numbers sum to \`target\`. You may return the combinations in any order.

The same number in \`candidates\` may be chosen an unlimited number of times. Two combinations are unique if the frequency of at least one of the chosen numbers is different.

**Example 1:**
\`\`\`
Input: candidates = [2,3,6,7], target = 7
Output: [[2,2,3],[7]]
Explanation:
2 and 3 are candidates, and 2 + 2 + 3 = 7. Note that 2 can be used multiple times.
7 is a candidate, and 7 = 7.
\`\`\`

**Example 2:**
\`\`\`
Input: candidates = [2,3,5], target = 8
Output: [[2,2,2,2],[2,3,3],[3,5]]
\`\`\`

**Constraints:**
- 1 <= candidates.length <= 30
- 1 <= candidates[i] <= 200
- All elements of candidates are distinct`,
    code: `package main

func combinationSum(candidates []int, target int) [][]int {
	result := [][]int{}
	backtrackCombinationSum(0, candidates, target, []int{}, &result)
	return result
}

func backtrackCombinationSum(start int, candidates []int, remaining int, path []int, result *[][]int) {
	if remaining == 0 {
		temp := make([]int, len(path))
		copy(temp, path)
		*result = append(*result, temp)
		return
	}

	if remaining < 0 {
		return
	}

	for i := start; i < len(candidates); i++ {
		path = append(path, candidates[i])
		// Can reuse the same candidate, so pass i not i+1
		backtrackCombinationSum(i, candidates, remaining-candidates[i], path, result)
		path = path[:len(path)-1]
	}
}`,
    testCode: `package main

import "testing"

func TestCombinationSum(t *testing.T) {
	tests := []struct {
		name      string
		candidates []int
		target    int
		want      int
	}{
		{
			name:       "example 1",
			candidates: []int{2, 3, 6, 7},
			target:     7,
			want:       2,
		},
		{
			name:       "example 2",
			candidates: []int{2, 3, 5},
			target:     8,
			want:       3,
		},
		{
			name:       "single candidate",
			candidates: []int{5},
			target:     5,
			want:       1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := combinationSum(tt.candidates, tt.target)
			if len(got) != tt.want {
				t.Errorf("combinationSum() returned %d combinations, want %d", len(got), tt.want)
			}

			// Verify each combination sums to target
			for _, combo := range got {
				sum := 0
				for _, num := range combo {
					sum += num
				}
				if sum != tt.target {
					t.Errorf("combination %v sums to %d, want %d", combo, sum, tt.target)
				}
			}
		})
	}
}`,
    solution: `package main

func combinationSum(candidates []int, target int) [][]int {
	result := [][]int{}
	backtrackCombinationSum(0, candidates, target, []int{}, &result)
	return result
}

func backtrackCombinationSum(start int, candidates []int, remaining int, path []int, result *[][]int) {
	if remaining == 0 {
		temp := make([]int, len(path))
		copy(temp, path)
		*result = append(*result, temp)
		return
	}

	if remaining < 0 {
		return
	}

	for i := start; i < len(candidates); i++ {
		path = append(path, candidates[i])
		// Can reuse the same candidate, so pass i not i+1
		backtrackCombinationSum(i, candidates, remaining-candidates[i], path, result)
		path = path[:len(path)-1]
	}
}`,
    hints: [
      'Use backtracking to explore combinations.',
      'Since candidates can be reused, pass the same index for next recursion.',
      'Prune when remaining target becomes negative.',
      'Add combination to result when remaining equals 0.',
    ],
    requires: [],
    relatedProblems: ['lc_40_combination_sum_ii'],
  },
  {
    id: 'lc_108_convert_sorted_array_to_bst',
    title: 'Convert Sorted Array to Binary Search Tree',
    category: 'Recursion',
    difficulty: 'easy',
    order: 264,
    acceptanceRate: 76,
    totalAttempts: 10280,
    tags: ['Recursion', 'Tree', 'Binary Search Tree'],
    description: `Given an integer array \`nums\` where the elements are sorted in ascending order, convert it to a height-balanced binary search tree.

A height-balanced binary tree is a binary tree in which the depth of the two subtrees of every node never differs by more than one.

**Example 1:**
\`\`\`
Input: nums = [-10,-3,0,5,9]
Output: [0,-3,9,-10,null,5]
Explanation: [0,-10,-3,9,5] is also accepted.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,3]
Output: [1,3]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- -10^4 <= nums[i] <= 10^4
- nums is sorted in strictly increasing order`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func sortedArrayToBST(nums []int) *TreeNode {
	return buildBST(nums, 0, len(nums)-1)
}

func buildBST(nums []int, left int, right int) *TreeNode {
	if left > right {
		return nil
	}

	mid := left + (right-left)/2
	node := &TreeNode{Val: nums[mid]}

	node.Left = buildBST(nums, left, mid-1)
	node.Right = buildBST(nums, mid+1, right)

	return node
}`,
    testCode: `package main

import "testing"

func TestSortedArrayToBST(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int // expected root value
	}{
		{
			name: "example 1",
			nums: []int{-10, -3, 0, 5, 9},
			want: 0,
		},
		{
			name: "example 2",
			nums: []int{1, 3},
			want: 1,
		},
		{
			name: "single element",
			nums: []int{1},
			want: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := sortedArrayToBST(tt.nums)
			if got == nil || got.Val != tt.want {
				t.Errorf("sortedArrayToBST() root = %v, want %d", got, tt.want)
			}

			// Verify tree is balanced
			if !isBalanced(got) {
				t.Errorf("tree is not balanced")
			}
		})
	}
}

func isBalanced(node *TreeNode) bool {
	if node == nil {
		return true
	}
	leftHeight := height(node.Left)
	rightHeight := height(node.Right)
	if leftHeight-rightHeight < -1 || leftHeight-rightHeight > 1 {
		return false
	}
	return isBalanced(node.Left) && isBalanced(node.Right)
}

func height(node *TreeNode) int {
	if node == nil {
		return 0
	}
	return 1 + max(height(node.Left), height(node.Right))
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    solution: `package main

func sortedArrayToBST(nums []int) *TreeNode {
	return buildBST(nums, 0, len(nums)-1)
}

func buildBST(nums []int, left int, right int) *TreeNode {
	if left > right {
		return nil
	}

	mid := left + (right-left)/2
	node := &TreeNode{Val: nums[mid]}

	node.Left = buildBST(nums, left, mid-1)
	node.Right = buildBST(nums, mid+1, right)

	return node
}`,
    hints: [
      'Use recursion to build the tree from the array.',
      'Always select the middle element as the root for balance.',
      'Recursively build left subtree from the left half.',
      'Recursively build right subtree from the right half.',
    ],
    requires: [],
    relatedProblems: ['lc_109_convert_sorted_list_to_bst'],
  },
  {
    id: 'lc_241_different_ways_to_add_parentheses',
    title: 'Different Ways to Add Parentheses',
    category: 'Recursion',
    difficulty: 'medium',
    order: 265,
    acceptanceRate: 56,
    totalAttempts: 6840,
    tags: ['Recursion', 'Backtracking', 'String', 'Divide and Conquer'],
    description: `Given a string \`expression\` of numbers and operators, return all possible results from computing all the different possible ways to group numbers and operators. You may return the answer in any order.

The test cases are generated such that the output values fit in a 32-bit integer and the number of different results does not exceed 10^4.

**Example 1:**
\`\`\`
Input: expression = "2-1-1"
Output: [0,2]
Explanation:
((2-1)-1) = 0
(2-(1-1)) = 2
\`\`\`

**Example 2:**
\`\`\`
Input: expression = "2*3-4*5"
Output: [-34,-14,-10,-10,10]
Explanation:
(2*(3-(4*5))) = -34
((2*3)-(4*5)) = -14
((2*(3-4))*5) = -10
(2*((3-4)*5)) = -10
(((2*3)-4)*5) = 10
\`\`\`

**Constraints:**
- 1 <= expression.length <= 20
- expression consists of digits and operators '+', '-', '*'`,
    code: `package main

import "strconv"

func diffWaysToCompute(expression string) []int {
	memo := make(map[string][]int)
	return compute(expression, memo)
}

func compute(expr string, memo map[string][]int) []int {
	if results, ok := memo[expr]; ok {
		return results
	}

	results := []int{}
	isNumber := true

	for i, char := range expr {
		if char == '+' || char == '-' || char == '*' {
			isNumber = false
			// Split at operator
			left := compute(expr[:i], memo)
			right := compute(expr[i+1:], memo)

			for _, l := range left {
				for _, r := range right {
					var result int
					switch char {
					case '+':
						result = l + r
					case '-':
						result = l - r
					case '*':
						result = l * r
					}
					results = append(results, result)
				}
			}
		}
	}

	// If no operator found, it's a single number
	if isNumber {
		num, _ := strconv.Atoi(expr)
		results = append(results, num)
	}

	memo[expr] = results
	return results
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestDiffWaysToCompute(t *testing.T) {
	tests := []struct {
		name       string
		expression string
		want       []int
	}{
		{
			name:       "example 1",
			expression: "2-1-1",
			want:       []int{0, 2},
		},
		{
			name:       "single number",
			expression: "1",
			want:       []int{1},
		},
		{
			name:       "two operands",
			expression: "2*3-4*5",
			want:       []int{-34, -14, -10, -10, 10},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := diffWaysToCompute(tt.expression)
			slices.Sort(got)
			slices.Sort(tt.want)
			if len(got) != len(tt.want) {
				t.Errorf("diffWaysToCompute() returned %d results, want %d", len(got), len(tt.want))
			}
			for i, v := range got {
				if v != tt.want[i] {
					t.Errorf("result mismatch at index %d: got %d, want %d", i, v, tt.want[i])
				}
			}
		})
	}
}`,
    solution: `package main

import "strconv"

func diffWaysToCompute(expression string) []int {
	memo := make(map[string][]int)
	return compute(expression, memo)
}

func compute(expr string, memo map[string][]int) []int {
	if results, ok := memo[expr]; ok {
		return results
	}

	results := []int{}
	isNumber := true

	for i, char := range expr {
		if char == '+' || char == '-' || char == '*' {
			isNumber = false
			// Split at operator
			left := compute(expr[:i], memo)
			right := compute(expr[i+1:], memo)

			for _, l := range left {
				for _, r := range right {
					var result int
					switch char {
					case '+':
						result = l + r
					case '-':
						result = l - r
					case '*':
						result = l * r
					}
					results = append(results, result)
				}
			}
		}
	}

	// If no operator found, it's a single number
	if isNumber {
		num, _ := strconv.Atoi(expr)
		results = append(results, num)
	}

	memo[expr] = results
	return results
}`,
    hints: [
      'Use divide and conquer: split the expression at each operator.',
      'Recursively compute all results for left and right subexpressions.',
      'Combine left results with right results using the operator.',
      'Use memoization to cache results of subexpressions.',
    ],
    requires: [],
    relatedProblems: [],
  },
]
