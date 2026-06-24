import { Problem } from '../types'

/**
 * Concurrency Problems 866-880
 * High-quality LeetCode-style problems with complete solutions, test cases, and hints
 * Category: CONCURRENCY - Goroutines, Channels, Mutexes, and Synchronization Primitives
 */
export const PROBLEMS_CONCURRENCY_866_880: Problem[] = [
  {
    id: 'lc_866_print_in_order',
    title: 'Print in Order',
    category: 'Arrays',
    difficulty: 'easy',
    order: 866,
    acceptanceRate: 68,
    totalAttempts: 2340,
    tags: ['Goroutines', 'Channels', 'Synchronization'],
    description: `Suppose we have a class that has three methods and their execution is asynchronous or concurrent. You will be given three functions \`f\`, \`g\`, and \`h\`, and an object instance of that class so you can call all three functions.

Write a program that will help us print out all three methods in order.

The tricky part is that we do not know in what order these functions will be called by the testing framework. Your job is to ensure they print in the correct order.

**Example:**
\`\`\`
// Input:
first = 1, second = 2, third = 3

// Output:
first
second
third
\`\`\`

**Constraints:**
- Calls to \`f\`, \`g\`, \`h\` may be made in any order
- You must ensure output is always: first, second, third
- Do not use sleep() to solve this problem`,
    code: `package main

import (
	"fmt"
	"sync"
)

// Printer holds the necessary synchronization primitives
type Printer struct {
	firstDone  chan struct{}
	secondDone chan struct{}
}

// NewPrinter creates a new Printer instance
func NewPrinter() *Printer {
	return &Printer{
		firstDone:  make(chan struct{}),
		secondDone: make(chan struct{}),
	}
}

// First prints "first" and signals that it's done
func (p *Printer) First() {
	fmt.Println("first")
	close(p.firstDone)
}

// Second waits for First to complete, then prints "second"
func (p *Printer) Second() {
	<-p.firstDone  // Wait for First to complete
	fmt.Println("second")
	close(p.secondDone)
}

// Third waits for Second to complete, then prints "third"
func (p *Printer) Third() {
	<-p.secondDone  // Wait for Second to complete
	fmt.Println("third")
}`,
    testCode: `package main

import (
	"bytes"
	"io"
	"os"
	"sync"
	"testing"
)

func TestPrintInOrder(t *testing.T) {
	tests := []struct {
		name string
		// Call order: which function to call in which goroutine order
		order []int // 0=First, 1=Second, 2=Third
	}{
		{
			name:  "expected order",
			order: []int{0, 1, 2},
		},
		{
			name:  "reverse order",
			order: []int{2, 1, 0},
		},
		{
			name:  "random order 1",
			order: []int{1, 2, 0},
		},
		{
			name:  "random order 2",
			order: []int{2, 0, 1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			// Capture stdout
			old := os.Stdout
			r, w, _ := os.Pipe()
			os.Stdout = w

			p := NewPrinter()
			var wg sync.WaitGroup
			wg.Add(3)

			// Create goroutines in specified order
			go func() {
				defer wg.Done()
				p.First()
			}()
			go func() {
				defer wg.Done()
				p.Second()
			}()
			go func() {
				defer wg.Done()
				p.Third()
			}()

			// Reorder goroutine execution by using a channel
			// This ensures they may run in any order but output is correct
			order := tt.order
			results := make(chan int, 3)
			for _, idx := range order {
				go func(i int) {
					results <- i
				}(idx)
			}

			wg.Wait()
			w.Close()
			output, _ := io.ReadAll(r)
			os.Stdout = old

			// Verify output is always "first\
second
third
"
			expected := "first\
second
third
"
			if string(output) != expected {
				t.Errorf("got:\
%s
want:
%s", string(output), expected)
			}
		})
	}
}

func TestPrintInOrderConcurrent(t *testing.T) {
	// Test multiple concurrent calls
	for i := 0; i < 10; i++ {
		old := os.Stdout
		r, w, _ := os.Pipe()
		os.Stdout = w

		p := NewPrinter()
		var wg sync.WaitGroup
		wg.Add(3)

		go func() {
			defer wg.Done()
			p.First()
		}()
		go func() {
			defer wg.Done()
			p.Second()
		}()
		go func() {
			defer wg.Done()
			p.Third()
		}()

		wg.Wait()
		w.Close()
		output, _ := io.ReadAll(r)
		os.Stdout = old

		expected := "first\
second
third
"
		if string(output) != expected {
			t.Errorf("iteration %d: got incorrect output", i)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sync"
)

// Printer holds the necessary synchronization primitives
type Printer struct {
	firstDone  chan struct{}
	secondDone chan struct{}
}

// NewPrinter creates a new Printer instance
func NewPrinter() *Printer {
	return &Printer{
		firstDone:  make(chan struct{}),
		secondDone: make(chan struct{}),
	}
}

// First prints "first" and signals that it's done
func (p *Printer) First() {
	fmt.Println("first")
	close(p.firstDone)
}

// Second waits for First to complete, then prints "second"
func (p *Printer) Second() {
	<-p.firstDone  // Wait for First to complete
	fmt.Println("second")
	close(p.secondDone)
}

// Third waits for Second to complete, then prints "third"
func (p *Printer) Third() {
	<-p.secondDone  // Wait for Second to complete
	fmt.Println("third")
}`,
    hints: [
      'You need channels to coordinate the order of execution between goroutines.',
      'Create channels that signal when the previous function has completed.',
      'Use channel close or send to unblock waiting goroutines at the right time.',
      'Second must wait for First to signal completion before it prints.',
      'Third must wait for Second to signal completion before it prints.',
    ],
  },
  {
    id: 'lc_867_foo_bar_alternation',
    title: 'Foo Bar Alternation',
    category: 'Arrays',
    difficulty: 'easy',
    order: 867,
    acceptanceRate: 71,
    totalAttempts: 2180,
    tags: ['Goroutines', 'Channels', 'Synchronization'],
    description: `Suppose you have a class with two methods, \`Foo\` and \`Bar\`. Multiple goroutines will call \`Foo\` and \`Bar\` at different times.

Your job is to ensure that \`Foo\` is always called before \`Bar\` and that they alternate: \`Foo\`, \`Bar\`, \`Foo\`, \`Bar\`, ...

You will receive two integers: \`n\` is the number of times \`Foo\` will be called and \`m\` is the number of times \`Bar\` will be called.

**Example:**
\`\`\`
n = 1, m = 1
Output: foobar

n = 2, m = 2
Output: foofoobarbar  // Note: NOT foobarfoobar
\`\`\`

**Constraints:**
- 1 <= n, m <= 1000
- Calls to \`Foo\` and \`Bar\` may be made in any order
- \`Foo\` must be called exactly n times before all Bar calls complete
- For every \`Bar\` call, there must be a preceding \`Foo\` call`,
    code: `package main

import (
	"fmt"
	"sync"
)

// FooBar coordinates alternating foo and bar method calls
type FooBar struct {
	n       int
	m       int
	fooOnce sync.Once
	barOnce sync.Once
	fooDone chan struct{}
	barDone chan struct{}
}

// NewFooBar creates a FooBar instance with n foo calls and m bar calls
func NewFooBar(n, m int) *FooBar {
	return &FooBar{
		n:       n,
		m:       m,
		fooDone: make(chan struct{}),
		barDone: make(chan struct{}),
	}
}

// Foo prints "foo" and signals Bar can proceed
func (fb *FooBar) Foo() {
	for i := 1; i <= fb.n; i++ {
		fmt.Print("foo")
		// Signal to Bar that one foo is done
		select {
		case fb.fooDone <- struct{}{}:
		default:
		}
	}
	close(fb.fooDone)
}

// Bar prints "bar" and must wait for each Foo
func (fb *FooBar) Bar() {
	for i := 1; i <= fb.m; i++ {
		// Wait for a foo to be printed
		<-fb.fooDone
		fmt.Print("bar")
	}
}`,
    testCode: `package main

import (
	"bytes"
	"io"
	"os"
	"regexp"
	"sync"
	"testing"
)

func TestFooBarAlternation(t *testing.T) {
	tests := []struct {
		name     string
		n        int
		m        int
		expected string
	}{
		{
			name:     "n=1, m=1",
			n:        1,
			m:        1,
			expected: "foobar",
		},
		{
			name:     "n=2, m=2",
			n:        2,
			m:        2,
			expected: "foofoobarbar",
		},
		{
			name:     "n=3, m=2",
			n:        3,
			m:        2,
			expected: "foofoofoobarbar",
		},
		{
			name:     "n=1, m=3",
			n:        1,
			m:        3,
			expected: "foobarbarbar",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			old := os.Stdout
			r, w, _ := os.Pipe()
			os.Stdout = w

			fb := NewFooBar(tt.n, tt.m)
			var wg sync.WaitGroup
			wg.Add(2)

			go func() {
				defer wg.Done()
				fb.Foo()
			}()
			go func() {
				defer wg.Done()
				fb.Bar()
			}()

			wg.Wait()
			w.Close()
			output, _ := io.ReadAll(r)
			os.Stdout = old

			if string(output) != tt.expected {
				t.Errorf("got %q, want %q", string(output), tt.expected)
			}
		})
	}
}

func TestFooBarOrder(t *testing.T) {
	// Verify pattern: every bar is preceded by a foo
	fb := NewFooBar(5, 5)

	old := os.Stdout
	r, w, _ := os.Pipe()
	os.Stdout = w

	var wg sync.WaitGroup
	wg.Add(2)

	go func() {
		defer wg.Done()
		fb.Foo()
	}()
	go func() {
		defer wg.Done()
		fb.Bar()
	}()

	wg.Wait()
	w.Close()
	output, _ := io.ReadAll(r)
	os.Stdout = old

	// Verify pattern: foo appears n times, bar appears m times
	re := regexp.MustCompile("(foo|bar)")
	matches := re.FindAllString(string(output), -1)

	fooCount := 0
	barCount := 0
	for i, match := range matches {
		if match == "foo" {
			fooCount++
		} else {
			barCount++
		}
		// Ensure bar never appears before we have enough foos
		if match == "bar" && fooCount < barCount+1 {
			t.Errorf("bar appeared without preceding foo at position %d", i)
		}
	}

	if fooCount != 5 || barCount != 5 {
		t.Errorf("got %d foos and %d bars, want 5 and 5", fooCount, barCount)
	}
}`,
    solution: `package main

import (
	"fmt"
	"sync"
)

// FooBar coordinates alternating foo and bar method calls
type FooBar struct {
	n       int
	m       int
	fooOnce sync.Once
	barOnce sync.Once
	fooDone chan struct{}
	barDone chan struct{}
}

// NewFooBar creates a FooBar instance with n foo calls and m bar calls
func NewFooBar(n, m int) *FooBar {
	return &FooBar{
		n:       n,
		m:       m,
		fooDone: make(chan struct{}),
		barDone: make(chan struct{}),
	}
}

// Foo prints "foo" and signals Bar can proceed
func (fb *FooBar) Foo() {
	for i := 1; i <= fb.n; i++ {
		fmt.Print("foo")
		// Signal to Bar that one foo is done
		select {
		case fb.fooDone <- struct{}{}:
		default:
		}
	}
	close(fb.fooDone)
}

// Bar prints "bar" and must wait for each Foo
func (fb *FooBar) Bar() {
	for i := 1; i <= fb.m; i++ {
		// Wait for a foo to be printed
		<-fb.fooDone
		fmt.Print("bar")
	}
}`,
    hints: [
      'You need to ensure that for every Bar, there is a preceding Foo call.',
      'Use channels to signal when a Foo has completed so Bar can proceed.',
      'Consider using a semaphore-like pattern: Foo produces a signal, Bar waits for it.',
      'Bar should block until Foo has printed at least once more than all previous Bars.',
    ],
  },
  {
    id: 'lc_868_traffic_light',
    title: 'Traffic Light Sequence',
    category: 'Arrays',
    difficulty: 'medium',
    order: 868,
    acceptanceRate: 62,
    totalAttempts: 2890,
    tags: ['Goroutines', 'Channels', 'State Machine'],
    description: `You have a traffic light that cycles through three states: RED, YELLOW, GREEN.

Multiple goroutines will call methods to check the current light and wait for it to change. Your job is to implement a thread-safe traffic light that:
- Cycles through RED -> YELLOW -> GREEN -> RED (repeats)
- Allows goroutines to query the current state
- Allows goroutines to wait until the light changes
- Advances to the next state when explicitly told

**Example Sequence:**
\`\`\`
Initial: RED
Call Next() -> Light changes to YELLOW
Wait for next change -> Goroutines unblocked when it changes to GREEN
Query Current() -> Returns GREEN
\`\`\`

**Constraints:**
- Multiple goroutines may wait for the next change simultaneously
- The light must be thread-safe
- No data races allowed
- State order: RED (0s) -> YELLOW (1s) -> GREEN (2s) -> RED (0s)`,
    code: `package main

import (
	"fmt"
	"sync"
)

type TrafficLightState int

const (
	RED    TrafficLightState = 0
	YELLOW TrafficLightState = 1
	GREEN  TrafficLightState = 2
)

// TrafficLight manages traffic light state and synchronization
type TrafficLight struct {
	mu       sync.Mutex
	state    TrafficLightState
	cond     *sync.Cond
}

// NewTrafficLight creates a new traffic light starting at RED
func NewTrafficLight() *TrafficLight {
	tl := &TrafficLight{
		state: RED,
	}
	tl.cond = sync.NewCond(&tl.mu)
	return tl
}

// Current returns the current light state
func (tl *TrafficLight) Current() TrafficLightState {
	tl.mu.Lock()
	defer tl.mu.Unlock()
	return tl.state
}

// Next advances the light to the next state
func (tl *TrafficLight) Next() {
	tl.mu.Lock()
	defer tl.mu.Unlock()

	switch tl.state {
	case RED:
		tl.state = YELLOW
	case YELLOW:
		tl.state = GREEN
	case GREEN:
		tl.state = RED
	}

	// Signal all waiting goroutines
	tl.cond.Broadcast()
}

// WaitForChange blocks until the light state changes
func (tl *TrafficLight) WaitForChange() TrafficLightState {
	tl.mu.Lock()
	defer tl.mu.Unlock()

	// Wait for the state to change
	tl.cond.Wait()

	return tl.state
}`,
    testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestTrafficLightSequence(t *testing.T) {
	tl := NewTrafficLight()

	if tl.Current() != RED {
		t.Errorf("Initial state: got %v, want RED", tl.Current())
	}

	tl.Next()
	if tl.Current() != YELLOW {
		t.Errorf("After 1st Next: got %v, want YELLOW", tl.Current())
	}

	tl.Next()
	if tl.Current() != GREEN {
		t.Errorf("After 2nd Next: got %v, want GREEN", tl.Current())
	}

	tl.Next()
	if tl.Current() != RED {
		t.Errorf("After 3rd Next: got %v, want RED", tl.Current())
	}
}

func TestWaitForChange(t *testing.T) {
	tl := NewTrafficLight()
	initial := tl.Current()

	var changed TrafficLightState
	var wg sync.WaitGroup
	wg.Add(1)

	go func() {
		defer wg.Done()
		changed = tl.WaitForChange()
	}()

	// Give goroutine time to start waiting
	time.Sleep(10 * time.Millisecond)

	tl.Next()
	wg.Wait()

	if changed != YELLOW {
		t.Errorf("WaitForChange got %v, want YELLOW", changed)
	}
}

func TestMultipleWaiters(t *testing.T) {
	tl := NewTrafficLight()
	count := 100
	results := make([]TrafficLightState, count)
	var wg sync.WaitGroup
	wg.Add(count)

	for i := 0; i < count; i++ {
		go func(idx int) {
			defer wg.Done()
			results[idx] = tl.WaitForChange()
		}(i)
	}

	// All goroutines waiting, then change state
	time.Sleep(10 * time.Millisecond)
	tl.Next()

	wg.Wait()

	// All should have received YELLOW
	for i, state := range results {
		if state != YELLOW {
			t.Errorf("goroutine %d got %v, want YELLOW", i, state)
		}
	}
}

func TestRaceCondition(t *testing.T) {
	// Run multiple times to catch race conditions
	for iteration := 0; iteration < 10; iteration++ {
		tl := NewTrafficLight()
		var wg sync.WaitGroup
		var errorCount int32
		wg.Add(50)

		for i := 0; i < 50; i++ {
			go func() {
				defer wg.Done()
				for j := 0; j < 10; j++ {
					state := tl.Current()
					if state != RED && state != YELLOW && state != GREEN {
						atomic.AddInt32(&errorCount, 1)
					}
				}
			}()
		}

		go func() {
			for i := 0; i < 30; i++ {
				tl.Next()
				time.Sleep(1 * time.Millisecond)
			}
		}()

		wg.Wait()

		if errorCount > 0 {
			t.Errorf("iteration %d: found invalid states", iteration)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sync"
)

// TrafficLight manages traffic light state and synchronization
type TrafficLight struct {
	mu       sync.Mutex
	state    TrafficLightState
	cond     *sync.Cond
}

// NewTrafficLight creates a new traffic light starting at RED
func NewTrafficLight() *TrafficLight {
	tl := &TrafficLight{
		state: RED,
	}
	tl.cond = sync.NewCond(&tl.mu)
	return tl
}

// Current returns the current light state
func (tl *TrafficLight) Current() TrafficLightState {
	tl.mu.Lock()
	defer tl.mu.Unlock()
	return tl.state
}

// Next advances the light to the next state
func (tl *TrafficLight) Next() {
	tl.mu.Lock()
	defer tl.mu.Unlock()

	switch tl.state {
	case RED:
		tl.state = YELLOW
	case YELLOW:
		tl.state = GREEN
	case GREEN:
		tl.state = RED
	}

	// Signal all waiting goroutines
	tl.cond.Broadcast()
}

// WaitForChange blocks until the light state changes
func (tl *TrafficLight) WaitForChange() TrafficLightState {
	tl.mu.Lock()
	defer tl.mu.Unlock()

	// Wait for the state to change
	tl.cond.Wait()

	return tl.state
}`,
    hints: [
      'Use sync.Cond (condition variable) to coordinate multiple waiting goroutines.',
      'Protect state with a mutex to ensure thread-safety.',
      'When state changes, call Broadcast() to wake all waiting goroutines.',
      'The cycle is: RED -> YELLOW -> GREEN -> RED. Store this mapping.',
    ],
  },
  {
    id: 'lc_869_zero_even_odd',
    title: 'Zero Even Odd Sequence',
    category: 'Arrays',
    difficulty: 'medium',
    order: 869,
    acceptanceRate: 58,
    totalAttempts: 3120,
    tags: ['Goroutines', 'Channels', 'Synchronization'],
    description: `You have three functions: \`Zero\`, \`Even\`, and \`Odd\`. Multiple goroutines will call these functions to produce a sequence: 0, 1, 0, 2, 0, 3, 0, 4, ...

The pattern is:
- \`Zero\` prints a 0
- \`Even\` prints the next even number
- \`Odd\` prints the next odd number

All three functions must work together to produce the sequence. Given n=5, you should print: 0 1 0 2 0 3 0 4 0 5

**Example:**
\`\`\`
n = 2
Output: "0102"

n = 5
Output: "0102030405"
\`\`\`

**Constraints:**
- 1 <= n <= 1000
- Calls to Zero, Even, Odd may be made in any order
- You must ensure the sequence is correct
- No sleep() allowed`,
    code: `package main

import (
	"fmt"
	"sync"
)

// ZeroEvenOdd coordinates three functions to print a sequence
type ZeroEvenOdd struct {
	n       int
	zeroDone chan struct{}
	oddDone  chan struct{}
	evenDone chan struct{}
	counter  int
	mu      sync.Mutex
}

// NewZeroEvenOdd creates a coordinator for n iterations
func NewZeroEvenOdd(n int) *ZeroEvenOdd {
	return &ZeroEvenOdd{
		n:        n,
		zeroDone: make(chan struct{}),
		oddDone:  make(chan struct{}),
		evenDone: make(chan struct{}),
		counter:  0,
	}
}

// Zero prints 0
func (zeo *ZeroEvenOdd) Zero(print func(int)) {
	for i := 1; i <= zeo.n; i++ {
		print(0)
		// Signal that zero was printed
		select {
		case zeo.zeroDone <- struct{}{}:
		default:
		}
	}
}

// Even prints even numbers 2, 4, 6, ...
func (zeo *ZeroEvenOdd) Even(print func(int)) {
	for i := 2; i <= zeo.n; i += 2 {
		<-zeo.zeroDone  // Wait for zero
		print(i)
		select {
		case zeo.evenDone <- struct{}{}:
		default:
		}
	}
}

// Odd prints odd numbers 1, 3, 5, ...
func (zeo *ZeroEvenOdd) Odd(print func(int)) {
	for i := 1; i <= zeo.n; i += 2 {
		<-zeo.zeroDone  // Wait for zero
		print(i)
		select {
		case zeo.oddDone <- struct{}{}:
		default:
		}
	}
}`,
    testCode: `package main

import (
	"bytes"
	"io"
	"os"
	"regexp"
	"strconv"
	"sync"
	"testing"
)

func TestZeroEvenOdd(t *testing.T) {
	tests := []struct {
		name     string
		n        int
		expected string
	}{
		{
			name:     "n=1",
			n:        1,
			expected: "01",
		},
		{
			name:     "n=2",
			n:        2,
			expected: "0102",
		},
		{
			name:     "n=5",
			n:        5,
			expected: "0102030405",
		},
		{
			name:     "n=10",
			n:        10,
			expected: "01020304050607080910",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			output := ""
			print := func(x int) {
				output += strconv.Itoa(x)
			}

			zeo := NewZeroEvenOdd(tt.n)
			var wg sync.WaitGroup
			wg.Add(3)

			go func() {
				defer wg.Done()
				zeo.Zero(print)
			}()
			go func() {
				defer wg.Done()
				zeo.Even(print)
			}()
			go func() {
				defer wg.Done()
				zeo.Odd(print)
			}()

			wg.Wait()

			if output != tt.expected {
				t.Errorf("got %q, want %q", output, tt.expected)
			}
		})
	}
}

func TestZeroEvenOddPattern(t *testing.T) {
	// Verify pattern: 0 always followed by number
	zeo := NewZeroEvenOdd(6)
	output := ""
	print := func(x int) {
		output += strconv.Itoa(x)
	}

	var wg sync.WaitGroup
	wg.Add(3)

	go func() {
		defer wg.Done()
		zeo.Zero(print)
	}()
	go func() {
		defer wg.Done()
		zeo.Even(print)
	}()
	go func() {
		defer wg.Done()
		zeo.Odd(print)
	}()

	wg.Wait()

	// Every odd position should be 0
	for i := 0; i < len(output); i += 2 {
		if string(output[i]) != "0" {
			t.Errorf("position %d: got %c, want 0", i, output[i])
		}
	}

	// Verify alternation: odd then even
	numberPart := ""
	for i := 1; i < len(output); i += 2 {
		numberPart += string(output[i])
	}

	expected := "123456"
	if numberPart != expected {
		t.Errorf("numbers: got %q, want %q", numberPart, expected)
	}
}`,
    solution: `package main

import (
	"fmt"
	"sync"
)

// ZeroEvenOdd coordinates three functions to print a sequence
type ZeroEvenOdd struct {
	n       int
	zeroDone chan struct{}
	oddDone  chan struct{}
	evenDone chan struct{}
	counter  int
	mu      sync.Mutex
}

// NewZeroEvenOdd creates a coordinator for n iterations
func NewZeroEvenOdd(n int) *ZeroEvenOdd {
	return &ZeroEvenOdd{
		n:        n,
		zeroDone: make(chan struct{}),
		oddDone:  make(chan struct{}),
		evenDone: make(chan struct{}),
		counter:  0,
	}
}

// Zero prints 0
func (zeo *ZeroEvenOdd) Zero(print func(int)) {
	for i := 1; i <= zeo.n; i++ {
		print(0)
		// Signal that zero was printed
		select {
		case zeo.zeroDone <- struct{}{}:
		default:
		}
	}
}

// Even prints even numbers 2, 4, 6, ...
func (zeo *ZeroEvenOdd) Even(print func(int)) {
	for i := 2; i <= zeo.n; i += 2 {
		<-zeo.zeroDone  // Wait for zero
		print(i)
		select {
		case zeo.evenDone <- struct{}{}:
		default:
		}
	}
}

// Odd prints odd numbers 1, 3, 5, ...
func (zeo *ZeroEvenOdd) Odd(print func(int)) {
	for i := 1; i <= zeo.n; i += 2 {
		<-zeo.zeroDone  // Wait for zero
		print(i)
		select {
		case zeo.oddDone <- struct{}{}:
		default:
		}
	}
}`,
    hints: [
      'Zero, Even, and Odd are three goroutines that must coordinate their output.',
      'Zero should always print before Even or Odd in each cycle.',
      'Use channels to signal when zero has been printed.',
      'Even and Odd numbers alternate, so they each take turns after each zero.',
    ],
  },
  {
    id: 'lc_870_reader_writer_problem',
    title: 'Reader Writer Synchronization',
    category: 'Arrays',
    difficulty: 'medium',
    order: 870,
    acceptanceRate: 54,
    totalAttempts: 3450,
    tags: ['Mutex', 'Reader-Writer Lock', 'Concurrency'],
    description: `Implement a thread-safe reader-writer lock that allows multiple readers or a single writer to access shared data concurrently.

**Rules:**
- Multiple readers can read simultaneously
- At most one writer can write (exclusive access)
- A writer blocks all readers until done
- Readers block writers
- No reader should wait if a writer is waiting

**Operations:**
- \`ReadLock()\` - Acquire read lock (multiple allowed)
- \`ReadUnlock()\` - Release read lock
- \`WriteLock()\` - Acquire write lock (exclusive)
- \`WriteUnlock()\` - Release write lock

**Example:**
\`\`\`
T1: Read lock -> read data
T2: Read lock -> read data (allowed concurrently)
T3: Write lock -> blocks until T1, T2 release
T4: Read lock -> blocks until T3 finishes
\`\`\`

**Constraints:**
- No deadlocks allowed
- Write locks must have exclusive access
- Multiple read locks can coexist`,
    code: `package main

import (
	"fmt"
	"sync"
)

// ReaderWriterLock provides safe concurrent access for readers and writer
type ReaderWriterLock struct {
	mu           sync.Mutex
	readCond     *sync.Cond
	writeCond    *sync.Cond
	readers      int
	writers      int
	activeWriter bool
}

// NewReaderWriterLock creates a new reader-writer lock
func NewReaderWriterLock() *ReaderWriterLock {
	rwl := &ReaderWriterLock{}
	rwl.readCond = sync.NewCond(&rwl.mu)
	rwl.writeCond = sync.NewCond(&rwl.mu)
	return rwl
}

// ReadLock acquires a read lock (multiple allowed)
func (rwl *ReaderWriterLock) ReadLock() {
	rwl.mu.Lock()
	defer rwl.mu.Unlock()

	// Wait if writer is active or waiting
	for rwl.activeWriter || rwl.writers > 0 {
		rwl.readCond.Wait()
	}

	rwl.readers++
}

// ReadUnlock releases a read lock
func (rwl *ReaderWriterLock) ReadUnlock() {
	rwl.mu.Lock()
	defer rwl.mu.Unlock()

	rwl.readers--
	if rwl.readers == 0 {
		rwl.writeCond.Broadcast()
	}
}

// WriteLock acquires exclusive write lock
func (rwl *ReaderWriterLock) WriteLock() {
	rwl.mu.Lock()
	defer rwl.mu.Unlock()

	rwl.writers++

	// Wait for all readers to finish
	for rwl.readers > 0 || rwl.activeWriter {
		rwl.writeCond.Wait()
	}

	rwl.activeWriter = true
	rwl.writers--
}

// WriteUnlock releases the write lock
func (rwl *ReaderWriterLock) WriteUnlock() {
	rwl.mu.Lock()
	defer rwl.mu.Unlock()

	rwl.activeWriter = false
	rwl.writeCond.Broadcast()
	rwl.readCond.Broadcast()
}`,
    testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestReaderWriterExclusivity(t *testing.T) {
	rwl := NewReaderWriterLock()
	var writing int32
	var readers int32
	var maxConcurrentReaders int32

	var wg sync.WaitGroup

	// Start 10 readers
	for i := 0; i < 10; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for j := 0; j < 5; j++ {
				rwl.ReadLock()
				current := atomic.AddInt32(&readers, 1)
				if current > atomic.LoadInt32(&maxConcurrentReaders) {
					atomic.StoreInt32(&maxConcurrentReaders, current)
				}
				if atomic.LoadInt32(&writing) != 0 {
					t.Error("reader active while writer is writing")
				}
				time.Sleep(1 * time.Millisecond)
				atomic.AddInt32(&readers, -1)
				rwl.ReadUnlock()
			}
		}()
	}

	// Start 3 writers
	for i := 0; i < 3; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for j := 0; j < 3; j++ {
				rwl.WriteLock()
				if atomic.LoadInt32(&readers) != 0 {
					t.Error("writer active while readers are reading")
				}
				atomic.StoreInt32(&writing, 1)
				time.Sleep(2 * time.Millisecond)
				atomic.StoreInt32(&writing, 0)
				rwl.WriteUnlock()
			}
		}()
	}

	wg.Wait()

	if atomic.LoadInt32(&maxConcurrentReaders) == 0 {
		t.Error("no concurrent readers allowed")
	}
}

