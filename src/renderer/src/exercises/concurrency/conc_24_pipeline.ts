import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_24_pipeline',
  title: 'Pipeline',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 24,
  description: `Picture a car factory assembly line. Station 1 welds the frame, station 2 paints it, station 3 installs the engine. Each station works independently — station 2 paints car #1 while station 1 welds car #2. That's a pipeline.

A **pipeline** is a series of stages connected by channels. Each stage is a goroutine that receives values from an input channel, processes them, and sends results to an output channel. The power comes from concurrency: all stages run simultaneously, so you get throughput proportional to the number of stages.

\`\`\`go
// Stage: double every number
func double(in <-chan int) <-chan int {
    out := make(chan int)
    go func() {
        defer close(out)
        for v := range in {
            out <- v * 2
        }
    }()
    return out
}
\`\`\`

Pipelines follow a simple contract: each stage **closes its output channel when its input channel closes**. This propagates the "done" signal through the entire pipeline — no explicit shutdown coordination needed.

The classic pipeline stages are \`Source\` (produces values), \`Map\` (transforms), \`Filter\` (selects), and \`Reduce\` (aggregates). You can compose them freely, like Unix pipes.

**Your task:** Build reusable pipeline stages — \`Source\`, \`Map\`, \`Filter\`, and \`Reduce\` — then wire them together in a \`Chain\` function that doubles, filters, and sums values in a single pipeline.`,
  code: `package main

// Source emits all values on a channel, then closes it.
func Source(values ...int) <-chan int {
	// TODO: Create channel, launch goroutine to send values, close channel
	ch := make(chan int)
	close(ch)
	return ch
}

// Map transforms each value from in through fn, sending results on a new channel.
// Closes output when input closes.
func Map(in <-chan int, fn func(int) int) <-chan int {
	// TODO
	ch := make(chan int)
	close(ch)
	return ch
}

// Filter passes through only values where fn returns true.
// Closes output when input closes.
func Filter(in <-chan int, fn func(int) bool) <-chan int {
	// TODO
	ch := make(chan int)
	close(ch)
	return ch
}

// Reduce folds all values from in into a single result.
// Starts with initial, applies fn(accumulator, value) for each value.
func Reduce(in <-chan int, initial int, fn func(acc int, val int) int) int {
	// TODO
	return initial
}

// Chain wires together a full pipeline:
// Source(values) -> Map(x*2) -> Filter(x > threshold) -> Reduce(sum)
// Returns the final sum.
func Chain(values []int, threshold int) int {
	// TODO
	return 0
}`,
  testCode: `package main

import (
	"testing"
	"time"
)

func collectChan(ch <-chan int) []int {
	var result []int
	for v := range ch {
		result = append(result, v)
	}
	return result
}

func TestSource(t *testing.T) {
	got := collectChan(Source(1, 2, 3))
	want := []int{1, 2, 3}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestSourceEmpty(t *testing.T) {
	got := collectChan(Source())
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestMap(t *testing.T) {
	in := Source(1, 2, 3)
	got := collectChan(Map(in, func(x int) int { return x * 2 }))
	want := []int{2, 4, 6}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestFilter(t *testing.T) {
	in := Source(1, 2, 3, 4, 5, 6)
	got := collectChan(Filter(in, func(x int) bool { return x%2 == 0 }))
	want := []int{2, 4, 6}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestFilterNonePass(t *testing.T) {
	in := Source(1, 3, 5)
	got := collectChan(Filter(in, func(x int) bool { return x%2 == 0 }))
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestReduce(t *testing.T) {
	in := Source(1, 2, 3, 4, 5)
	got := Reduce(in, 0, func(acc, val int) int { return acc + val })
	if got != 15 {
		t.Errorf("got %d, want 15", got)
	}
}

func TestReduceEmpty(t *testing.T) {
	in := Source()
	got := Reduce(in, 42, func(acc, val int) int { return acc + val })
	if got != 42 {
		t.Errorf("got %d, want 42 (initial value)", got)
	}
}

func TestChain(t *testing.T) {
	// [1,2,3,4,5] -> double [2,4,6,8,10] -> filter >5 [6,8,10] -> sum 24
	got := Chain([]int{1, 2, 3, 4, 5}, 5)
	if got != 24 {
		t.Errorf("got %d, want 24", got)
	}
}

func TestChainEmpty(t *testing.T) {
	got := Chain([]int{}, 5)
	if got != 0 {
		t.Errorf("got %d, want 0", got)
	}
}

func TestChainAllFiltered(t *testing.T) {
	// [1,2] -> double [2,4] -> filter >10 [] -> sum 0
	got := Chain([]int{1, 2}, 10)
	if got != 0 {
		t.Errorf("got %d, want 0", got)
	}
}

func TestPipelineDoesNotHang(t *testing.T) {
	done := make(chan int)
	go func() {
		done <- Chain([]int{10, 20, 30}, 0)
	}()
	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("pipeline hung — make sure all stages close their output channels")
	}
}`,
  solution: `package main

func Source(values ...int) <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		for _, v := range values {
			ch <- v
		}
	}()
	return ch
}

func Map(in <-chan int, fn func(int) int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for v := range in {
			out <- fn(v)
		}
	}()
	return out
}

func Filter(in <-chan int, fn func(int) bool) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for v := range in {
			if fn(v) {
				out <- v
			}
		}
	}()
	return out
}

func Reduce(in <-chan int, initial int, fn func(acc int, val int) int) int {
	acc := initial
	for v := range in {
		acc = fn(acc, v)
	}
	return acc
}

func Chain(values []int, threshold int) int {
	src := Source(values...)
	doubled := Map(src, func(x int) int { return x * 2 })
	filtered := Filter(doubled, func(x int) bool { return x > threshold })
	return Reduce(filtered, 0, func(acc, val int) int { return acc + val })
}`,
  hints: [
    'Each stage (Source, Map, Filter) follows the same pattern: create output channel, launch goroutine with `defer close(out)`, loop with `range in`, send to out.',
    'Reduce is the simplest stage — no goroutine needed. Just range over the input channel, accumulating with fn(acc, val).',
    'Chain wires them together: `Source(values...) | Map(x*2) | Filter(x > threshold) | Reduce(sum)`. Each function returns a channel that feeds the next.',
  ],
}

export default exercise
