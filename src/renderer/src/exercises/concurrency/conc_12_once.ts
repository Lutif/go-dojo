import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_12_once',
  title: 'Once',
  category: 'Concurrency',
  subcategory: 'Sync Primitives',
  difficulty: 'intermediate',
  order: 18,
  description: `Some things should happen exactly once: initializing a database connection, loading a config file, creating a singleton. You could cobble together a mutex and a boolean flag, but \`sync.Once\` is purpose-built for this and gets it right.

The beautiful thing about \`sync.Once\`: if 100 goroutines call \`once.Do(fn)\` simultaneously, exactly ONE of them runs \`fn\` while the other 99 **wait** until it completes. They don't skip ahead — they block until initialization is done, then all proceed knowing the value is ready. This is stronger than "only one runs it" — it guarantees everyone sees the result.

\`\`\`go
var once sync.Once
var conn *DB

func GetDB() *DB {
    once.Do(func() {
        conn = connectToDatabase()
    })
    return conn
}
\`\`\`

This pattern is called **lazy initialization** — you defer expensive work until it's actually needed, but guarantee it only happens once no matter how many goroutines ask for it.

**Your task:** Build a \`LazyValue\` that initializes on first access, and a \`Registry\` where each named entry initializes exactly once.`,
  code: `package main

import "sync"

// LazyValue holds a value that is computed only on first access.
type LazyValue struct {
	// TODO: Add sync.Once, value interface{}, and init func() interface{}
}

// NewLazyValue creates a LazyValue with the given initializer.
// The init function will be called at most once, on first Get().
func NewLazyValue(init func() interface{}) *LazyValue {
	// TODO
	return nil
}

// Get returns the value, initializing it on first call.
func (l *LazyValue) Get() interface{} {
	// TODO: Use once.Do to call init exactly once
	return nil
}

// Registry holds named lazy initializers.
// Each name is initialized at most once, on first Get.
type Registry struct {
	// TODO: Add sync.Mutex, map for values, map for sync.Once per name
}

// NewRegistry creates a new Registry.
func NewRegistry() *Registry {
	// TODO
	return nil
}

// Register adds an initializer for the given name.
func (r *Registry) Register(name string, init func() interface{}) {
	// TODO
}

// Get returns the value for name, running its initializer on first access.
// Each name's initializer runs exactly once.
func (r *Registry) Get(name string) interface{} {
	// TODO
	return nil
}

var _ = sync.Once{}`,
  testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
)

func TestLazyValueInitOnce(t *testing.T) {
	var calls int64
	lv := NewLazyValue(func() interface{} {
		atomic.AddInt64(&calls, 1)
		return "hello"
	})

	for i := 0; i < 10; i++ {
		got := lv.Get()
		if got != "hello" {
			t.Errorf("Get() = %v, want hello", got)
		}
	}

	if c := atomic.LoadInt64(&calls); c != 1 {
		t.Errorf("init called %d times, want 1", c)
	}
}

func TestLazyValueConcurrent(t *testing.T) {
	var calls int64
	lv := NewLazyValue(func() interface{} {
		atomic.AddInt64(&calls, 1)
		return "result"
	})

	var wg sync.WaitGroup
	for i := 0; i < 100; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			got := lv.Get()
			if got != "result" {
				t.Errorf("got %v, want result", got)
			}
		}()
	}
	wg.Wait()

	if c := atomic.LoadInt64(&calls); c != 1 {
		t.Errorf("init called %d times concurrently, want 1", c)
	}
}

func TestRegistryMultipleNames(t *testing.T) {
	r := NewRegistry()
	r.Register("a", func() interface{} { return "alpha" })
	r.Register("b", func() interface{} { return "beta" })

	if got := r.Get("a"); got != "alpha" {
		t.Errorf("Get(a) = %v, want alpha", got)
	}
	if got := r.Get("b"); got != "beta" {
		t.Errorf("Get(b) = %v, want beta", got)
	}
}

func TestRegistryInitOncePerName(t *testing.T) {
	r := NewRegistry()
	var calls int64
	r.Register("key", func() interface{} {
		atomic.AddInt64(&calls, 1)
		return "initialized"
	})

	for i := 0; i < 10; i++ {
		r.Get("key")
	}
	if c := atomic.LoadInt64(&calls); c != 1 {
		t.Errorf("init called %d times for same key, want 1", c)
	}
}

func TestRegistryConcurrentSameName(t *testing.T) {
	r := NewRegistry()
	var calls int64
	r.Register("shared", func() interface{} {
		atomic.AddInt64(&calls, 1)
		return "value"
	})

	var wg sync.WaitGroup
	for i := 0; i < 100; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			got := r.Get("shared")
			if got != "value" {
				t.Errorf("got %v, want value", got)
			}
		}()
	}
	wg.Wait()

	if c := atomic.LoadInt64(&calls); c != 1 {
		t.Errorf("init called %d times concurrently, want 1", c)
	}
}`,
  solution: `package main

import "sync"

type LazyValue struct {
	once  sync.Once
	value interface{}
	init  func() interface{}
}

func NewLazyValue(init func() interface{}) *LazyValue {
	return &LazyValue{init: init}
}

func (l *LazyValue) Get() interface{} {
	l.once.Do(func() {
		l.value = l.init()
	})
	return l.value
}

type Registry struct {
	mu     sync.Mutex
	inits  map[string]func() interface{}
	values map[string]interface{}
	onces  map[string]*sync.Once
}

func NewRegistry() *Registry {
	return &Registry{
		inits:  make(map[string]func() interface{}),
		values: make(map[string]interface{}),
		onces:  make(map[string]*sync.Once),
	}
}

func (r *Registry) Register(name string, init func() interface{}) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.inits[name] = init
	r.onces[name] = &sync.Once{}
}

func (r *Registry) Get(name string) interface{} {
	r.mu.Lock()
	once, ok := r.onces[name]
	initFn := r.inits[name]
	r.mu.Unlock()

	if !ok {
		return nil
	}

	once.Do(func() {
		val := initFn()
		r.mu.Lock()
		r.values[name] = val
		r.mu.Unlock()
	})

	r.mu.Lock()
	defer r.mu.Unlock()
	return r.values[name]
}

var _ = sync.Once{}`,
  hints: [
    'LazyValue: store a sync.Once, the init func, and the cached value. In Get(), call once.Do(func() { l.value = l.init() }).',
    'Registry: use a mutex to protect maps of inits, values, and *sync.Once per name. Register stores the init and creates a new Once.',
    'Registry.Get: grab the Once under the mutex, then call once.Do OUTSIDE the mutex (to avoid deadlock). Store the result back under the mutex.',
  ],
}

export default exercise
