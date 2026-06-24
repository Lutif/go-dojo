import { Problem } from '../types'

export const PROBLEMS_ARRAY_MATRIX_ADVANCED_941_955: Problem[] = [
  {
    id: 'lc_941_rotate_matrix',
    title: 'Rotate Matrix 90 Degrees',
    category: 'Arrays',
    difficulty: 'medium',
    order: 941,
    acceptanceRate: 52,
    totalAttempts: 2340,
    tags: ['Array', 'Matrix', 'In-Place'],
    description: `You are given an n × n 2D matrix representing an image. Rotate the image 90 degrees clockwise **in-place**.

Do not allocate another 2D matrix and do this with O(1) extra space.

**The Challenge:** Rotating in-place requires careful coordination of indices. Think of the matrix as concentric rectangular layers, and rotate each layer separately.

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
- 1 <= n <= 20
- -1000 <= matrix[i][j] <= 1000`,
    code: `package main

func RotateMatrix(matrix [][]int) {
	n := len(matrix)

	// Process matrix layer by layer from outside to inside
	for layer := 0; layer < n/2; layer++ {
		first := layer
		last := n - 1 - layer

		for i := first; i < last; i++ {
			offset := i - first

			// Save top
			top := matrix[first][i]

			// Move left to top
			matrix[first][i] = matrix[last-offset][first]

			// Move bottom to left
			matrix[last-offset][first] = matrix[last][last-offset]

			// Move right to bottom
			matrix[last][last-offset] = matrix[i][last]

			// Move top to right
			matrix[i][last] = top
		}
	}
}
`,
    testCode: `package main

import (
	"testing"
)

func TestRotateMatrix(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]int
		want   [][]int
	}{
		{
			name: "3x3 basic",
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
			name: "4x4",
			matrix: [][]int{
				{1, 2, 3, 4},
				{5, 6, 7, 8},
				{9, 10, 11, 12},
				{13, 14, 15, 16},
			},
			want: [][]int{
				{13, 9, 5, 1},
				{14, 10, 6, 2},
				{15, 11, 7, 3},
				{16, 12, 8, 4},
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
			RotateMatrix(tt.matrix)
			if !matricesEqual(tt.matrix, tt.want) {
				t.Errorf("RotateMatrix got %v, want %v", tt.matrix, tt.want)
			}
		})
	}
}

func matricesEqual(a, b [][]int) bool {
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

func RotateMatrix(matrix [][]int) {
	n := len(matrix)

	// Process matrix layer by layer from outside to inside
	for layer := 0; layer < n/2; layer++ {
		first := layer
		last := n - 1 - layer

		for i := first; i < last; i++ {
			offset := i - first

			// Save top
			top := matrix[first][i]

			// Move left to top
			matrix[first][i] = matrix[last-offset][first]

			// Move bottom to left
			matrix[last-offset][first] = matrix[last][last-offset]

			// Move right to bottom
			matrix[last][last-offset] = matrix[i][last]

			// Move top to right
			matrix[i][last] = top
		}
	}
}
`,
    hints: [
      'Think of the matrix as concentric rectangular layers. Rotate each layer independently.',
      'For each layer, you can rotate 4 elements at a time by swapping positions: top → right → bottom → left → top.',
      'Track the layer index and the offset within the layer. Use temporary variables to store values during the swap cycle.',
    ],
    requires: [],
    relatedProblems: ['lc_942_spiral_matrix_ii'],
  },
  {
    id: 'lc_942_spiral_matrix_ii',
    title: 'Spiral Matrix II',
    category: 'Arrays',
    difficulty: 'medium',
    order: 942,
    acceptanceRate: 58,
    totalAttempts: 1920,
    tags: ['Array', 'Matrix', 'Simulation'],
    description: `Given a positive integer n, generate an n × n matrix filled with elements from 1 to n² in spiral order.

**The Challenge:** Fill the matrix in a spiral pattern starting from the outside and spiraling inward. You need to carefully manage boundaries to avoid revisiting cells.

**Example:**
\`\`\`
Input: n = 3
Output: [[1,2,3],[8,9,4],[7,6,5]]

Visualization:
1 → 2 → 3
        ↓
8 → 9   4
↑       ↓
7 ← 6 ← 5
\`\`\`

**Constraints:**
- 1 <= n <= 20`,
    code: `package main

func SpiralMatrixII(n int) [][]int {
	matrix := make([][]int, n)
	for i := range matrix {
		matrix[i] = make([]int, n)
	}

	top, bottom, left, right := 0, n-1, 0, n-1
	num := 1

	for top <= bottom && left <= right {
		// Fill top row left to right
		for col := left; col <= right; col++ {
			matrix[top][col] = num
			num++
		}
		top++

		// Fill right column top to bottom
		for row := top; row <= bottom; row++ {
			matrix[row][right] = num
			num++
		}
		right--

		// Fill bottom row right to left
		if top <= bottom {
			for col := right; col >= left; col-- {
				matrix[bottom][col] = num
				num++
			}
			bottom--
		}

		// Fill left column bottom to top
		if left <= right {
			for row := bottom; row >= top; row-- {
				matrix[row][left] = num
				num++
			}
			left++
		}
	}

	return matrix
}
`,
    testCode: `package main

import (
	"testing"
)

func matricesEqual(a, b [][]int) bool {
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

func TestSpiralMatrixII(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want [][]int
	}{
		{
			name: "n=1",
			n:    1,
			want: [][]int{{1}},
		},
		{
			name: "n=2",
			n:    2,
			want: [][]int{
				{1, 2},
				{4, 3},
			},
		},
		{
			name: "n=3",
			n:    3,
			want: [][]int{
				{1, 2, 3},
				{8, 9, 4},
				{7, 6, 5},
			},
		},
		{
			name: "n=4",
			n:    4,
			want: [][]int{
				{1, 2, 3, 4},
				{12, 13, 14, 5},
				{11, 16, 15, 6},
				{10, 9, 8, 7},
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SpiralMatrixII(tt.n)
			if !matricesEqual(got, tt.want) {
				t.Errorf("SpiralMatrixII(%d) got %v, want %v", tt.n, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

func SpiralMatrixII(n int) [][]int {
	matrix := make([][]int, n)
	for i := range matrix {
		matrix[i] = make([]int, n)
	}

	top, bottom, left, right := 0, n-1, 0, n-1
	num := 1

	for top <= bottom && left <= right {
		// Fill top row left to right
		for col := left; col <= right; col++ {
			matrix[top][col] = num
			num++
		}
		top++

		// Fill right column top to bottom
		for row := top; row <= bottom; row++ {
			matrix[row][right] = num
			num++
		}
		right--

		// Fill bottom row right to left
		if top <= bottom {
			for col := right; col >= left; col-- {
				matrix[bottom][col] = num
				num++
			}
			bottom--
		}

		// Fill left column bottom to top
		if left <= right {
			for row := bottom; row >= top; row-- {
				matrix[row][left] = num
				num++
			}
			left++
		}
	}

	return matrix
}
`,
    hints: [
      'Use four boundary variables: top, bottom, left, right. Fill each side in sequence: top row, right column, bottom row, left column.',
      'After filling each side, move the boundary inward. Be careful with the final rows/columns to avoid filling twice.',
      'Check boundaries before filling to ensure you only fill complete sides.',
    ],
    requires: [],
    relatedProblems: ['lc_943_spiral_matrix'],
  },
  {
    id: 'lc_943_spiral_matrix',
    title: 'Spiral Matrix',
    category: 'Arrays',
    difficulty: 'medium',
    order: 943,
    acceptanceRate: 42,
    totalAttempts: 2100,
    tags: ['Array', 'Matrix', 'Simulation'],
    description: `Given an m × n matrix, return all elements of the matrix in spiral order.

**The Challenge:** Traverse the matrix in a spiral pattern: go right, down, left, up, then repeat inward. Manage boundaries correctly to avoid revisiting elements.

**Example:**
\`\`\`
Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]
Output: [1,2,3,6,9,8,7,4,5]
\`\`\`

**Constraints:**
- 1 <= m, n <= 10
- -100 <= matrix[i][j] <= 100`,
    code: `package main

func SpiralOrder(matrix [][]int) []int {
	var result []int

	if len(matrix) == 0 {
		return result
	}

	top, bottom := 0, len(matrix)-1
	left, right := 0, len(matrix[0])-1

	for top <= bottom && left <= right {
		// Traverse right
		for col := left; col <= right; col++ {
			result = append(result, matrix[top][col])
		}
		top++

		// Traverse down
		for row := top; row <= bottom; row++ {
			result = append(result, matrix[row][right])
		}
		right--

		// Traverse left
		if top <= bottom {
			for col := right; col >= left; col-- {
				result = append(result, matrix[bottom][col])
			}
			bottom--
		}

		// Traverse up
		if left <= right {
			for row := bottom; row >= top; row-- {
				result = append(result, matrix[row][left])
			}
			left++
		}
	}

	return result
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestSpiralOrder(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]int
		want   []int
	}{
		{
			name: "3x3",
			matrix: [][]int{
				{1, 2, 3},
				{4, 5, 6},
				{7, 8, 9},
			},
			want: []int{1, 2, 3, 6, 9, 8, 7, 4, 5},
		},
		{
			name: "1x4",
			matrix: [][]int{
				{1, 2, 3, 4},
			},
			want: []int{1, 2, 3, 4},
		},
		{
			name: "4x1",
			matrix: [][]int{
				{1},
				{2},
				{3},
				{4},
			},
			want: []int{1, 2, 3, 4},
		},
		{
			name: "2x4",
			matrix: [][]int{
				{1, 2, 3, 4},
				{5, 6, 7, 8},
			},
			want: []int{1, 2, 3, 4, 8, 7, 6, 5},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SpiralOrder(tt.matrix)
			if !slices.Equal(got, tt.want) {
				t.Errorf("SpiralOrder got %v, want %v", got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

func SpiralOrder(matrix [][]int) []int {
	var result []int

	if len(matrix) == 0 {
		return result
	}

	top, bottom := 0, len(matrix)-1
	left, right := 0, len(matrix[0])-1

	for top <= bottom && left <= right {
		// Traverse right
		for col := left; col <= right; col++ {
			result = append(result, matrix[top][col])
		}
		top++

		// Traverse down
		for row := top; row <= bottom; row++ {
			result = append(result, matrix[row][right])
		}
		right--

		// Traverse left
		if top <= bottom {
			for col := right; col >= left; col-- {
				result = append(result, matrix[bottom][col])
			}
			bottom--
		}

		// Traverse up
		if left <= right {
			for row := bottom; row >= top; row-- {
				result = append(result, matrix[row][left])
			}
			left++
		}
	}

	return result
}
`,
    hints: [
      'Maintain four pointers: top, bottom, left, right to track the boundaries of unvisited elements.',
      'Traverse in four directions: right along top boundary, down along right boundary, left along bottom boundary, up along left boundary.',
      'After each direction, move the corresponding boundary inward. Check boundaries before traversing left and up to handle edge cases.',
    ],
    requires: [],
    relatedProblems: ['lc_942_spiral_matrix_ii'],
  },
  {
    id: 'lc_944_set_matrix_zeros',
    title: 'Set Matrix Zeroes',
    category: 'Arrays',
    difficulty: 'medium',
    order: 944,
    acceptanceRate: 48,
    totalAttempts: 2580,
    tags: ['Array', 'Matrix', 'In-Place'],
    description: `Given an m × n integer matrix, if an element is 0, set its entire row and column to 0's in-place.

**The Challenge:** Do this with O(1) extra space (excluding the output). You cannot use separate data structures to track zeros.

**Key insight:** Use the first row and first column as markers. Handle the first row and column separately since they serve as flags.

**Example:**
\`\`\`
Input: matrix = [[1,1,1],[1,0,1],[1,1,1]]
Output: [[1,0,1],[0,0,0],[1,0,1]]
\`\`\`

**Constraints:**
- 1 <= m, n <= 200
- -2³¹ <= matrix[i][j] <= 2³¹ - 1`,
    code: `package main

func SetMatrixZeroes(matrix [][]int) {
	m := len(matrix)
	n := len(matrix[0])

	firstRowZero := false
	firstColZero := false

	// Check if first row and column need to be zeroed
	for j := 0; j < n; j++ {
		if matrix[0][j] == 0 {
			firstRowZero = true
			break
		}
	}

	for i := 0; i < m; i++ {
		if matrix[i][0] == 0 {
			firstColZero = true
			break
		}
	}

	// Use first row and column as markers
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][j] == 0 {
				matrix[i][0] = 0
				matrix[0][j] = 0
			}
		}
	}

	// Zero out marked rows and columns
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][0] == 0 || matrix[0][j] == 0 {
				matrix[i][j] = 0
			}
		}
	}

	// Handle first row
	if firstRowZero {
		for j := 0; j < n; j++ {
			matrix[0][j] = 0
		}
	}

	// Handle first column
	if firstColZero {
		for i := 0; i < m; i++ {
			matrix[i][0] = 0
		}
	}
}
`,
    testCode: `package main

import (
	"testing"
)

func matricesEqual(a, b [][]int) bool {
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

func TestSetMatrixZeroes(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]int
		want   [][]int
	}{
		{
			name: "basic",
			matrix: [][]int{
				{1, 1, 1},
				{1, 0, 1},
				{1, 1, 1},
			},
			want: [][]int{
				{1, 0, 1},
				{0, 0, 0},
				{1, 0, 1},
			},
		},
		{
			name: "multiple zeros",
			matrix: [][]int{
				{0, 1, 2, 0},
				{3, 4, 5, 2},
				{1, 3, 1, 5},
			},
			want: [][]int{
				{0, 0, 0, 0},
				{0, 4, 5, 0},
				{0, 3, 1, 0},
			},
		},
		{
			name: "no zeros",
			matrix: [][]int{
				{1, 2},
				{3, 4},
			},
			want: [][]int{
				{1, 2},
				{3, 4},
			},
		},
		{
			name: "first row zero",
			matrix: [][]int{
				{0, 1},
				{1, 1},
			},
			want: [][]int{
				{0, 0},
				{0, 1},
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			SetMatrixZeroes(tt.matrix)
			if !matricesEqual(tt.matrix, tt.want) {
				t.Errorf("SetMatrixZeroes got %v, want %v", tt.matrix, tt.want)
			}
		})
	}
}
`,
    solution: `package main

func SetMatrixZeroes(matrix [][]int) {
	m := len(matrix)
	n := len(matrix[0])

	firstRowZero := false
	firstColZero := false

	// Check if first row and column need to be zeroed
	for j := 0; j < n; j++ {
		if matrix[0][j] == 0 {
			firstRowZero = true
			break
		}
	}

	for i := 0; i < m; i++ {
		if matrix[i][0] == 0 {
			firstColZero = true
			break
		}
	}

	// Use first row and column as markers
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][j] == 0 {
				matrix[i][0] = 0
				matrix[0][j] = 0
			}
		}
	}

	// Zero out marked rows and columns
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][0] == 0 || matrix[0][j] == 0 {
				matrix[i][j] = 0
			}
		}
	}

	// Handle first row
	if firstRowZero {
		for j := 0; j < n; j++ {
			matrix[0][j] = 0
		}
	}

	// Handle first column
	if firstColZero {
		for i := 0; i < m; i++ {
			matrix[i][0] = 0
		}
	}
}
`,
    hints: [
      'Use the first row and first column as storage for marking which rows and columns should be zeroed.',
      'Before using them as markers, check if the first row and column themselves contain zeros—this determines if they need to be fully zeroed at the end.',
      'First pass: scan the matrix and mark zeros in the first row/column. Second pass: set elements to zero based on the marks. Handle first row and column at the end.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_945_next_permutation',
    title: 'Next Permutation',
    category: 'Arrays',
    difficulty: 'medium',
    order: 945,
    acceptanceRate: 36,
    totalAttempts: 1850,
    tags: ['Array', 'Permutation', 'In-Place'],
    description: `Implement next permutation, which rearranges numbers into the lexicographically next greater permutation.

If such arrangement is not possible, it must rearrange it to the lowest possible order (sorted in ascending order).

The replacement must be in-place and use only constant extra space.

**Example:**
\`\`\`
1,2,3 → 1,3,2
3,2,1 → 1,2,3
1,1,5 → 1,5,1
\`\`\`

**Constraints:**
- 1 <= nums.length <= 100
- 0 <= nums[i] <= 100`,
    code: `package main

func NextPermutation(nums []int) {
	n := len(nums)

	// Step 1: Find the largest index i where nums[i] < nums[i+1]
	i := n - 2
	for i >= 0 && nums[i] >= nums[i+1] {
		i--
	}

	// If no such index exists, reverse entire array (it's the last permutation)
	if i == -1 {
		reverse(nums, 0, n-1)
		return
	}

	// Step 2: Find the largest index j > i where nums[j] > nums[i]
	j := n - 1
	for j > i && nums[j] <= nums[i] {
		j--
	}

	// Step 3: Swap nums[i] and nums[j]
	nums[i], nums[j] = nums[j], nums[i]

	// Step 4: Reverse the suffix starting at i+1
	reverse(nums, i+1, n-1)
}

func reverse(nums []int, start, end int) {
	for start < end {
		nums[start], nums[end] = nums[end], nums[start]
		start++
		end--
	}
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestNextPermutation(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want []int
	}{
		{
			name: "1,2,3",
			nums: []int{1, 2, 3},
			want: []int{1, 3, 2},
		},
		{
			name: "3,2,1",
			nums: []int{3, 2, 1},
			want: []int{1, 2, 3},
		},
		{
			name: "1,1,5",
			nums: []int{1, 1, 5},
			want: []int{1, 5, 1},
		},
		{
			name: "1",
			nums: []int{1},
			want: []int{1},
		},
		{
			name: "1,3,2",
			nums: []int{1, 3, 2},
			want: []int{2, 1, 3},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			NextPermutation(tt.nums)
			if !slices.Equal(tt.nums, tt.want) {
				t.Errorf("NextPermutation got %v, want %v", tt.nums, tt.want)
			}
		})
	}
}
`,
    solution: `package main

func NextPermutation(nums []int) {
	n := len(nums)

	// Step 1: Find the largest index i where nums[i] < nums[i+1]
	i := n - 2
	for i >= 0 && nums[i] >= nums[i+1] {
		i--
	}

	// If no such index exists, reverse entire array (it's the last permutation)
	if i == -1 {
		reverse(nums, 0, n-1)
		return
	}

	// Step 2: Find the largest index j > i where nums[j] > nums[i]
	j := n - 1
	for j > i && nums[j] <= nums[i] {
		j--
	}

	// Step 3: Swap nums[i] and nums[j]
	nums[i], nums[j] = nums[j], nums[i]

	// Step 4: Reverse the suffix starting at i+1
	reverse(nums, i+1, n-1)
}

func reverse(nums []int, start, end int) {
	for start < end {
		nums[start], nums[end] = nums[end], nums[start]
		start++
		end--
	}
}
`,
    hints: [
      'The key is finding the "pivot"—the rightmost position where the number is smaller than its right neighbor. This marks the end of the descending suffix.',
      'To get the next permutation, swap the pivot with the smallest number larger than it (from the suffix). Then reverse the suffix to get the smallest arrangement.',
      'If no pivot exists, the array is in descending order (last permutation), so reverse the entire array.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_946_search_2d_matrix',
    title: 'Search 2D Matrix',
    category: 'Arrays',
    difficulty: 'medium',
    order: 946,
    acceptanceRate: 44,
    totalAttempts: 2210,
    tags: ['Array', 'Matrix', 'Binary Search'],
    description: `Write an efficient algorithm to search for a target value in an m × n matrix.

The matrix has these properties:
- Integers in each row are sorted left to right
- Integers in each column are sorted top to bottom

**Example:**
\`\`\`
Input: matrix = [[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]], target = 5
Output: true

Input: matrix = [[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]], target = 13
Output: true
\`\`\`

**Constraints:**
- m == matrix.length, n == matrix[i].length
- 1 <= m, n <= 100
- -10⁹ <= matrix[i][j] <= 10⁹`,
    code: `package main

func SearchMatrix2D(matrix [][]int, target int) bool {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return false
	}

	// Start from top-right corner
	row := 0
	col := len(matrix[0]) - 1

	for row < len(matrix) && col >= 0 {
		if matrix[row][col] == target {
			return true
		} else if matrix[row][col] > target {
			// Too large, move left
			col--
		} else {
			// Too small, move down
			row++
		}
	}

	return false
}
`,
    testCode: `package main

import (
	"testing"
)

func TestSearchMatrix2D(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]int
		target int
		want   bool
	}{
		{
			name: "target found",
			matrix: [][]int{
				{1, 4, 7, 11},
				{2, 5, 8, 12},
				{3, 6, 9, 16},
				{10, 13, 14, 17},
			},
			target: 5,
			want:   true,
		},
		{
			name: "target at corner",
			matrix: [][]int{
				{1, 4, 7, 11},
				{2, 5, 8, 12},
				{3, 6, 9, 16},
				{10, 13, 14, 17},
			},
			target: 1,
			want:   true,
		},
		{
			name: "target not found",
			matrix: [][]int{
				{1, 4, 7, 11},
				{2, 5, 8, 12},
				{3, 6, 9, 16},
				{10, 13, 14, 17},
			},
			target: 15,
			want:   false,
		},
		{
			name: "single element match",
			matrix: [][]int{
				{1},
			},
			target: 1,
			want:   true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SearchMatrix2D(tt.matrix, tt.target)
			if got != tt.want {
				t.Errorf("SearchMatrix2D got %v, want %v", got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

func SearchMatrix2D(matrix [][]int, target int) bool {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return false
	}

	// Start from top-right corner
	row := 0
	col := len(matrix[0]) - 1

	for row < len(matrix) && col >= 0 {
		if matrix[row][col] == target {
			return true
		} else if matrix[row][col] > target {
			// Too large, move left
			col--
		} else {
			// Too small, move down
			row++
		}
	}

	return false
}
`,
    hints: [
      'Start from a corner where you can eliminate an entire row or column with each comparison. The top-right or bottom-left corner works.',
      'If you choose top-right and the value is too large, move left (smaller values). If too small, move down (larger values).',
      'This gives O(m + n) time complexity without needing binary search.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_947_word_search_2d',
    title: 'Word Search',
    category: 'Arrays',
    difficulty: 'hard',
    order: 947,
    acceptanceRate: 38,
    totalAttempts: 2850,
    tags: ['Array', 'Matrix', 'Backtracking', 'DFS'],
    description: `Given an m × n grid of characters and a word, return true if the word exists in the grid.

The word can be constructed from letters of sequentially adjacent cells, where "adjacent" means horizontally or vertically neighboring. The same letter cell may not be used more than once in a word.

**Example:**
\`\`\`
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]], word = "ABCCED"
Output: true

word = "SEE" → true
word = "ABCB" → false
\`\`\`

**Constraints:**
- m == board.length, n == board[i].length
- 1 <= m, n <= 50
- 1 <= word.length <= 200`,
    code: `package main

func WordSearch(board [][]byte, word string) bool {
	if len(board) == 0 || len(word) == 0 {
		return false
	}

	m := len(board)
	n := len(board[0])
	visited := make([][]bool, m)
	for i := range visited {
		visited[i] = make([]bool, n)
	}

	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if dfs(board, word, 0, i, j, visited) {
				return true
			}
		}
	}

	return false
}

func dfs(board [][]byte, word string, index, row, col int, visited [][]bool) bool {
	if index == len(word) {
		return true
	}

	if row < 0 || row >= len(board) || col < 0 || col >= len(board[0]) {
		return false
	}

	if visited[row][col] || board[row][col] != word[index] {
		return false
	}

	visited[row][col] = true

	// Try all four directions
	result := dfs(board, word, index+1, row+1, col, visited) ||
		dfs(board, word, index+1, row-1, col, visited) ||
		dfs(board, word, index+1, row, col+1, visited) ||
		dfs(board, word, index+1, row, col-1, visited)

	visited[row][col] = false

	return result
}
`,
    testCode: `package main

import (
	"testing"
)

func TestWordSearch(t *testing.T) {
	tests := []struct {
		name  string
		board [][]byte
		word  string
		want  bool
	}{
		{
			name: "word exists",
			board: [][]byte{
				{'A', 'B', 'C', 'E'},
				{'S', 'F', 'C', 'S'},
				{'A', 'D', 'E', 'E'},
			},
			word: "ABCCED",
			want: true,
		},
		{
			name: "word exists SEE",
			board: [][]byte{
				{'A', 'B', 'C', 'E'},
				{'S', 'F', 'C', 'S'},
				{'A', 'D', 'E', 'E'},
			},
			word: "SEE",
			want: true,
		},
		{
			name: "word not exists",
			board: [][]byte{
				{'A', 'B', 'C', 'E'},
				{'S', 'F', 'C', 'S'},
				{'A', 'D', 'E', 'E'},
			},
			word: "ABCB",
			want: false,
		},
		{
			name: "single letter",
			board: [][]byte{
				{'A'},
			},
			word: "A",
			want: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := WordSearch(tt.board, tt.word)
			if got != tt.want {
				t.Errorf("WordSearch got %v, want %v", got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

func WordSearch(board [][]byte, word string) bool {
	if len(board) == 0 || len(word) == 0 {
		return false
	}

	m := len(board)
	n := len(board[0])
	visited := make([][]bool, m)
	for i := range visited {
		visited[i] = make([]bool, n)
	}

	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if dfs(board, word, 0, i, j, visited) {
				return true
			}
		}
	}

	return false
}

func dfs(board [][]byte, word string, index, row, col int, visited [][]bool) bool {
	if index == len(word) {
		return true
	}

	if row < 0 || row >= len(board) || col < 0 || col >= len(board[0]) {
		return false
	}

	if visited[row][col] || board[row][col] != word[index] {
		return false
	}

	visited[row][col] = true

	// Try all four directions
	result := dfs(board, word, index+1, row+1, col, visited) ||
		dfs(board, word, index+1, row-1, col, visited) ||
		dfs(board, word, index+1, row, col+1, visited) ||
		dfs(board, word, index+1, row, col-1, visited)

	visited[row][col] = false

	return result
}
`,
    hints: [
      'Use depth-first search (DFS) with backtracking. For each starting cell, try to build the word by exploring adjacent cells.',
      'Mark cells as visited before recursing and unmark them after (backtrack). This prevents using the same cell twice in one path.',
      'Check if the current cell matches the current character in the word before recursing. Once you\'ve matched all characters, return true.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_948_max_product_subarray',
    title: 'Maximum Product Subarray',
    category: 'Arrays',
    difficulty: 'medium',
    order: 948,
    acceptanceRate: 32,
    totalAttempts: 3200,
    tags: ['Array', 'Dynamic Programming'],
    description: `Given an integer array, find the contiguous subarray that has the largest product.

**The Challenge:** Unlike maximum sum, products can be negative, and multiplying by a negative can flip a small product to a large one. Track both max and min ending at each position.

**Example:**
\`\`\`
nums = [2,3,-2,4]
Output: 6 (subarray [2,3])

nums = [-2]
Output: -2

nums = [-2,3,-4]
Output: 24 (subarray [3,-4])
\`\`\`

**Constraints:**
- 1 <= nums.length <= 2 * 10⁴
- -10 <= nums[i] <= 10`,
    code: `package main

func MaxProduct(nums []int) int {
	if len(nums) == 0 {
		return 0
	}

	maxProd := nums[0]
	minProd := nums[0]
	result := nums[0]

	for i := 1; i < len(nums); i++ {
		// Store current maxProd before it's modified
		tempMax := maxProd

		// Max product ending at i is either:
		// - nums[i] itself
		// - tempMax * nums[i]
		// - minProd * nums[i] (if nums[i] is negative and minProd is negative)
		maxProd = max(nums[i], max(tempMax*nums[i], minProd*nums[i]))

		// Min product ending at i is either:
		// - nums[i] itself
		// - tempMax * nums[i]
		// - minProd * nums[i]
		minProd = min(nums[i], min(tempMax*nums[i], minProd*nums[i]))

		result = max(result, maxProd)
	}

	return result
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
`,
    testCode: `package main

import (
	"testing"
)

func TestMaxProduct(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "positive and negative",
			nums: []int{2, 3, -2, 4},
			want: 6,
		},
		{
			name: "single negative",
			nums: []int{-2},
			want: -2,
		},
		{
			name: "negative turns min to max",
			nums: []int{-2, 3, -4},
			want: 24,
		},
		{
			name: "all negative",
			nums: []int{-3, -2, -1},
			want: 6,
		},
		{
			name: "with zero",
			nums: []int{0, 2},
			want: 2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxProduct(tt.nums)
			if got != tt.want {
				t.Errorf("MaxProduct(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

func MaxProduct(nums []int) int {
	if len(nums) == 0 {
		return 0
	}

	maxProd := nums[0]
	minProd := nums[0]
	result := nums[0]

	for i := 1; i < len(nums); i++ {
		// Store current maxProd before it's modified
		tempMax := maxProd

		// Max product ending at i is either:
		// - nums[i] itself
		// - tempMax * nums[i]
		// - minProd * nums[i] (if nums[i] is negative and minProd is negative)
		maxProd = max(nums[i], max(tempMax*nums[i], minProd*nums[i]))

		// Min product ending at i is either:
		// - nums[i] itself
		// - tempMax * nums[i]
		// - minProd * nums[i]
		minProd = min(nums[i], min(tempMax*nums[i], minProd*nums[i]))

		result = max(result, maxProd)
	}

	return result
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
`,
    hints: [
      'Keep track of both the maximum and minimum product ending at each position. A negative number can turn a small (negative) product into a large positive one.',
      'At each position, the maximum product is either the current number, the current number times the previous max, or the current number times the previous min.',
      'Always update result when you find a larger product. Handle negative numbers carefully.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_949_container_with_most_water',
    title: 'Container With Most Water',
    category: 'Arrays',
    difficulty: 'medium',
    order: 949,
    acceptanceRate: 52,
    totalAttempts: 2650,
    tags: ['Array', 'Two Pointers', 'Greedy'],
    description: `You are given an integer array height of length n. There are n vertical lines where the i-th line has height height[i].

Find two lines that together with the x-axis form a container such that the container holds the most water.

**The Challenge:** The amount of water is determined by min(height[i], height[j]) × (j - i). You need to maximize this. Use two pointers instead of brute force.

**Example:**
\`\`\`
height = [1,8,6,2,5,4,8,3,7]
Output: 49 (between indices 1 and 8: min(8,7) × (8-1) = 7 × 7 = 49)
\`\`\`

**Constraints:**
- n == height.length
- 2 <= n <= 10⁵
- 0 <= height[i] <= 10⁴`,
    code: `package main

func MaxArea(height []int) int {
	left := 0
	right := len(height) - 1
	maxArea := 0

	for left < right {
		// Current area
		width := right - left
		h := height[left]
		if height[right] < h {
			h = height[right]
		}
		area := width * h

		// Update max
		if area > maxArea {
			maxArea = area
		}

		// Move the pointer with the smaller height
		if height[left] < height[right] {
			left++
		} else {
			right--
		}
	}

	return maxArea
}
`,
    testCode: `package main

import (
	"testing"
)

func TestMaxArea(t *testing.T) {
	tests := []struct {
		name   string
		height []int
		want   int
	}{
		{
			name:   "basic",
			height: []int{1, 8, 6, 2, 5, 4, 8, 3, 7},
			want:   49,
		},
		{
			name:   "two elements",
			height: []int{1, 1},
			want:   1,
		},
		{
			name:   "increasing",
			height: []int{2, 3, 4, 5, 18, 17, 6},
			want:   17,
		},
		{
			name:   "decreasing",
			height: []int{9, 8, 7, 6, 5, 4, 3},
			want:   24,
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

func MaxArea(height []int) int {
	left := 0
	right := len(height) - 1
	maxArea := 0

	for left < right {
		// Current area
		width := right - left
		h := height[left]
		if height[right] < h {
			h = height[right]
		}
		area := width * h

		// Update max
		if area > maxArea {
			maxArea = area
		}

		// Move the pointer with the smaller height
		if height[left] < height[right] {
			left++
		} else {
			right--
		}
	}

	return maxArea
}
`,
    hints: [
      'Use two pointers: one at the start and one at the end. The width is determined by the distance between pointers, and height by the minimum of the two lines.',
      'Move the pointer pointing to the shorter line inward. Moving the taller pointer would only decrease the area since width decreases.',
      'Track the maximum area seen. The optimal container might be in the middle, so you need to explore.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_950_array_partition',
    title: 'Array Partition',
    category: 'Arrays',
    difficulty: 'easy',
    order: 950,
    acceptanceRate: 64,
    totalAttempts: 1420,
    tags: ['Array', 'Greedy', 'Sorting'],
    description: `Given an integer array nums of 2n integers, group these integers into n pairs such that the sum of the minimums of each pair is maximized.

Return the maximized sum.

**Example:**
\`\`\`
nums = [1,4,3,2]
Output: 4 (pair [1,4] min=1, pair [3,2] min=2, sum=1+2=3)
nums = [1,2]
Output: 1 (pair [1,2] min=1)
\`\`\`

**Constraints:**
- 1 <= n <= 10⁴
- nums.length == 2 * n
- -10⁴ <= nums[i] <= 10⁴`,
    code: `package main

import "sort"

func ArrayPairSum(nums []int) int {
	sort.Ints(nums)

	sum := 0
	for i := 0; i < len(nums); i += 2 {
		sum += nums[i]
	}

	return sum
}
`,
    testCode: `package main

import (
	"testing"
)

func TestArrayPairSum(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "[1,4,3,2]",
			nums: []int{1, 4, 3, 2},
			want: 4,
		},
		{
			name: "[1,2]",
			nums: []int{1, 2},
			want: 1,
		},
		{
			name: "negative",
			nums: []int{-1, 0, 2, 3},
			want: 2,
		},
		{
			name: "all same",
			nums: []int{5, 5, 5, 5},
			want: 10,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ArrayPairSum(tt.nums)
			if got != tt.want {
				t.Errorf("ArrayPairSum(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

import "sort"

func ArrayPairSum(nums []int) int {
	sort.Ints(nums)

	sum := 0
	for i := 0; i < len(nums); i += 2 {
		sum += nums[i]
	}

	return sum
}
`,
    hints: [
      'Think about what happens when you sort the array. Pairing consecutive elements minimizes waste.',
      'When sorted, pairing (nums[0], nums[1]), (nums[2], nums[3]), etc. gives the maximum sum of minimums.',
      'After sorting, just add every other element (at indices 0, 2, 4, ...) to get the result.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_951_majority_element_ii',
    title: 'Majority Element II',
    category: 'Arrays',
    difficulty: 'hard',
    order: 951,
    acceptanceRate: 35,
    totalAttempts: 2400,
    tags: ['Array', 'Voting', 'Majority'],
    description: `Given an integer array of size n, find all elements that appear more than n/3 times.

There can be at most two such elements (by pigeonhole principle).

**Challenge:** Do it in O(n) time and O(1) space.

**Example:**
\`\`\`
nums = [3,2,3]
Output: [3] (3 appears 2 times > 3/3)

nums = [1]
Output: [1]

nums = [1,1,1,3,3,2,2,2]
Output: [1,2]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 5 * 10⁴
- -10⁹ <= nums[i] <= 10⁹`,
    code: `package main

func MajorityElementII(nums []int) []int {
	n := len(nums)
	threshold := n / 3

	var candidate1, candidate2 int
	var count1, count2 int

	// First pass: find candidates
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

	// Reset counts
	count1 = 0
	count2 = 0

	// Second pass: verify candidates
	for _, num := range nums {
		if num == candidate1 {
			count1++
		} else if num == candidate2 {
			count2++
		}
	}

	var result []int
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
	"slices"
	"testing"
)

func TestMajorityElementII(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want []int
	}{
		{
			name: "[3,2,3]",
			nums: []int{3, 2, 3},
			want: []int{3},
		},
		{
			name: "[1]",
			nums: []int{1},
			want: []int{1},
		},
		{
			name: "[1,1,1,3,3,2,2,2]",
			nums: []int{1, 1, 1, 3, 3, 2, 2, 2},
			want: []int{1, 2},
		},
		{
			name: "no majority",
			nums: []int{1, 2, 3, 4},
			want: []int{},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MajorityElementII(tt.nums)
			slices.Sort(got)
			slices.Sort(tt.want)
			if !slices.Equal(got, tt.want) {
				t.Errorf("MajorityElementII(%v) = %v, want %v", tt.nums, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

func MajorityElementII(nums []int) []int {
	n := len(nums)
	threshold := n / 3

	var candidate1, candidate2 int
	var count1, count2 int

	// First pass: find candidates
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

	// Reset counts
	count1 = 0
	count2 = 0

	// Second pass: verify candidates
	for _, num := range nums {
		if num == candidate1 {
			count1++
		} else if num == candidate2 {
			count2++
		}
	}

	var result []int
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
      'By pigeonhole principle, there can be at most 2 elements appearing more than n/3 times. Use Boyer-Moore voting algorithm.',
      'Track two candidate elements and their counts. When you see a candidate, increment its count; when counts reach zero, adopt a new candidate.',
      'After finding candidates, do a second pass to verify that they actually appear more than n/3 times.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_952_largest_rectangle_histogram',
    title: 'Largest Rectangle in Histogram',
    category: 'Arrays',
    difficulty: 'hard',
    order: 952,
    acceptanceRate: 40,
    totalAttempts: 2920,
    tags: ['Array', 'Stack', 'Monotonic Stack'],
    description: `Given an array of integers heights where each integer represents the height of a bar, find the largest rectangle that can be formed.

**The Challenge:** For each bar, you need to find how far left and right you can extend while staying at its height or taller. Use a monotonic stack for O(n) solution.

**Example:**
\`\`\`
heights = [2,1,5,6,2,3]
Output: 10 (rectangle with height 5 and width 2: bars at indices 2-3)
\`\`\`

**Constraints:**
- 1 <= heights.length <= 10⁵
- 0 <= heights[i] <= 10⁴`,
    code: `package main

func LargestRectangleArea(heights []int) int {
	stack := make([]int, 0)
	maxArea := 0

	for i := 0; i < len(heights); i++ {
		// Pop taller bars and calculate area
		for len(stack) > 0 && heights[stack[len(stack)-1]] > heights[i] {
			hIdx := stack[len(stack)-1]
			stack = stack[:len(stack)-1]

			h := heights[hIdx]
			w := i
			if len(stack) > 0 {
				w = i - stack[len(stack)-1] - 1
			}

			area := h * w
			if area > maxArea {
				maxArea = area
			}
		}

		stack = append(stack, i)
	}

	// Pop remaining bars
	for len(stack) > 0 {
		hIdx := stack[len(stack)-1]
		stack = stack[:len(stack)-1]

		h := heights[hIdx]
		w := len(heights)
		if len(stack) > 0 {
			w = len(heights) - stack[len(stack)-1] - 1
		}

		area := h * w
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}
`,
    testCode: `package main

import (
	"testing"
)

func TestLargestRectangleArea(t *testing.T) {
	tests := []struct {
		name    string
		heights []int
		want    int
	}{
		{
			name:    "basic",
			heights: []int{2, 1, 5, 6, 2, 3},
			want:    10,
		},
		{
			name:    "single bar",
			heights: []int{1},
			want:    1,
		},
		{
			name:    "increasing",
			heights: []int{1, 2, 3, 4, 5},
			want:    9,
		},
		{
			name:    "decreasing",
			heights: []int{5, 4, 3, 2, 1},
			want:    9,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LargestRectangleArea(tt.heights)
			if got != tt.want {
				t.Errorf("LargestRectangleArea(%v) = %d, want %d", tt.heights, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

func LargestRectangleArea(heights []int) int {
	stack := make([]int, 0)
	maxArea := 0

	for i := 0; i < len(heights); i++ {
		// Pop taller bars and calculate area
		for len(stack) > 0 && heights[stack[len(stack)-1]] > heights[i] {
			hIdx := stack[len(stack)-1]
			stack = stack[:len(stack)-1]

			h := heights[hIdx]
			w := i
			if len(stack) > 0 {
				w = i - stack[len(stack)-1] - 1
			}

			area := h * w
			if area > maxArea {
				maxArea = area
			}
		}

		stack = append(stack, i)
	}

	// Pop remaining bars
	for len(stack) > 0 {
		hIdx := stack[len(stack)-1]
		stack = stack[:len(stack)-1]

		h := heights[hIdx]
		w := len(heights)
		if len(stack) > 0 {
			w = len(heights) - stack[len(stack)-1] - 1
		}

		area := h * w
		if area > maxArea {
			maxArea = area
		}
	}

	return maxArea
}
`,
    hints: [
      'Use a monotonic stack to track bar indices in increasing order of heights. When you encounter a shorter bar, pop taller bars and calculate their areas.',
      'For each popped bar, the width extends from the current position back to the bar after the new top of stack (or the start if stack becomes empty).',
      'After processing all bars, pop remaining bars from the stack, treating the right boundary as the end of the array.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_953_trapping_rain_water',
    title: 'Trapping Rain Water',
    category: 'Arrays',
    difficulty: 'hard',
    order: 953,
    acceptanceRate: 48,
    totalAttempts: 2780,
    tags: ['Array', 'Two Pointers', 'Dynamic Programming'],
    description: `Given an elevation map represented by an array, compute how much water can be trapped after raining.

**The Challenge:** Water at each position is determined by min(maxHeightToLeft, maxHeightToRight) - currentHeight. You can use two pointers to avoid extra space.

**Example:**
\`\`\`
height = [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6 (water trapped at each position: 0+0+1+0+1+2+1+0+1+1+0+0 = 6)
\`\`\`

**Constraints:**
- n == height.length
- 1 <= n <= 2 * 10⁴
- 0 <= height[i] <= 10⁵`,
    code: `package main

func Trap(height []int) int {
	if len(height) < 3 {
		return 0
	}

	left := 0
	right := len(height) - 1
	leftMax := 0
	rightMax := 0
	water := 0

	for left < right {
		if height[left] < height[right] {
			if height[left] >= leftMax {
				leftMax = height[left]
			} else {
				water += leftMax - height[left]
			}
			left++
		} else {
			if height[right] >= rightMax {
				rightMax = height[right]
			} else {
				water += rightMax - height[right]
			}
			right--
		}
	}

	return water
}
`,
    testCode: `package main

import (
	"testing"
)

func TestTrap(t *testing.T) {
	tests := []struct {
		name   string
		height []int
		want   int
	}{
		{
			name:   "basic",
			height: []int{0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1},
			want:   6,
		},
		{
			name:   "no water",
			height: []int{1, 2, 3, 4, 5},
			want:   0,
		},
		{
			name:   "valley",
			height: []int{4, 2, 0, 3, 2, 5},
			want:   9,
		},
		{
			name:   "single",
			height: []int{1},
			want:   0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Trap(tt.height)
			if got != tt.want {
				t.Errorf("Trap(%v) = %d, want %d", tt.height, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

func Trap(height []int) int {
	if len(height) < 3 {
		return 0
	}

	left := 0
	right := len(height) - 1
	leftMax := 0
	rightMax := 0
	water := 0

	for left < right {
		if height[left] < height[right] {
			if height[left] >= leftMax {
				leftMax = height[left]
			} else {
				water += leftMax - height[left]
			}
			left++
		} else {
			if height[right] >= rightMax {
				rightMax = height[right]
			} else {
				water += rightMax - height[right]
			}
			right--
		}
	}

	return water
}
`,
    hints: [
      'Water trapped at each position depends on the maximum heights to its left and right. Use two pointers moving from both ends inward.',
      'Track the maximum height seen so far from both left and right as you move the pointers. Move the pointer on the smaller side because its trapped water is determined by its own max.',
      'When you move a pointer inward, calculate trapped water as (max on that side) - (current height).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_954_kth_smallest_element_bst',
    title: 'Kth Smallest Element in Array',
    category: 'Arrays',
    difficulty: 'medium',
    order: 954,
    acceptanceRate: 46,
    totalAttempts: 2120,
    tags: ['Array', 'QuickSelect', 'Heap'],
    description: `Given an integer array nums and an integer k, return the kth smallest element in the array.

**The Challenge:** Do it in O(n) average time using QuickSelect instead of sorting O(n log n).

Note: It is the kth smallest element in sorted order, not the kth distinct element.

**Example:**
\`\`\`
nums = [3,2,1,5,6,4], k = 3
Output: 1 (sorted: [1,2,3,4,5,6], 3rd smallest = 3)
\`\`\`

**Constraints:**
- 1 <= k <= nums.length <= 10⁵
- -10⁴ <= nums[i] <= 10⁴`,
    code: `package main

import (
	"math/rand"
)

func FindKthSmallest(nums []int, k int) int {
	return quickSelect(nums, 0, len(nums)-1, k-1)
}

func quickSelect(nums []int, left, right, kIdx int) int {
	if left == right {
		return nums[left]
	}

	// Random pivot for better average performance
	pivotIdx := left + rand.Intn(right-left+1)
	pivotIdx = partition(nums, left, right, pivotIdx)

	if kIdx == pivotIdx {
		return nums[kIdx]
	} else if kIdx < pivotIdx {
		return quickSelect(nums, left, pivotIdx-1, kIdx)
	} else {
		return quickSelect(nums, pivotIdx+1, right, kIdx)
	}
}

func partition(nums []int, left, right, pivotIdx int) int {
	pivot := nums[pivotIdx]
	// Move pivot to end
	nums[pivotIdx], nums[right] = nums[right], nums[pivotIdx]

	storeIdx := left
	for i := left; i < right; i++ {
		if nums[i] < pivot {
			nums[storeIdx], nums[i] = nums[i], nums[storeIdx]
			storeIdx++
		}
	}

	// Move pivot to final position
	nums[right], nums[storeIdx] = nums[storeIdx], nums[right]
	return storeIdx
}
`,
    testCode: `package main

import (
	"testing"
)

func TestFindKthSmallest(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want int
	}{
		{
			name: "basic",
			nums: []int{3, 2, 1, 5, 6, 4},
			k:    3,
			want: 3,
		},
		{
			name: "single element",
			nums: []int{1},
			k:    1,
			want: 1,
		},
		{
			name: "k=1",
			nums: []int{5, 3, 1, 2, 4},
			k:    1,
			want: 1,
		},
		{
			name: "largest k",
			nums: []int{3, 2, 1},
			k:    3,
			want: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindKthSmallest(tt.nums, tt.k)
			if got != tt.want {
				t.Errorf("FindKthSmallest(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

import (
	"math/rand"
)

func FindKthSmallest(nums []int, k int) int {
	return quickSelect(nums, 0, len(nums)-1, k-1)
}

func quickSelect(nums []int, left, right, kIdx int) int {
	if left == right {
		return nums[left]
	}

	// Random pivot for better average performance
	pivotIdx := left + rand.Intn(right-left+1)
	pivotIdx = partition(nums, left, right, pivotIdx)

	if kIdx == pivotIdx {
		return nums[kIdx]
	} else if kIdx < pivotIdx {
		return quickSelect(nums, left, pivotIdx-1, kIdx)
	} else {
		return quickSelect(nums, pivotIdx+1, right, kIdx)
	}
}

func partition(nums []int, left, right, pivotIdx int) int {
	pivot := nums[pivotIdx]
	// Move pivot to end
	nums[pivotIdx], nums[right] = nums[right], nums[pivotIdx]

	storeIdx := left
	for i := left; i < right; i++ {
		if nums[i] < pivot {
			nums[storeIdx], nums[i] = nums[i], nums[storeIdx]
			storeIdx++
		}
	}

	// Move pivot to final position
	nums[right], nums[storeIdx] = nums[storeIdx], nums[right]
	return storeIdx
}
`,
    hints: [
      'QuickSelect is like QuickSort but you only recurse into the partition containing the kth element.',
      'Partition the array using a pivot (choose randomly for better average case). Elements smaller than pivot go left, larger go right.',
      'If the pivot lands at index k-1, you found the answer. If kth element is in left partition, recurse left; otherwise recurse right.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_955_median_of_two_sorted_arrays',
    title: 'Median of Two Sorted Arrays',
    category: 'Arrays',
    difficulty: 'hard',
    order: 955,
    acceptanceRate: 30,
    totalAttempts: 3450,
    tags: ['Array', 'Binary Search', 'Median'],
    description: `Given two sorted arrays nums1 and nums2 of sizes m and n respectively, return the median of the two sorted arrays.

**The Challenge:** Do it in O(log(min(m, n))) time using binary search instead of merging.

The overall run time complexity should be O(log (m+n)).

**Example:**
\`\`\`
nums1 = [1,3], nums2 = [2]
Output: 2.0 (merged = [1,2,3], median = 2)

nums1 = [1,2], nums2 = [3,4]
Output: 2.5 (merged = [1,2,3,4], median = (2+3)/2 = 2.5)
\`\`\`

**Constraints:**
- nums1.length == m, nums2.length == n
- 0 <= m <= 1000, 0 <= n <= 1000
- m + n > 0
- -10⁶ <= nums1[i], nums2[j] <= 10⁶`,
    code: `package main

func MedianSortedArrays(nums1 []int, nums2 []int) float64 {
	// Ensure nums1 is the smaller array
	if len(nums1) > len(nums2) {
		nums1, nums2 = nums2, nums1
	}

	left := 0
	right := len(nums1)
	halfLen := (len(nums1) + len(nums2) + 1) / 2

	for left <= right {
		cut1 := (left + right) / 2
		cut2 := halfLen - cut1

		leftMax1 := intMin
		if cut1 > 0 {
			leftMax1 = nums1[cut1-1]
		}
		rightMin1 := intMax
		if cut1 < len(nums1) {
			rightMin1 = nums1[cut1]
		}

		leftMax2 := intMin
		if cut2 > 0 {
			leftMax2 = nums2[cut2-1]
		}
		rightMin2 := intMax
		if cut2 < len(nums2) {
			rightMin2 = nums2[cut2]
		}

		if leftMax1 <= rightMin2 && leftMax2 <= rightMin1 {
			// Found valid partition
			if (len(nums1) + len(nums2)) % 2 == 0 {
				return float64(max(leftMax1, leftMax2) + min(rightMin1, rightMin2)) / 2.0
			} else {
				return float64(max(leftMax1, leftMax2))
			}
		} else if leftMax1 > rightMin2 {
			right = cut1 - 1
		} else {
			left = cut1 + 1
		}
	}

	return 0.0
}

const (
	intMin = -1<<31 - 1
	intMax = 1<<31 - 1
)

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestMedianSortedArrays(t *testing.T) {
	tests := []struct {
		name  string
		nums1 []int
		nums2 []int
		want  float64
	}{
		{
			name:  "odd total",
			nums1: []int{1, 3},
			nums2: []int{2},
			want:  2.0,
		},
		{
			name:  "even total",
			nums1: []int{1, 2},
			nums2: []int{3, 4},
			want:  2.5,
		},
		{
			name:  "first empty",
			nums1: []int{},
			nums2: []int{1},
			want:  1.0,
		},
		{
			name:  "second empty",
			nums1: []int{2},
			nums2: []int{},
			want:  2.0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MedianSortedArrays(tt.nums1, tt.nums2)
			if math.Abs(got-tt.want) > 1e-9 {
				t.Errorf("MedianSortedArrays(%v, %v) = %f, want %f", tt.nums1, tt.nums2, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

func MedianSortedArrays(nums1 []int, nums2 []int) float64 {
	// Ensure nums1 is the smaller array
	if len(nums1) > len(nums2) {
		nums1, nums2 = nums2, nums1
	}

	left := 0
	right := len(nums1)
	halfLen := (len(nums1) + len(nums2) + 1) / 2

	for left <= right {
		cut1 := (left + right) / 2
		cut2 := halfLen - cut1

		leftMax1 := intMin
		if cut1 > 0 {
			leftMax1 = nums1[cut1-1]
		}
		rightMin1 := intMax
		if cut1 < len(nums1) {
			rightMin1 = nums1[cut1]
		}

		leftMax2 := intMin
		if cut2 > 0 {
			leftMax2 = nums2[cut2-1]
		}
		rightMin2 := intMax
		if cut2 < len(nums2) {
			rightMin2 = nums2[cut2]
		}

		if leftMax1 <= rightMin2 && leftMax2 <= rightMin1 {
			// Found valid partition
			if (len(nums1) + len(nums2)) % 2 == 0 {
				return float64(max(leftMax1, leftMax2) + min(rightMin1, rightMin2)) / 2.0
			} else {
				return float64(max(leftMax1, leftMax2))
			}
		} else if leftMax1 > rightMin2 {
			right = cut1 - 1
		} else {
			left = cut1 + 1
		}
	}

	return 0.0
}

const (
	intMin = -1<<31 - 1
	intMax = 1<<31 - 1
)

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
`,
    hints: [
      'Use binary search on the smaller array to find a partition point. The goal is to partition both arrays so the left half has the same number of elements as the right half.',
      'Check if the partition is valid: all elements in left half <= all elements in right half. The boundaries are at most one of each array on each side.',
      'If the total length is odd, the median is the maximum of the left half. If even, it\'s the average of the max-left and min-right.',
    ],
    requires: [],
    relatedProblems: [],
  },
]
