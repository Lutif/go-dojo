import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'patterns_29_facade',
  title: 'Facade Pattern',
  category: 'Patterns',
  subcategory: 'Structural',
  difficulty: 'intermediate',
  order: 29,
  description: `The facade pattern provides a unified, simplified interface to a set of interfaces in a subsystem. It makes a complex subsystem easier to use by wrapping it in a simpler wrapper.

\`\`\`go
type Facade struct {
    subsystemA SubsystemA
    subsystemB SubsystemB
}

func (f *Facade) SimpleOperation() {
    f.subsystemA.OperationA()
    f.subsystemB.OperationB()
}
\`\`\`

Your task: implement a home automation facade:

1. Create three subsystem components:
   - \`Lighting\` with methods \`On() string\` and \`Off() string\`
   - \`Security\` with methods \`Arm() string\` and \`Disarm() string\`
   - \`Entertainment\` with methods \`PlayMovie() string\` and \`Stop() string\`
2. Implement a \`HomeTheater\` facade struct with fields for each subsystem
3. Add methods to HomeTheater:
   - \`MovieMode() string\` - turns on lights dimly (first char lowercase), plays movie
   - \`NightMode() string\` - turns off lights, arms security
   - \`LeaveMode() string\` - turns off lights, stops entertainment, arms security
4. Each method should return a concatenation of all subsystem responses`,
  code: `package main

import "fmt"

// TODO: Implement Lighting subsystem with On() and Off() methods
// On should return "Lights on"
// Off should return "Lights off"

// TODO: Implement Security subsystem with Arm() and Disarm() methods
// Arm should return "Security armed"
// Disarm should return "Security disarmed"

// TODO: Implement Entertainment subsystem with PlayMovie() and Stop() methods
// PlayMovie should return "Movie playing"
// Stop should return "Movie stopped"

// TODO: Implement HomeTheater facade struct with Lighting, Security, Entertainment fields

// TODO: Implement MovieMode() method
// Returns: lights on + movie playing

// TODO: Implement NightMode() method
// Returns: lights off + security armed

// TODO: Implement LeaveMode() method
// Returns: lights off + movie stopped + security armed

func main() {
	theater := &HomeTheater{
		lighting:      &Lighting{},
		security:      &Security{},
		entertainment: &Entertainment{},
	}

	fmt.Println("Movie Mode:", theater.MovieMode())
	fmt.Println()
	fmt.Println("Night Mode:", theater.NightMode())
	fmt.Println()
	fmt.Println("Leave Mode:", theater.LeaveMode())
}`,
  testCode: `package main

import (
	"strings"
	"testing"
)

func TestMovieMode(t *testing.T) {
	theater := &HomeTheater{
		lighting:      &Lighting{},
		security:      &Security{},
		entertainment: &Entertainment{},
	}

	result := theater.MovieMode()

	if !strings.Contains(result, "Lights on") {
		t.Errorf("MovieMode should include 'Lights on', got %q", result)
	}
	if !strings.Contains(result, "Movie playing") {
		t.Errorf("MovieMode should include 'Movie playing', got %q", result)
	}
}

func TestNightMode(t *testing.T) {
	theater := &HomeTheater{
		lighting:      &Lighting{},
		security:      &Security{},
		entertainment: &Entertainment{},
	}

	result := theater.NightMode()

	if !strings.Contains(result, "Lights off") {
		t.Errorf("NightMode should include 'Lights off', got %q", result)
	}
	if !strings.Contains(result, "Security armed") {
		t.Errorf("NightMode should include 'Security armed', got %q", result)
	}
}

func TestLeaveMode(t *testing.T) {
	theater := &HomeTheater{
		lighting:      &Lighting{},
		security:      &Security{},
		entertainment: &Entertainment{},
	}

	result := theater.LeaveMode()

	if !strings.Contains(result, "Lights off") {
		t.Errorf("LeaveMode should include 'Lights off', got %q", result)
	}
	if !strings.Contains(result, "Movie stopped") {
		t.Errorf("LeaveMode should include 'Movie stopped', got %q", result)
	}
	if !strings.Contains(result, "Security armed") {
		t.Errorf("LeaveMode should include 'Security armed', got %q", result)
	}
}

func TestSubsystemsExist(t *testing.T) {
	theater := &HomeTheater{
		lighting:      &Lighting{},
		security:      &Security{},
		entertainment: &Entertainment{},
	}

	if theater.lighting == nil {
		t.Errorf("Lighting should not be nil")
	}
	if theater.security == nil {
		t.Errorf("Security should not be nil")
	}
	if theater.entertainment == nil {
		t.Errorf("Entertainment should not be nil")
	}
}`,
  solution: `package main

import (
	"fmt"
	"strings"
)

type Lighting struct{}

func (l *Lighting) On() string {
	return "Lights on"
}

func (l *Lighting) Off() string {
	return "Lights off"
}

type Security struct{}

func (s *Security) Arm() string {
	return "Security armed"
}

func (s *Security) Disarm() string {
	return "Security disarmed"
}

type Entertainment struct{}

func (e *Entertainment) PlayMovie() string {
	return "Movie playing"
}

func (e *Entertainment) Stop() string {
	return "Movie stopped"
}

type HomeTheater struct {
	lighting      *Lighting
	security      *Security
	entertainment *Entertainment
}

func (h *HomeTheater) MovieMode() string {
	parts := []string{
		h.lighting.On(),
		h.entertainment.PlayMovie(),
	}
	return strings.Join(parts, ", ")
}

func (h *HomeTheater) NightMode() string {
	parts := []string{
		h.lighting.Off(),
		h.security.Arm(),
	}
	return strings.Join(parts, ", ")
}

func (h *HomeTheater) LeaveMode() string {
	parts := []string{
		h.lighting.Off(),
		h.entertainment.Stop(),
		h.security.Arm(),
	}
	return strings.Join(parts, ", ")
}

func main() {
	theater := &HomeTheater{
		lighting:      &Lighting{},
		security:      &Security{},
		entertainment: &Entertainment{},
	}

	fmt.Println("Movie Mode:", theater.MovieMode())
	fmt.Println()
	fmt.Println("Night Mode:", theater.NightMode())
	fmt.Println()
	fmt.Println("Leave Mode:", theater.LeaveMode())
}`,
  hints: [
    'The facade hides complexity by coordinating multiple subsystems with simple methods.',
    'Each subsystem is independent; the facade orchestrates them together.',
    'MovieMode enables lights and entertainment; NightMode disables both and arms security.',
    'Use strings.Join to combine multiple subsystem responses into a single result.',
  ],
}

export default exercise
