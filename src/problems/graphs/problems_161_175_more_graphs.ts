import { Problem } from '../../types';

/**
 * MORE GRAPHS Problems 161-175
 * Advanced graph algorithms covering reconstruction, connectivity, topological sorting,
 * shortest paths, bipartiteness, and complex graph traversal patterns
 */
export const moreGraphProblems161To175: Problem[] = [
  // Problem 161: Reconstruct Itinerary
  {
    id: 161,
    title: 'Reconstruct Itinerary',
    leetcodeId: 'lc_332',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Hard',
    order: 161,
    description: `
Given a list of airline tickets represented by pairs of departure and arrival airports
[from, to], reconstruct the itinerary in order. All of the tickets belong to a man who
departs from "JFK", thus, the itinerary must start from "JFK".

Notes:
- If there are multiple valid itineraries, you should return the itinerary that has the smallest
  lexicographical order when read as a single string. For example, the itinerary ["JFK", "LGA"]
  has a smaller lexicographical order than ["JFK", "LGB"].
- All airports are represented by three capital letters (IATA code).
- You may assume all given tickets form at least one valid itinerary.
- You must use each ticket exactly once in your itinerary.

Example:
Input: [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]
Output: ["JFK","MUC","LHR","SFO","SJC"]

Example 2:
Input: [["JFK","SFO"],["JFK","ATL"],["SFO","ATL"],["ATL","JFK"],["ATL","SFO"]]
Output: ["JFK","ATL","JFK","SFO","ATL","SFO"]

Constraints:
- 1 <= tickets.length <= 300
- tickets[i].length == 2
- from != to
- All airports are represented by three capital letters
- There is at least one valid itinerary
    `.trim(),
    template: `
function findItinerary(tickets: string[][]): string[] {
  // TODO: Implement solution
  // Use Hierholzer's algorithm to find Eulerian path
  // Build graph and DFS with backtracking to find valid route
  return [];
}
    `.trim(),
    testCases: [
      {
        input: {
          tickets: [
            ['MUC', 'LHR'],
            ['JFK', 'MUC'],
            ['SFO', 'SJC'],
            ['LHR', 'SFO'],
          ],
        },
        expected: ['JFK', 'MUC', 'LHR', 'SFO', 'SJC'],
        description: 'Simple linear itinerary',
      },
      {
        input: {
          tickets: [
            ['JFK', 'SFO'],
            ['JFK', 'ATL'],
            ['SFO', 'ATL'],
            ['ATL', 'JFK'],
            ['ATL', 'SFO'],
          ],
        },
        expected: ['JFK', 'ATL', 'JFK', 'SFO', 'ATL', 'SFO'],
        description: 'Multiple cycles with lexicographical ordering',
      },
      {
        input: {
          tickets: [['JFK', 'ATL']],
        },
        expected: ['JFK', 'ATL'],
        description: 'Single ticket',
      },
      {
        input: {
          tickets: [
            ['JFK', 'KUL'],
            ['JFK', 'NRT'],
            ['NRT', 'JFK'],
          ],
        },
        expected: ['JFK', 'KUL'],
        description: 'Partial Eulerian path',
      },
    ],
    solution: `
function findItinerary(tickets: string[][]): string[] {
  const graph = new Map<string, string[]>();
  const result: string[] = [];

  // Build adjacency list
  for (const [from, to] of tickets) {
    if (!graph.has(from)) graph.set(from, []);
    graph.get(from)!.push(to);
  }

  // Sort destinations to ensure lexicographical order
  for (const destinations of graph.values()) {
    destinations.sort();
  }

  const dfs = (airport: string) => {
    const destinations = graph.get(airport) || [];
    while (destinations.length > 0) {
      const nextAirport = destinations.shift()!;
      dfs(nextAirport);
    }
    result.push(airport);
  };

  dfs('JFK');
  return result.reverse();
}
    `.trim(),
    hints: [
      'This is an Eulerian path problem. Each ticket is an edge, and airports are nodes.',
      'Use Hierholzer\'s algorithm: perform DFS and add airports to result after exploring all outgoing edges.',
      'Sort destinations lexicographically to ensure the smallest valid itinerary is returned.',
      'Use a min-heap or sort the adjacency list to handle the lexicographical constraint efficiently.',
    ],
  },

  // Problem 162: Redundant Connection
  {
    id: 162,
    title: 'Redundant Connection',
    leetcodeId: 'lc_684',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 162,
    description: `
In this problem, a tree is an undirected graph that is connected and has no cycles.

You are given a graph that started as a tree with n nodes (labeled from 1 to n), with one
additional edge added. The added edge connects two different nodes anywhere in the graph.

Return an edge that can be removed so that the resulting graph is a tree of n nodes.
If there are multiple answers, return the edge that occurs last in the input.

Example 1:
Input: edges = [[1,2],[1,3],[2,3]]
Output: [2,3]

Example 2:
Input: edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]
Output: [1,4]

Constraints:
- n == edges.length
- 3 <= n <= 1000
- edges[i].length == 2
- 1 <= edges[i][0], edges[i][1] <= n
- edges[i][0] != edges[i][1]
- There are no duplicate edges
    `.trim(),
    template: `
function findRedundantConnection(edges: number[][]): number[] {
  // TODO: Implement solution
  // Use Union-Find to detect cycles
  // Return the edge that creates a cycle
  return [];
}
    `.trim(),
    testCases: [
      {
        input: {
          edges: [
            [1, 2],
            [1, 3],
            [2, 3],
          ],
        },
        expected: [2, 3],
        description: 'Triangle with extra edge',
      },
      {
        input: {
          edges: [
            [1, 2],
            [2, 3],
            [3, 4],
            [1, 4],
            [1, 5],
          ],
        },
        expected: [1, 4],
        description: 'Tree with one extra edge creating cycle',
      },
      {
        input: {
          edges: [
            [1, 2],
            [2, 3],
            [3, 4],
            [4, 5],
            [5, 6],
            [6, 1],
          ],
        },
        expected: [6, 1],
        description: 'Cycle involving all nodes',
      },
      {
        input: {
          edges: [
            [2, 7],
            [7, 8],
            [5, 8],
            [1, 5],
            [2, 5],
          ],
        },
        expected: [2, 5],
        description: 'Multiple edge candidates',
      },
    ],
    solution: `
function findRedundantConnection(edges: number[][]): number[] {
  const parent: number[] = Array(edges.length + 1)
    .fill(0)
    .map((_, i) => i);

  const find = (x: number): number => {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  };

  const union = (x: number, y: number): boolean => {
    const px = find(x);
    const py = find(y);

    if (px === py) return false; // Cycle detected
    parent[px] = py;
    return true;
  };

  for (const [u, v] of edges) {
    if (!union(u, v)) {
      return [u, v]; // Found the redundant edge
    }
  }

  return [];
}
    `.trim(),
    hints: [
      'Use Union-Find (Disjoint Set Union) to efficiently detect when an edge would create a cycle.',
      'When you try to union two nodes that already belong to the same component, that edge is redundant.',
      'Return the last edge that creates a cycle (the one that occurs latest in the input).',
    ],
  },

  // Problem 163: Redundant Connection II
  {
    id: 163,
    title: 'Redundant Connection II',
    leetcodeId: 'lc_685',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Hard',
    order: 163,
    description: `
In this problem, a rooted tree is a directed graph such that, there is exactly one node
(the root) from which all other nodes can be reached by following edges in the direction of the edges.

In the given directed graph, you are given n nodes labeled from 1 to n. The graph is initially
a rooted tree with n nodes (with root = 1), plus one extra directed edge. The added edge connects
two different nodes anywhere in the graph.

Return an edge that can be removed so that the resulting graph is a rooted tree of n nodes.
If there are multiple answers, return the edge that occurs last in the input.

Example 1:
Input: edges = [[1,2],[1,3],[2,3]]
Output: [2,3]

Example 2:
Input: edges = [[1,2],[2,3],[3,4],[4,1],[1,5]]
Output: [4,1]

Constraints:
- n == edges.length
- 3 <= n <= 1000
- edges[i].length == 2
- 1 <= edges[i][0], edges[i][1] <= n
- edges[i][0] != edges[i][1]
    `.trim(),
    template: `
function findRedundantDirectedConnection(edges: number[][]): number[] {
  // TODO: Implement solution
  // Handle case where a node has 2 parents (in-degree 2)
  // Handle case of cycle in tree structure
  return [];
}
    `.trim(),
    testCases: [
      {
        input: {
          edges: [
            [1, 2],
            [1, 3],
            [2, 3],
          ],
        },
        expected: [2, 3],
        description: 'Node with two parents',
      },
      {
        input: {
          edges: [
            [1, 2],
            [2, 3],
            [3, 4],
            [4, 1],
            [1, 5],
          ],
        },
        expected: [4, 1],
        description: 'Cycle in directed tree',
      },
      {
        input: {
          edges: [
            [2, 1],
            [3, 1],
            [4, 2],
            [5, 2],
          ],
        },
        expected: [2, 1],
        description: 'Multiple candidates from duplicate edge',
      },
      {
        input: {
          edges: [
            [1, 2],
            [3, 2],
            [2, 3],
          ],
        },
        expected: [2, 3],
        description: 'Cycle not including root',
      },
    ],
    solution: `
function findRedundantDirectedConnection(edges: number[][]): number[] {
  const n = edges.length;
  const inDegree = Array(n + 1).fill(0);
  const lastEdge = new Map<number, number[]>();

  // Find node with in-degree 2
  for (const edge of edges) {
    inDegree[edge[1]]++;
    lastEdge.set(edge[1], edge);
  }

  const parent: number[] = Array(n + 1)
    .fill(0)
    .map((_, i) => i);

  const find = (x: number): number => {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  };

  const union = (x: number, y: number): boolean => {
    const px = find(x);
    const py = find(y);

    if (px === py) return false;
    parent[px] = py;
    return true;
  };

  // Try removing edges to find the answer
  for (let i = edges.length - 1; i >= 0; i--) {
    const [u, v] = edges[i];

    // Rebuild union-find without this edge
    parent.fill(0);
    parent.forEach((_, idx) => (parent[idx] = idx));

    let valid = true;
    const inDeg = Array(n + 1).fill(0);

    for (let j = 0; j < edges.length; j++) {
      if (i === j) continue;

      const [a, b] = edges[j];
      inDeg[b]++;

      if (!union(a, b)) {
        valid = false;
        break;
      }
    }

    if (valid && inDeg.every((d, idx) => idx === 0 || d <= 1)) {
      return [u, v];
    }
  }

  return [];
}
    `.trim(),
    hints: [
      'A rooted tree with one extra edge has exactly one node with in-degree 2 (two parents) OR contains a cycle.',
      'Try removing candidate edges and check if the result is a valid rooted tree using Union-Find.',
      'A valid tree requires: 1) No cycles and 2) All nodes except root have exactly one parent.',
    ],
  },

  // Problem 164: Is Graph Bipartite?
  {
    id: 164,
    title: 'Is Graph Bipartite?',
    leetcodeId: 'lc_785',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 164,
    description: `
There is an undirected graph with n nodes, where each node is labeled from 0 to n - 1.
You are given a 2D array graph, where graph[u] is an array of nodes that u is adjacent to.

Determine if the graph is bipartite.

A graph is bipartite if the nodes can be divided into two independent sets A and B such
that every edge in the graph connects a node in set A and a node in set B.

Example 1:
Input: graph = [[1,2,3],[0,2],[0,1,3],[0,2]]
Output: false
Explanation: There is no way to partition the nodes into two independent sets.

Example 2:
Input: graph = [[1,3],[0,2],[1,3],[0,2]]
Output: true
Explanation: We can partition the nodes into two sets: {0, 2} and {1, 3}.

Constraints:
- 1 <= n <= 100
- 0 <= graph[u].length < n
- No self-loops or duplicate edges
    `.trim(),
    template: `
function isBipartite(graph: number[][]): boolean {
  // TODO: Implement solution
  // Color nodes with two colors using BFS/DFS
  // Adjacent nodes must have different colors
  return true;
}
    `.trim(),
    testCases: [
      {
        input: {
          graph: [[1, 2, 3], [0, 2], [0, 1, 3], [0, 2]],
        },
        expected: false,
        description: 'Non-bipartite graph with odd cycle',
      },
      {
        input: {
          graph: [[1, 3], [0, 2], [1, 3], [0, 2]],
        },
        expected: true,
        description: 'Bipartite graph',
      },
      {
        input: {
          graph: [[0]],
        },
        expected: true,
        description: 'Single node with self-loop impossible per constraints',
      },
      {
        input: {
          graph: [[], []],
        },
        expected: true,
        description: 'Two isolated nodes',
      },
    ],
    solution: `
function isBipartite(graph: number[][]): boolean {
  const color = Array(graph.length).fill(-1);

  for (let start = 0; start < graph.length; start++) {
    if (color[start] === -1) {
      const queue: number[] = [start];
      color[start] = 0;

      while (queue.length > 0) {
        const node = queue.shift()!;

        for (const neighbor of graph[node]) {
          if (color[neighbor] === -1) {
            color[neighbor] = 1 - color[node];
            queue.push(neighbor);
          } else if (color[neighbor] === color[node]) {
            return false; // Adjacent nodes have same color
          }
        }
      }
    }
  }

  return true;
}
    `.trim(),
    hints: [
      'A graph is bipartite if and only if it contains no odd-length cycles.',
      'Use BFS or DFS to color nodes with two colors. Start with any unvisited node colored 0, then color its neighbors with 1.',
      'If you ever try to color a node with a color different from its current color, the graph is not bipartite.',
    ],
  },

  // Problem 165: Find the Celebrity
  {
    id: 165,
    title: 'Find the Celebrity',
    leetcodeId: 'lc_277',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 165,
    description: `
Suppose you are at a party with n people (labeled from 0 to n - 1) and among them may
be a celebrity. The definition of a celebrity is that all the other n - 1 people know him/her,
but he/she does not know any of them.

Now you want to find out who the celebrity is or verify that there is not one. The only
thing you are allowed to do is to ask questions like: "Hi, A. Do you know B?" to get
information of whether A knows B.

You will be given a helper function bool knows(a, b) which tells you whether A knows B.
Implement a function int findCelebrity(n). There will be exactly one celebrity if there is one.
If there is no celebrity, return -1.

Example:
Input: n = 2
knows(0, 1) = true
knows(1, 0) = false
Output: 1

Constraints:
- 1 <= n <= 100
- knows(i, j) evaluates to true or false based on the given input
- There will be exactly one celebrity if there is one
    `.trim(),
    template: `
declare function knows(a: number, b: number): boolean;

function findCelebrity(n: number): number {
  // TODO: Implement solution
  // Find person who is known by everyone but knows no one
  // Minimize calls to knows() function
  return -1;
}
    `.trim(),
    testCases: [
      {
        input: {
          n: 2,
          knowsMatrix: [
            [false, true],
            [false, false],
          ],
        },
        expected: 1,
        description: 'Person 1 is the celebrity',
      },
      {
        input: {
          n: 3,
          knowsMatrix: [
            [false, true, true],
            [false, false, false],
            [false, true, false],
          ],
        },
        expected: 1,
        description: 'Person 1 knows no one, everyone knows 1',
      },
      {
        input: {
          n: 1,
          knowsMatrix: [[false]],
        },
        expected: 0,
        description: 'Single person is the celebrity',
      },
      {
        input: {
          n: 3,
          knowsMatrix: [
            [false, true, false],
            [true, false, false],
            [false, true, false],
          ],
        },
        expected: -1,
        description: 'No celebrity exists',
      },
    ],
    solution: `
declare function knows(a: number, b: number): boolean;

function findCelebrity(n: number): number {
  let candidate = 0;

  // Find potential celebrity
  // If A knows B, A cannot be celebrity, so move to B
  for (let i = 1; i < n; i++) {
    if (knows(candidate, i)) {
      candidate = i;
    }
  }

  // Verify the candidate
  for (let i = 0; i < n; i++) {
    if (i !== candidate) {
      if (!knows(i, candidate) || knows(candidate, i)) {
        return -1;
      }
    }
  }

  return candidate;
}
    `.trim(),
    hints: [
      'If A knows B, then A cannot be the celebrity. Eliminate A and move to B.',
      'Use this principle to find a candidate in O(n) calls to knows().',
      'After finding a candidate, verify it by checking: everyone knows the candidate, and the candidate knows no one.',
      'Verification takes O(n) additional calls, so total is O(n).',
    ],
  },

  // Problem 166: Evaluate Division
  {
    id: 166,
    title: 'Evaluate Division',
    leetcodeId: 'lc_399',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 166,
    description: `
You are given an array of variable pairs equations and an array of real numbers values,
where equations[i] = [Ai, Bi] and values[i] represent the equation Ai / Bi = values[i].
Each Ai or Bi is a string that represents a single variable.

You are also given some queries, where queries[j] = [Cj, Dj] represents the jth query asking
for the value of Cj / Dj.

Return the answers to all queries. If a single answer cannot be determined, return -1.0.

Example:
Input: equations = [["a","b"],["b","c"]], values = [2.0,3.0],
       queries = [["a","c"],["b","a"],["a","e"],["a","a"],["x","x"]]
Output: [6.0,0.5,-1.0,1.0,-1.0]

Constraints:
- 1 <= equations.length <= 20
- equations[i].length == 2
- 1 <= equations[i][0].length, equations[i][1].length <= 5
- values.length == equations.length
- 0.0 < values[i] <= 20.0
- 1 <= queries.length <= 20
    `.trim(),
    template: `
function calcEquation(
  equations: string[][],
  values: number[],
  queries: string[][]
): number[] {
  // TODO: Implement solution
  // Build graph where edge weight is the division result
  // Use DFS/BFS to find paths and calculate products
  return [];
}
    `.trim(),
    testCases: [
      {
        input: {
          equations: [
            ['a', 'b'],
            ['b', 'c'],
          ],
          values: [2.0, 3.0],
          queries: [
            ['a', 'c'],
            ['b', 'a'],
            ['a', 'e'],
            ['a', 'a'],
            ['x', 'x'],
          ],
        },
        expected: [6.0, 0.5, -1.0, 1.0, -1.0],
        description: 'Complex division chain',
      },
      {
        input: {
          equations: [
            ['a', 'b'],
            ['b', 'c'],
          ],
          values: [2.0, 3.0],
          queries: [['b', 'a']],
        },
        expected: [0.5],
        description: 'Single query with inverse',
      },
      {
        input: {
          equations: [
            ['a', 'b'],
            ['c', 'd'],
          ],
          values: [1.5, 2.5],
          queries: [['a', 'd']],
        },
        expected: [-1.0],
        description: 'Disconnected components',
      },
      {
        input: {
          equations: [['a', 'a']],
          values: [1.0],
          queries: [['a', 'a']],
        },
        expected: [1.0],
        description: 'Self-division',
      },
    ],
    solution: `
function calcEquation(
  equations: string[][],
  values: number[],
  queries: string[][]
): number[] {
  const graph = new Map<string, Array<[string, number]>>();

  // Build graph
  for (let i = 0; i < equations.length; i++) {
    const [a, b] = equations[i];
    const val = values[i];

    if (!graph.has(a)) graph.set(a, []);
    if (!graph.has(b)) graph.set(b, []);

    graph.get(a)!.push([b, val]);
    graph.get(b)!.push([a, 1 / val]);
  }

  const dfs = (
    start: string,
    end: string,
    visited: Set<string>
  ): number => {
    if (!graph.has(start) || !graph.has(end)) return -1.0;
    if (start === end) return 1.0;

    visited.add(start);

    for (const [neighbor, value] of graph.get(start)!) {
      if (!visited.has(neighbor)) {
        const result = dfs(neighbor, end, visited);
        if (result !== -1.0) {
          return value * result;
        }
      }
    }

    return -1.0;
  };

  const results: number[] = [];
  for (const [c, d] of queries) {
    results.push(dfs(c, d, new Set<string>()));
  }

  return results;
}
    `.trim(),
    hints: [
      'Build a weighted directed graph where edge weights represent division results.',
      'For equation a/b = 2, add edge a → b with weight 2 and edge b → a with weight 0.5.',
      'For each query, use DFS/BFS to find a path and multiply all edge weights along the path.',
    ],
  },

  // Problem 167: Course Schedule III
  {
    id: 167,
    title: 'Course Schedule III',
    leetcodeId: 'lc_630',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Hard',
    order: 167,
    description: `
There are n different online courses numbered from 1 to n. You are given an array courses
where courses[i] = [durationi, lastDayi] indicates that the ith course should be taken
continuously for durationi days and must be finished before or on lastDayi.

You will start on the 1st day and have to finish all courses if possible. Return the maximum
number of courses that you can take.

Example 1:
Input: courses = [[100,200],[200,1300],[1000,1250],[2000,3200]]
Output: 3
Explanation: Take the courses in the following order: 1, 2, and 3. (Time spent: 100 + 200 + 1000 = 1300, which is <= 3200)

Example 2:
Input: courses = [[1,2]]
Output: 1

Example 3:
Input: courses = [[3,2],[4,3]]
Output: 0

Constraints:
- 1 <= courses.length <= 10^4
- 1 <= durationi, lastDayi <= 10^4
    `.trim(),
    template: `
function scheduleCourse(courses: number[][]): number {
  // TODO: Implement solution
  // Greedy approach: sort by deadline
  // Use max heap to track course durations
  return 0;
}
    `.trim(),
    testCases: [
      {
        input: {
          courses: [
            [100, 200],
            [200, 1300],
            [1000, 1250],
            [2000, 3200],
          ],
        },
        expected: 3,
        description: 'Multiple courses with varying durations',
      },
      {
        input: {
          courses: [[1, 2]],
        },
        expected: 1,
        description: 'Single course',
      },
      {
        input: {
          courses: [
            [3, 2],
            [4, 3],
          ],
        },
        expected: 0,
        description: 'No feasible courses',
      },
      {
        input: {
          courses: [
            [1, 1],
            [2, 2],
          ],
        },
        expected: 2,
        description: 'Sequential courses',
      },
    ],
    solution: `
function scheduleCourse(courses: number[][]): number {
  // Sort by deadline (last day)
  courses.sort((a, b) => a[1] - b[1]);

  const maxHeap: number[] = [];
  let time = 0;

  for (const [duration, lastDay] of courses) {
    time += duration;
    maxHeap.push(duration);

    // Sort to maintain heap property (max at index 0)
    maxHeap.sort((a, b) => b - a);

    // If time exceeds deadline, remove the longest course taken
    if (time > lastDay) {
      const longest = maxHeap.shift()!;
      time -= longest;
    }
  }

  return maxHeap.length;
}
    `.trim(),
    hints: [
      'Sort courses by their deadline (lastDay) in ascending order.',
      'Greedily take courses, but if the total time exceeds a deadline, remove the longest course taken so far.',
      'Use a max heap to efficiently find and remove the longest course duration.',
    ],
  },

  // Problem 168: Build Order
  {
    id: 168,
    title: 'Build Order',
    leetcodeId: 'lc_207_variant',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 168,
    description: `
You are given a list of projects and a list of dependency pairs. For each dependency
pair (a, b), it means you must build project a before you can build project b. Given this
information, provide a build order, or report that it is not possible to build all projects.

Example:
Input:
projects = ["a", "b", "c", "d", "e", "f"]
dependencies = [["a", "d"], ["f", "b"], ["b", "d"], ["f", "a"], ["d", "e"]]

Output: ["f", "a", "b", "d", "c", "e"]
        or any other valid topological ordering

Example 2:
Input:
projects = ["a", "b", "c"]
dependencies = [["a", "b"], ["b", "a"]]
Output: [] (circular dependency)

Constraints:
- 1 <= projects.length <= 100
- 0 <= dependencies.length <= 10000
    `.trim(),
    template: `
function buildOrder(
  projects: string[],
  dependencies: string[][]
): string[] {
  // TODO: Implement solution
  // Build dependency graph
  // Perform topological sort
  return [];
}
    `.trim(),
    testCases: [
      {
        input: {
          projects: ['a', 'b', 'c', 'd', 'e', 'f'],
          dependencies: [
            ['a', 'd'],
            ['f', 'b'],
            ['b', 'd'],
            ['f', 'a'],
            ['d', 'e'],
          ],
        },
        expected: 'valid topological ordering',
        description: 'Complex project dependencies',
      },
      {
        input: {
          projects: ['a', 'b', 'c'],
          dependencies: [
            ['a', 'b'],
            ['b', 'a'],
          ],
        },
        expected: [],
        description: 'Circular dependency',
      },
      {
        input: {
          projects: ['a', 'b', 'c'],
          dependencies: [],
        },
        expected: 'any permutation of [a, b, c]',
        description: 'No dependencies',
      },
      {
        input: {
          projects: ['a', 'b', 'c'],
          dependencies: [
            ['a', 'b'],
            ['b', 'c'],
          ],
        },
        expected: ['a', 'b', 'c'],
        description: 'Linear dependency chain',
      },
    ],
    solution: `
function buildOrder(
  projects: string[],
  dependencies: string[][]
): string[] {
  const graph = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  // Initialize
  for (const project of projects) {
    graph.set(project, []);
    inDegree.set(project, 0);
  }

  // Build graph
  for (const [from, to] of dependencies) {
    graph.get(from)!.push(to);
    inDegree.set(to, inDegree.get(to)! + 1);
  }

  // Kahn's algorithm
  const queue: string[] = [];
  for (const project of projects) {
    if (inDegree.get(project) === 0) {
      queue.push(project);
    }
  }

  const result: string[] = [];
  while (queue.length > 0) {
    const project = queue.shift()!;
    result.push(project);

    for (const dependent of graph.get(project)!) {
      inDegree.set(dependent, inDegree.get(dependent)! - 1);
      if (inDegree.get(dependent) === 0) {
        queue.push(dependent);
      }
    }
  }

  return result.length === projects.length ? result : [];
}
    `.trim(),
    hints: [
      'This is a topological sorting problem. Build a directed graph where an edge from A to B means B depends on A.',
      'Use Kahn\'s algorithm: repeatedly remove nodes with in-degree 0 and add them to the result.',
      'If you cannot include all projects, a circular dependency exists.',
    ],
  },

  // Problem 169: Minimum Knight Moves
  {
    id: 169,
    title: 'Minimum Knight Moves',
    leetcodeId: 'lc_1197',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 169,
    description: `
In an infinite chessboard with coordinates from -infinity to +infinity, you have a knight
starting at square [0, 0].

A knight has 8 possible moves it can make, as illustrated below. Each move is two squares
in a cardinal direction, then one square perpendicular to that.

Return the minimum number of moves needed so that the knight reaches square [x, y].

Example 1:
Input: x = 2, y = 4
Output: 2
Explanation: The knight can move [0,0] → [1,2] → [2,4].

Example 2:
Input: x = 5, y = 5
Output: 4

Constraints:
- |x| + |y| <= 300
    `.trim(),
    template: `
function minKnightMoves(x: number, y: number): number {
  // TODO: Implement solution
  // Use BFS to find shortest path
  // Knight can move 8 directions (L-shaped)
  return 0;
}
    `.trim(),
    testCases: [
      {
        input: {
          x: 2,
          y: 4,
        },
        expected: 2,
        description: 'Simple knight move sequence',
      },
      {
        input: {
          x: 5,
          y: 5,
        },
        expected: 4,
        description: 'Diagonal target',
      },
      {
        input: {
          x: 0,
          y: 0,
        },
        expected: 0,
        description: 'Starting position',
      },
      {
        input: {
          x: 1,
          y: 0,
        },
        expected: 3,
        description: 'Adjacent position requires multiple moves',
      },
    ],
    solution: `
function minKnightMoves(x: number, y: number): number {
  // Take absolute values and ensure x >= y
  x = Math.abs(x);
  y = Math.abs(y);
  if (x < y) [x, y] = [y, x];

  // Knight moves: 8 possible L-shaped moves
  const moves = [
    [2, 1],
    [1, 2],
    [-1, 2],
    [-2, 1],
    [-2, -1],
    [-1, -2],
    [1, -2],
    [2, -1],
  ];

  const queue: [number, number, number][] = [[0, 0, 0]]; // [x, y, distance]
  const visited = new Set<string>();
  visited.add('0,0');

  while (queue.length > 0) {
    const [cx, cy, dist] = queue.shift()!;

    if (cx === x && cy === y) return dist;

    for (const [dx, dy] of moves) {
      const nx = cx + dx;
      const ny = cy + dy;
      const key = \`\${nx},\${ny}\`;

      if (!visited.has(key)) {
        visited.add(key);
        queue.push([nx, ny, dist + 1]);
      }
    }
  }

  return 0;
}
    `.trim(),
    hints: [
      'Use BFS to explore all reachable positions level by level, guaranteeing the minimum number of moves.',
      'The knight has 8 possible moves from any position (L-shaped: 2 in one direction, 1 perpendicular).',
      'Use absolute values and symmetry: only explore the first quadrant to optimize.',
    ],
  },

  // Problem 170: Cheapest Flights Within K Stops
  {
    id: 170,
    title: 'Cheapest Flights Within K Stops',
    leetcodeId: 'lc_787',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 170,
    description: `
There are n cities connected by some number of flights. You are given an array flights
where flights[i] = [fromi, toi, pricei] indicates that there is a flight from city fromi
to city toi with cost pricei.

You are also given three integers src, dst, and k, return the cheapest price from src to dst
with at most k stops. If there is no such route, return -1.

A trip with k stops means you make k layovers.

Example 1:
Input: n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1
Output: 700

Example 2:
Input: n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 1
Output: 200

Constraints:
- 1 <= n <= 100
- 0 <= flights.length <= 10000
- flights[i].length == 3
- 0 <= fromi, toi < n
- 1 <= pricei <= 10^4
- 0 <= src, dst, k < n
- src != dst
    `.trim(),
    template: `
function findCheapestPrice(
  n: number,
  flights: number[][],
  src: number,
  dst: number,
  k: number
): number {
  // TODO: Implement solution
  // Use Bellman-Ford or BFS with stops constraint
  // Track minimum price with at most k stops
  return -1;
}
    `.trim(),
    testCases: [
      {
        input: {
          n: 4,
          flights: [
            [0, 1, 100],
            [1, 2, 100],
            [2, 0, 100],
            [1, 3, 600],
            [2, 3, 200],
          ],
          src: 0,
          dst: 3,
          k: 1,
        },
        expected: 700,
        description: 'With 1 stop constraint',
      },
      {
        input: {
          n: 3,
          flights: [
            [0, 1, 100],
            [1, 2, 100],
            [0, 2, 500],
          ],
          src: 0,
          dst: 2,
          k: 1,
        },
        expected: 200,
        description: 'Choosing cheaper route through intermediate city',
      },
      {
        input: {
          n: 3,
          flights: [[0, 1, 100]],
          src: 0,
          dst: 2,
          k: 0,
        },
        expected: -1,
        description: 'No path within constraints',
      },
      {
        input: {
          n: 2,
          flights: [[0, 1, 100]],
          src: 0,
          dst: 1,
          k: 0,
        },
        expected: 100,
        description: 'Direct flight',
      },
    ],
    solution: `
function findCheapestPrice(
  n: number,
  flights: number[][],
  src: number,
  dst: number,
  k: number
): number {
  // Bellman-Ford variant: relax edges k+1 times (for k stops)
  const dist = Array(n).fill(Infinity);
  dist[src] = 0;

  for (let i = 0; i <= k; i++) {
    const temp = [...dist];

    for (const [from, to, price] of flights) {
      if (dist[from] !== Infinity) {
        temp[to] = Math.min(temp[to], dist[from] + price);
      }
    }

    dist = temp;
  }

  return dist[dst] === Infinity ? -1 : dist[dst];
}
    `.trim(),
    hints: [
      'This is a shortest path problem with a constraint: at most k stops.',
      'Use Bellman-Ford algorithm: relax all edges k+1 times (k stops means k+1 edges in the path).',
      'Alternatively, use BFS/Dijkstra with state (node, stops_used).',
    ],
  },

  // Problem 171: Network Delay Time
  {
    id: 171,
    title: 'Network Delay Time',
    leetcodeId: 'lc_743',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 171,
    description: `
You are given a network of n nodes labeled from 1 to n. You are also given times, a list
of travel times as directed edges times[i] = (ui, vi, wi), where ui is the source node,
vi is the target node, and wi is the time it takes for a signal to travel from source to target.

We send a signal from node k. Return the time it takes for all nodes to receive the signal.
If it is impossible for all nodes to receive the signal, return -1.

Example 1:
Input: times = [[1,2,1],[2,3,2],[1,3,4]], n = 3, k = 1
Output: 4
Explanation: Signals sent from node 1 (strength 0) arrive at node 2 with delay of 1 and
at node 3 with delay of 4.

Example 2:
Input: times = [[1,2,1]], n = 2, k = 1
Output: -1
Explanation: Node 2 cannot be reached from node 1.

Constraints:
- 1 <= k <= n <= 100
- 1 <= times.length <= 6000
- times[i].length == 3
- 1 <= ui, vi <= n
- ui != vi
- 1 <= wi <= 100
    `.trim(),
    template: `
function networkDelayTime(times: number[][], n: number, k: number): number {
  // TODO: Implement solution
  // Use Dijkstra's algorithm to find shortest path from source
  // Return maximum time to reach all nodes
  return -1;
}
    `.trim(),
    testCases: [
      {
        input: {
          times: [
            [1, 2, 1],
            [2, 3, 2],
            [1, 3, 4],
          ],
          n: 3,
          k: 1,
        },
        expected: 4,
        description: 'All nodes reachable, max distance is 4',
      },
      {
        input: {
          times: [[1, 2, 1]],
          n: 2,
          k: 1,
        },
        expected: -1,
        description: 'Not all nodes reachable',
      },
      {
        input: {
          times: [[1, 2, 1]],
          n: 1,
          k: 1,
        },
        expected: 0,
        description: 'Single node',
      },
      {
        input: {
          times: [
            [1, 2, 1],
            [2, 3, 2],
            [3, 1, 3],
          ],
          n: 3,
          k: 2,
        },
        expected: 3,
        description: 'Cyclic graph',
      },
    ],
    solution: `
function networkDelayTime(times: number[][], n: number, k: number): number {
  const graph = new Map<number, Array<[number, number]>>();

  // Build adjacency list
  for (let i = 1; i <= n; i++) {
    graph.set(i, []);
  }

  for (const [u, v, w] of times) {
    graph.get(u)!.push([v, w]);
  }

  // Dijkstra's algorithm
  const dist = Array(n + 1).fill(Infinity);
  dist[k] = 0;
  const visited = new Set<number>();
  const pq: Array<[number, number]> = [[0, k]]; // [distance, node]

  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift()!;

    if (visited.has(u)) continue;
    visited.add(u);

    for (const [v, w] of graph.get(u)!) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        pq.push([dist[v], v]);
      }
    }
  }

  const maxDist = Math.max(...dist.slice(1));
  return maxDist === Infinity ? -1 : maxDist;
}
    `.trim(),
    hints: [
      'Use Dijkstra\'s algorithm to find the shortest path from source k to all other nodes.',
      'The answer is the maximum distance among all nodes. If any node is unreachable, return -1.',
      'Implement Dijkstra with a priority queue for efficiency.',
    ],
  },

  // Problem 172: Number of Strongly Connected Components (Kosaraju)
  {
    id: 172,
    title: 'Number of Strongly Connected Components',
    leetcodeId: 'lc_1192',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Hard',
    order: 172,
    description: `
Given a directed graph, return the number of strongly connected components (SCCs) in the graph.

A strongly connected component is a maximal set of vertices such that there is a path from
each vertex to every other vertex in the set.

Example 1:
Input: n = 5, edges = [[1,0],[0,1],[2,1],[0,2]]
Output: 2
Explanation: There are 2 SCCs: [0, 1, 2] and [3] and [4]

Example 2:
Input: n = 3, edges = [[0,1],[1,2],[2,0]]
Output: 1
Explanation: All three nodes form a single SCC.

Constraints:
- 1 <= n <= 1000
- 0 <= edges.length <= 10000
- edges[i].length == 2
- 0 <= from, to < n
    `.trim(),
    template: `
function numberOfComponents(n: number, edges: number[][]): number {
  // TODO: Implement solution
  // Use Kosaraju or Tarjan's algorithm
  // Find strongly connected components
  return 0;
}
    `.trim(),
    testCases: [
      {
        input: {
          n: 5,
          edges: [
            [1, 0],
            [0, 1],
            [2, 1],
            [0, 2],
          ],
        },
        expected: 2,
        description: 'Multiple SCCs',
      },
      {
        input: {
          n: 3,
          edges: [
            [0, 1],
            [1, 2],
            [2, 0],
          ],
        },
        expected: 1,
        description: 'Single SCC forming cycle',
      },
      {
        input: {
          n: 4,
          edges: [
            [0, 1],
            [1, 2],
            [2, 3],
          ],
        },
        expected: 4,
        description: 'No cycles - each node is its own SCC',
      },
      {
        input: {
          n: 2,
          edges: [],
        },
        expected: 2,
        description: 'Isolated nodes',
      },
    ],
    solution: `
function numberOfComponents(n: number, edges: number[][]): number {
  const graph: number[][] = Array(n)
    .fill(null)
    .map(() => []);
  const reverseGraph: number[][] = Array(n)
    .fill(null)
    .map(() => []);

  for (const [u, v] of edges) {
    graph[u].push(v);
    reverseGraph[v].push(u);
  }

  // First DFS to get finish times
  const visited = Array(n).fill(false);
  const finishOrder: number[] = [];

  const dfs1 = (node: number) => {
    visited[node] = true;
    for (const neighbor of graph[node]) {
      if (!visited[neighbor]) {
        dfs1(neighbor);
      }
    }
    finishOrder.push(node);
  };

  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      dfs1(i);
    }
  }

  // Second DFS on reverse graph
  visited.fill(false);
  let sccCount = 0;

  const dfs2 = (node: number) => {
    visited[node] = true;
    for (const neighbor of reverseGraph[node]) {
      if (!visited[neighbor]) {
        dfs2(neighbor);
      }
    }
  };

  for (let i = finishOrder.length - 1; i >= 0; i--) {
    const node = finishOrder[i];
    if (!visited[node]) {
      dfs2(node);
      sccCount++;
    }
  }

  return sccCount;
}
    `.trim(),
    hints: [
      'Use Kosaraju\'s algorithm: perform DFS twice, once on the original graph and once on the reversed graph.',
      'In the first DFS, record the finish order of nodes.',
      'In the second DFS on the reversed graph, process nodes in reverse finish order. Each DFS tree is one SCC.',
      'Alternatively, use Tarjan\'s algorithm which runs in a single DFS pass.',
    ],
  },

  // Problem 173: Longest Increasing Path in Matrix
  {
    id: 173,
    title: 'Longest Increasing Path in Matrix',
    leetcodeId: 'lc_329',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Hard',
    order: 173,
    description: `
Given an m x n integers matrix, return the length of the longest increasing path in matrix.

From each cell, you can either move in four directions: left, right, up, or down.
You may not move diagonally or move outside the boundary (i.e. wrap-around is not allowed).

Example:
Input: matrix = [[9,9,4],[6,6,8],[2,1,1]]
Output: 4
Explanation: The longest increasing path is [1, 2, 6, 9].

Example 2:
Input: matrix = [[3,4,5],[3,2,6],[2,2,1]]
Output: 4
Explanation: The longest increasing path is [3, 4, 5, 6].

Constraints:
- m == matrix.length
- n == matrix[i].length
- 1 <= m, n <= 200
- 0 <= matrix[i][j] <= 2^31 - 1
    `.trim(),
    template: `
function longestIncreasingPath(matrix: number[][]): number {
  // TODO: Implement solution
  // Use DFS with memoization
  // Find longest path starting from each cell
  return 0;
}
    `.trim(),
    testCases: [
      {
        input: {
          matrix: [
            [9, 9, 4],
            [6, 6, 8],
            [2, 1, 1],
          ],
        },
        expected: 4,
        description: 'Path [1, 2, 6, 9]',
      },
      {
        input: {
          matrix: [
            [3, 4, 5],
            [3, 2, 6],
            [2, 2, 1],
          ],
        },
        expected: 4,
        description: 'Path [3, 4, 5, 6]',
      },
      {
        input: {
          matrix: [[1]],
        },
        expected: 1,
        description: 'Single cell',
      },
      {
        input: {
          matrix: [
            [1, 2],
            [3, 4],
          ],
        },
        expected: 4,
        description: 'Diagonal increasing path',
      },
    ],
    solution: `
function longestIncreasingPath(matrix: number[][]): number {
  if (!matrix || matrix.length === 0) return 0;

  const m = matrix.length;
  const n = matrix[0].length;
  const memo: number[][] = Array(m)
    .fill(null)
    .map(() => Array(n).fill(0));

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  const dfs = (i: number, j: number): number => {
    if (memo[i][j] !== 0) return memo[i][j];

    let maxPath = 1;

    for (const [di, dj] of directions) {
      const ni = i + di;
      const nj = j + dj;

      if (
        ni >= 0 &&
        ni < m &&
        nj >= 0 &&
        nj < n &&
        matrix[ni][nj] > matrix[i][j]
      ) {
        maxPath = Math.max(maxPath, 1 + dfs(ni, nj));
      }
    }

    memo[i][j] = maxPath;
    return maxPath;
  };

  let maxLength = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      maxLength = Math.max(maxLength, dfs(i, j));
    }
  }

  return maxLength;
}
    `.trim(),
    hints: [
      'Use DFS with memoization to find the longest increasing path from each cell.',
      'For each cell, explore all four directions and move only to cells with strictly greater values.',
      'Store results in a memo table to avoid recalculating the same subproblems.',
    ],
  },

  // Problem 174: Sequence Reconstruction
  {
    id: 174,
    title: 'Sequence Reconstruction',
    leetcodeId: 'lc_444',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 174,
    description: `
Given an integer array nums of length n where nums is a permutation of [1, 2, ..., n],
and a 2D integer array sequences where sequences[i] is a subsequence of nums.

Check whether nums is the only correct permutation that can be reconstructed from sequences.

Example 1:
Input: nums = [1,2,3], sequences = [[1,2],[1,3]]
Output: false
Explanation: [1,3,2] is also a valid reconstruction.

Example 2:
Input: nums = [1,2,3], sequences = [[1,2],[1,3],[1,2,3]]
Output: true

Constraints:
- 1 <= nums.length <= 10^4
- nums is a permutation of [1, 2, ..., n]
- 1 <= sequences.length <= 10^4
    `.trim(),
    template: `
function sequenceReconstruction(
  nums: number[],
  sequences: number[][]
): boolean {
  // TODO: Implement solution
  // Build graph from sequences
  // Verify if topological sort gives unique ordering
  return true;
}
    `.trim(),
    testCases: [
      {
        input: {
          nums: [1, 2, 3],
          sequences: [
            [1, 2],
            [1, 3],
          ],
        },
        expected: false,
        description: 'Multiple valid orderings exist',
      },
      {
        input: {
          nums: [1, 2, 3],
          sequences: [
            [1, 2],
            [1, 3],
            [1, 2, 3],
          ],
        },
        expected: true,
        description: 'Unique ordering confirmed',
      },
      {
        input: {
          nums: [1, 2],
          sequences: [[1, 2]],
        },
        expected: true,
        description: 'Simple linear sequence',
      },
      {
        input: {
          nums: [1, 2, 3],
          sequences: [[1], [1], [1]],
        },
        expected: false,
        description: 'Insufficient constraints',
      },
    ],
    solution: `
function sequenceReconstruction(
  nums: number[],
  sequences: number[][]
): boolean {
  const n = nums.length;
  const graph: Set<number>[] = Array(n + 1)
    .fill(null)
    .map(() => new Set());
  const inDegree = Array(n + 1).fill(0);

  // Build graph
  for (const seq of sequences) {
    for (let i = 0; i < seq.length - 1; i++) {
      const u = seq[i];
      const v = seq[i + 1];

      if (!graph[u].has(v)) {
        graph[u].add(v);
        inDegree[v]++;
      }
    }
  }

  // Topological sort - should produce exactly one valid ordering
  const queue: number[] = [];
  for (let i = 1; i <= n; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  const result: number[] = [];

  while (queue.length > 0) {
    // At each step, there should be exactly one node with in-degree 0
    if (queue.length > 1) return false;

    const u = queue.shift()!;
    result.push(u);

    for (const v of graph[u]) {
      inDegree[v]--;
      if (inDegree[v] === 0) queue.push(v);
    }
  }

  // Verify result matches nums
  return result.length === n && result.every((val, idx) => val === nums[idx]);
}
    `.trim(),
    hints: [
      'Build a directed graph from the subsequences. An edge from u to v means u must come before v.',
      'Use topological sort (Kahn\'s algorithm). For the sequence to be unique, at each step there should be exactly one node with in-degree 0.',
      'The resulting topological order should match the given nums array.',
    ],
  },

  // Problem 175: Loudest Rooster (or final advanced graph problem)
  {
    id: 175,
    title: 'Maximum Network Rank',
    leetcodeId: 'lc_1615',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 175,
    description: `
There is an infrastructure of n cities with some number of roads connecting these cities.
Each connected pair of cities can be represented as roads[i] = [ai, bi], indicating a
bidirectional road between city ai and city bi.

The network rank of two different cities is defined as the total degree of the two cities.
The degree of a city is the number of roads connected to that city.

The maximum network rank of all pairs of different cities is the maximum network rank
of any pair of different cities.

Return the maximum network rank of all pairs of different cities.

Example 1:
Input: n = 4, roads = [[0,1],[0,3],[1,2],[1,3]]
Output: 4
Explanation: The network rank of cities 1 and 3 is 4 (degrees of 1 and 3 are 3 and 2 respectively).

Example 2:
Input: n = 5, roads = [[0,1],[0,3],[1,2],[1,3],[2,3],[2,4]]
Output: 5
Explanation: The network rank of cities 3 and 4 is 5 (degrees are 3 and 2 respectively).

Constraints:
- 2 <= n <= 100
- 0 <= roads.length <= n * (n - 1) / 2
- roads[i].length == 2
- 0 <= ai, bi < n
- ai != bi
- No duplicate roads
    `.trim(),
    template: `
function maximalNetworkRank(n: number, roads: number[][]): number {
  // TODO: Implement solution
  // Calculate degree of each city
  // Check all pairs and find max rank
  return 0;
}
    `.trim(),
    testCases: [
      {
        input: {
          n: 4,
          roads: [
            [0, 1],
            [0, 3],
            [1, 2],
            [1, 3],
          ],
        },
        expected: 4,
        description: 'Network rank of cities 1 and 3',
      },
      {
        input: {
          n: 5,
          roads: [
            [0, 1],
            [0, 3],
            [1, 2],
            [1, 3],
            [2, 3],
            [2, 4],
          ],
        },
        expected: 5,
        description: 'Network rank of cities 3 and 4',
      },
      {
        input: {
          n: 2,
          roads: [[0, 1]],
        },
        expected: 2,
        description: 'Single road',
      },
      {
        input: {
          n: 3,
          roads: [],
        },
        expected: 0,
        description: 'No roads',
      },
    ],
    solution: `
function maximalNetworkRank(n: number, roads: number[][]): number {
  const degree = Array(n).fill(0);
  const connected = new Set<string>();

  // Calculate degrees and track connections
  for (const [a, b] of roads) {
    degree[a]++;
    degree[b]++;
    connected.add(\`\${Math.min(a, b)},\${Math.max(a, b)}\`);
  }

  let maxRank = 0;

  // Check all pairs
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      let rank = degree[i] + degree[j];

      // Subtract 1 if there's a direct road between i and j
      if (connected.has(\`\${i},\${j}\`)) {
        rank--;
      }

      maxRank = Math.max(maxRank, rank);
    }
  }

  return maxRank;
}
    `.trim(),
    hints: [
      'The network rank of two cities is the sum of their degrees.',
      'If there is a direct road between two cities, subtract 1 from their combined rank (to avoid double counting).',
      'Check all pairs of cities and find the maximum rank.',
    ],
  },
];
