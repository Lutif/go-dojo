import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_25_fan_out',
  title: 'Fan-Out',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 25,
  description: `Imagine a single conveyor belt carrying packages, with three workers standing alongside it. Each worker grabs the next package that comes by — no package is processed twice, and all three work in parallel. That's fan-out.

**Fan-out** distributes work from one channel to multiple goroutines. Multiple goroutines reading from the same channel is safe in Go — the runtime ensures each value is delivered to exactly one reader. This gives you free load balancing: faster workers naturally take more work.

\`\`\`go
// Fan out to n workers
for i := 0; i < n; i++ {
    go func() {
        for job := range jobs {
            results <- process(job)
        }
    }()
}
\`\`\`

Fan-out is useful when:
- Processing is CPU-bound or I/O-bound (parallelism helps)
- You want bounded parallelism (exactly n goroutines)
- Work items are independent (no ordering requirement)

The main challenge is collecting results. Each worker can have its own output channel, or they can share one (with proper synchronization).

**Your task:** Implement \`FanOut\` that distributes work to n workers each with their own output channel, and \`FanOutCollect\` that fans out and then gathers all results into a single sorted slice.`,
  code: `package main

import (
	"sort"
	"sync"
)

// FanOut creates n worker goroutines, each reading from in, applying fn,
// and sending results to its own output channel.
// Returns a slice of n output channels.
// Each worker closes its output channel when in closes.
func FanOut(in <-chan int, n int, fn func(int) int) []<-chan int {
	// TODO: Create n output channels, launch n goroutines
	return nil
}

// FanOutCollect fans out work to n workers, then collects ALL results
// from all output channels into a single sorted slice.
func FanOutCollect(in <-chan int, n int, fn func(int) int) []int {
	// TODO: Use FanOut, then collect from all channels, sort, return
	return nil
}

var _ = sort.Ints
var _ = sync.WaitGroup{}`,
  testCode: `package main

import (
	"sort"
	"sync"
	"testing"
	"time"
)

func sendValues(values ...int) <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		for _, v := range values {
			ch <- v
		}
	}()
	return ch
}

func TestFanOut(t *testing.T) {
	in := sendValues(1, 2, 3, 4, 5)
	outputs := FanOut(in, 3, func(x int) int { return x * 10 })

	if len(outputs) != 3 {
		t.Fatalf("got %d output channels, want 3", len(outputs))
	}

	var mu sync.Mutex
	var all []int
	var wg sync.WaitGroup
	for _, ch := range outputs {
		wg.Add(1)
		go func(c <-chan int) {
			defer wg.Done()
			for v := range c {
				mu.Lock()
				all = append(all, v)
				mu.Unlock()
			}
		}(ch)
	}
	wg.Wait()

	sort.Ints(all)
	want := []int{10, 20, 30, 40, 50}
	if len(all) != len(want) {
		t.Fatalf("got %d results, want %d", len(all), len(want))
	}
	for i := range want {
		if all[i] != want[i] {
			t.Errorf("all[%d] = %d, want %d", i, all[i], want[i])
		}
	}
}

func TestFanOutCollect(t *testing.T) {
	in := sendValues(1, 2, 3, 4, 5)
	got := FanOutCollect(in, 2, func(x int) int { return x * x })
	want := []int{1, 4, 9, 16, 25}

	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestFanOutCollectEmpty(t *testing.T) {
	in := sendValues()
	got := FanOutCollect(in, 3, func(x int) int { return x })
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestFanOutSingleWorker(t *testing.T) {
	in := sendValues(10, 20, 30)
	got := FanOutCollect(in, 1, func(x int) int { return x + 1 })
	want := []int{11, 21, 31}

	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestFanOutMoreWorkersThanJobs(t *testing.T) {
	in := sendValues(7, 8)
	got := FanOutCollect(in, 5, func(x int) int { return x * 2 })
	want := []int{14, 16}

	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestFanOutDoesNotHang(t *testing.T) {
	in := sendValues(1, 2, 3)
	done := make(chan []int)
	go func() {
		done <- FanOutCollect(in, 2, func(x int) int { return x })
	}()
	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("FanOutCollect hung — make sure all channels are closed properly")
	}
}

var _ = sort.Ints
var _ = sync.WaitGroup{}`,
  solution: `package main

import (
	"sort"
	"sync"
)

func FanOut(in <-chan int, n int, fn func(int) int) []<-chan int {
	outputs := make([]<-chan int, n)
	for i := 0; i < n; i++ {
		ch := make(chan int)
		outputs[i] = ch
		go func() {
			defer close(ch)
			for val := range in {
				ch <- fn(val)
			}
		}()
	}
	return outputs
}

func FanOutCollect(in <-chan int, n int, fn func(int) int) []int {
	outputs := FanOut(in, n, fn)

	var mu sync.Mutex
	var results []int
	var wg sync.WaitGroup

	for _, ch := range outputs {
		wg.Add(1)
		go func(c <-chan int) {
			defer wg.Done()
			for v := range c {
				mu.Lock()
				results = append(results, v)
				mu.Unlock()
			}
		}(ch)
	}

	wg.Wait()
	sort.Ints(results)
	return results
}

var _ = sort.Ints
var _ = sync.WaitGroup{}`,
  hints: [
    'FanOut: create n output channels in a loop. Each goroutine does `for val := range in` (multiple readers on one channel is safe), applies fn, and sends to its own output channel. Defer close on each.',
    'FanOutCollect: call FanOut to get the output channels, then launch one goroutine per channel to collect values into a shared slice (protected by a mutex). Use WaitGroup to know when all collectors are done.',
    'Remember to sort the final results — since workers run concurrently, values arrive in nondeterministic order.',
  ],
}

export default exercise
