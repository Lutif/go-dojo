import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'basics_34_shadowing',
  title: 'Variable Shadowing',
  category: 'Basics',
  subcategory: 'Control Flow',
  difficulty: 'beginner',
  order: 12.5,
  description: `\`:=\` **declares** a new variable; \`=\` **assigns** to an existing one. Inside a new block (\`{ }\` of an \`if\`, for example), \`:=\` can declare a variable with the same name as an outer one. The inner variable **shadows** the outer one until the block ends, and the outer one never changes. The compiler does not complain.

\`\`\`
x := 1
if true {
    x := 2 // a NEW x
    x++
}
// x is still 1
\`\`\`

The classic bug involves \`err\`:

\`\`\`
var err error
if ready {
    n, err := load() // new n AND new err
    use(n)
}
return err // always nil!
\`\`\`

When the left side has several names, \`:=\` declares every one that does not already exist **in the current block**.

**Your task:** all three functions below compile but are wrong because of shadowing. Fix them.`,
  code: `package main

import "errors"

var ErrNegative = errors.New("negative amount")

func checkAmount(n int) (int, error) {
	if n < 0 {
		return 0, ErrNegative
	}
	return n, nil
}

// Cap returns n, limited to at most max.
func Cap(n, max int) int {
	result := n
	if n > max {
		// TODO: fix the bug
		result := max
		_ = result
	}
	return result
}

// Price returns base, with 10 taken off for members.
func Price(base int, member bool) int {
	total := base
	if member {
		// TODO: fix the bug
		total := total - 10
		_ = total
	}
	return total
}

// Deposit adds amount to balance. A negative amount leaves the balance
// unchanged and returns ErrNegative.
func Deposit(balance, amount int) (int, error) {
	var err error
	if amount != 0 {
		// TODO: fix the bug
		value, err := checkAmount(amount)
		if err == nil {
			balance += value
		}
	}
	return balance, err
}`,
  testCode: `package main

import (
	"errors"
	"testing"
)

func TestCap(t *testing.T) {
	if got := Cap(15, 10); got != 10 {
		t.Errorf("Cap(15, 10) = %d, want 10", got)
	}
	if got := Cap(3, 10); got != 3 {
		t.Errorf("Cap(3, 10) = %d, want 3", got)
	}
}

func TestPrice(t *testing.T) {
	if got := Price(50, true); got != 40 {
		t.Errorf("Price(50, true) = %d, want 40", got)
	}
	if got := Price(50, false); got != 50 {
		t.Errorf("Price(50, false) = %d, want 50", got)
	}
}

func TestDeposit(t *testing.T) {
	if got, err := Deposit(100, 25); got != 125 || err != nil {
		t.Errorf("Deposit(100, 25) = %d, %v; want 125, nil", got, err)
	}
	if got, err := Deposit(100, -5); got != 100 || !errors.Is(err, ErrNegative) {
		t.Errorf("Deposit(100, -5) = %d, %v; want 100, ErrNegative", got, err)
	}
	if got, err := Deposit(100, 0); got != 100 || err != nil {
		t.Errorf("Deposit(100, 0) = %d, %v; want 100, nil", got, err)
	}
}`,
  solution: `package main

import "errors"

var ErrNegative = errors.New("negative amount")

func checkAmount(n int) (int, error) {
	if n < 0 {
		return 0, ErrNegative
	}
	return n, nil
}

func Cap(n, max int) int {
	result := n
	if n > max {
		result = max
	}
	return result
}

func Price(base int, member bool) int {
	total := base
	if member {
		total = total - 10
	}
	return total
}

func Deposit(balance, amount int) (int, error) {
	var err error
	if amount != 0 {
		var value int
		value, err = checkAmount(amount)
		if err == nil {
			balance += value
		}
	}
	return balance, err
}`,
  hints: [
    'Look for := inside an if block where the name already exists outside it.',
    'If you only want to change an existing variable, use =.',
    'When one name is new and another is not, declare the new one with var first, then assign both with =.'
  ],
}

export default exercise
