import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_347_top_k_frequent',
  title: 'Top K Frequent Elements',
  category: 'Patterns',
  subcategory: 'Hash Map',
  difficulty: 'intermediate',
  order: 12,
  description: `Given an array and k, find k most frequent elements.

**Example:**
\`\`\`
nums = [1,1,1,2,2,3], k = 2
Output: [1,2]
\`\`\``,
  code: `package main

func TopKFrequent(nums []int, k int) []int {
	// TODO: count frequencies, use heap or bucket sort
	return []int{}
}
`,
  testCode: `package main

import "testing"

func TestTopKFrequent(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		k    int
		want int
	}{
		{"basic", []int{1, 1, 1, 2, 2, 3}, 2, 2},
		{"single", []int{1}, 1, 1},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := TopKFrequent(tt.nums, tt.k)
			if len(got) != tt.want {
				t.Errorf("got %d elements, want %d", len(got), tt.want)
			}
		})
	}
}
`,
  solution: `package main

import "sort"

func TopKFrequent(nums []int, k int) []int {
	freq := make(map[int]int)
	for _, num := range nums {
		freq[num]++
	}

	type pair struct {
		num int
		cnt int
	}
	pairs := make([]pair, 0, len(freq))
	for num, cnt := range freq {
		pairs = append(pairs, pair{num, cnt})
	}

	sort.Slice(pairs, func(i, j int) bool {
		return pairs[i].cnt > pairs[j].cnt
	})

	result := make([]int, k)
	for i := 0; i < k; i++ {
		result[i] = pairs[i].num
	}
	return result
}
`,
  hints: [
    'Count frequency of each element.',
    'Sort by frequency in descending order.',
    'Return top k elements.',
  ],
}

export default exercise
