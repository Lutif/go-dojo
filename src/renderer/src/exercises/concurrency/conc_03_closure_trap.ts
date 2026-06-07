import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_03_closure_trap',
  title: 'The Closure Trap',
  category: 'Concurrency',
  subcategory: 'Goroutines & WaitGroup',
  difficulty: 'beginner',
  order: 3,
  description: `You've got three friends -- Alice, Bob, and Carol -- and you want to announce each name in a goroutine. You write this:

\`\`\`go
names := []string{"Alice", "Bob", "Carol"}
for _, name := range names {
    go func() {
        fmt.Println(name)
    }()
}
\`\`\`

You expect "Alice", "Bob", "Carol" (in some order). What you get? "Carol", "Carol", "Carol." Every goroutine printed the same name!

This is the **closure trap** -- the #1 goroutine bug in Go. The anonymous function captures the \`name\` variable by reference, not by value. By the time the goroutines actually execute, the loop has finished and \`name\` holds its final value: "Carol".

Two fixes work:

\`\`\`go
// Fix 1: Pass as parameter (creates a copy)
go func(n string) {
    fmt.Println(n)
}(name)

// Fix 2: Create a loop-local copy
n := name
go func() {
    fmt.Println(n)
}()
\`\`\`

Note: Go 1.22 changed loop variable semantics so each iteration gets its own copy, reducing this bug. But understanding the trap is still essential -- you'll encounter it in older codebases, and the concept applies to closures everywhere.

**Your task:** The starter code contains three functions with the closure trap bug. Each goroutine captures a loop variable by reference instead of by value. Find each bug (marked with \`// BUG\`) and fix it by passing the variable as a parameter to the goroutine function.`,
  code: `package main

import (
	"sync"
	"sync/atomic"
)

// CollectNames launches a goroutine for each name that sends
// it on a buffered channel. Returns all collected names.
func CollectNames(names []string) []string {
	ch := make(chan string, len(names))
	var wg sync.WaitGroup
	for _, name := range names {
		wg.Add(1)
		// BUG: captures loop variable 'name' by reference
		go func() {
			defer wg.Done()
			ch <- name
		}()
	}
	wg.Wait()
	close(ch)

	var result []string
	for n := range ch {
		result = append(result, n)
	}
	return result
}

// IndexSquares sends {index, index*index} pairs from goroutines.
// Returns a map of index -> square.
func IndexSquares(n int) map[int]int {
	type pair struct {
		idx, val int
	}
	ch := make(chan pair, n)
	var wg sync.WaitGroup
	for i := 0; i < n; i++ {
		wg.Add(1)
		// BUG: captures loop variable 'i' by reference
		go func() {
			defer wg.Done()
			ch <- pair{i, i * i}
		}()
	}
	wg.Wait()
	close(ch)

	result := make(map[int]int)
	for p := range ch {
		result[p.idx] = p.val
	}
	return result
}

// SafeAccumulate sums values using atomic operations from goroutines.
func SafeAccumulate(values []int) int {
	var total int64
	var wg sync.WaitGroup
	for _, v := range values {
		wg.Add(1)
		// BUG: captures loop variable 'v' by reference
		go func() {
			defer wg.Done()
			atomic.AddInt64(&total, int64(v))
		}()
	}
	wg.Wait()
	return int(total)
}
`,
  testCode: `package main

import (
	"sort"
	"testing"
)

func TestCollectNames(t *testing.T) {
	got := CollectNames([]string{"Alice", "Bob", "Carol"})
	sort.Strings(got)
	want := []string{"Alice", "Bob", "Carol"}
	if len(got) != len(want) {
		t.Fatalf("CollectNames = %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %q, want %q", i, got[i], want[i])
		}
	}
}

func TestCollectNamesSingle(t *testing.T) {
	got := CollectNames([]string{"Only"})
	if len(got) != 1 || got[0] != "Only" {
		t.Errorf("CollectNames([Only]) = %v, want [Only]", got)
	}
}

func TestCollectNamesEmpty(t *testing.T) {
	got := CollectNames([]string{})
	if len(got) != 0 {
		t.Errorf("CollectNames([]) = %v, want empty", got)
	}
}

func TestIndexSquares(t *testing.T) {
	got := IndexSquares(5)
	want := map[int]int{0: 0, 1: 1, 2: 4, 3: 9, 4: 16}
	if len(got) != len(want) {
		t.Fatalf("IndexSquares(5) = %v, want %v", got, want)
	}
	for k, v := range want {
		if got[k] != v {
			t.Errorf("IndexSquares(5)[%d] = %d, want %d", k, got[k], v)
		}
	}
}

func TestIndexSquaresZero(t *testing.T) {
	got := IndexSquares(0)
	if len(got) != 0 {
		t.Errorf("IndexSquares(0) = %v, want empty map", got)
	}
}

func TestSafeAccumulate(t *testing.T) {
	got := SafeAccumulate([]int{10, 20, 30})
	if got != 60 {
		t.Errorf("SafeAccumulate([10,20,30]) = %d, want 60", got)
	}
}

func TestSafeAccumulateLarge(t *testing.T) {
	vals := make([]int, 100)
	for i := range vals {
		vals[i] = i + 1
	}
	got := SafeAccumulate(vals)
	if got != 5050 {
		t.Errorf("SafeAccumulate([1..100]) = %d, want 5050", got)
	}
}

func TestSafeAccumulateEmpty(t *testing.T) {
	got := SafeAccumulate([]int{})
	if got != 0 {
		t.Errorf("SafeAccumulate([]) = %d, want 0", got)
	}
}
`,
  solution: `package main

import (
	"sync"
	"sync/atomic"
)

func CollectNames(names []string) []string {
	ch := make(chan string, len(names))
	var wg sync.WaitGroup
	for _, name := range names {
		wg.Add(1)
		go func(n string) {
			defer wg.Done()
			ch <- n
		}(name)
	}
	wg.Wait()
	close(ch)

	var result []string
	for n := range ch {
		result = append(result, n)
	}
	return result
}

func IndexSquares(n int) map[int]int {
	type pair struct {
		idx, val int
	}
	ch := make(chan pair, n)
	var wg sync.WaitGroup
	for i := 0; i < n; i++ {
		wg.Add(1)
		go func(idx int) {
			defer wg.Done()
			ch <- pair{idx, idx * idx}
		}(i)
	}
	wg.Wait()
	close(ch)

	result := make(map[int]int)
	for p := range ch {
		result[p.idx] = p.val
	}
	return result
}

func SafeAccumulate(values []int) int {
	var total int64
	var wg sync.WaitGroup
	for _, v := range values {
		wg.Add(1)
		go func(val int) {
			defer wg.Done()
			atomic.AddInt64(&total, int64(val))
		}(v)
	}
	wg.Wait()
	return int(total)
}
`,
  hints: [
    'CollectNames: the goroutine uses `name` from the range loop, but all goroutines share the same variable. Fix by passing it as a parameter: go func(n string) { ch <- n }(name).',
    'IndexSquares: same bug with `i`. The goroutine captures `i` by reference, so all see the final value. Pass `i` as a parameter to the anonymous function.',
    'SafeAccumulate: the goroutine captures `v` by reference. By the time it runs, `v` may have changed. Fix: go func(val int) { atomic.AddInt64(&total, int64(val)) }(v).',
  ],
}

export default exercise
