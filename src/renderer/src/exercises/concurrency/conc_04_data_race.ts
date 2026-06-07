import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_04_data_race',
  title: 'Your First Data Race',
  category: 'Concurrency',
  subcategory: 'Goroutines & WaitGroup',
  difficulty: 'beginner',
  order: 4,
  description: `Picture two people editing the same Google Doc cell at the exact same instant. One types "42", the other types "99". What ends up in the cell? Who knows! That's a data race -- when two goroutines access the same variable concurrently and at least one is writing, the result is undefined.

Here's the classic broken counter:

\`\`\`go
counter := 0
for i := 0; i < 1000; i++ {
    go func() {
        counter++ // DATA RACE: read + write without sync
    }()
}
// counter might be 997, 1000, or 42 -- it's undefined
\`\`\`

The fix is \`sync.Mutex\`. A mutex is a lock: only one goroutine can hold it at a time. Everyone else waits in line:

\`\`\`go
var mu sync.Mutex
mu.Lock()
counter++
mu.Unlock()
\`\`\`

The critical section (code between Lock and Unlock) is safe from concurrent access. Always use \`defer mu.Unlock()\` right after \`Lock()\` to guarantee the lock is released, even if a panic occurs. Maps in Go are not goroutine-safe, so any concurrent map access needs a mutex too.

Run \`go test -race\` to detect data races at runtime. It's so effective that many teams make it part of their CI pipeline.

**Your task:** Build two thread-safe types. \`SafeCounter\` is a simple counter protected by a mutex. \`ScoreTracker\` manages a concurrent-safe map of player scores with methods to record wins and find the leader.`,
  code: `package main

import (
	"sync"
)

// SafeCounter is a concurrency-safe counter.
type SafeCounter struct {
	mu sync.Mutex
	n  int
}

// Inc increments the counter by 1.
func (c *SafeCounter) Inc() {
	// TODO: lock, increment, unlock
}

// Dec decrements the counter by 1.
func (c *SafeCounter) Dec() {
	// TODO: lock, decrement, unlock
}

// Value returns the current count.
func (c *SafeCounter) Value() int {
	// TODO: lock, read, unlock, return
	return 0
}

// ScoreTracker tracks player scores concurrently.
type ScoreTracker struct {
	mu     sync.Mutex
	scores map[string]int
}

// NewScoreTracker creates an initialized ScoreTracker.
func NewScoreTracker() *ScoreTracker {
	return &ScoreTracker{scores: make(map[string]int)}
}

// RecordWin increments the given player's score by 1.
func (st *ScoreTracker) RecordWin(player string) {
	// TODO: lock, increment (init to 0 if new), unlock
}

// Score returns the score for a player (0 if unknown).
func (st *ScoreTracker) Score(player string) int {
	// TODO: lock, read, unlock
	return 0
}

// Leader returns the player with the highest score and their score.
// Returns ("", 0) if no scores recorded.
func (st *ScoreTracker) Leader() (string, int) {
	// TODO: lock, find max, unlock
	return "", 0
}
`,
  testCode: `package main

import (
	"sync"
	"testing"
)

func TestSafeCounterBasic(t *testing.T) {
	c := &SafeCounter{}
	c.Inc()
	c.Inc()
	c.Dec()
	if v := c.Value(); v != 1 {
		t.Errorf("after Inc, Inc, Dec: got %d, want 1", v)
	}
}

func TestSafeCounterConcurrent(t *testing.T) {
	c := &SafeCounter{}
	var wg sync.WaitGroup
	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			c.Inc()
		}()
	}
	wg.Wait()
	if v := c.Value(); v != 1000 {
		t.Errorf("after 1000 concurrent Inc: got %d, want 1000", v)
	}
}

func TestSafeCounterDecConcurrent(t *testing.T) {
	c := &SafeCounter{}
	var wg sync.WaitGroup
	for i := 0; i < 500; i++ {
		wg.Add(2)
		go func() {
			defer wg.Done()
			c.Inc()
		}()
		go func() {
			defer wg.Done()
			c.Dec()
		}()
	}
	wg.Wait()
	if v := c.Value(); v != 0 {
		t.Errorf("after 500 Inc + 500 Dec: got %d, want 0", v)
	}
}

func TestScoreTrackerBasic(t *testing.T) {
	st := NewScoreTracker()
	st.RecordWin("Alice")
	st.RecordWin("Alice")
	st.RecordWin("Bob")
	if s := st.Score("Alice"); s != 2 {
		t.Errorf("Alice score = %d, want 2", s)
	}
	if s := st.Score("Bob"); s != 1 {
		t.Errorf("Bob score = %d, want 1", s)
	}
}

func TestScoreTrackerUnknownPlayer(t *testing.T) {
	st := NewScoreTracker()
	if s := st.Score("Nobody"); s != 0 {
		t.Errorf("unknown player score = %d, want 0", s)
	}
}

func TestScoreTrackerConcurrent(t *testing.T) {
	st := NewScoreTracker()
	players := []string{"Alice", "Bob", "Carol"}
	var wg sync.WaitGroup
	for _, p := range players {
		for i := 0; i < 100; i++ {
			wg.Add(1)
			go func(player string) {
				defer wg.Done()
				st.RecordWin(player)
			}(p)
		}
	}
	wg.Wait()
	for _, p := range players {
		if s := st.Score(p); s != 100 {
			t.Errorf("%s score = %d, want 100", p, s)
		}
	}
}

func TestScoreTrackerLeader(t *testing.T) {
	st := NewScoreTracker()
	st.RecordWin("Alice")
	st.RecordWin("Alice")
	st.RecordWin("Bob")
	name, score := st.Leader()
	if name != "Alice" || score != 2 {
		t.Errorf("Leader = (%q, %d), want (Alice, 2)", name, score)
	}
}

func TestScoreTrackerLeaderEmpty(t *testing.T) {
	st := NewScoreTracker()
	name, score := st.Leader()
	if name != "" || score != 0 {
		t.Errorf("Leader on empty = (%q, %d), want (\\"\\", 0)", name, score)
	}
}
`,
  solution: `package main

import (
	"sync"
)

type SafeCounter struct {
	mu sync.Mutex
	n  int
}

func (c *SafeCounter) Inc() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.n++
}

func (c *SafeCounter) Dec() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.n--
}

func (c *SafeCounter) Value() int {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.n
}

type ScoreTracker struct {
	mu     sync.Mutex
	scores map[string]int
}

func NewScoreTracker() *ScoreTracker {
	return &ScoreTracker{scores: make(map[string]int)}
}

func (st *ScoreTracker) RecordWin(player string) {
	st.mu.Lock()
	defer st.mu.Unlock()
	st.scores[player]++
}

func (st *ScoreTracker) Score(player string) int {
	st.mu.Lock()
	defer st.mu.Unlock()
	return st.scores[player]
}

func (st *ScoreTracker) Leader() (string, int) {
	st.mu.Lock()
	defer st.mu.Unlock()
	var bestName string
	var bestScore int
	for name, score := range st.scores {
		if score > bestScore {
			bestName = name
			bestScore = score
		}
	}
	return bestName, bestScore
}
`,
  hints: [
    'SafeCounter: each method should call c.mu.Lock() then defer c.mu.Unlock() before touching c.n. The defer ensures the lock is always released.',
    'ScoreTracker: maps in Go are not safe for concurrent access. Wrap every read and write of st.scores with st.mu.Lock()/Unlock(). The zero value of a map lookup for a missing key is 0, which is what you want for Score().',
    'Leader: iterate over st.scores inside the lock, tracking the player with the highest score. Return ("", 0) when the map is empty -- the loop body just never executes.',
  ],
}

export default exercise
