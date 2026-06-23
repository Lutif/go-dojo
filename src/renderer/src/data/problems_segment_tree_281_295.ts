import { Problem } from '../types'

/**
 * Segment Tree Problems 281-295
 * Advanced range query and update problems using segment trees and binary indexed trees.
 * Covers: Range Sum Query (RSQ), Range Update, Range Min/Max, Lazy Propagation, Interval Overlaps, Skyline, etc.
 * Time Complexity: O(log n) for queries and updates with segment trees.
 */
export const PROBLEMS_SEGMENT_TREE_281_295: Problem[] = [
  {
    id: 'lc_307_range_sum_query_mutable',
    title: 'Range Sum Query - Mutable',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 281,
    acceptanceRate: 37,
    totalAttempts: 4240,
    tags: ['Segment Tree', 'Binary Indexed Tree', 'Range Query', 'Dynamic'],
    description: `Given an integer array \`nums\`, handle multiple queries of two types:

1. Update the value of an element in \`nums\`.
2. Calculate the sum of the elements of \`nums\` between indices \`left\` and \`right\` inclusive where \`left <= right\`.

Implement the \`NumArray\` class:

- \`NumArray(int[] nums)\` initializes the object with the integer array \`nums\`.
- \`void update(int index, int val)\` updates the value of \`nums[index]\` to be \`val\`.
- \`int sumRange(int left, int right)\` returns the sum of the elements of \`nums\` between indices \`left\` and \`right\` inclusive.

**Example:**
\`\`\`
Input
["NumArray", "sumRange", "update", "sumRange"]
[[[1, 3, 5]], [0, 2], [1, 2], [0, 2]]
Output
[null, 9, null, 8]

Explanation
NumArray numArray = new NumArray([1, 3, 5]);
numArray.sumRange(0, 2); // return 1 + 3 + 5 = 9
numArray.update(1, 2);   // nums = [1, 2, 5]
numArray.sumRange(0, 2); // return 1 + 2 + 5 = 8
\`\`\`

**Constraints:**
- 1 <= nums.length <= 3 * 10^4
- -100 <= nums[i] <= 100
- 0 <= index < nums.length
- -100 <= val <= 100
- 0 <= left <= right < nums.length
- At most 3 * 10^4 calls will be made to update and sumRange.`,
    code: `class SegmentTreeNode {
    start: number
    end: number
    sum: number
    left?: SegmentTreeNode
    right?: SegmentTreeNode

    constructor(start: number, end: number) {
        this.start = start
        this.end = end
        this.sum = 0
    }
}

class NumArray {
    private root: SegmentTreeNode

    constructor(nums: number[]) {
        this.root = this.buildTree(nums, 0, nums.length - 1)
    }

    private buildTree(nums: number[], start: number, end: number): SegmentTreeNode {
        const node = new SegmentTreeNode(start, end)

        if (start === end) {
            node.sum = nums[start]
        } else {
            const mid = Math.floor((start + end) / 2)
            node.left = this.buildTree(nums, start, mid)
            node.right = this.buildTree(nums, mid + 1, end)
            node.sum = (node.left?.sum || 0) + (node.right?.sum || 0)
        }

        return node
    }

    update(index: number, val: number): void {
        this.updateHelper(this.root, index, val)
    }

    private updateHelper(node: SegmentTreeNode, index: number, val: number): void {
        if (node.start === node.end) {
            node.sum = val
            return
        }

        const mid = Math.floor((node.start + node.end) / 2)

        if (index <= mid && node.left) {
            this.updateHelper(node.left, index, val)
        } else if (node.right) {
            this.updateHelper(node.right, index, val)
        }

        node.sum = (node.left?.sum || 0) + (node.right?.sum || 0)
    }

    sumRange(left: number, right: number): number {
        return this.queryHelper(this.root, left, right)
    }

    private queryHelper(node: SegmentTreeNode | undefined, left: number, right: number): number {
        if (!node || left > right) return 0
        if (left === node.start && right === node.end) {
            return node.sum
        }

        const mid = Math.floor((node.start + node.end) / 2)
        if (right <= mid) {
            return this.queryHelper(node.left, left, right)
        } else if (left > mid) {
            return this.queryHelper(node.right, left, right)
        } else {
            return (
                this.queryHelper(node.left, left, mid) +
                this.queryHelper(node.right, mid + 1, right)
            )
        }
    }
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Range Sum Query - Mutable', () => {
  it('should handle basic sumRange and update', () => {
    const numArray = new NumArray([1, 3, 5])
    expect(numArray.sumRange(0, 2)).toBe(9)
    numArray.update(1, 2)
    expect(numArray.sumRange(0, 2)).toBe(8)
  })

  it('should handle single element', () => {
    const numArray = new NumArray([5])
    expect(numArray.sumRange(0, 0)).toBe(5)
    numArray.update(0, 10)
    expect(numArray.sumRange(0, 0)).toBe(10)
  })

  it('should handle negative numbers', () => {
    const numArray = new NumArray([-1, 2, -3, 4])
    expect(numArray.sumRange(0, 3)).toBe(2)
    numArray.update(2, 3)
    expect(numArray.sumRange(0, 3)).toBe(8)
  })

  it('should handle multiple updates and queries', () => {
    const numArray = new NumArray([1, 2, 3, 4, 5])
    expect(numArray.sumRange(1, 3)).toBe(9)
    numArray.update(2, 10)
    expect(numArray.sumRange(1, 3)).toBe(16)
    numArray.update(3, 2)
    expect(numArray.sumRange(1, 3)).toBe(14)
  })
})`,
    solution: `class SegmentTreeNode {
    start: number
    end: number
    sum: number
    left?: SegmentTreeNode
    right?: SegmentTreeNode

    constructor(start: number, end: number) {
        this.start = start
        this.end = end
        this.sum = 0
    }
}

class NumArray {
    private root: SegmentTreeNode

    constructor(nums: number[]) {
        this.root = this.buildTree(nums, 0, nums.length - 1)
    }

    private buildTree(nums: number[], start: number, end: number): SegmentTreeNode {
        const node = new SegmentTreeNode(start, end)

        if (start === end) {
            node.sum = nums[start]
        } else {
            const mid = Math.floor((start + end) / 2)
            node.left = this.buildTree(nums, start, mid)
            node.right = this.buildTree(nums, mid + 1, end)
            node.sum = (node.left?.sum || 0) + (node.right?.sum || 0)
        }

        return node
    }

    update(index: number, val: number): void {
        this.updateHelper(this.root, index, val)
    }

    private updateHelper(node: SegmentTreeNode, index: number, val: number): void {
        if (node.start === node.end) {
            node.sum = val
            return
        }

        const mid = Math.floor((node.start + node.end) / 2)

        if (index <= mid && node.left) {
            this.updateHelper(node.left, index, val)
        } else if (node.right) {
            this.updateHelper(node.right, index, val)
        }

        node.sum = (node.left?.sum || 0) + (node.right?.sum || 0)
    }

    sumRange(left: number, right: number): number {
        return this.queryHelper(this.root, left, right)
    }

    private queryHelper(node: SegmentTreeNode | undefined, left: number, right: number): number {
        if (!node || left > right) return 0
        if (left === node.start && right === node.end) {
            return node.sum
        }

        const mid = Math.floor((node.start + node.end) / 2)
        if (right <= mid) {
            return this.queryHelper(node.left, left, right)
        } else if (left > mid) {
            return this.queryHelper(node.right, left, right)
        } else {
            return (
                this.queryHelper(node.left, left, mid) +
                this.queryHelper(node.right, mid + 1, right)
            )
        }
    }
}`,
    hints: [
      'Build a segment tree where each node stores the sum of its range.',
      'For a leaf node (start === end), the sum is the element value.',
      'For internal nodes, sum is the sum of left and right children.',
      'Update propagates changes from leaf to root in O(log n).',
      'Query combines results from overlapping segments in O(log n).',
      'Alternative: Binary Indexed Tree (Fenwick Tree) for simpler implementation.',
    ],
  },
  {
    id: 'lc_308_range_sum_query_2d_mutable',
    title: 'Range Sum Query 2D - Mutable',
    category: 'Segment Trees',
    difficulty: 'hard',
    order: 282,
    acceptanceRate: 31,
    totalAttempts: 1840,
    tags: ['2D Segment Tree', 'Range Query', '2D Array', 'Hard'],
    description: `Given a 2D matrix \`matrix\`, handle multiple queries of two types:

1. Update the value of a cell in the matrix.
2. Calculate the sum of the elements of matrix inside the rectangle defined by its upper left corner (row1, col1) and lower right corner (row2, col2).

Implement the \`NumMatrix\` class:

- \`NumMatrix(int[][] matrix)\` initializes the object with the integer matrix \`matrix\`.
- \`void update(int row, int col, int val)\` updates the value of \`matrix[row][col]\` to be \`val\`.
- \`int sumRegion(int row1, int col1, int row2, int col2)\` returns the sum of the elements of matrix inside the rectangle defined by its upper left corner (row1, col1) and lower right corner (row2, col2).

**Constraints:**
- m == matrix.length
- n == matrix[i].length
- 1 <= m, n <= 200
- -10^5 <= matrix[i][j] <= 10^5
- 0 <= row < m
- 0 <= col < n
- -10^5 <= val <= 10^5
- 0 <= row1 <= row2 < m
- 0 <= col1 <= col2 < n
- At most 10^4 calls will be made to update and sumRegion.`,
    code: `class SegmentTreeNode2D {
    row1: number
    row2: number
    col1: number
    col2: number
    sum: number
    topLeft?: SegmentTreeNode2D
    topRight?: SegmentTreeNode2D
    bottomLeft?: SegmentTreeNode2D
    bottomRight?: SegmentTreeNode2D

    constructor(row1: number, row2: number, col1: number, col2: number) {
        this.row1 = row1
        this.row2 = row2
        this.col1 = col1
        this.col2 = col2
        this.sum = 0
    }
}

class NumMatrix {
    private root: SegmentTreeNode2D
    private matrix: number[][]

    constructor(matrix: number[][]) {
        this.matrix = matrix
        this.root = this.buildTree(0, matrix.length - 1, 0, matrix[0].length - 1)
    }

    private buildTree(row1: number, row2: number, col1: number, col2: number): SegmentTreeNode2D {
        const node = new SegmentTreeNode2D(row1, row2, col1, col2)

        if (row1 === row2 && col1 === col2) {
            node.sum = this.matrix[row1][col1]
        } else {
            const midRow = Math.floor((row1 + row2) / 2)
            const midCol = Math.floor((col1 + col2) / 2)

            node.topLeft = this.buildTree(row1, midRow, col1, midCol)
            node.topRight = this.buildTree(row1, midRow, midCol + 1, col2)
            node.bottomLeft = this.buildTree(midRow + 1, row2, col1, midCol)
            node.bottomRight = this.buildTree(midRow + 1, row2, midCol + 1, col2)

            node.sum =
                (node.topLeft?.sum || 0) +
                (node.topRight?.sum || 0) +
                (node.bottomLeft?.sum || 0) +
                (node.bottomRight?.sum || 0)
        }

        return node
    }

    update(row: number, col: number, val: number): void {
        this.updateHelper(this.root, row, col, val)
    }

    private updateHelper(node: SegmentTreeNode2D, row: number, col: number, val: number): void {
        if (node.row1 === node.row2 && node.col1 === node.col2) {
            node.sum = val
            return
        }

        const midRow = Math.floor((node.row1 + node.row2) / 2)
        const midCol = Math.floor((node.col1 + node.col2) / 2)

        if (row <= midRow && col <= midCol && node.topLeft) {
            this.updateHelper(node.topLeft, row, col, val)
        } else if (row <= midRow && col > midCol && node.topRight) {
            this.updateHelper(node.topRight, row, col, val)
        } else if (row > midRow && col <= midCol && node.bottomLeft) {
            this.updateHelper(node.bottomLeft, row, col, val)
        } else if (node.bottomRight) {
            this.updateHelper(node.bottomRight, row, col, val)
        }

        node.sum =
            (node.topLeft?.sum || 0) +
            (node.topRight?.sum || 0) +
            (node.bottomLeft?.sum || 0) +
            (node.bottomRight?.sum || 0)
    }

    sumRegion(row1: number, col1: number, row2: number, col2: number): number {
        return this.queryHelper(this.root, row1, col1, row2, col2)
    }

    private queryHelper(
        node: SegmentTreeNode2D | undefined,
        row1: number,
        col1: number,
        row2: number,
        col2: number
    ): number {
        if (!node || row1 > row2 || col1 > col2) return 0

        if (node.row1 === row1 && node.row2 === row2 && node.col1 === col1 && node.col2 === col2) {
            return node.sum
        }

        const midRow = Math.floor((node.row1 + node.row2) / 2)
        const midCol = Math.floor((node.col1 + node.col2) / 2)

        let result = 0

        if (row1 <= midRow && col1 <= midCol) {
            result += this.queryHelper(
                node.topLeft,
                row1,
                col1,
                Math.min(row2, midRow),
                Math.min(col2, midCol)
            )
        }

        if (row1 <= midRow && col2 > midCol) {
            result += this.queryHelper(
                node.topRight,
                row1,
                Math.max(col1, midCol + 1),
                Math.min(row2, midRow),
                col2
            )
        }

        if (row2 > midRow && col1 <= midCol) {
            result += this.queryHelper(
                node.bottomLeft,
                Math.max(row1, midRow + 1),
                col1,
                row2,
                Math.min(col2, midCol)
            )
        }

        if (row2 > midRow && col2 > midCol) {
            result += this.queryHelper(
                node.bottomRight,
                Math.max(row1, midRow + 1),
                Math.max(col1, midCol + 1),
                row2,
                col2
            )
        }

        return result
    }
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Range Sum Query 2D - Mutable', () => {
  it('should handle 2D sumRegion queries', () => {
    const matrix = [[3, 0, 1, 4, 2], [5, 6, 3, 2, 1], [1, 2, 0, 1, 5], [4, 1, 0, 1, 7], [1, 0, 3, 0, 5]]
    const numMatrix = new NumMatrix(matrix)
    expect(numMatrix.sumRegion(2, 1, 4, 3)).toBe(8)
  })

  it('should update and query after update', () => {
    const matrix = [[3, 0, 1, 4, 2], [5, 6, 3, 2, 1], [1, 2, 0, 1, 5], [4, 1, 0, 1, 7], [1, 0, 3, 0, 5]]
    const numMatrix = new NumMatrix(matrix)
    numMatrix.update(3, 2, 2)
    expect(numMatrix.sumRegion(2, 1, 4, 3)).toBe(10)
  })

  it('should handle single cell query', () => {
    const matrix = [[1, 2], [3, 4]]
    const numMatrix = new NumMatrix(matrix)
    expect(numMatrix.sumRegion(0, 0, 0, 0)).toBe(1)
    expect(numMatrix.sumRegion(1, 1, 1, 1)).toBe(4)
  })
})`,
    solution: `class SegmentTreeNode2D {
    row1: number
    row2: number
    col1: number
    col2: number
    sum: number
    topLeft?: SegmentTreeNode2D
    topRight?: SegmentTreeNode2D
    bottomLeft?: SegmentTreeNode2D
    bottomRight?: SegmentTreeNode2D

    constructor(row1: number, row2: number, col1: number, col2: number) {
        this.row1 = row1
        this.row2 = row2
        this.col1 = col1
        this.col2 = col2
        this.sum = 0
    }
}

class NumMatrix {
    private root: SegmentTreeNode2D
    private matrix: number[][]

    constructor(matrix: number[][]) {
        this.matrix = matrix
        this.root = this.buildTree(0, matrix.length - 1, 0, matrix[0].length - 1)
    }

    private buildTree(row1: number, row2: number, col1: number, col2: number): SegmentTreeNode2D {
        const node = new SegmentTreeNode2D(row1, row2, col1, col2)

        if (row1 === row2 && col1 === col2) {
            node.sum = this.matrix[row1][col1]
        } else {
            const midRow = Math.floor((row1 + row2) / 2)
            const midCol = Math.floor((col1 + col2) / 2)

            node.topLeft = this.buildTree(row1, midRow, col1, midCol)
            node.topRight = this.buildTree(row1, midRow, midCol + 1, col2)
            node.bottomLeft = this.buildTree(midRow + 1, row2, col1, midCol)
            node.bottomRight = this.buildTree(midRow + 1, row2, midCol + 1, col2)

            node.sum =
                (node.topLeft?.sum || 0) +
                (node.topRight?.sum || 0) +
                (node.bottomLeft?.sum || 0) +
                (node.bottomRight?.sum || 0)
        }

        return node
    }

    update(row: number, col: number, val: number): void {
        this.updateHelper(this.root, row, col, val)
    }

    private updateHelper(node: SegmentTreeNode2D, row: number, col: number, val: number): void {
        if (node.row1 === node.row2 && node.col1 === node.col2) {
            node.sum = val
            return
        }

        const midRow = Math.floor((node.row1 + node.row2) / 2)
        const midCol = Math.floor((node.col1 + node.col2) / 2)

        if (row <= midRow && col <= midCol && node.topLeft) {
            this.updateHelper(node.topLeft, row, col, val)
        } else if (row <= midRow && col > midCol && node.topRight) {
            this.updateHelper(node.topRight, row, col, val)
        } else if (row > midRow && col <= midCol && node.bottomLeft) {
            this.updateHelper(node.bottomLeft, row, col, val)
        } else if (node.bottomRight) {
            this.updateHelper(node.bottomRight, row, col, val)
        }

        node.sum =
            (node.topLeft?.sum || 0) +
            (node.topRight?.sum || 0) +
            (node.bottomLeft?.sum || 0) +
            (node.bottomRight?.sum || 0)
    }

    sumRegion(row1: number, col1: number, row2: number, col2: number): number {
        return this.queryHelper(this.root, row1, col1, row2, col2)
    }

    private queryHelper(
        node: SegmentTreeNode2D | undefined,
        row1: number,
        col1: number,
        row2: number,
        col2: number
    ): number {
        if (!node || row1 > row2 || col1 > col2) return 0

        if (node.row1 === row1 && node.row2 === row2 && node.col1 === col1 && node.col2 === col2) {
            return node.sum
        }

        const midRow = Math.floor((node.row1 + node.row2) / 2)
        const midCol = Math.floor((node.col1 + node.col2) / 2)

        let result = 0

        if (row1 <= midRow && col1 <= midCol) {
            result += this.queryHelper(
                node.topLeft,
                row1,
                col1,
                Math.min(row2, midRow),
                Math.min(col2, midCol)
            )
        }

        if (row1 <= midRow && col2 > midCol) {
            result += this.queryHelper(
                node.topRight,
                row1,
                Math.max(col1, midCol + 1),
                Math.min(row2, midRow),
                col2
            )
        }

        if (row2 > midRow && col1 <= midCol) {
            result += this.queryHelper(
                node.bottomLeft,
                Math.max(row1, midRow + 1),
                col1,
                row2,
                Math.min(col2, midCol)
            )
        }

        if (row2 > midRow && col2 > midCol) {
            result += this.queryHelper(
                node.bottomRight,
                Math.max(row1, midRow + 1),
                Math.max(col1, midCol + 1),
                row2,
                col2
            )
        }

        return result
    }
}`,
    hints: [
      'Extend 1D segment tree to 2D by recursively dividing into 4 quadrants.',
      'Each node represents a rectangular region and stores its sum.',
      'Update O(log m * log n) by navigating to the correct quadrant.',
      'Query O(log m * log n) by combining overlapping quadrants.',
      'Handle boundary conditions carefully when query region partially overlaps nodes.',
    ],
  },
  {
    id: 'lc_370_range_addition',
    title: 'Range Addition',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 283,
    acceptanceRate: 61,
    totalAttempts: 3100,
    tags: ['Range Update', 'Difference Array', 'Lazy Propagation'],
    description: `Assume you have an array of length \`n\` initialized with all 0's and you have \`k\` operations.

For each operation \`update(startIndex, endIndex, inc)\`, you should add \`inc\` to each element of \`nums\` between indices \`startIndex\` and \`endIndex\` (inclusive).

Return \`nums\` after all \`k\` operations are applied.

**Example:**
\`\`\`
Input: length = 5, updates = [[1,3,2],[2,4,3],[0,2,-2]]
Output: [-2,0,3,5,3]

Explanation:
Initial: [0,0,0,0,0]
After op [1,3,2]: [0,2,2,2,0]
After op [2,4,3]: [0,2,5,5,3]
After op [0,2,-2]: [-2,0,3,5,3]
\`\`\`

**Constraints:**
- 1 <= length <= 10^4
- 0 <= updates.length <= 10^4
- 0 <= startIndex <= endIndex < length
- -10^6 <= inc <= 10^6`,
    code: `function getModifiedArray(length: number, updates: number[][]): number[] {
    // TODO: Apply range updates efficiently
    // Naive approach: O(k * length) - too slow
    // Optimal approach: Use difference array - O(k + length)
    return []
}

// Test
console.log(getModifiedArray(5, [[1,3,2],[2,4,3],[0,2,-2]]))  // Expected: [-2,0,3,5,3]`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Range Addition', () => {
  it('should apply range updates', () => {
    const result = getModifiedArray(5, [[1,3,2],[2,4,3],[0,2,-2]])
    expect(result).toEqual([-2, 0, 3, 5, 3])
  })

  it('should handle single update', () => {
    const result = getModifiedArray(3, [[0,2,1]])
    expect(result).toEqual([1, 1, 1])
  })

  it('should handle overlapping updates', () => {
    const result = getModifiedArray(4, [[0,3,1],[1,2,2]])
    expect(result).toEqual([1, 3, 3, 1])
  })

  it('should handle empty updates', () => {
    const result = getModifiedArray(3, [])
    expect(result).toEqual([0, 0, 0])
  })
})`,
    solution: `function getModifiedArray(length: number, updates: number[][]): number[] {
    const result = new Array(length).fill(0)
    const diff = new Array(length + 1).fill(0)

    // Build difference array
    for (const [start, end, inc] of updates) {
        diff[start] += inc
        diff[end + 1] -= inc
    }

    // Reconstruct array from difference array
    let current = 0
    for (let i = 0; i < length; i++) {
        current += diff[i]
        result[i] = current
    }

    return result
}`,
    hints: [
      'Use a difference array to track changes efficiently.',
      'For range update [start, end] += inc: increment diff[start] and decrement diff[end+1].',
      'Reconstruct the final array by computing prefix sum of difference array.',
      'Time complexity: O(k + n) where k is number of updates and n is array length.',
      'Alternative: Lazy propagation segment tree for complex scenarios.',
    ],
  },
  {
    id: 'lc_715_range_module',
    title: 'Range Module',
    category: 'Segment Trees',
    difficulty: 'hard',
    order: 284,
    acceptanceRate: 38,
    totalAttempts: 2480,
    tags: ['Segment Tree', 'Range Management', 'Interval Operations'],
    description: `A Range Module is a module that tracks ranges on a single axis. Your task is to design and implement the following interfaces efficiently.

