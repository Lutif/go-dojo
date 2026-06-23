import { Problem } from '../types'

export const PROBLEMS_TWO_POINTERS_GREEDY: Problem[] = [
  {
    id: 'lc_015_3sum',
    title: '3Sum',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 191,
    acceptanceRate: 33,
    totalAttempts: 5420,
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `Given an integer array \`nums\`, return all the triplets [nums[i], nums[j], nums[k]] such that i != j != k and nums[i] + nums[j] + nums[k] == 0.

The solution set must not contain duplicate triplets.

**Example 1:**
\`\`\`
Input: nums = [-1, 0, 1, 2, -1, -4]
Output: [[-1, -1, 2], [-1, 0, 1]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0]
Output: []
\`\`\`

**Constraints:**
- 3 <= nums.length <= 3000
- -10^5 <= nums[i] <= 10^5`,
    code: `function threeSum(nums: number[]): number[][] {
    nums.sort((a, b) => a - b)
    const result: number[][] = []

    for (let i = 0; i < nums.length - 2; i++) {
        if (nums[i] > 0) break
        if (i > 0 && nums[i] === nums[i - 1]) continue

        let left = i + 1
        let right = nums.length - 1

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right]
            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]])
                while (left < right && nums[left] === nums[left + 1]) left++
                while (left < right && nums[right] === nums[right - 1]) right--
                left++
                right--
            } else if (sum < 0) {
                left++
            } else {
                right--
            }
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('3Sum', () => {
  it('should find all triplets that sum to 0', () => {
    const result = threeSum([-1, 0, 1, 2, -1, -4])
    expect(result).toContainEqual([-1, -1, 2])
    expect(result).toContainEqual([-1, 0, 1])
    expect(result.length).toBe(2)
  })

  it('should return empty array for single element', () => {
    expect(threeSum([0])).toEqual([])
  })

  it('should handle negative triplets', () => {
    const result = threeSum([-2, 0, 1, 1, 2])
    expect(result).toContainEqual([-2, 0, 2])
    expect(result).toContainEqual([-2, 1, 1])
  })
})`,
    solution: `function threeSum(nums: number[]): number[][] {
    nums.sort((a, b) => a - b)
    const result: number[][] = []

    for (let i = 0; i < nums.length - 2; i++) {
        if (nums[i] > 0) break
        if (i > 0 && nums[i] === nums[i - 1]) continue

        let left = i + 1
        let right = nums.length - 1

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right]
            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]])
                while (left < right && nums[left] === nums[left + 1]) left++
                while (left < right && nums[right] === nums[right - 1]) right--
                left++
                right--
            } else if (sum < 0) {
                left++
            } else {
                right--
            }
        }
    }

    return result
}`,
    hints: [
      'Sort the array first to enable two-pointer technique and handle duplicates easily.',
      'Fix one element and find two others using two pointers.',
      'Skip duplicate values to avoid duplicate triplets in result.',
      'If sorted[i] > 0, no valid triplets exist (sum would be positive).',
    ],
    requires: [],
    relatedProblems: ['lc_016_3sum_closest', 'lc_018_4sum'],
  },

  {
    id: 'lc_016_3sum_closest',
    title: '3Sum Closest',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 192,
    acceptanceRate: 48,
    totalAttempts: 3120,
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `Given an integer array \`nums\` of length \`n\` and an integer \`target\`, find three numbers in \`nums\` such that the sum is closest to \`target\`.

Return the sum of the three numbers.

**Example 1:**
\`\`\`
Input: nums = [-1, 2, 1, -4], target = 1
Output: 2
Explanation: The sum that is closest to the target (1) is 2. (-1 + 2 + 1 = 2).
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0, 0, 0], target = 1
Output: 0
\`\`\`

**Constraints:**
- 3 <= nums.length <= 500
- -1000 <= nums[i] <= 1000
- -10^4 <= target <= 10^4`,
    code: `function threeSumClosest(nums: number[], target: number): number {
    nums.sort((a, b) => a - b)
    let closest = nums[0] + nums[1] + nums[2]

    for (let i = 0; i < nums.length - 2; i++) {
        let left = i + 1
        let right = nums.length - 1

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right]
            if (sum === target) return sum

            if (Math.abs(sum - target) < Math.abs(closest - target)) {
                closest = sum
            }

            if (sum < target) {
                left++
            } else {
                right--
            }
        }
    }

    return closest
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('3Sum Closest', () => {
  it('should find sum closest to target', () => {
    expect(threeSumClosest([-1, 2, 1, -4], 1)).toBe(2)
  })

  it('should handle all zeros', () => {
    expect(threeSumClosest([0, 0, 0], 1)).toBe(0)
  })

  it('should find exact match if exists', () => {
    expect(threeSumClosest([1, 1, 1, 0], -100)).toBe(2)
  })
})`,
    solution: `function threeSumClosest(nums: number[], target: number): number {
    nums.sort((a, b) => a - b)
    let closest = nums[0] + nums[1] + nums[2]

    for (let i = 0; i < nums.length - 2; i++) {
        let left = i + 1
        let right = nums.length - 1

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right]
            if (sum === target) return sum

            if (Math.abs(sum - target) < Math.abs(closest - target)) {
                closest = sum
            }

            if (sum < target) {
                left++
            } else {
                right--
            }
        }
    }

    return closest
}`,
    hints: [
      'Sort the array to enable two-pointer technique.',
      'Track the closest sum seen so far and update it when a closer sum is found.',
      'Move pointers based on whether current sum is less than or greater than target.',
    ],
    requires: [],
    relatedProblems: ['lc_015_3sum'],
  },

  {
    id: 'lc_018_4sum',
    title: '4Sum',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 193,
    acceptanceRate: 39,
    totalAttempts: 2840,
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `Given an array \`nums\` of \`n\` integers, return all unique quadruplets [nums[a], nums[b], nums[c], nums[d]] such that:
- 0 <= a, b, c, d < n
- a, b, c, and d are distinct
- nums[a] + nums[b] + nums[c] + nums[d] == target

**Example:**
\`\`\`
Input: nums = [1000000000, 1000000000, 1000000000, 1000000000], target = -294967296
Output: []

Input: nums = [1, 0, -1, 0, -2, 2], target = 0
Output: [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 200
- -10^9 <= nums[i] <= 10^9
- -10^9 <= target <= 10^9`,
    code: `function fourSum(nums: number[], target: number): number[][] {
    nums.sort((a, b) => a - b)
    const result: number[][] = []

    for (let i = 0; i < nums.length - 3; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue
        if (nums[i] + nums[i + 1] + nums[i + 2] + nums[i + 3] > target) break

        for (let j = i + 1; j < nums.length - 2; j++) {
            if (j > i + 1 && nums[j] === nums[j - 1]) continue
            if (nums[i] + nums[j] + nums[j + 1] + nums[j + 2] > target) break

            let left = j + 1
            let right = nums.length - 1

            while (left < right) {
                const sum = nums[i] + nums[j] + nums[left] + nums[right]
                if (sum === target) {
                    result.push([nums[i], nums[j], nums[left], nums[right]])
                    while (left < right && nums[left] === nums[left + 1]) left++
                    while (left < right && nums[right] === nums[right - 1]) right--
                    left++
                    right--
                } else if (sum < target) {
                    left++
                } else {
                    right--
                }
            }
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('4Sum', () => {
  it('should find all unique quadruplets summing to target', () => {
    const result = fourSum([1, 0, -1, 0, -2, 2], 0)
    expect(result).toContainEqual([-2, -1, 1, 2])
    expect(result).toContainEqual([-2, 0, 0, 2])
    expect(result).toContainEqual([-1, 0, 0, 1])
  })

  it('should return empty for no valid quadruplets', () => {
    expect(fourSum([1000000000, 1000000000, 1000000000, 1000000000], -294967296)).toEqual([])
  })

  it('should handle small arrays', () => {
    const result = fourSum([1, 0, -1, 0, -2, 2], 0)
    expect(result.length).toBeGreaterThan(0)
  })
})`,
    solution: `function fourSum(nums: number[], target: number): number[][] {
    nums.sort((a, b) => a - b)
    const result: number[][] = []

    for (let i = 0; i < nums.length - 3; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue
        if (nums[i] + nums[i + 1] + nums[i + 2] + nums[i + 3] > target) break

        for (let j = i + 1; j < nums.length - 2; j++) {
            if (j > i + 1 && nums[j] === nums[j - 1]) continue
            if (nums[i] + nums[j] + nums[j + 1] + nums[j + 2] > target) break

            let left = j + 1
            let right = nums.length - 1

            while (left < right) {
                const sum = nums[i] + nums[j] + nums[left] + nums[right]
                if (sum === target) {
                    result.push([nums[i], nums[j], nums[left], nums[right]])
                    while (left < right && nums[left] === nums[left + 1]) left++
                    while (left < right && nums[right] === nums[right - 1]) right--
                    left++
                    right--
                } else if (sum < target) {
                    left++
                } else {
                    right--
                }
            }
        }
    }

    return result
}`,
    hints: [
      'Sort the array to enable two-pointer technique.',
      'Use two nested loops for first two numbers, then two pointers for remaining two.',
      'Skip duplicate values to avoid duplicate quadruplets.',
      'Add early termination checks using sorted property.',
    ],
    requires: [],
    relatedProblems: ['lc_015_3sum', 'lc_016_3sum_closest'],
  },

  {
    id: 'lc_042_trapping_rain_water',
    title: 'Trapping Rain Water',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 194,
    acceptanceRate: 54,
    totalAttempts: 4320,
    tags: ['Array', 'Two Pointers', 'Dynamic Programming'],
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.

**Example 1:**
\`\`\`
Input: height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
Output: 6
Explanation: 6 units of water can be trapped.
\`\`\`

**Example 2:**
\`\`\`
Input: height = [4, 2, 0, 3, 2, 5]
Output: 9
\`\`\`

**Constraints:**
- n == height.length
- 1 <= n <= 2 * 10^4
- 0 <= height[i] <= 10^5`,
    code: `function trap(height: number[]): number {
    if (height.length < 3) return 0

    let left = 0
    let right = height.length - 1
    let leftMax = 0
    let rightMax = 0
    let water = 0

    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left]
            } else {
                water += leftMax - height[left]
            }
            left++
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right]
            } else {
                water += rightMax - height[right]
            }
            right--
        }
    }

    return water
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Trapping Rain Water', () => {
  it('should calculate trapped water correctly', () => {
    expect(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])).toBe(6)
  })

  it('should handle simple case', () => {
    expect(trap([4, 2, 0, 3, 2, 5])).toBe(9)
  })

  it('should return 0 for no water trapped', () => {
    expect(trap([0, 1, 2, 3])).toBe(0)
  })
})`,
    solution: `function trap(height: number[]): number {
    if (height.length < 3) return 0

    let left = 0
    let right = height.length - 1
    let leftMax = 0
    let rightMax = 0
    let water = 0

    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left]
            } else {
                water += leftMax - height[left]
            }
            left++
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right]
            } else {
                water += rightMax - height[right]
            }
            right--
        }
    }

    return water
}`,
    hints: [
      'Water at position i is determined by min(maxLeft, maxRight) - height[i].',
      'Use two pointers moving toward center, tracking maximum height seen so far.',
      'Always move pointer with smaller height to guarantee we process all relevant positions.',
    ],
    requires: [],
    relatedProblems: [],
  },

  {
    id: 'lc_075_sort_colors',
    title: 'Sort Colors',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 195,
    acceptanceRate: 61,
    totalAttempts: 3840,
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `Given an array \`nums\` with \`n\` objects colored red, white, or blue, sort them **in-place** so that objects of the same color are adjacent, with the colors in the order red, white, and blue.

Use integers 0, 1, and 2 to represent the color red, white, and blue, respectively.

You must solve this problem without using the library's sort function.

**Example 1:**
\`\`\`
Input: nums = [2, 0, 2, 1, 1, 0]
Output: [0, 0, 1, 1, 2, 2]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2, 4, 1]
Output: [1, 2, 4]
\`\`\`

**Constraints:**
- n == nums.length
- 1 <= n <= 300
- nums[i] is either 0, 1, or 2`,
    code: `function sortColors(nums: number[]): void {
    let p0 = 0
    let p1 = 0
    let p2 = nums.length - 1

    while (p1 <= p2) {
        if (nums[p1] === 0) {
            [nums[p0], nums[p1]] = [nums[p1], nums[p0]]
            p0++
            p1++
        } else if (nums[p1] === 1) {
            p1++
        } else {
            [nums[p1], nums[p2]] = [nums[p2], nums[p1]]
            p2--
        }
    }
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Sort Colors', () => {
  it('should sort colors in-place', () => {
    const nums = [2, 0, 2, 1, 1, 0]
    sortColors(nums)
    expect(nums).toEqual([0, 0, 1, 1, 2, 2])
  })

  it('should handle single element', () => {
    const nums = [1]
    sortColors(nums)
    expect(nums).toEqual([1])
  })

  it('should handle already sorted array', () => {
    const nums = [0, 1, 2]
    sortColors(nums)
    expect(nums).toEqual([0, 1, 2])
  })
})`,
    solution: `function sortColors(nums: number[]): void {
    let p0 = 0
    let p1 = 0
    let p2 = nums.length - 1

    while (p1 <= p2) {
        if (nums[p1] === 0) {
            [nums[p0], nums[p1]] = [nums[p1], nums[p0]]
            p0++
            p1++
        } else if (nums[p1] === 1) {
            p1++
        } else {
            [nums[p1], nums[p2]] = [nums[p2], nums[p1]]
            p2--
        }
    }
}`,
    hints: [
      'Use three pointers: p0 for 0s (grows right), p1 for current element, p2 for 2s (grows left).',
      'Swap elements at p1 with p0 when encountering 0, with p2 when encountering 2.',
      'Move p1 only when it points to 1 (already in correct section).',
    ],
    requires: [],
    relatedProblems: [],
  },

  {
    id: 'lc_1090_largest_values_from_labels',
    title: 'Rearrange by Height',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 196,
    acceptanceRate: 71,
    totalAttempts: 1920,
    tags: ['Array', 'Greedy', 'Sorting'],
    description: `You are given an array \`people\` where people[i] = [stature, index]. All people in a queue are dressed in a peculiar manner: if they were all to stand in front of you in a queue in their current order, the taller people in the front of the queue would block the shorter people behind them.

Return an array of indices such that if the people were reordered according to the returned indices in a specific order, the queue property is satisfied.

**Example 1:**
\`\`\`
Input: people = [[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]
Output: [5, 2, 0, 1, 3, 4]
\`\`\`

**Constraints:**
- 1 <= people.length <= 2000
- 0 <= h <= 10^9
- 0 <= index <= people.length - 1`,
    code: `function reconstructQueue(people: number[][]): number[][] {
    // TODO: Rearrange people so taller people in front don't block shorter
    // Sort by height descending, then by index ascending
    // Insert greedily by index
    return []
}

// Test
console.log(reconstructQueue([[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Rearrange by Height', () => {
  it('should reconstruct queue correctly', () => {
    const result = reconstructQueue([[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]])
    expect(result).toEqual([[5, 0], [7, 0], [5, 2], [6, 1], [4, 4], [7, 1]])
  })

  it('should handle single person', () => {
    expect(reconstructQueue([[0, 0]])).toEqual([[0, 0]])
  })
})`,
    solution: `function reconstructQueue(people: number[][]): number[][] {
    people.sort((a, b) => {
        if (a[0] !== b[0]) return b[0] - a[0]
        return a[1] - b[1]
    })

    const result: number[][] = []
    for (const person of people) {
        result.splice(person[1], 0, person)
    }

    return result
}`,
    hints: [
      'Sort by height descending, then by index ascending.',
      'Iterate through sorted people and insert each at their specified index.',
      'Taller people don\'t block shorter ones, so we can place them first.',
    ],
    requires: [],
    relatedProblems: [],
  },

  {
    id: 'lc_977_squares_of_sorted_array',
    title: 'Squares of a Sorted Array',
    category: 'Two Pointers',
    difficulty: 'easy',
    order: 197,
    acceptanceRate: 77,
    totalAttempts: 5120,
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `Given an integer array \`nums\` sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.

**Example 1:**
\`\`\`
Input: nums = [-4, -1, 0, 3, 10]
Output: [0, 1, 9, 16, 100]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [-7, -3, 2, 3, 11]
Output: [4, 9, 9, 49, 121]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- -10^4 <= nums[i] <= 10^4
- nums is sorted in non-decreasing order`,
    code: `function sortedSquares(nums: number[]): number[] {
    const result = new Array(nums.length).fill(0)
    let left = 0
    let right = nums.length - 1

    for (let i = nums.length - 1; i >= 0; i--) {
        if (Math.abs(nums[left]) > Math.abs(nums[right])) {
            result[i] = nums[left] * nums[left]
            left++
        } else {
            result[i] = nums[right] * nums[right]
            right--
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Squares of Sorted Array', () => {
  it('should return squared values sorted', () => {
    expect(sortedSquares([-4, -1, 0, 3, 10])).toEqual([0, 1, 9, 16, 100])
  })

  it('should handle all negative numbers', () => {
    expect(sortedSquares([-7, -3, 2, 3, 11])).toEqual([4, 9, 9, 49, 121])
  })

  it('should handle single element', () => {
    expect(sortedSquares([0])).toEqual([0])
  })
})`,
    solution: `function sortedSquares(nums: number[]): number[] {
    const result = new Array(nums.length).fill(0)
    let left = 0
    let right = nums.length - 1

    for (let i = nums.length - 1; i >= 0; i--) {
        if (Math.abs(nums[left]) > Math.abs(nums[right])) {
            result[i] = nums[left] * nums[left]
            left++
        } else {
            result[i] = nums[right] * nums[right]
            right--
        }
    }

    return result
}`,
    hints: [
      'The largest squares come from either end of the sorted array.',
      'Use two pointers at start and end, compare absolute values.',
      'Fill result array from right to left with largest squares first.',
    ],
    requires: [],
    relatedProblems: [],
  },

  {
    id: 'lc_349_intersection_of_two_arrays',
    title: 'Intersection of Two Arrays',
    category: 'Two Pointers',
    difficulty: 'easy',
    order: 198,
    acceptanceRate: 68,
    totalAttempts: 2640,
    tags: ['Array', 'Hash Set', 'Two Pointers'],
    description: `Given two integer arrays \`nums1\` and \`nums2\`, return an array of their intersection. Each element in the result must be unique and you may return the result in any order.

**Example 1:**
\`\`\`
Input: nums1 = [1, 2, 2, 1], nums2 = [2, 2]
Output: [2]
\`\`\`

**Example 2:**
\`\`\`
Input: nums1 = [4, 9, 5], nums2 = [9, 4, 9, 8, 4]
Output: [4, 9] or [9, 4]
\`\`\`

**Constraints:**
- 1 <= nums1.length, nums2.length <= 1000
- 0 <= nums1[i], nums2[i] <= 1000`,
    code: `function intersection(nums1: number[], nums2: number[]): number[] {
    // TODO: Return unique elements present in both arrays
    // Use Set or two pointers after sorting
    return []
}

// Test
console.log(intersection([1, 2, 2, 1], [2, 2])) // Output: [2]`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Intersection of Two Arrays', () => {
  it('should return intersection', () => {
    expect(intersection([1, 2, 2, 1], [2, 2])).toEqual([2])
  })

  it('should return multiple intersections', () => {
    const result = intersection([4, 9, 5], [9, 4, 9, 8, 4])
    expect(result).toContain(4)
    expect(result).toContain(9)
    expect(result.length).toBe(2)
  })

  it('should return empty for no intersection', () => {
    expect(intersection([1, 2], [3, 4])).toEqual([])
  })
})`,
    solution: `function intersection(nums1: number[], nums2: number[]): number[] {
    const set1 = new Set(nums1)
    const result: number[] = []

    for (const num of nums2) {
        if (set1.has(num)) {
            result.push(num)
            set1.delete(num)
        }
    }

    return result
}`,
    hints: [
      'Use a Set to store unique elements from first array.',
      'Iterate through second array and check membership in set.',
      'Remove found elements to ensure uniqueness in result.',
      'Alternative: Sort both arrays and use two pointers.',
    ],
    requires: [],
    relatedProblems: ['lc_350_intersection_of_two_arrays_ii'],
  },

  {
    id: 'lc_350_intersection_of_two_arrays_ii',
    title: 'Intersection of Two Arrays II',
    category: 'Two Pointers',
    difficulty: 'easy',
    order: 199,
    acceptanceRate: 62,
    totalAttempts: 2420,
    tags: ['Array', 'Hash Map', 'Two Pointers'],
    description: `Given two integer arrays \`nums1\` and \`nums2\`, return an array of their intersection. Each element in the result must appear as many times as it shows in both arrays and you may return the result in any order.

**Example 1:**
\`\`\`
Input: nums1 = [1, 2, 2, 1], nums2 = [2, 2]
Output: [2, 2]
\`\`\`

**Example 2:**
\`\`\`
Input: nums1 = [4, 9, 5, 9, 8, 4], nums2 = [9, 4, 9, 8, 4]
Output: [4, 9] or [9, 4] (each element appears once or twice)
\`\`\`

**Constraints:**
- 1 <= nums1.length, nums2.length <= 1000
- 0 <= nums1[i], nums2[i] <= 1000`,
    code: `function intersect(nums1: number[], nums2: number[]): number[] {
    const map = new Map<number, number>()

    for (const num of nums1) {
        map.set(num, (map.get(num) ?? 0) + 1)
    }

    const result: number[] = []
    for (const num of nums2) {
        if (map.has(num) && map.get(num)! > 0) {
            result.push(num)
            map.set(num, map.get(num)! - 1)
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Intersection of Two Arrays II', () => {
  it('should return intersection with duplicates', () => {
    const result = intersect([1, 2, 2, 1], [2, 2])
    expect(result).toEqual([2, 2])
  })

  it('should handle multiple duplicates', () => {
    const result = intersect([4, 9, 5, 9, 8, 4], [9, 4, 9, 8, 4])
    expect(result.sort()).toEqual([4, 8, 9, 9].sort())
  })

  it('should return empty for no intersection', () => {
    expect(intersect([1, 2], [3, 4])).toEqual([])
  })
})`,
    solution: `function intersect(nums1: number[], nums2: number[]): number[] {
    const map = new Map<number, number>()

    for (const num of nums1) {
        map.set(num, (map.get(num) ?? 0) + 1)
    }

    const result: number[] = []
    for (const num of nums2) {
        if (map.has(num) && map.get(num)! > 0) {
            result.push(num)
            map.set(num, map.get(num)! - 1)
        }
    }

    return result
}`,
    hints: [
      'Build frequency map of first array.',
      'Iterate through second array, checking map and decrementing counts.',
      'Include element in result only if count > 0.',
      'Alternative: Sort both arrays and use two pointers.',
    ],
    requires: [],
    relatedProblems: ['lc_349_intersection_of_two_arrays'],
  },

  {
    id: 'lc_202_happy_number',
    title: 'Happy Number',
    category: 'Two Pointers',
    difficulty: 'easy',
    order: 200,
    acceptanceRate: 57,
    totalAttempts: 1840,
    tags: ['Math', 'Hash Set', 'Two Pointers'],
    description: `Write an algorithm to determine if a number \`n\` is happy.

A happy number is defined by the following process:
- Starting with any positive integer, replace the number by the sum of the squares of its digits.
- Repeat the process until the number equals 1 (where it will stay), or it loops endlessly in a cycle which does not include 1.
- Those numbers for which this process ends in 1 are happy.

Return true if n is a happy number, and false if not.

**Example 1:**
\`\`\`
Input: n = 19
Output: true
Explanation: 1^2 + 9^2 = 82, 8^2 + 2^2 = 68, 6^2 + 8^2 = 100, 1^2 + 0^2 + 0^2 = 1
\`\`\`

**Example 2:**
\`\`\`
Input: n = 2
Output: false
\`\`\`

**Constraints:**
- 1 <= n <= 2^31 - 1`,
    code: `function isHappy(n: number): boolean {
    const sumOfSquares = (num: number): number => {
        let sum = 0
        while (num > 0) {
            const digit = num % 10
            sum += digit * digit
            num = Math.floor(num / 10)
        }
        return sum
    }

    let slow = n
    let fast = sumOfSquares(n)

    while (fast !== 1 && slow !== fast) {
        slow = sumOfSquares(slow)
        fast = sumOfSquares(sumOfSquares(fast))
    }

    return fast === 1
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Happy Number', () => {
  it('should identify happy numbers', () => {
    expect(isHappy(19)).toBe(true)
  })

  it('should identify non-happy numbers', () => {
    expect(isHappy(2)).toBe(false)
  })

  it('should handle single digit happy numbers', () => {
    expect(isHappy(1)).toBe(true)
    expect(isHappy(7)).toBe(true)
  })
})`,
    solution: `function isHappy(n: number): boolean {
    const sumOfSquares = (num: number): number => {
        let sum = 0
        while (num > 0) {
            const digit = num % 10
            sum += digit * digit
            num = Math.floor(num / 10)
        }
        return sum
    }

    let slow = n
    let fast = sumOfSquares(n)

    while (fast !== 1 && slow !== fast) {
        slow = sumOfSquares(slow)
        fast = sumOfSquares(sumOfSquares(fast))
    }

    return fast === 1
}`,
    hints: [
      'Use Floyd\'s cycle detection (tortoise and hare) algorithm.',
      'Slow pointer advances by one step, fast by two steps.',
      'If they meet at 1, it\'s a happy number.',
      'Alternative: Use Set to detect cycles.',
    ],
    requires: [],
    relatedProblems: [],
  },

  {
    id: 'lc_050_powx_n',
    title: 'Pow(x, n)',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 201,
    acceptanceRate: 34,
    totalAttempts: 3200,
    tags: ['Math', 'Recursion', 'Binary Search'],
    description: `Implement pow(x, n), which calculates x raised to the power n (i.e., x^n).

**Example 1:**
\`\`\`
Input: x = 2.00000, n = 10
Output: 1024.00000
\`\`\`

**Example 2:**
\`\`\`
Input: x = 2.10000, n = 3
Output: 9.26100
\`\`\`

**Example 3:**
\`\`\`
Input: x = 2.00000, n = -2
Output: 0.25000
Explanation: 2^-2 = 1/2^2 = 1/4 = 0.25
\`\`\`

**Constraints:**
- -100.0 < x < 100.0
- -2^31 <= n <= 2^31 - 1
- -10^4 <= x^n <= 10^4`,
    code: `function myPow(x: number, n: number): number {
    // TODO: Calculate x raised to power n efficiently
    // Use fast exponentiation (binary exponentiation)
    return 0
}

// Test
console.log(myPow(2, 10)) // Output: 1024
console.log(myPow(2, -2)) // Output: 0.25`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Pow(x, n)', () => {
  it('should calculate positive powers', () => {
    expect(myPow(2, 10)).toBe(1024)
  })

  it('should calculate negative powers', () => {
    expect(myPow(2, -2)).toBeCloseTo(0.25, 5)
  })

  it('should handle zero exponent', () => {
    expect(myPow(2, 0)).toBe(1)
  })

  it('should handle decimal base', () => {
    expect(myPow(2.1, 3)).toBeCloseTo(9.261, 3)
  })
})`,
    solution: `function myPow(x: number, n: number): number {
    if (n === 0) return 1

    if (n < 0) {
        x = 1 / x
        n = -n
    }

    let result = 1
    let base = x

    while (n > 0) {
        if (n % 2 === 1) {
            result *= base
        }
        base *= base
        n = Math.floor(n / 2)
    }

    return result
}`,
    hints: [
      'Use binary exponentiation: if n is even, x^n = (x^2)^(n/2).',
      'If n is odd, x^n = x * x^(n-1).',
      'Handle negative exponents by inverting x and negating n.',
      'Iterate using bit operations or division by 2.',
    ],
    requires: [],
    relatedProblems: [],
  },

  {
    id: 'lc_134_gas_station',
    title: 'Gas Station',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 202,
    acceptanceRate: 49,
    totalAttempts: 1920,
    tags: ['Array', 'Greedy'],
    description: `There are n gas stations along a circular route, where the amount of gas at the ith station is gas[i].

