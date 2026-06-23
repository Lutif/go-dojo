import { Problem } from '../../types';

export const graphProblems56To70: Problem[] = [
  // Problem 56: Number of Islands
  {
    id: 56,
    title: 'Number of Islands',
    leetcodeId: 'lc_200',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 56,
    description: `
Given an m x n 2D grid map of '1's (land) and '0's (water), return the number of islands.
An island is formed by connecting adjacent lands horizontally or vertically.
You may assume all four edges of the grid are surrounded by water.

Example 1:
Input: grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]
Output: 1

Example 2:
Input: grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
Output: 3

Constraints:
- m == grid.length
- n == grid[i].length
- 1 <= m, n <= 300
- grid[i][j] is '0' or '1'
    `.trim(),
    template: `
function numIslands(grid: string[][]): number {
  // TODO: Implement solution
  // Use DFS or BFS to explore each island
  // Mark visited cells to avoid revisiting
  return 0;
}
    `.trim(),
    testCases: [
      {
        input: {
          grid: [
            ['1', '1', '1', '1', '0'],
            ['1', '1', '0', '1', '0'],
            ['1', '1', '0', '0', '0'],
            ['0', '0', '0', '0', '0'],
          ],
        },
        expected: 1,
        description: 'Single large island',
      },
      {
        input: {
          grid: [
            ['1', '1', '0', '0', '0'],
            ['1', '1', '0', '0', '0'],
            ['0', '0', '1', '0', '0'],
            ['0', '0', '0', '1', '1'],
          ],
        },
        expected: 3,
        description: 'Three separate islands',
      },
      {
        input: {
          grid: [['1']],
        },
        expected: 1,
        description: 'Single cell island',
      },
      {
        input: {
          grid: [['0']],
        },
        expected: 0,
        description: 'Single cell water',
      },
      {
        input: {
          grid: [
            ['1', '0', '1'],
            ['0', '1', '0'],
            ['1', '0', '1'],
          ],
        },
        expected: 5,
        description: 'Checkerboard pattern',
      },
    ],
    solution: `
function numIslands(grid: string[][]): number {
  if (!grid || grid.length === 0) return 0;

  let count = 0;
  const m = grid.length;
  const n = grid[0].length;
  const visited = Array(m)
    .fill(null)
    .map(() => Array(n).fill(false));

  const dfs = (i: number, j: number) => {
    if (i < 0 || i >= m || j < 0 || j >= n || visited[i][j] || grid[i][j] === '0') {
      return;
    }
    visited[i][j] = true;
    dfs(i + 1, j);
    dfs(i - 1, j);
    dfs(i, j + 1);
    dfs(i, j - 1);
  };

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === '1' && !visited[i][j]) {
        dfs(i, j);
        count++;
      }
    }
  }

  return count;
}
    `.trim(),
    hints: [
      'Use depth-first search (DFS) to explore each island completely before moving to the next unvisited cell.',
      'Mark visited cells to prevent revisiting the same land multiple times. You can modify the grid directly or use a separate visited matrix.',
      'Iterate through all cells in the grid. When you find a land cell ("1") that hasn\'t been visited, increment the island count and explore its entire connected component.',
    ],
  },

  // Problem 57: Max Area of Island
  {
    id: 57,
    title: 'Max Area of Island',
    leetcodeId: 'lc_695',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 57,
    description: `
You are given an m x n binary matrix grid. An island is a group of 1's (representing land)
connected 4-directionally (horizontal or vertical; not diagonal).

Return the maximum area of an island in grid. If there is no island, return 0.

Example 1:
Input: grid = [
  [0,0,1,0,0,0,0,1,0,0],
  [0,0,0,0,0,0,0,1,1,1],
  [0,0,0,0,0,0,0,1,0,1],
  [0,0,0,0,0,0,0,1,1,1],
  [0,0,0,0,0,0,0,0,0,0]
]
Output: 15

Example 2:
Input: grid = [[0,0,0,0,0,0,0,0]]
Output: 0

Constraints:
- m == grid.length
- n == grid[i].length
- 1 <= m, n <= 50
- grid[i][j] is either 0 or 1
    `.trim(),
    template: `
function maxAreaOfIsland(grid: number[][]): number {
  // TODO: Implement solution
  // Use DFS to calculate area of each island
  // Return the maximum area found
  return 0;
}
    `.trim(),
    testCases: [
      {
        input: {
          grid: [
            [0, 0, 1, 0, 0, 0, 0, 1, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
            [0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          ],
        },
        expected: 15,
        description: 'Large island with hole',
      },
      {
        input: {
          grid: [[0, 0, 0, 0, 0, 0, 0, 0]],
        },
        expected: 0,
        description: 'No islands',
      },
      {
        input: {
          grid: [[1]],
        },
        expected: 1,
        description: 'Single cell island',
      },
      {
        input: {
          grid: [
            [1, 1, 1],
            [1, 1, 1],
            [1, 1, 1],
          ],
        },
        expected: 9,
        description: 'Full grid island',
      },
    ],
    solution: `
function maxAreaOfIsland(grid: number[][]): number {
  if (!grid || grid.length === 0) return 0;

  const m = grid.length;
  const n = grid[0].length;
  let maxArea = 0;

  const dfs = (i: number, j: number): number => {
    if (i < 0 || i >= m || j < 0 || j >= n || grid[i][j] === 0) {
      return 0;
    }

    grid[i][j] = 0; // Mark as visited by changing to 0
    let area = 1;
    area += dfs(i + 1, j);
    area += dfs(i - 1, j);
    area += dfs(i, j + 1);
    area += dfs(i, j - 1);
    return area;
  };

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === 1) {
        const area = dfs(i, j);
        maxArea = Math.max(maxArea, area);
      }
    }
  }

  return maxArea;
}
    `.trim(),
    hints: [
      'Similar to Number of Islands, but instead of counting islands, calculate the area (number of cells) in each island.',
      'During DFS, return the count of cells visited in that subtree, then sum up the results from all four directions.',
      'Keep track of the maximum area encountered while exploring all islands.',
    ],
  },

  // Problem 58: Surrounded Regions
  {
    id: 58,
    title: 'Surrounded Regions',
    leetcodeId: 'lc_130',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 58,
    description: `
Given an m x n matrix board containing 'X' and 'O', capture all regions of 'O's that are
completely surrounded by 'X's (i.e., any 'O' not on the boundary).

A region of 'O' is captured by flipping all 'O's in that region to 'X's.

Example:
Input: board = [
  ["X","X","X","X"],
  ["X","O","O","X"],
  ["X","X","O","X"],
  ["X","O","X","X"]
]
Output: [
  ["X","X","X","X"],
  ["X","X","X","X"],
  ["X","X","X","X"],
  ["X","X","X","X"]
]

Constraints:
- m == board.length
- n == board[i].length
- 1 <= m, n <= 200
- board[i][j] is 'X' or 'O'
    `.trim(),
    template: `
function solve(board: string[][]): void {
  // TODO: Implement solution
  // Flip all 'O's that are surrounded by 'X's to 'X'
  // 'O's on the boundary cannot be surrounded
  return;
}
    `.trim(),
    testCases: [
      {
        input: {
          board: [
            ['X', 'X', 'X', 'X'],
            ['X', 'O', 'O', 'X'],
            ['X', 'X', 'O', 'X'],
            ['X', 'O', 'X', 'X'],
          ],
        },
        expected: [
          ['X', 'X', 'X', 'X'],
          ['X', 'X', 'X', 'X'],
          ['X', 'X', 'X', 'X'],
          ['X', 'X', 'X', 'X'],
        ],
        description: 'Surrounded O regions',
      },
      {
        input: {
          board: [['X']],
        },
        expected: [['X']],
        description: 'Single cell',
      },
      {
        input: {
          board: [['O']],
        },
        expected: [['O']],
        description: 'Single O on boundary',
      },
      {
        input: {
          board: [
            ['X', 'X', 'X'],
            ['X', 'O', 'X'],
            ['X', 'X', 'X'],
          ],
        },
        expected: [
          ['X', 'X', 'X'],
          ['X', 'X', 'X'],
          ['X', 'X', 'X'],
        ],
        description: 'Single surrounded O',
      },
    ],
    solution: `
function solve(board: string[][]): void {
  if (!board || board.length === 0) return;

  const m = board.length;
  const n = board[0].length;

  const dfs = (i: number, j: number) => {
    if (i < 0 || i >= m || j < 0 || j >= n || board[i][j] !== 'O') {
      return;
    }

    board[i][j] = 'T'; // Mark as temporary/visited
    dfs(i + 1, j);
    dfs(i - 1, j);
    dfs(i, j + 1);
    dfs(i, j - 1);
  };

  // Mark all O's connected to boundary
  for (let i = 0; i < m; i++) {
    if (board[i][0] === 'O') dfs(i, 0);
    if (board[i][n - 1] === 'O') dfs(i, n - 1);
  }
  for (let j = 0; j < n; j++) {
    if (board[0][j] === 'O') dfs(0, j);
    if (board[m - 1][j] === 'O') dfs(m - 1, j);
  }

  // Flip surrounded O's to X's, restore boundary-connected O's
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (board[i][j] === 'O') {
        board[i][j] = 'X';
      } else if (board[i][j] === 'T') {
        board[i][j] = 'O';
      }
    }
  }
}
    `.trim(),
    hints: [
      'Instead of finding surrounded regions directly, find all regions connected to the boundary (which are NOT surrounded).',
      'Start DFS from all boundary O cells and mark them (use a temporary marker) to indicate they are safe.',
      'After marking all safe O's, any remaining O's are surrounded and should be flipped to X. Then restore the temporary markers back to O.',
    ],
  },

  // Problem 59: Clone Graph
  {
    id: 59,
    title: 'Clone Graph',
    leetcodeId: 'lc_133',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 59,
    description: `
Given a reference of a node in a connected undirected graph, return a deep copy (clone)
of the graph.

Each node in the graph contains a value (int) and a list of its neighbors.

class Node {
    public int val;
    public List<Node> neighbors;
}

The graph is represented as an adjacency list where graph[i] is a list of graph[i].neighbors
representing the unweighted edges between nodes i and graph[i].neighbors.

Test case format:
- Input: adjacency list representation of a connected undirected graph.
- Output: reference to the deep copy of the graph.

Example:
Input: adjList = [[2,4],[1,3],[2,4],[1,3]]
Output: [[2,4],[1,3],[2,4],[1,3]]

Constraints:
- 1 <= Node.val <= 100
- 1 <= Node.neighbors.length <= 100
- The graph is connected and does not have self-loops or repeated edges
    `.trim(),
    template: `
class Node {
  val: number;
  neighbors: Node[];
  constructor(val?: number, neighbors?: Node[]) {
    this.val = val === undefined ? 0 : val;
    this.neighbors = neighbors === undefined ? [] : neighbors;
  }
}

function cloneGraph(node: Node | null): Node | null {
  // TODO: Implement solution
  // Use DFS or BFS to traverse and clone the graph
  // Use a map to track visited nodes and their clones
  return null;
}
    `.trim(),
    testCases: [
      {
        input: {
          adjList: [[2, 4], [1, 3], [2, 4], [1, 3]],
        },
        expected: 'cloned graph with same structure',
        description: 'Connected graph with cycle',
      },
      {
        input: {
          adjList: [[]],
        },
        expected: 'single node with no neighbors',
        description: 'Single isolated node',
      },
      {
        input: {
          adjList: [[2], [1]],
        },
        expected: 'two nodes connected',
        description: 'Two connected nodes',
      },
      {
        input: {
          adjList: [[1, 3], [2], [1]],
        },
        expected: 'cloned triangle graph',
        description: 'Triangle graph',
      },
    ],
    solution: `
class Node {
  val: number;
  neighbors: Node[];
  constructor(val?: number, neighbors?: Node[]) {
    this.val = val === undefined ? 0 : val;
    this.neighbors = neighbors === undefined ? [] : neighbors;
  }
}

function cloneGraph(node: Node | null): Node | null {
  if (!node) return null;

  const visited = new Map<Node, Node>();

  const dfs = (n: Node): Node => {
    if (visited.has(n)) {
      return visited.get(n)!;
    }

    const clone = new Node(n.val);
    visited.set(n, clone);

    for (const neighbor of n.neighbors) {
      clone.neighbors.push(dfs(neighbor));
    }

    return clone;
  };

  return dfs(node);
}
    `.trim(),
    hints: [
      'Use a map/dictionary to store the mapping between original nodes and their cloned copies. This prevents infinite loops in cyclic graphs.',
      'Use DFS or BFS to traverse the original graph. For each node visited, create a clone if it hasn\'t been created yet.',
      'When visiting neighbors, recursively clone them and add the cloned neighbors to the current node\'s neighbors list.',
    ],
  },

  // Problem 60: Course Schedule
  {
    id: 60,
    title: 'Course Schedule',
    leetcodeId: 'lc_207',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 60,
    description: `
There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1.
You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you
must take course bi first if you want to take course ai.

For example, the pair [0, 1], means you have to take course 1 before you can take course 0.

Return true if you can finish all courses. Otherwise, return false.

Example 1:
Input: numCourses = 2, prerequisites = [[1,0]]
Output: true
Explanation: Take course 0 first, then course 1.

Example 2:
Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
Output: false
Explanation: Circular dependency, cannot complete.

Constraints:
- 1 <= numCourses <= 2000
- 0 <= prerequisites.length <= 5000
- prerequisites[i].length == 2
- 0 <= ai, bi < numCourses
- No duplicates in prerequisites
    `.trim(),
    template: `
function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  // TODO: Implement solution
  // Detect if there's a cycle in the dependency graph
  // Use DFS with visited states: unvisited, visiting, visited
  return true;
}
    `.trim(),
    testCases: [
      {
        input: {
          numCourses: 2,
          prerequisites: [[1, 0]],
        },
        expected: true,
        description: 'Simple linear dependency',
      },
      {
        input: {
          numCourses: 2,
          prerequisites: [
            [1, 0],
            [0, 1],
          ],
        },
        expected: false,
        description: 'Circular dependency',
      },
      {
        input: {
          numCourses: 1,
          prerequisites: [],
        },
        expected: true,
        description: 'Single course, no prerequisites',
      },
      {
        input: {
          numCourses: 3,
          prerequisites: [
            [1, 0],
            [2, 1],
          ],
        },
        expected: true,
        description: 'Chain of dependencies',
      },
    ],
    solution: `
function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const graph = Array(numCourses)
    .fill(null)
    .map(() => []);
  const state = Array(numCourses).fill(0); // 0: unvisited, 1: visiting, 2: visited

  for (const [course, prereq] of prerequisites) {
    graph[course].push(prereq);
  }

  const hasCycle = (course: number): boolean => {
    if (state[course] === 1) return true; // Currently visiting - cycle detected
    if (state[course] === 2) return false; // Already visited - no cycle

    state[course] = 1; // Mark as visiting
    for (const prereq of graph[course]) {
      if (hasCycle(prereq)) return true;
    }
    state[course] = 2; // Mark as visited

    return false;
  };

  for (let i = 0; i < numCourses; i++) {
    if (state[i] === 0 && hasCycle(i)) {
      return false;
    }
  }

  return true;
}
    `.trim(),
    hints: [
      'Think of this as a cycle detection problem in a directed graph. Build an adjacency list where an edge from course A to B means B must be taken before A.',
      'Use three states for DFS: unvisited (0), currently visiting (1), and fully visited (2). If you encounter a node in the "visiting" state, you\'ve found a cycle.',
      'If there\'s no cycle, all courses can be completed (topological sort exists).',
    ],
  },

  // Problem 61: Course Schedule II
  {
    id: 61,
    title: 'Course Schedule II',
    leetcodeId: 'lc_210',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 61,
    description: `
There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1.
You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you
must take course bi first if you want to take course ai.

Return the ordering of courses you should take to finish all courses. If there are many
valid answers, return any of them. If it is impossible to finish all courses, return an empty array.

Example 1:
Input: numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]
Output: [0,2,1,3]
Explanation: There are a total of 4 courses to take. To take course 3 you should have
finished both courses 1 and 2. Both course 1 and 2 should be taken after you finished course 0.
So one correct course order is [0,1,2,3].

Example 2:
Input: numCourses = 1, prerequisites = []
Output: [0]

Constraints:
- 1 <= numCourses <= 2000
- 0 <= prerequisites.length <= 5000
- prerequisites[i].length == 2
- 0 <= ai, bi < numCourses
- No duplicates in prerequisites
    `.trim(),
    template: `
function findOrder(numCourses: number, prerequisites: number[][]): number[] {
  // TODO: Implement solution
  // Return topological sort of courses
  // If cycle exists, return empty array
  return [];
}
    `.trim(),
    testCases: [
      {
        input: {
          numCourses: 4,
          prerequisites: [
            [1, 0],
            [2, 0],
            [3, 1],
            [3, 2],
          ],
        },
        expected: [0, 2, 1, 3],
        description: 'Complex dependency tree',
      },
      {
        input: {
          numCourses: 1,
          prerequisites: [],
        },
        expected: [0],
        description: 'Single course',
      },
      {
        input: {
          numCourses: 2,
          prerequisites: [
            [1, 0],
            [0, 1],
          ],
        },
        expected: [],
        description: 'Cycle exists',
      },
      {
        input: {
          numCourses: 3,
          prerequisites: [
            [1, 0],
            [2, 1],
          ],
        },
        expected: [0, 1, 2],
        description: 'Linear chain',
      },
    ],
    solution: `
function findOrder(numCourses: number, prerequisites: number[][]): number[] {
  const graph = Array(numCourses)
    .fill(null)
    .map(() => []);
  const state = Array(numCourses).fill(0); // 0: unvisited, 1: visiting, 2: visited
  const result: number[] = [];

  for (const [course, prereq] of prerequisites) {
    graph[course].push(prereq);
  }

  const dfs = (course: number): boolean => {
    if (state[course] === 1) return false; // Cycle detected
    if (state[course] === 2) return true; // Already processed

    state[course] = 1; // Mark as visiting
    for (const prereq of graph[course]) {
      if (!dfs(prereq)) return false;
    }
    state[course] = 2; // Mark as visited
    result.push(course);

    return true;
  };

  for (let i = 0; i < numCourses; i++) {
    if (state[i] === 0) {
      if (!dfs(i)) return [];
    }
  }

  return result;
}
    `.trim(),
    hints: [
      'This is a topological sorting problem. Use DFS to perform the topological sort while detecting cycles.',
      'Add courses to the result after all their prerequisites have been processed (post-order traversal).',
      'If a cycle is detected during DFS, return an empty array. Otherwise, return the topological order.',
    ],
  },

  // Problem 62: Alien Dictionary
  {
    id: 62,
    title: 'Alien Dictionary',
    leetcodeId: 'lc_269',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Hard',
    order: 62,
    description: `
There is a new alien language which uses the latin alphabet. However, the order among
letters is unknown to you. You receive a list of non-empty words sorted in this alien
language, and you need to derive the order of letters.

You may assume:
- All letters in alien dictionary are in the provided words.
- The given words are sorted in the aliens' language.
- If the order is invalid, return an empty string.
- There may be multiple valid orderings of letters.

Example 1:
Input: words = ["wrt","wrf","er","ett","rftt"]
Output: "wertf"

Example 2:
Input: words = ["z","x"]
Output: "zx"

Example 3:
Input: words = ["z","x","z"]
Output: ""
Explanation: The order is invalid.

Constraints:
- 1 <= words.length <= 100
- 1 <= words[i].length <= 100
- words[i] consists of lowercase English letters
    `.trim(),
    template: `
function alienOrder(words: string[]): string {
  // TODO: Implement solution
  // Build a directed graph from the character order
  // Perform topological sort
  // Return the order as a string
  return "";
}
    `.trim(),
    testCases: [
      {
        input: {
          words: ['wrt', 'wrf', 'er', 'ett', 'rftt'],
        },
        expected: 'wertf',
        description: 'Complex ordering',
      },
      {
        input: {
          words: ['z', 'x'],
        },
        expected: 'zx',
        description: 'Two character order',
      },
      {
        input: {
          words: ['z', 'x', 'z'],
        },
        expected: '',
        description: 'Invalid order - contradiction',
      },
      {
        input: {
          words: ['abc', 'ab'],
        },
        expected: '',
        description: 'Invalid - longer word comes before shorter',
      },
    ],
    solution: `
function alienOrder(words: string[]): string {
  const graph = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  // Initialize graph
  for (const word of words) {
    for (const char of word) {
      if (!graph.has(char)) {
        graph.set(char, []);
        inDegree.set(char, 0);
      }
    }
  }

  // Build graph edges
  for (let i = 0; i < words.length - 1; i++) {
    const word1 = words[i];
    const word2 = words[i + 1];
    const minLen = Math.min(word1.length, word2.length);

    if (word1.length > word2.length && word1.substring(0, minLen) === word2.substring(0, minLen)) {
      return ''; // Invalid ordering
    }

    for (let j = 0; j < minLen; j++) {
      const char1 = word1[j];
      const char2 = word2[j];

      if (char1 !== char2) {
        if (!graph.get(char1)!.includes(char2)) {
          graph.get(char1)!.push(char2);
          inDegree.set(char2, inDegree.get(char2)! + 1);
        }
        break;
      }
    }
  }

  // Topological sort using Kahn's algorithm
  const queue: string[] = [];
  for (const [char, degree] of inDegree.entries()) {
    if (degree === 0) queue.push(char);
  }

  const result: string[] = [];
  while (queue.length > 0) {
    const char = queue.shift()!;
    result.push(char);

    for (const neighbor of graph.get(char)!) {
      inDegree.set(neighbor, inDegree.get(neighbor)! - 1);
      if (inDegree.get(neighbor) === 0) {
        queue.push(neighbor);
      }
    }
  }

  return result.length === graph.size ? result.join('') : '';
}
    `.trim(),
    hints: [
      'Compare adjacent words to determine character ordering. The first differing character tells you the relative order.',
      'Build a directed graph where an edge from A to B means A comes before B in the alien dictionary.',
      'Use topological sort (Kahn\'s algorithm with in-degree) to find the valid order. If the sorted list doesn\'t include all characters, there\'s a cycle.',
    ],
  },

  // Problem 63: Minimum Height Trees
  {
    id: 63,
    title: 'Minimum Height Trees',
    leetcodeId: 'lc_310',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Hard',
    order: 63,
    description: `
A tree is an undirected graph in which any two vertices are connected by exactly one path.
In other words, any acyclic connected graph is a tree.

Given a tree of n nodes labeled from 0 to n - 1, and an array of n - 1 edges where
edges[i] = [ai, bi] indicates that there is an undirected edge between nodes ai and bi in the tree.

You can choose any node of the tree as the root. When you select a node x as the root,
the resulting rooted tree has height h. Among all possible rooted trees, those with
minimum height (i.e. min(h)) -- let's call this the minimum height of the tree.

Return a list of all nodes that, when used as the root node, result in trees of minimum height.

Example 1:
Input: n = 4, edges = [[1,0],[1,2],[1,3]]
Output: [1]
Explanation: If we choose node 1 as the root, the resulting tree has height 1.

Example 2:
Input: n = 6, edges = [[3,0],[3,1],[3,2],[3,4],[5,4]]
Output: [3,4]

Constraints:
- 1 <= n <= 20000
- edges.length == n - 1
- 0 <= ai, bi < n
- ai != bi
- All the values of ai and bi are unique
- The given input is guaranteed to be a tree and there will be no repeated edges
    `.trim(),
    template: `
function findMinHeightTrees(n: number, edges: number[][]): number[] {
  // TODO: Implement solution
  // Find nodes that minimize the height of the tree
  // Use topological sort with leaf removal
  return [];
}
    `.trim(),
    testCases: [
      {
        input: {
          n: 4,
          edges: [
            [1, 0],
            [1, 2],
            [1, 3],
          ],
        },
        expected: [1],
        description: 'Star graph - center is MHT',
      },
      {
        input: {
          n: 6,
          edges: [
            [3, 0],
            [3, 1],
            [3, 2],
            [3, 4],
            [5, 4],
          ],
        },
        expected: [3, 4],
        description: 'Two optimal roots',
      },
      {
        input: {
          n: 1,
          edges: [],
        },
        expected: [0],
        description: 'Single node',
      },
      {
        input: {
          n: 2,
          edges: [[0, 1]],
        },
        expected: [0, 1],
        description: 'Two nodes',
      },
    ],
    solution: `
function findMinHeightTrees(n: number, edges: number[][]): number[] {
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const graph: number[][] = Array(n)
    .fill(null)
    .map(() => []);
  const degree: number[] = Array(n).fill(0);

  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
    degree[a]++;
    degree[b]++;
  }

  // Start with all leaves (degree 1)
  const leaves: number[] = [];
  for (let i = 0; i < n; i++) {
    if (degree[i] === 1) leaves.push(i);
  }

  let remaining = n;
  while (remaining > 2) {
    const newLeaves: number[] = [];
    remaining -= leaves.length;

    for (const leaf of leaves) {
      for (const neighbor of graph[leaf]) {
        degree[neighbor]--;
        if (degree[neighbor] === 1) {
          newLeaves.push(neighbor);
        }
      }
    }

    leaves.length = 0;
    leaves.push(...newLeaves);
  }

  return leaves;
}
    `.trim(),
    hints: [
      'The nodes that minimize tree height are typically near the center of the tree. Remove leaves layer by layer until 1 or 2 nodes remain.',
      'Use a topological approach: maintain the degree of each node. Nodes with degree 1 are leaves. Remove leaves iteratively.',
      'Continue removing leaves until 1 or 2 nodes remain. These are the centers and produce minimum height trees.',
    ],
  },

  // Problem 64: Graph Valid Tree
  {
    id: 64,
    title: 'Graph Valid Tree',
    leetcodeId: 'lc_261',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 64,
    description: `
You have a graph of n nodes labeled from 0 to n - 1. You are given an array edges where
edges[i] = [ai, bi] indicates that there is an undirected edge between nodes ai and bi.

Return true if the graph is a tree, and false otherwise.

A tree is defined as an acyclic connected graph.

Example 1:
Input: n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]
Output: true

Example 2:
Input: n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]
Output: false
Explanation: This graph contains a cycle.

Constraints:
- 1 <= n <= 2000
- 0 <= edges.length <= 2000
- edges[i].length == 2
- 0 <= ai, bi < n
- ai != bi
- No duplicate edges
    `.trim(),
    template: `
function validTree(n: number, edges: number[][]): boolean {
  // TODO: Implement solution
  // A tree has exactly n-1 edges and is connected with no cycles
  // Check for cycles using DFS
  return true;
}
    `.trim(),
    testCases: [
      {
        input: {
          n: 5,
          edges: [
            [0, 1],
            [0, 2],
            [0, 3],
            [1, 4],
          ],
        },
        expected: true,
        description: 'Valid tree',
      },
      {
        input: {
          n: 5,
          edges: [
            [0, 1],
            [1, 2],
            [2, 3],
            [1, 3],
            [1, 4],
          ],
        },
        expected: false,
        description: 'Graph with cycle',
      },
      {
        input: {
          n: 1,
          edges: [],
        },
        expected: true,
        description: 'Single node',
      },
      {
        input: {
          n: 2,
          edges: [[0, 1]],
        },
        expected: true,
        description: 'Two nodes connected',
      },
    ],
    solution: `
function validTree(n: number, edges: number[][]): boolean {
  // A tree must have exactly n-1 edges
  if (edges.length !== n - 1) return false;

  // Build adjacency list
  const graph: number[][] = Array(n)
    .fill(null)
    .map(() => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }

  // DFS to detect cycle and check connectivity
  const visited = new Set<number>();

  const dfs = (node: number, parent: number): boolean => {
    visited.add(node);

    for (const neighbor of graph[node]) {
      if (neighbor === parent) continue; // Skip the edge to parent
      if (visited.has(neighbor)) return false; // Cycle detected

      if (!dfs(neighbor, node)) return false;
    }

    return true;
  };

  // Start DFS from node 0
  if (!dfs(0, -1)) return false;

  // Check if all nodes were visited (graph is connected)
  return visited.size === n;
}
    `.trim(),
    hints: [
      'A tree has exactly n-1 edges. If the edge count doesn\'t match, it\'s not a tree.',
      'Use DFS to detect cycles. When visiting a neighbor, skip the edge to the parent to avoid false cycle detection.',
      'After DFS, verify that all n nodes were visited. If not, the graph is disconnected.',
    ],
  },

  // Problem 65: Number of Connected Components in an Undirected Graph
  {
    id: 65,
    title: 'Number of Connected Components in an Undirected Graph',
    leetcodeId: 'lc_323',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 65,
    description: `
You have a graph of n nodes. You are given an integer n and an array edges where
edges[i] = [ai, bi] indicates that there is an edge between ai and bi in the graph.

Return the number of connected components in the graph.

Example 1:
Input: n = 5, edges = [[0,1],[1,2],[3,4]]
Output: 2

Example 2:
Input: n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]
Output: 1

Constraints:
- 1 <= n <= 2000
- 0 <= edges.length <= 2000
- edges[i].length == 2
- 0 <= ai, bi < n
- ai != bi
- No duplicate edges
    `.trim(),
    template: `
function countComponents(n: number, edges: number[][]): number {
  // TODO: Implement solution
  // Count the number of connected components
  // Use DFS or BFS to explore each component
  return 0;
}
    `.trim(),
    testCases: [
      {
        input: {
          n: 5,
          edges: [
            [0, 1],
            [1, 2],
            [3, 4],
          ],
        },
        expected: 2,
        description: 'Two connected components',
      },
      {
        input: {
          n: 5,
          edges: [
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 4],
          ],
        },
        expected: 1,
        description: 'Single connected component',
      },
      {
        input: {
          n: 1,
          edges: [],
        },
        expected: 1,
        description: 'Single isolated node',
      },
      {
        input: {
          n: 5,
          edges: [],
        },
        expected: 5,
        description: 'All nodes isolated',
      },
    ],
    solution: `
function countComponents(n: number, edges: number[][]): number {
  const graph: number[][] = Array(n)
    .fill(null)
    .map(() => []);

  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }

  const visited = new Set<number>();
  let components = 0;

  const dfs = (node: number) => {
    visited.add(node);
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        dfs(neighbor);
      }
    }
  };

  for (let i = 0; i < n; i++) {
    if (!visited.has(i)) {
      dfs(i);
      components++;
    }
  }

  return components;
}
    `.trim(),
    hints: [
      'Similar to Number of Islands, count the number of times you start a new DFS.',
      'Iterate through all nodes. When you find an unvisited node, perform DFS to explore its entire connected component, then increment the component count.',
      'Each DFS explores one complete connected component.',
    ],
  },

  // Problem 66: Walls and Gates
  {
    id: 66,
    title: 'Walls and Gates',
    leetcodeId: 'lc_286',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Medium',
    order: 66,
    description: `
You are given an m x n grid rooms initialized with these three possible values.
- -1 A wall or an obstacle.
- 0 A gate.
- INF Infinity means an empty room. We use the value 2^31 - 1 = 2147483647 to represent INF.

Fill each empty room with the distance to its nearest gate. If it is impossible to reach
a gate, it should remain INF.

Example:
Input: rooms = [
  [INF, -1, 0, INF],
  [INF, INF, INF, -1],
  [INF, -1, INF, -1],
  [0, -1, INF, INF]
]
Output: [
  [3, -1, 0, 1],
  [2, 2, 1, -1],
  [1, -1, 2, -1],
  [0, -1, 3, 4]
]

Constraints:
- m == rooms.length
- n == rooms[i].length
- 1 <= m, n <= 50
- rooms[i][j] is one of -1, 0, or INF
    `.trim(),
    template: `
function wallsAndGates(rooms: number[][]): void {
  // TODO: Implement solution
  // Use multi-source BFS starting from all gates
  // Populate distances from each cell to nearest gate
  return;
}
    `.trim(),
    testCases: [
      {
        input: {
          rooms: [
            [2147483647, -1, 0, 2147483647],
            [2147483647, 2147483647, 2147483647, -1],
            [2147483647, -1, 2147483647, -1],
            [0, -1, 2147483647, 2147483647],
          ],
        },
        expected: [
          [3, -1, 0, 1],
          [2, 2, 1, -1],
          [1, -1, 2, -1],
          [0, -1, 3, 4],
        ],
        description: 'Grid with multiple gates',
      },
      {
        input: {
          rooms: [[0]],
        },
        expected: [[0]],
        description: 'Single gate',
      },
      {
        input: {
          rooms: [[2147483647]],
        },
        expected: [[2147483647]],
        description: 'Single empty room, no gate',
      },
      {
        input: {
          rooms: [
            [0, 2147483647],
            [-1, 2147483647],
          ],
        },
        expected: [
          [0, 1],
          [-1, 2147483647],
        ],
        description: 'Gate blocked by wall',
      },
    ],
    solution: `
function wallsAndGates(rooms: number[][]): void {
  const INF = 2147483647;
  const m = rooms.length;
  const n = rooms[0].length;
  const queue: [number, number][] = [];

  // Collect all gates
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (rooms[i][j] === 0) {
        queue.push([i, j]);
      }
    }
  }

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  // Multi-source BFS from all gates
  while (queue.length > 0) {
    const [row, col] = queue.shift()!;

    for (const [dx, dy] of directions) {
      const newRow = row + dx;
      const newCol = col + dy;

      if (
        newRow >= 0 &&
        newRow < m &&
        newCol >= 0 &&
        newCol < n &&
        rooms[newRow][newCol] === INF
      ) {
        rooms[newRow][newCol] = rooms[row][col] + 1;
        queue.push([newRow, newCol]);
      }
    }
  }
}
    `.trim(),
    hints: [
      'This is a multi-source BFS problem. Start BFS from all gates simultaneously, not from a single source.',
      'Initialize the queue with all gate positions (value 0). As you explore, mark each empty room with the distance from the nearest gate.',
      'The first time a room is visited in BFS guarantees the shortest distance to any gate.',
    ],
  },

  // Problem 67: Word Ladder
  {
    id: 67,
    title: 'Word Ladder',
    leetcodeId: 'lc_127',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Hard',
    order: 67,
    description: `
A transformation sequence from word beginWord to word endWord using a dictionary wordList
is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that:
- Every adjacent pair of words differs by a single letter.
- Every si for 1 <= i <= k is in wordList. Note that beginWord does not need to be in wordList.
- sk == endWord

Given two words, beginWord and endWord, and a dictionary wordList, return the number of
words in the shortest transformation sequence from beginWord to endWord, or 0 if no such sequence exists.

Example 1:
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
Output: 5
Explanation: One shortest transformation sequence is "hit" -> "hot" -> "dot" -> "dog" -> "cog",
which is 5 words long.

Example 2:
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]
Output: 0
Explanation: The endWord "cog" is not in wordList, therefore there is no valid transformation sequence.

Constraints:
- 1 <= beginWord.length <= 10
- endWord.length == beginWord.length
- 1 <= wordList.length <= 5000
- wordList[i].length == beginWord.length
- beginWord, endWord, and wordList[i] consist of lowercase English letters
- beginWord != endWord
- All words in wordList are unique
    `.trim(),
    template: `
function ladderLength(beginWord: string, endWord: string, wordList: string[]): number {
  // TODO: Implement solution
  // Use BFS to find shortest path from beginWord to endWord
  // Two words are neighbors if they differ by one letter
  return 0;
}
    `.trim(),
    testCases: [
      {
        input: {
          beginWord: 'hit',
          endWord: 'cog',
          wordList: ['hot', 'dot', 'dog', 'lot', 'log', 'cog'],
        },
        expected: 5,
        description: 'Word ladder with solution',
      },
      {
        input: {
          beginWord: 'hit',
          endWord: 'cog',
          wordList: ['hot', 'dot', 'dog', 'lot', 'log'],
        },
        expected: 0,
        description: 'No path to endWord',
      },
      {
        input: {
          beginWord: 'a',
          endWord: 'c',
          wordList: ['a', 'b', 'c'],
        },
        expected: 2,
        description: 'Direct neighbor path',
      },
      {
        input: {
          beginWord: 'hot',
          endWord: 'hot',
          wordList: ['hot'],
        },
        expected: 1,
        description: 'Begin word is end word',
      },
    ],
    solution: `
function ladderLength(beginWord: string, endWord: string, wordList: string[]): number {
  const wordSet = new Set(wordList);
  if (!wordSet.has(endWord)) return 0;

  const isNeighbor = (word1: string, word2: string): boolean => {
    let diff = 0;
    for (let i = 0; i < word1.length; i++) {
      if (word1[i] !== word2[i]) diff++;
      if (diff > 1) return false;
    }
    return diff === 1;
  };

  const queue: [string, number][] = [[beginWord, 1]];
  const visited = new Set<string>([beginWord]);

  while (queue.length > 0) {
    const [word, level] = queue.shift()!;

    if (word === endWord) return level;

    for (const nextWord of wordSet) {
      if (!visited.has(nextWord) && isNeighbor(word, nextWord)) {
        visited.add(nextWord);
        queue.push([nextWord, level + 1]);
      }
    }
  }

  return 0;
}
    `.trim(),
    hints: [
      'Use BFS to find the shortest transformation sequence. BFS guarantees the shortest path in an unweighted graph.',
      'Build a neighbor relationship: two words are neighbors if they differ by exactly one letter.',
      'Alternatively, for each word pattern (e.g., "*ot" for "hot"), find all words matching that pattern to improve efficiency.',
    ],
  },

  // Problem 68: Word Ladder II
  {
    id: 68,
    title: 'Word Ladder II',
    leetcodeId: 'lc_126',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Hard',
    order: 68,
    description: `
A transformation sequence from word beginWord to word endWord using a dictionary wordList
is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that:
- Every adjacent pair of words differs by a single letter.
- Every si for 1 <= i <= k is in wordList. Note that beginWord does not need to be in wordList.
- sk == endWord

Given two words, beginWord and endWord, and a dictionary wordList, return all the shortest
transformation sequences from beginWord to endWord.

Example 1:
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
Output: [["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]]

Example 2:
Input: beginWord = "a", endWord = "c", wordList = ["a","b","c"]
Output: [["a","b","c"]]

Constraints:
- 1 <= beginWord.length <= 5
- endWord.length == beginWord.length
- 1 <= wordList.length <= 500
- wordList[i].length == beginWord.length
- beginWord, endWord, and wordList[i] consist of lowercase English letters
- beginWord != endWord
- All words in wordList are unique
    `.trim(),
    template: `
function findLadders(beginWord: string, endWord: string, wordList: string[]): string[][] {
  // TODO: Implement solution
  // Find ALL shortest paths from beginWord to endWord
  // Use BFS to find shortest path length, then DFS to construct all paths
  return [];
}
    `.trim(),
    testCases: [
      {
        input: {
          beginWord: 'hit',
          endWord: 'cog',
          wordList: ['hot', 'dot', 'dog', 'lot', 'log', 'cog'],
        },
        expected: [
          ['hit', 'hot', 'dot', 'dog', 'cog'],
          ['hit', 'hot', 'lot', 'log', 'cog'],
        ],
        description: 'Multiple shortest paths',
      },
      {
        input: {
          beginWord: 'a',
          endWord: 'c',
          wordList: ['a', 'b', 'c'],
        },
        expected: [['a', 'b', 'c']],
        description: 'Single shortest path',
      },
      {
        input: {
          beginWord: 'red',
          endWord: 'tax',
          wordList: ['ted', 'tex', 'tax'],
        },
        expected: [['red', 'ted', 'tex', 'tax']],
        description: 'Linear transformation path',
      },
      {
        input: {
          beginWord: 'hit',
          endWord: 'cog',
          wordList: ['hot', 'dot', 'dog', 'lot', 'log'],
        },
        expected: [],
        description: 'No path exists',
      },
    ],
    solution: `
function findLadders(beginWord: string, endWord: string, wordList: string[]): string[][] {
  const wordSet = new Set(wordList);
  const neighbors = new Map<string, string[]>();
  const distance = new Map<string, number>();

  if (!wordSet.has(endWord)) return [];

  // Build neighbor map using BFS
  const bfs = () => {
    for (const word of wordSet) {
      neighbors.set(word, []);
    }
    neighbors.set(beginWord, []);

    const queue: string[] = [beginWord];
    distance.set(beginWord, 0);

    while (queue.length > 0) {
      const levelSize = queue.length;
      const nextLevel: string[] = [];

      for (let i = 0; i < levelSize; i++) {
        const word = queue.shift()!;
        const currDistance = distance.get(word)!;

        for (const neighbor of getNeighbors(word)) {
          neighbors.get(word)!.push(neighbor);

          if (!distance.has(neighbor)) {
            distance.set(neighbor, currDistance + 1);

            if (neighbor !== endWord) {
              nextLevel.push(neighbor);
            } else {
              queue.push(neighbor);
            }
          }
        }
      }

      queue.push(...nextLevel);
    }
  };

  const getNeighbors = (word: string): string[] => {
    const result: string[] = [];
    const chars = word.split('');

    for (let i = 0; i < chars.length; i++) {
      const oldChar = chars[i];

      for (let c = 97; c <= 122; c++) {
        const newChar = String.fromCharCode(c);
        if (newChar === oldChar) continue;

        chars[i] = newChar;
        const newWord = chars.join('');
        if (wordSet.has(newWord)) result.push(newWord);
      }

      chars[i] = oldChar;
    }

    return result;
  };

  const dfs = (word: string, path: string[]): string[][] => {
    if (word === endWord) {
      return [path];
    }

    const result: string[][] = [];

    for (const neighbor of neighbors.get(word) || []) {
      if (distance.get(neighbor)! === distance.get(word)! + 1) {
        const subPaths = dfs(neighbor, [...path, neighbor]);
        result.push(...subPaths);
      }
    }

    return result;
  };

  bfs();
  return dfs(beginWord, [beginWord]);
}
    `.trim(),
    hints: [
      'Use BFS to find the shortest path length and build a neighbor graph. This ensures you only explore relevant neighbors.',
      'Store the distance of each word from beginWord. Only traverse to neighbors that are exactly 1 distance unit further.',
      'Use DFS to backtrack and construct all valid paths that have the shortest length.',
    ],
  },

  // Problem 69: Pacific Atlantic Water Flow
  {
    id: 69,
    title: 'Pacific Atlantic Water Flow',
    leetcodeId: 'lc_417',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Hard',
    order: 69,
    description: `
There is an m x n rectangular island that borders both the Pacific Ocean and Atlantic Ocean.
The Pacific Ocean touches the island's left and top edges, and the Atlantic Ocean touches
the island's right and bottom edges.

The island is partitioned into a grid of individual cells. You are given an m x n integer
matrix heights where heights[r][c] represents the height above sea level of the cell at
coordinate (r, c).

The island receives a lot of rain, and rainwater can flow to neighboring cells directly
north, south, east, and west if the neighboring cell's height is less than or equal to the
current cell's height. Water can flow from any cell adjacent to an ocean into that ocean.

Return a 2D list of grid coordinates result where result[i] = [ri, ci] denotes that rainwater
flowing from cell (ri, ci) can flow to both oceans.

Example:
Input: heights = [
  [1,2,2,3,5],
  [3,2,3,4,4],
  [2,4,5,3,1],
  [6,7,1,4,5],
  [5,1,1,2,4]
]
Output: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]

Constraints:
- m == heights.length
- n == heights[r].length
- 1 <= m, n <= 100
- 0 <= heights[r][c] <= 10^5
    `.trim(),
    template: `
function pacificAtlantic(heights: number[][]): number[][] {
  // TODO: Implement solution
  // Use DFS from ocean boundaries to find reachable cells
  // Find cells that can reach both oceans
  return [];
}
    `.trim(),
    testCases: [
      {
        input: {
          heights: [
            [1, 2, 2, 3, 5],
            [3, 2, 3, 4, 4],
            [2, 4, 5, 3, 1],
            [6, 7, 1, 4, 5],
            [5, 1, 1, 2, 4],
          ],
        },
        expected: [
          [0, 4],
          [1, 3],
          [1, 4],
          [2, 2],
          [3, 0],
          [3, 1],
          [4, 0],
        ],
        description: 'Pacific and Atlantic flow paths',
      },
      {
        input: {
          heights: [[1]],
        },
        expected: [[0, 0]],
        description: 'Single cell borders both oceans',
      },
      {
        input: {
          heights: [
            [1, 1],
            [1, 1],
          ],
        },
        expected: [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
        ],
        description: 'Flat terrain',
      },
      {
        input: {
          heights: [
            [2, 1],
            [1, 2],
          ],
        },
        expected: [[0, 0], [0, 1], [1, 0], [1, 1]],
        description: 'Height variations',
      },
    ],
    solution: `
function pacificAtlantic(heights: number[][]): number[][] {
  if (!heights || heights.length === 0) return [];

  const m = heights.length;
  const n = heights[0].length;
  const pacificReachable = Array(m)
    .fill(null)
    .map(() => Array(n).fill(false));
  const atlanticReachable = Array(m)
    .fill(null)
    .map(() => Array(n).fill(false));

  const dfs = (
    i: number,
    j: number,
    prevHeight: number,
    reachable: boolean[][]
  ) => {
    if (
      i < 0 ||
      i >= m ||
      j < 0 ||
      j >= n ||
      heights[i][j] < prevHeight ||
      reachable[i][j]
    ) {
      return;
    }

    reachable[i][j] = true;

    dfs(i + 1, j, heights[i][j], reachable);
    dfs(i - 1, j, heights[i][j], reachable);
    dfs(i, j + 1, heights[i][j], reachable);
    dfs(i, j - 1, heights[i][j], reachable);
  };

  // DFS from Pacific (top and left edges)
  for (let i = 0; i < m; i++) {
    dfs(i, 0, 0, pacificReachable);
  }
  for (let j = 0; j < n; j++) {
    dfs(0, j, 0, pacificReachable);
  }

  // DFS from Atlantic (bottom and right edges)
  for (let i = 0; i < m; i++) {
    dfs(i, n - 1, 0, atlanticReachable);
  }
  for (let j = 0; j < n; j++) {
    dfs(m - 1, j, 0, atlanticReachable);
  }

  const result: number[][] = [];
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (pacificReachable[i][j] && atlanticReachable[i][j]) {
        result.push([i, j]);
      }
    }
  }

  return result;
}
    `.trim(),
    hints: [
      'Think in reverse: instead of determining where water from a cell can flow, find which cells can reach the oceans.',
      'Start DFS from the ocean boundaries. Water can flow from a cell to an ocean if there\'s a path of non-increasing heights.',
      'Use two boolean matrices to track cells reachable to Pacific and Atlantic separately. The answer is their intersection.',
    ],
  },

  // Problem 70: Accounts Merge
  {
    id: 70,
    title: 'Accounts Merge',
    leetcodeId: 'lc_721',
    category: 'Graphs & DFS/BFS',
    difficulty: 'Hard',
    order: 70,
    description: `
Given a list of accounts where each account contains a name and a list of emails.
Merge the accounts if they have some common email. Return the accounts after merging.

The name in each account is the same for each account that is merged. Once the accounts
have been merged, sort each account's emails.

You can assume the first email in each account is the account's name at the time we
want to return the accounts.

Example:
Input: accounts = [
  ["John", "johnsmith@mail.com", "john00@mail.com"],
  ["John", "johnsmith@mail.com", "john_smith@mail.com"],
  ["Mary", "mary@mail.com"],
  ["John", "johnathan@mail.com", "jonathan00@mail.com"]
]
Output: [
  ["John", "john00@mail.com", "john_smith@mail.com", "johnsmith@mail.com"],
  ["Mary", "mary@mail.com"],
  ["John", "jonathan00@mail.com", "johnathan@mail.com"]
]

Explanation: The first and second John's have a common email so they belong to the same person.

Constraints:
- 1 <= accounts.length <= 1000
- 2 <= accounts[i].length <= 10
- 1 <= accounts[i][j].length <= 30
- accounts[i][0] consists of English letters.
- accounts[i][j] (for j > 0) is a valid email.
    `.trim(),
    template: `
function accountsMerge(accounts: string[][]): string[][] {
  // TODO: Implement solution
  // Use DFS or Union-Find to group accounts with common emails
  // Return merged accounts sorted by email
  return [];
}
    `.trim(),
    testCases: [
      {
        input: {
          accounts: [
            ['John', 'johnsmith@mail.com', 'john00@mail.com'],
            ['John', 'johnsmith@mail.com', 'john_smith@mail.com'],
            ['Mary', 'mary@mail.com'],
            ['John', 'johnathan@mail.com', 'jonathan00@mail.com'],
          ],
        },
        expected: [
          ['John', 'john00@mail.com', 'john_smith@mail.com', 'johnsmith@mail.com'],
          ['Mary', 'mary@mail.com'],
          ['John', 'jonathan00@mail.com', 'johnathan@mail.com'],
        ],
        description: 'Multiple accounts with shared emails',
      },
      {
        input: {
          accounts: [['David', 'david0@mail.com', 'david1@mail.com']],
        },
        expected: [['David', 'david0@mail.com', 'david1@mail.com']],
        description: 'Single account',
      },
      {
        input: {
          accounts: [
            ['Alice', 'alice@mail.com'],
            ['Bob', 'bob@mail.com'],
          ],
        },
        expected: [
          ['Alice', 'alice@mail.com'],
          ['Bob', 'bob@mail.com'],
        ],
        description: 'No common emails',
      },
      {
        input: {
          accounts: [
            ['John', 'j1@mail.com', 'j2@mail.com'],
            ['John', 'j2@mail.com', 'j3@mail.com'],
            ['John', 'j3@mail.com', 'j4@mail.com'],
          ],
        },
        expected: [['John', 'j1@mail.com', 'j2@mail.com', 'j3@mail.com', 'j4@mail.com']],
        description: 'Transitive email connections',
      },
    ],
    solution: `
function accountsMerge(accounts: string[][]): string[][] {
  const emailToAccountId = new Map<string, number>();
  const graph = new Map<number, Set<number>>();

  // Build graph mapping email to account indices
  for (let i = 0; i < accounts.length; i++) {
    graph.set(i, new Set());
    for (let j = 1; j < accounts[i].length; j++) {
      const email = accounts[i][j];

      if (emailToAccountId.has(email)) {
        const prevAccount = emailToAccountId.get(email)!;
        graph.get(i)!.add(prevAccount);
        graph.get(prevAccount)!.add(i);
      } else {
        emailToAccountId.set(email, i);
      }
    }
  }

  // DFS to find connected components
  const visited = new Set<number>();
  const components = new Map<number, Set<string>>();

  const dfs = (accountId: number, emails: Set<string>) => {
    visited.add(accountId);

    for (let j = 1; j < accounts[accountId].length; j++) {
      emails.add(accounts[accountId][j]);
    }

    for (const neighbor of graph.get(accountId) || []) {
      if (!visited.has(neighbor)) {
        dfs(neighbor, emails);
      }
    }
  };

  for (let i = 0; i < accounts.length; i++) {
    if (!visited.has(i)) {
      const emails = new Set<string>();
      dfs(i, emails);
      components.set(i, emails);
    }
  }

  // Build result
  const result: string[][] = [];
  for (const [accountId, emails] of components) {
    const sorted = Array.from(emails).sort();
    result.push([accounts[accountId][0], ...sorted]);
  }

  return result;
}
    `.trim(),
    hints: [
      'Build a graph where nodes are account indices. Connect two accounts if they share any email.',
      'Use DFS to find connected components. All accounts in a component belong to the same person.',
      'For each component, collect all emails, sort them, and create the merged account with the person\'s name and sorted emails.',
    ],
  },
];
