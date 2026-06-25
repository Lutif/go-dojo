interface Problem {
  id: string
  title: string
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
  order: number
  acceptanceRate: number
  totalAttempts: number
  tags: string[]
  description: string
  code: string
  testCode: string
  solution: string
  hints: string[]
  requires: string[]
  relatedProblems: string[]
}

export const combinatoricsProblems476To490: Problem[] = [
  // Problem 476: Permutations
  {
    id: 'lc_476_permutations',
    title: 'Permutations',
    category: 'Combinatorics',
    difficulty: 'easy',
    order: 476,
    acceptanceRate: 78,
    totalAttempts: 5400,
    tags: ['Combinatorics', 'Permutations', 'Backtracking'],
    description: `Given an array of distinct integers, return all possible permutations of the array.

You can return the answer in any order.

**Example 1:**
\`\`\`
Input: nums = [1,2,3]
Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0,1]
Output: [[0,1],[1,0]]
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [1]
Output: [[1]]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 6
- -10 <= nums[i] <= 10
- All integers are unique`,
    code: `package main

func Permute(nums []int) [][]int {
    result := [][]int{}
    backtrack := func(path []int, used []bool) {}
    backtrack = func(path []int, used []bool) {
        if len(path) == len(nums) {
            perm := make([]int, len(path))
            copy(perm, path)
            result = append(result, perm)
            return
        }
        for i := range nums {
            if !used[i] {
                used[i] = true
                path = append(path, nums[i])
                backtrack(path, used)
                path = path[:len(path)-1]
                used[i] = false
            }
        }
    }
    backtrack([]int{}, make([]bool, len(nums)))
    return result
}
`,
    testCode: `package main

import "testing"

func TestPermute(t *testing.T) {
    tests := []struct {
        name string
        nums []int
        want int // number of permutations
    }{
        {
            name: "three elements",
            nums: []int{1, 2, 3},
            want: 6,
        },
        {
            name: "two elements",
            nums: []int{0, 1},
            want: 2,
        },
        {
            name: "single element",
            nums: []int{1},
            want: 1,
        },
        {
            name: "four elements",
            nums: []int{1, 2, 3, 4},
            want: 24,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := Permute(tt.nums)
            if len(result) != tt.want {
                t.Errorf("Permute(%v) returned %d permutations, want %d", tt.nums, len(result), tt.want)
            }
            for _, perm := range result {
                if len(perm) != len(tt.nums) {
                    t.Errorf("Permutation has length %d, want %d", len(perm), len(tt.nums))
                }
            }
        })
    }
}
`,
    solution: `package main

func Permute(nums []int) [][]int {
    result := [][]int{}
    backtrack := func(path []int, used []bool) {}
    backtrack = func(path []int, used []bool) {
        if len(path) == len(nums) {
            perm := make([]int, len(path))
            copy(perm, path)
            result = append(result, perm)
            return
        }
        for i := range nums {
            if !used[i] {
                used[i] = true
                path = append(path, nums[i])
                backtrack(path, used)
                path = path[:len(path)-1]
                used[i] = false
            }
        }
    }
    backtrack([]int{}, make([]bool, len(nums)))
    return result
}
`,
    hints: [
      'Backtracking is a powerful technique for exploring all possible combinations. Start by choosing one element, then recursively generate permutations of the remaining elements.',
      'Use a boolean array to track which elements have been included in the current path. When the path length equals the input length, you have found a complete permutation.',
      'Build permutations by trying each unused element at each position. After exploring with an element, backtrack by removing it from the path and marking it as unused.',
    ],
    requires: [],
    relatedProblems: ['lc_477_permutations_ii', 'lc_478_next_permutation'],
  },

  // Problem 477: Permutations II
  {
    id: 'lc_477_permutations_ii',
    title: 'Permutations II',
    category: 'Combinatorics',
    difficulty: 'medium',
    order: 477,
    acceptanceRate: 68,
    totalAttempts: 4200,
    tags: ['Combinatorics', 'Permutations', 'Backtracking'],
    description: `Given an array of integers that may contain duplicates, return all possible unique permutations.

**Example 1:**
\`\`\`
Input: nums = [1,1,2]
Output: [[1,1,2],[1,2,1],[2,1,1]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1]
Output: [[1]]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 8
- -10 <= nums[i] <= 10`,
    code: `package main

import "sort"

func PermuteUnique(nums []int) [][]int {
    result := [][]int{}
    sort.Ints(nums)
    used := make([]bool, len(nums))

    var backtrack func(path []int)
    backtrack = func(path []int) {
        if len(path) == len(nums) {
            perm := make([]int, len(path))
            copy(perm, path)
            result = append(result, perm)
            return
        }
        for i := range nums {
            if used[i] {
                continue
            }
            // Skip duplicates: if current == previous and previous unused
            if i > 0 && nums[i] == nums[i-1] && !used[i-1] {
                continue
            }
            used[i] = true
            path = append(path, nums[i])
            backtrack(path)
            path = path[:len(path)-1]
            used[i] = false
        }
    }
    backtrack([]int{})
    return result
}
`,
    testCode: `package main

import "testing"

func TestPermuteUnique(t *testing.T) {
    tests := []struct {
        name string
        nums []int
        want int // number of unique permutations
    }{
        {
            name: "with duplicates",
            nums: []int{1, 1, 2},
            want: 3,
        },
        {
            name: "single element",
            nums: []int{1},
            want: 1,
        },
        {
            name: "all same",
            nums: []int{1, 1, 1},
            want: 1,
        },
        {
            name: "two elements",
            nums: []int{1, 2},
            want: 2,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := PermuteUnique(tt.nums)
            if len(result) != tt.want {
                t.Errorf("PermuteUnique(%v) returned %d permutations, want %d", tt.nums, len(result), tt.want)
            }
        })
    }
}
`,
    solution: `package main

import "sort"

func PermuteUnique(nums []int) [][]int {
    result := [][]int{}
    sort.Ints(nums)
    used := make([]bool, len(nums))

    var backtrack func(path []int)
    backtrack = func(path []int) {
        if len(path) == len(nums) {
            perm := make([]int, len(path))
            copy(perm, path)
            result = append(result, perm)
            return
        }
        for i := range nums {
            if used[i] {
                continue
            }
            // Skip duplicates: if current == previous and previous unused
            if i > 0 && nums[i] == nums[i-1] && !used[i-1] {
                continue
            }
            used[i] = true
            path = append(path, nums[i])
            backtrack(path)
            path = path[:len(path)-1]
            used[i] = false
        }
    }
    backtrack([]int{})
    return result
}
`,
    hints: [
      'Sort the array first to group duplicate elements together. This makes it easier to identify and skip duplicates during permutation generation.',
      'When iterating through available elements, skip the current element if it is the same as the previous element and the previous element hasn\'t been used yet. This prevents generating duplicate permutations.',
      'Use a used array to track which elements are currently in the path, preventing the selection of the same element twice.',
    ],
    requires: [],
    relatedProblems: ['lc_476_permutations', 'lc_479_combinations'],
  },

  // Problem 478: Next Permutation
  {
    id: 'lc_478_next_permutation',
    title: 'Next Permutation',
    category: 'Combinatorics',
    difficulty: 'medium',
    order: 478,
    acceptanceRate: 42,
    totalAttempts: 3800,
    tags: ['Combinatorics', 'Permutations', 'Two Pointers'],
    description: `Implement the next permutation which rearranges numbers into the lexicographically next greater permutation.

If such arrangement is not possible, it must rearrange it as the lowest possible order (sorted in ascending order).

The replacement must be in-place and use only constant extra space.

**Example 1:**
\`\`\`
Input: nums = [1,2,3]
Output: [1,3,2]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,1]
Output: [1,2,3]
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [1]
Output: [1]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 100
- 0 <= nums[i] <= 100`,
    code: `package main

func NextPermutation(nums []int) {
    // Find the largest index i where nums[i] < nums[i+1]
    i := len(nums) - 2
    for i >= 0 && nums[i] >= nums[i+1] {
        i--
    }

    // If no such index exists, reverse the entire array
    if i < 0 {
        reverse(nums, 0, len(nums)-1)
        return
    }

    // Find the smallest nums[j] where j > i and nums[j] > nums[i]
    j := len(nums) - 1
    for j > i && nums[j] <= nums[i] {
        j--
    }

    // Swap nums[i] and nums[j]
    nums[i], nums[j] = nums[j], nums[i]

    // Reverse the suffix starting at nums[i+1]
    reverse(nums, i+1, len(nums)-1)
}

func reverse(nums []int, start, end int) {
    for start < end {
        nums[start], nums[end] = nums[end], nums[start]
        start++
        end--
    }
}
`,
    testCode: `package main

import (
    "slices"
    "testing"
)

func TestNextPermutation(t *testing.T) {
    tests := []struct {
        name string
        nums []int
        want []int
    }{
        {
            name: "[1,2,3]",
            nums: []int{1, 2, 3},
            want: []int{1, 3, 2},
        },
        {
            name: "[3,2,1]",
            nums: []int{3, 2, 1},
            want: []int{1, 2, 3},
        },
        {
            name: "[1]",
            nums: []int{1},
            want: []int{1},
        },
        {
            name: "[1,3,2]",
            nums: []int{1, 3, 2},
            want: []int{2, 1, 3},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            NextPermutation(tt.nums)
            if !slices.Equal(tt.nums, tt.want) {
                t.Errorf("NextPermutation(%v) = %v, want %v", tt.nums, tt.nums, tt.want)
            }
        })
    }
}
`,
    solution: `package main

func NextPermutation(nums []int) {
    // Find the largest index i where nums[i] < nums[i+1]
    i := len(nums) - 2
    for i >= 0 && nums[i] >= nums[i+1] {
        i--
    }

    // If no such index exists, reverse the entire array
    if i < 0 {
        reverse(nums, 0, len(nums)-1)
        return
    }

    // Find the smallest nums[j] where j > i and nums[j] > nums[i]
    j := len(nums) - 1
    for j > i && nums[j] <= nums[i] {
        j--
    }

    // Swap nums[i] and nums[j]
    nums[i], nums[j] = nums[j], nums[i]

    // Reverse the suffix starting at nums[i+1]
    reverse(nums, i+1, len(nums)-1)
}

func reverse(nums []int, start, end int) {
    for start < end {
        nums[start], nums[end] = nums[end], nums[start]
        start++
        end--
    }
}
`,
    hints: [
      'The key insight is to find the rightmost position where the sequence stops being in descending order. This position tells you where a swap is needed.',
      'After finding this position, find the smallest element to its right that is larger than the element at this position. Swapping these creates a slightly larger permutation.',
      'After the swap, reverse the suffix to get the next lexicographically smallest permutation with the new first element.',
    ],
    requires: [],
    relatedProblems: ['lc_476_permutations', 'lc_480_previous_permutation'],
  },

  // Problem 479: Combinations
  {
    id: 'lc_479_combinations',
    title: 'Combinations',
    category: 'Combinatorics',
    difficulty: 'hard',
    order: 479,
    acceptanceRate: 72,
    totalAttempts: 4900,
    tags: ['Combinatorics', 'Combinations', 'Backtracking'],
    description: `Given two integers n and k, return all possible combinations of k numbers chosen from the range [1, n].

You can return the answer in any order.

**Example 1:**
\`\`\`
Input: n = 4, k = 2
Output: [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1, k = 1
Output: [[1]]
\`\`\`

**Constraints:**
- 1 <= n <= 20
- 1 <= k <= n`,
    code: `package main

func Combine(n int, k int) [][]int {
    result := [][]int{}
    var backtrack func(start int, path []int)
    backtrack = func(start int, path []int) {
        if len(path) == k {
            comb := make([]int, len(path))
            copy(comb, path)
            result = append(result, comb)
            return
        }
        for i := start; i <= n; i++ {
            path = append(path, i)
            backtrack(i+1, path)
            path = path[:len(path)-1]
        }
    }
    backtrack(1, []int{})
    return result
}
`,
    testCode: `package main

import "testing"

func TestCombine(t *testing.T) {
    tests := []struct {
        name string
        n    int
        k    int
        want int // number of combinations
    }{
        {
            name: "n=4, k=2",
            n:    4,
            k:    2,
            want: 6,
        },
        {
            name: "n=1, k=1",
            n:    1,
            k:    1,
            want: 1,
        },
        {
            name: "n=5, k=3",
            n:    5,
            k:    3,
            want: 10,
        },
        {
            name: "n=3, k=3",
            n:    3,
            k:    3,
            want: 1,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := Combine(tt.n, tt.k)
            if len(result) != tt.want {
                t.Errorf("Combine(%d, %d) returned %d combinations, want %d", tt.n, tt.k, len(result), tt.want)
            }
            for _, comb := range result {
                if len(comb) != tt.k {
                    t.Errorf("Combination has length %d, want %d", len(comb), tt.k)
                }
            }
        })
    }
}
`,
    solution: `package main

func Combine(n int, k int) [][]int {
    result := [][]int{}
    var backtrack func(start int, path []int)
    backtrack = func(start int, path []int) {
        if len(path) == k {
            comb := make([]int, len(path))
            copy(comb, path)
            result = append(result, comb)
            return
        }
        for i := start; i <= n; i++ {
            path = append(path, i)
            backtrack(i+1, path)
            path = path[:len(path)-1]
        }
    }
    backtrack(1, []int{})
    return result
}
`,
    hints: [
      'Use backtracking to explore all possible combinations. At each step, decide whether to include the current number or skip it.',
      'To avoid duplicate combinations, always move forward in the range. If you\'ve considered number i, only consider i+1 and higher in recursive calls.',
      'Build combinations by starting from 1 and extending the path one element at a time. When the path reaches length k, add it to the result.',
    ],
    requires: [],
    relatedProblems: ['lc_481_combination_sum', 'lc_482_combination_sum_ii'],
  },

  // Problem 480: Subsets
  {
    id: 'lc_480_subsets',
    title: 'Subsets',
    category: 'Combinatorics',
    difficulty: 'hard',
    order: 480,
    acceptanceRate: 81,
    totalAttempts: 6100,
    tags: ['Combinatorics', 'Subsets', 'Backtracking', 'Bit Manipulation'],
    description: `Given an array of distinct integers, return all possible subsets (the power set).

The solution set must not contain duplicate subsets. You can return the result in any order.

**Example 1:**
\`\`\`
Input: nums = [1,2,3]
Output: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0]
Output: [[],[0]]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10
- -10 <= nums[i] <= 10
- All integers are unique`,
    code: `package main

func Subsets(nums []int) [][]int {
    result := [][]int{}
    var backtrack func(start int, path []int)
    backtrack = func(start int, path []int) {
        subset := make([]int, len(path))
        copy(subset, path)
        result = append(result, subset)

        for i := start; i < len(nums); i++ {
            path = append(path, nums[i])
            backtrack(i+1, path)
            path = path[:len(path)-1]
        }
    }
    backtrack(0, []int{})
    return result
}
`,
    testCode: `package main

import "testing"

func TestSubsets(t *testing.T) {
    tests := []struct {
        name string
        nums []int
        want int // number of subsets (2^n)
    }{
        {
            name: "[1,2,3]",
            nums: []int{1, 2, 3},
            want: 8,
        },
        {
            name: "[0]",
            nums: []int{0},
            want: 2,
        },
        {
            name: "[1]",
            nums: []int{1},
            want: 2,
        },
        {
            name: "[1,2,3,4]",
            nums: []int{1, 2, 3, 4},
            want: 16,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := Subsets(tt.nums)
            if len(result) != tt.want {
                t.Errorf("Subsets(%v) returned %d subsets, want %d", tt.nums, len(result), tt.want)
            }
        })
    }
}
`,
    solution: `package main

func Subsets(nums []int) [][]int {
    result := [][]int{}
    var backtrack func(start int, path []int)
    backtrack = func(start int, path []int) {
        subset := make([]int, len(path))
        copy(subset, path)
        result = append(result, subset)

        for i := start; i < len(nums); i++ {
            path = append(path, nums[i])
            backtrack(i+1, path)
            path = path[:len(path)-1]
        }
    }
    backtrack(0, []int{})
    return result
}
`,
    hints: [
      'The power set of a set with n elements has exactly 2^n subsets. This includes the empty subset and the set itself.',
      'Backtracking approach: At each step, decide whether to include the current element. If included, add it and explore further. If not included, skip it and move to the next element.',
      'Iterative approach: Start with an empty subset. For each element, duplicate all current subsets and add the element to each duplicate.',
    ],
    requires: [],
    relatedProblems: ['lc_483_subsets_ii', 'lc_484_number_of_subsets'],
  },

  // Problem 481: Combination Sum
  {
    id: 'lc_481_combination_sum',
    title: 'Combination Sum',
    category: 'Combinatorics',
    difficulty: 'medium',
    order: 481,
    acceptanceRate: 65,
    totalAttempts: 4100,
    tags: ['Combinatorics', 'Combinations', 'Backtracking', 'DP'],
    description: `Given an array of distinct positive integers and a target integer, find all unique combinations that sum to the target.

Each number in the candidates array may be used an unlimited number of times.

**Example 1:**
\`\`\`
Input: candidates = [2,3,6,7], target = 7
Output: [[2,2,3],[7]]
\`\`\`

**Example 2:**
\`\`\`
Input: candidates = [2], target = 1
Output: []
\`\`\`

**Constraints:**
- 1 <= candidates.length <= 30
- 1 <= candidates[i] <= 200
- 1 <= target <= 500`,
    code: `package main

func CombinationSum(candidates []int, target int) [][]int {
    result := [][]int{}
    var backtrack func(start int, path []int, remaining int)
    backtrack = func(start int, path []int, remaining int) {
        if remaining == 0 {
            comb := make([]int, len(path))
            copy(comb, path)
            result = append(result, comb)
            return
        }
        if remaining < 0 {
            return
        }
        for i := start; i < len(candidates); i++ {
            path = append(path, candidates[i])
            backtrack(i, path, remaining-candidates[i])
            path = path[:len(path)-1]
        }
    }
    backtrack(0, []int{}, target)
    return result
}
`,
    testCode: `package main

import "testing"

func TestCombinationSum(t *testing.T) {
    tests := []struct {
        name       string
        candidates []int
        target     int
        want       int // number of combinations
    }{
        {
            name:       "[2,3,6,7] target=7",
            candidates: []int{2, 3, 6, 7},
            target:     7,
            want:       2,
        },
        {
            name:       "[2] target=1",
            candidates: []int{2},
            target:     1,
            want:       0,
        },
        {
            name:       "[3,6,9] target=9",
            candidates: []int{3, 6, 9},
            target:     9,
            want:       3,
        },
        {
            name:       "[2,3] target=5",
            candidates: []int{2, 3},
            target:     5,
            want:       1,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := CombinationSum(tt.candidates, tt.target)
            if len(result) != tt.want {
                t.Errorf("CombinationSum(%v, %d) returned %d combinations, want %d", tt.candidates, tt.target, len(result), tt.want)
            }
        })
    }
}
`,
    solution: `package main

func CombinationSum(candidates []int, target int) [][]int {
    result := [][]int{}
    var backtrack func(start int, path []int, remaining int)
    backtrack = func(start int, path []int, remaining int) {
        if remaining == 0 {
            comb := make([]int, len(path))
            copy(comb, path)
            result = append(result, comb)
            return
        }
        if remaining < 0 {
            return
        }
        for i := start; i < len(candidates); i++ {
            path = append(path, candidates[i])
            backtrack(i, path, remaining-candidates[i])
            path = path[:len(path)-1]
        }
    }
    backtrack(0, []int{}, target)
    return result
}
`,
    hints: [
      'Since each candidate can be used multiple times, when recursing after choosing candidate i, pass i (not i+1) to allow the same candidate to be selected again.',
      'Prune the search space by checking if the remaining target is non-negative. If remaining becomes negative, backtrack immediately.',
      'Track the remaining sum and build combinations that exactly sum to the target. When remaining equals zero, add the current combination to the result.',
    ],
    requires: [],
    relatedProblems: ['lc_482_combination_sum_ii', 'lc_485_combination_sum_iii'],
  },

  // Problem 482: Combination Sum II
  {
    id: 'lc_482_combination_sum_ii',
    title: 'Combination Sum II',
    category: 'Combinatorics',
    difficulty: 'medium',
    order: 482,
    acceptanceRate: 58,
    totalAttempts: 3400,
    tags: ['Combinatorics', 'Combinations', 'Backtracking'],
    description: `Given an array of integers that may contain duplicates and a target integer, find all unique combinations that sum to the target.

Each number in the array may only be used once per combination.

**Example 1:**
\`\`\`
Input: candidates = [10,1,2,7,6,1,5], target = 8
Output: [[1,1,6],[1,2,5],[1,7],[2,6]]
\`\`\`

**Example 2:**
\`\`\`
Input: candidates = [2,5,2,1,2], target = 5
Output: [[1,2,2],[5]]
\`\`\`

**Constraints:**
- 1 <= candidates.length <= 100
- 1 <= candidates[i] <= 50
- 1 <= target <= 30`,
    code: `package main

import "sort"

func CombinationSum2(candidates []int, target int) [][]int {
    result := [][]int{}
    sort.Ints(candidates)
    used := make([]bool, len(candidates))

    var backtrack func(start int, path []int, remaining int)
    backtrack = func(start int, path []int, remaining int) {
        if remaining == 0 {
            comb := make([]int, len(path))
            copy(comb, path)
            result = append(result, comb)
            return
        }
        if remaining < 0 {
            return
        }
        for i := start; i < len(candidates); i++ {
            if used[i] {
                continue
            }
            if i > 0 && candidates[i] == candidates[i-1] && !used[i-1] {
                continue
            }
            used[i] = true
            path = append(path, candidates[i])
            backtrack(i+1, path, remaining-candidates[i])
            path = path[:len(path)-1]
            used[i] = false
        }
    }
    backtrack(0, []int{}, target)
    return result
}
`,
    testCode: `package main

import "testing"

func TestCombinationSum2(t *testing.T) {
    tests := []struct {
        name       string
        candidates []int
        target     int
        want       int
    }{
        {
            name:       "[10,1,2,7,6,1,5] target=8",
            candidates: []int{10, 1, 2, 7, 6, 1, 5},
            target:     8,
            want:       4,
        },
        {
            name:       "[2,5,2,1,2] target=5",
            candidates: []int{2, 5, 2, 1, 2},
            target:     5,
            want:       2,
        },
        {
            name:       "[1] target=1",
            candidates: []int{1},
            target:     1,
            want:       1,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := CombinationSum2(tt.candidates, tt.target)
            if len(result) != tt.want {
                t.Errorf("CombinationSum2(%v, %d) returned %d combinations, want %d", tt.candidates, tt.target, len(result), tt.want)
            }
        })
    }
}
`,
    solution: `package main

import "sort"

func CombinationSum2(candidates []int, target int) [][]int {
    result := [][]int{}
    sort.Ints(candidates)
    used := make([]bool, len(candidates))

    var backtrack func(start int, path []int, remaining int)
    backtrack = func(start int, path []int, remaining int) {
        if remaining == 0 {
            comb := make([]int, len(path))
            copy(comb, path)
            result = append(result, comb)
            return
        }
        if remaining < 0 {
            return
        }
        for i := start; i < len(candidates); i++ {
            if used[i] {
                continue
            }
            if i > 0 && candidates[i] == candidates[i-1] && !used[i-1] {
                continue
            }
            used[i] = true
            path = append(path, candidates[i])
            backtrack(i+1, path, remaining-candidates[i])
            path = path[:len(path)-1]
            used[i] = false
        }
    }
    backtrack(0, []int{}, target)
    return result
}
`,
    hints: [
      'Sort the array first to group duplicates together. This enables efficient duplicate detection and skipping.',
      'Use a used array to track which elements are currently in the path. This prevents using the same element twice in a combination.',
      'To skip duplicates: if the current element equals the previous element and the previous element hasn\'t been used, skip the current element. This ensures each unique combination appears only once.',
    ],
    requires: [],
    relatedProblems: ['lc_481_combination_sum', 'lc_485_combination_sum_iii'],
  },

  // Problem 483: Subsets II
  {
    id: 'lc_483_subsets_ii',
    title: 'Subsets II',
    category: 'Combinatorics',
    difficulty: 'medium',
    order: 483,
    acceptanceRate: 64,
    totalAttempts: 3700,
    tags: ['Combinatorics', 'Subsets', 'Backtracking'],
    description: `Given an integer array that may contain duplicates, return all possible unique subsets (the power set).

**Example 1:**
\`\`\`
Input: nums = [1,2,2]
Output: [[],[1],[1,2],[1,2,2],[2],[2,2]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [4,4,4,1,0]
Output: [[],[0],[1],[1,4],[1,4,4],[1,4,4,4],[4],[4,4],[4,4,4]]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10
- -10 <= nums[i] <= 10`,
    code: `package main

import "sort"

func SubsetsWithDup(nums []int) [][]int {
    result := [][]int{}
    sort.Ints(nums)

    var backtrack func(start int, path []int)
    backtrack = func(start int, path []int) {
        subset := make([]int, len(path))
        copy(subset, path)
        result = append(result, subset)

        for i := start; i < len(nums); i++ {
            if i > start && nums[i] == nums[i-1] {
                continue
            }
            path = append(path, nums[i])
            backtrack(i+1, path)
            path = path[:len(path)-1]
        }
    }
    backtrack(0, []int{})
    return result
}
`,
    testCode: `package main

import "testing"

func TestSubsetsWithDup(t *testing.T) {
    tests := []struct {
        name string
        nums []int
        want int
    }{
        {
            name: "[1,2,2]",
            nums: []int{1, 2, 2},
            want: 6,
        },
        {
            name: "[4,4,4,1,0]",
            nums: []int{4, 4, 4, 1, 0},
            want: 9,
        },
        {
            name: "[1]",
            nums: []int{1},
            want: 2,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := SubsetsWithDup(tt.nums)
            if len(result) != tt.want {
                t.Errorf("SubsetsWithDup(%v) returned %d subsets, want %d", tt.nums, len(result), tt.want)
            }
        })
    }
}
`,
    solution: `package main

import "sort"

func SubsetsWithDup(nums []int) [][]int {
    result := [][]int{}
    sort.Ints(nums)

    var backtrack func(start int, path []int)
    backtrack = func(start int, path []int) {
        subset := make([]int, len(path))
        copy(subset, path)
        result = append(result, subset)

        for i := start; i < len(nums); i++ {
            if i > start && nums[i] == nums[i-1] {
                continue
            }
            path = append(path, nums[i])
            backtrack(i+1, path)
            path = path[:len(path)-1]
        }
    }
    backtrack(0, []int{})
    return result
}
`,
    hints: [
      'Sort the array first to group duplicate elements together. This makes it easy to detect and skip duplicates.',
      'When iterating through elements at the current level, skip any element that equals the previous element if the previous element is at the same recursion level (not already included).',
      'Use backtracking to explore all subsets, adding the empty subset at the start and extending it by including each element exactly once per path.',
    ],
    requires: [],
    relatedProblems: ['lc_480_subsets', 'lc_484_number_of_subsets'],
  },

  // Problem 484: Generate Parentheses
  {
    id: 'lc_484_generate_parentheses',
    title: 'Generate Parentheses',
    category: 'Combinatorics',
    difficulty: 'medium',
    order: 484,
    acceptanceRate: 76,
    totalAttempts: 5200,
    tags: ['Combinatorics', 'Backtracking', 'Valid Parentheses'],
    description: `Given an integer n, generate all combinations of n pairs of well-formed (valid) parentheses.

**Example 1:**
\`\`\`
Input: n = 3
Output: ["((()))","(()())","(())()","()(())","()()()"]
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1
Output: ["()"]
\`\`\`

**Constraints:**
- 1 <= n <= 8`,
    code: `package main

func GenerateParenthesis(n int) []string {
    result := []string{}
    var backtrack func(open, close int, path string)
    backtrack = func(open, close int, path string) {
        if len(path) == 2*n {
            result = append(result, path)
            return
        }
        if open < n {
            backtrack(open+1, close, path+"(")
        }
        if close < open {
            backtrack(open, close+1, path+")")
        }
    }
    backtrack(0, 0, "")
    return result
}
`,
    testCode: `package main

import "testing"

func TestGenerateParenthesis(t *testing.T) {
    tests := []struct {
        name string
        n    int
        want int // number of valid combinations (Catalan number)
    }{
        {
            name: "n=1",
            n:    1,
            want: 1,
        },
        {
            name: "n=2",
            n:    2,
            want: 2,
        },
        {
            name: "n=3",
            n:    3,
            want: 5,
        },
        {
            name: "n=4",
            n:    4,
            want: 14,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := GenerateParenthesis(tt.n)
            if len(result) != tt.want {
                t.Errorf("GenerateParenthesis(%d) returned %d combinations, want %d", tt.n, len(result), tt.want)
            }
        })
    }
}
`,
    solution: `package main

func GenerateParenthesis(n int) []string {
    result := []string{}
    var backtrack func(open, close int, path string)
    backtrack = func(open, close int, path string) {
        if len(path) == 2*n {
            result = append(result, path)
            return
        }
        if open < n {
            backtrack(open+1, close, path+"(")
        }
        if close < open {
            backtrack(open, close+1, path+")")
        }
    }
    backtrack(0, 0, "")
    return result
}
`,
    hints: [
      'A valid parentheses string can only add a closing bracket if there are more opening brackets than closing brackets so far. This constraint helps prune the search space.',
      'Use backtracking with two counters: one for open parentheses added and one for close parentheses added. At each step, decide whether to add an open or close bracket based on validity.',
      'Only add an opening bracket if we haven\'t reached n pairs yet. Only add a closing bracket if the number of closing brackets is less than the number of opening brackets.',
    ],
    requires: [],
    relatedProblems: ['lc_485_valid_parentheses', 'lc_486_remove_invalid_parentheses'],
  },

  // Problem 485: Permutation Sequence
  {
    id: 'lc_485_permutation_sequence',
    title: 'Permutation Sequence',
    category: 'Combinatorics',
    difficulty: 'medium',
    order: 485,
    acceptanceRate: 38,
    totalAttempts: 2100,
    tags: ['Combinatorics', 'Permutations', 'Math'],
    description: `Given n and k, return the k-th permutation sequence of the numbers 1 to n.

The permutations are ordered lexicographically according to the order of the numbers.

**Example 1:**
\`\`\`
Input: n = 3, k = 3
Output: "213"
\`\`\`

**Example 2:**
\`\`\`
Input: n = 4, k = 9
Output: "2314"
\`\`\`

**Constraints:**
- 1 <= n <= 9
- 1 <= k <= n!`,
    code: `package main

func GetPermutation(n int, k int) string {
    factorial := make([]int, n)
    factorial[0] = 1
    for i := 1; i < n; i++ {
        factorial[i] = factorial[i-1] * i
    }

    nums := make([]int, n)
    for i := 0; i < n; i++ {
        nums[i] = i + 1
    }

    k-- // Convert to 0-indexed
    result := ""
    for i := 0; i < n; i++ {
        index := k / factorial[n-1-i]
        result += string('0' + rune(nums[index]))
        nums = append(nums[:index], nums[index+1:]...)
        k %= factorial[n-1-i]
    }
    return result
}
`,
    testCode: `package main

import "testing"

func TestGetPermutation(t *testing.T) {
    tests := []struct {
        name string
        n    int
        k    int
        want string
    }{
        {
            name: "n=3, k=3",
            n:    3,
            k:    3,
            want: "213",
        },
        {
            name: "n=4, k=9",
            n:    4,
            k:    9,
            want: "2314",
        },
        {
            name: "n=1, k=1",
            n:    1,
            k:    1,
            want: "1",
        },
        {
            name: "n=3, k=1",
            n:    3,
            k:    1,
            want: "123",
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := GetPermutation(tt.n, tt.k)
            if result != tt.want {
                t.Errorf("GetPermutation(%d, %d) = %q, want %q", tt.n, tt.k, result, tt.want)
            }
        })
    }
}
`,
    solution: `package main

func GetPermutation(n int, k int) string {
    factorial := make([]int, n)
    factorial[0] = 1
    for i := 1; i < n; i++ {
        factorial[i] = factorial[i-1] * i
    }

    nums := make([]int, n)
    for i := 0; i < n; i++ {
        nums[i] = i + 1
    }

    k-- // Convert to 0-indexed
    result := ""
    for i := 0; i < n; i++ {
        index := k / factorial[n-1-i]
        result += string('0' + rune(nums[index]))
        nums = append(nums[:index], nums[index+1:]...)
        k %= factorial[n-1-i]
    }
    return result
}
`,
    hints: [
      'There are n! total permutations. At each position, you can determine which number to pick based on k and the factorial of remaining numbers.',
      'For n numbers, there are (n-1)! permutations starting with each number. Use this to jump directly to the appropriate permutation without generating earlier ones.',
      'Maintain a list of available numbers. At each step, calculate which number should be placed at the current position using the k-th permutation formula with factorials.',
    ],
    requires: [],
    relatedProblems: ['lc_476_permutations', 'lc_478_next_permutation'],
  },

  // Problem 486: Letter Combinations of Phone Number
  {
    id: 'lc_486_letter_combinations',
    title: 'Letter Combinations of Phone Number',
    category: 'Combinatorics',
    difficulty: 'medium',
    order: 486,
    acceptanceRate: 59,
    totalAttempts: 3900,
    tags: ['Combinatorics', 'Backtracking', 'Hash Map'],
    description: `Given a string containing digits 2-9, return all possible letter combinations that the number could represent.

A mapping of digit to letters (just like on telephone buttons) is given below:
- 2: "abc"
- 3: "def"
- 4: "ghi"
- 5: "jkl"
- 6: "mno"
- 7: "pqrs"
- 8: "tuv"
- 9: "wxyz"

**Example 1:**
\`\`\`
Input: digits = "23"
Output: ["ad","ae","af","bd","be","bf","cd","ce","cf"]
\`\`\`

**Example 2:**
\`\`\`
Input: digits = ""
Output: []
\`\`\`

**Constraints:**
- 0 <= digits.length <= 4
- digits[i] is a digit in the range ['2', '9']`,
    code: `package main

func LetterCombinations(digits string) []string {
    if len(digits) == 0 {
        return []string{}
    }

    mapping := map[rune]string{
        '2': "abc",
        '3': "def",
        '4': "ghi",
        '5': "jkl",
        '6': "mno",
        '7': "pqrs",
        '8': "tuv",
        '9': "wxyz",
    }

    result := []string{}
    var backtrack func(index int, path string)
    backtrack = func(index int, path string) {
        if index == len(digits) {
            result = append(result, path)
            return
        }
        letters := mapping[rune(digits[index])]
        for _, letter := range letters {
            backtrack(index+1, path+string(letter))
        }
    }
    backtrack(0, "")
    return result
}
`,
    testCode: `package main

import "testing"

func TestLetterCombinations(t *testing.T) {
    tests := []struct {
        name   string
        digits string
        want   int
    }{
        {
            name:   "23",
            digits: "23",
            want:   9,
        },
        {
            name:   "empty",
            digits: "",
            want:   0,
        },
        {
            name:   "2",
            digits: "2",
            want:   3,
        },
        {
            name:   "234",
            digits: "234",
            want:   27,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := LetterCombinations(tt.digits)
            if len(result) != tt.want {
                t.Errorf("LetterCombinations(%q) returned %d combinations, want %d", tt.digits, len(result), tt.want)
            }
        })
    }
}
`,
    solution: `package main

func LetterCombinations(digits string) []string {
    if len(digits) == 0 {
        return []string{}
    }

    mapping := map[rune]string{
        '2': "abc",
        '3': "def",
        '4': "ghi",
        '5': "jkl",
        '6': "mno",
        '7': "pqrs",
        '8': "tuv",
        '9': "wxyz",
    }

    result := []string{}
    var backtrack func(index int, path string)
    backtrack = func(index int, path string) {
        if index == len(digits) {
            result = append(result, path)
            return
        }
        letters := mapping[rune(digits[index])]
        for _, letter := range letters {
            backtrack(index+1, path+string(letter))
        }
    }
    backtrack(0, "")
    return result
}
`,
    hints: [
      'Create a mapping from each digit to its corresponding letters. Use backtracking to explore all combinations by choosing one letter from each digit\'s set at a time.',
      'For each digit in the input, append one of its mapped letters to the current combination and recursively process the next digit.',
      'When all digits are processed, add the complete combination to the result.',
    ],
    requires: [],
    relatedProblems: ['lc_479_combinations', 'lc_487_word_search'],
  },

  // Problem 487: Word Search II
  {
    id: 'lc_487_word_search_ii',
    title: 'Word Search II',
    category: 'Combinatorics',
    difficulty: 'medium',
    order: 487,
    acceptanceRate: 36,
    totalAttempts: 1800,
    tags: ['Combinatorics', 'Backtracking', 'Trie', 'DFS'],
    description: `Given an m x n board of characters and a list of strings words, return all words on the board.

Each word must be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once in a word.

**Example 1:**
\`\`\`
Input: board = [["o","a","a"],["e","t","a"],["t","a","t"]], words = ["oath","pea","eat","rain"]
Output: ["eat","oath"]
\`\`\`

**Constraints:**
- m == board.length
- n == board[i].length
- 1 <= m, n <= 12
- board[i][j] is a lowercase English letter
- 1 <= words.length <= 3 * 10^4`,
    code: `package main

type TrieNode struct {
    children map[byte]*TrieNode
    word     string
}

func FindWords(board [][]byte, words []string) []string {
    root := &TrieNode{children: make(map[byte]*TrieNode)}
    for _, word := range words {
        node := root
        for i := range word {
            ch := word[i]
            if _, exists := node.children[ch]; !exists {
                node.children[ch] = &TrieNode{children: make(map[byte]*TrieNode)}
            }
            node = node.children[ch]
        }
        node.word = word
    }

    result := []string{}
    visited := make([][]bool, len(board))
    for i := range visited {
        visited[i] = make([]bool, len(board[0]))
    }

    var dfs func(i, j int, node *TrieNode)
    dfs = func(i, j int, node *TrieNode) {
        ch := board[i][j]
        child, exists := node.children[ch]
        if !exists {
            return
        }

        if child.word != "" {
            result = append(result, child.word)
            child.word = ""
        }

        visited[i][j] = true
        for _, d := range [][]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}} {
            ni, nj := i+d[0], j+d[1]
            if ni >= 0 && ni < len(board) && nj >= 0 && nj < len(board[0]) && !visited[ni][nj] {
                dfs(ni, nj, child)
            }
        }
        visited[i][j] = false
    }

    for i := range board {
        for j := range board[0] {
            dfs(i, j, root)
        }
    }
    return result
}
`,
    testCode: `package main

import "testing"

func TestFindWords(t *testing.T) {
    tests := []struct {
        name      string
        board     [][]byte
        words     []string
        wantCount int
    }{
        {
            name: "basic board",
            board: [][]byte{
                {'o', 'a', 'a'},
                {'e', 't', 'a'},
                {'t', 'a', 't'},
            },
            words:     []string{"oat", "tat", "eta", "eat", "tea"},
            wantCount: 3,
        },
        {
            name: "single word",
            board: [][]byte{
                {'a', 'b'},
                {'c', 'd'},
            },
            words:     []string{"ab", "ba", "cd", "dc"},
            wantCount: 4,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := FindWords(tt.board, tt.words)
            if len(result) != tt.wantCount {
                t.Errorf("FindWords found %d words, want %d", len(result), tt.wantCount)
            }
        })
    }
}
`,
    solution: `package main

type TrieNode struct {
    children map[byte]*TrieNode
    word     string
}

func FindWords(board [][]byte, words []string) []string {
    root := &TrieNode{children: make(map[byte]*TrieNode)}
    for _, word := range words {
        node := root
        for i := range word {
            ch := word[i]
            if _, exists := node.children[ch]; !exists {
                node.children[ch] = &TrieNode{children: make(map[byte]*TrieNode)}
            }
            node = node.children[ch]
        }
        node.word = word
    }

    result := []string{}
    visited := make([][]bool, len(board))
    for i := range visited {
        visited[i] = make([]bool, len(board[0]))
    }

    var dfs func(i, j int, node *TrieNode)
    dfs = func(i, j int, node *TrieNode) {
        ch := board[i][j]
        child, exists := node.children[ch]
        if !exists {
            return
        }

        if child.word != "" {
            result = append(result, child.word)
            child.word = ""
        }

        visited[i][j] = true
        for _, d := range [][]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}} {
            ni, nj := i+d[0], j+d[1]
            if ni >= 0 && ni < len(board) && nj >= 0 && nj < len(board[0]) && !visited[ni][nj] {
                dfs(ni, nj, child)
            }
        }
        visited[i][j] = false
    }

    for i := range board {
        for j := range board[0] {
            dfs(i, j, root)
        }
    }
    return result
}
`,
    hints: [
      'Build a Trie from all words in the list. This allows efficient prefix matching while exploring the board.',
      'Use backtracking with DFS starting from each cell on the board. At each step, try moving to adjacent unvisited cells and check if the path matches a word prefix in the Trie.',
      'Mark cells as visited during the search to prevent revisiting them in the same word search. Unmark them when backtracking to explore other paths.',
    ],
    requires: [],
    relatedProblems: ['lc_488_word_search', 'lc_489_boggle'],
  },

  // Problem 488: N-Queens
  {
    id: 'lc_488_n_queens',
    title: 'N-Queens',
    category: 'Combinatorics',
    difficulty: 'hard',
    order: 488,
    acceptanceRate: 48,
    totalAttempts: 2400,
    tags: ['Combinatorics', 'Backtracking', 'Constraint Satisfaction'],
    description: `The N-Queens problem is to place n queens on an n x n chessboard such that no two queens attack each other.

Given an integer n, return all distinct solutions to the N-Queens problem. Each solution contains a distinct board configuration. Each board configuration is represented by a list of strings, where each string represents a row and contains only 'Q' and '.'.

**Example 1:**
\`\`\`
Input: n = 4
Output: [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]
Explanation: There exist two distinct solutions to the 4-queens problem.
\`\`\`

**Constraints:**
- 1 <= n <= 9`,
    code: `package main

import "strings"

func SolveNQueens(n int) [][]string {
    result := [][]string{}
    cols := make([]bool, n)
    diag1 := make([]bool, 2*n-1)
    diag2 := make([]bool, 2*n-1)
    board := make([]string, n)
    for i := range board {
        board[i] = strings.Repeat(".", n)
    }

    var backtrack func(row int)
    backtrack = func(row int) {
        if row == n {
            solution := make([]string, n)
            copy(solution, board)
            result = append(result, solution)
            return
        }
        for col := 0; col < n; col++ {
            d1 := row - col + n - 1
            d2 := row + col
            if cols[col] || diag1[d1] || diag2[d2] {
                continue
            }
            cols[col] = true
            diag1[d1] = true
            diag2[d2] = true
            row_str := strings.Repeat(".", col) + "Q" + strings.Repeat(".", n-col-1)
            board[row] = row_str
            backtrack(row + 1)
            cols[col] = false
            diag1[d1] = false
            diag2[d2] = false
        }
    }
    backtrack(0)
    return result
}
`,
    testCode: `package main

import "testing"

func TestSolveNQueens(t *testing.T) {
    tests := []struct {
        name string
        n    int
        want int // number of solutions
    }{
        {
            name: "n=1",
            n:    1,
            want: 1,
        },
        {
            name: "n=4",
            n:    4,
            want: 2,
        },
        {
            name: "n=8",
            n:    8,
            want: 92,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := SolveNQueens(tt.n)
            if len(result) != tt.want {
                t.Errorf("SolveNQueens(%d) returned %d solutions, want %d", tt.n, len(result), tt.want)
            }
        })
    }
}
`,
    solution: `package main

import "strings"

func SolveNQueens(n int) [][]string {
    result := [][]string{}
    cols := make([]bool, n)
    diag1 := make([]bool, 2*n-1)
    diag2 := make([]bool, 2*n-1)
    board := make([]string, n)
    for i := range board {
        board[i] = strings.Repeat(".", n)
    }

    var backtrack func(row int)
    backtrack = func(row int) {
        if row == n {
            solution := make([]string, n)
            copy(solution, board)
            result = append(result, solution)
            return
        }
        for col := 0; col < n; col++ {
            d1 := row - col + n - 1
            d2 := row + col
            if cols[col] || diag1[d1] || diag2[d2] {
                continue
            }
            cols[col] = true
            diag1[d1] = true
            diag2[d2] = true
            row_str := strings.Repeat(".", col) + "Q" + strings.Repeat(".", n-col-1)
            board[row] = row_str
            backtrack(row + 1)
            cols[col] = false
            diag1[d1] = false
            diag2[d2] = false
        }
    }
    backtrack(0)
    return result
}
`,
    hints: [
      'Place queens row by row. For each row, try placing a queen in each column and check if it conflicts with previously placed queens.',
      'To check conflicts efficiently, maintain three boolean arrays: one for columns, one for diagonals going down-right, and one for diagonals going down-left.',
      'When a queen is placed at (row, col), it occupies the column, and two diagonals. Use indexing: diagonal1 = row - col + n - 1, diagonal2 = row + col.',
    ],
    requires: [],
    relatedProblems: ['lc_489_n_queens_ii', 'lc_490_sudoku_solver'],
  },

  // Problem 489: Restore IP Addresses
  {
    id: 'lc_489_restore_ip_addresses',
    title: 'Restore IP Addresses',
    category: 'Combinatorics',
    difficulty: 'medium',
    order: 489,
    acceptanceRate: 52,
    totalAttempts: 2700,
    tags: ['Combinatorics', 'Backtracking', 'String'],
    description: `A valid IP address consists of exactly four integers, each in the range [0, 255], separated by single dots.

Given a string s containing only digits, return all possible valid IP addresses that can be formed by inserting three dots into s.

You are not allowed to reorder or remove any digits.

**Example 1:**
\`\`\`
Input: s = "25525511135"
Output: ["255.255.11.135","255.255.111.35"]
\`\`\`

**Example 2:**
\`\`\`
Input: s = "0000"
Output: ["0.0.0.0"]
\`\`\`

**Constraints:**
- 1 <= s.length <= 12
- s consists of digits only`,
    code: `package main

import "strconv"

func RestoreIpAddresses(s string) []string {
    result := []string{}
    var backtrack func(index, count int, path string)
    backtrack = func(index, count int, path string) {
        if count == 4 {
            if index == len(s) {
                result = append(result, path[:len(path)-1])
            }
            return
        }
        for i := 1; i <= 3 && index+i <= len(s); i++ {
            segment := s[index : index+i]
            if segment[0] == '0' && len(segment) > 1 {
                continue
            }
            num, _ := strconv.Atoi(segment)
            if num > 255 {
                continue
            }
            backtrack(index+i, count+1, path+segment+".")
        }
    }
    backtrack(0, 0, "")
    return result
}
`,
    testCode: `package main

import "testing"

func TestRestoreIpAddresses(t *testing.T) {
    tests := []struct {
        name string
        s    string
        want int
    }{
        {
            name: "25525511135",
            s:    "25525511135",
            want: 2,
        },
        {
            name: "0000",
            s:    "0000",
            want: 1,
        },
        {
            name: "1111",
            s:    "1111",
            want: 1,
        },
        {
            name: "101023",
            s:    "101023",
            want: 5,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := RestoreIpAddresses(tt.s)
            if len(result) != tt.want {
                t.Errorf("RestoreIpAddresses(%q) returned %d addresses, want %d", tt.s, len(result), tt.want)
            }
        })
    }
}
`,
    solution: `package main

import "strconv"

func RestoreIpAddresses(s string) []string {
    result := []string{}
    var backtrack func(index, count int, path string)
    backtrack = func(index, count int, path string) {
        if count == 4 {
            if index == len(s) {
                result = append(result, path[:len(path)-1])
            }
            return
        }
        for i := 1; i <= 3 && index+i <= len(s); i++ {
            segment := s[index : index+i]
            if segment[0] == '0' && len(segment) > 1 {
                continue
            }
            num, _ := strconv.Atoi(segment)
            if num > 255 {
                continue
            }
            backtrack(index+i, count+1, path+segment+".")
        }
    }
    backtrack(0, 0, "")
    return result
}
`,
    hints: [
      'Use backtracking to place dots one by one. After placing the first dot, you need to place the remaining two dots in the rest of the string.',
      'Validate each segment as you build it: segments must be 1-3 digits, and the numeric value must be in range [0, 255]. Skip segments with leading zeros (except "0" itself).',
      'When you\'ve placed three dots (forming four segments) and consumed all digits, add the IP address to the result.',
    ],
    requires: [],
    relatedProblems: ['lc_486_letter_combinations', 'lc_481_combination_sum'],
  },

  // Problem 490: Palindrome Partitioning
  {
    id: 'lc_490_palindrome_partitioning',
    title: 'Palindrome Partitioning',
    category: 'Combinatorics',
    difficulty: 'medium',
    order: 490,
    acceptanceRate: 71,
    totalAttempts: 4600,
    tags: ['Combinatorics', 'Backtracking', 'Palindrome', 'DP'],
    description: `Given a string s, partition s such that every substring of the partition is a palindrome.

Return all possible palindrome partitions of s.

**Example 1:**
\`\`\`
Input: s = "nitin"
Output: [["n","i","t","i","n"],["n","i","tti","n"],["nitin"]]
\`\`\`

**Example 2:**
\`\`\`
Input: s = "a"
Output: [["a"]]
\`\`\`

**Constraints:**
- 1 <= s.length <= 16
- s consists of only lowercase English letters`,
    code: `package main

func Partition(s string) [][]string {
    result := [][]string{}

    isPalindrome := func(str string, left, right int) bool {
        for left < right {
            if str[left] != str[right] {
                return false
            }
            left++
            right--
        }
        return true
    }

    var backtrack func(start int, path []string)
    backtrack = func(start int, path []string) {
        if start == len(s) {
            partition := make([]string, len(path))
            copy(partition, path)
            result = append(result, partition)
            return
        }
        for end := start; end < len(s); end++ {
            if isPalindrome(s, start, end) {
                path = append(path, s[start:end+1])
                backtrack(end+1, path)
                path = path[:len(path)-1]
            }
        }
    }
    backtrack(0, []string{})
    return result
}
`,
    testCode: `package main

import "testing"

func TestPartition(t *testing.T) {
    tests := []struct {
        name string
        s    string
        want int
    }{
        {
            name: "nitin",
            s:    "nitin",
            want: 3,
        },
        {
            name: "a",
            s:    "a",
            want: 1,
        },
        {
            name: "aa",
            s:    "aa",
            want: 2,
        },
        {
            name: "aab",
            s:    "aab",
            want: 2,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := Partition(tt.s)
            if len(result) != tt.want {
                t.Errorf("Partition(%q) returned %d partitions, want %d", tt.s, len(result), tt.want)
            }
        })
    }
}
`,
    solution: `package main

func Partition(s string) [][]string {
    result := [][]string{}

    isPalindrome := func(str string, left, right int) bool {
        for left < right {
            if str[left] != str[right] {
                return false
            }
            left++
            right--
        }
        return true
    }

    var backtrack func(start int, path []string)
    backtrack = func(start int, path []string) {
        if start == len(s) {
            partition := make([]string, len(path))
            copy(partition, path)
            result = append(result, partition)
            return
        }
        for end := start; end < len(s); end++ {
            if isPalindrome(s, start, end) {
                path = append(path, s[start:end+1])
                backtrack(end+1, path)
                path = path[:len(path)-1]
            }
        }
    }
    backtrack(0, []string{})
    return result
}
`,
    hints: [
      'Use backtracking to explore all possible partitions. At each position, try partitioning after every possible substring that is a palindrome.',
      'Check if a substring is a palindrome by comparing characters from both ends moving inward. A single character is always a palindrome.',
      'When you reach the end of the string (start == len(s)), you have found a complete valid partition. Add it to the result.',
    ],
    requires: [],
    relatedProblems: ['lc_484_generate_parentheses', 'lc_491_palindrome_partitioning_ii'],
  },
]
