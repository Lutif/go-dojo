import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_374_skyline',
  title: 'The Skyline Problem',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'hard',
  order: 374,
  description: `Given buildings with left, right, and height, compute the skyline as key points where the outline changes height.

**Why it matters:**
- Classic **divide-and-conquer** problem
- Real-world: architecture, 3D rendering, elevation profiles
- Shows how to merge solutions from two subproblems

**Input:** List of buildings as [left, right, height]
**Output:** List of key points [x, height] where the outline changes

**Example:**
\`\`\`
Buildings: [[0,2,3], [2,5,3], [5,9,4]]
     |
   | | |
   | | |  |
   | | |  |
Output: [[0,3], [5,4], [9,0]]
\`\`\`

**Approach:**
1. **Divide:** Split buildings into left and right halves
2. **Conquer:** Recursively compute skylines for each half
3. **Merge:** Combine two skylines by tracking height changes

This is harder than it looks — merging two skylines requires careful tracking of overlapping heights!`,
  code: `package main

// A Point is an (x, height) coordinate in the skyline.
type Point struct {
	X int
	H int
}

// SkylinePoints computes the skyline as a list of key points [x, height].
// buildings[i] = [left, right, height]
func SkylinePoints(buildings [][]int) []Point {
	// TODO: Base case: 0-1 buildings
	// TODO: Divide: split buildings in half
	// TODO: Conquer: recursively compute left and right skylines
	// TODO: Merge: combine left and right skylines
	return []Point{}
}

// mergeSkylines merges two pre-computed skylines into one.
// Assumes both left and right are already sorted by x coordinate.
func mergeSkylines(left, right []Point) []Point {
	// TODO: Use two pointers to traverse both skylines
	// TODO: Track current height on left and right sides
	// TODO: When heights change, add a new point if different from last point
	return []Point{}
}
`,
  testCode: `package main

import (
	"slices"
	"testing"
)

func TestSkylinePoints(t *testing.T) {
	tests := []struct {
		name      string
		buildings [][]int
		want      []Point
	}{
		{
			"single building",
			[][]int{{0, 2, 3}},
			[]Point{{0, 3}, {2, 0}},
		},
		{
			"non-overlapping",
			[][]int{{0, 2, 3}, {2, 5, 3}},
			[]Point{{0, 3}, {5, 0}},
		},
		{
			"overlapping same height",
			[][]int{{0, 2, 3}, {1, 3, 3}},
			[]Point{{0, 3}, {3, 0}},
		},
		{
			"overlapping different height",
			[][]int{{0, 2, 3}, {1, 3, 4}},
			[]Point{{0, 3}, {1, 4}, {3, 0}},
		},
		{
			"three buildings",
			[][]int{{0, 2, 3}, {2, 5, 3}, {5, 9, 4}},
			[]Point{{0, 3}, {5, 4}, {9, 0}},
		},
		{
			"nested buildings",
			[][]int{{0, 5, 4}, {1, 3, 3}, {2, 4, 3}},
			[]Point{{0, 4}, {5, 0}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SkylinePoints(tt.buildings)
			if !slices.Equal(got, tt.want) {
				t.Errorf("got %v, want %v", got, tt.want)
			}
		})
	}
}

func TestSkylinePointsEmpty(t *testing.T) {
	got := SkylinePoints([][]int{})
	if len(got) != 0 {
		t.Errorf("empty input should return empty skyline, got %v", got)
	}
}

func TestSkylinePointsComplexOverlap(t *testing.T) {
	// Complex case with multiple overlaps
	buildings := [][]int{
		{0, 3, 3},
		{2, 5, 3},
		{7, 9, 2},
		{8, 11, 4},
	}
	got := SkylinePoints(buildings)

	// Verify key properties:
	// 1. Starts at x=0
	// 2. Ends at height 0
	// 3. X coordinates are sorted
	if len(got) == 0 {
		t.Fatal("expected non-empty skyline")
	}
	if got[0].X != 0 {
		t.Errorf("expected first point at x=0, got x=%d", got[0].X)
	}
	if got[len(got)-1].H != 0 {
		t.Errorf("expected last height to be 0, got %d", got[len(got)-1].H)
	}

	// Check x coordinates are sorted
	for i := 1; i < len(got); i++ {
		if got[i].X <= got[i-1].X {
			t.Errorf("x coordinates not strictly increasing at index %d", i)
		}
	}
}
`,
  solution: `package main

import "sort"

func SkylinePoints(buildings [][]int) []Point {
	if len(buildings) == 0 {
		return []Point{}
	}
	if len(buildings) == 1 {
		b := buildings[0]
		return []Point{{b[0], b[2]}, {b[1], 0}}
	}

	mid := len(buildings) / 2
	left := SkylinePoints(buildings[:mid])
	right := SkylinePoints(buildings[mid:])

	return mergeSkylines(left, right)
}

func mergeSkylines(left, right []Point) []Point {
	result := []Point{}
	i, j := 0, 0
	leftH, rightH := 0, 0

	for i < len(left) && j < len(right) {
		if left[i].X < right[j].X {
			leftH = left[i].H
			x := left[i].X
			h := max(leftH, rightH)
			if len(result) == 0 || result[len(result)-1].H != h {
				result = append(result, Point{x, h})
			}
			i++
		} else if left[i].X > right[j].X {
			rightH = right[j].H
			x := right[j].X
			h := max(leftH, rightH)
			if len(result) == 0 || result[len(result)-1].H != h {
				result = append(result, Point{x, h})
			}
			j++
		} else {
			leftH = left[i].H
			rightH = right[j].H
			x := left[i].X
			h := max(leftH, rightH)
			if len(result) == 0 || result[len(result)-1].H != h {
				result = append(result, Point{x, h})
			}
			i++
			j++
		}
	}

	for i < len(left) {
		result = append(result, left[i])
		i++
	}
	for j < len(right) {
		result = append(result, right[j])
		j++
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
    'Base case: single building [l, r, h] has skyline [[l, h], [r, 0]].',
    'Divide: split buildings in half.',
    'Merge: use two pointers to track both skylines, updating current heights.',
    'When both heights change at same x, combine into one point.',
    'Add a point only if height changes from previous point.',
    'Time: O(n log n), Space: O(n) for output.',
  ],
}

export default exercise
