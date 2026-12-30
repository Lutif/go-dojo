import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_09_select_timeout',
  title: 'Select Timeout',
  category: 'Concurrency',
  subcategory: 'Select',
  difficulty: 'intermediate',
  order: 10,
  description: `Waiting forever is a bug. If you're calling an API that might never respond, or reading from a channel that might never receive data, you need a deadline. \`time.After(duration)\` returns a channel that receives a value after the specified duration. Combine it with \`select\` and you get a timeout:

\`\`\`go
select {
case result := <-ch:
    // got the result in time!
case <-time.After(3 * time.Second):
    // gave up waiting
}
\`\`\`

This is one of Go's most elegant patterns. The timeout is just another channel competing in the \`select\` -- no special timeout API needed. Channels compose beautifully.

You can also build more sophisticated timing patterns. A debounce waits for a "quiet period" before acting -- like a search box that waits for you to stop typing before firing the query. And batching collects values over a time window before processing them all at once.

**Your task:** implement a timeout wrapper, a debounce filter, and a time-based batch collector.`,
  code: `package main

import (
	"errors"
	"time"
)

// WithTimeout waits for a value from ch for at most the given duration.
// Returns the value and nil on success, or ("", error) if timeout fires.
// The error message should be "timeout".
func WithTimeout(ch <-chan string, timeout time.Duration) (string, error) {
	// TODO: Use select with time.After
	return "", nil
}

// Debounce forwards values from in to the output channel, but only after
// no new values arrive for 'delay' duration. If a new value arrives before
// the delay expires, the timer resets. Closes output when in closes.
func Debounce(in <-chan int, delay time.Duration) <-chan int {
	// TODO: Launch a goroutine that:
	// 1. Reads from in
	// 2. Resets a timer on each new value
	// 3. When the timer fires, sends the latest value to output
	// 4. Closes output when in closes
	return nil
}

// TickCollect collects values from in and emits batches every 'interval'.
// When in closes, emit any remaining values and close output.
// Use time.NewTicker for the interval.
func TickCollect(in <-chan int, interval time.Duration) <-chan []int {
	// TODO: Launch a goroutine with a ticker
	return nil
}

var _ = errors.New
var _ = time.After`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestWithTimeoutSuccess(t *testing.T) {
	ch := make(chan string, 1)
	ch <- "hello"
	val, err := WithTimeout(ch, time.Second)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if val != "hello" {
		t.Errorf("got %q, want %q", val, "hello")
	}
}

func TestWithTimeoutExpired(t *testing.T) {
	ch := make(chan string)
	_, err := WithTimeout(ch, 30*time.Millisecond)
	if err == nil {
		t.Fatal("expected timeout error, got nil")
	}
	if err.Error() != "timeout" {
		t.Errorf("got error %q, want %q", err.Error(), "timeout")
	}
}

func TestDebounce(t *testing.T) {
	in := make(chan int, 10)
	out := Debounce(in, 50*time.Millisecond)

	// Send several values rapidly -- only the last should be emitted
	in <- 1
	in <- 2
	in <- 3
	// Wait a bit for the values to be read
	time.Sleep(10 * time.Millisecond)
	// Now wait for debounce to fire
	select {
	case got := <-out:
		if got != 3 {
			t.Errorf("got %d, want 3 (last value sent)", got)
		}
	case <-time.After(500 * time.Millisecond):
		t.Fatal("timed out waiting for debounced value")
	}

	close(in)
}

func TestDebounceClosesOutput(t *testing.T) {
	in := make(chan int)
	out := Debounce(in, 20*time.Millisecond)
	close(in)

	// Output should eventually close
	select {
	case _, ok := <-out:
		if ok {
			// Got a value, that's fine, but channel should close after
			select {
			case _, ok2 := <-out:
				if ok2 {
					t.Error("output channel should be closed")
				}
			case <-time.After(200 * time.Millisecond):
				t.Fatal("timed out waiting for output to close")
			}
		}
	case <-time.After(200 * time.Millisecond):
		t.Fatal("timed out waiting for output to close")
	}
}

func TestTickCollect(t *testing.T) {
	in := make(chan int, 10)
	for i := 1; i <= 5; i++ {
		in <- i
	}
	close(in)

	out := TickCollect(in, 50*time.Millisecond)
	var batches [][]int
	timeout := time.After(2 * time.Second)
	for {
		select {
		case batch, ok := <-out:
			if !ok {
				goto done
			}
			batches = append(batches, batch)
		case <-timeout:
			t.Fatal("timed out waiting for batches")
		}
	}
done:
	// All 5 values should appear across batches
	total := 0
	for _, batch := range batches {
		total += len(batch)
	}
	if total != 5 {
		t.Errorf("got %d total values across %d batches, want 5", total, len(batches))
	}
}`,
  solution: `package main

import (
	"errors"
	"time"
)

func WithTimeout(ch <-chan string, timeout time.Duration) (string, error) {
	select {
	case val := <-ch:
		return val, nil
	case <-time.After(timeout):
		return "", errors.New("timeout")
	}
}

func Debounce(in <-chan int, delay time.Duration) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		var latest int
		var hasValue bool
		var timer *time.Timer
		var timerCh <-chan time.Time

		for {
			select {
			case v, ok := <-in:
				if !ok {
					// Input closed. If we have a pending value, send it.
					if hasValue {
						out <- latest
					}
					return
				}
				latest = v
				hasValue = true
				if timer != nil {
					timer.Stop()
				}
				timer = time.NewTimer(delay)
				timerCh = timer.C
			case <-timerCh:
				if hasValue {
					out <- latest
					hasValue = false
					timerCh = nil
				}
			}
		}
	}()
	return out
}

func TickCollect(in <-chan int, interval time.Duration) <-chan []int {
	out := make(chan []int)
	go func() {
		defer close(out)
		ticker := time.NewTicker(interval)
		defer ticker.Stop()
		var batch []int
		for {
			select {
			case v, ok := <-in:
				if !ok {
					if len(batch) > 0 {
						out <- batch
					}
					return
				}
				batch = append(batch, v)
			case <-ticker.C:
				if len(batch) > 0 {
					out <- batch
					batch = nil
				}
			}
		}
	}()
	return out
}

var _ = time.After`,
  hints: [
    'WithTimeout: select { case val := <-ch: return val, nil; case <-time.After(timeout): return "", errors.New("timeout") }',
    'Debounce: read from in, store the latest value, and reset a timer on each new value. When the timer fires, send the latest value to output.',
    'TickCollect: use select with ticker.C and in. Accumulate values in a batch slice, flush on tick. Flush remaining when in closes.',
  ],
}

export default exercise
