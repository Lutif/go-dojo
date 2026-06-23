import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_34_bloom_filter',
  title: 'Bloom Filters (Probabilistic Set)',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'intermediate',
  order: 34,
  description: `A **Bloom filter** is a space-efficient probabilistic data structure for testing set membership:
- **Membership test:** O(k) time (k hash functions), O(m) space (m bits, independent of set size)
- **False positives:** Possible ("might be in set" or "definitely not in set")
- **False negatives:** Impossible ("if said yes, it's definitely there... maybe")

**How it works:**
1. Create a bit array of size m
2. Use k independent hash functions
3. To add element x: set bits at h1(x), h2(x), ..., hk(x)
4. To test element x: check if all bits at h1(x), ..., hk(x) are set

**Trade-off:** Smaller m or fewer hashes → more false positives, less memory.

**Real-world use:**
- Chrome's malware detection (billions of URLs checked, O(1) lookup)
- Database index optimization
- Network duplicate detection
- Distributed systems coordination

**Your task:** Implement a Bloom filter with configurable hash functions and test membership.`,
  code: `package main

import (
	"hash"
	"hash/fnv"
	"math/rand"
)

// BloomFilter is a space-efficient probabilistic set membership test.
type BloomFilter struct {
	bits      []bool
	size      int
	numHashes int
	r         *rand.Rand
}

// NewBloomFilter creates a Bloom filter with given bit size and number of hash functions.
func NewBloomFilter(bitSize int, numHashes int) *BloomFilter {
	// TODO: Allocate bits array, initialize
	return nil
}

// hash computes k different hash values for a string using random offsets.
// Returns a slice of k hash values in range [0, bf.size).
// Deterministic given bf.r seed; use different offsets for diversity.
func (bf *BloomFilter) hash(s string) []int {
	// TODO: Use fnv hash as base, apply random offsets or modifications for k hashes
	// Return indices in [0, bf.size)
	return nil
}

// Add inserts an element into the Bloom filter (no removal possible).
func (bf *BloomFilter) Add(s string) {
	// TODO: Get hash indices, set corresponding bits to true
}

// MayContain tests if an element might be in the filter.
// Returns true if all hash bits are set (might be in set).
// Returns false if any hash bit is unset (definitely not in set).
func (bf *BloomFilter) MayContain(s string) bool {
	// TODO: Check all hash bits, return true only if all are set
	return false
}

// FillRatio returns the fraction of bits that are set to true.
// Use to estimate false positive rate: ~(1 - (1-k/m)^n)^k for n elements.
func (bf *BloomFilter) FillRatio() float64 {
	// TODO: Count set bits, divide by total bits
	return 0
}

var _ = fnv.New32`,
  testCode: `package main

import (
	"testing"
)

func TestNewBloomFilter(t *testing.T) {
	bf := NewBloomFilter(100, 3)
	if bf == nil {
		t.Fatal("NewBloomFilter returned nil")
	}
}

func TestAddAndContain(t *testing.T) {
	bf := NewBloomFilter(1000, 3)

	bf.Add("apple")
	bf.Add("banana")
	bf.Add("cherry")

	if !bf.MayContain("apple") {
		t.Error("apple was added but MayContain returned false")
	}
	if !bf.MayContain("banana") {
		t.Error("banana was added but MayContain returned false")
	}
	if !bf.MayContain("cherry") {
		t.Error("cherry was added but MayContain returned false")
	}
}

func TestMayNotContain(t *testing.T) {
	bf := NewBloomFilter(1000, 3)

	bf.Add("apple")

	// Very unlikely that a random non-existent string is in the filter
	if bf.MayContain("xyz_not_added") {
		// False positive (rare but possible with Bloom filters)
		t.Logf("false positive: xyz_not_added detected (happens rarely)")
	}
}

func TestFillRatio(t *testing.T) {
	bf := NewBloomFilter(1000, 3)

	ratio1 := bf.FillRatio()
	if ratio1 != 0 {
		t.Errorf("empty filter has fill ratio %f, want 0", ratio1)
	}

	bf.Add("element")
	ratio2 := bf.FillRatio()
	if ratio2 <= ratio1 || ratio2 >= 1 {
		t.Errorf("after add, fill ratio %f seems wrong", ratio2)
	}
}

func TestFillRatioIncreases(t *testing.T) {
	bf := NewBloomFilter(1000, 3)

	for i := 0; i < 100; i++ {
		bf.Add("element" + string(rune(i)))
	}

	ratio := bf.FillRatio()
	if ratio <= 0 || ratio >= 1 {
		t.Logf("fill ratio after 100 adds: %f (should be between 0 and 1)", ratio)
	}
}

func TestEmptyDoesNotContain(t *testing.T) {
	bf := NewBloomFilter(1000, 3)

	if bf.MayContain("anything") {
		t.Error("empty filter claims to contain something")
	}
}`,
  solution: `package main

import (
	"hash/fnv"
	"math/rand"
)

type BloomFilter struct {
	bits      []bool
	size      int
	numHashes int
	r         *rand.Rand
}

func NewBloomFilter(bitSize int, numHashes int) *BloomFilter {
	return &BloomFilter{
		bits:      make([]bool, bitSize),
		size:      bitSize,
		numHashes: numHashes,
		r:         rand.New(rand.NewSource(42)),
	}
}

func (bf *BloomFilter) hash(s string) []int {
	h := fnv.New32a()
	h.Write([]byte(s))
	base := int(h.Sum32())

	indices := make([]int, bf.numHashes)
	for i := 0; i < bf.numHashes; i++ {
		// Use different offsets for each hash function
		offset := (i + 1) * 2654435761 // Large prime for independence
		idx := (base + offset) % bf.size
		if idx < 0 {
			idx = -idx
		}
		indices[i] = idx
	}

	return indices
}

func (bf *BloomFilter) Add(s string) {
	for _, idx := range bf.hash(s) {
		bf.bits[idx] = true
	}
}

func (bf *BloomFilter) MayContain(s string) bool {
	for _, idx := range bf.hash(s) {
		if !bf.bits[idx] {
			return false
		}
	}
	return true
}

func (bf *BloomFilter) FillRatio() float64 {
	count := 0
	for _, bit := range bf.bits {
		if bit {
			count++
		}
	}
	return float64(count) / float64(bf.size)
}

var _ = fnv.New32`,
  hints: [
    'NewBloomFilter: Allocate a boolean slice of size bitSize, all false initially.',
    'hash: Use fnv.New32a() to hash the string. Generate k hash indices by applying different offsets/multiplicands to the base hash.',
    'Add: Compute hash indices, set bf.bits[idx] = true for each.',
    'MayContain: Compute hash indices, return false if any bit is false; return true only if all are true.',
    'FillRatio: Count true bits, divide by bf.size.'
  ],
}

export default exercise
