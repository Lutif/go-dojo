import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'basics_33_packages_exports',
  title: 'Packages and Exported Names',
  category: 'Basics',
  subcategory: 'Packages',
  difficulty: 'beginner',
  order: 25.6,
  description: `Every Go file belongs to a **package**. A program starts in \`package main\`; other code is grouped into packages that you \`import\`.

Go has no \`public\` or \`private\` keyword. **Capitalisation** decides: a name starting with an upper-case letter is **exported** (visible to other packages), a lower-case one is **unexported** (visible only inside its own package). That is why you write \`fmt.Println\`, not \`fmt.println\`. The rule covers functions, types, variables, constants, and struct fields.

Variables declared outside any function are **package-level**: every function in the package shares them, and they live as long as the program. \`:=\` is not allowed there, only \`var\` and \`const\`.

\`\`\`
const MaxUsers = 100 // exported
var userCount int    // unexported package state

func AddUser() { userCount++ }
\`\`\`

This exercise is a single package, so its test can see unexported names too. From another package, only the capitalised ones would be reachable.

**Your task:** manage a ticket dispenser whose counter is hidden in an unexported package variable. Complete \`NextTicket\`, \`Issued\`, and \`Reset\`.`,
  code: `package main

// FirstTicket is exported: other packages could read it.
const FirstTicket = 100

// issued is unexported: only this package can touch it.
var issued int

// NextTicket issues a ticket. The first is FirstTicket, then FirstTicket+1, ...
func NextTicket() int {
	// TODO: use and update the package-level variable
	return 0
}

// Issued reports how many tickets have been issued since the last Reset.
func Issued() int {
	// TODO
	return 0
}

// Reset starts the dispenser over and returns how many tickets
// had been issued before the reset.
func Reset() int {
	// TODO
	return 0
}`,
  testCode: `package main

import "testing"

func TestNextTicket(t *testing.T) {
	Reset()
	for i := 0; i < 3; i++ {
		if got := NextTicket(); got != FirstTicket+i {
			t.Errorf("NextTicket() = %d, want %d", got, FirstTicket+i)
		}
	}
}

func TestIssued(t *testing.T) {
	Reset()
	if got := Issued(); got != 0 {
		t.Errorf("Issued() after Reset = %d, want 0", got)
	}
	NextTicket()
	NextTicket()
	if got := Issued(); got != 2 {
		t.Errorf("Issued() = %d, want 2", got)
	}
	if got := Issued(); got != 2 {
		t.Errorf("Issued() must not issue a ticket, got %d", got)
	}
}

func TestReset(t *testing.T) {
	Reset()
	NextTicket()
	if got := Reset(); got != 1 {
		t.Errorf("Reset() = %d, want 1", got)
	}
	if got := NextTicket(); got != FirstTicket {
		t.Errorf("first ticket after Reset = %d, want %d", got, FirstTicket)
	}
}`,
  solution: `package main

const FirstTicket = 100

var issued int

func NextTicket() int {
	ticket := FirstTicket + issued
	issued++
	return ticket
}

func Issued() int {
	return issued
}

func Reset() int {
	previous := issued
	issued = 0
	return previous
}`,
  hints: [
    'Functions can read and assign a package-level variable without receiving it as a parameter.',
    'Work out the ticket number from the count before you increase the count.',
    'Reset has to remember the old value before overwriting it.'
  ],
}

export default exercise
