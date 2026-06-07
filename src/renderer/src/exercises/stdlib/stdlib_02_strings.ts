import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_02_strings',
  title: 'strings Package',
  category: 'Standard Library',
  subcategory: 'Text Processing',
  difficulty: 'beginner',
  order: 2,
  description: `You're building a log processor. Raw logs come in messy: \`"  ERROR | user@example.com  |  Session timeout  "\`. You need to parse, normalize, and extract structured data. That's where \`strings\` shines — split, trim, replace, check patterns.

The \`strings\` package is your text toolkit:
- \`strings.Fields(s)\` — split on any whitespace (smarter than split)
- \`strings.TrimSpace(s)\`, \`strings.TrimPrefix(s, pre)\` — clean edges
- \`strings.Split(s, sep)\`, \`strings.Join(parts, sep)\` — split/join with exact delimiter
- \`strings.ReplaceAll(s, old, new)\` — global replace
- \`strings.Contains(s, substr)\`, \`strings.HasPrefix(s, pre)\` — check patterns
- \`strings.ToLower(s)\`, \`strings.ToUpper(s)\` — case conversion

**Your task:** Build a log parser that cleans messy input, extracts fields, and formats output. You'll discover that \`strings.Fields\`, splitting, and trimming are the foundation of any text processing pipeline.`,
  code: `package main

import "strings"

// CleanLogLine normalizes a raw log line by trimming spaces and converting to lowercase.
// Useful for normalizing input before parsing.
// Example: CleanLogLine("  ERROR | Session timeout  ") → "error | session timeout"
func CleanLogLine(line string) string {
	// TODO: Trim spaces, convert to lowercase
	return ""
}

// ParseLogFields splits a log line by "|" delimiter and returns trimmed fields.
// Each field is trimmed of surrounding spaces.
// Example: ParseLogFields("ERROR | user@example.com | Session timeout")
//   → []string{"ERROR", "user@example.com", "Session timeout"}
func ParseLogFields(line string) []string {
	// TODO: Split by "|", trim each field, return slice
	return nil
}

// FilterAndFormat takes raw log lines, extracts the message field, and removes sensitive words.
// Raw logs: ["ERROR | secret_key_123 | Login failed"]
// Filtered: ["Login failed"] (sensitive words removed, normalized)
func FilterAndFormat(lines []string, sensitiveWords []string) []string {
	// TODO: Parse each line, extract last field (message), remove sensitive words, trim/normalize
	return nil
}

var _ = strings.Fields
var _ = strings.Split`,
  testCode: `package main

import (
	"strings"
	"testing"
)

func TestCleanLogLine(t *testing.T) {
	tests := []struct{ input, want string }{
		{"  ERROR | Session timeout  ", "error | session timeout"},
		{"INFO", "info"},
		{" \t  Multiple   Spaces  \t ", "multiple   spaces"},
		{"", ""},
	}
	for _, tt := range tests {
		got := CleanLogLine(tt.input)
		if got != tt.want {
			t.Errorf("CleanLogLine(%q) = %q, want %q", tt.input, got, tt.want)
		}
	}
}

func TestParseLogFields(t *testing.T) {
	tests := []struct {
		input string
		want  []string
	}{
		{"ERROR | user@example.com | Session timeout", []string{"ERROR", "user@example.com", "Session timeout"}},
		{"INFO|alice|Login successful", []string{"INFO", "alice", "Login successful"}},
		{"SINGLE", []string{"SINGLE"}},
		{"  LEADING | SPACES  ", []string{"LEADING", "SPACES"}},
	}
	for _, tt := range tests {
		got := ParseLogFields(tt.input)
		if len(got) != len(tt.want) {
			t.Errorf("ParseLogFields(%q) = %v (len %d), want %v (len %d)", tt.input, got, len(got), tt.want, len(tt.want))
		}
		for i := range tt.want {
			if i < len(got) && got[i] != tt.want[i] {
				t.Errorf("ParseLogFields(%q)[%d] = %q, want %q", tt.input, i, got[i], tt.want[i])
			}
		}
	}
}

func TestFilterAndFormat(t *testing.T) {
	lines := []string{
		"ERROR | secret_key_xyz | Login failed",
		"INFO | token_abc | Session started",
		"WARN | password_123 | Timeout",
	}
	sensitiveWords := []string{"secret_key_xyz", "token_abc", "password_123"}

	got := FilterAndFormat(lines, sensitiveWords)

	// Should have 3 messages (one per line)
	if len(got) != 3 {
		t.Errorf("FilterAndFormat returned %d messages, want 3", len(got))
	}

	// First should be "login failed" (normalized, no sensitive word)
	if len(got) > 0 {
		if !strings.Contains(strings.ToLower(got[0]), "login") {
			t.Errorf("got[0] = %q, should contain 'login'", got[0])
		}
		if strings.Contains(got[0], "secret") {
			t.Errorf("got[0] = %q, should not contain sensitive word", got[0])
		}
	}

	// Check that sensitive words are removed
	for _, msg := range got {
		for _, word := range sensitiveWords {
			if strings.Contains(msg, word) {
				t.Errorf("FilterAndFormat result contains sensitive word %q: %q", word, msg)
			}
		}
	}
}

func TestFilterAndFormatEmpty(t *testing.T) {
	got := FilterAndFormat([]string{}, []string{})
	if len(got) != 0 {
		t.Errorf("empty input should return empty, got %v", got)
	}
}`,
  solution: `package main

import "strings"

func CleanLogLine(line string) string {
	return strings.ToLower(strings.TrimSpace(line))
}

func ParseLogFields(line string) []string {
	fields := strings.Split(line, "|")
	var result []string
	for _, field := range fields {
		result = append(result, strings.TrimSpace(field))
	}
	return result
}

func FilterAndFormat(lines []string, sensitiveWords []string) []string {
	var result []string
	for _, line := range lines {
		fields := ParseLogFields(line)
		if len(fields) == 0 {
			continue
		}
		// Extract last field (message)
		message := fields[len(fields)-1]

		// Remove sensitive words
		for _, word := range sensitiveWords {
			message = strings.ReplaceAll(message, word, "[REDACTED]")
		}

		// Normalize
		message = strings.ToLower(strings.TrimSpace(message))
		result = append(result, message)
	}
	return result
}

var _ = strings.Fields
var _ = strings.Split`,
  hints: [
    'CleanLogLine: strings.TrimSpace removes leading/trailing spaces. strings.ToLower converts to lowercase. Chain them together.',
    'ParseLogFields: strings.Split by "|", then loop and strings.TrimSpace each field.',
    'FilterAndFormat: Use ParseLogFields, then strings.ReplaceAll to remove sensitive words, then normalize with ToLower and TrimSpace.'
  ],
}

export default exercise
