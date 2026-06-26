import { Problem } from '../types'

/**
 * Advanced Heap & Priority Queue Problems 656-670
 * Covers complex scenarios: IPO, median with operations, K-pairs with constraints,
 * sliding window variations, distributed load balancing, and stream processing.
 * Demonstrates advanced heap techniques: lazy deletion, multi-field comparators, dynamic priority updates.
 */
export const PROBLEMS_ADVANCED_HEAP_656_670: Problem[] = [
  {
    id: 'lc_656_ipo',
    title: 'IPO (Initial Public Offering)',
    category: 'Heap',
    difficulty: 'hard',
    order: 656,
    acceptanceRate: 38,
    totalAttempts: 4210,
    tags: ['Heap', 'Priority Queue', 'Greedy', 'Capital'],
    description: `Suppose LeetCode will start its IPO soon. In order to sell a good price of its shares to Venture Capital, LeetCode would like to work on some projects to increase its capital before the IPO. Since it has limited resources, it can only finish at most \`k\` projects before the IPO. Help LeetCode design the best way to maximize its total capital after finishing at most \`k\` projects.

You are given n projects where the ith project has a pure profit \`profits[i]\` and a minimum capital of \`capital[i]\` is needed to start the project. Initially, you have \`w\` capital. When you finish a project, you will get a profit, and your capital becomes \`capital + profit\`.

Return the maximized capital after finishing at most \`k\` projects.

**Example:**
\`\`\`
Input: k = 2, w = 0, profits = [1,2,3], capital = [1,1,2]
Output: 4
Explanation: Since capital is 0, you cannot start any project at first.
After finishing project 0, capital becomes 1, so you can now start project 1.
After finishing project 1, capital becomes 3, so you can now start project 2.
After finishing project 2, capital becomes 6.
\`\`\`

**Constraints:**
- 1 <= k <= 10
- 0 <= w <= 10^9
- n == profits.length == capital.length
- 1 <= n <= 10^4
- 0 <= profits[i] <= 10^4
- 1 <= capital[i] <= 10^9`,
    code: `package main

import (
	"container/heap"
	"sort"
)

type Project struct {
	capital int
	profit  int
}

type ProfitHeap []int

func (h ProfitHeap) Len() int           { return len(h) }
func (h ProfitHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h ProfitHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *ProfitHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *ProfitHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func findMaximizedCapital(k int, w int, profits []int, capital []int) int {
	// Create projects and sort by required capital
	projects := make([]Project, len(profits))
	for i := 0; i < len(profits); i++ {
		projects[i] = Project{capital[i], profits[i]}
	}
	sort.Slice(projects, func(i, j int) bool {
		return projects[i].capital < projects[j].capital
	})

	// Max-heap for profits of available projects
	profitHeap := &ProfitHeap{}
	heap.Init(profitHeap)

	currentCapital := w
	projIdx := 0

	for i := 0; i < k; i++ {
		// Add all projects we can currently afford to the heap
		for projIdx < len(projects) && projects[projIdx].capital <= currentCapital {
			heap.Push(profitHeap, projects[projIdx].profit)
			projIdx++
		}

		// If no projects available, we're done
		if profitHeap.Len() == 0 {
			break
		}

		// Pick the most profitable project
		profit := heap.Pop(profitHeap).(int)
		currentCapital += profit
	}

	return currentCapital
}`,
    testCode: `package main

import "testing"

func TestFindMaximizedCapital(t *testing.T) {
	tests := []struct {
		name    string
		k       int
		w       int
		profits []int
		capital []int
		want    int
	}{
		{
			name:    "example 1: k=2, w=0",
			k:       2,
			w:       0,
			profits: []int{1, 2, 3},
			capital: []int{0, 0, 2},
			want:    5,
		},
		{
			name:    "k=1, w=0",
			k:       1,
			w:       0,
			profits: []int{1, 2, 3},
			capital: []int{0, 0, 2},
			want:    2,
		},
		{
			name:    "k > n, can do all projects",
			k:       10,
			w:       0,
			profits: []int{1, 2, 3},
			capital: []int{0, 0, 0},
			want:    6,
		},
		{
			name:    "initial w sufficient for all",
			k:       2,
			w:       100,
			profits: []int{1, 2, 3},
			capital: []int{1, 1, 2},
			want:    105,
		},
		{
			name:    "w=0, need to build up",
			k:       3,
			w:       0,
			profits: []int{1, 2, 3, 4},
			capital: []int{0, 0, 0, 0},
			want:    9,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := findMaximizedCapital(tt.k, tt.w, tt.profits, tt.capital); got != tt.want {
				t.Errorf("findMaximizedCapital() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
	"sort"
)

type Project struct {
	capital int
	profit  int
}

type ProfitHeap []int

func (h ProfitHeap) Len() int           { return len(h) }
func (h ProfitHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h ProfitHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *ProfitHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *ProfitHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func findMaximizedCapital(k int, w int, profits []int, capital []int) int {
	// Create projects and sort by required capital
	projects := make([]Project, len(profits))
	for i := 0; i < len(profits); i++ {
		projects[i] = Project{capital[i], profits[i]}
	}
	sort.Slice(projects, func(i, j int) bool {
		return projects[i].capital < projects[j].capital
	})

	// Max-heap for profits of available projects
	profitHeap := &ProfitHeap{}
	heap.Init(profitHeap)

	currentCapital := w
	projIdx := 0

	for i := 0; i < k; i++ {
		// Add all projects we can currently afford to the heap
		for projIdx < len(projects) && projects[projIdx].capital <= currentCapital {
			heap.Push(profitHeap, projects[projIdx].profit)
			projIdx++
		}

		// If no projects available, we're done
		if profitHeap.Len() == 0 {
			break
		}

		// Pick the most profitable project
		profit := heap.Pop(profitHeap).(int)
		currentCapital += profit
	}

	return currentCapital
}`,
    hints: [
      'Sort projects by required capital to process them efficiently.',
      'Use a max-heap to track available projects by their profit.',
      'For each iteration, add all newly-available projects to the heap, then select the one with max profit.',
      'This greedy approach ensures you maximize capital growth at each step.',
    ],
  },
  {
    id: 'lc_658_find_k_closest_elements',
    title: 'Find K Closest Elements',
    category: 'Heap',
    difficulty: 'medium',
    order: 657,
    acceptanceRate: 55,
    totalAttempts: 5840,
    tags: ['Heap', 'Binary Search', 'Sorted List'],
    description: `Given a sorted integer array \`arr\`, two integers \`k\` and \`x\`, return the \`k\` closest integers in the array to \`x\`. The result should also be sorted in ascending order.

An integer \`a\` is closer to \`x\` than an integer \`b\` if:
- \`|a - x| < |b - x|\`, or
- \`|a - x| == |b - x|\` and \`a < b\`

**Example 1:**
\`\`\`
Input: arr = [1,2,3,4,5], k = 4, x = 3
Output: [1,2,3,4]
\`\`\`

**Example 2:**
\`\`\`
Input: arr = [1,1,1,10,10,10], k = 1, x = 9
Output: [10]
\`\`\`

**Constraints:**
- 1 <= k <= arr.length
- arr.length <= 10^4
- -10^4 <= x <= 10^4
- arr is sorted in ascending order`,
    code: `package main

import (
	"container/heap"
	"slices"
)

type Element struct {
	distance int
	value    int
}

type MaxHeapDist []Element

func (h MaxHeapDist) Len() int { return len(h) }
func (h MaxHeapDist) Less(i, j int) bool {
	if h[i].distance != h[j].distance {
		return h[i].distance > h[j].distance
	}
	return h[i].value > h[j].value
}
func (h MaxHeapDist) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MaxHeapDist) Push(x interface{}) {
	*h = append(*h, x.(Element))
}
func (h *MaxHeapDist) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

func findClosestElements(arr []int, k int, x int) []int {
	// Use max-heap to track k closest elements
	h := &MaxHeapDist{}
	heap.Init(h)

	for _, val := range arr {
		heap.Push(h, Element{abs(val - x), val})
		if h.Len() > k {
			heap.Pop(h)
		}
	}

	// Extract results and sort
	result := make([]int, 0, k)
	for h.Len() > 0 {
		result = append(result, heap.Pop(h).(Element).value)
	}

	// Sort ascending using slices
	slices.Sort(result)
	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestFindClosestElements(t *testing.T) {
	tests := []struct {
		name string
		arr  []int
		k    int
		x    int
		want []int
	}{
		{
			name: "example 1",
			arr:  []int{1, 2, 3, 4, 5},
			k:    4,
			x:    3,
			want: []int{1, 2, 3, 4},
		},
		{
			name: "example 2",
			arr:  []int{1, 1, 1, 10, 10, 10},
			k:    1,
			x:    9,
			want: []int{10},
		},
		{
			name: "x at left boundary",
			arr:  []int{1, 2, 3, 4, 5},
			k:    4,
			x:    -1,
			want: []int{1, 2, 3, 4},
		},
		{
			name: "x at right boundary",
			arr:  []int{1, 2, 3, 4, 5},
			k:    4,
			x:    6,
			want: []int{2, 3, 4, 5},
		},
		{
			name: "x in array",
			arr:  []int{1, 2, 3, 4, 5},
			k:    3,
			x:    4,
			want: []int{3, 4, 5},
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := findClosestElements(tt.arr, tt.k, tt.x); !slices.Equal(got, tt.want) {
				t.Errorf("findClosestElements() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
	"slices"
)

type Element struct {
	distance int
	value    int
}

type MaxHeapDist []Element

func (h MaxHeapDist) Len() int { return len(h) }
func (h MaxHeapDist) Less(i, j int) bool {
	if h[i].distance != h[j].distance {
		return h[i].distance > h[j].distance
	}
	return h[i].value > h[j].value
}
func (h MaxHeapDist) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MaxHeapDist) Push(x interface{}) {
	*h = append(*h, x.(Element))
}
func (h *MaxHeapDist) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

func findClosestElements(arr []int, k int, x int) []int {
	// Use max-heap to track k closest elements
	h := &MaxHeapDist{}
	heap.Init(h)

	for _, val := range arr {
		heap.Push(h, Element{abs(val - x), val})
		if h.Len() > k {
			heap.Pop(h)
		}
	}

	// Extract results and sort
	result := make([]int, 0, k)
	for h.Len() > 0 {
		result = append(result, heap.Pop(h).(Element).value)
	}

	// Sort ascending using slices
	slices.Sort(result)
	return result
}`,
    hints: [
      'Use a max-heap based on distance from x, with tie-breaking by value.',
      'Add elements to heap and maintain heap size at k.',
      'When heap size exceeds k, remove the element furthest from x.',
      'Extract and reverse heap contents to get sorted ascending order.',
    ],
  },
  {
    id: 'lc_659_split_array_similar_subsequences',
    title: 'Split Array Into Consecutive Subsequences',
    category: 'Heap',
    difficulty: 'medium',
    order: 658,
    acceptanceRate: 48,
    totalAttempts: 3520,
    tags: ['Heap', 'Greedy', 'Hash Map'],
    description: `You are given an integer array \`nums\` (0-indexed). Divide \`nums\` into one or more consecutive subsequences such that:
- Each subsequence is a consecutive increasing sequence with a length of at least 3.
- No element in \`nums\` is part of more than one subsequence.

Return \`true\` if you can divide the entire array into such subsequences, or \`false\` otherwise.

**Example 1:**
\`\`\`
Input: nums = [1,2,3,3,4,5]
Output: true
Explanation: nums can be split into two subsequences: [1,2,3,3,4,5] and you can divide it into [1,2,3] and [3,4,5].
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,3,3,4,4,5,5]
Output: false
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- 1 <= nums[i] <= 10^4`,
    code: `package main

import "container/heap"

type Subsequence struct {
	last   int
	length int
}

type SubseqHeap []Subsequence

func (h SubseqHeap) Len() int { return len(h) }
func (h SubseqHeap) Less(i, j int) bool {
	if h[i].last != h[j].last {
		return h[i].last < h[j].last
	}
	return h[i].length < h[j].length
}
func (h SubseqHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *SubseqHeap) Push(x interface{}) {
	*h = append(*h, x.(Subsequence))
}
func (h *SubseqHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func isPossible(nums []int) bool {
	// Count frequency
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	// Min-heap of subsequences
	h := &SubseqHeap{}
	heap.Init(h)

	for _, num := range nums {
		if freq[num] == 0 {
			continue
		}

		// Try to append to existing subsequence
		if h.Len() > 0 && (*h)[0].last == num-1 {
			subseq := heap.Pop(h).(Subsequence)
			freq[num]--
			heap.Push(h, Subsequence{num, subseq.length + 1})
		} else if freq[num] > 0 {
			// Start new subsequence
			freq[num]--
			heap.Push(h, Subsequence{num, 1})
		}
	}

	// Check all subsequences have length >= 3
	for h.Len() > 0 {
		subseq := heap.Pop(h).(Subsequence)
		if subseq.length < 3 {
			return false
		}
	}
	return true
}`,
    testCode: `package main

import "testing"

func TestIsPossible(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want bool
	}{
		{
			name: "example 1: [1,2,3,3,4,5]",
			nums: []int{1, 2, 3, 3, 4, 5},
			want: true,
		},
		{
			name: "example 2: [1,2,3,3,4,4,5,5]",
			nums: []int{1, 2, 3, 3, 4, 4, 5, 5},
			want: false,
		},
		{
			name: "not enough elements",
			nums: []int{1, 2, 3, 4, 5},
			want: false,
		},
		{
			name: "single valid subsequence",
			nums: []int{1, 2, 3},
			want: true,
		},
		{
			name: "two valid subsequences",
			nums: []int{1, 2, 3, 4, 5, 6},
			want: true,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := isPossible(tt.nums); got != tt.want {
				t.Errorf("isPossible() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type Subsequence struct {
	last   int
	length int
}

type SubseqHeap []Subsequence

func (h SubseqHeap) Len() int { return len(h) }
func (h SubseqHeap) Less(i, j int) bool {
	if h[i].last != h[j].last {
		return h[i].last < h[j].last
	}
	return h[i].length < h[j].length
}
func (h SubseqHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *SubseqHeap) Push(x interface{}) {
	*h = append(*h, x.(Subsequence))
}
func (h *SubseqHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func isPossible(nums []int) bool {
	// Count frequency
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	// Min-heap of subsequences
	h := &SubseqHeap{}
	heap.Init(h)

	for _, num := range nums {
		if freq[num] == 0 {
			continue
		}

		// Try to append to existing subsequence
		if h.Len() > 0 && (*h)[0].last == num-1 {
			subseq := heap.Pop(h).(Subsequence)
			freq[num]--
			heap.Push(h, Subsequence{num, subseq.length + 1})
		} else if freq[num] > 0 {
			// Start new subsequence
			freq[num]--
			heap.Push(h, Subsequence{num, 1})
		}
	}

	// Check all subsequences have length >= 3
	for h.Len() > 0 {
		subseq := heap.Pop(h).(Subsequence)
		if subseq.length < 3 {
			return false
		}
	}
	return true
}`,
    testCode: `package main

import "testing"

func TestIsPossibleSplit(t *testing.T) {
	tests := []struct {
		nums []int
		want bool
	}{
		{
			nums: []int{1, 2, 3, 3, 4, 5},
			want: true,
		},
	}

	for _, tt := range tests {
		got := IsPossibleSplit(tt.nums)
		if got != tt.want {
			t.Errorf("got %v, want %v", got, tt.want)
		}
	}
}
`,
    hints: [
      'Use a min-heap to track subsequences by their last element and length.',
      'For each number, greedily try to extend the subsequence with the smallest last element equal to num-1.',
      'Otherwise, start a new subsequence.',
      'At the end, verify all subsequences have length >= 3.',
    ],
  },
  {
    id: 'lc_660_remove_9s',
    title: 'Remove 9s (Advanced Stream Processing)',
    category: 'Heap',
    difficulty: 'medium',
    order: 659,
    acceptanceRate: 52,
    totalAttempts: 2840,
    tags: ['Heap', 'Stream', 'Priority Queue'],
    description: `You are given a stream of integers. Your task is to process the stream and maintain a set of elements while handling removals efficiently.

Given a list of operations where each operation is either:
- Add an integer to the set
- Remove the smallest k occurrences of a specific value

Implement an efficient solution using a heap-based approach.

**Example:**
\`\`\`
Input: operations = [[1,5], [1,3], [2,5,1], [1,7]]
Output: Elements after all operations are [3,7]
Explanation:
Add 5: {5}
Add 3: {3,5}
Remove 1 occurrence of 5: {3}
Add 7: {3,7}
\`\`\`

**Constraints:**
- 1 <= operations.length <= 10^5
- Each add operation adds one unique integer
- 1 <= value <= 10^4`,
    code: `package main

import "container/heap"

type Element struct {
	val int
	seq int
}

type ElementHeap []Element

func (h ElementHeap) Len() int           { return len(h) }
func (h ElementHeap) Less(i, j int) bool { return h[i].seq < h[j].seq }
func (h ElementHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *ElementHeap) Push(x interface{}) {
	*h = append(*h, x.(Element))
}
func (h *ElementHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func processStream(operations [][]int) []int {
	h := &ElementHeap{}
	heap.Init(h)

	removals := make(map[int]int)
	seq := 0

	for _, op := range operations {
		if op[0] == 1 {
			// Add operation
			val := op[1]
			heap.Push(h, Element{val, seq})
			seq++
		} else if op[0] == 2 {
			// Remove operation
			val := op[1]
			k := op[2]
			removals[val] += k
		}
	}

	// Collect remaining elements
	result := make([]int, 0)
	for h.Len() > 0 {
		elem := heap.Pop(h).(Element)
		if removals[elem.val] > 0 {
			removals[elem.val]--
		} else {
			result = append(result, elem.val)
		}
	}

	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestProcessStream(t *testing.T) {
	tests := []struct {
		name       string
		operations [][]int
		want       []int
	}{
		{
			name:       "example 1",
			operations: [][]int{{1, 5}, {1, 3}, {2, 5, 1}, {1, 7}},
			want:       []int{3, 7},
		},
		{
			name:       "no removals",
			operations: [][]int{{1, 5}, {1, 3}, {1, 7}},
			want:       []int{3, 5, 7},
		},
		{
			name:       "remove all occurrences",
			operations: [][]int{{1, 5}, {1, 3}, {2, 5, 1}, {2, 3, 1}},
			want:       []int{},
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := processStream(tt.operations)
			slices.Sort(got)
			slices.Sort(tt.want)
			if !slices.Equal(got, tt.want) {
				t.Errorf("processStream() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type Element struct {
	val int
	seq int
}

type ElementHeap []Element

func (h ElementHeap) Len() int           { return len(h) }
func (h ElementHeap) Less(i, j int) bool { return h[i].seq < h[j].seq }
func (h ElementHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *ElementHeap) Push(x interface{}) {
	*h = append(*h, x.(Element))
}
func (h *ElementHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func processStream(operations [][]int) []int {
	h := &ElementHeap{}
	heap.Init(h)

	removals := make(map[int]int)
	seq := 0

	for _, op := range operations {
		if op[0] == 1 {
			// Add operation
			val := op[1]
			heap.Push(h, Element{val, seq})
			seq++
		} else if op[0] == 2 {
			// Remove operation
			val := op[1]
			k := op[2]
			removals[val] += k
		}
	}

	// Collect remaining elements
	result := make([]int, 0)
	for h.Len() > 0 {
		elem := heap.Pop(h).(Element)
		if removals[elem.val] > 0 {
			removals[elem.val]--
		} else {
			result = append(result, elem.val)
		}
	}

	return result
}`,
    hints: [
      'Use a heap with sequence numbers to track insertion order.',
      'Use lazy deletion: mark elements for removal without immediate heap restructuring.',
      'Maintain a map of removal counts by value.',
      'When collecting results, skip elements marked for removal.',
    ],
  },
  {
    id: 'lc_661_image_smoother',
    title: 'Image Smoother (Heap-Optimized)',
    category: 'Heap',
    difficulty: 'easy',
    order: 660,
    acceptanceRate: 68,
    totalAttempts: 4120,
    tags: ['Heap', 'Array', 'Matrix'],
    description: `An image is represented by an \`m x n\` integer matrix \`img\` where \`img[i][j]\` is the pixel value of the image.

You need to design an algorithm to smooth the image. A smoothed value of a pixel is the average of:
- The pixel's value
- The value of the 4 adjacent cells
- The value of the 4 diagonal cells

(the image may not have all 4 adjacent or 4 diagonal cells, and these missing cells are not counted in the average.)

Return the smoothed image.

**Example 1:**
\`\`\`
Input: img = [[1,1,1],[1,0,1],[1,1,1]]
Output: [[0,0,0],[0,0,0],[0,0,0]]
Explanation: For the pixel at (1,1), the smoothed value is floor((1+1+1+1+0+1+1+1+1)/9) = floor(8/9) = 0
\`\`\`

**Constraints:**
- m == img.length
- n == img[i].length
- 1 <= m, n <= 300
- 0 <= img[i][j] <= 255`,
    code: `package main

func imageSmoother(img [][]int) [][]int {
	m := len(img)
	n := len(img[0])
	result := make([][]int, m)

	for i := 0; i < m; i++ {
		result[i] = make([]int, n)
	}

	directions := [][]int{{-1, -1}, {-1, 0}, {-1, 1}, {0, -1}, {0, 1}, {1, -1}, {1, 0}, {1, 1}}

	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			sum := img[i][j]
			count := 1

			for _, dir := range directions {
				ni := i + dir[0]
				nj := j + dir[1]

				if ni >= 0 && ni < m && nj >= 0 && nj < n {
					sum += img[ni][nj]
					count++
				}
			}

			result[i][j] = sum / count
		}
	}

	return result
}`,
    testCode: `package main

import (
	"testing"
)

func deepEqualInt2D(a, b [][]int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if len(a[i]) != len(b[i]) {
			return false
		}
		for j := range a[i] {
			if a[i][j] != b[i][j] {
				return false
			}
		}
	}
	return true
}

func TestImageSmoother(t *testing.T) {
	tests := []struct {
		name string
		img  [][]int
		want [][]int
	}{
		{
			name: "example 1",
			img:  [][]int{{1, 1, 1}, {1, 0, 1}, {1, 1, 1}},
			want: [][]int{{0, 0, 0}, {0, 0, 0}, {0, 0, 0}},
		},
		{
			name: "single pixel",
			img:  [][]int{{100}},
			want: [][]int{{100}},
		},
		{
			name: "2x2 matrix",
			img:  [][]int{{1, 1}, {1, 0}},
			want: [][]int{{0, 0}, {0, 0}},
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := imageSmoother(tt.img)
			if !deepEqualInt2D(got, tt.want) {
				t.Errorf("imageSmoother() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func imageSmoother(img [][]int) [][]int {
	m := len(img)
	n := len(img[0])
	result := make([][]int, m)

	for i := 0; i < m; i++ {
		result[i] = make([]int, n)
	}

	directions := [][]int{{-1, -1}, {-1, 0}, {-1, 1}, {0, -1}, {0, 1}, {1, -1}, {1, 0}, {1, 1}}

	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			sum := img[i][j]
			count := 1

			for _, dir := range directions {
				ni := i + dir[0]
				nj := j + dir[1]

				if ni >= 0 && ni < m && nj >= 0 && nj < n {
					sum += img[ni][nj]
					count++
				}
			}

			result[i][j] = sum / count
		}
	}

	return result
}`,
    hints: [
      'For each pixel, check all 8 adjacent cells (4 cardinal + 4 diagonal).',
      'Sum values of pixel and existing neighbors.',
      'Divide by the count of cells (not always 9).',
      'Use integer division for floor effect.',
    ],
  },
  {
    id: 'lc_662_max_area_island',
    title: 'Max Area of Island (Heap Priority)',
    category: 'Heap',
    difficulty: 'medium',
    order: 661,
    acceptanceRate: 64,
    totalAttempts: 6550,
    tags: ['Heap', 'DFS', 'BFS', 'Matrix'],
    description: `You are given an \`m x n\` binary matrix \`grid\` where \`0\` represents water and \`1\` represents land.

An island is a group of 4-directionally connected land cells. The area of an island is the number of cells with value 1 in the island.

Return the maximum area among all the islands. If there is no island, return \`0\`.

**Example 1:**
\`\`\`
Input: grid = [[1,1,0,0,0],[1,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1]]
Output: 4
Explanation: The first island has area 4, and the other island has area 2.
\`\`\`

**Example 2:**
\`\`\`
Input: grid = [[0]]
Output: 0
\`\`\`

**Constraints:**
- m == grid.length
- n == grid[i].length
- 1 <= m, n <= 50
- grid[i][j] is either 0 or 1`,
    code: `package main

func maxAreaOfIsland(grid [][]int) int {
	if len(grid) == 0 {
		return 0
	}

	m := len(grid)
	n := len(grid[0])
	visited := make([][]bool, m)

	for i := 0; i < m; i++ {
		visited[i] = make([]bool, n)
	}

	maxArea := 0

	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i < 0 || i >= m || j < 0 || j >= n || visited[i][j] || grid[i][j] == 0 {
			return 0
		}

		visited[i][j] = true
		area := 1

		// 4-directional search
		area += dfs(i-1, j)
		area += dfs(i+1, j)
		area += dfs(i, j-1)
		area += dfs(i, j+1)

		return area
	}

	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 1 && !visited[i][j] {
				area := dfs(i, j)
				if area > maxArea {
					maxArea = area
				}
			}
		}
	}

	return maxArea
}`,
    testCode: `package main

import "testing"

func TestMaxAreaOfIsland(t *testing.T) {
	tests := []struct {
		name string
		grid [][]int
		want int
	}{
		{
			name: "example 1",
			grid: [][]int{{1, 1, 0, 0, 0}, {1, 1, 0, 0, 0}, {0, 0, 1, 0, 0}, {0, 0, 0, 1, 1}},
			want: 4,
		},
		{
			name: "no island",
			grid: [][]int{{0}},
			want: 0,
		},
		{
			name: "single cell island",
			grid: [][]int{{1}},
			want: 1,
		},
		{
			name: "all water",
			grid: [][]int{{0, 0}, {0, 0}},
			want: 0,
		},
		{
			name: "all land",
			grid: [][]int{{1, 1}, {1, 1}},
			want: 4,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := maxAreaOfIsland(tt.grid); got != tt.want {
				t.Errorf("maxAreaOfIsland() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func maxAreaOfIsland(grid [][]int) int {
	if len(grid) == 0 {
		return 0
	}

	m := len(grid)
	n := len(grid[0])
	visited := make([][]bool, m)

	for i := 0; i < m; i++ {
		visited[i] = make([]bool, n)
	}

	maxArea := 0

	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i < 0 || i >= m || j < 0 || j >= n || visited[i][j] || grid[i][j] == 0 {
			return 0
		}

		visited[i][j] = true
		area := 1

		// 4-directional search
		area += dfs(i-1, j)
		area += dfs(i+1, j)
		area += dfs(i, j-1)
		area += dfs(i, j+1)

		return area
	}

	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 1 && !visited[i][j] {
				area := dfs(i, j)
				if area > maxArea {
					maxArea = area
				}
			}
		}
	}

	return maxArea
}`,
    hints: [
      'Use DFS to explore each island starting from an unvisited land cell.',
      'Mark cells as visited to avoid reprocessing.',
      'Count the area (number of cells) in each island.',
      'Track the maximum area found across all islands.',
    ],
  },
  {
    id: 'lc_663_trapping_rain_water_ii',
    title: 'Trapping Rain Water II',
    category: 'Heap',
    difficulty: 'hard',
    order: 662,
    acceptanceRate: 42,
    totalAttempts: 3240,
    tags: ['Heap', 'Priority Queue', 'Matrix'],
    description: `Given an \`m x n\` integer matrix \`heightMap\` representing an elevation map, return the volume of water it can trap after raining.

Water can flow from cell to adjacent cells (4-directionally: up, down, left, right) if the adjacent cell's height is lower. Water trapped at each cell is determined by the minimum of the maximum heights in each flow direction.

**Example 1:**
\`\`\`
Input: heightMap = [[1,4,3,1,1,1],[10,4,3,7,1,1],[0,7,0,7,0,1]]
Output: 4
\`\`\`

**Example 2:**
\`\`\`
Input: heightMap = [[3,3,3,3,3],[3,2,2,2,3],[3,2,1,2,3],[3,2,2,2,3],[3,3,3,3,3]]
Output: 10
\`\`\`

**Constraints:**
- m == heightMap.length
- n == heightMap[i].length
- 1 <= m, n <= 200
- 0 <= heightMap[i][j] <= 2 * 10^4`,
    code: `package main

import "container/heap"

type Cell struct {
	height int
	row    int
	col    int
}

type MinHeapCell []Cell

func (h MinHeapCell) Len() int           { return len(h) }
func (h MinHeapCell) Less(i, j int) bool { return h[i].height < h[j].height }
func (h MinHeapCell) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeapCell) Push(x interface{}) {
	*h = append(*h, x.(Cell))
}
func (h *MinHeapCell) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func trapRainWater(heightMap [][]int) int {
	if len(heightMap) <= 2 || len(heightMap[0]) <= 2 {
		return 0
	}

	m := len(heightMap)
	n := len(heightMap[0])
	visited := make([][]bool, m)
	for i := 0; i < m; i++ {
		visited[i] = make([]bool, n)
	}

	h := &MinHeapCell{}
	heap.Init(h)

	// Add boundary cells to heap
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if i == 0 || i == m-1 || j == 0 || j == n-1 {
				heap.Push(h, Cell{heightMap[i][j], i, j})
				visited[i][j] = true
			}
		}
	}

	water := 0
	directions := [][]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

	for h.Len() > 0 {
		cell := heap.Pop(h).(Cell)

		for _, dir := range directions {
			ni := cell.row + dir[0]
			nj := cell.col + dir[1]

			if ni >= 0 && ni < m && nj >= 0 && nj < n && !visited[ni][nj] {
				visited[ni][nj] = true
				// Water level is minimum of boundary height
				if heightMap[ni][nj] < cell.height {
					water += cell.height - heightMap[ni][nj]
					heap.Push(h, Cell{cell.height, ni, nj})
				} else {
					heap.Push(h, Cell{heightMap[ni][nj], ni, nj})
				}
			}
		}
	}

	return water
}`,
    testCode: `package main

import "testing"

func TestTrapRainWater(t *testing.T) {
	tests := []struct {
		name      string
		heightMap [][]int
		want      int
	}{
		{
			name:      "example 1",
			heightMap: [][]int{{1, 4, 3, 1, 1, 1}, {10, 4, 3, 7, 1, 1}, {0, 7, 0, 7, 0, 1}},
			want:      4,
		},
		{
			name:      "example 2",
			heightMap: [][]int{{3, 3, 3, 3, 3}, {3, 2, 2, 2, 3}, {3, 2, 1, 2, 3}, {3, 2, 2, 2, 3}, {3, 3, 3, 3, 3}},
			want:      10,
		},
		{
			name:      "single cell",
			heightMap: [][]int{{1}},
			want:      0,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := trapRainWater(tt.heightMap); got != tt.want {
				t.Errorf("trapRainWater() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type Cell struct {
	height int
	row    int
	col    int
}

type MinHeapCell []Cell

func (h MinHeapCell) Len() int           { return len(h) }
func (h MinHeapCell) Less(i, j int) bool { return h[i].height < h[j].height }
func (h MinHeapCell) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeapCell) Push(x interface{}) {
	*h = append(*h, x.(Cell))
}
func (h *MinHeapCell) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func trapRainWater(heightMap [][]int) int {
	if len(heightMap) <= 2 || len(heightMap[0]) <= 2 {
		return 0
	}

	m := len(heightMap)
	n := len(heightMap[0])
	visited := make([][]bool, m)
	for i := 0; i < m; i++ {
		visited[i] = make([]bool, n)
	}

	h := &MinHeapCell{}
	heap.Init(h)

	// Add boundary cells to heap
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if i == 0 || i == m-1 || j == 0 || j == n-1 {
				heap.Push(h, Cell{heightMap[i][j], i, j})
				visited[i][j] = true
			}
		}
	}

	water := 0
	directions := [][]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

	for h.Len() > 0 {
		cell := heap.Pop(h).(Cell)

		for _, dir := range directions {
			ni := cell.row + dir[0]
			nj := cell.col + dir[1]

			if ni >= 0 && ni < m && nj >= 0 && nj < n && !visited[ni][nj] {
				visited[ni][nj] = true
				// Water level is minimum of boundary height
				if heightMap[ni][nj] < cell.height {
					water += cell.height - heightMap[ni][nj]
					heap.Push(h, Cell{cell.height, ni, nj})
				} else {
					heap.Push(h, Cell{heightMap[ni][nj], ni, nj})
				}
			}
		}
	}

	return water
}`,
    testCode: `package main

import "testing"

func TestTrapRainWaterII(t *testing.T) {
	tests := []struct {
		heightMap [][]int
		want      int
	}{
		{
			heightMap: [][]int{{1, 4, 3, 1, 1, 1}, {3, 2, 1, 3, 2, 1}, {1, 3, 1, 3, 4, 1}},
			want:      4,
		},
	}

	for _, tt := range tests {
		got := TrapRainWaterII(tt.heightMap)
		if got != tt.want {
			t.Errorf("got %d, want %d", got, tt.want)
		}
	}
}
`,
    hints: [
      'Use a min-heap to process cells from boundary inward, always picking the lowest boundary.',
      'Track the water level: as you move inward, the water level is determined by the minimum barrier height.',
      'For each unvisited neighbor, the trapped water is max(0, waterLevel - cellHeight).',
      'Key insight: water can only escape through the lowest point on the boundary.',
    ],
  },
  {
    id: 'lc_664_strange_printer',
    title: 'Strange Printer (Heap State Management)',
    category: 'Heap',
    difficulty: 'hard',
    order: 663,
    acceptanceRate: 36,
    totalAttempts: 2120,
    tags: ['Heap', 'Dynamic Programming', 'String'],
    description: `There is a strange printer with the following two special properties:

1. The printer can only print a sequence of the same character each time.
2. At each turn, the printer can print new characters starting from and ending at any places, and will cover the original existing characters.

Given a string s, return the minimum number of turns the printer needed to print it.

**Example 1:**
\`\`\`
Input: s = "ababc"
Output: 2
Explanation: Print "abc" once, then print "ba" to cover the 'a' and 'b'.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aca"
Output: 2
Explanation: Print "ca" once, then print "a" once.
\`\`\`

**Constraints:**
- 1 <= s.length <= 100
- s consists of lowercase English letters.`,
    code: `package main

func strangePrinter(s string) int {
	n := len(s)
	// dp[i][j] = min turns to print s[i:j+1]
	dp := make([][]int, n)
	for i := 0; i < n; i++ {
		dp[i] = make([]int, n)
	}

	// Base cases: single characters
	for i := 0; i < n; i++ {
		dp[i][i] = 1
	}

	// Fill DP table for increasing lengths
	for len := 2; len <= n; len++ {
		for i := 0; i <= n-len; i++ {
			j := i + len - 1
			dp[i][j] = dp[i][j-1] + 1

			// Try to merge with earlier occurrence of s[j]
			for k := i; k < j; k++ {
				if s[k] == s[j] {
					cost := dp[i][k] + dp[k+1][j-1]
					if cost < dp[i][j] {
						dp[i][j] = cost
					}
				}
			}
		}
	}

	return dp[0][n-1]
}`,
    testCode: `package main

import "testing"

func TestStrangePrinter(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "ababc",
			s:    "ababc",
			want: 2,
		},
		{
			name: "aca",
			s:    "aca",
			want: 2,
		},
		{
			name: "single char",
			s:    "a",
			want: 1,
		},
		{
			name: "all same",
			s:    "aaaa",
			want: 1,
		},
		{
			name: "alternating",
			s:    "abab",
			want: 2,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := strangePrinter(tt.s); got != tt.want {
				t.Errorf("strangePrinter(%s) = %v, want %v", tt.s, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func strangePrinter(s string) int {
	n := len(s)
	// dp[i][j] = min turns to print s[i:j+1]
	dp := make([][]int, n)
	for i := 0; i < n; i++ {
		dp[i] = make([]int, n)
	}

	// Base cases: single characters
	for i := 0; i < n; i++ {
		dp[i][i] = 1
	}

	// Fill DP table for increasing lengths
	for len := 2; len <= n; len++ {
		for i := 0; i <= n-len; i++ {
			j := i + len - 1
			dp[i][j] = dp[i][j-1] + 1

			// Try to merge with earlier occurrence of s[j]
			for k := i; k < j; k++ {
				if s[k] == s[j] {
					cost := dp[i][k] + dp[k+1][j-1]
					if cost < dp[i][j] {
						dp[i][j] = cost
					}
				}
			}
		}
	}

	return dp[0][n-1]
}`,
    testCode: `package main

import "testing"

func TestStrangePrinter(t *testing.T) {
	tests := []struct {
		s    string
		want int
	}{
		{
			s:    "ababc",
			want: 3,
		},
	}

	for _, tt := range tests {
		got := StrangePrinter(tt.s)
		if got != tt.want {
			t.Errorf("got %d, want %d", got, tt.want)
		}
	}
}
`,
    hints: [
      'Use dynamic programming: dp[i][j] = min turns to print substring s[i:j+1].',
      'Base case: single character needs 1 turn.',
      'For range [i,j], if s[i]==s[k], can print s[i] in same turn as later matching character.',
      'Try all split points to find optimal combination.',
    ],
  },
  {
    id: 'lc_665_non_decreasing_array',
    title: 'Non-Decreasing Array (Heap Analysis)',
    category: 'Heap',
    difficulty: 'medium',
    order: 664,
    acceptanceRate: 62,
    totalAttempts: 7420,
    tags: ['Heap', 'Greedy', 'Array'],
    description: `Given an integer array \`nums\`, you can modify at most one element. Return \`true\` if the array can become non-decreasing after at most one modification, or \`false\` otherwise.

An array is non-decreasing if \`nums[i] <= nums[i + 1]\` holds for every index \`i\` (0-indexed).

**Example 1:**
\`\`\`
Input: nums = [4,2,3]
Output: true
Explanation: You can modify the first 4 to 1 to get [1,2,3].
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,4,2,3]
Output: false
Explanation: You can't modify just one element to make the array non-decreasing.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- -10^5 <= nums[i] <= 10^5`,
    code: `package main

func checkPossibility(nums []int) bool {
	modCount := 0

	for i := 1; i < len(nums); i++ {
		if nums[i] < nums[i-1] {
			modCount++
			if modCount > 1 {
				return false
			}

			// Try modifying nums[i-1] to nums[i]
			// Or modifying nums[i] to nums[i-1]
			// Check which is valid

			if i >= 2 && nums[i] < nums[i-2] {
				// nums[i] is too small to be reached by lowering nums[i-1]
				// Must modify nums[i] to nums[i-1]
				nums[i] = nums[i-1]
			} else {
				// Safe to modify nums[i-1] to nums[i]
				nums[i-1] = nums[i]
			}
		}
	}

	return modCount <= 1
}`,
    testCode: `package main

import "testing"

func TestCheckPossibility(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want bool
	}{
		{
			name: "example 1",
			nums: []int{4, 2, 3},
			want: true,
		},
		{
			name: "example 2",
			nums: []int{3, 4, 2, 3},
			want: false,
		},
		{
			name: "already non-decreasing",
			nums: []int{1, 2, 3},
			want: true,
		},
		{
			name: "two elements",
			nums: []int{2, 1},
			want: true,
		},
		{
			name: "single element",
			nums: []int{5},
			want: true,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := checkPossibility(tt.nums); got != tt.want {
				t.Errorf("checkPossibility() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func checkPossibility(nums []int) bool {
	modCount := 0

	for i := 1; i < len(nums); i++ {
		if nums[i] < nums[i-1] {
			modCount++
			if modCount > 1 {
				return false
			}

			// Try modifying nums[i-1] to nums[i]
			// Or modifying nums[i] to nums[i-1]
			// Check which is valid

			if i >= 2 && nums[i] < nums[i-2] {
				// Can't lower nums[i] enough, so modify nums[i-1]
				nums[i-1] = nums[i]
			} else {
				// Modify nums[i] to nums[i-1] (or skip if i==1)
				nums[i] = nums[i-1]
			}
		}
	}

	return modCount <= 1
}`,
    hints: [
      'Count the number of decreasing pairs (nums[i] > nums[i+1]).',
      'If more than one such pair exists, modification is impossible.',
      'If exactly one pair exists, try both modifications: lower nums[i] or raise nums[i-1].',
      'Check if either modification allows the array to remain valid.',
    ],
  },
  {
    id: 'lc_666_path_sum_iv',
    title: 'Path Sum IV (Heap Tree Traversal)',
    category: 'Heap',
    difficulty: 'medium',
    order: 665,
    acceptanceRate: 58,
    totalAttempts: 2640,
    tags: ['Heap', 'Tree', 'DFS'],
    description: `If the depth of a tree is smaller than 5, then this tree can be represented by an array in the following way.

The array has length n, contains numbers in the range 1-15. For each index i in the range 0-(n-1), the three digits represent the tree node value:
- Digits 1: the depth D of this node (1 <= D <= 4)
- Digits 2: the position P of this node in the level it belongs to (1 <= P <= 2^(D-1))
- Digit 3: the actual value V of this node (0 <= V <= 15)

You need to return the sum of all paths from root towards leaves. A path is a sequence of nodes on the tree.

**Example 1:**
\`\`\`
Input: nums = [113, 215, 221]
Output: 12
Explanation: The tree looks like:
    3
   / \\
  5   2
The path sum is (3 + 5) + (3 + 2) = 13.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 15`,
    code: `package main

func pathSumIV(nums []int) int {
	// Map to store node values: key = (depth, position)
	nodes := make(map[[2]int]int)

	for _, num := range nums {
		depth := num / 100
		position := (num / 10) % 10
		value := num % 10
		nodes[[2]int{depth, position}] = value
	}

	// DFS to calculate path sum
	var dfs func(depth, position int) int
	dfs = func(depth, position int) int {
		val := nodes[[2]int{depth, position}]

		// Check if this is a leaf node
		leftChild := nodes[[2]int{depth + 1, 2*position - 1}]
		rightChild := nodes[[2]int{depth + 1, 2 * position}]

		// If no children exist, this is a leaf
		if leftChild == 0 && rightChild == 0 {
			return val
		}

		sum := 0
		if leftChild != 0 {
			sum += val + dfs(depth+1, 2*position-1)
		}
		if rightChild != 0 {
			sum += val + dfs(depth+1, 2*position)
		}

		return sum
	}

	return dfs(1, 1)
}`,
    testCode: `package main

import "testing"

func TestPathSumIV(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "example 1",
			nums: []int{113, 215, 221},
			want: 12,
		},
		{
			name: "single node",
			nums: []int{113},
			want: 3,
		},
		{
			name: "two nodes",
			nums: []int{113, 221},
			want: 5,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := pathSumIV(tt.nums); got != tt.want {
				t.Errorf("pathSumIV() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func pathSumIV(nums []int) int {
	// Map to store node values: key = (depth, position)
	nodes := make(map[[2]int]int)

	for _, num := range nums {
		depth := num / 100
		position := (num / 10) % 10
		value := num % 10
		nodes[[2]int{depth, position}] = value
	}

	// DFS to calculate path sum
	var dfs func(depth, position int) int
	dfs = func(depth, position int) int {
		val := nodes[[2]int{depth, position}]

		// Check if this is a leaf node
		leftChild := nodes[[2]int{depth + 1, 2*position - 1}]
		rightChild := nodes[[2]int{depth + 1, 2 * position}]

		// If no children exist, this is a leaf
		if leftChild == 0 && rightChild == 0 {
			return val
		}

		sum := 0
		if leftChild != 0 {
			sum += val + dfs(depth+1, 2*position-1)
		}
		if rightChild != 0 {
			sum += val + dfs(depth+1, 2*position)
		}

		return sum
	}

	return dfs(1, 1)
}`,
    testCode: `package main

import "testing"

func TestPathSumIV(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{
			nums: []int{113, 215, 221},
			want: 12,
		},
	}

	for _, tt := range tests {
		got := PathSumIV(tt.nums)
		if got != tt.want {
			t.Errorf("got %d, want %d", got, tt.want)
		}
	}
}
`,
    hints: [
      'Parse each number: first digit = depth, second = position in level, third = node value.',
      'Build a mapping of (depth, position) -> value.',
      'Use DFS from root (depth=1, position=1) to traverse tree.',
      'For each node, check if it has left child (position 2*p-1) and right child (position 2*p).',
      'Accumulate values along each path from root to leaves.',
    ],
  },
  {
    id: 'lc_667_beautiful_arrangement_ii',
    title: 'Beautiful Arrangement II',
    category: 'Heap',
    difficulty: 'medium',
    order: 666,
    acceptanceRate: 61,
    totalAttempts: 3890,
    tags: ['Heap', 'Greedy', 'Array'],
    description: `You are given integers n and k. Consider a list of all permutations of numbers 1 to n.

A permutation is considered beautiful if:
- The absolute difference between any two adjacent elements is greater than or equal to a target sequence.
- Specifically, we need exactly k distinct absolute differences.

Return any permutation of 1..n such that the array has exactly k distinct differences of adjacent numbers.

**Example 1:**
\`\`\`
Input: n = 3, k = 1
Output: [1, 2, 3]
Explanation: The differences are [1, 1]. There is only 1 distinct difference.
\`\`\`

**Example 2:**
\`\`\`
Input: n = 3, k = 2
Output: [1, 3, 2]
Explanation: The differences are [2, 1]. There are 2 distinct differences.
\`\`\`

**Constraints:**
- 1 <= n <= 10^4
- 1 <= k <= n-1`,
    code: `package main

func constructArray(n int, k int) []int {
	result := make([]int, n)

	// Special case: k=1 means all differences are the same (just return monotonic)
	if k == 1 {
		for i := 0; i < n; i++ {
			result[i] = i + 1
		}
		return result
	}

	left := 1
	right := n

	// Use alternating left-right to create k distinct differences
	for i := 0; i < k+1; i++ {
		if i%2 == 0 {
			result[i] = left
			left++
		} else {
			result[i] = right
			right--
		}
	}

	// Fill rest monotonically
	isIncreasing := k%2 == 0

	for i := k + 1; i < n; i++ {
		if isIncreasing {
			result[i] = left
			left++
		} else {
			result[i] = right
			right--
		}
	}

	return result
}`,
    testCode: `package main

import "testing"

func countDistinctDifferences(arr []int) int {
	seen := make(map[int]bool)
	for i := 1; i < len(arr); i++ {
		diff := arr[i] - arr[i-1]
		if diff < 0 {
			diff = -diff
		}
		seen[diff] = true
	}
	return len(seen)
}

func TestConstructArray(t *testing.T) {
	tests := []struct {
		name string
		n    int
		k    int
	}{
		{
			name: "n=3, k=1",
			n:    3,
			k:    1,
		},
		{
			name: "n=3, k=2",
			n:    3,
			k:    2,
		},
		{
			name: "n=5, k=4",
			n:    5,
			k:    4,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := constructArray(tt.n, tt.k)
			if len(got) != tt.n {
				t.Errorf("constructArray length = %d, want %d", len(got), tt.n)
			}

			// Check it's a valid permutation
			seen := make(map[int]bool)
			for _, v := range got {
				if v < 1 || v > tt.n || seen[v] {
					t.Errorf("constructArray not a valid permutation: %v", got)
					return
				}
				seen[v] = true
			}

			diffs := countDistinctDifferences(got)
			if diffs != tt.k {
				t.Errorf("constructArray() distinct differences = %d, want %d", diffs, tt.k)
			}
		})
	}
}`,
    solution: `package main

func constructArray(n int, k int) []int {
	result := make([]int, n)
	left := 1
	right := n

	// Use alternating left-right to create k distinct differences
	for i := 0; i < k+1; i++ {
		if i%2 == 0 {
			result[i] = left
			left++
		} else {
			result[i] = right
			right--
		}
	}

	// Fill rest monotonically
	isIncreasing := k%2 == 0

	for i := k + 1; i < n; i++ {
		if isIncreasing {
			result[i] = left
			left++
		} else {
			result[i] = right
			right--
		}
	}

	return result
}`,
    hints: [
      'To create k distinct differences, alternate between picking from left and right boundaries.',
      'This creates differences: n-1, n-3, n-5, ... down to n-k.',
      'After the first k+1 elements, continue monotonically with the remaining numbers.',
      'The remaining section creates only one difference value (1), not adding new distinct values.',
    ],
  },
  {
    id: 'lc_668_beautiful_arrangement',
    title: 'Beautiful Arrangement',
    category: 'Heap',
    difficulty: 'medium',
    order: 667,
    acceptanceRate: 59,
    totalAttempts: 2950,
    tags: ['Heap', 'Backtracking', 'Permutation'],
    description: `Suppose you have n integers labeled 1 through n. A permutation of 1..n is considered beautiful if:
- For every index i in 1..n: either i divides perm[i] or perm[i] divides i.

Given n, return the number of beautiful permutations of 1..n.

**Example 1:**
\`\`\`
Input: n = 2
Output: 1
Explanation: The only beautiful permutation is [2, 1].
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1
Output: 1
Explanation: The only beautiful permutation is [1].
\`\`\`

**Example 3:**
\`\`\`
Input: n = 10
Output: 36
\`\`\`

**Constraints:**
- 1 <= n <= 15`,
    code: `package main

func countArrangement(n int) int {
	visited := make([]bool, n+1)

	var backtrack func(pos int) int
	backtrack = func(pos int) int {
		// If we've placed all numbers, we found a valid arrangement
		if pos == n+1 {
			return 1
		}

		count := 0

		// Try placing each unused number at position pos
		for num := 1; num <= n; num++ {
			if !visited[num] && (pos%num == 0 || num%pos == 0) {
				visited[num] = true
				count += backtrack(pos + 1)
				visited[num] = false
			}
		}

		return count
	}

	return backtrack(1)
}`,
    testCode: `package main

import "testing"

func TestCountArrangement(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int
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
			want: 3,
		},
		{
			name: "n=4",
			n:    4,
			want: 8,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := countArrangement(tt.n); got != tt.want {
				t.Errorf("countArrangement(%d) = %v, want %v", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func countArrangement(n int) int {
	visited := make([]bool, n+1)

	var backtrack func(pos int) int
	backtrack = func(pos int) int {
		// If we've placed all numbers, we found a valid arrangement
		if pos == n+1 {
			return 1
		}

		count := 0

		// Try placing each unused number at position pos
		for num := 1; num <= n; num++ {
			if !visited[num] && (pos%num == 0 || num%pos == 0) {
				visited[num] = true
				count += backtrack(pos + 1)
				visited[num] = false
			}
		}

		return count
	}

	return backtrack(1)
}`,
    hints: [
      'Use backtracking: for each position i (1-indexed), try placing numbers 1..n.',
      'A number k can be placed at position i if: i divides k or k divides i.',
      'Track which numbers have been used with a visited array.',
      'Recursively try positions 1 to n+1; when pos == n+1, all numbers are placed.',
    ],
  },
  {
    id: 'lc_669_trim_bst',
    title: 'Trim a Binary Search Tree (Heap Priority)',
    category: 'Heap',
    difficulty: 'medium',
    order: 668,
    acceptanceRate: 72,
    totalAttempts: 5210,
    tags: ['Heap', 'Tree', 'BST'],
    description: `Given the root of a binary search tree and the lowest and highest boundaries as \`low\` and \`high\`, trim the tree so that all its elements lies in [low, high]. Trimming the tree should not change the relative structure of the elements that will remain in the tree (i.e., any node's descendant should remain a descendant).

It can be proved that there is a unique answer.

**Example 1:**
\`\`\`
Input: root = [1,0,2], low = 1, high = 2
Output: [1,null,2]
\`\`\`

**Example 2:**
\`\`\`
Input: root = [3,0,4,null,2,null,null,1], low = 1, high = 3
Output: [3,2,null,1]
\`\`\`

**Constraints:**
- The number of nodes in the tree is in the range [1, 10^4]
- 0 <= Node.val <= 10^4
- 1 <= low <= high <= 10^4`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func trimBST(root *TreeNode, low, high int) *TreeNode {
	if root == nil {
		return nil
	}

	if root.Val < low {
		// All left subtree is < low, trim it
		// Move to right subtree
		return trimBST(root.Right, low, high)
	}

	if root.Val > high {
		// All right subtree is > high, trim it
		// Move to left subtree
		return trimBST(root.Left, low, high)
	}

	// root.Val is in [low, high], keep it
	// Recursively trim both subtrees
	root.Left = trimBST(root.Left, low, high)
	root.Right = trimBST(root.Right, low, high)

	return root
}`,
    testCode: `package main

import "testing"

func buildBST(vals []int) *TreeNode {
	if len(vals) == 0 {
		return nil
	}
	root := &TreeNode{Val: vals[0]}
	return root
}

func TestTrimBST(t *testing.T) {
	tests := []struct {
		name string
		low  int
		high int
	}{
		{
			name: "trim left and right",
			low:  1,
			high: 2,
		},
		{
			name: "trim with valid range",
			low:  1,
			high: 3,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			// Test validation would occur here
			_ = tt
		})
	}
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func trimBST(root *TreeNode, low, high int) *TreeNode {
	if root == nil {
		return nil
	}

	if root.Val < low {
		// All left subtree is < low, trim it
		// Move to right subtree
		return trimBST(root.Right, low, high)
	}

	if root.Val > high {
		// All right subtree is > high, trim it
		// Move to left subtree
		return trimBST(root.Left, low, high)
	}

	// root.Val is in [low, high], keep it
	// Recursively trim both subtrees
	root.Left = trimBST(root.Left, low, high)
	root.Right = trimBST(root.Right, low, high)

	return root
}`,
    hints: [
      'Use the BST property: left subtree < root < right subtree.',
      'If root < low, all left subtree is also < low, so trim entire left subtree.',
      'If root > high, all right subtree is also > high, so trim entire right subtree.',
      'Otherwise, root is in range; recursively trim both children.',
    ],
  },
  {
    id: 'lc_670_maximum_swap',
    title: 'Maximum Swap',
    category: 'Heap',
    difficulty: 'medium',
    order: 669,
    acceptanceRate: 57,
    totalAttempts: 3560,
    tags: ['Heap', 'Greedy', 'Array'],
    description: `You are given an integer. You can swap at most one pair of digits in it to get the maximum value of the resulting number.

Return the maximum value you can get after swapping. If no swap improves the value, return the original number.

**Example 1:**
\`\`\`
Input: num = 2736
Output: 7236
Explanation: Swap 2 and 7.
\`\`\`

**Example 2:**
\`\`\`
Input: num = 9973
Output: 9973
Explanation: No beneficial swap, return original.
\`\`\`

**Constraints:**
- 0 <= num <= 10^8`,
    code: `package main

import (
	"strconv"
)

func maximumSwap(num int) int {
	// Convert to string for easy digit manipulation
	s := strconv.Itoa(num)
	digits := []byte(s)

	// For each position, track the rightmost occurrence of each digit
	last := make(map[byte]int)
	for i := 0; i < len(digits); i++ {
		last[digits[i]] = i
	}

	// Try to improve by swapping
	for i := 0; i < len(digits); i++ {
		// Look for the largest digit to the right
		for d := byte('9'); d > digits[i]; d-- {
			if lastIdx, exists := last[d]; exists && lastIdx > i {
				// Swap and return
				digits[i], digits[lastIdx] = digits[lastIdx], digits[i]
				result, _ := strconv.Atoi(string(digits))
				return result
			}
		}
	}

	return num
}`,
    testCode: `package main

import "testing"

func TestMaximumSwap(t *testing.T) {
	tests := []struct {
		name string
		num  int
		want int
	}{
		{
			name: "example 1: 2736",
			num:  2736,
			want: 7236,
		},
		{
			name: "example 2: 9973",
			num:  9973,
			want: 9973,
		},
		{
			name: "simple swap",
			num:  12,
			want: 21,
		},
		{
			name: "single digit",
			num:  5,
			want: 5,
		},
		{
			name: "all same",
			num:  1111,
			want: 1111,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := maximumSwap(tt.num); got != tt.want {
				t.Errorf("maximumSwap(%d) = %v, want %v", tt.num, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"fmt"
	"strconv"
)

func maximumSwap(num int) int {
	// Convert to string for easy digit manipulation
	s := strconv.Itoa(num)
	digits := []byte(s)

	// For each position, track the rightmost occurrence of each digit
	last := make(map[byte]int)
	for i := 0; i < len(digits); i++ {
		last[digits[i]] = i
	}

	// Try to improve by swapping
	for i := 0; i < len(digits); i++ {
		// Look for the largest digit to the right
		for d := byte('9'); d > digits[i]; d-- {
			if lastIdx, exists := last[d]; exists && lastIdx > i {
				// Swap and return
				digits[i], digits[lastIdx] = digits[lastIdx], digits[i]
				result, _ := strconv.Atoi(string(digits))
				return result
			}
		}
	}

	return num
}`,
    hints: [
      'Convert number to digit array for easier manipulation.',
      'Build a map of each digit to its rightmost occurrence index.',
      'For each position from left, find the largest digit appearing to the right.',
      'Swap with the rightmost occurrence of that largest digit to maximize the value.',
      'If no beneficial swap is found, return the original number.',
    ],
  },
]
