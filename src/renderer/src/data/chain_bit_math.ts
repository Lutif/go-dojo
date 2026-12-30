import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 12 concept chain: Bit Manipulation & Math.
//
// Two tracks that share a stage:
//   Bits (steps 1–12): fundamental bitwise ops → XOR tricks → bitmask DP
//   Math  (steps 13–19): GCD → primality → sieve → fast-exp → mod-exp → cycles → trailing zeroes
//
// Validate with `bun scripts/check-chains.ts --chain src/renderer/src/data/chain_bit_math.ts`

export const BIT_MATH_CHAIN: ConceptChain = {
  stageId: 'bit-math',
  steps: [
    {
      id: 'bm_01_set_clear_test_bit',
      concept: 'The three fundamental bit operations: test, set, and clear the i-th bit with a shift and a mask.',
      requires: [],
    },
    {
      id: 'lc_191_number_of_1_bits',
      concept: 'n &= (n-1) clears the lowest set bit; loop until n==0 to count all set bits in O(k) where k is the popcount.',
      requires: ['bm_01_set_clear_test_bit'],
    },
    {
      id: 'lc_231_power_of_two',
      concept: 'A power of two has exactly one set bit, so n > 0 && n&(n-1)==0 is a one-liner O(1) test.',
      requires: ['lc_191_number_of_1_bits'],
    },
    {
      id: 'lc_136_single_number',
      concept: 'XOR is its own inverse: a^a==0 and a^0==a, so XOR-ing an entire array cancels every pair.',
      requires: ['bm_01_set_clear_test_bit'],
    },
    {
      id: 'lc_268_missing_number',
      concept: 'XOR the array values with the indices 0..n; the cancellations leave the missing number.',
      requires: ['lc_136_single_number'],
    },
    {
      id: 'lc_338_counting_bits',
      concept: 'DP on bits: the popcount of i equals the popcount of i>>1 plus the lowest bit of i.',
      requires: ['lc_191_number_of_1_bits'],
    },
    {
      id: 'lc_190_reverse_bits',
      concept: 'Build the reversed uint32 bit-by-bit: shift the input right, OR its lowest bit into the result shifted left, 32 times.',
      requires: ['bm_01_set_clear_test_bit'],
    },
    {
      id: 'lc_371_sum_of_two_integers',
      concept: 'XOR gives the sum without carries; AND shifted left gives the carries; repeat until no carry remains.',
      requires: ['bm_01_set_clear_test_bit', 'lc_136_single_number'],
    },
    {
      id: 'bm_02_enumerate_subsets',
      concept: 'A bitmask represents a subset: bit j set means element j is included. Loop mask from 0 to 2^n-1 to enumerate all 2^n subsets.',
      requires: ['bm_01_set_clear_test_bit'],
    },
    {
      id: 'lc_137_single_number_ii',
      concept: 'Count each bit position modulo 3 across all numbers; a bit left over after mod-3 belongs to the unique element.',
      requires: ['lc_191_number_of_1_bits', 'lc_136_single_number'],
    },
    {
      id: 'lc_260_single_number_iii',
      concept: "XOR the whole array to get a^b; find any set bit (the two values differ there); use it to split the array into two groups, each containing one of the two unique numbers.",
      requires: ['lc_136_single_number', 'bm_01_set_clear_test_bit'],
    },
    {
      id: 'bm_03_tsp_small',
      concept: 'Bitmask DP: encode the set of visited nodes as an integer so dp[mask][i] = min cost to have visited exactly those nodes and be at node i.',
      requires: ['bm_02_enumerate_subsets', 'lc_338_counting_bits'],
    },
    {
      id: 'bm_04_gcd_binary',
      concept: 'Binary GCD (Stein\'s algorithm): use &1 to test parity and >>1 to halve—no division needed.',
      requires: ['bm_01_set_clear_test_bit'],
    },
    {
      id: 'bm_05_is_prime',
      concept: 'Trial division up to sqrt(n): only check divisors 2, 3, then 6k±1 to test primality in O(sqrt n).',
      requires: [],
    },
    {
      id: 'lc_204_count_primes',
      concept: 'Sieve of Eratosthenes: mark multiples of each prime composite; count surviving entries in O(n log log n).',
      requires: ['bm_05_is_prime'],
    },
    {
      id: 'lc_050_powx_n',
      concept: 'Fast exponentiation: square the base and halve the exponent each step, giving O(log n) multiplications.',
      requires: ['bm_01_set_clear_test_bit'],
    },
    {
      id: 'bm_06_mod_exp',
      concept: 'Modular exponentiation: apply mod after every multiplication in fast-exp to keep intermediate values small.',
      requires: ['lc_050_powx_n'],
    },
    {
      id: 'bm_07_digit_sum',
      concept: 'Peel a number apart with repeated division: n % 10 is the last digit and n / 10 drops it.',
      requires: [],
    },
    {
      id: 'lc_202_happy_number',
      concept: 'Floyd\'s cycle detection (or a visited set) terminates the digit-square-sum iteration by detecting a loop.',
      requires: ['bm_07_digit_sum'],
    },
    {
      id: 'lc_172_factorial_trailing_zeroes',
      concept: "Trailing zeroes come from factors of 10 = 2×5; 5 is rarer, so count powers of 5 in n! with repeated division.",
      requires: ['bm_07_digit_sum'],
    },
  ],
}

