import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_08_select_default',
  title: 'Select Default',
  category: 'Concurrency',
  subcategory: 'Select',
  difficulty: 'intermediate',
  order: 11,
  description: `Sometimes you want to check if a channel has data WITHOUT getting stuck waiting. Adding a \`default\` case to \`select\` makes it non-blocking: if no channel is ready RIGHT NOW, \`default\` fires immediately and you move on with your life. This turns \`select\` from "wait for something" into "check if something is available."

This is how you build polling, try-send, and try-receive patterns. It's the difference between blocking on the phone waiting for a call, versus quickly checking your voicemail and moving on.

\`\`\`go
select {
case msg := <-ch:
    // got a message!
default:
    // nothing available right now
}
\`\`\`

You can use \`default\` with send operations too -- try to push a value, and if the channel is full, skip it instead of blocking forever.

**Your task:** build a toolkit of non-blocking channel operations -- try-send, try-receive, fill a channel until it's full, and drain everything currently available.`,
  code: `package main

// TrySend attempts to send val on ch without blocking.
// Returns true if sent, false if the channel is full or not ready.
func TrySend(ch chan<- int, val int) bool {
	// TODO: Use select with default
	return false
}

// TryReceive attempts to read from ch without blocking.
// Returns (value, true) if available, (0, false) if not.
func TryReceive(ch <-chan int) (int, bool) {
	// TODO: Use select with default
	return 0, false
}

// FillChannel tries to send each value from values onto ch without blocking.
// Returns how many were successfully sent. Stops at the first failure.
func FillChannel(ch chan<- int, values []int) int {
	// TODO: Loop through values, use TrySend, stop on first failure
	return 0
}

// DrainAvailable reads all currently available values from ch without blocking.
// Returns what you got (could be empty).
func DrainAvailable(ch <-chan int) []int {
	// TODO: Keep calling TryReceive until nothing is available
	return nil
}`,
  testCode: `package main

import "testing"

func TestTrySendSuccess(t *testing.T) {
	ch := make(chan int, 1)
	if !TrySend(ch, 42) {
		t.Error("should succeed on empty buffered channel")
	}
	if v := <-ch; v != 42 {
		t.Errorf("got %d, want 42", v)
	}
}

func TestTrySendFull(t *testing.T) {
	ch := make(chan int, 1)
	ch <- 99
	if TrySend(ch, 42) {
		t.Error("should fail on full channel")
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
	_, ok := TryReceive(ch)
	if ok {
		t.Error("should return false on empty channel")
	}
}

func TestFillChannel(t *testing.T) {
	ch := make(chan int, 3)
	values := []int{10, 20, 30, 40, 50}
	n := FillChannel(ch, values)
	if n != 3 {
		t.Errorf("filled %d, want 3", n)
	}
	if len(ch) != 3 {
		t.Errorf("channel has %d items, want 3", len(ch))
	}
	// Verify the correct values were sent
	for i := 0; i < 3; i++ {
		v := <-ch
		if v != values[i] {
			t.Errorf("got %d at position %d, want %d", v, i, values[i])
		}
	}
}

func TestFillChannelAlreadyFull(t *testing.T) {
	ch := make(chan int, 2)
	ch <- 1
	ch <- 2
	n := FillChannel(ch, []int{3, 4})
	if n != 0 {
		t.Errorf("filled %d, want 0 (already full)", n)
	}
}

func TestDrainAvailable(t *testing.T) {
	ch := make(chan int, 5)
	ch <- 10
	ch <- 20
	ch <- 30
	got := DrainAvailable(ch)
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

func TestDrainAvailableEmpty(t *testing.T) {
	ch := make(chan int, 5)
	got := DrainAvailable(ch)
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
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

func DrainAvailable(ch <-chan int) []int {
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
    'TrySend: select { case ch <- val: return true; default: return false }',
    'TryReceive: select { case v := <-ch: return v, true; default: return 0, false }',
    'FillChannel: loop through values, call TrySend for each. Return the index when the first send fails.',
  ],
}

export default exercise
