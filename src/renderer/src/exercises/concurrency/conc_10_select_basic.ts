import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_10_select_basic',
  title: 'Select',
  category: 'Concurrency',
  subcategory: 'Select',
  difficulty: 'intermediate',
  order: 10,
  description: `You ordered food from two delivery apps at the same time. You'll eat whichever arrives first and cancel the other. That decision-making -- "react to whichever event happens first" -- is exactly what \`select\` does.

\`select\` is like a \`switch\` statement for channel operations. It evaluates all cases simultaneously, blocks until one can proceed, and executes that case. If multiple cases are ready at the same instant, Go picks one at random (fair coin flip).

\`\`\`go
select {
case msg := <-ch1:
    fmt.Println("ch1 won:", msg)
case msg := <-ch2:
    fmt.Println("ch2 won:", msg)
}
\`\`\`

Without \`select\`, you'd be stuck reading from one channel at a time, unable to respond to whichever event happens first. It's the key to building responsive concurrent programs.

One powerful trick: a nil channel blocks forever in select, so setting a channel variable to nil effectively disables that case. This is how you handle "merge two channels, close output when both close" -- when one input closes, set it to nil so select ignores it.

\`\`\`go
case v, ok := <-a:
    if !ok {
        a = nil // disable this case
        continue
    }
    out <- v
\`\`\`

**Your task:** Write three functions using \`select\`. \`First\` picks the first available value from two channels. \`Merge\` combines two channels into one, closing when both inputs close. \`Either\` sends a value to whichever of two channels is ready to receive.`,
  code: `package main

// First returns whichever channel produces a value first.
// Use select with two receive cases.
func First(a, b <-chan string) string {
	// TODO: Use select to return the first available value
	return ""
}

// Merge reads from two channels and sends all values on the returned
// channel. Closes output when BOTH inputs are closed.
// Key trick: set a channel to nil when it closes -- select skips nil channels.
func Merge(a, b <-chan int) <-chan int {
	// TODO: Launch goroutine with select loop
	// When a channel closes (ok == false), set it to nil
	// Exit loop and close output when both are nil
	return nil
}

// Either sends val on whichever channel is ready to receive.
// Returns "a" or "b" to indicate which accepted it.
func Either(a, b chan<- int, val int) string {
	// TODO: Use select with two send cases
	return ""
}
`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestFirstA(t *testing.T) {
	a := make(chan string, 1)
	b := make(chan string, 1)
	a <- "alpha"
	got := First(a, b)
	if got != "alpha" {
		t.Errorf("First = %q, want %q", got, "alpha")
	}
}

func TestFirstB(t *testing.T) {
	a := make(chan string, 1)
	b := make(chan string, 1)
	b <- "beta"
	got := First(a, b)
	if got != "beta" {
		t.Errorf("First = %q, want %q", got, "beta")
	}
}

func TestFirstTimeout(t *testing.T) {
	a := make(chan string, 1)
	b := make(chan string, 1)
	go func() {
		time.Sleep(10 * time.Millisecond)
		a <- "delayed"
	}()
	done := make(chan string, 1)
	go func() {
		done <- First(a, b)
	}()
	select {
	case got := <-done:
		if got != "delayed" {
			t.Errorf("First = %q, want %q", got, "delayed")
		}
	case <-time.After(2 * time.Second):
		t.Fatal("First timed out")
	}
}

func TestMerge(t *testing.T) {
	a := make(chan int, 3)
	b := make(chan int, 3)
	a <- 1
	a <- 2
	close(a)
	b <- 3
	b <- 4
	close(b)

	out := Merge(a, b)
	var got []int
	done := make(chan bool)
	go func() {
		for v := range out {
			got = append(got, v)
		}
		done <- true
	}()

	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("Merge timed out")
	}

	if len(got) != 4 {
		t.Fatalf("Merge: got %d values, want 4: %v", len(got), got)
	}
	sum := 0
	for _, v := range got {
		sum += v
	}
	if sum != 10 {
		t.Errorf("Merge sum = %d, want 10", sum)
	}
}

func TestMergeOneEmpty(t *testing.T) {
	a := make(chan int)
	close(a)
	b := make(chan int, 2)
	b <- 1
	b <- 2
	close(b)

	out := Merge(a, b)
	var got []int
	done := make(chan bool)
	go func() {
		for v := range out {
			got = append(got, v)
		}
		done <- true
	}()

	select {
	case <-done:
	case <-time.After(2 * time.Second):
		t.Fatal("Merge one empty timed out")
	}

	if len(got) != 2 {
		t.Fatalf("Merge one empty: got %v, want 2 values", got)
	}
	sum := 0
	for _, v := range got {
		sum += v
	}
	if sum != 3 {
		t.Errorf("Merge one empty sum = %d, want 3", sum)
	}
}

func TestMergeBothEmpty(t *testing.T) {
	a := make(chan int)
	b := make(chan int)
	close(a)
	close(b)

	out := Merge(a, b)
	done := make(chan bool)
	go func() {
		for range out {
		}
		done <- true
	}()

	select {
	case <-done:
		// success
	case <-time.After(2 * time.Second):
		t.Fatal("Merge both empty timed out")
	}
}

func TestEither(t *testing.T) {
	a := make(chan int, 1)
	b := make(chan int, 1)
	which := Either(a, b, 42)
	if which != "a" && which != "b" {
		t.Errorf("Either = %q, want %q or %q", which, "a", "b")
	}
	if which == "a" {
		if v := <-a; v != 42 {
			t.Errorf("a received %d, want 42", v)
		}
	} else {
		if v := <-b; v != 42 {
			t.Errorf("b received %d, want 42", v)
		}
	}
}

func TestEitherOnlyOneReady(t *testing.T) {
	a := make(chan int) // unbuffered, no receiver = not ready
	b := make(chan int, 1) // buffered = ready
	which := Either(a, b, 99)
	if which != "b" {
		t.Errorf("Either = %q, want %q (only b is ready)", which, "b")
	}
	if v := <-b; v != 99 {
		t.Errorf("b received %d, want 99", v)
	}
}
`,
  solution: `package main

func First(a, b <-chan string) string {
	select {
	case v := <-a:
		return v
	case v := <-b:
		return v
	}
}

func Merge(a, b <-chan int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for a != nil || b != nil {
			select {
			case v, ok := <-a:
				if !ok {
					a = nil
					continue
				}
				out <- v
			case v, ok := <-b:
				if !ok {
					b = nil
					continue
				}
				out <- v
			}
		}
	}()
	return out
}

func Either(a, b chan<- int, val int) string {
	select {
	case a <- val:
		return "a"
	case b <- val:
		return "b"
	}
}
`,
  hints: [
    'First: use select with two cases: case v := <-a: return v and case v := <-b: return v. Whichever is ready first wins.',
    'Merge: launch a goroutine with a for loop. Inside, use select with two cases that do v, ok := <-a (and b). When ok is false, set that channel variable to nil. Exit the loop when both are nil, then close output.',
    'Either: use select with two send cases: case a <- val: return "a" and case b <- val: return "b". The select picks whichever channel can accept the value.',
  ],
}

export default exercise
