import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'patterns_30_prototype',
  title: 'Prototype Pattern',
  category: 'Patterns',
  subcategory: 'Creational',
  difficulty: 'intermediate',
  order: 30,
  description: `The prototype pattern creates new objects by copying an existing object (the prototype) rather than creating from scratch. It avoids expensive creation operations.

\`\`\`go
type Cloneable interface {
    Clone() Cloneable
}

type ConcretePrototype struct {
    value string
}

func (cp *ConcretePrototype) Clone() Cloneable {
    return &ConcretePrototype{value: cp.value}
}
\`\`\`

Your task: implement a document cloning system:

1. Define a \`Document\` interface with:
   - \`Clone() Document\` - creates a copy
   - \`SetTitle(title string)\` - sets the document title
   - \`GetTitle() string\` - gets the title
   - \`SetContent(content string)\` - sets the content
   - \`GetContent() string\` - gets the content
2. Implement \`TextDocument\` struct with title and content fields
3. Implement \`Spreadsheet\` struct with title and content fields (content is "|"-separated)
4. Both must implement Document interface
5. Clone() should create a deep copy with the same values`,
  code: `package main

import "fmt"

// TODO: Define Document interface with Clone(), SetTitle(), GetTitle(), SetContent(), GetContent()

// TODO: Implement TextDocument struct with title and content fields

// TODO: Implement TextDocument.Clone() - returns new TextDocument with same values

// TODO: Implement TextDocument.SetTitle(), GetTitle(), SetContent(), GetContent()

// TODO: Implement Spreadsheet struct with title and content fields

// TODO: Implement Spreadsheet.Clone() - returns new Spreadsheet with same values

// TODO: Implement Spreadsheet.SetTitle(), GetTitle(), SetContent(), GetContent()

func main() {
	originalDoc := &TextDocument{
		title:   "Report",
		content: "Q4 Sales Report",
	}

	clonedDoc := originalDoc.Clone().(*TextDocument)
	clonedDoc.SetTitle("Q4 Sales Report - Copy")

	fmt.Println("Original:", originalDoc.GetTitle())
	fmt.Println("Cloned:", clonedDoc.GetTitle())

	originalSheet := &Spreadsheet{
		title:   "Budget",
		content: "Jan|Feb|Mar",
	}

	clonedSheet := originalSheet.Clone().(*Spreadsheet)
	clonedSheet.SetContent("Apr|May|Jun")

	fmt.Println("Original Sheet:", originalSheet.GetContent())
	fmt.Println("Cloned Sheet:", clonedSheet.GetContent())
}`,
  testCode: `package main

import "testing"

func TestTextDocumentClone(t *testing.T) {
	original := &TextDocument{title: "Doc1", content: "Content1"}
	cloned := original.Clone().(*TextDocument)

	if cloned.GetTitle() != "Doc1" {
		t.Errorf("Expected 'Doc1', got %q", cloned.GetTitle())
	}
	if cloned.GetContent() != "Content1" {
		t.Errorf("Expected 'Content1', got %q", cloned.GetContent())
	}
}

func TestTextDocumentCloneIsIndependent(t *testing.T) {
	original := &TextDocument{title: "Original", content: "OriginalContent"}
	cloned := original.Clone().(*TextDocument)

	cloned.SetTitle("Modified")
	cloned.SetContent("ModifiedContent")

	if original.GetTitle() != "Original" {
		t.Errorf("Original should not change, got %q", original.GetTitle())
	}
	if original.GetContent() != "OriginalContent" {
		t.Errorf("Original content should not change, got %q", original.GetContent())
	}
}

func TestSpreadsheetClone(t *testing.T) {
	original := &Spreadsheet{title: "Sheet1", content: "A|B|C"}
	cloned := original.Clone().(*Spreadsheet)

	if cloned.GetTitle() != "Sheet1" {
		t.Errorf("Expected 'Sheet1', got %q", cloned.GetTitle())
	}
	if cloned.GetContent() != "A|B|C" {
		t.Errorf("Expected 'A|B|C', got %q", cloned.GetContent())
	}
}

func TestSpreadsheetCloneIsIndependent(t *testing.T) {
	original := &Spreadsheet{title: "Original", content: "1|2|3"}
	cloned := original.Clone().(*Spreadsheet)

	cloned.SetTitle("Modified")
	cloned.SetContent("4|5|6")

	if original.GetTitle() != "Original" {
		t.Errorf("Original should not change, got %q", original.GetTitle())
	}
	if original.GetContent() != "1|2|3" {
		t.Errorf("Original content should not change, got %q", original.GetContent())
	}
}

func TestDocumentInterface(t *testing.T) {
	var doc Document
	doc = &TextDocument{title: "Test", content: "TestContent"}

	if doc.GetTitle() != "Test" {
		t.Errorf("Expected 'Test', got %q", doc.GetTitle())
	}

	doc.SetTitle("Updated")
	if doc.GetTitle() != "Updated" {
		t.Errorf("Expected 'Updated', got %q", doc.GetTitle())
	}

	cloned := doc.Clone()
	if cloned.GetTitle() != "Updated" {
		t.Errorf("Cloned should have updated title, got %q", cloned.GetTitle())
	}
}`,
  solution: `package main

import "fmt"

type Document interface {
	Clone() Document
	SetTitle(title string)
	GetTitle() string
	SetContent(content string)
	GetContent() string
}

type TextDocument struct {
	title   string
	content string
}

func (td *TextDocument) Clone() Document {
	return &TextDocument{
		title:   td.title,
		content: td.content,
	}
}

func (td *TextDocument) SetTitle(title string) {
	td.title = title
}

func (td *TextDocument) GetTitle() string {
	return td.title
}

func (td *TextDocument) SetContent(content string) {
	td.content = content
}

func (td *TextDocument) GetContent() string {
	return td.content
}

type Spreadsheet struct {
	title   string
	content string
}

func (s *Spreadsheet) Clone() Document {
	return &Spreadsheet{
		title:   s.title,
		content: s.content,
	}
}

func (s *Spreadsheet) SetTitle(title string) {
	s.title = title
}

func (s *Spreadsheet) GetTitle() string {
	return s.title
}

func (s *Spreadsheet) SetContent(content string) {
	s.content = content
}

func (s *Spreadsheet) GetContent() string {
	return s.content
}

func main() {
	originalDoc := &TextDocument{
		title:   "Report",
		content: "Q4 Sales Report",
	}

	clonedDoc := originalDoc.Clone().(*TextDocument)
	clonedDoc.SetTitle("Q4 Sales Report - Copy")

	fmt.Println("Original:", originalDoc.GetTitle())
	fmt.Println("Cloned:", clonedDoc.GetTitle())

	originalSheet := &Spreadsheet{
		title:   "Budget",
		content: "Jan|Feb|Mar",
	}

	clonedSheet := originalSheet.Clone().(*Spreadsheet)
	clonedSheet.SetContent("Apr|May|Jun")

	fmt.Println("Original Sheet:", originalSheet.GetContent())
	fmt.Println("Cloned Sheet:", clonedSheet.GetContent())
}`,
  hints: [
    'Clone() should create a new instance with the same values as the original.',
    'The cloned object must be independent—modifying it should not affect the original.',
    'Both TextDocument and Spreadsheet implement the Document interface.',
    'Type assertion (cloned.(*TextDocument)) is needed when you need the concrete type after cloning.',
  ],
}

export default exercise
