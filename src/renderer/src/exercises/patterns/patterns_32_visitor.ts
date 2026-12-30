import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'patterns_32_visitor',
  title: 'Visitor Pattern',
  category: 'Patterns',
  subcategory: 'Behavioral',
  difficulty: 'intermediate',
  order: 32,
  description: `The visitor pattern represents an operation to be performed on the elements of an object structure. It lets you define new operations without changing the classes of the elements on which it operates.

\`\`\`go
type Visitor interface {
    VisitConcreteElementA(e *ConcreteElementA)
    VisitConcreteElementB(e *ConcreteElementB)
}

type Element interface {
    Accept(v Visitor)
}

type ConcreteElementA struct {
    value int
}

func (c *ConcreteElementA) Accept(v Visitor) {
    v.VisitConcreteElementA(c)
}
\`\`\`

Your task: implement a document export system using visitor:

1. Define an \\\`Element\\\` interface with \\\`Accept(visitor Visitor)\\\` method
2. Define a \\\`Visitor\\\` interface with:
   - \\\`VisitParagraph(p *Paragraph) string\\\`
   - \\\`VisitHeading(h *Heading) string\\\`
3. Implement two elements:
   - \\\`Paragraph\\\` struct with text field
   - \\\`Heading\\\` struct with text and level (int) fields
4. Both must implement Element.Accept() to call appropriate Visitor method
5. Implement two visitors:
   - \\\`HTMLVisitor\\\` - returns HTML formatted strings (\\\`<p>text</p>\\\` or \\\`<h{level}>text</h{level}>\\\`)
   - \\\`PlainVisitor\\\` - returns plain text (just "text" for paragraph, "# text" for h1, "## text" for h2, etc.)
6. Each visitor accumulates all visited element results`,
  code: `package main

import (
	"fmt"
	"strings"
)

// TODO: Define Element interface with Accept(Visitor) method

// TODO: Define Visitor interface with VisitParagraph() and VisitHeading() methods

// TODO: Implement Paragraph struct with text field

// TODO: Implement Paragraph.Accept() - calls visitor.VisitParagraph(p)

// TODO: Implement Heading struct with text and level fields

// TODO: Implement Heading.Accept() - calls visitor.VisitHeading(h)

// TODO: Implement HTMLVisitor struct with results []string field
// VisitParagraph appends "<p>text</p>" to results
// VisitHeading appends "<h{level}>text</h{level}>" to results
// Add GetResult() method that returns strings.Join(results, "")

// TODO: Implement PlainVisitor struct with results []string field
// VisitParagraph appends "text" to results
// VisitHeading appends "# ... # text" to results (# repeated level times)
// Add GetResult() method that returns strings.Join(results, "\\n")

func main() {
	elements := []Element{
		&Heading{text: "Welcome", level: 1},
		&Paragraph{text: "This is an introduction."},
		&Heading{text: "Details", level: 2},
		&Paragraph{text: "Some details here."},
	}

	htmlVisitor := &HTMLVisitor{}
	for _, elem := range elements {
		elem.Accept(htmlVisitor)
	}
	fmt.Println("HTML:")
	fmt.Println(htmlVisitor.GetResult())
	fmt.Println()

	plainVisitor := &PlainVisitor{}
	for _, elem := range elements {
		elem.Accept(plainVisitor)
	}
	fmt.Println("Plain:")
	fmt.Println(plainVisitor.GetResult())
}`,
  testCode: `package main

import (
	"strings"
	"testing"
)

func TestHTMLVisitorParagraph(t *testing.T) {
	visitor := &HTMLVisitor{}
	p := &Paragraph{text: "Hello"}
	p.Accept(visitor)

	result := visitor.GetResult()
	if !strings.Contains(result, "<p>Hello</p>") {
		t.Errorf("Expected '<p>Hello</p>', got %q", result)
	}
}

func TestHTMLVisitorHeading(t *testing.T) {
	visitor := &HTMLVisitor{}
	h := &Heading{text: "Title", level: 1}
	h.Accept(visitor)

	result := visitor.GetResult()
	if !strings.Contains(result, "<h1>Title</h1>") {
		t.Errorf("Expected '<h1>Title</h1>', got %q", result)
	}
}

func TestHTMLVisitorMultipleElements(t *testing.T) {
	visitor := &HTMLVisitor{}
	h := &Heading{text: "Title", level: 1}
	p := &Paragraph{text: "Text"}

	h.Accept(visitor)
	p.Accept(visitor)

	result := visitor.GetResult()
	if !strings.Contains(result, "<h1>Title</h1>") {
		t.Errorf("Missing h1 in %q", result)
	}
	if !strings.Contains(result, "<p>Text</p>") {
		t.Errorf("Missing p in %q", result)
	}
}

func TestPlainVisitorParagraph(t *testing.T) {
	visitor := &PlainVisitor{}
	p := &Paragraph{text: "Hello"}
	p.Accept(visitor)

	result := visitor.GetResult()
	if !strings.Contains(result, "Hello") {
		t.Errorf("Expected 'Hello', got %q", result)
	}
}

func TestPlainVisitorHeading(t *testing.T) {
	visitor := &PlainVisitor{}
	h := &Heading{text: "Title", level: 2}
	h.Accept(visitor)

	result := visitor.GetResult()
	if !strings.Contains(result, "##") {
		t.Errorf("Expected '##', got %q", result)
	}
	if !strings.Contains(result, "Title") {
		t.Errorf("Expected 'Title', got %q", result)
	}
}

func TestVisitorPattern(t *testing.T) {
	elements := []Element{
		&Heading{text: "Header", level: 1},
		&Paragraph{text: "Body"},
	}

	htmlVisitor := &HTMLVisitor{}
	for _, elem := range elements {
		elem.Accept(htmlVisitor)
	}

	if len(htmlVisitor.results) != 2 {
		t.Errorf("Expected 2 results, got %d", len(htmlVisitor.results))
	}
}`,
  solution: `package main

import (
	"fmt"
	"strings"
)

type Element interface {
	Accept(visitor Visitor)
}

type Visitor interface {
	VisitParagraph(p *Paragraph) string
	VisitHeading(h *Heading) string
}

type Paragraph struct {
	text string
}

func (p *Paragraph) Accept(visitor Visitor) {
	visitor.VisitParagraph(p)
}

type Heading struct {
	text  string
	level int
}

func (h *Heading) Accept(visitor Visitor) {
	visitor.VisitHeading(h)
}

type HTMLVisitor struct {
	results []string
}

func (v *HTMLVisitor) VisitParagraph(p *Paragraph) string {
	html := "<p>" + p.text + "</p>"
	v.results = append(v.results, html)
	return html
}

func (v *HTMLVisitor) VisitHeading(h *Heading) string {
	openTag := "<h" + fmt.Sprintf("%d", h.level) + ">"
	closeTag := "</h" + fmt.Sprintf("%d", h.level) + ">"
	html := openTag + h.text + closeTag
	v.results = append(v.results, html)
	return html
}

func (v *HTMLVisitor) GetResult() string {
	return strings.Join(v.results, "")
}

type PlainVisitor struct {
	results []string
}

func (v *PlainVisitor) VisitParagraph(p *Paragraph) string {
	v.results = append(v.results, p.text)
	return p.text
}

func (v *PlainVisitor) VisitHeading(h *Heading) string {
	hashes := strings.Repeat("#", h.level)
	text := hashes + " " + h.text
	v.results = append(v.results, text)
	return text
}

func (v *PlainVisitor) GetResult() string {
	return strings.Join(v.results, "\n")
}

func main() {
	elements := []Element{
		&Heading{text: "Welcome", level: 1},
		&Paragraph{text: "This is an introduction."},
		&Heading{text: "Details", level: 2},
		&Paragraph{text: "Some details here."},
	}

	htmlVisitor := &HTMLVisitor{}
	for _, elem := range elements {
		elem.Accept(htmlVisitor)
	}
	fmt.Println("HTML:")
	fmt.Println(htmlVisitor.GetResult())
	fmt.Println()

	plainVisitor := &PlainVisitor{}
	for _, elem := range elements {
		elem.Accept(plainVisitor)
	}
	fmt.Println("Plain:")
	fmt.Println(plainVisitor.GetResult())
}`,
  hints: [
    'The Visitor interface defines operations (VisitParagraph, VisitHeading) for each element type.',
    'Each Element calls the appropriate Visit method on the visitor (Accept pattern).',
    'Visitors accumulate results in a slice and provide GetResult() to retrieve the final output.',
    'Use fmt.Sprintf() to convert integers to strings for HTML tag numbers.',
    'strings.Repeat() creates repeated strings like "##" or "###" for markdown headings.',
  ],
}

export default exercise
