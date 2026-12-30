import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_375_majority_element',
  title: 'Majority Element',
  category: 'Patterns',
  subcategory: 'Divide & Conquer',
  difficulty: 'intermediate',
  order: 375,
  description: `Given an array, find the element that appears **more than n/2 times**. It's guaranteed to exist.

**Why it matters:**
- Classic **divide-and-conquer** problem
- Also teaches the **Boyer-Moore voting algorithm** (greedy approach)
- Real-world: detecting fraud, consensus, network traffic analysis

**Two solutions:**
1. **Divide-and-Conquer:** Recursively find majority in left/right, then pick the one appearing more
2. **Boyer-Moore Voting:** Single pass, O(1) space (even better!)

**Example:**
\`\`\`
nums = [3, 2, 3]
Majority element: 3 (appears 2/3 times, which is > 3/2)

nums = [2, 2, 1, 1, 1, 2, 2]
Majority element: 2 (appears 4/7 times, which is > 7/2)
\`\`\`

**Your task:** Implement using **divide-and-conquer**, then optionally Boyer-Moore.`,
  code: `package main

// MajorityElementDC finds the majority element using divide-and-conquer.
// Returns the element appearing more than len(nums)/2 times.
func MajorityElementDC(nums []int) int {
	// TODO: Base case: single element is always majority of itself
	// TODO: Divide: split array in half
	// TODO: Conquer: recursively find majority in left and right
	// TODO: Combine: if left == right, that's the majority
	//                if they differ, count which appears more in original
	return 0
}

// MajorityElementVoting finds the majority element using Boyer-Moore voting.
// Same result but O(1) space and single pass.
func MajorityElementVoting(nums []int) int {
	// TODO: Initialize candidate and count
	// TODO: Iterate through nums:
	//       if count is 0, candidate = current element, count = 1
	//       else if current == candidate, count++
	//       else count--
	// TODO: Return candidate (guaranteed to be majority)
	return 0
}

// helper function: count how many times x appears in nums
func countOccurrences(nums []int, x int) int {
	count := 0
	for _, v := range nums {
		if v == x {
			count++
		}
	}
	return count
}
`,
  testCode: `package main

import "testing"

func TestMajorityElementDC(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{"single", []int{1}, 1},
		{"two same", []int{1, 1}, 1},
		{"three simple", []int{3, 2, 3}, 3},
		{"four with majority", []int{2, 2, 1, 1, 1, 2, 2}, 2},
		{"all same", []int{1, 1, 1, 1}, 1},
		{"majority at edges", []int{3, 3, 1, 2, 3}, 3},
		{"negative numbers", []int{-1, 1, -1, -1}, -1},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MajorityElementDC(tt.nums)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}

func TestMajorityElementVoting(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{"single", []int{1}, 1},
		{"two same", []int{1, 1}, 1},
		{"three simple", []int{3, 2, 3}, 3},
		{"four with majority", []int{2, 2, 1, 1, 1, 2, 2}, 2},
		{"all same", []int{1, 1, 1, 1}, 1},
		{"majority at edges", []int{3, 3, 1, 2, 3}, 3},
		{"negative numbers", []int{-1, 1, -1, -1}, -1},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MajorityElementVoting(tt.nums)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}

func TestBothMethodsAgree(t *testing.T) {
	testCases := [][]int{
		{1},
		{1, 1},
		{3, 2, 3},
		{2, 2, 1, 1, 1, 2, 2},
		{5, 5, 5, 5, 1, 2, 3},
	}

	for _, nums := range testCases {
		dc := MajorityElementDC(nums)
		voting := MajorityElementVoting(nums)
		if dc != voting {
			t.Errorf("methods disagree on %v: DC=%d, Voting=%d", nums, dc, voting)
		}
	}
}

func TestMajorityIsActuallyMajority(t *testing.T) {
	// Verify the returned element actually appears > n/2 times
	testCases := [][]int{
		{3, 2, 3},
		{2, 2, 1, 1, 1, 2, 2},
		{1, 1, 1, 1, 2, 2, 2},
	}

	for _, nums := range testCases {
		result := MajorityElementDC(nums)
		count := countOccurrences(nums, result)
		if count*2 <= len(nums) {
			t.Errorf("result %d appears %d times in %v, not majority", result, count, nums)
		}
	}
}
`,
  solution: `package main

func MajorityElementDC(nums []int) int {
	if len(nums) == 1 {
		return nums[0]
	}

	mid := len(nums) / 2
	left := MajorityElementDC(nums[:mid])
	right := MajorityElementDC(nums[mid:])

	if left == right {
		return left
	}

	leftCount := countOccurrences(nums, left)
	rightCount := countOccurrences(nums, right)

	if leftCount > rightCount {
		return left
	}
	return right
}

func MajorityElementVoting(nums []int) int {
	candidate := 0
	count := 0

	for _, num := range nums {
		if count == 0 {
			candidate = num
			count = 1
		} else if num == candidate {
			count++
		} else {
			count--
		}
	}

	return candidate
}

func countOccurrences(nums []int, x int) int {
	count := 0
	for _, v := range nums {
		if v == x {
			count++
		}
	}
	return count
}
`,
  hints: [
    'Divide-and-Conquer: recursively split, find majority in each half, then reconcile by counting.',
    'Boyer-Moore Voting: maintain a candidate and a count. If count hits 0, switch candidate.',
    'The voting algorithm works because majority > n/2 means it survives all cancellations.',
    'Divide-Conquer: O(n log n) time, O(log n) space (recursion). Voting: O(n) time, O(1) space.',
  ],
}

export default exercise
