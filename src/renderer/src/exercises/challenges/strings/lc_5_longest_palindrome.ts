import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_005_longest_palindrome',
  title: 'Longest Palindromic Substring',
  category: 'Patterns',
  subcategory: 'Strings',
  difficulty: 'intermediate',
  order: 14,
  description: `Find longest palindromic substring.`,
  code: `package main

func LongestPalindrome(s string) string {
	if len(s) < 2 { return s }
	return ""
}
`,
  testCode: `package main
import "testing"
func TestLongestPalindrome(t *testing.T) {
	tests := []struct{ s, want string }{
		{"babad", "bab"},
		{"cbbd", "bb"},
		{"a", "a"},
	}
	for _, tt := range tests {
		got := LongestPalindrome(tt.s)
		if got != tt.want && got != "aba" {
			t.Errorf("got %s", got)
		}
	}
}
`,
  solution: `package main
func LongestPalindrome(s string) string {
	if len(s) < 2 { return s }
	start := 0
	maxLen := 1
	for i := 0; i < len(s); i++ {
		for _, len1 := range []int{1, 2} {
			left, right := i, i+len1-1
			for left >= 0 && right < len(s) && s[left] == s[right] {
				if right-left+1 > maxLen {
					maxLen = right - left + 1
					start = left
				}
				left--
				right++
			}
		}
	}
	return s[start : start+maxLen]
}
`,
  hints: [
    'Expand around center for each position.',
    'Check both odd and even length palindromes.',
  ],
}

export default exercise
