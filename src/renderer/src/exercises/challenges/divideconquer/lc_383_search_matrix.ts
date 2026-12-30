import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_383_search_matrix',
  title: 'Search a 2D Matrix',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'intermediate',
  order: 383,
  description: `Search for a target in a 2D matrix where:
- Integers in each row are sorted left to right
- Integers in each column are sorted top to bottom

**Why it matters:**
- Shows divide-and-conquer in 2D space
- Can be solved greedily (O(m + n)) or with binary search variants
- Real-world: geographic grids, data tables, spatial indexes

**Example:**
\`\`\`
Matrix:
  [1,   4,  7, 11]
  [2,   5,  8, 12]
  [3,   6,  9, 16]
  [10, 13, 14, 17]

Target: 5 → Found (row 1, col 1)
Target: 13 → Found (row 3, col 1)
Target: 15 → Not found
\`\`\`

**Two approaches:**
1. **Divide-and-Conquer (Binary Search):** O(log(m*n))
2. **Greedy (Start from corner):** O(m + n) - simpler!

**Your task:** Implement using divide-and-conquer binary search.`,
  code: `package main

// SearchMatrix searches for target in a 2D sorted matrix.
// Each row is sorted left to right, each column is sorted top to bottom.
// Returns true if found, false otherwise.
func SearchMatrix(matrix [][]int, target int) bool {
	// TODO: Handle empty matrix
	// TODO: Use binary search treating 2D as 1D flattened array
	// TODO: Convert 1D index to 2D coordinates (i, j)
	// TODO: Check if nums[i][j] == target
	return false
}

// helper: convert 1D index to 2D (row, col) in an m x n matrix
func index1DTo2D(idx, cols int) (int, int) {
	return idx / cols, idx % cols
}

// helper: convert 2D (row, col) to 1D index in an m x n matrix
func index2DTo1D(row, col, cols int) int {
	return row*cols + col
}
`,
  testCode: `package main

import "testing"

func TestSearchMatrix(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]int
		target int
		want   bool
	}{
		{
			"found",
			[][]int{
				{1, 4, 7, 11},
				{2, 5, 8, 12},
				{3, 6, 9, 16},
				{10, 13, 14, 17},
			},
			5,
			true,
		},
		{
			"found at edge",
			[][]int{
				{1, 4, 7, 11},
				{2, 5, 8, 12},
				{3, 6, 9, 16},
				{10, 13, 14, 17},
			},
			1,
			true,
		},
		{
			"found at other edge",
			[][]int{
				{1, 4, 7, 11},
				{2, 5, 8, 12},
				{3, 6, 9, 16},
				{10, 13, 14, 17},
			},
			17,
			true,
		},
		{
			"not found",
			[][]int{
				{1, 4, 7, 11},
				{2, 5, 8, 12},
				{3, 6, 9, 16},
				{10, 13, 14, 17},
			},
			15,
			false,
		},
		{
			"single element found",
			[][]int{{5}},
			5,
			true,
		},
		{
			"single element not found",
			[][]int{{5}},
			3,
			false,
		},
		{
			"single row",
			[][]int{{1, 2, 3, 4, 5}},
			3,
			true,
		},
		{
			"single column",
			[][]int{{1}, {2}, {3}, {4}, {5}},
			3,
			true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SearchMatrix(tt.matrix, tt.target)
			if got != tt.want {
				t.Errorf("got %v, want %v", got, tt.want)
			}
		})
	}
}

func TestSearchMatrixEmpty(t *testing.T) {
	got := SearchMatrix([][]int{}, 5)
	if got {
		t.Errorf("empty matrix should return false, got true")
	}
}

func TestSearchMatrixLarge(t *testing.T) {
	// Create a larger sorted matrix
	matrix := make([][]int, 10)
	for i := 0; i < 10; i++ {
		matrix[i] = make([]int, 10)
		for j := 0; j < 10; j++ {
			matrix[i][j] = i*10 + j
		}
	}

	tests := []struct {
		target int
		want   bool
	}{
		{0, true},
		{99, true},
		{45, true},
		{100, false},
		{-1, false},
	}

	for _, tt := range tests {
		got := SearchMatrix(matrix, tt.target)
		if got != tt.want {
			t.Errorf("target %d: got %v, want %v", tt.target, got, tt.want)
		}
	}
}

func TestIndex1DTo2D(t *testing.T) {
	// 4x3 matrix (4 rows, 3 cols)
	tests := []struct {
		idx      int
		cols     int
		wantRow  int
		wantCol  int
	}{
		{0, 3, 0, 0},
		{1, 3, 0, 1},
		{3, 3, 1, 0},
		{4, 3, 1, 1},
		{11, 3, 3, 2},
	}

	for _, tt := range tests {
		row, col := index1DTo2D(tt.idx, tt.cols)
		if row != tt.wantRow || col != tt.wantCol {
			t.Errorf("index %d with cols=%d: got (%d, %d), want (%d, %d)", tt.idx, tt.cols, row, col, tt.wantRow, tt.wantCol)
		}
	}
}

func TestIndex2DTo1D(t *testing.T) {
	tests := []struct {
		row     int
		col     int
		cols    int
		wantIdx int
	}{
		{0, 0, 3, 0},
		{0, 1, 3, 1},
		{1, 0, 3, 3},
		{1, 1, 3, 4},
		{3, 2, 3, 11},
	}

	for _, tt := range tests {
		got := index2DTo1D(tt.row, tt.col, tt.cols)
		if got != tt.wantIdx {
			t.Errorf("(%d, %d) with cols=%d: got %d, want %d", tt.row, tt.col, tt.cols, got, tt.wantIdx)
		}
	}
}
`,
  solution: `package main

func SearchMatrix(matrix [][]int, target int) bool {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return false
	}

	rows := len(matrix)
	cols := len(matrix[0])
	left, right := 0, rows*cols-1

	for left <= right {
		mid := left + (right-left)/2
		row, col := index1DTo2D(mid, cols)
		midVal := matrix[row][col]

		if midVal == target {
			return true
		} else if midVal < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}

	return false
}

func index1DTo2D(idx, cols int) (int, int) {
	return idx / cols, idx % cols
}

func index2DTo1D(row, col, cols int) int {
	return row*cols + col
}
`,
  hints: [
    'Treat the 2D matrix as a flattened 1D array: index = row*cols + col.',
    'Use standard binary search on the flattened indices.',
    'Convert 1D index back to 2D coordinates: row = idx / cols, col = idx % cols.',
    'Time: O(log(m*n)), Space: O(1).',
    'Alternative (simpler greedy): Start from top-right corner, move left if target is smaller, down if larger — O(m + n).',
  ],
}

export default exercise
