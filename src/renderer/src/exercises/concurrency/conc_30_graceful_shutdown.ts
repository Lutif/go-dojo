import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_30_graceful_shutdown',
  title: 'Graceful Shutdown',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 30,
  description: `When an air traffic controller ends their shift, they don't just walk away — they stop accepting new flights, land everything in the air, then hand off. **Graceful shutdown** is the same pattern for concurrent services: stop accepting new work, finish what's in progress, clean up resources.

This is the capstone of Go concurrency because it combines everything you've learned:
- **Channels** for signaling (close the jobs channel to tell workers to wind down)
- **Mutex** for protecting shared state (is the service shutting down?)
- **WaitGroup** for tracking in-flight work (wait until all workers finish)
- **sync.Once** for safe double-shutdown (calling Shutdown twice shouldn't panic)

\`\`\`go
func (s *Service) Shutdown() {
    s.once.Do(func() {
        s.mu.Lock()
        s.stopped = true
        s.mu.Unlock()
        close(s.jobs)
        s.wg.Wait()
    })
}
\`\`\`

The \`sync.Once\` wrapper ensures that even if multiple goroutines call \`Shutdown\` simultaneously, the channel closes exactly once and the wait happens exactly once.

**Your task:** Build a \`Service\` struct with \`Submit\` (rejects work after shutdown), \`Shutdown\` (safe for double-call), and \`Results\` (thread-safe). Then write \`ProcessWithShutdown\` that submits a partial batch and shuts down.`,
  code: `package main

import "sync"

// Service is a concurrent job processor that supports graceful shutdown.
type Service struct {
	// TODO: Add fields for jobs channel, results, mutex, WaitGroup, Once, stopped flag
}

// NewService creates a service with the given number of workers.
// Workers read from the jobs channel and compute job * 2, appending
// results to a mutex-protected slice.
func NewService(workers int) *Service {
	// TODO: Initialize service, launch worker goroutines
	return &Service{}
}

// Submit sends a job to the service. Returns false if the service
// is shutting down or already shut down.
func (s *Service) Submit(job int) bool {
	// TODO: Check stopped flag (with mutex), send job if not stopped
	return false
}

// Shutdown stops accepting new jobs, waits for in-progress work to finish.
// Safe to call multiple times (uses sync.Once).
func (s *Service) Shutdown() {
	// TODO: Use sync.Once to set stopped, close jobs channel, wait for workers
}

// Results returns a copy of the processed results (thread-safe).
func (s *Service) Results() []int {
	// TODO: Lock mutex, copy results, return copy
	return nil
}

// ProcessWithShutdown creates a service, submits the first stopAfter items,
// then shuts down and returns the results.
func ProcessWithShutdown(items []int, workers int, stopAfter int) []int {
	// TODO
	return nil
}

var _ = sync.Once{}
var _ = sync.Mutex{}
var _ = sync.WaitGroup{}`,
  testCode: `package main

import (
	"sort"
	"sync"
	"testing"
	"time"
)

func TestServiceProcessesAll(t *testing.T) {
	svc := NewService(2)
	for i := 1; i <= 5; i++ {
		if !svc.Submit(i) {
			t.Fatalf("Submit(%d) returned false before shutdown", i)
		}
	}
	svc.Shutdown()

	results := svc.Results()
	if len(results) != 5 {
		t.Fatalf("got %d results, want 5", len(results))
	}

	sort.Ints(results)
	want := []int{2, 4, 6, 8, 10}
	for i := range want {
		if results[i] != want[i] {
			t.Errorf("results[%d] = %d, want %d", i, results[i], want[i])
		}
	}
}

func TestServiceRejectsAfterShutdown(t *testing.T) {
	svc := NewService(1)
	svc.Submit(1)
	svc.Shutdown()

	if svc.Submit(2) {
		t.Error("Submit should return false after Shutdown")
	}
}

func TestServiceDoubleShutdown(t *testing.T) {
	svc := NewService(2)
	svc.Submit(1)

	done := make(chan struct{})
	go func() {
		svc.Shutdown()
		svc.Shutdown() // should not panic or deadlock
		close(done)
	}()

	select {
	case <-done:
		// success
	case <-time.After(2 * time.Second):
		t.Fatal("double Shutdown hung")
	}
}

func TestServiceEmpty(t *testing.T) {
	svc := NewService(2)
	svc.Shutdown()

	results := svc.Results()
	if len(results) != 0 {
		t.Errorf("got %d results, want 0", len(results))
	}
}

func TestServiceResultsThreadSafe(t *testing.T) {
	svc := NewService(3)
	for i := 0; i < 10; i++ {
		svc.Submit(i)
	}

	// Read results concurrently while service is running
	var wg sync.WaitGroup
	for i := 0; i < 5; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			_ = svc.Results()
		}()
	}
	wg.Wait()
	svc.Shutdown()
}

func TestProcessWithShutdown(t *testing.T) {
	items := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
	results := ProcessWithShutdown(items, 2, 5)

	if len(results) == 0 {
		t.Fatal("expected some results")
	}
	if len(results) > 5 {
		t.Errorf("got %d results, want at most 5", len(results))
	}

	// All results should be valid (input * 2)
	for _, r := range results {
		if r%2 != 0 {
			t.Errorf("result %d is not even (should be input*2)", r)
		}
	}
}

func TestProcessWithShutdownAll(t *testing.T) {
	items := []int{1, 2, 3}
	results := ProcessWithShutdown(items, 2, 10) // stopAfter > len

	sort.Ints(results)
	want := []int{2, 4, 6}
	if len(results) != len(want) {
		t.Fatalf("got %v, want %v", results, want)
	}
	for i := range want {
		if results[i] != want[i] {
			t.Errorf("results[%d] = %d, want %d", i, results[i], want[i])
		}
	}
}

var _ = sort.Ints
var _ = sync.WaitGroup{}`,
  solution: `package main

import "sync"

type Service struct {
	jobs    chan int
	results []int
	mu      sync.Mutex
	wg      sync.WaitGroup
	once    sync.Once
	stopped bool
}

func NewService(workers int) *Service {
	s := &Service{
		jobs: make(chan int, 100),
	}

	for i := 0; i < workers; i++ {
		s.wg.Add(1)
		go func() {
			defer s.wg.Done()
			for job := range s.jobs {
				result := job * 2
				s.mu.Lock()
				s.results = append(s.results, result)
				s.mu.Unlock()
			}
		}()
	}

	return s
}

func (s *Service) Submit(job int) bool {
	s.mu.Lock()
	if s.stopped {
		s.mu.Unlock()
		return false
	}
	s.mu.Unlock()

	s.jobs <- job
	return true
}

func (s *Service) Shutdown() {
	s.once.Do(func() {
		s.mu.Lock()
		s.stopped = true
		s.mu.Unlock()
		close(s.jobs)
		s.wg.Wait()
	})
}

func (s *Service) Results() []int {
	s.mu.Lock()
	defer s.mu.Unlock()
	cp := make([]int, len(s.results))
	copy(cp, s.results)
	return cp
}

func ProcessWithShutdown(items []int, workers int, stopAfter int) []int {
	svc := NewService(workers)

	count := stopAfter
	if count > len(items) {
		count = len(items)
	}

	for i := 0; i < count; i++ {
		svc.Submit(items[i])
	}

	svc.Shutdown()
	return svc.Results()
}

var _ = sync.Once{}
var _ = sync.Mutex{}
var _ = sync.WaitGroup{}`,
  hints: [
    'Service struct needs: `jobs chan int`, `results []int`, `mu sync.Mutex`, `wg sync.WaitGroup`, `once sync.Once`, and `stopped bool`. Workers range over the jobs channel.',
    'Submit: lock the mutex to check `stopped`, unlock, then send to `jobs`. Shutdown: use `sync.Once` to set stopped (under lock), close jobs, then `wg.Wait()`.',
    'Results must be thread-safe — lock the mutex, copy the slice, return the copy. ProcessWithShutdown: create service, submit min(stopAfter, len(items)) jobs, shutdown, return results.',
  ],
}

export default exercise
