import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_35_hash_randomization',
  title: 'Hash Randomization & Universal Hashing',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'intermediate',
  order: 35,
  description: `**Hash randomization** prevents adversarial input attacks by using random seeds. Without it, an attacker can craft inputs with hash collisions, causing O(n²) performance degradation.

**Universal hashing** guarantees low collision probability with any data set using randomized parameters:

\`\`\`go
// Simple universal hash: h(x) = ((a*x + b) mod p) mod m
// where a, b are random, p is prime, m is table size
// Guarantees: for any two distinct items, P(collision) ≤ 1/m

// Randomized initialization prevents worst-case attacks
hash := NewUniversalHash(1000, seed)
\`\`\`

**Key insight:** Randomization is part of the algorithm design, not just performance tuning. It's a formal guarantee against adversarial input.

**Your task:** Implement a universal hash function, randomized hash table, and collision-resistant hashing.`,
  code: `package main

import (
	"math/rand"
)

// UniversalHash implements a universal hash family: h(x) = ((a*x + b) mod p) mod m.
type UniversalHash struct {
	a      int
	b      int
	p      int  // prime modulus (e.g., 2^31 - 1)
	m      int  // table size
	r      *rand.Rand
}

// NewUniversalHash creates a universal hash function with random parameters.
// seed is used for reproducible random generation of a, b.
func NewUniversalHash(tableSize int, seed int64) *UniversalHash {
	// TODO: Generate random a, b; p should be a large prime
	return nil
}

// Hash computes h(x) = ((a*x + b) mod p) mod m.
func (uh *UniversalHash) Hash(x int) int {
	// TODO: Apply the universal hash formula, return result in [0, m)
	return 0
}

// HashString converts a string to an int, then applies Hash.
func (uh *UniversalHash) HashString(s string) int {
	// TODO: Sum ASCII values or use a simple conversion, then Hash the result
	return 0
}

// RandomizedHashTable is a hash table using randomized hashing.
type RandomizedHashTable struct {
	table [][]string  // Collision resolution via chaining
	hash  *UniversalHash
}

// NewRandomizedHashTable creates a hash table with given size and seed.
func NewRandomizedHashTable(size int, seed int64) *RandomizedHashTable {
	// TODO
	return nil
}

// Insert adds a key-value pair (for simplicity, store as "key" string).
func (rht *RandomizedHashTable) Insert(key string) {
	// TODO: Hash key, add to appropriate chain
}

// Contains checks if key is in the table.
func (rht *RandomizedHashTable) Contains(key string) bool {
	// TODO: Hash key, search in appropriate chain
	return false
}

// CollisionCount returns the number of collisions in the table.
// A collision is when two different keys hash to the same bucket.
func (rht *RandomizedHashTable) CollisionCount() int {
	// TODO: Count buckets with > 1 element
	return 0
}

var _ = rand.Intn`,
  testCode: `package main

import (
	"testing"
)

func TestNewUniversalHash(t *testing.T) {
	uh := NewUniversalHash(100, 42)
	if uh == nil {
		t.Fatal("NewUniversalHash returned nil")
	}
}

func TestHash(t *testing.T) {
	uh := NewUniversalHash(100, 42)

	// Hash should return value in [0, m)
	for x := 0; x < 10; x++ {
		h := uh.Hash(x)
		if h < 0 || h >= 100 {
			t.Errorf("Hash(%d) = %d, out of range [0, 100)", x, h)
		}
	}
}

func TestHashDifferentSeeds(t *testing.T) {
	uh1 := NewUniversalHash(100, 42)
	uh2 := NewUniversalHash(100, 99)

	// Same seed should produce same hash
	uh3 := NewUniversalHash(100, 42)
	for x := 0; x < 10; x++ {
		h1 := uh1.Hash(x)
		h3 := uh3.Hash(x)
		if h1 != h3 {
			t.Errorf("same seed produced different hashes: %d vs %d", h1, h3)
		}
	}

	// Different seeds likely produce different hash functions
	// (not guaranteed, but very likely with randomization)
}

func TestHashString(t *testing.T) {
	uh := NewUniversalHash(100, 42)

	h := uh.HashString("hello")
	if h < 0 || h >= 100 {
		t.Errorf("HashString result %d out of range", h)
	}
}

func TestRandomizedHashTableInsertContains(t *testing.T) {
	rht := NewRandomizedHashTable(50, 42)

	rht.Insert("apple")
	rht.Insert("banana")

	if !rht.Contains("apple") {
		t.Error("apple not found after insert")
	}
	if !rht.Contains("banana") {
		t.Error("banana not found after insert")
	}
}

func TestRandomizedHashTableNotFound(t *testing.T) {
	rht := NewRandomizedHashTable(50, 42)

	rht.Insert("apple")

	if rht.Contains("orange") {
		t.Error("non-existent orange found in table")
	}
}

func TestCollisionCount(t *testing.T) {
	rht := NewRandomizedHashTable(10, 42)

	rht.Insert("a")
	rht.Insert("b")
	rht.Insert("c")

	collisions := rht.CollisionCount()
	if collisions < 0 {
		t.Errorf("collision count = %d, should be >= 0", collisions)
	}
}`,
  solution: `package main

import (
	"math/rand"
)

type UniversalHash struct {
	a int
	b int
	p int
	m int
	r *rand.Rand
}

func NewUniversalHash(tableSize int, seed int64) *UniversalHash {
	r := rand.New(rand.NewSource(seed))
	p := 1000000007  // Large prime

	// Random a in [1, p), b in [0, p)
	a := r.Intn(p-1) + 1
	b := r.Intn(p)

	return &UniversalHash{
		a: a,
		b: b,
		p: p,
		m: tableSize,
		r: r,
	}
}

func (uh *UniversalHash) Hash(x int) int {
	// h(x) = ((a*x + b) mod p) mod m
	h := ((uh.a*x + uh.b) % uh.p) % uh.m
	if h < 0 {
		h = -h
	}
	return h
}

func (uh *UniversalHash) HashString(s string) int {
	sum := 0
	for _, c := range s {
		sum = (sum*31 + int(c)) % uh.p
	}
	return uh.Hash(sum)
}

type RandomizedHashTable struct {
	table [][]string
	hash  *UniversalHash
}

func NewRandomizedHashTable(size int, seed int64) *RandomizedHashTable {
	return &RandomizedHashTable{
		table: make([][]string, size),
		hash:  NewUniversalHash(size, seed),
	}
}

func (rht *RandomizedHashTable) Insert(key string) {
	idx := rht.hash.HashString(key)
	rht.table[idx] = append(rht.table[idx], key)
}

func (rht *RandomizedHashTable) Contains(key string) bool {
	idx := rht.hash.HashString(key)
	for _, k := range rht.table[idx] {
		if k == key {
			return true
		}
	}
	return false
}

func (rht *RandomizedHashTable) CollisionCount() int {
	collisions := 0
	for _, chain := range rht.table {
		if len(chain) > 1 {
			collisions++
		}
	}
	return collisions
}

var _ = rand.Intn`,
  hints: [
    'NewUniversalHash: Use seed to create rand.Rand. Generate random a in [1, p), random b in [0, p).',
    'Hash: Compute ((a*x + b) mod p) mod m. Handle negative results.',
    'HashString: Convert string to int (e.g., polynomial rolling hash), then call Hash.',
    'NewRandomizedHashTable: Allocate table as slice of slices, create UniversalHash.',
    'Insert/Contains: Hash the key, then add to or search in the corresponding chain.',
    'CollisionCount: Count buckets (chains) with more than 1 element.'
  ],
}

export default exercise
