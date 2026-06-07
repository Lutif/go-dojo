import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_13_ticker',
  title: 'Tickers & Periodic Work',
  category: 'Concurrency',
  subcategory: 'Select',
  difficulty: 'intermediate',
  order: 13,
  description: `A heartbeat monitor beeps at a steady rhythm. A lighthouse flashes at regular intervals. Many real-world systems need to do something repeatedly on a schedule: poll an API, flush a buffer, check health, rotate logs. Go's \`time.NewTicker\` gives you exactly this — a channel that delivers a tick at fixed intervals.

Unlike \`time.After\` (which fires once), a \`Ticker\` keeps firing until you stop it. The \`C\` field is a channel that receives the current time at each tick. **Always call \`ticker.Stop()\` when done** — otherwise the ticker goroutine leaks. Combine a ticker with \`select\` and a done channel for clean shutdown:

\`\`\`go
ticker := time.NewTicker(100 * time.Millisecond)
defer ticker.Stop()

for {
    select {
    case <-ticker.C:
        fmt.Println("tick!")
    case <-done:
        fmt.Println("stopping")
        return
    }
}
\`\`\`

The pattern of "do work on an interval, stop when told" is one of the most common patterns in Go services. Health checks, metrics emission, cache eviction, connection keepalives — they all look like this.

**Your task:** Build a \`Heartbeat\` that emits signals at regular intervals, a \`Poll\` function that calls a function periodically and streams results, and a \`CountTicks\` function that waits for exactly n ticks.`,
  code: `package main

import "time"

// Heartbeat returns a channel that receives an empty struct at the given interval.
// It stops emitting (and closes the channel) when the done channel is closed.
func Heartbeat(interval time.Duration, done <-chan struct{}) <-chan struct{} {
	// TODO: Create a ticker, launch a goroutine that sends on each tick
	// Stop and close the output channel when done closes
	return nil
}

// Poll calls fn at the given interval and sends results on the returned channel.
// It stops (and closes the channel) when the done channel is closed.
func Poll(interval time.Duration, fn func() int, done <-chan struct{}) <-chan int {
	// TODO: Similar to Heartbeat, but call fn and send its result
	return nil
}

// CountTicks waits for exactly n ticks at the given interval, then returns n.
func CountTicks(interval time.Duration, n int) int {
	// TODO: Create a ticker, count n ticks, stop the ticker, return n
	return 0
}

var _ = time.NewTicker`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestHeartbeat(t *testing.T) {
	done := make(chan struct{})
	hb := Heartbeat(5*time.Millisecond, done)
	if hb == nil {
		t.Fatal("Heartbeat returned nil channel")
	}

	count := 0
	timeout := time.After(100 * time.Millisecond)
loop:
	for {
		select {
		case _, ok := <-hb:
			if !ok {
				break loop
			}
			count++
			if count >= 5 {
				break loop
			}
		case <-timeout:
			break loop
		}
	}
	close(done)
	if count < 5 {
		t.Errorf("received %d heartbeats, want at least 5", count)
	}
}

func TestHeartbeatStopsOnDone(t *testing.T) {
	done := make(chan struct{})
	hb := Heartbeat(5*time.Millisecond, done)

	// Receive a couple of heartbeats
	<-hb
	<-hb
	close(done)

	// Channel should close soon
	select {
	case _, ok := <-hb:
		// Either got a lingering tick or channel closed — both ok
		if ok {
			// One more at most; then it should close
			select {
			case _, ok2 := <-hb:
				if ok2 {
					// Drain any remaining
					for range hb {
					}
				}
			case <-time.After(100 * time.Millisecond):
				t.Fatal("channel didn't close after done")
			}
		}
	case <-time.After(100 * time.Millisecond):
		t.Fatal("channel didn't close after done signal")
	}
}

func TestPoll(t *testing.T) {
	done := make(chan struct{})
	counter := 0
	fn := func() int {
		counter++
		return counter
	}

	ch := Poll(5*time.Millisecond, fn, done)
	if ch == nil {
		t.Fatal("Poll returned nil channel")
	}

	var results []int
	for i := 0; i < 3; i++ {
		select {
		case v := <-ch:
			results = append(results, v)
		case <-time.After(200 * time.Millisecond):
			t.Fatal("timed out waiting for poll result")
		}
	}
	close(done)

	if len(results) != 3 {
		t.Fatalf("got %d results, want 3", len(results))
	}
	if results[0] != 1 || results[1] != 2 || results[2] != 3 {
		t.Errorf("got %v, want [1 2 3]", results)
	}
}

func TestPollStopsOnDone(t *testing.T) {
	done := make(chan struct{})
	ch := Poll(5*time.Millisecond, func() int { return 1 }, done)
	<-ch
	close(done)

	// Channel should close
	timeout := time.After(100 * time.Millisecond)
	for {
		select {
		case _, ok := <-ch:
			if !ok {
				return // passed
			}
		case <-timeout:
			t.Fatal("Poll channel didn't close after done")
		}
	}
}

func TestCountTicks(t *testing.T) {
	got := CountTicks(5*time.Millisecond, 3)
	if got != 3 {
		t.Errorf("CountTicks(_, 3) = %d, want 3", got)
	}
}

func TestCountTicksOne(t *testing.T) {
	got := CountTicks(5*time.Millisecond, 1)
	if got != 1 {
		t.Errorf("CountTicks(_, 1) = %d, want 1", got)
	}
}`,
  solution: `package main

import "time"

func Heartbeat(interval time.Duration, done <-chan struct{}) <-chan struct{} {
	out := make(chan struct{})
	go func() {
		defer close(out)
		ticker := time.NewTicker(interval)
		defer ticker.Stop()
		for {
			select {
			case <-ticker.C:
				select {
				case out <- struct{}{}:
				case <-done:
					return
				}
			case <-done:
				return
			}
		}
	}()
	return out
}

func Poll(interval time.Duration, fn func() int, done <-chan struct{}) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		ticker := time.NewTicker(interval)
		defer ticker.Stop()
		for {
			select {
			case <-ticker.C:
				val := fn()
				select {
				case out <- val:
				case <-done:
					return
				}
			case <-done:
				return
			}
		}
	}()
	return out
}

func CountTicks(interval time.Duration, n int) int {
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	count := 0
	for range ticker.C {
		count++
		if count >= n {
			return n
		}
	}
	return n
}

var _ = time.NewTicker`,
  hints: [
    'Create a ticker with time.NewTicker(interval) and always defer ticker.Stop(). Use select with ticker.C and done to pick between ticking and shutting down.',
    'For Heartbeat and Poll, use a nested select when sending on the output channel: select { case out <- val: case <-done: return }. This prevents blocking on send when done fires.',
    'CountTicks is the simplest: range over ticker.C, increment a counter, and return when count reaches n.',
  ],
}

export default exercise
