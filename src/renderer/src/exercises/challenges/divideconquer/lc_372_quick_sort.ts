import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_372_quick_sort',
  title: 'QuickSort Implementation',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'intermediate',
  order: 372,
  description: `QuickSort is a **divide-and-conquer** algorithm that picks a pivot, partitions around it, then recursively sorts the partitions.

**Why it matters:**
- **Average O(n log n)** with lower constants than Merge Sort — fastest practical sort
- **In-place sort** — uses O(log n) extra space (call stack), not O(n)
- **Worst-case O(n²)** — understanding when and why teaches algorithm analysis

**How it works:**
1. **Pick a pivot** (first, last, middle, or random element)
2. **Partition:** Move all smaller elements left, all larger right
3. **Recursively sort** left and right partitions

**Example:**
\`\`\`
Input: [3, 7, 8, 5, 2, 1, 9, 5, 4]
Pivot: 5
Partition: [3, 2, 1, 4, 5, 5, 8, 7, 9]
          left partition ↑ right partition
Recursively sort both sides
Output: [1, 2, 3, 4, 5, 5, 7, 8, 9]
\`\`\`

**Your task:** Implement QuickSort(nums) that sorts in-place using a pivot-based partition.`,
  code: `package main

// QuickSort sorts nums in-place using divide-and-conquer.
// Modifies nums directly and returns it.
func QuickSort(nums []int) []int {
	// TODO: Implement quicksort on slice [0, len(nums))
	// Base case: arrays of length <= 1 are already sorted
	// Call helper function for recursive logic
	if len(nums) > 1 {
		quickSortHelper(nums, 0, len(nums)-1)
	}
	return nums
}

// quickSortHelper recursively sorts nums[low:high+1] in-place.
func quickSortHelper(nums []int, low, high int) {
	// TODO: Base case: if low >= high, already sorted
	// TODO: Call partition to get pivot index
	// TODO: Recursively sort left partition (low to pivot-1)
	// TODO: Recursively sort right partition (pivot+1 to high)
}

// partition uses nums[low] as pivot, partitions [low, high],
// and returns the final pivot index.
func partition(nums []int, low, high int) int {
	// TODO: Choose nums[low] as pivot
	// TODO: Initialize left = low, right = high
	// TODO: Move left pointer right until nums[left] > pivot
	// TODO: Move right pointer left until nums[right] < pivot
	// TODO: If left < right, swap nums[left] and nums[right]
	// TODO: Repeat until left >= right
	// TODO: Swap pivot to its final position (swap nums[low] and nums[right])
	// TODO: Return final pivot index (right)
	return 0
}
`,
  testCode: `package main

import (
	"slices"
	"testing"
)

func TestQuickSort(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want []int
	}{
		{"empty", []int{}, []int{}},
		{"single", []int{5}, []int{5}},
		{"two elements", []int{2, 1}, []int{1, 2}},
		{"basic", []int{38, 27, 43, 3, 9, 82, 10}, []int{3, 9, 10, 27, 38, 43, 82}},
		{"already sorted", []int{1, 2, 3, 4, 5}, []int{1, 2, 3, 4, 5}},
		{"reverse sorted", []int{5, 4, 3, 2, 1}, []int{1, 2, 3, 4, 5}},
		{"duplicates", []int{3, 1, 3, 1, 2}, []int{1, 1, 2, 3, 3}},
		{"negatives", []int{-5, 0, 3, -1, 2}, []int{-5, -1, 0, 2, 3}},
		{"all same", []int{5, 5, 5, 5}, []int{5, 5, 5, 5}},
		{"large range", []int{100, 1, 50, 25, 75}, []int{1, 25, 50, 75, 100}},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			input := make([]int, len(tt.nums))
			copy(input, tt.nums)
			got := QuickSort(input)
			if !slices.Equal(got, tt.want) {
				t.Errorf("got %v, want %v", got, tt.want)
			}
		})
	}
}

func TestPartition(t *testing.T) {
	tests := []struct {
		name        string
		nums        []int
		low         int
		high        int
		wantPivot   int
		wantPartial []bool // true if nums[i] <= nums[pivot] for i < pivot
	}{
		{"single", []int{5}, 0, 0, 0, []bool{}},
		{"two", []int{2, 1}, 0, 1, 0, []bool{true}},
		{"three", []int{3, 1, 2}, 0, 2, 2, []bool{true, true}},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			input := make([]int, len(tt.nums))
			copy(input, tt.nums)
			gotPivot := partition(input, tt.low, tt.high)
			if gotPivot != tt.wantPivot {
				t.Errorf("partition returned index %d, want %d", gotPivot, tt.wantPivot)
			}
			// Verify partition property: left side <= pivot <= right side
			for i := 0; i < gotPivot; i++ {
				if input[i] > input[gotPivot] {
					t.Errorf("left side element input[%d]=%d > pivot input[%d]=%d", i, input[i], gotPivot, input[gotPivot])
				}
			}
			for i := gotPivot + 1; i <= tt.high; i++ {
				if input[i] < input[gotPivot] {
					t.Errorf("right side element input[%d]=%d < pivot input[%d]=%d", i, input[i], gotPivot, input[gotPivot])
				}
			}
		})
	}
}

func TestQuickSortInPlace(t *testing.T) {
	// Verify that quicksort modifies the original array
	nums := []int{3, 1, 4, 1, 5, 9, 2, 6}
	original := make([]int, len(nums))
	copy(original, nums)

	result := QuickSort(nums)

	// Both nums and result should be sorted
	if !slices.Equal(result, []int{1, 1, 2, 3, 4, 5, 6, 9}) {
		t.Errorf("result not sorted: %v", result)
	}

	// nums should be modified in-place
	if !slices.Equal(nums, []int{1, 1, 2, 3, 4, 5, 6, 9}) {
		t.Errorf("original array not modified: %v", nums)
	}
}
`,
  solution: `package main

func QuickSort(nums []int) []int {
	if len(nums) > 1 {
		quickSortHelper(nums, 0, len(nums)-1)
	}
	return nums
}

func quickSortHelper(nums []int, low, high int) {
	if low >= high {
		return
	}

	pivot := partition(nums, low, high)
	quickSortHelper(nums, low, pivot-1)
	quickSortHelper(nums, pivot+1, high)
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
    'QuickSort is recursive: sort [low, pivot-1] and [pivot+1, high] separately.',
    'Partition uses two pointers (left and right) to move elements smaller/larger than pivot.',
    'After partition, the pivot is in its final sorted position.',
    'Average: O(n log n), Worst: O(n²) if pivot is always min/max.',
    'In-place: only uses O(log n) extra space for recursion stack.',
  ],
}

export default exercise
