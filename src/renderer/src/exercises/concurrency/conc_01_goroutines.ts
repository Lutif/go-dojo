import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_01_goroutines',
  title: 'Your First Goroutines',
  category: 'Concurrency',
  subcategory: 'Goroutines & WaitGroup',
  difficulty: 'beginner',
  order: 1,
  description: `Imagine you're a construction foreman who can instantly clone workers. Need ten holes dug? Snap your fingers and ten diggers appear, each working simultaneously. That's what goroutines give you -- lightweight concurrent functions that cost almost nothing to create (~2KB of stack memory each).

You launch a goroutine with the \`go\` keyword. But there's a catch: when \`main\` returns, all goroutines die immediately -- even if they're mid-task. You need a way to say "wait until everyone finishes." Enter \`sync.WaitGroup\`:

\`\`\`go
var wg sync.WaitGroup
for i := 0; i < 5; i++ {
    wg.Add(1)
    go func(id int) {
        defer wg.Done()
        fmt.Println("worker", id)
    }(i)
}
wg.Wait() // blocks until all 5 call Done()
\`\`\`

The pattern is simple: \`Add(1)\` before launching, \`defer Done()\` inside the goroutine, \`Wait()\` to block until the counter hits zero. Always call \`Add\` before \`go\` -- if \`Wait\` runs before \`Add\`, it might return too early.

One powerful trick: when goroutines write to distinct indices of a pre-allocated slice, no synchronization is needed. Each goroutine owns its own slot.

**Your task:** Write three functions that use goroutines and WaitGroup. \`Scatter\` launches n goroutines calling a work function. \`ParallelSquares\` computes squares concurrently with each goroutine writing to its own index. \`SumParts\` splits work across multiple goroutines and combines their results.`,
  code: `package main

import (
	"sync"
)

// Scatter launches n goroutines, each calling work(id) for id 0..n-1.
// It waits for all goroutines to finish before returning.
func Scatter(n int, work func(id int)) {
	// TODO: Use sync.WaitGroup to launch n goroutines
	// Each goroutine calls work(id)
	var _ = sync.WaitGroup{}
}

// ParallelSquares returns a slice where result[i] = nums[i]*nums[i],
// computed concurrently. Each goroutine writes to its own index.
func ParallelSquares(nums []int) []int {
	// TODO: Pre-allocate result slice
	// Launch one goroutine per element
	// Each writes nums[i]*nums[i] to result[i]
	// Wait for all to finish
	return nil
}

// SumParts splits nums into 'workers' roughly-equal chunks,
// sums each chunk in a goroutine, then combines partial sums.
func SumParts(nums []int, workers int) int {
	// TODO: Handle edge cases (empty, workers > len)
	// Split nums into chunks
	// Launch goroutines to sum each chunk
	// Combine partial sums
	return 0
}
`,
  testCode: `package main

import (
	"sync/atomic"
	"testing"
)

func TestScatter(t *testing.T) {
	var count int64
	Scatter(10, func(id int) {
		atomic.AddInt64(&count, 1)
	})
	if count != 10 {
		t.Errorf("Scatter(10): got count %d, want 10", count)
	}
}

func TestScatterIndices(t *testing.T) {
	seen := make([]bool, 5)
	Scatter(5, func(id int) {
		if id >= 0 && id < 5 {
			seen[id] = true
		}
	})
	for i, s := range seen {
		if !s {
			t.Errorf("Scatter(5): id %d was never called", i)
		}
	}
}

func TestScatterZero(t *testing.T) {
	var count int64
	Scatter(0, func(id int) {
		atomic.AddInt64(&count, 1)
	})
	if count != 0 {
		t.Errorf("Scatter(0): got count %d, want 0", count)
	}
}

func TestParallelSquares(t *testing.T) {
	got := ParallelSquares([]int{1, 2, 3, 4, 5})
	want := []int{1, 4, 9, 16, 25}
	if len(got) != len(want) {
		t.Fatalf("ParallelSquares([1..5]) = %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestParallelSquaresEmpty(t *testing.T) {
	got := ParallelSquares([]int{})
	if len(got) != 0 {
		t.Errorf("ParallelSquares([]) = %v, want empty", got)
	}
}

func TestSumParts(t *testing.T) {
	nums := make([]int, 10)
	for i := range nums {
		nums[i] = i + 1
	}
	got := SumParts(nums, 3)
	if got != 55 {
		t.Errorf("SumParts([1..10], 3) = %d, want 55", got)
	}
}

func TestSumPartsOneWorker(t *testing.T) {
	nums := make([]int, 10)
	for i := range nums {
		nums[i] = i + 1
	}
	got := SumParts(nums, 1)
	if got != 55 {
		t.Errorf("SumParts([1..10], 1) = %d, want 55", got)
	}
}

func TestSumPartsEmpty(t *testing.T) {
	got := SumParts([]int{}, 3)
	if got != 0 {
		t.Errorf("SumParts([], 3) = %d, want 0", got)
	}
}
`,
  solution: `package main

import (
	"sync"
)

func Scatter(n int, work func(id int)) {
	var wg sync.WaitGroup
	for i := 0; i < n; i++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			work(id)
		}(i)
	}
	wg.Wait()
}

func ParallelSquares(nums []int) []int {
	result := make([]int, len(nums))
	var wg sync.WaitGroup
	for i, n := range nums {
		wg.Add(1)
		go func(idx, val int) {
			defer wg.Done()
			result[idx] = val * val
		}(i, n)
	}
	wg.Wait()
	return result
}

func SumParts(nums []int, workers int) int {
	if len(nums) == 0 {
		return 0
	}
	if workers > len(nums) {
		workers = len(nums)
	}

	partials := make([]int, workers)
	chunkSize := len(nums) / workers
	remainder := len(nums) % workers

	var wg sync.WaitGroup
	start := 0
	for w := 0; w < workers; w++ {
		end := start + chunkSize
		if w < remainder {
			end++
		}
		wg.Add(1)
		go func(idx, s, e int) {
			defer wg.Done()
			sum := 0
			for _, v := range nums[s:e] {
				sum += v
			}
			partials[idx] = sum
		}(w, start, end)
		start = end
	}
	wg.Wait()

	total := 0
	for _, p := range partials {
		total += p
	}
	return total
}
`,
  hints: [
    'Scatter: create a sync.WaitGroup, call wg.Add(1) before each goroutine, use defer wg.Done() inside, and wg.Wait() at the end. Pass the loop variable as a parameter: go func(id int) { ... }(i).',
    'ParallelSquares: pre-allocate result := make([]int, len(nums)), then each goroutine writes result[idx] = val*val. Since each goroutine writes to a distinct index, no mutex is needed.',
    'SumParts: divide len(nums) by workers to get chunk sizes. Use nums[start:end] slicing for each chunk. Handle the remainder by giving the first few workers one extra element.',
  ],
}

export default exercise
