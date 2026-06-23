import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_28_reservoir_sampling',
  title: 'Reservoir Sampling',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'intermediate',
  order: 28,
  description: `**Reservoir sampling** solves a fundamental problem: pick k random items from a stream of unknown length, using O(k) memory and a single pass.

The key insight is the **Algorithm R** (Knuth):
1. Fill the first k items into a "reservoir" (buffer)
2. For each remaining item at position i, pick a random j in [0, i)
3. If j < k, replace reservoir[j] with the current item

This guarantees every item has an equal \`k/n\` probability of being chosen.

\`\`\`go
// Simple version for 1 random item from a stream
var selected *Item
count := 0
for item := range stream {
    count++
    j := rand.Intn(count)
    if j == 0 {
        selected = item  // 1/count probability
    }
}
\`\`\`

**Why it matters:** Databases use this to estimate query results, ML models use it for stochastic training, and analytics platforms use it to sample events.

**Your task:** Implement k-sampling from a stream, estimate stream size, and handle weighted sampling.`,
  code: `package main

import (
	"math/rand"
)

// ReservoirSampleK returns k random items from a slice using Algorithm R.
// Simulates reservoir sampling by treating the slice as a stream.
// If k >= len(items), returns all items (shuffled).
func ReservoirSampleK(items []string, k int) []string {
	// TODO: Implement Algorithm R
	// Fill reservoir with first k items, then for i>=k:
	// pick j in [0, i), replace reservoir[j] if j < k
	return nil
}

// RandomItemFromStream simulates picking one random item from an incoming stream.
// Items arrive as arguments; at the end, you've seen n items total.
// Returns the randomly selected item and the count of items processed.
func RandomItemFromStream(items ...string) (string, int) {
	// TODO: Use reservoir sampling for k=1
	// Return selected item and total count
	return "", 0
}

// EstimateDistinctCount estimates the number of distinct items seen
// using the "distinct sampling" approach: sample 1 item per thousand,
// count the sample, multiply by 1000 as an estimate.
// Use the provided *rand.Rand for determinism.
func EstimateDistinctCount(r *rand.Rand, items []string, sampleRate float64) int {
	// TODO: Filter items by sampleRate, count, scale back up
	return 0
}

// WeightedReservoirSample samples k items with probability proportional to weight.
// weights[i] is the weight for items[i].
// Use Efraimidis-Spirakis algorithm: compute key[i] = log(u[i])/weight[i] where u is random,
// keep the k largest keys.
func WeightedReservoirSample(items []string, weights []float64, k int) []string {
	// TODO: Compute weighted keys, select top k
	return nil
}

var _ = rand.Intn`,
  testCode: `package main

import (
	"math/rand"
	"testing"
)

func TestReservoirSampleK(t *testing.T) {
	items := []string{"a", "b", "c", "d", "e", "f", "g", "h"}
	sample := ReservoirSampleK(items, 3)

	if len(sample) != 3 {
		t.Fatalf("got %d items, want 3", len(sample))
	}

	// Check all are from items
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
			t.Errorf("duplicate %q", s)
		}
		seen[s] = true
	}
}

func TestReservoirSampleKMoreThanAvailable(t *testing.T) {
	items := []string{"x", "y"}
	sample := ReservoirSampleK(items, 5)
	if len(sample) != 2 {
		t.Errorf("got %d, want 2 (all available)", len(sample))
	}
}

func TestRandomItemFromStream(t *testing.T) {
	item, count := RandomItemFromStream("a", "b", "c", "d", "e")

	if count != 5 {
		t.Errorf("count = %d, want 5", count)
	}

	// Check item is from the stream
	found := item == "a" || item == "b" || item == "c" || item == "d" || item == "e"
	if !found {
		t.Errorf("item %q not in stream", item)
	}
}

func TestRandomItemFromStreamEmpty(t *testing.T) {
	item, count := RandomItemFromStream()
	if count != 0 {
		t.Errorf("count = %d, want 0", count)
	}
	if item != "" {
		t.Errorf("expected empty string, got %q", item)
	}
}

func TestRandomItemFromStreamSingle(t *testing.T) {
	item, count := RandomItemFromStream("only")
	if count != 1 {
		t.Errorf("count = %d, want 1", count)
	}
	if item != "only" {
		t.Errorf("item = %q, want only", item)
	}
}

func TestEstimateDistinctCount(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	items := []string{"a", "b", "c", "d", "e"}

	// With sampleRate 1.0, should keep all items
	est := EstimateDistinctCount(r, items, 1.0)
	if est != len(items) {
		t.Errorf("sampleRate=1.0 estimate = %d, want %d", est, len(items))
	}

	// With sampleRate 0.0, should estimate 0
	r = rand.New(rand.NewSource(42))
	est = EstimateDistinctCount(r, items, 0.0)
	if est != 0 {
		t.Errorf("sampleRate=0.0 estimate = %d, want 0", est)
	}
}

func TestWeightedReservoirSample(t *testing.T) {
	items := []string{"a", "b", "c"}
	weights := []float64{10, 1, 1}  // "a" should be much more likely

	sample := WeightedReservoirSample(items, weights, 1)

	if len(sample) != 1 {
		t.Fatalf("got %d items, want 1", len(sample))
	}

	if sample[0] != "a" && sample[0] != "b" && sample[0] != "c" {
		t.Errorf("sample[0] = %q, not in items", sample[0])
	}
}

func TestWeightedReservoirSampleDistribution(t *testing.T) {
	// Run many trials, "a" should be picked much more often
	items := []string{"a", "b", "c"}
	weights := []float64{100, 1, 1}

	countA := 0
	for trial := 0; trial < 100; trial++ {
		sample := WeightedReservoirSample(items, weights, 1)
		if sample[0] == "a" {
			countA++
		}
	}

	// With weights 100:1:1, "a" should be picked ~98% of the time
	// Allow some variance: expect > 80
	if countA < 80 {
		t.Errorf("item 'a' picked %d/100 times, expected ~98 (bias towards high weight)", countA)
	}
}`,
  solution: `package main

import (
	"math"
	"math/rand"
)

func ReservoirSampleK(items []string, k int) []string {
	if k >= len(items) {
		result := make([]string, len(items))
		copy(result, items)
		return result
	}

	reservoir := make([]string, k)
	for i := 0; i < k; i++ {
		reservoir[i] = items[i]
	}

	for i := k; i < len(items); i++ {
		j := rand.Intn(i + 1)
		if j < k {
			reservoir[j] = items[i]
		}
	}

	return reservoir
}

func RandomItemFromStream(items ...string) (string, int) {
	if len(items) == 0 {
		return "", 0
	}

	var selected string
	for i, item := range items {
		j := rand.Intn(i + 1)
		if j == 0 {
			selected = item
		}
	}

	return selected, len(items)
}

func EstimateDistinctCount(r *rand.Rand, items []string, sampleRate float64) int {
	count := 0
	for range items {
		if r.Float64() < sampleRate {
			count++
		}
	}

	if sampleRate == 0 {
		return 0
	}

	return int(math.Round(float64(count) / sampleRate))
}

func WeightedReservoirSample(items []string, weights []float64, k int) []string {
	if k >= len(items) {
		result := make([]string, len(items))
		copy(result, items)
		return result
	}

	type weightedItem struct {
		item string
		key  float64
	}

	// Compute keys for all items
	candidates := make([]weightedItem, len(items))
	for i, item := range items {
		u := rand.Float64()
		if u == 0 {
			u = 1e-10  // avoid log(0)
		}
		key := math.Log(u) / weights[i]
		candidates[i] = weightedItem{item, key}
	}

	// Find k largest keys (could use heap, but for small k, O(nk) is fine)
	// Simple approach: sort by key descending, take first k
	// For efficiency with large n, we'd use a min-heap of size k
	for i := 0; i < k && i < len(candidates); i++ {
		maxIdx := i
		for j := i + 1; j < len(candidates); j++ {
			if candidates[j].key > candidates[maxIdx].key {
				maxIdx = j
			}
		}
		candidates[i], candidates[maxIdx] = candidates[maxIdx], candidates[i]
	}

	result := make([]string, k)
	for i := 0; i < k; i++ {
		result[i] = candidates[i].item
	}

	return result
}

var _ = rand.Intn`,
  hints: [
    'ReservoirSampleK: Fill reservoir with first k items, then for each item i >= k, pick random j in [0, i), replace reservoir[j] if j < k.',
    'RandomItemFromStream: Iterate through items (simulating a stream), for item at position i, keep it with probability 1/(i+1).',
    'EstimateDistinctCount: Count items that pass the sampleRate filter, then scale back (divide by sampleRate).',
    'WeightedReservoirSample: For each item, compute key = log(random) / weight. Select k items with the largest keys (use a heap for efficiency).'
  ],
}

export default exercise
