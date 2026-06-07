import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_09_done_channel',
  title: 'The Done Channel',
  category: 'Concurrency',
  subcategory: 'Channels',
  difficulty: 'intermediate',
  order: 9,
  description: `Imagine you're running a factory with multiple assembly lines. Business is good, the lines are humming. Then suddenly you need to shut down -- maybe there's a fire drill, or the shift ended. You need a way to tell every single worker to stop at the same time.

In Go, the **done channel pattern** solves this. Create a \`chan struct{}\` (the zero-size struct means we only care about the signal, not any data). When you \`close(done)\`, every goroutine listening on it wakes up simultaneously:

\`\`\`go
done := make(chan struct{})

go func() {
    for {
        select {
        case <-done:
            return // time to stop
        default:
            doWork()
        }
    }
}()

// Later, signal all goroutines to stop:
close(done)
\`\`\`

The key insight: closing a channel wakes up ALL receivers, not just one. A regular send (\`done <- struct{}{}\`) would only wake one goroutine. But close broadcasts to everyone.

This pattern is exactly what \`context.Context\` does under the hood (you'll learn that in a later exercise). But understanding the raw mechanism helps you see why context works the way it does.

**Your task:** Build three functions. \`Background\` runs a function repeatedly until a done signal. \`ConsumeN\` reads a fixed number of values from a channel. \`Supervisor\` manages multiple background workers and merges their output, with clean shutdown.`,
  code: `package main

import (
	"sync"
)

// Background launches a goroutine that repeatedly calls fn and sends
// results on the returned channel. It stops when done is closed.
// The goroutine must check done on every iteration using select.
func Background(done <-chan struct{}, fn func() int) <-chan int {
	// TODO: create output channel
	// launch goroutine with select loop: send fn() or stop on done
	// close output channel when goroutine exits
	var _ = sync.WaitGroup{}
	return nil
}

// ConsumeN reads exactly n values from in and returns them.
func ConsumeN(in <-chan int, n int) []int {
	// TODO: read n values from in
	return nil
}

// Supervisor launches 'workers' goroutines, each running Background(done, fn).
// Merges all outputs into a single channel. When done is closed, all workers
// stop and the output channel closes.
func Supervisor(done <-chan struct{}, workers int, fn func() int) <-chan int {
	// TODO: launch workers using Background
	// merge all output channels into one
	// close merged output when all workers are done
	return nil
}
`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestBackground(t *testing.T) {
	done := make(chan struct{})
	counter := 0
	ch := Background(done, func() int {
		counter++
		return counter
	})

	// Consume a few values
	var got []int
	for i := 0; i < 3; i++ {
		select {
		case v := <-ch:
			got = append(got, v)
		case <-time.After(2 * time.Second):
			t.Fatal("Background timed out waiting for value")
		}
	}

	if len(got) != 3 {
		t.Fatalf("got %d values, want 3", len(got))
	}

	// Signal stop
	close(done)

	// Verify channel eventually closes
	timeout := time.After(2 * time.Second)
	for {
		select {
		case _, ok := <-ch:
			if !ok {
				return // success: channel closed
			}
			// drain remaining values
		case <-timeout:
			t.Fatal("Background: channel did not close after done")
		}
	}
}

func TestBackgroundImmediateStop(t *testing.T) {
	done := make(chan struct{})
	close(done) // already closed

	ch := Background(done, func() int { return 1 })

	// Channel should close quickly
	select {
	case _, ok := <-ch:
		if ok {
			// got a value; that's okay, but channel should close soon
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Background did not stop with already-closed done")
	}
}

func TestConsumeN(t *testing.T) {
	ch := make(chan int, 10)
	for i := 1; i <= 10; i++ {
		ch <- i
	}
	got := ConsumeN(ch, 5)
	want := []int{1, 2, 3, 4, 5}
	if len(got) != len(want) {
		t.Fatalf("ConsumeN(5) = %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestConsumeNZero(t *testing.T) {
	ch := make(chan int, 5)
	ch <- 1
	got := ConsumeN(ch, 0)
	if len(got) != 0 {
		t.Errorf("ConsumeN(0) = %v, want empty", got)
	}
}

func TestSupervisor(t *testing.T) {
	done := make(chan struct{})
	out := Supervisor(done, 3, func() int { return 1 })

	// Consume some values
	count := 0
	timeout := time.After(2 * time.Second)
	for count < 10 {
		select {
		case _, ok := <-out:
			if !ok {
				t.Fatal("output closed too early")
			}
			count++
		case <-timeout:
			t.Fatal("Supervisor timed out producing values")
		}
	}

	// Signal shutdown
	close(done)

	// Verify output eventually closes
	shutdownTimeout := time.After(2 * time.Second)
	for {
		select {
		case _, ok := <-out:
			if !ok {
				return // success
			}
		case <-shutdownTimeout:
			t.Fatal("Supervisor: output did not close after done")
		}
	}
}

func TestSupervisorSingleWorker(t *testing.T) {
	done := make(chan struct{})
	out := Supervisor(done, 1, func() int { return 42 })

	select {
	case v, ok := <-out:
		if !ok {
			t.Fatal("output closed before producing value")
		}
		if v != 42 {
			t.Errorf("got %d, want 42", v)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Supervisor single worker timed out")
	}

	close(done)

	// Drain and verify close
	shutdownTimeout := time.After(2 * time.Second)
	for {
		select {
		case _, ok := <-out:
			if !ok {
				return
			}
		case <-shutdownTimeout:
			t.Fatal("Supervisor: output did not close after done")
		}
	}
}
`,
  solution: `package main

import (
	"sync"
)

func Background(done <-chan struct{}, fn func() int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for {
			val := fn()
			select {
			case <-done:
				return
			case out <- val:
			}
		}
	}()
	return out
}

func ConsumeN(in <-chan int, n int) []int {
	result := make([]int, 0, n)
	for i := 0; i < n; i++ {
		result = append(result, <-in)
	}
	return result
}

func Supervisor(done <-chan struct{}, workers int, fn func() int) <-chan int {
	channels := make([]<-chan int, workers)
	for i := 0; i < workers; i++ {
		channels[i] = Background(done, fn)
	}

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
`,
  hints: [
    'Background: use a for loop with select inside. One case sends fn() on the output channel, the other receives from done and returns. Use defer close(out) at the top of the goroutine.',
    'ConsumeN: simple loop from 0 to n, reading <-in each time and appending to a result slice.',
    'Supervisor: launch workers Background goroutines, collecting their output channels. Then launch one goroutine per channel that ranges over it and forwards values to a merged output. Use a WaitGroup to close the merged channel when all forwarders finish.',
  ],
}

export default exercise
