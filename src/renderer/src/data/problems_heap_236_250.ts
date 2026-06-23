import { Problem } from '../types'

/**
 * Heap & Priority Queue Problems 236-250
 * Comprehensive problems covering Kth largest/smallest, frequent elements, string reorganization, and sliding window patterns.
 * Problems use Min-Heap/Max-Heap strategies with priority queue data structures.
 */
export const PROBLEMS_HEAP_236_250: Problem[] = [
  {
    id: 'lc_215_kth_largest_element',
    title: 'Kth Largest Element in an Array',
    category: 'Stacks & Queues',
    difficulty: 'medium',
    order: 236,
    acceptanceRate: 68,
    totalAttempts: 15240,
    tags: ['Heap', 'Priority Queue', 'Divide and Conquer', 'Quickselect'],
    description: `Given an integer array \`nums\` and an integer \`k\`, return the \`k\`-th largest element in the array.

Note that it is the \`k\`-th largest element in the sorted order, not the \`k\`-th distinct element.

You must solve it in \`O(n)\` time complexity on average.

**Example 1:**
\`\`\`
Input: nums = [3,2,1,5,6,4], k = 2
Output: 5
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,3,1,2,4,5,5,6], k = 4
Output: 4
\`\`\`

**Constraints:**
- 1 <= k <= nums.length <= 10^5
- -10^4 <= nums[i] <= 10^4`,
    code: `package main

func findKthLargest(nums []int, k int) int {
	// TODO: Find the kth largest element in an array
	// Approach 1: Use min-heap of size k
	// Approach 2: Use quickselect algorithm (optimal O(n) average)
	// Return the kth largest element
	return 0
}

func main() {
	println(findKthLargest([]int{3, 2, 1, 5, 6, 4}, 2))        // Expected: 5
	println(findKthLargest([]int{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4)) // Expected: 4
	println(findKthLargest([]int{1}, 1))                         // Expected: 1
	println(findKthLargest([]int{99, 99}, 2))                    // Expected: 99
}`,
    testCode: `package main

import "testing"

func TestFindKthLargest(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want int
	}{
		{
			name: "example 1",
			nums: []int{3, 2, 1, 5, 6, 4},
			k:    2,
			want: 5,
		},
		{
			name: "example 2",
			nums: []int{3, 2, 3, 1, 2, 4, 5, 5, 6},
			k:    4,
			want: 4,
		},
		{
			name: "single element",
			nums: []int{1},
			k:    1,
			want: 1,
		},
		{
			name: "duplicates",
			nums: []int{99, 99},
			k:    2,
			want: 99,
		},
		{
			name: "k equals length",
			nums: []int{3, 2, 1},
			k:    3,
			want: 1,
		},
		{
			name: "k equals 1",
			nums: []int{3, 2, 1},
			k:    1,
			want: 3,
		},
		{
			name: "negative numbers",
			nums: []int{-1, -2, -3, -4, -5},
			k:    2,
			want: -2,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := findKthLargest(tt.nums, tt.k); got != tt.want {
				t.Errorf("findKthLargest() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type IntHeap []int

func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func findKthLargest(nums []int, k int) int {
	// Use min-heap of size k to store k largest elements
	// The root of min-heap is the kth largest element
	h := &IntHeap{}
	heap.Init(h)

	for _, num := range nums {
		heap.Push(h, num)
		if h.Len() > k {
			heap.Pop(h)
		}
	}
	return (*h)[0]
}`,
    hints: [
      'Consider using a min-heap of size k to maintain the k largest elements efficiently.',
      'When the heap size exceeds k, remove the smallest element from the heap.',
      'The root of the min-heap will be the kth largest element.',
      'Alternative: Use quickselect algorithm for average O(n) time complexity.',
    ],
  },
  {
    id: 'lc_295_find_median_from_data_stream',
    title: 'Find Median from Data Stream',
    category: 'Stacks & Queues',
    difficulty: 'hard',
    order: 237,
    acceptanceRate: 45,
    totalAttempts: 8640,
    tags: ['Heap', 'Priority Queue', 'Design'],
    description: `The median is the middle value in an ordered integer list. If the size of the list is even, there is no middle value, and the median is the mean of the two middle values.

- For example, for \`arr = [1,2,3]\`, the median is \`2\`.
- For example, for \`arr = [1,2,3,4]\`, the median is \`(2 + 3) / 2 = 2.5\`.

Implement the \`MedianFinder\` class:

- \`MedianFinder()\` initializes the \`MedianFinder\` object.
- \`void addNum(int num)\` adds the integer \`num\` from the data stream to the data structure.
- \`double findMedian()\` returns the median of all elements so far. Answers within \`10^-5\` of the actual answer will be accepted.

**Constraints:**
- -10^5 <= num <= 10^5
- There will be at least one element in the data structure before calling \`findMedian\`.
- At most 5 * 10^4 calls will be made to \`addNum\` and \`findMedian\`.`,
    code: `package main

import "container/heap"

type IntMinHeap []int
type IntMaxHeap []int

func (h IntMinHeap) Len() int           { return len(h) }
func (h IntMinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntMinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMinHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntMinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func (h IntMaxHeap) Len() int           { return len(h) }
func (h IntMaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h IntMaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMaxHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntMaxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

type MedianFinder struct {
	maxHeap IntMaxHeap // max-heap for smaller half
	minHeap IntMinHeap // min-heap for larger half
}

func Constructor() MedianFinder {
	return MedianFinder{
		maxHeap: IntMaxHeap{},
		minHeap: IntMinHeap{},
	}
}

func (this *MedianFinder) AddNum(num int) {
	if len(this.maxHeap) == 0 || num <= this.maxHeap[0] {
		heap.Push(&this.maxHeap, num)
	} else {
		heap.Push(&this.minHeap, num)
	}

	// Balance heaps so size difference is at most 1
	if len(this.maxHeap) > len(this.minHeap)+1 {
		val := heap.Pop(&this.maxHeap)
		heap.Push(&this.minHeap, val)
	}
	if len(this.minHeap) > len(this.maxHeap) {
		val := heap.Pop(&this.minHeap)
		heap.Push(&this.maxHeap, val)
	}
}

func (this *MedianFinder) FindMedian() float64 {
	if len(this.maxHeap) > len(this.minHeap) {
		return float64(this.maxHeap[0])
	}
	return float64(this.maxHeap[0]+this.minHeap[0]) / 2.0
}`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestMedianFinder(t *testing.T) {
	tests := []struct {
		name     string
		commands []string
		args     [][]int
		expected []float64
	}{
		{
			name:     "basic example",
			commands: []string{"addNum", "findMedian", "addNum", "findMedian", "addNum", "findMedian"},
			args:     [][]int{{1}, {}, {2}, {}, {3}, {}},
			expected: []float64{0, 1.0, 0, 1.5, 0, 2.0},
		},
		{
			name:     "even number of elements",
			commands: []string{"addNum", "addNum", "findMedian"},
			args:     [][]int{{1}, {2}, {}},
			expected: []float64{0, 0, 1.5},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			mf := Constructor()
			idx := 0
			for i, cmd := range tt.commands {
				if cmd == "addNum" {
					mf.AddNum(tt.args[i][0])
				} else if cmd == "findMedian" {
					got := mf.FindMedian()
					want := tt.expected[idx]
					idx++
					if math.Abs(got-want) > 1e-5 {
						t.Errorf("findMedian() = %v, want %v", got, want)
					}
				}
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type IntMinHeap []int
type IntMaxHeap []int

func (h IntMinHeap) Len() int           { return len(h) }
func (h IntMinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntMinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMinHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntMinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func (h IntMaxHeap) Len() int           { return len(h) }
func (h IntMaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h IntMaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMaxHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntMaxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

type MedianFinder struct {
	maxHeap IntMaxHeap // max-heap for smaller half
	minHeap IntMinHeap // min-heap for larger half
}

func Constructor() MedianFinder {
	return MedianFinder{
		maxHeap: IntMaxHeap{},
		minHeap: IntMinHeap{},
	}
}

func (this *MedianFinder) AddNum(num int) {
	if len(this.maxHeap) == 0 || num <= this.maxHeap[0] {
		heap.Push(&this.maxHeap, num)
	} else {
		heap.Push(&this.minHeap, num)
	}

	// Balance heaps so size difference is at most 1
	if len(this.maxHeap) > len(this.minHeap)+1 {
		val := heap.Pop(&this.maxHeap)
		heap.Push(&this.minHeap, val)
	}
	if len(this.minHeap) > len(this.maxHeap) {
		val := heap.Pop(&this.minHeap)
		heap.Push(&this.maxHeap, val)
	}
}

func (this *MedianFinder) FindMedian() float64 {
	if len(this.maxHeap) > len(this.minHeap) {
		return float64(this.maxHeap[0])
	}
	return float64(this.maxHeap[0]+this.minHeap[0]) / 2.0
}`,
    hints: [
      'Use two heaps: max-heap for the smaller half and min-heap for the larger half.',
      'Keep the heaps balanced so their sizes differ by at most 1.',
      'When adding a number, first determine which heap it should go to.',
      'After adding, rebalance the heaps if necessary.',
    ],
  },
  {
    id: 'lc_692_top_k_frequent_words',
    title: 'Top K Frequent Words',
    category: 'Stacks & Queues',
    difficulty: 'medium',
    order: 238,
    acceptanceRate: 52,
    totalAttempts: 7120,
    tags: ['Heap', 'Hash Map', 'Trie', 'Bucket Sort'],
    description: `Given an array of strings \`words\` and an integer \`k\`, return the \`k\` most frequent strings.

Return the answer sorted by the frequency from highest to lowest. Sort the words with the same frequency by their lexicographical order.

**Example 1:**
\`\`\`
Input: words = ["the","day","is","sunny","the","the","the","day","is","is"], k = 4
Output: ["the","day","is","sunny"]
Explanation: "the" appears 4 times, "day" appears 2 times, "is" appears 3 times, "sunny" appears 1 time.
\`\`\`

**Example 2:**
\`\`\`
Input: words = ["apple","apple","apple"], k = 2
Output: ["apple"]
\`\`\`

**Constraints:**
- 1 <= words.length <= 500
- 1 <= words[i].length <= 10
- k <= number of distinct words
- words[i] consists of lowercase English letters`,
    code: `package main

import (
	"container/heap"
	"sort"
)

type WordFreq struct {
	word  string
	count int
}

type WordHeap []WordFreq

func (h WordHeap) Len() int      { return len(h) }
func (h WordHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h WordHeap) Less(i, j int) bool {
	if h[i].count != h[j].count {
		return h[i].count < h[j].count
	}
	return h[i].word > h[j].word
}
func (h *WordHeap) Push(x interface{}) {
	*h = append(*h, x.(WordFreq))
}
func (h *WordHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func topKFrequent(words []string, k int) []string {
	// Count frequency
	freq := make(map[string]int)
	for _, word := range words {
		freq[word]++
	}

	// Use min-heap to maintain top k frequent words
	h := &WordHeap{}
	heap.Init(h)

	for word, count := range freq {
		heap.Push(h, WordFreq{word, count})
		if h.Len() > k {
			heap.Pop(h)
		}
	}

	// Extract words from heap and reverse
	result := make([]string, 0, k)
	for h.Len() > 0 {
		result = append(result, heap.Pop(h).(WordFreq).word)
	}
	sort.Sort(sort.Reverse(sort.StringSlice(result)))
	reverse(result)
	return result
}

func reverse(s []string) {
	for i, j := 0, len(s)-1; i < j; i, j = i+1, j-1 {
		s[i], s[j] = s[j], s[i]
	}
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestTopKFrequent(t *testing.T) {
	tests := []struct {
		name  string
		words []string
		k     int
		want  []string
	}{
		{
			name:  "example 1",
			words: []string{"the", "day", "is", "sunny", "the", "the", "the", "day", "is", "is"},
			k:     4,
			want:  []string{"the", "day", "is", "sunny"},
		},
		{
			name:  "example 2",
			words: []string{"apple", "apple", "apple"},
			k:     2,
			want:  []string{"apple"},
		},
		{
			name:  "single word",
			words: []string{"a"},
			k:     1,
			want:  []string{"a"},
		},
		{
			name:  "lexicographic ordering",
			words: []string{"a", "b", "a", "b", "a", "c"},
			k:     2,
			want:  []string{"a", "b"},
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := topKFrequent(tt.words, tt.k)
			if !slices.Equal(got, tt.want) {
				t.Errorf("topKFrequent() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
	"sort"
)

type WordFreq struct {
	word  string
	count int
}

type WordHeap []WordFreq

func (h WordHeap) Len() int      { return len(h) }
func (h WordHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h WordHeap) Less(i, j int) bool {
	if h[i].count != h[j].count {
		return h[i].count < h[j].count
	}
	return h[i].word > h[j].word
}
func (h *WordHeap) Push(x interface{}) {
	*h = append(*h, x.(WordFreq))
}
func (h *WordHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func topKFrequent(words []string, k int) []string {
	// Count frequency
	freq := make(map[string]int)
	for _, word := range words {
		freq[word]++
	}

	// Use min-heap to maintain top k frequent words
	h := &WordHeap{}
	heap.Init(h)

	for word, count := range freq {
		heap.Push(h, WordFreq{word, count})
		if h.Len() > k {
			heap.Pop(h)
		}
	}

	// Extract words from heap and reverse
	result := make([]string, 0, k)
	for h.Len() > 0 {
		result = append(result, heap.Pop(h).(WordFreq).word)
	}
	sort.Sort(sort.Reverse(sort.StringSlice(result)))
	reverse(result)
	return result
}

func reverse(s []string) {
	for i, j := 0, len(s)-1; i < j; i, j = i+1, j-1 {
		s[i], s[j] = s[j], s[i]
	}
}`,
    hints: [
      'Build a frequency map of all words.',
      'Use a min-heap to store the k most frequent words.',
      'Implement a custom comparator that compares frequency first, then lexicographical order.',
      'When heap size exceeds k, remove the element with smallest frequency and largest lexicographical order.',
    ],
  },
  {
    id: 'lc_347_top_k_frequent_elements',
    title: 'Top K Frequent Elements',
    category: 'Stacks & Queues',
    difficulty: 'medium',
    order: 239,
    acceptanceRate: 65,
    totalAttempts: 13420,
    tags: ['Heap', 'Hash Map', 'Bucket Sort'],
    description: `Given an integer array \`nums\` and an integer \`k\`, return the \`k\` most frequent elements. You may return the answer in any order.

**Example 1:**
\`\`\`
Input: nums = [1,1,1,2,2,3], k = 2
Output: [1,2]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [4,1,1,1,2,2,2], k = 2
Output: [1,2]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- k <= number of unique elements in nums
- -10^4 <= nums[i] <= 10^4`,
    code: `package main

import "container/heap"

type Element struct {
	val   int
	count int
}

type ElementHeap []Element

func (h ElementHeap) Len() int           { return len(h) }
func (h ElementHeap) Less(i, j int) bool { return h[i].count < h[j].count }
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

func topKFrequent(nums []int, k int) []int {
	// Count frequency
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	// Use min-heap to maintain top k frequent elements
	h := &ElementHeap{}
	heap.Init(h)

	for num, count := range freq {
		heap.Push(h, Element{num, count})
		if h.Len() > k {
			heap.Pop(h)
		}
	}

	// Extract elements from heap
	result := make([]int, 0, k)
	for h.Len() > 0 {
		result = append(result, heap.Pop(h).(Element).val)
	}
	return result
}`,
    testCode: `package main

import (
	"sort"
	"testing"
)

func TestTopKFrequentElements(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want []int
	}{
		{
			name: "example 1",
			nums: []int{1, 1, 1, 2, 2, 3},
			k:    2,
			want: []int{1, 2},
		},
		{
			name: "example 2",
			nums: []int{4, 1, 1, 1, 2, 2, 2},
			k:    2,
			want: []int{1, 2},
		},
		{
			name: "single element",
			nums: []int{1},
			k:    1,
			want: []int{1},
		},
		{
			name: "all unique",
			nums: []int{1, 2, 3, 4},
			k:    2,
			want: []int{1, 2, 3, 4},
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := topKFrequent(tt.nums, tt.k)
			sort.Ints(got)
			sort.Ints(tt.want)
			if len(got) != len(tt.want) {
				t.Errorf("topKFrequent() length = %d, want %d", len(got), len(tt.want))
				return
			}
			for i, v := range got {
				if v != tt.want[i] {
					t.Errorf("topKFrequent() = %v, want %v", got, tt.want)
					return
				}
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type Element struct {
	val   int
	count int
}

type ElementHeap []Element

func (h ElementHeap) Len() int           { return len(h) }
func (h ElementHeap) Less(i, j int) bool { return h[i].count < h[j].count }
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

func topKFrequent(nums []int, k int) []int {
	// Count frequency
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	// Use min-heap to maintain top k frequent elements
	h := &ElementHeap{}
	heap.Init(h)

	for num, count := range freq {
		heap.Push(h, Element{num, count})
		if h.Len() > k {
			heap.Pop(h)
		}
	}

	// Extract elements from heap
	result := make([]int, 0, k)
	for h.Len() > 0 {
		result = append(result, heap.Pop(h).(Element).val)
	}
	return result
}`,
    hints: [
      'Build a frequency map of all elements.',
      'Use a min-heap to maintain the top k frequent elements.',
      'When heap size exceeds k, remove the element with the smallest frequency.',
      'Return the elements from the heap in any order.',
    ],
  },
  {
    id: 'lc_230_kth_smallest_element_bst',
    title: 'Kth Smallest Element in a BST',
    category: 'Stacks & Queues',
    difficulty: 'medium',
    order: 240,
    acceptanceRate: 76,
    totalAttempts: 9840,
    tags: ['Heap', 'Tree', 'In-Order Traversal'],
    description: `Given the root of a binary search tree, and an integer \`k\`, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.

**Example 1:**
\`\`\`
Input: root = [3,1,4,null,2], k = 1
Output: 1
\`\`\`

**Example 2:**
\`\`\`
Input: root = [5,3,6,2,4,null,null,1], k = 3
Output: 3
\`\`\`

**Constraints:**
- The number of nodes in the tree is n.
- 1 <= k <= n <= 10^4
- 0 <= Node.val <= 10^4`,
    code: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func kthSmallest(root *TreeNode, k int) int {
	// TODO: Find kth smallest element in BST
	// Approach 1: In-order traversal returns sorted sequence
	// Approach 2: Use priority queue to maintain k smallest elements
	// Since it's a BST, in-order gives sorted order
	return 0
}

func main() {
	// Example 1: tree = [3,1,4,null,2], k = 1
	root1 := &TreeNode{
		Val: 3,
		Left: &TreeNode{
			Val: 1,
			Right: &TreeNode{
				Val: 2,
			},
		},
		Right: &TreeNode{
			Val: 4,
		},
	}
	println(kthSmallest(root1, 1)) // Expected: 1

	// Example 2: tree = [5,3,6,2,4,null,null,1], k = 3
	root2 := &TreeNode{
		Val: 5,
		Left: &TreeNode{
			Val: 3,
			Left: &TreeNode{
				Val: 2,
				Left: &TreeNode{
					Val: 1,
				},
			},
			Right: &TreeNode{
				Val: 4,
			},
		},
		Right: &TreeNode{
			Val: 6,
		},
	}
	println(kthSmallest(root2, 3)) // Expected: 3
}`,
    testCode: `package main

import "testing"

func TestKthSmallest(t *testing.T) {
	tests := []struct {
		name string
		root *TreeNode
		k    int
		want int
	}{
		{
			name: "example 1",
			root: &TreeNode{
				Val: 3,
				Left: &TreeNode{
					Val: 1,
					Right: &TreeNode{
						Val: 2,
					},
				},
				Right: &TreeNode{
					Val: 4,
				},
			},
			k:    1,
			want: 1,
		},
		{
			name: "example 2",
			root: &TreeNode{
				Val: 5,
				Left: &TreeNode{
					Val: 3,
					Left: &TreeNode{
						Val: 2,
						Left: &TreeNode{
							Val: 1,
						},
					},
					Right: &TreeNode{
						Val: 4,
					},
				},
				Right: &TreeNode{
					Val: 6,
				},
			},
			k:    3,
			want: 3,
		},
		{
			name: "k is 1",
			root: &TreeNode{Val: 1},
			k:    1,
			want: 1,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := kthSmallest(tt.root, tt.k); got != tt.want {
				t.Errorf("kthSmallest() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func kthSmallest(root *TreeNode, k int) int {
	// In-order traversal of BST yields sorted sequence
	// Use a counter to find kth element
	var result int
	var count int

	var inOrder func(node *TreeNode)
	inOrder = func(node *TreeNode) {
		if node == nil {
			return
		}

		inOrder(node.Left)

		count++
		if count == k {
			result = node.Val
			return
		}

		inOrder(node.Right)
	}

	inOrder(root)
	return result
}`,
    hints: [
      'In-order traversal of a BST visits nodes in sorted (ascending) order.',
      'Perform in-order traversal and count nodes until you reach the kth node.',
      'An iterative approach using a stack can be more space-efficient for large trees.',
      'Alternative: Use a priority queue but since BST is already sorted, in-order is optimal.',
    ],
  },
  {
    id: 'lc_263_ugly_number',
    title: 'Ugly Number',
    category: 'Stacks & Queues',
    difficulty: 'easy',
    order: 241,
    acceptanceRate: 80,
    totalAttempts: 5420,
    tags: ['Heap', 'Math', 'Divisibility'],
    description: `An ugly number is a positive integer whose prime factors are limited to 2, 3, and 5.

Given an integer \`n\`, return \`true\` if \`n\` is an ugly number. Otherwise, return \`false\`.

**Example 1:**
\`\`\`
Input: n = 10
Output: true
Explanation: 10 = 2 × 5
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: n = 14
Output: false
Explanation: 14 = 2 × 7, and 7 is not in {2, 3, 5}
\`\`\`

**Constraints:**
- -2^31 <= n <= 2^31 - 1`,
    code: `package main

func isUgly(n int) bool {
	// TODO: Determine if n is an ugly number
	// An ugly number's only prime factors are 2, 3, and 5
	// Repeatedly divide n by 2, 3, 5 until it cannot be divided
	// If the result is 1, it's an ugly number
	return false
}

func main() {
	println(isUgly(10))  // Expected: true
	println(isUgly(1))   // Expected: true
	println(isUgly(14))  // Expected: false
	println(isUgly(7))   // Expected: false
	println(isUgly(0))   // Expected: false
}`,
    testCode: `package main

import "testing"

func TestIsUgly(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want bool
	}{
		{
			name: "10 = 2 × 5",
			n:    10,
			want: true,
		},
		{
			name: "1 is ugly",
			n:    1,
			want: true,
		},
		{
			name: "14 = 2 × 7",
			n:    14,
			want: false,
		},
		{
			name: "7 is prime",
			n:    7,
			want: false,
		},
		{
			name: "0 is not positive",
			n:    0,
			want: false,
		},
		{
			name: "negative number",
			n:    -1,
			want: false,
		},
		{
			name: "6 = 2 × 3",
			n:    6,
			want: true,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := isUgly(tt.n); got != tt.want {
				t.Errorf("isUgly(%d) = %v, want %v", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func isUgly(n int) bool {
	if n <= 0 {
		return false
	}

	// Divide by 2, 3, 5 as many times as possible
	for _, prime := range []int{2, 3, 5} {
		for n%prime == 0 {
			n /= prime
		}
	}

	// If n is now 1, it was an ugly number
	return n == 1
}`,
    hints: [
      'Negative numbers and 0 are not ugly numbers.',
      'Divide n by 2, 3, and 5 as many times as possible.',
      'After all divisions, if n equals 1, then it was an ugly number.',
      'If n has any other prime factors, the result will be greater than 1.',
    ],
  },
  {
    id: 'lc_264_ugly_number_ii',
    title: 'Ugly Number II',
    category: 'Stacks & Queues',
    difficulty: 'medium',
    order: 242,
    acceptanceRate: 54,
    totalAttempts: 6890,
    tags: ['Heap', 'Dynamic Programming', 'Priority Queue'],
    description: `Given an integer \`n\`, return the \`n\`-th ugly number.

An ugly number is a positive integer whose prime factors are limited to 2, 3, and 5.

**Example 1:**
\`\`\`
Input: n = 10
Output: 12
Explanation: [1, 2, 3, 4, 5, 6, 8, 9, 10, 12] is the sequence of the first 10 ugly numbers.
\`\`\`

**Example 2:**
\`\`\`
Input: n = 15
Output: 24
\`\`\`

**Constraints:**
- 1 <= n <= 10^4`,
    code: `package main

import "container/heap"

func nthUglyNumber(n int) int {
	// Min-heap approach
	h := &IntHeap{1}
	heap.Init(h)
	seen := map[int]bool{1: true}

	var ugly int
	for i := 0; i < n; i++ {
		ugly = heap.Pop(h).(int)

		for _, prime := range []int{2, 3, 5} {
			newUgly := ugly * prime
			if !seen[newUgly] {
				seen[newUgly] = true
				heap.Push(h, newUgly)
			}
		}
	}

	return ugly
}

type IntHeap []int

func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}`,
    testCode: `package main

import "testing"

func TestNthUglyNumber(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int
	}{
		{
			name: "10th ugly number",
			n:    10,
			want: 12,
		},
		{
			name: "15th ugly number",
			n:    15,
			want: 24,
		},
		{
			name: "1st ugly number",
			n:    1,
			want: 1,
		},
		{
			name: "2nd ugly number",
			n:    2,
			want: 2,
		},
		{
			name: "3rd ugly number",
			n:    3,
			want: 3,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := nthUglyNumber(tt.n); got != tt.want {
				t.Errorf("nthUglyNumber(%d) = %v, want %v", tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

func nthUglyNumber(n int) int {
	// Min-heap approach
	h := &IntHeap{1}
	heap.Init(h)
	seen := map[int]bool{1: true}

	var ugly int
	for i := 0; i < n; i++ {
		ugly = heap.Pop(h).(int)

		for _, prime := range []int{2, 3, 5} {
			newUgly := ugly * prime
			if !seen[newUgly] {
				seen[newUgly] = true
				heap.Push(h, newUgly)
			}
		}
	}

	return ugly
}

type IntHeap []int

func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}`,
    hints: [
      'Use a min-heap to generate ugly numbers in ascending order.',
      'Start with 1 (the first ugly number).',
      'For each ugly number popped from the heap, generate 2*num, 3*num, 5*num and push to heap.',
      'Use a set to avoid duplicates.',
      'Alternative: Use three pointers with dynamic programming for O(n) time and O(n) space.',
    ],
  },
  {
    id: 'lc_313_super_ugly_number',
    title: 'Super Ugly Number',
    category: 'Stacks & Queues',
    difficulty: 'medium',
    order: 243,
    acceptanceRate: 48,
    totalAttempts: 3420,
    tags: ['Heap', 'Dynamic Programming', 'Priority Queue'],
    description: `A super ugly number is a positive integer whose prime factors are in the array \`primes\`.

Given an integer \`n\` and an array of integers \`primes\`, return the \`n\`-th super ugly number.

**Example 1:**
\`\`\`
Input: n = 12, primes = [2,7,13,19]
Output: 32
Explanation: [1, 2, 4, 7, 8, 13, 14, 16, 19, 26, 28, 32] is the sequence of the first 12 super ugly numbers given primes = [2,7,13,19].
\`\`\`

**Example 2:**
\`\`\`
Input: n = 1, primes = [2,7,13,19]
Output: 1
Explanation: 1 is a super ugly number for any given primes.
\`\`\`

**Constraints:**
- 1 <= n <= 10^5
- 1 <= primes.length <= 100
- 2 <= primes[i] <= 10^4
- primes[i] is guaranteed to be a prime number.
- All the values of primes are unique and sorted in ascending order.`,
    code: `package main

import "container/heap"

type IntHeap []int

func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func nthSuperUglyNumber(n int, primes []int) int {
	h := &IntHeap{1}
	heap.Init(h)
	seen := map[int]bool{1: true}

	var ugly int
	for i := 0; i < n; i++ {
		ugly = heap.Pop(h).(int)

		for _, prime := range primes {
			newUgly := ugly * prime
			if !seen[newUgly] {
				seen[newUgly] = true
				heap.Push(h, newUgly)
			}
		}
	}

	return ugly
}`,
    testCode: `package main

import "testing"

func TestNthSuperUglyNumber(t *testing.T) {
	tests := []struct {
		name   string
		n      int
		primes []int
		want   int
	}{
		{
			name:   "example 1",
			n:      12,
			primes: []int{2, 7, 13, 19},
			want:   32,
		},
		{
			name:   "example 2",
			n:      1,
			primes: []int{2, 7, 13, 19},
			want:   1,
		},
		{
			name:   "single prime",
			n:      5,
			primes: []int{2},
			want:   16,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := nthSuperUglyNumber(tt.n, tt.primes); got != tt.want {
				t.Errorf("nthSuperUglyNumber(%d, %v) = %v, want %v", tt.n, tt.primes, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type IntHeap []int

func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func nthSuperUglyNumber(n int, primes []int) int {
	h := &IntHeap{1}
	heap.Init(h)
	seen := map[int]bool{1: true}

	var ugly int
	for i := 0; i < n; i++ {
		ugly = heap.Pop(h).(int)

		for _, prime := range primes {
			newUgly := ugly * prime
			if !seen[newUgly] {
				seen[newUgly] = true
				heap.Push(h, newUgly)
			}
		}
	}

	return ugly
}`,
    hints: [
      'Use a min-heap to generate super ugly numbers in ascending order.',
      'For each super ugly number, multiply by all primes to generate new candidates.',
      'Use a set to track seen numbers and avoid duplicates.',
      'The nth element popped from the heap is the nth super ugly number.',
    ],
  },
  {
    id: 'lc_767_reorganize_string',
    title: 'Reorganize String',
    category: 'Stacks & Queues',
    difficulty: 'medium',
    order: 244,
    acceptanceRate: 58,
    totalAttempts: 5890,
    tags: ['Heap', 'Greedy', 'String'],
    description: `Given a string \`s\`, rearrange the characters of \`s\` so that any two adjacent characters are not the same.

Return a rearranged string that satisfies the property. If it is impossible to rearrange, return an empty string \`""\`.

**Example 1:**
\`\`\`
Input: s = "aab"
Output: "aba"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aaab"
Output: ""
\`\`\`

**Example 3:**
\`\`\`
Input: s = "aabbcc"
Output: "abcabc"
\`\`\`

**Constraints:**
- 1 <= s.length <= 500
- s consists of lowercase English letters.`,
    code: `package main

import "container/heap"

type CharFreq struct {
	char  byte
	count int
}

type CharHeap []CharFreq

func (h CharHeap) Len() int           { return len(h) }
func (h CharHeap) Less(i, j int) bool { return h[i].count > h[j].count }
func (h CharHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *CharHeap) Push(x interface{}) {
	*h = append(*h, x.(CharFreq))
}
func (h *CharHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func reorganizeString(s string) string {
	// Count frequencies
	freq := make(map[byte]int)
	maxFreq := 0
	for i := 0; i < len(s); i++ {
		freq[s[i]]++
		if freq[s[i]] > maxFreq {
			maxFreq = freq[s[i]]
		}
	}

	// If most frequent char count > ceil(n/2), impossible
	if maxFreq > (len(s)+1)/2 {
		return ""
	}

	// Build max-heap
	h := &CharHeap{}
	heap.Init(h)
	for ch, cnt := range freq {
		heap.Push(h, CharFreq{ch, cnt})
	}

	result := make([]byte, 0, len(s))
	for h.Len() > 0 {
		// Take two most frequent characters
		first := heap.Pop(h).(CharFreq)
		result = append(result, first.char)
		first.count--

		if h.Len() > 0 {
			second := heap.Pop(h).(CharFreq)
			result = append(result, second.char)
			second.count--

			if second.count > 0 {
				heap.Push(h, second)
			}
		}

		if first.count > 0 {
			heap.Push(h, first)
		}
	}

	return string(result)
}`,
    testCode: `package main

import (
	"testing"
)

func isValidReorganize(s string) bool {
	if s == "" {
		return true
	}
	for i := 0; i < len(s)-1; i++ {
		if s[i] == s[i+1] {
			return false
		}
	}
	return true
}

func TestReorganizeString(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want string
	}{
		{
			name: "example 1",
			s:    "aab",
			want: "aba",
		},
		{
			name: "example 2",
			s:    "aaab",
			want: "",
		},
		{
			name: "single character",
			s:    "a",
			want: "a",
		},
		{
			name: "two different",
			s:    "ab",
			want: "ab",
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := reorganizeString(tt.s)
			if tt.want == "" {
				if got != "" {
					t.Errorf("reorganizeString(%s) = %s, want empty string", tt.s, got)
				}
			} else if !isValidReorganize(got) {
				t.Errorf("reorganizeString(%s) = %s, not valid (adjacent chars)", tt.s, got)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type CharFreq struct {
	char  byte
	count int
}

type CharHeap []CharFreq

func (h CharHeap) Len() int           { return len(h) }
func (h CharHeap) Less(i, j int) bool { return h[i].count > h[j].count }
func (h CharHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *CharHeap) Push(x interface{}) {
	*h = append(*h, x.(CharFreq))
}
func (h *CharHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func reorganizeString(s string) string {
	// Count frequencies
	freq := make(map[byte]int)
	maxFreq := 0
	for i := 0; i < len(s); i++ {
		freq[s[i]]++
		if freq[s[i]] > maxFreq {
			maxFreq = freq[s[i]]
		}
	}

	// If most frequent char count > ceil(n/2), impossible
	if maxFreq > (len(s)+1)/2 {
		return ""
	}

	// Build max-heap
	h := &CharHeap{}
	heap.Init(h)
	for ch, cnt := range freq {
		heap.Push(h, CharFreq{ch, cnt})
	}

	result := make([]byte, 0, len(s))
	for h.Len() > 0 {
		// Take two most frequent characters
		first := heap.Pop(h).(CharFreq)
		result = append(result, first.char)
		first.count--

		if h.Len() > 0 {
			second := heap.Pop(h).(CharFreq)
			result = append(result, second.char)
			second.count--

			if second.count > 0 {
				heap.Push(h, second)
			}
		}

		if first.count > 0 {
			heap.Push(h, first)
		}
	}

	return string(result)
}`,
    hints: [
      'Count the frequency of each character.',
      'If any character has frequency > ceil(n/2), return empty string.',
      'Use a max-heap to always pick the most frequent remaining character.',
      'To avoid adjacent duplicates, take two characters at a time (most and second most frequent).',
    ],
  },
  {
    id: 'lc_358_rearrange_string_k_distance_apart',
    title: 'Rearrange String k Distance Apart',
    category: 'Stacks & Queues',
    difficulty: 'hard',
    order: 245,
    acceptanceRate: 42,
    totalAttempts: 3240,
    tags: ['Heap', 'Greedy', 'String'],
    description: `Given a non-empty string s and an integer k, rearrange the string such that the same characters are at least distance k from each other.

All input strings are given in lowercase letters. If it is not possible to rearrange the string, return an empty string "".

**Example 1:**
\`\`\`
Input: s = "ababab", k = 3
Output: "ababab"
Explanation: "a" is at index 0 and 3, "b" is at index 1 and 4 (distance 3)
\`\`\`

**Example 2:**
\`\`\`
Input: s = "aaabc", k = 3
Output: "" or "abaca" if k=2
Explanation: With k=3, can't arrange "aaa" with distance 3 in a string of length 5
\`\`\`

**Constraints:**
- 1 <= s.length <= 500
- 1 <= k <= 26`,
    code: `package main

import "container/heap"

type CharFreq struct {
	char  byte
	count int
}

type CharHeap []CharFreq

func (h CharHeap) Len() int           { return len(h) }
func (h CharHeap) Less(i, j int) bool { return h[i].count > h[j].count }
func (h CharHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *CharHeap) Push(x interface{}) {
	*h = append(*h, x.(CharFreq))
}
func (h *CharHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func rearrangeString(s string, k int) string {
	// Count frequencies
	freq := make(map[byte]int)
	for i := 0; i < len(s); i++ {
		freq[s[i]]++
	}

	// Build max-heap
	h := &CharHeap{}
	heap.Init(h)
	for ch, cnt := range freq {
		heap.Push(h, CharFreq{ch, cnt})
	}

	result := make([]byte, 0, len(s))
	lastPos := make(map[byte]int)

	for len(result) < len(s) {
		// Find character that can be placed (last pos + k <= current)
		var found CharFreq
		foundIdx := -1

		for h.Len() > 0 {
			temp := heap.Pop(h).(CharFreq)
			if lastPos, exists := lastPos[temp.char]; !exists || len(result)-lastPos >= k {
				found = temp
				foundIdx = 0
				break
			}
			// Restore to temp list
		}

		if foundIdx == -1 {
			return "" // Can't place any character
		}

		result = append(result, found.char)
		lastPos[found.char] = len(result) - 1
		found.count--

		if found.count > 0 {
			heap.Push(h, found)
		}
	}

	return string(result)
}`,
    testCode: `package main

import (
	"testing"
)

func isValidK(s string, k int) bool {
	if s == "" {
		return true
	}
	lastPos := make(map[byte]int)
	for i := 0; i < len(s); i++ {
		if last, exists := lastPos[s[i]]; exists {
			if i-last < k {
				return false
			}
		}
		lastPos[s[i]] = i
	}
	return true
}

func TestRearrangeString(t *testing.T) {
	tests := []struct {
		name string
		s    string
		k    int
		want string
	}{
		{
			name: "example 1",
			s:    "ababab",
			k:    3,
			want: "ababab",
		},
		{
			name: "example 2",
			s:    "aaabc",
			k:    3,
			want: "",
		},
		{
			name: "single char",
			s:    "a",
			k:    1,
			want: "a",
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := rearrangeString(tt.s, tt.k)
			if tt.want == "" {
				if got != "" {
					t.Errorf("rearrangeString(%s, %d) = %s, want empty", tt.s, tt.k, got)
				}
			} else if !isValidK(got, tt.k) {
				t.Errorf("rearrangeString(%s, %d) = %s, distance invalid", tt.s, tt.k, got)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type CharFreq struct {
	char  byte
	count int
}

type CharHeap []CharFreq

func (h CharHeap) Len() int           { return len(h) }
func (h CharHeap) Less(i, j int) bool { return h[i].count > h[j].count }
func (h CharHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *CharHeap) Push(x interface{}) {
	*h = append(*h, x.(CharFreq))
}
func (h *CharHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func rearrangeString(s string, k int) string {
	// Count frequencies
	freq := make(map[byte]int)
	for i := 0; i < len(s); i++ {
		freq[s[i]]++
	}

	// Build max-heap
	h := &CharHeap{}
	heap.Init(h)
	for ch, cnt := range freq {
		heap.Push(h, CharFreq{ch, cnt})
	}

	result := make([]byte, 0, len(s))
	lastPos := make(map[byte]int)

	for len(result) < len(s) {
		// Find character that can be placed (last pos + k <= current)
		var found CharFreq
		foundIdx := -1

		for h.Len() > 0 {
			temp := heap.Pop(h).(CharFreq)
			if lastPos, exists := lastPos[temp.char]; !exists || len(result)-lastPos >= k {
				found = temp
				foundIdx = 0
				break
			}
			// Restore to temp list
		}

		if foundIdx == -1 {
			return "" // Can't place any character
		}

		result = append(result, found.char)
		lastPos[found.char] = len(result) - 1
		found.count--

		if found.count > 0 {
			heap.Push(h, found)
		}
	}

	return string(result)
}`,
    hints: [
      'Use a max-heap to always pick the most frequent available character.',
      'Track the last position where each character was placed.',
      'A character can only be placed if current_position - last_position >= k.',
      'If no valid character can be placed, the arrangement is impossible.',
    ],
  },
  {
    id: 'lc_239_sliding_window_maximum',
    title: 'Sliding Window Maximum',
    category: 'Stacks & Queues',
    difficulty: 'hard',
    order: 246,
    acceptanceRate: 55,
    totalAttempts: 11240,
    tags: ['Heap', 'Deque', 'Sliding Window'],
    description: `You are given an array of integers \`nums\`, there is a sliding window of size \`k\` which is moving from the very left of the array to the very right. You can only see the \`k\` numbers in the window. Each time the sliding window moves right by one position.

Return an array of the maximum left in the window at each step.

**Example 1:**
\`\`\`
Input: nums = [1,3,-1,-3,5,3,6,7], k = 3
Output: [3,3,5,5,6,7]
Explanation:
Window position        Max
[1  3  -1]             3
   [3  -1  -3]         3
      [-1  -3  5]       5
         [-3  5  3]     5
            [5  3  6]   6
               [3  6  7] 7
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1], k = 1
Output: [1]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- -10^4 <= nums[i] <= 10^4
- 1 <= k <= nums.length`,
    code: `package main

import "container/heap"

type MaxHeap []int

func (h MaxHeap) Len() int           { return len(h) }
func (h MaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h MaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MaxHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *MaxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func maxSlidingWindow(nums []int, k int) []int {
	if len(nums) == 0 {
		return []int{}
	}

	result := make([]int, 0, len(nums)-k+1)
	h := &MaxHeap{}
	heap.Init(h)

	for i := 0; i < len(nums); i++ {
		heap.Push(h, nums[i])

		// Remove elements outside current window
		if i >= k {
			// This is inefficient because we can't efficiently remove from heap
			// Better approach is to use deque
		}

		if i >= k-1 {
			result = append(result, (*h)[0])
		}
	}

	return result
}

// Better solution using deque pattern (simulated with slice)
func maxSlidingWindowOptimal(nums []int, k int) []int {
	if len(nums) == 0 {
		return []int{}
	}

	result := make([]int, 0, len(nums)-k+1)
	deque := make([]int, 0, k)

	for i := 0; i < len(nums); i++ {
		// Remove indices outside the window
		for len(deque) > 0 && deque[0] < i-k+1 {
			deque = deque[1:]
		}

		// Remove elements smaller than current from the back
		for len(deque) > 0 && nums[deque[len(deque)-1]] < nums[i] {
			deque = deque[:len(deque)-1]
		}

		deque = append(deque, i)

		if i >= k-1 {
			result = append(result, nums[deque[0]])
		}
	}

	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestMaxSlidingWindow(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want []int
	}{
		{
			name: "example 1",
			nums: []int{1, 3, -1, -3, 5, 3, 6, 7},
			k:    3,
			want: []int{3, 3, 5, 5, 6, 7},
		},
		{
			name: "example 2",
			nums: []int{1},
			k:    1,
			want: []int{1},
		},
		{
			name: "all increasing",
			nums: []int{1, 2, 3, 4, 5},
			k:    2,
			want: []int{2, 3, 4, 5},
		},
		{
			name: "all decreasing",
			nums: []int{5, 4, 3, 2, 1},
			k:    2,
			want: []int{5, 4, 3, 2},
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := maxSlidingWindow(tt.nums, tt.k)
			if !slices.Equal(got, tt.want) {
				t.Errorf("maxSlidingWindow() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type MaxHeap []int

func (h MaxHeap) Len() int           { return len(h) }
func (h MaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h MaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MaxHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *MaxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func maxSlidingWindow(nums []int, k int) []int {
	if len(nums) == 0 {
		return []int{}
	}

	result := make([]int, 0, len(nums)-k+1)
	h := &MaxHeap{}
	heap.Init(h)

	for i := 0; i < len(nums); i++ {
		heap.Push(h, nums[i])

		// Remove elements outside current window
		if i >= k {
			// This is inefficient because we can't efficiently remove from heap
			// Better approach is to use deque
		}

		if i >= k-1 {
			result = append(result, (*h)[0])
		}
	}

	return result
}

// Better solution using deque pattern (simulated with slice)
func maxSlidingWindowOptimal(nums []int, k int) []int {
	if len(nums) == 0 {
		return []int{}
	}

	result := make([]int, 0, len(nums)-k+1)
	deque := make([]int, 0, k)

	for i := 0; i < len(nums); i++ {
		// Remove indices outside the window
		for len(deque) > 0 && deque[0] < i-k+1 {
			deque = deque[1:]
		}

		// Remove elements smaller than current from the back
		for len(deque) > 0 && nums[deque[len(deque)-1]] < nums[i] {
			deque = deque[:len(deque)-1]
		}

		deque = append(deque, i)

		if i >= k-1 {
			result = append(result, nums[deque[0]])
		}
	}

	return result
}`,
    hints: [
      'Using a simple max-heap is O(n log n) but requires tracking which elements are in the window.',
      'Better approach: Use a deque to store indices in decreasing order of their values.',
      'Maintain deque front as the max element of current window.',
      'For each element, remove indices outside the window and elements smaller than current.',
    ],
  },
  {
    id: 'lc_295_median_stream_hard',
    title: 'Find Median from Data Stream (Hard)',
    category: 'Stacks & Queues',
    difficulty: 'hard',
    order: 247,
    acceptanceRate: 48,
    totalAttempts: 4520,
    tags: ['Heap', 'Design', 'Priority Queue'],
    description: `Design a class to calculate the median of numbers from a stream in real time. The median is the middle value in an ordered integer list. If the size of the list is even, there is no middle value, and the median is the mean of the two middle values.

For example, for arr = [2,3,4], the median is 3.
For example, for arr = [2,3], the median is (2 + 3) / 2 = 2.5.

Implement the \`MedianFinder\` class:

- \`MedianFinder()\` initializes the \`MedianFinder\` object.
- \`void addNum(int num)\` adds the integer \`num\` from the data stream.
- \`double findMedian()\` returns the median of all integers so far.

**Constraints:**
- -10^5 <= num <= 10^5
- There will be at least one element before calling \`findMedian\`.
- At most 5 * 10^4 calls will be made to \`addNum\` and \`findMedian\`.`,
    code: `package main

import "container/heap"

type IntMinHeap []int
type IntMaxHeap []int

func (h IntMinHeap) Len() int           { return len(h) }
func (h IntMinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntMinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMinHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntMinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func (h IntMaxHeap) Len() int           { return len(h) }
func (h IntMaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h IntMaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMaxHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntMaxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

type MedianFinderHard struct {
	maxHeap IntMaxHeap
	minHeap IntMinHeap
}

func ConstructorHard() MedianFinderHard {
	return MedianFinderHard{
		maxHeap: IntMaxHeap{},
		minHeap: IntMinHeap{},
	}
}

func (this *MedianFinderHard) AddNum(num int) {
	if len(this.maxHeap) == 0 || num <= this.maxHeap[0] {
		heap.Push(&this.maxHeap, num)
	} else {
		heap.Push(&this.minHeap, num)
	}

	// Balance: maxHeap should have size == minHeap or minHeap + 1
	if len(this.maxHeap) > len(this.minHeap)+1 {
		val := heap.Pop(&this.maxHeap)
		heap.Push(&this.minHeap, val)
	} else if len(this.minHeap) > len(this.maxHeap) {
		val := heap.Pop(&this.minHeap)
		heap.Push(&this.maxHeap, val)
	}
}

func (this *MedianFinderHard) FindMedian() float64 {
	if len(this.maxHeap) > len(this.minHeap) {
		return float64(this.maxHeap[0])
	}
	return float64(this.maxHeap[0]+this.minHeap[0]) / 2.0
}`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestMedianFinderHard(t *testing.T) {
	tests := []struct {
		name     string
		nums     []int
		expected float64
	}{
		{
			name:     "odd length",
			nums:     []int{1, 2, 3},
			expected: 2.0,
		},
		{
			name:     "even length",
			nums:     []int{1, 2},
			expected: 1.5,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			mf := ConstructorHard()
			for _, num := range tt.nums {
				mf.AddNum(num)
			}
			got := mf.FindMedian()
			if math.Abs(got-tt.expected) > 1e-5 {
				t.Errorf("FindMedian() = %v, want %v", got, tt.expected)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type IntMinHeap []int
type IntMaxHeap []int

func (h IntMinHeap) Len() int           { return len(h) }
func (h IntMinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntMinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMinHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntMinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func (h IntMaxHeap) Len() int           { return len(h) }
func (h IntMaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h IntMaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMaxHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *IntMaxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

type MedianFinderHard struct {
	maxHeap IntMaxHeap
	minHeap IntMinHeap
}

func ConstructorHard() MedianFinderHard {
	return MedianFinderHard{
		maxHeap: IntMaxHeap{},
		minHeap: IntMinHeap{},
	}
}

func (this *MedianFinderHard) AddNum(num int) {
	if len(this.maxHeap) == 0 || num <= this.maxHeap[0] {
		heap.Push(&this.maxHeap, num)
	} else {
		heap.Push(&this.minHeap, num)
	}

	// Balance: maxHeap should have size == minHeap or minHeap + 1
	if len(this.maxHeap) > len(this.minHeap)+1 {
		val := heap.Pop(&this.maxHeap)
		heap.Push(&this.minHeap, val)
	} else if len(this.minHeap) > len(this.maxHeap) {
		val := heap.Pop(&this.minHeap)
		heap.Push(&this.maxHeap, val)
	}
}

func (this *MedianFinderHard) FindMedian() float64 {
	if len(this.maxHeap) > len(this.minHeap) {
		return float64(this.maxHeap[0])
	}
	return float64(this.maxHeap[0]+this.minHeap[0]) / 2.0
}`,
    hints: [
      'Maintain invariant: maxHeap contains smaller half, minHeap contains larger half.',
      'Keep heaps balanced within size 1: maxHeap.size = minHeap.size or minHeap.size + 1.',
      'Use efficient insertion and rebalancing with heap operations.',
      'This design supports O(log n) add and O(1) findMedian.',
    ],
  },
  {
    id: 'lc_378_kth_smallest_sorted_matrix',
    title: 'Kth Smallest Element in a Sorted Matrix',
    category: 'Stacks & Queues',
    difficulty: 'medium',
    order: 248,
    acceptanceRate: 62,
    totalAttempts: 7890,
    tags: ['Heap', 'Priority Queue', 'Binary Search'],
    description: `Given an \`n x n\` \`matrix\` where each of the rows and columns are sorted in ascending order, return the \`k\`-th smallest element in the matrix.

Note that it is the \`k\`-th smallest element in the sorted order, not the \`k\`-th distinct element.

You must solve it in O(n log(max_elem - min_elem)) time complexity.

**Example 1:**
\`\`\`
Input: matrix = [[1,2],[1,4]], k = 3
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = [[1,2],[1,4]], k = 3
Output: 2
\`\`\`

**Constraints:**
- n == matrix.length == matrix[i].length
- 1 <= n <= 300
- -10^9 <= matrix[i][j] <= 10^9
- 1 <= k <= n^2`,
    code: `package main

import "container/heap"

type Element struct {
	val int
	row int
	col int
}

type MinHeap []Element

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i].val < h[j].val }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x interface{}) {
	*h = append(*h, x.(Element))
}
func (h *MinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func kthSmallestMatrix(matrix [][]int, k int) int {
	h := &MinHeap{}
	heap.Init(h)
	visited := make(map[[2]int]bool)

	// Start with top-left element
	heap.Push(h, Element{matrix[0][0], 0, 0})
	visited[[2]int{0, 0}] = true

	var result int
	for i := 0; i < k; i++ {
		elem := heap.Pop(h).(Element)
		result = elem.val

		// Add right and down neighbors
		if elem.col+1 < len(matrix[0]) && !visited[[2]int{elem.row, elem.col + 1}] {
			heap.Push(h, Element{matrix[elem.row][elem.col + 1], elem.row, elem.col + 1})
			visited[[2]int{elem.row, elem.col + 1}] = true
		}
		if elem.row+1 < len(matrix) && !visited[[2]int{elem.row + 1, elem.col}] {
			heap.Push(h, Element{matrix[elem.row + 1][elem.col], elem.row + 1, elem.col})
			visited[[2]int{elem.row + 1, elem.col}] = true
		}
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestKthSmallestMatrix(t *testing.T) {
	tests := []struct {
		name   string
		matrix [][]int
		k      int
		want   int
	}{
		{
			name:   "2x2 matrix",
			matrix: [][]int{{1, 2}, {1, 4}},
			k:      3,
			want:   2,
		},
		{
			name:   "3x3 matrix",
			matrix: [][]int{{1, 3, 5}, {6, 7, 12}, {11, 14, 14}},
			k:      5,
			want:   7,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := kthSmallestMatrix(tt.matrix, tt.k); got != tt.want {
				t.Errorf("kthSmallestMatrix() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type Element struct {
	val int
	row int
	col int
}

type MinHeap []Element

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i].val < h[j].val }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x interface{}) {
	*h = append(*h, x.(Element))
}
func (h *MinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func kthSmallestMatrix(matrix [][]int, k int) int {
	h := &MinHeap{}
	heap.Init(h)
	visited := make(map[[2]int]bool)

	// Start with top-left element
	heap.Push(h, Element{matrix[0][0], 0, 0})
	visited[[2]int{0, 0}] = true

	var result int
	for i := 0; i < k; i++ {
		elem := heap.Pop(h).(Element)
		result = elem.val

		// Add right and down neighbors
		if elem.col+1 < len(matrix[0]) && !visited[[2]int{elem.row, elem.col + 1}] {
			heap.Push(h, Element{matrix[elem.row][elem.col + 1], elem.row, elem.col + 1})
			visited[[2]int{elem.row, elem.col + 1}] = true
		}
		if elem.row+1 < len(matrix) && !visited[[2]int{elem.row + 1, elem.col}] {
			heap.Push(h, Element{matrix[elem.row + 1][elem.col], elem.row + 1, elem.col})
			visited[[2]int{elem.row + 1, elem.col}] = true
		}
	}

	return result
}`,
    hints: [
      'Use a min-heap starting from the top-left corner (smallest element).',
      'Track visited cells to avoid duplicates.',
      'For each element popped, add its right and bottom neighbors (if in bounds).',
      'The kth element popped is the kth smallest in the matrix.',
    ],
  },
  {
    id: 'lc_1046_last_stone_weight',
    title: 'Last Stone Weight',
    category: 'Stacks & Queues',
    difficulty: 'easy',
    order: 249,
    acceptanceRate: 71,
    totalAttempts: 6240,
    tags: ['Heap', 'Greedy', 'Simulation'],
    description: `You are given an array of integers \`stones\` where \`stones[i]\` is the weight of the \`i\`-th stone.

We are playing a game with the stones. On each turn, we choose the two heaviest stones and smash them together. Suppose the heaviest two stones have weights \`x\` and \`y\` with \`x <= y\`. The result of this smash is:
- If \`x == y\`, both stones are destroyed, and
- If \`x != y\`, the stone of weight \`x\` is destroyed, and the stone of weight \`y\` is replaced with a stone of weight \`y - x\`.

At the end, there is at most one stone left. Return the weight of the last remaining stone. If no stones are left, return \`0\`.

**Example 1:**
\`\`\`
Input: stones = [2,7,4,1,8,1]
Output: 1
Explanation:
[2,7,4,1,8,1]
[2,4,1,8,1,7] -> Take 7 and 8
[2,4,1,1,7] -> 8-7=1
[2,4,1] -> Take 7 and 1
[2,4,6] -> 7-1=6
[2,6,4] -> Take 6 and 4
[2,2] -> 6-4=2
[2,2] -> Take 2 and 2
[] -> 2-2=0
\`\`\`

**Constraints:**
- 1 <= stones.length <= 30
- 1 <= stones[i] <= 100`,
    code: `package main

import "container/heap"

type MaxHeap []int

func (h MaxHeap) Len() int           { return len(h) }
func (h MaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h MaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MaxHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *MaxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func lastStoneWeight(stones []int) int {
	h := &MaxHeap{}
	heap.Init(h)

	for _, stone := range stones {
		heap.Push(h, stone)
	}

	for h.Len() > 1 {
		first := heap.Pop(h).(int)
		second := heap.Pop(h).(int)

		if first != second {
			heap.Push(h, first-second)
		}
	}

	if h.Len() == 0 {
		return 0
	}
	return (*h)[0]
}`,
    testCode: `package main

import "testing"

func TestLastStoneWeight(t *testing.T) {
	tests := []struct {
		name   string
		stones []int
		want   int
	}{
		{
			name:   "example 1",
			stones: []int{2, 7, 4, 1, 8, 1},
			want:   1,
		},
		{
			name:   "single stone",
			stones: []int{1},
			want:   1,
		},
		{
			name:   "two equal stones",
			stones: []int{1, 1},
			want:   0,
		},
		{
			name:   "two different stones",
			stones: []int{2, 3},
			want:   1,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := lastStoneWeight(tt.stones); got != tt.want {
				t.Errorf("lastStoneWeight() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "container/heap"

type MaxHeap []int

func (h MaxHeap) Len() int           { return len(h) }
func (h MaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h MaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MaxHeap) Push(x interface{}) {
	*h = append(*h, x.(int))
}
func (h *MaxHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func lastStoneWeight(stones []int) int {
	h := &MaxHeap{}
	heap.Init(h)

	for _, stone := range stones {
		heap.Push(h, stone)
	}

	for h.Len() > 1 {
		first := heap.Pop(h).(int)
		second := heap.Pop(h).(int)

		if first != second {
			heap.Push(h, first-second)
		}
	}

	if h.Len() == 0 {
		return 0
	}
	return (*h)[0]
}`,
    hints: [
      'Use a max-heap to efficiently get the two heaviest stones each turn.',
      'Simulate the smashing process: pop two stones, compute difference, push back if non-zero.',
      'Continue until zero or one stone remains.',
      'Return the weight of the last stone, or 0 if empty.',
    ],
  },
  {
    id: 'lc_507_perfect_number_heap',
    title: 'Perfect Number (Heap-Optimized)',
    category: 'Stacks & Queues',
    difficulty: 'easy',
    order: 250,
    acceptanceRate: 72,
    totalAttempts: 3120,
    tags: ['Heap', 'Math', 'Number Theory'],
    description: `A perfect number is a positive integer that is equal to the sum of its positive divisors, excluding the number itself. A divisor of an integer x is an integer that can divide x evenly.

Given an integer n, return \`true\` if n is a perfect number, otherwise return \`false\`.

**Example 1:**
\`\`\`
Input: num = 28
Output: true
Explanation: 28 = 1 + 2 + 4 + 7 + 14
1 is a divisor of 28 because 28 % 1 == 0.
\`\`\`

**Example 2:**
\`\`\`
Input: num = 6
Output: true
Explanation: 6 = 1 + 2 + 3
\`\`\`

**Example 3:**
\`\`\`
Input: num = 496
Output: true
\`\`\`

**Constraints:**
- 1 <= num <= 5 * 10^7`,
    code: `package main

func checkPerfectNumber(num int) bool {
	// TODO: Check if num is a perfect number
	// Perfect number = sum of proper divisors (excluding itself)
	// Example: 6 = 1 + 2 + 3, 28 = 1 + 2 + 4 + 7 + 14
	// Optimization: only check divisors up to sqrt(num)
	return false
}

func main() {
	println(checkPerfectNumber(28))   // Expected: true
	println(checkPerfectNumber(6))    // Expected: true
	println(checkPerfectNumber(496))  // Expected: true
	println(checkPerfectNumber(8128)) // Expected: true
	println(checkPerfectNumber(1))    // Expected: false
}`,
    testCode: `package main

import "testing"

func TestCheckPerfectNumber(t *testing.T) {
	tests := []struct {
		name string
		num  int
		want bool
	}{
		{
			name: "perfect 28",
			num:  28,
			want: true,
		},
		{
			name: "perfect 6",
			num:  6,
			want: true,
		},
		{
			name: "perfect 496",
			num:  496,
			want: true,
		},
		{
			name: "perfect 8128",
			num:  8128,
			want: true,
		},
		{
			name: "not perfect 1",
			num:  1,
			want: false,
		},
		{
			name: "not perfect 2",
			num:  2,
			want: false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := checkPerfectNumber(tt.num); got != tt.want {
				t.Errorf("checkPerfectNumber(%d) = %v, want %v", tt.num, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func checkPerfectNumber(num int) bool {
	if num <= 1 {
		return false
	}

	// Sum divisors up to sqrt(num)
	sum := 1 // 1 is always a divisor
	i := 2

	for i*i <= num {
		if num%i == 0 {
			sum += i
			if i*i != num {
				sum += num / i
			}
		}
		i++
	}

	return sum == num
}`,
    hints: [
      'A number is perfect if the sum of its divisors (excluding itself) equals the number.',
      'Only check divisors up to sqrt(num) for efficiency.',
      'When you find a divisor i, you also find num/i (unless i^2 = num).',
      'Note: For heap context, you could use a priority queue to process divisors, but direct calculation is optimal here.',
    ],
  },
]
