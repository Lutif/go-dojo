import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_16_once',
  title: 'sync.Once',
  category: 'Concurrency',
  subcategory: 'Sync Primitives',
  difficulty: 'intermediate',
  order: 16,
  description: `Opening a database connection is expensive. Parsing a config file takes time. Loading a large dataset into memory should happen once, not every time someone asks for it. You need a way to say: "run this initialization exactly once, no matter how many goroutines ask for it at the same time."

\`sync.Once\` does exactly this. Call \`once.Do(fn)\` from any number of goroutines — the function runs exactly once. All other callers block until it finishes, then proceed immediately. It's the perfect building block for lazy initialization and singletons:

\`\`\`go
var once sync.Once
var conn *DB

func GetDB() *DB {
    once.Do(func() {
        conn = openConnection() // runs exactly once
    })
    return conn
}
\`\`\`

The power of \`sync.Once\` becomes clear in a registry pattern: you want per-key initialization, where each key's value is computed exactly once but different keys can be initialized independently. The trick is to store a \`sync.Once\` per key, protected by a mutex for the map itself. Lock the mutex just long enough to get-or-create the entry, then release it BEFORE calling \`once.Do\` — this way the mutex isn't held during the (potentially slow) initialization.

**Your task:** Build a \`LazyValue\` that computes its result on first access and caches it, and a \`Registry\` that provides per-key once-only initialization.`,
  code: `package main

import "sync"

// LazyValue computes a value on first access and caches it.
type LazyValue struct {
	// TODO: Add sync.Once, init func, and cached value
}

// NewLazyValue creates a LazyValue with the given initialization function.
func NewLazyValue(init func() int) *LazyValue {
	// TODO
	return nil
}

// Get returns the computed value. The init function is called exactly
// once on the first call to Get. Subsequent calls return the cached result.
func (lv *LazyValue) Get() int {
	// TODO: Use once.Do to call init, return cached value
	return 0
}

// entry holds a per-key sync.Once and cached value.
type entry struct {
	once  sync.Once
	value int
}

// Registry provides per-key once-only initialization.
type Registry struct {
	// TODO: Add sync.Mutex and map[string]*entry
}

// NewRegistry creates an empty Registry.
func NewRegistry() *Registry {
	// TODO
	return nil
}

// GetOrCreate returns the value for the given key. If the key doesn't
// exist yet, it runs the create function exactly once for that key
// (even under concurrent access) and caches the result.
func (r *Registry) GetOrCreate(key string, create func() int) int {
	// TODO: Lock mutex, get or create entry, unlock mutex,
	// THEN call entry.once.Do(create) outside the lock
	return 0
}

var _ = sync.Once{}`,
  testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
)

func TestLazyValueCallsOnce(t *testing.T) {
	var calls int64
	lv := NewLazyValue(func() int {
		atomic.AddInt64(&calls, 1)
		return 42
	})

	_ = lv.Get()
	_ = lv.Get()
	_ = lv.Get()

	if c := atomic.LoadInt64(&calls); c != 1 {
		t.Errorf("init called %d times, want 1", c)
	}
}

func TestLazyValueReturnsResult(t *testing.T) {
	lv := NewLazyValue(func() int {
		return 99
	})
	if got := lv.Get(); got != 99 {
		t.Errorf("Get() = %d, want 99", got)
	}
}

func TestLazyValueConcurrent(t *testing.T) {
	var calls int64
	lv := NewLazyValue(func() int {
		atomic.AddInt64(&calls, 1)
		return 7
	})

	var wg sync.WaitGroup
	for i := 0; i < 100; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			v := lv.Get()
			if v != 7 {
				t.Errorf("Get() = %d, want 7", v)
			}
		}()
	}
	wg.Wait()

	if c := atomic.LoadInt64(&calls); c != 1 {
		t.Errorf("init called %d times from 100 goroutines, want 1", c)
	}
}

func TestRegistryBasic(t *testing.T) {
	r := NewRegistry()
	var calls int64

	v1 := r.GetOrCreate("key", func() int {
		atomic.AddInt64(&calls, 1)
		return 42
	})
	v2 := r.GetOrCreate("key", func() int {
		atomic.AddInt64(&calls, 1)
		return 99 // should NOT run
	})

	if v1 != 42 {
		t.Errorf("first GetOrCreate = %d, want 42", v1)
	}
	if v2 != 42 {
		t.Errorf("second GetOrCreate = %d, want 42 (cached)", v2)
	}
	if c := atomic.LoadInt64(&calls); c != 1 {
		t.Errorf("create called %d times, want 1", c)
	}
}

func TestRegistryDifferentKeys(t *testing.T) {
	r := NewRegistry()

	v1 := r.GetOrCreate("a", func() int { return 10 })
	v2 := r.GetOrCreate("b", func() int { return 20 })
	v3 := r.GetOrCreate("c", func() int { return 30 })

	if v1 != 10 || v2 != 20 || v3 != 30 {
		t.Errorf("got (%d, %d, %d), want (10, 20, 30)", v1, v2, v3)
	}
}

func TestRegistryConcurrent(t *testing.T) {
	r := NewRegistry()
	var calls int64

	var wg sync.WaitGroup
	for i := 0; i < 50; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			v := r.GetOrCreate("shared", func() int {
				atomic.AddInt64(&calls, 1)
				return 77
			})
			if v != 77 {
				t.Errorf("got %d, want 77", v)
			}
		}()
	}
	wg.Wait()

	if c := atomic.LoadInt64(&calls); c != 1 {
		t.Errorf("create called %d times from 50 goroutines, want 1", c)
	}
}`,
  solution: `package main

import "sync"

type LazyValue struct {
	once  sync.Once
	init  func() int
	value int
}

func NewLazyValue(init func() int) *LazyValue {
	return &LazyValue{init: init}
}

func (lv *LazyValue) Get() int {
	lv.once.Do(func() {
		lv.value = lv.init()
	})
	return lv.value
}

type entry struct {
	once  sync.Once
	value int
}

type Registry struct {
	mu      sync.Mutex
	entries map[string]*entry
}

func NewRegistry() *Registry {
	return &Registry{entries: make(map[string]*entry)}
}

func (r *Registry) GetOrCreate(key string, create func() int) int {
	r.mu.Lock()
	e, ok := r.entries[key]
	if !ok {
		e = &entry{}
		r.entries[key] = e
	}
	r.mu.Unlock()

	e.once.Do(func() {
		e.value = create()
	})
	return e.value
}

var _ = sync.Once{}`,
  hints: [
    'LazyValue: store a sync.Once, the init function, and the cached value. In Get(), call once.Do(func() { lv.value = lv.init() }) and return lv.value.',
    'Registry: use a mutex-protected map of string to *entry. Lock the mutex only to get-or-create the entry, then unlock BEFORE calling entry.once.Do.',
    'The key insight for Registry: release the mutex before calling once.Do. This way the mutex is not held during the (potentially slow) create function, and other keys can be accessed concurrently.',
  ],
}

export default exercise
