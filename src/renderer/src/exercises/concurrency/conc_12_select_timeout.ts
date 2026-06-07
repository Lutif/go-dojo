import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_12_select_timeout',
  title: 'Timeouts & Deadlines',
  category: 'Concurrency',
  subcategory: 'Select',
  difficulty: 'intermediate',
  order: 12,
  description: `Every network call you've ever made could hang forever. A database query, an HTTP request, a DNS lookup — any of them might never return. In production, "waiting forever" is a bug that eats goroutines and memory until your service falls over.

Go's solution is elegant: \`time.After(d)\` returns a channel that receives a single value after duration \`d\`. Put it in a \`select\` alongside your real work, and you get a timeout with zero special APIs:

\`\`\`go
select {
case result := <-slowOperation:
    fmt.Println("got result:", result)
case <-time.After(3 * time.Second):
    fmt.Println("gave up waiting")
}
\`\`\`

The timeout is just another channel competing in the \`select\`. This composability is what makes Go's concurrency model so powerful — timeouts, cancellation, and multiplexing all use the same primitive.

You can also race multiple operations against each other AND a timeout. Launch several goroutines, take whichever finishes first, and bail if none finishes in time. This pattern shows up everywhere: DNS resolution (race UDP and TCP), hedged requests (send the same query to multiple replicas), and speculative execution.

**Your task:** Implement \`WithTimeout\` to wrap a single channel read with a deadline, \`RaceRequests\` to race multiple functions and return the winner, and \`CollectUntil\` to gather values from a channel until a deadline expires.`,
  code: `package main

import "time"

// WithTimeout waits for a value from ch for at most the given timeout duration.
// Returns (value, true) if a value is received in time.
// Returns ("", false) if the timeout fires first.
func WithTimeout(ch <-chan string, timeout time.Duration) (string, bool) {
	// TODO: Use select with ch and time.After(timeout)
	return "", false
}

// RaceRequests launches all functions as goroutines and returns the first
// result. If no function completes before the timeout, returns ("", false).
// Use a buffered channel sized to len(fns) to prevent goroutine leaks.
func RaceRequests(fns []func() string, timeout time.Duration) (string, bool) {
	// TODO: Launch each fn in a goroutine, select on results vs timeout
	return "", false
}

// CollectUntil reads values from ch and collects them until the deadline
// duration expires. Returns whatever was collected (may be empty).
func CollectUntil(ch <-chan int, deadline time.Duration) []int {
	// TODO: Use select with ch and time.After(deadline) in a loop
	return nil
}

var _ = time.After`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestWithTimeoutSuccess(t *testing.T) {
	ch := make(chan string, 1)
	ch <- "hello"
	val, ok := WithTimeout(ch, time.Second)
	if !ok {
		t.Fatal("expected success, got timeout")
	}
	if val != "hello" {
		t.Errorf("got %q, want %q", val, "hello")
	}
}

func TestWithTimeoutExpires(t *testing.T) {
	ch := make(chan string)
	val, ok := WithTimeout(ch, 20*time.Millisecond)
	if ok {
		t.Errorf("expected timeout, got value %q", val)
	}
	if val != "" {
		t.Errorf("got %q on timeout, want empty string", val)
	}
}

func TestWithTimeoutDelayed(t *testing.T) {
	ch := make(chan string, 1)
	go func() {
		time.Sleep(10 * time.Millisecond)
		ch <- "delayed"
	}()
	val, ok := WithTimeout(ch, 500*time.Millisecond)
	if !ok || val != "delayed" {
		t.Errorf("got (%q, %v), want (delayed, true)", val, ok)
	}
}

func TestRaceRequestsSuccess(t *testing.T) {
	fns := []func() string{
		func() string { time.Sleep(10 * time.Millisecond); return "fast" },
		func() string { time.Sleep(50 * time.Millisecond); return "medium" },
		func() string { time.Sleep(100 * time.Millisecond); return "slow" },
	}
	val, ok := RaceRequests(fns, time.Second)
	if !ok {
		t.Fatal("expected a result, got timeout")
	}
	if val != "fast" && val != "medium" && val != "slow" {
		t.Errorf("got unexpected result: %q", val)
	}
}

func TestRaceRequestsTimeout(t *testing.T) {
	fns := []func() string{
		func() string { time.Sleep(500 * time.Millisecond); return "too slow" },
		func() string { time.Sleep(500 * time.Millisecond); return "also slow" },
	}
	val, ok := RaceRequests(fns, 20*time.Millisecond)
	if ok {
		t.Errorf("expected timeout, got %q", val)
	}
}

func TestRaceRequestsSingle(t *testing.T) {
	fns := []func() string{
		func() string { return "only" },
	}
	val, ok := RaceRequests(fns, time.Second)
	if !ok || val != "only" {
		t.Errorf("got (%q, %v), want (only, true)", val, ok)
	}
}

func TestCollectUntil(t *testing.T) {
	ch := make(chan int, 100)
	go func() {
		for i := 1; i <= 100; i++ {
			ch <- i
			time.Sleep(2 * time.Millisecond)
		}
	}()
	got := CollectUntil(ch, 50*time.Millisecond)
	if len(got) == 0 {
		t.Fatal("expected to collect some values")
	}
	// Should have collected some but not all 100
	if len(got) >= 100 {
		t.Errorf("collected %d, expected fewer than 100", len(got))
	}
	// Values should be in order
	for i := 1; i < len(got); i++ {
		if got[i] <= got[i-1] {
			t.Errorf("values not in order at index %d: %d <= %d", i, got[i], got[i-1])
			break
		}
	}
}

func TestCollectUntilEmpty(t *testing.T) {
	ch := make(chan int)
	got := CollectUntil(ch, 20*time.Millisecond)
	if len(got) != 0 {
		t.Errorf("expected empty, got %v", got)
	}
}`,
  solution: `package main

import "time"

func WithTimeout(ch <-chan string, timeout time.Duration) (string, bool) {
	select {
	case val := <-ch:
		return val, true
	case <-time.After(timeout):
		return "", false
	}
}

func RaceRequests(fns []func() string, timeout time.Duration) (string, bool) {
	ch := make(chan string, len(fns))
	for _, fn := range fns {
		go func(f func() string) {
			ch <- f()
		}(fn)
	}
	select {
	case result := <-ch:
		return result, true
	case <-time.After(timeout):
		return "", false
	}
}

func CollectUntil(ch <-chan int, deadline time.Duration) []int {
	var result []int
	timer := time.After(deadline)
	for {
		select {
		case v := <-ch:
			result = append(result, v)
		case <-timer:
			return result
		}
	}
}

var _ = time.After`,
  hints: [
    'WithTimeout: use select with two cases — case val := <-ch for the value, and case <-time.After(timeout) for the deadline.',
    'RaceRequests: create a buffered channel with capacity len(fns). Launch each function in a goroutine that sends its result. Select between the result channel and time.After.',
    'CollectUntil: store time.After(deadline) in a variable BEFORE the loop. In the loop, select between receiving from ch and the timer channel. Return the slice when the timer fires.',
  ],
}

export default exercise
