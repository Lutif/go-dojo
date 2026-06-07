import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_21_pipeline',
  title: 'Pipeline',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 26,
  description: `Think of an assembly line in a factory. Station 1 stamps the metal, station 2 bends it, station 3 paints it. Each station works concurrently — station 2 starts bending the first piece while station 1 stamps the second. **Pipelines** in Go work the same way: each stage is a goroutine connected by channels. Data flows through, each stage transforming it.

\`\`\`go
source -> double -> filter(>5) -> sum
\`\`\`

The beauty of pipelines is that stages are **composable**. You can mix, match, and reorder them like LEGO bricks. Each stage:
1. Receives values from an input channel
2. Processes them
3. Sends results to an output channel
4. Closes its output when the input is exhausted

And because each stage runs in its own goroutine, a slow stage naturally throttles upstream — free backpressure!

**Your task:** Build composable pipeline stages (\`Source\`, \`Map\`, \`Filter\`, \`Reduce\`) and wire them together in a \`Chain\` function.`,
  code: `package main

// Stage is a pipeline stage: reads from in, processes, writes to out.
type Stage func(in <-chan int) <-chan int

// Source creates a channel that emits the given values, then closes.
func Source(values ...int) <-chan int {
	// TODO: Send values on channel, close it
	return nil
}

// Map transforms each value from in by applying fn.
// Returns a new channel with transformed values.
func Map(in <-chan int, fn func(int) int) <-chan int {
	// TODO: Launch goroutine that reads, transforms, sends
	return nil
}

// Filter passes through only values where fn returns true.
func Filter(in <-chan int, fn func(int) bool) <-chan int {
	// TODO
	return nil
}

// Reduce consumes all values from in and returns a single result.
// Starts with initial, applies fn(accumulator, value) for each value.
func Reduce(in <-chan int, initial int, fn func(acc, val int) int) int {
	// TODO
	return 0
}

// Chain wires it all together:
// Source(values) -> Map(double) -> Filter(> threshold) -> Reduce(sum)
// Returns the final sum.
func Chain(values []int, threshold int) int {
	// TODO: Connect the stages
	return 0
}`,
  testCode: `package main

import "testing"

func TestSource(t *testing.T) {
	ch := Source(1, 2, 3)
	var got []int
	for v := range ch {
		got = append(got, v)
	}
	if len(got) != 3 || got[0] != 1 || got[1] != 2 || got[2] != 3 {
		t.Errorf("got %v, want [1 2 3]", got)
	}
}

func TestSourceEmpty(t *testing.T) {
	ch := Source()
	var got []int
	for v := range ch {
		got = append(got, v)
	}
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestMap(t *testing.T) {
	src := Source(1, 2, 3)
	doubled := Map(src, func(x int) int { return x * 2 })
	var got []int
	for v := range doubled {
		got = append(got, v)
	}
	want := []int{2, 4, 6}
	if len(got) != 3 {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestFilter(t *testing.T) {
	src := Source(1, 2, 3, 4, 5)
	evens := Filter(src, func(x int) bool { return x%2 == 0 })
	var got []int
	for v := range evens {
		got = append(got, v)
	}
	want := []int{2, 4}
	if len(got) != 2 || got[0] != 2 || got[1] != 4 {
		t.Errorf("got %v, want %v", got, want)
	}
}

func TestReduce(t *testing.T) {
	src := Source(1, 2, 3, 4, 5)
	sum := Reduce(src, 0, func(acc, val int) int { return acc + val })
	if sum != 15 {
		t.Errorf("Reduce sum = %d, want 15", sum)
	}
}

func TestChain(t *testing.T) {
	// values: [1, 2, 3, 4, 5]
	// doubled: [2, 4, 6, 8, 10]
	// filter > 5: [6, 8, 10]
	// sum: 24
	got := Chain([]int{1, 2, 3, 4, 5}, 5)
	if got != 24 {
		t.Errorf("Chain = %d, want 24", got)
	}
}

func TestChainSmallThreshold(t *testing.T) {
	// values: [1, 2, 3], doubled: [2, 4, 6], filter > 0: [2, 4, 6], sum: 12
	got := Chain([]int{1, 2, 3}, 0)
	if got != 12 {
		t.Errorf("Chain = %d, want 12", got)
	}
}

func TestChainEmpty(t *testing.T) {
	got := Chain([]int{}, 0)
	if got != 0 {
		t.Errorf("Chain([]) = %d, want 0", got)
	}
}`,
  solution: `package main

type Stage func(in <-chan int) <-chan int

func Source(values ...int) <-chan int {
	out := make(chan int, len(values))
	for _, v := range values {
		out <- v
	}
	close(out)
	return out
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

func Reduce(in <-chan int, initial int, fn func(acc, val int) int) int {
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
    'Source: create a buffered channel with capacity len(values), send all values, close it. No goroutine needed since values fit in the buffer.',
    'Map and Filter: launch a goroutine that ranges over in, processes, sends to out, then closes out with defer.',
    'Chain: compose them -- Source(values...) -> Map(double) -> Filter(> threshold) -> Reduce(sum). Each stage starts processing as data flows through.',
  ],
}

export default exercise
