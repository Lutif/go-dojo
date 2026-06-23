import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_373_binary_search_variants',
  title: 'Binary Search Variants',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'intermediate',
  order: 373,
  description: `Binary search on **exact matches** is just the start. Real-world problems need **variants:** finding the leftmost/rightmost occurrence, or the insertion point for a value.

**Why it matters:**
- **Leftmost search:** Find first occurrence of target in array with duplicates
- **Rightmost search:** Find last occurrence of target
- **Insert position:** Where would this value go to keep array sorted?
- All are O(log n) divide-and-conquer solutions

**Examples:**
\`\`\`
nums = [5, 7, 7, 8, 8, 10], target = 8
Leftmost(8) → 3 (first occurrence)
Rightmost(8) → 4 (last occurrence)

nums = [1, 3, 5, 6], target = 5
SearchInsert(5) → 2 (already exists)
SearchInsert(5.5) → 3 (would go after index 2)
\`\`\`

**Your task:** Implement SearchLeftmost, SearchRightmost, and SearchInsert using divide-and-conquer (binary search).`,
  code: `package main

// SearchLeftmost finds the first (leftmost) occurrence of target.
// Returns the index, or -1 if not found.
// Example: [1, 2, 2, 2, 3], target=2 → 1
func SearchLeftmost(nums []int, target int) int {
	// TODO: Binary search, but when found, keep searching left
	// to find the leftmost occurrence
	return -1
}

// SearchRightmost finds the last (rightmost) occurrence of target.
// Returns the index, or -1 if not found.
// Example: [1, 2, 2, 2, 3], target=2 → 3
func SearchRightmost(nums []int, target int) int {
	// TODO: Binary search, but when found, keep searching right
	// to find the rightmost occurrence
	return -1
}

// SearchInsert finds the index where target is or where it would be inserted.
// Example: [1, 3, 5, 6], target=5 → 2 (already exists)
// Example: [1, 3, 5, 6], target=4 → 2 (would go between 3 and 5)
func SearchInsert(nums []int, target int) int {
	// TODO: Standard binary search, but if not found,
	// return the insert position (left pointer)
	return 0
}
`,
  testCode: `package main

import "testing"

func TestSearchLeftmost(t *testing.T) {
	tests := []struct {
		name   string
		nums   []int
		target int
		want   int
	}{
		{"single match", []int{1}, 1, 0},
		{"no match", []int{1, 2, 3}, 0, -1},
		{"match at start", []int{2, 2, 2, 3, 4}, 2, 0},
		{"match in middle", []int{1, 2, 2, 2, 3}, 2, 1},
		{"match at end", []int{1, 2, 3, 3, 3}, 3, 2},
		{"single in duplicates", []int{1, 2, 3, 3, 3}, 2, 1},
		{"all same", []int{5, 5, 5, 5}, 5, 0},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SearchLeftmost(tt.nums, tt.target)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}

func TestSearchRightmost(t *testing.T) {
	tests := []struct {
		name   string
		nums   []int
		target int
		want   int
	}{
		{"single match", []int{1}, 1, 0},
		{"no match", []int{1, 2, 3}, 0, -1},
		{"match at start", []int{2, 2, 2, 3, 4}, 2, 2},
		{"match in middle", []int{1, 2, 2, 2, 3}, 2, 3},
		{"match at end", []int{1, 2, 3, 3, 3}, 3, 4},
		{"single in duplicates", []int{1, 2, 3, 3, 3}, 2, 1},
		{"all same", []int{5, 5, 5, 5}, 5, 3},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SearchRightmost(tt.nums, tt.target)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}

func TestSearchInsert(t *testing.T) {
	tests := []struct {
		name   string
		nums   []int
		target int
		want   int
	}{
		{"insert at start", []int{1, 3, 5, 6}, 0, 0},
		{"insert in middle", []int{1, 3, 5, 6}, 4, 2},
		{"insert at end", []int{1, 3, 5, 6}, 7, 4},
		{"exact match start", []int{1, 3, 5, 6}, 1, 0},
		{"exact match middle", []int{1, 3, 5, 6}, 3, 1},
		{"exact match end", []int{1, 3, 5, 6}, 6, 3},
		{"single element", []int{1}, 1, 0},
		{"single insert before", []int{1}, 0, 0},
		{"single insert after", []int{1}, 2, 1},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SearchInsert(tt.nums, tt.target)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}

func TestSearchLeftmostEmptyArray(t *testing.T) {
	if got := SearchLeftmost([]int{}, 5); got != -1 {
		t.Errorf("expected -1 for empty array, got %d", got)
	}
}

func TestSearchRightmostEmptyArray(t *testing.T) {
	if got := SearchRightmost([]int{}, 5); got != -1 {
		t.Errorf("expected -1 for empty array, got %d", got)
	}
}

func TestSearchInsertEmptyArray(t *testing.T) {
	if got := SearchInsert([]int{}, 5); got != 0 {
		t.Errorf("expected 0 for empty array, got %d", got)
	}
}
`,
  solution: `package main

func SearchLeftmost(nums []int, target int) int {
	left, right := 0, len(nums)-1
	result := -1

	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			result = mid
			right = mid - 1 // Keep searching left
		} else if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return result
}

func SearchRightmost(nums []int, target int) int {
	left, right := 0, len(nums)-1
	result := -1

	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			result = mid
			left = mid + 1 // Keep searching right
		} else if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return result
}

func SearchInsert(nums []int, target int) int {
	left, right := 0, len(nums)-1

	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			return mid
		} else if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return left
}
`,
  hints: [
    'SearchLeftmost: When you find target, save it but continue searching left (narrow right boundary).',
    'SearchRightmost: When you find target, save it but continue searching right (narrow left boundary).',
    'SearchInsert: Standard binary search, but return left pointer when not found — that\'s the insert position.',
    'All three are O(log n) divide-and-conquer solutions.',
  ],
}

export default exercise
