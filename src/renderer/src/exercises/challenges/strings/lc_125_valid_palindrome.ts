import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_125_valid_palindrome',
  title: 'Valid Palindrome',
  category: 'Patterns',
  subcategory: 'Two Pointer',
  difficulty: 'beginner',
  order: 7,
  description: `Given a string, determine if it's a valid palindrome considering only alphanumeric characters and ignoring case.

**Example:**
\`\`\`
s = "A man, a plan, a canal: Panama"
Output: true

s = "race a car"
Output: false
\`\`\`

**Your task:** Write IsPalindrome to check if the string is a valid palindrome (ignoring non-alphanumeric chars and case).`,
  code: `package main

import "unicode"

// IsPalindrome checks if s is a valid palindrome,
// considering only alphanumeric characters and ignoring case.
func IsPalindrome(s string) bool {
	// TODO: use two pointers
	// skip non-alphanumeric characters
	// compare characters (case-insensitive)
	return true
}
`,
  testCode: `package main

import "testing"

func TestIsPalindrome(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want bool
	}{
		{"basic", "A man, a plan, a canal: Panama", true},
		{"false", "race a car", false},
		{"empty", "", true},
		{"single", "a", true},
		{"spaces only", "  ", true},
		{"uppercase", "ABA", true},
		{"with numbers", "0P", false},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := IsPalindrome(tt.s)
			if got != tt.want {
				t.Errorf("got %v, want %v", got, tt.want)
			}
		})
	}
}
`,
  solution: `package main

import "unicode"

func IsPalindrome(s string) bool {
	runes := []rune(s)
	left, right := 0, len(runes)-1

	for left < right {
		for left < right && !unicode.IsLetter(runes[left]) && !unicode.IsDigit(runes[left]) {
			left++
		}
		for left < right && !unicode.IsLetter(runes[right]) && !unicode.IsDigit(runes[right]) {
			right--
		}

		if unicode.ToLower(runes[left]) != unicode.ToLower(runes[right]) {
			return false
		}
		left++
		right--
	}
	return true
}
`,
  hints: [
    'Convert string to runes to handle Unicode properly.',
    'Use two pointers starting from both ends.',
    'Skip non-alphanumeric characters.',
    'Convert both characters to lowercase before comparing.',
  ],
}

export default exercise
