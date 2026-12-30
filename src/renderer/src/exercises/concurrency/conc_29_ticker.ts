import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_29_ticker',
  title: 'Ticker',
  category: 'Concurrency',
  subcategory: 'Select',
  difficulty: 'intermediate',
  order: 11,
  description: `A heartbeat monitor doesn't check your pulse once -- it checks every second, forever. \`time.NewTicker(interval)\` creates a channel that receives a tick at regular intervals. It's your go-to for periodic tasks: health checks, polling, metrics collection, progress reporting.

Important: always \`defer ticker.Stop()\` to release resources. An un-stopped ticker leaks a goroutine internally.

\`\`\`go
ticker := time.NewTicker(100 * time.Millisecond)
defer ticker.Stop()
for range ticker.C {
    // runs every 100ms
}
\`\`\`

But an infinite loop isn't usually what you want. Combine ticker with a \`done\` channel in a \`select\` to make stoppable periodic workers. This is the standard pattern for background tasks that need a clean shutdown signal.

**Your task:** build periodic workers -- a heartbeat emitter, a polling function caller, and a simple tick counter.`,
  code: `package main

import "time"

// Heartbeat sends an empty struct on the returned channel at the given interval.
// Stops when done is closed. Closes the output channel when stopping.
func Heartbeat(interval time.Duration, done <-chan struct{}) <-chan struct{} {
	// TODO: Launch a goroutine with a ticker
	// Select on ticker.C and done
	// Remember: defer ticker.Stop()
	return nil
}

// Poll calls check() at each interval and sends the result on the returned channel.
// Stops when done is closed. Closes the output channel when stopping.
func Poll(interval time.Duration, check func() int, done <-chan struct{}) <-chan int {
	// TODO: Similar to Heartbeat, but call check() on each tick
	return nil
}

// CountTicks counts ticks until max is reached, then returns max.
// Use a ticker and a counter in a for loop.
func CountTicks(interval time.Duration, max int) int {
	// TODO: Create a ticker, count ticks until max
	return 0
}`,
  testCode: `package main

import (
	"sync/atomic"
	"testing"
	"time"
)

func TestHeartbeatProduces(t *testing.T) {
	done := make(chan struct{})
	hb := Heartbeat(5*time.Millisecond, done)

	count := 0
	timeout := time.After(500 * time.Millisecond)
	for count < 3 {
		select {
		case _, ok := <-hb:
			if !ok {
				t.Fatal("heartbeat channel closed prematurely")
			}
			count++
		case <-timeout:
			t.Fatalf("timed out after %d heartbeats, want at least 3", count)
		}
	}
	close(done)

	// Verify the channel eventually closes
	select {
	case _, ok := <-hb:
		if ok {
			// Got one more beat, that's fine, but it should close soon
			select {
			case _, ok2 := <-hb:
				if ok2 {
					// One more is acceptable due to timing
				}
			case <-time.After(200 * time.Millisecond):
			}
		}
	case <-time.After(200 * time.Millisecond):
	}
}

func TestHeartbeatStops(t *testing.T) {
	done := make(chan struct{})
	hb := Heartbeat(5*time.Millisecond, done)

	// Read one beat
	select {
	case <-hb:
	case <-time.After(500 * time.Millisecond):
		t.Fatal("timed out waiting for first heartbeat")
	}

	close(done)
	// Drain any remaining beats and wait for close
	deadline := time.After(500 * time.Millisecond)
	for {
		select {
		case _, ok := <-hb:
			if !ok {
				return // channel closed, success
			}
		case <-deadline:
			t.Fatal("heartbeat channel was not closed after done signal")
		}
	}
}

func TestPoll(t *testing.T) {
	var counter int64
	check := func() int {
		return int(atomic.AddInt64(&counter, 1))
	}

	done := make(chan struct{})
	results := Poll(5*time.Millisecond, check, done)

	var got []int
	timeout := time.After(500 * time.Millisecond)
	for len(got) < 3 {
		select {
		case v, ok := <-results:
			if !ok {
				t.Fatal("poll channel closed prematurely")
			}
			got = append(got, v)
		case <-timeout:
			t.Fatalf("timed out after %d poll results, want at least 3", len(got))
		}
	}
	close(done)

	// Values should be sequential since counter increments
	for i, v := range got {
		if v != i+1 {
			t.Errorf("got[%d] = %d, want %d", i, v, i+1)
		}
	}
}

func TestPollStops(t *testing.T) {
	check := func() int { return 1 }

	done := make(chan struct{})
	results := Poll(5*time.Millisecond, check, done)

	select {
	case <-results:
	case <-time.After(500 * time.Millisecond):
		t.Fatal("timed out waiting for first poll result")
	}

	close(done)
	deadline := time.After(500 * time.Millisecond)
	for {
		select {
		case _, ok := <-results:
			if !ok {
				return // closed, success
			}
		case <-deadline:
			t.Fatal("poll channel was not closed after done signal")
		}
	}
}

func TestCountTicks(t *testing.T) {
	got := CountTicks(1*time.Millisecond, 5)
	if got != 5 {
		t.Errorf("got %d, want 5", got)
	}
}

func TestCountTicksOne(t *testing.T) {
	got := CountTicks(1*time.Millisecond, 1)
	if got != 1 {
		t.Errorf("got %d, want 1", got)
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
				out <- struct{}{}
			case <-done:
				return
			}
		}
	}()
	return out
}

func Poll(interval time.Duration, check func() int, done <-chan struct{}) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		ticker := time.NewTicker(interval)
		defer ticker.Stop()
		for {
			select {
			case <-ticker.C:
				out <- check()
			case <-done:
				return
			}
		}
	}()
	return out
}

func CountTicks(interval time.Duration, max int) int {
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	count := 0
	for range ticker.C {
		count++
		if count >= max {
			return count
		}
	}
	return count
}`,
  hints: [
    'Heartbeat: create a goroutine with time.NewTicker. Select on ticker.C (send to output) and done (return). Defer both ticker.Stop() and close(out).',
    'Poll: same pattern as Heartbeat, but call check() on each tick and send the result instead of an empty struct.',
    'CountTicks: create a ticker, loop over ticker.C with a counter. Return when count reaches max. No goroutine needed.',
  ],
}

export default exercise
