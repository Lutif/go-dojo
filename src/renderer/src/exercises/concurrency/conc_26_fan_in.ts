import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_26_fan_in',
  title: 'Fan-In',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 26,
  description: `Picture three tributaries merging into one river. Each tributary carries water at its own pace, but downstream you see a single combined flow. That's fan-in — merging multiple input channels into one output channel.

**Fan-in** is the inverse of fan-out. After distributing work to parallel workers, you need to collect their results. Fan-in takes N input channels and produces one output channel that carries all values from all inputs.

\`\`\`go
func FanIn(channels ...<-chan int) <-chan int {
    out := make(chan int)
    var wg sync.WaitGroup
    for _, ch := range channels {
        wg.Add(1)
        go func(c <-chan int) {
            defer wg.Done()
            for v := range c {
                out <- v
            }
        }(ch)
    }
    go func() {
        wg.Wait()
        close(out)
    }()
    return out
}
\`\`\`

The \`WaitGroup\` is critical: it tracks how many input channels are still open. Only when ALL inputs are exhausted do we close the output. Without it, you'd either close too early (losing values) or never close (deadlock).

A variation is **ordered fan-in** (round-robin), where you read from each channel in sequence. And the **tee** pattern splits one channel into two copies, like a T-junction in plumbing.

**Your task:** Build \`FanIn\` that merges channels concurrently, \`FanInOrdered\` that reads round-robin, and \`Tee\` that duplicates a channel into two.`,
  code: `package main

import "sync"

// FanIn merges all input channels into one output channel.
// One goroutine per input forwards values to the output.
// Close output when ALL inputs are done (use WaitGroup).
func FanIn(channels ...<-chan int) <-chan int {
	// TODO: Launch one goroutine per input channel
	// Use WaitGroup to close output when all are done
	ch := make(chan int)
	close(ch)
	return ch
}

// FanInOrdered reads from channels in round-robin order:
// channels[0], channels[1], ..., channels[n-1], channels[0], ...
// Skip any channel that is closed. Stop when ALL channels are closed.
func FanInOrdered(channels ...<-chan int) <-chan int {
	// TODO: Single goroutine, round-robin loop
	ch := make(chan int)
	close(ch)
	return ch
}

// Tee splits one input channel into two output channels.
// Every value from in is sent to BOTH outputs.
// Close both outputs when in closes.
func Tee(in <-chan int) (<-chan int, <-chan int) {
	// TODO: One goroutine reads from in, sends to both outputs
	ch1 := make(chan int)
	ch2 := make(chan int)
	close(ch1)
	close(ch2)
	return ch1, ch2
}

var _ = sync.WaitGroup{}`,
  testCode: `package main

import (
	"sort"
	"sync"
	"testing"
	"time"
)

func makeChan(values ...int) <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		for _, v := range values {
			ch <- v
		}
	}()
	return ch
}

func drainChan(ch <-chan int) []int {
	var result []int
	for v := range ch {
		result = append(result, v)
	}
	return result
}

func TestFanIn(t *testing.T) {
	c1 := makeChan(1, 2, 3)
	c2 := makeChan(10, 20, 30)
	c3 := makeChan(100, 200, 300)

	merged := FanIn(c1, c2, c3)
	got := drainChan(merged)

	sort.Ints(got)
	want := []int{1, 2, 3, 10, 20, 30, 100, 200, 300}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestFanInSingle(t *testing.T) {
	c := makeChan(5, 10, 15)
	merged := FanIn(c)
	got := drainChan(merged)

	sort.Ints(got)
	want := []int{5, 10, 15}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestFanInEmpty(t *testing.T) {
	c1 := makeChan()
	c2 := makeChan()
	merged := FanIn(c1, c2)
	got := drainChan(merged)
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestFanInOrdered(t *testing.T) {
	c1 := makeChan(1, 2, 3)
	c2 := makeChan(10, 20, 30)

	merged := FanInOrdered(c1, c2)
	got := drainChan(merged)
	want := []int{1, 10, 2, 20, 3, 30}

	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestTee(t *testing.T) {
	in := makeChan(1, 2, 3)
	out1, out2 := Tee(in)

	var got1, got2 []int
	var wg sync.WaitGroup
	wg.Add(2)
	go func() { defer wg.Done(); got1 = drainChan(out1) }()
	go func() { defer wg.Done(); got2 = drainChan(out2) }()
	wg.Wait()

	want := []int{1, 2, 3}
	for i, label := range []struct {
		got  []int
		name string
	}{{got1, "out1"}, {got2, "out2"}} {
		_ = i
		if len(label.got) != len(want) {
			t.Fatalf("%s: got %v, want %v", label.name, label.got, want)
		}
		for j := range want {
			if label.got[j] != want[j] {
				t.Errorf("%s[%d] = %d, want %d", label.name, j, label.got[j], want[j])
			}
		}
	}
}

func TestTeeEmpty(t *testing.T) {
	in := makeChan()
	out1, out2 := Tee(in)

	var got1, got2 []int
	var wg sync.WaitGroup
	wg.Add(2)
	go func() { defer wg.Done(); got1 = drainChan(out1) }()
	go func() { defer wg.Done(); got2 = drainChan(out2) }()
	wg.Wait()

	if len(got1) != 0 || len(got2) != 0 {
		t.Errorf("got %v and %v, want both empty", got1, got2)
	}
}

func TestFanInDoesNotHang(t *testing.T) {
	c1 := makeChan(1)
	c2 := makeChan(2)
	done := make(chan []int)
	go func() {
		done <- drainChan(FanIn(c1, c2))
	}()
	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("FanIn hung — make sure output channel is closed when all inputs are done")
	}
}

var _ = sort.Ints
var _ = sync.WaitGroup{}`,
  solution: `package main

import "sync"

func FanIn(channels ...<-chan int) <-chan int {
	out := make(chan int)
	var wg sync.WaitGroup
	for _, ch := range channels {
		wg.Add(1)
		go func(c <-chan int) {
			defer wg.Done()
			for v := range c {
				out <- v
			}
		}(ch)
	}
	go func() {
		wg.Wait()
		close(out)
	}()
	return out
}

func FanInOrdered(channels ...<-chan int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		open := make([]bool, len(channels))
		for i := range open {
			open[i] = true
		}
		remaining := len(channels)
		for remaining > 0 {
			for i, ch := range channels {
				if !open[i] {
					continue
				}
				val, ok := <-ch
				if !ok {
					open[i] = false
					remaining--
					continue
				}
				out <- val
			}
		}
	}()
	return out
}

func Tee(in <-chan int) (<-chan int, <-chan int) {
	out1 := make(chan int)
	out2 := make(chan int)
	go func() {
		defer close(out1)
		defer close(out2)
		for v := range in {
			out1 <- v
			out2 <- v
		}
	}()
	return out1, out2
}

var _ = sync.WaitGroup{}`,
  hints: [
    'FanIn: launch one goroutine per input channel. Each does `for v := range ch { out <- v }`. Use a WaitGroup — when all goroutines finish, a separate goroutine calls `close(out)`.',
    'FanInOrdered: use a single goroutine with a loop. Track which channels are still open with a boolean slice. On each round, try to receive from each open channel in order.',
    'Tee: one goroutine reads from `in` and sends each value to both `out1` and `out2`. Must send to both before moving to the next value (both consumers must keep up).',
  ],
}

export default exercise