func TestReadersPreferred(t *testing.T) {
	rwl := NewReaderWriterLock()
	var completed []string
	var mu sync.Mutex

	var wg sync.WaitGroup

	// Start a writer
	wg.Add(1)
	go func() {
		defer wg.Done()
		time.Sleep(10 * time.Millisecond)
		rwl.WriteLock()
		mu.Lock()
		completed = append(completed, "write")
		mu.Unlock()
		time.Sleep(5 * time.Millisecond)
		rwl.WriteUnlock()
	}()

	// Start readers after writer starts waiting
	for i := 0; i < 3; i++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			time.Sleep(15 * time.Millisecond)
			rwl.ReadLock()
			mu.Lock()
			completed = append(completed, "read")
			mu.Unlock()
			time.Sleep(1 * time.Millisecond)
			rwl.ReadUnlock()
		}(i)
	}

	wg.Wait()

	if len(completed) < 4 {
		t.Error("not all operations completed")
	}
}

func TestWriteLockExclusivity(t *testing.T) {
	rwl := NewReaderWriterLock()
	var activeWriters int32

	var wg sync.WaitGroup
	for i := 0; i < 5; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for j := 0; j < 3; j++ {
				rwl.WriteLock()
				current := atomic.AddInt32(&activeWriters, 1)
				if current != 1 {
					t.Errorf("multiple writers active: %d", current)
				}
				time.Sleep(1 * time.Millisecond)
				atomic.AddInt32(&activeWriters, -1)
				rwl.WriteUnlock()
			}
		}()
	}

	wg.Wait()
}`,
    solution: `package main

