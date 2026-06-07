import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_06_channels_buffered',
  title: 'Buffered Channels',
  category: 'Concurrency',
  subcategory: 'Channels',
  difficulty: 'beginner',
  order: 6,
  description: `If an unbuffered channel is a relay race handoff, a buffered channel is a conveyor belt at a sushi restaurant. The chef places dishes on the belt without waiting for anyone to grab them -- until the belt is full, at which point they have to pause and wait for space. Diners pick plates off whenever they're hungry.

\`\`\`go
ch := make(chan int, 5) // belt with room for 5 plates
ch <- 1  // place it, keep going
ch <- 2  // still room, no blocking
\`\`\`

Buffered channels decouple producers from consumers *up to the buffer size*. A fast producer can race ahead -- but only so far. Once the buffer fills, backpressure kicks in and the sender blocks. This natural flow control prevents runaway memory growth.

The key use case is collecting results from concurrent work. When you know how many goroutines will send, create a buffer of that size and nobody ever blocks on send:

\`\`\`go
ch := make(chan int, len(tasks))
for _, task := range tasks {
    go func(t Task) {
        ch <- process(t)
    }(task)
}
// Collect all results
for i := 0; i < len(tasks); i++ {
    result := <-ch
    // ...
}
\`\`\`

**Your task:** Write three functions that use buffered channels with real goroutines. \`ProduceConsume\` creates a producer and consumer goroutine pair. \`Collect\` launches concurrent tasks and gathers sorted results. \`Window\` groups a stream of values into fixed-size windows.`,
  code: `package main

import (
	"sort"
)

// ProduceConsume launches a producer goroutine that sends items on a
// buffered channel, and a consumer goroutine that receives and transforms
// each item. Returns transformed results in send order.
func ProduceConsume(items []int, transform func(int) int) []int {
	// TODO: Create buffered channel (capacity len(items))
	// Launch producer goroutine: sends items, then closes channel
	// Launch consumer goroutine: receives, transforms, collects results
	// Wait for consumer to finish and return results
	return nil
}

// Collect launches each function as a goroutine. Each sends its
// return value on a shared buffered channel. Collect all results,
// sort them, and return.
func Collect(fns []func() int) []int {
	// TODO: Create buffered channel (capacity len(fns))
	// Launch each function as a goroutine
	// Receive all results
	// Sort and return
	var _ = sort.Ints
	return nil
}

// Window reads values from channel 'in' and groups them into
// sub-slices of the given size. The last window may be smaller.
func Window(in <-chan int, size int) [][]int {
	// TODO: Read from in, accumulate into current window
	// When window reaches size, start a new one
	// Don't forget the last partial window
	return nil
}
`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestProduceConsume(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		done <- ProduceConsume([]int{1, 2, 3}, func(x int) int { return x * 2 })
	}()
	select {
	case got := <-done:
		want := []int{2, 4, 6}
		if len(got) != len(want) {
			t.Fatalf("ProduceConsume = %v, want %v", got, want)
		}
		for i := range want {
			if got[i] != want[i] {
				t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
			}
		}
	case <-time.After(2 * time.Second):
		t.Fatal("ProduceConsume timed out")
	}
}

