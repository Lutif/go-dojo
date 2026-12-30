import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'basics_31_function_values',
  title: 'Function Values',
  category: 'Basics',
  subcategory: 'Functions',
  difficulty: 'beginner',
  order: 23.2,
  description: `In Go, a function is a **value**, just like an \`int\` or a \`string\`. You can store it in a variable, pass it to another function, and call it later. Its type is written from its signature: \`func(int) int\` means "a function that takes an int and returns an int".

An **anonymous function** (function literal) is a function without a name, written right where you need it:

\`\`\`
double := func(n int) int { return n * 2 }
fmt.Println(double(4)) // 8

func apply(f func(int) int, x int) int { return f(x) }
apply(double, 5) // 10
\`\`\`

Note the difference: \`double\` is the function itself, \`double(4)\` is the result of calling it.

**Your task:** complete \`Apply\`, \`ApplyTwice\`, and \`SumOfSquares\`. \`SumOfSquares\` must use the provided \`Combine\` helper by passing it an anonymous function.`,
  code: `package main

// Apply calls f with x and returns the result.
func Apply(f func(int) int, x int) int {
	// TODO
	return 0
}

// ApplyTwice calls f on x, then calls f again on that result.
// Example: with an "add 3" function, ApplyTwice(f, 1) is 7.
func ApplyTwice(f func(int) int, x int) int {
	// TODO
	return 0
}

// Combine transforms a and b with f, then adds the two results.
func Combine(f func(int) int, a, b int) int {
	return f(a) + f(b)
}

// SumOfSquares returns a*a + b*b.
func SumOfSquares(a, b int) int {
	// TODO: call Combine with an anonymous function
	return 0
}`,
  testCode: `package main

import "testing"

func TestApply(t *testing.T) {
	inc := func(n int) int { return n + 1 }
	if got := Apply(inc, 4); got != 5 {
		t.Errorf("Apply(inc, 4) = %d, want 5", got)
	}
	neg := func(n int) int { return -n }
	if got := Apply(neg, 4); got != -4 {
		t.Errorf("Apply(neg, 4) = %d, want -4", got)
	}
}

func TestApplyTwice(t *testing.T) {
	add3 := func(n int) int { return n + 3 }
	if got := ApplyTwice(add3, 1); got != 7 {
		t.Errorf("ApplyTwice(add3, 1) = %d, want 7", got)
	}
	square := func(n int) int { return n * n }
	if got := ApplyTwice(square, 3); got != 81 {
		t.Errorf("ApplyTwice(square, 3) = %d, want 81", got)
	}
}

func TestSumOfSquares(t *testing.T) {
	if got := SumOfSquares(3, 4); got != 25 {
		t.Errorf("SumOfSquares(3, 4) = %d, want 25", got)
	}
	if got := SumOfSquares(-2, 0); got != 4 {
		t.Errorf("SumOfSquares(-2, 0) = %d, want 4", got)
	}
}`,
  solution: `package main

func Apply(f func(int) int, x int) int {
	return f(x)
}

func ApplyTwice(f func(int) int, x int) int {
	return f(f(x))
}

func Combine(f func(int) int, a, b int) int {
	return f(a) + f(b)
}

func SumOfSquares(a, b int) int {
	return Combine(func(n int) int { return n * n }, a, b)
}`,
  hints: [
    'A parameter of function type is called like any other function: f(x).',
    'The result of one call can be the argument of the next.',
    'An anonymous function can be written directly in the argument list: func(n int) int { ... }.'
  ],
}

export default exercise