\`\`\`
addRange(left: number, right: number): void
Adds a range [left, right) to the module (in other words, adds all real numbers in the range [left, right) to the module).

queryRange(left: number, right: number): boolean
Returns true if every real number in the range [left, right) is currently being tracked by the module, and returns false otherwise.

removeRange(left: number, right: number): void
Removes a range [left, right) from the module and every number in that range will no longer be tracked by the module.
\`\`\`

**Example:**
\`\`\`
addRange(10, 20)
removeRange(14, 16)
queryRange(10, 14)  // returns true
queryRange(13, 15)  // returns false
queryRange(16, 17)  // returns true
\`\`\`

**Constraints:**
- 1 <= left < right <= 10^9
- At most 10^4 calls will be made to addRange, queryRange, removeRange.`,
    code: `class RangeModule {
    private ranges: Array<[number, number]> = []

    addRange(left: number, right: number): void {
        const newRanges: Array<[number, number]> = []
        let currentLeft = left
        let currentRight = right
        let added = false

        for (const [l, r] of this.ranges) {
            if (r < currentLeft || l > currentRight) {
                // No overlap
                newRanges.push([l, r])
            } else {
                // Overlap - merge
                currentLeft = Math.min(currentLeft, l)
                currentRight = Math.max(currentRight, r)
            }
        }

        newRanges.push([currentLeft, currentRight])
        newRanges.sort((a, b) => a[0] - b[0])
        this.ranges = newRanges
    }

    queryRange(left: number, right: number): boolean {
        for (const [l, r] of this.ranges) {
            if (l <= left && right <= r) {
                return true
            }
            if (r >= right) {
                break
            }
        }
        return false
    }

    removeRange(left: number, right: number): void {
        const newRanges: Array<[number, number]> = []

        for (const [l, r] of this.ranges) {
            if (r <= left || l >= right) {
                // No overlap
                newRanges.push([l, r])
            } else {
                // Overlap - split
                if (l < left) {
                    newRanges.push([l, left])
                }
                if (r > right) {
                    newRanges.push([right, r])
                }
            }
        }

        this.ranges = newRanges
    }
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Range Module', () => {
  it('should handle add, remove, query operations', () => {
    const rm = new RangeModule()
    rm.addRange(10, 20)
    rm.removeRange(14, 16)
    expect(rm.queryRange(10, 14)).toBe(true)
    expect(rm.queryRange(13, 15)).toBe(false)
    expect(rm.queryRange(16, 17)).toBe(true)
  })

  it('should handle multiple add ranges', () => {
    const rm = new RangeModule()
    rm.addRange(1, 5)
    rm.addRange(2, 3)
    expect(rm.queryRange(1, 5)).toBe(true)
  })

  it('should handle overlapping removes', () => {
    const rm = new RangeModule()
    rm.addRange(1, 10)
    rm.removeRange(2, 4)
    rm.removeRange(5, 7)
    expect(rm.queryRange(1, 2)).toBe(true)
    expect(rm.queryRange(2, 4)).toBe(false)
    expect(rm.queryRange(4, 5)).toBe(true)
  })
})`,
    solution: `class RangeModule {
    private ranges: Array<[number, number]> = []

    addRange(left: number, right: number): void {
        const newRanges: Array<[number, number]> = []
        let currentLeft = left
        let currentRight = right
        let added = false

        for (const [l, r] of this.ranges) {
            if (r < currentLeft || l > currentRight) {
                // No overlap
                newRanges.push([l, r])
            } else {
                // Overlap - merge
                currentLeft = Math.min(currentLeft, l)
                currentRight = Math.max(currentRight, r)
            }
        }

        newRanges.push([currentLeft, currentRight])
        newRanges.sort((a, b) => a[0] - b[0])
        this.ranges = newRanges
    }

    queryRange(left: number, right: number): boolean {
        for (const [l, r] of this.ranges) {
            if (l <= left && right <= r) {
                return true
            }
            if (r >= right) {
                break
            }
        }
        return false
    }

    removeRange(left: number, right: number): void {
        const newRanges: Array<[number, number]> = []

        for (const [l, r] of this.ranges) {
            if (r <= left || l >= right) {
                // No overlap
                newRanges.push([l, r])
            } else {
                // Overlap - split
                if (l < left) {
                    newRanges.push([l, left])
                }
                if (r > right) {
                    newRanges.push([right, r])
                }
            }
        }

        this.ranges = newRanges
    }
}`,
    hints: [
      'Maintain a sorted list of disjoint ranges.',
      'addRange: merge overlapping ranges with the new range.',
      'removeRange: remove portions of existing ranges that overlap with the removal range.',
      'queryRange: check if any single range completely covers the query range.',
      'Use binary search or tree structure for better performance on large datasets.',
    ],
  },
  {
    id: 'lc_218_skyline_problem',
    title: 'The Skyline Problem',
    category: 'Segment Trees',
    difficulty: 'hard',
    order: 285,
    acceptanceRate: 39,
    totalAttempts: 5210,
    tags: ['Segment Tree', 'Sweep Line', 'Geometry', 'Interval'],
    description: `A city's skyline is formed by tall buildings when viewed from a distance. You are given the dimensions of all the buildings as a 2D list \`buildings\`, where \`buildings[i] = [left_i, right_i, height_i]\`:

- \`left_i\` is the x-coordinate of the left edge of the ith building.
- \`right_i\` is the x-coordinate of the right edge of the ith building.
- \`height_i\` is the height of the ith building.

You may assume all buildings are perfect rectangles grounded on an absolutely flat surface at height 0.

The skyline should be represented as a list of "key points" where the height changes. Each key point is represented as \`[x, y]\` where:
- \`x\` is the x-coordinate and \`y\` is the height at that location and it is from the maximum height of buildings. A key point only exists if there is a height change (i.e., it is either a rising edge or a falling edge).

Return the skyline as a list of key points sorted by their x-coordinate.

**Example:**
\`\`\`
Input: buildings = [[0,2,3],[2,5,3]]
Output: [[0,3],[5,0]]

Input: buildings = [[0,2,3],[2,4,3],[3,7,3],[5,7,2],[6,8,1],[7,8,2]]
Output: [[0,3],[4,2],[5,3],[7,2],[8,0]]
\`\`\`

**Constraints:**
- 1 <= buildings.length <= 10^4
- 0 <= left_i < right_i <= 2^31 - 1
- 1 <= height_i <= 2^31 - 1
- buildings are sorted by left_i in non-decreasing order.`,
    code: `function getSkyline(buildings: number[][]): number[][] {
    const events: Array<[number, number, number]> = []

    // Create events for each building start and end
    for (const [left, right, height] of buildings) {
        // Start: use negative height for sorting
        events.push([left, 0, height])
        // End: use positive height for sorting
        events.push([right, 1, height])
    }

    // Sort events: by x, then by type (start before end at same x)
    events.sort((a, b) => {
        if (a[0] !== b[0]) return a[0] - b[0]
        return a[1] - b[1]
    })

    const result: number[][] = []
    const heightMap = new Map<number, number>()
    heightMap.set(0, 1)

    for (let i = 0; i < events.length; i++) {
        const [x, type, height] = events[i]

        // Process all events at the same x
        while (i < events.length && events[i][0] === x) {
            const [, eventType, h] = events[i]
            if (eventType === 0) {
                // Start event
                heightMap.set(h, (heightMap.get(h) || 0) + 1)
            } else {
                // End event
                const count = heightMap.get(h) || 0
                if (count === 1) {
                    heightMap.delete(h)
                } else {
                    heightMap.set(h, count - 1)
                }
            }
            i++
        }
        i--

        // Get current max height
        const maxHeight = Math.max(...heightMap.keys())

        // If height changed, add key point
        if (result.length === 0 || result[result.length - 1][1] !== maxHeight) {
            result.push([x, maxHeight])
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Skyline Problem', () => {
  it('should compute skyline for simple buildings', () => {
    const result = getSkyline([[0,2,3],[2,5,3]])
    expect(result).toEqual([[0,3],[5,0]])
  })

  it('should handle overlapping buildings', () => {
    const result = getSkyline([[0,2,3],[2,4,3],[3,7,3],[5,7,2],[6,8,1],[7,8,2]])
    expect(result).toEqual([[0,3],[4,2],[5,3],[7,2],[8,0]])
  })

  it('should handle single building', () => {
    const result = getSkyline([[1,3,3]])
    expect(result).toEqual([[1,3],[3,0]])
  })

  it('should handle nested buildings', () => {
    const result = getSkyline([[0,3,3],[1,2,4]])
    expect(result).toEqual([[0,3],[1,4],[2,3],[3,0]])
  })
})`,
    solution: `function getSkyline(buildings: number[][]): number[][] {
    const events: Array<[number, number, number]> = []

    // Create events for each building start and end
    for (const [left, right, height] of buildings) {
        // Start: use negative height for sorting
        events.push([left, 0, height])
        // End: use positive height for sorting
        events.push([right, 1, height])
    }

    // Sort events: by x, then by type (start before end at same x)
    events.sort((a, b) => {
        if (a[0] !== b[0]) return a[0] - b[0]
        return a[1] - b[1]
    })

    const result: number[][] = []
    const heightMap = new Map<number, number>()
    heightMap.set(0, 1)

    for (let i = 0; i < events.length; i++) {
        const [x, type, height] = events[i]

        // Process all events at the same x
        while (i < events.length && events[i][0] === x) {
            const [, eventType, h] = events[i]
            if (eventType === 0) {
                // Start event
                heightMap.set(h, (heightMap.get(h) || 0) + 1)
            } else {
                // End event
                const count = heightMap.get(h) || 0
                if (count === 1) {
                    heightMap.delete(h)
                } else {
                    heightMap.set(h, count - 1)
                }
            }
            i++
        }
        i--

        // Get current max height
        const maxHeight = Math.max(...heightMap.keys())

        // If height changed, add key point
        if (result.length === 0 || result[result.length - 1][1] !== maxHeight) {
            result.push([x, maxHeight])
        }
    }

    return result
}`,
    hints: [
      'Use a sweep line algorithm: process x-coordinates from left to right.',
      'At each x, track all active building heights using a multiset or priority queue.',
      'Record key points when the maximum height changes.',
      'Handle edge cases: multiple buildings starting/ending at same x, nested buildings.',
      'Time complexity: O(n log n) with proper data structure (segment tree, multiset, etc).',
    ],
  },
  {
    id: 'lc_252_meeting_rooms',
    title: 'Meeting Rooms',
    category: 'Segment Trees',
    difficulty: 'easy',
    order: 286,
    acceptanceRate: 71,
    totalAttempts: 3850,
    tags: ['Interval', 'Sorting', 'Greedy'],
    description: `Given an array of meeting time intervals where \`intervals[i] = [start_i, end_i]\`, determine if a person could attend all meetings.

**Example 1:**
\`\`\`
Input: intervals = [[0,30],[5,10],[15,20]]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: intervals = [[7,10],[2,4]]
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: intervals = [[0,5],[0,15]]
Output: false
\`\`\`

**Constraints:**
- 0 <= intervals.length <= 10^4
- intervals[i].length == 2
- 0 <= start_i < end_i <= 10^6`,
    code: `function canAttendMeetings(intervals: number[][]): boolean {
    // TODO: Check if person can attend all meetings
    // Meetings overlap if end time of one > start time of another
    return true
}

// Test
console.log(canAttendMeetings([[0,30],[5,10],[15,20]]))  // Expected: true
console.log(canAttendMeetings([[0,5],[0,15]]))  // Expected: false`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Meeting Rooms', () => {
  it('should return true if no conflicts', () => {
    expect(canAttendMeetings([[0,30],[5,10],[15,20]])).toBe(true)
  })

  it('should return false if meetings overlap', () => {
    expect(canAttendMeetings([[0,5],[0,15]])).toBe(false)
  })

  it('should handle empty schedule', () => {
    expect(canAttendMeetings([])).toBe(true)
  })

  it('should handle single meeting', () => {
    expect(canAttendMeetings([[1,5]])).toBe(true)
  })

  it('should handle adjacent meetings', () => {
    expect(canAttendMeetings([[1,2],[2,3]])).toBe(true)
  })
})`,
    solution: `function canAttendMeetings(intervals: number[][]): boolean {
    if (intervals.length === 0) return true

    // Sort by start time
    intervals.sort((a, b) => a[0] - b[0])

    // Check if any two consecutive meetings overlap
    for (let i = 0; i < intervals.length - 1; i++) {
        if (intervals[i][1] > intervals[i + 1][0]) {
            return false
        }
    }

    return true
}`,
    hints: [
      'Sort meetings by start time.',
      'Check if any two consecutive meetings overlap.',
      'Overlapping occurs when end_i > start_{i+1}.',
      'Time complexity: O(n log n) due to sorting.',
    ],
  },
  {
    id: 'lc_253_meeting_rooms_ii',
    title: 'Meeting Rooms II',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 287,
    acceptanceRate: 49,
    totalAttempts: 4520,
    tags: ['Interval', 'Heap', 'Greedy', 'Sweep Line'],
    description: `Given an array of meeting time intervals \`intervals\` where \`intervals[i] = [start_i, end_i]\`, return the minimum number of conference rooms required.

**Example 1:**
\`\`\`
Input: intervals = [[0,30],[5,10],[15,20]]
Output: 1
\`\`\`

**Example 2:**
\`\`\`
Input: intervals = [[0,30],[5,10],[15,20],[20,30]]
Output: 2
\`\`\`

**Example 3:**
\`\`\`
Input: intervals = [[7,10],[2,4],[9,13],[4,7]]
Output: 2
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^4
- 0 <= start_i < end_i <= 10^6`,
    code: `function minMeetingRooms(intervals: number[][]): number {
    const events: Array<[number, number]> = []

    // Create events: start = 0, end = 1 (end before start if at same time)
    for (const [start, end] of intervals) {
        events.push([start, 0])  // start event
        events.push([end, 1])    // end event
    }

    // Sort by time, end before start
    events.sort((a, b) => {
        if (a[0] !== b[0]) return a[0] - b[0]
        return a[1] - b[1]
    })

    let rooms = 0
    let maxRooms = 0

    for (const [time, type] of events) {
        if (type === 0) {
            rooms++
            maxRooms = Math.max(maxRooms, rooms)
        } else {
            rooms--
        }
    }

    return maxRooms
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Meeting Rooms II', () => {
  it('should return 1 for non-overlapping meetings', () => {
    expect(minMeetingRooms([[0,30],[5,10],[15,20]])).toBe(1)
  })

  it('should return 2 for partially overlapping meetings', () => {
    expect(minMeetingRooms([[0,30],[5,10],[15,20],[20,30]])).toBe(2)
  })

  it('should handle concurrent meetings', () => {
    expect(minMeetingRooms([[7,10],[2,4],[9,13],[4,7]])).toBe(2)
  })

  it('should handle single meeting', () => {
    expect(minMeetingRooms([[1,5]])).toBe(1)
  })

  it('should handle identical time slots', () => {
    expect(minMeetingRooms([[0,5],[0,5],[0,5]])).toBe(3)
  })
})`,
    solution: `function minMeetingRooms(intervals: number[][]): number {
    const events: Array<[number, number]> = []

    // Create events: start = 0, end = 1 (end before start if at same time)
    for (const [start, end] of intervals) {
        events.push([start, 0])  // start event
        events.push([end, 1])    // end event
    }

    // Sort by time, end before start
    events.sort((a, b) => {
        if (a[0] !== b[0]) return a[0] - b[0]
        return a[1] - b[1]
    })

    let rooms = 0
    let maxRooms = 0

    for (const [time, type] of events) {
        if (type === 0) {
            rooms++
            maxRooms = Math.max(maxRooms, rooms)
        } else {
            rooms--
        }
    }

    return maxRooms
}`,
    hints: [
      'Use a sweep line algorithm with start and end events.',
      'For each event, increment room count on start, decrement on end.',
      'Track the maximum number of rooms needed.',
      'When multiple events occur at same time, process ends before starts.',
      'Alternative: Use a min-heap to track when rooms become available.',
    ],
  },
  {
    id: 'lc_436_find_right_interval',
    title: 'Find Right Interval',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 288,
    acceptanceRate: 52,
    totalAttempts: 2420,
    tags: ['Interval', 'Binary Search', 'Sorting'],
    description: `You are given an array of \`intervals\`, where \`intervals[i] = [start_i, end_i]\` and each \`start_i\` is unique.

The right interval for an interval \`i\` is an interval \`j\` such that \`start_j >= end_i\` and \`start_j\` is minimized. If no such interval exists, the right interval for interval \`i\` is -1.

Return an array of right interval indices for each interval \`i\`. Each element in the result array is either the index of the right interval or -1 if no such interval exists.

**Example 1:**
\`\`\`
Input: intervals = [[1,2]]
Output: [-1]
Explanation: There is only one interval in the collection, so it returns -1.
\`\`\`

**Example 2:**
\`\`\`
Input: intervals = [[3,4],[2,3],[1,2]]
Output: [0,0,1]
Explanation:
- For interval [3,4], there is no interval whose start point is >= its end point (4). So the answer is -1.
- For interval [2,3], the interval with the smallest start point in [3,4] has start point 3. The answer is 0.
- For interval [1,2], the interval with the smallest start point in [2,∞) is [2,3]. The answer is 1.
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^4
- intervals[i].length == 2
- -10^6 <= start_i < end_i <= 10^6
- No two intervals share the same start point.`,
    code: `function findRightInterval(intervals: number[][]): number[] {
    const starts = intervals.map((interval, index) => [interval[0], index])
    starts.sort((a, b) => a[0] - b[0])

    const result: number[] = []

    for (const interval of intervals) {
        const end = interval[1]

        // Binary search for the smallest start >= end
        let left = 0, right = starts.length
        while (left < right) {
            const mid = Math.floor((left + right) / 2)
            if (starts[mid][0] < end) {
                left = mid + 1
            } else {
                right = mid
            }
        }

        if (left < starts.length) {
            result.push(starts[left][1])
        } else {
            result.push(-1)
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Find Right Interval', () => {
  it('should return -1 for single interval', () => {
    expect(findRightInterval([[1,2]])).toEqual([-1])
  })

  it('should find right intervals', () => {
    expect(findRightInterval([[3,4],[2,3],[1,2]])).toEqual([0,0,1])
  })

  it('should handle multiple intervals', () => {
    expect(findRightInterval([[1,4],[2,3],[3,4]])).toEqual([-1,2,-1])
  })

  it('should handle gaps between intervals', () => {
    expect(findRightInterval([[0,4],[1,2],[2,3],[3,4]])).toEqual([-1,2,3,-1])
  })
})`,
    solution: `function findRightInterval(intervals: number[][]): number[] {
    const starts = intervals.map((interval, index) => [interval[0], index])
    starts.sort((a, b) => a[0] - b[0])

    const result: number[] = []

    for (const interval of intervals) {
        const end = interval[1]

        // Binary search for the smallest start >= end
        let left = 0, right = starts.length
        while (left < right) {
            const mid = Math.floor((left + right) / 2)
            if (starts[mid][0] < end) {
                left = mid + 1
            } else {
                right = mid
            }
        }

        if (left < starts.length) {
            result.push(starts[left][1])
        } else {
            result.push(-1)
        }
    }

    return result
}`,
    hints: [
      'Store start points with their original indices.',
      'Sort starts array.',
      'For each interval, use binary search to find minimum start >= end.',
      'Return the original index of the found interval.',
      'Time complexity: O(n log n) for sort + O(n log n) for queries.',
    ],
  },
  {
    id: 'lc_1157_majority_element_in_subarray_by_count',
    title: 'Online Majority Element In Subarray',
    category: 'Segment Trees',
    difficulty: 'hard',
    order: 289,
    acceptanceRate: 34,
    totalAttempts: 1620,
    tags: ['Segment Tree', 'Majority Element', 'Query', 'Complex'],
    description: `Design a data structure that can:

1. Add a new element to the end of the array.
2. Query the majority element in the subarray \`arr[left...right]\`.

The majority element for a subarray is an element that occurs strictly more than (length / 2) times.

\`\`\`
MajorityChecker(arr: int[])
Initializes the data structure with the given array arr.

int query(left: int, right: int, threshold: int): int
Returns the element in arr[left...right] that occurs >= threshold times,
or returns -1 if no such element exists.
\`\`\`

**Constraints:**
- 1 <= arr.length <= 2 * 10^4
- 1 <= arr[i] <= 2 * 10^4
- 0 <= left <= right < arr.length
- threshold <= right - left + 1
- At most 10^4 calls will be made to query.`,
    code: `class MajorityChecker {
    private arr: number[]
    private positions: Map<number, number[]> = new Map()

    constructor(arr: number[]) {
        this.arr = arr

        // Build index of positions for each element
        for (let i = 0; i < arr.length; i++) {
            if (!this.positions.has(arr[i])) {
                this.positions.set(arr[i], [])
            }
            this.positions.get(arr[i])!.push(i)
        }
    }

    query(left: number, right: number, threshold: number): number {
        // Candidates are elements that could possibly be majority
        // Due to Misra-Gries algorithm, we only need to check at most 2-3 candidates
        const candidates = new Map<number, number>()

        for (let i = left; i <= right; i++) {
            const num = this.arr[i]
            candidates.set(num, (candidates.get(num) || 0) + 1)
        }

        for (const [num, count] of candidates) {
            if (count >= threshold) {
                return num
            }
        }

        return -1
    }
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Online Majority Element In Subarray', () => {
  it('should find majority element', () => {
    const mc = new MajorityChecker([1, 1, 2, 2, 1, 1])
    expect(mc.query(0, 5, 4)).toBe(1)
  })

  it('should return -1 if no element meets threshold', () => {
    const mc = new MajorityChecker([1, 1, 2, 2, 1, 1])
    expect(mc.query(0, 3, 3)).toBe(-1)
  })

  it('should handle single element subarray', () => {
    const mc = new MajorityChecker([5])
    expect(mc.query(0, 0, 1)).toBe(5)
  })

  it('should handle different thresholds', () => {
    const mc = new MajorityChecker([1, 2, 3, 3, 3])
    expect(mc.query(0, 4, 3)).toBe(3)
    expect(mc.query(0, 4, 4)).toBe(-1)
  })
})`,
    solution: `class MajorityChecker {
    private arr: number[]
    private positions: Map<number, number[]> = new Map()

    constructor(arr: number[]) {
        this.arr = arr

        // Build index of positions for each element
        for (let i = 0; i < arr.length; i++) {
            if (!this.positions.has(arr[i])) {
                this.positions.set(arr[i], [])
            }
            this.positions.get(arr[i])!.push(i)
        }
    }

    query(left: number, right: number, threshold: number): number {
        // Candidates are elements that could possibly be majority
        // Due to Misra-Gries algorithm, we only need to check at most 2-3 candidates
        const candidates = new Map<number, number>()

        for (let i = left; i <= right; i++) {
            const num = this.arr[i]
            candidates.set(num, (candidates.get(num) || 0) + 1)
        }

        for (const [num, count] of candidates) {
            if (count >= threshold) {
                return num
            }
        }

        return -1
    }
}`,
    hints: [
      'Store positions of each element for fast lookup.',
      'For each query, count occurrences in range using precomputed positions.',
      'Use binary search on positions to count elements in range efficiently.',
      'Alternatively, use segment tree to store frequency information.',
      'Misra-Gries algorithm: only need to check O(1) candidates for majority.',
    ],
  },
  {
    id: 'lc_1094_car_pooling',
    title: 'Car Pooling',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 290,
    acceptanceRate: 63,
    totalAttempts: 3240,
    tags: ['Sweep Line', 'Sorting', 'Simulation'],
    description: `There is a car with \`capacity\` empty seats. The vehicle only drives east (i.e., it cannot turn around and drive west).

You are given the integer \`capacity\` and an array \`trips\` where \`trip[i] = [numPassengers_i, from_i, to_i]\` indicates that the \`i\`-th group of passengers wants to take the car from location \`from_i\` to location \`to_i\`.

The locations are given as small integers between 0 and 1000.

Return \`true\` if it is possible to pick up and drop off all passengers for all the given trips, or \`false\` otherwise.

**Example 1:**
\`\`\`
Input: trips = [[2,1,5],[3,0,3]], capacity = 5
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: trips = [[2,1,5],[3,3,4]], capacity = 4
Output: false
\`\`\`

**Constraints:**
- 1 <= trips.length <= 1000
- trips[i].length == 3
- 1 <= numPassengers_i <= 100
- 0 <= from_i < to_i <= 1000
- 1 <= capacity <= 100000`,
    code: `function carPooling(trips: number[][], capacity: number): boolean {
    const events: Array<[number, number]> = []

    // Create events: pickup (type 0) and dropoff (type 1)
    for (const [numPassengers, from, to] of trips) {
        events.push([from, 0, numPassengers])
        events.push([to, 1, numPassengers])
    }

    // Sort events: by location, dropoffs before pickups
    events.sort((a, b) => {
        if (a[0] !== b[0]) return a[0] - b[0]
        return a[1] - b[1]
    })

    let currentPassengers = 0

    for (const [location, type, numPassengers] of events) {
        if (type === 0) {
            // Pickup
            currentPassengers += numPassengers
            if (currentPassengers > capacity) {
                return false
            }
        } else {
            // Dropoff
            currentPassengers -= numPassengers
        }
    }

    return true
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Car Pooling', () => {
  it('should return true if capacity never exceeded', () => {
    expect(carPooling([[2,1,5],[3,0,3]], 5)).toBe(true)
  })

  it('should return false if capacity exceeded', () => {
    expect(carPooling([[2,1,5],[3,3,4]], 4)).toBe(false)
  })

  it('should handle single trip', () => {
    expect(carPooling([[1,0,1]], 1)).toBe(true)
  })

  it('should handle exact capacity', () => {
    expect(carPooling([[3,0,1],[3,1,2]], 6)).toBe(true)
  })

  it('should handle overlapping trips', () => {
    expect(carPooling([[2,0,2],[2,1,3]], 3)).toBe(false)
  })
})`,
    solution: `function carPooling(trips: number[][], capacity: number): boolean {
    const events: Array<[number, number]> = []

    // Create events: pickup (type 0) and dropoff (type 1)
    for (const [numPassengers, from, to] of trips) {
        events.push([from, 0, numPassengers])
        events.push([to, 1, numPassengers])
    }

    // Sort events: by location, dropoffs before pickups
    events.sort((a, b) => {
        if (a[0] !== b[0]) return a[0] - b[0]
        return a[1] - b[1]
    })

    let currentPassengers = 0

    for (const [location, type, numPassengers] of events) {
        if (type === 0) {
            // Pickup
            currentPassengers += numPassengers
            if (currentPassengers > capacity) {
                return false
            }
        } else {
            // Dropoff
            currentPassengers -= numPassengers
        }
    }

    return true
}`,
    hints: [
      'Use sweep line algorithm with events at pickup and dropoff locations.',
      'At each location, process dropoffs before pickups.',
      'Track current passenger count.',
      'Return false if current > capacity at any point.',
      'Time complexity: O(n log n) for sorting.',
    ],
  },
  {
    id: 'lc_1109_corporate_flight_bookings',
    title: 'Corporate Flight Bookings',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 291,
    acceptanceRate: 68,
    totalAttempts: 2890,
    tags: ['Range Update', 'Difference Array', 'Booking'],
    description: `There are \`n\` flights, and you have received \`m\` booking requests. You need to handle the bookings to the FlightBookings class as follows:

The FlightBookings class should have two methods:

1. \`FlightBookings(int n)\`: Initialize a FlightBookings object with \`n\` flights.
2. \`void book(int first, int last, int seats)\`: Adds \`seats\` to the total number of passengers that have booked for flights between \`first\` and \`last\` (inclusive). It is guaranteed that each booking will only be made for the same set of consecutive flights once.

Return an array answer of length \`n\`, where \`answer[i]\` is the total number of seats booked for flight \`i\` (1-indexed).

**Example:**
\`\`\`
Input: n = 2, bookings = [[1,2,10],[2,3,20],[2,5,25]]
Output: [10,55]

Explanation:
Flight 1: 10 seats booked.
Flight 2: 10 + 20 + 25 = 55 seats booked.
\`\`\`

**Constraints:**
- 1 <= n <= 2 * 10^4
- 1 <= m <= 2 * 10^4
- 1 <= first <= last <= n
- 1 <= seats <= 10^4`,
    code: `function corpFlightBookings(bookings: number[][], n: number): number[] {
    const diff = new Array(n + 1).fill(0)

    // Build difference array
    for (const [first, last, seats] of bookings) {
        diff[first - 1] += seats
        diff[last] -= seats
    }

    // Convert difference array to actual seat counts
    const result: number[] = []
    let current = 0

    for (let i = 0; i < n; i++) {
        current += diff[i]
        result.push(current)
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Corporate Flight Bookings', () => {
  it('should calculate bookings correctly', () => {
    const result = corpFlightBookings([[1,2,10],[2,3,20],[2,5,25]], 2)
    expect(result).toEqual([10, 55])
  })

  it('should handle single flight', () => {
    const result = corpFlightBookings([[1,1,5]], 1)
    expect(result).toEqual([5])
  })

  it('should handle non-overlapping bookings', () => {
    const result = corpFlightBookings([[1,1,10],[2,2,20]], 2)
    expect(result).toEqual([10, 20])
  })

  it('should handle all flights booked', () => {
    const result = corpFlightBookings([[1,3,5]], 3)
    expect(result).toEqual([5, 5, 5])
  })
})`,
    solution: `function corpFlightBookings(bookings: number[][], n: number): number[] {
    const diff = new Array(n + 1).fill(0)

    // Build difference array
    for (const [first, last, seats] of bookings) {
        diff[first - 1] += seats
        diff[last] -= seats
    }

    // Convert difference array to actual seat counts
    const result: number[] = []
    let current = 0

    for (let i = 0; i < n; i++) {
        current += diff[i]
        result.push(current)
    }

    return result
}`,
    hints: [
      'Use a difference array for efficient range updates.',
      'For booking [first, last] += seats: diff[first-1] += seats, diff[last] -= seats.',
      'Reconstruct final array by computing prefix sum of difference array.',
      'Time complexity: O(m + n) where m is bookings, n is flights.',
    ],
  },
  {
    id: 'lc_1325_delete_leaves_with_given_value',
    title: 'Delete Leaves With a Given Value',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 292,
    acceptanceRate: 72,
    totalAttempts: 1420,
    tags: ['Tree', 'DFS', 'Recursion'],
    description: `Given a binary tree \`root\` and an integer \`target\`, delete all the leaf nodes with value \`target\`.

Note that once you delete a leaf node with value \`target\`, if its parent node becomes a leaf node and has the value \`target\`, it will also be deleted (and so on, deletion happens bottom-up).

**Example 1:**
\`\`\`
Input: root = [1,2,3,2,null,2,4], target = 2
Output: [1,null,3,null,4]

Explanation:
Leaf node (value 2) is deleted.
After deletion, new leaf node (value 2) is deleted.
After deletion, new leaf node (value 2) is deleted.
\`\`\`

**Constraints:**
- The number of nodes in the tree is in the range [1, 3000].
- 1 <= Node.val <= 6
- 1 <= target <= 6`,
    code: `class TreeNode {
    val: number
    left: TreeNode | null
    right: TreeNode | null
    constructor(val: number = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
        this.val = val
        this.left = left
        this.right = right
    }
}

function removeLeaves(root: TreeNode | null, target: number): TreeNode | null {
    // TODO: Delete leaf nodes with value target
    // Recursively delete and return null if node becomes leaf with target
    return root
}

// Test
const root = new TreeNode(1)
// Build tree: [1,2,3,2,null,2,4]
console.log(removeLeaves(root, 2))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Delete Leaves With Given Value', () => {
  it('should delete target leaves', () => {
    const root = new TreeNode(1)
    root.left = new TreeNode(2)
    root.right = new TreeNode(3)
    root.left.left = new TreeNode(2)
    root.right.left = new TreeNode(2)
    root.right.right = new TreeNode(4)

    const result = removeLeaves(root, 2)
    expect(result?.val).toBe(1)
    expect(result?.right?.val).toBe(3)
    expect(result?.right?.right?.val).toBe(4)
  })

  it('should handle all nodes deleted', () => {
    const root = new TreeNode(1)
    const result = removeLeaves(root, 1)
    expect(result).toBeNull()
  })

  it('should handle no matching leaves', () => {
    const root = new TreeNode(1)
    root.left = new TreeNode(2)
    const result = removeLeaves(root, 3)
    expect(result?.val).toBe(1)
    expect(result?.left?.val).toBe(2)
  })
})`,
    solution: `class TreeNode {
    val: number
    left: TreeNode | null
    right: TreeNode | null
    constructor(val: number = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
        this.val = val
        this.left = left
        this.right = right
    }
}

function removeLeaves(root: TreeNode | null, target: number): TreeNode | null {
    if (!root) return null

    // Recursively process left and right subtrees
    root.left = removeLeaves(root.left, target)
    root.right = removeLeaves(root.right, target)

    // If current node is a leaf with target value, delete it
    if (root.val === target && !root.left && !root.right) {
        return null
    }

    return root
}`,
    hints: [
      'Use post-order traversal (process children before parent).',
      'Recursively delete leaves in left and right subtrees.',
      'After deletion, check if current node becomes a leaf with target value.',
      'If yes, delete the current node by returning null.',
      'Continue until no more nodes can be deleted.',
    ],
  },
  {
    id: 'lc_370_range_addition_ii',
    title: 'Range Addition II',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 293,
    acceptanceRate: 54,
    totalAttempts: 1980,
    tags: ['Range Query', 'Geometry', 'Matrix'],
    description: `You are given an \`m x n\` matrix \`M\` initialized with all \`0\`'s and an array of operations \`ops\`, where \`ops[i] = [a_i, b_i]\` means M[x][y] should be incremented by one for all \`0 <= x < a_i\` and \`0 <= y < b_i\`.

Count and return the number of maximum integers in the matrix after performing all the operations.

**Example 1:**
\`\`\`
Input: m = 3, n = 3, ops = [[2,2],[3,3]]
Output: 4

Explanation: The maximum integer 2 has a count of 4 (and its coordinates are found at (0, 0), (0, 1), (1, 0), (1, 1)).
\`\`\`

**Example 2:**
\`\`\`
Input: m = 3, n = 3, ops = [[2,2],[3,3],[2,2],[3,3],[2,2],[3,3]]
Output: 4
\`\`\`

**Constraints:**
- 1 <= m, n <= 40000
- 1 <= ops.length <= 1000
- 1 <= a_i <= m
- 1 <= b_i <= n`,
    code: `function maxCount(m: number, n: number, ops: number[][]): number {
    // TODO: Count elements with maximum value after operations
    // Think about which elements are affected by all operations
    return 0
}

// Test
console.log(maxCount(3, 3, [[2,2],[3,3]]))  // Expected: 4
console.log(maxCount(3, 3, [[2,2],[3,3],[2,2],[3,3],[2,2],[3,3]]))  // Expected: 4`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Range Addition II', () => {
  it('should count maximum values', () => {
    expect(maxCount(3, 3, [[2,2],[3,3]])).toBe(4)
  })

  it('should handle duplicate operations', () => {
    expect(maxCount(3, 3, [[2,2],[3,3],[2,2],[3,3],[2,2],[3,3]])).toBe(4)
  })

  it('should handle single operation', () => {
    expect(maxCount(3, 3, [[1,1]])).toBe(1)
  })

  it('should handle no operations', () => {
    expect(maxCount(3, 3, [])).toBe(9)
  })

  it('should handle operation covering entire matrix', () => {
    expect(maxCount(2, 2, [[2,2]])).toBe(4)
  })
})`,
    solution: `function maxCount(m: number, n: number, ops: number[][]): number {
    // The maximum value will be in the intersection of all rectangles
    // Find the minimum dimensions across all operations
    let minA = m
    let minB = n

    for (const [a, b] of ops) {
        minA = Math.min(minA, a)
        minB = Math.min(minB, b)
    }

    return minA * minB
}`,
    hints: [
      'The maximum value is in cells that are covered by all operations.',
      'A cell (x, y) is covered by operation [a, b] if x < a and y < b.',
      'Find minimum a and minimum b across all operations.',
      'Elements in the top-left minA × minB rectangle have the maximum value.',
      'Return minA * minB as the count.',
    ],
  },
  {
    id: 'lc_1851_minimum_interval_to_change_by_one_element',
    title: 'Minimum Interval to Each Query',
    category: 'Segment Trees',
    difficulty: 'hard',
    order: 294,
    acceptanceRate: 28,
    totalAttempts: 1420,
    tags: ['Segment Tree', 'Interval', 'Sorting', 'Binary Search'],
    description: `You are given a 2D integer array \`intervals\`, where \`intervals[i] = [left_i, right_i]\` represents the \`i\`-th interval starting at \`left_i\` and ending at \`right_i\` (inclusive).

You are also given an integer array \`queries\` where \`queries[j]\` represents the \`j\`-th query value.

The answer to the \`j\`-th query is the size of the \`i\`-th interval that contains \`queries[j]\`. If no interval contains \`queries[j]\`, the answer is -1.

If multiple intervals contain \`queries[j]\`, you pick the interval with the smallest size.

**Example:**
\`\`\`
Input: intervals = [[1,4],[2,4]], queries = [2,3]
Output: [3,3]
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^5
- 1 <= queries.length <= 10^5
- intervals[i].length == 2
- 1 <= left_i <= right_i <= 2^31 - 1
- 1 <= queries[j] <= 2^31 - 1`,
    code: `function minIntervalForEachQuery(intervals: number[][], queries: number[]): number[] {
    // Create array of [interval_size, left, right]
    const sorted = intervals.map(([left, right]) => [right - left + 1, left, right]).sort((a, b) => a[0] - b[0])

    // Create array of [query_value, original_index]
    const queryIndex = queries.map((q, i) => [q, i]).sort((a, b) => a[0] - b[0])

    const result = new Array(queries.length).fill(-1)
    let i = 0

    for (const [query, idx] of queryIndex) {
        // Find all intervals that could contain this query
        const candidates: number[] = []

        for (let j = 0; j < sorted.length; j++) {
            const [size, left, right] = sorted[j]
            if (right < query) continue
            if (left > query) break
            if (left <= query && query <= right) {
                candidates.push(size)
            }
        }

        if (candidates.length > 0) {
            result[idx] = Math.min(...candidates)
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Minimum Interval to Each Query', () => {
  it('should find smallest containing intervals', () => {
    expect(minIntervalForEachQuery([[1,4],[2,4]], [2,3])).toEqual([3,3])
  })

  it('should return -1 for queries not in any interval', () => {
    expect(minIntervalForEachQuery([[1,2],[3,4]], [2])).toEqual([-1])
  })

  it('should handle multiple containing intervals', () => {
    expect(minIntervalForEachQuery([[1,10],[2,5],[3,4]], [5])).toEqual([4])
  })

  it('should handle boundary queries', () => {
    expect(minIntervalForEachQuery([[1,5]], [1,5])).toEqual([5, 5])
  })
})`,
    solution: `function minIntervalForEachQuery(intervals: number[][], queries: number[]): number[] {
    // Create array of [interval_size, left, right]
    const sorted = intervals.map(([left, right]) => [right - left + 1, left, right]).sort((a, b) => a[0] - b[0])

    // Create array of [query_value, original_index]
    const queryIndex = queries.map((q, i) => [q, i]).sort((a, b) => a[0] - b[0])

    const result = new Array(queries.length).fill(-1)
    let i = 0

    for (const [query, idx] of queryIndex) {
        // Find all intervals that could contain this query
        const candidates: number[] = []

        for (let j = 0; j < sorted.length; j++) {
            const [size, left, right] = sorted[j]
            if (right < query) continue
            if (left > query) break
            if (left <= query && query <= right) {
                candidates.push(size)
            }
        }

        if (candidates.length > 0) {
            result[idx] = Math.min(...candidates)
        }
    }

    return result
}`,
    hints: [
      'For each query, find all intervals containing it.',
      'Among those intervals, return the one with minimum size.',
      'Sort intervals by size for efficiency.',
      'Sort queries and process them in order.',
      'Use binary search or two pointers to find containing intervals.',
      'Time complexity: O((n + q) log n) with proper data structures.',
    ],
  },
  {
    id: 'lc_56_merge_intervals',
    title: 'Merge Intervals',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 295,
    acceptanceRate: 61,
    totalAttempts: 9420,
    tags: ['Interval', 'Sorting', 'Greedy'],
    description: `Given an array of \`intervals\` where \`intervals[i] = [start_i, end_i]\`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.

**Example 1:**
\`\`\`
Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]
Explanation: Since intervals [1,3] and [2,6] overlap, merge them into [1,6].
\`\`\`

**Example 2:**
\`\`\`
Input: intervals = [[1,4]]
Output: [[1,4]]
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^4
- intervals[i].length == 2
- 0 <= start_i <= end_i <= 10^4`,
    code: `function merge(intervals: number[][]): number[][] {
    if (intervals.length === 0) return []

    // Sort by start time
    intervals.sort((a, b) => a[0] - b[0])

    const merged: number[][] = [intervals[0]]

    for (let i = 1; i < intervals.length; i++) {
        const last = merged[merged.length - 1]
        const current = intervals[i]

        // If current overlaps with last, merge them
        if (current[0] <= last[1]) {
            last[1] = Math.max(last[1], current[1])
        } else {
            // No overlap, add as new interval
            merged.push(current)
        }
    }

    return merged
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Merge Intervals', () => {
  it('should merge overlapping intervals', () => {
    const result = merge([[1,3],[2,6],[8,10],[15,18]])
    expect(result).toEqual([[1,6],[8,10],[15,18]])
  })

  it('should return single interval as is', () => {
    expect(merge([[1,4]])).toEqual([[1,4]])
  })

  it('should handle touching intervals', () => {
    expect(merge([[1,2],[2,3]])).toEqual([[1,3]])
  })

  it('should handle completely overlapping intervals', () => {
    expect(merge([[1,5],[2,3]])).toEqual([[1,5]])
  })

  it('should handle no overlapping intervals', () => {
    expect(merge([[1,2],[3,4],[5,6]])).toEqual([[1,2],[3,4],[5,6]])
  })
})`,
    solution: `function merge(intervals: number[][]): number[][] {
    if (intervals.length === 0) return []

    // Sort by start time
    intervals.sort((a, b) => a[0] - b[0])

    const merged: number[][] = [intervals[0]]

    for (let i = 1; i < intervals.length; i++) {
        const last = merged[merged.length - 1]
        const current = intervals[i]

        // If current overlaps with last, merge them
        if (current[0] <= last[1]) {
            last[1] = Math.max(last[1], current[1])
        } else {
            // No overlap, add as new interval
            merged.push(current)
        }
    }

    return merged
}`,
    hints: [
      'Sort intervals by start time.',
      'Iterate through sorted intervals.',
      'If current interval overlaps with last merged interval, extend the last interval.',
      'Overlapping occurs when current[0] <= last[1].',
      'Otherwise, add current interval to result.',
      'Time complexity: O(n log n) for sorting.',
    ],
  },
]
