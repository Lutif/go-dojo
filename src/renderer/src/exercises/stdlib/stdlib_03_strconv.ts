import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_03_strconv',
  title: 'strconv Conversions',
  category: 'Standard Library',
  subcategory: 'Type Conversion',
  difficulty: 'beginner',
  order: 3,
  description: `You're processing user input: "8080", "true", "3.14". Strings from the web, config files, or command-line arguments. But your code needs real numbers and booleans, not strings. That's where \`strconv\` comes in — it bridges the gap between strings and types.

The key challenge: **strings can fail to convert**. "8080" parses fine, but "not-a-number" doesn't. So every conversion returns an error you must handle.

\`strconv\` gives you a converter for each type:
- \`strconv.Atoi(s)\` — string to int (or error)
- \`strconv.Itoa(i)\` — int to string
- \`strconv.ParseInt(s, base, bits)\` — string to int with control (hex, binary, etc.)
- \`strconv.FormatInt(i, base)\` — int to string in any base
- \`strconv.ParseFloat(s, bits)\` — string to float
- \`strconv.ParseBool(s)\` — string to bool

**Your task:** Build a configuration parser that reads mixed-type values ("port=8080", "debug=true", "timeout=3.5"), auto-detects their type, and validates them. You'll learn error handling and type detection through parsing.`,
  code: `package main

import (
	"strconv"
	"strings"
)

// ParsePort parses a port string to int and validates it's in range 1-65535.
// Returns error if parsing fails or port is out of range.
// Example: ParsePort("8080") → 8080, nil
func ParsePort(s string) (int, error) {
	// TODO: Use strconv.Atoi, check if 1 <= port <= 65535
	return 0, nil
}

// ParseMixedConfig parses "key=value" lines where value can be int, float, bool, or string.
// Auto-detects type: tries int first, then float, then bool, else keeps as string.
// Returns map of key → interface{} (could be int, float, bool, or string).
// Example: ParseMixedConfig([]string{"port=8080", "debug=true", "rate=3.5"})
//   → map[string]interface{}{"port": 8080, "debug": true, "rate": 3.5}
func ParseMixedConfig(lines []string) map[string]interface{} {
	// TODO: Split each line by "=", try ParseInt, then ParseFloat, then ParseBool
	return nil
}

// NumberToBase converts an int to a string in the given base (2-36).
// Bases: 2=binary, 8=octal, 10=decimal, 16=hex
// Example: NumberToBase(255, 16) → "ff"
func NumberToBase(n int, base int) string {
	// TODO: Use strconv.FormatInt with int64(n)
	return ""
}

var _ = strconv.Atoi
var _ = strconv.ParseInt`,
  testCode: `package main

import (
	"testing"
)

func TestParsePort(t *testing.T) {
	tests := []struct {
		input string
		want  int
		err   bool
	}{
		{"8080", 8080, false},
		{"1", 1, false},
		{"65535", 65535, false},
		{"0", 0, true},           // too low
		{"65536", 65536, true},   // too high
		{"not-a-number", 0, true}, // invalid
		{"-1", -1, true},          // negative
	}
	for _, tt := range tests {
		got, err := ParsePort(tt.input)
		if (err != nil) != tt.err {
			t.Errorf("ParsePort(%q) error = %v, want err = %v", tt.input, err, tt.err)
		}
		if err == nil && got != tt.want {
			t.Errorf("ParsePort(%q) = %d, want %d", tt.input, got, tt.want)
		}
	}
}

func TestParseMixedConfig(t *testing.T) {
	lines := []string{
		"port=8080",
		"debug=true",
		"timeout=3.5",
		"name=myservice",
	}
	cfg := ParseMixedConfig(lines)

	// Check port is int64
	portVal, ok := cfg["port"].(int64)
	if !ok || portVal != 8080 {
		t.Errorf("port: got %v (type %T), want int64(8080)", cfg["port"], cfg["port"])
	}

	// Check debug is bool
	debugVal, ok := cfg["debug"].(bool)
	if !ok || debugVal != true {
		t.Errorf("debug: got %v (type %T), want bool(true)", cfg["debug"], cfg["debug"])
	}

	// Check timeout is float64
	timeoutVal, ok := cfg["timeout"].(float64)
	if !ok || timeoutVal != 3.5 {
		t.Errorf("timeout: got %v (type %T), want float64(3.5)", cfg["timeout"], cfg["timeout"])
	}

	// Check name is string
	nameVal, ok := cfg["name"].(string)
	if !ok || nameVal != "myservice" {
		t.Errorf("name: got %v (type %T), want string(myservice)", cfg["name"], cfg["name"])
	}
}

func TestNumberToBase(t *testing.T) {
	tests := []struct {
		n    int
		base int
		want string
	}{
		{10, 2, "1010"},       // binary
		{255, 16, "ff"},       // hex
		{100, 10, "100"},      // decimal
		{8, 8, "10"},          // octal
		{0, 10, "0"},          // zero
		{255, 2, "11111111"},  // binary large
	}
	for _, tt := range tests {
		got := NumberToBase(tt.n, tt.base)
		if got != tt.want {
			t.Errorf("NumberToBase(%d, %d) = %q, want %q", tt.n, tt.base, got, tt.want)
		}
	}
}`,
  solution: `package main

import (
	"fmt"
	"strconv"
	"strings"
)

func ParsePort(s string) (int, error) {
	port, err := strconv.Atoi(s)
	if err != nil {
		return 0, err
	}
	if port < 1 || port > 65535 {
		return 0, fmt.Errorf("port out of range: %d", port)
	}
	return port, nil
}

func ParseMixedConfig(lines []string) map[string]interface{} {
	result := make(map[string]interface{})
	for _, line := range lines {
		parts := strings.Split(line, "=")
		if len(parts) != 2 {
			continue
		}
		key := strings.TrimSpace(parts[0])
		val := strings.TrimSpace(parts[1])

		// Try int
		if i, err := strconv.ParseInt(val, 10, 64); err == nil {
			result[key] = i
			continue
		}

		// Try float
		if f, err := strconv.ParseFloat(val, 64); err == nil {
			result[key] = f
			continue
		}

		// Try bool
		if b, err := strconv.ParseBool(val); err == nil {
			result[key] = b
			continue
		}

		// Keep as string
		result[key] = val
	}
	return result
}

func NumberToBase(n int, base int) string {
	return strconv.FormatInt(int64(n), base)
}

var _ = strconv.Atoi
var _ = strconv.ParseInt`,
  hints: [
    'ParsePort: Use strconv.Atoi to parse, then check if port >= 1 && port <= 65535. Return error if out of range.',
    'ParseMixedConfig: Split by "=", try ParseInt first (base 10, 64-bit), then ParseFloat, then ParseBool. If all fail, keep as string.',
    'NumberToBase: strconv.FormatInt(int64(n), base) converts to any base. Base 2 = binary, 16 = hex, 10 = decimal.'
  ],
}

export default exercise
