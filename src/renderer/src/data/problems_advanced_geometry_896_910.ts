import { Problem } from '../types'

/**
 * Advanced Coordinate Geometry Problems 896-910
 * 15 challenging coordinate geometry and spatial computing problems covering:
 * - Line intersection and collinearity detection
 * - Rectangle and polygon overlap detection
 * - Point-in-polygon algorithms
 * - Angle and bearing calculations
 * - Convex hull operations
 * - Distance and perpendicular calculations
 * - Coordinate transformations
 * - Circle and ellipse geometry
 */
export const PROBLEMS_ADVANCED_GEOMETRY_896_910: Problem[] = [
  {
    id: 'lc_896_line_intersection',
    title: 'Line Segment Intersection',
    category: 'Arrays',
    difficulty: 'easy',
    order: 896,
    acceptanceRate: 58,
    totalAttempts: 1250,
    tags: ['Geometry', 'Coordinates', 'Math'],
    description: `Given two line segments defined by their endpoints, determine if they intersect.

A line segment is defined by two points: (x1, y1) and (x2, y2).

**Example:**
\`\`\`
Segment 1: (0, 0) to (2, 2)
Segment 2: (0, 2) to (2, 0)
Output: true (they intersect at (1, 1))
\`\`\`

**Constraints:**
- -10^4 <= coordinates <= 10^4
- Coordinates are integers
- All points are distinct`,
    code: `package main

type Point struct {
    X, Y int
}

// Orientation: 0 = collinear, 1 = clockwise, 2 = counterclockwise
func orientation(p, q, r Point) int {
    val := (q.Y-p.Y)*(r.X-q.X) - (q.X-p.X)*(r.Y-q.Y)
    if val == 0 {
        return 0
    }
    if val > 0 {
        return 1
    }
    return 2
}

// onSegment checks if point q lies on segment pr (when collinear)
func onSegment(p, q, r Point) bool {
    return q.X <= max(p.X, r.X) && q.X >= min(p.X, r.X) &&
        q.Y <= max(p.Y, r.Y) && q.Y >= min(p.Y, r.Y)
}

func max(a, b int) int {
    if a > b {
        return a
    }
    return b
}

func min(a, b int) int {
    if a < b {
        return a
    }
    return b
}

func LineSegmentsIntersect(p1, p2, p3, p4 Point) bool {
    o1 := orientation(p1, p2, p3)
    o2 := orientation(p1, p2, p4)
    o3 := orientation(p3, p4, p1)
    o4 := orientation(p3, p4, p2)

    // General case: different orientations
    if o1 != o2 && o3 != o4 {
        return true
    }

    // Special case: collinear points
    if o1 == 0 && onSegment(p1, p3, p2) {
        return true
    }
    if o2 == 0 && onSegment(p1, p4, p2) {
        return true
    }
    if o3 == 0 && onSegment(p3, p1, p4) {
        return true
    }
    if o4 == 0 && onSegment(p3, p2, p4) {
        return true
    }

    return false
}
`,
    testCode: `package main

import "testing"

func TestLineSegmentsIntersect(t *testing.T) {
    tests := []struct {
        name string
        p1   Point
        p2   Point
        p3   Point
        p4   Point
        want bool
    }{
        {
            name: "intersecting diagonals",
            p1:   Point{0, 0},
            p2:   Point{2, 2},
            p3:   Point{0, 2},
            p4:   Point{2, 0},
            want: true,
        },
        {
            name: "parallel non-intersecting",
            p1:   Point{0, 0},
            p2:   Point{2, 0},
            p3:   Point{0, 1},
            p4:   Point{2, 1},
            want: false,
        },
        {
            name: "endpoint touch",
            p1:   Point{0, 0},
            p2:   Point{1, 0},
            p3:   Point{1, 0},
            p4:   Point{2, 0},
            want: true,
        },
        {
            name: "collinear overlapping",
            p1:   Point{0, 0},
            p2:   Point{3, 0},
            p3:   Point{1, 0},
            p4:   Point{4, 0},
            want: true,
        },
        {
            name: "perpendicular intersecting",
            p1:   Point{1, 0},
            p2:   Point{1, 2},
            p3:   Point{0, 1},
            p4:   Point{2, 1},
            want: true,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := LineSegmentsIntersect(tt.p1, tt.p2, tt.p3, tt.p4)
            if got != tt.want {
                t.Errorf("LineSegmentsIntersect(%v, %v, %v, %v) = %v, want %v",
                    tt.p1, tt.p2, tt.p3, tt.p4, got, tt.want)
            }
        })
    }
}
`,
    solution: `package main

type Point struct {
    X, Y int
}

// Orientation: 0 = collinear, 1 = clockwise, 2 = counterclockwise
func orientation(p, q, r Point) int {
    val := (q.Y-p.Y)*(r.X-q.X) - (q.X-p.X)*(r.Y-q.Y)
    if val == 0 {
        return 0
    }
    if val > 0 {
        return 1
    }
    return 2
}

// onSegment checks if point q lies on segment pr (when collinear)
func onSegment(p, q, r Point) bool {
    return q.X <= max(p.X, r.X) && q.X >= min(p.X, r.X) &&
        q.Y <= max(p.Y, r.Y) && q.Y >= min(p.Y, r.Y)
}

func max(a, b int) int {
    if a > b {
        return a
    }
    return b
}

func min(a, b int) int {
    if a < b {
        return a
    }
    return b
}

func LineSegmentsIntersect(p1, p2, p3, p4 Point) bool {
    o1 := orientation(p1, p2, p3)
    o2 := orientation(p1, p2, p4)
    o3 := orientation(p3, p4, p1)
    o4 := orientation(p3, p4, p2)

    // General case: different orientations
    if o1 != o2 && o3 != o4 {
        return true
    }

    // Special case: collinear points
    if o1 == 0 && onSegment(p1, p3, p2) {
        return true
    }
    if o2 == 0 && onSegment(p1, p4, p2) {
        return true
    }
    if o3 == 0 && onSegment(p3, p1, p4) {
        return true
    }
    if o4 == 0 && onSegment(p3, p2, p4) {
        return true
    }

    return false
}
`,
    hints: [
      'Use the orientation method: compute the cross product (q.y-p.y)*(r.x-q.x) - (q.x-p.x)*(r.y-q.y) to determine if three points are clockwise, counterclockwise, or collinear.',
      'Two segments intersect if they have different orientations. Check orientation of (p1,p2,p3) vs (p1,p2,p4) and (p3,p4,p1) vs (p3,p4,p2).',
      'Handle the collinear special case: if three points are collinear, check if the middle point lies on the segment.',
    ],
    requires: [],
    relatedProblems: ['lc_897_rectangle_overlap', 'lc_898_point_in_polygon'],
  },
  {
    id: 'lc_897_rectangle_overlap',
    title: 'Rectangle Overlap Detection',
    category: 'Arrays',
    difficulty: 'medium',
    order: 897,
    acceptanceRate: 72,
    totalAttempts: 1680,
    tags: ['Geometry', 'Coordinates', 'Intervals'],
    description: `Given two axis-aligned rectangles, determine if they overlap. Two rectangles that only touch at edges or corners are NOT considered overlapping.

Each rectangle is defined by its bottom-left corner (x1, y1) and top-right corner (x2, y2).

**Example:**
\`\`\`
Rectangle 1: (0, 0, 2, 2)
Rectangle 2: (1, 1, 3, 3)
Output: true (they overlap in the region [1,1,2,2])
\`\`\`

**Constraints:**
- -10^4 <= coordinates <= 10^4
- Each rectangle has positive area`,
    code: `package main

func RectanglesOverlap(r1, r2 Rectangle) bool {
    // Check if x intervals overlap (strictly)
    xOverlap := r1.X1 < r2.X2 && r2.X1 < r1.X2

    // Check if y intervals overlap (strictly)
    yOverlap := r1.Y1 < r2.Y2 && r2.Y1 < r1.Y2

    // Both x and y must overlap for rectangles to overlap
    return xOverlap && yOverlap
}
`,
    testCode: `package main

import "testing"

func TestRectanglesOverlap(t *testing.T) {
    tests := []struct {
        name string
        r1   Rectangle
        r2   Rectangle
        want bool
    }{
        {
            name: "overlapping",
            r1:   Rectangle{0, 0, 2, 2},
            r2:   Rectangle{1, 1, 3, 3},
            want: true,
        },
        {
            name: "touching edges only",
            r1:   Rectangle{0, 0, 2, 2},
            r2:   Rectangle{2, 0, 4, 2},
            want: false,
        },
        {
            name: "touching corners only",
            r1:   Rectangle{0, 0, 2, 2},
            r2:   Rectangle{2, 2, 4, 4},
            want: false,
        },
        {
            name: "one inside other",
            r1:   Rectangle{0, 0, 4, 4},
            r2:   Rectangle{1, 1, 2, 2},
            want: true,
        },
        {
            name: "completely separate",
            r1:   Rectangle{0, 0, 1, 1},
            r2:   Rectangle{2, 2, 3, 3},
            want: false,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := RectanglesOverlap(tt.r1, tt.r2)
            if got != tt.want {
                t.Errorf("RectanglesOverlap(%v, %v) = %v, want %v",
                    tt.r1, tt.r2, got, tt.want)
            }
        })
    }
}
`,
    solution: `package main

func RectanglesOverlap(r1, r2 Rectangle) bool {
    // Check if x intervals overlap (strictly)
    xOverlap := r1.X1 < r2.X2 && r2.X1 < r1.X2

    // Check if y intervals overlap (strictly)
    yOverlap := r1.Y1 < r2.Y2 && r2.Y1 < r1.Y2

    // Both x and y must overlap for rectangles to overlap
    return xOverlap && yOverlap
}
`,
    hints: [
      'Two intervals [a1,a2] and [b1,b2] overlap (not just touch) when a1 < b2 and b1 < a2.',
      'For rectangles, check if both the x-interval and y-interval of the two rectangles overlap.',
      'Use strict inequalities (<) not (<=) since touching at edges/corners does not count as overlap.',
    ],
    requires: [],
    relatedProblems: ['lc_896_line_intersection', 'lc_898_point_in_polygon'],
  },
  {
    id: 'lc_898_point_in_polygon',
    title: 'Point in Polygon - Ray Casting',
    category: 'Arrays',
    difficulty: 'hard',
    order: 898,
    acceptanceRate: 45,
    totalAttempts: 2340,
    tags: ['Geometry', 'Coordinates', 'Polygon'],
    description: `Given a point and a polygon defined by vertices, determine if the point is inside the polygon.

Use the ray casting algorithm: cast a ray from the point to infinity and count how many polygon edges it crosses. If odd, the point is inside; if even, it's outside.

**Example:**
\`\`\`
Polygon: [(0,0), (4,0), (4,3), (0,3)]
Point: (2, 1)
Output: true (point is inside)
\`\`\`

**Constraints:**
- 3 <= polygon.length <= 1000
- -10^4 <= coordinates <= 10^4
- Polygon vertices are distinct and form a simple polygon (no self-intersections)`,
    code: `package main

func PointInPolygon(point Point, polygon []Point) bool {
    n := len(polygon)
    count := 0

    for i := 0; i < n; i++ {
        p1 := polygon[i]
        p2 := polygon[(i+1)%n]

        // Check if ray to the right crosses this edge
        if rayIntersectsEdge(point, p1, p2) {
            count++
        }
    }

    return count%2 == 1
}

func rayIntersectsEdge(point, p1, p2 Point) bool {
    // Ray is cast from point to positive x direction
    // Edge is between p1 and p2

    // Check if point is within y-range of edge
    if (p1.Y <= point.Y && point.Y < p2.Y) ||
        (p2.Y <= point.Y && point.Y < p1.Y) {

        // Calculate x-coordinate of intersection
        x := p1.X + (point.Y-p1.Y)*(p2.X-p1.X)/(p2.Y-p1.Y)

        // Check if intersection is to the right of the point
        if point.X < x {
            return true
        }
    }

    return false
}
`,
    testCode: `package main

import "testing"

func TestPointInPolygon(t *testing.T) {
    tests := []struct {
        name    string
        point   Point
        polygon []Point
        want    bool
    }{
        {
            name:  "inside square",
            point: Point{2, 1},
            polygon: []Point{
                {0, 0}, {4, 0}, {4, 3}, {0, 3},
            },
            want: true,
        },
        {
            name:  "outside square",
            point: Point{5, 1},
            polygon: []Point{
                {0, 0}, {4, 0}, {4, 3}, {0, 3},
            },
            want: false,
        },
        {
            name:  "on vertex",
            point: Point{0, 0},
            polygon: []Point{
                {0, 0}, {4, 0}, {4, 3}, {0, 3},
            },
            want: false,
        },
        {
            name:  "inside triangle",
            point: Point{2, 2},
            polygon: []Point{
                {0, 0}, {5, 0}, {2, 5},
            },
            want: true,
        },
        {
            name:  "complex polygon",
            point: Point{2, 2},
            polygon: []Point{
                {0, 0}, {4, 0}, {4, 2}, {2, 2}, {2, 4}, {0, 4},
            },
            want: true,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := PointInPolygon(tt.point, tt.polygon)
            if got != tt.want {
                t.Errorf("PointInPolygon(%v, polygon) = %v, want %v",
                    tt.point, got, tt.want)
            }
        })
    }
}
`,
    solution: `package main

func PointInPolygon(point Point, polygon []Point) bool {
    n := len(polygon)
    count := 0

    for i := 0; i < n; i++ {
        p1 := polygon[i]
        p2 := polygon[(i+1)%n]

        // Check if ray to the right crosses this edge
        if rayIntersectsEdge(point, p1, p2) {
            count++
        }
    }

    return count%2 == 1
}

func rayIntersectsEdge(point, p1, p2 Point) bool {
    // Ray is cast from point to positive x direction
    // Edge is between p1 and p2

    // Check if point is within y-range of edge
    if (p1.Y <= point.Y && point.Y < p2.Y) ||
        (p2.Y <= point.Y && point.Y < p1.Y) {

        // Calculate x-coordinate of intersection
        x := p1.X + (point.Y-p1.Y)*(p2.X-p1.X)/(p2.Y-p1.Y)

        // Check if intersection is to the right of the point
        if point.X < x {
            return true
        }
    }

    return false
}
`,
    hints: [
      'Ray casting algorithm: cast a ray from the point in any fixed direction (typically to the right along +x axis) and count edge crossings.',
      'For each edge of the polygon, check if the ray crosses it. The ray crosses an edge if the y-coordinate is within the edge\'s y-range.',
      'Calculate the x-coordinate of the intersection using the line equation. If the intersection x is to the right of the point, increment the count.',
    ],
    requires: ['lc_896_line_intersection'],
    relatedProblems: ['lc_899_convex_hull'],
  },
  {
    id: 'lc_899_convex_hull',
    title: 'Convex Hull - Graham Scan',
    category: 'Arrays',
    difficulty: 'hard',
    order: 899,
    acceptanceRate: 42,
    totalAttempts: 2100,
    tags: ['Geometry', 'Coordinates', 'Sorting'],
    description: `Given a set of points, return the points that form the convex hull in counterclockwise order.

The convex hull is the smallest convex polygon that contains all points. Use Graham's scan algorithm.

**Example:**
\`\`\`
Points: [[0,0], [1,1], [1,0], [2,0], [2,2]]
Output: [[0,0], [2,0], [2,2], [1,1]] (in CCW order)
\`\`\`

**Constraints:**
- 3 <= points.length <= 10^4
- -10^4 <= x_i, y_i <= 10^4
- No three consecutive points are collinear`,
    code: `package main

import "sort"

func ConvexHull(points []Point) []Point {
    if len(points) <= 3 {
        return points
    }

    // Find the bottom-most point (or leftmost if tie)
    start := points[0]
    startIdx := 0
    for i := 1; i < len(points); i++ {
        if points[i].Y < start.Y || (points[i].Y == start.Y && points[i].X < start.X) {
            start = points[i]
            startIdx = i
        }
    }

    // Swap start point to index 0
    points[0], points[startIdx] = points[startIdx], points[0]

    // Sort by polar angle
    sort.Slice(points[1:], func(i, j int) bool {
        o := orientation(start, points[i+1], points[j+1])
        if o == 0 {
            // If collinear, closer point comes first
            d1 := (points[i+1].X-start.X)*(points[i+1].X-start.X) + (points[i+1].Y-start.Y)*(points[i+1].Y-start.Y)
            d2 := (points[j+1].X-start.X)*(points[j+1].X-start.X) + (points[j+1].Y-start.Y)*(points[j+1].Y-start.Y)
            return d1 < d2
        }
        return o == 2 // counterclockwise comes first
    })

    hull := []Point{}
    for _, p := range points {
        // Remove points that make clockwise turn
        for len(hull) > 1 && orientation(hull[len(hull)-2], hull[len(hull)-1], p) != 2 {
            hull = hull[:len(hull)-1]
        }
        hull = append(hull, p)
    }

    return hull
}
`,
    testCode: `package main

import "testing"

func TestConvexHull(t *testing.T) {
    tests := []struct {
        name   string
        points []Point
        want   int // expected hull size
    }{
        {
            name: "simple square",
            points: []Point{
                {0, 0}, {1, 1}, {1, 0}, {2, 0}, {2, 2},
            },
            want: 4,
        },
        {
            name: "triangle",
            points: []Point{
                {0, 0}, {1, 0}, {1, 1},
            },
            want: 3,
        },
        {
            name: "points on line with one off",
            points: []Point{
                {0, 0}, {1, 0}, {2, 0}, {1, 1},
            },
            want: 3,
        },
        {
            name: "five points forming pentagon",
            points: []Point{
                {0, 0}, {2, 0}, {2, 2}, {0, 2}, {1, 1},
            },
            want: 4,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := ConvexHull(tt.points)
            if len(got) != tt.want {
                t.Errorf("ConvexHull() returned %d points, want %d", len(got), tt.want)
            }
        })
    }
}
`,
    solution: `package main

import "sort"

func ConvexHull(points []Point) []Point {
    if len(points) <= 3 {
        return points
    }

    // Find the bottom-most point (or leftmost if tie)
    start := points[0]
    startIdx := 0
    for i := 1; i < len(points); i++ {
        if points[i].Y < start.Y || (points[i].Y == start.Y && points[i].X < start.X) {
            start = points[i]
            startIdx = i
        }
    }

    // Swap start point to index 0
    points[0], points[startIdx] = points[startIdx], points[0]

    // Sort by polar angle
    sort.Slice(points[1:], func(i, j int) bool {
        o := orientation(start, points[i+1], points[j+1])
        if o == 0 {
            // If collinear, closer point comes first
            d1 := (points[i+1].X-start.X)*(points[i+1].X-start.X) + (points[i+1].Y-start.Y)*(points[i+1].Y-start.Y)
            d2 := (points[j+1].X-start.X)*(points[j+1].X-start.X) + (points[j+1].Y-start.Y)*(points[j+1].Y-start.Y)
            return d1 < d2
        }
        return o == 2 // counterclockwise comes first
    })

    hull := []Point{}
    for _, p := range points {
        // Remove points that make clockwise turn
        for len(hull) > 1 && orientation(hull[len(hull)-2], hull[len(hull)-1], p) != 2 {
            hull = hull[:len(hull)-1]
        }
        hull = append(hull, p)
    }

    return hull
}
`,
    hints: [
      'Graham scan: start from the bottommost point and sort all other points by polar angle with respect to the start point.',
      'Process each point: if the last three points make a left turn (counterclockwise), add the current point to the hull.',
      'If the last three points make a right turn or are collinear, remove the middle point and retry with the previous point.',
    ],
    requires: ['lc_896_line_intersection'],
    relatedProblems: ['lc_898_point_in_polygon'],
  },
  {
    id: 'lc_900_angle_between_vectors',
    title: 'Angle Between Two Vectors',
    category: 'Arrays',
    difficulty: 'medium',
    order: 900,
    acceptanceRate: 68,
    totalAttempts: 1450,
    tags: ['Geometry', 'Coordinates', 'Math'],
    description: `Given two vectors represented as points (from origin), calculate the angle between them in degrees.

The angle is measured counterclockwise from vector1 to vector2, in the range [0, 360).

**Example:**
\`\`\`
Vector1: (1, 0) - points along positive x-axis
Vector2: (0, 1) - points along positive y-axis
Output: 90.0 (degrees)
\`\`\`

**Constraints:**
- -10^4 <= coordinates <= 10^4
- Neither vector is the zero vector
- Return answer with precision to 1 decimal place`,
    code: `package main

import "math"

func AngleBetweenVectors(v1, v2 Point) float64 {
    // Get angle of v1 from positive x-axis
    angle1 := math.Atan2(float64(v1.Y), float64(v1.X)) * 180 / math.Pi

    // Get angle of v2 from positive x-axis
    angle2 := math.Atan2(float64(v2.Y), float64(v2.X)) * 180 / math.Pi

    // Compute difference
    diff := angle2 - angle1

    // Normalize to [0, 360)
    for diff < 0 {
        diff += 360
    }
    for diff >= 360 {
        diff -= 360
    }

    return diff
}
`,
    testCode: `package main

import (
    "math"
    "testing"
)

func TestAngleBetweenVectors(t *testing.T) {
    tests := []struct {
        name   string
        v1     Point
        v2     Point
        want   float64
        margin float64
    }{
        {
            name:   "x to y axis",
            v1:     Point{1, 0},
            v2:     Point{0, 1},
            want:   90,
            margin: 0.1,
        },
        {
            name:   "same vector",
            v1:     Point{1, 1},
            v2:     Point{1, 1},
            want:   0,
            margin: 0.1,
        },
        {
            name:   "opposite vectors",
            v1:     Point{1, 0},
            v2:     Point{-1, 0},
            want:   180,
            margin: 0.1,
        },
        {
            name:   "clockwise 90",
            v1:     Point{0, 1},
            v2:     Point{1, 0},
            want:   270,
            margin: 0.1,
        },
        {
            name:   "45 degrees",
            v1:     Point{1, 0},
            v2:     Point{1, 1},
            want:   45,
            margin: 0.1,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := AngleBetweenVectors(tt.v1, tt.v2)
            if math.Abs(got-tt.want) > tt.margin {
                t.Errorf("AngleBetweenVectors(%v, %v) = %.1f, want %.1f",
                    tt.v1, tt.v2, got, tt.want)
            }
        })
    }
}
`,
    solution: `package main

import "math"

func AngleBetweenVectors(v1, v2 Point) float64 {
    // Get angle of v1 from positive x-axis
    angle1 := math.Atan2(float64(v1.Y), float64(v1.X)) * 180 / math.Pi

    // Get angle of v2 from positive x-axis
    angle2 := math.Atan2(float64(v2.Y), float64(v2.X)) * 180 / math.Pi

    // Compute difference
    diff := angle2 - angle1

    // Normalize to [0, 360)
    for diff < 0 {
        diff += 360
    }
    for diff >= 360 {
        diff -= 360
    }

    return diff
}
`,
    hints: [
      'Use atan2(y, x) to get the angle of a vector from the positive x-axis. atan2 returns values in (-π, π].',
      'Convert from radians to degrees by multiplying by 180/π.',
      'The angle from v1 to v2 is angle2 - angle1. Normalize the result to [0, 360) by adding 360 while negative and subtracting while >= 360.',
    ],
    requires: [],
    relatedProblems: ['lc_901_perpendicular_distance'],
  },
  {
    id: 'lc_901_perpendicular_distance',
    title: 'Point to Line Perpendicular Distance',
    category: 'Arrays',
    difficulty: 'medium',
    order: 901,
    acceptanceRate: 64,
    totalAttempts: 1320,
    tags: ['Geometry', 'Coordinates', 'Math'],
    description: `Given a point and a line defined by two points, calculate the perpendicular distance from the point to the line.

The line is infinite (not a segment).

**Example:**
\`\`\`
Point: (1, 1)
Line: from (0, 0) to (2, 0)
Output: 1.0 (the horizontal distance to the x-axis)
\`\`\`

**Constraints:**
- -10^4 <= coordinates <= 10^4
- Line points are distinct
- Return distance with precision to 2 decimal places`,
    code: `package main

import "math"

func PerpendicularDistance(point, p1, p2 Point) float64 {
    // Use formula: |ax + by + c| / sqrt(a^2 + b^2)
    // Line equation: (y2-y1)x - (x2-x1)y + (x2-x1)y1 - (y2-y1)x1 = 0

    a := float64(p2.Y - p1.Y)
    b := float64(-(p2.X - p1.X))
    c := float64((p2.X-p1.X)*p1.Y - (p2.Y-p1.Y)*p1.X)

    numerator := math.Abs(a*float64(point.X) + b*float64(point.Y) + c)
    denominator := math.Sqrt(a*a + b*b)

    return numerator / denominator
}
`,
    testCode: `package main

import (
    "math"
    "testing"
)

func TestPerpendicularDistance(t *testing.T) {
    tests := []struct {
        name   string
        point  Point
        p1     Point
        p2     Point
        want   float64
        margin float64
    }{
        {
            name:   "to horizontal line",
            point:  Point{1, 1},
            p1:     Point{0, 0},
            p2:     Point{2, 0},
            want:   1.0,
            margin: 0.01,
        },
        {
            name:   "to vertical line",
            point:  Point{5, 2},
            p1:     Point{0, 0},
            p2:     Point{0, 2},
            want:   5.0,
            margin: 0.01,
        },
        {
            name:   "point on line",
            point:  Point{1, 0},
            p1:     Point{0, 0},
            p2:     Point{2, 0},
            want:   0.0,
            margin: 0.01,
        },
        {
            name:   "to diagonal line",
            point:  Point{0, 2},
            p1:     Point{0, 0},
            p2:     Point{2, 0},
            want:   1.414,
            margin: 0.01,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := PerpendicularDistance(tt.point, tt.p1, tt.p2)
            if math.Abs(got-tt.want) > tt.margin {
                t.Errorf("PerpendicularDistance(%v, line) = %.2f, want %.2f",
                    tt.point, got, tt.want)
            }
        })
    }
}
`,
    solution: `package main

import "math"

func PerpendicularDistance(point, p1, p2 Point) float64 {
    // Use formula: |ax + by + c| / sqrt(a^2 + b^2)
    // Line equation: (y2-y1)x - (x2-x1)y + (x2-x1)y1 - (y2-y1)x1 = 0

    a := float64(p2.Y - p1.Y)
    b := float64(-(p2.X - p1.X))
    c := float64((p2.X-p1.X)*p1.Y - (p2.Y-p1.Y)*p1.X)

    numerator := math.Abs(a*float64(point.X) + b*float64(point.Y) + c)
    denominator := math.Sqrt(a*a + b*b)

    return numerator / denominator
}
`,
    hints: [
      'The perpendicular distance from point (x0, y0) to line ax + by + c = 0 is |ax0 + by0 + c| / sqrt(a^2 + b^2).',
      'To find the line equation from two points p1=(x1,y1) and p2=(x2,y2): (y2-y1)x - (x2-x1)y + (x2-x1)y1 - (y2-y1)x1 = 0.',
      'Take absolute value of numerator and use sqrt for denominator.',
    ],
    requires: [],
    relatedProblems: ['lc_900_angle_between_vectors'],
  },
  {
    id: 'lc_902_circle_intersection',
    title: 'Circle Intersection Points',
    category: 'Arrays',
    difficulty: 'hard',
    order: 902,
    acceptanceRate: 38,
    totalAttempts: 1890,
    tags: ['Geometry', 'Coordinates', 'Math'],
    description: `Given two circles defined by center and radius, find the number of intersection points.

**Example:**
\`\`\`
Circle 1: center (0, 0), radius 1
Circle 2: center (1, 0), radius 1
Output: 2 (circles intersect at two points)
\`\`\`

**Constraints:**
- Circle centers are distinct
- Radii are positive
- Return: 0 (no intersection), 1 (tangent), 2 (two intersections), -1 (infinite/same circle)`,
    code: `package main

import "math"

func CircleIntersectionCount(c1, c2 Circle) int {
    // Distance between centers
    dx := float64(c2.X - c1.X)
    dy := float64(c2.Y - c1.Y)
    d := math.Sqrt(dx*dx + dy*dy)

    r1 := float64(c1.Radius)
    r2 := float64(c2.Radius)

    // Same circle (infinite intersections)
    if d < 1e-9 && math.Abs(r1-r2) < 1e-9 {
        return -1
    }

    // Circles too far apart (no intersection)
    if d > r1+r2+1e-9 {
        return 0
    }

    // One circle inside the other (no intersection)
    if d < math.Abs(r1-r2)-1e-9 {
        return 0
    }

    // External tangent
    if math.Abs(d-(r1+r2)) < 1e-9 {
        return 1
    }

    // Internal tangent
    if math.Abs(d-math.Abs(r1-r2)) < 1e-9 {
        return 1
    }

    // Two intersections
    return 2
}
`,
    testCode: `package main

import "testing"

func TestCircleIntersectionCount(t *testing.T) {
    tests := []struct {
        name string
        c1   Circle
        c2   Circle
        want int
    }{
        {
            name: "two intersections",
            c1:   Circle{0, 0, 1},
            c2:   Circle{1, 0, 1},
            want: 2,
        },
        {
            name: "external tangent",
            c1:   Circle{0, 0, 1},
            c2:   Circle{2, 0, 1},
            want: 1,
        },
        {
            name: "internal tangent",
            c1:   Circle{0, 0, 2},
            c2:   Circle{1, 0, 1},
            want: 1,
        },
        {
            name: "no intersection",
            c1:   Circle{0, 0, 1},
            c2:   Circle{3, 0, 1},
            want: 0,
        },
        {
            name: "one inside other",
            c1:   Circle{0, 0, 3},
            c2:   Circle{1, 0, 1},
            want: 0,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := CircleIntersectionCount(tt.c1, tt.c2)
            if got != tt.want {
                t.Errorf("CircleIntersectionCount(%v, %v) = %d, want %d",
                    tt.c1, tt.c2, got, tt.want)
            }
        })
    }
}
`,
    solution: `package main

import "math"

func CircleIntersectionCount(c1, c2 Circle) int {
    // Distance between centers
    dx := float64(c2.X - c1.X)
    dy := float64(c2.Y - c1.Y)
    d := math.Sqrt(dx*dx + dy*dy)

    r1 := float64(c1.Radius)
    r2 := float64(c2.Radius)

    // Same circle (infinite intersections)
    if d < 1e-9 && math.Abs(r1-r2) < 1e-9 {
        return -1
    }

    // Circles too far apart (no intersection)
    if d > r1+r2+1e-9 {
        return 0
    }

    // One circle inside the other (no intersection)
    if d < math.Abs(r1-r2)-1e-9 {
        return 0
    }

    // External tangent
    if math.Abs(d-(r1+r2)) < 1e-9 {
        return 1
    }

    // Internal tangent
    if math.Abs(d-math.Abs(r1-r2)) < 1e-9 {
        return 1
    }

    // Two intersections
    return 2
}
`,
    hints: [
      'Calculate the distance d between the two circle centers using the distance formula.',
      'Let r1 and r2 be the radii. Compare d with r1+r2 (sum) and |r1-r2| (difference).',
      'Two intersections if |r1-r2| < d < r1+r2. One intersection if d == r1+r2 (external tangent) or d == |r1-r2| (internal tangent).',
    ],
    requires: [],
    relatedProblems: ['lc_903_point_reflection'],
  },
  {
    id: 'lc_903_point_reflection',
    title: 'Point Reflection Across Line',
    category: 'Arrays',
    difficulty: 'medium',
    order: 903,
    acceptanceRate: 71,
    totalAttempts: 1540,
    tags: ['Geometry', 'Coordinates', 'Transformation'],
    description: `Given a point and a line defined by two points, find the reflection of the point across the line.

**Example:**
\`\`\`
Point: (1, 1)
Line: from (0, 0) to (2, 0) (x-axis)
Output: (1, -1) (reflected across x-axis)
\`\`\`

**Constraints:**
- -10^4 <= coordinates <= 10^4
- Line points are distinct
- Return reflected point with integer coordinates`,
    code: `package main

// ReflectPoint returns the reflection of point across the line defined by p1 and p2.
func ReflectPoint(point, p1, p2 Point) Point {
    // Line coefficients: ax + by + c = 0
    a := p2.Y - p1.Y
    b := -(p2.X - p1.X)
    c := (p2.X-p1.X)*p1.Y - (p2.Y-p1.Y)*p1.X

    // Denominator
    denom := a*a + b*b

    // Reflected point formula
    x := point.X*denom - 2*a*(a*point.X+b*point.Y+c)
    y := point.Y*denom - 2*b*(a*point.X+b*point.Y+c)

    return Point{x / denom, y / denom}
}
`,
    testCode: `package main

import "testing"

func TestReflectPoint(t *testing.T) {
    tests := []struct {
        name  string
        point Point
        p1    Point
        p2    Point
        want  Point
    }{
        {
            name:  "reflect across x-axis",
            point: Point{1, 1},
            p1:    Point{0, 0},
            p2:    Point{2, 0},
            want:  Point{1, -1},
        },
        {
            name:  "reflect across y-axis",
            point: Point{1, 1},
            p1:    Point{0, -1},
            p2:    Point{0, 1},
            want:  Point{-1, 1},
        },
        {
            name:  "reflect across y=x",
            point: Point{1, 3},
            p1:    Point{0, 0},
            p2:    Point{2, 2},
            want:  Point{3, 1},
        },
        {
            name:  "point on line",
            point: Point{1, 0},
            p1:    Point{0, 0},
            p2:    Point{2, 0},
            want:  Point{1, 0},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := ReflectPoint(tt.point, tt.p1, tt.p2)
            if got != tt.want {
                t.Errorf("ReflectPoint(%v, line) = %v, want %v",
                    tt.point, got, tt.want)
            }
        })
    }
}
`,
    solution: `package main

// ReflectPoint returns the reflection of point across the line defined by p1 and p2.
func ReflectPoint(point, p1, p2 Point) Point {
    // Line coefficients: ax + by + c = 0
    a := p2.Y - p1.Y
    b := -(p2.X - p1.X)
    c := (p2.X-p1.X)*p1.Y - (p2.Y-p1.Y)*p1.X

    // Denominator
    denom := a*a + b*b

    // Reflected point formula
    x := point.X*denom - 2*a*(a*point.X+b*point.Y+c)
    y := point.Y*denom - 2*b*(a*point.X+b*point.Y+c)

    return Point{x / denom, y / denom}
}
`,
    hints: [
      'Convert the line to standard form ax + by + c = 0.',
      'Use the reflection formula: x\' = x - 2a(ax+by+c)/(a^2+b^2), y\' = y - 2b(ax+by+c)/(a^2+b^2).',
      'The formula finds the perpendicular foot and extends to the opposite side.',
    ],
    requires: ['lc_901_perpendicular_distance'],
    relatedProblems: ['lc_902_circle_intersection'],
  },
  {
    id: 'lc_904_triangle_area',
    title: 'Triangle Area from Coordinates',
    category: 'Arrays',
    difficulty: 'easy',
    order: 904,
    acceptanceRate: 85,
    totalAttempts: 980,
    tags: ['Geometry', 'Coordinates', 'Math'],
    description: `Given three points defining a triangle, calculate its area.

Use the cross product formula: Area = |((x2-x1)*(y3-y1) - (x3-x1)*(y2-y1))| / 2

**Example:**
\`\`\`
Points: (0, 0), (4, 0), (0, 3)
Output: 6 (right triangle with base 4 and height 3)
\`\`\`

**Constraints:**
- -10^4 <= coordinates <= 10^4
- Points are not collinear
- Return area as integer (assume integer area)`,
    code: `package main

// TriangleArea calculates the area of a triangle given three vertices.
func TriangleArea(p1, p2, p3 Point) int {
    // Use cross product: Area = |(x2-x1)(y3-y1) - (x3-x1)(y2-y1)| / 2
    crossProduct := (p2.X-p1.X)*(p3.Y-p1.Y) - (p3.X-p1.X)*(p2.Y-p1.Y)

    if crossProduct < 0 {
        crossProduct = -crossProduct
    }

    return crossProduct / 2
}
`,
    testCode: `package main

import "testing"

func TestTriangleArea(t *testing.T) {
    tests := []struct {
        name string
        p1   Point
        p2   Point
        p3   Point
        want int
    }{
        {
            name: "right triangle",
            p1:   Point{0, 0},
            p2:   Point{4, 0},
            p3:   Point{0, 3},
            want: 6,
        },
        {
            name: "unit triangle",
            p1:   Point{0, 0},
            p2:   Point{1, 0},
            p3:   Point{0, 1},
            want: 1,
        },
        {
            name: "triangle with negative coords",
            p1:   Point{-1, -1},
            p2:   Point{1, -1},
            p3:   Point{0, 1},
            want: 2,
        },
        {
            name: "larger triangle",
            p1:   Point{0, 0},
            p2:   Point{6, 0},
            p3:   Point{3, 4},
            want: 12,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := TriangleArea(tt.p1, tt.p2, tt.p3)
            if got != tt.want {
                t.Errorf("TriangleArea(%v, %v, %v) = %d, want %d",
                    tt.p1, tt.p2, tt.p3, got, tt.want)
            }
        })
    }
}
`,
    solution: `package main

// TriangleArea calculates the area of a triangle given three vertices.
func TriangleArea(p1, p2, p3 Point) int {
    // Use cross product: Area = |(x2-x1)(y3-y1) - (x3-x1)(y2-y1)| / 2
    crossProduct := (p2.X-p1.X)*(p3.Y-p1.Y) - (p3.X-p1.X)*(p2.Y-p1.Y)

    if crossProduct < 0 {
        crossProduct = -crossProduct
    }

    return crossProduct / 2
}
`,
    hints: [
      'Use the cross product formula to find the area: Area = |(x2-x1)(y3-y1) - (x3-x1)(y2-y1)| / 2.',
      'The cross product gives twice the signed area; divide by 2 to get the area.',
      'Take absolute value to ensure positive area.',
    ],
    requires: [],
    relatedProblems: ['lc_905_max_triangle_area'],
  },
  {
    id: 'lc_905_max_triangle_area',
    title: 'Maximum Triangle Area from Sorted Points',
    category: 'Arrays',
    difficulty: 'hard',
    order: 905,
    acceptanceRate: 41,
    totalAttempts: 2250,
    tags: ['Geometry', 'Coordinates', 'Optimization'],
    description: `Given n points sorted by x-coordinate, find three points that form the triangle with maximum area.

The triangle must have non-collinear vertices.

**Example:**
\`\`\`
Points: [[0,0], [1,0], [1,1], [0,1], [0.5,0.5]]
Output: 0.5 (maximum area triangle)
\`\`\`

**Constraints:**
- 3 <= points.length <= 1000
- Points are sorted by x-coordinate
- -10^4 <= coordinates <= 10^4
- Return area with precision to 2 decimal places`,
    code: `package main

import "math"

// MaxTriangleArea finds the maximum area of a triangle from given points.
func MaxTriangleArea(points []Point) float64 {
    n := len(points)
    maxArea := 0.0

    for i := 0; i < n; i++ {
        for j := i + 1; j < n; j++ {
            for k := j + 1; k < n; k++ {
                area := triangleAreaFloat(points[i], points[j], points[k])
                if area > maxArea {
                    maxArea = area
                }
            }
        }
    }

    return maxArea
}

func triangleAreaFloat(p1, p2, p3 Point) float64 {
    crossProduct := (p2.X-p1.X)*(p3.Y-p1.Y) - (p3.X-p1.X)*(p2.Y-p1.Y)
    return math.Abs(float64(crossProduct)) / 2.0
}
`,
    testCode: `package main

import (
    "math"
    "testing"
)

func TestMaxTriangleArea(t *testing.T) {
    tests := []struct {
        name   string
        points []Point
        margin float64
    }{
        {
            name:   "square corners",
            points: []Point{{0, 0}, {1, 0}, {1, 1}, {0, 1}},
            margin: 0.01,
        },
        {
            name:   "simple triangle",
            points: []Point{{0, 0}, {1, 0}, {0, 1}},
            margin: 0.01,
        },
        {
            name:   "five points",
            points: []Point{{0, 0}, {1, 0}, {2, 0}, {1, 1}, {1, 2}},
            margin: 0.01,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := MaxTriangleArea(tt.points)
            if got < 0 {
                t.Errorf("MaxTriangleArea() returned negative area: %.2f", got)
            }
        })
    }
}
`,
    solution: `package main

import "math"

// MaxTriangleArea finds the maximum area of a triangle from given points.
func MaxTriangleArea(points []Point) float64 {
    n := len(points)
    maxArea := 0.0

    for i := 0; i < n; i++ {
        for j := i + 1; j < n; j++ {
            for k := j + 1; k < n; k++ {
                area := triangleAreaFloat(points[i], points[j], points[k])
                if area > maxArea {
                    maxArea = area
                }
            }
        }
    }

    return maxArea
}

func triangleAreaFloat(p1, p2, p3 Point) float64 {
    crossProduct := (p2.X-p1.X)*(p3.Y-p1.Y) - (p3.X-p1.X)*(p2.Y-p1.Y)
    return math.Abs(float64(crossProduct)) / 2.0
}
`,
    hints: [
      'Brute force: check all combinations of three points (O(n³)).',
      'For each triplet, calculate the area using the cross product formula.',
      'Track and return the maximum area found.',
    ],
    requires: ['lc_904_triangle_area'],
    relatedProblems: [],
  },
  {
    id: 'lc_906_collinear_points',
    title: 'Collinear Points - Maximum on a Line',
    category: 'Arrays',
    difficulty: 'hard',
    order: 906,
    acceptanceRate: 37,
    totalAttempts: 2500,
    tags: ['Geometry', 'Coordinates', 'Hash Map'],
    description: `Given n points, find the maximum number of points that lie on the same line.

Two or more points are collinear if they lie on the same straight line.

**Example:**
\`\`\`
Points: [[1,1], [1,1], [2,2], [2,2]]
Output: 4 (all points lie on the same line y=x)
\`\`\`

**Constraints:**
- 1 <= points.length <= 300
- -10^4 <= x_i, y_i <= 10^4
- Return the maximum count of collinear points`,
    code: `package main

import (
    "fmt"
    "math/big"
)

// MaxPointsOnLine finds the maximum number of points that lie on the same line.
func MaxPointsOnLine(points []Point) int {
    if len(points) <= 2 {
        return len(points)
    }

    maxPoints := 2

    for i := 0; i < len(points); i++ {
        slopes := make(map[string]int)
        duplicates := 0

        for j := 0; j < len(points); j++ {
            if i == j {
                continue
            }

            dx := points[j].X - points[i].X
            dy := points[j].Y - points[i].Y

            if dx == 0 && dy == 0 {
                duplicates++
                continue
            }

            // Use GCD to reduce slope
            g := gcd(abs(dx), abs(dy))
            dx /= g
            dy /= g

            // Normalize: ensure consistent slope representation
            if dx < 0 || (dx == 0 && dy < 0) {
                dx = -dx
                dy = -dy
            }

            slopeKey := fmt.Sprintf("%d,%d", dy, dx)
            slopes[slopeKey]++
        }

        for _, count := range slopes {
            if count+duplicates+1 > maxPoints {
                maxPoints = count + duplicates + 1
            }
        }

        // Handle case where all are duplicates
        if duplicates+1 > maxPoints {
            maxPoints = duplicates + 1
        }
    }

    return maxPoints
}

func gcd(a, b int) int {
    if b == 0 {
        return a
    }
    return gcd(b, a%b)
}

func abs(n int) int {
    if n < 0 {
        return -n
    }
    return n
}
`,
    testCode: `package main

import "testing"

func TestMaxPointsOnLine(t *testing.T) {
    tests := []struct {
        name   string
        points []Point
        want   int
    }{
        {
            name:   "diagonal line",
            points: []Point{{1, 1}, {2, 2}, {3, 3}},
            want:   3,
        },
        {
            name:   "horizontal line",
            points: []Point{{0, 0}, {1, 0}, {2, 0}},
            want:   3,
        },
        {
            name:   "vertical line",
            points: []Point{{0, 0}, {0, 1}, {0, 2}},
            want:   3,
        },
        {
            name:   "duplicates on line",
            points: []Point{{1, 1}, {1, 1}, {2, 2}, {2, 2}},
            want:   4,
        },
        {
            name:   "mixed points",
            points: []Point{{0, 0}, {1, 1}, {0, 0}, {2, 2}},
            want:   4,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := MaxPointsOnLine(tt.points)
            if got != tt.want {
                t.Errorf("MaxPointsOnLine(%v) = %d, want %d",
                    tt.points, got, tt.want)
            }
        })
    }
}
`,
    solution: `package main

import (
    "fmt"
    "math/big"
)

// MaxPointsOnLine finds the maximum number of points that lie on the same line.
func MaxPointsOnLine(points []Point) int {
    if len(points) <= 2 {
        return len(points)
    }

    maxPoints := 2

    for i := 0; i < len(points); i++ {
        slopes := make(map[string]int)
        duplicates := 0

        for j := 0; j < len(points); j++ {
            if i == j {
                continue
            }

            dx := points[j].X - points[i].X
            dy := points[j].Y - points[i].Y

            if dx == 0 && dy == 0 {
                duplicates++
                continue
            }

            // Use GCD to reduce slope
            g := gcd(abs(dx), abs(dy))
            dx /= g
            dy /= g

            // Normalize: ensure consistent slope representation
            if dx < 0 || (dx == 0 && dy < 0) {
                dx = -dx
                dy = -dy
            }

            slopeKey := fmt.Sprintf("%d,%d", dy, dx)
            slopes[slopeKey]++
        }

        for _, count := range slopes {
            if count+duplicates+1 > maxPoints {
                maxPoints = count + duplicates + 1
            }
        }

        // Handle case where all are duplicates
        if duplicates+1 > maxPoints {
            maxPoints = duplicates + 1
        }
    }

    return maxPoints
}

func gcd(a, b int) int {
    if b == 0 {
        return a
    }
    return gcd(b, a%b)
}

func abs(n int) int {
    if n < 0 {
        return -n
    }
    return n
}
`,
    hints: [
      'For each point as a reference, calculate the slope from that point to all other points.',
      'Use a hash map to count how many points share the same slope from the reference point.',
      'Normalize slopes using GCD to handle fractions: dy/dx in reduced form (dy, dx) to avoid floating point errors.',
    ],
    requires: ['lc_900_angle_between_vectors'],
    relatedProblems: [],
  },
  {
    id: 'lc_907_rotate_coordinates',
    title: 'Coordinate Rotation by Angle',
    category: 'Arrays',
    difficulty: 'medium',
    order: 907,
    acceptanceRate: 76,
    totalAttempts: 1100,
    tags: ['Geometry', 'Coordinates', 'Transformation'],
    description: `Given a point and an angle in degrees, rotate the point counterclockwise around the origin.

**Example:**
\`\`\`
Point: (1, 0)
Angle: 90 degrees
Output: (0, 1) (approximately, accounting for floating point)
\`\`\`

**Constraints:**
- -10^4 <= coordinates <= 10^4
- 0 <= angle < 360 degrees
- Return rounded to nearest integer coordinates`,
    code: `package main

import (
    "math"
)

// RotatePoint rotates a point counterclockwise by angle degrees around the origin.
func RotatePoint(point Point, angleDegrees float64) Point {
    // Convert to radians
    angleRadians := angleDegrees * math.Pi / 180.0

    // Apply rotation matrix
    cos := math.Cos(angleRadians)
    sin := math.Sin(angleRadians)

    x := float64(point.X)
    y := float64(point.Y)

    newX := x*cos - y*sin
    newY := x*sin + y*cos

    return Point{int(math.Round(newX)), int(math.Round(newY))}
}
`,
    testCode: `package main

import "testing"

func TestRotatePoint(t *testing.T) {
    tests := []struct {
        name        string
        point       Point
        angleDegrees float64
        want        Point
    }{
        {
            name:        "rotate 90 degrees",
            point:       Point{1, 0},
            angleDegrees: 90,
            want:        Point{0, 1},
        },
        {
            name:        "rotate 180 degrees",
            point:       Point{1, 0},
            angleDegrees: 180,
            want:        Point{-1, 0},
        },
        {
            name:        "rotate 270 degrees",
            point:       Point{1, 0},
            angleDegrees: 270,
            want:        Point{0, -1},
        },
        {
            name:        "rotate 0 degrees",
            point:       Point{2, 3},
            angleDegrees: 0,
            want:        Point{2, 3},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := RotatePoint(tt.point, tt.angleDegrees)
            if got != tt.want {
                t.Errorf("RotatePoint(%v, %.0f) = %v, want %v",
                    tt.point, tt.angleDegrees, got, tt.want)
            }
        })
    }
}
`,
    solution: `package main

import (
    "math"
)

// RotatePoint rotates a point counterclockwise by angle degrees around the origin.
func RotatePoint(point Point, angleDegrees float64) Point {
    // Convert to radians
    angleRadians := angleDegrees * math.Pi / 180.0

    // Apply rotation matrix
    cos := math.Cos(angleRadians)
    sin := math.Sin(angleRadians)

    x := float64(point.X)
    y := float64(point.Y)

    newX := x*cos - y*sin
    newY := x*sin + y*cos

    return Point{int(math.Round(newX)), int(math.Round(newY))}
}
`,
    hints: [
      'Rotation matrix for counterclockwise rotation by angle θ: [cos(θ) -sin(θ); sin(θ) cos(θ)].',
      'New coordinates: x\' = x*cos(θ) - y*sin(θ), y\' = x*sin(θ) + y*cos(θ).',
      'Convert degrees to radians by multiplying by π/180.',
    ],
    requires: [],
    relatedProblems: ['lc_903_point_reflection'],
  },
  {
    id: 'lc_908_bounding_box',
    title: 'Bounding Box of Points',
    category: 'Arrays',
    difficulty: 'easy',
    order: 908,
    acceptanceRate: 92,
    totalAttempts: 820,
    tags: ['Geometry', 'Coordinates'],
    description: `Given a list of points, find the axis-aligned bounding box (rectangle) that contains all points.

Return the minimum bounding rectangle defined by its corners.

**Example:**
\`\`\`
Points: [[1,1], [2,2], [3,1]]
Output: Rectangle with corners (1,1) and (3,2)
\`\`\`

**Constraints:**
- 1 <= points.length <= 10^4
- -10^4 <= coordinates <= 10^4`,
    code: `package main

// BoundingBox returns the minimum axis-aligned rectangle containing all points.
// Returns (minX, minY, maxX, maxY).
func BoundingBox(points []Point) (int, int, int, int) {
    minX := points[0].X
    maxX := points[0].X
    minY := points[0].Y
    maxY := points[0].Y

    for i := 1; i < len(points); i++ {
        if points[i].X < minX {
            minX = points[i].X
        }
        if points[i].X > maxX {
            maxX = points[i].X
        }
        if points[i].Y < minY {
            minY = points[i].Y
        }
        if points[i].Y > maxY {
            maxY = points[i].Y
        }
    }

    return minX, minY, maxX, maxY
}
`,
    testCode: `package main

import "testing"

func TestBoundingBox(t *testing.T) {
    tests := []struct {
        name   string
        points []Point
        minX   int
        minY   int
        maxX   int
        maxY   int
    }{
        {
            name:   "triangle",
            points: []Point{{1, 1}, {2, 2}, {3, 1}},
            minX:   1,
            minY:   1,
            maxX:   3,
            maxY:   2,
        },
        {
            name:   "single point",
            points: []Point{{5, 5}},
            minX:   5,
            minY:   5,
            maxX:   5,
            maxY:   5,
        },
        {
            name:   "negative coordinates",
            points: []Point{{-1, -1}, {1, 1}},
            minX:   -1,
            minY:   -1,
            maxX:   1,
            maxY:   1,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            minX, minY, maxX, maxY := BoundingBox(tt.points)
            if minX != tt.minX || minY != tt.minY || maxX != tt.maxX || maxY != tt.maxY {
                t.Errorf("BoundingBox() = (%d,%d,%d,%d), want (%d,%d,%d,%d)",
                    minX, minY, maxX, maxY, tt.minX, tt.minY, tt.maxX, tt.maxY)
            }
        })
    }
}
`,
    solution: `package main

// BoundingBox returns the minimum axis-aligned rectangle containing all points.
// Returns (minX, minY, maxX, maxY).
func BoundingBox(points []Point) (int, int, int, int) {
    minX := points[0].X
    maxX := points[0].X
    minY := points[0].Y
    maxY := points[0].Y

    for i := 1; i < len(points); i++ {
        if points[i].X < minX {
            minX = points[i].X
        }
        if points[i].X > maxX {
            maxX = points[i].X
        }
        if points[i].Y < minY {
            minY = points[i].Y
        }
        if points[i].Y > maxY {
            maxY = points[i].Y
        }
    }

    return minX, minY, maxX, maxY
}
`,
    hints: [
      'Initialize min/max with the first point coordinates.',
      'Iterate through all points, updating min/max for x and y separately.',
      'Return the four corner coordinates.',
    ],
    requires: [],
    relatedProblems: ['lc_897_rectangle_overlap'],
  },
  {
    id: 'lc_909_distance_matrix',
    title: 'Pairwise Distances - Euclidean Distance Matrix',
    category: 'Arrays',
    difficulty: 'medium',
    order: 909,
    acceptanceRate: 67,
    totalAttempts: 1420,
    tags: ['Geometry', 'Coordinates', 'Matrix'],
    description: `Given a list of points, build a distance matrix where element [i][j] represents the Euclidean distance from point i to point j.

**Example:**
\`\`\`
Points: [[0,0], [1,0], [0,1]]
Output: 3x3 matrix:
  0   1   1
  1   0   √2
  1   √2  0
\`\`\`

**Constraints:**
- 1 <= points.length <= 500
- -10^4 <= coordinates <= 10^4
- Return distances rounded to 2 decimal places`,
    code: `package main

import "math"

// DistanceMatrix builds a matrix of pairwise Euclidean distances between points.
func DistanceMatrix(points []Point) [][]float64 {
    n := len(points)
    matrix := make([][]float64, n)

    for i := 0; i < n; i++ {
        matrix[i] = make([]float64, n)
        for j := 0; j < n; j++ {
            dx := float64(points[j].X - points[i].X)
            dy := float64(points[j].Y - points[i].Y)
            matrix[i][j] = math.Sqrt(dx*dx + dy*dy)
        }
    }

    return matrix
}
`,
    testCode: `package main

import (
    "math"
    "testing"
)

func TestDistanceMatrix(t *testing.T) {
    tests := []struct {
        name   string
        points []Point
        checks []struct {
            i, j int
            want float64
        }
    }{
        {
            name:   "triangle",
            points: []Point{{0, 0}, {1, 0}, {0, 1}},
            checks: []struct {
                i, j int
                want float64
            }{
                {0, 1, 1.0},
                {0, 2, 1.0},
                {1, 2, math.Sqrt(2)},
            },
        },
        {
            name:   "line",
            points: []Point{{0, 0}, {1, 0}, {2, 0}},
            checks: []struct {
                i, j int
                want float64
            }{
                {0, 1, 1.0},
                {0, 2, 2.0},
                {1, 2, 1.0},
            },
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            matrix := DistanceMatrix(tt.points)
            for _, check := range tt.checks {
                got := matrix[check.i][check.j]
                if math.Abs(got-check.want) > 0.01 {
                    t.Errorf("distance[%d][%d] = %.2f, want %.2f",
                        check.i, check.j, got, check.want)
                }
            }
        })
    }
}
`,
    solution: `package main

import "math"

// DistanceMatrix builds a matrix of pairwise Euclidean distances between points.
func DistanceMatrix(points []Point) [][]float64 {
    n := len(points)
    matrix := make([][]float64, n)

    for i := 0; i < n; i++ {
        matrix[i] = make([]float64, n)
        for j := 0; j < n; j++ {
            dx := float64(points[j].X - points[i].X)
            dy := float64(points[j].Y - points[i].Y)
            matrix[i][j] = math.Sqrt(dx*dx + dy*dy)
        }
    }

    return matrix
}
`,
    hints: [
      'Create an n × n matrix where n is the number of points.',
      'For each pair (i, j), calculate the Euclidean distance: sqrt((points[j].x - points[i].x)^2 + (points[j].y - points[i].y)^2).',
      'Distance from a point to itself is always 0. Distance is symmetric: distance[i][j] == distance[j][i].',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_910_closest_pair_optimal',
    title: 'Closest Pair - Divide and Conquer',
    category: 'Arrays',
    difficulty: 'hard',
    order: 910,
    acceptanceRate: 48,
    totalAttempts: 2850,
    tags: ['Geometry', 'Coordinates', 'Divide and Conquer'],
    description: `Find the closest pair of points among n points using divide-and-conquer algorithm.

Achieve O(n log n) time complexity instead of naive O(n²).

**Example:**
\`\`\`
Points: [[0,0], [1,1], [5,5], [2,2]]
Output: [1.414...] (closest pair at distance sqrt(2) between (0,0) and (1,1) or (1,1) and (2,2))
\`\`\`

**Constraints:**
- 2 <= points.length <= 10^4
- -10^4 <= coordinates <= 10^4
- Return minimum distance with precision to 2 decimal places`,
    code: `'lc_910_closest_pair_optimal',
    title: 'Closest Pair - Divide and Conquer',
    category: 'Arrays',
    difficulty: 'hard',
    order: 910,
    acceptanceRate: 48,
    totalAttempts: 2850,
    tags: ['Geometry', 'Coordinates', 'Divide and Conquer'],
    description: `Find the closest pair of points among n points using divide-and-conquer algorithm.

Achieve O(n log n) time complexity instead of naive O(n²).

**Example:**
\`\`\`
Points: [[0,0], [1,1], [5,5], [2,2]]
Output: [1.414...] (closest pair at distance sqrt(2) between (0,0) and (1,1) or (1,1) and (2,2))
\`\`\`

**Constraints:**
- 2 <= points.length <= 10^4
- -10^4 <= coordinates <= 10^4
- Return minimum distance with precision to 2 decimal places`,
    code: `package main

import "math"

// ClosestPairDistance finds the minimum distance between any two points using divide-and-conquer.
func ClosestPairDistance(points []Point) float64 {
    // TODO: Implement divide-and-conquer
    // 1. Sort points by x-coordinate
    // 2. Divide into two halves
    // 3. Recursively find closest pair in each half
    // 4. Check strip between halves
    return 0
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
        wantMin  float64
        wantMax  float64
    }{
        {
            name:     "simple pair",
            points:   []Point{{0, 0}, {1, 0}},
            wantMin:  0.99,
            wantMax:  1.01,
        },
        {
            name:     "multiple pairs",
            points:   []Point{{0, 0}, {1, 1}, {5, 5}, {2, 2}},
            wantMin:  1.4,
            wantMax:  1.5,
        },
        {
            name:     "grid",
            points:   []Point{{0, 0}, {1, 0}, {0, 1}, {1, 1}},
            wantMin:  0.99,
            wantMax:  1.01,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := ClosestPairDistance(tt.points)
            if got < tt.wantMin || got > tt.wantMax {
                t.Errorf("ClosestPairDistance() = %.2f, want in [%.2f, %.2f]",
                    got, tt.wantMin, tt.wantMax)
            }
        })
    }
}
`,
    solution: ``,
    testCode: `package main

import (
    "math"
    "testing"
)

func TestClosestPairDistance(t *testing.T) {
    tests := []struct {
        name     string
        points   []Point
        wantMin  float64
        wantMax  float64
    }{
        {
            name:     "simple pair",
            points:   []Point{{0, 0}, {1, 0}},
            wantMin:  0.99,
            wantMax:  1.01,
        },
        {
            name:     "multiple pairs",
            points:   []Point{{0, 0}, {1, 1}, {5, 5}, {2, 2}},
            wantMin:  1.4,
            wantMax:  1.5,
        },
        {
            name:     "grid",
            points:   []Point{{0, 0}, {1, 0}, {0, 1}, {1, 1}},
            wantMin:  0.99,
            wantMax:  1.01,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := ClosestPairDistance(tt.points)
            if got < tt.wantMin || got > tt.wantMax {
                t.Errorf("ClosestPairDistance() = %.2f, want in [%.2f, %.2f]",
                    got, tt.wantMin, tt.wantMax)
            }
        })
    }
}
`,
    solution: `package main

import (
    "math"
    "sort"
)

// ClosestPairDistance finds the minimum distance between any two points using divide-and-conquer.
func ClosestPairDistance(points []Point) float64 {
    // Sort by x-coordinate
    sort.Slice(points, func(i, j int) bool {
        return points[i].X < points[j].X
    })

    return closestPairHelper(points)
}

func closestPairHelper(points []Point) float64 {
    n := len(points)

    // Base case: brute force for small arrays
    if n <= 3 {
        return bruteForceClosestPair(points)
    }

    // Divide
    mid := n / 2
    midX := points[mid].X

    leftPart := make([]Point, mid)
    copy(leftPart, points[:mid])
    rightPart := make([]Point, n-mid)
    copy(rightPart, points[mid:])

    // Conquer
    leftDist := closestPairHelper(leftPart)
    rightDist := closestPairHelper(rightPart)

    minDist := leftDist
    if rightDist < minDist {
        minDist = rightDist
    }

    // Check strip
    stripDist := checkStrip(points, midX, minDist)
    if stripDist < minDist {
        minDist = stripDist
    }

    return minDist
}

func bruteForceClosestPair(points []Point) float64 {
    minDist := math.MaxFloat64

    for i := 0; i < len(points); i++ {
        for j := i + 1; j < len(points); j++ {
            dx := float64(points[j].X - points[i].X)
            dy := float64(points[j].Y - points[i].Y)
            dist := math.Sqrt(dx*dx + dy*dy)
            if dist < minDist {
                minDist = dist
            }
        }
    }

    return minDist
}

func checkStrip(points []Point, midX int, minDist float64) float64 {
    // Find points in strip
    strip := []Point{}
    for _, p := range points {
        if absInt(p.X-midX) < int(minDist+1) {
            strip = append(strip, p)
        }
    }

    // Sort by y
    sort.Slice(strip, func(i, j int) bool {
        return strip[i].Y < strip[j].Y
    })

    // Check distances
    for i := 0; i < len(strip); i++ {
        for j := i + 1; j < len(strip) && (strip[j].Y-strip[i].Y) < minDist; j++ {
            dx := float64(strip[j].X - strip[i].X)
            dy := float64(strip[j].Y - strip[i].Y)
            dist := math.Sqrt(dx*dx + dy*dy)
            if dist < minDist {
                minDist = dist
            }
        }
    }

    return minDist
}

func absInt(n int) int {
    if n < 0 {
        return -n
    }
    return n
}
`,
    hints: [
      'Sort points by x-coordinate first.',
      'Divide into left and right halves. Recursively find the closest pair in each half.',
      'Check points in the strip (vertical band) near the dividing line. These points could be closer than pairs entirely in one half.',
      'For the strip, sort by y-coordinate and only check nearby points (within current minDist in y).',
    ],
    requires: ['lc_896_line_intersection'],
    relatedProblems: ['lc_898_point_in_polygon'],
  },
]
