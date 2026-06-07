import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_16_context_timeout',
  title: 'Context Timeout',
  category: 'Concurrency',
  subcategory: 'Context',
  difficulty: 'intermediate',
  order: 21,
  description: `"You have 30 seconds to respond or I'm hanging up." That's \`context.WithTimeout\` — an automatic cancel that fires after a duration. Perfect for API calls, database queries, any operation where you need an upper bound on how long you'll wait.

Under the hood, \`WithTimeout(parent, d)\` is just \`WithDeadline(parent, time.Now().Add(d))\`. You can check how much time remains with \`ctx.Deadline()\`. When the timeout fires, \`ctx.Err()\` returns \`context.DeadlineExceeded\` — distinct from \`context.Canceled\` so you can tell the difference between "timed out" and "someone cancelled me."

\`\`\`go
ctx, cancel := context.WithTimeout(parentCtx, 5*time.Second)
defer cancel() // always defer cancel!
\`\`\`

Even with a timeout, you still \`defer cancel()\`. Why? If your operation finishes early, the cancel releases the timer resources immediately instead of letting them linger until the timeout expires.

**Your task:** Build a slow operation that respects timeouts, a retry-with-timeout wrapper, and a function that reports remaining time on a context.`,
  code: `package main

import (
	"context"
	"time"
)

// SlowOperation simulates work that takes the given duration.
// If the context expires first, return ("", ctx.Err()).
// If the work completes first, return ("done", nil).
func SlowOperation(ctx context.Context, duration time.Duration) (string, error) {
	// TODO: Use select with time.After(duration) and ctx.Done()
	return "", nil
}

// WithRetryTimeout retries work up to maxRetries times within
// the overall timeout. Creates a context with the timeout.
// Returns nil on first success, context error if timeout,
// or last work error if all retries fail within time.
func WithRetryTimeout(timeout time.Duration, maxRetries int, work func() error) error {
	// TODO
	return nil
}

// RemainingTime returns how much time is left on the context's
// deadline. Returns -1 if no deadline is set.
func RemainingTime(ctx context.Context) time.Duration {
	// TODO: Use ctx.Deadline()
	return 0
}

var _ = context.Background
var _ = time.Second`,
  testCode: `package main

import (
	"context"
	"errors"
	"testing"
	"time"
)

func TestSlowOperationCompletes(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), time.Second)
	defer cancel()
	got, err := SlowOperation(ctx, 5*time.Millisecond)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if got != "done" {
		t.Errorf("got %q, want done", got)
	}
}

func TestSlowOperationTimesOut(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Millisecond)
	defer cancel()
	_, err := SlowOperation(ctx, time.Second)
	if err == nil {
		t.Error("expected timeout error")
	}
	if !errors.Is(err, context.DeadlineExceeded) {
		t.Errorf("got %v, want DeadlineExceeded", err)
	}
}

func TestSlowOperationAlreadyCancelled(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	_, err := SlowOperation(ctx, time.Second)
	if err == nil {
		t.Error("expected error for cancelled context")
	}
}

func TestWithRetryTimeoutSucceeds(t *testing.T) {
	calls := 0
	err := WithRetryTimeout(time.Second, 5, func() error {
		calls++
		if calls < 3 {
			return errors.New("not yet")
		}
		return nil
	})
	if err != nil {
		t.Errorf("expected nil, got %v", err)
	}
	if calls != 3 {
		t.Errorf("expected 3 calls, got %d", calls)
	}
}

func TestWithRetryTimeoutExpires(t *testing.T) {
	err := WithRetryTimeout(50*time.Millisecond, 100, func() error {
		time.Sleep(20 * time.Millisecond)
		return errors.New("always fails")
	})
	if err == nil {
		t.Error("expected timeout error")
	}
}

func TestWithRetryTimeoutAllFail(t *testing.T) {
	err := WithRetryTimeout(time.Second, 3, func() error {
		return errors.New("fail")
	})
	if err == nil {
		t.Error("expected error when all retries fail")
	}
}

func TestRemainingTimeWithDeadline(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), time.Second)
	defer cancel()
	remaining := RemainingTime(ctx)
	if remaining <= 0 || remaining > time.Second {
		t.Errorf("remaining = %v, expected between 0 and 1s", remaining)
	}
}

func TestRemainingTimeNoDeadline(t *testing.T) {
	ctx := context.Background()
	remaining := RemainingTime(ctx)
	if remaining != -1 {
		t.Errorf("remaining = %v, want -1 for no deadline", remaining)
	}
}`,
  solution: `package main

import (
	"context"
	"time"
)

func SlowOperation(ctx context.Context, duration time.Duration) (string, error) {
	select {
	case <-time.After(duration):
		return "done", nil
	case <-ctx.Done():
		return "", ctx.Err()
	}
}

func WithRetryTimeout(timeout time.Duration, maxRetries int, work func() error) error {
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	defer cancel()

	var lastErr error
	for i := 0; i < maxRetries; i++ {
		select {
		case <-ctx.Done():
			return ctx.Err()
		default:
		}
		lastErr = work()
		if lastErr == nil {
			return nil
		}
	}
	return lastErr
}

func RemainingTime(ctx context.Context) time.Duration {
	deadline, ok := ctx.Deadline()
	if !ok {
		return -1
	}
	remaining := time.Until(deadline)
	if remaining < 0 {
		return 0
	}
	return remaining
}

var _ = context.Background
var _ = time.Second`,
  hints: [
    'SlowOperation: select between <-time.After(duration) returning ("done", nil) and <-ctx.Done() returning ("", ctx.Err()).',
    'WithRetryTimeout: create a context with timeout. Loop up to maxRetries, checking ctx.Done() before each attempt. Return nil on success, ctx.Err() on timeout, or last error if all retries fail.',
    'RemainingTime: use deadline, ok := ctx.Deadline(). If !ok, return -1. Otherwise return time.Until(deadline), clamped to 0 minimum.',
  ],
}

export default exercise
