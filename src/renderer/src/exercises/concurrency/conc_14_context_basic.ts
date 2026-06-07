import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_14_context_basic',
  title: 'Context Basics',
  category: 'Concurrency',
  subcategory: 'Context',
  difficulty: 'intermediate',
  order: 19,
  description: `You send a search request to Google. But you close the tab after 2 seconds. Should Google's servers keep working on your query? Of course not — that wastes resources.

\`context.Context\` solves this: it's a **cancellation signal** that flows DOWN through your entire call chain. When the top cancels, every goroutine holding that context knows to stop. It's Go's answer to "how do I tell a tree of goroutines to shut down?"

Context is so important that it's the first parameter of almost every function that does I/O or long-running work. You'll see \`ctx context.Context\` everywhere in production Go code.

The key mechanism is the \`Done()\` channel — it closes when the context is cancelled, which unblocks any \`select\` waiting on it:

\`\`\`go
func DoWork(ctx context.Context) error {
    select {
    case <-ctx.Done():
        return ctx.Err()
    case result := <-doExpensiveWork():
        return process(result)
    }
}
\`\`\`

**Your task:** Write functions that respect context cancellation — stopping work early when told to, racing goroutines to find the fastest response, and chaining sequential steps with cancellation checks.`,
  code: `package main

import "context"

// DoWork simulates work. It tries to send the work string on the
// result channel. If the context is cancelled before it can send,
// it sends "cancelled" instead.
func DoWork(ctx context.Context, result chan<- string, work string) {
	// TODO: Use select with ctx.Done() and sending work on result
}

// FirstResponse launches one goroutine per query. Each goroutine
// sends its query string on a channel (simulating a response).
// Return whichever responds first. Cancel the rest via context.
func FirstResponse(ctx context.Context, queries []string) string {
	// TODO: Create a derived context with cancel
	// Launch goroutines, return first result, cancel the rest
	return ""
}

// ChainWork executes steps sequentially. Before each step, check
// if ctx is done. If cancelled mid-chain, return the completed
// steps so far and ctx.Err(). If all complete, return all steps
// and nil error.
func ChainWork(ctx context.Context, steps []string) ([]string, error) {
	// TODO
	return nil, nil
}

var _ = context.Background`,
  testCode: `package main

import (
	"context"
	"testing"
	"time"
)

func TestDoWorkCompletes(t *testing.T) {
	ctx := context.Background()
	ch := make(chan string, 1)
	DoWork(ctx, ch, "hello")

	select {
	case got := <-ch:
		if got != "hello" {
			t.Errorf("got %q, want hello", got)
		}
	case <-time.After(time.Second):
		t.Fatal("timed out waiting for result")
	}
}

func TestDoWorkCancelled(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	cancel() // cancel immediately

	ch := make(chan string, 1)
	DoWork(ctx, ch, "hello")

	select {
	case got := <-ch:
		if got != "cancelled" {
			t.Errorf("got %q, want cancelled", got)
		}
	case <-time.After(time.Second):
		t.Fatal("timed out waiting for result")
	}
}

func TestFirstResponse(t *testing.T) {
	ctx := context.Background()
	queries := []string{"alpha", "beta", "gamma"}
	got := FirstResponse(ctx, queries)

	found := false
	for _, q := range queries {
		if got == q {
			found = true
			break
		}
	}
	if !found {
		t.Errorf("FirstResponse = %q, want one of %v", got, queries)
	}
}

func TestFirstResponseSingle(t *testing.T) {
	ctx := context.Background()
	got := FirstResponse(ctx, []string{"only"})
	if got != "only" {
		t.Errorf("got %q, want only", got)
	}
}

func TestChainWorkAllComplete(t *testing.T) {
	ctx := context.Background()
	steps := []string{"step1", "step2", "step3"}
	got, err := ChainWork(ctx, steps)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if len(got) != 3 {
		t.Fatalf("got %d steps, want 3", len(got))
	}
	for i, s := range steps {
		if got[i] != s {
			t.Errorf("step %d = %q, want %q", i, got[i], s)
		}
	}
}

func TestChainWorkCancelled(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	cancel() // pre-cancel

	steps := []string{"step1", "step2", "step3"}
	got, err := ChainWork(ctx, steps)
	if err == nil {
		t.Error("expected context error")
	}
	if len(got) != 0 {
		t.Errorf("got %d steps, want 0 (cancelled before start)", len(got))
	}
}

func TestChainWorkEmpty(t *testing.T) {
	ctx := context.Background()
	got, err := ChainWork(ctx, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if len(got) != 0 {
		t.Errorf("got %d steps, want 0", len(got))
	}
}`,
  solution: `package main

import "context"

func DoWork(ctx context.Context, result chan<- string, work string) {
	select {
	case <-ctx.Done():
		result <- "cancelled"
	case result <- work:
	}
}

func FirstResponse(ctx context.Context, queries []string) string {
	ctx, cancel := context.WithCancel(ctx)
	defer cancel()

	ch := make(chan string, len(queries))
	for _, q := range queries {
		go func(query string) {
			select {
			case ch <- query:
			case <-ctx.Done():
			}
		}(q)
	}
	return <-ch
}

func ChainWork(ctx context.Context, steps []string) ([]string, error) {
	var completed []string
	for _, step := range steps {
		select {
		case <-ctx.Done():
			return completed, ctx.Err()
		default:
		}
		completed = append(completed, step)
	}
	return completed, nil
}

var _ = context.Background`,
  hints: [
    'DoWork: use select with two cases — case <-ctx.Done(): send "cancelled", and case result <- work: which sends the work string.',
    'FirstResponse: create a buffered channel (size len(queries)), launch one goroutine per query, read one result from the channel, defer cancel() to clean up the rest.',
    'ChainWork: before each step, do a non-blocking select on ctx.Done() with a default case. If Done fires, return completed so far + ctx.Err().',
  ],
}

export default exercise
