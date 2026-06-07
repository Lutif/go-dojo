import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_02_waitgroup',
  title: 'WaitGroup Patterns',
  category: 'Concurrency',
  subcategory: 'Goroutines & WaitGroup',
  difficulty: 'beginner',
  order: 2,
  description: `Think of \`sync.WaitGroup\` as a bouncer counting people entering and leaving a nightclub. Every time someone goes in (\`Add(1)\`), the count goes up. Every time someone leaves (\`Done()\`), it goes down. And you can stand at the door waiting until the place is empty (\`Wait()\`).

This simple counting mechanism unlocks three powerful concurrent patterns:

**Parallel Map** -- apply a function to every element of a collection concurrently, preserving order. Since each goroutine writes to its own index in the result slice, no locks are needed:

\`\`\`go
var wg sync.WaitGroup
result := make([]int, len(items))
for i, item := range items {
    wg.Add(1)
    go func(idx, val int) {
        defer wg.Done()
        result[idx] = transform(val)
    }(i, item)
}
wg.Wait()
\`\`\`

**ForEach** -- fire-and-forget concurrent execution. You don't need results, just confirmation that all work finished. Think logging, notifications, or cleanup tasks.

**Batched Processing** -- sometimes you want concurrency within bounds. Process items in sequential batches, but within each batch, everything runs concurrently. This limits how many goroutines are alive at once.

**Your task:** Implement three functions: \`ParallelMap\` applies a transformation concurrently while preserving order, \`ForEach\` runs a function on every item concurrently, and \`ProcessBatches\` processes items in concurrent batches of a given size.`,
  code: `package main

import (
	"sync"
)

// ParallelMap applies fn to each item concurrently, returning results
// in the same order as the input.
func ParallelMap(items []int, fn func(int) int) []int {
	// TODO: Pre-allocate result slice
	// Launch one goroutine per item
	// Each writes fn(item) to its index
	// Wait for all to finish
	var _ = sync.WaitGroup{}
	return nil
}

// ForEach runs fn on each item concurrently and waits for all to complete.
func ForEach(items []string, fn func(string)) {
	// TODO: Launch goroutines with WaitGroup
	var _ = sync.WaitGroup{}
}

// ProcessBatches processes items in sequential batches.
// Within each batch, all items are processed concurrently using fn.
// Results are returned in the original order.
func ProcessBatches(items []int, batchSize int, fn func(int) int) []int {
	// TODO: Loop through items in chunks of batchSize
	// For each batch, process all items concurrently
	// Collect results in order
	var _ = sync.WaitGroup{}
	return nil
}
`,
  testCode: `package main

import (
	"sync"
	"testing"
)

func TestParallelMap(t *testing.T) {
	got := ParallelMap([]int{1, 2, 3}, func(x int) int { return x * 2 })
	want := []int{2, 4, 6}
	if len(got) != len(want) {
		t.Fatalf("ParallelMap = %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestParallelMapLarge(t *testing.T) {
	items := make([]int, 100)
	for i := range items {
		items[i] = i
	}
	got := ParallelMap(items, func(x int) int { return x * x })
	if len(got) != 100 {
		t.Fatalf("ParallelMap(100 items) returned %d items", len(got))
	}
	for i := range got {
		if got[i] != i*i {
			t.Errorf("got[%d] = %d, want %d", i, got[i], i*i)
		}
	}
}

func TestParallelMapEmpty(t *testing.T) {
	got := ParallelMap([]int{}, func(x int) int { return x })
	if len(got) != 0 {
		t.Errorf("ParallelMap([]) = %v, want empty", got)
	}
}

func TestForEach(t *testing.T) {
	items := []string{"a", "b", "c", "d"}
	var mu sync.Mutex
	collected := make(map[string]bool)
	ForEach(items, func(s string) {
		mu.Lock()
		collected[s] = true
		mu.Unlock()
	})
	for _, item := range items {
		if !collected[item] {
			t.Errorf("ForEach: item %q was not processed", item)
		}
	}
}

func TestForEachEmpty(t *testing.T) {
	called := false
	ForEach([]string{}, func(s string) {
		called = true
	})
	if called {
		t.Error("ForEach([]): fn should not be called")
	}
}

func TestProcessBatches(t *testing.T) {
	items := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
	got := ProcessBatches(items, 3, func(x int) int { return x * 2 })
	want := []int{2, 4, 6, 8, 10, 12, 14, 16, 18, 20}
	if len(got) != len(want) {
		t.Fatalf("ProcessBatches = %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestProcessBatchesSingleItem(t *testing.T) {
	got := ProcessBatches([]int{42}, 5, func(x int) int { return x + 1 })
	if len(got) != 1 || got[0] != 43 {
		t.Errorf("ProcessBatches([42]) = %v, want [43]", got)
	}
}

func TestProcessBatchesEmpty(t *testing.T) {
	got := ProcessBatches([]int{}, 3, func(x int) int { return x })
	if len(got) != 0 {
		t.Errorf("ProcessBatches([]) = %v, want empty", got)
	}
}
`,
  solution: `package main

import (
	"sync"
)

func ParallelMap(items []int, fn func(int) int) []int {
	result := make([]int, len(items))
	var wg sync.WaitGroup
	for i, item := range items {
		wg.Add(1)
		go func(idx, val int) {
			defer wg.Done()
			result[idx] = fn(val)
		}(i, item)
	}
	wg.Wait()
	return result
}

func ForEach(items []string, fn func(string)) {
	var wg sync.WaitGroup
	for _, item := range items {
		wg.Add(1)
		go func(s string) {
			defer wg.Done()
			fn(s)
		}(item)
	}
	wg.Wait()
}

func ProcessBatches(items []int, batchSize int, fn func(int) int) []int {
	result := make([]int, len(items))
	for start := 0; start < len(items); start += batchSize {
		end := start + batchSize
		if end > len(items) {
			end = len(items)
		}
		var wg sync.WaitGroup
		for i := start; i < end; i++ {
			wg.Add(1)
			go func(idx int) {
				defer wg.Done()
				result[idx] = fn(items[idx])
			}(i)
		}
		wg.Wait()
	}
	return result
}
`,
  hints: [
    'ParallelMap: allocate result := make([]int, len(items)), then for each item launch a goroutine that writes fn(val) to result[idx]. Use wg.Add(1) before go, defer wg.Done() inside, wg.Wait() after the loop.',
    'ForEach: same WaitGroup pattern, but you don\'t need a result slice. Just launch goroutines that call fn(item). Remember to pass the loop variable as a parameter to avoid the closure trap.',
    'ProcessBatches: use an outer for loop stepping by batchSize. For each batch, create a new WaitGroup (or reuse one), launch goroutines for items[start:end], then Wait before moving to the next batch.',
  ],
}

export default exercise
