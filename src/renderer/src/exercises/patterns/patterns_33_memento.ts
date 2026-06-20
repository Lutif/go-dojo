import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'patterns_33_memento',
  title: 'Memento Pattern',
  category: 'Patterns',
  subcategory: 'Behavioral',
  difficulty: 'intermediate',
  order: 33,
  description: `The memento pattern captures and externalizes an object's internal state without violating encapsulation, and stores it so that the object can be restored to this state later.

\`\`\`go
type Memento struct {
    state string
}

type Originator struct {
    state string
}

func (o *Originator) CreateMemento() *Memento {
    return &Memento{state: o.state}
}

func (o *Originator) RestoreMemento(m *Memento) {
    o.state = m.state
}
\`\`\`

Your task: implement a text editor with undo/redo functionality:

1. Define a \`Memento\` struct that holds the saved state (content string)
2. Implement an \`Editor\` struct with:
   - content field (string)
   - SaveMemento() - returns a Memento with current content
   - RestoreMemento(m *Memento) - restores content from memento
   - SetContent(content string) - sets the current content
   - GetContent() string - returns current content
3. Implement a \`History\` struct that manages undo/redo:
   - past []Memento - stack of past states
   - future []Memento - stack of redo states
   - Push(m Memento) - adds to past
   - Undo() Memento - pops from past, pushes current to future
   - Redo() Memento - pops from future, pushes to past
   - CanUndo() bool, CanRedo() bool - check if stacks have items`,
  code: `package main

import "fmt"

// TODO: Define Memento struct with content field

// TODO: Implement Editor struct with content field
// and methods: SaveMemento(), RestoreMemento(), SetContent(), GetContent()

// TODO: Implement History struct with past, future []Memento fields
// and methods: Push(), Undo(), Redo(), CanUndo(), CanRedo()

func main() {
	editor := &Editor{}
	history := &History{}

	editor.SetContent("Hello")
	fmt.Println("Content:", editor.GetContent())

	history.Push(editor.SaveMemento())

	editor.SetContent("Hello World")
	fmt.Println("Content:", editor.GetContent())

	history.Push(editor.SaveMemento())

	if history.CanUndo() {
		editor.RestoreMemento(history.Undo())
		fmt.Println("After undo:", editor.GetContent())
	}

	if history.CanRedo() {
		editor.RestoreMemento(history.Redo())
		fmt.Println("After redo:", editor.GetContent())
	}
}`,
  testCode: `package main

import "testing"

func TestMementoSaveRestore(t *testing.T) {
	editor := &Editor{}
	editor.SetContent("Test")

	memento := editor.SaveMemento()
	editor.SetContent("Modified")

	editor.RestoreMemento(memento)

	if editor.GetContent() != "Test" {
		t.Errorf("Expected 'Test', got %q", editor.GetContent())
	}
}

func TestHistoryUndo(t *testing.T) {
	editor := &Editor{}
	history := &History{}

	editor.SetContent("State1")
	history.Push(editor.SaveMemento())

	editor.SetContent("State2")

	if !history.CanUndo() {
		t.Errorf("Expected CanUndo to be true")
	}

	editor.RestoreMemento(history.Undo())

	if editor.GetContent() != "State1" {
		t.Errorf("Expected 'State1', got %q", editor.GetContent())
	}
}

func TestHistoryRedo(t *testing.T) {
	editor := &Editor{}
	history := &History{}

	editor.SetContent("State1")
	history.Push(editor.SaveMemento())

	editor.SetContent("State2")
	history.Push(editor.SaveMemento())

	editor.RestoreMemento(history.Undo())

	if !history.CanRedo() {
		t.Errorf("Expected CanRedo to be true")
	}

	editor.RestoreMemento(history.Redo())

	if editor.GetContent() != "State2" {
		t.Errorf("Expected 'State2', got %q", editor.GetContent())
	}
}

func TestHistoryMultipleUndoRedo(t *testing.T) {
	editor := &Editor{}
	history := &History{}

	states := []string{"State1", "State2", "State3"}
	for _, state := range states {
		editor.SetContent(state)
		history.Push(editor.SaveMemento())
	}

	editor.RestoreMemento(history.Undo())
	if editor.GetContent() != "State3" {
		t.Errorf("First undo: expected 'State3', got %q", editor.GetContent())
	}

	editor.RestoreMemento(history.Undo())
	if editor.GetContent() != "State2" {
		t.Errorf("Second undo: expected 'State2', got %q", editor.GetContent())
	}

	editor.RestoreMemento(history.Redo())
	if editor.GetContent() != "State3" {
		t.Errorf("Redo: expected 'State3', got %q", editor.GetContent())
	}
}

func TestCanUndoCanRedo(t *testing.T) {
	editor := &Editor{}
	history := &History{}

	if history.CanUndo() {
		t.Errorf("Expected CanUndo to be false initially")
	}

	editor.SetContent("Test")
	history.Push(editor.SaveMemento())

	if !history.CanUndo() {
		t.Errorf("Expected CanUndo to be true after push")
	}

	editor.RestoreMemento(history.Undo())

	if !history.CanRedo() {
		t.Errorf("Expected CanRedo to be true after undo")
	}
}`,
  solution: `package main

import "fmt"

type Memento struct {
	content string
}

type Editor struct {
	content string
}

func (e *Editor) SaveMemento() Memento {
	return Memento{content: e.content}
}

func (e *Editor) RestoreMemento(m Memento) {
	e.content = m.content
}

func (e *Editor) SetContent(content string) {
	e.content = content
}

func (e *Editor) GetContent() string {
	return e.content
}

type History struct {
	past   []Memento
	future []Memento
}

func (h *History) Push(m Memento) {
	h.past = append(h.past, m)
	h.future = []Memento{}
}

func (h *History) Undo() Memento {
	if len(h.past) == 0 {
		return Memento{}
	}
	memento := h.past[len(h.past)-1]
	h.past = h.past[:len(h.past)-1]
	h.future = append(h.future, memento)
	return memento
}

func (h *History) Redo() Memento {
	if len(h.future) == 0 {
		return Memento{}
	}
	memento := h.future[0]
	h.future = h.future[1:]
	h.past = append(h.past, memento)
	return memento
}

func (h *History) CanUndo() bool {
	return len(h.past) > 0
}

func (h *History) CanRedo() bool {
	return len(h.future) > 0
}

func main() {
	editor := &Editor{}
	history := &History{}

	editor.SetContent("Hello")
	fmt.Println("Content:", editor.GetContent())

	history.Push(editor.SaveMemento())

	editor.SetContent("Hello World")
	fmt.Println("Content:", editor.GetContent())

	history.Push(editor.SaveMemento())

	if history.CanUndo() {
		editor.RestoreMemento(history.Undo())
		fmt.Println("After undo:", editor.GetContent())
	}

	if history.CanRedo() {
		editor.RestoreMemento(history.Redo())
		fmt.Println("After redo:", editor.GetContent())
	}
}`,
  hints: [
    'Memento stores a snapshot of state; Editor has current state.',
    'SaveMemento() captures current state; RestoreMemento() applies a saved state.',
    'History maintains two stacks: past (for undo) and future (for redo).',
    'Undo pops from past and pushes current to future; Redo reverses this.',
    'When you Push a new state, clear the future stack (redo history is lost).',
  ],
}

export default exercise
