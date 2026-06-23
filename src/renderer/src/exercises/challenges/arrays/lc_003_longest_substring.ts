import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_003_longest_substring',
  title: 'Longest Substring Without Repeating Characters',
  category: 'Patterns',
  subcategory: 'Sliding Window',
  difficulty: 'intermediate',
  order: 6,
  description: `Given a string, find the length of the longest substring without repeating characters.

**The Challenge:** Use a sliding window with a hash map to track character positions. When you hit a duplicate, shrink the window from the left.

**Example:**
\`\`\`
s = "abcabcbb"
Output: 3 (substring "abc")

s = "bbbbb"
Output: 1 (substring "b")

s = "pwwkew"
Output: 3 (substring "wke")
\`\`\`

**Your task:** Write LengthOfLongestSubstring to return the length of the longest substring without repeating characters.`,
  code: `package main

// LengthOfLongestSubstring returns the length of the longest substring
// without repeating characters.
func LengthOfLongestSubstring(s string) int {
	// TODO: use sliding window with map tracking character positions
	// expand window by moving right pointer
	// shrink from left when duplicate found
	return 0
}
`,
  testCode: `package main

import "testing"

func TestLengthOfLongestSubstring(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{"basic", "abcabcbb", 3},
		{"all same", "bbbbb", 1},
		{"mixed", "pwwkew", 3},
		{"empty", "", 0},
		{"single char", "a", 1},
		{"no repeats", "abcdefg", 7},
		{"space in middle", "au", 2},
		{"repeats at end", "dvdf", 3},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LengthOfLongestSubstring(tt.s)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}
`,
  solution: `package main

// LengthOfLongestSubstring uses sliding window to find longest substring.
// Time: O(n), Space: O(min(n, charset_size))
func LengthOfLongestSubstring(s string) int {
	charIndex := make(map[rune]int)
	maxLen := 0
	left := 0

	for right, ch := range s {
		if idx, exists := charIndex[ch]; exists && idx >= left {
			// Duplicate found; move left pointer past it
			left = idx + 1
		}
		charIndex[ch] = right
		if right-left+1 > maxLen {
			maxLen = right - left + 1
		}
	}

	return maxLen
}
`,
  hints: [
    'Use a map to store the most recent index of each character.',
    'Use two pointers (left and right) for the sliding window.',
    'Expand right until you find a duplicate in the current window.',
    'When duplicate is found, move left past the previous occurrence.',
    'Track the maximum window size seen.',
  ],
}

export default exercise
