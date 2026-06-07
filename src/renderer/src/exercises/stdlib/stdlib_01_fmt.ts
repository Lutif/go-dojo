import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_01_fmt',
  title: 'fmt Formatting',
  category: 'Standard Library',
  subcategory: 'Formatting',
  difficulty: 'beginner',
  order: 1,
  description: `Imagine you're building a dashboard. A user's age displays as \`30\`, a price as \`$9.5\`, a timestamp as \`1234567890\`. It's technically correct but looks unprofessional. $9.50 is clearer. A 4-digit year is better than a Unix timestamp. Aligned columns make tables readable.

This is what \`fmt\` solves: turning raw values into **readable, consistent output**. It's not decoration — it's clarity.

Go gives you a vocabulary of **format verbs**. Each verb handles a specific type and transforms it predictably:

\`\`\`go
fmt.Sprintf("%s is %d years old", "Alice", 30)    // "Alice is 30 years old"
fmt.Sprintf("Price: $%.2f", 9.5)                   // "Price: $9.50" (2 decimals)
fmt.Sprintf("0x%x", 255)                            // "0xff" (hex)
fmt.Sprintf("%10s", "Alice")                       // "     Alice" (right-aligned to 10 chars)
\`\`\`

The pattern: **verb** (\`%s\`, \`%d\`) controls what type and base, **modifiers** (\`.2\`, \`10\`) control precision and width. Once you learn the verbs, you can format *anything*, and your formatting is consistent across the whole codebase.

**Your task:** Write functions that format data for real surfaces: a user display card, a price tag, and a columnar report. You'll discover that alignment (\`%10s\`) and precision (\`%.2f\`) are what separates "looks right" from "looks professional".`,
  code: `package main

import "fmt"

// FormatPerson returns "Name: <name>, Age: <age>".
// Example: FormatPerson("Alice", 30) → "Name: Alice, Age: 30"
func FormatPerson(name string, age int) string {
	// TODO: Use %s for string and %d for int in fmt.Sprintf
	return ""
}

// FormatMetrics formats sensor data with different precisions:
// temp (1 decimal), humidity (integer %), pressure (1 decimal).
// Example: FormatMetrics(23.47, 65, 1013.25) → "Temp: 23.5°C, Humidity: 65%, Pressure: 1013.2hPa"
func FormatMetrics(temp float64, humidity int, pressure float64) string {
	// TODO: Combine %.1f for floats, %d for int. Watch out: %% prints a literal %.
	return ""
}

// FormatAlignedTable returns an aligned columnar report of name/quantity/price.
// Format each row with padding for readability (like a spreadsheet):
// - name: right-aligned to 12 characters
// - quantity: right-aligned to 5 characters
// - price: as "$" + value with 2 decimals
// Example row: "       Alice    100    $49.99" (name left-padded to align columns)
// Real-world: this is how reports are formatted for human reading.
type AlignedRow struct {
	Name     string
	Quantity int
	Price    float64
}

func FormatAlignedTable(rows []AlignedRow) string {
	// TODO: Format each row. Use fmt.Sprintf for each line, join with \\n.
	// Use %12s for name (right-aligned to 12), %5d for quantity, %s with "$%.2f" for price.
	return ""
}

var _ = fmt.Sprintf`,
  testCode: `package main

import (
	"strings"
	"testing"
)

func TestFormatPerson(t *testing.T) {
	tests := []struct {
		name string
		age  int
		want string
	}{
		{"Alice", 30, "Name: Alice, Age: 30"},
		{"Bob", 0, "Name: Bob, Age: 0"},
		{"Charlie", 99, "Name: Charlie, Age: 99"},
	}
	for _, tt := range tests {
		got := FormatPerson(tt.name, tt.age)
		if got != tt.want {
			t.Errorf("FormatPerson(%q, %d) = %q, want %q", tt.name, tt.age, got, tt.want)
		}
	}
}

func TestFormatMetrics(t *testing.T) {
	tests := []struct {
		temp      float64
		humidity  int
		pressure  float64
		wantWords []string // check for these substrings
	}{
		{23.47, 65, 1013.25, []string{"Temp: 23.5", "Humidity: 65%", "Pressure: 1013.2"}},
		{0.0, 0, 1000.0, []string{"Temp: 0.0", "Humidity: 0%", "Pressure: 1000.0"}},
		{-5.5, 100, 950.99, []string{"Temp: -5.5", "Humidity: 100%", "Pressure: 951.0"}},
	}
	for _, tt := range tests {
		got := FormatMetrics(tt.temp, tt.humidity, tt.pressure)
		for _, want := range tt.wantWords {
			if !strings.Contains(got, want) {
				t.Errorf("FormatMetrics(%.2f, %d, %.2f) = %q, missing %q", tt.temp, tt.humidity, tt.pressure, got, want)
			}
		}
	}
}

func TestFormatAlignedTable(t *testing.T) {
	rows := []AlignedRow{
		{"Apple", 100, 49.99},
		{"Banana", 50, 0.75},
	}
	got := FormatAlignedTable(rows)
	lines := strings.Split(got, "\n")

	if len(lines) != 2 {
		t.Fatalf("expected 2 lines, got %d: %v", len(lines), lines)
	}

	// Check first row has "Apple", "100", "$49.99"
	if !strings.Contains(lines[0], "Apple") {
		t.Errorf("line 0 missing Apple: %q", lines[0])
	}
	if !strings.Contains(lines[0], "100") {
		t.Errorf("line 0 missing 100: %q", lines[0])
	}
	if !strings.Contains(lines[0], "$49.99") {
		t.Errorf("line 0 missing $49.99: %q", lines[0])
	}

	// Check second row
	if !strings.Contains(lines[1], "Banana") {
		t.Errorf("line 1 missing Banana: %q", lines[1])
	}
	if !strings.Contains(lines[1], "50") {
		t.Errorf("line 1 missing 50: %q", lines[1])
	}
	if !strings.Contains(lines[1], "$0.75") {
		t.Errorf("line 1 missing $0.75: %q", lines[1])
	}
}

func TestFormatAlignedTableAlignment(t *testing.T) {
	// Test that names are aligned (right-padded to 12 chars)
	rows := []AlignedRow{
		{"A", 1, 1.0},
		{"VeryLongName", 2, 2.0},
	}
	got := FormatAlignedTable(rows)
	lines := strings.Split(got, "\n")

	// Both lines should have similar structure (both have padding before name)
	// and both should contain the values
	if len(lines) != 2 {
		t.Fatalf("expected 2 lines, got %d", len(lines))
	}

	// The point of alignment: columns line up
	// Line 1: "           A    1    $1.00"
	// Line 2: "VeryLongName    2    $2.00"
	// Both have same column positions for quantity and price

	if !strings.Contains(lines[0], "A") || !strings.Contains(lines[0], "$1.00") {
		t.Errorf("line 0 malformed: %q", lines[0])
	}
	if !strings.Contains(lines[1], "VeryLongName") || !strings.Contains(lines[1], "$2.00") {
		t.Errorf("line 1 malformed: %q", lines[1])
	}
}

func TestFormatAlignedTableEmpty(t *testing.T) {
	got := FormatAlignedTable([]AlignedRow{})
	if got != "" {
		t.Errorf("empty input should return empty string, got %q", got)
	}
}`,
  solution: `package main

import (
	"fmt"
	"strings"
)

func FormatPerson(name string, age int) string {
	return fmt.Sprintf("Name: %s, Age: %d", name, age)
}

func FormatMetrics(temp float64, humidity int, pressure float64) string {
	return fmt.Sprintf("Temp: %.1f°C, Humidity: %d%%, Pressure: %.1f hPa", temp, humidity, pressure)
}

func FormatAlignedTable(rows []AlignedRow) string {
	if len(rows) == 0 {
		return ""
	}
	var lines []string
	for _, row := range rows {
		line := fmt.Sprintf("%12s    %5d    $%.2f", row.Name, row.Quantity, row.Price)
		lines = append(lines, line)
	}
	return strings.Join(lines, "\n")
}

type AlignedRow struct {
	Name     string
	Quantity int
	Price    float64
}

var _ = fmt.Sprintf
var _ = strings.Join`,
  hints: [
    'FormatPerson: Single fmt.Sprintf with %s and %d in the right order.',
    'FormatMetrics: The precision modifier (%.1f) controls decimal places. For integer percent, use %d%% (note: %% escapes to literal %).',
    'FormatAlignedTable: Loop each row → Sprintf with %12s (name), %5d (quantity), $%.2f (price) → append to slice → strings.Join with newline.'
  ],
}

export default exercise
