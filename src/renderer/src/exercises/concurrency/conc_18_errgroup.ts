import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_18_errgroup',
  title: 'Error Group',
  category: 'Concurrency',
  subcategory: 'Sync Primitives',
  difficulty: 'advanced',
  order: 18,
  description: `You launch 10 goroutines to fetch data from 10 different services. Three fail. What error do you report? How do you wait for all of them? How do you avoid losing errors in the chaos of concurrent execution?

The ErrGroup pattern solves this elegantly: launch goroutines with \`Go(fn)\`, then call \`Wait()\` to block until all finish. If any goroutine returned an error, \`Wait()\` returns the first one. This is exactly what \`golang.org/x/sync/errgroup\` provides — and you're going to build it from scratch using \`sync.WaitGroup\` and \`sync.Once\`.

The key insight is that \`sync.Once\` captures only the first error. Even if multiple goroutines fail, only the first error is saved — subsequent errors are silently discarded. This is usually the right behavior: the first error is the root cause, and later errors are often cascading failures.

\`\`\`go
var g ErrGroup
g.Go(func() error { return fetchUserData() })
g.Go(func() error { return fetchPrices() })
g.Go(func() error { return fetchInventory() })
if err := g.Wait(); err != nil {
    log.Fatal("fetch failed:", err)
}
\`\`\`

**Your task:** Build an \`ErrGroup\` from \`sync.WaitGroup\` and \`sync.Once\`, then use it to implement \`ParallelFetch\` that fetches multiple URLs concurrently and returns all results (indexed by position) or the first error.`,
  code: `package main

import (
	"fmt"
	"sync"
)

// ErrGroup runs goroutines and captures the first error.
type ErrGroup struct {
	// TODO: Add sync.WaitGroup, sync.Once, and an error field
}

// Go launches fn in a goroutine. If fn returns a non-nil error,
// it is saved using sync.Once (only the first error is kept).
func (g *ErrGroup) Go(fn func() error) {
	// TODO: wg.Add(1), launch goroutine, save first error with once.Do
}

// Wait blocks until all goroutines complete and returns the first error
// (or nil if all succeeded).
func (g *ErrGroup) Wait() error {
	// TODO: wg.Wait(), return saved error
	return nil
}

// ParallelFetch fetches all URLs concurrently using ErrGroup.
// results[i] corresponds to urls[i]. If any fetch fails, return the error.
// The fetch function is provided as a parameter for testability.
func ParallelFetch(urls []string, fetch func(string) (string, error)) ([]string, error) {
	// TODO: Create results slice, use ErrGroup to fetch all URLs,
	// store each result at its index position
	return nil, nil
}

var _ = sync.WaitGroup{}
var _ = sync.Once{}
var _ = fmt.Sprintf`,
  testCode: `package main

import (
	"errors"
	"sync/atomic"
	"testing"
)

func TestErrGroupAllSucceed(t *testing.T) {
	var g ErrGroup
	g.Go(func() error { return nil })
	g.Go(func() error { return nil })
	g.Go(func() error { return nil })
	if err := g.Wait(); err != nil {
		t.Errorf("Wait() = %v, want nil", err)
	}
}

func TestErrGroupFirstError(t *testing.T) {
	var g ErrGroup
	g.Go(func() error { return nil })
	g.Go(func() error { return errors.New("task 2 failed") })
	g.Go(func() error { return nil })
	err := g.Wait()
	if err == nil {
		t.Fatal("Wait() = nil, want error")
	}
}

func TestErrGroupAllFail(t *testing.T) {
	var g ErrGroup
	g.Go(func() error { return errors.New("fail 1") })
	g.Go(func() error { return errors.New("fail 2") })
	g.Go(func() error { return errors.New("fail 3") })
	err := g.Wait()
	if err == nil {
		t.Fatal("Wait() = nil, want error")
	}
	// Should be one of the errors
	msg := err.Error()
	if msg != "fail 1" && msg != "fail 2" && msg != "fail 3" {
		t.Errorf("unexpected error: %v", err)
	}
}

func TestErrGroupRunsAll(t *testing.T) {
	var count int64
	var g ErrGroup
	for i := 0; i < 5; i++ {
		g.Go(func() error {
			atomic.AddInt64(&count, 1)
			return nil
		})
	}
	g.Wait()
	if c := atomic.LoadInt64(&count); c != 5 {
		t.Errorf("only %d of 5 goroutines ran", c)
	}
}

func TestParallelFetchSuccess(t *testing.T) {
	urls := []string{"http://a.com", "http://b.com", "http://c.com"}
	fetch := func(url string) (string, error) {
		return "data-from-" + url, nil
	}
	results, err := ParallelFetch(urls, fetch)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if len(results) != 3 {
		t.Fatalf("got %d results, want 3", len(results))
	}
	for i, url := range urls {
		want := "data-from-" + url
		if results[i] != want {
			t.Errorf("results[%d] = %q, want %q", i, results[i], want)
		}
	}
}

func TestParallelFetchOneFailure(t *testing.T) {
	urls := []string{"http://a.com", "http://fail.com", "http://c.com"}
	fetch := func(url string) (string, error) {
		if url == "http://fail.com" {
			return "", errors.New("fetch failed")
		}
		return "data", nil
	}
	_, err := ParallelFetch(urls, fetch)
	if err == nil {
		t.Error("expected error, got nil")
	}
}

func TestParallelFetchEmpty(t *testing.T) {
	results, err := ParallelFetch(nil, func(url string) (string, error) {
		return url, nil
	})
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if len(results) != 0 {
		t.Errorf("got %d results, want 0", len(results))
	}
}`,
  solution: `package main

import (
	"fmt"
	"sync"
)

type ErrGroup struct {
	wg   sync.WaitGroup
	once sync.Once
	err  error
}

func (g *ErrGroup) Go(fn func() error) {
	g.wg.Add(1)
	go func() {
		defer g.wg.Done()
		if err := fn(); err != nil {
			g.once.Do(func() {
				g.err = err
			})
		}
	}()
}

func (g *ErrGroup) Wait() error {
	g.wg.Wait()
	return g.err
}

func ParallelFetch(urls []string, fetch func(string) (string, error)) ([]string, error) {
	results := make([]string, len(urls))
	var g ErrGroup
	for i, url := range urls {
		i, url := i, url
		g.Go(func() error {
			data, err := fetch(url)
			if err != nil {
				return err
			}
			results[i] = data
			return nil
		})
	}
	if err := g.Wait(); err != nil {
		return results, err
	}
	return results, nil
}

var _ = sync.WaitGroup{}
var _ = sync.Once{}
var _ = fmt.Sprintf`,
  hints: [
    'ErrGroup needs three fields: sync.WaitGroup, sync.Once, and an error. Go() calls wg.Add(1), launches a goroutine that defers wg.Done(), and saves the first error with once.Do.',
    'Wait() just calls wg.Wait() and returns the stored error field.',
    'ParallelFetch: create a results slice with make([]string, len(urls)). In each goroutine, capture the loop index i and url. Write results[i] directly — each goroutine writes to its own index, so no mutex is needed.',
  ],
}

export default exercise
