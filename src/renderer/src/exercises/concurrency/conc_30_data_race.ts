import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_30_data_race',
  title: 'Data Races',
  category: 'Concurrency',
  subcategory: 'Sync Primitives',
  difficulty: 'intermediate',
  order: 14,
  description: `Before we learn the cure, let's see the disease.

A **data race** happens when two goroutines access the same variable concurrently and at least one of them writes to it. The result? Pure chaos. Your counter might show 97 instead of 100. Your map might panic with "concurrent map writes." Your string might become corrupted garbage that no one typed.

Go takes data races so seriously that it ships a built-in race detector (\`go test -race\`) that catches them at runtime. If the race detector fires, your program has a bug — full stop.

The fix is simple in concept: **serialize access to shared state**. Only one goroutine touches the variable at a time. We'll use \`sync.Mutex\` here even though it's covered in depth in the next exercise — think of it as a lock on a door. \`Lock()\` means "I'm going in, everyone wait." \`Unlock()\` means "I'm done, next person can enter."

\`\`\`go
var mu sync.Mutex
mu.Lock()
count++ // only one goroutine runs this at a time
mu.Unlock()
\`\`\`

**Your task:** Build a safe counter and a safe append function that work correctly even when hammered by hundreds of goroutines simultaneously.`,
  code: `package main

import (
	"sort"
	"strconv"
	"sync"
)

// SafeCounter is a thread-safe counter protected by a mutex.
type SafeCounter struct {
	// TODO: Add mu sync.Mutex and count int
}

// Inc increments the counter by 1, safely.
func (c *SafeCounter) Inc() {
	// TODO: Lock, increment, unlock
}

// Dec decrements the counter by 1, safely.
func (c *SafeCounter) Dec() {
	// TODO: Lock, decrement, unlock
}

// Value returns the current count, safely.
func (c *SafeCounter) Value() int {
	// TODO: Lock, read, unlock, return
	return 0
}

// ConcurrentIncrement creates a SafeCounter, launches n goroutines
// each calling Inc() once, waits for all to finish, and returns
// the final count. Should always return exactly n.
func ConcurrentIncrement(n int) int {
	// TODO
	return 0
}

// SafeAppend launches n goroutines, each appending its index as a
// string (like "0", "1", etc.) to a shared slice protected by a mutex.
// Returns the sorted slice.
func SafeAppend(items []string, n int) []string {
	// TODO
	return nil
}

var _ = sync.Mutex{}
var _ = sort.Strings
var _ = strconv.Itoa`,
  testCode: `package main

import (
	"sort"
	"strconv"
	"sync"
	"testing"
)

func TestSafeCounterIncDec(t *testing.T) {
	var c SafeCounter
	c.Inc()
	c.Inc()
	c.Inc()
	c.Dec()
	if v := c.Value(); v != 2 {
		t.Errorf("after 3 Inc + 1 Dec = %d, want 2", v)
	}
}

func TestSafeCounterZero(t *testing.T) {
	var c SafeCounter
	if v := c.Value(); v != 0 {
		t.Errorf("initial value = %d, want 0", v)
	}
}

func TestConcurrentIncrement(t *testing.T) {
	for i := 0; i < 5; i++ {
		got := ConcurrentIncrement(1000)
		if got != 1000 {
			t.Errorf("run %d: ConcurrentIncrement(1000) = %d, want 1000", i, got)
		}
	}
}

func TestSafeAppend(t *testing.T) {
	result := SafeAppend(nil, 100)
	if len(result) != 100 {
		t.Fatalf("got %d items, want 100", len(result))
	}

	// Build expected sorted slice
	expected := make([]string, 100)
	for i := 0; i < 100; i++ {
		expected[i] = strconv.Itoa(i)
	}
	sort.Strings(expected)

	for i, v := range result {
		if v != expected[i] {
			t.Errorf("result[%d] = %q, want %q", i, v, expected[i])
			break
		}
	}
}

func TestSafeAppendWithExisting(t *testing.T) {
	result := SafeAppend([]string{"existing"}, 5)
	if len(result) != 6 {
		t.Fatalf("got %d items, want 6", len(result))
	}
}

var _ = sync.Mutex{}
var _ = sort.Strings
var _ = strconv.Itoa`,
  solution: `package main

import (
	"sort"
	"strconv"
	"sync"
)

type SafeCounter struct {
	mu    sync.Mutex
	count int
}

func (c *SafeCounter) Inc() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.count++
}

func (c *SafeCounter) Dec() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.count--
}

func (c *SafeCounter) Value() int {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.count
}

func ConcurrentIncrement(n int) int {
	var c SafeCounter
	var wg sync.WaitGroup
	for i := 0; i < n; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			c.Inc()
		}()
	}
	wg.Wait()
	return c.Value()
}

func SafeAppend(items []string, n int) []string {
	var mu sync.Mutex
	result := make([]string, len(items))
	copy(result, items)

	var wg sync.WaitGroup
	for i := 0; i < n; i++ {
		wg.Add(1)
		go func(idx int) {
			defer wg.Done()
			mu.Lock()
			result = append(result, strconv.Itoa(idx))
			mu.Unlock()
		}(i)
	}
	wg.Wait()
	sort.Strings(result)
	return result
}

var _ = sync.Mutex{}
var _ = sort.Strings
var _ = strconv.Itoa`,
  hints: [
    'SafeCounter: add mu sync.Mutex and count int fields. Every method should Lock(), defer Unlock(), then do its work.',
    'ConcurrentIncrement: create a SafeCounter and a sync.WaitGroup. Launch n goroutines, each calling Inc(). wg.Wait(), then return Value().',
    'SafeAppend: protect the shared slice with a mutex. Each goroutine locks, appends strconv.Itoa(idx), unlocks. Sort the result before returning.',
  ],
}

export default exercise
