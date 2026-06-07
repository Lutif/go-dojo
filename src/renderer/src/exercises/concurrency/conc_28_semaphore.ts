import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_28_semaphore',
  title: 'Semaphore',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 28,
  description: `Imagine a parking garage with 5 spaces. Cars can enter freely when spots are open, but the 6th car must wait at the gate until someone leaves. That gate is a **semaphore** — it controls how many goroutines can access a resource simultaneously.

In Go, a buffered channel IS a semaphore. Sending to the channel "acquires" a permit (blocks when the buffer is full), and receiving "releases" it:

\`\`\`go
sem := make(chan struct{}, 3) // 3 permits

sem <- struct{}{} // acquire
// ... do work ...
<-sem             // release
\`\`\`

How is this different from a worker pool? A worker pool has a **fixed set** of goroutines. A semaphore lets you create **many goroutines** but limits how many run their critical section at the same time. This is useful when goroutine creation is cheap but the work they do (database connections, file handles, API calls) has a limited capacity.

**Your task:** Build a \`Semaphore\` struct backed by a buffered channel, with \`Acquire\`, \`Release\`, and \`Available\` methods. Then implement \`LimitedProcess\` that processes items concurrently with a semaphore-enforced concurrency limit while preserving input order.`,
  code: `package main

import "sync"

// Semaphore controls concurrent access using a buffered channel.
type Semaphore struct {
	// TODO: Add a buffered channel field
}

// NewSemaphore creates a semaphore with n permits.
func NewSemaphore(n int) *Semaphore {
	// TODO
	return &Semaphore{}
}

// Acquire takes a permit. Blocks if none are available.
func (s *Semaphore) Acquire() {
	// TODO
}

// Release returns a permit.
func (s *Semaphore) Release() {
	// TODO
}

// Available returns how many permits are currently free.
func (s *Semaphore) Available() int {
	// TODO
	return 0
}

// LimitedProcess processes items concurrently but with at most
// maxConcurrency goroutines running at once. Preserves input order.
func LimitedProcess(items []int, maxConcurrency int, fn func(int) int) []int {
	// TODO: Use a semaphore to limit concurrency
	// Use index-based results to preserve order
	return nil
}

var _ = sync.WaitGroup{}`,
  testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestSemaphoreBasic(t *testing.T) {
	sem := NewSemaphore(3)
	if got := sem.Available(); got != 3 {
		t.Errorf("available = %d, want 3", got)
	}

	sem.Acquire()
	if got := sem.Available(); got != 2 {
		t.Errorf("after 1 acquire, available = %d, want 2", got)
	}

	sem.Release()
	if got := sem.Available(); got != 3 {
		t.Errorf("after release, available = %d, want 3", got)
	}
}

func TestSemaphoreBlocks(t *testing.T) {
	sem := NewSemaphore(1)
	sem.Acquire() // take the only permit

	acquired := make(chan bool, 1)
	go func() {
		sem.Acquire() // should block
		acquired <- true
	}()

	select {
	case <-acquired:
		t.Fatal("acquire should have blocked but didn't")
	case <-time.After(50 * time.Millisecond):
		// good — it blocked
	}

	sem.Release() // free a permit

	select {
	case <-acquired:
		// good — unblocked after release
	case <-time.After(time.Second):
		t.Fatal("acquire should have unblocked after release")
	}
}

func TestSemaphoreMultiple(t *testing.T) {
	sem := NewSemaphore(3)
	sem.Acquire()
	sem.Acquire()
	sem.Acquire()

	if got := sem.Available(); got != 0 {
		t.Errorf("available = %d, want 0", got)
	}

	sem.Release()
	sem.Release()
	sem.Release()

	if got := sem.Available(); got != 3 {
		t.Errorf("available = %d, want 3", got)
	}
}

func TestLimitedProcess(t *testing.T) {
	items := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
	got := LimitedProcess(items, 3, func(x int) int { return x * 2 })

	want := []int{2, 4, 6, 8, 10, 12, 14, 16, 18, 20}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestLimitedProcessMaxOne(t *testing.T) {
	items := []int{5, 10, 15}
	got := LimitedProcess(items, 1, func(x int) int { return x + 1 })
	want := []int{6, 11, 16}

	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestLimitedProcessEmpty(t *testing.T) {
	got := LimitedProcess([]int{}, 3, func(x int) int { return x })
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestLimitedProcessRespectsLimit(t *testing.T) {
	maxConc := 3
	var peak int64
	var current int64

	items := make([]int, 20)
	for i := range items {
		items[i] = i
	}

	_ = LimitedProcess(items, maxConc, func(x int) int {
		cur := atomic.AddInt64(&current, 1)
		for {
			old := atomic.LoadInt64(&peak)
			if cur <= old || atomic.CompareAndSwapInt64(&peak, old, cur) {
				break
			}
		}
		time.Sleep(5 * time.Millisecond)
		atomic.AddInt64(&current, -1)
		return x
	})

	if peak > int64(maxConc) {
		t.Errorf("peak concurrency = %d, want <= %d", peak, maxConc)
	}
}

var _ = sync.WaitGroup{}
var _ atomic.Value`,
  solution: `package main

import "sync"

type Semaphore struct {
	ch chan struct{}
}

func NewSemaphore(n int) *Semaphore {
	return &Semaphore{ch: make(chan struct{}, n)}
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

func LimitedProcess(items []int, maxConcurrency int, fn func(int) int) []int {
	if len(items) == 0 {
		return nil
	}

	results := make([]int, len(items))
	sem := NewSemaphore(maxConcurrency)
	var wg sync.WaitGroup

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

var _ = sync.WaitGroup{}`,
  hints: [
    'Semaphore: use `chan struct{}` as the backing field. `Acquire` sends to it (blocks when full), `Release` receives from it, `Available` returns `cap(ch) - len(ch)`.',
    'LimitedProcess: for each item, `Acquire` the semaphore, launch a goroutine that writes to `results[index]` and defers `Release`. Use a WaitGroup to wait for all goroutines.',
    'Order preservation: pre-allocate `results := make([]int, len(items))` and have each goroutine write to its specific index. No sorting needed.',
  ],
}

export default exercise
