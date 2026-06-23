import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_26_random_pick',
  title: 'Random Pick & Index Selection',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'beginner',
  order: 26,
  description: `Picking a random element from a collection is a foundational randomized operation. The naive approach works, but the key insight is understanding the difference between uniform random selection and building more complex patterns on top.

**Key insight:** \`rand.Intn(n)\` gives a uniform random index in [0, n). From there, you can:
- Pick a single element
- Pick multiple without replacement (sample)
- Efficiently pick from a stream (reservoir sampling)

\`\`\`go
// Simple: pick one random element
idx := rand.Intn(len(items))
chosen := items[idx]

// Pick N unique elements: shuffle (Fisher-Yates) then take first N
rand.Shuffle(len(items), func(i, j int) {
    items[i], items[j] = items[j], items[i]
})
sample := items[:n]  // first n are unique random choices
\`\`\`

This problem covers **uniform random selection** — the foundation for all randomized algorithms.

**Your task:** Implement random element picking, sampling without replacement, and probability-based filtering.`,
  code: `package main

import (
	"math/rand"
)

// RandomElement returns a uniformly random element from items.
// Returns "" and false if items is empty.
func RandomElement(items []string) (string, bool) {
	// TODO: Use rand.Intn to pick a random index
	return "", false
}

// SampleN returns n unique random elements from items without replacement.
// Returns all items if n >= len(items).
// Does not modify the original slice.
// Example: SampleN([]string{"a","b","c","d"}, 2) might return ["b","d"] or ["a","c"]
func SampleN(items []string, n int) []string {
	// TODO: Copy the slice, shuffle using Fisher-Yates, return first n
	return nil
}

// FilterByProbability returns a new slice with each element from items
// included with probability p (0.0 <= p <= 1.0).
// Use the provided *rand.Rand for determinism.
// Example: FilterByProbability(r, []string{"a","b","c"}, 0.5) keeps ~50% on average
func FilterByProbability(r *rand.Rand, items []string, p float64) []string {
	// TODO: For each item, keep it with probability p
	return nil
}

// PickKDistinct picks k distinct elements using a map-based approach.
// Useful when n is small relative to len(items) (avoids full shuffle).
// Returns k elements, or all if k > len(items).
func PickKDistinct(items []int, k int) []int {
	// TODO: Use a map to track picked indices, loop until we have k distinct picks
	return nil
}

var _ = rand.Intn`,
  testCode: `package main

import (
	"math/rand"
	"testing"
)

func TestRandomElement(t *testing.T) {
	items := []string{"apple", "banana", "cherry"}

	// Test 100 times to check distribution
	for i := 0; i < 100; i++ {
		elem, ok := RandomElement(items)
		if !ok {
			t.Fatalf("RandomElement returned ok=false for non-empty slice")
		}
		found := false
		for _, item := range items {
			if elem == item {
				found = true
				break
			}
		}
		if !found {
			t.Errorf("RandomElement returned %q, not in items", elem)
		}
	}
}

func TestRandomElementEmpty(t *testing.T) {
	_, ok := RandomElement([]string{})
	if ok {
		t.Errorf("RandomElement on empty slice returned ok=true")
	}
}

func TestSampleN(t *testing.T) {
	items := []string{"a", "b", "c", "d", "e"}
	sample := SampleN(items, 3)

	if len(sample) != 3 {
		t.Fatalf("SampleN returned %d elements, want 3", len(sample))
	}

	// Check all elements are from items
	for _, s := range sample {
		found := false
		for _, item := range items {
			if s == item {
				found = true
				break
			}
		}
		if !found {
			t.Errorf("sample contains %q not in items", s)
		}
	}

	// Check no duplicates
	seen := map[string]bool{}
	for _, s := range sample {
		if seen[s] {
			t.Errorf("duplicate %q in sample", s)
		}
		seen[s] = true
	}
}

func TestSampleNMoreThanAvailable(t *testing.T) {
	items := []string{"x", "y"}
	sample := SampleN(items, 5)
	if len(sample) != 2 {
		t.Errorf("SampleN(items, 5) returned %d, want 2 (all available)", len(sample))
	}
}

func TestSampleNDoesNotModifyOriginal(t *testing.T) {
	items := []string{"a", "b", "c"}
	original := make([]string, len(items))
	copy(original, items)

	SampleN(items, 2)

	for i := range items {
		if items[i] != original[i] {
			t.Error("SampleN modified the original slice")
		}
	}
}

func TestFilterByProbability(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	items := []string{"a", "b", "c", "d", "e"}

	// Probability 0 should filter out everything
	result := FilterByProbability(r, items, 0.0)
	if len(result) != 0 {
		t.Errorf("FilterByProbability with p=0.0 returned %d elements, want 0", len(result))
	}

	// Probability 1 should keep everything
	r = rand.New(rand.NewSource(42))
	result = FilterByProbability(r, items, 1.0)
	if len(result) != len(items) {
		t.Errorf("FilterByProbability with p=1.0 returned %d elements, want %d", len(result), len(items))
	}
}

func TestFilterByProbabilityDeterministic(t *testing.T) {
	r1 := rand.New(rand.NewSource(99))
	r2 := rand.New(rand.NewSource(99))
	items := []string{"a", "b", "c", "d", "e"}

	result1 := FilterByProbability(r1, items, 0.5)
	result2 := FilterByProbability(r2, items, 0.5)

	if len(result1) != len(result2) {
		t.Errorf("same seed produced different lengths: %d vs %d", len(result1), len(result2))
	}

	for i := range result1 {
		if result1[i] != result2[i] {
			t.Errorf("same seed produced different results at index %d", i)
		}
	}
}

func TestPickKDistinct(t *testing.T) {
	items := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
	picked := PickKDistinct(items, 3)

	if len(picked) != 3 {
		t.Fatalf("PickKDistinct returned %d, want 3", len(picked))
	}

	// Check no duplicates
	seen := map[int]bool{}
	for _, p := range picked {
		if seen[p] {
			t.Errorf("duplicate %d in result", p)
		}
		seen[p] = true
	}

	// Check all are from items
	for _, p := range picked {
		found := false
		for _, item := range items {
			if p == item {
				found = true
				break
			}
		}
		if !found {
			t.Errorf("result contains %d not in items", p)
		}
	}
}

func TestPickKDistinctMoreThanAvailable(t *testing.T) {
	items := []int{10, 20, 30}
	picked := PickKDistinct(items, 10)
	if len(picked) != 3 {
		t.Errorf("PickKDistinct returned %d, want 3 (all available)", len(picked))
	}
}`,
  solution: `package main

import (
	"math/rand"
)

func RandomElement(items []string) (string, bool) {
	if len(items) == 0 {
		return "", false
	}
	idx := rand.Intn(len(items))
	return items[idx], true
}

func SampleN(items []string, n int) []string {
	if n >= len(items) {
		result := make([]string, len(items))
		copy(result, items)
		return result
	}

	// Copy the slice to avoid modifying original
	copy := make([]string, len(items))
	for i := range items {
		copy[i] = items[i]
	}

	// Fisher-Yates shuffle
	rand.Shuffle(len(copy), func(i, j int) {
		copy[i], copy[j] = copy[j], copy[i]
	})

	return copy[:n]
}

func FilterByProbability(r *rand.Rand, items []string, p float64) []string {
	result := []string{}
	for _, item := range items {
		if r.Float64() < p {
			result = append(result, item)
		}
	}
	return result
}

func PickKDistinct(items []int, k int) []int {
	if k >= len(items) {
		result := make([]int, len(items))
		copy(result, items)
		return result
	}

	result := []int{}
	picked := map[int]bool{}

	for len(result) < k {
		idx := rand.Intn(len(items))
		if !picked[items[idx]] {
			picked[items[idx]] = true
			result = append(result, items[idx])
		}
	}

	return result
}

var _ = rand.Intn`,
  hints: [
    'RandomElement: Use rand.Intn(len(items)) to get a valid index. Handle the empty case.',
    'SampleN: Copy the input slice first to avoid modifying it, then use rand.Shuffle (Fisher-Yates), then return the first n elements.',
    'FilterByProbability: Loop through items and include each one if r.Float64() < p.',
    'PickKDistinct: Use a map to track which values you\'ve already picked, re-roll the random index until you get a new one.'
  ],
}

export default exercise