You have a car with an unlimited gas tank and it costs cost[i] of gas to travel from station i to station (i + 1). You begin the journey with an empty tank at one of the gas stations.

Given two integer arrays gas and cost, return the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return -1. If there exists a solution, it is guaranteed to be unique.

**Example 1:**
\`\`\`
Input: gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]
Output: 3
\`\`\`

**Constraints:**
- n == gas.length == cost.length
- 1 <= n <= 10^5
- 0 <= gas[i], cost[i] <= 10^4`,
    code: `function canCompleteCircuit(gas: number[], cost: number[]): number {
    let totalGas = 0
    let totalCost = 0
    let currentGas = 0
    let startIndex = 0

    for (let i = 0; i < gas.length; i++) {
        totalGas += gas[i]
        totalCost += cost[i]
        currentGas += gas[i] - cost[i]

        if (currentGas < 0) {
            startIndex = i + 1
            currentGas = 0
        }
    }

    return totalGas >= totalCost ? startIndex : -1
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Gas Station', () => {
  it('should find starting station', () => {
    expect(canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2])).toBe(3)
  })

  it('should return -1 when impossible', () => {
    expect(canCompleteCircuit([2], [3])).toBe(-1)
  })

  it('should handle sufficient gas', () => {
    expect(canCompleteCircuit([5, 1, 2, 3, 4], [4, 4, 1, 5, 1])).toBe(0)
  })
})`,
    solution: `function canCompleteCircuit(gas: number[], cost: number[]): number {
    let totalGas = 0
    let totalCost = 0
    let currentGas = 0
    let startIndex = 0

    for (let i = 0; i < gas.length; i++) {
        totalGas += gas[i]
        totalCost += cost[i]
        currentGas += gas[i] - cost[i]

        if (currentGas < 0) {
            startIndex = i + 1
            currentGas = 0
        }
    }

    return totalGas >= totalCost ? startIndex : -1
}`,
    hints: [
      'Total gas must be >= total cost for a solution to exist.',
      'Greedily find starting point: if currentGas < 0, reset and try next station.',
      'If we can reach a station, we can reach all stations after it from there.',
    ],
    requires: [],
    relatedProblems: [],
  },

  {
    id: 'lc_055_jump_game',
    title: 'Jump Game',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 203,
    acceptanceRate: 41,
    totalAttempts: 2840,
    tags: ['Array', 'Greedy', 'Dynamic Programming'],
    description: `You are given an integer array \`nums\` where you are initially positioned at the first index. Each element in the array represents your maximum jump length from that position.

Determine if you can reach the last index.

**Example 1:**
\`\`\`
Input: nums = [2, 3, 1, 1, 4]
Output: true
Explanation: Jump 1 step from index 0 to 1, then 3 steps to the last index.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3, 2, 1, 0, 4]
Output: false
Explanation: Always arrive at index 3. Max jump length = 0.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- 0 <= nums[i] <= 10^5`,
    code: `function canJump(nums: number[]): boolean {
    // TODO: Determine if you can reach the last index
    // Greedy: track maximum reachable index
    return false
}

// Test
console.log(canJump([2, 3, 1, 1, 4])) // Output: true`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Jump Game', () => {
  it('should determine if jump is possible', () => {
    expect(canJump([2, 3, 1, 1, 4])).toBe(true)
  })

  it('should return false when stuck', () => {
    expect(canJump([3, 2, 1, 0, 4])).toBe(false)
  })

  it('should handle single element', () => {
    expect(canJump([0])).toBe(true)
  })

  it('should handle large jump values', () => {
    expect(canJump([100, 0])).toBe(true)
  })
})`,
    solution: `function canJump(nums: number[]): boolean {
    let maxReach = 0

    for (let i = 0; i < nums.length; i++) {
        if (i > maxReach) return false
        maxReach = Math.max(maxReach, i + nums[i])
        if (maxReach >= nums.length - 1) return true
    }

    return false
}`,
    hints: [
      'Track the maximum index reachable from current position.',
      'If current index > maxReach, position is unreachable.',
      'Update maxReach as you iterate through the array.',
      'Early termination when maxReach >= length - 1.',
    ],
    requires: [],
    relatedProblems: ['lc_045_jump_game_ii'],
  },

  {
    id: 'lc_045_jump_game_ii',
    title: 'Jump Game II',
    category: 'Two Pointers',
    difficulty: 'medium',
    order: 204,
    acceptanceRate: 35,
    totalAttempts: 1960,
    tags: ['Array', 'Greedy', 'BFS'],
    description: `Given an integer array \`nums\` where you are initially positioned at the first index. Each element represents your maximum jump length from that position.

Return the minimum number of jumps to reach the last index.

**Example 1:**
\`\`\`
Input: nums = [2, 3, 1, 1, 4]
Output: 2
Explanation: Jump 1 step from index 0 to 1, then 3 steps to the last index.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2, 3, 0, 1, 4]
Output: 2
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- 0 <= nums[i] <= 1000`,
    code: `function jump(nums: number[]): number {
    // TODO: Return minimum number of jumps to reach last index
    // Greedy with two pointers tracking current and next range
    return 0
}

// Test
console.log(jump([2, 3, 1, 1, 4])) // Output: 2`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Jump Game II', () => {
  it('should return minimum jumps', () => {
    expect(jump([2, 3, 1, 1, 4])).toBe(2)
  })

  it('should handle single element', () => {
    expect(jump([0])).toBe(0)
  })

  it('should handle two elements', () => {
    expect(jump([1, 1])).toBe(1)
  })

  it('should find minimum path', () => {
    expect(jump([2, 3, 0, 1, 4])).toBe(2)
  })
})`,
    solution: `function jump(nums: number[]): number {
    let jumps = 0
    let currentEnd = 0
    let farthest = 0

    for (let i = 0; i < nums.length - 1; i++) {
        farthest = Math.max(farthest, i + nums[i])

        if (i === currentEnd) {
            jumps++
            currentEnd = farthest
        }
    }

    return jumps
}`,
    hints: [
      'Greedy: use two pointers to track current jump range and next jump range.',
      'When reaching end of current range, make another jump (increment counter).',
      'Update farthest position reachable from current range.',
      'Continue until reaching last index.',
    ],
    requires: [],
    relatedProblems: ['lc_055_jump_game'],
  },

  {
    id: 'lc_135_candy',
    title: 'Candy',
    category: 'Two Pointers',
    difficulty: 'hard',
    order: 205,
    acceptanceRate: 37,
    totalAttempts: 1620,
    tags: ['Array', 'Greedy'],
    description: `There are n children sitting in a line. Each child is assigned a rating value given in the array ratings.

