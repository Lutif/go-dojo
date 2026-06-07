import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_07_channel_direction',
  title: 'Channel Direction',
  category: 'Concurrency',
  subcategory: 'Channels',
  difficulty: 'beginner',
  order: 7,
  description: `Imagine handing someone a walkie-talkie that can only transmit, or one that can only receive. Go lets you do exactly this with directional channel types, and the compiler enforces it.

\`\`\`go
chan<- int   // send-only: you can push values in but can't read
<-chan int   // receive-only: you can read but can't write
chan int     // bidirectional: full access
\`\`\`

A regular \`chan int\` is implicitly converted to either direction when you pass it to a function. This is one of Go's best features for API design -- your function signature tells the caller exactly what it will do with the channel. A producer function takes \`chan<- int\` because it only sends. A consumer takes \`<-chan int\` because it only reads. The compiler enforces this at build time, catching mistakes before they become race conditions.

\`\`\`go
func produce(out chan<- int) { out <- 42 }
func consume(in <-chan int)  { v := <-in }
\`\`\`

This pattern leads naturally to **pipelines** -- chains of stages where each stage reads from one channel, transforms data, and writes to the next. Each stage's direction constraints make the data flow explicit and the code self-documenting.

**Your task:** Build four functions with directional channel types, then wire them into a multi-stage pipeline. \`Produce\` sends values on a send-only channel. \`Transform\` reads, applies a function, and writes. \`Consume\` reads all results. \`Pipeline\` chains everything together with any number of transform stages.`,
  code: `package main

// Produce sends all values on the send-only channel, then closes it.
func Produce(out chan<- int, values []int) {
	// TODO: send each value, then close the channel
}

// Transform reads from in, applies fn to each value, and sends
// the result on out. Closes out when in is exhausted.
func Transform(in <-chan int, out chan<- int, fn func(int) int) {
	// TODO: range over in, send fn(v) on out, close out when done
}

// Consume reads all values from the receive-only channel until it's
// closed and returns them as a slice.
func Consume(in <-chan int) []int {
	// TODO: range over in, collect into slice
	return nil
}

// Pipeline wires up: Produce -> Transform (one per stage) -> Consume.
// Each stage runs in its own goroutine. Returns the final results.
// If no stages, just produce and consume directly.
func Pipeline(values []int, stages ...func(int) int) []int {
	// TODO: create channels, launch Produce and Transform goroutines,
	// call Consume to collect results
	return nil
}
`,
  testCode: `package main

import (
	"testing"
	"time"
)

func TestProduceConsume(t *testing.T) {
	ch := make(chan int, 5)
	Produce(ch, []int{1, 2, 3})
	got := Consume(ch)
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

func TestProduceConsumeEmpty(t *testing.T) {
	ch := make(chan int, 1)
	Produce(ch, []int{})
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
	got := Consume(out)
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

func TestPipeline(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		done <- Pipeline([]int{1, 2, 3},
			func(x int) int { return x * 2 },
			func(x int) int { return x + 10 },
		)
	}()
	select {
	case got := <-done:
		want := []int{12, 14, 16}
		if len(got) != len(want) {
			t.Fatalf("Pipeline = %v, want %v", got, want)
		}
		for i := range want {
			if got[i] != want[i] {
				t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
			}
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Pipeline timed out")
	}
}

func TestPipelineNoStages(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		done <- Pipeline([]int{1, 2, 3})
	}()
	select {
	case got := <-done:
		want := []int{1, 2, 3}
		if len(got) != len(want) {
			t.Fatalf("Pipeline no stages = %v, want %v", got, want)
		}
		for i := range want {
			if got[i] != want[i] {
				t.Errorf("got[%d] = %d, want %d", i, got[i], want[i])
			}
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Pipeline timed out")
	}
}

func TestPipelineEmpty(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		done <- Pipeline([]int{}, func(x int) int { return x + 1 })
	}()
	select {
	case got := <-done:
		if len(got) != 0 {
			t.Errorf("Pipeline([]) = %v, want empty", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Pipeline timed out")
	}
}

func TestPipelineSingleStage(t *testing.T) {
	done := make(chan []int, 1)
	go func() {
		done <- Pipeline([]int{5}, func(x int) int { return x * x })
	}()
	select {
	case got := <-done:
		if len(got) != 1 || got[0] != 25 {
			t.Errorf("Pipeline([5], square) = %v, want [25]", got)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("Pipeline timed out")
	}
}
`,
  solution: `package main

func Produce(out chan<- int, values []int) {
	for _, v := range values {
		out <- v
	}
	close(out)
}

func Transform(in <-chan int, out chan<- int, fn func(int) int) {
	for v := range in {
		out <- fn(v)
	}
	close(out)
}

func Consume(in <-chan int) []int {
	var result []int
	for v := range in {
		result = append(result, v)
	}
	return result
}

func Pipeline(values []int, stages ...func(int) int) []int {
	ch := make(chan int)
	go Produce(ch, values)

	for _, fn := range stages {
		out := make(chan int)
		go Transform(ch, out, fn)
		ch = out
	}

	return Consume(ch)
}
`,
  hints: [
    'Produce: loop over values and send each on out with out <- v, then close(out). The chan<- type means you can only send.',
    'Transform: use for v := range in to read until closed. Send fn(v) on out for each value. Close out after the loop ends.',
    'Pipeline: start by creating a channel and launching Produce as a goroutine. Then for each stage, create a new output channel, launch Transform as a goroutine connecting the previous channel to the new one. Finally, call Consume on the last channel.',
  ],
}

export default exercise
