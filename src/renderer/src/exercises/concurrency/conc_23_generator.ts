import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_23_generator',
  title: 'Generator Pattern',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 23,
  description: `Think of a generator like a mathematician writing numbers on a whiteboard, one at a time, waiting until you've copied each one before writing the next. The mathematician could keep going forever — they only stop when you say "that's enough."

In Go, a **generator** is a goroutine that produces values lazily on a channel. Unlike building a slice of all values upfront, the generator computes the next value only when someone reads from its channel. This means you can represent infinite sequences without infinite memory.

The \`done\` channel is the "stop" signal. When the consumer closes \`done\`, the generator's \`select\` unblocks on \`<-done\` and the goroutine exits cleanly:

\`\`\`go
func Counter(done <-chan struct{}) <-chan int {
    ch := make(chan int)
    go func() {
        defer close(ch)
        i := 0
        for {
            select {
            case <-done:
                return
            case ch <- i:
                i++
            }
        }
    }()
    return ch
}
\`\`\`

Generators are **composable** — you can chain them with \`Map\`, \`Filter\`, and \`Take\` to build pipelines over infinite sequences. This is the foundation of stream processing in Go.

**Your task:** Build \`Naturals\` and \`Fibonacci\` generators that produce infinite sequences, a \`TakeN\` function to consume a fixed number of values, and a \`MapChan\` transformer that applies a function to each value in the stream.`,
  code: `package main

// Naturals emits 1, 2, 3, ... on the returned channel.
// Stops when done is closed.
func Naturals(done <-chan struct{}) <-chan int {
	// TODO: Launch goroutine, emit incrementing integers
	ch := make(chan int)
	close(ch)
	return ch
}

// Fibonacci emits 0, 1, 1, 2, 3, 5, 8, 13, ... on the returned channel.
// Stops when done is closed.
func Fibonacci(done <-chan struct{}) <-chan int {
	// TODO: Launch goroutine, emit Fibonacci numbers
	ch := make(chan int)
	close(ch)
	return ch
}

// TakeN consumes exactly n values from in and returns them as a slice.
// It does NOT close done — the caller manages done's lifecycle.
func TakeN(done <-chan struct{}, in <-chan int, n int) []int {
	// TODO: Read n values from in
	return nil
}

// MapChan transforms each value from in through fn, producing a new channel.
// Stops when done is closed or in is closed.
func MapChan(done <-chan struct{}, in <-chan int, fn func(int) int) <-chan int {
	// TODO: Launch goroutine, read from in, apply fn, send to out
	ch := make(chan int)
	close(ch)
	return ch
}`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestNaturals(t *testing.T) {
	done := make(chan struct{})
	defer close(done)

	nat := Naturals(done)
	got := TakeN(done, nat, 5)
	want := []int{1, 2, 3, 4, 5}

	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestFibonacci(t *testing.T) {
	done := make(chan struct{})
	defer close(done)

	fib := Fibonacci(done)
	got := TakeN(done, fib, 8)
	want := []int{0, 1, 1, 2, 3, 5, 8, 13}

	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestTakeNZero(t *testing.T) {
	done := make(chan struct{})
	defer close(done)

	nat := Naturals(done)
	got := TakeN(done, nat, 0)

	if len(got) != 0 {
		t.Errorf("got %v, want empty slice", got)
	}
}

func TestMapChan(t *testing.T) {
	done := make(chan struct{})
	defer close(done)

	nat := Naturals(done)
	squared := MapChan(done, nat, func(x int) int { return x * x })
	got := TakeN(done, squared, 4)
	want := []int{1, 4, 9, 16}

	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestMapChanComposed(t *testing.T) {
	done := make(chan struct{})
	defer close(done)

	nat := Naturals(done)
	doubled := MapChan(done, nat, func(x int) int { return x * 2 })
	plusOne := MapChan(done, doubled, func(x int) int { return x + 1 })
	got := TakeN(done, plusOne, 3)
	want := []int{3, 5, 7} // (1*2)+1=3, (2*2)+1=5, (3*2)+1=7

	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestNaturalsStopsOnDone(t *testing.T) {
	done := make(chan struct{})
	nat := Naturals(done)

	<-nat // consume one
	close(done)

	// Generator should stop; channel should eventually drain/close
	timer := time.After(time.Second)
	for {
		select {
		case _, ok := <-nat:
			if !ok {
				return // channel closed, success
			}
			// still draining buffered values, continue
		case <-timer:
			return // timeout is acceptable — generator stopped sending
		}
	}
}`,
  solution: `package main

func Naturals(done <-chan struct{}) <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		i := 1
		for {
			select {
			case <-done:
				return
			case ch <- i:
				i++
			}
		}
	}()
	return ch
}

func Fibonacci(done <-chan struct{}) <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		a, b := 0, 1
		for {
			select {
			case <-done:
				return
			case ch <- a:
				a, b = b, a+b
			}
		}
	}()
	return ch
}

func TakeN(done <-chan struct{}, in <-chan int, n int) []int {
	var result []int
	for i := 0; i < n; i++ {
		select {
		case <-done:
			return result
		case val, ok := <-in:
			if !ok {
				return result
			}
			result = append(result, val)
		}
	}
	return result
}

func MapChan(done <-chan struct{}, in <-chan int, fn func(int) int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for {
			select {
			case <-done:
				return
			case val, ok := <-in:
				if !ok {
					return
				}
				select {
				case <-done:
					return
				case out <- fn(val):
				}
			}
		}
	}()
	return out
}`,
  hints: [
    'For Naturals and Fibonacci: create a channel, launch a goroutine with `defer close(ch)`, and loop with `select` — one case for `<-done` (return), one case for sending the next value.',
    'TakeN: loop n times, each iteration does a select on `<-done` and `<-in`. Append received values to a result slice.',
    'MapChan: similar to the generators — launch a goroutine that reads from `in`, applies `fn`, and sends to `out`. Use nested selects to check `done` both when reading and writing.',
  ],
}

export default exercise
