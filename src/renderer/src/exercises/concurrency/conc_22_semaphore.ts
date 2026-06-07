import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_22_semaphore',
  title: 'Semaphore',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 27,
  description: `A parking garage has 50 spots. Cars enter (acquire), park, leave (release). If full, new cars wait at the entrance. A **semaphore** is exactly this: it limits how many goroutines can do something simultaneously.

Go doesn't have a built-in semaphore, but a buffered channel IS one. The buffer capacity = max concurrent access. Send to acquire (blocks when full), receive to release.

\`\`\`go
sem := make(chan struct{}{}, maxConcurrent)
sem <- struct{}{}  // acquire (blocks if full)
// ... do work ...
<-sem              // release
\`\`\`

Why \`struct{}\` instead of \`bool\`? It's zero-size — pure signaling with zero memory overhead per slot. This is an idiomatic Go pattern you'll see everywhere.

The semaphore pattern is perfect when you want to launch many goroutines but limit how many run at once — like controlling concurrent HTTP requests, database connections, or file handles.

**Your task:** Build a \`Semaphore\` struct with Acquire/Release/Available methods, then use it in \`LimitedProcess\` to process items with bounded concurrency while preserving input order.`,
  code: `package main

import (
	"sync"
	"sync/atomic"
)

// Semaphore limits concurrent access using a buffered channel.
type Semaphore struct {
	// TODO: buffered channel of struct{}
}

// NewSemaphore creates a semaphore with the given max concurrency.
func NewSemaphore(max int) *Semaphore {
	// TODO
	return nil
}

// Acquire blocks until a slot is available.
func (s *Semaphore) Acquire() {
	// TODO: send to the channel (blocks when at capacity)
}

// Release frees a slot.
func (s *Semaphore) Release() {
	// TODO: receive from the channel
}

// Available returns the number of free slots.
func (s *Semaphore) Available() int {
	// TODO: cap - len of the channel
	return 0
}

// LimitedProcess processes all items with at most maxConcurrent goroutines.
// Applies fn to each item. PRESERVES input order.
// Use semaphore + WaitGroup.
func LimitedProcess(items []int, maxConcurrent int, fn func(int) int) []int {
	// TODO: Use indexed results slice so order is preserved
	return nil
}

var _ = sync.WaitGroup{}
var _ = atomic.AddInt64`,
  testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestSemaphoreBasic(t *testing.T) {
	sem := NewSemaphore(2)
	if sem.Available() != 2 {
		t.Errorf("Available() = %d, want 2", sem.Available())
	}

	sem.Acquire()
	if sem.Available() != 1 {
		t.Errorf("Available() = %d, want 1", sem.Available())
	}

	sem.Acquire()
	if sem.Available() != 0 {
		t.Errorf("Available() = %d, want 0", sem.Available())
	}

	// Should block now
	done := make(chan bool, 1)
	go func() {
		sem.Acquire()
		done <- true
	}()

	select {
	case <-done:
		t.Error("Acquire should block when semaphore is full")
	case <-time.After(50 * time.Millisecond):
		// Expected
	}

	sem.Release()
	select {
	case <-done:
		// Expected
	case <-time.After(time.Second):
		t.Error("Acquire should unblock after Release")
	}
}

func TestSemaphoreRelease(t *testing.T) {
	sem := NewSemaphore(3)
	sem.Acquire()
	sem.Acquire()
	if sem.Available() != 1 {
		t.Errorf("Available() = %d, want 1", sem.Available())
	}
	sem.Release()
	if sem.Available() != 2 {
		t.Errorf("Available() after Release = %d, want 2", sem.Available())
	}
}

func TestLimitedProcessPreservesOrder(t *testing.T) {
	items := []int{5, 4, 3, 2, 1}
	got := LimitedProcess(items, 2, func(x int) int { return x * x })
	want := []int{25, 16, 9, 4, 1}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestLimitedProcessRespectsLimit(t *testing.T) {
	var current int64
	var peak int64

	items := make([]int, 20)
	for i := range items {
		items[i] = i
	}

	LimitedProcess(items, 3, func(x int) int {
		c := atomic.AddInt64(&current, 1)
		for {
			old := atomic.LoadInt64(&peak)
			if c <= old || atomic.CompareAndSwapInt64(&peak, old, c) {
				break
			}
		}
		time.Sleep(5 * time.Millisecond)
		atomic.AddInt64(&current, -1)
		return x
	})

	observed := atomic.LoadInt64(&peak)
	if observed > 3 {
		t.Errorf("peak concurrency = %d, want <= 3", observed)
	}
}

func TestLimitedProcessEmpty(t *testing.T) {
	got := LimitedProcess([]int{}, 5, func(x int) int { return x })
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestLimitedProcessSingleWorker(t *testing.T) {
	items := []int{10, 20, 30}
	got := LimitedProcess(items, 1, func(x int) int { return x + 1 })
	want := []int{11, 21, 31}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

var _ = sync.Mutex{}`,
  solution: `package main

import (
	"sync"
	"sync/atomic"
)

type Semaphore struct {
	ch chan struct{}
}

func NewSemaphore(max int) *Semaphore {
	return &Semaphore{ch: make(chan struct{}, max)}
}

func (s *Semaphore) Acquire() {
	s.ch <- struct{}{}
}

func (s *Semaphore) Release() {
	<-s.ch
}

func (s *Semaphore) Available() int {
	return cap(s.ch) - len(s.ch)
}

func LimitedProcess(items []int, maxConcurrent int, fn func(int) int) []int {
	if len(items) == 0 {
		return nil
	}

	sem := NewSemaphore(maxConcurrent)
	var wg sync.WaitGroup
	results := make([]int, len(items))

	for i, item := range items {
		wg.Add(1)
		sem.Acquire()
		go func(idx, val int) {
			defer wg.Done()
			defer sem.Release()
			results[idx] = fn(val)
		}(i, item)
	}

	wg.Wait()
	return results
}

var _ = atomic.AddInt64`,
  hints: [
    'Semaphore: use make(chan struct{}, max). Acquire sends into the channel (blocks at capacity). Release reads from it. Available = cap - len.',
    'LimitedProcess: pre-allocate results slice of len(items). Acquire before launching each goroutine, Release (via defer) inside. Write to results[index] to preserve order.',
    'struct{}{} is the zero-size value -- ideal for signaling channels where you don\'t need to pass data.',
  ],
}

export default exercise
