import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_05_channels_unbuffered',
  title: 'Unbuffered Channels',
  category: 'Concurrency',
  subcategory: 'Channels',
  difficulty: 'beginner',
  order: 5,
  description: `Imagine a relay race handoff. The runner with the baton can't just throw it and keep going -- they must wait until the next runner's hand is right there. And the next runner can't start until they actually receive the baton. Both parties must be present for the exchange to happen. That's an unbuffered channel.

\`\`\`go
ch := make(chan string) // unbuffered -- no internal buffer
go func() {
    ch <- "hello" // blocks until someone receives
}()
msg := <-ch // blocks until someone sends
\`\`\`

This synchronous handoff is powerful because it creates a happens-before relationship: the send completes before the receive returns. You know the sender's work is done when you read the value. Unbuffered channels are Go's default and they're the right choice when you want tight synchronization between goroutines.

You can chain goroutines together like a relay team, each passing a message to the next:

\`\`\`go
func relay(in <-chan string, out chan<- string) {
    msg := <-in
    out <- msg + "-relayed"
}
\`\`\`

**Your task:** Write three functions. \`Ping\` sends a single message through a channel. \`PingPong\` bounces a counter between two goroutines. \`Relay\` passes a message through a chain of goroutines, each appending to it.`,
  code: `package main

// Ping creates an unbuffered channel, launches a goroutine that
// sends message on it, and returns the channel.
func Ping(message string) <-chan string {
	// TODO: make unbuffered channel
	// launch goroutine to send message
	// return channel
	return nil
}

// PingPong bounces a counter between two goroutines for the given
// number of rounds. Each touch increments the counter.
// A round = both goroutines touch it once.
// Returns the final count (2 * rounds). Returns 0 if rounds == 0.
func PingPong(rounds int) int {
	// TODO: create two unbuffered channels
	// launch two goroutines that pass counter back and forth
	// each increments before sending
	return 0
}

// Relay passes message through a chain of 'stations' goroutines.
// Each goroutine appends "-relayed" to the message.
// Returns the final message. If stations == 0, return original.
func Relay(message string, stations int) string {
	// TODO: create a chain of channels
	// launch goroutines that receive, append, and forward
	// return final message
	return ""
}
`,
  testCode: `package main

import (
	"strings"
	"testing"
	"time"
)

func TestPing(t *testing.T) {
	ch := Ping("hello")
	select {
	case msg := <-ch:
		if msg != "hello" {
			t.Errorf("Ping(\\"hello\\") = %q, want \\"hello\\"", msg)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Ping timed out")
	}
}

func TestPingEmpty(t *testing.T) {
	ch := Ping("")
	select {
	case msg := <-ch:
		if msg != "" {
			t.Errorf("Ping(\\"\\") = %q, want \\"\\"", msg)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Ping timed out")
	}
}

func TestPingPong(t *testing.T) {
	done := make(chan int, 1)
	go func() {
		done <- PingPong(5)
	}()
	select {
	case got := <-done:
		if got != 10 {
			t.Errorf("PingPong(5) = %d, want 10", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("PingPong(5) timed out")
	}
}

func TestPingPongOne(t *testing.T) {
	done := make(chan int, 1)
	go func() {
		done <- PingPong(1)
	}()
	select {
	case got := <-done:
		if got != 2 {
			t.Errorf("PingPong(1) = %d, want 2", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("PingPong(1) timed out")
	}
}

func TestPingPongZero(t *testing.T) {
	got := PingPong(0)
	if got != 0 {
		t.Errorf("PingPong(0) = %d, want 0", got)
	}
}

func TestRelay(t *testing.T) {
	done := make(chan string, 1)
	go func() {
		done <- Relay("msg", 3)
	}()
	select {
	case got := <-done:
		want := "msg-relayed-relayed-relayed"
		if got != want {
			t.Errorf("Relay(\\"msg\\", 3) = %q, want %q", got, want)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Relay timed out")
	}
}

func TestRelayZero(t *testing.T) {
	got := Relay("msg", 0)
	if got != "msg" {
		t.Errorf("Relay(\\"msg\\", 0) = %q, want \\"msg\\"", got)
	}
}

func TestRelayOne(t *testing.T) {
	done := make(chan string, 1)
	go func() {
		done <- Relay("start", 1)
	}()
	select {
	case got := <-done:
		if got != "start-relayed" {
			t.Errorf("Relay(\\"start\\", 1) = %q, want \\"start-relayed\\"", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Relay timed out")
	}
}

func TestRelayContent(t *testing.T) {
	done := make(chan string, 1)
	go func() {
		done <- Relay("x", 5)
	}()
	select {
	case got := <-done:
		count := strings.Count(got, "-relayed")
		if count != 5 {
			t.Errorf("Relay(\\"x\\", 5): got %d relayed suffixes, want 5", count)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Relay timed out")
	}
}
`,
  solution: `package main

func Ping(message string) <-chan string {
	ch := make(chan string)
	go func() {
		ch <- message
	}()
	return ch
}

func PingPong(rounds int) int {
	if rounds == 0 {
		return 0
	}

	ping := make(chan int)
	pong := make(chan int)

	// Player 1: receives from ping, increments, sends to pong
	go func() {
		for i := 0; i < rounds; i++ {
			val := <-ping
			pong <- val + 1
		}
	}()

	// Player 2: receives from pong, increments, sends to ping
	go func() {
		for i := 0; i < rounds; i++ {
			val := <-pong
			ping <- val + 1
		}
	}()

	// Start the game
	ping <- 0

	// Collect the final value from ping (after last round trip)
	result := <-ping
	return result
}

func Relay(message string, stations int) string {
	if stations == 0 {
		return message
	}

	first := make(chan string)
	prev := first

	for i := 0; i < stations; i++ {
		next := make(chan string)
		go func(in, out chan string) {
			msg := <-in
			out <- msg + "-relayed"
		}(prev, next)
		prev = next
	}

	first <- message
	return <-prev
}
`,
  hints: [
    'Ping: create an unbuffered channel with make(chan string), launch a goroutine that sends the message on it, and return the channel. The goroutine will block on the send until someone reads from the returned channel.',
    'PingPong: create two channels (ping and pong). Player 1 reads from ping, increments, writes to pong. Player 2 reads from pong, increments, writes to ping. Each loops for `rounds` iterations. Send 0 on ping to start, then read the final value from ping.',
    'Relay: build a chain of channels. For each station, create a new channel and launch a goroutine that reads from the previous channel, appends "-relayed", and sends to the new channel. Send the original message into the first channel and read from the last.',
  ],
}

export default exercise
