import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_19_context_basic',
  title: 'Context Basics',
  category: 'Concurrency',
  subcategory: 'Context',
  difficulty: 'intermediate',
  order: 19,
  description: `You send a search request to Google. But you close the tab after 2 seconds. Should Google's servers keep working on your query? Of course not — that wastes CPU, memory, and network bandwidth on work nobody wants anymore.

\`context.Context\` solves this: it's a **cancellation signal** that flows down through your entire call chain. When the top-level caller cancels, every goroutine holding that context knows to stop. It's Go's answer to "how do I tell a tree of goroutines to shut down gracefully?"

Context is so fundamental that it's the first parameter of almost every function that does I/O or long-running work in production Go. The key mechanism is the \`Done()\` channel — it closes when the context is cancelled, which unblocks any \`select\` waiting on it:

\`\`\`go
func DoWork(ctx context.Context) error {
    select {
    case <-ctx.Done():
        return ctx.Err() // context.Canceled or DeadlineExceeded
    case result := <-expensiveOperation():
        return process(result)
    }
}
\`\`\`

\`context.Background()\` is the root context — it's never cancelled. You derive child contexts from it using \`context.WithCancel\`, \`context.WithTimeout\`, or \`context.WithValue\`. Each child inherits the parent's cancellation: cancel a parent and all its descendants are cancelled too.

**Your task:** Write \`DoWork\` that respects cancellation, \`FirstResponse\` that races goroutines and returns the winner, and \`ChainWork\` that runs sequential steps with cancellation checks between them.`,
  code: `package main

import "context"

// DoWork tries to send the work string on the result channel.
// If the context is cancelled before the send can proceed, it sends
// "cancelled" instead.
func DoWork(ctx context.Context, result chan<- string, work string) {
	// TODO: Use select with ctx.Done() and result <- work
}

// FirstResponse launches one goroutine per query. Each goroutine sends
// its query string on a channel (simulating a response). Return whichever
// responds first and cancel the rest via a derived context.
func FirstResponse(ctx context.Context, queries []string) string {
	// TODO: Create derived context with cancel, launch goroutines,
	// return first result, defer cancel
	return ""
}

// ChainWork executes steps sequentially. Before each step, check if
// ctx is cancelled using a non-blocking select. If cancelled, return
// the completed steps so far and ctx.Err(). If all complete, return
// all steps and nil error.
func ChainWork(ctx context.Context, steps []string) ([]string, error) {
	// TODO: Loop through steps, check ctx.Done() before each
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
			t.Errorf("got %q, want %q", got, "hello")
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
			t.Errorf("got %q, want %q", got, "cancelled")
		}
	case <-time.After(time.Second):
		t.Fatal("timed out waiting for result")
	}
}

func TestDoWorkBufferedChannel(t *testing.T) {
	ctx := context.Background()
	ch := make(chan string, 5)
	DoWork(ctx, ch, "buffered")

	if got := <-ch; got != "buffered" {
		t.Errorf("got %q, want %q", got, "buffered")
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
		t.Errorf("got %q, want %q", got, "only")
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
		t.Error("expected context error, got nil")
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
    'DoWork: use select with two cases. case <-ctx.Done(): sends "cancelled" on result. case result <- work: sends the work string. The select picks whichever is ready.',
    'FirstResponse: create a buffered channel sized to len(queries). Use context.WithCancel to get a derived ctx and cancel func. Launch goroutines, read one result, defer cancel().',
    'ChainWork: before each step, do a non-blocking select: select { case <-ctx.Done(): return completed, ctx.Err(); default: }. The default case means "not cancelled, keep going."',
  ],
}

export default exercise
