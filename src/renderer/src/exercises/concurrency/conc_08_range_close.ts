import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_08_range_close',
  title: 'Range & Close',
  category: 'Concurrency',
  subcategory: 'Channels',
  difficulty: 'beginner',
  order: 8,
  description: `Think of a channel as a conveyor belt at an airport baggage claim. Passengers stand there watching bags come out one by one. But how do they know when the last bag has arrived? Someone shuts off the belt. In Go, that's \`close(ch)\`.

\`for v := range ch\` keeps reading values from a channel until it's closed. Once closed, the loop ends and execution continues. Without closing, the range loop blocks forever -- your goroutine hangs, your test times out, and you stare at the screen wondering what went wrong.

\`\`\`go
ch := make(chan int)
go func() {
    for i := 0; i < 5; i++ {
        ch <- i
    }
    close(ch) // signal: no more values
}()
for v := range ch {
    fmt.Println(v) // prints 0, 1, 2, 3, 4
}
// loop ends cleanly after close
\`\`\`

Three rules to internalize:

1. **Only the sender closes.** If the receiver closes the channel, the sender panics on the next send.
2. **Sending on a closed channel panics.** Go crashes loudly because it's always a bug.
3. **Closing is optional.** Channels get garbage collected. But \`range\` needs close to terminate.

You can also check if a channel is closed with the two-value receive: \`v, ok := <-ch\`. When \`ok\` is false, the channel is closed and drained.

**Your task:** Build four composable channel operations: \`Generate\` produces values and closes, \`Filter\` passes through matching values, \`Take\` reads a limited number, and \`Reduce\` folds a channel down to a single value.`,
  code: `package main

// Generate returns a channel that emits all provided values, then closes.
func Generate(values ...int) <-chan int {
	// TODO: create channel, launch goroutine to send values, close
	return nil
}

// Filter returns a channel with only values where keep returns true.
// Closes output when input closes.
func Filter(in <-chan int, keep func(int) bool) <-chan int {
	// TODO: create output channel, goroutine ranges over in,
	// sends matching values, closes output
	return nil
}

// Take reads up to n values from in and returns them as a slice.
// If the channel closes before n values, return what was read.
func Take(in <-chan int, n int) []int {
	// TODO: read up to n values, detect close with v, ok := <-in
	return nil
}

// Reduce folds all values from in into a single result.
// Starts with initial, applies fn(accumulator, value) for each value.
func Reduce(in <-chan int, initial int, fn func(acc int, val int) int) int {
	// TODO: range over in, apply fn to accumulate
	return 0
}
`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestGenerate(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		ch := Generate(1, 2, 3)
		var got []int
		for v := range ch {
			got = append(got, v)
		}
		done <- got
	}()
	select {
	case got := <-done:
		want := []int{1, 2, 3}
		if len(got) != len(want) {
			t.Fatalf("Generate(1,2,3) = %v, want %v", got, want)
		}
		for i := range want {
			if got[i] != want[i] {
				t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
			}
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Generate timed out")
	}
}

func TestGenerateEmpty(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		ch := Generate()
		var got []int
		for v := range ch {
			got = append(got, v)
		}
		done <- got
	}()
	select {
	case got := <-done:
		if len(got) != 0 {
			t.Errorf("Generate() = %v, want empty", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Generate empty timed out")
	}
}

func TestFilter(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		ch := Generate(1, 2, 3, 4, 5, 6)
		evens := Filter(ch, func(n int) bool { return n%2 == 0 })
		var got []int
		for v := range evens {
			got = append(got, v)
		}
		done <- got
	}()
	select {
	case got := <-done:
		want := []int{2, 4, 6}
		if len(got) != len(want) {
			t.Fatalf("Filter evens = %v, want %v", got, want)
		}
		for i := range want {
			if got[i] != want[i] {
				t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
			}
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Filter timed out")
	}
}

func TestFilterNonePass(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		ch := Generate(1, 3, 5)
		evens := Filter(ch, func(n int) bool { return n%2 == 0 })
		var got []int
		for v := range evens {
			got = append(got, v)
		}
		done <- got
	}()
	select {
	case got := <-done:
		if len(got) != 0 {
			t.Errorf("Filter none pass = %v, want empty", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Filter none pass timed out")
	}
}

func TestTake(t *testing.T) {
	ch := Generate(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)
	got := Take(ch, 3)
	want := []int{1, 2, 3}
	if len(got) != len(want) {
		t.Fatalf("Take(3) = %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestTakeFromShort(t *testing.T) {
	ch := Generate(1, 2)
	got := Take(ch, 5)
	if len(got) != 2 {
		t.Fatalf("Take(5) from 2 values = %v, want 2 values", got)
	}
	if got[0] != 1 || got[1] != 2 {
		t.Errorf("Take = %v, want [1, 2]", got)
	}
}

func TestTakeZero(t *testing.T) {
	ch := Generate(1, 2, 3)
	got := Take(ch, 0)
	if len(got) != 0 {
		t.Errorf("Take(0) = %v, want empty", got)
	}
}

func TestReduce(t *testing.T) {
	ch := Generate(1, 2, 3, 4, 5)
	got := Reduce(ch, 0, func(acc, val int) int { return acc + val })
	if got != 15 {
		t.Errorf("Reduce sum = %d, want 15", got)
	}
}

func TestReduceEmpty(t *testing.T) {
	ch := Generate()
	got := Reduce(ch, 42, func(acc, val int) int { return acc + val })
	if got != 42 {
		t.Errorf("Reduce empty = %d, want 42 (initial)", got)
	}
}
`,
  solution: `package main

func Generate(values ...int) <-chan int {
	ch := make(chan int)
	go func() {
		for _, v := range values {
			ch <- v
		}
		close(ch)
	}()
	return ch
}

func Filter(in <-chan int, keep func(int) bool) <-chan int {
	out := make(chan int)
	go func() {
		for v := range in {
			if keep(v) {
				out <- v
			}
		}
		close(out)
	}()
	return out
}

func Take(in <-chan int, n int) []int {
	var result []int
	for i := 0; i < n; i++ {
		v, ok := <-in
		if !ok {
			break
		}
		result = append(result, v)
	}
	return result
}

func Reduce(in <-chan int, initial int, fn func(acc int, val int) int) int {
	acc := initial
	for v := range in {
		acc = fn(acc, v)
	}
	return acc
}
`,
  hints: [
    'Generate: create an unbuffered channel, launch a goroutine that loops over the variadic values sending each one, then calls close(ch). Return the channel immediately.',
    'Filter: same pattern as Generate -- create output channel, launch goroutine that ranges over in, sends values where keep(v) is true, then closes output. The range loop ends when in closes.',
    'Take: use a for loop from 0 to n. On each iteration, use v, ok := <-in. If ok is false, the channel closed early -- break out. Otherwise append v to results.',
  ],
}

export default exercise
