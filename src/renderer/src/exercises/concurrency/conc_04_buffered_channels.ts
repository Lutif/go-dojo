import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_04_buffered_channels',
  title: 'Buffered Channels',
  category: 'Concurrency',
  subcategory: 'Channels',
  difficulty: 'beginner',
  order: 5,
  description: `If an unbuffered channel is a face-to-face handoff, a buffered channel is a conveyor belt with limited space. The sender can drop items on the belt and keep going -- until the belt is full. The receiver can pick items off whenever they're ready.

\`\`\`go
ch := make(chan int, 5)  // belt with room for 5 items
ch <- 1  // drop it on, keep going
ch <- 2  // still room, no blocking
\`\`\`

You can inspect the belt at any time: \`len(ch)\` tells you how many items are currently on it, and \`cap(ch)\` tells you the total capacity.

The key insight is that buffered channels decouple producers from consumers *up to the buffer size*. A fast producer can race ahead of a slow consumer -- but only so far. Once the belt is full, backpressure kicks in and the sender blocks until the consumer catches up. This natural flow control prevents runaway memory growth without any explicit coordination.

When do you reach for a buffered channel? When you know how many values will be sent (so nobody blocks), when you want a simple "mailbox" that collects results, or when you want to absorb short bursts of activity without stalling the sender.

**Your task:** Build functions that use buffered channels as temporary holding areas. You'll batch items onto a channel, collect them back, and wire up a simple producer-consumer flow.`,
  code: `package main

// Batch creates a buffered channel with the given capacity (size),
// sends all items onto it, and returns the channel WITHOUT closing it.
// Assumes len(items) <= size so sends won't block.
func Batch(items []string, size int) chan string {
	// TODO: create buffered channel, send all items, return it
	return nil
}

// Collect receives exactly count values from ch and returns them as a slice.
func Collect(ch <-chan string, count int) []string {
	// TODO: receive count values, append to slice
	return nil
}

// ProducerConsumer sends all items on a buffered channel (capacity = len(items)),
// then receives them all back. Returns the received items in order.
func ProducerConsumer(items []int) []int {
	// TODO: create buffered channel, send all, receive all, return
	return nil
}`,
  testCode: `package main

import "testing"

func TestBatchAndCollect(t *testing.T) {
	ch := Batch([]string{"a", "b", "c"}, 5)
	if ch == nil {
		t.Fatal("Batch returned nil channel")
	}
	got := Collect(ch, 3)
	want := []string{"a", "b", "c"}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %q, want %q", i, got[i], want[i])
		}
	}
}

func TestBatchSingle(t *testing.T) {
	ch := Batch([]string{"only"}, 1)
	got := Collect(ch, 1)
	if len(got) != 1 || got[0] != "only" {
		t.Errorf("got %v, want [only]", got)
	}
}

func TestBatchCapacity(t *testing.T) {
	ch := Batch([]string{"x", "y"}, 10)
	if cap(ch) != 10 {
		t.Errorf("cap = %d, want 10", cap(ch))
	}
	if len(ch) != 2 {
		t.Errorf("len = %d, want 2", len(ch))
	}
	// drain so channel doesn't leak
	<-ch
	<-ch
}

func TestCollectExact(t *testing.T) {
	ch := make(chan string, 5)
	ch <- "first"
	ch <- "second"
	ch <- "third"
	ch <- "fourth"
	ch <- "fifth"
	got := Collect(ch, 3)
	if len(got) != 3 {
		t.Fatalf("got %d values, want 3", len(got))
	}
	if got[0] != "first" || got[1] != "second" || got[2] != "third" {
		t.Errorf("got %v, want [first second third]", got)
	}
}

func TestProducerConsumer(t *testing.T) {
	items := []int{10, 20, 30, 40, 50}
	got := ProducerConsumer(items)
	if len(got) != len(items) {
		t.Fatalf("got %v, want %v", got, items)
	}
	for i := range items {
		if got[i] != items[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], items[i])
		}
	}
}

func TestProducerConsumerEmpty(t *testing.T) {
	got := ProducerConsumer([]int{})
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestProducerConsumerSingle(t *testing.T) {
	got := ProducerConsumer([]int{99})
	if len(got) != 1 || got[0] != 99 {
		t.Errorf("got %v, want [99]", got)
	}
}`,
  solution: `package main

func Batch(items []string, size int) chan string {
	ch := make(chan string, size)
	for _, item := range items {
		ch <- item
	}
	return ch
}

func Collect(ch <-chan string, count int) []string {
	result := make([]string, 0, count)
	for i := 0; i < count; i++ {
		result = append(result, <-ch)
	}
	return result
}

func ProducerConsumer(items []int) []int {
	ch := make(chan int, len(items))
	for _, item := range items {
		ch <- item
	}
	result := make([]int, 0, len(items))
	for i := 0; i < len(items); i++ {
		result = append(result, <-ch)
	}
	return result
}`,
  hints: [
    'Batch: make(chan string, size) creates the buffered channel. Loop over items and send each one. Since len(items) <= size, sends won\'t block.',
    'Collect: use a for loop with count iterations, receiving from ch each time with <-ch and appending to a slice.',
    'ProducerConsumer: create a buffered channel with capacity len(items). Send all items (won\'t block), then receive them all back in a second loop.',
  ],
}

export default exercise
