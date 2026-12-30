import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_27_shuffle_array',
  title: 'Shuffle & Fisher-Yates',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'beginner',
  order: 27,
  description: `The **Fisher-Yates shuffle** is the canonical algorithm for generating a uniformly random permutation in O(n) time. Go's \`rand.Shuffle\` implements it under the hood.

**Key insight:** Fisher-Yates works by swapping each element with a random element from the remaining unshuffled suffix. This guarantees every permutation is equally likely:

\`\`\`go
// Fisher-Yates pseudocode
for i := len(items)-1; i > 0; i-- {
    j := randInt(0, i+1)        // random index in [0, i]
    swap(items[i], items[j])    // swap with current position
}
\`\`\`

Go's \`rand.Shuffle(n, swap)\" does exactly this. The swap function receives (i, j) and you handle the swap. This works on any type (slice, array of structs, etc).

**Your task:** Implement shuffle variants, handle in-place vs. copy, and use shuffle for randomized algorithms.`,
  code: `package main

import (
	"math/rand"
)

// ShuffleStrings shuffles a slice of strings in place using Fisher-Yates.
// Modifies the input slice directly.
func ShuffleStrings(items []string) {
	// TODO: Use rand.Shuffle with swap function
}

// ShuffleCopy returns a new shuffled slice without modifying the original.
func ShuffleCopy(items []string) []string {
	// TODO: Copy the slice, then shuffle the copy in place
	return nil
}

// ShuffleIntegers shuffles a slice of integers in place.
func ShuffleIntegers(nums []int) {
	// TODO: Use rand.Shuffle for integers
}

// RandomPermutation returns a random permutation of numbers [0, n).
// Example: RandomPermutation(5) might return [3, 0, 4, 1, 2]
func RandomPermutation(n int) []int {
	// TODO: Create [0, 1, 2, ..., n-1], shuffle it
	return nil
}

// DealCards returns a shuffled deck of cards as a slice of strings.
// A standard deck has 52 cards: 4 suits × 13 ranks.
// Suits: "hearts", "diamonds", "clubs", "spades"
// Ranks: "A", "2", "3", ..., "10", "J", "Q", "K"
// The deck should be in format "A of hearts", "2 of diamonds", etc.
func DealCards() []string {
	// TODO: Build a 52-card deck, shuffle it, return it
	return nil
}

var _ = rand.Shuffle`,
  testCode: `package main

import (
	"math/rand"
	"testing"
)

func TestShuffleStrings(t *testing.T) {
	items := []string{"a", "b", "c", "d", "e"}
	original := make([]string, len(items))
	copy(original, items)

	ShuffleStrings(items)

	// Check length unchanged
	if len(items) != len(original) {
		t.Fatalf("length changed")
	}

	// Check all elements still present
	seen := map[string]int{}
	for _, item := range items {
		seen[item]++
	}
	for _, item := range original {
		if seen[item] == 0 {
			t.Errorf("missing element %q", item)
		}
		seen[item]--
	}

	// Check no duplicates or missing
	for item, count := range seen {
		if count != 0 {
			t.Errorf("element %q count mismatch", item)
		}
	}
}

func TestShuffleCopy(t *testing.T) {
	items := []string{"x", "y", "z"}
	original := make([]string, len(items))
	copy(original, items)

	shuffled := ShuffleCopy(items)

	// Original must not be modified
	for i := range items {
		if items[i] != original[i] {
			t.Errorf("original was modified at index %d", i)
		}
	}

	// Shuffled must have same elements
	seen := map[string]int{}
	for _, s := range shuffled {
		seen[s]++
	}
	for _, o := range original {
		if seen[o] == 0 {
			t.Errorf("missing element %q in shuffled", o)
		}
		seen[o]--
	}
}

func TestRandomPermutation(t *testing.T) {
	perm := RandomPermutation(5)

	if len(perm) != 5 {
		t.Fatalf("RandomPermutation(5) returned %d elements, want 5", len(perm))
	}

	// Check it's a permutation of [0,1,2,3,4]
	seen := map[int]bool{}
	for _, n := range perm {
		if n < 0 || n >= 5 {
			t.Errorf("element %d out of range [0,5)", n)
		}
		if seen[n] {
			t.Errorf("duplicate %d", n)
		}
		seen[n] = true
	}
}

func TestRandomPermutationZero(t *testing.T) {
	perm := RandomPermutation(0)
	if len(perm) != 0 {
		t.Errorf("RandomPermutation(0) should return empty slice, got %d elements", len(perm))
	}
}

func TestDealCards(t *testing.T) {
	deck := DealCards()

	if len(deck) != 52 {
		t.Fatalf("deck has %d cards, want 52", len(deck))
	}

	// Check all cards are unique
	seen := map[string]bool{}
	for _, card := range deck {
		if seen[card] {
			t.Errorf("duplicate card %q", card)
		}
		seen[card] = true
	}

	// Check expected cards exist
	expectedCards := []string{
		"A of hearts", "K of spades", "2 of diamonds", "10 of clubs",
	}
	for _, expected := range expectedCards {
		if !seen[expected] {
			t.Errorf("expected card %q not in deck", expected)
		}
	}
}

func TestShuffleDistribution(t *testing.T) {
	// Run shuffle many times and check that different permutations occur
	perms := make(map[string]bool)
	for i := 0; i < 100; i++ {
		items := []string{"a", "b", "c"}
		ShuffleStrings(items)
		perms[items[0]+items[1]+items[2]] = true
	}

	if len(perms) == 1 {
		t.Error("shuffle produced only one permutation in 100 trials (likely not random)")
	}
}`,
  solution: `package main

import (
	"math/rand"
)

func ShuffleStrings(items []string) {
	rand.Shuffle(len(items), func(i, j int) {
		items[i], items[j] = items[j], items[i]
	})
}

func ShuffleCopy(items []string) []string {
	result := make([]string, len(items))
	copy(result, items)
	ShuffleStrings(result)
	return result
}

func ShuffleIntegers(nums []int) {
	rand.Shuffle(len(nums), func(i, j int) {
		nums[i], nums[j] = nums[j], nums[i]
	})
}

func RandomPermutation(n int) []int {
	perm := make([]int, n)
	for i := 0; i < n; i++ {
		perm[i] = i
	}
	ShuffleIntegers(perm)
	return perm
}

func DealCards() []string {
	suits := []string{"hearts", "diamonds", "clubs", "spades"}
	ranks := []string{"A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"}

	deck := make([]string, 0, 52)
	for _, suit := range suits {
		for _, rank := range ranks {
			deck = append(deck, rank+" of "+suit)
		}
	}

	ShuffleStrings(deck)
	return deck
}

var _ = rand.Shuffle`,
  hints: [
    'ShuffleStrings: Use rand.Shuffle(len(items), func(i, j int) { ... }) and implement the swap inside.',
    'ShuffleCopy: Make a copy with make and copy(), then call ShuffleStrings on the copy.',
    'RandomPermutation: Create a slice [0, 1, ..., n-1], shuffle it with ShuffleIntegers.',
    'DealCards: Build the full deck by iterating suits × ranks, then shuffle the whole deck.'
  ],
}

export default exercise
