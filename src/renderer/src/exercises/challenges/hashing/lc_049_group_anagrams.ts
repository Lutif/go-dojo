import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_049_group_anagrams',
  title: 'Group Anagrams',
  category: 'Patterns',
  subcategory: 'Hash Map',
  difficulty: 'intermediate',
  order: 8,
  description: `Given an array of strings, group anagrams together.

**Example:**
\`\`\`
strs = ["eat","tea","ate","nat","bat"]
Output: [["bat"],["nat"],["eat","tea","ate"]]
\`\`\`

**Your task:** Write GroupAnagrams to return groups of anagrams. The order doesn't matter.`,
  code: `package main

// GroupAnagrams groups anagrams together.
func GroupAnagrams(strs []string) [][]string {
	// TODO: use map with sorted string as key
	// or frequency array as key
	return [][]string{}
}
`,
  testCode: `package main

import (
	"sort"
	"testing"
)

func TestGroupAnagrams(t *testing.T) {
	tests := []struct {
		name string
		strs []string
		want int // number of groups
	}{
		{"basic", []string{"eat", "tea", "ate", "nat", "bat"}, 3},
		{"empty", []string{}, 0},
		{"single", []string{"a"}, 1},
		{"all anagrams", []string{"ab", "ba", "abc", "bca", "cab"}, 2},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := GroupAnagrams(tt.strs)
			if len(got) != tt.want {
				t.Errorf("got %d groups, want %d", len(got), tt.want)
			}
		})
	}
}
`,
  solution: `package main

import (
	"sort"
	"strings"
)

func GroupAnagrams(strs []string) [][]string {
	m := make(map[string][]string)

	for _, s := range strs {
		// Sort characters to create a canonical form
		chars := strings.Split(s, "")
		sort.Strings(chars)
		key := strings.Join(chars, "")
		m[key] = append(m[key], s)
	}

	result := make([][]string, 0, len(m))
	for _, group := range m {
		result = append(result, group)
	}
	return result
}
`,
  hints: [
    'Sort the characters in each string to create a canonical key.',
    'Use a map with the sorted string as key, grouping anagrams together.',
    'Collect all groups from the map into a result slice.',
  ],
}

export default exercise
