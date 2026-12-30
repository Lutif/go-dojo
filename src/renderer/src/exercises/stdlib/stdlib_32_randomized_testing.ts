import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_32_randomized_testing',
  title: 'Randomized Testing & Fuzzing',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'intermediate',
  order: 32,
  description: `**Property-based testing** and **fuzzing** use randomization to test code:

1. **Fuzz testing:** Generate random inputs, verify the program doesn't crash
2. **Property testing:** Define an invariant (property), generate random inputs, verify it always holds
3. **Metamorphic testing:** Apply transformations, verify the output transforms correctly

Example: Testing a sort function
- **Fuzz:** Generate random slices, verify sort doesn't panic
- **Property:** After sorting, length unchanged + all elements present + is sorted
- **Metamorphic:** Sort(Sort(x)) == Sort(x) (idempotent)

**Your task:** Implement property generators, invariant checkers, and metamorphic testers.`,
  code: `package main

import (
	"math/rand"
)

// FuzzSort generates random integer slices and verifies sort doesn't crash.
// Returns true if all fuzz trials passed (no panics).
// Use provided *rand.Rand for determinism.
func FuzzSort(r *rand.Rand, trials int, maxLen int) bool {
	// TODO: Generate random slices, call sort on each, verify no panic
	// Return true if all trials completed successfully
	return true
}

// PropertySortInvariant verifies sort preserves length and elements.
// Property: After sorting, length must equal original, and all elements present.
func PropertySortInvariant(items []int) bool {
	// TODO: Make a copy, sort it, verify length and element counts match
	return true
}

// PropertySortOrdering verifies the slice is actually sorted after sort.
func PropertySortOrdering(items []int) bool {
	// TODO: Sort a copy, check it's in ascending order
	return true
}

// MetamorphicSortIdempotent verifies sort(sort(x)) == sort(x).
// Property: applying sort twice should equal applying it once.
func MetamorphicSortIdempotent(items []int) bool {
	// TODO: Sort, then sort again, verify results are identical
	return true
}

// GenerateRandomString generates a random string of length n using charset.
// For use in property-based tests of string functions.
func GenerateRandomString(r *rand.Rand, n int, charset string) string {
	// TODO
	return ""
}

// FuzzStringReverse generates random strings and verifies Reverse(Reverse(x)) == x.
func FuzzStringReverse(r *rand.Rand, trials int) bool {
	// TODO: Generate random strings, reverse twice, verify equality
	return true
}

var _ = rand.Intn`,
  testCode: `package main

import (
	"math/rand"
	"sort"
	"testing"
)

func TestFuzzSort(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	result := FuzzSort(r, 100, 100)
	if !result {
		t.Error("FuzzSort failed")
	}
}

func TestPropertySortInvariant(t *testing.T) {
	tests := [][]int{
		{5, 2, 8, 1},
		{1, 1, 1, 1},
		{9, 8, 7, 6, 5},
		{},
		{1},
	}

	for _, items := range tests {
		if !PropertySortInvariant(items) {
			t.Errorf("PropertySortInvariant failed for %v", items)
		}
	}
}

func TestPropertySortOrdering(t *testing.T) {
	tests := []struct {
		items []int
		ok    bool
	}{
		{[]int{1, 2, 3, 4}, true},
		{[]int{5, 2, 8, 1}, false},
		{[]int{}, true},
		{[]int{1}, true},
	}

	for _, tt := range tests {
		copy := make([]int, len(tt.items))
		for i := range tt.items {
			copy[i] = tt.items[i]
		}

		result := PropertySortOrdering(copy)
		if result != tt.ok {
			t.Errorf("PropertySortOrdering(%v) = %v, want %v", tt.items, result, tt.ok)
		}
	}
}

func TestMetamorphicSortIdempotent(t *testing.T) {
	tests := [][]int{
		{5, 2, 8, 1},
		{1, 2, 3},
		{3, 2, 1},
		{},
		{42},
	}

	for _, items := range tests {
		if !MetamorphicSortIdempotent(items) {
			t.Errorf("MetamorphicSortIdempotent failed for %v", items)
		}
	}
}

func TestGenerateRandomString(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	s := GenerateRandomString(r, 10, "abc")

	if len(s) != 10 {
		t.Errorf("length = %d, want 10", len(s))
	}

	for _, c := range s {
		if c != 'a' && c != 'b' && c != 'c' {
			t.Errorf("char %c not in charset", c)
		}
	}
}

func TestFuzzStringReverse(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	result := FuzzStringReverse(r, 100)
	if !result {
		t.Error("FuzzStringReverse failed")
	}
}`,
  solution: `package main

import (
	"math/rand"
	"sort"
)

func FuzzSort(r *rand.Rand, trials int, maxLen int) bool {
	for i := 0; i < trials; i++ {
		len := r.Intn(maxLen + 1)
		items := make([]int, len)
		for j := 0; j < len; j++ {
			items[j] = r.Intn(1000)
		}
		sort.Ints(items)
	}
	return true
}

func PropertySortInvariant(items []int) bool {
	original := make([]int, len(items))
	copy(original, items)

	sorted := make([]int, len(items))
	copy(sorted, items)
	sort.Ints(sorted)

	if len(sorted) != len(original) {
		return false
	}

	originalCounts := map[int]int{}
	for _, v := range original {
		originalCounts[v]++
	}

	sortedCounts := map[int]int{}
	for _, v := range sorted {
		sortedCounts[v]++
	}

	for v, count := range originalCounts {
		if sortedCounts[v] != count {
			return false
		}
	}

	return true
}

func PropertySortOrdering(items []int) bool {
	sorted := make([]int, len(items))
	copy(sorted, items)
	sort.Ints(sorted)

	for i := 0; i < len(sorted)-1; i++ {
		if sorted[i] > sorted[i+1] {
			return false
		}
	}

	return true
}

func MetamorphicSortIdempotent(items []int) bool {
	sorted1 := make([]int, len(items))
	copy(sorted1, items)
	sort.Ints(sorted1)

	sorted2 := make([]int, len(sorted1))
	copy(sorted2, sorted1)
	sort.Ints(sorted2)

	if len(sorted1) != len(sorted2) {
		return false
	}

	for i := range sorted1 {
		if sorted1[i] != sorted2[i] {
			return false
		}
	}

	return true
}

func GenerateRandomString(r *rand.Rand, n int, charset string) string {
	b := make([]byte, n)
	for i := 0; i < n; i++ {
		b[i] = charset[r.Intn(len(charset))]
	}
	return string(b)
}

func FuzzStringReverse(r *rand.Rand, trials int) bool {
	for i := 0; i < trials; i++ {
		s := GenerateRandomString(r, r.Intn(50), "abcdefghijklmnopqrstuvwxyz")

		reversed := reverseString(s)
		reversedTwice := reverseString(reversed)

		if s != reversedTwice {
			return false
		}
	}
	return true
}

func reverseString(s string) string {
	runes := []rune(s)
	for i, j := 0, len(runes)-1; i < j; i, j = i+1, j-1 {
		runes[i], runes[j] = runes[j], runes[i]
	}
	return string(runes)
}

var _ = rand.Intn`,
  hints: [
    'FuzzSort: Generate random slices using r.Intn, call sort.Ints on them. If it completes without panic, the trial passed.',
    'PropertySortInvariant: Make a copy, sort it, verify length and element counts (using a map) match the original.',
    'PropertySortOrdering: Sort a copy, then check that sorted[i] <= sorted[i+1] for all valid i.',
    'MetamorphicSortIdempotent: Sort once, then sort the result again. Compare the two sorted slices for equality.',
    'GenerateRandomString: Loop n times, pick random index in charset, append to a byte slice, return as string.',
    'FuzzStringReverse: Generate random strings, reverse twice, verify original == reverse(reverse(original)).'
  ],
}

export default exercise
