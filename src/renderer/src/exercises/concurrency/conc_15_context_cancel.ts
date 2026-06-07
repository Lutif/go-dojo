import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_15_context_cancel',
  title: 'Context Cancel',
  category: 'Concurrency',
  subcategory: 'Context',
  difficulty: 'intermediate',
  order: 20,
  description: `\`context.WithCancel\` gives you a big red button. Press it (call \`cancel()\`) and every goroutine watching that context wakes up and knows to stop. Even better, cancellation **cascades**: if a parent context is cancelled, ALL child contexts are cancelled too. It's a tree of cancellation.

The critical rule: **ALWAYS \`defer cancel()\`** even if you think the context will be cancelled some other way. This prevents resource leaks. The cancel function is idempotent — calling it multiple times is harmless, but forgetting to call it leaks goroutines.

\`\`\`go
ctx, cancel := context.WithCancel(parentCtx)
defer cancel() // ALWAYS do this
\`\`\`

This pattern shows up constantly: you spin up goroutines that produce values on a channel, and you use cancellation to tell them "I've got what I need, you can stop now." Without cancellation, those goroutines would run forever — a goroutine leak.

**Your task:** Build a generator that produces infinite integers until cancelled, a function that takes exactly N values then stops the generator, and a concurrent search that returns the first result.`,
  code: `package main

import (
	"context"
	"math/rand"
	"time"
)

// Generate sends integers 0, 1, 2, ... on the returned channel
// until ctx is cancelled. Closes the channel when stopping.
func Generate(ctx context.Context) <-chan int {
	// TODO: Create channel, launch goroutine, send incrementing ints
	// Stop and close channel when ctx.Done() fires
	return nil
}

// TakeUntilCancel reads values from in. After collecting n values,
// it returns them. Create a derived context with cancel to stop
// the source.
func TakeUntilCancel(ctx context.Context, in <-chan int, n int) []int {
	// TODO
	return nil
}

// SearchAll launches one goroutine per query. Each goroutine
// "searches" by sleeping a random 1-5ms then sends its query
// string on a result channel. Return the first result.
// Cancel remaining goroutines using context.
func SearchAll(queries []string) string {
	// TODO: Use context.WithCancel(context.Background())
	return ""
}

var _ = context.Background
var _ = rand.Intn
var _ = time.Millisecond`,
  testCode: `package main

import (
	"context"
	"testing"
	"time"
)

func TestGenerateProducesSequence(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	ch := Generate(ctx)
	for i := 0; i < 5; i++ {
		select {
		case v := <-ch:
			if v != i {
				t.Errorf("got %d, want %d", v, i)
			}
		case <-time.After(time.Second):
			t.Fatalf("timed out waiting for value %d", i)
		}
	}
}

func TestGenerateStopsOnCancel(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	ch := Generate(ctx)

	// Read a few values
	<-ch
	<-ch
	cancel()

	// Channel should close eventually
	time.Sleep(10 * time.Millisecond)
	drained := 0
	for range ch {
		drained++
		if drained > 5 {
			t.Fatal("channel should have closed after cancel")
		}
	}
}

func TestTakeUntilCancel(t *testing.T) {
	ctx := context.Background()
	ctx, cancel := context.WithCancel(ctx)
	defer cancel()

	ch := Generate(ctx)
	got := TakeUntilCancel(ctx, ch, 10)
	if len(got) != 10 {
		t.Fatalf("got %d values, want 10", len(got))
	}
	for i, v := range got {
		if v != i {
			t.Errorf("got[%d] = %d, want %d", i, v, i)
		}
	}
}

func TestTakeUntilCancelSmall(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	ch := Generate(ctx)
	got := TakeUntilCancel(ctx, ch, 1)
	if len(got) != 1 || got[0] != 0 {
		t.Errorf("got %v, want [0]", got)
	}
}

func TestSearchAllReturnsOneQuery(t *testing.T) {
	queries := []string{"alpha", "beta", "gamma", "delta"}
	got := SearchAll(queries)

	found := false
	for _, q := range queries {
		if got == q {
			found = true
			break
		}
	}
	if !found {
		t.Errorf("SearchAll = %q, want one of %v", got, queries)
	}
}

func TestSearchAllSingle(t *testing.T) {
	got := SearchAll([]string{"only"})
	if got != "only" {
		t.Errorf("got %q, want only", got)
	}
}`,
  solution: `package main

import (
	"context"
	"math/rand"
	"time"
)

func Generate(ctx context.Context) <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		i := 0
		for {
			select {
			case <-ctx.Done():
				return
			case ch <- i:
				i++
			}
		}
	}()
	return ch
}

func TakeUntilCancel(ctx context.Context, in <-chan int, n int) []int {
	result := make([]int, 0, n)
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

func SearchAll(queries []string) string {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	ch := make(chan string, len(queries))
	for _, q := range queries {
		go func(query string) {
			time.Sleep(time.Duration(1+rand.Intn(5)) * time.Millisecond)
			select {
			case ch <- query:
			case <-ctx.Done():
			}
		}(q)
	}
	return <-ch
}

var _ = context.Background
var _ = rand.Intn
var _ = time.Millisecond`,
  hints: [
    'Generate: create an unbuffered channel, launch a goroutine that selects between ctx.Done() (return) and ch <- i (send and increment). Defer close(ch).',
    'TakeUntilCancel: loop n times, each time selecting between <-in and <-ctx.Done(). Collect values into a slice.',
    'SearchAll: use context.WithCancel(context.Background()). Launch goroutines that sleep a random 1-5ms then send. Read one result, defer cancel() to stop the rest.',
  ],
}

export default exercise
