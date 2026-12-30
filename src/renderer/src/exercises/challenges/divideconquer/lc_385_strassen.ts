import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_385_strassen',
  title: 'Matrix Multiplication (Strassen)',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'hard',
  order: 385,
  description: `Multiply two square matrices efficiently using **Strassen's algorithm** (divide-and-conquer).

**Why it matters:**
- Naive multiplication is O(n³)
- **Strassen's algorithm** is O(n^2.81) — theory breakthrough!
- Shows how divide-and-conquer can optimize seemingly-fixed operations
- Real-world: scientific computing, computer graphics, cryptography

**The trick:**
Instead of computing 8 submatrix multiplications (standard algorithm), Strassen uses only 7 by cleverly combining intermediate results. Each subproblem is half the size.

**For this exercise:** Implement **standard divide-and-conquer matrix multiplication** (which is still O(n³) but teaches the pattern). Bonus: mention how Strassen reduces to O(n^2.81).

**Example:**
\`\`\`
A = [[1, 2],      B = [[5, 6],      A*B = [[19, 22],
     [3, 4]]           [7, 8]]             [43, 50]]

(1*5 + 2*7 = 19, 1*6 + 2*8 = 22, etc.)
\`\`\`

**Your task:** Implement matrix multiplication using divide-and-conquer.`,
  code: `package main

// Matrix represents an n x n matrix of integers.
type Matrix struct {
	Data [][]int
	Size int
}

// NewMatrix creates an n x n zero matrix.
func NewMatrix(n int) *Matrix {
	data := make([][]int, n)
	for i := 0; i < n; i++ {
		data[i] = make([]int, n)
	}
	return &Matrix{Data: data, Size: n}
}

// MultiplyMatricesDC multiplies two n x n matrices using divide-and-conquer.
// Assumes n is a power of 2 for simplicity.
func MultiplyMatricesDC(a, b *Matrix) *Matrix {
	// TODO: Base case: if size == 1, return result of 1x1 multiplication
	// TODO: Divide: split both matrices into 4 quadrants
	// TODO: Conquer: recursively multiply 8 submatrices
	// TODO: Combine: add results to form 4 quadrants of result
	// TODO: Return result matrix
	return nil
}

// helper: extract top-left quadrant
func getQuadrant(m *Matrix, row, col, size int) *Matrix {
	// TODO: Create new matrix of size (size/2)
	// TODO: Copy from m starting at (row, col)
	return nil
}

// helper: set a quadrant in the result matrix
func setQuadrant(result *Matrix, source *Matrix, row, col int) {
	// TODO: Copy source into result at position (row, col)
}

// helper: add two matrices
func addMatrices(a, b *Matrix) *Matrix {
	// TODO: Create result of same size
	// TODO: Add corresponding elements: result[i][j] = a[i][j] + b[i][j]
	return nil
}

// helper: subtract two matrices
func subtractMatrices(a, b *Matrix) *Matrix {
	// TODO: Create result of same size
	// TODO: Subtract: result[i][j] = a[i][j] - b[i][j]
	return nil
}
`,
  testCode: `package main

import "testing"

func TestMultiplyMatricesDC(t *testing.T) {
	tests := []struct {
		name   string
		a      *Matrix
		b      *Matrix
		want   [][]int
	}{
		{
			"single element",
			&Matrix{Data: [][]int{{2}}, Size: 1},
			&Matrix{Data: [][]int{{3}}, Size: 1},
			[][]int{{6}},
		},
		{
			"2x2 basic",
			&Matrix{Data: [][]int{{1, 2}, {3, 4}}, Size: 2},
			&Matrix{Data: [][]int{{5, 6}, {7, 8}}, Size: 2},
			[][]int{{19, 22}, {43, 50}},
		},
		{
			"2x2 with zeros",
			&Matrix{Data: [][]int{{1, 0}, {0, 1}}, Size: 2},
			&Matrix{Data: [][]int{{5, 6}, {7, 8}}, Size: 2},
			[][]int{{5, 6}, {7, 8}},
		},
		{
			"2x2 identity",
			&Matrix{Data: [][]int{{1, 0}, {0, 1}}, Size: 2},
			&Matrix{Data: [][]int{{1, 0}, {0, 1}}, Size: 2},
			[][]int{{1, 0}, {0, 1}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MultiplyMatricesDC(tt.a, tt.b)
			if got == nil {
				t.Fatal("got nil result")
			}

			for i := 0; i < got.Size; i++ {
				for j := 0; j < got.Size; j++ {
					if got.Data[i][j] != tt.want[i][j] {
						t.Errorf("at [%d][%d]: got %d, want %d", i, j, got.Data[i][j], tt.want[i][j])
					}
				}
			}
		})
	}
}

func TestMatrixAddition(t *testing.T) {
	a := &Matrix{Data: [][]int{{1, 2}, {3, 4}}, Size: 2}
	b := &Matrix{Data: [][]int{{5, 6}, {7, 8}}, Size: 2}
	result := addMatrices(a, b)

	expected := [][]int{{6, 8}, {10, 12}}
	for i := 0; i < 2; i++ {
		for j := 0; j < 2; j++ {
			if result.Data[i][j] != expected[i][j] {
				t.Errorf("at [%d][%d]: got %d, want %d", i, j, result.Data[i][j], expected[i][j])
			}
		}
	}
}

func TestMatrixSubtraction(t *testing.T) {
	a := &Matrix{Data: [][]int{{5, 6}, {7, 8}}, Size: 2}
	b := &Matrix{Data: [][]int{{1, 2}, {3, 4}}, Size: 2}
	result := subtractMatrices(a, b)

	expected := [][]int{{4, 4}, {4, 4}}
	for i := 0; i < 2; i++ {
		for j := 0; j < 2; j++ {
			if result.Data[i][j] != expected[i][j] {
				t.Errorf("at [%d][%d]: got %d, want %d", i, j, result.Data[i][j], expected[i][j])
			}
		}
	}
}

func TestNewMatrix(t *testing.T) {
	m := NewMatrix(3)
	if m.Size != 3 {
		t.Errorf("size: got %d, want 3", m.Size)
	}
	if len(m.Data) != 3 {
		t.Errorf("rows: got %d, want 3", len(m.Data))
	}
	for i := 0; i < 3; i++ {
		if len(m.Data[i]) != 3 {
			t.Errorf("row %d: got %d cols, want 3", i, len(m.Data[i]))
		}
		for j := 0; j < 3; j++ {
			if m.Data[i][j] != 0 {
				t.Errorf("at [%d][%d]: got %d, want 0", i, j, m.Data[i][j])
			}
		}
	}
}

func TestMultiplyMatricesDCCommutativity(t *testing.T) {
	// A * B is not necessarily equal to B * A, but we test specific cases
	a := &Matrix{Data: [][]int{{1, 0}, {0, 1}}, Size: 2}
	b := &Matrix{Data: [][]int{{2, 3}, {4, 5}}, Size: 2}

	ab := MultiplyMatricesDC(a, b)
	ba := MultiplyMatricesDC(b, a)

	// For identity matrix, A*I = I*A = A
	for i := 0; i < 2; i++ {
		for j := 0; j < 2; j++ {
			if ab.Data[i][j] != b.Data[i][j] {
				t.Errorf("I*B at [%d][%d]: got %d, want %d", i, j, ab.Data[i][j], b.Data[i][j])
			}
			if ba.Data[i][j] != b.Data[i][j] {
				t.Errorf("B*I at [%d][%d]: got %d, want %d", i, j, ba.Data[i][j], b.Data[i][j])
			}
		}
	}
}
`,
  solution: `package main

func MultiplyMatricesDC(a, b *Matrix) *Matrix {
	n := a.Size

	// Base case: 1x1 matrix
	if n == 1 {
		result := NewMatrix(1)
		result.Data[0][0] = a.Data[0][0] * b.Data[0][0]
		return result
	}

	// Divide: split into quadrants
	half := n / 2

	a11 := getQuadrant(a, 0, 0, n)
	a12 := getQuadrant(a, 0, half, n)
	a21 := getQuadrant(a, half, 0, n)
	a22 := getQuadrant(a, half, half, n)

	b11 := getQuadrant(b, 0, 0, n)
	b12 := getQuadrant(b, 0, half, n)
	b21 := getQuadrant(b, half, 0, n)
	b22 := getQuadrant(b, half, half, n)

	// Conquer: multiply 8 submatrices
	c11 := addMatrices(MultiplyMatricesDC(a11, b11), MultiplyMatricesDC(a12, b21))
	c12 := addMatrices(MultiplyMatricesDC(a11, b12), MultiplyMatricesDC(a12, b22))
	c21 := addMatrices(MultiplyMatricesDC(a21, b11), MultiplyMatricesDC(a22, b21))
	c22 := addMatrices(MultiplyMatricesDC(a21, b12), MultiplyMatricesDC(a22, b22))

	// Combine: assemble result
	result := NewMatrix(n)
	setQuadrant(result, c11, 0, 0)
	setQuadrant(result, c12, 0, half)
	setQuadrant(result, c21, half, 0)
	setQuadrant(result, c22, half, half)

	return result
}

func getQuadrant(m *Matrix, row, col, size int) *Matrix {
	half := size / 2
	quadrant := NewMatrix(half)

	for i := 0; i < half; i++ {
		for j := 0; j < half; j++ {
			quadrant.Data[i][j] = m.Data[row+i][col+j]
		}
	}

	return quadrant
}

func setQuadrant(result *Matrix, source *Matrix, row, col int) {
	size := source.Size

	for i := 0; i < size; i++ {
		for j := 0; j < size; j++ {
			result.Data[row+i][col+j] = source.Data[i][j]
		}
	}
}

func addMatrices(a, b *Matrix) *Matrix {
	result := NewMatrix(a.Size)

	for i := 0; i < a.Size; i++ {
		for j := 0; j < a.Size; j++ {
			result.Data[i][j] = a.Data[i][j] + b.Data[i][j]
		}
	}

	return result
}

func subtractMatrices(a, b *Matrix) *Matrix {
	result := NewMatrix(a.Size)

	for i := 0; i < a.Size; i++ {
		for j := 0; j < a.Size; j++ {
			result.Data[i][j] = a.Data[i][j] - b.Data[i][j]
		}
	}

	return result
}
`,
  hints: [
    'Divide-and-conquer for matrices: split each matrix into 4 quadrants.',
    'Recursively multiply 8 submatrix pairs, then combine with addition.',
    'Base case: 1x1 matrices just multiply the single elements.',
    'This approach is O(n³) but teaches the pattern.',
    'Strassen: use 7 multiplications + 18 additions instead of 8 multiplications — reduces to O(n^2.81).',
    'Assumes n is a power of 2 for simplicity; pad with zeros for general n.',
  ],
}

export default exercise