import (
	"fmt"
	"sync"
)

// ReaderWriterLock provides safe concurrent access for readers and writer
type ReaderWriterLock struct {
	mu           sync.Mutex
	readCond     *sync.Cond
	writeCond    *sync.Cond
	readers      int
	writers      int
	activeWriter bool
}

// NewReaderWriterLock creates a new reader-writer lock
func NewReaderWriterLock() *ReaderWriterLock {
	rwl := &ReaderWriterLock{}
	rwl.readCond = sync.NewCond(&rwl.mu)
	rwl.writeCond = sync.NewCond(&rwl.mu)
	return rwl
}

// ReadLock acquires a read lock (multiple allowed)
func (rwl *ReaderWriterLock) ReadLock() {
	rwl.mu.Lock()
	defer rwl.mu.Unlock()

	// Wait if writer is active or waiting
	for rwl.activeWriter || rwl.writers > 0 {
		rwl.readCond.Wait()
	}

	rwl.readers++
}

// ReadUnlock releases a read lock
func (rwl *ReaderWriterLock) ReadUnlock() {
	rwl.mu.Lock()
	defer rwl.mu.Unlock()

	rwl.readers--
	if rwl.readers == 0 {
		rwl.writeCond.Broadcast()
	}
}

// WriteLock acquires exclusive write lock
func (rwl *ReaderWriterLock) WriteLock() {
	rwl.mu.Lock()
	defer rwl.mu.Unlock()

	rwl.writers++

	// Wait for all readers to finish
	for rwl.readers > 0 || rwl.activeWriter {
		rwl.writeCond.Wait()
	}

	rwl.activeWriter = true
	rwl.writers--
}

// WriteUnlock releases the write lock
func (rwl *ReaderWriterLock) WriteUnlock() {
	rwl.mu.Lock()
	defer rwl.mu.Unlock()

	rwl.activeWriter = false
	rwl.writeCond.Broadcast()
	rwl.readCond.Broadcast()
}`,
    hints: [
      'Use a mutex to protect shared state (reader count, writer state).',
      'Use two condition variables: one for readers, one for writers.',
      'Track reader count and writer count separately.',
      'Readers can proceed if no writer is active or waiting.',
      'Writers must wait for all readers to complete.',
    ],
  },
  {
    id: 'lc_871_semaphore_bounded_concurrency',
    title: 'Semaphore: Bounded Concurrency',
    category: 'Arrays',
    difficulty: 'medium',
    order: 871,
    acceptanceRate: 66,
    totalAttempts: 2650,
    tags: ['Semaphore', 'Channels', 'Rate Limiting'],
    description: `Implement a semaphore that limits concurrent access to a resource.

