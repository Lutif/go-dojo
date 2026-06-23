import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_344_reverse_string',
  title: 'Reverse String',
  category: 'Patterns',
  subcategory: 'Two Pointer',
  difficulty: 'beginner',
  order: 4,
  description: `Given a slice of characters, reverse it in-place with O(1) extra space.

**The Challenge:** Modify the slice in-place. You cannot create a new slice or use extra space proportional to the input size.

The **two-pointer** technique is perfect here:
- Start with pointers at both ends
- Swap the characters
- Move pointers toward the center
- When they meet or cross, you're done

This is an in-place algorithm because you're only using a constant amount of extra memory (the two pointers).

**Example:**
\`\`\`
Input: ['h', 'e', 'l', 'l', 'o']
Output: ['o', 'l', 'l', 'e', 'h']
\`\`\`

**Your task:** Write ReverseString to reverse the slice in-place. Do not allocate extra space for another slice.`,
  code: `package main

// ReverseString reverses the input slice in-place.
// You must modify the slice directly; do not create a new slice.
func ReverseString(s []byte) {
	// TODO: use two pointers
	// left pointer starts at beginning
	// right pointer starts at end
	// swap s[left] and s[right]
	// move pointers toward center
}
`,
  testCode: `package main

import "testing"

func TestReverseString(t *testing.T) {
	tests := []struct {
		name  string
		input []byte
		want  []byte
	}{
		{
			name:  "basic",
			input: []byte{'h', 'e', 'l', 'l', 'o'},
			want:  []byte{'o', 'l', 'l', 'e', 'h'},
		},
		{
			name:  "single char",
			input: []byte{'a'},
			want:  []byte{'a'},
		},
		{
			name:  "two chars",
			input: []byte{'a', 'b'},
			want:  []byte{'b', 'a'},
		},
		{
			name:  "empty",
			input: []byte{},
			want:  []byte{},
		},
		{
			name:  "even length",
			input: []byte{'a', 'b', 'c', 'd'},
			want:  []byte{'d', 'c', 'b', 'a'},
		},
		{
			name:  "odd length",
			input: []byte{'a', 'b', 'c', 'd', 'e'},
			want:  []byte{'e', 'd', 'c', 'b', 'a'},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			// Make a copy so we don't modify the test case
			s := make([]byte, len(tt.input))
			copy(s, tt.input)

			ReverseString(s)

			// Check result
			if len(s) != len(tt.want) {
				t.Errorf("ReverseString: got length %d, want %d", len(s), len(tt.want))
				return
			}

			for i := range s {
				if s[i] != tt.want[i] {
					t.Errorf("ReverseString: got %v, want %v", s, tt.want)
					break
				}
			}
		})
	}
}
`,
  solution: `package main

// ReverseString reverses the slice in-place using the two-pointer technique.
// Time: O(n), Space: O(1)
func ReverseString(s []byte) {
	left := 0
	right := len(s) - 1

	// Move pointers toward each other, swapping as we go
	for left < right {
		s[left], s[right] = s[right], s[left]
		left++
		right--
	}
}
`,
  hints: [
    'Initialize left pointer at index 0 and right pointer at len(s)-1.',
    'While left < right, swap the characters at those positions.',
    'After each swap, move left forward and right backward.',
    'Stop when left >= right (they\'ve crossed or met in the middle).',
    'Go\'s multiple assignment makes swapping easy: s[left], s[right] = s[right], s[left].',
  ],
}

export default exercise
