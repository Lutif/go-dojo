import { Problem } from '../types'

export const PROBLEMS: Problem[] = [
  {
    id: 'problem_1_two_sum',
    title: 'Two Sum',
    category: 'Hash Map',
    difficulty: 'easy',
    order: 1,
    acceptanceRate: 87,
    totalAttempts: 12840,
    tags: ['Array', 'Hash Map'],
    description: `Given an array of integers \`nums\` and an integer \`target\`, return the indices of the two numbers such that they add up to \`target\`.

You may assume that each input has exactly one solution, and you may not use the same element twice.

**Example 1:**
\`\`\`
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: nums[0] + nums[1] == 9, so we return [0, 1].
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,4], target = 6
Output: [1,2]
\`\`\`

**Constraints:**
- 2 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9
- -10^9 <= target <= 10^9`,
    code: `package main

import "fmt"

func twoSum(nums []int, target int) []int {
    // TODO: Return indices of two numbers that add up to target
    return []int{}
}

func main() {
    nums := []int{2, 7, 11, 15}
    result := twoSum(nums, 9)
    fmt.Println(result)
}`,
    testCode: `package main

import "testing"

func TestTwoSum(t *testing.T) {
    tests := []struct {
        nums   []int
        target int
        want   [2]int
    }{
        {[]int{2, 7, 11, 15}, 9, [2]int{0, 1}},
        {[]int{3, 2, 4}, 6, [2]int{1, 2}},
        {[]int{3, 3}, 6, [2]int{0, 1}},
    }

    for _, tt := range tests {
        result := twoSum(tt.nums, tt.target)
        if len(result) != 2 || result[0] != tt.want[0] || result[1] != tt.want[1] {
            t.Errorf("twoSum(%v, %d) = %v, want %v", tt.nums, tt.target, result, tt.want)
        }
    }
}`,
    solution: `package main

func twoSum(nums []int, target int) []int {
    m := make(map[int]int)
    for i, num := range nums {
        complement := target - num
        if j, ok := m[complement]; ok {
            return []int{j, i}
        }
        m[num] = i
    }
    return []int{}
}`,
    hints: [
      'A very brute force way would be to search for all possible pairs of numbers but that would be too slow. Again, it\'s best to try out brute force solutions for just length of completeness and to verify that it would be too slow before moving on to the next approach. So, if we fix one of the numbers, say x, we have to find another number, say y, such that x + y = target. Can we get y from x? Yes, y = target - x. So we need to find if target - x exists in the list.',
      'If we use a hash table to record all the numbers we\'ve seen, we can check if target - x exists in O(1) time when we encounter x. What are the pros and cons of this approach? It\'s a good trade-off to use a hash table. Your space complexity is O(n) but your time complexity is O(n). Note that for the two-pass hash table approach, we add all elements to the table first, and then check if each element\'s complement exists in it. For the one-pass hash table approach, we add elements to the table as we go and at each iteration, we check if the element\'s complement already exists in the table. What is the difference? If we do it in one pass, we do the saves on space because we do not need to store all of the elements.'
    ],
    requires: [],
    relatedProblems: ['problem_2_three_sum'],
  },
  {
    id: 'problem_2_three_sum',
    title: '3Sum',
    category: 'Arrays',
    difficulty: 'medium',
    order: 2,
    acceptanceRate: 32,
    totalAttempts: 8920,
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: `Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

Notice that the solution set must not contain duplicate triplets.

**Example 1:**
\`\`\`
Input: nums = [-1,0,1,2,-1,-4]
Output: [[-1,-1,2],[-1,0,1]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0]
Output: []
\`\`\`

**Constraints:**
- 3 <= nums.length <= 3000
- -10^5 <= nums[i] <= 10^5`,
    code: `package main

func threeSum(nums []int) [][]int {
    // TODO: Return all unique triplets that sum to zero
    return [][]int{}
}`,
    testCode: `package main

import "testing"

func TestThreeSum(t *testing.T) {
    tests := []struct {
        nums []int
        want [][]int
    }{
        {[]int{-1, 0, 1, 2, -1, -4}, [][]int{{-1, -1, 2}, {-1, 0, 1}}},
        {[]int{0}, [][]int{}},
    }

    for _, tt := range tests {
        result := threeSum(tt.nums)
        if len(result) != len(tt.want) {
            t.Errorf("threeSum(%v) returned %d triplets, want %d", tt.nums, len(result), len(tt.want))
        }
    }
}`,
    solution: `package main

import "sort"

func threeSum(nums []int) [][]int {
    sort.Ints(nums)
    var result [][]int

    for i := 0; i < len(nums)-2; i++ {
        if i > 0 && nums[i] == nums[i-1] {
            continue
        }

        target := -nums[i]
        left, right := i+1, len(nums)-1

        for left < right {
            sum := nums[left] + nums[right]
            if sum == target {
                result = append(result, []int{nums[i], nums[left], nums[right]})
                for left < right && nums[left] == nums[left+1] {
                    left++
                }
                for left < right && nums[right] == nums[right-1] {
                    right--
                }
                left++
                right--
            } else if sum < target {
                left++
            } else {
                right--
            }
        }
    }
    return result
}`,
    hints: ['Start by fixing one element and find two others that sum to its negative.', 'Use sorting and two pointers to efficiently find pairs.'],
    requires: ['problem_1_two_sum'],
    relatedProblems: [],
  },
  {
    id: 'problem_3_contains_dup',
    title: 'Contains Duplicate',
    category: 'Hash Map',
    difficulty: 'easy',
    order: 3,
    acceptanceRate: 92,
    totalAttempts: 5420,
    tags: ['Array', 'Hash Map', 'Sorting'],
    description: `Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.

**Example 1:**
\`\`\`
Input: nums = [1,2,3,1]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,3,4]
Output: false
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- -10^9 <= nums[i] <= 10^9`,
    code: `package main

func containsDuplicate(nums []int) bool {
    // TODO: Return true if any value appears more than once
    return false
}`,
    testCode: `package main

import "testing"

func TestContainsDuplicate(t *testing.T) {
    tests := []struct {
        nums []int
        want bool
    }{
        {[]int{1, 2, 3, 1}, true},
        {[]int{1, 2, 3, 4}, false},
    }

    for _, tt := range tests {
        result := containsDuplicate(tt.nums)
        if result != tt.want {
            t.Errorf("containsDuplicate(%v) = %v, want %v", tt.nums, result, tt.want)
        }
    }
}`,
    solution: `package main

func containsDuplicate(nums []int) bool {
    seen := make(map[int]bool)
    for _, num := range nums {
        if seen[num] {
            return true
        }
        seen[num] = true
    }
    return false
}`,
    hints: ['Use a hash map to track which numbers you\'ve seen.'],
    requires: [],
    relatedProblems: ['problem_1_two_sum'],
  },
]

export function getAllProblems(): Problem[] {
  return PROBLEMS
}

export function getProblemsByCategory(category: string): Problem[] {
  return PROBLEMS.filter((p) => p.category === category)
}

export function getProblemsByDifficulty(difficulty: string): Problem[] {
  return PROBLEMS.filter((p) => p.difficulty === difficulty)
}
