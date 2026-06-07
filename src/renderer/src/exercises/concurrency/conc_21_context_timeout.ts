import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_21_context_timeout',
  title: 'Context Timeout',
  category: 'Concurrency',
  subcategory: 'Context',
  difficulty: 'intermediate',
  order: 21,
  description: `Imagine calling a restaurant to place a takeout order. You'll wait on hold for a few minutes, but not forever — after 5 minutes you hang up and try somewhere else. That's exactly what \`context.WithTimeout\` does for your goroutines.

\`context.WithTimeout\` and \`context.WithDeadline\` create contexts that **automatically cancel** after a duration or at a specific wall-clock time. When the timer fires, the \`Done()\` channel closes and \`ctx.Err()\` returns \`context.DeadlineExceeded\`. This is essential for API calls, database queries, and any operation that shouldn't run forever.

\`\`\`go
ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
defer cancel() // always defer cancel to free resources

select {
case result := <-slowOperation():
    fmt.Println(result)
case <-ctx.Done():
    fmt.Println("timed out:", ctx.Err())
}
\`\`\`

You can also inspect how much time remains using \`ctx.Deadline()\`, which returns the absolute deadline and a boolean indicating whether one is set.

**Your task:** Implement \`SlowOp\` that races a work channel against a context deadline, \`RetryWithTimeout\` that retries a failing function until it succeeds or a timeout expires, and \`TimeRemaining\` that reports how much time is left on a context.`,
  code: `package main

import (
	"context"
	"time"
)

// SlowOp waits for a value from the work channel, but respects the
// context deadline. If ctx expires before work arrives, return ("", ctx.Err()).
// If work arrives first, return (value, nil).
func SlowOp(ctx context.Context, work <-chan string) (string, error) {
	// TODO: Use select to race ctx.Done() against receiving from work
	return "", nil
}

// RetryWithTimeout retries fn at the given interval until it succeeds
// or the timeout expires. Uses context.WithTimeout internally.
// Returns the first success or the last error encountered.
func RetryWithTimeout(fn func() (string, error), timeout time.Duration, interval time.Duration) (string, error) {
	// TODO: Create a context with timeout, loop calling fn with interval sleeps
	return "", nil
}

// TimeRemaining returns the duration until ctx's deadline.
// If no deadline is set, return -1.
func TimeRemaining(ctx context.Context) time.Duration {
	// TODO: Use ctx.Deadline()
	return 0
}

var _ = context.Background
var _ = time.Now`,
  testCode: `package main

import (
	"context"
	"errors"
	"testing"
	"time"
)

func TestSlowOpSuccess(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()

	work := make(chan string, 1)
	work <- "done"

	val, err := SlowOp(ctx, work)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if val != "done" {
		t.Errorf("got %q, want %q", val, "done")
	}
}

func TestSlowOpTimeout(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Millisecond)
	defer cancel()

	work := make(chan string) // unbuffered, nobody sends

	val, err := SlowOp(ctx, work)
	if err == nil {
		t.Fatal("expected error, got nil")
	}
	if !errors.Is(err, context.DeadlineExceeded) {
		t.Errorf("got error %v, want DeadlineExceeded", err)
	}
	if val != "" {
		t.Errorf("got value %q, want empty string", val)
	}
}

func TestSlowOpAlreadyCancelled(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	cancel()

	work := make(chan string, 1)
	work <- "data"

	// Context already cancelled — behaviour depends on select scheduling.
	// Either result is acceptable as long as no panic or hang.
	_, _ = SlowOp(ctx, work)
}

func TestRetryWithTimeoutSuccess(t *testing.T) {
	attempts := 0
	fn := func() (string, error) {
		attempts++
		if attempts < 3 {
			return "", errors.New("not yet")
		}
		return "success", nil
	}

	val, err := RetryWithTimeout(fn, 2*time.Second, 10*time.Millisecond)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if val != "success" {
		t.Errorf("got %q, want %q", val, "success")
	}
	if attempts < 3 {
		t.Errorf("expected at least 3 attempts, got %d", attempts)
	}
}

func TestRetryWithTimeoutAllFail(t *testing.T) {
	fn := func() (string, error) {
		return "", errors.New("always fail")
	}

	val, err := RetryWithTimeout(fn, 50*time.Millisecond, 10*time.Millisecond)
	if err == nil {
		t.Fatal("expected error, got nil")
	}
	if val != "" {
		t.Errorf("got value %q, want empty string", val)
	}
}

func TestRetryWithTimeoutFirstAttemptSucceeds(t *testing.T) {
	fn := func() (string, error) {
		return "instant", nil
	}

	val, err := RetryWithTimeout(fn, time.Second, 10*time.Millisecond)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if val != "instant" {
		t.Errorf("got %q, want %q", val, "instant")
	}
}

func TestTimeRemaining(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), time.Second)
	defer cancel()

	remaining := TimeRemaining(ctx)
	if remaining <= 0 || remaining > time.Second {
		t.Errorf("remaining = %v, want between 0 and 1s", remaining)
	}
}

func TestTimeRemainingNoDeadline(t *testing.T) {
	ctx := context.Background()
	remaining := TimeRemaining(ctx)
	if remaining != -1 {
		t.Errorf("got %v, want -1 for no deadline", remaining)
	}
}`,
  solution: `package main

import (
	"context"
	"time"
)

func SlowOp(ctx context.Context, work <-chan string) (string, error) {
	select {
	case <-ctx.Done():
		return "", ctx.Err()
	case val := <-work:
		return val, nil
	}
}

func RetryWithTimeout(fn func() (string, error), timeout time.Duration, interval time.Duration) (string, error) {
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	defer cancel()

	var lastErr error
	for {
		val, err := fn()
		if err == nil {
			return val, nil
		}
		lastErr = err

		select {
		case <-ctx.Done():
			return "", lastErr
		case <-time.After(interval):
		}
	}
}

func TimeRemaining(ctx context.Context) time.Duration {
	deadline, ok := ctx.Deadline()
	if !ok {
		return -1
	}
	return time.Until(deadline)
}

var _ = context.Background
var _ = time.Now`,
  hints: [
    'SlowOp: use a select with two cases — `case <-ctx.Done()` returns the context error, and `case val := <-work` returns the value.',
    'RetryWithTimeout: create a context.WithTimeout internally. In a loop, call fn first. If it fails, select on ctx.Done() vs time.After(interval) to wait between retries.',
    'TimeRemaining: call ctx.Deadline() which returns (deadline time.Time, ok bool). If ok is false, return -1. Otherwise return time.Until(deadline).',
  ],
}

export default exercise
