import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_27_worker_pool',
  title: 'Worker Pool',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 27,
  description: `A restaurant doesn't hire a new waiter for every customer — it has a fixed team that handles everyone. A **worker pool** applies the same principle to goroutines: spawn a fixed number of workers that pull jobs from a shared channel.

Why is a worker pool better than launching one goroutine per task?
- **Bounded resources** — you control exactly how many goroutines run, preventing memory blowups
- **Natural backpressure** — when all workers are busy, the jobs channel blocks the sender
- **Graceful shutdown** — close the jobs channel and workers exit their \`range\` loop automatically

\`\`\`go
jobs := make(chan Job)
for i := 0; i < numWorkers; i++ {
    go func() {
        for job := range jobs {
            results <- process(job)
        }
    }()
}
\`\`\`

A common extension is **order-preserving** worker pools. Workers run in parallel but you want results in input order. The trick: give each job an index, pre-allocate the results slice, and have workers write directly to \`results[index]\`.

**Your task:** Define \`Job\` and \`Result\` structs, build a \`WorkerPool\` that computes \`Output = Input * Input\`, and a \`MapPool\` that preserves input order using indexed jobs.`,
  code: `package main

import "sync"

// Job represents work to be done.
type Job struct {
	ID    int
	Input int
}

// Result represents the output of a job.
type Result struct {
	JobID  int
	Output int
}

// WorkerPool processes jobs with a fixed number of workers.
// Each worker computes Output = Input * Input.
// Returns all results (order doesn't matter).
func WorkerPool(numWorkers int, jobs []Job) []Result {
	// TODO: Create job and result channels
	// Launch workers, send jobs, collect results
	return nil
}

// MapPool applies fn to each item using numWorkers goroutines.
// IMPORTANT: Returns results in the SAME order as input.
// Hint: use indexed jobs so workers write directly to results[index].
func MapPool(numWorkers int, items []int, fn func(int) int) []int {
	// TODO
	return nil
}

var _ = sync.WaitGroup{}`,
  testCode: `package main

import (
	"sort"
	"sync"
	"testing"
	"time"
)

func TestWorkerPool(t *testing.T) {
	jobs := []Job{
		{ID: 1, Input: 2},
		{ID: 2, Input: 3},
		{ID: 3, Input: 4},
		{ID: 4, Input: 5},
	}
	results := WorkerPool(2, jobs)
	if len(results) != 4 {
		t.Fatalf("got %d results, want 4", len(results))
	}

	sort.Slice(results, func(i, j int) bool {
		return results[i].JobID < results[j].JobID
	})

	expected := []int{4, 9, 16, 25}
	for i, r := range results {
		if r.Output != expected[i] {
			t.Errorf("job %d: got %d, want %d", r.JobID, r.Output, expected[i])
		}
	}
}

func TestWorkerPoolEmpty(t *testing.T) {
	results := WorkerPool(3, []Job{})
	if len(results) != 0 {
		t.Errorf("got %d results, want 0", len(results))
	}
}

func TestWorkerPoolSingleWorker(t *testing.T) {
	jobs := []Job{{ID: 1, Input: 10}}
	results := WorkerPool(1, jobs)
	if len(results) != 1 || results[0].Output != 100 {
		t.Errorf("got %v, want [{1 100}]", results)
	}
}

func TestWorkerPoolManyWorkers(t *testing.T) {
	jobs := []Job{{ID: 1, Input: 7}}
	results := WorkerPool(5, jobs)
	if len(results) != 1 || results[0].Output != 49 {
		t.Errorf("got %v, want [{1 49}]", results)
	}
}

func TestMapPool(t *testing.T) {
	items := []int{1, 2, 3, 4, 5}
	got := MapPool(3, items, func(x int) int { return x * 2 })
	want := []int{2, 4, 6, 8, 10}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestMapPoolPreservesOrder(t *testing.T) {
	items := []int{5, 4, 3, 2, 1}
	got := MapPool(2, items, func(x int) int { return x * 10 })
	want := []int{50, 40, 30, 20, 10}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestMapPoolEmpty(t *testing.T) {
	got := MapPool(3, []int{}, func(x int) int { return x })
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestWorkerPoolDoesNotHang(t *testing.T) {
	jobs := []Job{{ID: 1, Input: 3}, {ID: 2, Input: 4}}
	done := make(chan []Result)
	go func() {
		done <- WorkerPool(2, jobs)
	}()
	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("WorkerPool hung — ensure channels are closed properly")
	}
}

var _ = sort.Ints
var _ = sync.WaitGroup{}`,
  solution: `package main

import "sync"

type Job struct {
	ID    int
	Input int
}

type Result struct {
	JobID  int
	Output int
}

func WorkerPool(numWorkers int, jobs []Job) []Result {
	if len(jobs) == 0 {
		return nil
	}

	jobsCh := make(chan Job, len(jobs))
	resultsCh := make(chan Result, len(jobs))

	var wg sync.WaitGroup
	for i := 0; i < numWorkers; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for job := range jobsCh {
				resultsCh <- Result{
					JobID:  job.ID,
					Output: job.Input * job.Input,
				}
			}
		}()
	}

	for _, job := range jobs {
		jobsCh <- job
	}
	close(jobsCh)

	go func() {
		wg.Wait()
		close(resultsCh)
	}()

	var results []Result
	for r := range resultsCh {
		results = append(results, r)
	}
	return results
}

func MapPool(numWorkers int, items []int, fn func(int) int) []int {
	if len(items) == 0 {
		return nil
	}

	type indexedJob struct {
		index int
		value int
	}

	jobsCh := make(chan indexedJob, len(items))
	results := make([]int, len(items))
	var wg sync.WaitGroup

	for i := 0; i < numWorkers; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for job := range jobsCh {
				results[job.index] = fn(job.value)
			}
		}()
	}

	for i, item := range items {
		jobsCh <- indexedJob{index: i, value: item}
	}
	close(jobsCh)
	wg.Wait()

	return results
}

var _ = sync.WaitGroup{}`,
  hints: [
    'WorkerPool: create buffered job and result channels. Launch workers that `range` over jobs. Send all jobs, close the channel. Use a WaitGroup so a background goroutine can close the results channel when workers finish.',
    'MapPool: define an indexed job struct `{index int, value int}`. Workers write to `results[job.index] = fn(job.value)` — this preserves order without sorting.',
    'Key pattern: send all jobs -> close jobs channel -> workers exit range loop -> WaitGroup done -> close results channel (or just Wait for MapPool).',
  ],
}

export default exercise
