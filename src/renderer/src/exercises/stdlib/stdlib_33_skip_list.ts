import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_33_skip_list',
  title: 'Skip Lists (Randomized Data Structure)',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'intermediate',
  order: 33,
  description: `A **skip list** is a probabilistic data structure that uses randomized levels to achieve O(log n) search, insert, and delete operations. It's simpler than balanced trees but provides similar performance guarantees.

**Key idea:**
- Maintain a sorted linked list with multiple "levels" (height)
- Level 0 has all elements; higher levels are sparse (promoted randomly)
- Search skips forward at higher levels, drops down when target is passed
- Each element gets a random height (usually ~50% at level 1, ~25% at level 2, etc.)

**Advantages over balanced trees:**
- Simpler to implement (no rotations)
- Concurrent-friendly (levels are mostly independent)
- Search/insert/delete all O(log n) with high probability

**Your task:** Implement a simple skip list with search, insert, and a node height generator.`,
  code: `package main

import (
	"math/rand"
)

// Node represents an element in the skip list.
type Node struct {
	Key     int
	Value   string
	Forward []*Node  // forward[i] is the next node at level i
}

// SkipList is a randomized search structure.
type SkipList struct {
	MaxLevel int
	Level    int
	Header   *Node
	r        *rand.Rand
}

// NewSkipList creates an empty skip list with given max levels.
func NewSkipList(maxLevel int) *SkipList {
	// TODO: Create header node with maxLevel forward pointers
	// Header key should be int min or sentinel value
	return nil
}

// randomLevel generates a random level for a new node.
// Returns a value in [0, maxLevel), with exponential decay.
// ~50% at level 0, ~25% at level 1, ~12.5% at level 2, etc.
func (sl *SkipList) randomLevel() int {
	// TODO: Start at level 0, keep incrementing with 50% probability
	// Stop when level >= maxLevel or random check fails
	return 0
}

// Search finds the node with given key, returns (node, found).
func (sl *SkipList) Search(key int) (string, bool) {
	// TODO: Start at header, highest level
	// For each level: move forward while next key < key
	// Drop to lower level when can't move forward
	// At level 0, check if found
	return "", false
}

// Insert adds/updates a key-value pair.
// If key exists, updates the value; otherwise inserts a new node.
func (sl *SkipList) Insert(key int, value string) {
	// TODO: Find insertion points for each level
	// Create new node with random height
	// Update forward pointers to splice in the new node
	// Update skip list level if new node is higher
}

// Delete removes the key from the skip list.
// Returns true if deleted, false if not found.
func (sl *SkipList) Delete(key int) bool {
	// TODO: Find node and update forward pointers at all levels
	return false
}

// GetLevel returns the current max level in use.
func (sl *SkipList) GetLevel() int {
	return sl.Level
}

var _ = rand.Intn`,
  testCode: `package main

import (
	"math/rand"
	"testing"
)

func TestNewSkipList(t *testing.T) {
	sl := NewSkipList(4)
	if sl == nil {
		t.Fatal("NewSkipList returned nil")
	}
	if sl.GetLevel() < 0 {
		t.Error("level should be initialized")
	}
}

func TestSearchEmpty(t *testing.T) {
	sl := NewSkipList(4)
	_, found := sl.Search(10)
	if found {
		t.Error("Search in empty list found something")
	}
}

func TestInsertAndSearch(t *testing.T) {
	sl := NewSkipList(4)
	sl.Insert(10, "ten")

	val, found := sl.Search(10)
	if !found {
		t.Error("Search failed after insert")
	}
	if val != "ten" {
		t.Errorf("value = %q, want ten", val)
	}
}

func TestInsertMultiple(t *testing.T) {
	sl := NewSkipList(4)
	sl.Insert(30, "thirty")
	sl.Insert(10, "ten")
	sl.Insert(20, "twenty")

	tests := []struct {
		key   int
		value string
	}{
		{10, "ten"},
		{20, "twenty"},
		{30, "thirty"},
	}

	for _, tt := range tests {
		val, found := sl.Search(tt.key)
		if !found {
			t.Errorf("Search for %d failed", tt.key)
		}
		if val != tt.value {
			t.Errorf("value = %q, want %q", val, tt.value)
		}
	}
}

func TestSearchNotFound(t *testing.T) {
	sl := NewSkipList(4)
	sl.Insert(10, "ten")
	sl.Insert(30, "thirty")

	_, found := sl.Search(20)
	if found {
		t.Error("Search for non-existent key found something")
	}
}

func TestUpdateValue(t *testing.T) {
	sl := NewSkipList(4)
	sl.Insert(10, "ten")
	sl.Insert(10, "TEN")

	val, _ := sl.Search(10)
	if val != "TEN" {
		t.Errorf("value = %q, want TEN (update failed)", val)
	}
}

func TestDelete(t *testing.T) {
	sl := NewSkipList(4)
	sl.Insert(10, "ten")
	sl.Insert(20, "twenty")
	sl.Insert(30, "thirty")

	deleted := sl.Delete(20)
	if !deleted {
		t.Error("Delete returned false for existing key")
	}

	_, found := sl.Search(20)
	if found {
		t.Error("Search found deleted key")
	}

	// Others should still exist
	_, found = sl.Search(10)
	if !found {
		t.Error("Delete affected other keys")
	}
}

func TestDeleteNotFound(t *testing.T) {
	sl := NewSkipList(4)
	deleted := sl.Delete(10)
	if deleted {
		t.Error("Delete on non-existent key returned true")
	}
}

func TestRandomLevel(t *testing.T) {
	sl := NewSkipList(10)
	sl.r = rand.New(rand.NewSource(42))

	// Check levels are in valid range
	for i := 0; i < 100; i++ {
		level := sl.randomLevel()
		if level < 0 || level >= sl.MaxLevel {
			t.Errorf("randomLevel returned %d, want [0, %d)", level, sl.MaxLevel)
		}
	}
}`,
  solution: `package main

import (
	"math"
	"math/rand"
)

type Node struct {
	Key     int
	Value   string
	Forward []*Node
}

type SkipList struct {
	MaxLevel int
	Level    int
	Header   *Node
	r        *rand.Rand
}

func NewSkipList(maxLevel int) *SkipList {
	header := &Node{
		Key:     math.MinInt,
		Value:   "",
		Forward: make([]*Node, maxLevel),
	}

	return &SkipList{
		MaxLevel: maxLevel,
		Level:    0,
		Header:   header,
		r:        rand.New(rand.NewSource(int64(rand.Intn(1e9)))),
	}
}

func (sl *SkipList) randomLevel() int {
	level := 0
	for level < sl.MaxLevel && sl.r.Float64() < 0.5 {
		level++
	}
	return level
}

func (sl *SkipList) Search(key int) (string, bool) {
	current := sl.Header

	for level := sl.Level; level >= 0; level-- {
		for current.Forward[level] != nil && current.Forward[level].Key < key {
			current = current.Forward[level]
		}
	}

	current = current.Forward[0]
	if current != nil && current.Key == key {
		return current.Value, true
	}

	return "", false
}

func (sl *SkipList) Insert(key int, value string) {
	update := make([]*Node, sl.MaxLevel)
	current := sl.Header

	for level := sl.Level; level >= 0; level-- {
		for current.Forward[level] != nil && current.Forward[level].Key < key {
			current = current.Forward[level]
		}
		update[level] = current
	}

	// Check if key exists
	if current.Forward[0] != nil && current.Forward[0].Key == key {
		current.Forward[0].Value = value
		return
	}

	// New node
	newLevel := sl.randomLevel()
	newNode := &Node{
		Key:     key,
		Value:   value,
		Forward: make([]*Node, newLevel+1),
	}

	// Update levels
	for level := 0; level <= newLevel; level++ {
		if level > sl.Level {
			sl.Header.Forward = append(sl.Header.Forward, nil)
			update = append(update, sl.Header)
			sl.Level = level
		}

		newNode.Forward[level] = update[level].Forward[level]
		update[level].Forward[level] = newNode
	}
}

func (sl *SkipList) Delete(key int) bool {
	update := make([]*Node, sl.MaxLevel)
	current := sl.Header

	for level := sl.Level; level >= 0; level-- {
		for current.Forward[level] != nil && current.Forward[level].Key < key {
			current = current.Forward[level]
		}
		update[level] = current
	}

	current = current.Forward[0]
	if current == nil || current.Key != key {
		return false
	}

	for level := 0; level <= sl.Level; level++ {
		if update[level].Forward[level] != current {
			break
		}
		update[level].Forward[level] = current.Forward[level]
	}

	for sl.Level > 0 && sl.Header.Forward[sl.Level] == nil {
		sl.Level--
	}

	return true
}

func (sl *SkipList) GetLevel() int {
	return sl.Level
}

var _ = rand.Intn`,
  hints: [
    'NewSkipList: Create header node with MaxLevel forward pointers, initialized to nil. Set Level to 0 initially.',
    'randomLevel: Start at 0, keep incrementing while random < 0.5 and level < maxLevel. Returns the final level.',
    'Search: Start at header at current level (sl.Level). Move forward while key < target, drop level. At level 0, check if found.',
    'Insert: Find insertion points at all levels. Create new node with random height. Splice it in by updating forward pointers.',
    'Delete: Find the node. Update forward pointers at all levels to remove it. Decrease sl.Level if header has gaps.'
  ],
}

export default exercise
