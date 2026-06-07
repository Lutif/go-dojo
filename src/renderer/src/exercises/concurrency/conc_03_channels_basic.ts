import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_03_channels_basic',
  title: 'Channels Basic',
  category: 'Concurrency',
  subcategory: 'Channels',
  difficulty: 'beginner',
  order: 4,
  description: `Channels are Go's way of letting goroutines talk to each other. Think of an unbuffered channel as a face-to-face handoff -- the sender stands there with the package until someone takes it, and the receiver stands there until someone hands them something. Neither can continue until the handoff happens.

This forced synchronization is what makes channels so powerful -- they communicate AND synchronize in one operation. No locks, no shared memory, just a clean handshake between two goroutines.

Creating and using a channel looks like this:

\`\`\`go
ch := make(chan int)    // unbuffered channel
ch <- 42               // send (blocks until someone receives)
value := <-ch          // receive (blocks until someone sends)
\`\`\`

Because both sides block on unbuffered channels, you always need at least one goroutine involved -- otherwise your program deadlocks waiting for the other side that will never come!

\`\`\`go
ch := make(chan string)
go func() { ch <- "hello" }()  // goroutine sends
msg := <-ch                     // main receives
\`\`\`

**Your task:** Build three functions that use channels to pass data between goroutines. You'll create channels, send values through them, and wire goroutines together using channel-based communication.`,
  code: `package main

// Ping creates a channel, launches a goroutine that sends message on it,
// and returns the channel. The returned channel is receive-only.
func Ping(message string) <-chan string {
	// TODO: create an unbuffered string channel
	// Launch a goroutine that sends message on it
	// Return the channel
	return nil
}

// Swap uses channels to swap two values between goroutines.
// One goroutine sends a, another sends b, and they receive
// each other's values. Return (b, a).
func Swap(a, b int) (int, int) {
	// TODO: create a channel, use goroutines to exchange values
	return 0, 0
}

// Relay reads all values from input, adds 'add' to each, and sends
// the results on a new output channel. Close output when input is exhausted.
func Relay(input <-chan int, add int) <-chan int {
	// TODO: create output channel, goroutine reads input, adds 'add', sends on output
	return nil
}`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestPing(t *testing.T) {
	done := make(chan struct{})
	go func() {
		defer close(done)
		ch := Ping("hello")
		if ch == nil {
			t.Error("Ping returned nil channel")
			return
		}
		got := <-ch
		if got != "hello" {
			t.Errorf("got %q, want %q", got, "hello")
		}
	}()
	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("Ping timed out")
	}
}

func TestPingEmpty(t *testing.T) {
	done := make(chan struct{})
	go func() {
		defer close(done)
		ch := Ping("")
		if ch == nil {
			t.Error("Ping returned nil channel")
			return
		}
		got := <-ch
		if got != "" {
			t.Errorf("got %q, want empty string", got)
		}
	}()
	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("Ping timed out")
	}
}

func TestSwap(t *testing.T) {
	done := make(chan struct{})
	go func() {
		defer close(done)
		x, y := Swap(3, 7)
		if x != 7 || y != 3 {
			t.Errorf("Swap(3,7) = (%d,%d), want (7,3)", x, y)
		}
	}()
	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("Swap timed out")
	}
}

func TestSwapSame(t *testing.T) {
	done := make(chan struct{})
	go func() {
		defer close(done)
		x, y := Swap(5, 5)
		if x != 5 || y != 5 {
			t.Errorf("Swap(5,5) = (%d,%d), want (5,5)", x, y)
		}
	}()
	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("Swap timed out")
	}
}

func TestRelay(t *testing.T) {
	in := make(chan int, 3)
	in <- 1
	in <- 2
	in <- 3
	close(in)

	out := Relay(in, 10)
	if out == nil {
		t.Fatal("Relay returned nil channel")
	}

	var got []int
	for v := range out {
		got = append(got, v)
	}
	want := []int{11, 12, 13}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestRelayChain(t *testing.T) {
	in := make(chan int, 2)
	in <- 0
	in <- 0
	close(in)

	mid := Relay(in, 5)
	out := Relay(mid, 3)

	var got []int
	for v := range out {
		got = append(got, v)
	}
	want := []int{8, 8}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestRelayEmpty(t *testing.T) {
	in := make(chan int)
	close(in)
	out := Relay(in, 100)
	var got []int
	for v := range out {
		got = append(got, v)
	}
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}`,
  solution: `package main

func Ping(message string) <-chan string {
	ch := make(chan string)
	go func() {
		ch <- message
	}()
	return ch
}

func Swap(a, b int) (int, int) {
	chA := make(chan int, 1)
	chB := make(chan int, 1)
	go func() { chA <- a }()
	go func() { chB <- b }()
	return <-chB, <-chA
}

func Relay(input <-chan int, add int) <-chan int {
	out := make(chan int)
	go func() {
		for v := range input {
			out <- v + add
		}
		close(out)
	}()
	return out
}`,
  hints: [
    'Ping: create a channel with make(chan string), launch a goroutine that sends the message on it, and return the channel immediately.',
    'Swap: create two buffered channels (capacity 1). Launch goroutines to send a and b on separate channels, then receive from them in swapped order.',
    'Relay: create an output channel, launch a goroutine that ranges over input, adds the value, and sends on output. Close output when the range loop ends.',
  ],
}

export default exercise