You are giving candies to these children with the following restrictions:
- Each child must receive at least one candy.
- Children with a higher rating get more candies than their neighbors with a lower rating.

Return the minimum number of candies you need to give.

**Example 1:**
\`\`\`
Input: ratings = [1, 0, 2]
Output: 5
Explanation: You can allocate to the first, second and third child with 2, 1, 2 candies respectively.
\`\`\`

**Example 2:**
\`\`\`
Input: ratings = [1, 2, 2]
Output: 4
Explanation: You can allocate to the first, second and third child with 1, 2, 1 candies respectively.
\`\`\`

**Constraints:**
- n == ratings.length
- 1 <= n <= 2 * 10^4
- 0 <= ratings[i] <= 2 * 10^4`,
    code: `function candy(ratings: number[]): number {
    const n = ratings.length
    const candies = new Array(n).fill(1)

    // Left to right: if rating increases, give more candy
    for (let i = 1; i < n; i++) {
        if (ratings[i] > ratings[i - 1]) {
            candies[i] = candies[i - 1] + 1
        }
    }

    // Right to left: if rating increases (going left), ensure we have more candy
    for (let i = n - 2; i >= 0; i--) {
        if (ratings[i] > ratings[i + 1]) {
            candies[i] = Math.max(candies[i], candies[i + 1] + 1)
        }
    }

    return candies.reduce((sum, c) => sum + c, 0)
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Candy', () => {
  it('should distribute minimum candies correctly', () => {
    expect(candy([1, 0, 2])).toBe(5)
  })

  it('should handle monotonic increases', () => {
    expect(candy([1, 2, 2])).toBe(4)
  })

  it('should handle single child', () => {
    expect(candy([1])).toBe(1)
  })

  it('should handle all same ratings', () => {
    expect(candy([1, 1, 1])).toBe(3)
  })
})`,
    solution: `function candy(ratings: number[]): number {
    const n = ratings.length
    const candies = new Array(n).fill(1)

    // Left to right: if rating increases, give more candy
    for (let i = 1; i < n; i++) {
        if (ratings[i] > ratings[i - 1]) {
            candies[i] = candies[i - 1] + 1
        }
    }

    // Right to left: if rating increases (going left), ensure we have more candy
    for (let i = n - 2; i >= 0; i--) {
        if (ratings[i] > ratings[i + 1]) {
            candies[i] = Math.max(candies[i], candies[i + 1] + 1)
        }
    }

    return candies.reduce((sum, c) => sum + c, 0)
}`,
    hints: [
      'Use two passes: left-to-right and right-to-left.',
      'First pass: ensure higher rating than left neighbor gets more candy.',
      'Second pass: ensure higher rating than right neighbor gets more candy.',
      'Take maximum of both constraints for each position.',
    ],
    requires: [],
    relatedProblems: [],
  },
]