type Draft = Omit<Problem, 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ── step 1 ─────────────────────────────────────────────────────────────────
  {
    id: 'bm_01_set_clear_test_bit',
    title: 'Test, Set, and Clear a Bit',
    category: 'Bit Manipulation',
    difficulty: 'easy',
    tags: ['Bit Manipulation'],
    description: `Implement three functions that operate on the \`i\`-th bit (0 = least-significant) of a non-negative integer \`n\`:

- **TestBit(n, i)** — return \`true\` if bit \`i\` is 1, \`false\` otherwise.
- **SetBit(n, i)** — return \`n\` with bit \`i\` forced to 1 (leave all other bits unchanged).
- **ClearBit(n, i)** — return \`n\` with bit \`i\` forced to 0 (leave all other bits unchanged).

**Example 1:**
\`\`\`
n = 5  (binary 101)
TestBit(5, 0)  → true   (bit 0 is 1)
TestBit(5, 1)  → false  (bit 1 is 0)
SetBit(5, 1)   → 7      (101 | 010 = 111)
ClearBit(5, 2) → 1      (101 & 011 = 001)
\`\`\`

**Example 2:**
\`\`\`
n = 0
SetBit(0, 3)   → 8  (000 | 1000 = 1000)
ClearBit(0, 0) → 0  (already 0)
\`\`\`

**Constraints:**
- 0 <= n <= 10^9
- 0 <= i <= 30`,
    code: `package main

// TestBit reports whether bit i of n is set.
// Bit 0 is the least-significant bit.
func TestBit(n int, i uint) bool {
	// TODO: shift 1 left by i, AND with n, compare to zero
	return false
}

// SetBit returns n with bit i forced to 1.
func SetBit(n int, i uint) int {
	// TODO: OR n with a mask that has only bit i set
	return 0
}

// ClearBit returns n with bit i forced to 0.
func ClearBit(n int, i uint) int {
	// TODO: AND n with a mask that has every bit set except bit i
	return 0
}
`,
    testCode: `package main

import "testing"

func TestTestBit(t *testing.T) {
	cases := []struct {
		n    int
		i    uint
		want bool
	}{
		{5, 0, true},   // 101 bit 0 = 1
		{5, 1, false},  // 101 bit 1 = 0
		{5, 2, true},   // 101 bit 2 = 1
		{0, 0, false},
		{1, 0, true},
		{8, 3, true},   // 1000
		{8, 2, false},
		{255, 7, true}, // all 8 bits set
	}
	for _, c := range cases {
		if got := TestBit(c.n, c.i); got != c.want {
			t.Errorf("TestBit(%d, %d) = %v, want %v", c.n, c.i, got, c.want)
		}
	}
}

func TestSetBit(t *testing.T) {
	cases := []struct {
		n, want int
		i       uint
	}{
		{5, 7, 1},  // 101 | 010 = 111
		{5, 5, 2},  // already set
		{0, 8, 3},  // 0 | 1000 = 8
		{0, 1, 0},
		{4, 5, 0},  // 100 | 001 = 101 = 5
	}
	for _, c := range cases {
		if got := SetBit(c.n, c.i); got != c.want {
			t.Errorf("SetBit(%d, %d) = %d, want %d", c.n, c.i, got, c.want)
		}
	}
}

func TestClearBit(t *testing.T) {
	cases := []struct {
		n, want int
		i       uint
	}{
		{7, 5, 1},  // 111 &^ 010 = 101
		{5, 4, 0},  // 101 &^ 001 = 100
		{5, 1, 2},  // 101 &^ 100 = 001
		{0, 0, 0},
		{15, 14, 0}, // 1111 &^ 0001 = 1110
	}
	for _, c := range cases {
		if got := ClearBit(c.n, c.i); got != c.want {
			t.Errorf("ClearBit(%d, %d) = %d, want %d", c.n, c.i, got, c.want)
		}
	}
}
`,
    solution: `package main

// TestBit reports whether bit i of n is set.
func TestBit(n int, i uint) bool {
	return n&(1<<i) != 0
}

// SetBit returns n with bit i forced to 1.
func SetBit(n int, i uint) int {
	return n | (1 << i)
}

// ClearBit returns n with bit i forced to 0.
// ^(1<<i) flips all bits of the mask, giving a mask with every bit set except i.
func ClearBit(n int, i uint) int {
	return n &^ (1 << i)
}
`,
    hints: [
      'To test bit i: build the mask 1<<i (a 1 in position i and 0s everywhere else), AND it with n. If the result is non-zero, the bit was set.',
      'To set bit i: OR n with 1<<i — OR forces a 0 bit to 1 without changing any other bit.',
      'To clear bit i: you need a mask with every bit set except bit i. In Go, &^ (AND NOT) is perfect: n &^ (1<<i).',
    ],
  },
  // ── step 2 ─────────────────────────────────────────────────────────────────
  {
    id: 'lc_191_number_of_1_bits',
    title: 'Number of Set Bits',
    category: 'Bit Manipulation',
    difficulty: 'easy',
    tags: ['Bit Manipulation'],
    description: `Given a non-negative integer \`n\`, return the number of set bits (1s) in its binary representation. This is also called the Hamming weight or popcount.

**Example 1:**
\`\`\`
Input: n = 11   (binary 1011)
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input: n = 128  (binary 10000000)
Output: 1
\`\`\`

**Constraints:**
- 0 <= n <= 2^31 - 1

**Hint:** n & (n-1) clears the lowest set bit of n. How many times can you do that before n reaches 0?`,
    code: `package main

// HammingWeight returns the number of set bits in n.
func HammingWeight(n int) int {
	// TODO: repeatedly clear the lowest set bit with n &= (n-1) and count
	return 0
}
`,
    testCode: `package main

import "testing"

func TestHammingWeight(t *testing.T) {
	cases := []struct {
		n, want int
	}{
		{0, 0},
		{1, 1},
		{11, 3},    // 1011
		{128, 1},   // 10000000
		{255, 8},   // 11111111
		{1023, 10}, // ten 1s
		{2147483647, 31}, // 2^31 - 1: all 31 lower bits set
	}
	for _, c := range cases {
		if got := HammingWeight(c.n); got != c.want {
			t.Errorf("HammingWeight(%d) = %d, want %d", c.n, got, c.want)
		}
	}
}
`,
    solution: `package main

// HammingWeight returns the number of set bits in n.
// Brian Kernighan's trick: n & (n-1) clears the lowest set bit.
// Loop until n is zero; the number of iterations equals the popcount.
func HammingWeight(n int) int {
	count := 0
	for n != 0 {
		n &= n - 1 // clear lowest set bit
		count++
	}
	return count
}
`,
    hints: [
      'The naive approach checks each bit with n>>i & 1 for i in 0..30. That always takes 31 steps.',
      'Brian Kernighan\'s trick: n & (n-1) always clears exactly the lowest set bit and nothing else. Try it on paper with n=12 (1100): 12 & 11 = 1100 & 1011 = 1000.',
      'Loop with n &= n-1 and a counter; stop when n==0. The loop runs exactly popcount(n) times—fast for sparse numbers.',
    ],
  },
  // ── step 3 ─────────────────────────────────────────────────────────────────
  {
    id: 'lc_231_power_of_two',
    title: 'Power of Two',
    category: 'Bit Manipulation',
    difficulty: 'easy',
    tags: ['Bit Manipulation', 'Math'],
    description: `Given an integer \`n\`, return \`true\` if \`n\` is a power of two, and \`false\` otherwise.

A power of two is any integer of the form 2^k for k >= 0 (so 1, 2, 4, 8, 16, …).

**Example 1:**
\`\`\`
Input: n = 1
Output: true   (2^0)
\`\`\`

**Example 2:**
\`\`\`
Input: n = 3
Output: false
\`\`\`

**Example 3:**
\`\`\`
Input: n = 16
Output: true   (2^4)
\`\`\`

**Constraints:**
- -2^31 <= n <= 2^31 - 1
- Solve in O(1) without loops.`,
    code: `package main

// IsPowerOfTwo reports whether n is a power of two.
func IsPowerOfTwo(n int) bool {
	// TODO: a power of two has exactly one set bit
	return false
}
`,
    testCode: `package main

import "testing"

func TestIsPowerOfTwo(t *testing.T) {
	cases := []struct {
		n    int
		want bool
	}{
		{1, true},
		{2, true},
		{3, false},
		{4, true},
		{0, false},
		{-1, false},
		{-4, false},
		{16, true},
		{18, false},
		{1073741824, true},  // 2^30
		{1073741825, false},
	}
	for _, c := range cases {
		if got := IsPowerOfTwo(c.n); got != c.want {
			t.Errorf("IsPowerOfTwo(%d) = %v, want %v", c.n, got, c.want)
		}
	}
}
`,
    solution: `package main

// IsPowerOfTwo reports whether n is a power of two.
// Powers of two have exactly one set bit: 1, 10, 100, 1000, …
// n & (n-1) clears that single bit, leaving 0—so the check is O(1).
func IsPowerOfTwo(n int) bool {
	return n > 0 && n&(n-1) == 0
}
`,
    hints: [
      'Write out powers of two in binary: 1=001, 2=010, 4=100, 8=1000. Notice the pattern: exactly one bit is set.',
      'From Number of Set Bits: n & (n-1) clears the lowest set bit. If n is a power of two, that leaves 0.',
      'Don\'t forget n must be positive—0 and negatives are not powers of two, but 0 & (0-1) = 0 would pass the bit test without the n > 0 guard.',
    ],
  },
  // ── step 4 ─────────────────────────────────────────────────────────────────
  {
    id: 'lc_136_single_number',
    title: 'Single Number',
    category: 'Bit Manipulation',
    difficulty: 'easy',
    tags: ['Bit Manipulation', 'Array'],
    description: `You are given a non-empty slice of integers where every element appears exactly twice except for one element which appears exactly once. Return that single element.

You must solve it in O(n) time and O(1) extra space.

**Example 1:**
\`\`\`
Input: nums = [2, 2, 1]
Output: 1
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [4, 1, 2, 1, 2]
Output: 4
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 3 × 10^4
- -3 × 10^4 <= nums[i] <= 3 × 10^4
- Each element appears twice except for exactly one`,
    code: `package main

// SingleNumber returns the element that appears exactly once;
// every other element appears exactly twice.
func SingleNumber(nums []int) int {
	// TODO: XOR all elements together — pairs cancel out
	return 0
}
`,
    testCode: `package main

import "testing"

func TestSingleNumber(t *testing.T) {
	cases := []struct {
		nums []int
		want int
	}{
		{[]int{1}, 1},
		{[]int{2, 2, 1}, 1},
		{[]int{4, 1, 2, 1, 2}, 4},
		{[]int{0, 1, 0}, 1},
		{[]int{-1, 1, -1}, 1},
		{[]int{1, 3, 1, -3, -3, 3, 7}, 7},
	}
	for _, c := range cases {
		nums := make([]int, len(c.nums))
		copy(nums, c.nums)
		if got := SingleNumber(nums); got != c.want {
			t.Errorf("SingleNumber(%v) = %d, want %d", c.nums, got, c.want)
		}
	}
}
`,
    solution: `package main

// SingleNumber returns the element that appears exactly once.
// XOR is commutative and associative; a^a = 0 and a^0 = a.
// Every paired element cancels, leaving only the unique one.
func SingleNumber(nums []int) int {
	result := 0
	for _, n := range nums {
		result ^= n
	}
	return result
}
`,
    hints: [
      'Think about what XOR does: a^0 = a and a^a = 0. So XOR-ing a number with itself cancels it out.',
      'XOR is also commutative and associative, so order doesn\'t matter: 1^2^1 = 1^1^2 = 0^2 = 2.',
      'XOR every element in the array together. All the pairs cancel to 0, leaving only the unique element.',
    ],
  },
  // ── step 5 ─────────────────────────────────────────────────────────────────
  {
    id: 'lc_268_missing_number',
    title: 'Missing Number',
    category: 'Bit Manipulation',
    difficulty: 'easy',
    tags: ['Bit Manipulation', 'Array', 'Math'],
    description: `Given a slice \`nums\` containing \`n\` distinct numbers chosen from the range \`[0, n]\`, return the one number in that range that is missing from \`nums\`.

Solve in O(n) time and O(1) space.

**Example 1:**
\`\`\`
Input: nums = [3, 0, 1]
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [9, 6, 4, 2, 3, 5, 7, 0, 1]
Output: 8
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^4
- 0 <= nums[i] <= n
- All values in nums are distinct`,
    code: `package main

// MissingNumber returns the missing value from [0, len(nums)].
func MissingNumber(nums []int) int {
	// TODO: XOR nums values with indices 0..n; pairs cancel, leaving the missing number
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMissingNumber(t *testing.T) {
	cases := []struct {
		nums []int
		want int
	}{
		{[]int{0}, 1},
		{[]int{1}, 0},
		{[]int{3, 0, 1}, 2},
		{[]int{0, 1}, 2},
		{[]int{9, 6, 4, 2, 3, 5, 7, 0, 1}, 8},
		{[]int{1, 2, 3, 4, 5}, 0},
		{[]int{0, 1, 2, 3, 4}, 5},
	}
	for _, c := range cases {
		nums := make([]int, len(c.nums))
		copy(nums, c.nums)
		if got := MissingNumber(nums); got != c.want {
			t.Errorf("MissingNumber(%v) = %d, want %d", c.nums, got, c.want)
		}
	}
}
`,
    solution: `package main

// MissingNumber returns the missing value from [0, n].
// XOR each index i (0..n) with nums[i]; the pairs cancel out,
// leaving the index (== the missing value) that had no partner.
func MissingNumber(nums []int) int {
	missing := len(nums) // start with n — the index that has no nums entry
	for i, v := range nums {
		missing ^= i ^ v
	}
	return missing
}
`,
    hints: [
      'Same XOR-cancellation idea as Single Number. Imagine you had nums = [3,0,1] and also had the "complete" array [0,1,2,3]. XOR everything together: pairs cancel and you get the missing number.',
      'You don\'t need to build the complete array. XOR nums[i] with i (the index) for all i in 0..n-1, and also XOR in n (the last index with no pair). Every present value i appears once as an index and once as a value, cancelling to 0.',
      'Start result = n, then loop i from 0 to n-1: result ^= i ^ nums[i]. The final result is the missing number.',
    ],
  },
  // ── step 6 ─────────────────────────────────────────────────────────────────
  {
    id: 'lc_338_counting_bits',
    title: 'Counting Bits',
    category: 'Bit Manipulation',
    difficulty: 'easy',
    tags: ['Bit Manipulation', 'Dynamic Programming'],
    description: `Given a non-negative integer \`n\`, return a slice \`ans\` of length \`n+1\` where \`ans[i]\` is the number of set bits in the binary representation of \`i\`.

**Example 1:**
\`\`\`
Input: n = 2
Output: [0, 1, 1]
Explanation: 0 → 0 bits, 1 → 1 bit, 2 → 1 bit
\`\`\`

**Example 2:**
\`\`\`
Input: n = 5
Output: [0, 1, 1, 2, 1, 2]
Explanation: 0→0, 1→1, 2→1, 3→2, 4→1, 5→2
\`\`\`

**Constraints:**
- 0 <= n <= 10^5
- Solve in O(n) using a DP recurrence — do not call a popcount function for each i.`,
    code: `package main

// CountBits returns the popcount of every integer from 0 to n.
func CountBits(n int) []int {
	// TODO: dp[i] = dp[i>>1] + (i & 1)
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestCountBits(t *testing.T) {
	cases := []struct {
		n    int
		want []int
	}{
		{0, []int{0}},
		{1, []int{0, 1}},
		{2, []int{0, 1, 1}},
		{5, []int{0, 1, 1, 2, 1, 2}},
		{7, []int{0, 1, 1, 2, 1, 2, 2, 3}},
	}
	for _, c := range cases {
		if got := CountBits(c.n); !slices.Equal(got, c.want) {
			t.Errorf("CountBits(%d) = %v, want %v", c.n, got, c.want)
		}
	}
}
`,
    solution: `package main

// CountBits returns the popcount of every integer from 0 to n.
// Recurrence: popcount(i) = popcount(i >> 1) + (i & 1).
// i >> 1 drops the lowest bit (already computed); i & 1 adds it back.
// This fills the table in O(n) with one operation per entry.
func CountBits(n int) []int {
	dp := make([]int, n+1)
	for i := 1; i <= n; i++ {
		dp[i] = dp[i>>1] + i&1
	}
	return dp
}
`,
    hints: [
      'From Number of Set Bits: you know how to count the set bits of one number. Doing that for every i in 0..n is O(n log n). Can you reuse earlier answers?',
      'Key insight: i and i>>1 (i with its lowest bit dropped) differ in exactly one position. So popcount(i) = popcount(i>>1) + (1 if that lowest bit was 1, else 0).',
      'Write dp[i] = dp[i>>1] + (i & 1). Because i>>1 < i, dp[i>>1] is always already computed when you need it.',
    ],
  },
  // ── step 7 ─────────────────────────────────────────────────────────────────
  {
    id: 'lc_190_reverse_bits',
    title: 'Reverse Bits',
    category: 'Bit Manipulation',
    difficulty: 'easy',
    tags: ['Bit Manipulation'],
    description: `Reverse the bits of a 32-bit unsigned integer and return the result as a \`uint32\`.

**Example 1:**
\`\`\`
Input:  n = 1  (00000000000000000000000000000001)
Output: 2147483648  (10000000000000000000000000000000)
\`\`\`

**Example 2:**
\`\`\`
Input:  n = 2147483648  (10000000000000000000000000000000)
Output: 1              (00000000000000000000000000000001)
\`\`\`

**Example 3:**
\`\`\`
Input:  n = 4294967295  (11111111111111111111111111111111)
Output: 4294967295
\`\`\`

**Constraints:**
- The input is treated as a 32-bit unsigned integer (uint32).`,
    code: `package main

// ReverseBits reverses all 32 bits of n and returns the result.
func ReverseBits(n uint32) uint32 {
	// TODO: 32 times: shift result left, OR in n's lowest bit, shift n right
	return 0
}
`,
    testCode: `package main

import "testing"

func TestReverseBits(t *testing.T) {
	cases := []struct {
		n, want uint32
	}{
		{0, 0},
		{1, 0x80000000},          // bit 0 → bit 31
		{0x80000000, 1},          // bit 31 → bit 0
		{0xFFFFFFFF, 0xFFFFFFFF}, // all ones stays all ones
		{2, 0x40000000},          // bit 1 → bit 30
		{0x0F0F0F0F, 0xF0F0F0F0},
	}
	for _, c := range cases {
		if got := ReverseBits(c.n); got != c.want {
			t.Errorf("ReverseBits(%08X) = %08X, want %08X", c.n, got, c.want)
		}
	}
}
`,
    solution: `package main

// ReverseBits reverses all 32 bits of n.
// Each iteration: shift result left to make room, OR in n's current bit 0,
// then shift n right to expose the next bit.
func ReverseBits(n uint32) uint32 {
	var result uint32
	for i := 0; i < 32; i++ {
		result = (result << 1) | (n & 1)
		n >>= 1
	}
	return result
}
`,
    hints: [
      'Think of building the reversed number bit-by-bit. Each step you peel off the rightmost bit of n (n & 1) and append it to the left side of result.',
      'To append a bit on the right of result: shift result left by 1 (making room), then OR in the bit. After 32 such steps, result holds the reversed bits.',
      'Use uint32 throughout. After result <<= 1 and result |= n & 1, do n >>= 1 to expose the next input bit. Loop exactly 32 times.',
    ],
  },
  // ── step 8 ─────────────────────────────────────────────────────────────────
  {
    id: 'lc_371_sum_of_two_integers',
    title: 'Sum of Two Integers Without +',
    category: 'Bit Manipulation',
    difficulty: 'medium',
    tags: ['Bit Manipulation', 'Math'],
    description: `Given two integers \`a\` and \`b\`, return their sum without using the \`+\` or \`-\` operators.

**Example 1:**
\`\`\`
Input: a = 1, b = 2
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input: a = -2, b = 3
Output: 1
\`\`\`

**Constraints:**
- -1000 <= a, b <= 1000
- Inputs are int (64-bit signed); no overflow occurs within this range.`,
    code: `package main

// GetSum returns a + b without using the + or - operators.
func GetSum(a, b int) int {
	// TODO: XOR gives sum-without-carry; AND<<1 gives the carry; repeat until carry==0
	return 0
}
`,
    testCode: `package main

import "testing"

func TestGetSum(t *testing.T) {
	cases := []struct {
		a, b, want int
	}{
		{0, 0, 0},
		{1, 2, 3},
		{-2, 3, 1},
		{-1, -1, -2},
		{100, 200, 300},
		{-100, 100, 0},
		{999, 1, 1000},
	}
	for _, c := range cases {
		if got := GetSum(c.a, c.b); got != c.want {
			t.Errorf("GetSum(%d, %d) = %d, want %d", c.a, c.b, got, c.want)
		}
	}
}
`,
    solution: `package main

// GetSum returns a + b using only bitwise operations.
// XOR computes the sum of each bit position ignoring carries.
// AND shifted left computes the carries into the next position.
// Repeat until there are no more carries.
func GetSum(a, b int) int {
	for b != 0 {
		carry := (a & b) << 1
		a ^= b
		b = carry
	}
	return a
}
`,
    hints: [
      'Single-bit addition: 0+0=0, 0+1=1, 1+0=1, 1+1=0 carry 1. The sum bit is XOR; the carry bit is AND.',
      'For multi-bit numbers: a^b gives all sum-without-carry bits. (a&b)<<1 gives all carry bits shifted into the next position. Now you need to add those two results—same problem but with smaller b each round.',
      'In Go, int is 64-bit and two\'s-complement arithmetic works naturally for negatives. The loop terminates because each round the carry has fewer set bits.',
    ],
  },
  // ── step 9 ─────────────────────────────────────────────────────────────────
  {
    id: 'bm_02_enumerate_subsets',
    title: 'Enumerate All Subsets with a Bitmask',
    category: 'Bit Manipulation',
    difficulty: 'easy',
    tags: ['Bit Manipulation', 'Arrays'],
    description: `Given a slice \`nums\` of distinct integers (length <= 20), return all 2^n subsets. Use a bitmask to generate them: for mask in \`0..(1<<n)-1\`, bit \`j\` of mask being set means \`nums[j]\` is in this subset.

Return the subsets in bitmask order (mask 0 first, mask 2^n-1 last). Each subset should list elements in their original order.

**Example 1:**
\`\`\`
Input: nums = [1, 2, 3]
Output: [[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = []
Output: [[]]
\`\`\`

**Constraints:**
- 0 <= len(nums) <= 20
- All elements of nums are distinct`,
    code: `package main

// EnumerateSubsets returns all 2^n subsets of nums in bitmask order.
func EnumerateSubsets(nums []int) [][]int {
	// TODO: loop mask from 0 to (1<<n)-1; for each mask build the subset
	// by checking which bits are set
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestEnumerateSubsets(t *testing.T) {
	t.Run("empty", func(t *testing.T) {
		got := EnumerateSubsets([]int{})
		if len(got) != 1 || len(got[0]) != 0 {
			t.Errorf("EnumerateSubsets([]) = %v, want [[]]", got)
		}
	})
	t.Run("one element", func(t *testing.T) {
		got := EnumerateSubsets([]int{7})
		want := [][]int{{}, {7}}
		if !subsetSliceEqual(got, want) {
			t.Errorf("got %v, want %v", got, want)
		}
	})
	t.Run("three elements", func(t *testing.T) {
		got := EnumerateSubsets([]int{1, 2, 3})
		if len(got) != 8 {
			t.Fatalf("want 8 subsets, got %d", len(got))
		}
		// verify every expected subset appears
		want := [][]int{{}, {1}, {2}, {1, 2}, {3}, {1, 3}, {2, 3}, {1, 2, 3}}
		if !subsetSliceEqual(got, want) {
			t.Errorf("got %v, want %v", got, want)
		}
	})
	t.Run("two elements", func(t *testing.T) {
		got := EnumerateSubsets([]int{5, 9})
		want := [][]int{{}, {5}, {9}, {5, 9}}
		if !subsetSliceEqual(got, want) {
			t.Errorf("got %v, want %v", got, want)
		}
	})
}

func subsetSliceEqual(a, b [][]int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if !slices.Equal(a[i], b[i]) {
			return false
		}
	}
	return true
}
`,
    solution: `package main

// EnumerateSubsets returns all 2^n subsets of nums in bitmask order.
// For mask in 0..(1<<n)-1, bit j set means nums[j] is included.
func EnumerateSubsets(nums []int) [][]int {
	n := len(nums)
	total := 1 << n
	result := make([][]int, total)
	for mask := 0; mask < total; mask++ {
		var subset []int
		for j := 0; j < n; j++ {
			if mask&(1<<j) != 0 {
				subset = append(subset, nums[j])
			}
		}
		result[mask] = subset
	}
	return result
}
`,
    hints: [
      'A bitmask with n bits can represent any subset of n elements: bit j set ↔ element j included. For n=3 elements, mask 5 = 101 means elements 0 and 2 are in the subset.',
      'Loop mask from 0 (empty set) to (1<<n)-1 (full set). For each mask, build the subset by checking bit j: if mask & (1<<j) != 0, include nums[j].',
      'The result slice has exactly 1<<n entries, one per mask. This same loop pattern—iterating over all masks—is the core of bitmask DP.',
    ],
  },
  // ── step 10 ────────────────────────────────────────────────────────────────
  {
    id: 'lc_137_single_number_ii',
    title: 'Single Number II',
    category: 'Bit Manipulation',
    difficulty: 'medium',
    tags: ['Bit Manipulation', 'Array'],
    description: `You are given an integer slice where every element appears exactly three times except for one element, which appears exactly once. Return that single element.

You must solve it in O(n) time and O(1) extra space.

**Example 1:**
\`\`\`
Input: nums = [2, 2, 3, 2]
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0, 1, 0, 1, 0, 1, 99]
Output: 99
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 3 × 10^4
- -2^31 <= nums[i] <= 2^31 - 1
- Every element appears exactly 3 times except for one which appears exactly once`,
    code: `package main

// SingleNumberII returns the element that appears exactly once;
// every other element appears exactly three times.
func SingleNumberII(nums []int) int {
	// TODO: for each of the 64 bit positions, count how many numbers
	// have that bit set; take the count mod 3; the surviving bits form the answer
	return 0
}
`,
    testCode: `package main

import "testing"

func TestSingleNumberII(t *testing.T) {
	cases := []struct {
		nums []int
		want int
	}{
		{[]int{1}, 1},
		{[]int{2, 2, 3, 2}, 3},
		{[]int{0, 1, 0, 1, 0, 1, 99}, 99},
		{[]int{-1, -1, -1, 7}, 7},
		{[]int{-2, -2, -2, -1}, -1},
	}
	for _, c := range cases {
		nums := make([]int, len(c.nums))
		copy(nums, c.nums)
		if got := SingleNumberII(nums); got != c.want {
			t.Errorf("SingleNumberII(%v) = %d, want %d", c.nums, got, c.want)
		}
	}
}
`,
    solution: `package main

// SingleNumberII finds the element that appears once among elements appearing 3×.
// For each bit position, count how many numbers have that bit set.
// If count % 3 == 1, the unique number has that bit set.
// Works for two's-complement int on any word size.
func SingleNumberII(nums []int) int {
	var result int
	for bit := 0; bit < 64; bit++ {
		sum := 0
		for _, n := range nums {
			sum += (n >> bit) & 1
		}
		if sum%3 != 0 {
			result |= 1 << bit
		}
	}
	return result
}
`,
    hints: [
      'XOR no longer works because a^a^a = a, not 0. You need a different way to cancel triples.',
      'Think column by column: look at bit position 0 for all numbers. If the unique number has a 1 there, an odd number of 1s appear in that column (count ≡ 1 mod 3). If it has a 0, the count is divisible by 3.',
      'Loop over all 64 bit positions. For each, count how many numbers have that bit set, take the count mod 3, and use the result to build the answer bit by bit.',
    ],
  },
  // ── step 11 ────────────────────────────────────────────────────────────────
  {
    id: 'lc_260_single_number_iii',
    title: 'Single Number III',
    category: 'Bit Manipulation',
    difficulty: 'medium',
    tags: ['Bit Manipulation', 'Array'],
    description: `You are given an integer slice where every element appears exactly twice except for two elements, which appear exactly once. Return those two unique elements in any order.

Solve in O(n) time and O(1) extra space.

**Example 1:**
\`\`\`
Input: nums = [1, 2, 1, 3, 2, 5]
Output: [3, 5]  (order does not matter)
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1, 2]
Output: [1, 2]
\`\`\`

**Constraints:**
- 2 <= len(nums) <= 3 × 10^4
- -2^31 <= nums[i] <= 2^31 - 1
- Exactly two elements appear once; all others appear exactly twice`,
    code: `package main

// SingleNumberIII returns the two elements that each appear exactly once.
func SingleNumberIII(nums []int) []int {
	// TODO: XOR all to get a^b; find a set bit (they differ there);
	// use it to split nums into two groups, XOR each group
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestSingleNumberIII(t *testing.T) {
	cases := []struct {
		nums []int
		want []int // sorted for comparison
	}{
		{[]int{1, 2}, []int{1, 2}},
		{[]int{1, 2, 1, 3, 2, 5}, []int{3, 5}},
		{[]int{-1, 0, -1, 1}, []int{0, 1}},
		{[]int{4, 1, 4, 6}, []int{1, 6}},
	}
	for _, c := range cases {
		nums := make([]int, len(c.nums))
		copy(nums, c.nums)
		got := SingleNumberIII(nums)
		slices.Sort(got)
		if !slices.Equal(got, c.want) {
			t.Errorf("SingleNumberIII(%v) = %v, want %v", c.nums, got, c.want)
		}
	}
}
`,
    solution: `package main

// SingleNumberIII returns the two elements that each appear exactly once.
// Step 1: XOR everything to get xorAB = a ^ b (a and b are the two unique values).
// Step 2: a and b differ in at least one bit—pick any set bit of xorAB.
// Step 3: partition nums by that bit; each group contains exactly one of a or b.
// Step 4: XOR each group to extract each unique number (duplicates cancel).
func SingleNumberIII(nums []int) []int {
	xorAB := 0
	for _, n := range nums {
		xorAB ^= n
	}
	// isolate the lowest set bit where a and b differ
	diffBit := xorAB & (-xorAB)

	a, b := 0, 0
	for _, n := range nums {
		if n&diffBit != 0 {
			a ^= n
		} else {
			b ^= n
		}
	}
	return []int{a, b}
}
`,
    hints: [
      'XOR all elements: since every duplicate cancels, you get a^b where a and b are the two unique numbers.',
      'a^b is non-zero (a ≠ b), so at least one bit is set in a^b. That bit is set in exactly one of a or b. Use it to split the array into two groups: each group contains one unique number plus some duplicates.',
      'XOR each group independently. Within each group, duplicates cancel and you are left with one unique number—same trick as Single Number.',
    ],
  },
  // ── step 12 ────────────────────────────────────────────────────────────────
  {
    id: 'bm_03_tsp_small',
    title: 'Shortest Tour Visiting All Cities (Bitmask DP)',
    category: 'Bit Manipulation',
    difficulty: 'hard',
    tags: ['Bit Manipulation', 'Dynamic Programming'],
    description: `You are given \`n\` cities (0-indexed) and a distance matrix \`dist\` where \`dist[i][j]\` is the distance from city \`i\` to city \`j\`. Find the minimum total distance of a tour that starts at city 0, visits every other city exactly once, and returns to city 0.

**Example 1:**
\`\`\`
Input: n = 4, dist = [
  [0,1,2,3],
  [1,0,4,2],
  [2,4,0,1],
  [3,2,1,0],
]
Output: 6   (tour: 0→1→3→2→0, cost 1+2+1+2=6)
\`\`\`

**Example 2:**
\`\`\`
Input: n = 2, dist = [[0,5],[5,0]]
Output: 10  (0→1→0)
\`\`\`

**Constraints:**
- 1 <= n <= 15
- 0 <= dist[i][j] <= 1000
- dist[i][i] = 0

**Key state:** \`dp[mask][i]\` = minimum cost to have visited exactly the cities encoded by \`mask\`, currently at city \`i\`. The final answer is the minimum of \`dp[(1<<n)-1][i] + dist[i][0]\` over all \`i\`.`,
    code: `package main

// TSP returns the minimum cost tour starting and ending at city 0,
// visiting all n cities exactly once. n <= 15.
func TSP(n int, dist [][]int) int {
	// TODO: dp[mask][i] = min cost to have visited exactly the cities in mask,
	// currently at city i. Start: dp[1][0] = 0.
	// Transition: for each i in mask and j not in mask:
	//   dp[mask|(1<<j)][j] = min(..., dp[mask][i] + dist[i][j])
	// Answer: min over i of dp[(1<<n)-1][i] + dist[i][0]
	return 0
}
`,
    testCode: `package main

import "testing"

func TestTSP(t *testing.T) {
	cases := []struct {
		n    int
		dist [][]int
		want int
	}{
		{1, [][]int{{0}}, 0},
		{2, [][]int{{0, 5}, {5, 0}}, 10},
		{3, [][]int{{0, 1, 15}, {1, 0, 2}, {15, 2, 0}}, 18},
		{4, [][]int{
			{0, 1, 2, 3},
			{1, 0, 4, 2},
			{2, 4, 0, 1},
			{3, 2, 1, 0},
		}, 6},
	}
	for _, c := range cases {
		if got := TSP(c.n, c.dist); got != c.want {
			t.Errorf("TSP(n=%d) = %d, want %d", c.n, got, c.want)
		}
	}
}
`,
    solution: `package main

// TSP solves the Travelling Salesman Problem for small n (<=15) using bitmask DP.
// State: dp[mask][i] = min cost to have visited exactly the cities in mask and be at city i.
// Time: O(2^n × n^2)  Space: O(2^n × n)
func TSP(n int, dist [][]int) int {
	if n == 1 {
		return 0
	}
	const inf = 1 << 28
	full := (1 << n) - 1
	dp := make([][]int, 1<<n)
	for i := range dp {
		dp[i] = make([]int, n)
		for j := range dp[i] {
			dp[i][j] = inf
		}
	}
	dp[1][0] = 0 // visited only city 0, at city 0, cost 0

	for mask := 1; mask <= full; mask++ {
		if mask&1 == 0 {
			continue // all valid tours include city 0
		}
		for i := 0; i < n; i++ {
			if mask&(1<<i) == 0 || dp[mask][i] == inf {
				continue
			}
			for j := 0; j < n; j++ {
				if mask&(1<<j) != 0 {
					continue // already visited
				}
				next := mask | (1 << j)
				if dp[mask][i]+dist[i][j] < dp[next][j] {
					dp[next][j] = dp[mask][i] + dist[i][j]
				}
			}
		}
	}

	ans := inf
	for i := 1; i < n; i++ {
		if dp[full][i]+dist[i][0] < ans {
			ans = dp[full][i] + dist[i][0]
		}
	}
	return ans
}
`,
    hints: [
      'From Enumerate Subsets: a bitmask encodes which cities you have visited. With n<=15 cities, the mask has at most 15 bits—only 32768 distinct masks.',
      'Define dp[mask][i] = minimum travel cost to have visited exactly the cities in mask, ending at city i (bit 0 is always set since you start there). Start with dp[0b1][0] = 0 (only city 0 visited, cost 0).',
      'Transition: for each (mask, i) with known cost, try extending to any unvisited city j. When mask == (1<<n)-1 (all visited), add the return leg dist[i][0] and take the minimum over all i.',
    ],
  },
  // ── step 13 ────────────────────────────────────────────────────────────────
  {
    id: 'bm_04_gcd_binary',
    title: 'GCD via Binary Algorithm',
    category: 'Math',
    difficulty: 'easy',
    tags: ['Math', 'Bit Manipulation'],
    description: `Implement a function that returns the greatest common divisor (GCD) of two non-negative integers \`a\` and \`b\` using the binary GCD algorithm (Stein's algorithm), which replaces division with bit shifts and subtraction.

The rules are:
- gcd(0, b) = b, gcd(a, 0) = a
- If both even: gcd(a, b) = 2 × gcd(a/2, b/2)
- If a even, b odd: gcd(a, b) = gcd(a/2, b)
- If a odd, b even: gcd(a, b) = gcd(a, b/2)
- If both odd and a > b: gcd(a, b) = gcd((a-b)/2, b)
- If both odd and a <= b: gcd(a, b) = gcd(a, (b-a)/2)

**Example 1:**
\`\`\`
Input: a = 12, b = 8
Output: 4
\`\`\`

**Example 2:**
\`\`\`
Input: a = 100, b = 75
Output: 25
\`\`\`

**Constraints:**
- 0 <= a, b <= 10^9
- gcd(0, 0) = 0`,
    code: `package main

// GCD returns the greatest common divisor of a and b using the binary algorithm.
// Use &1 to test parity and >>1 to halve—no division operator needed.
func GCD(a, b int) int {
	// TODO: handle base cases, then apply the binary GCD rules above
	return 0
}
`,
    testCode: `package main

import "testing"

func TestGCD(t *testing.T) {
	cases := []struct {
		a, b, want int
	}{
		{0, 0, 0},
		{0, 5, 5},
		{5, 0, 5},
		{12, 8, 4},
		{100, 75, 25},
		{17, 5, 1},
		{48, 18, 6},
		{1000000000, 999999999, 1},
		{270, 192, 6},
	}
	for _, c := range cases {
		if got := GCD(c.a, c.b); got != c.want {
			t.Errorf("GCD(%d, %d) = %d, want %d", c.a, c.b, got, c.want)
		}
	}
}
`,
    solution: `package main

// GCD returns the greatest common divisor of a and b.
// Binary GCD (Stein's algorithm): avoids division by using &1 and >>1.
func GCD(a, b int) int {
	if a == 0 {
		return b
	}
	if b == 0 {
		return a
	}
	// count and strip all shared factors of 2
	shift := 0
	for (a|b)&1 == 0 {
		a >>= 1
		b >>= 1
		shift++
	}
	// now at least one of a, b is odd; loop until b == 0
	for b != 0 {
		for a&1 == 0 {
			a >>= 1
		}
		for b&1 == 0 {
			b >>= 1
		}
		if a > b {
			a, b = b, a
		}
		b -= a // b is now even (both were odd, odd-odd=even)
	}
	return a << shift
}
`,
    hints: [
      'Test parity with &1: a&1==0 means a is even. Halve with >>1 (same as dividing by 2, no division operator).',
      'If both a and b are even, factor out a 2 (record it in a shift counter) and halve both. Repeat until at least one is odd.',
      'Now loop: strip all factors of 2 from a and from b (each alone is fine since gcd(2k, m) = gcd(k,m) when m is odd). Then both are odd; subtract the smaller from the larger (the difference is even) and continue.',
    ],
  },
  // ── step 14 ────────────────────────────────────────────────────────────────
  {
    id: 'bm_05_is_prime',
    title: 'Is Prime (Trial Division)',
    category: 'Math',
    difficulty: 'easy',
    tags: ['Math'],
    description: `Given a non-negative integer \`n\`, return \`true\` if \`n\` is a prime number and \`false\` otherwise.

A prime is an integer greater than 1 whose only divisors are 1 and itself.

**Example 1:**
\`\`\`
Input: n = 17
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: n = 100
Output: false   (100 = 4 × 25)
\`\`\`

**Constraints:**
- 0 <= n <= 10^9
- Solve in O(sqrt n) using trial division.`,
    code: `package main

// IsPrime reports whether n is a prime number.
func IsPrime(n int) bool {
	// TODO: handle n < 2; check divisors up to sqrt(n)
	return false
}
`,
    testCode: `package main

import "testing"

func TestIsPrime(t *testing.T) {
	cases := []struct {
		n    int
		want bool
	}{
		{0, false},
		{1, false},
		{2, true},
		{3, true},
		{4, false},
		{17, true},
		{97, true},
		{100, false},
		{999, false}, // 999 = 3 × 333
		{997, true},
		{104729, true}, // prime
		{104730, false},
	}
	for _, c := range cases {
		if got := IsPrime(c.n); got != c.want {
			t.Errorf("IsPrime(%d) = %v, want %v", c.n, got, c.want)
		}
	}
}
`,
    solution: `package main

// IsPrime reports whether n is a prime number.
// Trial division: if n has a factor d, then min(d, n/d) <= sqrt(n),
// so checking up to sqrt(n) is sufficient.
func IsPrime(n int) bool {
	if n < 2 {
		return false
	}
	if n < 4 {
		return true // 2 and 3
	}
	if n%2 == 0 || n%3 == 0 {
		return false
	}
	// all primes > 3 are of the form 6k±1
	for i := 5; i*i <= n; i += 6 {
		if n%i == 0 || n%(i+2) == 0 {
			return false
		}
	}
	return true
}
`,
    hints: [
      'If n has a factor d, the smaller of d and n/d is at most sqrt(n). So you only need to check divisors up to sqrt(n) — stop as soon as i*i > n.',
      'First check 2 and 3 as special cases. All other primes are of the form 6k±1 (every other candidate is divisible by 2 or 3), so step by 6 and check i and i+2.',
      'Start the loop at i=5. Stop when i*i > n (integer comparison avoids floating-point). If no divisor is found, n is prime.',
    ],
  },
  // ── step 15 ────────────────────────────────────────────────────────────────
  {
    id: 'lc_204_count_primes',
    title: 'Count Primes',
    category: 'Math',
    difficulty: 'medium',
    tags: ['Math', 'Arrays'],
    description: `Given an integer \`n\`, return the number of prime numbers strictly less than \`n\`.

**Example 1:**
\`\`\`
Input: n = 10
Output: 4   (primes: 2, 3, 5, 7)
\`\`\`

**Example 2:**
\`\`\`
Input: n = 100
Output: 25
\`\`\`

**Constraints:**
- 0 <= n <= 5 × 10^6
- Solve in O(n log log n) using the Sieve of Eratosthenes.`,
    code: `package main

// CountPrimes returns the number of primes strictly less than n.
func CountPrimes(n int) int {
	// TODO: sieve of Eratosthenes — allocate a boolean slice of length n,
	// mark multiples of each prime as composite, count survivors
	return 0
}
`,
    testCode: `package main

import "testing"

func TestCountPrimes(t *testing.T) {
	cases := []struct {
		n, want int
	}{
		{0, 0},
		{1, 0},
		{2, 0},
		{3, 1},  // just 2
		{10, 4}, // 2,3,5,7
		{20, 8}, // 2,3,5,7,11,13,17,19
		{100, 25},
		{1000, 168},
	}
	for _, c := range cases {
		if got := CountPrimes(c.n); got != c.want {
			t.Errorf("CountPrimes(%d) = %d, want %d", c.n, got, c.want)
		}
	}
}
`,
    solution: `package main

// CountPrimes returns the number of primes strictly less than n.
// Sieve of Eratosthenes: start with all numbers marked prime,
// then for each prime p, mark all multiples of p (starting at p×p) composite.
func CountPrimes(n int) int {
	if n < 2 {
		return 0
	}
	composite := make([]bool, n)
	composite[0], composite[1] = true, true
	for p := 2; p*p < n; p++ {
		if composite[p] {
			continue
		}
		for m := p * p; m < n; m += p {
			composite[m] = true
		}
	}
	count := 0
	for _, c := range composite {
		if !c {
			count++
		}
	}
	return count
}
`,
    hints: [
      'Trial division (from Is Prime) for every number up to n is O(n × sqrt(n))—too slow for n=5×10^6. The Sieve is O(n log log n).',
      'Allocate composite[0..n-1], all false. For each p starting at 2: if composite[p] is false, p is prime. Mark all multiples of p (starting at p×p — smaller multiples were already marked by earlier primes) as composite.',
      'Start the inner loop at p×p, not 2×p, because every multiple p×k for k<p was already marked when we processed k. Stop the outer loop when p×p >= n.',
    ],
  },
  // ── step 16 ────────────────────────────────────────────────────────────────
  {
    id: 'lc_050_powx_n',
    title: 'Pow(x, n)',
    category: 'Math',
    difficulty: 'medium',
    tags: ['Math', 'Recursion'],
    description: `Implement \`MyPow(x, n)\` which computes \`x\` raised to the power \`n\`.

**Example 1:**
\`\`\`
Input: x = 2.0, n = 10
Output: 1024.0
\`\`\`

**Example 2:**
\`\`\`
Input: x = 2.0, n = -2
Output: 0.25   (1 / 4.0)
\`\`\`

**Constraints:**
- -100.0 < x < 100.0
- -2^31 <= n <= 2^31 - 1
- Either x != 0.0 or n > 0
- Results fit in a float64.
- Solve in O(log n) — do not loop n times.`,
    code: `package main

// MyPow returns x raised to the power n.
func MyPow(x float64, n int) float64 {
	// TODO: if n is negative, invert x and negate n.
	// Then: if n is even, recurse on x*x with n/2;
	// if n is odd, multiply x by that result.
	return 0
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestMyPow(t *testing.T) {
	cases := []struct {
		x    float64
		n    int
		want float64
	}{
		{2.0, 10, 1024.0},
		{2.0, 0, 1.0},
		{2.0, 1, 2.0},
		{2.0, -2, 0.25},
		{1.0, -2147483648, 1.0},
		{0.5, 3, 0.125},
		{3.0, 5, 243.0},
		{2.0, 31, 2147483648.0},
	}
	const eps = 1e-9
	for _, c := range cases {
		got := MyPow(c.x, c.n)
		if math.Abs(got-c.want) > eps*math.Abs(c.want)+eps {
			t.Errorf("MyPow(%v, %d) = %v, want %v", c.x, c.n, got, c.want)
		}
	}
}
`,
    solution: `package main

// MyPow returns x^n using fast (binary) exponentiation.
// Each recursive call halves n, giving O(log n) multiplications.
func MyPow(x float64, n int) float64 {
	if n < 0 {
		x = 1 / x
		n = -n
	}
	return fastPow(x, n)
}

func fastPow(x float64, n int) float64 {
	if n == 0 {
		return 1
	}
	half := fastPow(x, n/2)
	if n%2 == 0 {
		return half * half
	}
	return half * half * x
}
`,
    hints: [
      'Naively multiplying x by itself n times is O(n)—too slow for n near 2^31. Can you compute x^(n/2) first and then square it?',
      'x^n = (x^(n/2))^2 when n is even; x^n = x × (x^(n/2))^2 when n is odd. This halves n each step, giving O(log n) multiplications.',
      'Handle negative n: x^(-n) = (1/x)^n. Watch out for n = -2147483648: negating it overflows int32, but in Go int is 64-bit so just use int throughout.',
    ],
  },
  // ── step 17 ────────────────────────────────────────────────────────────────
  {
    id: 'bm_06_mod_exp',
    title: 'Modular Exponentiation',
    category: 'Math',
    difficulty: 'medium',
    tags: ['Math', 'Bit Manipulation'],
    description: `Given non-negative integers \`base\`, \`exp\`, and \`mod\` (mod > 0), compute \`(base^exp) % mod\` efficiently.

Intermediate products can exceed int64 range if you are not careful. Apply \`% mod\` after every multiplication.

**Example 1:**
\`\`\`
Input: base = 2, exp = 10, mod = 1000
Output: 24   (1024 % 1000)
\`\`\`

**Example 2:**
\`\`\`
Input: base = 3, exp = 4, mod = 5
Output: 1   (81 % 5)
\`\`\`

**Constraints:**
- 0 <= base, exp <= 10^9
- 1 <= mod <= 10^9
- base^exp may be astronomically large; never compute it fully.`,
    code: `package main

// ModPow returns (base^exp) % mod.
func ModPow(base, exp, mod int) int {
	// TODO: same squaring loop as MyPow, but take % mod after every multiply
	return 0
}
`,
    testCode: `package main

import "testing"

func TestModPow(t *testing.T) {
	cases := []struct {
		base, exp, mod, want int
	}{
		{2, 10, 1000, 24},
		{2, 0, 7, 1},
		{0, 0, 7, 1},
		{3, 4, 5, 1},
		{5, 3, 13, 8},   // 125 % 13 = 8
		{2, 30, 1000000007, 73741817}, // 2^30 mod 10^9+7
		{7, 1, 1000000007, 7},
		{1000000006, 2, 1000000007, 1}, // (p-1)^2 ≡ 1 mod p
	}
	for _, c := range cases {
		if got := ModPow(c.base, c.exp, c.mod); got != c.want {
			t.Errorf("ModPow(%d, %d, %d) = %d, want %d", c.base, c.exp, c.mod, got, c.want)
		}
	}
}
`,
    solution: `package main

// ModPow returns (base^exp) % mod using iterative fast exponentiation.
// Apply mod after every multiplication to keep values < mod^2 < 10^18,
// well within int64 range (Go's int is 64-bit on 64-bit platforms).
func ModPow(base, exp, mod int) int {
	result := 1
	base %= mod
	for exp > 0 {
		if exp&1 == 1 {
			result = result * base % mod
		}
		base = base * base % mod
		exp >>= 1
	}
	return result
}
`,
    hints: [
      'Same squaring idea as Pow(x,n), but every multiply must be followed by % mod to avoid overflow. In Go, int is 64-bit, so base < 10^9 means base*base < 10^18 which fits.',
      'Use an iterative loop: maintain result=1 and reduce exp bit by bit (exp >>= 1). When the current bit is 1 (exp & 1), multiply result by the current base.',
      'At each step: square base and halve exp. Because you apply % mod after every step, base stays below mod and so does result.',
    ],
  },
  // ── digit loop (lead-up to Happy Number and Factorial Trailing Zeroes) ─────
  {
    id: 'bm_07_digit_sum',
    title: 'Sum of Digits',
    difficulty: 'easy',
    category: 'Math',
    tags: ['Math'],
    description: `Given a non-negative integer \`n\`, return the sum of its decimal digits.

Do it with arithmetic, not by converting to a string. \`n % 10\` gives the last digit and \`n / 10\` removes it; repeat until nothing is left. This "divide until zero" loop is the engine behind many number problems.

**Example 1:**
\`\`\`
Input:  n = 493
Output: 16
Explanation: 4 + 9 + 3 = 16
\`\`\`

**Example 2:**
\`\`\`
Input:  n = 0
Output: 0
\`\`\`

**Constraints:**
- 0 <= n <= 2^31 - 1`,
    code: `package main

// DigitSum returns the sum of the decimal digits of n.
func DigitSum(n int) int {
	// TODO: while n > 0, add n % 10 to a total and divide n by 10.
	return -1
}
`,
    testCode: `package main

import "testing"

func TestDigitSum(t *testing.T) {
	tests := []struct{ n, want int }{
		{0, 0},
		{7, 7},
		{10, 1},
		{493, 16},
		{1000000, 1},
		{99999, 45},
		{2147483647, 46},
	}
	for _, tt := range tests {
		if got := DigitSum(tt.n); got != tt.want {
			t.Errorf("DigitSum(%d) = %d, want %d", tt.n, got, tt.want)
		}
	}
}
`,
    solution: `package main

// DigitSum returns the sum of the decimal digits of n.
func DigitSum(n int) int {
	sum := 0
	for n > 0 {
		sum += n % 10
		n /= 10
	}
	return sum
}
`,
    hints: [
      'n % 10 is the last decimal digit of n. For 493 it is 3.',
      'n / 10 (integer division) drops the last digit: 493 becomes 49. Loop while n > 0, adding the last digit each time.',
    ],
  },
  // ── step 18 ────────────────────────────────────────────────────────────────
  {
    id: 'lc_202_happy_number',
    title: 'Happy Number',
    category: 'Math',
    difficulty: 'easy',
    tags: ['Math', 'Hash Map'],
    description: `A happy number is defined by the following process: starting from any positive integer, repeatedly replace the number with the sum of the squares of its digits. If the process eventually reaches 1, the number is happy; if it loops forever without reaching 1, it is not happy.

Given a positive integer \`n\`, return \`true\` if it is happy and \`false\` otherwise.

**Example 1:**
\`\`\`
Input: n = 19
Output: true
Explanation: 19 → 1² + 9² = 82 → 8² + 2² = 68 → 6² + 8² = 100 → 1² = 1
\`\`\`

**Example 2:**
\`\`\`
Input: n = 2
Output: false   (enters a cycle)
\`\`\`

**Constraints:**
- 1 <= n <= 2^31 - 1`,
    code: `package main

// IsHappy reports whether n is a happy number.
func IsHappy(n int) bool {
	// TODO: compute digit-square-sum in a loop; detect a cycle with a visited set
	return false
}
`,
    testCode: `package main

import "testing"

func TestIsHappy(t *testing.T) {
	cases := []struct {
		n    int
		want bool
	}{
		{1, true},
		{7, true},
		{10, true},
		{19, true},
		{2, false},
		{3, false},
		{4, false},
		{100, true},
		{116, false},
	}
	for _, c := range cases {
		if got := IsHappy(c.n); got != c.want {
			t.Errorf("IsHappy(%d) = %v, want %v", c.n, got, c.want)
		}
	}
}
`,
    solution: `package main

// IsHappy reports whether n is a happy number.
// Unhappy numbers cycle; we detect the cycle with a visited set.
func IsHappy(n int) bool {
	seen := map[int]bool{}
	for n != 1 {
		if seen[n] {
			return false
		}
		seen[n] = true
		n = digitSquareSum(n)
	}
	return true
}

func digitSquareSum(n int) int {
	sum := 0
	for n > 0 {
		d := n % 10
		sum += d * d
		n /= 10
	}
	return sum
}
`,
    hints: [
      'Extract each digit with n % 10 (the ones digit) and n /= 10 to remove it. Sum the squares of all digits.',
      'If n is not happy, the sequence of sums will eventually cycle. Detect the cycle by storing every seen value in a map; if you revisit a value, return false.',
      'An alternative to the visited set is Floyd\'s cycle detection (slow/fast pointers), but the set approach is simpler and uses O(log n) space at most.',
    ],
  },
  // ── step 19 ────────────────────────────────────────────────────────────────
  {
    id: 'lc_172_factorial_trailing_zeroes',
    title: 'Factorial Trailing Zeroes',
    category: 'Math',
    difficulty: 'medium',
    tags: ['Math'],
    description: `Given a non-negative integer \`n\`, return the number of trailing zeroes in \`n!\` (n factorial).

**Example 1:**
\`\`\`
Input: n = 5
Output: 1   (5! = 120, one trailing zero)
\`\`\`

**Example 2:**
\`\`\`
Input: n = 25
Output: 6
Explanation: 25! has 6 trailing zeroes (25/5=5, 25/25=1, total=6)
\`\`\`

**Constraints:**
- 0 <= n <= 10^4
- Solve in O(log n) — do not compute n! directly.`,
    code: `package main

// TrailingZeroes returns the number of trailing zeroes in n!.
func TrailingZeroes(n int) int {
	// TODO: a trailing zero needs a factor of 10 = 2 × 5;
	// 2s are plentiful, so count powers of 5 in 1..n
	return 0
}
`,
    testCode: `package main

import "testing"

func TestTrailingZeroes(t *testing.T) {
	cases := []struct {
		n, want int
	}{
		{0, 0},
		{1, 0},
		{4, 0},
		{5, 1},
		{10, 2},
		{25, 6},
		{100, 24},
		{1000, 249},
	}
	for _, c := range cases {
		if got := TrailingZeroes(c.n); got != c.want {
			t.Errorf("TrailingZeroes(%d) = %d, want %d", c.n, got, c.want)
		}
	}
}
`,
    solution: `package main

// TrailingZeroes returns the number of trailing zeroes in n!.
// Each trailing zero comes from a factor of 10 = 2 × 5.
// Factors of 2 are more common than factors of 5, so count powers of 5.
// floor(n/5) counts multiples of 5; floor(n/25) adds the extra factor from
// multiples of 25 (which contribute two 5s), etc.
func TrailingZeroes(n int) int {
	count := 0
	for n >= 5 {
		n /= 5
		count += n
	}
	return count
}
`,
    hints: [
      'A trailing zero requires 10 = 2 × 5 as a factor of n!. Every even number contributes a 2, so 2s are never the bottleneck. Count how many times 5 divides into n!.',
      'The number of multiples of 5 in [1, n] is floor(n/5). But multiples of 25 contribute two 5s each, multiples of 125 contribute three, etc. Add floor(n/5) + floor(n/25) + floor(n/125) + …',
      'Equivalently: repeatedly divide n by 5 (integer division) and add the result each time, until n < 5. Same idea as removing prime factors one level at a time.',
    ],
  },
]

export const BIT_MATH_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  order: 11201 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
