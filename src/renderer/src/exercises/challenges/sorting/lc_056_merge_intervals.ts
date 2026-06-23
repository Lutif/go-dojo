import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_056_merge_intervals',
  title: 'Merge Intervals',
  category: 'Patterns',
  subcategory: 'Sorting',
  difficulty: 'intermediate',
  order: 10,
  description: `Given intervals, merge overlapping ones.

**Example:**
\`\`\`
intervals = [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]
\`\`\`

**Your task:** Write Merge to merge all overlapping intervals.`,
  code: `package main

func Merge(intervals [][]int) [][]int {
	// TODO: sort by start time
	// merge overlapping intervals
	return [][]int{}
}
`,
  testCode: `package main

import (
	"slices"
	"testing"
)

func TestMerge(t *testing.T) {
	tests := []struct {
		name      string
		intervals [][]int
		want      [][]int
	}{
		{"basic", [][]int{{1, 3}, {2, 6}, {8, 10}, {15, 18}}, [][]int{{1, 6}, {8, 10}, {15, 18}}},
		{"single", [][]int{{1, 5}}, [][]int{{1, 5}}},
		{"all overlap", [][]int{{1, 4}, {2, 3}}, [][]int{{1, 4}}},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Merge(tt.intervals)
			if !slices.Equal(got, tt.want) {
				t.Errorf("got %v, want %v", got, tt.want)
			}
		})
	}
}
`,
  solution: `package main

import "sort"

func Merge(intervals [][]int) [][]int {
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})

	result := [][]int{intervals[0]}
	for i := 1; i < len(intervals); i++ {
		last := result[len(result)-1]
		if intervals[i][0] <= last[1] {
			last[1] = max(last[1], intervals[i][1])
		} else {
			result = append(result, intervals[i])
		}
	}
	return result
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
`,
  hints: [
    'Sort intervals by start time.',
    'Iterate through sorted intervals.',
    'If current overlaps with last, merge them.',
    'Otherwise, add as new interval.',
  ],
}

export default exercise
