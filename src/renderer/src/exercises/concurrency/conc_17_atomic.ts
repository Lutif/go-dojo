import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_17_atomic',
  title: 'Atomic Operations',
  category: 'Concurrency',
  subcategory: 'Sync Primitives',
  difficulty: 'intermediate',
  order: 17,
  description: `Mutexes work, but they're like stopping all traffic at an intersection with a traffic light. For simple operations like incrementing a counter, there's a faster way: **atomic operations**. These use special CPU instructions to modify values in a single, uninterruptible step. No locks, no waiting, no context switching — just a direct atomic read-modify-write.

Go's \`sync/atomic\` package provides typed wrappers that are clean and hard to misuse: \`atomic.Int64\`, \`atomic.Int32\`, \`atomic.Bool\`, and more. They're perfect for counters, flags, and simple shared state where a full mutex would be overkill:

\`\`\`go
var counter atomic.Int64
counter.Add(1)        // atomic increment
val := counter.Load() // atomic read
counter.Store(0)      // atomic write
\`\`\`

The trickiest part is \`CompareAndSwap\` (CAS) — it atomically checks "is the current value X?" and only updates it to Y if so. If another goroutine changed the value between your read and your CAS attempt, the CAS fails and you retry. This retry loop is the fundamental pattern behind lock-free algorithms:

\`\`\`go
for {
    old := val.Load()
    newVal := transform(old)
    if val.CompareAndSwap(old, newVal) {
        break // success
    }
    // another goroutine beat us — retry
}
\`\`\`

**Your task:** Build an \`AtomicCounter\` using \`atomic.Int64\` and a \`Flag\` (boolean) using \`atomic.Int32\` with a lock-free \`Toggle\` that uses a CAS loop.`,
  code: `package main

import "sync/atomic"

// AtomicCounter is a lock-free counter using atomic.Int64.
type AtomicCounter struct {
	// TODO: Add an atomic.Int64 field
}

// Inc adds 1 to the counter.
func (c *AtomicCounter) Inc() {
	// TODO
}

// Dec subtracts 1 from the counter.
func (c *AtomicCounter) Dec() {
	// TODO
}

// Value returns the current count.
func (c *AtomicCounter) Value() int64 {
	// TODO
	return 0
}

// Reset sets the counter to 0.
func (c *AtomicCounter) Reset() {
	// TODO
}

// Flag is an atomic boolean using atomic.Int32 (0 = false, 1 = true).
type Flag struct {
	// TODO: Add an atomic.Int32 field
}

// Set sets the flag to true.
func (f *Flag) Set() {
	// TODO
}

// Clear sets the flag to false.
func (f *Flag) Clear() {
	// TODO
}

// IsSet returns true if the flag is set.
func (f *Flag) IsSet() bool {
	// TODO
	return false
}

// Toggle flips the flag and returns the NEW value.
// Use a CompareAndSwap loop for lock-free safety.
func (f *Flag) Toggle() bool {
	// TODO: CAS loop — load old, compute new, try CAS, retry on failure
	return false
}

var _ = atomic.Int64{}
var _ = atomic.Int32{}`,
  testCode: `package main

import (
	"sync"
	"testing"
)

func TestAtomicCounterBasic(t *testing.T) {
	var c AtomicCounter
	if v := c.Value(); v != 0 {
		t.Errorf("initial = %d, want 0", v)
	}
	c.Inc()
	c.Inc()
	c.Inc()
	c.Dec()
	if v := c.Value(); v != 2 {
		t.Errorf("after 3 Inc + 1 Dec = %d, want 2", v)
	}
}

func TestAtomicCounterReset(t *testing.T) {
	var c AtomicCounter
	c.Inc()
	c.Inc()
	c.Inc()
	c.Reset()
	if v := c.Value(); v != 0 {
		t.Errorf("after reset = %d, want 0", v)
	}
}

func TestAtomicCounterConcurrent(t *testing.T) {
	var c AtomicCounter
	var wg sync.WaitGroup
	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			c.Inc()
		}()
	}
	wg.Wait()
	if v := c.Value(); v != 1000 {
		t.Errorf("after 1000 concurrent Inc = %d, want 1000", v)
	}
}

func TestAtomicCounterConcurrentDecrement(t *testing.T) {
	var c AtomicCounter
	for i := 0; i < 500; i++ {
		c.Inc()
	}
	var wg sync.WaitGroup
	for i := 0; i < 500; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			c.Dec()
		}()
	}
	wg.Wait()
	if v := c.Value(); v != 0 {
		t.Errorf("after 500 Inc + 500 Dec = %d, want 0", v)
	}
}

func TestFlagBasic(t *testing.T) {
	var f Flag
	if f.IsSet() {
		t.Error("new flag should not be set")
	}
	f.Set()
	if !f.IsSet() {
		t.Error("flag should be set after Set()")
	}
	f.Clear()
	if f.IsSet() {
		t.Error("flag should not be set after Clear()")
	}
}

func TestFlagToggle(t *testing.T) {
	var f Flag
	got := f.Toggle() // false -> true
	if !got {
		t.Error("Toggle from false should return true")
	}
	if !f.IsSet() {
		t.Error("flag should be true after toggling from false")
	}
	got = f.Toggle() // true -> false
	if got {
		t.Error("Toggle from true should return false")
	}
	if f.IsSet() {
		t.Error("flag should be false after toggling from true")
	}
}

func TestFlagConcurrentToggles(t *testing.T) {
	var f Flag
	var wg sync.WaitGroup
	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			f.Toggle()
		}()
	}
	wg.Wait()
	// 1000 toggles (even number) should return to original state (false)
	if f.IsSet() {
		t.Error("1000 toggles (even) should return to false")
	}
}`,
  solution: `package main

import "sync/atomic"

type AtomicCounter struct {
	val atomic.Int64
}

func (c *AtomicCounter) Inc() {
	c.val.Add(1)
}

func (c *AtomicCounter) Dec() {
	c.val.Add(-1)
}

func (c *AtomicCounter) Value() int64 {
	return c.val.Load()
}

func (c *AtomicCounter) Reset() {
	c.val.Store(0)
}

type Flag struct {
	val atomic.Int32
}

func (f *Flag) Set()        { f.val.Store(1) }
func (f *Flag) Clear()      { f.val.Store(0) }
func (f *Flag) IsSet() bool { return f.val.Load() == 1 }

func (f *Flag) Toggle() bool {
	for {
		old := f.val.Load()
		var newVal int32
		if old == 0 {
			newVal = 1
		}
		if f.val.CompareAndSwap(old, newVal) {
			return newVal == 1
		}
	}
}

var _ = atomic.Int64{}
var _ = atomic.Int32{}`,
  hints: [
    'AtomicCounter: use an atomic.Int64 field. Inc calls Add(1), Dec calls Add(-1), Value calls Load(), Reset calls Store(0).',
    'Flag: use atomic.Int32 where 0 means false and 1 means true. Set stores 1, Clear stores 0, IsSet checks Load() == 1.',
    'Toggle: use a CAS loop. Load the old value, compute the new value (0 becomes 1, 1 becomes 0), then call CompareAndSwap(old, new). If it fails (another goroutine changed it), retry the loop.',
  ],
}

export default exercise