func TestProduceConsumeEmpty(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		done <- ProduceConsume([]int{}, func(x int) int { return x })
	}()
	select {
	case got := <-done:
		if len(got) != 0 {
			t.Errorf("ProduceConsume([]) = %v, want empty", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("ProduceConsume timed out")
	}
}

func TestProduceConsumeSingle(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		done <- ProduceConsume([]int{7}, func(x int) int { return x + 3 })
	}()
	select {
	case got := <-done:
		if len(got) != 1 || got[0] != 10 {
			t.Errorf("ProduceConsume([7]) = %v, want [10]", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("ProduceConsume timed out")
	}
}

func TestCollect(t *testing.T) {
	fns := []func() int{
		func() int { return 5 },
		func() int { return 3 },
		func() int { return 1 },
		func() int { return 4 },
		func() int { return 2 },
	}
	done := make(chan []int, 1)
	go func() {
		done <- Collect(fns)
	}()
	select {
	case got := <-done:
		want := []int{1, 2, 3, 4, 5}
		if len(got) != len(want) {
			t.Fatalf("Collect = %v, want %v", got, want)
		}
		for i := range want {
			if got[i] != want[i] {
				t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
			}
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Collect timed out")
	}
}

func TestCollectSingle(t *testing.T) {
	fns := []func() int{
		func() int { return 42 },
	}
	done := make(chan []int, 1)
	go func() {
		done <- Collect(fns)
	}()
	select {
	case got := <-done:
		if len(got) != 1 || got[0] != 42 {
			t.Errorf("Collect single = %v, want [42]", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Collect timed out")
	}
}

func TestCollectEmpty(t *testing.T) {
	got := Collect([]func() int{})
	if len(got) != 0 {
		t.Errorf("Collect([]) = %v, want empty", got)
	}
}

func TestWindow(t *testing.T) {
	ch := make(chan int, 7)
	for i := 1; i <= 7; i++ {
		ch <- i
	}
	close(ch)
	got := Window(ch, 3)
	if len(got) != 3 {
		t.Fatalf("Window: got %d windows, want 3", len(got))
	}
	want := [][]int{{1, 2, 3}, {4, 5, 6}, {7}}
	for i := range want {
		if len(got[i]) != len(want[i]) {
			t.Fatalf("window[%d] = %v, want %v", i, got[i], want[i])
		}
		for j := range want[i] {
			if got[i][j] != want[i][j] {
				t.Errorf("window[%d][%d] = %d, want %d", i, j, got[i][j], want[i][j])
			}
		}
	}
}

func TestWindowExact(t *testing.T) {
	ch := make(chan int, 6)
	for i := 1; i <= 6; i++ {
		ch <- i
	}
	close(ch)
	got := Window(ch, 3)
	if len(got) != 2 {
		t.Fatalf("Window: got %d windows, want 2", len(got))
	}
	if len(got[0]) != 3 || len(got[1]) != 3 {
		t.Errorf("window sizes: %d, %d; want 3, 3", len(got[0]), len(got[1]))
	}
}

func TestWindowSize1(t *testing.T) {
	ch := make(chan int, 3)
	ch <- 1
	ch <- 2
	ch <- 3
	close(ch)
	got := Window(ch, 1)
	if len(got) != 3 {
		t.Fatalf("Window: got %d windows, want 3", len(got))
	}
	for i, w := range got {
		if len(w) != 1 || w[0] != i+1 {
			t.Errorf("window[%d] = %v, want [%d]", i, w, i+1)
		}
	}
}
`,
  solution: `package main

import (
	"sort"
)

func ProduceConsume(items []int, transform func(int) int) []int {
	if len(items) == 0 {
		return []int{}
	}
	ch := make(chan int, len(items))
	done := make(chan []int, 1)

	// Producer goroutine
	go func() {
		for _, item := range items {
			ch <- item
		}
		close(ch)
	}()

	// Consumer goroutine
	go func() {
		var result []int
		for v := range ch {
			result = append(result, transform(v))
		}
		done <- result
	}()

	return <-done
}

func Collect(fns []func() int) []int {
	if len(fns) == 0 {
		return []int{}
	}
	ch := make(chan int, len(fns))
	for _, fn := range fns {
		go func(f func() int) {
			ch <- f()
		}(fn)
	}
	result := make([]int, len(fns))
	for i := 0; i < len(fns); i++ {
		result[i] = <-ch
	}
	sort.Ints(result)
	return result
}

func Window(in <-chan int, size int) [][]int {
	var windows [][]int
	var current []int
	for v := range in {
		current = append(current, v)
		if len(current) == size {
			windows = append(windows, current)
			current = nil
		}
	}
	if len(current) > 0 {
		windows = append(windows, current)
	}
	return windows
}
`,
  hints: [
    'ProduceConsume: create a buffered channel (capacity len(items)). Launch a producer goroutine that sends items and closes the channel. Launch a consumer goroutine that ranges over the channel, transforms each value, and sends results on a done channel.',
    'Collect: create a buffered channel with capacity len(fns). Launch each fn as a goroutine that sends its result. Receive len(fns) values, sort with sort.Ints(), and return.',
    'Window: range over the input channel, appending to a current slice. When current reaches the target size, append it to the windows list and start a new current slice. After the range ends, don\'t forget to add the last partial window if it\'s non-empty.',
  ],
}

export default exercise
