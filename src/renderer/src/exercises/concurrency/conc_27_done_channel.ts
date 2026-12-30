import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_27_done_channel',
  title: 'Done Channel Pattern',
  category: 'Concurrency',
  subcategory: 'Channels',
  difficulty: 'intermediate',
  order: 12,
  description: `You've launched a background goroutine that runs forever -- maybe it's polling for updates, watching a file, or processing an infinite stream. How do you tell it to stop?

You could use a shared boolean flag, but that has race conditions. You could use a mutex around the flag, but that's clunky. The Go way is elegantly simple: create a "done" channel. The goroutine uses \`select\` to check both its work channel and the done channel on every iteration. When you \`close(done)\`, ALL goroutines listening on it wake up simultaneously.

\`\`\`go
done := make(chan struct{})
go worker(done)
go worker(done)
close(done)  // both workers stop!
\`\`\`

Why \`chan struct{}\`? Because we don't care about the value -- we only care about the signal. An empty struct takes zero bytes of memory. And why \`close()\` instead of sending a value? Because close broadcasts to every receiver, while a send only reaches one. This is the foundation of Go's cancellation pattern, and it's exactly what \`context.Context\` does under the hood (which you'll learn about in later exercises).

**Your task:** Build functions that use the done channel pattern to control goroutine lifetimes. You'll create stoppable background workers and a supervisor that manages multiple workers.`,
  code: `package main

import (
	"sync"
	"time"
)

// Ensure imports are used
var _ = sync.WaitGroup{}
var _ = time.Now

// Background launches a goroutine that sends incrementing integers
// (0, 1, 2, ...) on the returned channel. When done is closed,
// it stops sending and closes the output channel.
func Background(done <-chan struct{}) <-chan int {
	// TODO: create output channel, launch goroutine that uses select
	// to either send the next number or detect done being closed
	return nil
}

// ConsumeUntilDone reads from in until either in closes or done is
// signaled. Returns all collected values.
func ConsumeUntilDone(in <-chan int, done <-chan struct{}) []int {
	// TODO: use select in a loop to read from in or detect done
	return nil
}

// Supervisor launches 'workers' goroutines that each generate numbers.
// After approximately workTime milliseconds, it closes a done channel
// to stop all workers. Returns all generated values merged together.
func Supervisor(workers int, workTime int) []int {
	// TODO: create done channel, launch workers using Background,
	// collect values, close done after workTime ms, return values
	return nil
}`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestBackground(t *testing.T) {
	done := make(chan struct{})
	ch := Background(done)
	if ch == nil {
		t.Fatal("Background returned nil channel")
	}

	// Read a few values
	var got []int
	for i := 0; i < 5; i++ {
		select {
		case v, ok := <-ch:
			if !ok {
				t.Fatal("channel closed too early")
			}
			got = append(got, v)
		case <-time.After(2 * time.Second):
			t.Fatal("timed out waiting for value")
		}
	}

	// Should be 0,1,2,3,4
	for i, v := range got {
		if v != i {
			t.Errorf("got[%d] = %d, want %d", i, v, i)
		}
	}

	// Stop it
	close(done)

	// Channel should eventually close
	timeout := time.After(2 * time.Second)
	for {
		select {
		case _, ok := <-ch:
			if !ok {
				return // success: channel closed
			}
			// still draining, keep going
		case <-timeout:
			t.Fatal("channel didn't close after done was signaled")
		}
	}
}

func TestBackgroundStopsQuickly(t *testing.T) {
	done := make(chan struct{})
	ch := Background(done)

	// Read one value to confirm it's running
	select {
	case <-ch:
	case <-time.After(2 * time.Second):
		t.Fatal("timed out")
	}

	close(done)

	// Drain remaining values - channel should close soon
	count := 0
	timeout := time.After(2 * time.Second)
	for {
		select {
		case _, ok := <-ch:
			if !ok {
				if count > 1000 {
					t.Errorf("too many values after done: %d", count)
				}
				return
			}
			count++
		case <-timeout:
			t.Fatal("channel didn't close")
		}
	}
}

func TestConsumeUntilDone(t *testing.T) {
	in := make(chan int, 5)
	in <- 10
	in <- 20
	in <- 30
	close(in)

	done := make(chan struct{})
	got := ConsumeUntilDone(in, done)
	want := []int{10, 20, 30}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestConsumeUntilDoneStopsEarly(t *testing.T) {
	in := make(chan int)
	done := make(chan struct{})

	go func() {
		for i := 0; ; i++ {
			select {
			case in <- i:
			case <-done:
				close(in)
				return
			}
		}
	}()

	// Let it run briefly then stop
	time.Sleep(10 * time.Millisecond)
	close(done)

	result := ConsumeUntilDone(in, done)
	// Should have collected some values but stopped
	if len(result) == 0 {
		// It's possible done was closed before any values were consumed
		// on a slow system, so just make sure it didn't hang
		return
	}
	// Values should be sequential starting from 0
	for i, v := range result {
		if v != i {
			t.Errorf("result[%d] = %d, want %d", i, v, i)
			break
		}
	}
}

func TestSupervisor(t *testing.T) {
	got := Supervisor(3, 50)
	// Should have collected some values from the workers
	// We can't predict exactly how many, but there should be some
	if len(got) == 0 {
		t.Error("Supervisor collected no values")
	}
}

func TestSupervisorSingleWorker(t *testing.T) {
	got := Supervisor(1, 50)
	if len(got) == 0 {
		t.Error("Supervisor with 1 worker collected no values")
	}
	// Values from a single worker should start from 0
	if got[0] != 0 {
		t.Errorf("first value = %d, want 0", got[0])
	}
}`,
  solution: `package main

import (
	"sync"
	"time"
)

var _ = sync.WaitGroup{}
var _ = time.Now

func Background(done <-chan struct{}) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		i := 0
		for {
			select {
			case <-done:
				return
			case out <- i:
				i++
			}
		}
	}()
	return out
}

func ConsumeUntilDone(in <-chan int, done <-chan struct{}) []int {
	var result []int
	for {
		select {
		case <-done:
			return result
		case v, ok := <-in:
			if !ok {
				return result
			}
			result = append(result, v)
		}
	}
}

func Supervisor(workers int, workTime int) []int {
	done := make(chan struct{})
	channels := make([]<-chan int, workers)
	for i := 0; i < workers; i++ {
		channels[i] = Background(done)
	}

	// Merge all worker channels into one
	merged := make(chan int)
	var wg sync.WaitGroup
	for _, ch := range channels {
		wg.Add(1)
		go func(c <-chan int) {
			defer wg.Done()
			for v := range c {
				merged <- v
			}
		}(ch)
	}
	go func() {
		wg.Wait()
		close(merged)
	}()

	// Collect values until time expires
	var result []int
	timeout := time.After(time.Duration(workTime) * time.Millisecond)
	for {
		select {
		case v, ok := <-merged:
			if !ok {
				return result
			}
			result = append(result, v)
		case <-timeout:
			close(done)
			// Drain remaining values
			for v := range merged {
				result = append(result, v)
			}
			return result
		}
	}
}`,
  hints: [
    'Background: use select with two cases in an infinite loop -- one to send the next number on the output channel, and one to detect <-done. Defer close(out) at the top of the goroutine.',
    'ConsumeUntilDone: use select with <-done and v, ok := <-in. If ok is false, the input channel closed. If done fires, stop immediately.',
    'Supervisor: launch multiple Background goroutines, merge their outputs into one channel using a WaitGroup, then use time.After to know when to close(done).',
  ],
}

export default exercise
