import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_11_rwmutex',
  title: 'RWMutex',
  category: 'Concurrency',
  subcategory: 'Sync Primitives',
  difficulty: 'intermediate',
  order: 16,
  description: `A regular mutex is a bathroom key — only one person at a time. But what about a library? Many people can read books simultaneously (that's fine!), but when someone wants to rearrange the shelves, everyone needs to leave first.

\`sync.RWMutex\` gives you exactly this: \`RLock()\` for reading (many goroutines can hold this simultaneously), and \`Lock()\` for writing (exclusive access, blocks everyone). Readers don't block each other. A writer blocks everyone.

This is a huge performance win when reads vastly outnumber writes — think config stores, caches, feature flags. With a regular \`Mutex\`, readers would queue up behind each other for no reason. With \`RWMutex\`, they all proceed in parallel.

\`\`\`go
var rw sync.RWMutex
rw.RLock()    // many goroutines can hold this
defer rw.RUnlock()

rw.Lock()     // exclusive — blocks all readers and writers
defer rw.Unlock()
\`\`\`

**Your task:** Build a thread-safe \`Config\` store where reads are fast and concurrent, but writes get exclusive access.`,
  code: `package main

import "sync"

// Config is a thread-safe configuration store.
// Many goroutines read config values, but writes are rare.
type Config struct {
	// TODO: Add sync.RWMutex and data map[string]string
}

// NewConfig creates an empty Config.
func NewConfig() *Config {
	// TODO
	return nil
}

// Get reads a config value. Uses read lock for concurrency.
func (c *Config) Get(key string) (string, bool) {
	// TODO: Use RLock/RUnlock
	return "", false
}

// Set writes a config value. Uses exclusive write lock.
func (c *Config) Set(key, value string) {
	// TODO: Use Lock/Unlock
}

// GetAll returns a COPY of all config values.
// Must be a copy so callers can't modify internals.
func (c *Config) GetAll() map[string]string {
	// TODO: Use RLock, copy the map, RUnlock
	return nil
}

// Count returns the number of config entries.
func (c *Config) Count() int {
	// TODO: Use RLock
	return 0
}

var _ = sync.RWMutex{}`,
  testCode: `package main

import (
	"sync"
	"testing"
)

func TestConfigGetSet(t *testing.T) {
	c := NewConfig()
	c.Set("host", "localhost")
	c.Set("port", "8080")

	val, ok := c.Get("host")
	if !ok || val != "localhost" {
		t.Errorf("Get(host) = (%q, %v), want (localhost, true)", val, ok)
	}

	val, ok = c.Get("port")
	if !ok || val != "8080" {
		t.Errorf("Get(port) = (%q, %v), want (8080, true)", val, ok)
	}
}

func TestConfigMissing(t *testing.T) {
	c := NewConfig()
	_, ok := c.Get("missing")
	if ok {
		t.Error("missing key should return false")
	}
}

func TestConfigGetAllReturnsCopy(t *testing.T) {
	c := NewConfig()
	c.Set("a", "1")
	c.Set("b", "2")

	all := c.GetAll()
	if len(all) != 2 || all["a"] != "1" || all["b"] != "2" {
		t.Errorf("GetAll = %v, want {a:1 b:2}", all)
	}

	// Modify the returned map — should NOT affect config
	all["c"] = "3"
	if c.Count() != 2 {
		t.Error("GetAll should return a copy, not the internal map")
	}
}

func TestConfigCount(t *testing.T) {
	c := NewConfig()
	if n := c.Count(); n != 0 {
		t.Errorf("empty Count = %d, want 0", n)
	}
	c.Set("x", "1")
	c.Set("y", "2")
	c.Set("z", "3")
	if n := c.Count(); n != 3 {
		t.Errorf("Count = %d, want 3", n)
	}
}

func TestConfigConcurrentReads(t *testing.T) {
	c := NewConfig()
	c.Set("key", "value")
	var wg sync.WaitGroup
	for i := 0; i < 50; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			c.Get("key")
			c.GetAll()
			c.Count()
		}()
	}
	wg.Wait()
}

func TestConfigConcurrentReadWrite(t *testing.T) {
	c := NewConfig()
	var wg sync.WaitGroup
	// 5 writers
	for i := 0; i < 5; i++ {
		wg.Add(1)
		go func(i int) {
			defer wg.Done()
			for j := 0; j < 20; j++ {
				c.Set("key", "value")
			}
		}(i)
	}
	// 50 readers
	for i := 0; i < 50; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for j := 0; j < 20; j++ {
				c.Get("key")
				c.Count()
			}
		}()
	}
	wg.Wait()
}`,
  solution: `package main

import "sync"

type Config struct {
	mu   sync.RWMutex
	data map[string]string
}

func NewConfig() *Config {
	return &Config{data: make(map[string]string)}
}

func (c *Config) Get(key string) (string, bool) {
	c.mu.RLock()
	defer c.mu.RUnlock()
	val, ok := c.data[key]
	return val, ok
}

func (c *Config) Set(key, value string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.data[key] = value
}

func (c *Config) GetAll() map[string]string {
	c.mu.RLock()
	defer c.mu.RUnlock()
	cp := make(map[string]string, len(c.data))
	for k, v := range c.data {
		cp[k] = v
	}
	return cp
}

func (c *Config) Count() int {
	c.mu.RLock()
	defer c.mu.RUnlock()
	return len(c.data)
}

var _ = sync.RWMutex{}`,
  hints: [
    'Use RLock()/RUnlock() for Get, GetAll, and Count — these are read-only operations that can run concurrently.',
    'Use Lock()/Unlock() for Set — this is a write that needs exclusive access.',
    'GetAll must return a copy: create a new map and copy entries while holding the read lock. Otherwise callers could modify your internal state.',
  ],
}

export default exercise
