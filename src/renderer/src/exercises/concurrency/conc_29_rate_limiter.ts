import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_29_rate_limiter',
  title: 'Rate Limiter',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 29,
  description: `An API that accepts 100 requests per second doesn't help if your client blasts 10,000 at once — you'll get throttled or banned. Rate limiting controls how fast work proceeds, protecting both you and the services you call.

The simplest rate limiter uses a **ticker**: one operation per tick. Call \`Wait()\` before each operation, and the ticker ensures you never exceed the rate.

A more sophisticated approach is the **token bucket**. Imagine a bucket that holds up to N tokens. Each operation consumes one token. A background process adds one token per interval, up to the maximum. This allows short **bursts** (up to N operations instantly) while maintaining a steady average rate:

\`\`\`go
// Token bucket: burst of 3, refill 1 per 100ms
bucket := make(chan struct{}, 3)
// Fill initial tokens
for i := 0; i < 3; i++ {
    bucket <- struct{}{}
}
// Background refill
go func() {
    for range time.Tick(100 * time.Millisecond) {
        select {
        case bucket <- struct{}{}:
        default: // bucket full
        }
    }
}()
\`\`\`

**Your task:** Build a \`RateLimiter\` backed by a ticker, and a \`BurstLimiter\` that implements a token bucket with configurable burst size and refill rate.`,
  code: `package main

import (
	"sync"
	"time"
)

// RateLimiter limits operations to one per interval using a ticker.
type RateLimiter struct {
	// TODO: Add ticker field
}

// NewRateLimiter creates a rate limiter that allows one operation per interval.
func NewRateLimiter(interval time.Duration) *RateLimiter {
	// TODO
	return &RateLimiter{}
}

// Wait blocks until the next tick, rate-limiting the caller.
func (r *RateLimiter) Wait() {
	// TODO
}

// Stop stops the underlying ticker.
func (r *RateLimiter) Stop() {
	// TODO
}

// BurstLimiter implements a token bucket rate limiter.
// Starts with burst tokens. A background goroutine refills one
// token per rate interval, up to max burst.
type BurstLimiter struct {
	// TODO: Add token channel and done channel fields
}

// NewBurstLimiter creates a token bucket with the given refill rate and burst size.
// Starts with burst tokens available. A background goroutine refills tokens.
func NewBurstLimiter(rate time.Duration, burst int) *BurstLimiter {
	// TODO
	return &BurstLimiter{}
}

// Allow is non-blocking: returns true if a token was available, false otherwise.
func (b *BurstLimiter) Allow() bool {
	// TODO
	return false
}

// Wait blocks until a token is available.
func (b *BurstLimiter) Wait() {
	// TODO
}

// Stop stops the background refill goroutine.
func (b *BurstLimiter) Stop() {
	// TODO
}

var _ = sync.Mutex{}
var _ = time.Now`,
  testCode: `package main

import (
	"sync"
	"testing"
	"time"
)

func TestRateLimiter(t *testing.T) {
	interval := 20 * time.Millisecond
	rl := NewRateLimiter(interval)
	defer rl.Stop()

	start := time.Now()
	rl.Wait()
	rl.Wait()
	rl.Wait()
	elapsed := time.Since(start)

	// 3 waits = at least 3 ticks worth of time (first wait includes the initial tick)
	minExpected := 2 * interval
	if elapsed < minExpected {
		t.Errorf("3 operations took %v, want at least %v", elapsed, minExpected)
	}
}

func TestRateLimiterStop(t *testing.T) {
	rl := NewRateLimiter(10 * time.Millisecond)
	rl.Wait()
	rl.Stop()
	// Should not panic after stop
}

func TestBurstLimiterInitialBurst(t *testing.T) {
	bl := NewBurstLimiter(time.Second, 3)
	defer bl.Stop()

	// Should be able to take 3 tokens immediately
	for i := 0; i < 3; i++ {
		if !bl.Allow() {
			t.Errorf("Allow() #%d returned false, want true", i+1)
		}
	}
}

func TestBurstLimiterExhausted(t *testing.T) {
	bl := NewBurstLimiter(time.Second, 1)
	defer bl.Stop()

	if !bl.Allow() {
		t.Fatal("first Allow() should return true")
	}
	if bl.Allow() {
		t.Error("second Allow() should return false (token exhausted)")
	}
}

func TestBurstLimiterRefill(t *testing.T) {
	bl := NewBurstLimiter(15*time.Millisecond, 1)
	defer bl.Stop()

	if !bl.Allow() {
		t.Fatal("first Allow() should return true")
	}
	if bl.Allow() {
		t.Fatal("should be exhausted")
	}

	// Wait for refill
	time.Sleep(30 * time.Millisecond)

	if !bl.Allow() {
		t.Error("Allow() should return true after refill")
	}
}

func TestBurstLimiterWait(t *testing.T) {
	bl := NewBurstLimiter(15*time.Millisecond, 1)
	defer bl.Stop()

	bl.Allow() // exhaust

	start := time.Now()
	bl.Wait() // should block until refill
	elapsed := time.Since(start)

	if elapsed < 10*time.Millisecond {
		t.Errorf("Wait returned too fast (%v), expected to block for ~15ms", elapsed)
	}
}

func TestBurstLimiterNoOverfill(t *testing.T) {
	bl := NewBurstLimiter(5*time.Millisecond, 2)
	defer bl.Stop()

	// Exhaust all tokens
	bl.Allow()
	bl.Allow()

	// Wait long enough for multiple refills
	time.Sleep(50 * time.Millisecond)

	// Should only have burst (2) tokens, not more
	count := 0
	for bl.Allow() {
		count++
		if count > 10 {
			t.Fatal("Allow kept returning true — bucket overflowed")
		}
	}
	if count != 2 {
		t.Errorf("got %d tokens after refill, want 2 (burst size)", count)
	}
}

var _ = sync.Mutex{}`,
  solution: `package main

import (
	"sync"
	"time"
)

type RateLimiter struct {
	ticker *time.Ticker
}

func NewRateLimiter(interval time.Duration) *RateLimiter {
	return &RateLimiter{ticker: time.NewTicker(interval)}
}

func (r *RateLimiter) Wait() {
	<-r.ticker.C
}

func (r *RateLimiter) Stop() {
	r.ticker.Stop()
}

type BurstLimiter struct {
	tokens chan struct{}
	done   chan struct{}
}

func NewBurstLimiter(rate time.Duration, burst int) *BurstLimiter {
	bl := &BurstLimiter{
		tokens: make(chan struct{}, burst),
		done:   make(chan struct{}),
	}

	// Fill initial tokens
	for i := 0; i < burst; i++ {
		bl.tokens <- struct{}{}
	}

	// Background refill
	go func() {
		ticker := time.NewTicker(rate)
		defer ticker.Stop()
		for {
			select {
			case <-bl.done:
				return
			case <-ticker.C:
				select {
				case bl.tokens <- struct{}{}:
				default: // bucket full
				}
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

func (b *BurstLimiter) Wait() {
	<-b.tokens
}

func (b *BurstLimiter) Stop() {
	close(b.done)
}

var _ = sync.Mutex{}
var _ = time.Now`,
  hints: [
    'RateLimiter: wrap a `time.Ticker`. `Wait()` just reads from `ticker.C`. `Stop()` calls `ticker.Stop()`.',
    'BurstLimiter: use `chan struct{}` with capacity = burst as the token bucket. Fill it initially. A background goroutine uses a ticker and tries to send (non-blocking `select` with `default`) to add tokens.',
    'Allow: non-blocking receive from the token channel (use `select` with `default`). Wait: blocking receive from the token channel.',
  ],
}

export default exercise
