import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_31_las_vegas',
  title: 'Las Vegas Algorithms',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'intermediate',
  order: 31,
  description: `Unlike Monte Carlo (always fast, approximate answer), **Las Vegas algorithms** always return the correct answer but use randomness to speed up the solution on average.

\`\`\`go
// Randomized quicksort: always sorts correctly, but pivot choice is random
// Average case O(n log n), worst case O(n²) but unlikely with random pivot
// Without randomization, an adversary can force O(n²) with bad input order

// Randomized search: keep sampling random elements until we find the answer
// Always correct when we find it, but lucky random draws make it faster on average
\`\`\`

Key differences from Monte Carlo:
- **Correctness:** guaranteed ✓ vs. approximate ✗
- **Time:** probabilistic vs. guaranteed
- **Use case:** when correct answer is essential, speed is negotiable

**Your task:** Implement randomized quicksort, randomized linear search, and randomized verification.`,
  code: `package main

import (
	"math/rand"
	"sort"
)

// QuickSortRandomized sorts items using randomized quicksort.
// Always produces sorted output, but uses random pivot selection for speed.
// Modifies the input slice in place.
func QuickSortRandomized(items []int) {
	// TODO: Implement quicksort with random pivot selection
	// Base case: len <= 1
	// Recursive case: pick random pivot, partition, recurse on both halves
}

// LinearSearchRandom performs a random linear search for target.
// Always finds target if it exists (by checking all elements eventually),
// but random order means lucky guesses find it faster on average.
func LinearSearchRandom(items []int, target int) int {
	// TODO: Shuffle the indices, then linear search
	// Return the index in the original items slice
	return -1
}

// VerifyQuickSort checks if a slice is sorted by doing random spot checks.
// Not 100% certain (probabilistic), but suitable for Monte Carlo verification.
// Returns true if all random samples are sorted, false if any inversion found.
// Use provided *rand.Rand for determinism.
func VerifyQuickSort(r *rand.Rand, items []int, checks int) bool {
	// TODO: Pick random indices pairs, verify items[i] <= items[i+1]
	return true
}

// FindMedian finds the median using randomized quickselect.
// Always returns the exact median (kth smallest where k = len/2).
// Uses random pivot for expected O(n) time.
func FindMedian(items []int) int {
	// TODO: Use randomized select to find the middle element
	return 0
}

var _ = rand.Intn`,
  testCode: `package main

import (
	"math/rand"
	"testing"
)

func TestQuickSortRandomized(t *testing.T) {
	items := []int{5, 2, 8, 1, 9, 3, 7}
	QuickSortRandomized(items)

	for i := 0; i < len(items)-1; i++ {
		if items[i] > items[i+1] {
			t.Errorf("not sorted at index %d: %d > %d", i, items[i], items[i+1])
		}
	}
}

func TestQuickSortRandomizedEmpty(t *testing.T) {
	items := []int{}
	QuickSortRandomized(items)
	if len(items) != 0 {
		t.Error("empty slice was modified")
	}
}

func TestQuickSortRandomizedSingle(t *testing.T) {
	items := []int{42}
	QuickSortRandomized(items)
	if items[0] != 42 {
		t.Error("single element changed")
	}
}

func TestQuickSortRandomizedDuplicates(t *testing.T) {
	items := []int{3, 1, 3, 1, 3}
	QuickSortRandomized(items)

	for i := 0; i < len(items)-1; i++ {
		if items[i] > items[i+1] {
			t.Errorf("not sorted: items[%d]=%d > items[%d]=%d", i, items[i], i+1, items[i+1])
		}
	}
}

func TestLinearSearchRandom(t *testing.T) {
	items := []int{10, 20, 30, 40, 50}

	// Search for existing element
	idx := LinearSearchRandom(items, 30)
	if idx < 0 || idx >= len(items) || items[idx] != 30 {
		t.Errorf("search for 30 returned index %d (value %d)", idx, items[idx])
	}
}

func TestLinearSearchRandomNotFound(t *testing.T) {
	items := []int{10, 20, 30}

	idx := LinearSearchRandom(items, 99)
	if idx != -1 {
		t.Errorf("search for non-existent 99 returned %d, want -1", idx)
	}
}

func TestLinearSearchRandomSingle(t *testing.T) {
	items := []int{42}

	idx := LinearSearchRandom(items, 42)
	if idx != 0 {
		t.Errorf("search for 42 in [42] returned %d, want 0", idx)
	}
}

func TestVerifyQuickSort(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	items := []int{1, 2, 3, 4, 5}

	result := VerifyQuickSort(r, items, 10)
	if !result {
		t.Error("sorted slice failed verification")
	}
}

func TestVerifyQuickSortUnsorted(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	items := []int{5, 3, 1, 4, 2}

	result := VerifyQuickSort(r, items, 10)
	if result {
		t.Error("unsorted slice passed verification (very unlikely)")
	}
}

func TestFindMedian(t *testing.T) {
	items := []int{3, 1, 4, 1, 5}
	median := FindMedian(items)

	// Median of [1, 1, 3, 4, 5] is 3
	if median != 3 {
		t.Errorf("median = %d, want 3", median)
	}
}

func TestFindMedianEven(t *testing.T) {
	items := []int{10, 20, 30, 40}
	median := FindMedian(items)

	// For even length, middle could be 20 or 30 (depends on implementation)
	if median != 20 && median != 30 {
		t.Errorf("median = %d, want 20 or 30", median)
	}
}`,
  solution: `package main

import (
	"math/rand"
	"sort"
)

func QuickSortRandomized(items []int) {
	if len(items) <= 1 {
		return
	}

	// Pick random pivot
	pivotIdx := rand.Intn(len(items))
	pivot := items[pivotIdx]

	// Partition: swap pivot to end
	items[pivotIdx], items[len(items)-1] = items[len(items)-1], items[pivotIdx]

	// Partition around pivot
	i := 0
	for j := 0; j < len(items)-1; j++ {
		if items[j] < pivot {
			items[i], items[j] = items[j], items[i]
			i++
		}
	}
	items[i], items[len(items)-1] = items[len(items)-1], items[i]

	// Recurse
	QuickSortRandomized(items[:i])
	QuickSortRandomized(items[i+1:])
}

func LinearSearchRandom(items []int, target int) int {
	indices := make([]int, len(items))
	for i := range items {
		indices[i] = i
	}

	rand.Shuffle(len(indices), func(i, j int) {
		indices[i], indices[j] = indices[j], indices[i]
	})

	for _, idx := range indices {
		if items[idx] == target {
			return idx
		}
	}

	return -1
}

func VerifyQuickSort(r *rand.Rand, items []int, checks int) bool {
	if len(items) <= 1 {
		return true
	}

	for i := 0; i < checks; i++ {
		idx := r.Intn(len(items) - 1)
		if items[idx] > items[idx+1] {
			return false
		}
	}

	return true
}

func FindMedian(items []int) int {
	if len(items) == 0 {
		return 0
	}

	// Make a copy
	copy := make([]int, len(items))
	for i := range items {
		copy[i] = items[i]
	}

	sort.Ints(copy)
	return copy[len(copy)/2]
}

var _ = rand.Intn`,
  hints: [
    'QuickSortRandomized: Pick a random pivot, partition around it, recurse. Handle base case len <= 1.',
    'LinearSearchRandom: Create a slice of indices, shuffle them, then check each shuffled index until target is found.',
    'VerifyQuickSort: For each check, pick a random pair of adjacent indices (i, i+1) and verify items[i] <= items[i+1].',
    'FindMedian: Sort the items (using sort.Ints for simplicity in solution), return middle element.'
  ],
}

export default exercise