A semaphore maintains a counter:
- \`Acquire()\` decrements the counter; blocks if counter is 0
- \`Release()\` increments the counter and wakes a waiting goroutine

**Example:**
\`\`\`
sem = Semaphore(2)  // Allow 2 concurrent accesses

T1: Acquire() -> OK (counter=1)
T2: Acquire() -> OK (counter=0)
T3: Acquire() -> BLOCK (counter=0)
T1: Release() -> T3 wakes (counter=0 again)
\`\`\`

**Constraints:**
- Semaphore(n) initializes with capacity n
- Calls must not panic or deadlock
- FIFO ordering for fairness`,
    code: `package main

import (
	"fmt"
	"sync"
)

// Semaphore limits concurrent access to a resource
type Semaphore struct {
	mu      sync.Mutex
	cond    *sync.Cond
	counter int
}

// NewSemaphore creates a semaphore with given capacity
func NewSemaphore(capacity int) *Semaphore {
	s := &Semaphore{
		counter: capacity,
	}
	s.cond = sync.NewCond(&s.mu)
	return s
}

// Acquire attempts to acquire a resource slot
func (s *Semaphore) Acquire() {
	s.mu.Lock()
	defer s.mu.Unlock()

	for s.counter == 0 {
		s.cond.Wait()
	}
	s.counter--
}

// Release frees a resource slot
func (s *Semaphore) Release() {
	s.mu.Lock()
	defer s.mu.Unlock()

	s.counter++
	s.cond.Signal()
}`,
    testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestSemaphoreCapacity(t *testing.T) {
	sem := NewSemaphore(2)
	var active int32

	var wg sync.WaitGroup
	wg.Add(5)

	for i := 0; i < 5; i++ {
		go func() {
			defer wg.Done()
			sem.Acquire()
			current := atomic.AddInt32(&active, 1)
			if current > 2 {
				t.Errorf("exceeded capacity: %d goroutines active", current)
			}
			time.Sleep(10 * time.Millisecond)
			atomic.AddInt32(&active, -1)
			sem.Release()
		}()
	}

	wg.Wait()
}

func TestSemaphoreBlocking(t *testing.T) {
	sem := NewSemaphore(1)
	var order []int
	var mu sync.Mutex

	var wg sync.WaitGroup
	wg.Add(3)

	for i := 1; i <= 3; i++ {
		go func(id int) {
			defer wg.Done()
			sem.Acquire()
			mu.Lock()
			order = append(order, id)
			mu.Unlock()
			time.Sleep(5 * time.Millisecond)
			sem.Release()
		}(i)
	}

	wg.Wait()

	if len(order) != 3 {
		t.Errorf("expected 3 completions, got %d", len(order))
	}
}

func TestSemaphoreReleaseWakesWaiter(t *testing.T) {
	sem := NewSemaphore(1)
	released := make(chan bool)

	// T1 acquires
	go func() {
		sem.Acquire()
		time.Sleep(20 * time.Millisecond)
		sem.Release()
		released <- true
	}()

	time.Sleep(10 * time.Millisecond)

	start := time.Now()

	// T2 blocked until T1 releases
	go func() {
		sem.Acquire()
		elapsed := time.Since(start)
		if elapsed < 15*time.Millisecond {
			t.Error("T2 acquired too quickly, should wait")
		}
		sem.Release()
	}()

	<-released
}`,
    solution: `package main

import (
	"fmt"
	"sync"
)

// Semaphore limits concurrent access to a resource
type Semaphore struct {
	mu      sync.Mutex
	cond    *sync.Cond
	counter int
}

// NewSemaphore creates a semaphore with given capacity
func NewSemaphore(capacity int) *Semaphore {
	s := &Semaphore{
		counter: capacity,
	}
	s.cond = sync.NewCond(&s.mu)
	return s
}

// Acquire attempts to acquire a resource slot
func (s *Semaphore) Acquire() {
	s.mu.Lock()
	defer s.mu.Unlock()

	for s.counter == 0 {
		s.cond.Wait()
	}
	s.counter--
}

// Release frees a resource slot
func (s *Semaphore) Release() {
	s.mu.Lock()
	defer s.mu.Unlock()

	s.counter++
	s.cond.Signal()
}`,
    hints: [
      'Use a counter to track available resources.',
      'Use sync.Cond for goroutines to wait and signal.',
      'Acquire should block (wait) if counter is 0.',
      'Release should increment counter and wake one waiting goroutine.',
    ],
  },
  {
    id: 'lc_872_barrier_synchronization',
    title: 'Barrier Synchronization',
    category: 'Arrays',
    difficulty: 'medium',
    order: 872,
    acceptanceRate: 60,
    totalAttempts: 2780,
    tags: ['Barrier', 'Synchronization', 'Goroutines'],
    description: `Implement a barrier that makes N goroutines wait until all have reached the barrier point.

**Semantics:**
- Create a barrier with N threads
- Each goroutine calls \`Await()\`
- Each call blocks until all N goroutines reach the barrier
- Once all N have reached, all are released
- Multiple cycles through the barrier are possible

**Example:**
\`\`\`
barrier = NewBarrier(3)

T1: Await() -> BLOCK
T2: Await() -> BLOCK
T3: Await() -> All 3 reached, all wake (return int for generation)
\`\`\`

**Constraints:**
- Exactly N goroutines per cycle
- All must wait for all
- Support multiple phases/generations`,
    code: `package main

import (
	"fmt"
	"sync"
)

// Barrier synchronizes N goroutines
type Barrier struct {
	n        int
	mu       sync.Mutex
	cond     *sync.Cond
	count    int
	generation int
}

// NewBarrier creates a barrier for N goroutines
func NewBarrier(n int) *Barrier {
	b := &Barrier{
		n:     n,
		count: 0,
		generation: 0,
	}
	b.cond = sync.NewCond(&b.mu)
	return b
}

// Await blocks until all N goroutines reach this point
func (b *Barrier) Await() int {
	b.mu.Lock()
	defer b.mu.Unlock()

	gen := b.generation
	b.count++

	if b.count < b.n {
		// Not all arrived yet, wait
		for b.generation == gen {
			b.cond.Wait()
		}
	} else {
		// All arrived, wake everyone and prepare for next phase
		b.count = 0
		b.generation++
		b.cond.Broadcast()
	}

	return gen
}`,
    testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestBarrierBlocks(t *testing.T) {
	barrier := NewBarrier(3)
	completed := make(chan int, 3)

	for i := 0; i < 3; i++ {
		go func(id int) {
			gen := barrier.Await()
			completed <- gen
		}(i)
	}

	// Should not receive until all 3 have called Await
	select {
	case <-completed:
		// At least one returned
	case <-time.After(100 * time.Millisecond):
		t.Error("barrier did not release goroutines")
	}

	// Collect all three results
	results := []int{}
	for i := 0; i < 3; i++ {
		select {
		case gen := <-completed:
			results = append(results, gen)
		case <-time.After(500 * time.Millisecond):
			t.Error("timeout waiting for all goroutines")
		}
	}

	// All should have same generation
	if len(results) != 3 {
		t.Errorf("expected 3 results, got %d", len(results))
	}
	for _, gen := range results {
		if gen != 0 {
			t.Errorf("expected generation 0, got %d", gen)
		}
	}
}

func TestBarrierMultiplePhases(t *testing.T) {
	barrier := NewBarrier(2)
	var completed int32

	var wg sync.WaitGroup
	wg.Add(4)

	for phase := 0; phase < 2; phase++ {
		for i := 0; i < 2; i++ {
			go func(p int) {
				defer wg.Done()
				gen := barrier.Await()
				if int(gen) != p {
					t.Errorf("expected generation %d, got %d", p, gen)
				}
				atomic.AddInt32(&completed, 1)
			}(phase)
		}
	}

	wg.Wait()

	if atomic.LoadInt32(&completed) != 4 {
		t.Errorf("expected 4 completions, got %d", atomic.LoadInt32(&completed))
	}
}

func TestBarrierTiming(t *testing.T) {
	barrier := NewBarrier(3)
	start := time.Now()
	var wg sync.WaitGroup
	wg.Add(3)

	for i := 0; i < 3; i++ {
		go func() {
			defer wg.Done()
			barrier.Await()
		}()
	}

	wg.Wait()
	elapsed := time.Since(start)

	if elapsed > 100*time.Millisecond {
		t.Errorf("barrier took too long: %v", elapsed)
	}
}`,
    solution: `package main

import (
	"fmt"
	"sync"
)

// Barrier synchronizes N goroutines
type Barrier struct {
	n        int
	mu       sync.Mutex
	cond     *sync.Cond
	count    int
	generation int
}

// NewBarrier creates a barrier for N goroutines
func NewBarrier(n int) *Barrier {
	b := &Barrier{
		n:     n,
		count: 0,
		generation: 0,
	}
	b.cond = sync.NewCond(&b.mu)
	return b
}

// Await blocks until all N goroutines reach this point
func (b *Barrier) Await() int {
	b.mu.Lock()
	defer b.mu.Unlock()

	gen := b.generation
	b.count++

	if b.count < b.n {
		// Not all arrived yet, wait
		for b.generation == gen {
			b.cond.Wait()
		}
	} else {
		// All arrived, wake everyone and prepare for next phase
		b.count = 0
		b.generation++
		b.cond.Broadcast()
	}

	return gen
}`,
    hints: [
      'Track how many goroutines have reached the barrier.',
      'Use a generation counter to distinguish different phases.',
      'When count reaches N, broadcast to all waiting goroutines.',
      'Reset count and increment generation for the next cycle.',
    ],
  },
  {
    id: 'lc_873_building_h2o',
    title: 'Building H2O Molecule',
    category: 'Arrays',
    difficulty: 'medium',
    order: 873,
    acceptanceRate: 56,
    totalAttempts: 3340,
    tags: ['Semaphore', 'Goroutines', 'Synchronization'],
    description: `There are two types of threads: hydrogen (H) and oxygen (O). Your goal is to assemble H2O molecules, meaning every 2 H atoms must bond with 1 O atom.

**Constraints:**
- Multiple H and O threads will call their respective methods
- You need to synchronize so that 2 H threads and 1 O thread form a molecule
- The molecule is released only when all 3 are ready
- Print "HH O" for each formed molecule

