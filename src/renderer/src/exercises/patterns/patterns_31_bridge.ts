import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'patterns_31_bridge',
  title: 'Bridge Pattern',
  category: 'Patterns',
  subcategory: 'Structural',
  difficulty: 'intermediate',
  order: 31,
  description: `The bridge pattern decouples an abstraction from its implementation so the two can vary independently. It avoids creating too many subclasses by using composition instead of inheritance.

\`\`\`go
type Implementer interface {
    DoOperation() string
}

type Abstraction struct {
    impl Implementer
}

func (a *Abstraction) Operation() string {
    return a.impl.DoOperation()
}
\`\`\`

Your task: implement a shape rendering system with bridge:

1. Create an \`Implementer\` interface (the drawing technology):
   - \`DrawCircle(radius int) string\` - returns draw operation
   - \`DrawRectangle(width, height int) string\` - returns draw operation
2. Implement two renderers:
   - \`RasterRenderer\` - returns descriptions like "Raster: drawing circle with radius X"
   - \`VectorRenderer\` - returns descriptions like "Vector: drawing circle with radius X"
3. Create a \`Shape\` interface with:
   - \`Draw() string\` - delegates to the renderer
4. Implement two shapes:
   - \`Circle\` with radius and renderer fields
   - \`Rectangle\` with width, height, and renderer fields
5. Each shape delegates drawing to its renderer`,
  code: `package main

import "fmt"

// TODO: Define Implementer interface with DrawCircle() and DrawRectangle() methods

// TODO: Implement RasterRenderer struct
// DrawCircle returns "Raster: drawing circle with radius X"
// DrawRectangle returns "Raster: drawing rectangle W x H"

// TODO: Implement VectorRenderer struct
// DrawCircle returns "Vector: drawing circle with radius X"
// DrawRectangle returns "Vector: drawing rectangle W x H"

// TODO: Define Shape interface with Draw() method

// TODO: Implement Circle struct with radius and implementer fields

// TODO: Implement Circle.Draw() - calls implementer.DrawCircle()

// TODO: Implement Rectangle struct with width, height, and implementer fields

// TODO: Implement Rectangle.Draw() - calls implementer.DrawRectangle()

func main() {
	raster := &RasterRenderer{}
	vector := &VectorRenderer{}

	circle := &Circle{radius: 5, implementer: raster}
	fmt.Println(circle.Draw())

	rect := &Rectangle{width: 10, height: 20, implementer: vector}
	fmt.Println(rect.Draw())

	// Same shape, different renderer
	circleVector := &Circle{radius: 5, implementer: vector}
	fmt.Println(circleVector.Draw())
}`,
  testCode: `package main

import (
	"strings"
	"testing"
)

func TestRasterCircle(t *testing.T) {
	raster := &RasterRenderer{}
	circle := &Circle{radius: 5, implementer: raster}

	result := circle.Draw()
	if !strings.Contains(result, "Raster") {
		t.Errorf("Expected 'Raster' in result, got %q", result)
	}
	if !strings.Contains(result, "circle") {
		t.Errorf("Expected 'circle' in result, got %q", result)
	}
	if !strings.Contains(result, "5") {
		t.Errorf("Expected '5' in result, got %q", result)
	}
}

func TestVectorCircle(t *testing.T) {
	vector := &VectorRenderer{}
	circle := &Circle{radius: 10, implementer: vector}

	result := circle.Draw()
	if !strings.Contains(result, "Vector") {
		t.Errorf("Expected 'Vector' in result, got %q", result)
	}
	if !strings.Contains(result, "circle") {
		t.Errorf("Expected 'circle' in result, got %q", result)
	}
	if !strings.Contains(result, "10") {
		t.Errorf("Expected '10' in result, got %q", result)
	}
}

func TestRasterRectangle(t *testing.T) {
	raster := &RasterRenderer{}
	rect := &Rectangle{width: 20, height: 30, implementer: raster}

	result := rect.Draw()
	if !strings.Contains(result, "Raster") {
		t.Errorf("Expected 'Raster' in result, got %q", result)
	}
	if !strings.Contains(result, "rectangle") {
		t.Errorf("Expected 'rectangle' in result, got %q", result)
	}
	if !strings.Contains(result, "20") {
		t.Errorf("Expected '20' in result, got %q", result)
	}
	if !strings.Contains(result, "30") {
		t.Errorf("Expected '30' in result, got %q", result)
	}
}

func TestVectorRectangle(t *testing.T) {
	vector := &VectorRenderer{}
	rect := &Rectangle{width: 15, height: 25, implementer: vector}

	result := rect.Draw()
	if !strings.Contains(result, "Vector") {
		t.Errorf("Expected 'Vector' in result, got %q", result)
	}
	if !strings.Contains(result, "rectangle") {
		t.Errorf("Expected 'rectangle' in result, got %q", result)
	}
}

func TestShapeInterface(t *testing.T) {
	var shape Shape
	raster := &RasterRenderer{}
	shape = &Circle{radius: 5, implementer: raster}

	result := shape.Draw()
	if result == "" {
		t.Errorf("Expected non-empty draw result")
	}
}`,
  solution: `package main

import (
	"fmt"
	"strconv"
)

type Implementer interface {
	DrawCircle(radius int) string
	DrawRectangle(width, height int) string
}

type RasterRenderer struct{}

func (r *RasterRenderer) DrawCircle(radius int) string {
	return "Raster: drawing circle with radius " + strconv.Itoa(radius)
}

func (r *RasterRenderer) DrawRectangle(width, height int) string {
	return "Raster: drawing rectangle " + strconv.Itoa(width) + " x " + strconv.Itoa(height)
}

type VectorRenderer struct{}

func (v *VectorRenderer) DrawCircle(radius int) string {
	return "Vector: drawing circle with radius " + strconv.Itoa(radius)
}

func (v *VectorRenderer) DrawRectangle(width, height int) string {
	return "Vector: drawing rectangle " + strconv.Itoa(width) + " x " + strconv.Itoa(height)
}

type Shape interface {
	Draw() string
}

type Circle struct {
	radius      int
	implementer Implementer
}

func (c *Circle) Draw() string {
	return c.implementer.DrawCircle(c.radius)
}

type Rectangle struct {
	width       int
	height      int
	implementer Implementer
}

func (r *Rectangle) Draw() string {
	return r.implementer.DrawRectangle(r.width, r.height)
}

func main() {
	raster := &RasterRenderer{}
	vector := &VectorRenderer{}

	circle := &Circle{radius: 5, implementer: raster}
	fmt.Println(circle.Draw())

	rect := &Rectangle{width: 10, height: 20, implementer: vector}
	fmt.Println(rect.Draw())

	// Same shape, different renderer
	circleVector := &Circle{radius: 5, implementer: vector}
	fmt.Println(circleVector.Draw())
}`,
  hints: [
    'The bridge separates Shape (abstraction) from Renderer (implementation).',
    'Shapes delegate drawing operations to their renderer via the Implementer interface.',
    'The same shape can use different renderers by changing the implementer field.',
    'Use strconv.Itoa() to convert integers to strings for concatenation.',
  ],
}

export default exercise
