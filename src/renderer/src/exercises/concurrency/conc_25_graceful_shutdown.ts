import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_25_graceful_shutdown',
  title: 'Graceful Shutdown',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 30,
  description: `When you restart a web server, you don't just \`kill -9\` it — that would drop in-flight requests mid-response. Users see broken pages, database transactions hang open, and data gets corrupted. Graceful shutdown means:

1. **Stop accepting new work** — close the front door
2. **Finish in-progress work** — let current requests complete
3. **Clean up resources** — close connections, flush buffers
4. **Exit cleanly** — everything is tidy

This is the **capstone pattern** of Go concurrency. It combines everything you've learned: channels for signaling, mutexes for state protection, WaitGroups for tracking in-progress work, and atomic flags for shutdown state.

The core idea: a \`shutdownCh\` (or context cancellation) signals "stop accepting," while a WaitGroup tracks in-flight work. \`Shutdown()\` closes the signal, then calls \`wg.Wait()\` — it blocks until every in-progress job finishes, guaranteeing no work is lost.

\`\`\`go
func (s *Service) Shutdown() {
    close(s.quit)      // signal: stop accepting
    s.wg.Wait()        // wait for in-flight work
    close(s.results)   // clean up
}
\`\`\`

**Your task:** Build a \`Service\` that accepts jobs via \`Submit()\`, processes them in a worker pool, supports graceful shutdown, and never loses an accepted job.`,
  code: `package main

import "sync"

// Service processes jobs using a pool of workers.
// Supports graceful shutdown: stop accepting new jobs,
// finish in-progress work, then clean up.
type Service struct {
	// TODO: jobs channel, results slice, quit channel,
	// WaitGroup for workers, mutex for results, shutdown flag
}

// NewService creates a service with the given number of workers.
// Workers read from the jobs channel and process each job (job * 2).
func NewService(workers int) *Service {
	// TODO: create channels, launch workers, return service
	return nil
}

// Submit sends a job to the service. Returns false if the
// service is shutting down (no longer accepting work).
func (s *Service) Submit(job int) bool {
	// TODO: check shutdown state, send job if still running
	return false
}

// Shutdown stops accepting new jobs, waits for all in-progress
// work to finish, then cleans up resources.
func (s *Service) Shutdown() {
	// TODO: signal shutdown, close jobs channel,
	// wait for workers, protect against double-shutdown
}

// Results returns all completed results.
func (s *Service) Results() []int {
	// TODO: return copy of results slice (thread-safe)
	return nil
}

// ProcessWithShutdown creates a service, submits items, shuts down
// after submitting stopAfter items, and returns whatever was processed.
func ProcessWithShutdown(items []int, workers int, stopAfter int) []int {
	// TODO
	return nil
}

var _ = sync.Mutex{}`,
  testCode: `package main

import (
	"sort"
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
		t.Fatalf("got %d results, want 5: %v", len(results), results)
	}

	sort.Ints(results)
	want := []int{2, 4, 6, 8, 10}
	for i, v := range want {
		if results[i] != v {
			t.Errorf("results[%d] = %d, want %d", i, results[i], v)
		}
	}
}

func TestServiceRejectsAfterShutdown(t *testing.T) {
	svc := NewService(1)
	svc.Submit(1)
	svc.Shutdown()

	if svc.Submit(99) {
		t.Error("Submit should return false after shutdown")
	}
}

func TestServiceDoubleShutdown(t *testing.T) {
	svc := NewService(1)
	svc.Submit(1)
	svc.Shutdown()

	// Second shutdown should not panic
	done := make(chan bool, 1)
	go func() {
		defer func() {
			if r := recover(); r != nil {
				done <- false
				return
			}
			done <- true
		}()
		svc.Shutdown()
	}()

	select {
	case ok := <-done:
		if !ok {
			t.Error("double shutdown panicked")
		}
	case <-time.After(time.Second):
		t.Error("double shutdown hung")
	}
}

func TestServiceEmpty(t *testing.T) {
	svc := NewService(2)
	svc.Shutdown()
	results := svc.Results()
	if len(results) != 0 {
		t.Errorf("got %v, want empty", results)
	}
}

func TestProcessWithShutdown(t *testing.T) {
	items := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
	results := ProcessWithShutdown(items, 2, 5)

	// Should have at least the first 5 items processed (5*2=10, 4*2=8, etc.)
	// but exact count depends on timing
	if len(results) < 1 {
		t.Error("expected at least some results")
	}
	if len(results) > 10 {
		t.Errorf("got %d results, expected at most 10", len(results))
	}

	// All results should be even (job * 2)
	for _, r := range results {
		if r%2 != 0 {
			t.Errorf("result %d is not even (expected job*2)", r)
		}
	}
}

func TestProcessWithShutdownAll(t *testing.T) {
	items := []int{1, 2, 3}
	results := ProcessWithShutdown(items, 2, 10) // stopAfter > len(items)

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
}`,
  solution: `package main

import "sync"

type Service struct {
	jobs     chan int
	results  []int
	quit     chan struct{}
	wg       sync.WaitGroup
	mu       sync.Mutex
	shutdown bool
	once     sync.Once
}

func NewService(workers int) *Service {
	s := &Service{
		jobs: make(chan int, 100),
		quit: make(chan struct{}),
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
	if s.shutdown {
		s.mu.Unlock()
		return false
	}
	s.mu.Unlock()

	select {
	case s.jobs <- job:
		return true
	case <-s.quit:
		return false
	}
}

func (s *Service) Shutdown() {
	s.once.Do(func() {
		s.mu.Lock()
		s.shutdown = true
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

	for i, item := range items {
		if i >= stopAfter {
			break
		}
		svc.Submit(item)
	}

	svc.Shutdown()
	return svc.Results()
}`,
  hints: [
    'Service needs: a jobs channel (buffered), a results slice protected by mutex, a quit channel, a WaitGroup for workers, and a shutdown flag. Workers range over the jobs channel — when it closes, they exit.',
    'Submit: check the shutdown flag under mutex. If not shutting down, send the job on the channel. Shutdown: set the flag, close the jobs channel (workers will drain remaining jobs and exit), then wg.Wait().',
    'Use sync.Once for Shutdown to make it safe to call multiple times. Results() should return a copy of the slice (not the original) for thread safety.',
  ],
}

export default exercise
