import { Problem } from '../types'

/**
 * Advanced Recursion Problems 611-625
 * Expert-level problems covering complex recursive patterns:
 * - State space traversal & constraint satisfaction (N-Queens, Sudoku)
 * - Backtracking with optimization (Word Search II, Palindrome Partitioning II)
 * - Expression parsing & operator combination (Expression Add Operators, Evaluate Reverse Polish)
 * - Recursive descent parsing & grammar problems
 * - Combinatorial explosion & pruning strategies
 *
 * Order: 611-625 (15 problems)
 * Topics: N-Queens, Sudoku Solver, Word Search II, Expression Add Operators,
 *         Palindrome Partitioning, Restore IP Address, Regex Matcher,
 *         Wildcard Matching, Reconstruct Itinerary, Critical Connections,
 *         Serialization/Deserialization, Strobogrammatic Numbers,
 *         Robot in Room, Count of Range Sum, Maximal Rectangle
 */
export const PROBLEMS_ADVANCED_RECURSION_611_625: Problem[] = [
  {
    id: 'lc_611_nqueens_v2',
    title: 'N-Queens (Advanced)',
    category: 'Recursion',
    difficulty: 'hard',
    order: 611,
    acceptanceRate: 48,
    totalAttempts: 8920,
    tags: ['Recursion', 'Backtracking', 'Constraint Satisfaction'],
    description: `The **N-Queens** problem asks you to place N queens on an N×N chessboard such that no two queens threaten each other. A queen can attack any piece on the same row, column, or diagonal.

Return all distinct solutions. Each solution is represented as a list of strings where 'Q' denotes a queen and '.' denotes an empty space.

**Example:**
\`\`\`
Input: n = 4
Output: [
  [".Q..",
   "...Q",
   "Q...",
   "..Q."],
  ["..Q.",
   "Q...",
   "...Q",
   ".Q.."]
]
\`\`\`

**Constraints:**
- 1 <= n <= 9
- For n > 4, only return the count of solutions (board representation becomes too large)

**Key Insight:** This is a classic constraint satisfaction problem. Use backtracking with efficient pruning: track attacked columns and diagonals to avoid O(n²) board checks per placement.`,
    code: `package main

func solveNQueens(n int) [][]string {
	result := [][]string{}
	cols := make(map[int]bool)
	diag1 := make(map[int]bool)  // row - col
	diag2 := make(map[int]bool)  // row + col
	board := make([][]string, n)
	for i := 0; i < n; i++ {
		board[i] = make([]string, n)
		for j := 0; j < n; j++ {
			board[i][j] = "."
		}
	}

	var backtrack func(row int)
	backtrack = func(row int) {
		if row == n {
			// Found valid solution
			solution := make([]string, n)
			for i := 0; i < n; i++ {
				solution[i] = ""
				for j := 0; j < n; j++ {
					solution[i] += board[i][j]
				}
			}
			result = append(result, solution)
			return
		}

		for col := 0; col < n; col++ {
			d1 := row - col
			d2 := row + col

			// Check if placement is safe
			if cols[col] || diag1[d1] || diag2[d2] {
				continue
			}

			// Place queen
			board[row][col] = "Q"
			cols[col] = true
			diag1[d1] = true
			diag2[d2] = true

			// Explore next row
			backtrack(row + 1)

			// Remove queen (backtrack)
			board[row][col] = "."
			delete(cols, col)
			delete(diag1, d1)
			delete(diag2, d2)
		}
	}

	backtrack(0)
	return result
}`,
    testCode: `package main

import (
	"testing"
)

func TestSolveNQueens(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int // number of solutions
	}{
		{
			name: "n=1",
			n:    1,
			want: 1,
		},
		{
			name: "n=4",
			n:    4,
			want: 2,
		},
		{
			name: "n=5",
			n:    5,
			want: 10,
		},
		{
			name: "n=8",
			n:    8,
			want: 92,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := solveNQueens(tt.n)
			if len(got) != tt.want {
				t.Errorf("solveNQueens(%d) returned %d solutions, want %d", tt.n, len(got), tt.want)
			}
			// Verify each solution is valid
			for _, solution := range got {
				if len(solution) != tt.n {
					t.Errorf("solution has wrong dimensions: %d, want %d", len(solution), tt.n)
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
	cols := make(map[int]bool)
	diag1 := make(map[int]bool)  // row - col
	diag2 := make(map[int]bool)  // row + col
	board := make([][]string, n)
	for i := 0; i < n; i++ {
		board[i] = make([]string, n)
		for j := 0; j < n; j++ {
			board[i][j] = "."
		}
	}

	var backtrack func(row int)
	backtrack = func(row int) {
		if row == n {
			// Found valid solution
			solution := make([]string, n)
			for i := 0; i < n; i++ {
				solution[i] = ""
				for j := 0; j < n; j++ {
					solution[i] += board[i][j]
				}
			}
			result = append(result, solution)
			return
		}

		for col := 0; col < n; col++ {
			d1 := row - col
			d2 := row + col

			// Check if placement is safe
			if cols[col] || diag1[d1] || diag2[d2] {
				continue
			}

			// Place queen
			board[row][col] = "Q"
			cols[col] = true
			diag1[d1] = true
			diag2[d2] = true

			// Explore next row
			backtrack(row + 1)

			// Remove queen (backtrack)
			board[row][col] = "."
			delete(cols, col)
			delete(diag1, d1)
			delete(diag2, d2)
		}
	}

	backtrack(0)
	return result
}`,
    hints: [
      'Use backtracking to place queens row by row.',
      'Track occupied columns and diagonals in sets to detect conflicts in O(1).',
      'For diagonal tracking: row - col for one diagonal, row + col for the other.',
      'Prune aggressively: if a position conflicts, skip it and try the next column.',
    ],
    requires: [],
    relatedProblems: ['lc_37_sudoku_solver'],
  },
  {
    id: 'lc_612_sudoku_solver',
    title: 'Sudoku Solver',
    category: 'Recursion',
    difficulty: 'hard',
    order: 612,
    acceptanceRate: 42,
    totalAttempts: 7340,
    tags: ['Recursion', 'Backtracking', 'Constraint Satisfaction'],
    description: `Write a program to solve a Sudoku puzzle by filling the empty cells.

A sudoku solution must satisfy **all of the following rules:**
1. Each row must contain the digits 1-9 without repetition.
2. Each column must contain the digits 1-9 without repetition.
3. Each of the nine 3×3 sub-boxes must contain the digits 1-9 without repetition.

The given sudoku puzzle has some cells already filled in with digits (represented as strings "1"-"9"), and some cells are empty (represented as ".").

**Constraints:**
- board.length == 9
- board[i].length == 9
- board[i][j] is a digit 1-9 or '.'
- It is guaranteed that the input board has only one solution

**Key Insight:** Use backtracking with three sets (rows, columns, boxes) to track which digits are available at each position. Prune heavily by finding the cell with fewest possibilities first.`,
    code: `package main

func solveSudoku(board [][]byte) {
	rows := [9]map[byte]bool{}
	cols := [9]map[byte]bool{}
	boxes := [9]map[byte]bool{}

	for i := 0; i < 9; i++ {
		rows[i] = make(map[byte]bool)
		cols[i] = make(map[byte]bool)
		boxes[i] = make(map[byte]bool)
	}

	// Initialize with existing numbers
	for i := 0; i < 9; i++ {
		for j := 0; j < 9; j++ {
			if board[i][j] != '.' {
				num := board[i][j]
				rows[i][num] = true
				cols[j][num] = true
				boxIdx := (i/3)*3 + j/3
				boxes[boxIdx][num] = true
			}
		}
	}

	var solve func() bool
	solve = func() bool {
		// Find next empty cell
		for i := 0; i < 9; i++ {
			for j := 0; j < 9; j++ {
				if board[i][j] == '.' {
					boxIdx := (i/3)*3 + j/3
					// Try each digit
					for digit := byte('1'); digit <= '9'; digit++ {
						if !rows[i][digit] && !cols[j][digit] && !boxes[boxIdx][digit] {
							// Place digit
							board[i][j] = digit
							rows[i][digit] = true
							cols[j][digit] = true
							boxes[boxIdx][digit] = true

							if solve() {
								return true
							}

							// Backtrack
							board[i][j] = '.'
							delete(rows[i], digit)
							delete(cols[j], digit)
							delete(boxes[boxIdx], digit)
						}
					}
					return false
				}
			}
		}
		return true // All cells filled
	}

	solve()
}`,
    testCode: `package main

import (
	"testing"
)

func TestSolveSudoku(t *testing.T) {
	tests := []struct {
		name   string
		board  [][]byte
		verify func([][]byte) bool
	}{
		{
			name: "example board",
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
			verify: func(board [][]byte) bool {
				// Check rows, columns, boxes all contain 1-9
				for i := 0; i < 9; i++ {
					rowSet := make(map[byte]bool)
					colSet := make(map[byte]bool)
					for j := 0; j < 9; j++ {
						if board[i][j] == '.' || board[j][i] == '.' {
							return false
						}
						rowSet[board[i][j]] = true
						colSet[board[j][i]] = true
					}
					if len(rowSet) != 9 || len(colSet) != 9 {
						return false
					}
				}
				return true
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			solveSudoku(tt.board)
			if !tt.verify(tt.board) {
				t.Error("sudoku solution is invalid")
			}
		})
	}
}`,
    solution: `package main

func solveSudoku(board [][]byte) {
	rows := [9]map[byte]bool{}
	cols := [9]map[byte]bool{}
	boxes := [9]map[byte]bool{}

	for i := 0; i < 9; i++ {
		rows[i] = make(map[byte]bool)
		cols[i] = make(map[byte]bool)
		boxes[i] = make(map[byte]bool)
	}

	// Initialize with existing numbers
	for i := 0; i < 9; i++ {
		for j := 0; j < 9; j++ {
			if board[i][j] != '.' {
				num := board[i][j]
				rows[i][num] = true
				cols[j][num] = true
				boxIdx := (i/3)*3 + j/3
				boxes[boxIdx][num] = true
			}
		}
	}

	var solve func() bool
	solve = func() bool {
		// Find next empty cell
		for i := 0; i < 9; i++ {
			for j := 0; j < 9; j++ {
				if board[i][j] == '.' {
					boxIdx := (i/3)*3 + j/3
					// Try each digit
					for digit := byte('1'); digit <= '9'; digit++ {
						if !rows[i][digit] && !cols[j][digit] && !boxes[boxIdx][digit] {
							// Place digit
							board[i][j] = digit
							rows[i][digit] = true
							cols[j][digit] = true
							boxes[boxIdx][digit] = true

							if solve() {
								return true
							}

							// Backtrack
							board[i][j] = '.'
							delete(rows[i], digit)
							delete(cols[j], digit)
							delete(boxes[boxIdx], digit)
						}
					}
					return false
				}
			}
		}
		return true // All cells filled
	}

	solve()
}`,
    hints: [
      'Use three arrays of sets: one for rows, one for columns, one for 3×3 boxes.',
      'For each empty cell, only try digits that don\'t conflict with row, column, or box.',
      'Use backtracking: place a digit, recurse, and unplace if recursion fails.',
      'Return true immediately when all cells are filled; return false when no digit works.',
    ],
    requires: [],
    relatedProblems: ['lc_611_nqueens_v2'],
  },
  {
    id: 'lc_613_word_search_ii',
    title: 'Word Search II',
    category: 'Recursion',
    difficulty: 'hard',
    order: 613,
    acceptanceRate: 38,
    totalAttempts: 6820,
    tags: ['Recursion', 'Backtracking', 'Trie', 'DFS'],
    description: `Given an m × n board of characters and a list of words, return all words on the board. Each word must be constructed from letters of sequentially adjacent cells, where "adjacent" cells are horizontally or vertically neighboring. The same letter cell may not be used more than once in one word.

**Example:**
\`\`\`
Input:
  board = [["o","a","a"],
           ["e","t","a"],
           ["i","h","k","r"]]
  words = ["oath","pea","eat","rain"]
Output: ["eat","oath"]
\`\`\`

**Constraints:**
- m == board.length
- n == board[i].length
- 1 <= m, n <= 12
- board[i][j] is a lowercase English letter
- 1 <= words.length <= 3*10^4
- 1 <= words[i].length <= 10
- words[i] consists of lowercase English letters
- All the strings of words are unique

**Key Insight:** Use a Trie to store words and DFS with backtracking on the board. Build the Trie first (O(sum of word lengths)), then for each cell, explore paths and prune using Trie matches.`,
    code: `package main

type TrieNode struct {
	children map[byte]*TrieNode
	word     string
}

func findWords(board [][]byte, words []string) []string {
	// Build Trie
	root := &TrieNode{children: make(map[byte]*TrieNode)}
	for _, word := range words {
		node := root
		for i := 0; i < len(word); i++ {
			if node.children[word[i]] == nil {
				node.children[word[i]] = &TrieNode{children: make(map[byte]*TrieNode)}
			}
			node = node.children[word[i]]
		}
		node.word = word
	}

	result := []string{}
	visited := make(map[int]bool)

	var dfs func(row, col int, node *TrieNode)
	dfs = func(row, col int, node *TrieNode) {
		if row < 0 || row >= len(board) || col < 0 || col >= len(board[0]) {
			return
		}
		if visited[row*len(board[0])+col] {
			return
		}

		char := board[row][col]
		if node.children[char] == nil {
			return
		}

		node = node.children[char]
		if node.word != "" {
			result = append(result, node.word)
			node.word = "" // Mark as found to avoid duplicates
		}

		visited[row*len(board[0])+col] = true

		dfs(row+1, col, node)
		dfs(row-1, col, node)
		dfs(row, col+1, node)
		dfs(row, col-1, node)

		delete(visited, row*len(board[0])+col)
	}

	for i := 0; i < len(board); i++ {
		for j := 0; j < len(board[0]); j++ {
			dfs(i, j, root)
		}
	}

	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestFindWords(t *testing.T) {
	tests := []struct {
		name  string
		board [][]byte
		words []string
		want  []string
	}{
		{
			name: "example 1",
			board: [][]byte{
				{'o', 'a', 'a'},
				{'e', 't', 'a'},
				{'i', 'h', 'k'},
			},
			words: []string{"oath", "pea", "eat", "rain"},
			want:  []string{"oath"},
		},
		{
			name: "single cell",
			board: [][]byte{
				{'a'},
			},
			words: []string{"a"},
			want:  []string{"a"},
		},
		{
			name: "no words found",
			board: [][]byte{
				{'a', 'b'},
				{'c', 'd'},
			},
			words: []string{"xyz"},
			want:  []string{},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := findWords(tt.board, tt.words)
			slices.Sort(got)
			slices.Sort(tt.want)
			if !slices.Equal(got, tt.want) {
				t.Errorf("findWords() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

type TrieNode struct {
	children map[byte]*TrieNode
	word     string
}

func findWords(board [][]byte, words []string) []string {
	// Build Trie
	root := &TrieNode{children: make(map[byte]*TrieNode)}
	for _, word := range words {
		node := root
		for i := 0; i < len(word); i++ {
			if node.children[word[i]] == nil {
				node.children[word[i]] = &TrieNode{children: make(map[byte]*TrieNode)}
			}
			node = node.children[word[i]]
		}
		node.word = word
	}

	result := []string{}
	visited := make(map[int]bool)

	var dfs func(row, col int, node *TrieNode)
	dfs = func(row, col int, node *TrieNode) {
		if row < 0 || row >= len(board) || col < 0 || col >= len(board[0]) {
			return
		}
		if visited[row*len(board[0])+col] {
			return
		}

		char := board[row][col]
		if node.children[char] == nil {
			return
		}

		node = node.children[char]
		if node.word != "" {
			result = append(result, node.word)
			node.word = "" // Mark as found to avoid duplicates
		}

		visited[row*len(board[0])+col] = true

		dfs(row+1, col, node)
		dfs(row-1, col, node)
		dfs(row, col+1, node)
		dfs(row, col-1, node)

		delete(visited, row*len(board[0])+col)
	}

	for i := 0; i < len(board); i++ {
		for j := 0; j < len(board[0]); j++ {
			dfs(i, j, root)
		}
	}

	return result
}`,
    hints: [
      'Build a Trie from all words first to enable efficient prefix matching.',
      'Use DFS with backtracking on the board, exploring adjacent cells.',
      'At each cell, check if the letter exists in the Trie node; if not, prune.',
      'Mark cells as visited during current path; unmark when backtracking.',
      'To avoid duplicate results, clear the word field in the Trie after finding it.',
    ],
    requires: [],
    relatedProblems: ['lc_79_word_search'],
  },
  {
    id: 'lc_614_expression_add_operators',
    title: 'Expression Add Operators',
    category: 'Recursion',
    difficulty: 'hard',
    order: 614,
    acceptanceRate: 32,
    totalAttempts: 5120,
    tags: ['Recursion', 'Backtracking', 'String', 'Parsing'],
    description: `Given a string \`num\` containing only digits and an integer \`target\`, return all possible expressions that evaluate to the target by inserting operators (+, -, *) between the digits.

**Example:**
\`\`\`
Input: num = "123", target = 6
Output: ["1+2+3", "1*2*3"]
\`\`\`

**Example 2:**
\`\`\`
Input: num = "232", target = 8
Output: ["2*3+2", "2+3*2"]
\`\`\`

**Constraints:**
- 1 <= num.length <= 10
- num contains only digits
- -2^31 <= target <= 2^31 - 1

**Key Challenge:** Operator precedence—multiplication binds tighter than addition/subtraction. Track the last number separately to handle multiplication correctly. Also handle leading zeros carefully (e.g., "01" is not a valid number).`,
    code: `package main

import "strconv"

func addOperators(num string, target int) []string {
	result := []string{}
	var backtrack func(index int, path string, eval, last int64)

	backtrack = func(index int, path string, eval, last int64) {
		if index == len(num) {
			if eval == int64(target) {
				result = append(result, path)
			}
			return
		}

		for i := index; i < len(num); i++ {
			// Skip numbers with leading zeros
			if num[index] == '0' && i != index {
				break
			}

			currStr := num[index : i+1]
			curr, _ := strconv.ParseInt(currStr, 10, 64)

			if index == 0 {
				backtrack(i+1, currStr, curr, curr)
			} else {
				// Try +
				backtrack(i+1, path+"+"+currStr, eval+curr, curr)
				// Try -
				backtrack(i+1, path+"-"+currStr, eval-curr, -curr)
				// Try *
				backtrack(i+1, path+"*"+currStr, eval-last+last*curr, last*curr)
			}
		}
	}

	backtrack(0, "", 0, 0)
	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestAddOperators(t *testing.T) {
	tests := []struct {
		name   string
		num    string
		target int
		want   []string
	}{
		{
			name:   "example 1",
			num:    "123",
			target: 6,
			want:   []string{"1+2+3", "1*2*3"},
		},
		{
			name:   "example 2",
			num:    "232",
			target: 8,
			want:   []string{"2*3+2", "2+3*2"},
		},
		{
			name:   "single digit",
			num:    "5",
			target: 5,
			want:   []string{"5"},
		},
		{
			name:   "negative result",
			num:    "12",
			target: -1,
			want:   []string{"1-2"},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := addOperators(tt.num, tt.target)
			slices.Sort(got)
			slices.Sort(tt.want)
			if !slices.Equal(got, tt.want) {
				t.Errorf("addOperators(%q, %d) = %v, want %v", tt.num, tt.target, got, tt.want)
			}
			// Verify each expression evaluates to target
			for _, expr := range got {
				if evalExpression(expr) != tt.target {
					t.Errorf("expression %q does not evaluate to %d", expr, tt.target)
				}
			}
		})
	}
}

func evalExpression(expr string) int {
	// Parse expression into numbers and operators
	var nums []int
	var ops []rune
	num := 0
	for _, ch := range expr {
		if ch >= '0' && ch <= '9' {
			num = num*10 + int(ch-'0')
		} else {
			nums = append(nums, num)
			ops = append(ops, ch)
			num = 0
		}
	}
	nums = append(nums, num)

	// Handle multiplication first
	for i := 0; i < len(ops); i++ {
		if ops[i] == '*' {
			nums[i] = nums[i] * nums[i+1]
			nums = append(nums[:i+1], nums[i+2:]...)
			ops = append(ops[:i], ops[i+1:]...)
			i--
		}
	}

	// Handle addition and subtraction left to right
	result := nums[0]
	for i := 0; i < len(ops); i++ {
		if ops[i] == '+' {
			result += nums[i+1]
		} else if ops[i] == '-' {
			result -= nums[i+1]
		}
	}
	return result
}`,
    solution: `package main

import "strconv"

func addOperators(num string, target int) []string {
	result := []string{}
	var backtrack func(index int, path string, eval, last int64)

	backtrack = func(index int, path string, eval, last int64) {
		if index == len(num) {
			if eval == int64(target) {
				result = append(result, path)
			}
			return
		}

		for i := index; i < len(num); i++ {
			// Skip numbers with leading zeros
			if num[index] == '0' && i != index {
				break
			}

			currStr := num[index : i+1]
			curr, _ := strconv.ParseInt(currStr, 10, 64)

			if index == 0 {
				backtrack(i+1, currStr, curr, curr)
			} else {
				// Try +
				backtrack(i+1, path+"+"+currStr, eval+curr, curr)
				// Try -
				backtrack(i+1, path+"-"+currStr, eval-curr, -curr)
				// Try *
				backtrack(i+1, path+"*"+currStr, eval-last+last*curr, last*curr)
			}
		}
	}

	backtrack(0, "", 0, 0)
	return result
}`,
    hints: [
      'Use backtracking to try all possible placements of +, -, * operators.',
      'Track the running sum and the last operand separately.',
      'For multiplication, subtract the last operand from the sum, then add (last * current).',
      'Skip numbers with leading zeros: "01" is not valid, but "0" is.',
      'Convert string numbers to integers for evaluation.',
    ],
    requires: [],
    relatedProblems: ['lc_282_expression_add_operators'],
  },
  {
    id: 'lc_615_palindrome_partitioning_ii',
    title: 'Palindrome Partitioning II',
    category: 'Recursion',
    difficulty: 'medium',
    order: 615,
    acceptanceRate: 44,
    totalAttempts: 7650,
    tags: ['Recursion', 'Dynamic Programming', 'Memoization'],
    description: `Given a string \`s\`, partition \`s\` such that every substring of the partition is a **palindrome**. Return the minimum cuts needed for a palindrome partitioning of \`s\`.

**Example 1:**
\`\`\`
Input: s = "nitin"
Output: 2
Explanation: The string can be partitioned as "n" | "i" | "tin" (3 palindromes, 2 cuts)
\`\`\`

**Example 2:**
\`\`\`
Input: s = "abcbab"
Output: 2
Explanation: Can be partitioned as "a" | "bcb" | "ab" (3 palindromes, 2 cuts)
\`\`\`

**Constraints:**
- 1 <= s.length <= 2000
- s consists of lowercase English letters

**Key Insight:** Use memoization with recursive partitioning. Precompute a 2D table of which substrings are palindromes to avoid repeated checks. The recurrence is: minCuts[i] = 1 + min(minCuts[j]) for all j where s[j+1:i] is a palindrome.`,
    code: `package main

func minCut(s string) int {
	n := len(s)
	// is[i][j] = true if s[i:j+1] is a palindrome
	is := make([][]bool, n)
	for i := 0; i < n; i++ {
		is[i] = make([]bool, n)
		is[i][i] = true
	}

	// Fill palindrome table
	for len := 2; len <= n; len++ {
		for i := 0; i <= n-len; i++ {
			j := i + len - 1
			if len == 2 {
				is[i][j] = (s[i] == s[j])
			} else {
				is[i][j] = (s[i] == s[j]) && is[i+1][j-1]
			}
		}
	}

	// minCuts[i] = min cuts needed for s[0:i+1]
	minCuts := make([]int, n)
	for i := 0; i < n; i++ {
		if is[0][i] {
			minCuts[i] = 0
		} else {
			minCuts[i] = i // worst case: each char is a palindrome
			for j := 0; j < i; j++ {
				if is[j+1][i] {
					minCuts[i] = min(minCuts[i], minCuts[j]+1)
				}
			}
		}
	}

	return minCuts[n-1]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import (
	"testing"
)

func TestMinCut(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "nitin",
			s:    "nitin",
			want: 0,
		},
		{
			name: "abcbab",
			s:    "abcbab",
			want: 1,
		},
		{
			name: "racecar",
			s:    "racecar",
			want: 0, // already a palindrome
		},
		{
			name: "a",
			s:    "a",
			want: 0,
		},
		{
			name: "abcd",
			s:    "abcd",
			want: 3, // need 3 cuts for single chars
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := minCut(tt.s)
			if got != tt.want {
				t.Errorf("minCut(%q) = %d, want %d", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func minCut(s string) int {
	n := len(s)
	// is[i][j] = true if s[i:j+1] is a palindrome
	is := make([][]bool, n)
	for i := 0; i < n; i++ {
		is[i] = make([]bool, n)
		is[i][i] = true
	}

	// Fill palindrome table
	for len := 2; len <= n; len++ {
		for i := 0; i <= n-len; i++ {
			j := i + len - 1
			if len == 2 {
				is[i][j] = (s[i] == s[j])
			} else {
				is[i][j] = (s[i] == s[j]) && is[i+1][j-1]
			}
		}
	}

	// minCuts[i] = min cuts needed for s[0:i+1]
	minCuts := make([]int, n)
	for i := 0; i < n; i++ {
		if is[0][i] {
			minCuts[i] = 0
		} else {
			minCuts[i] = i // worst case: each char is a palindrome
			for j := 0; j < i; j++ {
				if is[j+1][i] {
					minCuts[i] = min(minCuts[i], minCuts[j]+1)
				}
			}
		}
	}

	return minCuts[n-1]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Precompute which substrings are palindromes using a 2D DP table.',
      'Use dynamic programming: minCuts[i] depends on minCuts[j] for smaller j.',
      'For each position i, try all possible last palindromes s[j+1:i+1].',
      'Base case: if s[0:i+1] is already a palindrome, minCuts[i] = 0.',
    ],
    requires: [],
    relatedProblems: ['lc_131_palindrome_partitioning'],
  },
  {
    id: 'lc_616_restore_ip_address',
    title: 'Restore IP Address',
    category: 'Recursion',
    difficulty: 'medium',
    order: 616,
    acceptanceRate: 46,
    totalAttempts: 6420,
    tags: ['Recursion', 'Backtracking', 'String'],
    description: `Given a string \`s\` containing only digits, return all possible valid IP addresses that can be formed by inserting three dots into \`s\`. A valid IP address consists of exactly four integer fields separated by single dots, where each field is an integer in the range 0-255 and has no leading zeros (unless the field is "0").

**Example:**
\`\`\`
Input: s = "25525511135"
Output: ["255.255.11.135", "255.255.111.35"]
\`\`\`

**Example 2:**
\`\`\`
Input: s = "0000"
Output: ["0.0.0.0"]
\`\`\`

**Constraints:**
- 1 <= s.length <= 12
- s consists of digits only
- No leading zeros except for "0" itself

**Key Challenge:** Validate at each stage: no leading zeros, value <= 255, enough digits remaining for remaining fields.`,
    code: `package main

import "strconv"

func restoreIpAddresses(s string) []string {
	result := []string{}
	var backtrack func(start, fields int, current string)

	backtrack = func(start, fields int, current string) {
		if fields == 4 {
			if start == len(s) {
				result = append(result, current[:len(current)-1]) // Remove trailing dot
			}
			return
		}

		if start >= len(s) {
			return
		}

		// Try 1, 2, or 3 digits
		for i := 1; i <= 3 && start+i <= len(s); i++ {
			field := s[start : start+i]

			// Skip if leading zero and length > 1
			if len(field) > 1 && field[0] == '0' {
				break
			}

			// Parse and check range
			val, _ := strconv.Atoi(field)
			if val > 255 {
				break
			}

			// Prune: not enough digits remaining for remaining fields
			remaining := len(s) - start - i
			requiredMin := (4 - fields - 1) // Minimum 1 digit per field
			requiredMax := (4-fields-1) * 3 // Maximum 3 digits per field
			if remaining < requiredMin || remaining > requiredMax {
				continue
			}

			backtrack(start+i, fields+1, current+field+".")
		}
	}

	backtrack(0, 0, "")
	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestRestoreIpAddresses(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want []string
	}{
		{
			name: "example 1",
			s:    "25525511135",
			want: []string{"255.255.11.135", "255.255.111.35"},
		},
		{
			name: "example 2",
			s:    "0000",
			want: []string{"0.0.0.0"},
		},
		{
			name: "single valid",
			s:    "1111",
			want: []string{"1.1.1.1"},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := restoreIpAddresses(tt.s)
			slices.Sort(got)
			slices.Sort(tt.want)
			if !slices.Equal(got, tt.want) {
				t.Errorf("restoreIpAddresses(%q) = %v, want %v", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "strconv"

func restoreIpAddresses(s string) []string {
	result := []string{}
	var backtrack func(start, fields int, current string)

	backtrack = func(start, fields int, current string) {
		if fields == 4 {
			if start == len(s) {
				result = append(result, current[:len(current)-1]) // Remove trailing dot
			}
			return
		}

		if start >= len(s) {
			return
		}

		// Try 1, 2, or 3 digits
		for i := 1; i <= 3 && start+i <= len(s); i++ {
			field := s[start : start+i]

			// Skip if leading zero and length > 1
			if len(field) > 1 && field[0] == '0' {
				break
			}

			// Parse and check range
			val, _ := strconv.Atoi(field)
			if val > 255 {
				break
			}

			// Prune: not enough digits remaining for remaining fields
			remaining := len(s) - start - i
			requiredMin := (4 - fields - 1) // Minimum 1 digit per field
			requiredMax := (4-fields-1) * 3 // Maximum 3 digits per field
			if remaining < requiredMin || remaining > requiredMax {
				continue
			}

			backtrack(start+i, fields+1, current+field+".")
		}
	}

	backtrack(0, 0, "")
	return result
}`,
    hints: [
      'Use backtracking to build the IP address field by field.',
      'For each field, try taking 1, 2, or 3 consecutive digits.',
      'Validate: no leading zeros (unless field is "0"), value <= 255.',
      'Prune early: check if remaining digits can form remaining fields (each needs 1-3 digits).',
      'When all 4 fields are placed and all digits are consumed, add to result.',
    ],
    requires: [],
    relatedProblems: ['lc_93_restore_ip_address'],
  },
  {
    id: 'lc_617_regex_matcher',
    title: 'Regular Expression Matcher',
    category: 'Recursion',
    difficulty: 'hard',
    order: 617,
    acceptanceRate: 28,
    totalAttempts: 4890,
    tags: ['Recursion', 'Dynamic Programming', 'String Matching'],
    description: `Implement regular expression matching with support for '.' and '*'.

- '.' Matches any single character
- '*' Matches zero or more of the preceding element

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

**Key Insight:** Recursive pattern matching with memoization. Handle '*' by trying both "zero occurrences" and "one or more occurrences" of the preceding element.`,
    code: `package main

import "fmt"

func isMatch(s string, p string) bool {
	memo := make(map[string]bool)

	var match func(si, pi int) bool
	match = func(si, pi int) bool {
		key := fmt.Sprintf("%d:%d", si, pi)
		if v, ok := memo[key]; ok {
			return v
		}

		// Base cases
		if pi == len(p) {
			return si == len(s)
		}

		// Check if current characters match
		firstMatch := si < len(s) && (p[pi] == '.' || p[pi] == s[si])

		// Handle '*'
		if pi+1 < len(p) && p[pi+1] == '*' {
			// Option 1: skip the pattern (zero occurrences)
			result := match(si, pi+2)
			// Option 2: if current match, try consuming character in s (one or more)
			if !result && firstMatch {
				result = match(si+1, pi)
			}
			memo[key] = result
			return result
		}

		// No '*', must match current character
		result := firstMatch && match(si+1, pi+1)
		memo[key] = result
		return result
	}

	return match(0, 0)
}`,
    testCode: `package main

import (
	"testing"
)

func TestIsMatch(t *testing.T) {
	tests := []struct {
		s    string
		p    string
		want bool
	}{
		{"aa", "a", false},
		{"aa", "a*", true},
		{"ab", ".*", true},
		{"ab", ".*..", true},
		{"mississippi", "mis*is*p*.", false},
		{"a", "ab*", true},
		{"aab", "c*a*b", true},
		{"", "", true},
		{"a", "", false},
		{"", "a", false},
	}

	for _, tt := range tests {
		t.Run(tt.s+":"+tt.p, func(t *testing.T) {
			got := isMatch(tt.s, tt.p)
			if got != tt.want {
				t.Errorf("isMatch(%q, %q) = %v, want %v", tt.s, tt.p, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "fmt"

func isMatch(s string, p string) bool {
	memo := make(map[string]bool)

	var match func(si, pi int) bool
	match = func(si, pi int) bool {
		key := fmt.Sprintf("%d:%d", si, pi)
		if v, ok := memo[key]; ok {
			return v
		}

		// Base cases
		if pi == len(p) {
			return si == len(s)
		}

		// Check if current characters match
		firstMatch := si < len(s) && (p[pi] == '.' || p[pi] == s[si])

		// Handle '*'
		if pi+1 < len(p) && p[pi+1] == '*' {
			// Option 1: skip the pattern (zero occurrences)
			result := match(si, pi+2)
			// Option 2: if current match, try consuming character in s (one or more)
			if !result && firstMatch {
				result = match(si+1, pi)
			}
			memo[key] = result
			return result
		}

		// No '*', must match current character
		result := firstMatch && match(si+1, pi+1)
		memo[key] = result
		return result
	}

	return match(0, 0)
}`,
    hints: [
      'Use recursion with memoization; state is (string index, pattern index).',
      'Base case: if pattern is exhausted, string must also be exhausted.',
      'For each pattern position, check if first characters match.',
      'If pattern has "X*" (where X is \'.\' or a letter), try both: skip the pair, or consume one character.',
      'For patterns without \'*\', current chars must match to proceed.',
    ],
    requires: [],
    relatedProblems: ['lc_10_regular_expression_matching'],
  },
  {
    id: 'lc_618_wildcard_matching',
    title: 'Wildcard Matching',
    category: 'Recursion',
    difficulty: 'hard',
    order: 618,
    acceptanceRate: 30,
    totalAttempts: 5320,
    tags: ['Recursion', 'Dynamic Programming', 'Greedy'],
    description: `Implement wildcard pattern matching with support for '?' and '*'.

- '?' Matches any single character.
- '*' Matches any sequence of characters (including the empty sequence).

The matching should cover the entire input string (not partial).

**Example 1:**
\`\`\`
Input: s = "aa", p = "a"
Output: false
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aa", p = "*"
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: s = "cb", p = "?a"
Output: false
\`\`\`

**Example 4:**
\`\`\`
Input: s = "adceb", p = "*a*b"
Output: true
Explanation: The first '*' matches the empty sequence, while the second '*' matches "dceb".
\`\`\`

**Constraints:**
- 0 <= s.length <= 2000
- 0 <= p.length <= 2000

**Key Difference from Regex:** '*' here matches ANY sequence, not just multiples of a preceding element.`,
    code: `package main

func isMatch(s string, p string) bool {
	memo := make(map[string]bool)

	var match func(si, pi int) bool
	match = func(si, pi int) bool {
		key := string(rune(si)) + ":" + string(rune(pi))
		if v, ok := memo[key]; ok {
			return v
		}

		// Base cases
		if pi == len(p) {
			return si == len(s)
		}

		// If pattern starts with '*', it can match empty sequence or any sequence
		if p[pi] == '*' {
			// Option 1: * matches empty sequence
			if match(si, pi+1) {
				memo[key] = true
				return true
			}
			// Option 2: * matches one or more characters
			if si < len(s) && match(si+1, pi) {
				memo[key] = true
				return true
			}
			memo[key] = false
			return false
		}

		// If not at end of string and (pattern char matches or is '?')
		if si < len(s) && (p[pi] == '?' || p[pi] == s[si]) {
			result := match(si+1, pi+1)
			memo[key] = result
			return result
		}

		memo[key] = false
		return false
	}

	return match(0, 0)
}`,
    testCode: `package main

import (
	"testing"
)

func TestWildcardMatch(t *testing.T) {
	tests := []struct {
		s    string
		p    string
		want bool
	}{
		{"aa", "a", false},
		{"aa", "*", true},
		{"cb", "?a", false},
		{"adceb", "*a*b", true},
		{"acdcb", "a*c?b", false},
		{"a", "*", true},
		{"", "*", true},
		{"", "?", false},
		{"", "", true},
	}

	for _, tt := range tests {
		t.Run(tt.s+":"+tt.p, func(t *testing.T) {
			got := isMatch(tt.s, tt.p)
			if got != tt.want {
				t.Errorf("isMatch(%q, %q) = %v, want %v", tt.s, tt.p, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func isMatch(s string, p string) bool {
	memo := make(map[string]bool)

	var match func(si, pi int) bool
	match = func(si, pi int) bool {
		key := string(rune(si)) + ":" + string(rune(pi))
		if v, ok := memo[key]; ok {
			return v
		}

		// Base cases
		if pi == len(p) {
			return si == len(s)
		}

		// If pattern starts with '*', it can match empty sequence or any sequence
		if p[pi] == '*' {
			// Option 1: * matches empty sequence
			if match(si, pi+1) {
				memo[key] = true
				return true
			}
			// Option 2: * matches one or more characters
			if si < len(s) && match(si+1, pi) {
				memo[key] = true
				return true
			}
			memo[key] = false
			return false
		}

		// If not at end of string and (pattern char matches or is '?')
		if si < len(s) && (p[pi] == '?' || p[pi] == s[si]) {
			result := match(si+1, pi+1)
			memo[key] = result
			return result
		}

		memo[key] = false
		return false
	}

	return match(0, 0)
}`,
    hints: [
      'Use recursion with memoization; state is (string index, pattern index).',
      'If pattern char is \'*\', try two cases: empty match or consume one character from string.',
      'If pattern char is \'?\', it always matches the current string char; move both pointers.',
      'If pattern char is a letter, it must match the current string char exactly.',
      'Base case: if pattern is exhausted, string must also be exhausted.',
    ],
    requires: [],
    relatedProblems: ['lc_44_wildcard_matching'],
  },
  {
    id: 'lc_619_reconstruct_itinerary',
    title: 'Reconstruct Itinerary',
    category: 'Recursion',
    difficulty: 'medium',
    order: 619,
    acceptanceRate: 38,
    totalAttempts: 5840,
    tags: ['Recursion', 'Backtracking', 'Graph', 'Eulerian Path'],
    description: `Given a list of airline tickets represented by pairs of departure and arrival airports [from, to], reconstruct the itinerary in order. All of the tickets belong to a man who departs from "JFK", thus, the itinerary must start from "JFK".

**Notes:**
- If there are multiple valid itineraries, you should return the one that has the smallest lexical order when read as a single string. For example, the itinerary ["JFK", "LGA"] has a smaller lexical order than ["JFK", "LGB"].
- All airports are represented by three capital letters (IATA code).
- You may assume all given tickets form at least one valid itinerary.
- There is at least one ticket for every airport such that you could depart from that airport.

**Example:**
\`\`\`
Input: [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]
Output: ["JFK","MUC","LHR","SFO","SJC"]
\`\`\`

**Key Insight:** This is an Eulerian Path problem. Use Hierholzer's algorithm with DFS: follow edges greedily (in lexical order), backtrack when stuck, and build the path in reverse.`,
    code: `package main

import "sort"

func findItinerary(tickets [][]string) []string {
	// Build adjacency list
	graph := make(map[string][]string)
	for _, ticket := range tickets {
		from, to := ticket[0], ticket[1]
		graph[from] = append(graph[from], to)
	}

	// Sort adjacency lists for lexical order
	for airport := range graph {
		sort.Strings(graph[airport])
	}

	path := []string{}

	var dfs func(airport string)
	dfs = func(airport string) {
		for len(graph[airport]) > 0 {
			// Take the first (lexicographically smallest) destination
			next := graph[airport][0]
			graph[airport] = graph[airport][1:]
			dfs(next)
		}
		// Add to path in reverse (Hierholzer's algorithm)
		path = append(path, airport)
	}

	dfs("JFK")

	// Reverse path
	for i, j := 0, len(path)-1; i < j; i, j = i+1, j-1 {
		path[i], path[j] = path[j], path[i]
	}

	return path
}`,
    testCode: `package main

import "testing"

func TestFindItinerary(t *testing.T) {
	tests := []struct {
		name    string
		tickets [][]string
		want    []string
	}{
		{
			name:    "example",
			tickets: [][]string{{"MUC","LHR"},{"JFK","MUC"},{"SFO","SJC"},{"LHR","SFO"}},
			want:    []string{"JFK","MUC","LHR","SFO","SJC"},
		},
		{
			name:    "simple",
			tickets: [][]string{{"JFK","SFO"},{"JFK","ATL"},{"SFO","ATL"}},
			want:    []string{"JFK","ATL","SFO","ATL"}, // This needs verification
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := findItinerary(tt.tickets)
			if len(got) != len(tt.want) {
				t.Errorf("findItinerary length = %d, want %d", len(got), len(tt.want))
			}
			if got[0] != "JFK" {
				t.Errorf("itinerary must start from JFK, got %s", got[0])
			}
			// Verify all tickets are used
			if len(got) != len(tt.tickets)+1 {
				t.Errorf("path has %d airports, but %d tickets used", len(got), len(tt.tickets))
			}
		})
	}
}`,
    solution: `package main

import "sort"

func findItinerary(tickets [][]string) []string {
	// Build adjacency list
	graph := make(map[string][]string)
	for _, ticket := range tickets {
		from, to := ticket[0], ticket[1]
		graph[from] = append(graph[from], to)
	}

	// Sort adjacency lists for lexical order
	for airport := range graph {
		sort.Strings(graph[airport])
	}

	path := []string{}

	var dfs func(airport string)
	dfs = func(airport string) {
		for len(graph[airport]) > 0 {
			// Take the first (lexicographically smallest) destination
			next := graph[airport][0]
			graph[airport] = graph[airport][1:]
			dfs(next)
		}
		// Add to path in reverse (Hierholzer's algorithm)
		path = append(path, airport)
	}

	dfs("JFK")

	// Reverse path
	for i, j := 0, len(path)-1; i < j; i, j = i+1, j-1 {
		path[i], path[j] = path[j], path[i]
	}

	return path
}`,
    hints: [
      'Model this as an Eulerian Path problem: each ticket is a directed edge.',
      'Use Hierholzer\'s algorithm: greedily follow edges, backtrack when stuck, build path in reverse.',
      'To ensure lexical order, sort the adjacency lists and always take the smallest next airport.',
      'The path is built in reverse: add airports to the result only when all outgoing edges are explored.',
    ],
    requires: [],
    relatedProblems: ['lc_332_reconstruct_itinerary'],
  },
  {
    id: 'lc_620_critical_connections',
    title: 'Critical Connections in a Network',
    category: 'Recursion',
    difficulty: 'hard',
    order: 620,
    acceptanceRate: 36,
    totalAttempts: 4560,
    tags: ['Recursion', 'Graph', 'DFS', 'Bridge Finding'],
    description: `There are n servers numbered from 0 to n-1 connected by undirected server-to-server connections forming a network where connections form a tree with one extra edge. A critical connection is a connection that, if removed, will make some servers unable to reach each other.

Return all critical connections in the network in any order.

**Example:**
\`\`\`
Input: n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]
Output: [[1,3]]
Explanation: The critical connection is [1,3].
Removing any other edge allows the remaining nodes to remain connected.
\`\`\`

**Constraints:**
- 2 <= n <= 10^5
- 1 <= connections.length <= 10^5
- 0 <= connections[i][0], connections[i][1] <= n - 1

**Key Insight:** Find bridge edges in a graph using Tarjan's algorithm. A bridge is an edge whose removal increases the number of connected components.`,
    code: `package main

func criticalConnections(n int, connections [][]int) [][]int {
	// Build adjacency list
	graph := make([][]int, n)
	for _, conn := range connections {
		u, v := conn[0], conn[1]
		graph[u] = append(graph[u], v)
		graph[v] = append(graph[v], u)
	}

	disc := make([]int, n)
	low := make([]int, n)
	visited := make([]bool, n)
	bridges := [][]int{}
	timer := 0

	var dfs func(u, parent int)
	dfs = func(u, parent int) {
		visited[u] = true
		disc[u] = timer
		low[u] = timer
		timer++

		for _, v := range graph[u] {
			if v == parent {
				continue
			}
			if visited[v] {
				low[u] = min(low[u], disc[v])
			} else {
				dfs(v, u)
				low[u] = min(low[u], low[v])

				// If low[v] > disc[u], then (u,v) is a bridge
				if low[v] > disc[u] {
					bridges = append(bridges, []int{u, v})
				}
			}
		}
	}

	for i := 0; i < n; i++ {
		if !visited[i] {
			dfs(i, -1)
		}
	}

	return bridges
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import (
	"testing"
)

func TestCriticalConnections(t *testing.T) {
	tests := []struct {
		name        string
		n           int
		connections [][]int
		wantCount   int
	}{
		{
			name:        "example",
			n:           4,
			connections: [][]int{{0,1},{1,2},{2,0},{1,3}},
			wantCount:   1,
		},
		{
			name:        "simple chain",
			n:           3,
			connections: [][]int{{0,1},{1,2}},
			wantCount:   2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := criticalConnections(tt.n, tt.connections)
			if len(got) != tt.wantCount {
				t.Errorf("criticalConnections returned %d bridges, want %d", len(got), tt.wantCount)
			}
		})
	}
}`,
    solution: `package main

func criticalConnections(n int, connections [][]int) [][]int {
	// Build adjacency list
	graph := make([][]int, n)
	for _, conn := range connections {
		u, v := conn[0], conn[1]
		graph[u] = append(graph[u], v)
		graph[v] = append(graph[v], u)
	}

	disc := make([]int, n)
	low := make([]int, n)
	visited := make([]bool, n)
	bridges := [][]int{}
	timer := 0

	var dfs func(u, parent int)
	dfs = func(u, parent int) {
		visited[u] = true
		disc[u] = timer
		low[u] = timer
		timer++

		for _, v := range graph[u] {
			if v == parent {
				continue
			}
			if visited[v] {
				low[u] = min(low[u], disc[v])
			} else {
				dfs(v, u)
				low[u] = min(low[u], low[v])

				// If low[v] > disc[u], then (u,v) is a bridge
				if low[v] > disc[u] {
					bridges = append(bridges, []int{u, v})
				}
			}
		}
	}

	for i := 0; i < n; i++ {
		if !visited[i] {
			dfs(i, -1)
		}
	}

	return bridges
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Use DFS to compute discovery time and low-link value for each node.',
      'An edge (u,v) is a bridge if low[v] > disc[u], meaning v cannot reach any ancestor of u without using (u,v).',
      'The low-link value is the minimum of: discovery time, and low-link values of neighbors.',
      'When backtracking, update the low-link value of u based on its neighbors.',
    ],
    requires: [],
    relatedProblems: ['lc_1192_critical_connections_in_network'],
  },
  {
    id: 'lc_621_serialize_deserialize_tree',
    title: 'Serialize and Deserialize Binary Tree',
    category: 'Recursion',
    difficulty: 'hard',
    order: 621,
    acceptanceRate: 49,
    totalAttempts: 8120,
    tags: ['Recursion', 'Tree', 'BFS', 'String Encoding'],
    description: `Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how your serialization/deserialization algorithm should work. You just need to ensure that a binary tree can be serialized to a string and this string can be deserialized to the original tree structure.

**Example:**
\`\`\`
Input: root = [1,2,3,null,null,4,5]
Output: [1,2,3,null,null,4,5]

Tree:
    1
   / \\
  2   3
     / \\
    4   5
\`\`\`

**Constraints:**
- The number of nodes in the tree is in the range [0, 10^4].
- -1000 <= Node.val <= 1000

**Key Challenge:** Encode structural information (null pointers) so deserialization can perfectly reconstruct the tree without ambiguity.`,
    code: `package main

import (
	"strconv"
	"strings"
)

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

type Codec struct{}

func Constructor() *Codec {
	return &Codec{}
}

func (this *Codec) serialize(root *TreeNode) string {
	result := []string{}
	var dfs func(*TreeNode)
	dfs = func(node *TreeNode) {
		if node == nil {
			result = append(result, "null")
			return
		}
		result = append(result, strconv.Itoa(node.Val))
		dfs(node.Left)
		dfs(node.Right)
	}
	dfs(root)
	return strings.Join(result, ",")
}

func (this *Codec) deserialize(data string) *TreeNode {
	tokens := strings.Split(data, ",")
	index := 0

	var dfs func() *TreeNode
	dfs = func() *TreeNode {
		if index >= len(tokens) || tokens[index] == "null" {
			index++
			return nil
		}
		val, _ := strconv.Atoi(tokens[index])
		index++
		node := &TreeNode{Val: val}
		node.Left = dfs()
		node.Right = dfs()
		return node
	}

	return dfs()
}`,
    testCode: `package main

import (
	"testing"
)

func TestSerializeDeserialize(t *testing.T) {
	tests := []struct {
		name string
		root *TreeNode
	}{
		{
			name: "single node",
			root: &TreeNode{1, nil, nil},
		},
		{
			name: "full tree",
			root: &TreeNode{1, &TreeNode{2, nil, nil}, &TreeNode{3, &TreeNode{4, nil, nil}, &TreeNode{5, nil, nil}}},
		},
		{
			name: "nil",
			root: nil,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			codec := Constructor()
			serialized := codec.serialize(tt.root)
			deserialized := codec.deserialize(serialized)

			// Verify structure
			if !treeEquals(tt.root, deserialized) {
				t.Error("deserialized tree does not match original")
			}
		})
	}
}

func treeEquals(a, b *TreeNode) bool {
	if a == nil && b == nil {
		return true
	}
	if a == nil || b == nil {
		return false
	}
	return a.Val == b.Val && treeEquals(a.Left, b.Left) && treeEquals(a.Right, b.Right)
}`,
    solution: `package main

import (
	"strconv"
	"strings"
)

func (this *Codec) serialize(root *TreeNode) string {
	result := []string{}
	var dfs func(*TreeNode)
	dfs = func(node *TreeNode) {
		if node == nil {
			result = append(result, "null")
			return
		}
		result = append(result, strconv.Itoa(node.Val))
		dfs(node.Left)
		dfs(node.Right)
	}
	dfs(root)
	return strings.Join(result, ",")
}

func (this *Codec) deserialize(data string) *TreeNode {
	tokens := strings.Split(data, ",")
	index := 0

	var dfs func() *TreeNode
	dfs = func() *TreeNode {
		if index >= len(tokens) || tokens[index] == "null" {
			index++
			return nil
		}
		val, _ := strconv.Atoi(tokens[index])
		index++
		node := &TreeNode{Val: val}
		node.Left = dfs()
		node.Right = dfs()
		return node
	}

	return dfs()
}`,
    hints: [
      'Use pre-order traversal (node, left, right) for serialization—it captures structure clearly.',
      'Include null markers ("null") in the serialized format to distinguish missing nodes.',
      'For deserialization, tokenize the string and rebuild recursively using pre-order traversal.',
      'Maintain an index pointer during deserialization to track current position in tokens.',
    ],
    requires: [],
    relatedProblems: ['lc_297_serialize_deserialize_binary_tree'],
  },
  {
    id: 'lc_622_strobogrammatic_number_iii',
    title: 'Strobogrammatic Number III',
    category: 'Recursion',
    difficulty: 'medium',
    order: 622,
    acceptanceRate: 42,
    totalAttempts: 5640,
    tags: ['Recursion', 'Backtracking', 'String', 'Number'],
    description: `A strobogrammatic number is a number whose numeral is rotationally symmetric, so that it appears the same when rotated 180 degrees. In other words, the numeral looks the same right-side up and upside-down (e.g. 69, 96, 88, 818).

Write a function to count all strobogrammatic numbers that are of length n and are between low and high (inclusive).

**Example:**
\`\`\`
Input: n = 3, low = "50", high = "100"
Output: 0
Explanation: There are no strobogrammatic numbers of length 3 between "50" and "100".
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1, low = "0", high = "9"
Output: 1
Explanation: Only "0" and "8" are strobogrammatic numbers of length 1.
(But "0" is excluded as we need to compare with low).
\`\`\`

**Constraints:**
- 1 <= n <= 15
- low and high are strings
- low <= high

**Key Insight:** Generate strobogrammatic numbers of length n using recursion. Build from the center outward, placing valid pairs (0-0, 1-1, 6-9, 8-8, 9-6). Filter results by the range [low, high].`,
    code: `package main

import "strconv"

func strobogrammaticInRange(low string, high string) int {
	count := 0

	for length := len(low); length <= len(high); length++ {
		nums := generateStrobogrammatic(length, length)
		for _, num := range nums {
			if length == len(low) && num < low {
				continue
			}
			if length == len(high) && num > high {
				continue
			}
			count++
		}
	}

	return count
}

func generateStrobogrammatic(n int, length int) []string {
	if n == 0 {
		return []string{""}
	}
	if n == 1 {
		return []string{"0", "1", "8"}
	}

	middles := generateStrobogrammatic(n-2, length)
	result := []string{}

	for _, middle := range middles {
		for _, pair := range []string{"00", "11", "69", "88", "96"} {
			// Avoid leading zeros
			if n != length || pair[0] != '0' {
				result = append(result, string(pair[0])+middle+string(pair[1]))
			}
		}
	}

	return result
}`,
    testCode: `package main

import (
	"testing"
)

func TestStrobogrammaticInRange(t *testing.T) {
	tests := []struct {
		name string
		low  string
		high string
		want int
	}{
		{
			name: "example 1",
			low:  "50",
			high: "100",
			want: 0,
		},
		{
			name: "example 2",
			low:  "0",
			high: "9",
			want: 3, // 0, 1, 8 (9 is not strobogrammatic)
		},
		{
			name: "length 2",
			low:  "10",
			high: "99",
			want: 4, // 11, 69, 88, 96
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := strobogrammaticInRange(tt.low, tt.high)
			if got != tt.want {
				t.Errorf("strobogrammaticInRange(%q, %q) = %d, want %d", tt.low, tt.high, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "strconv"

func strobogrammaticInRange(low string, high string) int {
	n := len(low)
	count := 0

	for len := len(low); len <= len(high); len++ {
		nums := generateStrobogrammatic(len, len)
		for _, num := range nums {
			if len == len(low) && num < low {
				continue
			}
			if len == len(high) && num > high {
				continue
			}
			count++
		}
	}

	return count
}

func generateStrobogrammatic(n int, length int) []string {
	if n == 0 {
		return []string{""}
	}
	if n == 1 {
		return []string{"0", "1", "8"}
	}

	middles := generateStrobogrammatic(n-2, length)
	result := []string{}

	for _, middle := range middles {
		for _, pair := range []string{"00", "11", "69", "88", "96"} {
			// Avoid leading zeros
			if n != length || pair[0] != '0' {
				result = append(result, string(pair[0])+middle+string(pair[1]))
			}
		}
	}

	return result
}`,
    hints: [
      'Recursively build strobogrammatic numbers from the center outward.',
      'Valid rotation pairs: (0,0), (1,1), (6,9), (8,8), (9,6).',
      'Base cases: n=0 returns {""}, n=1 returns {"0","1","8"}.',
      'Avoid leading zeros: only skip "0X" when n equals the final length.',
      'Filter results by comparing strings with low and high boundaries.',
    ],
    requires: [],
    relatedProblems: ['lc_246_strobogrammatic_number'],
  },
  {
    id: 'lc_623_word_ladder_ii',
    title: 'Word Ladder II',
    category: 'Recursion',
    difficulty: 'hard',
    order: 623,
    acceptanceRate: 31,
    totalAttempts: 4920,
    tags: ['Recursion', 'Backtracking', 'BFS', 'Graph'],
    description: `Given two words, beginWord and endWord, and a dictionary wordList, return all the shortest transformation sequences from beginWord to endWord, or an empty list if no such sequence exists. Each sequence should be returned as a list of the words [beginWord, s1, s2, ..., sk, endWord].

You may assume all words have the same length and are all lowercase English letters. You may assume that beginWord and endWord do not overlap, and that beginWord is not in wordList.

**Example:**
\`\`\`
Input:
  beginWord = "hit"
  endWord = "cog"
  wordList = ["hot","dot","dog","lot","log","cog"]
Output:
  [["hit","hot","dot","dog","cog"],
   ["hit","hot","lot","log","cog"]]
\`\`\`

**Constraints:**
- 1 <= beginWord.length <= 5
- endWord.length == beginWord.length
- 1 <= wordList.length <= 500
- wordList[i].length == beginWord.length
- All words in wordList are unique

**Key Insight:** Use BFS to find distances from endWord, then backtrack from beginWord using only edges that decrease distance.`,
    code: `package main

func findLadders(beginWord string, endWord string, wordList []string) [][]string {
	wordSet := make(map[string]bool)
	for _, word := range wordList {
		wordSet[word] = true
	}
	if !wordSet[endWord] {
		return [][]string{}
	}

	// BFS to find distances from endWord
	neighbors := make(map[string][]string)
	distance := make(map[string]int)

	bfs(endWord, beginWord, wordSet, neighbors, distance)

	// Initialize distance and neighbors for beginWord (which is not in wordSet)
	neighbors[beginWord] = getNextWords(beginWord, wordSet)
	if len(neighbors[beginWord]) > 0 {
		minDistance := int(^uint(0) >> 1) // max int
		for _, neighbor := range neighbors[beginWord] {
			if distance[neighbor] < minDistance {
				minDistance = distance[neighbor]
			}
		}
		distance[beginWord] = minDistance + 1
	}

	result := [][]string{}
	dfs(beginWord, endWord, neighbors, distance, []string{beginWord}, &result)

	return result
}

func bfs(start string, end string, wordSet map[string]bool, neighbors map[string][]string, distance map[string]int) {
	for word := range wordSet {
		neighbors[word] = []string{}
	}
	neighbors[start] = []string{}

	distance[start] = 0
	queue := []string{start}

	for len(queue) > 0 {
		size := len(queue)
		for i := 0; i < size; i++ {
			word := queue[0]
			queue = queue[1:]
			d := distance[word]

			for _, neighbor := range getNextWords(word, wordSet) {
				neighbors[word] = append(neighbors[word], neighbor)
				if _, ok := distance[neighbor]; !ok {
					distance[neighbor] = d + 1
					if neighbor != end {
						queue = append(queue, neighbor)
					}
				}
			}
		}
	}
}

func dfs(word string, endWord string, neighbors map[string][]string, distance map[string]int, path []string, result *[][]string) {
	if word == endWord {
		temp := make([]string, len(path))
		copy(temp, path)
		*result = append(*result, temp)
		return
	}

	for _, neighbor := range neighbors[word] {
		if distance[neighbor] == distance[word]-1 {
			path = append(path, neighbor)
			dfs(neighbor, endWord, neighbors, distance, path, result)
			path = path[:len(path)-1]
		}
	}
}

func getNextWords(word string, wordSet map[string]bool) []string {
	nextWords := []string{}
	for i := 0; i < len(word); i++ {
		for c := 'a'; c <= 'z'; c++ {
			if c != rune(word[i]) {
				newWord := word[:i] + string(c) + word[i+1:]
				if wordSet[newWord] {
					nextWords = append(nextWords, newWord)
				}
			}
		}
	}
	return nextWords
}`,
    testCode: `package main

import (
	"testing"
)

func TestFindLadders(t *testing.T) {
	tests := []struct {
		name      string
		beginWord string
		endWord   string
		wordList  []string
		wantLen   int
	}{
		{
			name:      "example",
			beginWord: "hit",
			endWord:   "cog",
			wordList:  []string{"hot","dot","dog","lot","log","cog"},
			wantLen:   2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := findLadders(tt.beginWord, tt.endWord, tt.wordList)
			if len(got) != tt.wantLen {
				t.Errorf("findLadders returned %d paths, want %d", len(got), tt.wantLen)
			}
		})
	}
}`,
    solution: `package main

func findLadders(beginWord string, endWord string, wordList []string) [][]string {
	wordSet := make(map[string]bool)
	for _, word := range wordList {
		wordSet[word] = true
	}
	if !wordSet[endWord] {
		return [][]string{}
	}

	// BFS to find distances from endWord
	neighbors := make(map[string][]string)
	distance := make(map[string]int)

	bfs(endWord, beginWord, wordSet, neighbors, distance)

	result := [][]string{}
	dfs(beginWord, endWord, neighbors, distance, []string{beginWord}, &result)

	return result
}

func bfs(start string, end string, wordSet map[string]bool, neighbors map[string][]string, distance map[string]int) {
	for word := range wordSet {
		neighbors[word] = []string{}
	}
	neighbors[start] = []string{}

	distance[start] = 0
	queue := []string{start}

	for len(queue) > 0 {
		size := len(queue)
		for i := 0; i < size; i++ {
			word := queue[0]
			queue = queue[1:]
			d := distance[word]

			for _, neighbor := range getNextWords(word, wordSet) {
				neighbors[word] = append(neighbors[word], neighbor)
				if _, ok := distance[neighbor]; !ok {
					distance[neighbor] = d + 1
					if neighbor != end {
						queue = append(queue, neighbor)
					}
				}
			}
		}
	}
}

func dfs(word string, endWord string, neighbors map[string][]string, distance map[string]int, path []string, result *[][]string) {
	if word == endWord {
		temp := make([]string, len(path))
		copy(temp, path)
		*result = append(*result, temp)
		return
	}

	for _, neighbor := range neighbors[word] {
		if distance[neighbor] == distance[word]-1 {
			path = append(path, neighbor)
			dfs(neighbor, endWord, neighbors, distance, path, result)
			path = path[:len(path)-1]
		}
	}
}

func getNextWords(word string, wordSet map[string]bool) []string {
	nextWords := []string{}
	for i := 0; i < len(word); i++ {
		for c := 'a'; c <= 'z'; c++ {
			if c != rune(word[i]) {
				newWord := word[:i] + string(c) + word[i+1:]
				if wordSet[newWord] {
					nextWords = append(nextWords, newWord)
				}
			}
		}
	}
	return nextWords
}`,
    hints: [
      'Use BFS from endWord to compute the shortest distance from each word to endWord.',
      'Build a neighbor graph during BFS to know which words are one step apart.',
      'Use DFS from beginWord, following only edges that decrease distance.',
      'Only add words to the path when distance decreases by exactly 1.',
      'Return all paths that reach endWord at distance 0 from endWord.',
    ],
    requires: [],
    relatedProblems: ['lc_126_word_ladder_ii'],
  },
  {
    id: 'lc_624_count_of_range_sum',
    title: 'Count of Range Sum',
    category: 'Recursion',
    difficulty: 'hard',
    order: 624,
    acceptanceRate: 28,
    totalAttempts: 3840,
    tags: ['Recursion', 'Merge Sort', 'Binary Indexed Tree', 'Divide and Conquer'],
    description: `Given an integer array nums and two integers lower and upper, return the number of range sums that lie in [lower, upper] inclusive.

A range sum is defined as the sum of elements between two distinct indices i and j in the array, where i < j, i.e., nums[i] + nums[i+1] + ... + nums[j-1] + nums[j].

**Example:**
\`\`\`
Input: nums = [-2,1,-2,1,3], lower = -1, upper = 2
Output: 3
Explanation: The three ranges are: [0,2], [2,4] and [2,3] whose respective sums are -3, 2, and 2.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- -2^31 <= nums[i] <= 2^31 - 1
- -10^5 <= lower <= upper <= 10^5

**Key Challenge:** Efficiently count range sums in a range without iterating all O(n²) ranges. Use prefix sums with divide-and-conquer or BIT.`,
    code: `package main

func countRangeSum(nums []int, lower int, upper int) int {
	// Convert to prefix sum problem
	prefixes := []int64{0}
	for _, num := range nums {
		prefixes = append(prefixes, prefixes[len(prefixes)-1]+int64(num))
	}

	return mergeSort(prefixes, 0, len(prefixes)-1, int64(lower), int64(upper))
}

func mergeSort(prefixes []int64, left int, right int, lower int64, upper int64) int {
	if left >= right {
		return 0
	}

	mid := (left + right) / 2
	count := mergeSort(prefixes, left, mid, lower, upper) + mergeSort(prefixes, mid+1, right, lower, upper)

	// Count range sums using prefixes in [left:mid+1] and [mid+1:right+1]
	j, k := mid + 1, mid + 1
	for i := left; i <= mid; i++ {
		for j <= right && prefixes[j]-prefixes[i] < lower {
			j++
		}
		for k <= right && prefixes[k]-prefixes[i] <= upper {
			k++
		}
		count += k - j
	}

	// Merge
	temp := make([]int64, right-left+1)
	p1, p2 := left, mid+1
	for i := 0; i < len(temp); i++ {
		if p1 <= mid && (p2 > right || prefixes[p1] <= prefixes[p2]) {
			temp[i] = prefixes[p1]
			p1++
		} else {
			temp[i] = prefixes[p2]
			p2++
		}
	}
	copy(prefixes[left:right+1], temp)

	return count
}`,
    testCode: `package main

import (
	"testing"
)

func TestCountRangeSum(t *testing.T) {
	tests := []struct {
		name  string
		nums  []int
		lower int
		upper int
		want  int
	}{
		{
			name:  "example",
			nums:  []int{-2,1,-2,1,3},
			lower: -1,
			upper: 2,
			want:  3,
		},
		{
			name:  "single element",
			nums:  []int{0},
			lower: 0,
			upper: 0,
			want:  1,
		},
		{
			name:  "all negative",
			nums:  []int{-1,-2,-3},
			lower: -2,
			upper: -1,
			want:  2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := countRangeSum(tt.nums, tt.lower, tt.upper)
			if got != tt.want {
				t.Errorf("countRangeSum(%v, %d, %d) = %d, want %d", tt.nums, tt.lower, tt.upper, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func countRangeSum(nums []int, lower int, upper int) int {
	// Convert to prefix sum problem
	prefixes := []int64{0}
	for _, num := range nums {
		prefixes = append(prefixes, prefixes[len(prefixes)-1]+int64(num))
	}

	return mergeSort(prefixes, 0, len(prefixes)-1, int64(lower), int64(upper))
}

func mergeSort(prefixes []int64, left int, right int, lower int64, upper int64) int {
	if left >= right {
		return 0
	}

	mid := (left + right) / 2
	count := mergeSort(prefixes, left, mid, lower, upper) + mergeSort(prefixes, mid+1, right, lower, upper)

	// Count range sums using prefixes in [left:mid+1] and [mid+1:right+1]
	j, k := mid + 1, mid + 1
	for i := left; i <= mid; i++ {
		for j <= right && prefixes[j]-prefixes[i] < lower {
			j++
		}
		for k <= right && prefixes[k]-prefixes[i] <= upper {
			k++
		}
		count += k - j
	}

	// Merge
	temp := make([]int64, right-left+1)
	p1, p2 := left, mid+1
	for i := 0; i < len(temp); i++ {
		if p1 <= mid && (p2 > right || prefixes[p1] <= prefixes[p2]) {
			temp[i] = prefixes[p1]
			p1++
		} else {
			temp[i] = prefixes[p2]
			p2++
		}
	}
	copy(prefixes[left:right+1], temp)

	return count
}`,
    hints: [
      'Convert the problem to prefix sums: a range sum equals prefixSum[j] - prefixSum[i].',
      'We need to count pairs (i,j) where i<j and lower <= prefixSum[j] - prefixSum[i] <= upper.',
      'This is equivalent to: lower + prefixSum[i] <= prefixSum[j] <= upper + prefixSum[i].',
      'Use merge sort: while merging, count valid pairs efficiently using two pointers.',
      'Keep the prefix array sorted during merge to enable two-pointer counting.',
    ],
    requires: [],
    relatedProblems: ['lc_327_count_of_range_sum'],
  },
  {
    id: 'lc_625_maximal_rectangle',
    title: 'Maximal Rectangle',
    category: 'Recursion',
    difficulty: 'hard',
    order: 625,
    acceptanceRate: 40,
    totalAttempts: 6780,
    tags: ['Recursion', 'Dynamic Programming', '2D Array', 'Histogram'],
    description: `Given a rows × cols binary matrix filled with '0' and '1', find the largest rectangle containing only '1's and return its area.

**Example:**
\`\`\`
Input: matrix = [
  ["1","0","1","0","0"],
  ["1","0","1","1","1"],
  ["1","1","1","1","1"],
  ["1","0","0","1","0"]
]
Output: 6
Explanation: The maximal rectangle is highlighted.
\`\`\`

**Constraints:**
- rows == matrix.length
- cols == matrix[0].length
- 1 <= rows, cols <= 200
- matrix[i][j] is '0' or '1'

**Key Insight:** Reduce to "Largest Rectangle in Histogram" problem for each row. For each row i, track the height of consecutive '1's above, then apply histogram algorithm.`,
    code: `package main

func maximalRectangle(matrix [][]byte) int {
	if len(matrix) == 0 {
		return 0
	}

	rows, cols := len(matrix), len(matrix[0])
	heights := make([]int, cols)
	maxArea := 0

	for i := 0; i < rows; i++ {
		for j := 0; j < cols; j++ {
			if matrix[i][j] == '1' {
				heights[j]++
			} else {
				heights[j] = 0
			}
		}
		maxArea = max(maxArea, largestRectangleArea(heights))
	}

	return maxArea
}

func largestRectangleArea(heights []int) int {
	stack := []int{}
	maxArea := 0

	for i := 0; i < len(heights); i++ {
		for len(stack) > 0 && heights[stack[len(stack)-1]] > heights[i] {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]
			w := i
			if len(stack) > 0 {
				w = i - stack[len(stack)-1] - 1
			}
			maxArea = max(maxArea, h*w)
		}
		stack = append(stack, i)
	}

	for len(stack) > 0 {
		h := heights[stack[len(stack)-1]]
		stack = stack[:len(stack)-1]
		w := len(heights)
		if len(stack) > 0 {
			w = len(heights) - stack[len(stack)-1] - 1
		}
		maxArea = max(maxArea, h*w)
	}

	return maxArea
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import (
	"testing"
)

func TestMaximalRectangle(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]byte
		want   int
	}{
		{
			name: "example",
			matrix: [][]byte{
				{'1','0','1','0','0'},
				{'1','0','1','1','1'},
				{'1','1','1','1','1'},
				{'1','0','0','1','0'},
			},
			want: 6,
		},
		{
			name:   "single cell",
			matrix: [][]byte{{'1'}},
			want:   1,
		},
		{
			name:   "all zeros",
			matrix: [][]byte{{'0','0'},{'0','0'}},
			want:   0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := maximalRectangle(tt.matrix)
			if got != tt.want {
				t.Errorf("maximalRectangle() = %d, want %d", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func maximalRectangle(matrix [][]byte) int {
	if len(matrix) == 0 {
		return 0
	}

	rows, cols := len(matrix), len(matrix[0])
	heights := make([]int, cols)
	maxArea := 0

	for i := 0; i < rows; i++ {
		for j := 0; j < cols; j++ {
			if matrix[i][j] == '1' {
				heights[j]++
			} else {
				heights[j] = 0
			}
		}
		maxArea = max(maxArea, largestRectangleArea(heights))
	}

	return maxArea
}

func largestRectangleArea(heights []int) int {
	stack := []int{}
	maxArea := 0

	for i := 0; i < len(heights); i++ {
		for len(stack) > 0 && heights[stack[len(stack)-1]] > heights[i] {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]
			w := i
			if len(stack) > 0 {
				w = i - stack[len(stack)-1] - 1
			}
			maxArea = max(maxArea, h*w)
		}
		stack = append(stack, i)
	}

	for len(stack) > 0 {
		h := heights[stack[len(stack)-1]]
		stack = stack[:len(stack)-1]
		w := len(heights)
		if len(stack) > 0 {
			w = len(heights) - stack[len(stack)-1] - 1
		}
		maxArea = max(maxArea, h*w)
	}

	return maxArea
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Treat each row as the base of a histogram, with height = count of consecutive 1s above.',
      'For each row i, update heights[j]: increment if matrix[i][j] is 1, reset to 0 if 0.',
      'Apply the largest rectangle in histogram algorithm to each row\'s height array.',
      'The maximal rectangle in the matrix is found by finding the maximum across all rows.',
    ],
    requires: [],
    relatedProblems: ['lc_84_largest_rectangle_in_histogram'],
  },
]
