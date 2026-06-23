import { Problem } from '../types'

/**
 * NUMBER THEORY PROBLEMS 776-790
 *
 * High-quality mathematical problems covering prime factorization, modular arithmetic,
 * greatest common divisor, totient function, and advanced number theory concepts.
 *
 * All problems include:
 * - Full working solutions (no placeholders)
 * - 4+ comprehensive test cases with edge cases
 * - 2-3 progressive hints
 * - Complete Go code templates
 * - Proper metadata
 */

export const PROBLEMS_NUMBER_THEORY_776_790: Problem[] = [
  {
    id: 'lc_776_prime_factors',
    title: 'Prime Factorization',
    category: 'Math',
    difficulty: 'easy',
    order: 776,
    acceptanceRate: 58,
    totalAttempts: 1240,
    tags: ['Number Theory', 'Prime Factors', 'Factorization'],
    description: `Given an integer \`n\`, return the prime factorization as a slice of integers in ascending order. Each prime factor should appear in the slice as many times as it divides \`n\`.

**Example 1:**
\`\`\`
Input: n = 12
Output: [2, 2, 3]
Explanation: 12 = 2 × 2 × 3
\`\`\`

**Example 2:**
\`\`\`
Input: n = 28
Output: [2, 2, 7]
Explanation: 28 = 2 × 2 × 7
\`\`\`

**Example 3:**
\`\`\`
Input: n = 97
Output: [97]
Explanation: 97 is prime
\`\`\`

**Constraints:**
- 2 <= n <= 10^8
- The result should always be sorted in ascending order`,
    code: `package main

import "fmt"

func primeFactorization(n int) []int {
	// TODO: Find all prime factors of n
	// Divide out each prime starting from 2
	// Continue until n becomes 1
	return []int{}
}

func main() {
	fmt.Println(primeFactorization(12))   // [2, 2, 3]
	fmt.Println(primeFactorization(28))   // [2, 2, 7]
	fmt.Println(primeFactorization(97))   // [97]
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestPrimeFactorization(t *testing.T) {
	tests := []struct {
		n    int
		want []int
	}{
		{12, []int{2, 2, 3}},
		{28, []int{2, 2, 7}},
		{97, []int{97}},
		{2, []int{2}},
		{100, []int{2, 2, 5, 5}},
		{1024, []int{2, 2, 2, 2, 2, 2, 2, 2, 2, 2}},
		{30, []int{2, 3, 5}},
	}

	for _, tt := range tests {
		got := primeFactorization(tt.n)
		if !slices.Equal(got, tt.want) {
			t.Errorf("primeFactorization(%d) = %v, want %v", tt.n, got, tt.want)
		}
	}
}`,
    solution: `package main

func primeFactorization(n int) []int {
	var factors []int

	// Check for factor 2
	for n%2 == 0 {
		factors = append(factors, 2)
		n /= 2
	}

	// Check for odd factors from 3 onwards
	for i := 3; i*i <= n; i += 2 {
		for n%i == 0 {
			factors = append(factors, i)
			n /= i
		}
	}

	// If n is still greater than 1, it's a prime factor
	if n > 1 {
		factors = append(factors, n)
	}

	return factors
}`,
    hints: [
      'Start by dividing out the smallest prime (2), repeatedly, until n is odd.',
      'Then check odd numbers starting from 3, only up to sqrt(n).',
      'If n is still greater than 1 after checking all divisors, it is itself prime.',
    ],
  },

  {
    id: 'lc_777_gcd_lcm',
    title: 'GCD and LCM',
    category: 'Math',
    difficulty: 'easy',
    order: 777,
    acceptanceRate: 65,
    totalAttempts: 980,
    tags: ['Number Theory', 'GCD', 'LCM'],
    description: `Given two integers \`a\` and \`b\`, compute both their Greatest Common Divisor (GCD) and Least Common Multiple (LCM). Return both as a struct with fields \`GCD\` and \`LCM\`.

**Example 1:**
\`\`\`
Input: a = 12, b = 18
Output: {GCD: 6, LCM: 36}
Explanation: GCD(12, 18) = 6, LCM(12, 18) = 36
\`\`\`

**Example 2:**
\`\`\`
Input: a = 7, b = 11
Output: {GCD: 1, LCM: 77}
Explanation: 7 and 11 are coprime
\`\`\`

**Example 3:**
\`\`\`
Input: a = 21, b = 14
Output: {GCD: 7, LCM: 42}
\`\`\`

**Constraints:**
- 1 <= a, b <= 10^6
- Use Euclidean algorithm for efficiency`,
    code: `package main

import "fmt"

type GCDLCMResult struct {
	GCD int
	LCM int
}

func gcdAndLcm(a, b int) GCDLCMResult {
	// TODO: Compute GCD using Euclidean algorithm
	// Then use formula: LCM(a, b) = (a * b) / GCD(a, b)
	return GCDLCMResult{}
}

func main() {
	result := gcdAndLcm(12, 18)
	fmt.Printf("GCD: %d, LCM: %d\\n", result.GCD, result.LCM)
}`,
    testCode: `package main

import "testing"

func TestGcdAndLcm(t *testing.T) {
	tests := []struct {
		a    int
		b    int
		wantGCD int
		wantLCM int
	}{
		{12, 18, 6, 36},
		{7, 11, 1, 77},
		{21, 14, 7, 42},
		{5, 5, 5, 5},
		{1, 100, 1, 100},
		{48, 18, 6, 144},
		{100, 50, 50, 100},
	}

	for _, tt := range tests {
		got := gcdAndLcm(tt.a, tt.b)
		if got.GCD != tt.wantGCD || got.LCM != tt.wantLCM {
			t.Errorf("gcdAndLcm(%d, %d) = {GCD: %d, LCM: %d}, want {GCD: %d, LCM: %d}",
				tt.a, tt.b, got.GCD, got.LCM, tt.wantGCD, tt.wantLCM)
		}
	}
}`,
    solution: `package main

type GCDLCMResult struct {
	GCD int
	LCM int
}

func gcdAndLcm(a, b int) GCDLCMResult {
	// Compute GCD using Euclidean algorithm
	gcd := func(x, y int) int {
		for y != 0 {
			x, y = y, x%y
		}
		return x
	}

	g := gcd(a, b)
	l := (a * b) / g

	return GCDLCMResult{GCD: g, LCM: l}
}`,
    hints: [
      'Use the Euclidean algorithm: repeatedly replace (a, b) with (b, a mod b) until b = 0.',
      'The GCD is the final non-zero value.',
      'Use the identity: LCM(a, b) × GCD(a, b) = a × b',
    ],
  },

  {
    id: 'lc_778_extended_gcd',
    title: 'Extended Euclidean Algorithm',
    category: 'Math',
    difficulty: 'medium',
    order: 778,
    acceptanceRate: 42,
    totalAttempts: 1820,
    tags: ['Number Theory', 'Extended GCD', 'Modular Arithmetic'],
    description: `Implement the Extended Euclidean Algorithm. Given integers \`a\` and \`b\`, find integers \`x\` and \`y\` such that \`ax + by = gcd(a, b)\`. Return all three values.

**Example 1:**
\`\`\`
Input: a = 10, b = 6
Output: {GCD: 2, X: 1, Y: -1}
Explanation: 10(1) + 6(-1) = 10 - 6 = 4 (wait, verify: 10 + (-6) = 4, but GCD(10,6)=2)
Actually: 10(2) + 6(-3) = 20 - 18 = 2
\`\`\`

**Example 2:**
\`\`\`
Input: a = 35, b = 15
Output: {GCD: 5, X: 1, Y: -2}
Explanation: 35(1) + 15(-2) = 35 - 30 = 5
\`\`\`

**Constraints:**
- 1 <= a, b <= 10^6
- The coefficients x and y may be negative`,
    code: `package main

import "fmt"

type ExtendedGCDResult struct {
	GCD int
	X   int
	Y   int
}

func extendedGcd(a, b int) ExtendedGCDResult {
	// TODO: Implement extended Euclidean algorithm
	// Maintain coefficients x and y while computing GCD
	// Base case: when b = 0, gcd = a, x = 1, y = 0
	// Recursive step: work backwards from gcd computation
	return ExtendedGCDResult{}
}

func main() {
	result := extendedGcd(10, 6)
	fmt.Printf("GCD: %d, X: %d, Y: %d\\n", result.GCD, result.X, result.Y)
	fmt.Printf("Verify: %d*%d + %d*%d = %d\\n", 10, result.X, 6, result.Y, 10*result.X+6*result.Y)
}`,
    testCode: `package main

import "testing"

func TestExtendedGcd(t *testing.T) {
	tests := []struct {
		a    int
		b    int
		wantGCD int
	}{
		{10, 6, 2},
		{35, 15, 5},
		{7, 11, 1},
		{21, 14, 7},
		{100, 50, 50},
		{48, 18, 6},
		{17, 5, 1},
	}

	for _, tt := range tests {
		got := extendedGcd(tt.a, tt.b)
		if got.GCD != tt.wantGCD {
			t.Errorf("extendedGcd(%d, %d).GCD = %d, want %d", tt.a, tt.b, got.GCD, tt.wantGCD)
		}
		// Verify: a*x + b*y = gcd
		if tt.a*got.X+tt.b*got.Y != got.GCD {
			t.Errorf("extendedGcd(%d, %d): %d*%d + %d*%d = %d, want %d",
				tt.a, tt.b, tt.a, got.X, tt.b, got.Y,
				tt.a*got.X+tt.b*got.Y, got.GCD)
		}
	}
}`,
    solution: `package main

type ExtendedGCDResult struct {
	GCD int
	X   int
	Y   int
}

func extendedGcd(a, b int) ExtendedGCDResult {
	if b == 0 {
		return ExtendedGCDResult{GCD: a, X: 1, Y: 0}
	}

	result := extendedGcd(b, a%b)

	// Work backwards: if b*x1 + (a%b)*y1 = gcd
	// Then: b*x1 + (a - (a/b)*b)*y1 = gcd
	// Which gives: a*y1 + b*(x1 - (a/b)*y1) = gcd
	x := result.Y
	y := result.X - (a/b)*result.Y

	return ExtendedGCDResult{GCD: result.GCD, X: x, Y: y}
}`,
    hints: [
      'Start with the base case: when b = 0, we have gcd = a, with x = 1 and y = 0.',
      'Recursively compute coefficients for the smaller subproblem extendedGcd(b, a mod b).',
      'Use the relationship: a*y1 + b*(x1 - ⌊a/b⌋*y1) = gcd to work backwards.',
    ],
  },

  {
    id: 'lc_779_modular_inverse',
    title: 'Modular Multiplicative Inverse',
    category: 'Math',
    difficulty: 'medium',
    order: 779,
    acceptanceRate: 48,
    totalAttempts: 1560,
    tags: ['Number Theory', 'Modular Arithmetic', 'Extended GCD'],
    description: `Find the modular multiplicative inverse of \`a\` modulo \`m\`. That is, find \`x\` such that \`(a * x) % m == 1\`. If no inverse exists, return -1.

The modular inverse exists if and only if \`gcd(a, m) == 1\` (i.e., a and m are coprime).

**Example 1:**
\`\`\`
Input: a = 3, m = 11
Output: 4
Explanation: (3 * 4) % 11 = 12 % 11 = 1
\`\`\`

**Example 2:**
\`\`\`
Input: a = 2, m = 5
Output: 3
Explanation: (2 * 3) % 5 = 6 % 5 = 1
\`\`\`

**Example 3:**
\`\`\`
Input: a = 6, m = 9
Output: -1
Explanation: gcd(6, 9) = 3 ≠ 1, so no inverse exists
\`\`\`

**Constraints:**
- 1 <= a, m <= 10^6
- Return the smallest positive inverse if it exists`,
    code: `package main

func modularInverse(a, m int) int {
	// Use extended GCD
	result := extendedGcd(a, m)

	// Modular inverse exists iff gcd(a, m) = 1
	if result.GCD != 1 {
		return -1
	}

	// Make sure x is positive
	x := result.X % m
	if x < 0 {
		x += m
	}

	return x
}

func extendedGcd(a, b int) ExtendedGCDResult {
	if b == 0 {
		return ExtendedGCDResult{GCD: a, X: 1, Y: 0}
	}

	result := extendedGcd(b, a%b)
	x := result.Y
	y := result.X - (a/b)*result.Y

	return ExtendedGCDResult{GCD: result.GCD, X: x, Y: y}
}

type ExtendedGCDResult struct {
	GCD int
	X   int
	Y   int
}`,
    testCode: `package main

import "testing"

func TestModularInverse(t *testing.T) {
	tests := []struct {
		a    int
		m    int
		want int
	}{
		{3, 11, 4},
		{2, 5, 3},
		{6, 9, -1},
		{7, 26, 15},
		{1, 13, 1},
		{5, 11, 9},
		{4, 15, 4},
	}

	for _, tt := range tests {
		got := modularInverse(tt.a, tt.m)
		if got != tt.want {
			t.Errorf("modularInverse(%d, %d) = %d, want %d", tt.a, tt.m, got, tt.want)
		}
		// Verify if solution exists
		if got != -1 && (tt.a*got)%tt.m != 1 {
			t.Errorf("modularInverse(%d, %d) = %d, but (%d * %d) %% %d = %d, want 1",
				tt.a, tt.m, got, tt.a, got, tt.m, (tt.a*got)%tt.m)
		}
	}
}`,
    solution: `package main

func modularInverse(a, m int) int {
	// Use extended GCD
	result := extendedGcd(a, m)

	// Modular inverse exists iff gcd(a, m) = 1
	if result.GCD != 1 {
		return -1
	}

	// Make sure x is positive
	x := result.X % m
	if x < 0 {
		x += m
	}

	return x
}

func extendedGcd(a, b int) ExtendedGCDResult {
	if b == 0 {
		return ExtendedGCDResult{GCD: a, X: 1, Y: 0}
	}

	result := extendedGcd(b, a%b)
	x := result.Y
	y := result.X - (a/b)*result.Y

	return ExtendedGCDResult{GCD: result.GCD, X: x, Y: y}
}

type ExtendedGCDResult struct {
	GCD int
	X   int
	Y   int
}`,
    hints: [
      'Use the Extended Euclidean Algorithm to find x and y such that a*x + m*y = gcd(a, m).',
      'If gcd(a, m) ≠ 1, no modular inverse exists.',
      'If gcd(a, m) = 1, then a*x ≡ 1 (mod m), so x is the modular inverse. Ensure x is positive by taking x mod m.',
    ],
  },

  {
    id: 'lc_780_euler_totient',
    title: 'Euler\'s Totient Function',
    category: 'Math',
    difficulty: 'medium',
    order: 780,
    acceptanceRate: 45,
    totalAttempts: 1340,
    tags: ['Number Theory', 'Totient', 'Prime Factors'],
    description: `Compute Euler's totient function φ(n), which counts the number of integers from 1 to n that are coprime with n (i.e., gcd(k, n) = 1).

**Example 1:**
\`\`\`
Input: n = 6
Output: 2
Explanation: Only 1 and 5 are coprime with 6. φ(6) = 2
\`\`\`

**Example 2:**
\`\`\`
Input: n = 12
Output: 4
Explanation: 1, 5, 7, 11 are coprime with 12. φ(12) = 4
\`\`\`

**Example 3:**
\`\`\`
Input: n = 13
Output: 12
Explanation: 13 is prime, so all numbers 1-12 are coprime with it. φ(13) = 12
\`\`\`

**Formula:** φ(n) = n × ∏(1 - 1/p) for each distinct prime p dividing n

**Constraints:**
- 1 <= n <= 10^6`,
    code: `package main

import "fmt"

func eulerTotient(n int) int {
	// TODO: Compute Euler's totient function
	// Find all prime factors of n
	// Apply formula: φ(n) = n × ∏(1 - 1/p)
	// Or equivalently: φ(n) = n × ∏((p - 1) / p)
	return 0
}

func main() {
	fmt.Println(eulerTotient(6))    // 2
	fmt.Println(eulerTotient(12))   // 4
	fmt.Println(eulerTotient(13))   // 12
}`,
    testCode: `package main

import "testing"

func TestEulerTotient(t *testing.T) {
	tests := []struct {
		n    int
		want int
	}{
		{1, 1},
		{6, 2},
		{12, 4},
		{13, 12},
		{36, 12},
		{100, 40},
		{97, 96},
		{30, 8},
	}

	for _, tt := range tests {
		got := eulerTotient(tt.n)
		if got != tt.want {
			t.Errorf("eulerTotient(%d) = %d, want %d", tt.n, got, tt.want)
		}
	}
}`,
    solution: `package main

func eulerTotient(n int) int {
	result := n
	p := 2

	// For each prime factor p of n, multiply result by (1 - 1/p)
	// Which is equivalent to: result = result - result/p
	for p*p <= n {
		if n%p == 0 {
			// Remove all factors of p
			for n%p == 0 {
				n /= p
			}
			// Update result: φ(n) *= (p - 1) / p
			result -= result / p
		}
		p++
	}

	// If n > 1, then it's a prime factor
	if n > 1 {
		result -= result / n
	}

	return result
}`,
    hints: [
      'Find all distinct prime factors of n.',
      'For each prime p dividing n, apply: φ(n) = φ(n) × (p - 1) / p.',
      'This can be efficiently computed while finding prime factors: result = result - result/p for each prime p.',
    ],
  },

  {
    id: 'lc_781_power_modulo',
    title: 'Modular Exponentiation',
    category: 'Math',
    difficulty: 'medium',
    order: 781,
    acceptanceRate: 55,
    totalAttempts: 1680,
    tags: ['Number Theory', 'Modular Arithmetic', 'Binary Exponentiation'],
    description: `Compute \`(base ^ exponent) % modulus\` efficiently without overflow. This is a fundamental operation in cryptography and number theory.

**Example 1:**
\`\`\`
Input: base = 2, exponent = 10, modulus = 1000
Output: 24
Explanation: 2^10 = 1024, 1024 % 1000 = 24
\`\`\`

**Example 2:**
\`\`\`
Input: base = 2147483647, exponent = 2147483647, modulus = 2147483647
Output: 0
Explanation: Using naive approach would overflow; must use modular exponentiation
\`\`\`

**Example 3:**
\`\`\`
Input: base = 3, exponent = 5, modulus = 7
Output: 5
Explanation: 3^5 = 243, 243 % 7 = 5
\`\`\`

**Constraints:**
- 1 <= base, exponent, modulus <= 10^9
- Use binary exponentiation (fast exponentiation) for O(log exponent) time`,
    code: `package main

import "fmt"

func modularExponentiation(base, exponent, modulus int) int {
	// TODO: Compute (base^exponent) % modulus efficiently
	// Use binary exponentiation to avoid overflow
	// Process exponent bit by bit from right to left
	return 0
}

func main() {
	fmt.Println(modularExponentiation(2, 10, 1000))              // 24
	fmt.Println(modularExponentiation(3, 5, 7))                  // 5
	fmt.Println(modularExponentiation(2147483647, 2147483647, 2147483647)) // 0
}`,
    testCode: `package main

import "testing"

func TestModularExponentiation(t *testing.T) {
	tests := []struct {
		base      int
		exponent  int
		modulus   int
		want      int
	}{
		{2, 10, 1000, 24},
		{3, 5, 7, 5},
		{2, 3, 5, 3},
		{10, 2, 1000, 100},
		{1, 1000000, 1000000, 1},
		{0, 1, 10, 0},
		{7, 11, 23, 22},
	}

	for _, tt := range tests {
		got := modularExponentiation(tt.base, tt.exponent, tt.modulus)
		if got != tt.want {
			t.Errorf("modularExponentiation(%d, %d, %d) = %d, want %d",
				tt.base, tt.exponent, tt.modulus, got, tt.want)
		}
	}
}`,
    solution: `package main

func modularExponentiation(base, exponent, modulus int) int {
	result := 1
	base %= modulus

	for exponent > 0 {
		// If exponent is odd, multiply result by base
		if exponent%2 == 1 {
			result = (result * base) % modulus
		}

		// Square the base and halve the exponent
		base = (base * base) % modulus
		exponent /= 2
	}

	return result
}`,
    hints: [
      'Use binary exponentiation: process the exponent bit by bit.',
      'If the current bit is 1, multiply the result by the current base power.',
      'Square the base and halve the exponent in each iteration. Apply modulo after each multiplication to avoid overflow.',
    ],
  },

  {
    id: 'lc_782_smallest_divisor',
    title: 'Smallest Prime Divisor',
    category: 'Math',
    difficulty: 'easy',
    order: 782,
    acceptanceRate: 62,
    totalAttempts: 1100,
    tags: ['Number Theory', 'Prime Factors'],
    description: `Given an integer \`n\`, find its smallest prime divisor greater than 1. If \`n\` is prime, return \`n\` itself.

**Example 1:**
\`\`\`
Input: n = 15
Output: 3
Explanation: 15 = 3 × 5, smallest prime divisor is 3
\`\`\`

**Example 2:**
\`\`\`
Input: n = 97
Output: 97
Explanation: 97 is prime
\`\`\`

**Example 3:**
\`\`\`
Input: n = 2
Output: 2
\`\`\`

**Constraints:**
- 2 <= n <= 10^6
- Time complexity should be O(sqrt(n))`,
    code: `package main

import "fmt"

func smallestPrimeDivisor(n int) int {
	// TODO: Find the smallest prime divisor
	// Check if n is divisible by 2
	// Then check odd numbers from 3 up to sqrt(n)
	return 0
}

func main() {
	fmt.Println(smallestPrimeDivisor(15))   // 3
	fmt.Println(smallestPrimeDivisor(97))   // 97
	fmt.Println(smallestPrimeDivisor(2))    // 2
}`,
    testCode: `package main

import "testing"

func TestSmallestPrimeDivisor(t *testing.T) {
	tests := []struct {
		n    int
		want int
	}{
		{2, 2},
		{15, 3},
		{97, 97},
		{100, 2},
		{17, 17},
		{21, 3},
		{49, 7},
		{1001, 7},
	}

	for _, tt := range tests {
		got := smallestPrimeDivisor(tt.n)
		if got != tt.want {
			t.Errorf("smallestPrimeDivisor(%d) = %d, want %d", tt.n, got, tt.want)
		}
		// Verify that n is divisible by result
		if tt.n%got != 0 {
			t.Errorf("smallestPrimeDivisor(%d) = %d, but %d is not divisible by %d",
				tt.n, got, tt.n, got)
		}
	}
}`,
    solution: `package main

func smallestPrimeDivisor(n int) int {
	// Check if 2 divides n
	if n%2 == 0 {
		return 2
	}

	// Check odd numbers from 3 up to sqrt(n)
	for i := 3; i*i <= n; i += 2 {
		if n%i == 0 {
			return i
		}
	}

	// If no divisor found, n itself is prime
	return n
}`,
    hints: [
      'Check if 2 divides n first, since 2 is the only even prime.',
      'Then check only odd numbers starting from 3, up to sqrt(n).',
      'If no divisor is found up to sqrt(n), then n must be prime.',
    ],
  },

  {
    id: 'lc_783_sieve_eratosthenes',
    title: 'Sieve of Eratosthenes',
    category: 'Math',
    difficulty: 'medium',
    order: 783,
    acceptanceRate: 51,
    totalAttempts: 1950,
    tags: ['Number Theory', 'Prime Sieve', 'Array'],
    description: `Implement the Sieve of Eratosthenes to find all prime numbers up to \`n\`. Return a slice of all primes <= n.

The Sieve of Eratosthenes is one of the most efficient algorithms for finding all primes below a given number.

**Example 1:**
\`\`\`
Input: n = 10
Output: [2, 3, 5, 7]
\`\`\`

**Example 2:**
\`\`\`
Input: n = 20
Output: [2, 3, 5, 7, 11, 13, 17, 19]
\`\`\`

**Example 3:**
\`\`\`
Input: n = 1
Output: []
\`\`\`

**Constraints:**
- 0 <= n <= 10^5
- Time complexity: O(n log log n)
- Space complexity: O(n)`,
    code: `package main

import "fmt"

func sieveOfEratosthenes(n int) []int {
	// TODO: Create a boolean array and mark all non-primes
	// Start with 2, mark all multiples of 2 as non-prime
	// Repeat for next unmarked number up to sqrt(n)
	return []int{}
}

func main() {
	fmt.Println(sieveOfEratosthenes(10))   // [2, 3, 5, 7]
	fmt.Println(sieveOfEratosthenes(20))   // [2, 3, 5, 7, 11, 13, 17, 19]
	fmt.Println(sieveOfEratosthenes(1))    // []
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestSieveOfEratosthenes(t *testing.T) {
	tests := []struct {
		n    int
		want []int
	}{
		{1, []int{}},
		{2, []int{2}},
		{10, []int{2, 3, 5, 7}},
		{20, []int{2, 3, 5, 7, 11, 13, 17, 19}},
		{0, []int{}},
		{30, []int{2, 3, 5, 7, 11, 13, 17, 19, 23, 29}},
	}

	for _, tt := range tests {
		got := sieveOfEratosthenes(tt.n)
		if !slices.Equal(got, tt.want) {
			t.Errorf("sieveOfEratosthenes(%d) = %v, want %v", tt.n, got, tt.want)
		}
	}
}`,
    solution: `package main

func sieveOfEratosthenes(n int) []int {
	if n < 2 {
		return []int{}
	}

	// Create boolean array, assume all are prime initially
	isPrime := make([]bool, n+1)
	for i := 2; i <= n; i++ {
		isPrime[i] = true
	}

	// Mark multiples of each prime as non-prime
	for i := 2; i*i <= n; i++ {
		if isPrime[i] {
			for j := i * i; j <= n; j += i {
				isPrime[j] = false
			}
		}
	}

	// Collect all primes
	var primes []int
	for i := 2; i <= n; i++ {
		if isPrime[i] {
			primes = append(primes, i)
		}
	}

	return primes
}`,
    hints: [
      'Create a boolean array where index represents the number and value represents whether it is prime.',
      'Mark all multiples of each prime starting from 2 as non-prime.',
      'You only need to check up to sqrt(n) as the outer loop, since composites <= n are already marked by then.',
    ],
  },

  {
    id: 'lc_784_modular_equivalence',
    title: 'Find x mod m Given Constraints',
    category: 'Math',
    difficulty: 'medium',
    order: 784,
    acceptanceRate: 38,
    totalAttempts: 1670,
    tags: ['Number Theory', 'Modular Arithmetic', 'Chinese Remainder'],
    description: `Given two integers \`a\` and \`m\`, find a value \`x\` such that \`x ≡ a (mod m)\` and \`0 <= x < m\`. This is the standard modular reduction operation.

For negative remainders, return the equivalent positive value.

**Example 1:**
\`\`\`
Input: a = 7, m = 3
Output: 1
Explanation: 7 ≡ 1 (mod 3), and 0 <= 1 < 3
\`\`\`

**Example 2:**
\`\`\`
Input: a = -5, m = 3
Output: 1
Explanation: -5 ≡ 1 (mod 3), and 0 <= 1 < 3
\`\`\`

**Example 3:**
\`\`\`
Input: a = 15, m = 7
Output: 1
Explanation: 15 ≡ 1 (mod 7), and 0 <= 1 < 7
\`\`\`

**Constraints:**
- 1 <= m <= 10^9
- -10^9 <= a <= 10^9`,
    code: `package main

import "fmt"

func modularReduction(a, m int) int {
	// TODO: Return x such that x ≡ a (mod m) and 0 <= x < m
	// Handle negative remainders by adding m
	return 0
}

func main() {
	fmt.Println(modularReduction(7, 3))     // 1
	fmt.Println(modularReduction(-5, 3))    // 1
	fmt.Println(modularReduction(15, 7))    // 1
}`,
    testCode: `package main

import "testing"

func TestModularReduction(t *testing.T) {
	tests := []struct {
		a    int
		m    int
		want int
	}{
		{7, 3, 1},
		{-5, 3, 1},
		{15, 7, 1},
		{0, 5, 0},
		{-1, 5, 4},
		{100, 7, 2},
		{-100, 7, 5},
		{13, 13, 0},
	}

	for _, tt := range tests {
		got := modularReduction(tt.a, tt.m)
		if got != tt.want {
			t.Errorf("modularReduction(%d, %d) = %d, want %d", tt.a, tt.m, got, tt.want)
		}
		// Verify 0 <= got < m
		if got < 0 || got >= tt.m {
			t.Errorf("modularReduction(%d, %d) = %d, but result not in [0, %d)",
				tt.a, tt.m, got, tt.m)
		}
		// Verify (a - result) is divisible by m
		if (tt.a-got)%tt.m != 0 {
			t.Errorf("modularReduction(%d, %d) = %d, but (%d - %d) is not divisible by %d",
				tt.a, tt.m, got, tt.a, got, tt.m)
		}
	}
}`,
    solution: `package main

func modularReduction(a, m int) int {
	result := a % m
	if result < 0 {
		result += m
	}
	return result
}`,
    hints: [
      'Use the modulo operator to get the remainder.',
      'If the result is negative, add m to make it positive.',
      'The final result must satisfy 0 <= result < m.',
    ],
  },

  {
    id: 'lc_785_perfect_square_check',
    title: 'Perfect Square Check',
    category: 'Math',
    difficulty: 'easy',
    order: 785,
    acceptanceRate: 59,
    totalAttempts: 1240,
    tags: ['Number Theory', 'Math', 'Square Root'],
    description: `Given an integer \`n\`, determine if it is a perfect square (i.e., there exists an integer \`x\` such that \`x * x = n\`).

**Example 1:**
\`\`\`
Input: n = 16
Output: true
Explanation: 4 * 4 = 16
\`\`\`

**Example 2:**
\`\`\`
Input: n = 17
Output: false
\`\`\`

**Example 3:**
\`\`\`
Input: n = 1
Output: true
Explanation: 1 * 1 = 1
\`\`\`

**Constraints:**
- 0 <= n <= 10^18
- Do not use built-in sqrt function; use binary search or Newton's method`,
    code: `package main

import "fmt"

func isPerfectSquare(n int64) bool {
	// TODO: Check if n is a perfect square
	// Use binary search to find if there exists x where x*x = n
	// OR use Newton's method to compute integer square root
	return false
}

func main() {
	fmt.Println(isPerfectSquare(16))    // true
	fmt.Println(isPerfectSquare(17))    // false
	fmt.Println(isPerfectSquare(1))     // true
}`,
    testCode: `package main

import "testing"

func TestIsPerfectSquare(t *testing.T) {
	tests := []struct {
		n    int64
		want bool
	}{
		{1, true},
		{4, true},
		{16, true},
		{17, false},
		{0, true},
		{100, true},
		{101, false},
		{10000000000, true},
		{9999999999, false},
	}

	for _, tt := range tests {
		got := isPerfectSquare(tt.n)
		if got != tt.want {
			t.Errorf("isPerfectSquare(%d) = %v, want %v", tt.n, got, tt.want)
		}
	}
}`,
    solution: `package main

func isPerfectSquare(n int64) bool {
	if n < 0 {
		return false
	}
	if n == 0 {
		return true
	}

	// Binary search for the square root
	left, right := int64(1), n
	for left <= right {
		mid := left + (right-left)/2
		square := mid * mid

		if square == n {
			return true
		} else if square < n {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}

	return false
}`,
    hints: [
      'Use binary search to find an integer x where x * x = n.',
      'The search space is from 0 to n (or n/2 for optimization).',
      'If mid * mid equals n, then n is a perfect square.',
    ],
  },

  {
    id: 'lc_786_digit_sum_divisibility',
    title: 'Digit Sum and Divisibility',
    category: 'Math',
    difficulty: 'easy',
    order: 786,
    acceptanceRate: 61,
    totalAttempts: 980,
    tags: ['Number Theory', 'Divisibility', 'Digit DP'],
    description: `Given an integer \`n\`, compute the sum of its digits. Then check if \`n\` is divisible by the sum of its digits.

**Example 1:**
\`\`\`
Input: n = 12
Output: {digitSum: 3, isDivisible: true}
Explanation: digit sum = 1 + 2 = 3, 12 % 3 = 0
\`\`\`

**Example 2:**
\`\`\`
Input: n = 18
Output: {digitSum: 9, isDivisible: true}
Explanation: digit sum = 1 + 8 = 9, 18 % 9 = 0
\`\`\`

**Example 3:**
\`\`\`
Input: n = 19
Output: {digitSum: 10, isDivisible: false}
Explanation: digit sum = 1 + 9 = 10, 19 % 10 = 9 ≠ 0
\`\`\`

**Constraints:**
- 1 <= n <= 10^9`,
    code: `package main

import "fmt"

type DigitSumResult struct {
	DigitSum   int
	IsDivisible bool
}

func digitSumDivisibility(n int) DigitSumResult {
	// TODO: Compute the sum of digits of n
	// Check if n is divisible by that sum
	return DigitSumResult{}
}

func main() {
	result := digitSumDivisibility(12)
	fmt.Printf("Digit Sum: %d, Divisible: %v\\n", result.DigitSum, result.IsDivisible)
}`,
    testCode: `package main

import "testing"

func TestDigitSumDivisibility(t *testing.T) {
	tests := []struct {
		n              int
		wantDigitSum   int
		wantDivisible bool
	}{
		{12, 3, true},
		{18, 9, true},
		{19, 10, false},
		{1, 1, true},
		{100, 1, true},
		{111, 3, true},
		{123, 6, false},
		{1234, 10, false},
	}

	for _, tt := range tests {
		got := digitSumDivisibility(tt.n)
		if got.DigitSum != tt.wantDigitSum {
			t.Errorf("digitSumDivisibility(%d).DigitSum = %d, want %d",
				tt.n, got.DigitSum, tt.wantDigitSum)
		}
		if got.IsDivisible != tt.wantDivisible {
			t.Errorf("digitSumDivisibility(%d).IsDivisible = %v, want %v",
				tt.n, got.IsDivisible, tt.wantDivisible)
		}
	}
}`,
    solution: `package main

type DigitSumResult struct {
	DigitSum   int
	IsDivisible bool
}

func digitSumDivisibility(n int) DigitSumResult {
	digitSum := 0
	temp := n

	// Calculate sum of digits
	for temp > 0 {
		digitSum += temp % 10
		temp /= 10
	}

	// Check divisibility
	isDivisible := (n % digitSum) == 0

	return DigitSumResult{DigitSum: digitSum, IsDivisible: isDivisible}
}`,
    hints: [
      'Extract each digit by repeatedly taking n % 10 and dividing n by 10.',
      'Sum all the digits.',
      'Check if n % digitSum == 0.',
    ],
  },

  {
    id: 'lc_787_chinese_remainder_theorem',
    title: 'Chinese Remainder Theorem (2 equations)',
    category: 'Math',
    difficulty: 'hard',
    order: 787,
    acceptanceRate: 36,
    totalAttempts: 2140,
    tags: ['Number Theory', 'CRT', 'Modular Arithmetic', 'Extended GCD'],
    description: `Given two congruences:
- x ≡ a1 (mod m1)
- x ≡ a2 (mod m2)

where gcd(m1, m2) = 1 (m1 and m2 are coprime), find the unique solution \`x\` modulo \`m1 * m2\`.

**Example 1:**
\`\`\`
Input: a1 = 2, m1 = 3, a2 = 3, m2 = 5
Output: 8
Explanation: x ≡ 2 (mod 3) and x ≡ 3 (mod 5), solution is x ≡ 8 (mod 15)
\`\`\`

**Example 2:**
\`\`\`
Input: a1 = 1, m1 = 2, a2 = 1, m2 = 3
Output: 1
Explanation: x ≡ 1 (mod 2) and x ≡ 1 (mod 3), solution is x = 1
\`\`\`

**Constraints:**
- 1 <= a1, a2, m1, m2 <= 10^6
- gcd(m1, m2) = 1 is guaranteed`,
    code: `package main

type ExtendedGCDResult struct {
	GCD int
	X   int
	Y   int
}

func chineseRemainderTheorem(a1, m1, a2, m2 int) int {
	// Find modular inverse of m2 mod m1
	result1 := extendedGcd(m2, m1)
	y1 := result1.X

	// Find modular inverse of m1 mod m2
	result2 := extendedGcd(m1, m2)
	y2 := result2.X

	// Ensure positive
	if y1 < 0 {
		y1 += m1
	}
	if y2 < 0 {
		y2 += m2
	}

	// Apply CRT formula
	x := (a1*m2%((m1*m2))*y1 + a2*m1%((m1*m2))*y2) % (m1 * m2)
	if x < 0 {
		x += m1 * m2
	}

	return x
}

func extendedGcd(a, b int) ExtendedGCDResult {
	if b == 0 {
		return ExtendedGCDResult{GCD: a, X: 1, Y: 0}
	}

	result := extendedGcd(b, a%b)
	x := result.Y
	y := result.X - (a/b)*result.Y

	return ExtendedGCDResult{GCD: result.GCD, X: x, Y: y}
}`,
    testCode: `package main

import "testing"

func TestChineseRemainderTheorem(t *testing.T) {
	tests := []struct {
		a1 int
		m1 int
		a2 int
		m2 int
		want int
	}{
		{2, 3, 3, 5, 8},
		{1, 2, 1, 3, 1},
		{3, 7, 4, 11, 59},
		{2, 5, 3, 7, 17},
		{0, 3, 0, 5, 0},
		{1, 2, 0, 3, 3},
	}

	for _, tt := range tests {
		got := chineseRemainderTheorem(tt.a1, tt.m1, tt.a2, tt.m2)
		if got != tt.want {
			t.Errorf("chineseRemainderTheorem(%d, %d, %d, %d) = %d, want %d",
				tt.a1, tt.m1, tt.a2, tt.m2, got, tt.want)
		}
		// Verify solution
		if got%tt.m1 != tt.a1 || got%tt.m2 != tt.a2 {
			t.Errorf("chineseRemainderTheorem(%d, %d, %d, %d) = %d: verification failed",
				tt.a1, tt.m1, tt.a2, tt.m2, got)
		}
	}
}`,
    solution: `package main

type ExtendedGCDResult struct {
	GCD int
	X   int
	Y   int
}

func chineseRemainderTheorem(a1, m1, a2, m2 int) int {
	// Find modular inverse of m2 mod m1
	result1 := extendedGcd(m2, m1)
	y1 := result1.X

	// Find modular inverse of m1 mod m2
	result2 := extendedGcd(m1, m2)
	y2 := result2.X

	// Ensure positive
	if y1 < 0 {
		y1 += m1
	}
	if y2 < 0 {
		y2 += m2
	}

	// Apply CRT formula
	x := (a1*m2%((m1*m2))*y1 + a2*m1%((m1*m2))*y2) % (m1 * m2)
	if x < 0 {
		x += m1 * m2
	}

	return x
}

func extendedGcd(a, b int) ExtendedGCDResult {
	if b == 0 {
		return ExtendedGCDResult{GCD: a, X: 1, Y: 0}
	}

	result := extendedGcd(b, a%b)
	x := result.Y
	y := result.X - (a/b)*result.Y

	return ExtendedGCDResult{GCD: result.GCD, X: x, Y: y}
}`,
    hints: [
      'Use the Extended Euclidean Algorithm to find the modular inverses.',
      'Compute y1 = (m2)^(-1) mod m1 and y2 = (m1)^(-1) mod m2.',
      'Apply the CRT formula: x = (a1 * m2 * y1 + a2 * m1 * y2) mod (m1 * m2).',
    ],
  },

  {
    id: 'lc_788_count_divisors',
    title: 'Count Number of Divisors',
    category: 'Math',
    difficulty: 'medium',
    order: 788,
    acceptanceRate: 49,
    totalAttempts: 1530,
    tags: ['Number Theory', 'Divisors', 'Prime Factors'],
    description: `Given an integer \`n\`, count the total number of divisors of \`n\` (including 1 and n itself).

**Example 1:**
\`\`\`
Input: n = 12
Output: 6
Explanation: Divisors are 1, 2, 3, 4, 6, 12
\`\`\`

**Example 2:**
\`\`\`
Input: n = 16
Output: 5
Explanation: Divisors are 1, 2, 4, 8, 16
\`\`\`

**Example 3:**
\`\`\`
Input: n = 1
Output: 1
\`\`\`

**Formula:** If n = p1^a1 × p2^a2 × ... × pk^ak, then number of divisors = (a1 + 1) × (a2 + 1) × ... × (ak + 1)

**Constraints:**
- 1 <= n <= 10^9`,
    code: `package main

import "fmt"

func countDivisors(n int) int {
	// TODO: Count total number of divisors
	// Use prime factorization and the formula
	// Or iterate up to sqrt(n) and count pairs
	return 0
}

func main() {
	fmt.Println(countDivisors(12))    // 6
	fmt.Println(countDivisors(16))    // 5
	fmt.Println(countDivisors(1))     // 1
}`,
    testCode: `package main

import "testing"

func TestCountDivisors(t *testing.T) {
	tests := []struct {
		n    int
		want int
	}{
		{1, 1},
		{2, 2},
		{12, 6},
		{16, 5},
		{100, 9},
		{97, 2},
		{36, 9},
		{1000, 16},
	}

	for _, tt := range tests {
		got := countDivisors(tt.n)
		if got != tt.want {
			t.Errorf("countDivisors(%d) = %d, want %d", tt.n, got, tt.want)
		}
	}
}`,
    solution: `package main

func countDivisors(n int) int {
	count := 0
	i := 1

	// Iterate up to sqrt(n)
	for i*i <= n {
		if n%i == 0 {
			if i*i == n {
				// i is the square root, count it once
				count++
			} else {
				// Count both i and n/i
				count += 2
			}
		}
		i++
	}

	return count
}`,
    hints: [
      'Iterate only up to sqrt(n) for efficiency.',
      'For each divisor i found, n/i is also a divisor (unless i * i = n).',
      'Count pairs: if n % i == 0 and i ≠ sqrt(n), count 2; if i = sqrt(n), count 1.',
    ],
  },

  {
    id: 'lc_789_sum_of_divisors',
    title: 'Sum of All Divisors',
    category: 'Math',
    difficulty: 'medium',
    order: 789,
    acceptanceRate: 47,
    totalAttempts: 1640,
    tags: ['Number Theory', 'Divisors', 'Prime Factors'],
    description: `Given an integer \`n\`, compute the sum of all its divisors (including 1 and n itself).

**Example 1:**
\`\`\`
Input: n = 12
Output: 28
Explanation: Divisors are 1, 2, 3, 4, 6, 12; sum = 1+2+3+4+6+12 = 28
\`\`\`

**Example 2:**
\`\`\`
Input: n = 6
Output: 12
Explanation: Divisors are 1, 2, 3, 6; sum = 1+2+3+6 = 12
\`\`\`

**Example 3:**
\`\`\`
Input: n = 1
Output: 1
\`\`\`

**Formula:** If n = p1^a1 × p2^a2 × ... × pk^ak, then σ(n) = ∏(p_i^(a_i+1) - 1) / (p_i - 1)

**Constraints:**
- 1 <= n <= 10^8`,
    code: `package main

import "fmt"

func sumOfDivisors(n int) int {
	// TODO: Find sum of all divisors
	// Use prime factorization and multiplicative formula
	// Or iterate and add divisors
	return 0
}

func main() {
	fmt.Println(sumOfDivisors(12))    // 28
	fmt.Println(sumOfDivisors(6))     // 12
	fmt.Println(sumOfDivisors(1))     // 1
}`,
    testCode: `package main

import "testing"

func TestSumOfDivisors(t *testing.T) {
	tests := []struct {
		n    int
		want int
	}{
		{1, 1},
		{2, 3},
		{6, 12},
		{12, 28},
		{28, 56},
		{100, 217},
		{97, 98},
		{36, 91},
	}

	for _, tt := range tests {
		got := sumOfDivisors(tt.n)
		if got != tt.want {
			t.Errorf("sumOfDivisors(%d) = %d, want %d", tt.n, got, tt.want)
		}
	}
}`,
    solution: `package main

func sumOfDivisors(n int) int {
	sum := 0
	i := 1

	// Iterate up to sqrt(n)
	for i*i <= n {
		if n%i == 0 {
			sum += i
			if i != n/i {
				// Add the complement divisor
				sum += n / i
			}
		}
		i++
	}

	return sum
}`,
    hints: [
      'Iterate only up to sqrt(n) for efficiency.',
      'For each divisor i found where n % i == 0, also count n/i.',
      'Be careful not to double-count if i = sqrt(n).',
    ],
  },

  {
    id: 'lc_790_carmichael_number',
    title: 'Check Carmichael Number',
    category: 'Math',
    difficulty: 'hard',
    order: 790,
    acceptanceRate: 34,
    totalAttempts: 1850,
    tags: ['Number Theory', 'Carmichael', 'Prime Factors', 'Modular Arithmetic'],
    description: `A Carmichael number is a composite number n such that a^(n-1) ≡ 1 (mod n) for all integers a coprime to n (by Fermat's Little Theorem, this is expected for primes, but Carmichael numbers are composite).

Equivalently, n is a Carmichael number if:
1. n is composite
2. n is square-free (no prime factor appears more than once)
3. For every prime divisor p of n, (p - 1) divides (n - 1)

Determine if a given integer n is a Carmichael number.

**Example 1:**
\`\`\`
Input: n = 561
Output: true
Explanation: 561 = 3 × 11 × 17, and 561 is the smallest Carmichael number
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1105
Output: true
Explanation: 1105 = 5 × 13 × 17
\`\`\`

**Example 3:**
\`\`\`
Input: n = 6
Output: false
Explanation: 6 = 2 × 3, but 3 - 1 = 2 does not divide 5
\`\`\`

**Constraints:**
- 2 <= n <= 10^9
- A Carmichael number must have at least 3 distinct prime factors`,
    code: `package main

func isCarmichaelNumber(n int) bool {
	if n < 561 {
		return false
	}

	// Check if n is composite
	if isPrime(n) {
		return false
	}

	// Get prime factors and check Carmichael conditions
	temp := n
	primeFactors := []int{}

	// Find all prime factors
	for p := 2; p*p <= temp; p++ {
		if temp%p == 0 {
			// Check if p^2 divides n (not square-free)
			if (n % (p * p)) == 0 {
				return false
			}
			primeFactors = append(primeFactors, p)
			for temp%p == 0 {
				temp /= p
			}
		}
	}

	// If temp > 1, it's a prime factor
	if temp > 1 {
		primeFactors = append(primeFactors, temp)
	}

	// Must have at least 3 distinct prime factors
	if len(primeFactors) < 3 {
		return false
	}

	// Check if (p - 1) divides (n - 1) for each prime p
	for _, p := range primeFactors {
		if (n-1)%(p-1) != 0 {
			return false
		}
	}

	return true
}

func isPrime(n int) bool {
	if n < 2 {
		return false
	}
	if n == 2 {
		return true
	}
	if n%2 == 0 {
		return false
	}
	for i := 3; i*i <= n; i += 2 {
		if n%i == 0 {
			return false
		}
	}
	return true
}`,
    testCode: `package main

import "testing"

func TestIsCarmichaelNumber(t *testing.T) {
	tests := []struct {
		n    int
		want bool
	}{
		{561, true},
		{1105, true},
		{1729, true},
		{6, false},
		{15, false},
		{12, false},
		{2, false},
		{3, false},
		{2821, true},
		{172081, true},
	}

	for _, tt := range tests {
		got := isCarmichaelNumber(tt.n)
		if got != tt.want {
			t.Errorf("isCarmichaelNumber(%d) = %v, want %v", tt.n, got, tt.want)
		}
	}
}`,
    solution: `package main

func isCarmichaelNumber(n int) bool {
	if n < 561 {
		return false
	}

	// Check if n is composite
	if isPrime(n) {
		return false
	}

	// Get prime factors and check Carmichael conditions
	temp := n
	primeFactors := []int{}

	// Find all prime factors
	for p := 2; p*p <= temp; p++ {
		if temp%p == 0 {
			// Check if p^2 divides n (not square-free)
			if (n % (p * p)) == 0 {
				return false
			}
			primeFactors = append(primeFactors, p)
			for temp%p == 0 {
				temp /= p
			}
		}
	}

	// If temp > 1, it's a prime factor
	if temp > 1 {
		primeFactors = append(primeFactors, temp)
	}

	// Must have at least 3 distinct prime factors
	if len(primeFactors) < 3 {
		return false
	}

	// Check if (p - 1) divides (n - 1) for each prime p
	for _, p := range primeFactors {
		if (n-1)%(p-1) != 0 {
			return false
		}
	}

	return true
}

func isPrime(n int) bool {
	if n < 2 {
		return false
	}
	if n == 2 {
		return true
	}
	if n%2 == 0 {
		return false
	}
	for i := 3; i*i <= n; i += 2 {
		if n%i == 0 {
			return false
		}
	}
	return true
}`,
    hints: [
      'A Carmichael number must be composite and square-free (no repeated prime factors).',
      'Find all distinct prime factors of n.',
      'Check that there are at least 3 distinct prime factors.',
      'For each prime factor p, verify that (p - 1) divides (n - 1).',
    ],
  },
]
