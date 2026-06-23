import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_377_closest_pair',
  title: 'Closest Pair of Points',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'hard',
  order: 377,
  description: `Given points in 2D space, find the pair with minimum Euclidean distance.

**Why it matters:**
- Classic **divide-and-conquer** geometry problem
- Brute force is O(n²), divide-and-conquer is O(n log n)
- Real-world: nearest-neighbor search, clustering, collision detection

**Approach:**
1. Sort by x-coordinate
2. **Divide:** Split into left and right halves
3. **Conquer:** Find closest pair in each half
4. **Merge:** Check pairs crossing the dividing line

**The tricky part:** Pairs crossing the dividing line can only occur within distance d (current minimum) of the line. So we only check O(n) points total.

**Example:**
\`\`\`
Points: [(0,0), (1,1), (5,5), (6,6)]
Sorted by x: same order
Left: closest = distance √2
Right: closest = distance √2
Crossing: no closer pair
Answer: √2
\`\`\`

**Your task:** Implement using divide-and-conquer.`,
  code: `package main

import "math"

type Point struct {
	X, Y float64
}

// Distance returns Euclidean distance between two points.
func Distance(p1, p2 Point) float64 {
	dx := p1.X - p2.X
	dy := p1.Y - p2.Y
	return math.Sqrt(dx*dx + dy*dy)
}

// ClosestPairDistance finds the minimum distance between any two points.
// Returns the distance (not the pair itself).
func ClosestPairDistance(points []Point) float64 {
	if len(points) < 2 {
		return math.Inf(1)
	}

	// TODO: Sort points by x-coordinate (use sortByX helper)
	// TODO: Call closestPairHelper on the sorted points
	return 0
}

// closestPairHelper recursively finds closest distance in points[low:high+1].
func closestPairHelper(points []Point, low, high int) float64 {
	// TODO: Base case: if len <= 3, use brute force (check all pairs)
	// TODO: Divide: split in half
	// TODO: Conquer: find closest distance in left and right
	// TODO: Combine: find closest crossing pair, return minimum
	return 0
}

// closestCrossingPair finds closest pair where one point is in left half, one in right.
// mid is the x-coordinate of the dividing line.
// d is the current minimum distance.
func closestCrossingPair(points []Point, low, high, mid int, d float64) float64 {
	// TODO: Create strip of points within distance d of the dividing line
	// TODO: For each point in strip, check against nearby points
	// TODO: Return minimum distance found
	return math.Inf(1)
}

// sortByX sorts points by x-coordinate in ascending order.
func sortByX(points []Point) {
	// TODO: Implement sort (you can use a helper comparator)
}

// Helpers (you'll need these)
func min(a, b float64) float64 {
	if a < b {
		return a
	}
	return b
}

func minDistance(p1, p2, p3 Point) float64 {
	d1 := Distance(p1, p2)
	d2 := Distance(p2, p3)
	return min(d1, d2)
}
`,
  testCode: `package main

import (
	"math"
	"testing"
)

func TestClosestPairDistance(t *testing.T) {
	tests := []struct {
		name     string
		points   []Point
		wantApprox float64 // allow small floating point error
		tolerance float64
	}{
		{
			"two points",
			[]Point{{0, 0}, {3, 4}},
			5.0, // 3-4-5 triangle
			0.0001,
		},
		{
			"simple unit distance",
			[]Point{{0, 0}, {1, 0}},
			1.0,
			0.0001,
		},
		{
			"four points",
			[]Point{{0, 0}, {1, 0}, {0, 1}, {1, 1}},
			1.0, // unit square, closest is 1.0 (neighbors)
			0.0001,
		},
		{
			"diagonal vs adjacent",
			[]Point{{0, 0}, {1, 1}, {2, 0}},
			math.Sqrt(2), // (0,0) to (1,1) or (1,1) to (2,0)
			0.0001,
		},
		{
			"scattered points",
			[]Point{{0, 0}, {10, 10}, {1, 0}, {0, 1}, {20, 20}},
			1.0, // (0,0) closest to (1,0) or (0,1)
			0.0001,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ClosestPairDistance(tt.points)
			if math.IsInf(got, 0) {
				t.Errorf("got infinity, want %f", tt.wantApprox)
			}
			diff := math.Abs(got - tt.wantApprox)
			if diff > tt.tolerance {
				t.Errorf("got %f, want %f (diff %f > tolerance %f)", got, tt.wantApprox, diff, tt.tolerance)
			}
		})
	}
}

func TestClosestPairDistanceEdgeCases(t *testing.T) {
	// Single point
	got := ClosestPairDistance([]Point{{0, 0}})
	if !math.IsInf(got, 1) {
		t.Errorf("single point should return +infinity, got %f", got)
	}

	// Empty
	got = ClosestPairDistance([]Point{})
	if !math.IsInf(got, 1) {
		t.Errorf("empty should return +infinity, got %f", got)
	}
}

func TestDistance(t *testing.T) {
	tests := []struct {
		p1, p2 Point
		want   float64
	}{
		{{0, 0}, {3, 4}, 5.0},
		{{0, 0}, {1, 0}, 1.0},
		{{0, 0}, {0, 0}, 0.0},
		{{1, 1}, {1, 1}, 0.0},
		{{-1, -1}, {1, 1}, math.Sqrt(8)},
	}

	for _, tt := range tests {
		got := Distance(tt.p1, tt.p2)
		if math.Abs(got-tt.want) > 0.0001 {
			t.Errorf("Distance(%v, %v) = %f, want %f", tt.p1, tt.p2, got, tt.want)
		}
	}
}
`,
  solution: `package main

import (
	"math"
	"sort"
)

func ClosestPairDistance(points []Point) float64 {
	if len(points) < 2 {
		return math.Inf(1)
	}

	// Sort by x-coordinate
	sortedPoints := make([]Point, len(points))
	copy(sortedPoints, points)
	sort.Slice(sortedPoints, func(i, j int) bool {
		return sortedPoints[i].X < sortedPoints[j].X
	})

	return closestPairHelper(sortedPoints, 0, len(sortedPoints)-1)
}

func closestPairHelper(points []Point, low, high int) float64 {
	// Base case: brute force for small arrays
	if high-low < 2 {
		if high-low == 1 {
			return Distance(points[low], points[high])
		}
		return math.Inf(1)
	}

	// Divide
	mid := (low + high) / 2
	midX := points[mid].X

	// Conquer
	leftDist := closestPairHelper(points, low, mid)
	rightDist := closestPairHelper(points, mid+1, high)

	// Current minimum
	d := min(leftDist, rightDist)

	// Check crossing pairs
	crossDist := closestCrossingPair(points, low, high, mid, d)
	return min(d, crossDist)
}

func closestCrossingPair(points []Point, low, high, mid int, d float64) float64 {
	midX := points[mid].X

	// Collect points in strip
	var strip []Point
	for i := low; i <= high; i++ {
		if math.Abs(points[i].X-midX) < d {
			strip = append(strip, points[i])
		}
	}

	// Sort strip by y-coordinate
	sort.Slice(strip, func(i, j int) bool {
		return strip[i].Y < strip[j].Y
	})

	// Check pairs in strip
	minDist := d
	for i := 0; i < len(strip); i++ {
		for j := i + 1; j < len(strip) && (strip[j].Y-strip[i].Y) < minDist; j++ {
			dist := Distance(strip[i], strip[j])
			minDist = min(minDist, dist)
		}
	}

	return minDist
}

func sortByX(points []Point) {
	sort.Slice(points, func(i, j int) bool {
		return points[i].X < points[j].X
	})
}

func min(a, b float64) float64 {
	if a < b {
		return a
	}
	return b
}

func minDistance(p1, p2, p3 Point) float64 {
	d1 := Distance(p1, p2)
	d2 := Distance(p2, p3)
	return min(d1, d2)
}
`,
  hints: [
    'Sort points by x-coordinate first.',
    'Recursively find closest pair in left and right halves.',
    'The key optimization: only check pairs crossing the dividing line if they\'re within distance d.',
    'Create a "strip" of points within d units of the dividing line.',
    'In the strip, sort by y-coordinate and check nearby points.',
    'Time: O(n log n), Space: O(n) for sorting.',
  ],
}

export default exercise
