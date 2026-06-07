import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_19_fan_out',
  title: 'Fan Out',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 24,
  description: `Imagine a mail sorting facility: one conveyor belt brings in all the mail, but it splits into 5 lanes where sorters work in parallel. **Fan-out** takes a single input stream and distributes it across multiple workers. Each worker processes independently.

The simplest fan-out? Multiple goroutines reading from the SAME channel. Go's channel semantics guarantee each value goes to exactly one reader — no duplicates, no coordination needed on your part.

\`\`\`go
out := make(chan int)
for i := 0; i < numWorkers; i++ {
    go func() {
        for v := range in {
            out <- fn(v)
        }
    }()
}
\`\`\`

Fan-out shines when:
- Processing is CPU-bound and benefits from parallelism
- Tasks are independent (no ordering requirement between items)
- You want to increase throughput by throwing more goroutines at the problem

You'll also build a \`DistributeWork\` helper that splits items into roughly-equal batches — useful when you want each worker to own a chunk rather than pulling one-at-a-time.

**Your task:** Implement fan-out for parallel processing, collect results, and batch-distribute work across workers.`,
  code: `package main

import (
	"sort"
	"sync"
)

// FanOut distributes values from in to numWorkers goroutines.
// Each worker applies fn to values it receives and sends results
// on a shared output channel. Close output when ALL workers are done.
func FanOut(in <-chan int, numWorkers int, fn func(int) int) <-chan int {
	// TODO: Launch numWorkers goroutines all reading from 'in'
	// Each applies fn and sends to shared output
	// Use WaitGroup to close output when all workers finish
	return nil
}

// FanOutCollect is like FanOut but collects all results into a sorted slice.
func FanOutCollect(in <-chan int, numWorkers int, fn func(int) int) []int {
	// TODO: Use FanOut, collect all results, sort them
	return nil
}

// DistributeWork splits items into numWorkers roughly-equal batches.
// E.g., 10 items across 3 workers = batches of [4, 3, 3].
// More workers than items = some empty batches are omitted.
func DistributeWork(items []int, numWorkers int) [][]int {
	// TODO
	return nil
}

var _ = sync.WaitGroup{}
var _ = sort.Ints`,
  testCode: `package main

import (
	"sort"
	"testing"
)

func TestFanOut(t *testing.T) {
	in := make(chan int, 5)
	for i := 1; i <= 5; i++ {
		in <- i
	}
	close(in)

	out := FanOut(in, 3, func(x int) int { return x * x })
	sum := 0
	count := 0
	for v := range out {
		sum += v
		count++
	}
	if count != 5 {
		t.Errorf("got %d values, want 5", count)
	}
	// 1+4+9+16+25 = 55
	if sum != 55 {
		t.Errorf("sum = %d, want 55", sum)
	}
}

func TestFanOutEmpty(t *testing.T) {
	in := make(chan int)
	close(in)
	out := FanOut(in, 3, func(x int) int { return x })
	var got []int
	for v := range out {
		got = append(got, v)
	}
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestFanOutCollect(t *testing.T) {
	in := make(chan int, 6)
	for i := 1; i <= 6; i++ {
		in <- i
	}
	close(in)

	got := FanOutCollect(in, 3, func(x int) int { return x * x })
	want := []int{1, 4, 9, 16, 25, 36}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestDistributeWork(t *testing.T) {
	items := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
	batches := DistributeWork(items, 3)
	if len(batches) != 3 {
		t.Fatalf("got %d batches, want 3", len(batches))
	}
	// Should distribute 10 items as [4, 3, 3]
	total := 0
	for _, b := range batches {
		total += len(b)
	}
	if total != 10 {
		t.Errorf("total items = %d, want 10", total)
	}
	// Largest batch should be at most 1 bigger than smallest
	sizes := make([]int, len(batches))
	for i, b := range batches {
		sizes[i] = len(b)
	}
	sort.Ints(sizes)
	if sizes[len(sizes)-1]-sizes[0] > 1 {
		t.Errorf("batch sizes too uneven: %v", sizes)
	}
}

func TestDistributeWorkEmpty(t *testing.T) {
	batches := DistributeWork([]int{}, 3)
	total := 0
	for _, b := range batches {
		total += len(b)
	}
	if total != 0 {
		t.Errorf("expected 0 total items, got %d", total)
	}
}

func TestDistributeWorkOneWorker(t *testing.T) {
	items := []int{1, 2, 3}
	batches := DistributeWork(items, 1)
	if len(batches) != 1 {
		t.Fatalf("got %d batches, want 1", len(batches))
	}
	if len(batches[0]) != 3 {
		t.Errorf("single batch has %d items, want 3", len(batches[0]))
	}
}

func TestDistributeWorkMoreWorkersThanItems(t *testing.T) {
	items := []int{1, 2}
	batches := DistributeWork(items, 5)
	total := 0
	for _, b := range batches {
		total += len(b)
	}
	if total != 2 {
		t.Errorf("total items = %d, want 2", total)
	}
}`,
  solution: `package main

import (
	"sort"
	"sync"
)

func FanOut(in <-chan int, numWorkers int, fn func(int) int) <-chan int {
	out := make(chan int)
	var wg sync.WaitGroup

	for i := 0; i < numWorkers; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for v := range in {
				out <- fn(v)
			}
		}()
	}

	go func() {
		wg.Wait()
		close(out)
	}()

	return out
}

func FanOutCollect(in <-chan int, numWorkers int, fn func(int) int) []int {
	out := FanOut(in, numWorkers, fn)
	var results []int
	for v := range out {
		results = append(results, v)
	}
	sort.Ints(results)
	return results
}

func DistributeWork(items []int, numWorkers int) [][]int {
	if len(items) == 0 {
		return make([][]int, numWorkers)
	}

	n := len(items)
	if numWorkers > n {
		numWorkers = n
	}

	batches := make([][]int, numWorkers)
	base := n / numWorkers
	remainder := n % numWorkers

	idx := 0
	for i := 0; i < numWorkers; i++ {
		size := base
		if i < remainder {
			size++
		}
		batches[i] = items[idx : idx+size]
		idx += size
	}

	return batches
}`,
  hints: [
    'FanOut: all numWorkers goroutines read from the same input channel. Go distributes values automatically — one value per reader.',
    'Use a WaitGroup to track workers. When all finish, close the output channel in a separate goroutine.',
    'DistributeWork: divide len(items) by numWorkers. The first (len % numWorkers) batches get one extra item.',
  ],
}

export default exercise
