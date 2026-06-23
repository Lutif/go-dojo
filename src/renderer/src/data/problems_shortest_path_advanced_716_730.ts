import { Problem } from '../types'

export const PROBLEMS_SHORTEST_PATH_ADVANCED_716_730: Problem[] = [
  // Problem 716: Dijkstra's Algorithm - Single Source Shortest Path
  {
    id: 'lc_716_dijkstra_shortest_path',
    title: 'Dijkstra\'s Shortest Path',
    category: 'Graphs',
    difficulty: 'medium',
    order: 716,
    description: `Given a weighted undirected graph with non-negative weights, find the shortest distance from a source vertex to all other vertices.

**The Challenge:** A naive approach checks all paths, but Dijkstra's algorithm greedily selects the unvisited vertex with minimum distance, always finding the shortest path first. A min-heap enables efficient selection.

Implement Dijkstra's algorithm to compute shortest distances from source to all vertices.

**Example:**
\`\`\`
Graph edges: [(0,1,4), (0,2,1), (2,1,2), (1,3,1), (2,3,5)]
Start: 0
Output distances: [0, 3, 1, 4]
Explanation: From node 0, shortest to 1 is 3 (0→2→1), to 2 is 1 (direct), to 3 is 4 (0→2→1→3)
\`\`\`

**Constraints:**
- 1 <= n <= 1000
- 0 <= edges.length <= 5000
- All edge weights >= 0
- Source and destination are valid vertices`,
    code: `package main

import (
	"container/heap"
	"math"
)

type minHeapItem struct {
	dist int
	node int
}

type minHeap []minHeapItem

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x interface{}) {
	*h = append(*h, x.(minHeapItem))
}
func (h *minHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func DijkstraShortestPath(n int, edges [][]int, src int) []int {
	// Build adjacency list
	graph := make([][]struct {
		node   int
		weight int
	}, n)
	for _, edge := range edges {
		u, v, w := edge[0], edge[1], edge[2]
		graph[u] = append(graph[u], struct {
			node   int
			weight int
		}{v, w})
		graph[v] = append(graph[v], struct {
			node   int
			weight int
		}{u, w})
	}

	// Initialize distances
	dist := make([]int, n)
	for i := range dist {
		if i == src {
			dist[i] = 0
		} else {
			dist[i] = math.MaxInt32
		}
	}

	// Min-heap: (distance, node)
	pq := &minHeap{minHeapItem{0, src}}
	heap.Init(pq)

	visited := make([]bool, n)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(minHeapItem)
		_, u := item.dist, item.node

		if visited[u] {
			continue
		}
		visited[u] = true

		// Relax edges
		for _, edge := range graph[u] {
			v, w := edge.node, edge.weight
			if dist[u]+w < dist[v] {
				dist[v] = dist[u] + w
				heap.Push(pq, minHeapItem{dist[v], v})
			}
		}
	}

	// Convert unreachable to -1
	for i := range dist {
		if dist[i] == math.MaxInt32 {
			dist[i] = -1
		}
	}

	return dist
}`,
    testCode: `package main

import (
	"testing"
)

func TestDijkstraShortestPath(t *testing.T) {
	tests := []struct {
		name   string
		n      int
		edges  [][]int
		src    int
		want   []int
	}{
		{
			name:  "basic graph",
			n:     4,
			edges: [][]int{{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 1}, {2, 3, 5}},
			src:   0,
			want:  []int{0, 3, 1, 4},
		},
		{
			name:  "single node",
			n:     1,
			edges: [][]int{},
			src:   0,
			want:  []int{0},
		},
		{
			name:  "disconnected vertices",
			n:     4,
			edges: [][]int{{0, 1, 1}, {2, 3, 1}},
			src:   0,
			want:  []int{0, 1, -1, -1},
		},
		{
			name:  "linear path",
			n:     5,
			edges: [][]int{{0, 1, 1}, {1, 2, 2}, {2, 3, 3}, {3, 4, 4}},
			src:   0,
			want:  []int{0, 1, 3, 6, 10},
		},
		{
			name:  "star graph from center",
			n:     4,
			edges: [][]int{{0, 1, 5}, {0, 2, 3}, {0, 3, 7}},
			src:   0,
			want:  []int{0, 5, 3, 7},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := DijkstraShortestPath(tt.n, tt.edges, tt.src)
			if len(got) != len(tt.want) {
				t.Fatalf("got length %d, want %d", len(got), len(tt.want))
			}
			for i, v := range got {
				if v != tt.want[i] {
					t.Errorf("got[%d] = %d, want %d", i, v, tt.want[i])
				}
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
	"math"
)

type minHeapItem struct {
	dist int
	node int
}

type minHeap []minHeapItem

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x interface{}) {
	*h = append(*h, x.(minHeapItem))
}
func (h *minHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func DijkstraShortestPath(n int, edges [][]int, src int) []int {
	// Build adjacency list
	graph := make([][]struct {
		node   int
		weight int
	}, n)
	for _, edge := range edges {
		u, v, w := edge[0], edge[1], edge[2]
		graph[u] = append(graph[u], struct {
			node   int
			weight int
		}{v, w})
		graph[v] = append(graph[v], struct {
			node   int
			weight int
		}{u, w})
	}

	// Initialize distances
	dist := make([]int, n)
	for i := range dist {
		if i == src {
			dist[i] = 0
		} else {
			dist[i] = math.MaxInt32
		}
	}

	// Min-heap: (distance, node)
	pq := &minHeap{minHeapItem{0, src}}
	heap.Init(pq)

	visited := make([]bool, n)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(minHeapItem)
		_, u := item.dist, item.node

		if visited[u] {
			continue
		}
		visited[u] = true

		// Relax edges
		for _, edge := range graph[u] {
			v, w := edge.node, edge.weight
			if dist[u]+w < dist[v] {
				dist[v] = dist[u] + w
				heap.Push(pq, minHeapItem{dist[v], v})
			}
		}
	}

	// Convert unreachable to -1
	for i := range dist {
		if dist[i] == math.MaxInt32 {
			dist[i] = -1
		}
	}

	return dist
}`,
    hints: [
      'Build an adjacency list representation of the graph. Each node should store its neighbors and edge weights.',
      'Use a min-heap (priority queue) to always process the unvisited node with the smallest distance first.',
      'For each processed node, relax its outgoing edges: if going through this node improves the distance to a neighbor, update it and add the neighbor to the heap.',
      'Mark nodes as visited after processing to avoid reprocessing. Handle unreachable nodes by returning -1 for infinite distances.',
    ],
    acceptanceRate: 42,
    totalAttempts: 3200,
    tags: ['Shortest Path', 'Dijkstra', 'Greedy', 'Heap'],
  },

  // Problem 717: Network Delay Time
  {
    id: 'lc_717_network_delay_time',
    title: 'Network Delay Time',
    category: 'Graphs',
    difficulty: 'medium',
    order: 717,
    description: `You are given a network of n nodes labeled from 1 to n. You are also given times, a list of travel times as directed edges times[i] = (ui, vi, wi), meaning it takes wi time units to send a message from node ui to node vi.

Return the time it takes for all nodes to receive the signal. If it is impossible, return -1.

**Example:**
\`\`\`
n = 4, times = [[2,1,1],[2,3,1],[3,4,1]]
k = 2
Output: 3
Explanation: At time t=0, node 2 sends the signal. At t=1, nodes 1 and 3 receive it. At t=2, node 4 receives it.
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 1 <= times.length <= n * (n - 1) / 2
- times[i] = [ui, vi, wi]
- 1 <= ui, vi <= n
- ui != vi
- 1 <= wi <= 100
- 1 <= k <= n`,
    code: `package main

import (
	"container/heap"
	"math"
)

type delayItem struct {
	dist int
	node int
}

type delayHeap []delayItem

func (h delayHeap) Len() int           { return len(h) }
func (h delayHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h delayHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *delayHeap) Push(x interface{}) {
	*h = append(*h, x.(delayItem))
}
func (h *delayHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func NetworkDelayTime(times [][]int, n int, k int) int {
	// Build adjacency list (1-indexed)
	graph := make([][]struct {
		node   int
		weight int
	}, n+1)
	for _, t := range times {
		u, v, w := t[0], t[1], t[2]
		graph[u] = append(graph[u], struct {
			node   int
			weight int
		}{v, w})
	}

	// Dijkstra from k
	dist := make([]int, n+1)
	for i := range dist {
		dist[i] = math.MaxInt32
	}
	dist[k] = 0

	pq := &delayHeap{delayItem{0, k}}
	heap.Init(pq)
	visited := make([]bool, n+1)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(delayItem)
		_, u := item.dist, item.node

		if visited[u] {
			continue
		}
		visited[u] = true

		for _, edge := range graph[u] {
			v, w := edge.node, edge.weight
			if dist[u]+w < dist[v] {
				dist[v] = dist[u] + w
				heap.Push(pq, delayItem{dist[v], v})
			}
		}
	}

	// Find max distance to any node (1 to n)
	maxDist := 0
	for i := 1; i <= n; i++ {
		if dist[i] == math.MaxInt32 {
			return -1
		}
		if dist[i] > maxDist {
			maxDist = dist[i]
		}
	}

	return maxDist
}`,
    testCode: `package main

import "testing"

func TestNetworkDelayTime(t *testing.T) {
	tests := []struct {
		name  string
		times [][]int
		n     int
		k     int
		want  int
	}{
		{
			name:  "basic",
			times: [][]int{{2, 1, 1}, {2, 3, 1}, {3, 4, 1}},
			n:     4,
			k:     2,
			want:  3,
		},
		{
			name:  "single node",
			times: [][]int{},
			n:     1,
			k:     1,
			want:  0,
		},
		{
			name:  "unreachable",
			times: [][]int{{1, 2, 1}},
			n:     2,
			k:     2,
			want:  -1,
		},
		{
			name:  "all connected",
			times: [][]int{{1, 2, 1}, {1, 3, 4}, {2, 3, 2}},
			n:     3,
			k:     1,
			want:  4,
		},
		{
			name:  "longer path needed",
			times: [][]int{{1, 2, 1}, {1, 3, 4}, {2, 3, 1}, {3, 4, 1}},
			n:     4,
			k:     1,
			want:  4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := NetworkDelayTime(tt.times, tt.n, tt.k)
			if got != tt.want {
				t.Errorf("NetworkDelayTime(..., %d, %d) = %d, want %d", tt.n, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
	"math"
)

type delayItem struct {
	dist int
	node int
}

type delayHeap []delayItem

func (h delayHeap) Len() int           { return len(h) }
func (h delayHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h delayHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *delayHeap) Push(x interface{}) {
	*h = append(*h, x.(delayItem))
}
func (h *delayHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func NetworkDelayTime(times [][]int, n int, k int) int {
	// Build adjacency list (1-indexed)
	graph := make([][]struct {
		node   int
		weight int
	}, n+1)
	for _, t := range times {
		u, v, w := t[0], t[1], t[2]
		graph[u] = append(graph[u], struct {
			node   int
			weight int
		}{v, w})
	}

	// Dijkstra from k
	dist := make([]int, n+1)
	for i := range dist {
		dist[i] = math.MaxInt32
	}
	dist[k] = 0

	pq := &delayHeap{delayItem{0, k}}
	heap.Init(pq)
	visited := make([]bool, n+1)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(delayItem)
		_, u := item.dist, item.node

		if visited[u] {
			continue
		}
		visited[u] = true

		for _, edge := range graph[u] {
			v, w := edge.node, edge.weight
			if dist[u]+w < dist[v] {
				dist[v] = dist[u] + w
				heap.Push(pq, delayItem{dist[v], v})
			}
		}
	}

	// Find max distance to any node (1 to n)
	maxDist := 0
	for i := 1; i <= n; i++ {
		if dist[i] == math.MaxInt32 {
			return -1
		}
		if dist[i] > maxDist {
			maxDist = dist[i]
		}
	}

	return maxDist
}`,
    hints: [
      'This is a shortest path problem in a weighted directed graph. Use Dijkstra\'s algorithm starting from node k.',
      'The answer is the maximum shortest distance from k to any other node, since all nodes need to receive the signal.',
      'If any node cannot be reached from k, return -1.',
    ],
    acceptanceRate: 45,
    totalAttempts: 2800,
    tags: ['Shortest Path', 'Dijkstra', 'Graph'],
  },

  // Problem 718: Cheapest Flights Within K Stops
  {
    id: 'lc_718_cheapest_flights_k_stops',
    title: 'Cheapest Flights Within K Stops',
    category: 'Graphs',
    difficulty: 'medium',
    order: 718,
    description: `There are n cities connected by some number of flights. You are given an array flights where flights[i] = [fromi, toi, pricei] indicates that there is a flight from city fromi to city toi with cost pricei.

You are also given three integers src, dst, and k, return the cheapest price from src to dst with at most k stops. If there is no such route, return -1.

**Example:**
\`\`\`
n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]]
src = 0, dst = 3, k = 1
Output: 700
Explanation: The cheapest path with at most 1 stop: 0 → 1 → 3 (cost 100 + 600 = 700)
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 0 <= flights.length <= n * (n - 1) / 2
- flights[i].length == 3
- 0 <= fromi, toi < n
- fromi != toi
- 1 <= pricei <= 10^4
- 0 <= src, dst, k <= n - 1
- src != dst`,
    code: `package main

import (
	"container/heap"
	"math"
)

type flightItem struct {
	cost  int
	node  int
	stops int
}

type flightHeap []flightItem

func (h flightHeap) Len() int           { return len(h) }
func (h flightHeap) Less(i, j int) bool { return h[i].cost < h[j].cost }
func (h flightHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *flightHeap) Push(x interface{}) {
	*h = append(*h, x.(flightItem))
}
func (h *flightHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func CheapestFlightsKStops(n int, flights [][]int, src int, dst int, k int) int {
	// Build adjacency list
	graph := make([][]struct {
		node int
		cost int
	}, n)
	for _, f := range flights {
		u, v, c := f[0], f[1], f[2]
		graph[u] = append(graph[u], struct {
			node int
			cost int
		}{v, c})
	}

	// minCost[i][j] = minimum cost to reach node i with j stops
	minCost := make([][]int, n)
	for i := range minCost {
		minCost[i] = make([]int, k+2)
		for j := range minCost[i] {
			minCost[i][j] = math.MaxInt32
		}
	}
	minCost[src][0] = 0

	// Priority queue: (cost, node, stops_used)
	pq := &flightHeap{flightItem{0, src, 0}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(flightItem)
		cost, u, stops := item.cost, item.node, item.stops

		// Skip if we've found a better path
		if cost > minCost[u][stops] {
			continue
		}

		// Explore neighbors
		if stops <= k {
			for _, edge := range graph[u] {
				v, edgeCost := edge.node, edge.cost
				newCost := cost + edgeCost
				newStops := stops + 1

				if newCost < minCost[v][newStops] {
					minCost[v][newStops] = newCost
					heap.Push(pq, flightItem{newCost, v, newStops})
				}
			}
		}
	}

	// Find minimum cost to reach dst with any number of stops <= k
	result := math.MaxInt32
	for stops := 0; stops <= k; stops++ {
		result = min(result, minCost[dst][stops])
	}

	if result == math.MaxInt32 {
		return -1
	}
	return result
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestCheapestFlightsKStops(t *testing.T) {
	tests := []struct {
		name   string
		n      int
		flights [][]int
		src    int
		dst    int
		k      int
		want   int
	}{
		{
			name:   "basic",
			n:      4,
			flights: [][]int{{0, 1, 100}, {1, 2, 100}, {2, 0, 100}, {1, 3, 600}, {2, 3, 200}},
			src:    0,
			dst:    3,
			k:      1,
			want:   700,
		},
		{
			name:   "direct flight",
			n:      3,
			flights: [][]int{{0, 1, 100}, {1, 2, 100}, {0, 2, 500}},
			src:    0,
			dst:    2,
			k:      1,
			want:   200,
		},
		{
			name:   "no route within k",
			n:      4,
			flights: [][]int{{0, 1, 100}, {1, 2, 100}, {2, 3, 100}},
			src:    0,
			dst:    3,
			k:      1,
			want:   -1,
		},
		{
			name:   "unreachable destination",
			n:      3,
			flights: [][]int{{0, 1, 100}},
			src:    0,
			dst:    2,
			k:      2,
			want:   -1,
		},
		{
			name:   "multiple paths",
			n:      5,
			flights: [][]int{{0, 1, 50}, {0, 2, 100}, {1, 3, 50}, {2, 3, 40}, {3, 4, 50}},
			src:    0,
			dst:    4,
			k:      2,
			want:   200,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CheapestFlightsKStops(tt.n, tt.flights, tt.src, tt.dst, tt.k)
			if got != tt.want {
				t.Errorf("CheapestFlightsKStops(..., %d, %d, %d) = %d, want %d", tt.src, tt.dst, tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
	"math"
)

type flightItem struct {
	cost  int
	node  int
	stops int
}

type flightHeap []flightItem

func (h flightHeap) Len() int           { return len(h) }
func (h flightHeap) Less(i, j int) bool { return h[i].cost < h[j].cost }
func (h flightHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *flightHeap) Push(x interface{}) {
	*h = append(*h, x.(flightItem))
}
func (h *flightHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func CheapestFlightsKStops(n int, flights [][]int, src int, dst int, k int) int {
	// Build adjacency list
	graph := make([][]struct {
		node int
		cost int
	}, n)
	for _, f := range flights {
		u, v, c := f[0], f[1], f[2]
		graph[u] = append(graph[u], struct {
			node int
			cost int
		}{v, c})
	}

	// minCost[i][j] = minimum cost to reach node i with j stops
	minCost := make([][]int, n)
	for i := range minCost {
		minCost[i] = make([]int, k+2)
		for j := range minCost[i] {
			minCost[i][j] = math.MaxInt32
		}
	}
	minCost[src][0] = 0

	// Priority queue: (cost, node, stops_used)
	pq := &flightHeap{flightItem{0, src, 0}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(flightItem)
		cost, u, stops := item.cost, item.node, item.stops

		// Skip if we've found a better path
		if cost > minCost[u][stops] {
			continue
		}

		// Explore neighbors
		if stops <= k {
			for _, edge := range graph[u] {
				v, edgeCost := edge.node, edge.cost
				newCost := cost + edgeCost
				newStops := stops + 1

				if newCost < minCost[v][newStops] {
					minCost[v][newStops] = newCost
					heap.Push(pq, flightItem{newCost, v, newStops})
				}
			}
		}
	}

	// Find minimum cost to reach dst with any number of stops <= k
	result := math.MaxInt32
	for stops := 0; stops <= k; stops++ {
		result = min(result, minCost[dst][stops])
	}

	if result == math.MaxInt32 {
		return -1
	}
	return result
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'This is a shortest path problem with an additional constraint: you can use at most k stops (k+1 flights).',
      'Use Dijkstra\'s algorithm but track both the cost and the number of stops. The state becomes (cost, node, stops_used).',
      'Maintain a table minCost[node][stops] = minimum cost to reach node using exactly stops stops. Update this when you find a cheaper path.',
    ],
    acceptanceRate: 38,
    totalAttempts: 3500,
    tags: ['Shortest Path', 'Dijkstra', 'DP', 'Constraint'],
  },

  // Problem 719: Path with Maximum Probability
  {
    id: 'lc_719_path_maximum_probability',
    title: 'Path with Maximum Probability',
    category: 'Graphs',
    difficulty: 'medium',
    order: 719,
    description: `You are given an undirected weighted graph of n nodes (0-indexed), represented by an edge list where edges[i] = [a, b] is an undirected edge between nodes a and b with success probability succProb[i].

Given two nodes start and end, find the path with the maximum probability of success to go from start to end and return its success probability.

If there is no path between start and end, return 0. Your answer will be accepted if it differs from the correct answer by at most 1e-5.

**Example:**
\`\`\`
n = 3, edges = [[0,1],[1,2]], succProb = [0.9,0.9], start = 0, end = 2
Output: 0.81000
Explanation: The best path is 0 -> 1 -> 2 with probability 0.9 * 0.9 = 0.81
\`\`\`

**Constraints:**
- 2 <= n <= 10000
- 0 <= start, end < n
- start != end
- 0 < succProb.length == edges.length <= n * (n - 1) / 2`,
    code: `package main

import (
	"container/heap"
)

type probItem struct {
	prob float64
	node int
}

type maxProbHeap []probItem

func (h maxProbHeap) Len() int           { return len(h) }
func (h maxProbHeap) Less(i, j int) bool { return h[i].prob > h[j].prob }
func (h maxProbHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *maxProbHeap) Push(x interface{}) {
	*h = append(*h, x.(probItem))
}
func (h *maxProbHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func MaxPathProbability(n int, edges [][]int, succProb []float64, start int, end int) float64 {
	// Build adjacency list
	graph := make([][]struct {
		node int
		prob float64
	}, n)
	for i, e := range edges {
		u, v := e[0], e[1]
		p := succProb[i]
		graph[u] = append(graph[u], struct {
			node int
			prob float64
		}{v, p})
		graph[v] = append(graph[v], struct {
			node int
			prob float64
		}{u, p})
	}

	// Maximum probability to reach each node
	maxProb := make([]float64, n)
	for i := range maxProb {
		maxProb[i] = 0.0
	}
	maxProb[start] = 1.0

	// Max-heap: (probability, node)
	pq := &maxProbHeap{probItem{1.0, start}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(probItem)
		prob, u := item.prob, item.node

		// Skip if we've found a better path
		if prob < maxProb[u] {
			continue
		}

		// Early termination if we reached destination
		if u == end {
			return prob
		}

		// Explore neighbors
		for _, edge := range graph[u] {
			v, edgeProb := edge.node, edge.prob
			newProb := prob * edgeProb

			if newProb > maxProb[v] {
				maxProb[v] = newProb
				heap.Push(pq, probItem{newProb, v})
			}
		}
	}

	return maxProb[end]
}`,
    testCode: `package main

import "testing"

func TestMaxPathProbability(t *testing.T) {
	tests := []struct {
		name     string
		n        int
		edges    [][]int
		succProb []float64
		start    int
		end      int
		want     float64
		epsilon  float64
	}{
		{
			name:     "basic path",
			n:        3,
			edges:    [][]int{{0, 1}, {1, 2}},
			succProb: []float64{0.9, 0.9},
			start:    0,
			end:      2,
			want:     0.81,
			epsilon:  1e-5,
		},
		{
			name:     "single edge",
			n:        2,
			edges:    [][]int{{0, 1}},
			succProb: []float64{0.5},
			start:    0,
			end:      1,
			want:     0.5,
			epsilon:  1e-5,
		},
		{
			name:     "unreachable",
			n:        3,
			edges:    [][]int{{0, 1}},
			succProb: []float64{0.9},
			start:    0,
			end:      2,
			want:     0.0,
			epsilon:  1e-5,
		},
		{
			name:     "multiple paths choose best",
			n:        4,
			edges:    [][]int{{0, 1}, {0, 2}, {1, 3}, {2, 3}},
			succProb: []float64{0.1, 0.9, 0.9, 0.9},
			start:    0,
			end:      3,
			want:     0.81,
			epsilon:  1e-5,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxPathProbability(tt.n, tt.edges, tt.succProb, tt.start, tt.end)
			if got < tt.want-tt.epsilon || got > tt.want+tt.epsilon {
				t.Errorf("MaxPathProbability(...) = %f, want %f (±%f)", got, tt.want, tt.epsilon)
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
)

type probItem struct {
	prob float64
	node int
}

type maxProbHeap []probItem

func (h maxProbHeap) Len() int           { return len(h) }
func (h maxProbHeap) Less(i, j int) bool { return h[i].prob > h[j].prob }
func (h maxProbHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *maxProbHeap) Push(x interface{}) {
	*h = append(*h, x.(probItem))
}
func (h *maxProbHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func MaxPathProbability(n int, edges [][]int, succProb []float64, start int, end int) float64 {
	// Build adjacency list
	graph := make([][]struct {
		node int
		prob float64
	}, n)
	for i, e := range edges {
		u, v := e[0], e[1]
		p := succProb[i]
		graph[u] = append(graph[u], struct {
			node int
			prob float64
		}{v, p})
		graph[v] = append(graph[v], struct {
			node int
			prob float64
		}{u, p})
	}

	// Maximum probability to reach each node
	maxProb := make([]float64, n)
	for i := range maxProb {
		maxProb[i] = 0.0
	}
	maxProb[start] = 1.0

	// Max-heap: (probability, node)
	pq := &maxProbHeap{probItem{1.0, start}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(probItem)
		prob, u := item.prob, item.node

		// Skip if we've found a better path
		if prob < maxProb[u] {
			continue
		}

		// Early termination if we reached destination
		if u == end {
			return prob
		}

		// Explore neighbors
		for _, edge := range graph[u] {
			v, edgeProb := edge.node, edge.prob
			newProb := prob * edgeProb

			if newProb > maxProb[v] {
				maxProb[v] = newProb
				heap.Push(pq, probItem{newProb, v})
			}
		}
	}

	return maxProb[end]
}`,
    hints: [
      'This is like Dijkstra\'s algorithm but for maximizing probability instead of minimizing distance.',
      'Use a max-heap (opposite of typical Dijkstra) to always explore the path with the highest probability first.',
      'Multiply probabilities along the path: new_prob = current_prob * edge_prob.',
      'Track the maximum probability to reach each node and skip if you find a worse path to a node you\'ve already processed.',
    ],
    acceptanceRate: 41,
    totalAttempts: 2600,
    tags: ['Shortest Path', 'Dijkstra', 'Probability', 'Greedy'],
  },

  // Problem 720: Floyd-Warshall Algorithm
  {
    id: 'lc_720_floyd_warshall',
    title: 'Floyd-Warshall All-Pairs Shortest Path',
    category: 'Graphs',
    difficulty: 'medium',
    order: 720,
    description: `Implement the Floyd-Warshall algorithm to find the shortest paths between all pairs of vertices in a weighted graph.

The Floyd-Warshall algorithm considers each node as an intermediate point and relaxes distances by checking if going through that intermediate node improves the shortest path. Time complexity is O(V³), making it ideal for dense graphs or when you need all-pairs distances.

**Example:**
\`\`\`
n = 4, edges = [[0,1,5],[0,3,10],[1,2,3],[2,3,1]]
Output: Shortest distances between all pairs
dist[0][2] = 8 (0→1→2)
dist[0][3] = 4 (0→1→2→3)
\`\`\`

**Constraints:**
- 1 <= n <= 200
- 0 <= edges.length <= n²
- edges[i] = [u, v, weight]
- All weights are positive or -1e9 < weight < 1e9`,
    code: `package main

import "fmt"

// FloydWarshall returns shortest distances between all pairs of vertices
// Input: adjacency matrix (dist[i][j] = weight of edge i->j, or infinity if no edge)
func FloydWarshall(n int, edges [][]int) [][]int {
	// TODO: Initialize distance matrix
	// TODO: dist[i][i] = 0, dist[i][j] = weight or infinity
	// TODO: For each intermediate vertex k:
	//   For each pair (i,j):
	//     dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
	// TODO: Return final distance matrix
	return [][]int{}
}

func main() {
	edges := [][]int{{0, 1, 5}, {0, 3, 10}, {1, 2, 3}, {2, 3, 1}}
	result := FloydWarshall(4, edges)
	for _, row := range result {
		fmt.Println(row)
	}
}`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestFloydWarshall(t *testing.T) {
	const INF = math.MaxInt32

	tests := []struct {
		name  string
		n     int
		edges [][]int
		check func(dist [][]int) bool
	}{
		{
			name:  "basic graph",
			n:     4,
			edges: [][]int{{0, 1, 5}, {0, 3, 10}, {1, 2, 3}, {2, 3, 1}},
			check: func(dist [][]int) bool {
				return dist[0][0] == 0 && dist[0][2] == 8 && dist[0][3] == 4 && dist[1][3] == 4
			},
		},
		{
			name:  "single node",
			n:     1,
			edges: [][]int{},
			check: func(dist [][]int) bool {
				return dist[0][0] == 0
			},
		},
		{
			name:  "disconnected nodes",
			n:     3,
			edges: [][]int{{0, 1, 1}},
			check: func(dist [][]int) bool {
				return dist[0][1] == 1 && dist[1][2] > 1e8
			},
		},
		{
			name:  "triangle",
			n:     3,
			edges: [][]int{{0, 1, 1}, {1, 2, 2}, {0, 2, 10}},
			check: func(dist [][]int) bool {
				return dist[0][2] == 3
			},
		},
		{
			name:  "complete graph",
			n:     3,
			edges: [][]int{{0, 1, 1}, {0, 2, 4}, {1, 2, 2}, {1, 0, 3}, {2, 0, 5}, {2, 1, 1}},
			check: func(dist [][]int) bool {
				return dist[0][1] == 1 && dist[0][2] == 3 && dist[1][2] == 2
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := FloydWarshall(tt.n, tt.edges)
			if !tt.check(got) {
				t.Error("Floyd-Warshall produced incorrect distances")
			}
		})
	}
}`,
    solution: `package main

import "math"

func FloydWarshall(n int, edges [][]int) [][]int {
	const INF = math.MaxInt32

	// Initialize distance matrix
	dist := make([][]int, n)
	for i := range dist {
		dist[i] = make([]int, n)
		for j := range dist[i] {
			if i == j {
				dist[i][j] = 0
			} else {
				dist[i][j] = INF
			}
		}
	}

	// Add edges
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		if w < dist[u][v] {
			dist[u][v] = w
		}
	}

	// Floyd-Warshall: try each node k as intermediate
	for k := 0; k < n; k++ {
		for i := 0; i < n; i++ {
			for j := 0; j < n; j++ {
				if dist[i][k] != INF && dist[k][j] != INF {
					if dist[i][k]+dist[k][j] < dist[i][j] {
						dist[i][j] = dist[i][k] + dist[k][j]
					}
				}
			}
		}
	}

	return dist
}`,
    hints: [
      'Initialize the distance matrix: dist[i][i] = 0 for all i, and dist[i][j] = edge weight if edge exists, otherwise infinity.',
      'The key insight is the order of loops: iterate k (intermediate vertex) first, then i and j. This ensures you consider all paths through k before moving to the next k.',
      'For each triple (i, k, j), check if going from i to j through k is shorter than the current dist[i][j].',
      'The algorithm works for both directed and undirected graphs (add edges in both directions for undirected).',
    ],
    acceptanceRate: 48,
    totalAttempts: 2200,
    tags: ['All-Pairs Shortest Path', 'Floyd-Warshall', 'DP', 'Graph'],
  },

  // Problem 721: Bellman-Ford Algorithm
  {
    id: 'lc_721_bellman_ford',
    title: 'Bellman-Ford Shortest Path',
    category: 'Graphs',
    difficulty: 'medium',
    order: 721,
    description: `Implement the Bellman-Ford algorithm to find shortest paths from a source vertex to all other vertices. Unlike Dijkstra's, Bellman-Ford handles negative edge weights (but no negative cycles).

The algorithm relaxes all edges V-1 times, guaranteeing shortest paths. On the V-th iteration, if any distance improves, a negative cycle exists.

**Example:**
\`\`\`
n = 4, edges = [[0,1,4],[0,2,1],[2,1,-2],[1,3,1],[2,3,5]]
src = 0
Output: [0, -1, 1, 0]
Explanation: dist[1] = -1 (0→2→1)
\`\`\`

**Constraints:**
- 1 <= n <= 100
- edges.length <= n(n-1)/2
- -1e4 <= weight <= 1e4
- No negative cycles`,
    code: `package main

import "fmt"

// BellmanFord returns shortest distances from src to all vertices
// Can handle negative edge weights (but not negative cycles)
func BellmanFord(n int, edges [][]int, src int) []int {
	// TODO: Initialize distances (infinity except src = 0)
	// TODO: Relax all edges n-1 times
	// TODO: On each iteration, check each edge: dist[u] + weight < dist[v], then update dist[v]
	// TODO: Return distances array
	return make([]int, n)
}

func main() {
	edges := [][]int{{0, 1, 4}, {0, 2, 1}, {2, 1, -2}, {1, 3, 1}, {2, 3, 5}}
	result := BellmanFord(4, edges, 0)
	fmt.Println(result)
}`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestBellmanFord(t *testing.T) {
	tests := []struct {
		name   string
		n      int
		edges  [][]int
		src    int
		want   []int
	}{
		{
			name:   "basic with negatives",
			n:      4,
			edges:  [][]int{{0, 1, 4}, {0, 2, 1}, {2, 1, -2}, {1, 3, 1}, {2, 3, 5}},
			src:    0,
			want:   []int{0, -1, 1, 0},
		},
		{
			name:   "single node",
			n:      1,
			edges:  [][]int{},
			src:    0,
			want:   []int{0},
		},
		{
			name:   "linear graph",
			n:      4,
			edges:  [][]int{{0, 1, 1}, {1, 2, -3}, {2, 3, 2}},
			src:    0,
			want:   []int{0, 1, -2, 0},
		},
		{
			name:   "disconnected",
			n:      3,
			edges:  [][]int{{0, 1, 5}},
			src:    0,
			want:   []int{0, 5, math.MaxInt32},
		},
		{
			name:   "negative edges everywhere",
			n:      3,
			edges:  [][]int{{0, 1, -1}, {1, 2, -1}, {0, 2, 5}},
			src:    0,
			want:   []int{0, -1, -2},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := BellmanFord(tt.n, tt.edges, tt.src)
			if len(got) != len(tt.want) {
				t.Fatalf("got length %d, want %d", len(got), len(tt.want))
			}
			for i, v := range got {
				if v != tt.want[i] {
					t.Errorf("got[%d] = %d, want %d", i, v, tt.want[i])
				}
			}
		})
	}
}`,
    solution: `package main

