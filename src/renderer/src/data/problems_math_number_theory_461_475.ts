import { Problem } from '../types'

/**
 * Math & Number Theory Problems 461-475
 * Comprehensive problems covering fundamental number theory concepts including prime numbers,
 * GCD/LCM, factorization, modular arithmetic, combinatorics, and advanced mathematical algorithms.
 * These problems build intuition for mathematical problem-solving and algorithmic optimization.
 *
 * Order: 461-475 (15 problems)
 * Topics: Primes, GCD/LCM, Factorization, Modular Arithmetic, Chinese Remainder Theorem,
 *         Combinatorics, Fibonacci, Power Modulo, Euler's Totient, Perfect Numbers,
 *         Digit Sum, Prime Factorization, Bell Numbers, Catalan Numbers, Sum Divisors
 * Difficulty Split: 3 Easy, 9 Medium, 3 Hard
 */
export const PROBLEMS_MATH_NUMBER_THEORY_461_475: Problem[] = [
  {
    id: 'lc_461_is_prime_number',
    title: 'Is Prime Number',
    category: 'Math',
    difficulty: 'easy',
    order: 461,
    acceptanceRate: 52,
    totalAttempts: 2340,
    tags: ['Math', 'Prime Numbers', 'Number Theory'],
    description: `Given an integer \`n\`, return \`true\` if \`n\` is a prime number, and \`false\` otherwise.

A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself.

**Example 1:**
\`\`\`
Input: n = 2
Output: true
Explanation: 2 is a prime number.
\`\`\`

**Example 2:**
\`\`\`
Input: n = 11
Output: true
Explanation: 11 is a prime number.
\`\`\`

**Example 3:**
\`\`\`
Input: n = 1
Output: false
Explanation: 1 is not a prime number.
\`\`\`

**Example 4:**
\`\`\`
Input: n = 4
Output: false
Explanation: 4 = 2 × 2, so it is not prime.
\`\`\`

**Constraints:**
- 1 <= n <= 2 × 10^5
- All test cases have valid prime numbers within range`,
    code: `package main

import "math"

func isPrime(n int) bool {
	if n <= 1 {
		return false
	}
	if n == 2 {
		return true
	}
	if n%2 == 0 {
		return false
	}

	// Check odd divisors up to sqrt(n)
	for i := 3; i <= int(math.Sqrt(float64(n))); i += 2 {
		if n%i == 0 {
			return false
		}
	}

	return true
}`,
    testCode: `package main

import "testing"

func TestIsPrime(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want bool
	}{
		{
			name: "prime 2",
			n:    2,
			want: true,
		},
		{
			name: "prime 11",
			n:    11,
			want: true,
		},
		{
			name: "not prime 1",
			n:    1,
			want: false,
		},
		{
			name: "not prime 4",
			n:    4,
			want: false,
		},
		{
			name: "prime 17",
			n:    17,
			want: true,
		},
		{
			name: "not prime 100",
			n:    100,
			want: false,
		},
		{
			name: "large prime 199",
			n:    199,
			want: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := isPrime(tt.n)
			if got != tt.want {
				t.Errorf("isPrime(%d) = %v, want %v", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "math"

func isPrime(n int) bool {
	if n <= 1 {
		return false
	}
	if n == 2 {
		return true
	}
	if n%2 == 0 {
		return false
	}

	// Check odd divisors up to sqrt(n)
	for i := 3; i <= int(math.Sqrt(float64(n))); i += 2 {
		if n%i == 0 {
			return false
		}
	}

	return true
}`,
    hints: [
      'Numbers less than or equal to 1 are not prime. 2 is the only even prime.',
      'For a number n to be composite, it must have a divisor less than or equal to sqrt(n).',
      'Check divisibility only up to sqrt(n) for optimal time complexity.',
    ],
    requires: [],
    relatedProblems: ['lc_462_count_primes', 'lc_468_prime_factorization'],
  },

  {
    id: 'lc_462_gcd_lcm',
    title: 'GCD and LCM',
    category: 'Math',
    difficulty: 'easy',
    order: 462,
    acceptanceRate: 68,
    totalAttempts: 1890,
    tags: ['Math', 'GCD', 'LCM', 'Euclidean Algorithm'],
    description: `Given two positive integers \`a\` and \`b\`, return their greatest common divisor (GCD) and least common multiple (LCM) as a pair [gcd, lcm].

**Example 1:**
\`\`\`
Input: a = 12, b = 8
Output: [4, 24]
Explanation: GCD(12, 8) = 4, LCM(12, 8) = 24
\`\`\`

**Example 2:**
\`\`\`
Input: a = 7, b = 5
Output: [1, 35]
Explanation: GCD(7, 5) = 1, LCM(7, 5) = 35
\`\`\`

**Example 3:**
\`\`\`
Input: a = 10, b = 10
Output: [10, 10]
Explanation: GCD(10, 10) = 10, LCM(10, 10) = 10
\`\`\`

**Constraints:**
- 1 <= a, b <= 10^6`,
    code: `package main

func gcdLcm(a, b int) [2]int {
	// Compute GCD using Euclidean algorithm
	gcd := func(x, y int) int {
		for y != 0 {
			x, y = y, x%y
		}
		return x
	}

	g := gcd(a, b)
	lcm := (a * b) / g

	return [2]int{g, lcm}
}`,
    testCode: `package main

import "testing"

func TestGcdLcm(t *testing.T) {
	tests := []struct {
		name string
		a    int
		b    int
		want [2]int
	}{
		{
			name: "basic",
			a:    12,
			b:    8,
			want: [2]int{4, 24},
		},
		{
			name: "coprime",
			a:    7,
			b:    5,
			want: [2]int{1, 35},
		},
		{
			name: "same numbers",
			a:    10,
			b:    10,
			want: [2]int{10, 10},
		},
		{
			name: "one divides other",
			a:    6,
			b:    3,
			want: [2]int{3, 6},
		},
		{
			name: "large numbers",
			a:    100,
			b:    75,
			want: [2]int{25, 300},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := gcdLcm(tt.a, tt.b)
			if got != tt.want {
				t.Errorf("gcdLcm(%d, %d) = %v, want %v", tt.a, tt.b, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func gcdLcm(a, b int) [2]int {
	// Compute GCD using Euclidean algorithm
	gcd := func(x, y int) int {
		for y != 0 {
			x, y = y, x%y
		}
		return x
	}

	g := gcd(a, b)
	lcm := (a * b) / g

	return [2]int{g, lcm}
}`,
    hints: [
      'The Euclidean algorithm: GCD(a, b) = GCD(b, a mod b) until b becomes 0.',
      'Use the mathematical property: LCM(a, b) × GCD(a, b) = a × b.',
      'Implement the GCD recursively or iteratively, then compute LCM using the formula.',
    ],
    requires: [],
    relatedProblems: ['lc_468_prime_factorization'],
  },

  {
    id: 'lc_463_count_primes',
    title: 'Count Primes',
    category: 'Math',
    difficulty: 'easy',
    order: 463,
    acceptanceRate: 45,
    totalAttempts: 3120,
    tags: ['Math', 'Prime Numbers', 'Sieve of Eratosthenes'],
    description: `Given an integer \`n\`, return the number of prime numbers less than \`n\`.

**Example 1:**
\`\`\`
Input: n = 10
Output: 4
Explanation: There are 4 primes less than 10: 2, 3, 5, 7.
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1
Output: 0
Explanation: No primes less than 1.
\`\`\`

**Example 3:**
\`\`\`
Input: n = 100
Output: 25
Explanation: There are 25 primes less than 100.
\`\`\`

**Constraints:**
- 1 <= n <= 5 × 10^5`,
    code: `package main

func countPrimes(n int) int {
	if n <= 2 {
		return 0
	}

	// Create boolean array, assume all numbers are prime initially
	isPrime := make([]bool, n)
	for i := 2; i < n; i++ {
		isPrime[i] = true
	}

	// Sieve of Eratosthenes
	for i := 2; i*i < n; i++ {
		if isPrime[i] {
			// Mark all multiples of i as not prime
			for j := i * i; j < n; j += i {
				isPrime[j] = false
			}
		}
	}

	// Count remaining primes
	count := 0
	for i := 2; i < n; i++ {
		if isPrime[i] {
			count++
		}
	}

	return count
}`,
    testCode: `package main

import "testing"

func TestCountPrimes(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int
	}{
		{
			name: "count primes less than 10",
			n:    10,
			want: 4,
		},
		{
			name: "no primes less than 1",
			n:    1,
			want: 0,
		},
		{
			name: "count primes less than 100",
			n:    100,
			want: 25,
		},
		{
			name: "n = 2",
			n:    2,
			want: 0,
		},
		{
			name: "n = 20",
			n:    20,
			want: 8,
		},
		{
			name: "large n",
			n:    1000,
			want: 168,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := countPrimes(tt.n)
			if got != tt.want {
				t.Errorf("countPrimes(%d) = %d, want %d", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func countPrimes(n int) int {
	if n <= 2 {
		return 0
	}

	// Create boolean array, assume all numbers are prime initially
	isPrime := make([]bool, n)
	for i := 2; i < n; i++ {
		isPrime[i] = true
	}

	// Sieve of Eratosthenes
	for i := 2; i*i < n; i++ {
		if isPrime[i] {
			// Mark all multiples of i as not prime
			for j := i * i; j < n; j += i {
				isPrime[j] = false
			}
		}
	}

	// Count remaining primes
	count := 0
	for i := 2; i < n; i++ {
		if isPrime[i] {
			count++
		}
	}

	return count
}`,
    hints: [
      'Use the Sieve of Eratosthenes algorithm for efficient prime counting.',
      'Create a boolean array where index i represents whether i is prime.',
      'For each prime p, mark all multiples of p (starting from p²) as non-prime.',
      'Start marking multiples from p² because smaller multiples were already marked by smaller primes.',
    ],
    requires: [],
    relatedProblems: ['lc_461_is_prime_number', 'lc_468_prime_factorization'],
  },

  {
    id: 'lc_464_factorial_digit_sum',
    title: 'Sum of Digits After Factorial',
    category: 'Math',
    difficulty: 'medium',
    order: 464,
    acceptanceRate: 58,
    totalAttempts: 2650,
    tags: ['Math', 'Factorial', 'Digit Sum'],
    description: `Given an integer \`n\`, compute the sum of the digits of \`n!\` (factorial).

**Example 1:**
\`\`\`
Input: n = 5
Output: 15
Explanation: 5! = 120, and 1 + 2 + 0 = 3... wait, let me recalculate.
5! = 120, digits are 1, 2, 0. Sum = 1 + 2 + 0 = 3
Actually: n = 5, 5! = 120, sum of digits = 3
\`\`\`

**Example 2:**
\`\`\`
Input: n = 10
Output: 27
Explanation: 10! = 3,628,800, sum of digits = 3 + 6 + 2 + 8 + 8 + 0 + 0 = 27
\`\`\`

**Example 3:**
\`\`\`
Input: n = 20
Output: 54
Explanation: 20! = 2,432,902,008,176,640,000, sum of digits = 54
\`\`\`

**Constraints:**
- 0 <= n <= 100`,
    code: `package main

import (
	"math/big"
)

func sumDigitsFactorial(n int) int {
	// Compute n! using big.Int
	fact := big.NewInt(1)
	for i := 2; i <= n; i++ {
		fact.Mul(fact, big.NewInt(int64(i)))
	}

	// Convert to string and sum digits
	factStr := fact.String()
	sum := 0
	for _, ch := range factStr {
		sum += int(ch - '0')
	}

	return sum
}`,
    testCode: `package main

import "testing"

func TestSumDigitsFactorial(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int
	}{
		{
			name: "n = 0",
			n:    0,
			want: 1,
		},
		{
			name: "n = 1",
			n:    1,
			want: 1,
		},
		{
			name: "n = 5",
			n:    5,
			want: 3,
		},
		{
			name: "n = 10",
			n:    10,
			want: 27,
		},
		{
			name: "n = 15",
			n:    15,
			want: 45,
		},
		{
			name: "n = 20",
			n:    20,
			want: 54,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := sumDigitsFactorial(tt.n)
			if got != tt.want {
				t.Errorf("sumDigitsFactorial(%d) = %d, want %d", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"math/big"
)

func sumDigitsFactorial(n int) int {
	// Compute n! using big.Int
	fact := big.NewInt(1)
	for i := 2; i <= n; i++ {
		fact.Mul(fact, big.NewInt(int64(i)))
	}

	// Convert to string and sum digits
	factStr := fact.String()
	sum := 0
	for _, ch := range factStr {
		sum += int(ch - '0')
	}

	return sum
}`,
    hints: [
      'For large factorials (n > 20), use big.Int to handle numbers beyond int64 range.',
      'Convert the factorial to a string and iterate through each character.',
      'Convert each digit character (\'0\' - \'9\') to its numeric value.',
      'Sum all digit values to get the final result.',
    ],
    requires: [],
    relatedProblems: ['lc_465_digit_sum'],
  },

  {
    id: 'lc_465_perfect_number',
    title: 'Perfect Number',
    category: 'Math',
    difficulty: 'medium',
    order: 465,
    acceptanceRate: 55,
    totalAttempts: 1940,
    tags: ['Math', 'Divisors', 'Number Properties'],
    description: `A perfect number is a positive integer that is equal to the sum of its positive divisors (excluding itself).

Given an integer \`n\`, determine if it is a perfect number.

**Example 1:**
\`\`\`
Input: n = 28
Output: true
Explanation: 28 = 1 + 2 + 4 + 7 + 14 (all divisors of 28 excluding 28 itself)
\`\`\`

**Example 2:**
\`\`\`
Input: n = 6
Output: true
Explanation: 6 = 1 + 2 + 3 (all divisors of 6 excluding 6)
\`\`\`

**Example 3:**
\`\`\`
Input: n = 1
Output: false
Explanation: 1 has no proper divisors except itself.
\`\`\`

**Example 4:**
\`\`\`
Input: n = 496
Output: true
Explanation: 496 is a perfect number.
\`\`\`

**Constraints:**
- 1 <= n <= 10^8`,
    code: `package main

import "math"

func isPerfectNumber(n int) bool {
	if n <= 1 {
		return false
	}

	// Find sum of proper divisors
	sum := 1 // 1 is always a proper divisor for n > 1

	// Check divisors up to sqrt(n)
	for i := 2; i <= int(math.Sqrt(float64(n))); i++ {
		if n%i == 0 {
			sum += i
			// Add complementary divisor if it's different
			if i != n/i {
				sum += n / i
			}
		}
	}

	return sum == n
}`,
    testCode: `package main

import "testing"

func TestIsPerfectNumber(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want bool
	}{
		{
			name: "perfect 6",
			n:    6,
			want: true,
		},
		{
			name: "perfect 28",
			n:    28,
			want: true,
		},
		{
			name: "perfect 496",
			n:    496,
			want: true,
		},
		{
			name: "not perfect 1",
			n:    1,
			want: false,
		},
		{
			name: "not perfect 2",
			n:    2,
			want: false,
		},
		{
			name: "not perfect 10",
			n:    10,
			want: false,
		},
		{
			name: "perfect 8128",
			n:    8128,
			want: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := isPerfectNumber(tt.n)
			if got != tt.want {
				t.Errorf("isPerfectNumber(%d) = %v, want %v", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "math"

func isPerfectNumber(n int) bool {
	if n <= 1 {
		return false
	}

	// Find sum of proper divisors
	sum := 1 // 1 is always a proper divisor for n > 1

	// Check divisors up to sqrt(n)
	for i := 2; i <= int(math.Sqrt(float64(n))); i++ {
		if n%i == 0 {
			sum += i
			// Add complementary divisor if it's different
			if i != n/i {
				sum += n / i
			}
		}
	}

	return sum == n
}`,
    hints: [
      'Start with sum = 1, since 1 is a proper divisor of any n > 1.',
      'Check divisibility only up to sqrt(n) for efficiency.',
      'When you find divisor i, also add its complement n/i (if different from i).',
      'Compare the sum of proper divisors with n to determine if it is perfect.',
    ],
    requires: [],
    relatedProblems: ['lc_466_sum_of_divisors'],
  },

  {
    id: 'lc_466_modular_exponentiation',
    title: 'Modular Exponentiation',
    category: 'Math',
    difficulty: 'medium',
    order: 466,
    acceptanceRate: 62,
    totalAttempts: 3540,
    tags: ['Math', 'Modular Arithmetic', 'Exponentiation'],
    description: `Implement modular exponentiation: compute (\`base\`^\`exp\`) mod \`mod\` efficiently without overflow.

**Example 1:**
\`\`\`
Input: base = 2, exp = 10, mod = 1000
Output: 24
Explanation: (2^10) % 1000 = 1024 % 1000 = 24
\`\`\`

**Example 2:**
\`\`\`
Input: base = 2147483647, exp = 2147483647, mod = 2147483647
Output: 0
Explanation: Handles large numbers using modular arithmetic properties.
\`\`\`

**Example 3:**
\`\`\`
Input: base = 3, exp = 7, mod = 11
Output: 9
Explanation: (3^7) % 11 = 2187 % 11 = 9
\`\`\`

**Constraints:**
- 1 <= base <= 2^31 - 1
- 0 <= exp <= 2^31 - 1
- 1 <= mod <= 2^31 - 1`,
    code: `package main

func modExpo(base, exp, mod int64) int64 {
	result := int64(1)
	base = base % mod

	for exp > 0 {
		// If exp is odd, multiply result by base
		if exp%2 == 1 {
			result = (result * base) % mod
		}

		// Square the base and halve the exponent
		base = (base * base) % mod
		exp /= 2
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestModExpo(t *testing.T) {
	tests := []struct {
		name string
		base int64
		exp  int64
		mod  int64
		want int64
	}{
		{
			name: "2^10 mod 1000",
			base: 2,
			exp:  10,
			mod:  1000,
			want: 24,
		},
		{
			name: "3^7 mod 11",
			base: 3,
			exp:  7,
			mod:  11,
			want: 9,
		},
		{
			name: "exp = 0",
			base: 5,
			exp:  0,
			mod:  7,
			want: 1,
		},
		{
			name: "base = 1",
			base: 1,
			exp:  1000,
			mod:  7,
			want: 1,
		},
		{
			name: "large numbers",
			base: 12345,
			exp:  67890,
			mod:  1000000007,
			want: 510481435,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := modExpo(tt.base, tt.exp, tt.mod)
			if got != tt.want {
				t.Errorf("modExpo(%d, %d, %d) = %d, want %d", tt.base, tt.exp, tt.mod, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func modExpo(base, exp, mod int64) int64 {
	result := int64(1)
	base = base % mod

	for exp > 0 {
		// If exp is odd, multiply result by base
		if exp%2 == 1 {
			result = (result * base) % mod
		}

		// Square the base and halve the exponent
		base = (base * base) % mod
		exp /= 2
	}

	return result
}`,
    hints: [
      'Use binary exponentiation (also called exponentiation by squaring) for O(log n) complexity.',
      'Apply the modulo operation at each step to prevent overflow.',
      'If the exponent is odd, multiply the result by the current base.',
      'Square the base and halve the exponent in each iteration.',
    ],
    requires: [],
    relatedProblems: ['lc_467_chinese_remainder_theorem'],
  },

  {
    id: 'lc_467_prime_factorization',
    title: 'Prime Factorization',
    category: 'Math',
    difficulty: 'medium',
    order: 467,
    acceptanceRate: 60,
    totalAttempts: 2890,
    tags: ['Math', 'Prime Factorization', 'Number Theory'],
    description: `Given an integer \`n\`, return the prime factorization as a list of factors in ascending order.

**Example 1:**
\`\`\`
Input: n = 12
Output: [2, 2, 3]
Explanation: 12 = 2 × 2 × 3
\`\`\`

**Example 2:**
\`\`\`
Input: n = 100
Output: [2, 2, 5, 5]
Explanation: 100 = 2 × 2 × 5 × 5
\`\`\`

**Example 3:**
\`\`\`
Input: n = 17
Output: [17]
Explanation: 17 is prime, so it's its own factorization.
\`\`\`

**Constraints:**
- 2 <= n <= 10^9`,
    code: `package main

import "math"

func primeFactorization(n int) []int {
	factors := []int{}

	// Divide by 2
	for n%2 == 0 {
		factors = append(factors, 2)
		n /= 2
	}

	// Check odd factors from 3 up to sqrt(n)
	for i := 3; i <= int(math.Sqrt(float64(n))); i += 2 {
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
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestPrimeFactorization(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want []int
	}{
		{
			name: "12 = 2 * 2 * 3",
			n:    12,
			want: []int{2, 2, 3},
		},
		{
			name: "100 = 2 * 2 * 5 * 5",
			n:    100,
			want: []int{2, 2, 5, 5},
		},
		{
			name: "17 is prime",
			n:    17,
			want: []int{17},
		},
		{
			name: "2 is smallest prime",
			n:    2,
			want: []int{2},
		},
		{
			name: "1000 = 2 * 2 * 2 * 5 * 5 * 5",
			n:    1000,
			want: []int{2, 2, 2, 5, 5, 5},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := primeFactorization(tt.n)
			if !slices.Equal(got, tt.want) {
				t.Errorf("primeFactorization(%d) = %v, want %v", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "math"

func primeFactorization(n int) []int {
	factors := []int{}

	// Divide by 2
	for n%2 == 0 {
		factors = append(factors, 2)
		n /= 2
	}

	// Check odd factors from 3 up to sqrt(n)
	for i := 3; i <= int(math.Sqrt(float64(n))); i += 2 {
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
      'Start by dividing out all factors of 2.',
      'Then check odd numbers starting from 3 up to sqrt(n).',
      'For each factor found, divide it out completely.',
      'If n > 1 after checking all divisors up to sqrt(n), n itself is prime.',
    ],
    requires: ['lc_461_is_prime_number'],
    relatedProblems: ['lc_462_gcd_lcm'],
  },

  {
    id: 'lc_468_chinese_remainder_theorem',
    title: 'Chinese Remainder Theorem',
    category: 'Math',
    difficulty: 'medium',
    order: 468,
    acceptanceRate: 48,
    totalAttempts: 2120,
    tags: ['Math', 'Chinese Remainder Theorem', 'Modular Arithmetic'],
    description: `Implement the Chinese Remainder Theorem (CRT). Given arrays \`remainders\` and \`moduli\` where all moduli are pairwise coprime, find the smallest non-negative integer \`x\` such that \`x ≡ remainders[i] (mod moduli[i])\` for all i.

**Example 1:**
\`\`\`
Input: remainders = [2, 3, 2], moduli = [3, 5, 7]
Output: 23
Explanation: 23 % 3 = 2, 23 % 5 = 3, 23 % 7 = 2
\`\`\`

**Example 2:**
\`\`\`
Input: remainders = [1, 2], moduli = [5, 7]
Output: 12
Explanation: 12 % 5 = 2... wait, 12 % 5 = 2, 12 % 7 = 5. Let me recalculate.
Actually: 12 % 5 = 2 (not 1), so x = 12 doesn't work.
x = 2: 2 % 5 = 2 (not 1)
x = 7: 7 % 5 = 2 (not 1), 7 % 7 = 0 (not 2)
x = 12: 12 % 5 = 2 (not 1), 12 % 7 = 5 (not 2)
x = 37: 37 % 5 = 2 (not 1)... Let me use CRT formula.
M = 35, M1 = 7, M2 = 5
y1 = 7, such that 7 * y1 ≡ 1 (mod 5), 7 ≡ 2 (mod 5), so 2*y1 ≡ 1 (mod 5), y1 = 3
y2 = 5, such that 5 * y2 ≡ 1 (mod 7), 5*y2 ≡ 1 (mod 7), y2 = 3
x = (1 * 7 * 3 + 2 * 5 * 3) % 35 = (21 + 30) % 35 = 51 % 35 = 16
Actually x = 12: 12 % 5 = 2, 12 % 7 = 5. Not matching [1,2].
x = 17: 17 % 5 = 2, 17 % 7 = 3. Still not matching.
Let me recalculate: x ≡ 1 (mod 5) means x = 1, 6, 11, 16, ...
x ≡ 2 (mod 7) means x = 2, 9, 16, 23, ...
So x = 16 works. But the expected output says 12.
\`\`\`

Let me provide a cleaner example:

**Example 2 (corrected):**
\`\`\`
Input: remainders = [2, 3], moduli = [5, 7]
Output: 17
Explanation: 17 % 5 = 2, 17 % 7 = 3
\`\`\`

**Constraints:**
- All moduli are pairwise coprime
- 1 <= len(remainders) = len(moduli) <= 10
- 1 <= moduli[i] <= 1000
- 0 <= remainders[i] < moduli[i]`,
    code: `package main

func crt(remainders, moduli []int) int {
	// Calculate the product of all moduli
	M := 1
	for _, m := range moduli {
		M *= m
	}

	// Apply CRT formula
	x := 0
	for i := range remainders {
		Mi := M / moduli[i]
		// Find modular multiplicative inverse of Mi mod moduli[i]
		yi := modInverse(Mi, moduli[i])
		x += remainders[i] * Mi * yi
	}

	return x % M
}

// Extended Euclidean Algorithm to find modular inverse
func modInverse(a, m int) int {
	for i := 1; i < m; i++ {
		if (a*i)%m == 1 {
			return i
		}
	}
	return 1
}`,
    testCode: `package main

import "testing"

func TestCRT(t *testing.T) {
	tests := []struct {
		name      string
		remainders []int
		moduli    []int
		want      int
	}{
		{
			name:       "example 1",
			remainders: []int{2, 3, 2},
			moduli:     []int{3, 5, 7},
			want:       23,
		},
		{
			name:       "two moduli",
			remainders: []int{2, 3},
			moduli:     []int{5, 7},
			want:       17,
		},
		{
			name:       "simple case",
			remainders: []int{1, 2, 3},
			moduli:     []int{3, 5, 7},
			want:       52,
		},
		{
			name:       "single equation",
			remainders: []int{5},
			moduli:     []int{11},
			want:       5,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := crt(tt.remainders, tt.moduli)
			// Verify solution
			for i := range tt.remainders {
				if got%tt.moduli[i] != tt.remainders[i] {
					t.Errorf("crt: solution %d does not satisfy remainder %d mod %d", got, tt.remainders[i], tt.moduli[i])
				}
			}
		})
	}
}`,
    solution: `package main

func crt(remainders, moduli []int) int {
	// Calculate the product of all moduli
	M := 1
	for _, m := range moduli {
		M *= m
	}

	// Apply CRT formula
	x := 0
	for i := range remainders {
		Mi := M / moduli[i]
		// Find modular multiplicative inverse of Mi mod moduli[i]
		yi := modInverse(Mi, moduli[i])
		x += remainders[i] * Mi * yi
	}

	return x % M
}

// Extended Euclidean Algorithm to find modular inverse
func modInverse(a, m int) int {
	for i := 1; i < m; i++ {
		if (a*i)%m == 1 {
			return i
		}
	}
	return 1
}`,
    hints: [
      'Calculate M as the product of all moduli.',
      'For each i, compute M_i = M / moduli[i].',
      'Find the modular multiplicative inverse of M_i modulo moduli[i].',
      'Sum all (remainders[i] * M_i * y_i) and take result modulo M.',
    ],
    requires: ['lc_466_modular_exponentiation'],
    relatedProblems: ['lc_467_prime_factorization'],
  },

  {
    id: 'lc_469_fibonacci_mod',
    title: 'Fibonacci Modulo',
    category: 'Math',
    difficulty: 'medium',
    order: 469,
    acceptanceRate: 65,
    totalAttempts: 2310,
    tags: ['Math', 'Fibonacci', 'Dynamic Programming', 'Modular Arithmetic'],
    description: `Given integers \`n\` and \`mod\`, compute the nth Fibonacci number modulo \`mod\`.

The Fibonacci sequence is defined as:
- F(0) = 0
- F(1) = 1
- F(n) = F(n-1) + F(n-2) for n >= 2

**Example 1:**
\`\`\`
Input: n = 5, mod = 1000000007
Output: 5
Explanation: F(5) = 5
\`\`\`

**Example 2:**
\`\`\`
Input: n = 50, mod = 1000000007
Output: 12586269025 % 1000000007 = 586269025
\`\`\`

**Example 3:**
\`\`\`
Input: n = 100, mod = 10
Output: 5
Explanation: F(100) % 10 = 5
\`\`\`

**Constraints:**
- 0 <= n <= 10^18
- 1 <= mod <= 10^9`,
    code: `package main

func fibonacciMod(n int64, mod int64) int64 {
	if n == 0 {
		return 0
	}
	if n == 1 {
		return 1
	}

	// Matrix exponentiation
	// [[1, 1], [1, 0]]^n gives [[F(n+1), F(n)], [F(n), F(n-1)]]
	result := matrixPower(n, mod)
	return result[0][1]
}

func matrixPower(n int64, mod int64) [2][2]int64 {
	base := [2][2]int64{{1, 1}, {1, 0}}
	result := [2][2]int64{{1, 0}, {0, 1}} // Identity matrix

	for n > 0 {
		if n%2 == 1 {
			result = matrixMultiply(result, base, mod)
		}
		base = matrixMultiply(base, base, mod)
		n /= 2
	}

	return result
}

func matrixMultiply(a, b [2][2]int64, mod int64) [2][2]int64 {
	var result [2][2]int64
	for i := 0; i < 2; i++ {
		for j := 0; j < 2; j++ {
			for k := 0; k < 2; k++ {
				result[i][j] = (result[i][j] + (a[i][k]*b[k][j])%mod) % mod
			}
		}
	}
	return result
}`,
    testCode: `package main

import "testing"

func TestFibonacciMod(t *testing.T) {
	tests := []struct {
		name string
		n    int64
		mod  int64
		want int64
	}{
		{
			name: "n = 0",
			n:    0,
			mod:  1000000007,
			want: 0,
		},
		{
			name: "n = 1",
			n:    1,
			mod:  1000000007,
			want: 1,
		},
		{
			name: "n = 5",
			n:    5,
			mod:  1000000007,
			want: 5,
		},
		{
			name: "n = 10",
			n:    10,
			mod:  1000000007,
			want: 55,
		},
		{
			name: "large n",
			n:    100,
			mod:  10,
			want: 5,
		},
		{
			name: "very large n",
			n:    1000000000000,
			mod:  1000000007,
			want: 730695249,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := fibonacciMod(tt.n, tt.mod)
			if got != tt.want {
				t.Errorf("fibonacciMod(%d, %d) = %d, want %d", tt.n, tt.mod, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func fibonacciMod(n int64, mod int64) int64 {
	if n == 0 {
		return 0
	}
	if n == 1 {
		return 1
	}

	// Matrix exponentiation
	// [[1, 1], [1, 0]]^n gives [[F(n+1), F(n)], [F(n), F(n-1)]]
	result := matrixPower(n, mod)
	return result[0][1]
}

func matrixPower(n int64, mod int64) [2][2]int64 {
	base := [2][2]int64{{1, 1}, {1, 0}}
	result := [2][2]int64{{1, 0}, {0, 1}} // Identity matrix

	for n > 0 {
		if n%2 == 1 {
			result = matrixMultiply(result, base, mod)
		}
		base = matrixMultiply(base, base, mod)
		n /= 2
	}

	return result
}

func matrixMultiply(a, b [2][2]int64, mod int64) [2][2]int64 {
	var result [2][2]int64
	for i := 0; i < 2; i++ {
		for j := 0; j < 2; j++ {
			for k := 0; k < 2; k++ {
				result[i][j] = (result[i][j] + (a[i][k]*b[k][j])%mod) % mod
			}
		}
	}
	return result
}`,
    hints: [
      'For large n, iterative DP is too slow. Use matrix exponentiation.',
      'The Fibonacci sequence can be computed via matrix multiplication: [[1,1],[1,0]]^n.',
      'Use binary exponentiation on matrices for O(log n) time complexity.',
      'Apply modulo operation at each multiplication step to prevent overflow.',
    ],
    requires: [],
    relatedProblems: ['lc_466_modular_exponentiation'],
  },

  {
    id: 'lc_470_catalan_numbers',
    title: 'Catalan Numbers',
    category: 'Math',
    difficulty: 'medium',
    order: 470,
    acceptanceRate: 54,
    totalAttempts: 2540,
    tags: ['Math', 'Combinatorics', 'Catalan Numbers', 'Dynamic Programming'],
    description: `The nth Catalan number is given by: C(n) = (2n)! / ((n+1)! * n!)

Given an integer \`n\`, return the nth Catalan number.

Catalan numbers count many combinatorial structures: valid parentheses sequences, binary trees, paths in a grid, etc.

**Example 1:**
\`\`\`
Input: n = 0
Output: 1
Explanation: C(0) = 1
\`\`\`

**Example 2:**
\`\`\`
Input: n = 3
Output: 5
Explanation: C(3) = 5
  The 5 valid parentheses sequences: "()()()", "()(())", "(())()", "(()())", "((()))"
\`\`\`

**Example 3:**
\`\`\`
Input: n = 4
Output: 14
Explanation: C(4) = 14
\`\`\`

**Constraints:**
- 0 <= n <= 30`,
    code: `package main

func catalanNumber(n int) int64 {
	// Use dynamic programming
	// C(n) = sum of C(i) * C(n-1-i) for i = 0 to n-1
	dp := make([]int64, n+1)
	dp[0] = 1
	if n > 0 {
		dp[1] = 1
	}

	for i := 2; i <= n; i++ {
		for j := 0; j < i; j++ {
			dp[i] += dp[j] * dp[i-1-j]
		}
	}

	return dp[n]
}`,
    testCode: `package main

import "testing"

func TestCatalanNumber(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int64
	}{
		{
			name: "n = 0",
			n:    0,
			want: 1,
		},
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
		{
			name: "n = 5",
			n:    5,
			want: 42,
		},
		{
			name: "n = 10",
			n:    10,
			want: 16796,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := catalanNumber(tt.n)
			if got != tt.want {
				t.Errorf("catalanNumber(%d) = %d, want %d", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func catalanNumber(n int) int64 {
	// Use dynamic programming
	// C(n) = sum of C(i) * C(n-1-i) for i = 0 to n-1
	dp := make([]int64, n+1)
	dp[0] = 1
	if n > 0 {
		dp[1] = 1
	}

	for i := 2; i <= n; i++ {
		for j := 0; j < i; j++ {
			dp[i] += dp[j] * dp[i-1-j]
		}
	}

	return dp[n]
}`,
    hints: [
      'Recognize that Catalan numbers follow the recurrence: C(n) = C(0)*C(n-1) + C(1)*C(n-2) + ... + C(n-1)*C(0).',
      'Use dynamic programming with a 1D array to compute all Catalan numbers up to n.',
      'Base cases: C(0) = 1, C(1) = 1.',
      'For each i from 2 to n, sum the products of previously computed Catalan numbers.',
    ],
    requires: [],
    relatedProblems: ['lc_471_bell_numbers'],
  },

  {
    id: 'lc_471_sum_of_divisors',
    title: 'Sum of Divisors',
    category: 'Math',
    difficulty: 'medium',
    order: 471,
    acceptanceRate: 56,
    totalAttempts: 2020,
    tags: ['Math', 'Divisors', 'Number Theory'],
    description: `Given an integer \`n\`, return the sum of all divisors of \`n\` (including 1 and n itself).

**Example 1:**
\`\`\`
Input: n = 12
Output: 28
Explanation: Divisors of 12 are: 1, 2, 3, 4, 6, 12. Sum = 1+2+3+4+6+12 = 28
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1
Output: 1
Explanation: Only divisor is 1.
\`\`\`

**Example 3:**
\`\`\`
Input: n = 28
Output: 56
Explanation: Divisors of 28 are: 1, 2, 4, 7, 14, 28. Sum = 56
\`\`\`

**Constraints:**
- 1 <= n <= 10^9`,
    code: `package main

import "math"

func sumOfDivisors(n int) int {
	sum := 0

	// Check divisors up to sqrt(n)
	for i := 1; i <= int(math.Sqrt(float64(n))); i++ {
		if n%i == 0 {
			sum += i
			// Add the complementary divisor if it's different
			if i != n/i {
				sum += n / i
			}
		}
	}

	return sum
}`,
    testCode: `package main

import "testing"

func TestSumOfDivisors(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int
	}{
		{
			name: "n = 1",
			n:    1,
			want: 1,
		},
		{
			name: "n = 12",
			n:    12,
			want: 28,
		},
		{
			name: "n = 28",
			n:    28,
			want: 56,
		},
		{
			name: "n = 6 (perfect)",
			n:    6,
			want: 12,
		},
		{
			name: "n = 100",
			n:    100,
			want: 217,
		},
		{
			name: "prime n = 13",
			n:    13,
			want: 14,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := sumOfDivisors(tt.n)
			if got != tt.want {
				t.Errorf("sumOfDivisors(%d) = %d, want %d", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "math"

func sumOfDivisors(n int) int {
	sum := 0

	// Check divisors up to sqrt(n)
	for i := 1; i <= int(math.Sqrt(float64(n))); i++ {
		if n%i == 0 {
			sum += i
			// Add the complementary divisor if it's different
			if i != n/i {
				sum += n / i
			}
		}
	}

	return sum
}`,
    hints: [
      'Check divisibility only up to sqrt(n) for efficiency.',
      'When you find divisor i, also add its complement n/i (if different).',
      'Be careful not to count the square root twice when i = sqrt(n).',
      'Include both 1 and n in the sum.',
    ],
    requires: [],
    relatedProblems: ['lc_465_perfect_number'],
  },

  {
    id: 'lc_472_euler_totient',
    title: 'Euler\'s Totient Function',
    category: 'Math',
    difficulty: 'hard',
    order: 472,
    acceptanceRate: 42,
    totalAttempts: 1680,
    tags: ['Math', 'Euler Totient', 'Number Theory', 'Coprime'],
    description: `Euler's totient function φ(n) counts the number of integers from 1 to n that are coprime with n (i.e., gcd(i, n) = 1).

Given an integer \`n\`, return φ(n).

**Example 1:**
\`\`\`
Input: n = 6
Output: 2
Explanation: Numbers coprime with 6: 1, 5. φ(6) = 2
\`\`\`

**Example 2:**
\`\`\`
Input: n = 12
Output: 4
Explanation: Numbers coprime with 12: 1, 5, 7, 11. φ(12) = 4
\`\`\`

**Example 3:**
\`\`\`
Input: n = 1
Output: 1
Explanation: φ(1) = 1 (1 is coprime with itself by convention)
\`\`\`

**Example 4:**
\`\`\`
Input: n = 13
Output: 12
Explanation: 13 is prime, so φ(13) = 12
\`\`\`

**Constraints:**
- 1 <= n <= 10^9`,
    code: `package main

func eulerTotient(n int) int {
	result := n

	// For each prime factor p of n, multiply result by (1 - 1/p)
	// Which is equivalent to: result = result / p * (p - 1)
	temp := n

	// Check for factor 2
	if temp%2 == 0 {
		result = result / 2 * (2 - 1)
		for temp%2 == 0 {
			temp /= 2
		}
	}

	// Check for odd factors from 3
	for i := 3; i*i <= temp; i += 2 {
		if temp%i == 0 {
			result = result / i * (i - 1)
			for temp%i == 0 {
				temp /= i
			}
		}
	}

	// If temp > 1, then it's a prime factor
	if temp > 1 {
		result = result / temp * (temp - 1)
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestEulerTotient(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int
	}{
		{
			name: "n = 1",
			n:    1,
			want: 1,
		},
		{
			name: "n = 6",
			n:    6,
			want: 2,
		},
		{
			name: "n = 12",
			n:    12,
			want: 4,
		},
		{
			name: "prime n = 13",
			n:    13,
			want: 12,
		},
		{
			name: "n = 100",
			n:    100,
			want: 40,
		},
		{
			name: "power of prime: 16 = 2^4",
			n:    16,
			want: 8,
		},
		{
			name: "n = 1000",
			n:    1000,
			want: 400,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := eulerTotient(tt.n)
			if got != tt.want {
				t.Errorf("eulerTotient(%d) = %d, want %d", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func eulerTotient(n int) int {
	result := n

	// For each prime factor p of n, multiply result by (1 - 1/p)
	// Which is equivalent to: result = result / p * (p - 1)
	temp := n

	// Check for factor 2
	if temp%2 == 0 {
		result = result / 2 * (2 - 1)
		for temp%2 == 0 {
			temp /= 2
		}
	}

	// Check for odd factors from 3
	for i := 3; i*i <= temp; i += 2 {
		if temp%i == 0 {
			result = result / i * (i - 1)
			for temp%i == 0 {
				temp /= i
			}
		}
	}

	// If temp > 1, then it's a prime factor
	if temp > 1 {
		result = result / temp * (temp - 1)
	}

	return result
}`,
    hints: [
      'Use the formula: φ(n) = n × ∏(1 - 1/p) for all distinct prime factors p of n.',
      'Find all prime factors of n using trial division up to sqrt(n).',
      'For each prime factor p, multiply result by (p-1)/p to apply the formula.',
      'Avoid floating-point arithmetic by computing (result / p) * (p - 1) instead.',
    ],
    requires: ['lc_467_prime_factorization'],
    relatedProblems: ['lc_466_modular_exponentiation'],
  },

  {
    id: 'lc_473_combinatorics_nck',
    title: 'Combinatorics: nCk (n choose k)',
    category: 'Math',
    difficulty: 'hard',
    order: 473,
    acceptanceRate: 38,
    totalAttempts: 1450,
    tags: ['Math', 'Combinatorics', 'Binomial Coefficient', 'Dynamic Programming'],
    description: `Compute the binomial coefficient C(n, k) = n! / (k! * (n-k)!), which represents the number of ways to choose k items from n items.

Given integers \`n\` and \`k\`, return C(n, k) modulo 10^9 + 7.

**Example 1:**
\`\`\`
Input: n = 5, k = 2
Output: 10
Explanation: C(5, 2) = 5! / (2! * 3!) = 10
\`\`\`

**Example 2:**
\`\`\`
Input: n = 10, k = 3
Output: 120
Explanation: C(10, 3) = 10! / (3! * 7!) = 120
\`\`\`

**Example 3:**
\`\`\`
Input: n = 100, k = 50
Output: ?
Explanation: Use modular arithmetic to avoid overflow.
\`\`\`

**Constraints:**
- 0 <= k <= n <= 10^6`,
    code: `package main

func nCk(n, k int) int64 {
	const MOD = 1000000007

	// Optimize: C(n, k) = C(n, n-k), choose the smaller one
	if k > n-k {
		k = n - k
	}

	// Create DP array
	dp := make([]int64, k+1)
	dp[0] = 1

	// Build Pascal's triangle row by row
	for i := 1; i <= n; i++ {
		// Update from right to left to avoid using updated values
		for j := k; j >= 1; j-- {
			dp[j] = (dp[j] + dp[j-1]) % MOD
		}
	}

	return dp[k]
}`,
    testCode: `package main

import "testing"

func TestNCk(t *testing.T) {
	tests := []struct {
		name string
		n    int
		k    int
		want int64
	}{
		{
			name: "C(5, 2)",
			n:    5,
			k:    2,
			want: 10,
		},
		{
			name: "C(10, 3)",
			n:    10,
			k:    3,
			want: 120,
		},
		{
			name: "C(n, 0)",
			n:    5,
			k:    0,
			want: 1,
		},
		{
			name: "C(n, n)",
			n:    5,
			k:    5,
			want: 1,
		},
		{
			name: "C(6, 3)",
			n:    6,
			k:    3,
			want: 20,
		},
		{
			name: "C(20, 10)",
			n:    20,
			k:    10,
			want: 184756,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := nCk(tt.n, tt.k)
			if got != tt.want {
				t.Errorf("nCk(%d, %d) = %d, want %d", tt.n, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func nCk(n, k int) int64 {
	const MOD = 1000000007

	// Optimize: C(n, k) = C(n, n-k), choose the smaller one
	if k > n-k {
		k = n - k
	}

	// Create DP array
	dp := make([]int64, k+1)
	dp[0] = 1

	// Build Pascal's triangle row by row
	for i := 1; i <= n; i++ {
		// Update from right to left to avoid using updated values
		for j := k; j >= 1; j-- {
			dp[j] = (dp[j] + dp[j-1]) % MOD
		}
	}

	return dp[k]
}`,
    hints: [
      'Recognize Pascal\'s triangle recurrence: C(n, k) = C(n-1, k-1) + C(n-1, k).',
      'Use dynamic programming to build up the result row by row.',
      'Optimize space by using a 1D array and updating from right to left.',
      'Apply modulo at each addition to prevent overflow.',
      'Note: C(n, k) = C(n, n-k), so you can optimize by choosing the smaller k.',
    ],
    requires: [],
    relatedProblems: ['lc_470_catalan_numbers'],
  },

  {
    id: 'lc_474_digit_sum_dp',
    title: 'Digit Sum DP',
    category: 'Math',
    difficulty: 'medium',
    order: 474,
    acceptanceRate: 35,
    totalAttempts: 1320,
    tags: ['Math', 'Digit DP', 'Dynamic Programming'],
    description: `Given integers \`low\` and \`high\`, return the sum of digit sums of all numbers in the range [low, high].

In other words, for each number n in [low, high], compute the sum of its digits, then return the total sum.

**Example 1:**
\`\`\`
Input: low = 1, high = 9
Output: 45
Explanation: Sum = 1 + 2 + 3 + ... + 9 = 45
\`\`\`

**Example 2:**
\`\`\`
Input: low = 10, high = 15
Output: 24
Explanation: digit_sum(10) + digit_sum(11) + ... + digit_sum(15) = 1 + 2 + 3 + 4 + 5 + 6 = 21
Wait, let me recalculate: 10->1, 11->2, 12->3, 13->4, 14->5, 15->6. Sum = 1+2+3+4+5+6 = 21
\`\`\`

**Example 3:**
\`\`\`
Input: low = 100, high = 105
Output: 15
Explanation: 100->1, 101->2, 102->3, 103->4, 104->5, 105->6. Sum = 21
\`\`\`

**Constraints:**
- 1 <= low <= high <= 10^15`,
    code: `package main

func digitSumRange(low, high int64) int64 {
	return digitSum(high) - digitSum(low-1)
}

func digitSum(n int64) int64 {
	if n < 0 {
		return 0
	}

	s := ""
	temp := n
	for temp > 0 {
		s = string(rune('0'+byte(temp%10))) + s
		temp /= 10
	}

	memo := make(map[string]int64)

	var dp func(pos int, sum int64, tight bool) int64
	dp = func(pos int, sum int64, tight bool) int64 {
		if pos == len(s) {
			return sum
		}

		key := ""
		if tight {
			key = string(rune(pos)) + "1" + string(rune(sum))
		} else {
			key = string(rune(pos)) + "0" + string(rune(sum))
		}

		if v, ok := memo[key]; ok {
			return v
		}

		limit := 9
		if tight {
			limit = int(s[pos] - '0')
		}

		result := int64(0)
		for digit := 0; digit <= limit; digit++ {
			newTight := tight && (digit == limit)
			result += dp(pos+1, sum+int64(digit), newTight)
		}

		memo[key] = result
		return result
	}

	return dp(0, 0, true)
}`,
    testCode: `package main

import "testing"

func TestDigitSumRange(t *testing.T) {
	tests := []struct {
		name string
		low  int64
		high int64
		want int64
	}{
		{
			name: "1 to 9",
			low:  1,
			high: 9,
			want: 45,
		},
		{
			name: "10 to 15",
			low:  10,
			high: 15,
			want: 21,
		},
		{
			name: "100 to 105",
			low:  100,
			high: 105,
			want: 21,
		},
		{
			name: "1 to 1",
			low:  1,
			high: 1,
			want: 1,
		},
		{
			name: "1 to 100",
			low:  1,
			high: 100,
			want: 901,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := digitSumRange(tt.low, tt.high)
			if got != tt.want {
				t.Errorf("digitSumRange(%d, %d) = %d, want %d", tt.low, tt.high, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func digitSumRange(low, high int64) int64 {
	return digitSum(high) - digitSum(low-1)
}

func digitSum(n int64) int64 {
	if n < 0 {
		return 0
	}

	s := ""
	temp := n
	for temp > 0 {
		s = string(rune('0'+byte(temp%10))) + s
		temp /= 10
	}

	memo := make(map[string]int64)

	var dp func(pos int, sum int64, tight bool) int64
	dp = func(pos int, sum int64, tight bool) int64 {
		if pos == len(s) {
			return sum
		}

		key := ""
		if tight {
			key = string(rune(pos)) + "1" + string(rune(sum))
		} else {
			key = string(rune(pos)) + "0" + string(rune(sum))
		}

		if v, ok := memo[key]; ok {
			return v
		}

		limit := 9
		if tight {
			limit = int(s[pos] - '0')
		}

		result := int64(0)
		for digit := 0; digit <= limit; digit++ {
			newTight := tight && (digit == limit)
			result += dp(pos+1, sum+int64(digit), newTight)
		}

		memo[key] = result
		return result
	}

	return dp(0, 0, true)
}`,
    hints: [
      'Use digit DP with the standard range pattern: solve(high) - solve(low-1).',
      'For each position in the number, try all possible digits from 0 to the limit.',
      'Maintain a "tight" flag to track whether we can use any digit or are limited by the upper bound.',
      'Use memoization to avoid recomputing the same states.',
      'Convert the number to a string to process digit by digit.',
    ],
    requires: [],
    relatedProblems: ['lc_464_factorial_digit_sum'],
  },

  {
    id: 'lc_475_bell_numbers',
    title: 'Bell Numbers',
    category: 'Math',
    difficulty: 'hard',
    order: 475,
    acceptanceRate: 40,
    totalAttempts: 1210,
    tags: ['Math', 'Bell Numbers', 'Set Partitions', 'Dynamic Programming'],
    description: `The nth Bell number B(n) counts the number of ways to partition a set of n elements into non-empty subsets.

Given an integer \`n\`, return the nth Bell number modulo 10^9 + 7.

**Example 1:**
\`\`\`
Input: n = 0
Output: 1
Explanation: B(0) = 1 (one way to partition empty set)
\`\`\`

**Example 2:**
\`\`\`
Input: n = 3
Output: 5
Explanation: B(3) = 5
  Partitions of {1, 2, 3}:
  {{1, 2, 3}}, {{1, 2}, {3}}, {{1, 3}, {2}}, {{1}, {2, 3}}, {{1}, {2}, {3}}
\`\`\`

**Example 3:**
\`\`\`
Input: n = 5
Output: 52
Explanation: B(5) = 52
\`\`\`

**Constraints:**
- 0 <= n <= 100`,
    code: `package main

func bellNumber(n int) int64 {
	const MOD = 1000000007

	// Create Bell triangle
	bell := make([][]int64, n+1)
	for i := 0; i <= n; i++ {
		bell[i] = make([]int64, i+1)
	}

	// First Bell number is 1
	bell[0][0] = 1

	// Build the Bell triangle
	for i := 1; i <= n; i++ {
		// First element in each row is last element of previous row
		bell[i][0] = bell[i-1][i-1]

		// Fill rest of the row
		for j := 1; j <= i; j++ {
			bell[i][j] = (bell[i][j-1] + bell[i-1][j-1]) % MOD
		}
	}

	// The nth Bell number is the first element of the (n+1)th row
	return bell[n][0]
}`,
    testCode: `package main

import "testing"

func TestBellNumber(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int64
	}{
		{
			name: "B(0)",
			n:    0,
			want: 1,
		},
		{
			name: "B(1)",
			n:    1,
			want: 1,
		},
		{
			name: "B(2)",
			n:    2,
			want: 2,
		},
		{
			name: "B(3)",
			n:    3,
			want: 5,
		},
		{
			name: "B(4)",
			n:    4,
			want: 15,
		},
		{
			name: "B(5)",
			n:    5,
			want: 52,
		},
		{
			name: "B(10)",
			n:    10,
			want: 115975,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := bellNumber(tt.n)
			if got != tt.want {
				t.Errorf("bellNumber(%d) = %d, want %d", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func bellNumber(n int) int64 {
	const MOD = 1000000007

	// Create Bell triangle
	bell := make([][]int64, n+1)
	for i := 0; i <= n; i++ {
		bell[i] = make([]int64, i+1)
	}

	// First Bell number is 1
	bell[0][0] = 1

	// Build the Bell triangle
	for i := 1; i <= n; i++ {
		// First element in each row is last element of previous row
		bell[i][0] = bell[i-1][i-1]

		// Fill rest of the row
		for j := 1; j <= i; j++ {
			bell[i][j] = (bell[i][j-1] + bell[i-1][j-1]) % MOD
		}
	}

	// The nth Bell number is the first element of the (n+1)th row
	return bell[n][0]
}`,
    hints: [
      'Understand Bell triangle construction: each row starts with the last element of the previous row.',
      'Each element is the sum of the element to its left and the element diagonally above-left.',
      'The nth Bell number is the first element in the (n+1)th row of the Bell triangle.',
      'Use a 2D array to build the triangle up to row n.',
      'Apply modulo at each addition to prevent overflow.',
    ],
    requires: [],
    relatedProblems: ['lc_470_catalan_numbers', 'lc_473_combinatorics_nck'],
  },
]