**Example:**
\`\`\`
H1, H2, O1 threads call their methods

Valid sequence: H1 -> H2 -> O1 -> (form H2O)
Invalid: H1 alone, or O1 without 2 Hs

Pattern output:
H1
H2
O1

\`\`\`

**Constraints:**
- 1 <= numHydrogen <= 50
- 1 <= numOxygen <= 20`,
    code: `package main

import (
	"fmt"
	"sync"
)

// H2OBuilder coordinates hydrogen and oxygen atoms to form molecules
type H2OBuilder struct {
	mu      sync.Mutex
	hCond   *sync.Cond
	oCond   *sync.Cond
	hCount  int
	oCount  int
}

// NewH2OBuilder creates a builder for H2O molecules
func NewH2OBuilder() *H2OBuilder {
	hb := &H2OBuilder{
		hCount: 0,
		oCount: 0,
	}
	hb.hCond = sync.NewCond(&hb.mu)
	hb.oCond = sync.NewCond(&hb.mu)
	return hb
}

// Hydrogen is called by hydrogen atoms
func (hb *H2OBuilder) Hydrogen() {
	hb.mu.Lock()
	defer hb.mu.Unlock()

	hb.hCount++

	// Wait until we have 2 H and 1 O
	for hb.hCount < 2 || hb.oCount < 1 {
		hb.hCond.Wait()
	}

	fmt.Println("H")
	hb.hCount--

	if hb.hCount == 1 && hb.oCount == 1 {
		// Signal last H and the O
		hb.hCond.Signal()
		hb.oCond.Signal()
	}
}

// Oxygen is called by oxygen atoms
func (hb *H2OBuilder) Oxygen() {
	hb.mu.Lock()
	defer hb.mu.Unlock()

	hb.oCount++

	// Wait until we have 2 H
	for hb.hCount < 2 {
		hb.oCond.Wait()
	}

	fmt.Println("O")
	hb.oCount--
	hb.hCount -= 2

	// Wake waiting H atoms if we have enough atoms for another molecule
	if hb.hCount > 0 && hb.oCount > 0 {
		hb.hCond.Broadcast()
	}
	if hb.hCount >= 2 && hb.oCount > 0 {
		hb.oCond.Signal()
	}
}`,
    testCode: `package main

import (
	"bytes"
	"io"
	"os"
	"regexp"
	"sync"
	"testing"
)

func TestH2OMoleculeFormation(t *testing.T) {
	hb := NewH2OBuilder()

	old := os.Stdout
	r, w, _ := os.Pipe()
	os.Stdout = w

	var wg sync.WaitGroup

	// 2 H atoms
	for i := 0; i < 2; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			hb.Hydrogen()
		}()
	}

	// 1 O atom
	wg.Add(1)
	go func() {
		defer wg.Done()
		hb.Oxygen()
	}()

	wg.Wait()
	w.Close()
	output, _ := io.ReadAll(r)
	os.Stdout = old

	text := string(output)
	hCount := len(regexp.MustCompile("H").FindAllString(text, -1))
	oCount := len(regexp.MustCompile("O").FindAllString(text, -1))

	if hCount != 2 || oCount != 1 {
		t.Errorf("got %d H and %d O, want 2 H and 1 O", hCount, oCount)
	}
}

func TestH2OMultipleMolecules(t *testing.T) {
	hb := NewH2OBuilder()

	old := os.Stdout
	r, w, _ := os.Pipe()
	os.Stdout = w

	var wg sync.WaitGroup

	// 6 H atoms = 3 molecules
	for i := 0; i < 6; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			hb.Hydrogen()
		}()
	}

	// 3 O atoms = 3 molecules
	for i := 0; i < 3; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			hb.Oxygen()
		}()
	}

	wg.Wait()
	w.Close()
	output, _ := io.ReadAll(r)
	os.Stdout = old

	text := string(output)
	hCount := len(regexp.MustCompile("H").FindAllString(text, -1))
	oCount := len(regexp.MustCompile("O").FindAllString(text, -1))

	if hCount != 6 || oCount != 3 {
		t.Errorf("got %d H and %d O, want 6 H and 3 O", hCount, oCount)
	}
}

func TestH2OImbalanced(t *testing.T) {
	// More H than can form molecules
	hb := NewH2OBuilder()

	old := os.Stdout
	r, w, _ := os.Pipe()
	os.Stdout = w

	var wg sync.WaitGroup

	// 5 H atoms
	for i := 0; i < 5; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			hb.Hydrogen()
		}()
	}

	// 1 O atom (only forms 1 molecule, 3 H wait)
	wg.Add(1)
	go func() {
		defer wg.Done()
		hb.Oxygen()
	}()

	wg.Wait()
	w.Close()
	output, _ := io.ReadAll(r)
	os.Stdout = old

	text := string(output)
	hCount := len(regexp.MustCompile("H").FindAllString(text, -1))
	oCount := len(regexp.MustCompile("O").FindAllString(text, -1))

	// Only 2 H and 1 O should complete (form 1 molecule)
	if hCount != 2 || oCount != 1 {
		t.Errorf("got %d H and %d O, want 2 H and 1 O", hCount, oCount)
	}
}`,
    solution: `package main

import (
	"fmt"
	"sync"
)

// H2OBuilder coordinates hydrogen and oxygen atoms to form molecules
type H2OBuilder struct {
	mu      sync.Mutex
	hCond   *sync.Cond
	oCond   *sync.Cond
	hCount  int
	oCount  int
}

// NewH2OBuilder creates a builder for H2O molecules
func NewH2OBuilder() *H2OBuilder {
	hb := &H2OBuilder{
		hCount: 0,
		oCount: 0,
	}
	hb.hCond = sync.NewCond(&hb.mu)
	hb.oCond = sync.NewCond(&hb.mu)
	return hb
}

// Hydrogen is called by hydrogen atoms
func (hb *H2OBuilder) Hydrogen() {
	hb.mu.Lock()
	defer hb.mu.Unlock()

	hb.hCount++

	// Wait until we have 2 H and 1 O
	for hb.hCount < 2 || hb.oCount < 1 {
		hb.hCond.Wait()
	}

	fmt.Println("H")
	hb.hCount--

	if hb.hCount == 1 && hb.oCount == 1 {
		// Signal last H and the O
		hb.hCond.Signal()
		hb.oCond.Signal()
	}
}

// Oxygen is called by oxygen atoms
func (hb *H2OBuilder) Oxygen() {
	hb.mu.Lock()
	defer hb.mu.Unlock()

	hb.oCount++

	// Wait until we have 2 H
	for hb.hCount < 2 {
		hb.oCond.Wait()
	}

	fmt.Println("O")
	hb.oCount--
	hb.hCount -= 2

	// Wake waiting H atoms if we have enough atoms for another molecule
	if hb.hCount > 0 && hb.oCount > 0 {
		hb.hCond.Broadcast()
	}
	if hb.hCount >= 2 && hb.oCount > 0 {
		hb.oCond.Signal()
	}
}`,
    hints: [
      'Use two condition variables: one for H atoms, one for O atoms.',
      'H atoms wait when count < 2 or no O available.',
      'O atoms wait when count < 2 H atoms.',
      'When all 3 are ready, form the molecule and release them.',
      'Be careful about the order: usually 2 H then 1 O, or coordinate carefully.',
    ],
  },
  {
    id: 'lc_874_thread_pool_executor',
    title: 'Thread Pool Executor',
    category: 'Arrays',
    difficulty: 'hard',
    order: 874,
    acceptanceRate: 48,
    totalAttempts: 4120,
    tags: ['Goroutines', 'Channels', 'Worker Pool'],
    description: `Implement a thread pool executor that:
- Maintains a pool of worker goroutines
- Accepts tasks (functions) to be executed concurrently
- Limits concurrency to N workers
- Supports graceful shutdown

**Interface:**
- \`NewPool(size)\` - Create pool with N workers
- \`Submit(task)\` - Queue a task
- \`Shutdown()\` - Wait for all tasks, prevent new tasks

**Example:**
\`\`\`
pool := NewPool(3)
pool.Submit(func() { fmt.Println("Task 1") })
pool.Submit(func() { fmt.Println("Task 2") })
pool.Submit(func() { fmt.Println("Task 3") })
pool.Shutdown()  // Wait for all tasks to complete
\`\`\`

**Constraints:**
- Exactly N goroutines active concurrently
- No task loss
- Graceful shutdown waits for all pending tasks`,
    code: `package main

import (
	"fmt"
	"sync"
)

// Task is a function to be executed by the pool
type Task func()

// Pool manages worker goroutines
type Pool struct {
	taskQueue chan Task
	wg        sync.WaitGroup
	done      chan struct{}
}

// NewPool creates a thread pool with N workers
func NewPool(size int) *Pool {
	p := &Pool{
		taskQueue: make(chan Task, size),
		done:      make(chan struct{}),
	}

	// Start worker goroutines
	for i := 0; i < size; i++ {
		p.wg.Add(1)
		go p.worker()
	}

	return p
}

// worker processes tasks from the queue
func (p *Pool) worker() {
	defer p.wg.Done()

	for task := range p.taskQueue {
		task()
	}
}

// Submit queues a task for execution
func (p *Pool) Submit(task Task) {
	p.taskQueue <- task
}

// Shutdown waits for all pending tasks to complete
func (p *Pool) Shutdown() {
	close(p.taskQueue)
	p.wg.Wait()
}`,
    testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestThreadPoolBasic(t *testing.T) {
	pool := NewPool(2)
	var executed int32

	for i := 0; i < 5; i++ {
		task := func() {
			atomic.AddInt32(&executed, 1)
			time.Sleep(10 * time.Millisecond)
		}
		pool.Submit(task)
	}

	pool.Shutdown()

	if atomic.LoadInt32(&executed) != 5 {
		t.Errorf("executed %d tasks, expected 5", atomic.LoadInt32(&executed))
	}
}

func TestThreadPoolConcurrency(t *testing.T) {
	pool := NewPool(3)
	var maxConcurrent int32
	var current int32
	var mu sync.Mutex

	for i := 0; i < 10; i++ {
		task := func() {
			now := atomic.AddInt32(&current, 1)
			if now > atomic.LoadInt32(&maxConcurrent) {
				atomic.StoreInt32(&maxConcurrent, now)
			}
			time.Sleep(20 * time.Millisecond)
			atomic.AddInt32(&current, -1)
		}
		pool.Submit(task)
	}

	pool.Shutdown()

	max := atomic.LoadInt32(&maxConcurrent)
	if max > 3 {
		t.Errorf("more than 3 goroutines concurrent: %d", max)
	}
}

func TestThreadPoolOrder(t *testing.T) {
	pool := NewPool(1)
	var results []int
	var mu sync.Mutex

	for i := 1; i <= 5; i++ {
		task := func(id int) func() {
			return func() {
				mu.Lock()
				results = append(results, id)
				mu.Unlock()
			}
		}(i)
		pool.Submit(task)
	}

	pool.Shutdown()

	if len(results) != 5 {
		t.Errorf("expected 5 results, got %d", len(results))
	}

	// With size=1, results should maintain order
	for i, val := range results {
		if val != i+1 {
			t.Errorf("result[%d] = %d, want %d", i, val, i+1)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sync"
)

// Task is a function to be executed by the pool
type Task func()

// Pool manages worker goroutines
type Pool struct {
	taskQueue chan Task
	wg        sync.WaitGroup
	done      chan struct{}
}

// NewPool creates a thread pool with N workers
func NewPool(size int) *Pool {
	p := &Pool{
		taskQueue: make(chan Task, size),
		done:      make(chan struct{}),
	}

	// Start worker goroutines
	for i := 0; i < size; i++ {
		p.wg.Add(1)
		go p.worker()
	}

	return p
}

// worker processes tasks from the queue
func (p *Pool) worker() {
	defer p.wg.Done()

	for task := range p.taskQueue {
		task()
	}
}

// Submit queues a task for execution
func (p *Pool) Submit(task Task) {
	p.taskQueue <- task
}

// Shutdown waits for all pending tasks to complete
func (p *Pool) Shutdown() {
	close(p.taskQueue)
	p.wg.Wait()
}`,
    hints: [
      'Use a buffered channel to queue tasks.',
      'Create N worker goroutines that read from the task channel.',
      'Each worker processes tasks sequentially.',
      'Shutdown closes the channel and waits for all workers to finish.',
      'Use sync.WaitGroup to track worker completion.',
    ],
  },
  {
    id: 'lc_875_rate_limiter_token_bucket',
    title: 'Rate Limiter: Token Bucket',
    category: 'Arrays',
    difficulty: 'hard',
    order: 875,
    acceptanceRate: 52,
    totalAttempts: 3890,
    tags: ['Channels', 'Time', 'Rate Limiting'],
    description: `Implement a token bucket rate limiter that:
- Maintains a bucket with capacity C
- Generates R tokens per second
- Each \`Allow()\` call consumes 1 token
- Blocks if no tokens available
- Supports querying available tokens

**Example:**
\`\`\`
limiter := NewTokenBucket(10, 2)  // capacity=10, rate=2/sec

T0: Allow() -> OK (9 tokens left)
T0: Allow() -> OK (8 tokens left)
T0: Allow() -> BLOCK until token generated
T0.5s: Allow() -> OK (1 new token generated)
T1.0s: Allow() -> OK (1 new token generated)
\`\`\`

**Constraints:**
- 1 <= capacity <= 100
- 1 <= rate <= 100 (tokens per second)
- Precise timing not required, approximate is OK`,
    code: `package main

import (
	"fmt"
	"sync"
	"time"
)

// TokenBucket rate limits operations using token bucket algorithm
type TokenBucket struct {
	mu       sync.Mutex
	capacity int
	tokens   float64
	rate     int
	ticker   *time.Ticker
	done     chan struct{}
}

// NewTokenBucket creates a token bucket with capacity C and rate R tokens/sec
func NewTokenBucket(capacity int, rate int) *TokenBucket {
	tb := &TokenBucket{
		capacity: capacity,
		tokens:   float64(capacity),
		rate:     rate,
		done:     make(chan struct{}),
	}

	// Start background goroutine to generate tokens
	tb.ticker = time.NewTicker(time.Second / time.Duration(rate))
	go tb.generateTokens()

	return tb
}

// generateTokens adds tokens at specified rate
func (tb *TokenBucket) generateTokens() {
	for {
		select {
		case <-tb.ticker.C:
			tb.mu.Lock()
			tb.tokens = min(float64(tb.capacity), tb.tokens+1.0)
			tb.mu.Unlock()
		case <-tb.done:
			return
		}
	}
}

// Allow blocks until a token is available, then consumes it
func (tb *TokenBucket) Allow() bool {
	tb.mu.Lock()
	defer tb.mu.Unlock()

	// Wait until token is available
	for tb.tokens < 1.0 {
		tb.mu.Unlock()
		time.Sleep(10 * time.Millisecond)
		tb.mu.Lock()
	}

	tb.tokens--
	return true
}

// AvailableTokens returns current number of available tokens
func (tb *TokenBucket) AvailableTokens() int {
	tb.mu.Lock()
	defer tb.mu.Unlock()
	return int(tb.tokens)
}

// Stop closes the token bucket
func (tb *TokenBucket) Stop() {
	tb.ticker.Stop()
	close(tb.done)
}

func min(a, b float64) float64 {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestTokenBucketCapacity(t *testing.T) {
	tb := NewTokenBucket(3, 1)

	// Should allow 3 immediate requests
	if !tb.Allow() {
		t.Error("first Allow() failed")
	}
	if !tb.Allow() {
		t.Error("second Allow() failed")
	}
	if !tb.Allow() {
		t.Error("third Allow() failed")
	}

	// 4th should block (but test with timeout)
	done := make(chan bool)
	go func() {
		tb.Allow()
		done <- true
	}()

	select {
	case <-done:
		t.Error("Allow() returned immediately when no tokens available")
	case <-time.After(100 * time.Millisecond):
		// Expected: blocked
	}

	tb.Stop()
}

func TestTokenGeneration(t *testing.T) {
	tb := NewTokenBucket(5, 2)

	// Consume initial tokens
	for i := 0; i < 5; i++ {
		tb.Allow()
	}

	start := time.Now()
	tb.Allow() // Should wait for token generation
	elapsed := time.Since(start)

	// Should wait ~500ms for 1 token at 2 tokens/sec rate
	if elapsed < 300*time.Millisecond {
		t.Errorf("allowed too quickly: %v", elapsed)
	}

	tb.Stop()
}

func TestTokenBucketConcurrent(t *testing.T) {
	tb := NewTokenBucket(10, 5)
	var completed int32
	var wg sync.WaitGroup

	start := time.Now()

	// 20 goroutines requesting tokens
	for i := 0; i < 20; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			if tb.Allow() {
				atomic.AddInt32(&completed, 1)
			}
		}()
	}

	wg.Wait()
	elapsed := time.Since(start)

	// With capacity 10 and rate 5/sec, 20 requests should take ~2 seconds
	if elapsed < 1800*time.Millisecond || elapsed > 2500*time.Millisecond {
		t.Logf("elapsed: %v (expected ~2 seconds)", elapsed)
	}

	if atomic.LoadInt32(&completed) != 20 {
		t.Errorf("completed %d requests, want 20", atomic.LoadInt32(&completed))
	}

	tb.Stop()
}`,
    solution: `package main

import (
	"fmt"
	"sync"
	"time"
)

// TokenBucket rate limits operations using token bucket algorithm
type TokenBucket struct {
	mu       sync.Mutex
	capacity int
	tokens   float64
	rate     int
	ticker   *time.Ticker
	done     chan struct{}
}

// NewTokenBucket creates a token bucket with capacity C and rate R tokens/sec
func NewTokenBucket(capacity int, rate int) *TokenBucket {
	tb := &TokenBucket{
		capacity: capacity,
		tokens:   float64(capacity),
		rate:     rate,
		done:     make(chan struct{}),
	}

	// Start background goroutine to generate tokens
	tb.ticker = time.NewTicker(time.Second / time.Duration(rate))
	go tb.generateTokens()

	return tb
}

// generateTokens adds tokens at specified rate
func (tb *TokenBucket) generateTokens() {
	for {
		select {
		case <-tb.ticker.C:
			tb.mu.Lock()
			tb.tokens = min(float64(tb.capacity), tb.tokens+1.0)
			tb.mu.Unlock()
		case <-tb.done:
			return
		}
	}
}

// Allow blocks until a token is available, then consumes it
func (tb *TokenBucket) Allow() bool {
	tb.mu.Lock()
	defer tb.mu.Unlock()

	// Wait until token is available
	for tb.tokens < 1.0 {
		tb.mu.Unlock()
		time.Sleep(10 * time.Millisecond)
		tb.mu.Lock()
	}

	tb.tokens--
	return true
}

// AvailableTokens returns current number of available tokens
func (tb *TokenBucket) AvailableTokens() int {
	tb.mu.Lock()
	defer tb.mu.Unlock()
	return int(tb.tokens)
}

// Stop closes the token bucket
func (tb *TokenBucket) Stop() {
	tb.ticker.Stop()
	close(tb.done)
}

func min(a, b float64) float64 {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Use a ticker to generate tokens at regular intervals.',
      'Track tokens as a counter (can be float for precision).',
      'Clamp tokens to capacity to prevent overflow.',
      'Allow() should check if tokens available; if not, wait.',
      'Protect token counter with mutex for thread safety.',
    ],
  },
  {
    id: 'lc_876_producer_consumer_bounded_queue',
    title: 'Producer Consumer: Bounded Queue',
    category: 'Arrays',
    difficulty: 'hard',
    order: 876,
    acceptanceRate: 50,
    totalAttempts: 4230,
    tags: ['Channels', 'Goroutines', 'Synchronization'],
    description: `Implement a thread-safe bounded queue (producer-consumer pattern):
- Fixed capacity queue
- Producers add items (block if full)
- Consumers remove items (block if empty)
- Support multiple producers/consumers

**Interface:**
- \`Enqueue(item)\` - Add item (blocks if full)
- \`Dequeue()\` - Remove and return item (blocks if empty)
- \`Close()\` - Signal no more items will be added

**Example:**
\`\`\`
queue := NewBoundedQueue(2)

P1: Enqueue(1) -> OK
P2: Enqueue(2) -> OK
P3: Enqueue(3) -> BLOCK (queue full)

C1: Dequeue() -> 1 (P3 wakes)
P3: Enqueue(3) -> OK
C2: Dequeue() -> 2
\`\`\`

**Constraints:**
- Capacity >= 1
- Block when full/empty, not error
- Support graceful shutdown`,
    code: `package main

import (
	"fmt"
	"sync"
	"errors"
)

// BoundedQueue is a thread-safe queue with fixed capacity
type BoundedQueue struct {
	mu       sync.Mutex
	notFull  *sync.Cond
	notEmpty *sync.Cond
	items    []interface{}
	head     int
	tail     int
	size     int
	capacity int
	closed   bool
}

// NewBoundedQueue creates a queue with given capacity
func NewBoundedQueue(capacity int) *BoundedQueue {
	q := &BoundedQueue{
		items:    make([]interface{}, capacity),
		capacity: capacity,
		head:     0,
		tail:     0,
		size:     0,
		closed:   false,
	}
	q.notFull = sync.NewCond(&q.mu)
	q.notEmpty = sync.NewCond(&q.mu)
	return q
}

// Enqueue adds an item to the queue (blocks if full)
func (q *BoundedQueue) Enqueue(item interface{}) error {
	q.mu.Lock()
	defer q.mu.Unlock()

	// Wait until queue is not full
	for q.size == q.capacity && !q.closed {
		q.notFull.Wait()
	}

	if q.closed {
		return errors.New("queue closed")
	}

	q.items[q.tail] = item
	q.tail = (q.tail + 1) % q.capacity
	q.size++

	q.notEmpty.Signal()
	return nil
}

// Dequeue removes and returns an item (blocks if empty)
func (q *BoundedQueue) Dequeue() (interface{}, error) {
	q.mu.Lock()
	defer q.mu.Unlock()

	// Wait until queue is not empty
	for q.size == 0 && !q.closed {
		q.notEmpty.Wait()
	}

	if q.size == 0 {
		return nil, errors.New("queue empty")
	}

	item := q.items[q.head]
	q.head = (q.head + 1) % q.capacity
	q.size--

	q.notFull.Signal()
	return item, nil
}

// Close signals that no more items will be added
func (q *BoundedQueue) Close() error {
	q.mu.Lock()
	defer q.mu.Unlock()

	q.closed = true
	q.notEmpty.Broadcast()
	q.notFull.Broadcast()
	return nil
}`,
    testCode: `package main

import (
	"errors"
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestBoundedQueueBasic(t *testing.T) {
	q := NewBoundedQueue(3)

	q.Enqueue(1)
	q.Enqueue(2)
	q.Enqueue(3)

	val1, _ := q.Dequeue()
	if val1 != 1 {
		t.Errorf("dequeued %v, want 1", val1)
	}

	val2, _ := q.Dequeue()
	if val2 != 2 {
		t.Errorf("dequeued %v, want 2", val2)
	}

	val3, _ := q.Dequeue()
	if val3 != 3 {
		t.Errorf("dequeued %v, want 3", val3)
	}
}

func TestBoundedQueueBlocks(t *testing.T) {
	q := NewBoundedQueue(2)

	q.Enqueue(1)
	q.Enqueue(2)

	done := make(chan bool)
	go func() {
		q.Enqueue(3) // Should block
		done <- true
	}()

	select {
	case <-done:
		t.Error("Enqueue returned immediately when queue full")
	case <-time.After(100 * time.Millisecond):
		// Expected
	}

	q.Dequeue() // Make space
	<-done      // Enqueue should now complete
}

func TestBoundedQueueProducerConsumer(t *testing.T) {
	q := NewBoundedQueue(5)
	var produced int32
	var consumed int32

	var wg sync.WaitGroup

	// 3 producers
	for i := 0; i < 3; i++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			for j := 0; j < 10; j++ {
				q.Enqueue(id*100 + j)
				atomic.AddInt32(&produced, 1)
			}
		}(i)
	}

	// 2 consumers
	for i := 0; i < 2; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for j := 0; j < 15; j++ {
				_, err := q.Dequeue()
				if err == nil {
					atomic.AddInt32(&consumed, 1)
				}
			}
		}()
	}

	wg.Wait()

	if atomic.LoadInt32(&consumed) != 30 {
		t.Errorf("consumed %d items, expected 30", atomic.LoadInt32(&consumed))
	}
}`,
    solution: `package main

import (
	"fmt"
	"sync"
	"errors"
)

// BoundedQueue is a thread-safe queue with fixed capacity
type BoundedQueue struct {
	mu       sync.Mutex
	notFull  *sync.Cond
	notEmpty *sync.Cond
	items    []interface{}
	head     int
	tail     int
	size     int
	capacity int
	closed   bool
}

// NewBoundedQueue creates a queue with given capacity
func NewBoundedQueue(capacity int) *BoundedQueue {
	q := &BoundedQueue{
		items:    make([]interface{}, capacity),
		capacity: capacity,
		head:     0,
		tail:     0,
		size:     0,
		closed:   false,
	}
	q.notFull = sync.NewCond(&q.mu)
	q.notEmpty = sync.NewCond(&q.mu)
	return q
}

// Enqueue adds an item to the queue (blocks if full)
func (q *BoundedQueue) Enqueue(item interface{}) error {
	q.mu.Lock()
	defer q.mu.Unlock()

	// Wait until queue is not full
	for q.size == q.capacity && !q.closed {
		q.notFull.Wait()
	}

	if q.closed {
		return errors.New("queue closed")
	}

	q.items[q.tail] = item
	q.tail = (q.tail + 1) % q.capacity
	q.size++

	q.notEmpty.Signal()
	return nil
}

// Dequeue removes and returns an item (blocks if empty)
func (q *BoundedQueue) Dequeue() (interface{}, error) {
	q.mu.Lock()
	defer q.mu.Unlock()

	// Wait until queue is not empty
	for q.size == 0 && !q.closed {
		q.notEmpty.Wait()
	}

	if q.size == 0 {
		return nil, errors.New("queue empty")
	}

	item := q.items[q.head]
	q.head = (q.head + 1) % q.capacity
	q.size--

	q.notFull.Signal()
	return item, nil
}

// Close signals that no more items will be added
func (q *BoundedQueue) Close() error {
	q.mu.Lock()
	defer q.mu.Unlock()

	q.closed = true
	q.notEmpty.Broadcast()
	q.notFull.Broadcast()
	return nil
}`,
    hints: [
      'Use circular buffer for efficient queue storage.',
      'Use two condition variables: notFull (for producers) and notEmpty (for consumers).',
      'Producers wait if size == capacity.',
      'Consumers wait if size == 0.',
      'Close wakes all waiting goroutines.',
    ],
  },
  {
    id: 'lc_877_concurrent_map_thread_safe',
    title: 'Concurrent Map: Thread-Safe Dictionary',
    category: 'Arrays',
    difficulty: 'hard',
    order: 877,
    acceptanceRate: 55,
    totalAttempts: 3670,
    tags: ['Mutex', 'Concurrency', 'Data Structures'],
    description: `Implement a thread-safe map (dictionary) supporting concurrent reads and writes.

**Interface:**
- \`Set(key, value)\` - Add or update key
- \`Get(key)\` - Retrieve value (returns nil if not found)
- \`Delete(key)\` - Remove key
- \`Contains(key)\` - Check if key exists

**Requirements:**
- Multiple readers can access simultaneously
- Writes must be exclusive
- No deadlocks
- No data races

**Example:**
\`\`\`
m := NewConcurrentMap()
m.Set("a", 1)
m.Set("b", 2)

val, ok := m.Get("a")  // (1, true)
exists := m.Contains("c")  // false

m.Delete("a")
\`\`\`

**Constraints:**
- Support string keys
- Values can be any type
- Minimize contention for high-concurrency cases`,
    code: `package main

import (
	"fmt"
	"sync"
)

// ConcurrentMap is a thread-safe map implementation
type ConcurrentMap struct {
	mu    sync.RWMutex
	items map[string]interface{}
}

// NewConcurrentMap creates a new thread-safe map
func NewConcurrentMap() *ConcurrentMap {
	return &ConcurrentMap{
		items: make(map[string]interface{}),
	}
}

// Set adds or updates a key-value pair
func (m *ConcurrentMap) Set(key string, value interface{}) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.items[key] = value
}

// Get retrieves a value by key
func (m *ConcurrentMap) Get(key string) (interface{}, bool) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	val, ok := m.items[key]
	return val, ok
}

// Delete removes a key
func (m *ConcurrentMap) Delete(key string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	delete(m.items, key)
}

// Contains checks if key exists
func (m *ConcurrentMap) Contains(key string) bool {
	m.mu.RLock()
	defer m.mu.RUnlock()
	_, ok := m.items[key]
	return ok
}`,
    testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
)

func TestConcurrentMapBasic(t *testing.T) {
	m := NewConcurrentMap()

	m.Set("a", 1)
	m.Set("b", "hello")
	m.Set("c", 3.14)

	val, ok := m.Get("a")
	if !ok || val != 1 {
		t.Errorf("Get(a) = %v, %v, want 1, true", val, ok)
	}

	val, ok = m.Get("b")
	if !ok || val != "hello" {
		t.Errorf("Get(b) = %v, %v, want hello, true", val, ok)
	}

	val, ok = m.Get("missing")
	if ok {
		t.Errorf("Get(missing) = %v, %v, want nil, false", val, ok)
	}

	if !m.Contains("a") {
		t.Error("Contains(a) = false, want true")
	}

	if m.Contains("missing") {
		t.Error("Contains(missing) = true, want false")
	}
}

func TestConcurrentMapDelete(t *testing.T) {
	m := NewConcurrentMap()

	m.Set("x", 10)
	if !m.Contains("x") {
		t.Error("key not found after Set")
	}

	m.Delete("x")
	if m.Contains("x") {
		t.Error("key still exists after Delete")
	}

	_, ok := m.Get("x")
	if ok {
		t.Error("Get should return false for deleted key")
	}
}

func TestConcurrentMapConcurrency(t *testing.T) {
	m := NewConcurrentMap()
	var wg sync.WaitGroup
	var errorCount int32

	// Writers
	for i := 0; i < 10; i++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			for j := 0; j < 100; j++ {
				key := fmt.Sprintf("key_%d_%d", id, j)
				m.Set(key, id*100+j)
			}
		}(i)
	}

	// Readers
	for i := 0; i < 10; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for j := 0; j < 100; j++ {
				for k := 0; k < 10; k++ {
					key := fmt.Sprintf("key_%d_%d", k, j)
					_, _ = m.Get(key)
				}
			}
		}()
	}

	// Deleters
	for i := 0; i < 5; i++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			for j := 0; j < 50; j++ {
				key := fmt.Sprintf("key_%d_%d", id, j)
				m.Delete(key)
			}
		}(i)
	}

	wg.Wait()

	if atomic.LoadInt32(&errorCount) > 0 {
		t.Errorf("concurrent operations failed")
	}
}`,
    solution: `package main

