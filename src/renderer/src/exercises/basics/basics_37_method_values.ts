import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'basics_37_method_values',
  title: 'Method Values and Function Types',
  category: 'Basics',
  subcategory: 'Structs',
  difficulty: 'beginner',
  order: 30.5,
  description: `You can give a function signature a name with a **function type**:

\`\`\`
type Operation func(int) int
\`\`\`

Any function with that signature can be used as an \`Operation\`.

A **method value** is a method bound to one particular receiver. Writing \`c.Add\` without parentheses gives you a function you can store or pass around:

\`\`\`
type Counter struct{ total int }
func (c *Counter) Add(n int) { c.total += n }

c := &Counter{}
add := c.Add // a func(int) that remembers c
add(5)       // c.total is 5
\`\`\`

With a **pointer receiver**, the method value keeps a pointer, so calls change the original. With a **value receiver**, the receiver is **copied at the moment** you create the method value, so later changes are not seen.

**Your task:** complete \`RunAll\`, \`Adder\`, and \`Snapshot\`.`,
  code: `package main

// Operation transforms a number.
type Operation func(int) int

// Counter keeps a running total.
type Counter struct {
	total int
}

// Add increases the total.
func (c *Counter) Add(n int) { c.total += n }

// Total has a value receiver.
func (c Counter) Total() int { return c.total }

// RunAll applies each operation in turn, feeding each result into the next.
func RunAll(start int, ops []Operation) int {
	// TODO
	return 0
}

// Adder returns a function that adds to c.
func Adder(c *Counter) func(int) {
	// TODO: use a method value
	return func(int) {}
}

// Snapshot returns a function that always reports the total
// c had at the moment Snapshot was called.
func Snapshot(c *Counter) func() int {
	// TODO: which method copies its receiver?
	return func() int { return 0 }
}`,
  testCode: `package main

import "testing"

func TestRunAll(t *testing.T) {
	double := func(n int) int { return n * 2 }
	inc := func(n int) int { return n + 1 }
	if got := RunAll(3, []Operation{double, inc}); got != 7 {
		t.Errorf("RunAll(3, double, inc) = %d, want 7", got)
	}
	if got := RunAll(3, []Operation{inc, double}); got != 8 {
		t.Errorf("RunAll(3, inc, double) = %d, want 8", got)
	}
	if got := RunAll(3, nil); got != 3 {
		t.Errorf("RunAll(3, nil) = %d, want 3", got)
	}
}

func TestAdder(t *testing.T) {
	c := &Counter{}
	add := Adder(c)
	add(2)
	add(3)
	if c.total != 5 {
		t.Errorf("total = %d, want 5", c.total)
	}
}

func TestSnapshot(t *testing.T) {
	c := &Counter{total: 10}
	snap := Snapshot(c)
	c.Add(5)
	if got := snap(); got != 10 {
		t.Errorf("snapshot = %d, want 10", got)
	}
}`,
  solution: `package main

type Operation func(int) int

type Counter struct {
	total int
}

func (c *Counter) Add(n int) { c.total += n }

func (c Counter) Total() int { return c.total }

func RunAll(start int, ops []Operation) int {
	for _, op := range ops {
		start = op(start)
	}
	return start
}

func Adder(c *Counter) func(int) {
	return c.Add
}

func Snapshot(c *Counter) func() int {
	return c.Total
}`,
  hints: [
    'Range over the operations and keep replacing the current value with the result.',
    'A method name without parentheses is a function bound to that receiver.',
    'Total has a value receiver, so creating the method value copies the Counter right then.'
  ],
}

export default exercise
