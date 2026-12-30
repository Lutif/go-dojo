import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_380_kth_smallest',
  title: 'Kth Smallest Element',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'intermediate',
  order: 380,
  description: `Given an unsorted array, find the **k-th smallest element** (1-indexed).

**Why it matters:**
- Naive sort is O(n log n)
- Divide-and-conquer via **QuickSelect** is **O(n) average**, O(n²) worst
- Real-world: percentiles, rankings, statistics

**Two approaches:**
1. **QuickSelect:** Pick pivot, partition, recursively search the partition containing k
2. **Heap-based:** Use a min-heap (simpler, O(n log k))

**Example:**
\`\`\`
nums = [3, 2, 1, 5, 6, 4], k = 3
Sorted: [1, 2, 3, 4, 5, 6]
Kth smallest (k=3): 3

nums = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4
Kth smallest: 4
\`\`\`

**Your task:** Implement using **QuickSelect** (divide-and-conquer).`,
  code: `package main

// KthSmallest finds the k-th smallest element in nums (1-indexed).
// Example: [3, 2, 1], k=1 -> 1; k=2 -> 2; k=3 -> 3
func KthSmallest(nums []int, k int) int {
	// TODO: Convert k to 0-indexed (k-1)
	// TODO: Call quickSelectHelper to find element at position k-1
	// TODO: Return the result
	return 0
}

// quickSelectHelper finds the element at position target in nums[low:high+1].
// Returns the value at that position (not the index).
func quickSelectHelper(nums []int, low, high, target int) int {
	// TODO: Base case: low == high, return nums[low]
	// TODO: Partition the array and get pivot index
	// TODO: If pivot == target, return nums[pivot]
	// TODO: If pivot < target, search right side
	// TODO: If pivot > target, search left side
	return 0
}

// partition partitions nums[low:high+1] around nums[low] as pivot.
// Returns the final pivot index (like quicksort).
func partition(nums []int, low, high int) int {
	// TODO: Reuse the partition logic from quicksort
	pivot := nums[low]
	left := low
	right := high

	for left < right {
		for left < right && nums[left] <= pivot {
			left++
		}
		for left < right && nums[right] > pivot {
			right--
		}
		if left < right {
			nums[left], nums[right] = nums[right], nums[left]
		}
	}

	nums[low], nums[right] = nums[right], nums[low]
	return right
}
`,
  testCode: `package main

import "testing"

func TestKthSmallest(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want int
	}{
		{"single element", []int{1}, 1, 1},
		{"two elements k=1", []int{2, 1}, 1, 1},
		{"two elements k=2", []int{2, 1}, 2, 2},
		{"basic", []int{3, 2, 1, 5, 6, 4}, 3, 3},
		{"k=1", []int{3, 2, 1, 5, 6, 4}, 1, 1},
		{"k=last", []int{3, 2, 1, 5, 6, 4}, 6, 6},
		{"unsorted", []int{7, 2, 9, 1, 5}, 3, 5},
		{"duplicates", []int{3, 1, 3, 1, 2}, 2, 1},
		{"large range", []int{100, 1, 50, 25, 75}, 3, 50},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := KthSmallest(tt.nums, tt.k)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}

func TestKthSmallestAllPositions(t *testing.T) {
	// Test finding k-th smallest for all k in an array
	nums := []int{5, 2, 8, 1, 9, 3}
	// Sorted: [1, 2, 3, 5, 8, 9]

	expected := []int{1, 2, 3, 5, 8, 9}

	for k := 1; k <= len(nums); k++ {
		got := KthSmallest(nums, k)
		if got != expected[k-1] {
			t.Errorf("k=%d: got %d, want %d", k, got, expected[k-1])
		}
	}
}

func TestKthSmallestNegatives(t *testing.T) {
	nums := []int{-5, 0, 3, -1, 2}
	// Sorted: [-5, -1, 0, 2, 3]

	tests := []struct {
		k    int
		want int
	}{
		{1, -5},
		{2, -1},
		{3, 0},
		{4, 2},
		{5, 3},
	}

	for _, tt := range tests {
		got := KthSmallest(nums, tt.k)
		if got != tt.want {
			t.Errorf("k=%d: got %d, want %d", tt.k, got, tt.want)
		}
	}
}

func TestKthSmallestRepeated(t *testing.T) {
	// Test with repeated elements
	nums := []int{4, 2, 1, 3, 5, 2, 4}
	// Sorted: [1, 2, 2, 3, 4, 4, 5]

	tests := []struct {
		k    int
		want int
	}{
		{1, 1},
		{2, 2},
		{3, 2},
		{4, 3},
		{5, 4},
	}

	for _, tt := range tests {
		got := KthSmallest(nums, tt.k)
		if got != tt.want {
			t.Errorf("k=%d: got %d, want %d", tt.k, got, tt.want)
		}
	}
}
`,
  solution: `package main

func KthSmallest(nums []int, k int) int {
	// Make a copy to avoid modifying original
	copy := make([]int, len(nums))
	copy(copy, nums)

	return quickSelectHelper(copy, 0, len(copy)-1, k-1)
}

func quickSelectHelper(nums []int, low, high, target int) int {
	if low == high {
		return nums[low]
	}

	pivot := partition(nums, low, high)

	if pivot == target {
		return nums[pivot]
	} else if pivot < target {
		return quickSelectHelper(nums, pivot+1, high, target)
	} else {
		return quickSelectHelper(nums, low, pivot-1, target)
	}
}

func partition(nums []int, low, high int) int {
	pivot := nums[low]
	left := low
	right := high

	for left < right {
		for left < right && nums[left] <= pivot {
			left++
		}
		for left < right && nums[right] > pivot {
			right--
		}
		if left < right {
			nums[left], nums[right] = nums[right], nums[left]
		}
	}

	nums[low], nums[right] = nums[right], nums[low]
	return right
}
`,
  hints: [
    'QuickSelect is similar to QuickSort, but only recursively searches one partition.',
    'Convert k (1-indexed) to target = k-1 (0-indexed position).',
    'After partitioning, check if pivot index equals target.',
    'If pivot < target, search right half. If pivot > target, search left half.',
    'Average: O(n), Worst: O(n²), Space: O(log n) for recursion.',
    'Alternative: use a min-heap for O(n log k) guaranteed, simpler to implement.',
  ],
}

export default exercise
