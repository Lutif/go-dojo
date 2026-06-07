import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_24_errgroup',
  title: 'ErrGroup',
  category: 'Concurrency',
  subcategory: 'Patterns',
  difficulty: 'advanced',
  order: 29,
  description: `You need to fetch user profiles from 5 different microservices. If ANY request fails, you want to stop the others and report the error. With \`sync.WaitGroup\` alone, you'd need a WaitGroup for synchronization, a mutex to protect a shared error variable, and manual logic to only keep the first error. That's a lot of boilerplate for something so common.

The **ErrGroup** pattern bundles all of this into a clean API: launch goroutines with \`Go()\`, and \`Wait()\` returns the first error (or nil if everything succeeded). The standard library has \`golang.org/x/sync/errgroup\`, but building your own teaches you exactly how WaitGroup, Once, and error handling compose together.

The key insight is \`sync.Once\`: it ensures only the first error is stored. Even if 3 out of 5 goroutines fail, you get one clean error — the first one that happened.

\`\`\`go
g := NewErrGroup()
g.Go(func() error { return fetchUser() })
g.Go(func() error { return fetchOrders() })
if err := g.Wait(); err != nil {
    // first error from any goroutine
}
\`\`\`

**Your task:** Build an \`ErrGroup\` from scratch using \`sync.WaitGroup\` and \`sync.Once\`, then use it to implement a parallel fetcher that fails fast on errors.`,
  code: `package main

import (
	"fmt"
	"sync"
)

// ErrGroup manages a group of goroutines and captures the first error.
type ErrGroup struct {
	// TODO: wg sync.WaitGroup, once sync.Once, err error
}

// NewErrGroup creates a new ErrGroup.
func NewErrGroup() *ErrGroup {
	// TODO
	return nil
}

// Go launches fn in a new goroutine. If fn returns a non-nil error,
// it is captured (only the first error is kept via sync.Once).
func (g *ErrGroup) Go(fn func() error) {
	// TODO: wg.Add(1), launch goroutine, defer wg.Done()
	// If fn() returns error, use once.Do to store it
}

// Wait blocks until all goroutines complete and returns the first error.
func (g *ErrGroup) Wait() error {
	// TODO: wg.Wait(), return stored error
	return nil
}

// ParallelFetch fetches data from multiple URLs concurrently.
// fetcher simulates fetching: returns (data, nil) on success or ("", error) on failure.
// If any fetch fails, return ("", first_error).
// If all succeed, return all results joined with commas and nil.
func ParallelFetch(urls []string, fetcher func(string) (string, error)) (string, error) {
	// TODO: use ErrGroup to fetch all URLs concurrently
	// Collect results in a thread-safe way (mutex-protected slice or pre-allocated array)
	return "", nil
}

var _ = fmt.Sprintf
var _ = sync.Mutex{}`,
  testCode: `package main

import (
	"errors"
	"sort"
	"strings"
	"testing"
)

func TestErrGroupAllSucceed(t *testing.T) {
	g := NewErrGroup()
	g.Go(func() error { return nil })
	g.Go(func() error { return nil })
	g.Go(func() error { return nil })

	if err := g.Wait(); err != nil {
		t.Errorf("expected nil, got %v", err)
	}
}

func TestErrGroupOneFails(t *testing.T) {
	g := NewErrGroup()
	g.Go(func() error { return nil })
	g.Go(func() error { return errors.New("boom") })
	g.Go(func() error { return nil })

	err := g.Wait()
	if err == nil {
		t.Fatal("expected error, got nil")
	}
	if err.Error() != "boom" {
		t.Errorf("got %q, want %q", err.Error(), "boom")
	}
}

func TestErrGroupMultipleFail(t *testing.T) {
	g := NewErrGroup()
	g.Go(func() error { return errors.New("first") })
	g.Go(func() error { return errors.New("second") })

	err := g.Wait()
	if err == nil {
		t.Fatal("expected error, got nil")
	}
}

func TestErrGroupEmpty(t *testing.T) {
	g := NewErrGroup()
	if err := g.Wait(); err != nil {
		t.Errorf("empty group should return nil, got %v", err)
	}
}

func TestParallelFetchAllSucceed(t *testing.T) {
	fetcher := func(url string) (string, error) {
		return "data-" + url, nil
	}

	result, err := ParallelFetch([]string{"a", "b", "c"}, fetcher)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}

	parts := strings.Split(result, ",")
	sort.Strings(parts)
	want := "data-a,data-b,data-c"
	wantParts := strings.Split(want, ",")
	sort.Strings(wantParts)

	if len(parts) != len(wantParts) {
		t.Fatalf("got %q, want 3 parts", result)
	}
	for i := range wantParts {
		if parts[i] != wantParts[i] {
			t.Errorf("part[%d] = %q, want %q", i, parts[i], wantParts[i])
		}
	}
}

func TestParallelFetchOneFails(t *testing.T) {
	fetcher := func(url string) (string, error) {
		if url == "bad" {
			return "", errors.New("fetch failed")
		}
		return "ok", nil
	}

	_, err := ParallelFetch([]string{"good", "bad", "good"}, fetcher)
	if err == nil {
		t.Fatal("expected error, got nil")
	}
}

func TestParallelFetchEmpty(t *testing.T) {
	fetcher := func(url string) (string, error) { return url, nil }
	result, err := ParallelFetch([]string{}, fetcher)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if result != "" {
		t.Errorf("got %q, want empty string", result)
	}
}`,
  solution: `package main

import (
	"strings"
	"sync"
)

type ErrGroup struct {
	wg   sync.WaitGroup
	once sync.Once
	err  error
}

func NewErrGroup() *ErrGroup {
	return &ErrGroup{}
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

func ParallelFetch(urls []string, fetcher func(string) (string, error)) (string, error) {
	if len(urls) == 0 {
		return "", nil
	}

	g := NewErrGroup()
	results := make([]string, len(urls))

	for i, url := range urls {
		i, url := i, url
		g.Go(func() error {
			data, err := fetcher(url)
			if err != nil {
				return err
			}
			results[i] = data
			return nil
		})
	}

	if err := g.Wait(); err != nil {
		return "", err
	}

	return strings.Join(results, ","), nil
}`,
  hints: [
    'ErrGroup: use sync.WaitGroup for synchronization and sync.Once to capture only the first error. In Go(), call wg.Add(1) then launch a goroutine that defers wg.Done() and uses once.Do to store any error.',
    'Wait() is simple: wg.Wait() then return the stored error. Because Once guarantees only the first error is stored, there are no race conditions.',
    'ParallelFetch: create a results slice with one slot per URL. Each goroutine writes to its own index (use the closure trap fix: i, url := i, url). Join results with strings.Join on success.',
  ],
}

export default exercise
