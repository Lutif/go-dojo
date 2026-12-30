import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_26_closure_trap',
  title: 'The Closure Trap',
  category: 'Concurrency',
  subcategory: 'Goroutines',
  difficulty: 'beginner',
  order: 6,
  description: `Pop quiz — what does this print?

\`\`\`go
for _, name := range []string{"Alice", "Bob", "Carol"} {
    go func() {
        fmt.Println(name)
    }()
}
\`\`\`

If you guessed "Carol, Carol, Carol" — you're right (usually). This is the **closure trap**, and it's the number one goroutine bug for Go beginners.

Here's what's happening: the anonymous function closes over the variable \`name\`, not its *value*. All three goroutines share the same \`name\` variable. By the time any goroutine actually executes, the loop has finished and \`name\` is stuck on the last value — "Carol".

The fix is simple. Pass the variable as a parameter to the goroutine function, which creates a copy:

\`\`\`go
go func(n string) {
    fmt.Println(n) // n is a copy, safe!
}(name)
\`\`\`

An alternative is to create a new variable inside the loop:

\`\`\`go
name := name // shadows the loop var with a fresh copy
go func() {
    fmt.Println(name) // captures the new local copy
}()
\`\`\`

Note: Go 1.22+ changed loop variable semantics so each iteration gets its own copy. But understanding this trap is still essential — you'll encounter it in older codebases, and the underlying lesson about closures and references applies everywhere.

**Your task:** Fix three functions that all suffer from the closure trap. Each one launches goroutines in a loop but captures the loop variable incorrectly. Make them capture the correct value.`,
  code: `package main

import (
	"sync"
)

// CollectNames launches one goroutine per name. Each goroutine sends
// its name on a shared buffered channel. Collect all results.
// FIX the closure trap so each goroutine sends the correct name.
// The order of results does not matter.
func CollectNames(names []string) []string {
	// TODO: Fix the closure trap in this function
	ch := make(chan string, len(names))
	var wg sync.WaitGroup

	for _, name := range names {
		wg.Add(1)
		go func() {
			defer wg.Done()
			ch <- name // BUG: captures loop variable by reference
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

// IndexSquares launches a goroutine for each index from 0 to n-1.
// Each goroutine sends its index and index*index on a channel.
// Collect results into a map[int]int.
// FIX the closure trap so each goroutine captures the correct index.
func IndexSquares(n int) map[int]int {
	type pair struct {
		index  int
		square int
	}
	ch := make(chan pair, n)
	var wg sync.WaitGroup

	for i := 0; i < n; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			ch <- pair{i, i * i} // BUG: captures loop variable by reference
		}()
	}

	wg.Wait()
	close(ch)

	result := make(map[int]int)
	for p := range ch {
		result[p.index] = p.square
	}
	return result
}

// SafeAccumulate sums all values concurrently. Each goroutine captures
// one value correctly and sends it on a channel; the values are then summed.
// FIX the closure trap so each goroutine adds the correct value.
func SafeAccumulate(values []int) int {
	ch := make(chan int, len(values))
	var wg sync.WaitGroup

	for _, v := range values {
		wg.Add(1)
		go func() {
			defer wg.Done()
			ch <- v // BUG: captures loop variable by reference
		}()
	}

	wg.Wait()
	close(ch)

	sum := 0
	for v := range ch {
		sum += v
	}
	return sum
}

var _ = sync.WaitGroup{}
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
		t.Fatalf("CollectNames got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %q, want %q", i, got[i], want[i])
		}
	}
}

func TestCollectNamesSingle(t *testing.T) {
	got := CollectNames([]string{"Zara"})
	if len(got) != 1 || got[0] != "Zara" {
		t.Errorf("CollectNames([Zara]) = %v, want [Zara]", got)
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

func TestIndexSquaresOne(t *testing.T) {
	got := IndexSquares(1)
	if len(got) != 1 || got[0] != 0 {
		t.Errorf("IndexSquares(1) = %v, want {0:0}", got)
	}
}

func TestSafeAccumulate(t *testing.T) {
	got := SafeAccumulate([]int{10, 20, 30})
	if got != 60 {
		t.Errorf("SafeAccumulate([10,20,30]) = %d, want 60", got)
	}
}

func TestSafeAccumulateEmpty(t *testing.T) {
	got := SafeAccumulate([]int{})
	if got != 0 {
		t.Errorf("SafeAccumulate([]) = %d, want 0", got)
	}
}

func TestSafeAccumulateSingle(t *testing.T) {
	got := SafeAccumulate([]int{99})
	if got != 99 {
		t.Errorf("SafeAccumulate([99]) = %d, want 99", got)
	}
}

func TestSafeAccumulateLarge(t *testing.T) {
	vals := make([]int, 100)
	want := 0
	for i := range vals {
		vals[i] = i + 1
		want += i + 1
	}
	got := SafeAccumulate(vals)
	if got != want {
		t.Errorf("SafeAccumulate(1..100) = %d, want %d", got, want)
	}
}
`,
  solution: `package main

import (
	"sync"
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
		index  int
		square int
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
		result[p.index] = p.square
	}
	return result
}

func SafeAccumulate(values []int) int {
	ch := make(chan int, len(values))
	var wg sync.WaitGroup

	for _, v := range values {
		wg.Add(1)
		go func(val int) {
			defer wg.Done()
			ch <- val
		}(v)
	}

	wg.Wait()
	close(ch)

	sum := 0
	for v := range ch {
		sum += v
	}
	return sum
}
`,
  hints: [
    'The fix for CollectNames: pass name as a parameter to the goroutine function. Change go func() { ch <- name }() to go func(n string) { ch <- n }(name). The parameter creates a copy of the value at the moment of the call.',
    'For IndexSquares: same pattern — change go func() { ... i ... }() to go func(idx int) { ... idx ... }(i). Each goroutine gets its own copy of the loop index.',
    'For SafeAccumulate: change go func() { ch <- v }() to go func(val int) { ch <- val }(v). The alternative fix is to add v := v inside the loop before the go statement.',
  ],
}

export default exercise
