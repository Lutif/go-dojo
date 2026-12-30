import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'basics_35_labelled_loops',
  title: 'Labelled Break and Continue',
  category: 'Basics',
  subcategory: 'Loops',
  difficulty: 'beginner',
  order: 18.5,
  description: `Inside nested loops, a plain \`break\` or \`continue\` affects only the **innermost** loop. To act on an outer loop, put a **label** before it and name it:

\`\`\`
outer:
    for i := 0; i < 3; i++ {
        for j := 0; j < 3; j++ {
            if j == 2 {
                continue outer // next i
            }
            if i == 2 {
                break outer    // leave both loops
            }
        }
    }
\`\`\`

A common trap: inside a \`switch\`, a plain \`break\` leaves the **switch**, not the surrounding \`for\`. A label fixes that too.

**Your task:** complete \`FindFactors\`, \`CountPrimes\`, and \`SumOdds\`.`,
  code: `package main

// FindFactors returns the first pair (a, b) with a*b == n and 2 <= a <= b,
// trying the smallest a first. found is false when there is none.
func FindFactors(n int) (a, b int, found bool) {
	// TODO: nested loops, leave both as soon as you find a pair
	return 0, 0, false
}

// CountPrimes counts the primes from 2 up to and including limit.
func CountPrimes(limit int) int {
	// TODO: skip to the next candidate as soon as you find a divisor
	return 0
}

// SumOdds looks at 1, 2, ..., n in turn and adds up the odd numbers.
// It stops completely when it reaches stop (stop is not added).
// Use a switch inside the loop.
func SumOdds(n, stop int) int {
	// TODO
	return 0
}`,
  testCode: `package main

import "testing"

func TestFindFactors(t *testing.T) {
	cases := []struct {
		n, a, b int
		found   bool
	}{
		{12, 2, 6, true},
		{49, 7, 7, true},
		{13, 0, 0, false},
		{1, 0, 0, false},
	}
	for _, c := range cases {
		a, b, found := FindFactors(c.n)
		if a != c.a || b != c.b || found != c.found {
			t.Errorf("FindFactors(%d) = %d, %d, %v; want %d, %d, %v", c.n, a, b, found, c.a, c.b, c.found)
		}
	}
}

func TestCountPrimes(t *testing.T) {
	for limit, want := range map[int]int{1: 0, 2: 1, 10: 4, 30: 10} {
		if got := CountPrimes(limit); got != want {
			t.Errorf("CountPrimes(%d) = %d, want %d", limit, got, want)
		}
	}
}

func TestSumOdds(t *testing.T) {
	if got := SumOdds(10, 7); got != 9 {
		t.Errorf("SumOdds(10, 7) = %d, want 9 (did break only leave the switch?)", got)
	}
	if got := SumOdds(10, 6); got != 9 {
		t.Errorf("SumOdds(10, 6) = %d, want 9", got)
	}
	if got := SumOdds(5, 100); got != 9 {
		t.Errorf("SumOdds(5, 100) = %d, want 9", got)
	}
}`,
  solution: `package main

func FindFactors(n int) (a, b int, found bool) {
search:
	for i := 2; i <= n; i++ {
		for j := i; j <= n; j++ {
			if i*j == n {
				a, b, found = i, j, true
				break search
			}
		}
	}
	return a, b, found
}

func CountPrimes(limit int) int {
	count := 0
next:
	for n := 2; n <= limit; n++ {
		for d := 2; d*d <= n; d++ {
			if n%d == 0 {
				continue next
			}
		}
		count++
	}
	return count
}

func SumOdds(n, stop int) int {
	sum := 0
loop:
	for i := 1; i <= n; i++ {
		switch {
		case i == stop:
			break loop
		case i%2 == 1:
			sum += i
		}
	}
	return sum
}`,
  hints: [
    'A label goes on the line before the for statement, followed by a colon.',
    'continue with a label jumps to the next iteration of that loop, skipping the rest of its body.',
    'Inside a switch, break needs the loop label to get out of the loop.'
  ],
}

export default exercise