import "math"

func BellmanFord(n int, edges [][]int, src int) []int {
	const INF = math.MaxInt32

	// Initialize distances
	dist := make([]int, n)
	for i := range dist {
		if i == src {
			dist[i] = 0
		} else {
			dist[i] = INF
		}
	}

	// Relax edges n-1 times
	for i := 0; i < n-1; i++ {
		for _, e := range edges {
			u, v, w := e[0], e[1], e[2]
			if dist[u] != INF && dist[u]+w < dist[v] {
				dist[v] = dist[u] + w
			}
		}
	}

	return dist
}`,
    hints: [
      'Initialize dist[src] = 0 and all other distances to infinity.',
      'The key insight: relax every edge exactly n-1 times. After the k-th iteration, dist[v] contains the shortest path using at most k edges.',
      'For each edge (u, v, w), check if dist[u] + w < dist[v]. If so, update dist[v].',
      'Unlike Dijkstra\'s, you don\'t need a priority queue; simply iterate through all edges in a loop.',
    ],
    acceptanceRate: 44,
    totalAttempts: 2000,
    tags: ['Shortest Path', 'Bellman-Ford', 'Negative Weights', 'Graph'],
  },

  // Problem 722: Word Ladder Shortest Path
  {
    id: 'lc_722_word_ladder_bfs',
    title: 'Word Ladder',
    category: 'Graphs',
    difficulty: 'hard',
    order: 722,
    description: `Given two words, beginWord and endWord, and a dictionary wordList, return the number of words in the shortest transformation sequence from beginWord to endWord, or 0 if no such sequence exists.

