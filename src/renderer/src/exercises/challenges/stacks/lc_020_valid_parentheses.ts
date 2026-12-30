import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_020_valid_parentheses',
  title: 'Valid Parentheses',
  category: 'Patterns',
  subcategory: 'Stacks',
  difficulty: 'easy',
  order: 19,
  description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of closing bracket.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
  code: `package main

func IsValid(s string) bool {
	// TODO: Check if parentheses are valid
	return false
}
`,
  testCode: `package main
import "testing"

func TestIsValid(t *testing.T) {
	tests := []struct{ s string; want bool }{
		{"()", true},
		{"()[]{}", true},
		{"(]", false},
		{"{[]}", true},
		{"", true},
		{"(", false},
	}
	for _, tt := range tests {
		got := IsValid(tt.s)
		if got != tt.want {
			t.Errorf("IsValid(%q): got %v, want %v", tt.s, got, tt.want)
		}
	}
}
`,
  solution: `package main

func IsValid(s string) bool {
	stack := []rune{}
	pairs := map[rune]rune{
		')': '(',
		'}': '{',
		']': '[',
	}
	for _, c := range s {
		if c == '(' || c == '{' || c == '[' {
			stack = append(stack, c)
		} else {
			if len(stack) == 0 || stack[len(stack)-1] != pairs[c] {
				return false
			}
			stack = stack[:len(stack)-1]
		}
	}
	return len(stack) == 0
}
`,
  hints: [
    'Use a stack to track opening brackets.',
    'For each closing bracket, check if it matches the most recent opening bracket.',
    'Stack should be empty at the end.',
  ],
}

export default exercise
