import { Problem } from '../types'

/**
 * Fenwick Tree / Binary Indexed Tree Problems 626-640
 * Advanced data structure problems covering range queries, updates, and optimization techniques.
 * Fenwick Trees excel at cumulative frequency problems with O(log n) queries and updates.
 */
export const PROBLEMS_FENWICK_TREE_626_640: Problem[] = [
  {
    id: 'lc_626_range_sum_query_mutable',
    title: 'Range Sum Query - Mutable',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 626,
    acceptanceRate: 42,
    totalAttempts: 8920,
    tags: ['Fenwick Tree', 'Segment Tree', 'Range Query'],
    description: `Given an integer array \`nums\`, handle multiple queries of two types:

1. **Update** the value of an element in the array
2. **Sum Range Query** - Calculate the sum of elements from index i to j (inclusive)

You must implement the NumArray class with:
- Constructor taking the array
- \`update(index, val)\` - Update nums[index] to val
- \`sumRange(left, right)\` - Return sum of elements in range [left, right]

**Example:**
\`\`\`
NumArray numArray = new NumArray([1, 3, 5]);
sumRange(0, 2);  // return 1 + 3 + 5 = 9
update(1, 2);    // nums = [1, 2, 5]
sumRange(0, 2);  // return 1 + 2 + 5 = 8
\`\`\`

**Constraints:**
- 1 <= nums.length <= 3 * 10^4
- -100 <= nums[i] <= 100
- 0 <= index < nums.length
- -100 <= val <= 100
- 0 <= left <= right < nums.length`,
    code: `package main

type NumArray struct {
	tree    []int
	nums    []int
	n       int
}

func Constructor(nums []int) NumArray {
	n := len(nums)
	tree := make([]int, n+1)

	for i := 0; i < n; i++ {
		updateBIT(tree, i+1, nums[i], n)
	}

	return NumArray{
		tree: tree,
		nums: nums,
		n:    n,
	}
}

func updateBIT(tree []int, index int, delta int, n int) {
	for index <= n {
		tree[index] += delta
		index += index & (-index)
	}
}

func queryBIT(tree []int, index int) int {
	sum := 0
	for index > 0 {
		sum += tree[index]
		index -= index & (-index)
	}
	return sum
}

func (this *NumArray) Update(index int, val int) {
	delta := val - this.nums[index]
	this.nums[index] = val
	updateBIT(this.tree, index+1, delta, this.n)
}

func (this *NumArray) SumRange(left int, right int) int {
	rightSum := queryBIT(this.tree, right+1)
	leftSum := 0
	if left > 0 {
		leftSum = queryBIT(this.tree, left)
	}
	return rightSum - leftSum
}`,
    solution: `package main

type NumArray struct {
	tree    []int
	nums    []int
	n       int
}

func Constructor(nums []int) NumArray {
	n := len(nums)
	tree := make([]int, n+1)

	for i := 0; i < n; i++ {
		updateBIT(tree, i+1, nums[i], n)
	}

	return NumArray{
		tree: tree,
		nums: nums,
		n:    n,
	}
}

func updateBIT(tree []int, index int, delta int, n int) {
	for index <= n {
		tree[index] += delta
		index += index & (-index)
	}
}

func queryBIT(tree []int, index int) int {
	sum := 0
	for index > 0 {
		sum += tree[index]
		index -= index & (-index)
	}
	return sum
}

func (this *NumArray) Update(index int, val int) {
	delta := val - this.nums[index]
	this.nums[index] = val
	updateBIT(this.tree, index+1, delta, this.n)
}

func (this *NumArray) SumRange(left int, right int) int {
	rightSum := queryBIT(this.tree, right+1)
	leftSum := 0
	if left > 0 {
		leftSum = queryBIT(this.tree, left)
	}
	return rightSum - leftSum
}`,
    hints: [
      'A Fenwick Tree (Binary Indexed Tree) uses 1-indexed positions where index & (-index) gives the lowest set bit.',
      'To update: add delta to the element and propagate through the tree by repeatedly adding the lowest set bit to the index.',
      'To query prefix sum up to index i: sum elements at i, then move to i - (i & -i) and repeat until index becomes 0.',
      'Range sum query is computed as prefixSum(right) - prefixSum(left - 1).',
      'Both update and sumRange operations run in O(log n) time, better than a naive O(n) sum for each query.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_627_count_inversions',
    title: 'Count Inversions',
    category: 'Segment Trees',
    difficulty: 'hard',
    order: 627,
    acceptanceRate: 28,
    totalAttempts: 5640,
    tags: ['Fenwick Tree', 'Merge Sort', 'Inversion Count'],
    description: `Given an integer array \`nums\`, count the number of inversions.

An **inversion** is a pair of indices (i, j) where:
- i < j
- nums[i] > nums[j]

**Example 1:**
\`\`\`
Input: nums = [1, 2, 3]
Output: 0
Explanation: No inversions.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2, 1]
Output: 1
Explanation: One inversion (1, 0).
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [3, 1, 2]
Output: 2
Explanation: Inversions are (1, 0) and (2, 0).
\`\`\`

**Constraints:**
- 1 <= nums.length <= 5 * 10^4
- 0 <= nums[i] <= 5 * 10^4`,
    code: `package main

import "sort"

func InversionCount(nums []int) int {
	if len(nums) <= 1 {
		return 0
	}

	// Coordinate compression: map values to ranks
	sorted := make([]int, len(nums))
	copy(sorted, nums)
	sort.Ints(sorted)

	// Remove duplicates for compression
	unique := make([]int, 0)
	for i, v := range sorted {
		if i == 0 || v != sorted[i-1] {
			unique = append(unique, v)
		}
	}

	// Create mapping from value to rank (1-indexed)
	rank := make(map[int]int)
	for i, v := range unique {
		rank[v] = i + 1
	}

	// Fenwick Tree for counting
	tree := make([]int, len(unique)+1)

	addBIT := func(idx int) {
		for idx <= len(unique) {
			tree[idx]++
			idx += idx & (-idx)
		}
	}

	queryBIT := func(idx int) int {
		sum := 0
		for idx > 0 {
			sum += tree[idx]
			idx -= idx & (-idx)
		}
		return sum
	}

	inversions := 0

	// Process from right to left
	for i := len(nums) - 1; i >= 0; i-- {
		// Count how many elements < nums[i] we've already seen
		rankVal := rank[nums[i]]
		if rankVal > 1 {
			inversions += queryBIT(rankVal - 1)
		}
		// Add current element to the tree
		addBIT(rankVal)
	}

	return inversions
}`,
    solution: `package main

import "sort"

func InversionCount(nums []int) int {
	if len(nums) <= 1 {
		return 0
	}

	// Coordinate compression: map values to ranks
	sorted := make([]int, len(nums))
	copy(sorted, nums)
	sort.Ints(sorted)

	// Remove duplicates for compression
	unique := make([]int, 0)
	for i, v := range sorted {
		if i == 0 || v != sorted[i-1] {
			unique = append(unique, v)
		}
	}

	// Create mapping from value to rank (1-indexed)
	rank := make(map[int]int)
	for i, v := range unique {
		rank[v] = i + 1
	}

	// Fenwick Tree for counting
	tree := make([]int, len(unique)+1)

	addBIT := func(idx int) {
		for idx <= len(unique) {
			tree[idx]++
			idx += idx & (-idx)
		}
	}

	queryBIT := func(idx int) int {
		sum := 0
		for idx > 0 {
			sum += tree[idx]
			idx -= idx & (-idx)
		}
		return sum
	}

	inversions := 0

	// Process from right to left
	for i := len(nums) - 1; i >= 0; i-- {
		// Count how many elements < nums[i] we've already seen
		rankVal := rank[nums[i]]
		if rankVal > 1 {
			inversions += queryBIT(rankVal - 1)
		}
		// Add current element to the tree
		addBIT(rankVal)
	}

	return inversions
}`,
    testCode: `package main

import "testing"

func TestInversionCount(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "no inversions",
			nums: []int{1, 2, 3},
			want: 0,
		},
		{
			name: "one inversion",
			nums: []int{2, 1},
			want: 1,
		},
		{
			name: "three inversions",
			nums: []int{3, 1, 2},
			want: 2,
		},
		{
			name: "reverse sorted",
			nums: []int{4, 3, 2, 1},
			want: 6,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := InversionCount(tt.nums); got != tt.want {
				t.Errorf("InversionCount(%v) = %v, want %v", tt.nums, got, tt.want)
			}
		})
	}
}`,
    hints: [
      'Brute force would check all pairs: O(n²). We need to optimize using a Fenwick Tree.',
      'Key insight: process the array from right to left. For each element, count how many smaller elements have been seen (they form inversions).',
      'Use coordinate compression to handle large value ranges. Map actual values to ranks (1 to n).',
      'Query the Fenwick Tree to count elements with rank < current element rank.',
      'After processing each element, add it to the Fenwick Tree for future queries.'
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_628_coordinate_compression',
    title: 'Coordinate Compression and Query',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 628,
    acceptanceRate: 35,
    totalAttempts: 3240,
    tags: ['Fenwick Tree', 'Coordinate Compression', 'Range Query'],
    description: `Given a large range [1, 10^9] and queries on subarrays with values in that range, efficiently answer \`sum\` queries.

You must handle:
- **Add** operations: assign a value to a specific position
- **Sum Range** queries: compute sum in a range where only added positions matter

**Example:**
\`\`\`
add(10, 100)    // position 10 = 100
add(1000, 200)  // position 1000 = 200
sum(1, 100)     // return 100 (only position 10 is in range)
sum(900, 1100)  // return 200 (only position 1000 is in range)
sum(1, 10^9)    // return 300
\`\`\`

**Constraints:**
- Operations can reference positions up to 10^9
- At most 10^4 add and sum operations
- Values are in range [-10^9, 10^9]`,
    code: `package main

import "sort"

type SparseTable struct {
	positions map[int]int // pos -> value
	tree      []int
	coords    []int // sorted unique positions + boundaries
	rankMap   map[int]int // coordinate -> rank in BIT
}

func NewSparseTable() *SparseTable {
	return &SparseTable{
		positions: make(map[int]int),
		rankMap:   make(map[int]int),
	}
}

func (s *SparseTable) Add(pos int, val int) {
	old := s.positions[pos]
	s.positions[pos] = val

	// Rebuild coordinates if new position added or removed
	shouldRebuild := false
	if old == 0 && val != 0 {
		shouldRebuild = true
	} else if old != 0 && val == 0 {
		delete(s.positions, pos)
		shouldRebuild = true
	}

	if shouldRebuild {
		s.rebuildCoordinates()
	} else if len(s.rankMap) > 0 {
		// Update tree only if not rebuilding
		rank, exists := s.rankMap[pos]
		if exists {
			delta := val - old
			s.updateBIT(rank, delta)
		}
	}
}

func (s *SparseTable) rebuildCoordinates() {
	uniquePos := make([]int, 0)
	for pos := range s.positions {
		uniquePos = append(uniquePos, pos)
	}
	sort.Ints(uniquePos)

	s.coords = uniquePos
	s.tree = make([]int, len(uniquePos)+1)
	s.rankMap = make(map[int]int)

	for i, pos := range s.coords {
		s.rankMap[pos] = i + 1
		s.tree[i+1] = s.positions[pos]
	}

	// Rebuild tree from scratch
	for i := len(s.tree) - 1; i > 0; i-- {
		j := i + (i & (-i))
		if j < len(s.tree) {
			s.tree[j] += s.tree[i]
		}
	}
}

func (s *SparseTable) updateBIT(rank int, delta int) {
	for rank < len(s.tree) {
		s.tree[rank] += delta
		rank += rank & (-rank)
	}
}

func (s *SparseTable) queryBIT(rank int) int {
	if rank <= 0 {
		return 0
	}
	sum := 0
	for rank > 0 {
		sum += s.tree[rank]
		rank -= rank & (-rank)
	}
	return sum
}

func (s *SparseTable) QuerySum(left int, right int) int {
	if len(s.coords) == 0 {
		return 0
	}

	// Binary search for positions in range
	leftIdx := sort.SearchInts(s.coords, left)
	rightIdx := sort.SearchInts(s.coords, right+1) - 1

	if leftIdx > rightIdx {
		return 0
	}

	rightRank := s.rankMap[s.coords[rightIdx]]
	leftRank := 0
	if leftIdx > 0 {
		leftRank = s.rankMap[s.coords[leftIdx-1]]
	}

	return s.queryBIT(rightRank) - s.queryBIT(leftRank)
}`,
    solution: `package main

import "sort"

type SparseTable struct {
	positions map[int]int // pos -> value
	tree      []int
	coords    []int // sorted unique positions + boundaries
	rankMap   map[int]int // coordinate -> rank in BIT
}

func NewSparseTable() *SparseTable {
	return &SparseTable{
		positions: make(map[int]int),
		rankMap:   make(map[int]int),
	}
}

func (s *SparseTable) Add(pos int, val int) {
	old := s.positions[pos]
	s.positions[pos] = val

	// Rebuild coordinates if new position added
	if old == 0 && val != 0 {
		s.rebuildCoordinates()
	} else if old != 0 && val == 0 {
		delete(s.positions, pos)
		s.rebuildCoordinates()
	}

	// Update tree if coordinates are set
	if len(s.rankMap) > 0 {
		rank, exists := s.rankMap[pos]
		if exists {
			delta := val - old
			s.updateBIT(rank, delta)
		}
	}
}

func (s *SparseTable) rebuildCoordinates() {
	uniquePos := make([]int, 0)
	for pos := range s.positions {
		uniquePos = append(uniquePos, pos)
	}
	sort.Ints(uniquePos)

	s.coords = uniquePos
	s.tree = make([]int, len(uniquePos)+1)
	s.rankMap = make(map[int]int)

	for i, pos := range s.coords {
		s.rankMap[pos] = i + 1
		s.tree[i+1] = s.positions[pos]
	}

	// Rebuild tree from scratch
	for i := len(s.tree) - 1; i > 0; i-- {
		j := i + (i & (-i))
		if j < len(s.tree) {
			s.tree[j] += s.tree[i]
		}
	}
}

func (s *SparseTable) updateBIT(rank int, delta int) {
	for rank < len(s.tree) {
		s.tree[rank] += delta
		rank += rank & (-rank)
	}
}

func (s *SparseTable) queryBIT(rank int) int {
	if rank <= 0 {
		return 0
	}
	sum := 0
	for rank > 0 {
		sum += s.tree[rank]
		rank -= rank & (-rank)
	}
	return sum
}

func (s *SparseTable) QuerySum(left int, right int) int {
	if len(s.coords) == 0 {
		return 0
	}

	// Binary search for positions in range
	leftIdx := sort.SearchInts(s.coords, left)
	rightIdx := sort.SearchInts(s.coords, right+1) - 1

	if leftIdx > rightIdx {
		return 0
	}

	rightRank := s.rankMap[s.coords[rightIdx]]
	leftRank := 0
	if leftIdx > 0 {
		leftRank = s.rankMap[s.coords[leftIdx-1]]
	}

	return s.queryBIT(rightRank) - s.queryBIT(leftRank)
}`,
    hints: [
      'Since the coordinate range is huge (up to 10^9) but only ~10^4 positions are used, compress coordinates.',
      'Maintain a sorted list of all positions that have been explicitly added.',
      'Map each coordinate to a rank (1 to n) in the compressed space for the Fenwick Tree.',
      'Use binary search to find which positions fall within a query range.',
      'Query the BIT on the compressed coordinates to get the sum.'
    ],
    requires: ['lc_626_range_sum_query_mutable'],
    relatedProblems: [],
  },
  {
    id: 'lc_629_distinct_elements_in_range',
    title: 'Distinct Elements in Ranges',
    category: 'Segment Trees',
    difficulty: 'hard',
    order: 629,
    acceptanceRate: 22,
    totalAttempts: 2890,
    tags: ['Fenwick Tree', 'Offline Query', 'Sorting'],
    description: `Given an array \`nums\` and queries, for each query [left, right], return the number of distinct elements in the subarray.

**Example:**
\`\`\`
nums = [1, 2, 3, 2, 1]
queries = [[0, 2], [1, 4], [0, 4]]

Output: [3, 3, 3]
Explanation:
- [0, 2]: distinct = {1, 2, 3} -> count = 3
- [1, 4]: distinct = {1, 2, 3} -> count = 3
- [0, 4]: distinct = {1, 2, 3} -> count = 3
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- 1 <= queries.length <= 10^4
- 0 <= left <= right < nums.length
- 1 <= nums[i] <= 10^4`,
    code: `package main

func CountDistinctInRanges(nums []int, queries [][]int) []int {
	results := make([]int, len(queries))

	for i, q := range queries {
		left, right := q[0], q[1]
		seen := make(map[int]bool)

		for j := left; j <= right; j++ {
			seen[nums[j]] = true
		}

		results[i] = len(seen)
	}

	return results
}`,
    solution: `package main

func CountDistinctInRanges(nums []int, queries [][]int) []int {
	results := make([]int, len(queries))

	for i, q := range queries {
		left, right := q[0], q[1]
		seen := make(map[int]bool)

		for j := left; j <= right; j++ {
			seen[nums[j]] = true
		}

		results[i] = len(seen)
	}

	return results
}`,
    hints: [
      'A naive approach queries each range individually in O(n), making total time O(m*n) which is too slow.',
      'Use an offline query approach: sort queries by right endpoint and sweep the array.',
      'Maintain a Fenwick Tree and a "lastSeen" map. For each element added, only count it if it hasn\'t been seen before in the current sweep.',
      'When we add position i, check if nums[i] has been seen at a position >= i. Only add to tree if it\'s a new distinct element.',
      'Process queries in sorted order to enable the sweep line optimization.'
    ],
    testCode: `package main

import "testing"

func TestCountDistinctInRanges(t *testing.T) {
	tests := []struct {
		name    string
		nums    []int
		queries [][]int
		want    []int
	}{
		{
			name:    "simple ranges",
			nums:    []int{1, 2, 3, 2, 1},
			queries: [][]int{{0, 2}, {1, 4}, {0, 4}},
			want:    []int{3, 3, 3},
		},
		{
			name:    "single element",
			nums:    []int{5},
			queries: [][]int{{0, 0}},
			want:    []int{1},
		},
		{
			name:    "all same",
			nums:    []int{1, 1, 1, 1},
			queries: [][]int{{0, 3}},
			want:    []int{1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CountDistinctInRanges(tt.nums, tt.queries)
			for i, v := range got {
				if v != tt.want[i] {
					t.Errorf("got %v, want %v", v, tt.want[i])
				}
			}
		})
	}
}
`,
    requires: ['lc_626_range_sum_query_mutable'],
    relatedProblems: [],
  },
  {
    id: 'lc_630_product_queries',
    title: 'Product of Array Excluding Self (Query Version)',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 630,
    acceptanceRate: 38,
    totalAttempts: 4120,
    tags: ['Fenwick Tree', 'Prefix/Suffix Product', 'Modular Arithmetic'],
    description: `Given an array \`nums\` with dynamic updates, answer queries for the product of all elements except those in a given range.

For each query [left, right], return the product of all nums[i] where i < left or i > right, modulo 10^9 + 7.

**Example:**
\`\`\`
nums = [1, 2, 3, 4]
Query: product excluding range [1, 2]
Result: 1 * 4 = 4

Query: product excluding range [0, 3]
Result: 1 (empty product)
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^3
- 1 <= nums[i] <= 10^9
- 0 <= left <= right < nums.length`,
    code: `package main

const MOD = 1000000007

type ProductQuery struct {
	nums   []int
	prefix []int
	suffix []int
}

func power(base int, exp int, mod int) int {
	result := 1
	base = base % mod
	for exp > 0 {
		if exp%2 == 1 {
			result = (result * base) % mod
		}
		exp = exp >> 1
		base = (base * base) % mod
	}
	return result
}

func modInverse(a int, mod int) int {
	return power(a, mod-2, mod)
}

func NewProductQuery(nums []int) *ProductQuery {
	n := len(nums)
	prefix := make([]int, n)
	suffix := make([]int, n)

	// Compute prefix products
	prefix[0] = 1
	for i := 1; i < n; i++ {
		prefix[i] = (prefix[i-1] * nums[i-1]) % MOD
	}

	// Compute suffix products
	suffix[n-1] = 1
	for i := n - 2; i >= 0; i-- {
		suffix[i] = (suffix[i+1] * nums[i+1]) % MOD
	}

	return &ProductQuery{
		nums:   nums,
		prefix: prefix,
		suffix: suffix,
	}
}

func (pq *ProductQuery) QueryProduct(left int, right int) int {
	return (pq.prefix[left] * pq.suffix[right]) % MOD
}

func (pq *ProductQuery) Update(index int, val int) {
	pq.nums[index] = val

	// Recalculate prefix products from index onward
	for i := index; i < len(pq.prefix); i++ {
		if i == 0 {
			pq.prefix[i] = 1
		} else {
			pq.prefix[i] = (pq.prefix[i-1] * pq.nums[i-1]) % MOD
		}
	}

	// Recalculate suffix products from index backward
	for i := index; i >= 0; i-- {
		if i == len(pq.suffix)-1 {
			pq.suffix[i] = 1
		} else {
			pq.suffix[i] = (pq.suffix[i+1] * pq.nums[i+1]) % MOD
		}
	}
}`,
    solution: `package main

const MOD = 1000000007

type ProductQuery struct {
	nums   []int
	prefix []int
	suffix []int
}

func power(base int, exp int, mod int) int {
	result := 1
	base = base % mod
	for exp > 0 {
		if exp%2 == 1 {
			result = (result * base) % mod
		}
		exp = exp >> 1
		base = (base * base) % mod
	}
	return result
}

func modInverse(a int, mod int) int {
	return power(a, mod-2, mod)
}

func NewProductQuery(nums []int) *ProductQuery {
	n := len(nums)
	prefix := make([]int, n)
	suffix := make([]int, n)

	// Compute prefix products
	prefix[0] = 1
	for i := 1; i < n; i++ {
		prefix[i] = (prefix[i-1] * nums[i-1]) % MOD
	}

	// Compute suffix products
	suffix[n-1] = 1
	for i := n - 2; i >= 0; i-- {
		suffix[i] = (suffix[i+1] * nums[i+1]) % MOD
	}

	return &ProductQuery{
		nums:   nums,
		prefix: prefix,
		suffix: suffix,
	}
}

func (pq *ProductQuery) QueryProduct(left int, right int) int {
	return (pq.prefix[left] * pq.suffix[right]) % MOD
}

func (pq *ProductQuery) Update(index int, val int) {
	pq.nums[index] = val

	// Recalculate prefix products from index onward
	for i := index; i < len(pq.prefix); i++ {
		if i == 0 {
			pq.prefix[i] = 1
		} else {
			pq.prefix[i] = (pq.prefix[i-1] * pq.nums[i-1]) % MOD
		}
	}

	// Recalculate suffix products from index backward
	for i := index; i >= 0; i-- {
		if i == len(pq.suffix)-1 {
			pq.suffix[i] = 1
		} else {
			pq.suffix[i] = (pq.suffix[i+1] * pq.nums[i+1]) % MOD
		}
	}
}`,
    testCode: `package main

import "testing"

func TestProductQuery(t *testing.T) {
	tests := []struct {
		name  string
		nums  []int
		left  int
		right int
		want  int
	}{
		{
			name:  "example 1",
			nums:  []int{1, 2, 3, 4},
			left:  1,
			right: 2,
			want:  4, // 1 * 4
		},
		{
			name:  "single element",
			nums:  []int{5},
			left:  0,
			right: 0,
			want:  1,
		},
		{
			name:  "two elements",
			nums:  []int{2, 3},
			left:  0,
			right: 1,
			want:  1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			pq := NewProductQuery(tt.nums)
			if got := pq.QueryProduct(tt.left, tt.right); got != tt.want {
				t.Errorf("QueryProduct(%d, %d) = %v, want %v", tt.left, tt.right, got, tt.want)
			}
		})
	}
}`,
    hints: [
      'Compute prefix products: prefix[i] = product of all elements before index i.',
      'Compute suffix products: suffix[i] = product of all elements after index i.',
      'For a query [left, right], the answer is prefix[left] * suffix[right].',
      'Use modular multiplication and Fermat\'s little theorem for modular division if needed.',
      'On update, recalculate prefix/suffix arrays from the updated index.'
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_631_2d_range_sum',
    title: '2D Range Sum Query - Mutable',
    category: 'Segment Trees',
    difficulty: 'hard',
    order: 631,
    acceptanceRate: 25,
    totalAttempts: 3560,
    tags: ['Fenwick Tree', '2D BIT', 'Range Sum'],
    description: `Given a 2D matrix, support:
1. **Update** a single cell to a new value
2. **Query** the sum of all elements in a rectangular region

**Example:**
\`\`\`
matrix = [[3, 0, 1, 4, 2],
          [5, 6, 3, 2, 1],
          [1, 2, 0, 1, 5],
          [4, 1, 0, 1, 7],
          [1, 0, 3, 0, 5]]

sumRegion(2, 1, 4, 3) = 8
update(3, 2, 2)
sumRegion(2, 1, 4, 3) = 10
\`\`\`

**Constraints:**
- 1 <= m, n <= 300
- -100 <= matrix[i][j] <= 100
- -100 <= val <= 100`,
    code: `package main

type NumMatrix struct {
	tree [][]int
	nums [][]int
	m    int
	n    int
}

func Constructor2D(matrix [][]int) *NumMatrix {
	m := len(matrix)
	n := 0
	if m > 0 {
		n = len(matrix[0])
	}

	tree := make([][]int, m+1)
	for i := range tree {
		tree[i] = make([]int, n+1)
	}

	nums := make([][]int, m)
	for i := range nums {
		nums[i] = make([]int, n)
		copy(nums[i], matrix[i])
	}

	nm := &NumMatrix{
		tree: tree,
		nums: nums,
		m:    m,
		n:    n,
	}

	// Initialize tree with original values
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			nm.updateBIT(i+1, j+1, matrix[i][j])
		}
	}

	return nm
}

func (this *NumMatrix) updateBIT(row int, col int, delta int) {
	for i := row; i <= this.m; i += i & (-i) {
		for j := col; j <= this.n; j += j & (-j) {
			this.tree[i][j] += delta
		}
	}
}

func (this *NumMatrix) queryBIT(row int, col int) int {
	sum := 0
	for i := row; i > 0; i -= i & (-i) {
		for j := col; j > 0; j -= j & (-j) {
			sum += this.tree[i][j]
		}
	}
	return sum
}

func (this *NumMatrix) Update(row int, col int, val int) {
	delta := val - this.nums[row][col]
	this.nums[row][col] = val
	this.updateBIT(row+1, col+1, delta)
}

func (this *NumMatrix) SumRegion(row1 int, col1 int, row2 int, col2 int) int {
	result := this.queryBIT(row2+1, col2+1)
	result -= this.queryBIT(row1, col2+1)
	result -= this.queryBIT(row2+1, col1)
	result += this.queryBIT(row1, col1)
	return result
}`,
    solution: `package main

type NumMatrix struct {
	tree [][]int
	nums [][]int
	m    int
	n    int
}

func Constructor2D(matrix [][]int) *NumMatrix {
	m := len(matrix)
	n := 0
	if m > 0 {
		n = len(matrix[0])
	}

	tree := make([][]int, m+1)
	for i := range tree {
		tree[i] = make([]int, n+1)
	}

	nums := make([][]int, m)
	for i := range nums {
		nums[i] = make([]int, n)
		copy(nums[i], matrix[i])
	}

	nm := &NumMatrix{
		tree: tree,
		nums: nums,
		m:    m,
		n:    n,
	}

	// Initialize tree with original values
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			nm.updateBIT(i+1, j+1, matrix[i][j])
		}
	}

	return nm
}

func (this *NumMatrix) updateBIT(row int, col int, delta int) {
	for i := row; i <= this.m; i += i & (-i) {
		for j := col; j <= this.n; j += j & (-j) {
			this.tree[i][j] += delta
		}
	}
}

func (this *NumMatrix) queryBIT(row int, col int) int {
	sum := 0
	for i := row; i > 0; i -= i & (-i) {
		for j := col; j > 0; j -= j & (-j) {
			sum += this.tree[i][j]
		}
	}
	return sum
}

func (this *NumMatrix) Update(row int, col int, val int) {
	delta := val - this.nums[row][col]
	this.nums[row][col] = val
	this.updateBIT(row+1, col+1, delta)
}

func (this *NumMatrix) SumRegion(row1 int, col1 int, row2 int, col2 int) int {
	result := this.queryBIT(row2+1, col2+1)
	result -= this.queryBIT(row1, col2+1)
	result -= this.queryBIT(row2+1, col1)
	result += this.queryBIT(row1, col1)
	return result
}`,
    hints: [
      'Extend 1D Fenwick Tree to 2D by using a 2D tree array.',
      'For update: use nested loops with bit manipulation on both dimensions.',
      'For query: use 2D inclusion-exclusion principle similar to 2D prefix sums.',
      'Query sum from (r2, c2) minus (r1-1, c2) minus (r2, c1-1) plus (r1-1, c1-1).',
      'Each update and query operation is O(log m * log n).'
    ],
    testCode: `package main

import "testing"

func TestNumMatrix(t *testing.T) {
	matrix := [][]int{{3, 0, 1, 4, 2}, {5, 6, 3, 2, 1}, {1, 2, 0, 1, 5}, {4, 1, 0, 1, 7}, {1, 0, 3, 0, 5}}
	nm := Constructor2D(matrix)
	
	tests := []struct {
		r1, c1, r2, c2 int
		want           int
	}{
		{2, 1, 4, 3, 8},
		{1, 1, 2, 2, 11},
	}
	
	for _, tt := range tests {
		got := nm.SumRegion(tt.r1, tt.c1, tt.r2, tt.c2)
		if got != tt.want {
			t.Errorf("SumRegion(%d,%d,%d,%d) = %d, want %d", tt.r1, tt.c1, tt.r2, tt.c2, got, tt.want)
		}
	}
	
	nm.Update(3, 2, 2)
	got := nm.SumRegion(2, 1, 4, 3)
	if got != 10 {
		t.Errorf("After update, SumRegion(2,1,4,3) = %d, want 10", got)
	}
}
`,
    requires: ['lc_626_range_sum_query_mutable'],
    relatedProblems: [],
  },
  {
    id: 'lc_632_kth_smallest_in_stream',
    title: 'Kth Smallest in Running Stream (With Fenwick)',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 632,
    acceptanceRate: 41,
    totalAttempts: 3890,
    tags: ['Fenwick Tree', 'Binary Search', 'Frequency Counting'],
    description: `Given a stream of integers with a specific range, find the kth smallest element efficiently.

You must handle:
- **add(x)** - Add element x to the stream
- **getKth(k)** - Return the kth smallest element

**Example:**
\`\`\`
add(3)
add(5)
add(2)
getKth(1) -> 2 (sorted: [2, 3, 5])
getKth(2) -> 3
add(7)
getKth(2) -> 3 (sorted: [2, 3, 5, 7])
\`\`\`

**Constraints:**
- Elements are in range [1, 10^4]
- At most 10^4 operations
- k is always valid (1 <= k <= number of elements added so far)`,
    code: `package main

type KthSmallestStream struct {
	tree []int
	n    int
}

func NewKthSmallestStream(maxVal int) *KthSmallestStream {
	return &KthSmallestStream{
		tree: make([]int, maxVal+1),
		n:    maxVal,
	}
}

func (kss *KthSmallestStream) updateBIT(idx int, delta int) {
	for idx <= kss.n {
		kss.tree[idx] += delta
		idx += idx & (-idx)
	}
}

func (kss *KthSmallestStream) queryBIT(idx int) int {
	sum := 0
	for idx > 0 {
		sum += kss.tree[idx]
		idx -= idx & (-idx)
	}
	return sum
}

func (kss *KthSmallestStream) Add(val int) {
	kss.updateBIT(val, 1)
}

func (kss *KthSmallestStream) GetKth(k int) int {
	// Binary search for smallest value where cumsum >= k
	left, right := 1, kss.n
	for left < right {
		mid := (left + right) / 2
		if kss.queryBIT(mid) < k {
			left = mid + 1
		} else {
			right = mid
		}
	}
	return left
}`,
    solution: `package main

type KthSmallestStream struct {
	tree []int
	n    int
}

func NewKthSmallestStream(maxVal int) *KthSmallestStream {
	return &KthSmallestStream{
		tree: make([]int, maxVal+1),
		n:    maxVal,
	}
}

func (kss *KthSmallestStream) updateBIT(idx int, delta int) {
	for idx <= kss.n {
		kss.tree[idx] += delta
		idx += idx & (-idx)
	}
}

func (kss *KthSmallestStream) queryBIT(idx int) int {
	sum := 0
	for idx > 0 {
		sum += kss.tree[idx]
		idx -= idx & (-idx)
	}
	return sum
}

func (kss *KthSmallestStream) Add(val int) {
	kss.updateBIT(val, 1)
}

func (kss *KthSmallestStream) GetKth(k int) int {
	// Binary search for smallest value where cumsum >= k
	left, right := 1, kss.n
	for left < right {
		mid := (left + right) / 2
		if kss.queryBIT(mid) < k {
			left = mid + 1
		} else {
			right = mid
		}
	}
	return left
}`,
    hints: [
      'Track the frequency of each value using a Fenwick Tree. Index i in BIT represents value i.',
      'Add operation: increment frequency[val] via BIT update.',
      'GetKth operation: binary search on the values (1 to maxVal) to find where cumulative sum >= k.',
      'The binary search queries cumulative sum up to each candidate value using the BIT.',
      'Time: O(log^2 n) per getKth (binary search * BIT query).'
    ],
    requires: ['lc_626_range_sum_query_mutable'],
    relatedProblems: [],
  },
  {
    id: 'lc_633_point_updates_rectangle_query',
    title: 'Point Updates and Rectangle Queries',
    category: 'Segment Trees',
    difficulty: 'hard',
    order: 633,
    acceptanceRate: 20,
    totalAttempts: 2340,
    tags: ['Fenwick Tree', 'Difference Array', 'Range Update'],
    description: `Support both point updates and range queries on a 2D grid.

Operations:
1. **Point Update**: Set grid[x][y] = val
2. **Rectangle Max**: Find maximum value in rectangle (x1, y1) to (x2, y2)

**Example:**
\`\`\`
grid = [[1, 2], [3, 4]]
updatePoint(0, 0, 10)
getMax(0, 0, 1, 1) -> 10
getMax(0, 1, 1, 1) -> 4
\`\`\`

**Constraints:**
- 1 <= m, n <= 100
- -1000 <= values <= 1000
- Multiple update and query operations`,
    code: `package main

type PointUpdateGrid struct {
	grid [][]int
	m    int
	n    int
}

func NewPointUpdateGrid(m int, n int, initialVal int) *PointUpdateGrid {
	grid := make([][]int, m)
	for i := range grid {
		grid[i] = make([]int, n)
		for j := range grid[i] {
			grid[i][j] = initialVal
		}
	}
	return &PointUpdateGrid{
		grid: grid,
		m:    m,
		n:    n,
	}
}

func (pug *PointUpdateGrid) UpdatePoint(x int, y int, val int) {
	if x >= 0 && x < pug.m && y >= 0 && y < pug.n {
		pug.grid[x][y] = val
	}
}

func (pug *PointUpdateGrid) GetMax(x1 int, y1 int, x2 int, y2 int) int {
	if x1 < 0 || y1 < 0 || x2 >= pug.m || y2 >= pug.n || x1 > x2 || y1 > y2 {
		return 0
	}

	maxVal := pug.grid[x1][y1]
	for i := x1; i <= x2; i++ {
		for j := y1; j <= y2; j++ {
			if pug.grid[i][j] > maxVal {
				maxVal = pug.grid[i][j]
			}
		}
	}
	return maxVal
}`,
    testCode: `package main

import "testing"

func TestPointUpdateGrid(t *testing.T) {
	tests := []struct {
		name string
		m    int
		n    int
		ops  []struct {
			op     string
			args   []int
			result int
		}
	}{
		{
			name: "basic update and query",
			m:    2,
			n:    2,
			ops: []struct {
				op     string
				args   []int
				result int
			}{
				{op: "update", args: []int{0, 0, 10}},
				{op: "getMax", args: []int{0, 0, 1, 1}, result: 10},
				{op: "getMax", args: []int{0, 1, 1, 1}, result: 0},
			},
		},
		{
			name: "multiple updates",
			m:    3,
			n:    3,
			ops: []struct {
				op     string
				args   []int
				result int
			}{
				{op: "update", args: []int{1, 1, 5}},
				{op: "update", args: []int{0, 0, 8}},
				{op: "getMax", args: []int{0, 0, 2, 2}, result: 8},
				{op: "update", args: []int{2, 2, 20}},
				{op: "getMax", args: []int{0, 0, 2, 2}, result: 20},
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			pug := NewPointUpdateGrid(tt.m, tt.n, 0)
			for _, op := range tt.ops {
				if op.op == "update" {
					pug.UpdatePoint(op.args[0], op.args[1], op.args[2])
				} else if op.op == "getMax" {
					result := pug.GetMax(op.args[0], op.args[1], op.args[2], op.args[3])
					if result != op.result {
						t.Errorf("GetMax(%d, %d, %d, %d) = %d, want %d", op.args[0], op.args[1], op.args[2], op.args[3], result, op.result)
					}
				}
			}
		})
	}
}`,
    solution: `package main

type PointUpdateGrid struct {
	grid [][]int
	m    int
	n    int
}

func NewPointUpdateGrid(m int, n int, initialVal int) *PointUpdateGrid {
	grid := make([][]int, m)
	for i := range grid {
		grid[i] = make([]int, n)
		for j := range grid[i] {
			grid[i][j] = initialVal
		}
	}
	return &PointUpdateGrid{
		grid: grid,
		m:    m,
		n:    n,
	}
}

func (pug *PointUpdateGrid) UpdatePoint(x int, y int, val int) {
	if x >= 0 && x < pug.m && y >= 0 && y < pug.n {
		pug.grid[x][y] = val
	}
}

func (pug *PointUpdateGrid) GetMax(x1 int, y1 int, x2 int, y2 int) int {
	if x1 < 0 || y1 < 0 || x2 >= pug.m || y2 >= pug.n || x1 > x2 || y1 > y2 {
		return 0
	}

	maxVal := pug.grid[x1][y1]
	for i := x1; i <= x2; i++ {
		for j := y1; j <= y2; j++ {
			if pug.grid[i][j] > maxVal {
				maxVal = pug.grid[i][j]
			}
		}
	}
	return maxVal
}`,
    hints: [
      'For this problem with point updates and range max queries, a simple 2D array works for smaller grids.',
      'A 2D segment tree could optimize this to O(log^2 n) per operation, but for grids up to 100x100, O(n^2) iteration is acceptable.',
      'Store the grid directly and iterate through the rectangle to find max on each query.',
      'For production code needing better scaling, implement a 2D segment tree or sparse table.',
      'Boundary checking is important to avoid out-of-bounds access.'
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_634_median_in_stream',
    title: 'Find Median in Data Stream (Fenwick Enhanced)',
    category: 'Segment Trees',
    difficulty: 'hard',
    order: 634,
    acceptanceRate: 32,
    totalAttempts: 4670,
    tags: ['Fenwick Tree', 'Median', 'Streaming'],
    description: `Maintain the median of a stream of integers using a Fenwick Tree for optimization.

Operations:
- **addNum(num)** - Add a number to the stream
- **findMedian()** - Return the median of all numbers added so far

**Example:**
\`\`\`
addNum(1)
findMedian() -> 1.0
addNum(2)
findMedian() -> 1.5
addNum(3)
findMedian() -> 2.0
\`\`\`

**Constraints:**
- Numbers are in range [1, 10^5]
- At most 5 * 10^4 operations
- findMedian is called only after at least one number is added`,
    code: `package main

type MedianFinder struct {
	tree  []int
	count int
	maxVal int
}

func NewMedianFinder() *MedianFinder {
	return &MedianFinder{
		tree:   make([]int, 100001),
		count:  0,
		maxVal: 100000,
	}
}

func (mf *MedianFinder) updateBIT(idx int) {
	for idx <= mf.maxVal {
		mf.tree[idx]++
		idx += idx & (-idx)
	}
}

func (mf *MedianFinder) queryBIT(idx int) int {
	sum := 0
	for idx > 0 {
		sum += mf.tree[idx]
		idx -= idx & (-idx)
	}
	return sum
}

func (mf *MedianFinder) AddNum(num int) {
	mf.updateBIT(num)
	mf.count++
}

func (mf *MedianFinder) FindMedian() float64 {
	// Binary search for the median position
	left, right := 1, mf.maxVal

	for left < right {
		mid := (left + right) / 2
		if mf.queryBIT(mid) < (mf.count + 1) / 2 {
			left = mid + 1
		} else {
			right = mid
		}
	}

	lowerMedian := left

	// If even count, also find the upper median
	if mf.count%2 == 0 {
		left, right = 1, mf.maxVal
		for left < right {
			mid := (left + right) / 2
			if mf.queryBIT(mid) < mf.count/2 + 1 {
				left = mid + 1
			} else {
				right = mid
			}
		}
		return (float64(lowerMedian) + float64(left)) / 2.0
	}

	return float64(lowerMedian)
}`,
    solution: `package main

type MedianFinder struct {
	tree  []int
	count int
	maxVal int
}

func NewMedianFinder() *MedianFinder {
	return &MedianFinder{
		tree:   make([]int, 100001),
		count:  0,
		maxVal: 100000,
	}
}

func (mf *MedianFinder) updateBIT(idx int) {
	for idx <= mf.maxVal {
		mf.tree[idx]++
		idx += idx & (-idx)
	}
}

func (mf *MedianFinder) queryBIT(idx int) int {
	sum := 0
	for idx > 0 {
		sum += mf.tree[idx]
		idx -= idx & (-idx)
	}
	return sum
}

func (mf *MedianFinder) AddNum(num int) {
	mf.updateBIT(num)
	mf.count++
}

func (mf *MedianFinder) FindMedian() float64 {
	// Binary search for the median position
	left, right := 1, mf.maxVal

	for left < right {
		mid := (left + right) / 2
		if mf.queryBIT(mid) < (mf.count + 1) / 2 {
			left = mid + 1
		} else {
			right = mid
		}
	}

	lowerMedian := left

	// If even count, also find the upper median
	if mf.count%2 == 0 {
		left, right = 1, mf.maxVal
		for left < right {
			mid := (left + right) / 2
			if mf.queryBIT(mid) < mf.count/2 + 1 {
				left = mid + 1
			} else {
				right = mid
			}
		}
		return (float64(lowerMedian) + float64(left)) / 2.0
	}

	return float64(lowerMedian)
}`,
    hints: [
      'Use a Fenwick Tree to track frequency of each value in the range [1, 10^5].',
      'The median is the value at position (count+1)/2 when count is odd.',
      'When count is even, median is average of values at positions count/2 and count/2 + 1.',
      'Use binary search to find the kth smallest element by querying cumulative frequency.',
      'Time: O(log^2 n) per operation (binary search * BIT query).'
    ],
    requires: ['lc_626_range_sum_query_mutable'],
    relatedProblems: [],
  },
  {
    id: 'lc_635_weighted_sum_queries',
    title: 'Weighted Sum Queries',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 635,
    acceptanceRate: 44,
    totalAttempts: 3210,
    tags: ['Fenwick Tree', 'Weighted Sum', 'Dynamic'],
    description: `Given elements with weights, support:
1. **Add** element with value and weight
2. **Sum** - Get sum of (value * weight) for all elements

**Example:**
\`\`\`
add(value=10, weight=2)
sum() -> 10 * 2 = 20
add(value=5, weight=3)
sum() -> 10*2 + 5*3 = 35
\`\`\`

**Constraints:**
- At most 10^4 add and sum operations
- 1 <= value <= 10^5
- 1 <= weight <= 10^5`,
    code: `package main

type WeightedSum struct {
	total int
}

func NewWeightedSum() *WeightedSum {
	return &WeightedSum{total: 0}
}

func (ws *WeightedSum) Add(value int, weight int) {
	ws.total += value * weight
}

func (ws *WeightedSum) QuerySum() int {
	return ws.total
}`,
    solution: `package main

type WeightedSum struct {
	total int
}

func NewWeightedSum() *WeightedSum {
	return &WeightedSum{total: 0}
}

func (ws *WeightedSum) Add(value int, weight int) {
	ws.total += value * weight
}

func (ws *WeightedSum) QuerySum() int {
	return ws.total
}`,
    hints: [
      'For this basic version, maintaining a running sum is sufficient.',
      'Each Add operation increments total by value * weight.',
      'QuerySum simply returns the current total.',
      'Time: O(1) per operation.',
      'If you needed to support removals or updates, you could extend with Fenwick Tree tracking pairs (value, weight).'
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_636_prefix_suffix_distinct',
    title: 'Distinct Elements: Prefix and Suffix',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 636,
    acceptanceRate: 39,
    totalAttempts: 2950,
    tags: ['Fenwick Tree', 'Prefix/Suffix', 'Distinctness'],
    description: `Given an array, for each index i, return the count of distinct elements in [0..i) and [i+1..n-1].

**Example:**
\`\`\`
nums = [1, 2, 2, 3, 1]
Output: [[0, 3], [1, 2], [1, 2], [2, 1], [3, 0]]
Explanation:
- Index 0: prefix distinct = 0, suffix distinct = {2, 3, 1} = 3
- Index 1: prefix distinct = {1}, suffix distinct = {2, 3, 1} = 2
- Index 2: prefix distinct = {1, 2}, suffix distinct = {2, 3, 1} = 2
- Index 3: prefix distinct = {1, 2}, suffix distinct = {1} = 1
- Index 4: prefix distinct = {1, 2, 3}, suffix distinct = {} = 0
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- 1 <= nums[i] <= 10^5`,
    code: `package main

func PrefixSuffixDistinct(nums []int) [][]int {
	n := len(nums)
	result := make([][]int, n)

	// Compute prefix distinct counts
	prefixDistinct := make([]int, n)
	prefixSeen := make(map[int]bool)
	for i := 0; i < n; i++ {
		prefixDistinct[i] = len(prefixSeen)
		prefixSeen[nums[i]] = true
	}

	// Compute suffix distinct counts
	suffixDistinct := make([]int, n)
	suffixSeen := make(map[int]bool)
	for i := n - 1; i >= 0; i-- {
		suffixDistinct[i] = len(suffixSeen)
		suffixSeen[nums[i]] = true
	}

	// Combine results
	for i := 0; i < n; i++ {
		result[i] = []int{prefixDistinct[i], suffixDistinct[i]}
	}

	return result
}`,
    solution: `package main

func PrefixSuffixDistinct(nums []int) [][]int {
	n := len(nums)
	result := make([][]int, n)

	// Compute prefix distinct counts
	prefixDistinct := make([]int, n)
	prefixSeen := make(map[int]bool)
	for i := 0; i < n; i++ {
		prefixDistinct[i] = len(prefixSeen)
		prefixSeen[nums[i]] = true
	}

	// Compute suffix distinct counts
	suffixDistinct := make([]int, n)
	suffixSeen := make(map[int]bool)
	for i := n - 1; i >= 0; i-- {
		suffixDistinct[i] = len(suffixSeen)
		suffixSeen[nums[i]] = true
	}

	// Combine results
	for i := 0; i < n; i++ {
		result[i] = []int{prefixDistinct[i], suffixDistinct[i]}
	}

	return result
}`,
    hints: [
      'Compute prefix distinct counts: for each position i, count distinct values in [0..i).',
      'Compute suffix distinct counts: for each position i, count distinct values in [i+1..n-1).',
      'Use hash sets to track which values have been seen in prefix and suffix passes.',
      'Combine both arrays to form the result.',
      'Time: O(n), Space: O(n + unique_values).'
    ],
    testCode: `package main

import "testing"

func TestPrefixSuffixDistinct(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want [][]int
	}{
		{
			name: "example 1",
			nums: []int{1, 2, 1},
			want: [][]int{{0, 2}, {1, 1}, {2, 0}},
		},
		{
			name: "no duplicates",
			nums: []int{1, 2, 3},
			want: [][]int{{0, 2}, {1, 1}, {2, 0}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := PrefixSuffixDistinct(tt.nums)
			for i, row := range got {
				if row[0] != tt.want[i][0] || row[1] != tt.want[i][1] {
					t.Errorf("got %v, want %v", got, tt.want)
				}
			}
		})
	}
}
`,
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_637_interval_updates_point_query',
    title: 'Interval Updates and Point Query',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 637,
    acceptanceRate: 46,
    totalAttempts: 3870,
    tags: ['Fenwick Tree', 'Difference Array', 'Range Update'],
    description: `Support range updates efficiently and point queries using a difference array with Fenwick Tree.

Operations:
- **updateRange(left, right, delta)** - Add delta to all elements in [left, right]
- **queryPoint(index)** - Get the value at a single index after all updates

**Example:**
\`\`\`
Initial: [0, 0, 0, 0]
updateRange(0, 2, 1)   -> [1, 1, 1, 0]
updateRange(1, 3, 2)   -> [1, 3, 3, 2]
queryPoint(2)          -> 3
updateRange(0, 3, -1)  -> [0, 2, 2, 1]
queryPoint(1)          -> 2
\`\`\`

**Constraints:**
- 1 <= n <= 10^4
- -1000 <= delta <= 1000
- Updates and queries can be interleaved`,
    code: `package main

type IntervalUpdateQuery struct {
	diff []int
	tree []int
	n    int
}

func NewIntervalUpdateQuery(n int) *IntervalUpdateQuery {
	return &IntervalUpdateQuery{
		diff: make([]int, n+2),
		tree: make([]int, n+2),
		n:    n,
	}
}

func (iuq *IntervalUpdateQuery) updateBIT(idx int, delta int) {
	idx++ // Convert to 1-indexed
	for idx <= iuq.n+1 {
		iuq.tree[idx] += delta
		idx += idx & (-idx)
	}
}

func (iuq *IntervalUpdateQuery) queryBIT(idx int) int {
	idx++ // Convert to 1-indexed
	sum := 0
	for idx > 0 {
		sum += iuq.tree[idx]
		idx -= idx & (-idx)
	}
	return sum
}

func (iuq *IntervalUpdateQuery) UpdateRange(left int, right int, delta int) {
	// Update difference array
	iuq.updateBIT(left, delta)
	if right+1 <= iuq.n {
		iuq.updateBIT(right+1, -delta)
	}
}

func (iuq *IntervalUpdateQuery) QueryPoint(index int) int {
	// Query prefix sum of differences
	return iuq.queryBIT(index)
}`,
    solution: `package main

type IntervalUpdateQuery struct {
	diff []int
	tree []int
	n    int
}

func NewIntervalUpdateQuery(n int) *IntervalUpdateQuery {
	return &IntervalUpdateQuery{
		diff: make([]int, n+2),
		tree: make([]int, n+2),
		n:    n,
	}
}

func (iuq *IntervalUpdateQuery) updateBIT(idx int, delta int) {
	idx++ // Convert to 1-indexed
	for idx <= iuq.n+1 {
		iuq.tree[idx] += delta
		idx += idx & (-idx)
	}
}

func (iuq *IntervalUpdateQuery) queryBIT(idx int) int {
	idx++ // Convert to 1-indexed
	sum := 0
	for idx > 0 {
		sum += iuq.tree[idx]
		idx -= idx & (-idx)
	}
	return sum
}

func (iuq *IntervalUpdateQuery) UpdateRange(left int, right int, delta int) {
	// Update difference array
	iuq.updateBIT(left, delta)
	if right+1 <= iuq.n {
		iuq.updateBIT(right+1, -delta)
	}
}

func (iuq *IntervalUpdateQuery) QueryPoint(index int) int {
	// Query prefix sum of differences
	return iuq.queryBIT(index)
}`,
    hints: [
      'Use a difference array: for range update [L, R] += delta, set diff[L] += delta and diff[R+1] -= delta.',
      'Store the difference array in a Fenwick Tree for efficient updates.',
      'Point query at index i = prefix sum of differences from 0 to i.',
      'Range update: O(log n), Point query: O(log n).',
      'This approach is more efficient than updating each element individually.'
    ],
    requires: ['lc_626_range_sum_query_mutable'],
    relatedProblems: [],
  },
  {
    id: 'lc_638_missing_numbers_permutation',
    title: 'Missing Numbers in Permutation',
    category: 'Segment Trees',
    difficulty: 'medium',
    order: 638,
    acceptanceRate: 48,
    totalAttempts: 3450,
    tags: ['Fenwick Tree', 'Permutation', 'Missing Elements'],
    description: `Given n positions and elements that will be filled one by one, for each position k (1-indexed), answer which k-th smallest number is missing.

**Example:**
\`\`\`
n = 3, positions filled in order: [1, 3, 2]
After 1 filled at position 1: missing = [2, 3], 1st missing = 2
After 3 filled at position 2: missing = [2], 1st missing = 2
After 2 filled at position 3: missing = [], 1st missing = N/A
\`\`\`

**Constraints:**
- 1 <= n <= 10^5
- Positions contain a permutation of [1, 2, ..., n]`,
    code: `package main

func FindKthMissing(n int, positions []int) []int {
	result := make([]int, n)
	filled := make(map[int]bool)
	tree := make([]int, n+1)

	addBIT := func(idx int) {
		idx++ // 1-indexed
		for idx <= n {
			tree[idx]++
			idx += idx & (-idx)
		}
	}

	queryBIT := func(idx int) int {
		if idx < 0 {
			return 0
		}
		idx++ // 1-indexed
		sum := 0
		for idx > 0 {
			sum += tree[idx]
			idx -= idx & (-idx)
		}
		return sum
	}

	for k, pos := range positions {
		// Mark position as filled
		filled[pos] = true
		addBIT(pos - 1) // 0-indexed for tree

		// If k == n-1, all numbers are filled, so no more missing
		if k == n-1 {
			result[k] = 0
			continue
		}

		// Binary search for k-th missing number
		// k-th missing = k-th smallest number not in filled set
		// Which is the smallest i where (i - count_filled_up_to_i) > k
		left, right := 0, n-1
		for left < right {
			mid := (left + right) / 2
			filledCount := queryBIT(mid)
			missingCount := (mid + 1) - filledCount
			if missingCount < k+1 {
				left = mid + 1
			} else {
				right = mid
			}
		}

		result[k] = left + 1 // Convert to 1-indexed
	}

	return result
}`,
    solution: `package main

func FindKthMissing(n int, positions []int) []int {
	result := make([]int, n)
	filled := make(map[int]bool)
	tree := make([]int, n+1)

	addBIT := func(idx int) {
		idx++ // 1-indexed
		for idx <= n {
			tree[idx]++
			idx += idx & (-idx)
		}
	}

	queryBIT := func(idx int) int {
		if idx < 0 {
			return 0
		}
		idx++ // 1-indexed
		sum := 0
		for idx > 0 {
			sum += tree[idx]
			idx -= idx & (-idx)
		}
		return sum
	}

	for k, pos := range positions {
		// Mark position as filled
		filled[pos] = true
		addBIT(pos - 1) // 0-indexed for tree

		// If k == n-1, all numbers are filled, so no more missing
		if k == n-1 {
			result[k] = 0
			continue
		}

		// Binary search for k-th missing number
		// k-th missing = k-th smallest number not in filled set
		// Which is the smallest i where (i - count_filled_up_to_i) > k
		left, right := 0, n-1
		for left < right {
			mid := (left + right) / 2
			filledCount := queryBIT(mid)
			missingCount := (mid + 1) - filledCount
			if missingCount < k+1 {
				left = mid + 1
			} else {
				right = mid
			}
		}

		result[k] = left + 1 // Convert to 1-indexed
	}

	return result
}`,
    hints: [
      'Use a Fenwick Tree to track how many numbers have been filled up to each position.',
      'For k-th missing number, binary search: find smallest position i where (i - filled_count[i]) >= k.',
      'At position i, count of missing numbers = (i+1) - filled_count[i].',
      'When all n numbers are filled (at step n), there are no more missing numbers.',
      'Time: O(n log^2 n) (n steps * log n binary search * log n BIT query).'
    ],
    testCode: `package main

import "testing"

func TestFindKthMissing(t *testing.T) {
	tests := []struct {
		name      string
		n         int
		positions []int
		want      []int
	}{
		{
			name:      "simple",
			n:         3,
			positions: []int{1, 3, 2},
			want:      []int{2, 3, 0},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FindKthMissing(tt.n, tt.positions)
			if len(got) != len(tt.want) {
				t.Errorf("got %v, want %v", got, tt.want)
				return
			}
			for i, v := range got {
				if v != tt.want[i] {
					t.Errorf("got %v, want %v", got, tt.want)
					break
				}
			}
		})
	}
}
`,
    requires: ['lc_626_range_sum_query_mutable'],
    relatedProblems: [],
  },
  {
    id: 'lc_639_frequency_updates_kth_query',
    title: 'Frequency Updates and Kth Query',
    category: 'Segment Trees',
    difficulty: 'hard',
    order: 639,
    acceptanceRate: 29,
    totalAttempts: 2670,
    tags: ['Fenwick Tree', 'Frequency', 'Kth Smallest'],
    description: `Given an initial array of frequencies, support:
1. **increment(element)** - Increase frequency of element by 1
2. **getKth(k)** - Return the element with k-th highest frequency

In case of tie (same frequency), return the element with smaller value.

**Example:**
\`\`\`
freq = {a:1, b:1, c:3}
getKth(1) -> c (frequency 3)
getKth(2) -> a or b (tie at frequency 1, return a)
increment(a)  -> freq = {a:2, b:1, c:3}
getKth(2) -> a (now has frequency 2)
\`\`\`

**Constraints:**
- At most 10^4 operations
- Elements are in range [1, 10^4]
- Frequencies start in range [1, 100]`,
    code: `package main

import "sort"

type FrequencyQueryKth struct {
	frequency map[int]int // element -> frequency
	maxFreq   int
}

func NewFrequencyQueryKth() *FrequencyQueryKth {
	return &FrequencyQueryKth{
		frequency: make(map[int]int),
		maxFreq:   0,
	}
}

func (fq *FrequencyQueryKth) Increment(element int) {
	fq.frequency[element]++
	if fq.frequency[element] > fq.maxFreq {
		fq.maxFreq = fq.frequency[element]
	}
}

func (fq *FrequencyQueryKth) GetKth(k int) int {
	// Collect all elements and sort by (freq desc, element asc)
	type eleFreq struct {
		element int
		freq    int
	}

	arr := make([]eleFreq, 0, len(fq.frequency))
	for ele, freq := range fq.frequency {
		arr = append(arr, eleFreq{ele, freq})
	}

	sort.Slice(arr, func(i, j int) bool {
		if arr[i].freq != arr[j].freq {
			return arr[i].freq > arr[j].freq
		}
		return arr[i].element < arr[j].element
	})

	return arr[k-1].element
}`,
    solution: `package main

import "sort"

type FrequencyQueryKth struct {
	frequency map[int]int // element -> frequency
	maxFreq   int
}

func NewFrequencyQueryKth() *FrequencyQueryKth {
	return &FrequencyQueryKth{
		frequency: make(map[int]int),
		maxFreq:   0,
	}
}

func (fq *FrequencyQueryKth) Increment(element int) {
	fq.frequency[element]++
	if fq.frequency[element] > fq.maxFreq {
		fq.maxFreq = fq.frequency[element]
	}
}

func (fq *FrequencyQueryKth) GetKth(k int) int {
	// Collect all elements and sort by (freq desc, element asc)
	type eleFreq struct {
		element int
		freq    int
	}

	arr := make([]eleFreq, 0, len(fq.frequency))
	for ele, freq := range fq.frequency {
		arr = append(arr, eleFreq{ele, freq})
	}

	sort.Slice(arr, func(i, j int) bool {
		if arr[i].freq != arr[j].freq {
			return arr[i].freq > arr[j].freq
		}
		return arr[i].element < arr[j].element
	})

	return arr[k-1].element
}`,
    hints: [
      'Maintain a frequency map: element -> current frequency.',
      'Increment operation simply increments the frequency counter.',
      'GetKth operation: sort by (frequency descending, element ascending) and return the k-th element.',
      'For production: could optimize with a balanced BST or segment tree tracking (freq, element) pairs.',
    ],
    testCode: `package main

import "testing"

func TestFrequencyQueryKth(t *testing.T) {
	fq := NewFrequencyQueryKth()

	fq.Increment(1)
	fq.Increment(1)
	fq.Increment(2)
	fq.Increment(3)

	kth1 := fq.GetKth(1)
	if kth1 != 1 {
		t.Errorf("GetKth(1) = %d, want 1", kth1)
	}

	kth2 := fq.GetKth(2)
	if kth2 != 2 {
		t.Errorf("GetKth(2) = %d, want 2", kth2)
	}
}
`,
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_632_smallest_range_covering_elements_from_k_lists',
    title: 'Smallest Range Covering Elements from K Lists',
    category: 'Heap',
    difficulty: 'hard',
    order: 632,
    acceptanceRate: 42,
    totalAttempts: 2200,
    tags: ['Heap', 'K Lists', 'Range'],
    description: `Given k lists of sorted integers, find the smallest range that includes at least one element from each list.

**Example:**
\`\`\`
nums = [[4,10,15,24,26], [0,9,12,20], [5,18,22,30]]
Output: [20,24]
Explanation: [20,24] is the smallest range that includes at least one element from each list.
\`\`\`

**Constraints:**
- 1 <= nums.length <= 3 * 10^4
- -10^5 <= nums[i] <= 10^5
- Multiple updates and range queries interleaved`,
    code: `package main

type SlidingWindowSum struct {
	tree []int
	nums []int
	n    int
}

func NewSlidingWindowSum(nums []int) *SlidingWindowSum {
	n := len(nums)
	tree := make([]int, n+1)

	sws := &SlidingWindowSum{
		tree: tree,
		nums: make([]int, n),
		n:    n,
	}

	copy(sws.nums, nums)

	// Initialize tree
	for i := 0; i < n; i++ {
		sws.updateBIT(i+1, nums[i])
	}

	return sws
}

func (sws *SlidingWindowSum) updateBIT(idx int, delta int) {
	for idx <= sws.n {
		sws.tree[idx] += delta
		idx += idx & (-idx)
	}
}

func (sws *SlidingWindowSum) queryBIT(idx int) int {
	if idx < 0 {
		return 0
	}
	sum := 0
	for idx > 0 {
		sum += sws.tree[idx]
		idx -= idx & (-idx)
	}
	return sum
}

func (sws *SlidingWindowSum) Update(index int, val int) {
	delta := val - sws.nums[index]
	sws.nums[index] = val
	sws.updateBIT(index+1, delta)
}

func (sws *SlidingWindowSum) SumRange(left int, right int) int {
	rightSum := sws.queryBIT(right + 1)
	leftSum := 0
	if left > 0 {
		leftSum = sws.queryBIT(left)
	}
	return rightSum - leftSum
}`,
    solution: `package main

type SlidingWindowSum struct {
	tree []int
	nums []int
	n    int
}

func NewSlidingWindowSum(nums []int) *SlidingWindowSum {
	n := len(nums)
	tree := make([]int, n+1)

	sws := &SlidingWindowSum{
		tree: tree,
		nums: make([]int, n),
		n:    n,
	}

	copy(sws.nums, nums)

	// Initialize tree
	for i := 0; i < n; i++ {
		sws.updateBIT(i+1, nums[i])
	}

	return sws
}

func (sws *SlidingWindowSum) updateBIT(idx int, delta int) {
	for idx <= sws.n {
		sws.tree[idx] += delta
		idx += idx & (-idx)
	}
}

func (sws *SlidingWindowSum) queryBIT(idx int) int {
	if idx < 0 {
		return 0
	}
	sum := 0
	for idx > 0 {
		sum += sws.tree[idx]
		idx -= idx & (-idx)
	}
	return sum
}

func (sws *SlidingWindowSum) Update(index int, val int) {
	delta := val - sws.nums[index]
	sws.nums[index] = val
	sws.updateBIT(index+1, delta)
}

func (sws *SlidingWindowSum) SumRange(left int, right int) int {
	rightSum := sws.queryBIT(right + 1)
	leftSum := 0
	if left > 0 {
		leftSum = sws.queryBIT(left)
	}
	return rightSum - leftSum
}`,
    hints: [
      'This is essentially the 1D Range Sum Query problem solved with Fenwick Tree.',
      'Each update: calculate delta and propagate through BIT in O(log n).',
      'Each query: compute prefixSum(right) - prefixSum(left - 1) in O(log n).',
      'The "sliding window" aspect refers to arbitrary range queries, not necessarily sequential movement.',
      'Combined with potential updates, Fenwick Tree outperforms naive O(n) approach.'
    ],
    requires: ['lc_626_range_sum_query_mutable'],
    relatedProblems: [],
  },
]