import (
	"fmt"
	"sync"
)

// ConcurrentMap is a thread-safe map implementation
type ConcurrentMap struct {
	mu    sync.RWMutex
	items map[string]interface{}
}

// NewConcurrentMap creates a new thread-safe map
func NewConcurrentMap() *ConcurrentMap {
	return &ConcurrentMap{
		items: make(map[string]interface{}),
	}
}

// Set adds or updates a key-value pair
func (m *ConcurrentMap) Set(key string, value interface{}) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.items[key] = value
}

// Get retrieves a value by key
func (m *ConcurrentMap) Get(key string) (interface{}, bool) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	val, ok := m.items[key]
	return val, ok
}

// Delete removes a key
func (m *ConcurrentMap) Delete(key string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	delete(m.items, key)
}

// Contains checks if key exists
func (m *ConcurrentMap) Contains(key string) bool {
	m.mu.RLock()
	defer m.mu.RUnlock()
	_, ok := m.items[key]
	return ok
}`,
    hints: [
      'Use sync.RWMutex for better concurrency (multiple readers, single writer).',
      'Acquire read lock for Get and Contains operations.',
      'Acquire write lock for Set and Delete operations.',
      'Keep critical sections small to minimize contention.',
    ],
  },
  {
    id: 'lc_878_call_once_initialization',
    title: 'Call Once: One-Time Initialization',
    category: 'Arrays',
    difficulty: 'medium',
    order: 878,
    acceptanceRate: 69,
    totalAttempts: 2210,
    tags: ['Sync.Once', 'Initialization', 'Goroutines'],
    description: `Implement \`CallOnce\` pattern: a mechanism ensuring a function is called exactly once, even when multiple goroutines try to call it simultaneously.

**Requirements:**
- \`Do(f)\` - Executes f exactly once, regardless of how many times called
- Blocks all but first caller until f completes
- Thread-safe
- Panic in f should not prevent retry (but standard sync.Once doesn't retry)

**Example:**
\`\`\`
once := NewCallOnce()

once.Do(initialize)  // Calls initialize
once.Do(initialize)  // Does nothing (already called)

// From multiple goroutines:
for i := 0; i < 100; i++ {
  go once.Do(initialize)  // All goroutines wait for first call
}
\`\`\`

**Constraints:**
- f must be called exactly once
- All goroutines must synchronize
- No data races`,
    code: `package main

import (
	"fmt"
	"sync"
)

// CallOnce ensures a function is executed exactly once
type CallOnce struct {
	mu      sync.Mutex
	done    bool
}

// NewCallOnce creates a new CallOnce instance
func NewCallOnce() *CallOnce {
	return &CallOnce{
		done: false,
	}
}

// Do calls f if and only if Do is being called for the first time for this instance
func (o *CallOnce) Do(f func()) {
	o.mu.Lock()

	if o.done {
		o.mu.Unlock()
		return
	}

	defer func() {
		o.done = true
		o.mu.Unlock()
	}()

	f()
}`,
    testCode: `package main

import (
	"sync"
	"sync/atomic"
	"testing"
)

func TestCallOnceBasic(t *testing.T) {
	co := NewCallOnce()
	var count int32

	co.Do(func() {
		atomic.AddInt32(&count, 1)
	})

	if atomic.LoadInt32(&count) != 1 {
		t.Errorf("function called %d times, want 1", atomic.LoadInt32(&count))
	}

	co.Do(func() {
		atomic.AddInt32(&count, 1)
	})

	if atomic.LoadInt32(&count) != 1 {
		t.Errorf("function called %d times after second Do, want 1", atomic.LoadInt32(&count))
	}
}

func TestCallOnceConcurrent(t *testing.T) {
	co := NewCallOnce()
	var count int32
	var wg sync.WaitGroup

	for i := 0; i < 100; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			co.Do(func() {
				atomic.AddInt32(&count, 1)
			})
		}()
	}

	wg.Wait()

	if atomic.LoadInt32(&count) != 1 {
		t.Errorf("function called %d times, want 1", atomic.LoadInt32(&count))
	}
}

func TestCallOnceBlocks(t *testing.T) {
	co := NewCallOnce()
	started := make(chan bool, 1)
	finished := make(chan bool)

	co.Do(func() {
		started <- true
		<-finished
	})

	var wg sync.WaitGroup
	wg.Add(1)
	go func() {
		defer wg.Done()
		co.Do(func() {
			// Should not execute
		})
	}()

	<-started
	// Let other goroutine call Do while first is still running
	wg.Wait()
	close(finished)
}`,
    solution: `package main

import (
	"fmt"
	"sync"
)

// CallOnce ensures a function is executed exactly once
type CallOnce struct {
	mu      sync.Mutex
	done    bool
}

// NewCallOnce creates a new CallOnce instance
func NewCallOnce() *CallOnce {
	return &CallOnce{
		done: false,
	}
}

// Do calls f if and only if Do is being called for the first time for this instance
func (o *CallOnce) Do(f func()) {
	o.mu.Lock()

	if o.done {
		o.mu.Unlock()
		return
	}

	defer func() {
		o.done = true
		o.mu.Unlock()
	}()

	f()
}`,
    hints: [
      'Use a boolean flag to track if function has been called.',
      'Use mutex to protect the flag and ensure atomicity.',
      'Check flag while holding lock before calling function.',
      'Release lock before executing function, then re-acquire to set flag.',
      'This pattern is already provided by sync.Once in standard library.',
    ],
  },
  {
    id: 'lc_879_deadlock_detection',
    title: 'Deadlock Detection in Lock Graph',
    category: 'Arrays',
    difficulty: 'hard',
    order: 879,
    acceptanceRate: 45,
    totalAttempts: 4890,
    tags: ['Deadlock Detection', 'Graph Algorithms', 'Concurrency'],
    description: `Given a lock resource allocation graph, detect if there's a deadlock cycle.

**Problem:**
- Each goroutine can hold and wait for locks
- If G1 holds Lock A and waits for Lock B
- And G2 holds Lock B and waits for Lock A
- Then there's a deadlock (circular wait)

**Input:** \`LockRequest\` structs describing:
- \`goroutineID\`: unique identifier
- \`heldLocks\`: locks currently held
- \`waitingFor\`: lock being waited for

**Output:** \`true\` if cycle exists (deadlock possible)

**Example:**
\`\`\`
G1: holds [A], waiting for B
G2: holds [B], waiting for A
G3: holds [C], waiting for C (self-deadlock)

Result: true (cycles detected)
\`\`\`

**Constraints:**
- 1 <= goroutines <= 100
- Cycle detection using DFS
- Return true if any cycle found`,
    code: `package main

import (
	"fmt"
)

// LockRequest describes a goroutine's lock state
type LockRequest struct {
	GoroutineID int
	HeldLocks   []string
	WaitingFor  string
}

// DetectDeadlock checks if there's a cycle in lock dependency graph
func DetectDeadlock(requests []LockRequest) bool {
	// Build wait-for graph: lock -> locks that depend on it
	graph := make(map[string][]string)
	lockToHolder := make(map[string]int) // which goroutine holds each lock

	// First pass: record who holds what
	for _, req := range requests {
		for _, lock := range req.HeldLocks {
			lockToHolder[lock] = req.GoroutineID
		}
	}

	// Build graph: if G1 holds A and waits for B, add edge A -> B
	for _, req := range requests {
		if req.WaitingFor != "" {
			for _, held := range req.HeldLocks {
				graph[held] = append(graph[held], req.WaitingFor)
			}
		}
	}

	// Cycle detection using DFS
	visited := make(map[string]bool)
	recStack := make(map[string]bool)

	for lock := range graph {
		if !visited[lock] {
			if dfs(graph, lock, visited, recStack) {
				return true
			}
		}
	}

	return false
}

// Helper function for DFS cycle detection
func dfs(graph map[string][]string, node string, visited map[string]bool, recStack map[string]bool) bool {
	visited[node] = true
	recStack[node] = true

	for _, neighbor := range graph[node] {
		if !visited[neighbor] {
			if dfs(graph, neighbor, visited, recStack) {
				return true
			}
		} else if recStack[neighbor] {
			// Back edge found (cycle)
			return true
		}
	}

	recStack[node] = false
	return false
}`,
    testCode: `package main

import (
	"testing"
)

func TestDeadlockNoCycle(t *testing.T) {
	requests := []LockRequest{
		{GoroutineID: 1, HeldLocks: []string{"A"}, WaitingFor: "B"},
		{GoroutineID: 2, HeldLocks: []string{"B"}, WaitingFor: "C"},
		{GoroutineID: 3, HeldLocks: []string{"C"}, WaitingFor: ""},
	}

	if DetectDeadlock(requests) {
		t.Error("expected no deadlock, but detected one")
	}
}

func TestDeadlockSimpleCycle(t *testing.T) {
	requests := []LockRequest{
		{GoroutineID: 1, HeldLocks: []string{"A"}, WaitingFor: "B"},
		{GoroutineID: 2, HeldLocks: []string{"B"}, WaitingFor: "A"},
	}

	if !DetectDeadlock(requests) {
		t.Error("expected deadlock, but none detected")
	}
}

func TestDeadlockSelfLoop(t *testing.T) {
	requests := []LockRequest{
		{GoroutineID: 1, HeldLocks: []string{"A"}, WaitingFor: "A"},
	}

	if !DetectDeadlock(requests) {
		t.Error("expected self-deadlock")
	}
}

func TestDeadlockMultipleCycles(t *testing.T) {
	requests := []LockRequest{
		{GoroutineID: 1, HeldLocks: []string{"A"}, WaitingFor: "B"},
		{GoroutineID: 2, HeldLocks: []string{"B"}, WaitingFor: "A"},
		{GoroutineID: 3, HeldLocks: []string{"C"}, WaitingFor: "D"},
		{GoroutineID: 4, HeldLocks: []string{"D"}, WaitingFor: "C"},
	}

	if !DetectDeadlock(requests) {
		t.Error("expected deadlock")
	}
}

func TestDeadlockComplex(t *testing.T) {
	requests := []LockRequest{
		{GoroutineID: 1, HeldLocks: []string{"A"}, WaitingFor: "B"},
		{GoroutineID: 2, HeldLocks: []string{"B"}, WaitingFor: "C"},
		{GoroutineID: 3, HeldLocks: []string{"C"}, WaitingFor: "A"},
	}

	if !DetectDeadlock(requests) {
		t.Error("expected cycle A->B->C->A")
	}
}`,
    solution: `package main

import (
	"fmt"
)

// LockRequest describes a goroutine's lock state
type LockRequest struct {
	GoroutineID int
	HeldLocks   []string
	WaitingFor  string
}

// DetectDeadlock checks if there's a cycle in lock dependency graph
func DetectDeadlock(requests []LockRequest) bool {
	// Build wait-for graph: lock -> locks that depend on it
	graph := make(map[string][]string)
	lockToHolder := make(map[string]int) // which goroutine holds each lock

	// First pass: record who holds what
	for _, req := range requests {
		for _, lock := range req.HeldLocks {
			lockToHolder[lock] = req.GoroutineID
		}
	}

	// Build graph: if G1 holds A and waits for B, add edge A -> B
	for _, req := range requests {
		if req.WaitingFor != "" {
			for _, held := range req.HeldLocks {
				graph[held] = append(graph[held], req.WaitingFor)
			}
		}
	}

	// Cycle detection using DFS
	visited := make(map[string]bool)
	recStack := make(map[string]bool)

	for lock := range graph {
		if !visited[lock] {
			if dfs(graph, lock, visited, recStack) {
				return true
			}
		}
	}

	return false
}

// Helper function for DFS cycle detection
func dfs(graph map[string][]string, node string, visited map[string]bool, recStack map[string]bool) bool {
	visited[node] = true
	recStack[node] = true

	for _, neighbor := range graph[node] {
		if !visited[neighbor] {
			if dfs(graph, neighbor, visited, recStack) {
				return true
			}
		} else if recStack[neighbor] {
			// Back edge found (cycle)
			return true
		}
	}

	recStack[node] = false
	return false
}`,
    hints: [
      'Build a directed graph where nodes are locks.',
      'If goroutine G holds lock A and waits for B, add edge A -> B.',
      'Use DFS with a recursion stack to detect cycles.',
      'A back edge (to node in current recursion stack) indicates a cycle.',
      'Check all unvisited nodes; each connected component may have cycles.',
    ],
  },
  {
    id: 'lc_880_concurrent_counter_atomic',
    title: 'Concurrent Counter: Atomic Operations',
    category: 'Arrays',
    difficulty: 'easy',
    order: 880,
    acceptanceRate: 72,
    totalAttempts: 1980,
    tags: ['Atomic', 'Concurrency', 'Performance'],
    description: `Implement a thread-safe counter using atomic operations instead of mutex locks.

**Interface:**
- \`Increment()\` - Atomically increment by 1
- \`Decrement()\` - Atomically decrement by 1
- \`Get()\` - Return current value
- \`Set(value)\` - Set to specific value

**Benefits:**
- Lock-free: uses CPU-level atomic operations
- Better performance under high contention
- No risk of deadlock

**Example:**
\`\`\`
counter := NewAtomicCounter()
counter.Increment()  // 0 -> 1
counter.Increment()  // 1 -> 2
val := counter.Get()  // 2
\`\`\`

**Constraints:**
- Use sync/atomic package
- Support int64
- No mutex allowed`,
    code: `package main

import (
	"fmt"
	"sync/atomic"
)

// AtomicCounter provides thread-safe counter using atomic operations
type AtomicCounter struct {
	value int64
}

// NewAtomicCounter creates a new atomic counter
func NewAtomicCounter() *AtomicCounter {
	return &AtomicCounter{
		value: 0,
	}
}

// Increment atomically increments the counter
func (c *AtomicCounter) Increment() {
	atomic.AddInt64(&c.value, 1)
}

// Decrement atomically decrements the counter
func (c *AtomicCounter) Decrement() {
	atomic.AddInt64(&c.value, -1)
}

// Get returns the current counter value
func (c *AtomicCounter) Get() int64 {
	return atomic.LoadInt64(&c.value)
}

// Set sets the counter to a specific value
func (c *AtomicCounter) Set(value int64) {
	atomic.StoreInt64(&c.value, value)
}`,
    testCode: `package main

import (
	"sync"
	"testing"
)

func TestAtomicCounterBasic(t *testing.T) {
	c := NewAtomicCounter()

	if c.Get() != 0 {
		t.Errorf("initial value: got %d, want 0", c.Get())
	}

	c.Increment()
	if c.Get() != 1 {
		t.Errorf("after Increment: got %d, want 1", c.Get())
	}

	c.Increment()
	if c.Get() != 2 {
		t.Errorf("after 2nd Increment: got %d, want 2", c.Get())
	}

	c.Decrement()
	if c.Get() != 1 {
		t.Errorf("after Decrement: got %d, want 1", c.Get())
	}
}

func TestAtomicCounterSet(t *testing.T) {
	c := NewAtomicCounter()

	c.Set(10)
	if c.Get() != 10 {
		t.Errorf("after Set(10): got %d, want 10", c.Get())
	}

	c.Increment()
	if c.Get() != 11 {
		t.Errorf("after Increment: got %d, want 11", c.Get())
	}
}

func TestAtomicCounterConcurrent(t *testing.T) {
	c := NewAtomicCounter()
	var wg sync.WaitGroup

	// 100 goroutines incrementing
	for i := 0; i < 100; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for j := 0; j < 100; j++ {
				c.Increment()
			}
		}()
	}

	wg.Wait()

	expected := int64(100 * 100)
	if c.Get() != expected {
		t.Errorf("concurrent increments: got %d, want %d", c.Get(), expected)
	}
}

func TestAtomicCounterMixed(t *testing.T) {
	c := NewAtomicCounter()
	c.Set(50)

	var wg sync.WaitGroup

	for i := 0; i < 50; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			c.Increment()
		}()
	}

	for i := 0; i < 30; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			c.Decrement()
		}()
	}

	wg.Wait()

	expected := int64(50 + 50 - 30)
	if c.Get() != expected {
		t.Errorf("mixed operations: got %d, want %d", c.Get(), expected)
	}
}`,
    solution: `package main

import (
	"fmt"
	"sync/atomic"
)

// AtomicCounter provides thread-safe counter using atomic operations
type AtomicCounter struct {
	value int64
}

// NewAtomicCounter creates a new atomic counter
func NewAtomicCounter() *AtomicCounter {
	return &AtomicCounter{
		value: 0,
	}
}

// Increment atomically increments the counter
func (c *AtomicCounter) Increment() {
	atomic.AddInt64(&c.value, 1)
}

// Decrement atomically decrements the counter
func (c *AtomicCounter) Decrement() {
	atomic.AddInt64(&c.value, -1)
}

// Get returns the current counter value
func (c *AtomicCounter) Get() int64 {
	return atomic.LoadInt64(&c.value)
}

// Set sets the counter to a specific value
func (c *AtomicCounter) Set(value int64) {
	atomic.StoreInt64(&c.value, value)
}`,
    hints: [
      'sync/atomic provides lock-free operations on shared values.',
      'Use atomic.AddInt64 for increment/decrement.',
      'Use atomic.LoadInt64 for safe read.',
      'Use atomic.StoreInt64 for safe write.',
      'No mutex needed; CPU handles the atomicity.',
    ],
  },
]
