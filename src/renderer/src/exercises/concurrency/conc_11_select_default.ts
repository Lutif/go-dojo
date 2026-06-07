import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_11_select_default',
  title: 'Non-Blocking Select',
  category: 'Concurrency',
  subcategory: 'Select',
  difficulty: 'intermediate',
  order: 11,
  description: `Imagine you're at a busy coffee shop. You could stand in line and wait (blocking), or you could peek at the line and, if it's too long, grab a snack from the shelf instead (non-blocking). Adding a \`default\` case to \`select\` gives your goroutines that same "peek and move on" ability.

When \`select\` has a \`default\` case, it becomes non-blocking: if no channel operation can proceed RIGHT NOW, \`default\` fires immediately. This transforms \`select\` from "wait until something happens" into "check if something is available." It's the foundation of polling loops, try-send patterns, and try-receive patterns throughout Go's standard library.

\`\`\`go
// Try to receive — don't block if nothing is ready
select {
case msg := <-ch:
    fmt.Println("got:", msg)
default:
    fmt.Println("nothing available, moving on")
}

// Try to send — don't block if channel is full
select {
case ch <- value:
    fmt.Println("sent!")
default:
    fmt.Println("channel full, dropping value")
}
\`\`\`

The try-send pattern is especially useful with buffered channels: you can fill a channel up to its capacity and gracefully handle overflow instead of deadlocking. Combine try-send and try-receive and you can build efficient non-blocking queues.

**Your task:** Build a toolkit of non-blocking channel operations: \`TrySend\` and \`TryReceive\` for single operations, \`FillChannel\` to push as many values as fit, and \`DrainChannel\` to pull everything currently available.`,
  code: `package main

// TrySend attempts to send val on ch without blocking.
// Returns true if the value was sent, false if the channel is full or not ready.
func TrySend(ch chan<- int, val int) bool {
	// TODO: Use select with a default case
	return false
}

// TryReceive attempts to read from ch without blocking.
// Returns (value, true) if a value was available, (0, false) otherwise.
func TryReceive(ch <-chan int) (int, bool) {
	// TODO: Use select with a default case
	return 0, false
}

// FillChannel sends as many values from the slice as fit into ch without blocking.
// Stops at the first value that can't be sent. Returns the count of values sent.
func FillChannel(ch chan<- int, values []int) int {
	// TODO: Loop over values, use TrySend, stop on first failure
	return 0
}

// DrainChannel receives all currently available values from ch without blocking.
// Returns the collected values (may be empty).
func DrainChannel(ch <-chan int) []int {
	// TODO: Keep calling TryReceive until nothing is available
	return nil
}`,
  testCode: `package main

import "testing"

func TestTrySendSuccess(t *testing.T) {
	ch := make(chan int, 1)
	if !TrySend(ch, 42) {
		t.Error("TrySend should succeed on empty buffered channel")
	}
	if v := <-ch; v != 42 {
		t.Errorf("got %d, want 42", v)
	}
}

func TestTrySendFull(t *testing.T) {
	ch := make(chan int, 1)
	ch <- 99
	if TrySend(ch, 42) {
		t.Error("TrySend should fail on full channel")
	}
}

func TestTrySendUnbuffered(t *testing.T) {
	ch := make(chan int)
	if TrySend(ch, 1) {
		t.Error("TrySend should fail on unbuffered channel with no receiver")
	}
}

func TestTryReceiveSuccess(t *testing.T) {
	ch := make(chan int, 1)
	ch <- 42
	val, ok := TryReceive(ch)
	if !ok || val != 42 {
		t.Errorf("got (%d, %v), want (42, true)", val, ok)
	}
}

func TestTryReceiveEmpty(t *testing.T) {
	ch := make(chan int, 1)
	val, ok := TryReceive(ch)
	if ok {
		t.Errorf("TryReceive should return false on empty channel, got (%d, true)", val)
	}
}

func TestFillChannelPartial(t *testing.T) {
	ch := make(chan int, 3)
	values := []int{10, 20, 30, 40, 50}
	n := FillChannel(ch, values)
	if n != 3 {
		t.Errorf("FillChannel sent %d values, want 3", n)
	}
	for i := 0; i < 3; i++ {
		v := <-ch
		if v != values[i] {
			t.Errorf("value %d = %d, want %d", i, v, values[i])
		}
	}
}

func TestFillChannelAll(t *testing.T) {
	ch := make(chan int, 10)
	values := []int{1, 2, 3}
	n := FillChannel(ch, values)
	if n != 3 {
		t.Errorf("FillChannel sent %d, want 3 (all values)", n)
	}
}

func TestFillChannelAlreadyFull(t *testing.T) {
	ch := make(chan int, 2)
	ch <- 1
	ch <- 2
	n := FillChannel(ch, []int{3, 4, 5})
	if n != 0 {
		t.Errorf("FillChannel sent %d, want 0 (already full)", n)
	}
}

func TestDrainChannel(t *testing.T) {
	ch := make(chan int, 5)
	ch <- 1
	ch <- 2
	ch <- 3
	got := DrainChannel(ch)
	if len(got) != 3 {
		t.Fatalf("DrainChannel got %d values, want 3", len(got))
	}
	want := []int{1, 2, 3}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestDrainChannelEmpty(t *testing.T) {
	ch := make(chan int, 5)
	got := DrainChannel(ch)
	if len(got) != 0 {
		t.Errorf("DrainChannel on empty channel got %v, want []", got)
	}
}`,
  solution: `package main

func TrySend(ch chan<- int, val int) bool {
	select {
	case ch <- val:
		return true
	default:
		return false
	}
}

func TryReceive(ch <-chan int) (int, bool) {
	select {
	case v := <-ch:
		return v, true
	default:
		return 0, false
	}
}

func FillChannel(ch chan<- int, values []int) int {
	for i, v := range values {
		if !TrySend(ch, v) {
			return i
		}
	}
	return len(values)
}

func DrainChannel(ch <-chan int) []int {
	var result []int
	for {
		v, ok := TryReceive(ch)
		if !ok {
			break
		}
		result = append(result, v)
	}
	return result
}`,
  hints: [
    'Use select with a default case for non-blocking operations: select { case ch <- val: return true; default: return false }.',
    'FillChannel: iterate over the values slice, call TrySend for each. When TrySend returns false, return the current index as the count.',
    'DrainChannel: loop calling TryReceive. Append each value to a slice until TryReceive returns false, then return the slice.',
  ],
}

export default exercise
