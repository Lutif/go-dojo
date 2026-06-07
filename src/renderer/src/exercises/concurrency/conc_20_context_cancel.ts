import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_20_context_cancel',
  title: 'Context Cancellation',
  category: 'Concurrency',
  subcategory: 'Context',
  difficulty: 'intermediate',
  order: 20,
  description: `Imagine you're a manager who just cancelled a project. You tell your team leads, who tell their developers, who stop their contractors. The cancellation cascades down the entire org chart. That's exactly how \`context.WithCancel\` works.

\`context.WithCancel(parent)\` creates a derived context and a cancel function. Calling \`cancel()\` closes the \`Done()\` channel for that context AND every context derived from it. This creates a tree of cancellation — cancel the parent and all children stop. It's how Go manages the lifecycle of complex concurrent operations:

\`\`\`go
ctx, cancel := context.WithCancel(parentCtx)
defer cancel() // always defer cancel to avoid resource leaks

go worker(ctx) // worker checks ctx.Done() to know when to stop
\`\`\`

The most common pattern is a **generator** — a goroutine that produces values on a channel indefinitely until its context is cancelled. The consumer controls the generator's lifetime by cancelling the context. No shared state, no "stop" channels to manage — just context cancellation flowing through the \`select\`.

Another powerful pattern is **racing with cancellation**: launch multiple goroutines to solve the same problem, take the first result, and cancel the rest. The cancelled goroutines check \`ctx.Done()\` and exit cleanly, freeing their resources.

**Your task:** Build a \`Generate\` function that produces an infinite sequence until cancelled, \`TakeN\` that reads exactly n values from a channel (respecting cancellation), and \`SearchFirst\` that races parallel searches and returns the winner.`,
  code: `package main

import "context"

// Generate returns a channel that emits 1, 2, 3, ... until ctx is cancelled.
// The goroutine must check ctx.Done() via select on each send to exit cleanly.
func Generate(ctx context.Context) <-chan int {
	// TODO: Create a channel, launch a goroutine that sends incrementing
	// values, checking ctx.Done() on each iteration
	return nil
}

// TakeN reads up to n values from in, respecting ctx cancellation.
// If ctx is cancelled before n values are read, return what was collected.
func TakeN(ctx context.Context, in <-chan int, n int) []int {
	// TODO: Loop n times, select between in and ctx.Done()
	return nil
}

// SearchFirst launches parallel searches and returns the first result.
// Each search is a function that takes a context and query, returning a result.
// Cancel remaining searches once the first completes.
func SearchFirst(ctx context.Context, queries []string, search func(ctx context.Context, query string) string) string {
	// TODO: Create derived context with cancel, launch goroutines,
	// return first result, cancel the rest
	return ""
}

var _ = context.Background`,
  testCode: `package main

import (
	"context"
	"testing"
	"time"
)

func TestGenerate(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	ch := Generate(ctx)
	if ch == nil {
		t.Fatal("Generate returned nil channel")
	}

	var got []int
	for i := 0; i < 5; i++ {
		select {
		case v := <-ch:
			got = append(got, v)
		case <-time.After(time.Second):
			t.Fatal("timed out waiting for value")
		}
	}
	cancel()

	want := []int{1, 2, 3, 4, 5}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}

	// After cancel, channel should eventually stop producing
	time.Sleep(20 * time.Millisecond)
	// Drain any buffered values
	drained := 0
	for {
		select {
		case <-ch:
			drained++
			if drained > 100 {
				t.Fatal("channel still producing after cancel")
			}
		default:
			goto done
		}
	}
done:
}

func TestGenerateClosesOnCancel(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	ch := Generate(ctx)
	<-ch // read one value
	cancel()

	// Channel should close or stop producing
	timeout := time.After(500 * time.Millisecond)
	for {
		select {
		case _, ok := <-ch:
			if !ok {
				return // channel closed, great
			}
			// Got a lingering value, keep draining
		case <-timeout:
			// Stopped producing even if not closed — acceptable
			return
		}
	}
}

func TestTakeN(t *testing.T) {
	ctx := context.Background()
	genCtx, genCancel := context.WithCancel(ctx)
	defer genCancel()
	ch := Generate(genCtx)

	got := TakeN(ctx, ch, 5)
	if len(got) != 5 {
		t.Fatalf("got %d values, want 5", len(got))
	}
	want := []int{1, 2, 3, 4, 5}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestTakeNCancelledEarly(t *testing.T) {
	genCtx, genCancel := context.WithCancel(context.Background())
	defer genCancel()
	ch := Generate(genCtx)

	ctx, cancel := context.WithCancel(context.Background())
	// Read 2 values then cancel
	go func() {
		time.Sleep(20 * time.Millisecond)
		cancel()
	}()

	got := TakeN(ctx, ch, 1000)
	// Should have fewer than 1000 values due to cancellation
	if len(got) >= 1000 {
		t.Errorf("got %d values, expected fewer due to cancellation", len(got))
	}
}

func TestTakeNZero(t *testing.T) {
	ctx := context.Background()
	ch := make(chan int, 5)
	ch <- 1
	got := TakeN(ctx, ch, 0)
	if len(got) != 0 {
		t.Errorf("TakeN(_, _, 0) got %d values, want 0", len(got))
	}
}

func TestSearchFirst(t *testing.T) {
	ctx := context.Background()
	queries := []string{"alpha", "beta", "gamma"}
	search := func(ctx context.Context, query string) string {
		return "result-" + query
	}

	got := SearchFirst(ctx, queries, search)
	valid := false
	for _, q := range queries {
		if got == "result-"+q {
			valid = true
			break
		}
	}
	if !valid {
		t.Errorf("SearchFirst = %q, want result-{alpha|beta|gamma}", got)
	}
}

func TestSearchFirstSingle(t *testing.T) {
	ctx := context.Background()
	got := SearchFirst(ctx, []string{"only"}, func(ctx context.Context, q string) string {
		return "found-" + q
	})
	if got != "found-only" {
		t.Errorf("got %q, want %q", got, "found-only")
	}
}

func TestSearchFirstRespectsCtx(t *testing.T) {
	ctx := context.Background()
	queries := []string{"fast", "slow"}
	search := func(ctx context.Context, query string) string {
		if query == "slow" {
			select {
			case <-ctx.Done():
				return "cancelled"
			case <-time.After(time.Second):
				return "too-late"
			}
		}
		return "result-" + query
	}

	got := SearchFirst(ctx, queries, search)
	if got != "result-fast" && got != "cancelled" {
		// fast should win
		t.Errorf("got %q, want result-fast", got)
	}
}`,
  solution: `package main

import "context"

func Generate(ctx context.Context) <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		n := 0
		for {
			n++
			select {
			case ch <- n:
			case <-ctx.Done():
				return
			}
		}
	}()
	return ch
}

func TakeN(ctx context.Context, in <-chan int, n int) []int {
	var result []int
	for i := 0; i < n; i++ {
		select {
		case v, ok := <-in:
			if !ok {
				return result
			}
			result = append(result, v)
		case <-ctx.Done():
			return result
		}
	}
	return result
}

func SearchFirst(ctx context.Context, queries []string, search func(ctx context.Context, query string) string) string {
	ctx, cancel := context.WithCancel(ctx)
	defer cancel()

	ch := make(chan string, len(queries))
	for _, q := range queries {
		go func(query string) {
			result := search(ctx, query)
			select {
			case ch <- result:
			case <-ctx.Done():
			}
		}(q)
	}
	return <-ch
}

var _ = context.Background`,
  hints: [
    'Generate: create a channel, launch a goroutine with defer close(ch). Use a counter starting at 0, increment it, then select between ch <- n and <-ctx.Done().',
    'TakeN: loop n times. In each iteration, select between reading from in (append to result) and <-ctx.Done() (return early). Also handle channel closure with the ok check.',
    'SearchFirst: use context.WithCancel to get a derived context. Launch goroutines that call search(ctx, query) and send results on a buffered channel. Read one result, defer cancel() to stop the rest.',
  ],
}

export default exercise
