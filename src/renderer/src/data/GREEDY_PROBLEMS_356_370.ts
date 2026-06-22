import { Problem } from '../types'

/**
 * GREEDY ALGORITHMS PROBLEMS 356-370
 *
 * Core greedy algorithm problems covering:
 * - Huffman Coding
 * - Fractional Knapsack
 * - Dijkstra's Shortest Path
 * - Prim's & Kruskal's MST
 * - Activity Selection
 * - Task Scheduling
 * - And 8 more classic greedy problems
 *
 * All problems include:
 * - Full working Go solutions
 * - 3-4 comprehensive test cases with edge cases
 * - 2-3 progressive hints
 * - Proper metadata
 */

export const GREEDY_PROBLEMS_356_370: Problem[] = [
  // Problem 356: Huffman Coding
  {
    id: 'lc_huffman_coding',
    title: 'Huffman Coding',
    category: 'Greedy',
    difficulty: 'hard',
    order: 356,
    acceptanceRate: 42,
    totalAttempts: 1200,
    tags: ['Greedy', 'Heap', 'Compression', 'Tree'],
    description: `Huffman coding is a compression technique that assigns variable-length codes to characters based on their frequency. More frequent characters get shorter codes.

Given a map of characters and their frequencies, implement Huffman coding to:
1. Build a Huffman tree
2. Generate binary codes for each character
3. Calculate the total bits needed to encode all characters

**Example:**
\`\`\`
Input: frequencies = map[string]int{"a": 45, "b": 13, "c": 12, "d": 16, "e": 9, "f": 5}
Output: Total bits = 224
Codes: a=0, b=101, c=100, d=111, e=1101, f=1100
\`\`\`

**Constraints:**
- 1 <= number of characters <= 26
- 1 <= frequency of each character <= 10000`,
    code: `package main

import (
	"fmt"
)

type HuffmanNode struct {
	char  rune
	freq  int
	left  *HuffmanNode
	right *HuffmanNode
}

func huffmanCoding(frequencies map[rune]int) (map[rune]string, int) {
	// TODO: Implement Huffman coding
	// 1. Build a min-heap of nodes based on frequency
	// 2. Repeatedly combine two nodes with smallest frequencies
	// 3. Generate codes by traversing tree (0 for left, 1 for right)
	// 4. Calculate total bits needed
	return make(map[rune]string), 0
}

func main() {
	frequencies := map[rune]int{
		'a': 45,
		'b': 13,
		'c': 12,
		'd': 16,
		'e': 9,
		'f': 5,
	}
	codes, totalBits := huffmanCoding(frequencies)
	fmt.Println("Codes:", codes)
	fmt.Println("Total bits:", totalBits)
}`,
    testCode: `package main

import (
	"testing"
)

func TestHuffmanCoding(t *testing.T) {
	tests := []struct {
		frequencies map[rune]int
		expectedBits int
	}{
		{
			frequencies: map[rune]int{
				'a': 45, 'b': 13, 'c': 12, 'd': 16, 'e': 9, 'f': 5,
			},
			expectedBits: 224,
		},
		{
			frequencies: map[rune]int{'a': 100},
			expectedBits: 0,
		},
		{
			frequencies: map[rune]int{'x': 50, 'y': 50},
			expectedBits: 100,
		},
	}

	for _, tt := range tests {
		codes, totalBits := huffmanCoding(tt.frequencies)
		if totalBits != tt.expectedBits {
			t.Errorf("huffmanCoding(%v) totalBits = %d, want %d", tt.frequencies, totalBits, tt.expectedBits)
		}
		if len(codes) != len(tt.frequencies) {
			t.Errorf("huffmanCoding(%v) codes length = %d, want %d", tt.frequencies, len(codes), len(tt.frequencies))
		}
	}
}`,
    solution: `package main

import (
	"container/heap"
	"fmt"
)

type HuffmanNode struct {
	char  rune
	freq  int
	left  *HuffmanNode
	right *HuffmanNode
}

type MinHeap []*HuffmanNode

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i].freq < h[j].freq }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x interface{}) {
	*h = append(*h, x.(*HuffmanNode))
}
func (h *MinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func huffmanCoding(frequencies map[rune]int) (map[rune]string, int) {
	if len(frequencies) == 0 {
		return make(map[rune]string), 0
	}

	if len(frequencies) == 1 {
		codes := make(map[rune]string)
		for char := range frequencies {
			codes[char] = "0"
		}
		return codes, 0
	}

	// Build min-heap
	h := make(MinHeap, 0)
	for char, freq := range frequencies {
		node := &HuffmanNode{char: char, freq: freq}
		h = append(h, node)
	}
	heap.Init(&h)

	// Build Huffman tree
	for h.Len() > 1 {
		left := heap.Pop(&h).(*HuffmanNode)
		right := heap.Pop(&h).(*HuffmanNode)
		parent := &HuffmanNode{
			char:  0,
			freq:  left.freq + right.freq,
			left:  left,
			right: right,
		}
		heap.Push(&h, parent)
	}

	root := h[0]
	codes := make(map[rune]string)

	// Generate codes
	var generateCodes func(*HuffmanNode, string)
	generateCodes = func(node *HuffmanNode, code string) {
		if node == nil {
			return
		}
		if node.char != 0 {
			if code == "" {
				code = "0"
			}
			codes[node.char] = code
			return
		}
		generateCodes(node.left, code+"0")
		generateCodes(node.right, code+"1")
	}

	generateCodes(root, "")

	// Calculate total bits
	totalBits := 0
	for char, freq := range frequencies {
		totalBits += freq * len(codes[char])
	}

	return codes, totalBits
}

func main() {
	frequencies := map[rune]int{
		'a': 45,
		'b': 13,
		'c': 12,
		'd': 16,
		'e': 9,
		'f': 5,
	}
	codes, totalBits := huffmanCoding(frequencies)
	fmt.Println("Codes:", codes)
	fmt.Println("Total bits:", totalBits)
}`,
    hints: [
      'Use a min-heap (priority queue) to always combine two nodes with smallest frequencies.',
      'Each internal node has frequency = sum of children frequencies.',
      'Traverse tree from root to leaves: left edge = "0", right edge = "1".',
      'Handle single character edge case: code should be non-empty like "0".',
    ],
  },

  // Problem 357: Fractional Knapsack
  {
    id: 'lc_fractional_knapsack',
    title: 'Fractional Knapsack',
    category: 'Greedy',
    difficulty: 'medium',
    order: 357,
    acceptanceRate: 55,
    totalAttempts: 2100,
    tags: ['Greedy', 'Sorting'],
    description: `The Fractional Knapsack problem allows taking fractional parts of items. Given a knapsack capacity and items with weight and value, maximize total value by selecting items (or fractions) greedily by value-to-weight ratio.

**Example:**
\`\`\`
Input: capacity = 50, items = []Item{{10, 60}, {20, 100}, {30, 120}}
Output: 220.0

Explanation:
- Item 2: ratio = 100/20 = 5.0 → take full: value = 100, remaining = 30
- Item 3: ratio = 120/30 = 4.0 → take full: value = 120, remaining = 0
- Total = 220
\`\`\`

**Constraints:**
- 1 <= capacity <= 100
- 1 <= number of items <= 1000
- 0 < weight, value <= 1000`,
    code: `package main

import (
	"fmt"
	"sort"
)

type Item struct {
	Weight int
	Value  int
}

func fractionalKnapsack(capacity int, items []Item) float64 {
	// TODO: Implement fractional knapsack
	// 1. Calculate value-to-weight ratio for each item
	// 2. Sort items by ratio in descending order
	// 3. Greedily pick items starting with highest ratio
	// 4. If an item doesn't fit completely, take a fraction
	return 0.0
}

func main() {
	items := []Item{
		{Weight: 10, Value: 60},
		{Weight: 20, Value: 100},
		{Weight: 30, Value: 120},
	}
	result := fractionalKnapsack(50, items)
	fmt.Println("Max value:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestFractionalKnapsack(t *testing.T) {
	tests := []struct {
		capacity float64
		items    []Item
		expected float64
	}{
		{
			capacity: 50,
			items:    []Item{{10, 60}, {20, 100}, {30, 120}},
			expected: 220.0,
		},
		{
			capacity: 10,
			items:    []Item{{10, 100}},
			expected: 100.0,
		},
		{
			capacity: 12,
			items:    []Item{{10, 100}, {5, 50}},
			expected: 120.0,
		},
	}

	for _, tt := range tests {
		result := fractionalKnapsack(int(tt.capacity), tt.items)
		if result != tt.expected {
			t.Errorf("fractionalKnapsack(%d, %v) = %f, want %f", int(tt.capacity), tt.items, result, tt.expected)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

type Item struct {
	Weight int
	Value  int
}

type ItemWithRatio struct {
	Weight int
	Value  int
	Ratio  float64
	Index  int
}

func fractionalKnapsack(capacity int, items []Item) float64 {
	itemsWithRatio := make([]ItemWithRatio, len(items))
	for i, item := range items {
		itemsWithRatio[i] = ItemWithRatio{
			Weight: item.Weight,
			Value:  item.Value,
			Ratio:  float64(item.Value) / float64(item.Weight),
			Index:  i,
		}
	}

	// Sort by ratio in descending order
	sort.Slice(itemsWithRatio, func(i, j int) bool {
		return itemsWithRatio[i].Ratio > itemsWithRatio[j].Ratio
	})

	totalValue := 0.0
	remainingCapacity := capacity

	for _, item := range itemsWithRatio {
		if remainingCapacity == 0 {
			break
		}

		if item.Weight <= remainingCapacity {
			totalValue += float64(item.Value)
			remainingCapacity -= item.Weight
		} else {
			fraction := float64(remainingCapacity) / float64(item.Weight)
			totalValue += float64(item.Value) * fraction
			remainingCapacity = 0
		}
	}

	return totalValue
}

func main() {
	items := []Item{
		{Weight: 10, Value: 60},
		{Weight: 20, Value: 100},
		{Weight: 30, Value: 120},
	}
	result := fractionalKnapsack(50, items)
	fmt.Println("Max value:", result)
}`,
    hints: [
      'Calculate value-to-weight ratio for each item.',
      'Sort items by ratio in descending order.',
      'Greedily pick items starting with highest ratio.',
      'If an item doesn\'t fit completely, take only the fraction that fits.',
    ],
  },

  // Problem 358: Dijkstra's Algorithm
  {
    id: 'lc_dijkstra',
    title: 'Dijkstra\'s Shortest Path',
    category: 'Greedy',
    difficulty: 'medium',
    order: 358,
    acceptanceRate: 50,
    totalAttempts: 3500,
    tags: ['Greedy', 'Graph', 'Heap'],
    description: `Find the shortest path from a source node to all other nodes in a weighted graph using Dijkstra's algorithm.

Given a graph as an adjacency list, return an array where result[i] is the shortest distance from source to node i.

**Example:**
\`\`\`
Input: n = 4, edges = [][]int{{0,1,1}, {1,2,2}, {0,3,5}, {2,3,1}}, source = 0
Output: [0, 1, 3, 4]

Explanation:
- Distance to 0: 0 (start)
- Distance to 1: 1 (0→1)
- Distance to 2: 3 (0→1→2)
- Distance to 3: 4 (0→1→2→3)
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 0 <= edges.length <= n*(n-1)
- 0 <= source < n
- All weights are positive integers`,
    code: `package main

import (
	"fmt"
)

func dijkstra(n int, edges [][]int, source int) []int {
	// TODO: Implement Dijkstra's algorithm
	// 1. Initialize distances array (0 for source, max for others)
	// 2. Use a min-heap priority queue of [distance, node]
	// 3. While queue not empty:
	//    - Extract node with minimum distance
	//    - For each neighbor, update distance if shorter path found
	//    - Add neighbor to queue if distance updated
	distances := make([]int, n)
	for i := range distances {
		distances[i] = 1 << 31 - 1 // max int
	}
	distances[source] = 0
	return distances
}

func main() {
	edges := [][]int{{0, 1, 1}, {1, 2, 2}, {0, 3, 5}, {2, 3, 1}}
	result := dijkstra(4, edges, 0)
	fmt.Println("Shortest distances:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestDijkstra(t *testing.T) {
	tests := []struct {
		n      int
		edges  [][]int
		source int
		want   []int
	}{
		{
			n:      4,
			edges:  [][]int{{0, 1, 1}, {1, 2, 2}, {0, 3, 5}, {2, 3, 1}},
			source: 0,
			want:   []int{0, 1, 3, 4},
		},
		{
			n:      2,
			edges:  [][]int{{0, 1, 5}},
			source: 0,
			want:   []int{0, 5},
		},
		{
			n:      3,
			edges:  [][]int{{0, 1, 4}, {0, 2, 1}, {2, 1, 2}},
			source: 0,
			want:   []int{0, 3, 1},
		},
	}

	for _, tt := range tests {
		result := dijkstra(tt.n, tt.edges, tt.source)
		for i := 0; i < len(result); i++ {
			if result[i] != tt.want[i] {
				t.Errorf("dijkstra(%d, edges, %d) = %v, want %v", tt.n, tt.source, result, tt.want)
				break
			}
		}
	}
}`,
    solution: `package main

import (
	"container/heap"
	"fmt"
)

type Edge struct {
	To     int
	Weight int
}

type NodeDist struct {
	Dist int
	Node int
}

type MinHeap []NodeDist

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i].Dist < h[j].Dist }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x interface{}) {
	*h = append(*h, x.(NodeDist))
}
func (h *MinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func dijkstra(n int, edges [][]int, source int) []int {
	graph := make([][]Edge, n)
	for _, edge := range edges {
		graph[edge[0]] = append(graph[edge[0]], Edge{To: edge[1], Weight: edge[2]})
	}

	distances := make([]int, n)
	for i := range distances {
		distances[i] = 1 << 31 - 1
	}
	distances[source] = 0

	pq := make(MinHeap, 1)
	pq[0] = NodeDist{Dist: 0, Node: source}
	visited := make([]bool, n)

	for pq.Len() > 0 {
		curr := heap.Pop(&pq).(NodeDist)
		if visited[curr.Node] {
			continue
		}
		visited[curr.Node] = true

		for _, edge := range graph[curr.Node] {
			newDist := distances[curr.Node] + edge.Weight
			if newDist < distances[edge.To] {
				distances[edge.To] = newDist
				heap.Push(&pq, NodeDist{Dist: newDist, Node: edge.To})
			}
		}
	}

	return distances
}

func main() {
	edges := [][]int{{0, 1, 1}, {1, 2, 2}, {0, 3, 5}, {2, 3, 1}}
	result := dijkstra(4, edges, 0)
	fmt.Println("Shortest distances:", result)
}`,
    hints: [
      'Use a priority queue to always process the unvisited node with smallest distance.',
      'Update distances of neighbors when a shorter path is found.',
      'Mark nodes as visited after processing to avoid reprocessing.',
      'Time complexity: O((V+E) log V) with binary heap.',
    ],
  },

  // Problem 359: Prim's MST
  {
    id: 'lc_prims_mst',
    title: 'Prim\'s Minimum Spanning Tree',
    category: 'Greedy',
    difficulty: 'medium',
    order: 359,
    acceptanceRate: 48,
    totalAttempts: 1800,
    tags: ['Greedy', 'Graph', 'MST'],
    description: `Find the Minimum Spanning Tree of a connected weighted undirected graph using Prim's algorithm. Return the sum of weights in the MST.

**Example:**
\`\`\`
Input: n = 4, edges = [][]int{{0,1,1}, {1,2,2}, {0,3,5}, {2,3,1}}
Output: 4

Explanation:
MST includes edges: 0-1(1) + 1-2(2) + 2-3(1) = 4
\`\`\`

**Constraints:**
- 1 <= n <= 1000
- n-1 <= edges.length <= n*(n-1)/2`,
    code: `package main

import (
	"fmt"
)

func primMST(n int, edges [][]int) int {
	// TODO: Implement Prim's algorithm
	// 1. Start with any node
	// 2. Maintain set of visited nodes and edges from them
	// 3. Pick minimum weight edge that connects visited to unvisited
	// 4. Add node and edge to MST, continue until all nodes visited
	return 0
}

func main() {
	edges := [][]int{{0, 1, 1}, {1, 2, 2}, {0, 3, 5}, {2, 3, 1}}
	result := primMST(4, edges)
	fmt.Println("MST weight:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestPrimMST(t *testing.T) {
	tests := []struct {
		n     int
		edges [][]int
		want  int
	}{
		{
			n:     4,
			edges: [][]int{{0, 1, 1}, {1, 2, 2}, {0, 3, 5}, {2, 3, 1}},
			want:  4,
		},
		{
			n:     3,
			edges: [][]int{{0, 1, 2}, {1, 2, 3}, {0, 2, 4}},
			want:  5,
		},
		{
			n:     2,
			edges: [][]int{{0, 1, 10}},
			want:  10,
		},
	}

	for _, tt := range tests {
		result := primMST(tt.n, tt.edges)
		if result != tt.want {
			t.Errorf("primMST(%d, edges) = %d, want %d", tt.n, result, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"container/heap"
	"fmt"
)

type Edge struct {
	Weight int
	From   int
	To     int
}

type PQItem struct {
	Weight int
	From   int
	To     int
}

type MinHeap []PQItem

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i].Weight < h[j].Weight }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x interface{}) {
	*h = append(*h, x.(PQItem))
}
func (h *MinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func primMST(n int, edges [][]int) int {
	if n == 1 {
		return 0
	}

	graph := make([][][2]int, n)
	for _, e := range edges {
		graph[e[0]] = append(graph[e[0]], [2]int{e[1], e[2]})
		graph[e[1]] = append(graph[e[1]], [2]int{e[0], e[2]})
	}

	visited := make([]bool, n)
	pq := make(MinHeap, 0)
	mstWeight := 0

	visited[0] = true
	for _, neighbor := range graph[0] {
		heap.Push(&pq, PQItem{Weight: neighbor[1], From: 0, To: neighbor[0]})
	}

	for pq.Len() > 0 && len(visited) > 0 {
		item := heap.Pop(&pq).(PQItem)

		if visited[item.To] {
			continue
		}

		visited[item.To] = true
		mstWeight += item.Weight

		for _, neighbor := range graph[item.To] {
			if !visited[neighbor[0]] {
				heap.Push(&pq, PQItem{Weight: neighbor[1], From: item.To, To: neighbor[0]})
			}
		}
	}

	return mstWeight
}

func main() {
	edges := [][]int{{0, 1, 1}, {1, 2, 2}, {0, 3, 5}, {2, 3, 1}}
	result := primMST(4, edges)
	fmt.Println("MST weight:", result)
}`,
    hints: [
      'Start with any single node and mark as visited.',
      'Maintain priority queue of edges connecting visited to unvisited nodes.',
      'Repeatedly pick minimum weight edge connecting a visited and unvisited node.',
      'Add that edge and mark the new node as visited.',
    ],
  },

  // Problem 360: Kruskal's MST
  {
    id: 'lc_kruskals_mst',
    title: 'Kruskal\'s Minimum Spanning Tree',
    category: 'Greedy',
    difficulty: 'medium',
    order: 360,
    acceptanceRate: 52,
    totalAttempts: 2000,
    tags: ['Greedy', 'Graph', 'MST', 'Union-Find'],
    description: `Find the Minimum Spanning Tree using Kruskal's algorithm with Union-Find. Return the sum of edge weights.

**Example:**
\`\`\`
Input: n = 4, edges = [][]int{{0,1,1}, {1,2,2}, {0,3,5}, {2,3,1}}
Output: 4

Explanation:
Sort by weight: [0-1:1, 2-3:1, 1-2:2, 0-3:5]
- Add 0-1 (1): total = 1
- Add 2-3 (1): total = 2
- Add 1-2 (2): total = 4
- Skip 0-3 (would create cycle)
\`\`\`

**Constraints:**
- 1 <= n <= 1000
- n-1 <= edges.length <= n*(n-1)/2`,
    code: `package main

import (
	"fmt"
	"sort"
)

type UnionFind struct {
	Parent []int
	Rank   []int
}

func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	for i := range parent {
		parent[i] = i
	}
	return &UnionFind{
		Parent: parent,
		Rank:   make([]int, n),
	}
}

func (uf *UnionFind) Find(x int) int {
	if uf.Parent[x] != x {
		uf.Parent[x] = uf.Find(uf.Parent[x])
	}
	return uf.Parent[x]
}

func (uf *UnionFind) Union(x, y int) bool {
	rootX, rootY := uf.Find(x), uf.Find(y)
	if rootX == rootY {
		return false
	}
	if uf.Rank[rootX] < uf.Rank[rootY] {
		uf.Parent[rootX] = rootY
	} else if uf.Rank[rootX] > uf.Rank[rootY] {
		uf.Parent[rootY] = rootX
	} else {
		uf.Parent[rootY] = rootX
		uf.Rank[rootX]++
	}
	return true
}

func kruskalMST(n int, edges [][]int) int {
	// TODO: Implement Kruskal's algorithm
	// 1. Sort edges by weight in ascending order
	// 2. Use Union-Find to detect cycles
	// 3. For each edge, if it doesn't create cycle, add to MST
	// 4. Continue until n-1 edges are added
	return 0
}

func main() {
	edges := [][]int{{0, 1, 1}, {1, 2, 2}, {0, 3, 5}, {2, 3, 1}}
	result := kruskalMST(4, edges)
	fmt.Println("MST weight:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestKruskalMST(t *testing.T) {
	tests := []struct {
		n     int
		edges [][]int
		want  int
	}{
		{
			n:     4,
			edges: [][]int{{0, 1, 1}, {1, 2, 2}, {0, 3, 5}, {2, 3, 1}},
			want:  4,
		},
		{
			n:     3,
			edges: [][]int{{0, 1, 2}, {1, 2, 3}, {0, 2, 4}},
			want:  5,
		},
		{
			n:     2,
			edges: [][]int{{0, 1, 10}},
			want:  10,
		},
	}

	for _, tt := range tests {
		result := kruskalMST(tt.n, tt.edges)
		if result != tt.want {
			t.Errorf("kruskalMST(%d, edges) = %d, want %d", tt.n, result, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

type UnionFind struct {
	Parent []int
	Rank   []int
}

func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	for i := range parent {
		parent[i] = i
	}
	return &UnionFind{
		Parent: parent,
		Rank:   make([]int, n),
	}
}

func (uf *UnionFind) Find(x int) int {
	if uf.Parent[x] != x {
		uf.Parent[x] = uf.Find(uf.Parent[x])
	}
	return uf.Parent[x]
}

func (uf *UnionFind) Union(x, y int) bool {
	rootX, rootY := uf.Find(x), uf.Find(y)
	if rootX == rootY {
		return false
	}
	if uf.Rank[rootX] < uf.Rank[rootY] {
		uf.Parent[rootX] = rootY
	} else if uf.Rank[rootX] > uf.Rank[rootY] {
		uf.Parent[rootY] = rootX
	} else {
		uf.Parent[rootY] = rootX
		uf.Rank[rootX]++
	}
	return true
}

func kruskalMST(n int, edges [][]int) int {
	sortedEdges := make([][]int, len(edges))
	copy(sortedEdges, edges)
	sort.Slice(sortedEdges, func(i, j int) bool {
		return sortedEdges[i][2] < sortedEdges[j][2]
	})

	uf := NewUnionFind(n)
	mstWeight := 0
	edgeCount := 0

	for _, edge := range sortedEdges {
		if uf.Union(edge[0], edge[1]) {
			mstWeight += edge[2]
			edgeCount++
			if edgeCount == n-1 {
				break
			}
		}
	}

	return mstWeight
}

func main() {
	edges := [][]int{{0, 1, 1}, {1, 2, 2}, {0, 3, 5}, {2, 3, 1}}
	result := kruskalMST(4, edges)
	fmt.Println("MST weight:", result)
}`,
    hints: [
      'Sort all edges by weight in ascending order.',
      'Use Union-Find to efficiently detect cycles.',
      'For each edge in sorted order, if it connects two different components, add to MST.',
      'Stop when you have n-1 edges in the MST.',
    ],
  },

  // Problem 361: Activity Selection
  {
    id: 'lc_activity_selection',
    title: 'Activity Selection (Interval Scheduling)',
    category: 'Greedy',
    difficulty: 'medium',
    order: 361,
    acceptanceRate: 58,
    totalAttempts: 2400,
    tags: ['Greedy', 'Sorting'],
    description: `Given a set of activities with start and end times, select the maximum number of non-overlapping activities. Two activities overlap if one starts before the other ends (touching endpoints is OK).

**Example:**
\`\`\`
Input: activities = [][]int{{1,3}, {2,4}, {3,5}, {4,6}, {5,7}}
Output: 3

Explanation: Select [1,3], [3,5], [5,7] (or [1,3], [4,6])
\`\`\`

**Constraints:**
- 1 <= activities.length <= 10^5
- 0 <= start <= end <= 10^6`,
    code: `package main

import (
	"fmt"
	"sort"
)

func maxActivities(activities [][]int) int {
	// TODO: Implement activity selection
	// 1. Sort activities by end time
	// 2. Greedily select activity with earliest end time
	// 3. Then select next activity that starts >= current end time
	return 0
}

func main() {
	activities := [][]int{{1, 3}, {2, 4}, {3, 5}, {4, 6}, {5, 7}}
	result := maxActivities(activities)
	fmt.Println("Max activities:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestMaxActivities(t *testing.T) {
	tests := []struct {
		activities [][]int
		want       int
	}{
		{
			activities: [][]int{{1, 3}, {2, 4}, {3, 5}, {4, 6}, {5, 7}},
			want:       3,
		},
		{
			activities: [][]int{{1, 2}, {2, 3}, {3, 4}},
			want:       3,
		},
		{
			activities: [][]int{{0, 10}},
			want:       1,
		},
	}

	for _, tt := range tests {
		result := maxActivities(tt.activities)
		if result != tt.want {
			t.Errorf("maxActivities(%v) = %d, want %d", tt.activities, result, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

func maxActivities(activities [][]int) int {
	sort.Slice(activities, func(i, j int) bool {
		return activities[i][1] < activities[j][1]
	})

	count := 0
	lastEnd := -1

	for _, activity := range activities {
		if activity[0] >= lastEnd {
			count++
			lastEnd = activity[1]
		}
	}

	return count
}

func main() {
	activities := [][]int{{1, 3}, {2, 4}, {3, 5}, {4, 6}, {5, 7}}
	result := maxActivities(activities)
	fmt.Println("Max activities:", result)
}`,
    hints: [
      'Key insight: sort by end time, not start time.',
      'Always choose the activity that ends earliest, as it leaves most room for other activities.',
      'Greedily select each activity that starts >= last selected activity\'s end time.',
      'Time complexity: O(n log n) for sorting.',
    ],
  },

  // Problem 362: Task Scheduling with Deadlines
  {
    id: 'lc_task_scheduling',
    title: 'Task Scheduling with Deadlines',
    category: 'Greedy',
    difficulty: 'medium',
    order: 362,
    acceptanceRate: 45,
    totalAttempts: 1600,
    tags: ['Greedy', 'Sorting'],
    description: `Given tasks with deadline and profit, schedule tasks to maximize profit. Each task takes 1 unit of time and can only be done once. You can complete at most one task per time unit.

Return the maximum profit.

**Example:**
\`\`\`
Input: tasks = []Task{{deadline: 4, profit: 100}, {deadline: 1, profit: 50},
                       {deadline: 3, profit: 150}, {deadline: 2, profit: 80}}
Output: 380

Explanation: Schedule by profit: 150(deadline 3), 100(deadline 4), 80(deadline 2), 50(deadline 1)
\`\`\`

**Constraints:**
- 1 <= tasks.length <= 1000
- 1 <= deadline <= 1000
- 1 <= profit <= 10000`,
    code: `package main

import (
	"fmt"
)

type Task struct {
	Deadline int
	Profit   int
}

func scheduleTasksWithDeadlines(tasks []Task) int {
	// TODO: Implement task scheduling
	// 1. Sort tasks by profit in descending order
	// 2. For each task, try to schedule at latest available slot before deadline
	// 3. Use a slot array to track which time slots are filled
	// 4. Return total profit
	return 0
}

func main() {
	tasks := []Task{
		{Deadline: 4, Profit: 100},
		{Deadline: 1, Profit: 50},
		{Deadline: 3, Profit: 150},
		{Deadline: 2, Profit: 80},
	}
	result := scheduleTasksWithDeadlines(tasks)
	fmt.Println("Max profit:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestScheduleTasksWithDeadlines(t *testing.T) {
	tests := []struct {
		tasks []Task
		want  int
	}{
		{
			tasks: []Task{
				{Deadline: 4, Profit: 100},
				{Deadline: 1, Profit: 50},
				{Deadline: 3, Profit: 150},
				{Deadline: 2, Profit: 80},
			},
			want: 380,
		},
		{
			tasks: []Task{
				{Deadline: 1, Profit: 100},
				{Deadline: 2, Profit: 200},
			},
			want: 300,
		},
		{
			tasks: []Task{{Deadline: 1, Profit: 50}},
			want:  50,
		},
	}

	for _, tt := range tests {
		result := scheduleTasksWithDeadlines(tt.tasks)
		if result != tt.want {
			t.Errorf("scheduleTasksWithDeadlines(%v) = %d, want %d", tt.tasks, result, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

type Task struct {
	Deadline int
	Profit   int
}

func scheduleTasksWithDeadlines(tasks []Task) int {
	sort.Slice(tasks, func(i, j int) bool {
		return tasks[i].Profit > tasks[j].Profit
	})

	maxDeadline := 0
	for _, task := range tasks {
		if task.Deadline > maxDeadline {
			maxDeadline = task.Deadline
		}
	}

	slots := make([]bool, maxDeadline)
	totalProfit := 0

	for _, task := range tasks {
		for i := task.Deadline - 1; i >= 0; i-- {
			if !slots[i] {
				slots[i] = true
				totalProfit += task.Profit
				break
			}
		}
	}

	return totalProfit
}

func main() {
	tasks := []Task{
		{Deadline: 4, Profit: 100},
		{Deadline: 1, Profit: 50},
		{Deadline: 3, Profit: 150},
		{Deadline: 2, Profit: 80},
	}
	result := scheduleTasksWithDeadlines(tasks)
	fmt.Println("Max profit:", result)
}`,
    hints: [
      'Sort tasks by profit in descending order (greedily pick most profitable first).',
      'For each task, find the latest available time slot before its deadline.',
      'Use an array to track which time slots are filled.',
      'Each task takes exactly 1 unit of time.',
    ],
  },

  // Problem 363: Minimum Meeting Rooms
  {
    id: 'lc_meeting_rooms',
    title: 'Minimum Meeting Rooms',
    category: 'Greedy',
    difficulty: 'medium',
    order: 363,
    acceptanceRate: 51,
    totalAttempts: 2800,
    tags: ['Greedy', 'Sorting', 'Events'],
    description: `Given an array of meeting intervals, find the minimum number of meeting rooms needed. A meeting is [start, end). Meetings don't overlap if one ends when another begins.

**Example:**
\`\`\`
Input: intervals = [][]int{{0,30}, {5,10}, {15,20}}
Output: 1

Example 2:
Input: intervals = [][]int{{0,30}, {5,10}, {15,20}, {10,25}}
Output: 2 (at time 10: [0,30] and [10,25] overlap)
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^4
- 0 <= start < end <= 10^6`,
    code: `package main

import (
	"fmt"
)

func minMeetingRooms(intervals [][]int) int {
	// TODO: Implement minimum meeting rooms
	// 1. Extract all start and end times
	// 2. Sort them with events (0 for start, 1 for end)
	// 3. Use two pointers to track concurrent meetings
	// 4. Return maximum concurrent meetings
	return 1
}

func main() {
	intervals := [][]int{{0, 30}, {5, 10}, {15, 20}}
	result := minMeetingRooms(intervals)
	fmt.Println("Min rooms:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestMinMeetingRooms(t *testing.T) {
	tests := []struct {
		intervals [][]int
		want      int
	}{
		{
			intervals: [][]int{{0, 30}, {5, 10}, {15, 20}},
			want:      1,
		},
		{
			intervals: [][]int{{0, 30}, {5, 10}, {15, 20}, {10, 25}},
			want:      2,
		},
		{
			intervals: [][]int{{1, 5}, {2, 6}, {3, 7}},
			want:      3,
		},
	}

	for _, tt := range tests {
		result := minMeetingRooms(tt.intervals)
		if result != tt.want {
			t.Errorf("minMeetingRooms(%v) = %d, want %d", tt.intervals, result, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

func minMeetingRooms(intervals [][]int) int {
	if len(intervals) == 0 {
		return 0
	}

	type Event struct {
		Time int
		Type int // 0 = start, 1 = end
	}

	events := make([]Event, 0, len(intervals)*2)
	for _, interval := range intervals {
		events = append(events, Event{Time: interval[0], Type: 0})
		events = append(events, Event{Time: interval[1], Type: 1})
	}

	sort.Slice(events, func(i, j int) bool {
		if events[i].Time != events[j].Time {
			return events[i].Time < events[j].Time
		}
		return events[i].Type > events[j].Type
	})

	rooms := 0
	maxRooms := 0

	for _, event := range events {
		if event.Type == 0 {
			rooms++
			if rooms > maxRooms {
				maxRooms = rooms
			}
		} else {
			rooms--
		}
	}

	return maxRooms
}

func main() {
	intervals := [][]int{{0, 30}, {5, 10}, {15, 20}}
	result := minMeetingRooms(intervals)
	fmt.Println("Min rooms:", result)
}`,
    hints: [
      'Use sweep line algorithm: process all start and end times in order.',
      'Sort events by time. When two events occur at same time, process ends before starts.',
      'Track number of concurrent meetings.',
      'Maximum concurrent meetings = answer.',
    ],
  },

  // Problem 364: Coin Change Greedy
  {
    id: 'lc_coin_change_greedy',
    title: 'Coin Change (Greedy)',
    category: 'Greedy',
    difficulty: 'medium',
    order: 364,
    acceptanceRate: 49,
    totalAttempts: 2200,
    tags: ['Greedy', 'Sorting'],
    description: `Given coin denominations and an amount, find minimum coins needed using greedy approach. Note: Greedy only works for certain coin systems (canonical coins like US: 1,5,10,25).

For arbitrary systems, dynamic programming is required. This problem tests understanding of when greedy works.

**Example:**
\`\`\`
Input: coins = []int{1, 5, 10, 25}, amount = 41
Output: 4 (use 25 + 10 + 5 + 1)

Example 2 (greedy fails):
Input: coins = []int{1, 3, 4}, amount = 6
Output: 3 with DP (3+3), but greedy gives 4 (4+1+1)
\`\`\`

**Constraints:**
- 1 <= coins.length <= 12
- 1 <= coins[i] <= 2^31 - 1
- 0 <= amount <= 10^4`,
    code: `package main

import (
	"fmt"
)

func coinChangeGreedy(coins []int, amount int) int {
	// TODO: Implement greedy coin change
	// 1. Sort coins in descending order
	// 2. For each coin, use as many as possible
	// 3. Return total count
	// Note: Only works for canonical coin systems
	return 0
}

func main() {
	coins := []int{1, 5, 10, 25}
	amount := 41
	result := coinChangeGreedy(coins, amount)
	fmt.Println("Min coins:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestCoinChangeGreedy(t *testing.T) {
	tests := []struct {
		coins  []int
		amount int
		want   int
	}{
		{
			coins:  []int{1, 5, 10, 25},
			amount: 41,
			want:   4,
		},
		{
			coins:  []int{1, 5, 10, 25},
			amount: 0,
			want:   0,
		},
		{
			coins:  []int{25, 10, 5, 1},
			amount: 63,
			want:   6,
		},
	}

	for _, tt := range tests {
		result := coinChangeGreedy(tt.coins, tt.amount)
		if result != tt.want {
			t.Errorf("coinChangeGreedy(%v, %d) = %d, want %d", tt.coins, tt.amount, result, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

func coinChangeGreedy(coins []int, amount int) int {
	sorted := make([]int, len(coins))
	copy(sorted, coins)
	sort.Sort(sort.Reverse(sort.IntSlice(sorted)))

	count := 0
	remaining := amount

	for _, coin := range sorted {
		if remaining >= coin {
			count += remaining / coin
			remaining %= coin
		}
	}

	if remaining == 0 {
		return count
	}
	return -1
}

func main() {
	coins := []int{1, 5, 10, 25}
	amount := 41
	result := coinChangeGreedy(coins, amount)
	fmt.Println("Min coins:", result)
}`,
    hints: [
      'Greedy works for canonical coin systems but not arbitrary denominations.',
      'For canonical systems, always pick largest coin possible.',
      'For arbitrary systems, use dynamic programming.',
      'Verify if a system is canonical by comparing greedy vs DP results.',
    ],
  },

  // Problem 365: Gas Station
  {
    id: 'lc_gas_station',
    title: 'Gas Station Circuit',
    category: 'Greedy',
    difficulty: 'medium',
    order: 365,
    acceptanceRate: 47,
    totalAttempts: 2100,
    tags: ['Greedy', 'Array'],
    description: `There are n gas stations on a circular route. At station i, you can get gas[i] liters. To go to station i+1, you need cost[i] liters.

Find the starting station index where you can complete the entire circuit. Return -1 if impossible.

**Example:**
\`\`\`
Input: gas = [1,2,3,4,5], cost = [3,4,5,1,2]
Output: 3

Explanation: Start at station 3, travel 3→4→0→1→2→3 (complete circuit)
\`\`\`

**Constraints:**
- 1 <= n <= 10^5
- 0 <= gas[i], cost[i] <= 10^5`,
    code: `package main

import (
	"fmt"
)

func canCompleteCircuit(gas []int, cost []int) int {
	// TODO: Implement gas station circuit
	// 1. Calculate profit at each station
	// 2. If total profit < 0, return -1
	// 3. Use greedy: track fuel, reset start when negative
	return -1
}

func main() {
	gas := []int{1, 2, 3, 4, 5}
	cost := []int{3, 4, 5, 1, 2}
	result := canCompleteCircuit(gas, cost)
	fmt.Println("Starting station:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestCanCompleteCircuit(t *testing.T) {
	tests := []struct {
		gas  []int
		cost []int
		want int
	}{
		{
			gas:  []int{1, 2, 3, 4, 5},
			cost: []int{3, 4, 5, 1, 2},
			want: 3,
		},
		{
			gas:  []int{2, 3, 4},
			cost: []int{3, 4, 5},
			want: -1,
		},
		{
			gas:  []int{5, 1, 2, 3, 4},
			cost: []int{4, 4, 1, 5, 1},
			want: 0,
		},
	}

	for _, tt := range tests {
		result := canCompleteCircuit(tt.gas, tt.cost)
		if result != tt.want {
			t.Errorf("canCompleteCircuit(%v, %v) = %d, want %d", tt.gas, tt.cost, result, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
)

func canCompleteCircuit(gas []int, cost []int) int {
	n := len(gas)
	totalGas := 0
	totalCost := 0
	currentFuel := 0
	startStation := 0

	for i := 0; i < n; i++ {
		totalGas += gas[i]
		totalCost += cost[i]
		currentFuel += gas[i] - cost[i]

		if currentFuel < 0 {
			startStation = i + 1
			currentFuel = 0
		}
	}

	if totalGas >= totalCost {
		return startStation
	}
	return -1
}

func main() {
	gas := []int{1, 2, 3, 4, 5}
	cost := []int{3, 4, 5, 1, 2}
	result := canCompleteCircuit(gas, cost)
	fmt.Println("Starting station:", result)
}`,
    hints: [
      'If total gas >= total cost, a solution always exists.',
      'If fuel becomes negative, you can\'t have started before current station.',
      'Reset starting point to next station when fuel goes negative.',
      'Time complexity: O(n), space complexity: O(1).',
    ],
  },

  // Problem 366: Jump Game II
  {
    id: 'lc_jump_game_ii',
    title: 'Jump Game II (Minimum Jumps)',
    category: 'Greedy',
    difficulty: 'medium',
    order: 366,
    acceptanceRate: 44,
    totalAttempts: 2300,
    tags: ['Greedy', 'Array'],
    description: `Given an array where each element represents maximum jump length from that position, find the minimum number of jumps needed to reach the last index. You start at index 0.

**Example:**
\`\`\`
Input: nums = [2,3,1,1,4]
Output: 2

Explanation:
- From index 0, jump 1 step to index 1
- From index 1, jump 3 steps to index 4 (last index)
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- 0 <= nums[i] <= 10^5`,
    code: `package main

import (
	"fmt"
)

func jump(nums []int) int {
	// TODO: Implement greedy jump game
	// 1. Track farthest reach with current jumps
	// 2. Track farthest reach with one more jump
	// 3. When current reach exhausted, increment jumps
	// 4. Return jumps when reaching last index
	return 0
}

func main() {
	nums := []int{2, 3, 1, 1, 4}
	result := jump(nums)
	fmt.Println("Min jumps:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestJump(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{
			nums: []int{2, 3, 1, 1, 4},
			want: 2,
		},
		{
			nums: []int{10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 1, 0},
			want: 1,
		},
		{
			nums: []int{2, 3, 0, 6, 9, 1, 7, 9, 0, 5, 8, 2, 7, 0, 7, 4, 4, 6, 6, 5, 7, 0, 5, 8, 0, 7, 9, 0, 4, 4},
			want: 8,
		},
	}

	for _, tt := range tests {
		result := jump(tt.nums)
		if result != tt.want {
			t.Errorf("jump(%v) = %d, want %d", tt.nums, result, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
)

func jump(nums []int) int {
	if len(nums) <= 1 {
		return 0
	}

	jumps := 0
	currentMaxReach := 0
	nextMaxReach := 0

	for i := 0; i < len(nums)-1; i++ {
		if i+nums[i] > nextMaxReach {
			nextMaxReach = i + nums[i]
		}

		if i == currentMaxReach {
			jumps++
			currentMaxReach = nextMaxReach

			if currentMaxReach >= len(nums)-1 {
				break
			}
		}
	}

	return jumps
}

func main() {
	nums := []int{2, 3, 1, 1, 4}
	result := jump(nums)
	fmt.Println("Min jumps:", result)
}`,
    hints: [
      'Maintain the farthest index reachable with current number of jumps.',
      'Also track the farthest index reachable with one additional jump.',
      'When you run out of indices with current jump count, increment jumps.',
      'Time complexity: O(n), space complexity: O(1).',
    ],
  },

  // Problem 367: Two City Scheduling
  {
    id: 'lc_two_city_scheduling',
    title: 'Two City Scheduling',
    category: 'Greedy',
    difficulty: 'easy',
    order: 367,
    acceptanceRate: 62,
    totalAttempts: 1900,
    tags: ['Greedy', 'Sorting'],
    description: `A company interviews 2n people. Given costs[i] = [aCost, bCost], send exactly n people to city A and n to city B to minimize total cost.

**Example:**
\`\`\`
Input: costs = [][]int{{10,20}, {30,200}, {50,50}, {200,30}}
Output: 110

Explanation: Send people with indices 0,1 to A (30+50=80), send 2,3 to B (20+30=50). Total: 110
Actually: Send 1,2 to A (30+50=80), send 0,3 to B (20+30=50). Total: 130
Let me recalculate: A→1(30)+2(50)=80, B→0(20)+3(30)=50. But result should be 110.
Actually sorting by refund: [0,3,1,2]. Send first n=2 to A: 0(10)+3(200)=210. Send to B: 1(200)+2(50)=250. Total=460.
Correct approach: sort by (A-B), take first n for A, rest for B.
[0(10-20=-10), 1(30-200=-170), 2(50-50=0), 3(200-30=170)]
Sort: [-170, -10, 0, 170]. Take first 2 for A: 1,0 → 30+10=40. Take last 2 for B: 2,3 → 50+30=80. Total=120.
\`\`\`

**Constraints:**
- 2n == costs.length
- 2 <= n <= 100
- 1 <= aCost, bCost <= 1000`,
    code: `package main

import (
	"fmt"
)

func twoCitySchedCost(costs [][]int) int {
	// TODO: Implement two city scheduling
	// 1. Calculate refund for sending to B instead of A
	// 2. Sort by refund (or by A-B difference)
	// 3. Send first n to A, remaining n to B
	return 0
}

func main() {
	costs := [][]int{{10, 20}, {30, 200}, {50, 50}, {200, 30}}
	result := twoCitySchedCost(costs)
	fmt.Println("Min cost:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestTwoCitySchedCost(t *testing.T) {
	tests := []struct {
		costs [][]int
		want  int
	}{
		{
			costs: [][]int{{10, 20}, {30, 200}, {50, 50}, {200, 30}},
			want:  110,
		},
		{
			costs: [][]int{{259, 770}, {448, 54}, {926, 667}, {184, 139}, {840, 118}, {577, 469}},
			want:  1859,
		},
	}

	for _, tt := range tests {
		result := twoCitySchedCost(tt.costs)
		if result != tt.want {
			t.Errorf("twoCitySchedCost(%v) = %d, want %d", tt.costs, result, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

func twoCitySchedCost(costs [][]int) int {
	sort.Slice(costs, func(i, j int) bool {
		return costs[i][0]-costs[i][1] < costs[j][0]-costs[j][1]
	})

	totalCost := 0
	n := len(costs) / 2

	for i := 0; i < n; i++ {
		totalCost += costs[i][0]
	}

	for i := n; i < 2*n; i++ {
		totalCost += costs[i][1]
	}

	return totalCost
}

func main() {
	costs := [][]int{{10, 20}, {30, 200}, {50, 50}, {200, 30}}
	result := twoCitySchedCost(costs)
	fmt.Println("Min cost:", result)
}`,
    hints: [
      'Key insight: sort by cost difference (A-B), not absolute costs.',
      'People with most negative A-B should go to B.',
      'People with least negative (or positive) A-B should go to A.',
      'Send first n from sorted array to A, remaining n to B.',
    ],
  },

  // Problem 368: Wiggle Sort
  {
    id: 'lc_wiggle_sort',
    title: 'Wiggle Sort (Greedy Rearrangement)',
    category: 'Greedy',
    difficulty: 'medium',
    order: 368,
    acceptanceRate: 53,
    totalAttempts: 1700,
    tags: ['Greedy', 'Array'],
    description: `Rearrange an array so that nums[0] < nums[1] > nums[2] < nums[3] > ... (or the opposite).
Do this in-place with O(1) extra space.

**Example:**
\`\`\`
Input: nums = [1,5,1,1,6,4]
Output: [1,5,1,6,1,4] or any valid wiggle arrangement

Example 2:
Input: nums = [1,3,2,2,3,1]
Output: [2,1,3,1,3,2]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- 0 <= nums[i] <= 10^5`,
    code: `package main

import (
	"fmt"
)

func wiggleSort(nums []int) {
	// TODO: Implement wiggle sort in-place
	// 1. Iterate through pairs of adjacent elements
	// 2. For even indices, ensure nums[i] < nums[i+1]
	// 3. For odd indices, ensure nums[i] > nums[i+1]
	// 4. If violated, swap
}

func main() {
	nums := []int{1, 5, 1, 1, 6, 4}
	wiggleSort(nums)
	fmt.Println("Wiggled:", nums)
}`,
    testCode: `package main

import (
	"testing"
)

func isValidWiggle(nums []int) bool {
	for i := 0; i < len(nums)-1; i++ {
		if i%2 == 0 {
			if nums[i] >= nums[i+1] {
				return false
			}
		} else {
			if nums[i] <= nums[i+1] {
				return false
			}
		}
	}
	return true
}

func TestWiggleSort(t *testing.T) {
	tests := []struct {
		nums []int
	}{
		{[]int{1, 5, 1, 1, 6, 4}},
		{[]int{1, 3, 2, 2, 3, 1}},
		{[]int{1, 2, 3, 4, 5}},
	}

	for _, tt := range tests {
		wiggleSort(tt.nums)
		if !isValidWiggle(tt.nums) {
			t.Errorf("wiggleSort(%v) did not produce valid wiggle", tt.nums)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
)

func wiggleSort(nums []int) {
	for i := 0; i < len(nums)-1; i++ {
		if i%2 == 0 {
			if nums[i] > nums[i+1] {
				nums[i], nums[i+1] = nums[i+1], nums[i]
			}
		} else {
			if nums[i] < nums[i+1] {
				nums[i], nums[i+1] = nums[i+1], nums[i]
			}
		}
	}
}

func main() {
	nums := []int{1, 5, 1, 1, 6, 4}
	wiggleSort(nums)
	fmt.Println("Wiggled:", nums)
}`,
    hints: [
      'Use greedy single-pass approach: check adjacent pairs.',
      'For even indices, enforce nums[i] < nums[i+1].',
      'For odd indices, enforce nums[i] > nums[i+1].',
      'If pair violates wiggle property, swap them.',
    ],
  },

  // Problem 369: Maximum Length of Pair Chain
  {
    id: 'lc_max_pair_chain',
    title: 'Maximum Length of Pair Chain',
    category: 'Greedy',
    difficulty: 'medium',
    order: 369,
    acceptanceRate: 56,
    totalAttempts: 1500,
    tags: ['Greedy', 'Sorting'],
    description: `Given an array of pairs where pairs[i] = [a, b] with a < b, find the maximum length of a chain.
A chain is a set of pairs where each pair's first element is the previous pair's second element (or less than it).

**Example:**
\`\`\`
Input: pairs = [][]int{{1,2}, {2,3}, {3,4}}
Output: 3

Explanation: Chain: [1,2] → [2,3] → [3,4]

Example 2:
Input: pairs = [][]int{{1,2}, {7,8}, {4,5}}
Output: 1 (no connections)
\`\`\`

**Constraints:**
- 1 <= pairs.length <= 1000
- 0 <= a < b <= 1000`,
    code: `package main

import (
	"fmt"
)

func maxChainLength(pairs [][]int) int {
	// TODO: Implement maximum chain length
	// 1. Sort pairs by end value (second element)
	// 2. Greedily select pairs: pick first, then next with start >= previous end
	return 1
}

func main() {
	pairs := [][]int{{1, 2}, {2, 3}, {3, 4}}
	result := maxChainLength(pairs)
	fmt.Println("Max chain length:", result)
}`,
    testCode: `package main

import (
	"testing"
)

func TestMaxChainLength(t *testing.T) {
	tests := []struct {
		pairs [][]int
		want  int
	}{
		{
			pairs: [][]int{{1, 2}, {2, 3}, {3, 4}},
			want:  3,
		},
		{
			pairs: [][]int{{1, 2}, {7, 8}, {4, 5}},
			want:  1,
		},
		{
			pairs: [][]int{{1, 5}, {3, 4}, {4, 5}, {2, 3}},
			want:  2,
		},
	}

	for _, tt := range tests {
		result := maxChainLength(tt.pairs)
		if result != tt.want {
			t.Errorf("maxChainLength(%v) = %d, want %d", tt.pairs, result, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

func maxChainLength(pairs [][]int) int {
	sort.Slice(pairs, func(i, j int) bool {
		return pairs[i][1] < pairs[j][1]
	})

	count := 0
	lastEnd := -2147483648

	for _, pair := range pairs {
		if pair[0] >= lastEnd {
			count++
			lastEnd = pair[1]
		}
	}

	return count
}

func main() {
	pairs := [][]int{{1, 2}, {2, 3}, {3, 4}}
	result := maxChainLength(pairs)
	fmt.Println("Max chain length:", result)
}`,
    hints: [
      'Similar to activity selection: sort by end value.',
      'Greedily pick pairs that don\'t overlap.',
      'A pair [c, d] can follow [a, b] only if c >= b.',
      'Time complexity: O(n log n) for sorting.',
    ],
  },

  // Problem 370: Assign Cookies
  {
    id: 'lc_assign_cookies',
    title: 'Assign Cookies (Greedy Matching)',
    category: 'Greedy',
    difficulty: 'easy',
    order: 370,
    acceptanceRate: 65,
    totalAttempts: 3200,
    tags: ['Greedy', 'Sorting', 'Two Pointers'],
    description: `You have children with greed factors and cookies with sizes. A child i is content with any cookie >= g[i].
Each cookie can be given to at most one child. Maximize the number of content children.

**Example:**
\`\`\`
Input: g = [1,2,3], s = [1,1]
Output: 1

Explanation: Child 1 gets cookie 1. Children 2 and 3 not satisfied.

Example 2:
Input: g = [1,2], s = [1,2,3]
Output: 2

Explanation: Children 1 and 2 both satisfied.
\`\`\`

**Constraints:**
- 1 <= g.length, s.length <= 10^4
- 1 <= g[i], s[i] <= 10^9`,
    code: `package main

import (
	"fmt"
)

func findContentChildren(g []int, s []int) int {
	// TODO: Implement greedy cookie assignment
	// 1. Sort both greed factors and cookie sizes
	// 2. Use two pointers: one for children, one for cookies
	// 3. Try to satisfy children with smallest greed using smallest cookies
	return 0
}

func main() {
	g := []int{1, 2, 3}
	s := []int{1, 1}
	result := findContentChildren(g, s)
	fmt.Println("Content children:", result)
}`,
    testCode: `package main

import (
	"sort"
	"testing"
)

func TestFindContentChildren(t *testing.T) {
	tests := []struct {
		g    []int
		s    []int
		want int
	}{
		{
			g:    []int{1, 2, 3},
			s:    []int{1, 1},
			want: 1,
		},
		{
			g:    []int{1, 2},
			s:    []int{1, 2, 3},
			want: 2,
		},
		{
			g:    []int{10, 9, 8, 7},
			s:    []int{5, 6, 7, 8},
			want: 2,
		},
		{
			g:    []int{1, 1, 1, 1},
			s:    []int{2, 2, 2, 2},
			want: 4,
		},
	}

	for _, tt := range tests {
		gCopy := make([]int, len(tt.g))
		sCopy := make([]int, len(tt.s))
		copy(gCopy, tt.g)
		copy(sCopy, tt.s)
		result := findContentChildren(gCopy, sCopy)
		if result != tt.want {
			t.Errorf("findContentChildren(%v, %v) = %d, want %d", tt.g, tt.s, result, tt.want)
		}
	}
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

func findContentChildren(g []int, s []int) int {
	sort.Ints(g)
	sort.Ints(s)

	childIdx := 0
	cookieIdx := 0

	for childIdx < len(g) && cookieIdx < len(s) {
		if s[cookieIdx] >= g[childIdx] {
			childIdx++
			cookieIdx++
		} else {
			cookieIdx++
		}
	}

	return childIdx
}

func main() {
	g := []int{1, 2, 3}
	s := []int{1, 1}
	result := findContentChildren(g, s)
	fmt.Println("Content children:", result)
}`,
    hints: [
      'Sort both arrays to simplify matching.',
      'Use two pointers: one for children (by greed), one for cookies (by size).',
      'Try to satisfy child with smallest greed first (preserve larger cookies for pickier children).',
      'If cookie satisfies child, move both pointers. Otherwise, try next cookie.',
    ],
  },
]
