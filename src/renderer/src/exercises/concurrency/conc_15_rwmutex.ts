import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_15_rwmutex',
  title: 'RWMutex',
  category: 'Concurrency',
  subcategory: 'Sync Primitives',
  difficulty: 'intermediate',
  order: 15,
  description: `A regular mutex is a bathroom key — only one person at a time. But what about a library? Many people can read books simultaneously (that's fine!), but when someone wants to rearrange the shelves, everyone needs to leave first.

\`sync.RWMutex\` gives you exactly this: \`RLock()\` for reading (many goroutines can hold this simultaneously) and \`Lock()\` for writing (exclusive access, blocks everyone). Readers don't block each other. A writer blocks everyone — both other writers AND all readers.

This is a massive performance win when reads vastly outnumber writes — think configuration stores, caches, feature flags, or DNS lookups. With a regular \`Mutex\`, readers would queue up behind each other for no reason. With \`RWMutex\`, they all proceed in parallel:

\`\`\`go
var rw sync.RWMutex

// Read path — many goroutines can do this simultaneously
rw.RLock()
defer rw.RUnlock()
val := data[key]

// Write path — exclusive access, blocks all readers and writers
rw.Lock()
defer rw.Unlock()
data[key] = newVal
\`\`\`

The key insight: use \`RLock\`/\`RUnlock\` for any operation that only reads shared state, and \`Lock\`/\`Unlock\` only for operations that modify it. Getting this wrong (using a full Lock for reads) defeats the whole purpose.

**Your task:** Build a thread-safe \`Config\` store where reads are fast and concurrent, but writes get exclusive access. Make sure \`GetAll\` returns a defensive copy so callers can't corrupt internal state.`,
  code: `package main

import "sync"

// Config is a thread-safe key-value configuration store.
// Multiple goroutines can read concurrently, but writes are exclusive.
type Config struct {
	// TODO: Add sync.RWMutex and data map[string]string
}

// NewConfig creates an empty Config.
func NewConfig() *Config {
	// TODO: Initialize with an empty map
	return nil
}

// Get reads a config value. Uses a read lock for concurrency.
// Returns the value and whether the key exists.
func (c *Config) Get(key string) (string, bool) {
	// TODO: Use RLock/RUnlock
	return "", false
}

// Set writes a config value. Uses an exclusive write lock.
func (c *Config) Set(key, value string) {
	// TODO: Use Lock/Unlock
}

// GetAll returns a COPY of all config key-value pairs.
// The returned map must be independent — modifying it should not affect the Config.
func (c *Config) GetAll() map[string]string {
	// TODO: RLock, copy the map, RUnlock, return the copy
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
	val, ok := c.Get("missing")
	if ok {
		t.Errorf("missing key returned (%q, true), want (\\"\\", false)", val)
	}
}

func TestConfigOverwrite(t *testing.T) {
	c := NewConfig()
	c.Set("key", "old")
	c.Set("key", "new")
	val, ok := c.Get("key")
	if !ok || val != "new" {
		t.Errorf("Get(key) = (%q, %v), want (new, true)", val, ok)
	}
}

func TestConfigGetAllReturnsCopy(t *testing.T) {
	c := NewConfig()
	c.Set("a", "1")
	c.Set("b", "2")

	all := c.GetAll()
	if len(all) != 2 || all["a"] != "1" || all["b"] != "2" {
		t.Errorf("GetAll = %v, want map[a:1 b:2]", all)
	}

	// Modify the returned map — should NOT affect Config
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
		go func() {
			defer wg.Done()
			for j := 0; j < 20; j++ {
				c.Set("key", "value")
			}
		}()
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
    'GetAll must return a copy: create a new map with make(map[string]string, len(c.data)), copy all entries in a loop, and return the new map.',
  ],
}

export default exercise
