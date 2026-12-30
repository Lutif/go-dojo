import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_242_valid_anagram',
  title: 'Valid Anagram',
  category: 'Patterns',
  subcategory: 'Hash Map',
  difficulty: 'beginner',
  order: 3,
  description: `Given two strings, determine if one is an anagram of the other.

An anagram uses the exact same characters with the same frequency, just rearranged. For example, "listen" and "silent" are anagrams.

**The Challenge:** You need to verify that both strings contain identical character counts. A hash map (or map in Go) lets you count occurrences efficiently.

**Approach:**
1. Count character frequencies in the first string
2. Subtract counts for the second string
3. If any count goes negative or doesn't end at zero, they're not anagrams

Or more simply:
1. Count characters in both strings
2. Compare the frequency maps

**Example:**
\`\`\`
s = "anagram", t = "nagaram"
Both have: a(3), n(1), g(1), r(1), m(1)
Output: true
\`\`\`

**Your task:** Write IsAnagram to return true if t is an anagram of s, false otherwise.`,
  code: `package main

// IsAnagram returns true if t is an anagram of s.
// An anagram contains exactly the same characters with the same frequencies.
func IsAnagram(s, t string) bool {
	// TODO: count character frequencies in both strings
	// compare the frequency maps
	return false
}
`,
  testCode: `package main

import "testing"

func TestIsAnagram(t *testing.T) {
	tests := []struct {
		name string
		s    string
		t    string
		want bool
	}{
		{
			name: "valid anagram",
			s:    "anagram",
			t:    "nagaram",
			want: true,
		},
		{
			name: "invalid anagram",
			s:    "rat",
			t:    "car",
			want: false,
		},
		{
			name: "same string",
			s:    "hello",
			t:    "hello",
			want: true,
		},
		{
			name: "different lengths",
			s:    "ab",
			t:    "abc",
			want: false,
		},
		{
			name: "empty strings",
			s:    "",
			t:    "",
			want: true,
		},
		{
			name: "single char",
			s:    "a",
			t:    "a",
			want: true,
		},
		{
			name: "single char different",
			s:    "a",
			t:    "b",
			want: false,
		},
		{
			name: "repeated chars",
			s:    "aabbcc",
			t:    "abcabc",
			want: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := IsAnagram(tt.s, tt.t)
			if got != tt.want {
				t.Errorf("IsAnagram(%q, %q) = %v, want %v", tt.s, tt.t, got, tt.want)
			}
		})
	}
}
`,
  solution: `package main

// IsAnagram checks if t is an anagram of s by comparing character frequencies.
// Time: O(n), Space: O(1) (at most 26 lowercase letters)
func IsAnagram(s, t string) bool {
	// Quick length check
	if len(s) != len(t) {
		return false
	}

	// Count character frequencies in s
	freq := make(map[rune]int)
	for _, r := range s {
		freq[r]++
	}

	// Subtract frequencies for t
	for _, r := range t {
		if count, exists := freq[r]; !exists || count == 0 {
			return false // Character not in s or used too many times
		}
		freq[r]--
	}

	// All frequencies should be zero
	return true
}
`,
  hints: [
    'Quick optimization: if the lengths differ, return false immediately.',
    'Create a frequency map to count how many times each character appears in the first string.',
    'For each character in the second string, decrement its count in the map.',
    'If any character in the second string is missing or has already been used up, return false.',
    'If you successfully process all characters in both strings, they are anagrams.',
  ],
}

export default exercise
