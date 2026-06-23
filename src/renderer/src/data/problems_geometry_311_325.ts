import { Problem } from '../types'

/**
 * Coordinate & Geometry Problems 311-325
 * 15 coordinate geometry and spatial computing problems covering:
 * - Point distances and closest pairs
 * - Geometric shapes (rectangles, triangles)
 * - Line operations and reflections
 * - Convex hulls and polygon operations
 * - Point-in-shape tests
 * - Distance queries and range searches
 * - Coordinate transformations
 */
export const PROBLEMS_GEOMETRY_311_325: Problem[] = [
  {
    id: 'lc_311_closest_points',
    title: 'Closest Pair of Points',
    category: 'Arrays',
    difficulty: 'hard',
    order: 311,
    acceptanceRate: 51,
    totalAttempts: 2100,
    tags: ['Geometry', 'Divide and Conquer', 'Sorting'],
    description: `Given an array of points where points[i] = [x_i, y_i] represents a point on the X-Y plane, return the smallest distance between any two distinct points.

The distance between two points [x1, y1] and [x2, y2] is Math.sqrt((x1 - x2)^2 + (y1 - y2)^2).

**Example:**
\`\`\`
Input: points = [[1,1],[0,0],[1,0],[-1,1]]
Output: 1
Explanation: Minimum distance is between [0,0] and [1,0].
\`\`\`

**Constraints:**
- 2 <= points.length <= 10^4
- -10^6 <= x_i, y_i <= 10^6
- All points are distinct.`,
    code: `function closestPair(points: [number, number][]): number {
    // TODO: Find smallest distance between any two points
    // Hint: Consider divide-and-conquer or sorting approach
    return 0
}

// Test
const points: [number, number][] = [[1,1],[0,0],[1,0],[-1,1]]
console.log(closestPair(points))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Closest Pair of Points', () => {
  it('should find minimum distance between points', () => {
    const points: [number, number][] = [[1,1],[0,0],[1,0],[-1,1]]
    expect(closestPair(points)).toBe(1)
  })

  it('should handle two points', () => {
    const points: [number, number][] = [[0,0],[3,4]]
    expect(closestPair(points)).toBe(5)
  })

  it('should handle collinear points', () => {
    const points: [number, number][] = [[0,0],[1,0],[2,0]]
    expect(closestPair(points)).toBe(1)
  })
})`,
    solution: `function closestPair(points: [number, number][]): number {
    let minDist = Infinity

    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const dx = points[i][0] - points[j][0]
            const dy = points[i][1] - points[j][1]
            const dist = Math.sqrt(dx * dx + dy * dy)
            minDist = Math.min(minDist, dist)
        }
    }

    return minDist
}`,
    hints: [
      'Brute force: compare all pairs of points (O(n²)).',
      'For O(n log n): use divide-and-conquer on sorted x-coordinates.',
      'When dividing, only check points within minimum distance of the dividing line.',
    ],
    requires: [],
    relatedProblems: ['lc_312_largest_rectangle', 'lc_316_point_in_triangle'],
  },
  {
    id: 'lc_312_largest_rectangle',
    title: 'Maximal Rectangle Area',
    category: 'Arrays',
    difficulty: 'hard',
    order: 312,
    acceptanceRate: 38,
    totalAttempts: 1800,
    tags: ['Geometry', 'Dynamic Programming', 'Stack'],
    description: `Given an m x n binary matrix filled with '0' and '1', find the area of the largest rectangle containing only '1's.

**Example:**
\`\`\`
Input: matrix = [
  ['1','0','1','0','0'],
  ['1','0','1','1','1'],
  ['1','1','1','1','1'],
  ['1','0','0','1','0']
]
Output: 6
Explanation: The largest rectangle is [1,1,1,1,1,1] with area 6.
\`\`\`

**Constraints:**
- 1 <= m, n <= 200
- matrix[i][j] is '0' or '1'`,
    code: `function maximalRectangle(matrix: string[][]): number {
    if (!matrix.length) return 0

    const heights = new Array(matrix[0].length).fill(0)
    let maxArea = 0

    for (const row of matrix) {
        for (let i = 0; i < row.length; i++) {
            heights[i] = row[i] === '1' ? heights[i] + 1 : 0
        }
        maxArea = Math.max(maxArea, largestRectangleInHistogram(heights))
    }

    return maxArea
}

function largestRectangleInHistogram(heights: number[]): number {
    const stack: number[] = []
    let maxArea = 0

    for (let i = 0; i < heights.length; i++) {
        while (stack.length > 0 && heights[stack[stack.length - 1]] > heights[i]) {
            const h = heights[stack.pop()!]
            const w = stack.length === 0 ? i : i - stack[stack.length - 1] - 1
            maxArea = Math.max(maxArea, h * w)
        }
        stack.push(i)
    }

    while (stack.length > 0) {
        const h = heights[stack.pop()!]
        const w = stack.length === 0 ? heights.length : heights.length - stack[stack.length - 1] - 1
        maxArea = Math.max(maxArea, h * w)
    }

    return maxArea
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Maximal Rectangle Area', () => {
  it('should find largest rectangle', () => {
    const matrix = [
      ['1','0','1','0','0'],
      ['1','0','1','1','1'],
      ['1','1','1','1','1'],
      ['1','0','0','1','0']
    ]
    expect(maximalRectangle(matrix)).toBe(6)
  })

  it('should handle single cell', () => {
    expect(maximalRectangle([['1']])).toBe(1)
  })

  it('should return 0 for all zeros', () => {
    expect(maximalRectangle([['0','0'],['0','0']])).toBe(0)
  })
})`,
    solution: `function maximalRectangle(matrix: string[][]): number {
    if (!matrix.length) return 0

    const heights = new Array(matrix[0].length).fill(0)
    let maxArea = 0

    for (const row of matrix) {
        for (let i = 0; i < row.length; i++) {
            heights[i] = row[i] === '1' ? heights[i] + 1 : 0
        }
        maxArea = Math.max(maxArea, largestRectangleInHistogram(heights))
    }

    return maxArea
}

function largestRectangleInHistogram(heights: number[]): number {
    const stack: number[] = []
    let maxArea = 0

    for (let i = 0; i < heights.length; i++) {
        while (stack.length > 0 && heights[stack[stack.length - 1]] > heights[i]) {
            const h = heights[stack.pop()!]
            const w = stack.length === 0 ? i : i - stack[stack.length - 1] - 1
            maxArea = Math.max(maxArea, h * w)
        }
        stack.push(i)
    }

    while (stack.length > 0) {
        const h = heights[stack.pop()!]
        const w = stack.length === 0 ? heights.length : heights.length - stack[stack.length - 1] - 1
        maxArea = Math.max(maxArea, h * w)
    }

    return maxArea
}`,
    hints: [
      'Treat each row as the base of a histogram.',
      'Build height array: if current cell is 1, increment height; otherwise reset to 0.',
      'Use largest rectangle in histogram algorithm for each row.',
    ],
    requires: ['lc_311_closest_points'],
    relatedProblems: ['lc_313_rectangle_area'],
  },
  {
    id: 'lc_313_rectangle_area',
    title: 'Rectangle Area',
    category: 'Arrays',
    difficulty: 'medium',
    order: 313,
    acceptanceRate: 71,
    totalAttempts: 1200,
    tags: ['Geometry', 'Math'],
    description: `Given the coordinates of two rectangles represented as [x1, y1, x2, y2] where (x1, y1) is the bottom-left corner and (x2, y2) is the top-right corner, return the total area covered by the two rectangles.

The two rectangles may overlap.

**Example:**
\`\`\`
Input: A = [0,0,2,2], B = [1,1,3,3]
Output: 7
Explanation: Area of A = 4, Area of B = 4, Overlap = 1, Total = 7.
\`\`\`

**Constraints:**
- -10^5 <= x1, y1, x2, y2 <= 10^5`,
    code: `function rectangleArea(A: number[], B: number[]): number {
    const areaA = (A[2] - A[0]) * (A[3] - A[1])
    const areaB = (B[2] - B[0]) * (B[3] - B[1])

    // Calculate overlap width and height
    const overlapWidth = Math.max(0, Math.min(A[2], B[2]) - Math.max(A[0], B[0]))
    const overlapHeight = Math.max(0, Math.min(A[3], B[3]) - Math.max(A[1], B[1]))
    const overlap = overlapWidth * overlapHeight

    return areaA + areaB - overlap
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Rectangle Area', () => {
  it('should calculate area of overlapping rectangles', () => {
    expect(rectangleArea([0,0,2,2], [1,1,3,3])).toBe(7)
  })

  it('should handle non-overlapping rectangles', () => {
    expect(rectangleArea([0,0,2,2], [3,3,5,5])).toBe(8)
  })

  it('should handle identical rectangles', () => {
    expect(rectangleArea([0,0,2,2], [0,0,2,2])).toBe(4)
  })
})`,
    solution: `function rectangleArea(A: number[], B: number[]): number {
    const areaA = (A[2] - A[0]) * (A[3] - A[1])
    const areaB = (B[2] - B[0]) * (B[3] - B[1])

    // Calculate overlap width and height
    const overlapWidth = Math.max(0, Math.min(A[2], B[2]) - Math.max(A[0], B[0]))
    const overlapHeight = Math.max(0, Math.min(A[3], B[3]) - Math.max(A[1], B[1]))
    const overlap = overlapWidth * overlapHeight

    return areaA + areaB - overlap
}`,
    hints: [
      'Calculate area of each rectangle.',
      'Calculate overlap width: Math.min(x2_A, x2_B) - Math.max(x1_A, x1_B).',
      'Calculate overlap height similarly.',
      'Total area = area_A + area_B - overlap.',
    ],
    requires: ['lc_312_largest_rectangle'],
    relatedProblems: ['lc_315_line_reflection'],
  },
  {
    id: 'lc_314_line_reflection',
    title: 'Line Reflection',
    category: 'Arrays',
    difficulty: 'medium',
    order: 314,
    acceptanceRate: 38,
    totalAttempts: 1100,
    tags: ['Geometry', 'Hash Map', 'Two Pointers'],
    description: `Given n points on a 2D plane, find if there is such a line parallel to the y-axis that reflects the given points.

The line of reflection should be perpendicular to the x-axis. In other words, each point in the array should have a reflected point where the y-coordinates match and the x-coordinates sum to the same value as the reflection line.

**Example:**
\`\`\`
Input: points = [[1,0],[-1,0],[0,1],[0,-1]]
Output: true
Explanation: Points reflect across the line x = 0.
\`\`\`

**Constraints:**
- 1 <= points.length <= 10^4
- -10^5 <= x_i, y_i <= 10^5`,
    code: `function isReflected(points: [number, number][]): boolean {
    // TODO: Check if points are symmetric about a vertical line
    return false
}

// Test
const points: [number, number][] = [[1,0],[-1,0],[0,1],[0,-1]]
console.log(isReflected(points))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Line Reflection', () => {
  it('should detect reflection across x=0', () => {
    const points: [number, number][] = [[1,0],[-1,0],[0,1],[0,-1]]
    expect(isReflected(points)).toBe(true)
  })

  it('should detect reflection across x=1', () => {
    const points: [number, number][] = [[0,0],[2,0],[0,1],[2,1]]
    expect(isReflected(points)).toBe(true)
  })

  it('should return false for non-symmetric points', () => {
    const points: [number, number][] = [[1,1],[-1,1]]
    expect(isReflected(points)).toBe(false)
  })
})`,
    solution: `function isReflected(points: [number, number][]): boolean {
    if (points.length <= 1) return true

    const set = new Set<string>()
    let minX = Infinity
    let maxX = -Infinity

    for (const [x, y] of points) {
        set.add(\`\${x},\${y}\`)
        minX = Math.min(minX, x)
        maxX = Math.max(maxX, x)
    }

    const sum = minX + maxX

    for (const [x, y] of points) {
        if (!set.has(\`\${sum - x},\${y}\`)) {
            return false
        }
    }

    return true
}`,
    hints: [
      'The reflection line is at x = (minX + maxX) / 2.',
      'For each point (x, y), there must be a corresponding point (sum - x, y) where sum = minX + maxX.',
      'Use a set to store all points for O(1) lookup.',
    ],
    requires: ['lc_313_rectangle_area'],
    relatedProblems: ['lc_316_point_in_triangle'],
  },
  {
    id: 'lc_315_convex_hull',
    title: 'Convex Hull',
    category: 'Arrays',
    difficulty: 'hard',
    order: 315,
    acceptanceRate: 42,
    totalAttempts: 1600,
    tags: ['Geometry', 'Sorting', 'Stack'],
    description: `Given a set of points on a 2D plane, find the convex hull of these points. The convex hull is the smallest convex polygon that contains all the points.

Return the points in counterclockwise order.

**Example:**
\`\`\`
Input: points = [[1,1],[1,0],[0,0],[0,1]]
Output: [[0,0],[1,0],[1,1],[0,1]]
\`\`\`

**Constraints:**
- 1 <= points.length <= 10^4
- -10^4 <= x_i, y_i <= 10^4`,
    code: `function convexHull(points: [number, number][]): [number, number][] {
    if (points.length <= 2) return points

    // Sort by x, then by y
    points.sort((a, b) => a[0] === b[0] ? a[1] - b[1] : a[0] - b[0])

    function cross(o: [number, number], a: [number, number], b: [number, number]): number {
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    }

    // Build lower hull
    const lower: [number, number][] = []
    for (const p of points) {
        while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
            lower.pop()
        }
        lower.push(p)
    }

    // Build upper hull
    const upper: [number, number][] = []
    for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i]
        while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
            upper.pop()
        }
        upper.push(p)
    }

    return lower.concat(upper.slice(1, upper.length - 1))
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Convex Hull', () => {
  it('should find convex hull of square', () => {
    const points: [number, number][] = [[1,1],[1,0],[0,0],[0,1]]
    const hull = convexHull(points)
    expect(hull.length).toBe(4)
  })

  it('should handle points in line', () => {
    const points: [number, number][] = [[0,0],[1,1],[2,2]]
    const hull = convexHull(points)
    expect(hull.length).toBe(2)
  })

  it('should handle single point', () => {
    const points: [number, number][] = [[0,0]]
    expect(convexHull(points).length).toBeGreaterThanOrEqual(1)
  })
})`,
    solution: `function convexHull(points: [number, number][]): [number, number][] {
    if (points.length <= 2) return points

    // Sort by x, then by y
    points.sort((a, b) => a[0] === b[0] ? a[1] - b[1] : a[0] - b[0])

    function cross(o: [number, number], a: [number, number], b: [number, number]): number {
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    }

    // Build lower hull
    const lower: [number, number][] = []
    for (const p of points) {
        while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
            lower.pop()
        }
        lower.push(p)
    }

    // Build upper hull
    const upper: [number, number][] = []
    for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i]
        while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
            upper.pop()
        }
        upper.push(p)
    }

    return lower.concat(upper.slice(1, upper.length - 1))
}`,
    hints: [
      'Use Andrew\'s monotone chain algorithm.',
      'Sort points by x-coordinate.',
      'Build lower hull from left to right.',
      'Build upper hull from right to left.',
      'Use cross product to determine if points turn left or right.',
    ],
    requires: ['lc_314_line_reflection'],
    relatedProblems: ['lc_316_point_in_triangle'],
  },
  {
    id: 'lc_316_point_in_triangle',
    title: 'Point in Triangle',
    category: 'Arrays',
    difficulty: 'medium',
    order: 316,
    acceptanceRate: 58,
    totalAttempts: 900,
    tags: ['Geometry', 'Math'],
    description: `Given three points representing a triangle and a test point, determine if the test point lies inside the triangle (including edges).

Use the concept that a point is inside a triangle if it's on the same side of all three edges.

**Example:**
\`\`\`
Input: triangle = [[0,0],[0,1],[1,0]], point = [0.25,0.25]
Output: true
\`\`\`

**Constraints:**
- Triangle vertices and test point have coordinates between -10^4 and 10^4`,
    code: `function pointInTriangle(triangle: [number, number][], point: [number, number]): boolean {
    const [a, b, c] = triangle
    const [px, py] = point

    function sign(p1: [number, number], p2: [number, number], p3: [number, number]): number {
        return (p1[0] - p3[0]) * (p2[1] - p3[1]) - (p2[0] - p3[0]) * (p1[1] - p3[1])
    }

    const d1 = sign(point, a, b)
    const d2 = sign(point, b, c)
    const d3 = sign(point, c, a)

    const hasNeg = (d1 < 0) || (d2 < 0) || (d3 < 0)
    const hasPos = (d1 > 0) || (d2 > 0) || (d3 > 0)

    return !(hasNeg && hasPos)
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Point in Triangle', () => {
  it('should detect point inside triangle', () => {
    const triangle: [number, number][] = [[0,0],[0,1],[1,0]]
    expect(pointInTriangle(triangle, [0.25,0.25])).toBe(true)
  })

  it('should detect point outside triangle', () => {
    const triangle: [number, number][] = [[0,0],[0,1],[1,0]]
    expect(pointInTriangle(triangle, [1,1])).toBe(false)
  })

  it('should detect point on edge', () => {
    const triangle: [number, number][] = [[0,0],[1,0],[0,1]]
    expect(pointInTriangle(triangle, [0.5,0])).toBe(true)
  })
})`,
    solution: `function pointInTriangle(triangle: [number, number][], point: [number, number]): boolean {
    const [a, b, c] = triangle
    const [px, py] = point

    function sign(p1: [number, number], p2: [number, number], p3: [number, number]): number {
        return (p1[0] - p3[0]) * (p2[1] - p3[1]) - (p2[0] - p3[0]) * (p1[1] - p3[1])
    }

    const d1 = sign(point, a, b)
    const d2 = sign(point, b, c)
    const d3 = sign(point, c, a)

    const hasNeg = (d1 < 0) || (d2 < 0) || (d3 < 0)
    const hasPos = (d1 > 0) || (d2 > 0) || (d3 > 0)

    return !(hasNeg && hasPos)
}`,
    hints: [
      'Use the sign of cross products to determine point position relative to each edge.',
      'A point is inside if it has the same orientation with respect to all three edges.',
      'Same orientation means all cross products have the same sign (or zero).',
    ],
    requires: ['lc_315_convex_hull'],
    relatedProblems: ['lc_317_point_in_polygon'],
  },
  {
    id: 'lc_317_k_closest',
    title: 'K Closest Points to Origin',
    category: 'Arrays',
    difficulty: 'medium',
    order: 317,
    acceptanceRate: 65,
    totalAttempts: 2400,
    tags: ['Geometry', 'Heap', 'Sorting'],
    description: `Given an array of points where points[i] = [x_i, y_i] represents a point on the X-Y plane and an integer k, return the k points closest to the origin (0, 0).

The distance between two points on the X-Y plane is the Euclidean distance.

**Example:**
\`\`\`
Input: points = [[1,3],[-2,2]], k = 1
Output: [[-2,2]]
Explanation: Distance to [1,3] is sqrt(10), distance to [-2,2] is sqrt(8).
\`\`\`

**Constraints:**
- 1 <= k <= points.length <= 10^4
- -10^4 <= x_i, y_i <= 10^4`,
    code: `function kClosest(points: [number, number][], k: number): [number, number][] {
    // TODO: Return k closest points to origin
    // Hint: Use min heap or quickselect
    return []
}

// Test
const points: [number, number][] = [[1,3],[-2,2]]
console.log(kClosest(points, 1))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('K Closest Points to Origin', () => {
  it('should return k closest points', () => {
    const points: [number, number][] = [[1,3],[-2,2]]
    const result = kClosest(points, 1)
    expect(result).toEqual([[-2,2]])
  })

  it('should handle all points', () => {
    const points: [number, number][] = [[3,3],[5,-1],[-2,4]]
    const result = kClosest(points, 3)
    expect(result.length).toBe(3)
  })

  it('should handle origin point', () => {
    const points: [number, number][] = [[0,0],[1,1],[2,2]]
    const result = kClosest(points, 1)
    expect(result).toEqual([[0,0]])
  })
})`,
    solution: `function kClosest(points: [number, number][], k: number): [number, number][] {
    points.sort((a, b) => {
        const distA = a[0] * a[0] + a[1] * a[1]
        const distB = b[0] * b[0] + b[1] * b[1]
        return distA - distB
    })

    return points.slice(0, k)
}`,
    hints: [
      'Sort points by squared distance to avoid computing sqrt.',
      'Return the first k points after sorting.',
      'For optimal O(n) solution, use quickselect algorithm.',
    ],
    requires: ['lc_316_point_in_triangle'],
    relatedProblems: ['lc_318_3sum_closest'],
  },
  {
    id: 'lc_318_valid_triangle',
    title: 'Valid Triangle Number',
    category: 'Arrays',
    difficulty: 'medium',
    order: 318,
    acceptanceRate: 54,
    totalAttempts: 1300,
    tags: ['Geometry', 'Sorting', 'Two Pointers'],
    description: `Given an integer array nums, return the number of triplets chosen from the array that can make triangles, provided the sum of any two sides of a triangle must be greater than the remaining side.

**Example:**
\`\`\`
Input: nums = [2,2,3,4]
Output: 3
Explanation: Valid triangles are [2,3,4], [2,2,3], [2,2,4].
\`\`\`

**Constraints:**
- 1 <= nums.length <= 1000
- 0 <= nums[i] <= 1000`,
    code: `function triangleNumber(nums: number[]): number {
    nums.sort((a, b) => a - b)
    let count = 0

    for (let i = nums.length - 1; i >= 2; i--) {
        let left = 0
        let right = i - 1

        while (left < right) {
            if (nums[left] + nums[right] > nums[i]) {
                count += right - left
                right--
            } else {
                left++
            }
        }
    }

    return count
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Valid Triangle Number', () => {
  it('should count valid triangles', () => {
    expect(triangleNumber([2,2,3,4])).toBe(3)
  })

  it('should handle no valid triangles', () => {
    expect(triangleNumber([0,0,0])).toBe(0)
  })

  it('should handle single element', () => {
    expect(triangleNumber([1])).toBe(0)
  })
})`,
    solution: `function triangleNumber(nums: number[]): number {
    nums.sort((a, b) => a - b)
    let count = 0

    for (let i = nums.length - 1; i >= 2; i--) {
        let left = 0
        let right = i - 1

        while (left < right) {
            if (nums[left] + nums[right] > nums[i]) {
                count += right - left
                right--
            } else {
                left++
            }
        }
    }

    return count
}`,
    hints: [
      'Sort the array.',
      'Fix the largest side and use two pointers for the other two sides.',
      'If nums[left] + nums[right] > nums[i], all pairs from left to right work.',
    ],
    requires: ['lc_317_k_closest'],
    relatedProblems: ['lc_316_point_in_triangle'],
  },
  {
    id: 'lc_319_distance_queries',
    title: 'Distance Queries in Tree',
    category: 'Arrays',
    difficulty: 'hard',
    order: 319,
    acceptanceRate: 48,
    totalAttempts: 1400,
    tags: ['Geometry', 'Tree', 'LCA', 'Distance'],
    description: `You have an unweighted directed tree with n nodes labeled from 1 to n. You are given an integer n and a list of edges where edges[i] = [u, v] means there is a directed edge from u to v.

You need to answer q queries of the form: what is the distance between node a and node b?

**Example:**
\`\`\`
Input: n = 5, edges = [[1,2],[2,3],[1,4],[4,5]], queries = [[5,3],[3,4],[2,3],[3,2]]
Output: [4,2,1,3]
\`\`\`

**Constraints:**
- 1 <= n <= 10^5
- edges.length == n - 1`,
    code: `function distanceQueries(n: number, edges: [number, number][], queries: [number, number][]): number[] {
    const adj: number[][] = Array.from({ length: n + 1 }, () => [])

    for (const [u, v] of edges) {
        adj[u].push(v)
        adj[v].push(u)
    }

    function bfs(start: number, end: number): number {
        if (start === end) return 0

        const visited = new Set<number>([start])
        const queue: [number, number][] = [[start, 0]]
        let head = 0

        while (head < queue.length) {
            const [node, dist] = queue[head++]

            for (const neighbor of adj[node]) {
                if (neighbor === end) return dist + 1
                if (!visited.has(neighbor)) {
                    visited.add(neighbor)
                    queue.push([neighbor, dist + 1])
                }
            }
        }

        return -1
    }

    return queries.map(([a, b]) => bfs(a, b))
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Distance Queries in Tree', () => {
  it('should answer distance queries', () => {
    const edges: [number, number][] = [[1,2],[2,3],[1,4],[4,5]]
    const queries: [number, number][] = [[5,3],[3,4],[2,3],[3,2]]
    const result = distanceQueries(5, edges, queries)
    expect(result).toEqual([4,2,1,3])
  })

  it('should handle linear tree', () => {
    const edges: [number, number][] = [[1,2],[2,3],[3,4]]
    const result = distanceQueries(4, edges, [[1,4]])
    expect(result[0]).toBe(3)
  })
})`,
    solution: `function distanceQueries(n: number, edges: [number, number][], queries: [number, number][]): number[] {
    const adj: number[][] = Array.from({ length: n + 1 }, () => [])

    for (const [u, v] of edges) {
        adj[u].push(v)
        adj[v].push(u)
    }

    function bfs(start: number, end: number): number {
        if (start === end) return 0

        const visited = new Set<number>([start])
        const queue: [number, number][] = [[start, 0]]
        let head = 0

        while (head < queue.length) {
            const [node, dist] = queue[head++]

            for (const neighbor of adj[node]) {
                if (neighbor === end) return dist + 1
                if (!visited.has(neighbor)) {
                    visited.add(neighbor)
                    queue.push([neighbor, dist + 1])
                }
            }
        }

        return -1
    }

    return queries.map(([a, b]) => bfs(a, b))
}`,
    hints: [
      'Build an adjacency list from edges.',
      'For each query, use BFS to find the shortest path.',
      'In a tree, there\'s only one path between any two nodes.',
    ],
    requires: ['lc_318_valid_triangle'],
    relatedProblems: ['lc_320_distance_to_cycle'],
  },
  {
    id: 'lc_320_polygon_area',
    title: 'Polygon Area',
    category: 'Arrays',
    difficulty: 'medium',
    order: 320,
    acceptanceRate: 62,
    totalAttempts: 850,
    tags: ['Geometry', 'Math', 'Shoelace Formula'],
    description: `Given an array of points representing the vertices of a polygon in order, calculate the area of the polygon using the shoelace formula.

The shoelace formula: Area = 0.5 * |Σ(x_i * y_(i+1) - x_(i+1) * y_i)|

**Example:**
\`\`\`
Input: points = [[0,0],[4,0],[4,3],[0,3]]
Output: 12
\`\`\`

**Constraints:**
- 3 <= points.length <= 10^4
- -10^4 <= x_i, y_i <= 10^4`,
    code: `function polygonArea(points: [number, number][]): number {
    // TODO: Calculate polygon area using shoelace formula
    return 0
}

// Test
const points: [number, number][] = [[0,0],[4,0],[4,3],[0,3]]
console.log(polygonArea(points))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Polygon Area', () => {
  it('should calculate area of rectangle', () => {
    const points: [number, number][] = [[0,0],[4,0],[4,3],[0,3]]
    expect(polygonArea(points)).toBe(12)
  })

  it('should calculate area of triangle', () => {
    const points: [number, number][] = [[0,0],[3,0],[0,4]]
    expect(polygonArea(points)).toBe(6)
  })

  it('should handle unit square', () => {
    const points: [number, number][] = [[0,0],[1,0],[1,1],[0,1]]
    expect(polygonArea(points)).toBe(1)
  })
})`,
    solution: `function polygonArea(points: [number, number][]): number {
    let area = 0

    for (let i = 0; i < points.length; i++) {
        const [x1, y1] = points[i]
        const [x2, y2] = points[(i + 1) % points.length]
        area += x1 * y2 - x2 * y1
    }

    return Math.abs(area) / 2
}`,
    hints: [
      'Use the shoelace formula (also known as Gauss area formula).',
      'For each consecutive pair of vertices, compute x_i * y_(i+1) - x_(i+1) * y_i.',
      'Sum all terms and take absolute value, then divide by 2.',
    ],
    requires: ['lc_319_distance_queries'],
    relatedProblems: ['lc_315_convex_hull'],
  },
  {
    id: 'lc_321_vertical_distance',
    title: 'Vertical Order Traversal',
    category: 'Arrays',
    difficulty: 'hard',
    order: 321,
    acceptanceRate: 33,
    totalAttempts: 1100,
    tags: ['Geometry', 'Tree', 'Sorting'],
    description: `Given the root of a binary tree, calculate the vertical order traversal of the tree.

For each column index, collect all values at that column from top to bottom. If two nodes are at the same position (column and row), sort by value.

**Example:**
\`\`\`
Input: root = [3,9,20,null,null,15,7]
Output: [[9],[3,15],[20],[7]]
\`\`\`

**Constraints:**
- Number of nodes in the tree is in range [0, 100]
- -100 <= Node.val <= 100`,
    code: `interface TreeNode {
  val: number
  left?: TreeNode
  right?: TreeNode
}

function verticalOrder(root: TreeNode | null): number[][] {
    if (!root) return []

    const map = new Map<number, number[]>()
    const queue: [TreeNode | undefined, number][] = [[root, 0]]
    let head = 0

    while (head < queue.length) {
        const [node, col] = queue[head++]

        if (!node) continue

        if (!map.has(col)) {
            map.set(col, [])
        }
        map.get(col)!.push(node.val)

        queue.push([node.left, col - 1])
        queue.push([node.right, col + 1])
    }

    const cols = Array.from(map.keys()).sort((a, b) => a - b)
    return cols.map(col => map.get(col)!)
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Vertical Order Traversal', () => {
  it('should return vertical order', () => {
    const root = {
      val: 3,
      left: { val: 9 },
      right: { val: 20, left: { val: 15 }, right: { val: 7 } }
    }
    const result = verticalOrder(root)
    expect(result.length).toBeGreaterThan(0)
  })

  it('should handle single node', () => {
    const result = verticalOrder({ val: 1 })
    expect(result).toEqual([[1]])
  })
})`,
    solution: `interface TreeNode {
  val: number
  left?: TreeNode
  right?: TreeNode
}

function verticalOrder(root: TreeNode | null): number[][] {
    if (!root) return []

    const map = new Map<number, number[]>()
    const queue: [TreeNode | undefined, number][] = [[root, 0]]
    let head = 0

    while (head < queue.length) {
        const [node, col] = queue[head++]

        if (!node) continue

        if (!map.has(col)) {
            map.set(col, [])
        }
        map.get(col)!.push(node.val)

        queue.push([node.left, col - 1])
        queue.push([node.right, col + 1])
    }

    const cols = Array.from(map.keys()).sort((a, b) => a - b)
    return cols.map(col => map.get(col)!)
}`,
    hints: [
      'Use BFS to traverse the tree level by level.',
      'Track the column index of each node (left child = col - 1, right child = col + 1).',
      'Group nodes by column index and sort.',
    ],
    requires: ['lc_320_polygon_area'],
    relatedProblems: [],
  },
  {
    id: 'lc_322_coordinate_compress',
    title: 'Coordinate Compression',
    category: 'Arrays',
    difficulty: 'medium',
    order: 322,
    acceptanceRate: 71,
    totalAttempts: 780,
    tags: ['Geometry', 'Sorting', 'Coordinate Systems'],
    description: `Given a list of coordinates, perform coordinate compression by mapping each unique coordinate value to a smaller range while preserving relative order.

**Example:**
\`\`\`
Input: coordinates = [[3,5],[1,2],[7,8],[1,9],[3,5]]
Output: Map {3 -> 1, 5 -> 2, 1 -> 0, 2 -> 1, 7 -> 2, 8 -> 3, 9 -> 3}
Explanation: Each unique coordinate maps to indices 0-3.
\`\`\`

**Constraints:**
- 1 <= coordinates.length <= 10^5`,
    code: `function coordinateCompress(coordinates: [number, number][]): Map<number, number> {
    // TODO: Compress coordinates to smaller range
    return new Map()
}

// Test
const coords: [number, number][] = [[3,5],[1,2],[7,8],[1,9],[3,5]]
console.log(coordinateCompress(coords))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Coordinate Compression', () => {
  it('should compress coordinates', () => {
    const coords: [number, number][] = [[3,5],[1,2],[7,8],[1,9],[3,5]]
    const result = coordinateCompress(coords)
    expect(result.size).toBeGreaterThan(0)
  })

  it('should preserve order', () => {
    const coords: [number, number][] = [[1,1],[2,2],[3,3]]
    const result = coordinateCompress(coords)
    expect(result.get(1)! < result.get(2)!)
  })
})`,
    solution: `function coordinateCompress(coordinates: [number, number][]): Map<number, number> {
    const allValues = new Set<number>()

    for (const [x, y] of coordinates) {
        allValues.add(x)
        allValues.add(y)
    }

    const sorted = Array.from(allValues).sort((a, b) => a - b)
    const map = new Map<number, number>()

    sorted.forEach((val, idx) => {
        map.set(val, idx)
    })

    return map
}`,
    hints: [
      'Collect all unique coordinate values.',
      'Sort the unique values.',
      'Create a mapping from original value to compressed index.',
    ],
    requires: ['lc_321_vertical_distance'],
    relatedProblems: ['lc_312_largest_rectangle'],
  },
  {
    id: 'lc_323_line_sweep',
    title: 'Meeting Lines Sweep',
    category: 'Arrays',
    difficulty: 'hard',
    order: 323,
    acceptanceRate: 44,
    totalAttempts: 950,
    tags: ['Geometry', 'Sweep Line', 'Event Processing'],
    description: `Given a list of meeting intervals on a line (all at the same y-coordinate), return the total length of time covered by meetings.

Overlapping meetings should be merged and counted as one.

**Example:**
\`\`\`
Input: meetings = [[1,3],[2,4],[5,7],[2,5]]
Output: 5
Explanation: Merged intervals [1,5] and [5,7] cover 4 + 2 = 6 units (overlap [2,5] counts once).
\`\`\`

**Constraints:**
- 1 <= meetings.length <= 10^4
- 0 <= start < end <= 10^9`,
    code: `function meetingsCovered(meetings: [number, number][]): number {
    meetings.sort((a, b) => a[0] - b[0])

    let totalCoverage = 0
    let currentStart = meetings[0][0]
    let currentEnd = meetings[0][1]

    for (let i = 1; i < meetings.length; i++) {
        const [start, end] = meetings[i]

        if (start <= currentEnd) {
            currentEnd = Math.max(currentEnd, end)
        } else {
            totalCoverage += currentEnd - currentStart
            currentStart = start
            currentEnd = end
        }
    }

    totalCoverage += currentEnd - currentStart
    return totalCoverage
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Meeting Lines Sweep', () => {
  it('should calculate total coverage', () => {
    const meetings: [number, number][] = [[1,3],[2,4],[5,7],[2,5]]
    expect(meetingsCovered(meetings)).toBe(6)
  })

  it('should handle non-overlapping meetings', () => {
    const meetings: [number, number][] = [[1,2],[3,4]]
    expect(meetingsCovered(meetings)).toBe(2)
  })

  it('should handle overlapping meetings', () => {
    const meetings: [number, number][] = [[1,5],[2,3]]
    expect(meetingsCovered(meetings)).toBe(4)
  })
})`,
    solution: `function meetingsCovered(meetings: [number, number][]): number {
    meetings.sort((a, b) => a[0] - b[0])

    let totalCoverage = 0
    let currentStart = meetings[0][0]
    let currentEnd = meetings[0][1]

    for (let i = 1; i < meetings.length; i++) {
        const [start, end] = meetings[i]

        if (start <= currentEnd) {
            currentEnd = Math.max(currentEnd, end)
        } else {
            totalCoverage += currentEnd - currentStart
            currentStart = start
            currentEnd = end
        }
    }

    totalCoverage += currentEnd - currentStart
    return totalCoverage
}`,
    hints: [
      'Sort meetings by start time.',
      'Merge overlapping meetings.',
      'Sum the lengths of merged intervals.',
    ],
    requires: ['lc_322_coordinate_compress'],
    relatedProblems: ['lc_311_closest_points'],
  },
  {
    id: 'lc_324_point_to_line_distance',
    title: 'Point to Line Distance',
    category: 'Arrays',
    difficulty: 'medium',
    order: 324,
    acceptanceRate: 67,
    totalAttempts: 620,
    tags: ['Geometry', 'Math', 'Distance Formula'],
    description: `Given a point P and a line defined by two points A and B, calculate the perpendicular distance from P to the line AB.

The formula: distance = |((B.y - A.y) * P.x - (B.x - A.x) * P.y + B.x * A.y - B.y * A.x)| / sqrt((B.y - A.y)^2 + (B.x - A.x)^2)

**Example:**
\`\`\`
Input: P = [1,1], A = [0,0], B = [2,0]
Output: 1
Explanation: Perpendicular distance from [1,1] to line y=0 is 1.
\`\`\`

**Constraints:**
- A, B, and P are valid 2D points
- A and B are distinct`,
    code: `function pointToLineDistance(P: [number, number], A: [number, number], B: [number, number]): number {
    // TODO: Calculate perpendicular distance from point to line
    return 0
}

// Test
const P: [number, number] = [1,1]
const A: [number, number] = [0,0]
const B: [number, number] = [2,0]
console.log(pointToLineDistance(P, A, B))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Point to Line Distance', () => {
  it('should calculate perpendicular distance', () => {
    const P: [number, number] = [1,1]
    const A: [number, number] = [0,0]
    const B: [number, number] = [2,0]
    expect(Math.abs(pointToLineDistance(P, A, B) - 1)).toBeLessThan(0.01)
  })

  it('should handle point on line', () => {
    const P: [number, number] = [1,0]
    const A: [number, number] = [0,0]
    const B: [number, number] = [2,0]
    expect(Math.abs(pointToLineDistance(P, A, B))).toBeLessThan(0.01)
  })
})`,
    solution: `function pointToLineDistance(P: [number, number], A: [number, number], B: [number, number]): number {
    const [px, py] = P
    const [ax, ay] = A
    const [bx, by] = B

    const numerator = Math.abs((by - ay) * px - (bx - ax) * py + bx * ay - by * ax)
    const denominator = Math.sqrt((by - ay) ** 2 + (bx - ax) ** 2)

    return numerator / denominator
}`,
    hints: [
      'Use the perpendicular distance formula from point to line.',
      'The numerator is the absolute value of the cross product terms.',
      'The denominator is the distance between points A and B.',
    ],
    requires: ['lc_323_line_sweep'],
    relatedProblems: ['lc_314_line_reflection'],
  },
  {
    id: 'lc_325_circle_intersection',
    title: 'Circle Intersection',
    category: 'Arrays',
    difficulty: 'hard',
    order: 325,
    acceptanceRate: 35,
    totalAttempts: 1400,
    tags: ['Geometry', 'Math', 'Computational Geometry'],
    description: `Given two circles defined by center coordinates (cx1, cy1), (cx2, cy2) and radii r1 and r2, determine:
- 0 if circles don't intersect
- 1 if circles are tangent (touching at exactly one point)
- 2 if circles intersect at two points

**Example:**
\`\`\`
Input: circle1 = {cx: 0, cy: 0, r: 1}, circle2 = {cx: 2, cy: 0, r: 1}
Output: 0
Explanation: Distance between centers is 2, sum of radii is 2, circles are separated.
\`\`\`

**Constraints:**
- 0 < r1, r2 <= 10^5
- -10^5 <= cx, cy <= 10^5`,
    code: `interface Circle {
  cx: number
  cy: number
  r: number
}

function circleIntersection(c1: Circle, c2: Circle): number {
    // TODO: Determine circle intersection type
    // 0 = no intersection, 1 = tangent, 2 = intersect
    return 0
}

// Test
const c1 = { cx: 0, cy: 0, r: 1 }
const c2 = { cx: 2, cy: 0, r: 1 }
console.log(circleIntersection(c1, c2))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Circle Intersection', () => {
  it('should detect no intersection', () => {
    const c1 = { cx: 0, cy: 0, r: 1 }
    const c2 = { cx: 2, cy: 0, r: 1 }
    expect(circleIntersection(c1, c2)).toBe(0)
  })

  it('should detect tangent circles', () => {
    const c1 = { cx: 0, cy: 0, r: 1 }
    const c2 = { cx: 2, cy: 0, r: 1 }
    // Externally tangent when distance = r1 + r2
    expect(circleIntersection(c1, { cx: 1, cy: 0, r: 1 })).toBe(1)
  })

  it('should detect intersection at two points', () => {
    const c1 = { cx: 0, cy: 0, r: 2 }
    const c2 = { cx: 1, cy: 0, r: 2 }
    expect(circleIntersection(c1, c2)).toBe(2)
  })
})`,
    solution: `interface Circle {
  cx: number
  cy: number
  r: number
}

function circleIntersection(c1: Circle, c2: Circle): number {
    const dx = c1.cx - c2.cx
    const dy = c1.cy - c2.cy
    const distance = Math.sqrt(dx * dx + dy * dy)

    const sumRadii = c1.r + c2.r
    const diffRadii = Math.abs(c1.r - c2.r)

    // Epsilon for floating point comparison
    const epsilon = 1e-9

    if (distance > sumRadii + epsilon) {
        return 0  // Circles don't intersect
    } else if (Math.abs(distance - sumRadii) < epsilon) {
        return 1  // Externally tangent
    } else if (distance < diffRadii - epsilon) {
        return 0  // One circle inside the other
    } else if (Math.abs(distance - diffRadii) < epsilon) {
        return 1  // Internally tangent
    } else {
        return 2  // Intersect at two points
    }
}`,
    hints: [
      'Calculate distance between circle centers.',
      'Compare distance with sum and difference of radii.',
      'If distance = r1 + r2, circles are externally tangent.',
      'If distance = |r1 - r2|, circles are internally tangent.',
      'If |r1 - r2| < distance < r1 + r2, circles intersect at two points.',
    ],
    requires: ['lc_324_point_to_line_distance'],
    relatedProblems: ['lc_311_closest_points'],
  },
]
