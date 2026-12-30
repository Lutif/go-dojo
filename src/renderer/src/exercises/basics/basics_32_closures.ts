import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'basics_32_closures',
  title: 'Closures',
  category: 'Basics',
  subcategory: 'Functions',
  difficulty: 'beginner',
  order: 12.4,
  description: `A **closure** is a function value that uses variables declared outside its own body. It does not copy them: it keeps a reference to the variable itself, and that variable stays alive as long as the closure does.

\`\`\`
func makeGreeter() func() string {
    greetings := ""
    return func() string {
        greetings += "hi "
        return greetings
    }
}

g := makeGreeter()
g() // "hi "
g() // "hi hi "
\`\`\`

Each call to the outer function creates a **new** set of variables, so two closures made this way do not share state. Where you declare the variable matters: inside the returned function it is reset on every call; outside, it survives between calls.

**Your task:** complete \`MakeMultiplier\`, \`MakeCounter\`, and \`MakeAccumulator\`.`,
  code: `package main

// MakeMultiplier returns a function that multiplies its argument by factor.
func MakeMultiplier(factor int) func(int) int {
	// TODO
	return func(n int) int { return 0 }
}

// MakeCounter returns a function that returns 1, 2, 3, ... on successive calls.
func MakeCounter() func() int {
	// TODO
	return func() int { return 0 }
}

// MakeAccumulator returns a function that adds amount to a running total,
// which begins at start, and returns the new total.
func MakeAccumulator(start int) func(amount int) int {
	// TODO
	return func(amount int) int { return 0 }
}`,
  testCode: `package main

import "testing"

func TestMakeMultiplier(t *testing.T) {
	double, triple := MakeMultiplier(2), MakeMultiplier(3)
	if got := double(5); got != 10 {
		t.Errorf("double(5) = %d, want 10", got)
	}
	if got := triple(5); got != 15 {
		t.Errorf("triple(5) = %d, want 15", got)
	}
}

func TestMakeCounter(t *testing.T) {
	a := MakeCounter()
	for want := 1; want <= 3; want++ {
		if got := a(); got != want {
			t.Errorf("counter call %d = %d", want, got)
		}
	}
	b := MakeCounter()
	if got := b(); got != 1 {
		t.Errorf("a new counter must start at 1, got %d", got)
	}
	if got := a(); got != 4 {
		t.Errorf("first counter must keep its own state, got %d, want 4", got)
	}
}

func TestMakeAccumulator(t *testing.T) {
	acc := MakeAccumulator(100)
	if got := acc(10); got != 110 {
		t.Errorf("acc(10) = %d, want 110", got)
	}
	if got := acc(-30); got != 80 {
		t.Errorf("acc(-30) = %d, want 80", got)
	}
	other := MakeAccumulator(0)
	if got := other(1); got != 1 {
		t.Errorf("other(1) = %d, want 1", got)
	}
}`,
  solution: `package main

func MakeMultiplier(factor int) func(int) int {
	return func(n int) int { return n * factor }
}

func MakeCounter() func() int {
	count := 0
	return func() int {
		count++
		return count
	}
}

func MakeAccumulator(start int) func(amount int) int {
	total := start
	return func(amount int) int {
		total += amount
		return total
	}
}`,
  hints: [
    'The returned function can read factor even after MakeMultiplier has returned.',
    'State that must survive between calls has to be declared outside the returned function.',
    'Each call to the outer function gives the closure its own fresh variable to update.'
  ],
}

export default exercise