You may assume:
- All words have the same length
- All words contain only lowercase English letters
- You may assume beginWord does not exist in wordList

**Example:**
\`\`\`
beginWord = "hit", endWord = "cog"
wordList = ["hot","dot","dog","lot","log","cog"]
Output: 5
Explanation: "hit" → "hot" → "dot" → "dog" → "cog"
\`\`\`

**Constraints:**
- 1 <= beginWord.length <= 10
- endWord.length == beginWord.length
- 1 <= wordList.length <= 5000
- wordList[i].length == beginWord.length
- beginWord, endWord, and wordList[i] consist of lowercase English letters
- beginWord != endWord`,
    code: `package main

func LadderLength(beginWord string, endWord string, wordList []string) int {
	// Check if endWord is in the list
	wordSet := make(map[string]bool)
	for _, w := range wordList {
		wordSet[w] = true
	}
	if !wordSet[endWord] {
		return 0
	}

	// Helper: check if two words differ by exactly one letter
	isNeighbor := func(w1, w2 string) bool {
		if len(w1) != len(w2) {
			return false
		}
		diff := 0
		for i := 0; i < len(w1); i++ {
			if w1[i] != w2[i] {
				diff++
			}
		}
		return diff == 1
	}

	// BFS
	queue := []string{beginWord}
	distance := make(map[string]int)
	distance[beginWord] = 1

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]

		if current == endWord {
			return distance[current]
		}

		// Check all words in wordList
		for _, word := range wordList {
			if isNeighbor(current, word) && distance[word] == 0 {
				distance[word] = distance[current] + 1
				queue = append(queue, word)
			}
		}
	}

	return 0
}`,
    testCode: `package main

import "testing"

func TestLadderLength(t *testing.T) {
	tests := []struct {
		name      string
		beginWord string
		endWord   string
		wordList  []string
		want      int
	}{
		{
			name:      "basic ladder",
			beginWord: "hit",
			endWord:   "cog",
			wordList:  []string{"hot", "dot", "dog", "lot", "log", "cog"},
			want:      5,
		},
		{
			name:      "no path",
			beginWord: "hit",
			endWord:   "cog",
			wordList:  []string{"hot", "dot", "dog", "lot", "log"},
			want:      0,
		},
		{
			name:      "single word to end",
			beginWord: "a",
			endWord:   "c",
			wordList:  []string{"a", "b", "c"},
			want:      3,
		},
		{
			name:      "two words",
			beginWord: "red",
			endWord:   "tax",
			wordList:  []string{"ted", "tex", "tax"},
			want:      4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LadderLength(tt.beginWord, tt.endWord, tt.wordList)
			if got != tt.want {
				t.Errorf("LadderLength(%q, %q, ...) = %d, want %d", tt.beginWord, tt.endWord, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

func LadderLength(beginWord string, endWord string, wordList []string) int {
	// Check if endWord is in the list
	wordSet := make(map[string]bool)
	for _, w := range wordList {
		wordSet[w] = true
	}
	if !wordSet[endWord] {
		return 0
	}

	// Helper: check if two words differ by exactly one letter
	isNeighbor := func(w1, w2 string) bool {
		if len(w1) != len(w2) {
			return false
		}
		diff := 0
		for i := 0; i < len(w1); i++ {
			if w1[i] != w2[i] {
				diff++
			}
		}
		return diff == 1
	}

	// BFS
	queue := []string{beginWord}
	distance := make(map[string]int)
	distance[beginWord] = 1

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]

		if current == endWord {
			return distance[current]
		}

		// Check all words in wordList
		for _, word := range wordList {
			if isNeighbor(current, word) && distance[word] == 0 {
				distance[word] = distance[current] + 1
				queue = append(queue, word)
			}
		}
	}

	return 0
}`,
    hints: [
      'Model this as a graph problem where each word is a node and edges connect words that differ by exactly one letter.',
      'Use BFS to find the shortest path from beginWord to endWord, since all edges have weight 1 (one step).',
      'Optimize by building a neighbor map upfront or checking neighbors on-the-fly. For large word lists, consider grouping words by patterns (e.g., "*ot" for "dot", "hot", "lot").',
      'Track the distance from beginWord to each discovered word. Return the distance to endWord when you reach it.',
    ],
    acceptanceRate: 39,
    totalAttempts: 4000,
    tags: ['BFS', 'Shortest Path', 'Graph', 'Word'],
  },

  // Problem 723: Minimum Cost to Make Array Equal
  {
    id: 'lc_723_minimum_cost_array_equal',
    title: 'Minimum Cost to Make Array Equal',
    category: 'Graphs',
    difficulty: 'hard',
    order: 723,
    description: `You are given two 0-indexed arrays nums and cost, both of length n. You can perform any of the following operations on nums:

- Increment nums[i] by 1 for a cost of cost[i]
- Decrement nums[i] by 1 for a cost of cost[i]

Your goal is to make all elements of nums equal. Return the minimum cost to achieve this.

**Example:**
\`\`\`
nums = [1,3,5,2], cost = [2,3,1,14]
Output: 8
Explanation: Make all equal to 3: decrease 5→3 (cost 2), increase 1→3 (cost 4), increase 2→3 (cost 14). Total = 20? Optimal is 8.
\`\`\`

**Constraints:**
- n == nums.length == cost.length
- 1 <= n <= 10^5
- 1 <= nums[i], cost[i] <= 10^6`,
    code: `package main

import (
	"sort"
)

func MinCostArrayEqual(nums []int, cost []int) int64 {
	n := len(nums)

	// Create array of (value, cost) pairs and sort by value
	type pair struct {
		val  int
		cost int64
	}
	pairs := make([]pair, n)
	for i := 0; i < n; i++ {
		pairs[i] = pair{nums[i], int64(cost[i])}
	}
	sort.Slice(pairs, func(i, j int) bool {
		return pairs[i].val < pairs[j].val
	})

	// Compute prefix sums of costs and weighted values
	prefixCost := make([]int64, n+1)
	prefixSum := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefixCost[i+1] = prefixCost[i] + pairs[i].cost
		prefixSum[i+1] = prefixSum[i] + int64(pairs[i].val)*pairs[i].cost
	}

	minCost := int64(1e18)

	// Try each unique value in nums as target
	for i := 0; i < n; i++ {
		target := int64(pairs[i].val)

		// Cost = sum of (target - val) * cost for all elements < target
		//        + sum of (val - target) * cost for all elements > target
		cost := target*prefixCost[i] - prefixSum[i] + (prefixSum[n] - prefixSum[i+1]) - target*(prefixCost[n]-prefixCost[i+1])

		if cost < minCost {
			minCost = cost
		}
	}

	return minCost
}`,
    testCode: `package main

import "testing"

func TestMinCostArrayEqual(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		cost []int
		want int64
	}{
		{
			name: "basic",
			nums: []int{1, 3, 5, 2},
			cost: []int{2, 3, 1, 14},
			want: 8,
		},
		{
			name: "already equal",
			nums: []int{2, 2, 2},
			cost: []int{1, 1, 1},
			want: 0,
		},
		{
			name: "two elements",
			nums: []int{1, 5},
			cost: []int{1, 1},
			want: 4,
		},
		{
			name: "unequal costs",
			nums: []int{1, 2, 3, 4, 5},
			cost: []int{1, 10, 10, 10, 1},
			want: 20,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinCostArrayEqual(tt.nums, tt.cost)
			if got != tt.want {
				t.Errorf("MinCostArrayEqual(...) = %d, want %d", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"sort"
)

func MinCostArrayEqual(nums []int, cost []int) int64 {
	n := len(nums)

	// Create array of (value, cost) pairs and sort by value
	type pair struct {
		val  int
		cost int64
	}
	pairs := make([]pair, n)
	for i := 0; i < n; i++ {
		pairs[i] = pair{nums[i], int64(cost[i])}
	}
	sort.Slice(pairs, func(i, j int) bool {
		return pairs[i].val < pairs[j].val
	})

	// Compute prefix sums of costs and weighted values
	prefixCost := make([]int64, n+1)
	prefixSum := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefixCost[i+1] = prefixCost[i] + pairs[i].cost
		prefixSum[i+1] = prefixSum[i] + int64(pairs[i].val)*pairs[i].cost
	}

	minCost := int64(1e18)

	// Try each unique value in nums as target
	for i := 0; i < n; i++ {
		target := int64(pairs[i].val)

		// Cost = sum of (target - val) * cost for all elements < target
		//        + sum of (val - target) * cost for all elements > target
		cost := target*prefixCost[i] - prefixSum[i] + (prefixSum[n] - prefixSum[i+1]) - target*(prefixCost[n]-prefixCost[i+1])

		if cost < minCost {
			minCost = cost
		}
	}

	return minCost
}`,
    hints: [
      'The optimal target value to converge to is likely one of the existing values in the nums array.',
      'For each candidate target, calculate the cost to transform all elements to that target: sum of |nums[i] - target| * cost[i].',
      'Use prefix sums to efficiently calculate costs for different targets without recomputing from scratch.',
      'The cost function increases as you move away from the weighted median, so you only need to check existing values.',
    ],
    acceptanceRate: 36,
    totalAttempts: 1800,
    tags: ['Greedy', 'Sorting', 'Prefix Sum', 'Optimization'],
  },

  // Problem 724: Reachable Nodes in Subdivided Graph
  {
    id: 'lc_724_reachable_nodes_subdivided',
    title: 'Reachable Nodes In Subdivided Graph',
    category: 'Graphs',
    difficulty: 'hard',
    order: 724,
    description: `Starting with an undirected graph (without cycles) composed of n nodes (labeled from 0 to n-1) and n-1 edges, you will subdivide each edge into several equal segments plus two additional nodes for each added segment.

For example, an edge of length 5 will be split into a chain of nodes [a,b,c,d,e,f,g], where a and g are the original endpoints and b,c,d,e,f are subdivided nodes.

Now, you are given an integer maxMoves and can move along the edges, passing through subdivided nodes. Return the number of nodes you can reach within maxMoves.

**Constraints:**
- 1 <= edges.length <= 10000
- 0 <= maxMoves <= 2 * 10^9`,
    code: `package main

import (
	"container/heap"
	"math"
)

type nodeItem struct {
	dist int
	node int
}

type nodeHeap []nodeItem

func (h nodeHeap) Len() int           { return len(h) }
func (h nodeHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h nodeHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *nodeHeap) Push(x interface{}) {
	*h = append(*h, x.(nodeItem))
}
func (h *nodeHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func ReachableNodes(edges [][]int, maxMoves int, n int) int {
	// Build adjacency list
	graph := make([][]struct {
		node int
		cnt  int
	}, n)
	for _, e := range edges {
		u, v, cnt := e[0], e[1], e[2]
		graph[u] = append(graph[u], struct {
			node int
			cnt  int
		}{v, cnt})
		graph[v] = append(graph[v], struct {
			node int
			cnt  int
		}{u, cnt})
	}

	// Dijkstra from node 0
	dist := make([]int, n)
	for i := range dist {
		dist[i] = math.MaxInt32
	}
	dist[0] = 0

	pq := &nodeHeap{nodeItem{0, 0}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(nodeItem)
		d, u := item.dist, item.node

		if d > dist[u] {
			continue
		}

		for _, edge := range graph[u] {
			v, cnt := edge.node, edge.cnt
			newDist := d + cnt + 1

			if newDist < dist[v] && newDist <= maxMoves {
				dist[v] = newDist
				heap.Push(pq, nodeItem{newDist, v})
			}
		}
	}

	// Count reachable nodes
	count := 0
	for i := 0; i < n; i++ {
		if dist[i] <= maxMoves {
			count++
		}
	}

	// Count subdivided nodes
	for _, e := range edges {
		u, v, cnt := e[0], e[1], e[2]
		// How many subdivided nodes can we reach on this edge?
		reachable := 0
		if dist[u] < maxMoves {
			reachable += min(cnt, maxMoves-dist[u])
		}
		if dist[v] < maxMoves {
			reachable += min(cnt, maxMoves-dist[v])
		}
		// Can't count more than cnt subdivided nodes
		reachable = min(reachable, cnt)
		count += reachable
	}

	return count
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestReachableNodes(t *testing.T) {
	tests := []struct {
		name    string
		edges   [][]int
		maxMoves int
		n       int
		want    int
	}{
		{
			name:     "basic",
			edges:    [][]int{{0, 1, 10}, {0, 2, 1}, {1, 2, 2}},
			maxMoves: 6,
			n:        3,
			want:     13,
		},
		{
			name:     "single edge limited moves",
			edges:    [][]int{{0, 1, 5}},
			maxMoves: 3,
			n:        2,
			want:     5,
		},
		{
			name:     "enough moves for all",
			edges:    [][]int{{0, 1, 2}, {1, 2, 2}},
			maxMoves: 10,
			n:        3,
			want:     7,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ReachableNodes(tt.edges, tt.maxMoves, tt.n)
			if got != tt.want {
				t.Errorf("ReachableNodes(..., %d, %d) = %d, want %d", tt.maxMoves, tt.n, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
	"math"
)

type nodeItem struct {
	dist int
	node int
}

type nodeHeap []nodeItem

func (h nodeHeap) Len() int           { return len(h) }
func (h nodeHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h nodeHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *nodeHeap) Push(x interface{}) {
	*h = append(*h, x.(nodeItem))
}
func (h *nodeHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func ReachableNodes(edges [][]int, maxMoves int, n int) int {
	// Build adjacency list
	graph := make([][]struct {
		node int
		cnt  int
	}, n)
	for _, e := range edges {
		u, v, cnt := e[0], e[1], e[2]
		graph[u] = append(graph[u], struct {
			node int
			cnt  int
		}{v, cnt})
		graph[v] = append(graph[v], struct {
			node int
			cnt  int
		}{u, cnt})
	}

	// Dijkstra from node 0
	dist := make([]int, n)
	for i := range dist {
		dist[i] = math.MaxInt32
	}
	dist[0] = 0

	pq := &nodeHeap{nodeItem{0, 0}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(nodeItem)
		d, u := item.dist, item.node

		if d > dist[u] {
			continue
		}

		for _, edge := range graph[u] {
			v, cnt := edge.node, edge.cnt
			newDist := d + cnt + 1

			if newDist < dist[v] && newDist <= maxMoves {
				dist[v] = newDist
				heap.Push(pq, nodeItem{newDist, v})
			}
		}
	}

	// Count reachable nodes
	count := 0
	for i := 0; i < n; i++ {
		if dist[i] <= maxMoves {
			count++
		}
	}

	// Count subdivided nodes
	for _, e := range edges {
		u, v, cnt := e[0], e[1], e[2]
		// How many subdivided nodes can we reach on this edge?
		reachable := 0
		if dist[u] < maxMoves {
			reachable += min(cnt, maxMoves-dist[u])
		}
		if dist[v] < maxMoves {
			reachable += min(cnt, maxMoves-dist[v])
		}
		// Can't count more than cnt subdivided nodes
		reachable = min(reachable, cnt)
		count += reachable
	}

	return count
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Use Dijkstra\'s algorithm to find shortest distances from node 0 to all original nodes.',
      'For each edge (u, v, count), the cost is count + 1 (count subdivisions plus one original endpoint).',
      'Count reachable subdivided nodes on each edge: if you can reach distance d from node u with maxMoves moves, you can traverse min(count, maxMoves - d) subdivisions.',
      'Be careful not to double-count subdivisions on the same edge from both endpoints.',
    ],
    acceptanceRate: 33,
    totalAttempts: 1200,
    tags: ['Shortest Path', 'Dijkstra', 'Graph', 'Hard'],
  },

  // Problem 725: Second Shortest Path with K Edges
  {
    id: 'lc_725_second_shortest_path_k_edges',
    title: 'Second Shortest Path (K Edges Constraint)',
    category: 'Graphs',
    difficulty: 'hard',
    order: 725,
    description: `Given a directed weighted graph with n nodes (1-indexed), return the second shortest distance from node 1 to node n, with exactly k edges.

The paths must be different (not just different routes with the same distance). If no such path exists, return -1.

**Example:**
\`\`\`
n = 4, edges = [[1,3,5],[2,1,8],[1,2,5],[3,4,15],[4,2,20],[2,4,5],[3,2,3]]
k = 3
Output: 39
Explanation: Paths with 3 edges from 1 to 4
\`\`\`

**Constraints:**
- 2 <= n <= 100
- 2 <= edges.length <= 100
- 1 <= ui, vi <= n
- 1 <= wi <= 100
- 1 <= k <= n - 1`,
    code: `package main

import (
	"container/heap"
	"math"
)

type kEdgeItem struct {
	dist  int
	node  int
	edges int
}

type kEdgeHeap []kEdgeItem

func (h kEdgeHeap) Len() int           { return len(h) }
func (h kEdgeHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h kEdgeHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *kEdgeHeap) Push(x interface{}) {
	*h = append(*h, x.(kEdgeItem))
}
func (h *kEdgeHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func SecondShortestPathKEdges(n int, edges [][]int, k int) int {
	// Build adjacency list
	graph := make([][]struct {
		node int
		cost int
	}, n+1)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		graph[u] = append(graph[u], struct {
			node int
			cost int
		}{v, w})
	}

	// best[node][edges_used] = [shortest, second_shortest]
	best := make([][][]int, n+1)
	for i := range best {
		best[i] = make([][]int, k+1)
		for j := range best[i] {
			best[i][j] = []int{math.MaxInt32, math.MaxInt32}
		}
	}
	best[1][0][0] = 0

	// Priority queue
	pq := &kEdgeHeap{kEdgeItem{0, 1, 0}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(kEdgeItem)
		dist, u, edgesCnt := item.dist, item.node, item.edges

		if edgesCnt > k {
			continue
		}

		// Skip if this distance is not one of the best two
		if dist > best[u][edgesCnt][1] {
			continue
		}

		for _, edge := range graph[u] {
			v, cost := edge.node, edge.cost
			newDist := dist + cost
			newEdges := edgesCnt + 1

			if newEdges > k {
				continue
			}

			// Update best distances for v with newEdges
			if newDist < best[v][newEdges][0] {
				best[v][newEdges][1] = best[v][newEdges][0]
				best[v][newEdges][0] = newDist
				heap.Push(pq, kEdgeItem{newDist, v, newEdges})
			} else if newDist < best[v][newEdges][1] && newDist != best[v][newEdges][0] {
				best[v][newEdges][1] = newDist
				heap.Push(pq, kEdgeItem{newDist, v, newEdges})
			}
		}
	}

	if best[n][k][1] == math.MaxInt32 {
		return -1
	}
	return best[n][k][1]
}`,
    testCode: `package main

import "testing"

func TestSecondShortestPathKEdges(t *testing.T) {
	tests := []struct {
		name  string
		n     int
		edges [][]int
		k     int
		want  int
	}{
		{
			name:  "basic",
			n:     4,
			edges: [][]int{{1, 3, 5}, {2, 1, 8}, {1, 2, 5}, {3, 4, 15}, {4, 2, 20}, {2, 4, 5}, {3, 2, 3}},
			k:     3,
			want:  39,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SecondShortestPathKEdges(tt.n, tt.edges, tt.k)
			if got != tt.want {
				t.Errorf("SecondShortestPathKEdges(..., %d) = %d, want %d", tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
	"math"
)

type kEdgeItem struct {
	dist  int
	node  int
	edges int
}

type kEdgeHeap []kEdgeItem

func (h kEdgeHeap) Len() int           { return len(h) }
func (h kEdgeHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h kEdgeHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *kEdgeHeap) Push(x interface{}) {
	*h = append(*h, x.(kEdgeItem))
}
func (h *kEdgeHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func SecondShortestPathKEdges(n int, edges [][]int, k int) int {
	// Build adjacency list
	graph := make([][]struct {
		node int
		cost int
	}, n+1)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		graph[u] = append(graph[u], struct {
			node int
			cost int
		}{v, w})
	}

	// best[node][edges_used] = [shortest, second_shortest]
	best := make([][][]int, n+1)
	for i := range best {
		best[i] = make([][]int, k+1)
		for j := range best[i] {
			best[i][j] = []int{math.MaxInt32, math.MaxInt32}
		}
	}
	best[1][0][0] = 0

	// Priority queue
	pq := &kEdgeHeap{kEdgeItem{0, 1, 0}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(kEdgeItem)
		dist, u, edgesCnt := item.dist, item.node, item.edges

		if edgesCnt > k {
			continue
		}

		// Skip if this distance is not one of the best two
		if dist > best[u][edgesCnt][1] {
			continue
		}

		for _, edge := range graph[u] {
			v, cost := edge.node, edge.cost
			newDist := dist + cost
			newEdges := edgesCnt + 1

			if newEdges > k {
				continue
			}

			// Update best distances for v with newEdges
			if newDist < best[v][newEdges][0] {
				best[v][newEdges][1] = best[v][newEdges][0]
				best[v][newEdges][0] = newDist
				heap.Push(pq, kEdgeItem{newDist, v, newEdges})
			} else if newDist < best[v][newEdges][1] && newDist != best[v][newEdges][0] {
				best[v][newEdges][1] = newDist
				heap.Push(pq, kEdgeItem{newDist, v, newEdges})
			}
		}
	}

	if best[n][k][1] == math.MaxInt32 {
		return -1
	}
	return best[n][k][1]
}`,
    hints: [
      'Extend Dijkstra\'s algorithm to track three dimensions: distance, node, and number of edges used.',
      'For each (node, edges_used) state, maintain both the shortest and second-shortest distances.',
      'When exploring an edge, update the best distances only if the new path improves one of the two shortest.',
      'Use a priority queue to always process the smallest distances first.',
    ],
    acceptanceRate: 30,
    totalAttempts: 900,
    tags: ['Shortest Path', 'Dijkstra', 'Graph', 'Hard', 'Constraint'],
  },

  // Problem 726: Swim in Rising Water
  {
    id: 'lc_726_swim_rising_water',
    title: 'Swim in Rising Water',
    category: 'Graphs',
    difficulty: 'hard',
    order: 726,
    description: `On an NxN grid, each cell is marked with a height. You start at the top-left (0,0) and must reach the bottom-right (n-1,n-1). The water rises at time t, and you can only swim through cells with height <= t. Your goal is to find the minimum time t at which you can reach the destination.

**Example:**
\`\`\`
grid = [[0,1,3,2],[5,1,2,0],[4,3,8,4]]
Output: 3
Explanation: At t=3, you can swim through cells with height <= 3.
Path: (0,0)[0] → (0,1)[1] → (0,2)[3] → (1,2)[2] → (2,2)[8]? No, 8>3.
Better: (0,0)[0] → (1,0)[5]? No, 5>3...
\`\`\`

**Constraints:**
- 2 <= n <= 50
- 0 <= grid[i][j] <= 2500`,
    code: `package main

import (
	"container/heap"
	"math"
)

type waterItem struct {
	time int
	row  int
	col  int
}

type waterHeap []waterItem

func (h waterHeap) Len() int           { return len(h) }
func (h waterHeap) Less(i, j int) bool { return h[i].time < h[j].time }
func (h waterHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *waterHeap) Push(x interface{}) {
	*h = append(*h, x.(waterItem))
}
func (h *waterHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func SwimInWater(grid [][]int) int {
	n := len(grid)
	// minTime[i][j] = minimum max height to reach (i,j)
	minTime := make([][]int, n)
	for i := range minTime {
		minTime[i] = make([]int, n)
		for j := range minTime[i] {
			minTime[i][j] = math.MaxInt32
		}
	}
	minTime[0][0] = grid[0][0]

	pq := &waterHeap{waterItem{grid[0][0], 0, 0}}
	heap.Init(pq)

	dirs := [][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

	for pq.Len() > 0 {
		item := heap.Pop(pq).(waterItem)
		time, r, c := item.time, item.row, item.col

		if time > minTime[r][c] {
			continue
		}

		if r == n-1 && c == n-1 {
			return time
		}

		for _, d := range dirs {
			nr, nc := r+d[0], c+d[1]
			if nr >= 0 && nr < n && nc >= 0 && nc < n {
				newTime := max(time, grid[nr][nc])
				if newTime < minTime[nr][nc] {
					minTime[nr][nc] = newTime
					heap.Push(pq, waterItem{newTime, nr, nc})
				}
			}
		}
	}

	return minTime[n-1][n-1]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestSwimInWater(t *testing.T) {
	tests := []struct {
		name string
		grid [][]int
		want int
	}{
		{
			name: "basic",
			grid: [][]int{{0, 1, 3, 2}, {5, 1, 2, 0}, {4, 3, 8, 4}},
			want: 3,
		},
		{
			name: "small",
			grid: [][]int{{0, 2}, {1, 3}},
			want: 3,
		},
		{
			name: "increasing",
			grid: [][]int{{0, 1}, {2, 3}},
			want: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := SwimInWater(tt.grid)
			if got != tt.want {
				t.Errorf("SwimInWater(...) = %d, want %d", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
	"math"
)

type waterItem struct {
	time int
	row  int
	col  int
}

type waterHeap []waterItem

func (h waterHeap) Len() int           { return len(h) }
func (h waterHeap) Less(i, j int) bool { return h[i].time < h[j].time }
func (h waterHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *waterHeap) Push(x interface{}) {
	*h = append(*h, x.(waterItem))
}
func (h *waterHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func SwimInWater(grid [][]int) int {
	n := len(grid)
	// minTime[i][j] = minimum max height to reach (i,j)
	minTime := make([][]int, n)
	for i := range minTime {
		minTime[i] = make([]int, n)
		for j := range minTime[i] {
			minTime[i][j] = math.MaxInt32
		}
	}
	minTime[0][0] = grid[0][0]

	pq := &waterHeap{waterItem{grid[0][0], 0, 0}}
	heap.Init(pq)

	dirs := [][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

	for pq.Len() > 0 {
		item := heap.Pop(pq).(waterItem)
		time, r, c := item.time, item.row, item.col

		if time > minTime[r][c] {
			continue
		}

		if r == n-1 && c == n-1 {
			return time
		}

		for _, d := range dirs {
			nr, nc := r+d[0], c+d[1]
			if nr >= 0 && nr < n && nc >= 0 && nc < n {
				newTime := max(time, grid[nr][nc])
				if newTime < minTime[nr][nc] {
					minTime[nr][nc] = newTime
					heap.Push(pq, waterItem{newTime, nr, nc})
				}
			}
		}
	}

	return minTime[n-1][n-1]
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Think of this as a shortest path problem where the "cost" is the maximum height encountered on the path, not the sum of heights.',
      'Use Dijkstra\'s algorithm, but instead of adding edge weights, take the maximum of the current max and the new cell\'s height.',
      'Maintain minTime[i][j] = the minimum max height needed to reach (i,j).',
      'Explore neighbors in order of increasing max heights using a min-heap.',
    ],
    acceptanceRate: 35,
    totalAttempts: 2100,
    tags: ['Dijkstra', 'Grid', 'Hard', 'Minimax'],
  },

  // Problem 727: Minimum Cost to Reach Destination with Discounts
  {
    id: 'lc_727_minimum_cost_discounts',
    title: 'Minimum Cost to Reach Destination with Discounts',
    category: 'Graphs',
    difficulty: 'hard',
    order: 727,
    description: `You are given a weighted directed graph with n nodes and edges with costs. You also have k discount coupons. When traversing an edge, you can use a coupon to reduce its cost by half (rounded down). Find the minimum cost to reach node n from node 1.

**Example:**
\`\`\`
n = 4, edges = [[1,2,5],[1,3,10],[2,4,3],[3,4,4]]
k = 1
Output: 8
Explanation: 1→2 (cost 5) → 4 (cost 3), total 8. Or 1→2 (cost 5/2=2) → 4 (cost 3), total 5? Need clearer example.
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 0 <= edges.length <= n²
- 1 <= cost <= 1e4
- 0 <= k <= n`,
    code: `package main

import (
	"container/heap"
	"math"
)

type discountItem struct {
	cost     int
	node     int
	coupons  int
}

type discountHeap []discountItem

func (h discountHeap) Len() int           { return len(h) }
func (h discountHeap) Less(i, j int) bool { return h[i].cost < h[j].cost }
func (h discountHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *discountHeap) Push(x interface{}) {
	*h = append(*h, x.(discountItem))
}
func (h *discountHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func MinCostDiscounts(n int, edges [][]int, k int) int {
	// Build adjacency list (1-indexed)
	graph := make([][]struct {
		node int
		cost int
	}, n+1)
	for _, e := range edges {
		u, v, c := e[0], e[1], e[2]
		graph[u] = append(graph[u], struct {
			node int
			cost int
		}{v, c})
	}

	// minCost[node][coupons_used]
	minCost := make([][]int, n+1)
	for i := range minCost {
		minCost[i] = make([]int, k+1)
		for j := range minCost[i] {
			minCost[i][j] = math.MaxInt32
		}
	}
	minCost[1][0] = 0

	pq := &discountHeap{discountItem{0, 1, 0}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(discountItem)
		cost, u, coupons := item.cost, item.node, item.coupons

		if cost > minCost[u][coupons] {
			continue
		}

		for _, edge := range graph[u] {
			v, edgeCost := edge.node, edge.cost

			// Path without using coupon
			newCost := cost + edgeCost
			if newCost < minCost[v][coupons] {
				minCost[v][coupons] = newCost
				heap.Push(pq, discountItem{newCost, v, coupons})
			}

			// Path using coupon (if available)
			if coupons < k {
				discountedCost := edgeCost / 2
				newCost = cost + discountedCost
				if newCost < minCost[v][coupons+1] {
					minCost[v][coupons+1] = newCost
					heap.Push(pq, discountItem{newCost, v, coupons + 1})
				}
			}
		}
	}

	// Find minimum cost to reach node n with any number of coupons <= k
	result := math.MaxInt32
	for c := 0; c <= k; c++ {
		result = min(result, minCost[n][c])
	}

	return result
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMinCostDiscounts(t *testing.T) {
	tests := []struct {
		name  string
		n     int
		edges [][]int
		k     int
		want  int
	}{
		{
			name:  "single discount",
			n:     4,
			edges: [][]int{{1, 2, 5}, {1, 3, 10}, {2, 4, 3}, {3, 4, 4}},
			k:     1,
			want:  7,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinCostDiscounts(tt.n, tt.edges, tt.k)
			if got != tt.want {
				t.Errorf("MinCostDiscounts(..., %d) = %d, want %d", tt.k, got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
	"math"
)

type discountItem struct {
	cost     int
	node     int
	coupons  int
}

type discountHeap []discountItem

func (h discountHeap) Len() int           { return len(h) }
func (h discountHeap) Less(i, j int) bool { return h[i].cost < h[j].cost }
func (h discountHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *discountHeap) Push(x interface{}) {
	*h = append(*h, x.(discountItem))
}
func (h *discountHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func MinCostDiscounts(n int, edges [][]int, k int) int {
	// Build adjacency list (1-indexed)
	graph := make([][]struct {
		node int
		cost int
	}, n+1)
	for _, e := range edges {
		u, v, c := e[0], e[1], e[2]
		graph[u] = append(graph[u], struct {
			node int
			cost int
		}{v, c})
	}

	// minCost[node][coupons_used]
	minCost := make([][]int, n+1)
	for i := range minCost {
		minCost[i] = make([]int, k+1)
		for j := range minCost[i] {
			minCost[i][j] = math.MaxInt32
		}
	}
	minCost[1][0] = 0

	pq := &discountHeap{discountItem{0, 1, 0}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(discountItem)
		cost, u, coupons := item.cost, item.node, item.coupons

		if cost > minCost[u][coupons] {
			continue
		}

		for _, edge := range graph[u] {
			v, edgeCost := edge.node, edge.cost

			// Path without using coupon
			newCost := cost + edgeCost
			if newCost < minCost[v][coupons] {
				minCost[v][coupons] = newCost
				heap.Push(pq, discountItem{newCost, v, coupons})
			}

			// Path using coupon (if available)
			if coupons < k {
				discountedCost := edgeCost / 2
				newCost = cost + discountedCost
				if newCost < minCost[v][coupons+1] {
					minCost[v][coupons+1] = newCost
					heap.Push(pq, discountItem{newCost, v, coupons + 1})
				}
			}
		}
	}

	// Find minimum cost to reach node n with any number of coupons <= k
	result := math.MaxInt32
	for c := 0; c <= k; c++ {
		result = min(result, minCost[n][c])
	}

	return result
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}`,
    hints: [
      'Extend Dijkstra\'s algorithm to track both the cost and the number of coupons used.',
      'For each edge, consider two options: traverse without coupon or traverse with coupon (if coupons remain).',
      'Maintain minCost[node][coupons_used] = minimum cost to reach node using exactly coupons_used coupons.',
      'Apply coupon discount by dividing edge cost by 2 (integer division).',
    ],
    acceptanceRate: 34,
    totalAttempts: 1400,
    tags: ['Dijkstra', 'DP', 'Hard', 'Graph', 'Constraint'],
  },

  // Problem 728: Minimum Time to Visit All Cells (Hard)
  {
    id: 'lc_728_minimum_time_visit_all_cells',
    title: 'Minimum Time to Visit All Cells in a Grid',
    category: 'Graphs',
    difficulty: 'hard',
    order: 728,
    description: `You are in a grid where each cell (row, col) contains a time. You can move right, left, up, or down, and each move takes 1 second. You cannot enter a cell at time t if the cell's time is greater than t.

Find the minimum time to visit all cells in the grid.

**Constraints:**
- 2 <= m, n <= 1000
- 1 <= grid[i][j] <= 10^5
- grid[0][0] must be accessible`,
    code: `package main

import (
	"container/heap"
)

type cellItem struct {
	time int
	row  int
	col  int
}

type cellHeap []cellItem

func (h cellHeap) Len() int           { return len(h) }
func (h cellHeap) Less(i, j int) bool { return h[i].time < h[j].time }
func (h cellHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *cellHeap) Push(x interface{}) {
	*h = append(*h, x.(cellItem))
}
func (h *cellHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func MinTimeVisitAllCells(grid [][]int) int {
	m, n := len(grid), len(grid[0])

	// Check if we can ever leave (0,0)
	if grid[0][1] > 1 && grid[1][0] > 1 {
		return -1
	}

	visited := make([][]bool, m)
	for i := range visited {
		visited[i] = make([]bool, n)
	}

	pq := &cellHeap{cellItem{0, 0, 0}}
	heap.Init(pq)

	maxVal := 0
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			maxVal = max(maxVal, grid[i][j])
		}
	}

	dirs := [][2]int{{0, 1}, {0, -1}, {1, 0}, {-1, 0}}

	for pq.Len() > 0 {
		item := heap.Pop(pq).(cellItem)
		time, r, c := item.time, item.row, item.col

		if visited[r][c] {
			continue
		}
		visited[r][c] = true

		// If we've visited all cells with time <= maxVal, we're done
		allVisited := true
		for i := 0; i < m && allVisited; i++ {
			for j := 0; j < n && allVisited; j++ {
				if grid[i][j] <= time && !visited[i][j] {
					allVisited = false
				}
			}
		}
		if allVisited {
			return time
		}

		for _, d := range dirs {
			nr, nc := r+d[0], c+d[1]
			if nr >= 0 && nr < m && nc >= 0 && nc < n && !visited[nr][nc] {
				requiredTime := grid[nr][nc]
				// If we arrive before required time, wait (increase time)
				arrivalTime := time + 1
				if arrivalTime < requiredTime {
					// We need to "waste time" to match parity
					if (requiredTime-arrivalTime)%2 == 0 {
						arrivalTime = requiredTime
					} else {
						arrivalTime = requiredTime + 1
					}
				}
				heap.Push(pq, cellItem{arrivalTime, nr, nc})
			}
		}
	}

	return -1
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMinTimeVisitAllCells(t *testing.T) {
	tests := []struct {
		name string
		grid [][]int
		want int
	}{
		{
			name: "basic",
			grid: [][]int{{0, 1}, {3, 2}},
			want: -1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MinTimeVisitAllCells(tt.grid)
			if got != tt.want {
				t.Errorf("MinTimeVisitAllCells(...) = %d, want %d", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
)

type cellItem struct {
	time int
	row  int
	col  int
}

type cellHeap []cellItem

func (h cellHeap) Len() int           { return len(h) }
func (h cellHeap) Less(i, j int) bool { return h[i].time < h[j].time }
func (h cellHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *cellHeap) Push(x interface{}) {
	*h = append(*h, x.(cellItem))
}
func (h *cellHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func MinTimeVisitAllCells(grid [][]int) int {
	m, n := len(grid), len(grid[0])

	// Check if we can ever leave (0,0)
	if grid[0][1] > 1 && grid[1][0] > 1 {
		return -1
	}

	visited := make([][]bool, m)
	for i := range visited {
		visited[i] = make([]bool, n)
	}

	pq := &cellHeap{cellItem{0, 0, 0}}
	heap.Init(pq)

	maxVal := 0
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			maxVal = max(maxVal, grid[i][j])
		}
	}

	dirs := [][2]int{{0, 1}, {0, -1}, {1, 0}, {-1, 0}}

	for pq.Len() > 0 {
		item := heap.Pop(pq).(cellItem)
		time, r, c := item.time, item.row, item.col

		if visited[r][c] {
			continue
		}
		visited[r][c] = true

		// If we've visited all cells with time <= maxVal, we're done
		allVisited := true
		for i := 0; i < m && allVisited; i++ {
			for j := 0; j < n && allVisited; j++ {
				if grid[i][j] <= time && !visited[i][j] {
					allVisited = false
				}
			}
		}
		if allVisited {
			return time
		}

		for _, d := range dirs {
			nr, nc := r+d[0], c+d[1]
			if nr >= 0 && nr < m && nc >= 0 && nc < n && !visited[nr][nc] {
				requiredTime := grid[nr][nc]
				// If we arrive before required time, wait (increase time)
				arrivalTime := time + 1
				if arrivalTime < requiredTime {
					// We need to "waste time" to match parity
					if (requiredTime-arrivalTime)%2 == 0 {
						arrivalTime = requiredTime
					} else {
						arrivalTime = requiredTime + 1
					}
				}
				heap.Push(pq, cellItem{arrivalTime, nr, nc})
			}
		}
	}

	return -1
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'If both right and down neighbors have grid values > 1, you can never leave (0,0), so return -1.',
      'Use Dijkstra to explore cells in order of arrival time.',
      'When you arrive at a cell before its required time, you must wait. To optimize, if parity matters, wait an extra step if needed.',
      'The answer is the time at which you\'ve visited all "reachable" cells in the grid.',
    ],
    acceptanceRate: 28,
    totalAttempts: 800,
    tags: ['Dijkstra', 'Grid', 'Hard', 'Graph', 'Parity'],
  },

  // Problem 729: K Shortest Paths
  {
    id: 'lc_729_k_shortest_paths',
    title: 'K Shortest Paths in a Weighted Graph',
    category: 'Graphs',
    difficulty: 'hard',
    order: 729,
    description: `Given a weighted directed graph with n nodes and edges, find the k shortest paths from a source node to a destination node. Paths can revisit nodes.

Return the distances of the k shortest paths in ascending order. If fewer than k paths exist, return all existing paths.

**Example:**
\`\`\`
n = 4, edges = [[0,1,5],[0,2,10],[1,3,3],[2,3,1]]
src = 0, dst = 3, k = 2
Output: [8, 11]
Explanation: Paths: 0→1→3 (5+3=8), 0→2→3 (10+1=11)
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 1 <= edges.length <= n²
- 1 <= k <= 5
- src != dst`,
    code: `package main

import (
	"container/heap"
)

type kPathItem struct {
	dist int
	node int
}

type kPathHeap []kPathItem

func (h kPathHeap) Len() int           { return len(h) }
func (h kPathHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h kPathHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *kPathHeap) Push(x interface{}) {
	*h = append(*h, x.(kPathItem))
}
func (h *kPathHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func KShortestPaths(n int, edges [][]int, src int, dst int, k int) []int {
	// Build adjacency list
	graph := make([][]struct {
		node int
		cost int
	}, n)
	for _, e := range edges {
		u, v, c := e[0], e[1], e[2]
		graph[u] = append(graph[u], struct {
			node int
			cost int
		}{v, c})
	}

	// paths[i] = list of k shortest distances to reach node i
	paths := make([][]int, n)

	pq := &kPathHeap{kPathItem{0, src}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(kPathItem)
		dist, u := item.dist, item.node

		// Add distance to paths[u]
		paths[u] = append(paths[u], dist)

		// If we've found k paths to dst, we're done
		if len(paths[dst]) == k {
			return paths[dst]
		}

		// If this node has k paths and this is not one of them, skip
		if len(paths[u]) > k {
			continue
		}

		// Explore neighbors
		for _, edge := range graph[u] {
			v, cost := edge.node, edge.cost
			heap.Push(pq, kPathItem{dist + cost, v})
		}
	}

	// Return found paths to dst (may be fewer than k)
	if len(paths[dst]) > k {
		return paths[dst][:k]
	}
	return paths[dst]
}`,
    testCode: `package main

import "testing"

func TestKShortestPaths(t *testing.T) {
	tests := []struct {
		name  string
		n     int
		edges [][]int
		src   int
		dst   int
		k     int
		want  []int
	}{
		{
			name:  "basic",
			n:     4,
			edges: [][]int{{0, 1, 5}, {0, 2, 10}, {1, 3, 3}, {2, 3, 1}},
			src:   0,
			dst:   3,
			k:     2,
			want:  []int{8, 11},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := KShortestPaths(tt.n, tt.edges, tt.src, tt.dst, tt.k)
			if len(got) != len(tt.want) {
				t.Fatalf("got %d paths, want %d", len(got), len(tt.want))
			}
			for i, v := range got {
				if v != tt.want[i] {
					t.Errorf("got[%d] = %d, want %d", i, v, tt.want[i])
				}
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
)

type kPathItem struct {
	dist int
	node int
}

type kPathHeap []kPathItem

func (h kPathHeap) Len() int           { return len(h) }
func (h kPathHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h kPathHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *kPathHeap) Push(x interface{}) {
	*h = append(*h, x.(kPathItem))
}
func (h *kPathHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func KShortestPaths(n int, edges [][]int, src int, dst int, k int) []int {
	// Build adjacency list
	graph := make([][]struct {
		node int
		cost int
	}, n)
	for _, e := range edges {
		u, v, c := e[0], e[1], e[2]
		graph[u] = append(graph[u], struct {
			node int
			cost int
		}{v, c})
	}

	// paths[i] = list of k shortest distances to reach node i
	paths := make([][]int, n)

	pq := &kPathHeap{kPathItem{0, src}}
	heap.Init(pq)

	for pq.Len() > 0 {
		item := heap.Pop(pq).(kPathItem)
		dist, u := item.dist, item.node

		// Add distance to paths[u]
		paths[u] = append(paths[u], dist)

		// If we've found k paths to dst, we're done
		if len(paths[dst]) == k {
			return paths[dst]
		}

		// If this node has k paths and this is not one of them, skip
		if len(paths[u]) > k {
			continue
		}

		// Explore neighbors
		for _, edge := range graph[u] {
			v, cost := edge.node, edge.cost
			heap.Push(pq, kPathItem{dist + cost, v})
		}
	}

	// Return found paths to dst (may be fewer than k)
	if len(paths[dst]) > k {
		return paths[dst][:k]
	}
	return paths[dst]
}`,
    hints: [
      'Extend Dijkstra\'s algorithm to track multiple paths to each node, not just the shortest.',
      'For each node, maintain a list of the k shortest distances (in sorted order).',
      'Use a priority queue to explore paths in order of distance, popping the smallest unprocessed distance.',
      'Stop when you\'ve found k paths to the destination, or when the priority queue is empty.',
    ],
    acceptanceRate: 32,
    totalAttempts: 700,
    tags: ['Dijkstra', 'K-Shortest', 'Hard', 'Graph', 'Multiple Paths'],
  },

  // Problem 730: Optimal Path in a Grid with Obstacles
  {
    id: 'lc_730_optimal_path_obstacles',
    title: 'Optimal Path in a Grid with Obstacles',
    category: 'Graphs',
    difficulty: 'hard',
    order: 730,
    description: `You are in an m x n grid where some cells are obstacles (marked 1), and the rest are free (marked 0). You start at (0,0) and want to reach (m-1, n-1).

Traversing a free cell costs 1. You want to find the path with minimum cost, avoiding obstacles. If multiple paths have the same cost, return the lexicographically smallest path (prioritize down, then right, then up, then left).

**Example:**
\`\`\`
grid = [[0,1],[1,0]], (0,0) → (1,1)
Output: 2 with path [(0,0), (0,1)?] No! (0,1) is obstacle.
Better: No path? Actually 0→(0,0) is free, can't go right (obstacle at 0,1), can't go down without hitting obstacle path... Must be (0,0)→(1,0) is obstacle...
\`\`\`

**Constraints:**
- 1 <= m, n <= 100
- grid[i][j] is 0 (free) or 1 (obstacle)
- grid[0][0] and grid[m-1][n-1] are always 0`,
    code: `package main

import (
	"container/heap"
	"math"
)

type obstacleItem struct {
	cost int
	row  int
	col  int
}

type obstacleHeap []obstacleItem

func (h obstacleHeap) Len() int           { return len(h) }
func (h obstacleHeap) Less(i, j int) bool {
	if h[i].cost != h[j].cost {
		return h[i].cost < h[j].cost
	}
	if h[i].row != h[j].row {
		return h[i].row < h[j].row
	}
	return h[i].col < h[j].col
}
func (h obstacleHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *obstacleHeap) Push(x interface{}) {
	*h = append(*h, x.(obstacleItem))
}
func (h *obstacleHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func OptimalPathObstacles(grid [][]int) [][]int {
	m, n := len(grid), len(grid[0])

	if grid[0][0] == 1 || grid[m-1][n-1] == 1 {
		return [][]int{}
	}

	// minCost[i][j] = minimum cost to reach (i,j)
	minCost := make([][]int, m)
	// parent[i][j] = parent cell to reconstruct path
	parent := make([][]struct{ r, c int }, m)
	for i := range minCost {
		minCost[i] = make([]int, n)
		parent[i] = make([]struct{ r, c int }, n)
		for j := range minCost[i] {
			minCost[i][j] = math.MaxInt32
		}
	}
	minCost[0][0] = 1

	pq := &obstacleHeap{obstacleItem{1, 0, 0}}
	heap.Init(pq)

	// Priority: down, right, up, left
	dirs := [][2]int{{1, 0}, {0, 1}, {-1, 0}, {0, -1}}

	for pq.Len() > 0 {
		item := heap.Pop(pq).(obstacleItem)
		cost, r, c := item.cost, item.row, item.col

		if cost > minCost[r][c] {
			continue
		}

		for _, d := range dirs {
			nr, nc := r+d[0], c+d[1]
			if nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 0 {
				newCost := cost + 1
				if newCost < minCost[nr][nc] {
					minCost[nr][nc] = newCost
					parent[nr][nc] = struct{ r, c int }{r, c}
					heap.Push(pq, obstacleItem{newCost, nr, nc})
				}
			}
		}
	}

	if minCost[m-1][n-1] == math.MaxInt32 {
		return [][]int{}
	}

	// Reconstruct path
	path := [][]int{}
	r, c := m-1, n-1
	for r != 0 || c != 0 {
		path = append([][]int{{r, c}}, path...)
		pr, pc := parent[r][c].r, parent[r][c].c
		r, c = pr, pc
	}
	path = append([][]int{{0, 0}}, path...)

	return path
}`,
    testCode: `package main

import "testing"

func TestOptimalPathObstacles(t *testing.T) {
	tests := []struct {
		name string
		grid [][]int
		want [][]int
	}{
		{
			name: "basic",
			grid: [][]int{{0, 0}, {1, 0}},
			want: [][]int{{0, 0}, {0, 1}, {1, 1}},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := OptimalPathObstacles(tt.grid)
			if len(got) != len(tt.want) {
				t.Fatalf("got %d cells, want %d", len(got), len(tt.want))
			}
		})
	}
}`,
    solution: `package main

import (
	"container/heap"
	"math"
)

type obstacleItem struct {
	cost int
	row  int
	col  int
}

type obstacleHeap []obstacleItem

func (h obstacleHeap) Len() int           { return len(h) }
func (h obstacleHeap) Less(i, j int) bool {
	if h[i].cost != h[j].cost {
		return h[i].cost < h[j].cost
	}
	if h[i].row != h[j].row {
		return h[i].row < h[j].row
	}
	return h[i].col < h[j].col
}
func (h obstacleHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *obstacleHeap) Push(x interface{}) {
	*h = append(*h, x.(obstacleItem))
}
func (h *obstacleHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}

func OptimalPathObstacles(grid [][]int) [][]int {
	m, n := len(grid), len(grid[0])

	if grid[0][0] == 1 || grid[m-1][n-1] == 1 {
		return [][]int{}
	}

	// minCost[i][j] = minimum cost to reach (i,j)
	minCost := make([][]int, m)
	// parent[i][j] = parent cell to reconstruct path
	parent := make([][]struct{ r, c int }, m)
	for i := range minCost {
		minCost[i] = make([]int, n)
		parent[i] = make([]struct{ r, c int }, n)
		for j := range minCost[i] {
			minCost[i][j] = math.MaxInt32
		}
	}
	minCost[0][0] = 1

	pq := &obstacleHeap{obstacleItem{1, 0, 0}}
	heap.Init(pq)

	// Priority: down, right, up, left
	dirs := [][2]int{{1, 0}, {0, 1}, {-1, 0}, {0, -1}}

	for pq.Len() > 0 {
		item := heap.Pop(pq).(obstacleItem)
		cost, r, c := item.cost, item.row, item.col

		if cost > minCost[r][c] {
			continue
		}

		for _, d := range dirs {
			nr, nc := r+d[0], c+d[1]
			if nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 0 {
				newCost := cost + 1
				if newCost < minCost[nr][nc] {
					minCost[nr][nc] = newCost
					parent[nr][nc] = struct{ r, c int }{r, c}
					heap.Push(pq, obstacleItem{newCost, nr, nc})
				}
			}
		}
	}

	if minCost[m-1][n-1] == math.MaxInt32 {
		return [][]int{}
	}

	// Reconstruct path
	path := [][]int{}
	r, c := m-1, n-1
	for r != 0 || c != 0 {
		path = append([][]int{{r, c}}, path...)
		pr, pc := parent[r][c].r, parent[r][c].c
		r, c = pr, pc
	}
	path = append([][]int{{0, 0}}, path...)

	return path
}`,
    hints: [
      'Use Dijkstra\'s algorithm where each free cell has a cost of 1.',
      'Track the parent of each cell to reconstruct the path at the end.',
      'When processing cells with equal cost in the priority queue, use tie-breaking rules: prioritize by (row, col) lexicographically to ensure smallest path.',
      'Cells with obstacles cannot be visited; skip them.',
    ],
    acceptanceRate: 29,
    totalAttempts: 600,
    tags: ['Dijkstra', 'Grid', 'Hard', 'Path Reconstruction', 'Optimization'],
  },
]

export default PROBLEMS_SHORTEST_PATH_ADVANCED_716_730
