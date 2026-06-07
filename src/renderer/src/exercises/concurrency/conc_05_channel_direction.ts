import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_05_channel_direction',
  title: 'Channel Direction',
  category: 'Concurrency',
  subcategory: 'Channels',
  difficulty: 'beginner',
  order: 6,
  description: `Imagine handing someone a walkie-talkie that can only transmit, or one that can only receive. Go lets you do exactly this with directional channel types.

\`\`\`go
chan<- int   // send-only: you can push values in but can't read
<-chan int   // receive-only: you can read but can't write
chan int     // bidirectional: full access
\`\`\`

A regular \`chan int\` can be implicitly converted to either direction when you pass it to a function. This is one of Go's best features for API design -- your function signature tells the caller exactly what it will do with the channel. A producer function takes \`chan<- int\` because it only sends. A consumer takes \`<-chan int\` because it only reads. The compiler enforces this at build time, so you catch mistakes before they become race conditions.

\`\`\`go
func send(out chan<- int) { out <- 42 }
func recv(in <-chan int)  { v := <-in }
\`\`\`

This pattern shows up everywhere in production Go code. Anytime you return a channel from a function, return it as \`<-chan T\` so callers can only read from it. The function that created the channel keeps write access internally.

**Your task:** Build functions with directional channel types, then wire them into a complete pipeline that produces, transforms, and consumes data.`,
  code: `package main

// Produce sends all values on the send-only channel, then closes it.
func Produce(ch chan<- int, values []int) {
	// TODO: send each value, then close the channel
}

// Consume reads all values from the receive-only channel until it's
// closed and returns them as a slice.
func Consume(ch <-chan int) []int {
	// TODO: range over ch, collect into slice
	return nil
}

// Transform reads from in, applies fn to each value, sends the result
// on out. Closes out when in is exhausted.
func Transform(in <-chan int, out chan<- int, fn func(int) int) {
	// TODO: range over in, send fn(v) on out, close out when done
}

// Bridge wires it all together: create channels, produce values,
// transform them with fn, consume the results.
func Bridge(values []int, fn func(int) int) []int {
	// TODO: create two channels, launch Produce and Transform as
	// goroutines, call Consume in the current goroutine
	return nil
}`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestProduce(t *testing.T) {
	ch := make(chan int, 5)
	Produce(ch, []int{1, 2, 3})
	got := make([]int, 0)
	for v := range ch {
		got = append(got, v)
	}
	want := []int{1, 2, 3}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestProduceEmpty(t *testing.T) {
	ch := make(chan int, 1)
	Produce(ch, []int{})
	got := make([]int, 0)
	for v := range ch {
		got = append(got, v)
	}
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestConsume(t *testing.T) {
	ch := make(chan int, 3)
	ch <- 10
	ch <- 20
	ch <- 30
	close(ch)
	got := Consume(ch)
	want := []int{10, 20, 30}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestConsumeEmpty(t *testing.T) {
	ch := make(chan int)
	close(ch)
	got := Consume(ch)
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestTransform(t *testing.T) {
	in := make(chan int, 3)
	out := make(chan int, 3)
	in <- 2
	in <- 4
	in <- 6
	close(in)
	Transform(in, out, func(x int) int { return x * x })
	got := []int{<-out, <-out, <-out}
	want := []int{4, 16, 36}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
	// Verify out is closed
	_, ok := <-out
	if ok {
		t.Error("expected out channel to be closed")
	}
}

func TestBridge(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		done <- Bridge([]int{1, 2, 3, 4, 5}, func(x int) int { return x * 2 })
	}()
	select {
	case got := <-done:
		want := []int{2, 4, 6, 8, 10}
		if len(got) != len(want) {
			t.Fatalf("got %v, want %v", got, want)
		}
		for i := range want {
			if got[i] != want[i] {
				t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
			}
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Bridge timed out")
	}
}

func TestBridgeEmpty(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		done <- Bridge([]int{}, func(x int) int { return x + 1 })
	}()
	select {
	case got := <-done:
		if len(got) != 0 {
			t.Errorf("got %v, want empty", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Bridge timed out")
	}
}

func TestBridgeIdentity(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		done <- Bridge([]int{42}, func(x int) int { return x })
	}()
	select {
	case got := <-done:
		if len(got) != 1 || got[0] != 42 {
			t.Errorf("got %v, want [42]", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Bridge timed out")
	}
}`,
  solution: `package main

func Produce(ch chan<- int, values []int) {
	for _, v := range values {
		ch <- v
	}
	close(ch)
}

func Consume(ch <-chan int) []int {
	var result []int
	for v := range ch {
		result = append(result, v)
	}
	return result
}

func Transform(in <-chan int, out chan<- int, fn func(int) int) {
	for v := range in {
		out <- fn(v)
	}
	close(out)
}

func Bridge(values []int, fn func(int) int) []int {
	produced := make(chan int)
	transformed := make(chan int)

	go Produce(produced, values)
	go Transform(produced, transformed, fn)
	return Consume(transformed)
}`,
  hints: [
    'Produce: loop over values and send each on ch with ch <- v, then close(ch). The chan<- type means you can only send.',
    'Consume: use for v := range ch to read until closed. Append each value to a slice.',
    'Transform: range over in, apply fn(v), send to out. Close out when the range loop ends.',
    'Bridge: create two unbuffered channels. Launch Produce and Transform as goroutines (go keyword). Call Consume directly -- it blocks until everything flows through.',
  ],
}

export default exercise
