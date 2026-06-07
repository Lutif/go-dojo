import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_06_range_channel',
  title: 'Range over Channel',
  category: 'Concurrency',
  subcategory: 'Channels',
  difficulty: 'beginner',
  order: 7,
  description: `Reading from a channel one value at a time with \`<-ch\` is fine when you know exactly how many values to expect. But what about streams where you don't know the length upfront? Enter \`for v := range ch\` -- it keeps reading values until the channel is closed, then the loop ends cleanly.

\`\`\`go
for v := range ch {
    fmt.Println(v)  // runs once per value
}
// only gets here after ch is closed
\`\`\`

There are three critical rules to internalize about closing channels:

**1. Only the sender should close a channel** -- never the receiver. If the receiver closes it, the sender will panic on the next send.

**2. Sending on a closed channel panics.** This is Go being strict on purpose -- it's always a bug, so it crashes loudly instead of silently corrupting data.

**3. Closing is about signaling, not cleanup.** You don't HAVE to close channels -- they get garbage collected like anything else. But \`range\` NEEDS close to know when to stop. If nobody closes the channel, \`range\` blocks forever.

You can also check if a channel is closed with the two-value receive: \`v, ok := <-ch\`. When \`ok\` is false, the channel is closed and empty.

**Your task:** Build functions that produce, filter, and consume streams of data using range loops and channel closing.`,
  code: `package main

// Squares generates squares 1*1, 2*2, ... n*n on a channel.
// Closes the channel when done.
func Squares(n int) <-chan int {
	// TODO: create channel, goroutine sends i*i for i=1..n, close
	return nil
}

// Filter reads from in and only forwards values where keep() returns true.
// Closes the output channel when input is exhausted.
func Filter(in <-chan int, keep func(int) bool) <-chan int {
	// TODO: create output channel, goroutine ranges over in,
	// sends matching values, closes output
	return nil
}

// Take reads up to n values from in and returns them as a slice.
// Stops early if the channel closes before n values are read.
func Take(in <-chan int, n int) []int {
	// TODO: read up to n values using v, ok := <-in
	return nil
}

// Drain reads all remaining values from ch until it's closed.
// Returns the count of values drained.
func Drain(ch <-chan int) int {
	// TODO: range over ch, count values
	return 0
}`,
  testCode: `package main

import "testing"

func TestSquares(t *testing.T) {
	ch := Squares(5)
	if ch == nil {
		t.Fatal("Squares returned nil channel")
	}
	var got []int
	for v := range ch {
		got = append(got, v)
	}
	want := []int{1, 4, 9, 16, 25}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestSquaresOne(t *testing.T) {
	ch := Squares(1)
	var got []int
	for v := range ch {
		got = append(got, v)
	}
	if len(got) != 1 || got[0] != 1 {
		t.Errorf("got %v, want [1]", got)
	}
}

func TestSquaresZero(t *testing.T) {
	ch := Squares(0)
	var got []int
	for v := range ch {
		got = append(got, v)
	}
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestFilter(t *testing.T) {
	src := Squares(6) // 1, 4, 9, 16, 25, 36
	evens := Filter(src, func(n int) bool { return n%2 == 0 })
	var got []int
	for v := range evens {
		got = append(got, v)
	}
	want := []int{4, 16, 36}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestFilterNoneMatch(t *testing.T) {
	src := Squares(3) // 1, 4, 9
	none := Filter(src, func(n int) bool { return n > 100 })
	var got []int
	for v := range none {
		got = append(got, v)
	}
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestFilterAllMatch(t *testing.T) {
	src := Squares(3) // 1, 4, 9
	all := Filter(src, func(n int) bool { return true })
	var got []int
	for v := range all {
		got = append(got, v)
	}
	want := []int{1, 4, 9}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestTake(t *testing.T) {
	ch := Squares(10)
	got := Take(ch, 3)
	want := []int{1, 4, 9}
	if len(got) != len(want) {
		t.Fatalf("got %v, want %v", got, want)
	}
	for i := range want {
		if got[i] != want[i] {
			t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
		}
	}
}

func TestTakeMoreThanAvailable(t *testing.T) {
	ch := Squares(2)
	got := Take(ch, 10)
	if len(got) != 2 {
		t.Errorf("got %d values, want 2", len(got))
	}
}

func TestTakeZero(t *testing.T) {
	ch := Squares(5)
	got := Take(ch, 0)
	if len(got) != 0 {
		t.Errorf("got %v, want empty", got)
	}
}

func TestDrain(t *testing.T) {
	ch := Squares(5)
	count := Drain(ch)
	if count != 5 {
		t.Errorf("drained %d, want 5", count)
	}
}

func TestDrainEmpty(t *testing.T) {
	ch := Squares(0)
	count := Drain(ch)
	if count != 0 {
		t.Errorf("drained %d, want 0", count)
	}
}`,
  solution: `package main

func Squares(n int) <-chan int {
	ch := make(chan int)
	go func() {
		for i := 1; i <= n; i++ {
			ch <- i * i
		}
		close(ch)
	}()
	return ch
}

func Filter(in <-chan int, keep func(int) bool) <-chan int {
	out := make(chan int)
	go func() {
		for v := range in {
			if keep(v) {
				out <- v
			}
		}
		close(out)
	}()
	return out
}

func Take(in <-chan int, n int) []int {
	var result []int
	for i := 0; i < n; i++ {
		v, ok := <-in
		if !ok {
			break
		}
		result = append(result, v)
	}
	return result
}

func Drain(ch <-chan int) int {
	count := 0
	for range ch {
		count++
	}
	return count
}`,
  hints: [
    'Squares: launch a goroutine that loops from 1 to n, sends i*i on the channel, then closes it.',
    'Filter: range over in, check keep(v), and only send matching values to the output channel. Close output when the range loop ends.',
    'Take: use v, ok := <-in to detect if the channel is closed. Stop after n values or when ok is false.',
    'Drain: for range ch counts iterations. Each iteration pulls and discards one value.',
  ],
}

export default exercise
