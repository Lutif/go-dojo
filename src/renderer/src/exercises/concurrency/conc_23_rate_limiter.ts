import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_23_rate_limiter',
  title: 'Rate Limiter',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 28,
  description: `APIs don't let you hammer them with 10,000 requests per second — they enforce rate limits. And when YOU'RE the one building the API, you need to protect your servers from being overwhelmed. A rate limiter controls the frequency of operations: "max 10 requests per second" or "one operation every 100ms."

Two common patterns in Go:

**1. Fixed rate** with \`time.Ticker\` — one operation per tick, steady and predictable:
\`\`\`go
limiter := time.NewTicker(100 * time.Millisecond)
defer limiter.Stop()
for _, req := range requests {
    <-limiter.C   // block until next tick
    process(req)  // one request per 100ms
}
\`\`\`

**2. Token bucket** for bursty traffic — allow short bursts, then enforce a steady rate. Picture a bucket that holds N tokens. Each operation takes one token. A background goroutine refills the bucket at a fixed rate. If the bucket is empty, you wait. If it's full, excess tokens are discarded:
\`\`\`go
tokens := make(chan struct{}, burstSize)
// Pre-fill the bucket for initial burst capacity
// Background goroutine refills at steady rate
\`\`\`

The token bucket is what real systems like Nginx, Redis, and AWS API Gateway use under the hood. It's more forgiving than fixed rate because it allows legitimate traffic spikes while still preventing sustained overload.

**Your task:** Build both a fixed-rate \`RateLimiter\` and a burst-capable \`BurstLimiter\`, then use the fixed-rate limiter to process items at a controlled pace.`,
  code: `package main

import "time"

// RateLimiter enforces a fixed rate: one operation per interval.
type RateLimiter struct {
	// TODO: store a *time.Ticker
}

// NewRateLimiter creates a limiter allowing one operation per interval.
func NewRateLimiter(interval time.Duration) *RateLimiter {
	// TODO: create and store a ticker
	return nil
}

// Wait blocks until the next operation is allowed.
func (r *RateLimiter) Wait() {
	// TODO: read from ticker.C
}

// Stop cleans up the rate limiter's resources.
func (r *RateLimiter) Stop() {
	// TODO: stop the ticker
}

// RateLimitedProcess applies fn to each item, rate-limited to one per interval.
// Returns results in the same order as input.
func RateLimitedProcess(items []int, interval time.Duration, fn func(int) int) []int {
	// TODO: create a rate limiter, process each item after waiting
	return nil
}

// BurstLimiter allows an initial burst of operations,
// then rate-limits at one per interval. Uses a token bucket pattern.
type BurstLimiter struct {
	// TODO: tokens channel, ticker, stop channel
}

// NewBurstLimiter creates a limiter with burst capacity.
// burstSize tokens are available immediately. After that, one token
// is added per interval (up to burstSize max).
func NewBurstLimiter(burstSize int, interval time.Duration) *BurstLimiter {
	// TODO: create token channel (buffered to burstSize)
	// Pre-fill with burstSize tokens
	// Launch background goroutine to refill at interval
	return nil
}

// Allow returns true if an operation is allowed right now (non-blocking).
// Consumes one token. Returns false if no tokens available.
func (b *BurstLimiter) Allow() bool {
	// TODO: non-blocking read from tokens channel
	return false
}

// Stop cleans up the burst limiter's resources.
func (b *BurstLimiter) Stop() {
	// TODO: stop ticker, signal background goroutine to exit
}

var _ = time.NewTicker`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestRateLimiter(t *testing.T) {
	rl := NewRateLimiter(50 * time.Millisecond)
	defer rl.Stop()

	start := time.Now()
	for i := 0; i < 3; i++ {
		rl.Wait()
	}
	elapsed := time.Since(start)
	if elapsed < 100*time.Millisecond {
		t.Errorf("3 waits took %v, expected >= 100ms", elapsed)
	}
}

func TestRateLimitedProcess(t *testing.T) {
	items := []int{1, 2, 3}
	got := RateLimitedProcess(items, 10*time.Millisecond, func(x int) int {
		return x * 2
	})
	want := []int{2, 4, 6}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestRateLimitedProcessEmpty(t *testing.T) {
	got := RateLimitedProcess([]int{}, 10*time.Millisecond, func(x int) int { return x })
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestBurstLimiterInitialBurst(t *testing.T) {
	bl := NewBurstLimiter(3, 100*time.Millisecond)
	defer bl.Stop()

	for i := 0; i < 3; i++ {
		if !bl.Allow() {
			t.Errorf("burst request %d should be allowed", i)
		}
	}
	if bl.Allow() {
		t.Error("should be denied after burst exhausted")
	}
}

func TestBurstLimiterRefill(t *testing.T) {
	bl := NewBurstLimiter(1, 50*time.Millisecond)
	defer bl.Stop()

	if !bl.Allow() {
		t.Error("first should be allowed")
	}
	if bl.Allow() {
		t.Error("second should be denied immediately")
	}

	time.Sleep(80 * time.Millisecond)
	if !bl.Allow() {
		t.Error("should be allowed after refill")
	}
}`,
  solution: `package main

import "time"

type RateLimiter struct {
	ticker *time.Ticker
}

func NewRateLimiter(interval time.Duration) *RateLimiter {
	return &RateLimiter{
		ticker: time.NewTicker(interval),
	}
}

func (r *RateLimiter) Wait() {
	<-r.ticker.C
}

func (r *RateLimiter) Stop() {
	r.ticker.Stop()
}

func RateLimitedProcess(items []int, interval time.Duration, fn func(int) int) []int {
	if len(items) == 0 {
		return nil
	}
	rl := NewRateLimiter(interval)
	defer rl.Stop()

	results := make([]int, len(items))
	for i, item := range items {
		rl.Wait()
		results[i] = fn(item)
	}
	return results
}

type BurstLimiter struct {
	tokens chan struct{}
	ticker *time.Ticker
	stop   chan struct{}
}

func NewBurstLimiter(burstSize int, interval time.Duration) *BurstLimiter {
	bl := &BurstLimiter{
		tokens: make(chan struct{}, burstSize),
		ticker: time.NewTicker(interval),
		stop:   make(chan struct{}),
	}

	for i := 0; i < burstSize; i++ {
		bl.tokens <- struct{}{}
	}

	go func() {
		for {
			select {
			case <-bl.ticker.C:
				select {
				case bl.tokens <- struct{}{}:
				default:
				}
			case <-bl.stop:
				return
			}
		}
	}()

	return bl
}

func (b *BurstLimiter) Allow() bool {
	select {
	case <-b.tokens:
		return true
	default:
		return false
	}
}

func (b *BurstLimiter) Stop() {
	b.ticker.Stop()
	close(b.stop)
}`,
  hints: [
    'RateLimiter: wrap a time.NewTicker. Wait() just reads from ticker.C — the ticker blocks until the next interval passes. Simple and elegant.',
    'BurstLimiter: use a buffered channel of struct{} as the token bucket. Pre-fill it with burstSize tokens. Launch a goroutine that adds one token per interval (non-blocking send — discard if bucket is full).',
    'Allow() uses select with default for a non-blocking receive: case <-b.tokens: return true; default: return false. The default case means "no token available right now."',
  ],
}

export default exercise
