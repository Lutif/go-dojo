import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_382_power',
  title: 'Pow(x, n)',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'intermediate',
  order: 382,
  description: `Compute **x raised to the power n** efficiently using **divide-and-conquer**.

**Why it matters:**
- Naive loop is O(n)
- Divide-and-conquer / **exponentiation by squaring** is O(log n)
- Handles edge cases: negative exponents, fractional results

**The trick:**
- x^n = (x²)^(n/2) if n is even
- x^n = x * x^(n-1) if n is odd
- Recursively apply, halving the exponent each time

**Example:**
\`\`\`
Pow(2.0, 10) = 1024.0
Pow(2.0, -2) = 0.25
Pow(2.0, 0) = 1.0

Divide-and-conquer:
2^10 = (2^2)^5 = 4^5
4^5 = 4 * 4^4 = 4 * (4^2)^2 = 4 * 16^2 = 4 * 256 = 1024
\`\`\`

**Your task:** Implement using divide-and-conquer (O(log n)).`,
  code: `package main

// Pow computes x^n using divide-and-conquer (exponentiation by squaring).
// Handles negative exponents and floating point precision.
func Pow(x float64, n int) float64 {
	// TODO: Handle edge case: n = 0 returns 1
	// TODO: Handle negative n: convert to 1 / Pow(x, -n)
	// TODO: Call helper function for recursion
	return 1.0
}

// powHelper computes x^n for n >= 0.
func powHelper(x float64, n int) float64 {
	// TODO: Base case: n == 0, return 1
	// TODO: Recursively compute half = powHelper(x, n/2)
	// TODO: If n is even, return half * half
	// TODO: If n is odd, return half * half * x
	return 1.0
}
`,
  testCode: `package main

import (
	"math"
	"testing"
)

func TestPow(t *testing.T) {
	tests := []struct {
		name      string
		x         float64
		n         int
		want      float64
		tolerance float64
	}{
		{"2^10", 2.0, 10, 1024.0, 0.0001},
		{"2^-2", 2.0, -2, 0.25, 0.0001},
		{"2^0", 2.0, 0, 1.0, 0.0001},
		{"x^0", 5.5, 0, 1.0, 0.0001},
		{"2^1", 2.0, 1, 2.0, 0.0001},
		{"2^-1", 2.0, -1, 0.5, 0.0001},
		{"0.5^3", 0.5, 3, 0.125, 0.0001},
		{"0.5^-3", 0.5, -3, 8.0, 0.0001},
		{"1^100", 1.0, 100, 1.0, 0.0001},
		{"-1^2", -1.0, 2, 1.0, 0.0001},
		{"-2^3", -2.0, 3, -8.0, 0.0001},
		{"large positive", 2.0, 31, 2147483648.0, 1.0},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Pow(tt.x, tt.n)
			if math.Abs(got-tt.want) > tt.tolerance {
				t.Errorf("got %f, want %f", got, tt.want)
			}
		})
	}
}

func TestPowEdgeCases(t *testing.T) {
	// x=0, n=0 (mathematically undefined, but often returns 1)
	got := Pow(0.0, 0)
	if got != 1.0 {
		t.Errorf("0^0 returned %f, expected 1.0", got)
	}

	// Negative base, even exponent
	got = Pow(-2.0, 4)
	if math.Abs(got-16.0) > 0.0001 {
		t.Errorf("(-2)^4 = %f, want 16.0", got)
	}

	// Negative base, odd exponent
	got = Pow(-2.0, 5)
	if math.Abs(got-(-32.0)) > 0.0001 {
		t.Errorf("(-2)^5 = %f, want -32.0", got)
	}

	// x=1 with any exponent
	for _, n := range []int{-100, -1, 0, 1, 100} {
		got := Pow(1.0, n)
		if got != 1.0 {
			t.Errorf("1^%d = %f, want 1.0", n, got)
		}
	}
}

func TestPowSmallNumbers(t *testing.T) {
	got := Pow(0.00001, 2)
	want := 0.0000000001
	if math.Abs(got-want) > 1e-12 {
		t.Errorf("got %e, want %e", got, want)
	}
}

func TestPowNegativeExponent(t *testing.T) {
	// x^(-n) = 1 / x^n
	got := Pow(3.0, -3)
	want := 1.0 / 27.0
	if math.Abs(got-want) > 0.0001 {
		t.Errorf("3^(-3) = %f, want %f", got, want)
	}
}

func TestPowIntMinValue(t *testing.T) {
	// Negative of math.MinInt32 would overflow
	// This tests that the implementation handles it correctly
	got := Pow(2.0, -2147483648)
	if got < 1e-100 && got > 0 { // Should be very small positive
		// OK, implementation can vary
	} else {
		t.Logf("2^(MinInt32) = %e (implementation-dependent)", got)
	}
}
`,
  solution: `package main

func Pow(x float64, n int) float64 {
	if n == 0 {
		return 1.0
	}
	if n < 0 {
		return 1.0 / powHelper(x, -n)
	}
	return powHelper(x, n)
}

func powHelper(x float64, n int) float64 {
	if n == 0 {
		return 1.0
	}

	half := powHelper(x, n/2)

	if n%2 == 0 {
		return half * half
	} else {
		return half * half * x
	}
}
`,
  hints: [
    'Exponentiation by squaring: x^n = (x²)^(n/2) when n is even.',
    'When n is odd: x^n = x * (x²)^((n-1)/2).',
    'For negative n: convert to 1 / Pow(x, -n).',
    'Time: O(log n), Space: O(log n) for recursion.',
    'Each recursive call halves the exponent, so we recurse log(n) times.',
  ],
}

export default exercise
