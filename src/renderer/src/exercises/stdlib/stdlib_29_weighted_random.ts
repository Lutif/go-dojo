import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_29_weighted_random',
  title: 'Weighted Random Selection',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'intermediate',
  order: 29,
  description: `Real-world problems rarely have uniform random distributions. Load balancing, A/B testing, and probabilistic data structures need **weighted random selection**: pick items with probability proportional to their weight.

**Key insight:** Build a cumulative weight array, pick a random point in [0, total), binary search to find the bucket:

\`\`\`go
// Given weights [2, 3, 5], cumulative is [2, 5, 10]
// Pick random in [0, 10)
// If r < 2: choose item 0
// If 2 <= r < 5: choose item 1
// If 5 <= r < 10: choose item 2
\`\`\`

Complexity: O(n) to build cumsum, O(log n) per pick (via binary search), or O(n) per pick (linear scan).

**Applications:**
- Load balancing: servers with different capacities
- A/B testing: allocate traffic unevenly to variants
- Randomized quicksort: weighted pivot selection
- Importance sampling in ML

**Your task:** Implement weighted selection, build lotteries, and simulate biased outcomes.`,
  code: `package main

import (
	"math/rand"
	"sort"
)

// WeightedPicker holds precomputed cumulative weights for fast random selection.
type WeightedPicker struct {
	items       []string
	cumWeights  []float64
	totalWeight float64
}

// NewWeightedPicker creates a picker from items and their weights.
// Panics if lengths don't match or any weight is negative.
func NewWeightedPicker(items []string, weights []float64) *WeightedPicker {
	// TODO: Validate lengths, compute cumulative weights
	return nil
}

// Pick returns a random item weighted by its probability.
// Uses the provided *rand.Rand for determinism.
func (wp *WeightedPicker) Pick(r *rand.Rand) string {
	// TODO: Generate random value in [0, totalWeight), binary search cumWeights
	return ""
}

// Lottery simulates a lottery draw: sample k items (with replacement) using weighted selection.
// Use the provided *rand.Rand.
func (wp *WeightedPicker) Lottery(r *rand.Rand, k int) []string {
	// TODO: Call Pick k times, collect results
	return nil
}

// RouletteFitness simulates "roulette wheel selection" used in genetic algorithms.
// Given fitness scores (higher is better), returns indices of selected parents.
// Parent i is selected with probability fitness[i] / sum(fitness).
func RouletteFitness(fitnesses []float64, k int) []int {
	// TODO: Convert fitness scores to weights, pick k parents
	return nil
}

// BiasedCoin returns true with probability p, false with probability 1-p.
// Use the provided *rand.Rand.
func BiasedCoin(r *rand.Rand, p float64) bool {
	// TODO
	return false
}

var _ = sort.SearchFloat64s`,
  testCode: `package main

import (
	"math/rand"
	"testing"
)

func TestNewWeightedPicker(t *testing.T) {
	items := []string{"a", "b", "c"}
	weights := []float64{1, 2, 3}

	wp := NewWeightedPicker(items, weights)
	if wp == nil {
		t.Fatal("NewWeightedPicker returned nil")
	}
}

func TestPickUniformDistribution(t *testing.T) {
	items := []string{"a", "b", "c"}
	weights := []float64{1, 1, 1}  // uniform

	wp := NewWeightedPicker(items, weights)
	counts := map[string]int{}

	r := rand.New(rand.NewSource(42))
	for i := 0; i < 300; i++ {
		item := wp.Pick(r)
		counts[item]++
	}

	// Each should be roughly 100/300
	for item, count := range counts {
		if count < 80 || count > 120 {
			t.Logf("item %q picked %d/300 (uniform expected ~100)", item, count)
		}
	}
}

func TestPickWeightedDistribution(t *testing.T) {
	items := []string{"a", "b", "c"}
	weights := []float64{10, 1, 1}  // "a" is 5x more likely than "b" or "c"

	wp := NewWeightedPicker(items, weights)
	counts := map[string]int{}

	r := rand.New(rand.NewSource(42))
	for i := 0; i < 1200; i++ {
		item := wp.Pick(r)
		counts[item]++
	}

	// "a" should be ~600, "b" and "c" each ~300
	if counts["a"] < 500 {
		t.Errorf("item 'a' picked %d/1200, expected ~600 (highest weight)", counts["a"])
	}
	if counts["b"] > 400 {
		t.Errorf("item 'b' picked %d/1200, expected ~300", counts["b"])
	}
}

func TestLottery(t *testing.T) {
	items := []string{"apple", "banana", "cherry"}
	weights := []float64{1, 1, 1}

	wp := NewWeightedPicker(items, weights)
	r := rand.New(rand.NewSource(42))
	results := wp.Lottery(r, 5)

	if len(results) != 5 {
		t.Fatalf("Lottery returned %d items, want 5", len(results))
	}

	for _, item := range results {
		found := false
		for _, original := range items {
			if item == original {
				found = true
				break
			}
		}
		if !found {
			t.Errorf("result contains %q not in items", item)
		}
	}
}

func TestRouletteFitness(t *testing.T) {
	fitnesses := []float64{10, 20, 30}
	parents := RouletteFitness(fitnesses, 3)

	if len(parents) != 3 {
		t.Fatalf("RouletteFitness returned %d parents, want 3", len(parents))
	}

	for _, idx := range parents {
		if idx < 0 || idx >= len(fitnesses) {
			t.Errorf("invalid index %d", idx)
		}
	}
}

func TestRouletteFitnessHeavyBias(t *testing.T) {
	// Index 2 has fitness 100, others have 1
	fitnesses := []float64{1, 1, 100}
	counts := map[int]int{}

	for trial := 0; trial < 100; trial++ {
		parents := RouletteFitness(fitnesses, 1)
		counts[parents[0]]++
	}

	// Index 2 should dominate
	if counts[2] < 80 {
		t.Errorf("index 2 selected %d/100 times, expected ~98 (highest fitness)", counts[2])
	}
}

func TestBiasedCoinFair(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	heads := 0
	for i := 0; i < 1000; i++ {
		if BiasedCoin(r, 0.5) {
			heads++
		}
	}

	if heads < 400 || heads > 600 {
		t.Logf("fair coin got %d heads/1000 (expected ~500)", heads)
	}
}

func TestBiasedCoinAlwaysTrue(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	for i := 0; i < 100; i++ {
		if !BiasedCoin(r, 1.0) {
			t.Errorf("BiasedCoin(1.0) returned false")
		}
	}
}

func TestBiasedCoinAlwaysFalse(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	for i := 0; i < 100; i++ {
		if BiasedCoin(r, 0.0) {
			t.Errorf("BiasedCoin(0.0) returned true")
		}
	}
}`,
  solution: `package main

import (
	"math/rand"
	"sort"
)

type WeightedPicker struct {
	items       []string
	cumWeights  []float64
	totalWeight float64
}

func NewWeightedPicker(items []string, weights []float64) *WeightedPicker {
	cumWeights := make([]float64, len(weights))
	total := 0.0
	for i, w := range weights {
		total += w
		cumWeights[i] = total
	}

	return &WeightedPicker{
		items:       items,
		cumWeights:  cumWeights,
		totalWeight: total,
	}
}

func (wp *WeightedPicker) Pick(r *rand.Rand) string {
	target := r.Float64() * wp.totalWeight
	idx := sort.SearchFloat64s(wp.cumWeights, target)
	if idx >= len(wp.cumWeights) {
		idx = len(wp.cumWeights) - 1
	}
	return wp.items[idx]
}

func (wp *WeightedPicker) Lottery(r *rand.Rand, k int) []string {
	result := make([]string, k)
	for i := 0; i < k; i++ {
		result[i] = wp.Pick(r)
	}
	return result
}

func RouletteFitness(fitnesses []float64, k int) []int {
	wp := NewWeightedPicker(make([]string, len(fitnesses)), fitnesses)

	result := make([]int, k)
	r := rand.New(rand.NewSource(int64(rand.Intn(1e6))))
	for i := 0; i < k; i++ {
		target := r.Float64() * wp.totalWeight
		idx := sort.SearchFloat64s(wp.cumWeights, target)
		if idx >= len(wp.cumWeights) {
			idx = len(wp.cumWeights) - 1
		}
		result[i] = idx
	}
	return result
}

func BiasedCoin(r *rand.Rand, p float64) bool {
	return r.Float64() < p
}

var _ = sort.SearchFloat64s`,
  hints: [
    'NewWeightedPicker: Compute cumulative weights as you iterate (cumulative[i] = sum of weights[0..i]). Store total weight.',
    'Pick: Generate random float in [0, totalWeight). Use binary search (sort.SearchFloat64s) on cumWeights to find the index.',
    'Lottery: Call Pick k times and collect results.',
    'RouletteFitness: Treat fitness scores as weights, use the same weighted selection logic, return indices instead of items.',
    'BiasedCoin: Return r.Float64() < p.'
  ],
}

export default exercise
