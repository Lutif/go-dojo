import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_13_atomic',
  title: 'Atomic Operations',
  category: 'Concurrency',
  subcategory: 'Sync Primitives',
  difficulty: 'intermediate',
  order: 17,
  description: `Mutexes work, but they're like stopping all traffic at an intersection with a traffic light. For simple operations like incrementing a counter, there's a faster way: **atomic operations**. These use special CPU instructions to modify values in a single, uninterruptible step. No locks, no waiting, no context switching — just a direct atomic read-modify-write.

Go's \`sync/atomic\` package provides typed atomics that are clean and hard to misuse: \`atomic.Int64\`, \`atomic.Bool\`, \`atomic.Value\`, and more. They're perfect for counters, flags, and simple shared state where a full mutex would be overkill.

\`\`\`go
var counter atomic.Int64
counter.Add(1)        // atomic increment
val := counter.Load() // atomic read
counter.Store(0)      // atomic write
\`\`\`

The tricky part is \`CompareAndSwap\` (CAS) — it atomically checks "is the value still X?" and only updates it to Y if yes. This is the building block for lock-free algorithms. You'll use it to implement a toggle that's safe under concurrent access.

**Your task:** Build an atomic counter and a boolean flag with a lock-free toggle.`,
  code: `package main

import "sync/atomic"

// AtomicCounter is a lock-free counter using atomic.Int64.
type AtomicCounter struct {
	// TODO: Use atomic.Int64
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

// Flag is an atomic boolean — a thread-safe on/off switch.
type Flag struct {
	// TODO: Use atomic.Bool
}

// Set sets the flag to true.
func (f *Flag) Set() {
	// TODO
}

// Clear sets the flag to false.
func (f *Flag) Clear() {
	// TODO
}

// IsSet returns the current flag value.
func (f *Flag) IsSet() bool {
	// TODO
	return false
}

// Toggle flips the flag and returns the NEW value.
// Use CompareAndSwap in a loop for lock-free safety.
func (f *Flag) Toggle() bool {
	// TODO
	return false
}

var _ = atomic.Int64{}`,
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
		t.Errorf("concurrent count = %d, want 1000", v)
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
	val atomic.Bool
}

func (f *Flag) Set()        { f.val.Store(true) }
func (f *Flag) Clear()      { f.val.Store(false) }
func (f *Flag) IsSet() bool { return f.val.Load() }

func (f *Flag) Toggle() bool {
	for {
		old := f.val.Load()
		if f.val.CompareAndSwap(old, !old) {
			return !old
		}
	}
}

var _ = atomic.Int64{}`,
  hints: [
    'AtomicCounter: use an atomic.Int64 field. Inc calls Add(1), Dec calls Add(-1), Value calls Load(), Reset calls Store(0).',
    'Flag: use an atomic.Bool field. Set/Clear use Store(true)/Store(false), IsSet uses Load().',
    'Toggle: use a CAS loop — load the current value, try CompareAndSwap(old, !old). If another goroutine changed it between Load and CAS, the CAS fails and you retry.',
  ],
}

export default exercise
