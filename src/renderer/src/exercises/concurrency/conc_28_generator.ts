import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_28_generator',
  title: 'Generator Pattern',
  category: 'Concurrency',
  subcategory: 'Channels',
  difficulty: 'intermediate',
  order: 13,
  description: `In Python, generators use \`yield\` to lazily produce values one at a time. Go doesn't have \`yield\`, but channels give you the same power -- and arguably more, because the producer runs concurrently with the consumer.

The generator pattern is beautifully simple: a function creates a channel, launches a goroutine that produces values on it, and returns the channel. The caller ranges over it or pulls values one at a time. The goroutine runs on-demand -- it blocks on each send until the consumer reads, making this true lazy evaluation via concurrency.

\`\`\`go
func count(done <-chan struct{}) <-chan int {
    ch := make(chan int)
    go func() {
        defer close(ch)
        n := 0
        for {
            select {
            case <-done:
                return
            case ch <- n:
                n++
            }
        }
    }()
    return ch
}
\`\`\`

Notice the done channel -- without it, an infinite generator would leak the goroutine forever. Every generator should accept a done channel so the caller can signal "I have enough, stop producing." This pairs naturally with a \`TakeN\` helper that grabs exactly N values and then moves on.

You can compose generators just like Unix pipes: the output of one feeds the input of another. A \`Map\` function transforms a generator's output, creating a new generator. Chain them together and you get lazy, concurrent data pipelines.

**Your task:** Build a generator toolkit -- infinite sequence generators, a take helper to consume N values, and a map function to transform generators into new generators.`,
  code: `package main

// Naturals generates natural numbers 1, 2, 3, ... forever
// until done is closed.
func Naturals(done <-chan struct{}) <-chan int {
	// TODO: create channel, goroutine sends 1, 2, 3, ...
	// using select to also watch done
	return nil
}

// Fibonacci generates the Fibonacci sequence 0, 1, 1, 2, 3, 5, 8, ...
// until done is closed.
func Fibonacci(done <-chan struct{}) <-chan int {
	// TODO: create channel, goroutine sends fib numbers
	// using select to also watch done
	return nil
}

// TakeN reads exactly n values from a generator channel and returns them.
// If the channel closes early, returns whatever was collected.
func TakeN(gen <-chan int, n int) []int {
	// TODO: read up to n values
	return nil
}

// Map transforms a generator by applying fn to each value, returning
// a new generator channel. Stops when done is closed or in is exhausted.
func Map(done <-chan struct{}, in <-chan int, fn func(int) int) <-chan int {
	// TODO: create output channel, goroutine reads from in,
	// applies fn, sends on output. Watch done to stop.
	return nil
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
	if nat == nil {
		t.Fatal("Naturals returned nil channel")
	}
	got := TakeN(nat, 5)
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

func TestNaturalsSingle(t *testing.T) {
	done := make(chan struct{})
	defer close(done)

	got := TakeN(Naturals(done), 1)
	if len(got) != 1 || got[0] != 1 {
		t.Errorf("got %v, want [1]", got)
	}
}

func TestFibonacci(t *testing.T) {
	done := make(chan struct{})
	defer close(done)

	fib := Fibonacci(done)
	if fib == nil {
		t.Fatal("Fibonacci returned nil channel")
	}
	got := TakeN(fib, 8)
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

func TestFibonacciFirst(t *testing.T) {
	done := make(chan struct{})
	defer close(done)

	got := TakeN(Fibonacci(done), 2)
	want := []int{0, 1}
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

	got := TakeN(Naturals(done), 0)
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestTakeNFromClosedChannel(t *testing.T) {
	ch := make(chan int, 3)
	ch <- 10
	ch <- 20
	close(ch)
	got := TakeN(ch, 5)
	if len(got) != 2 {
		t.Errorf("got %d values, want 2", len(got))
	}
}

func TestMap(t *testing.T) {
	done := make(chan struct{})
	defer close(done)

	doubled := Map(done, Naturals(done), func(x int) int { return x * 2 })
	got := TakeN(doubled, 5)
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

func TestMapSquare(t *testing.T) {
	done := make(chan struct{})
	defer close(done)

	squared := Map(done, Naturals(done), func(x int) int { return x * x })
	got := TakeN(squared, 4)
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

func TestMapChained(t *testing.T) {
	done := make(chan struct{})
	defer close(done)

	// naturals -> double -> add 1
	doubled := Map(done, Naturals(done), func(x int) int { return x * 2 })
	plusOne := Map(done, doubled, func(x int) int { return x + 1 })
	got := TakeN(plusOne, 3)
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
	// Read one value
	select {
	case <-nat:
	case <-time.After(2 * time.Second):
		t.Fatal("timed out")
	}
	close(done)
	// Channel should eventually close
	timeout := time.After(2 * time.Second)
	for {
		select {
		case _, ok := <-nat:
			if !ok {
				return
			}
		case <-timeout:
			t.Fatal("generator didn't stop after done closed")
		}
	}
}`,
  solution: `package main

func Naturals(done <-chan struct{}) <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		n := 1
		for {
			select {
			case <-done:
				return
			case ch <- n:
				n++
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

func TakeN(gen <-chan int, n int) []int {
	var result []int
	for i := 0; i < n; i++ {
		v, ok := <-gen
		if !ok {
			break
		}
		result = append(result, v)
	}
	return result
}

func Map(done <-chan struct{}, in <-chan int, fn func(int) int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for {
			select {
			case <-done:
				return
			case v, ok := <-in:
				if !ok {
					return
				}
				select {
				case <-done:
					return
				case out <- fn(v):
				}
			}
		}
	}()
	return out
}`,
  hints: [
    'Naturals: use an unbuffered channel and a goroutine with an infinite loop. Use select with <-done and ch <- n to either stop or send the next number.',
    'Fibonacci: same structure as Naturals, but track two variables a and b. Send a, then update: a, b = b, a+b.',
    'TakeN: loop n times using v, ok := <-gen. If ok is false, the generator closed early -- break out.',
    'Map: goroutine reads from in using select (watching done), applies fn, and sends on out using another select (also watching done). Defer close(out).',
  ],
}

export default exercise
