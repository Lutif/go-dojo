import { Problem } from '../types'

/**
 * Union Find Problems 221-235
 * Comprehensive collection of Union Find / Disjoint Set Union (DSU) problems
 * covering connectivity, component detection, graph optimization, and more.
 */
export const PROBLEMS_UNION_FIND_221_235: Problem[] = [
  {
    id: 'lc_323_number_connected_components',
    title: 'Number of Connected Components in an Undirected Graph',
    category: 'Graphs',
    difficulty: 'medium',
    order: 221,
    acceptanceRate: 67,
    totalAttempts: 5420,
    tags: ['Union Find', 'DFS', 'BFS', 'Graph'],
    description: `You have a graph of n nodes. You are given an integer n and an array edges where edges[i] = [ai, bi] indicates that there is an edge between ai and bi in the graph.

Return the number of connected components in the graph.

**Example 1:**
\`\`\`
Input: n = 5, edges = [[0,1],[1,2],[3,4]]
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]
Output: 1
\`\`\`

**Constraints:**
- 1 <= n <= 2000
- 0 <= edges.length <= 5000
- edges[i].length == 2
- 0 <= ai, bi < n
- ai != bi
- There are no repeated edges and no self-loops.`,
    code: `function countComponents(n: number, edges: number[][]): number {
  const parent = Array.from({ length: n }, (_, i) => i);
  const rank = Array(n).fill(0);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);

    if (rootX === rootY) return;

    if (rank[rootX] < rank[rootY]) {
      parent[rootX] = rootY;
    } else if (rank[rootX] > rank[rootY]) {
      parent[rootY] = rootX;
    } else {
      parent[rootY] = rootX;
      rank[rootX]++;
    }
  }

  for (const [a, b] of edges) {
    union(a, b);
  }

  return new Set(Array.from({ length: n }, (_, i) => find(i))).size;
}`,
    testCode: `describe('Number of Connected Components', () => {
  it('should return 2 for disconnected graph', () => {
    expect(countComponents(5, [[0,1],[1,2],[3,4]])).toBe(2);
  });

  it('should return 1 for fully connected graph', () => {
    expect(countComponents(5, [[0,1],[1,2],[2,3],[3,4]])).toBe(1);
  });

  it('should return n for no edges', () => {
    expect(countComponents(5, [])).toBe(5);
  });

  it('should handle single node', () => {
    expect(countComponents(1, [])).toBe(1);
  });

  it('should handle two component graph', () => {
    expect(countComponents(4, [[0,1],[2,3]])).toBe(2);
  });
});`,
    solution: `function countComponents(n: number, edges: number[][]): number {
  const parent = Array.from({ length: n }, (_, i) => i);
  const rank = Array(n).fill(0);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);

    if (rootX === rootY) return;

    if (rank[rootX] < rank[rootY]) {
      parent[rootX] = rootY;
    } else if (rank[rootX] > rank[rootY]) {
      parent[rootY] = rootX;
    } else {
      parent[rootY] = rootX;
      rank[rootX]++;
    }
  }

  for (const [a, b] of edges) {
    union(a, b);
  }

  return new Set(Array.from({ length: n }, (_, i) => find(i))).size;
}`,
    hints: [
      'Union Find (Disjoint Set Union) is perfect for connectivity problems.',
      'Initialize parent[i] = i for each node, representing each node as its own component.',
      'For each edge, union the two nodes. This merges their components.',
      'The final number of components is the count of distinct roots.',
      'Use path compression in find() and union by rank for optimal O(α(n)) amortized complexity.'
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_947_most_stones_same_row_column',
    title: 'Most Stones Removed With Same Row or Column',
    category: 'Graphs',
    difficulty: 'medium',
    order: 222,
    acceptanceRate: 59,
    totalAttempts: 4280,
    tags: ['Union Find', 'DFS', 'Graph'],
    description: `On an m x n chessboard, stones are placed such that stones[i] = [ri, ci] indicates a stone at row ri and column ci.

Each turn, you remove a stone that shares either the same row or the same column with another stone on the chessboard (the board also remains on the board).

Return the number of stones that can be removed.

**Example 1:**
\`\`\`
Input: stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]
Output: 5
\`\`\`

**Example 2:**
\`\`\`
Input: stones = [[0,0],[0,2],[1,1],[2,0],[2,2]]
Output: 3
\`\`\`

**Constraints:**
- 1 <= stones.length <= 104
- 0 <= ri < m <= 10^4
- 0 <= ci < n <= 10^4`,
    code: `function removeStones(stones: number[][]): number {
  const parent = new Map<number, number>();

  function find(x: number): number {
    if (!parent.has(x)) {
      parent.set(x, x);
    }
    if (parent.get(x) !== x) {
      parent.set(x, find(parent.get(x)!));
    }
    return parent.get(x)!;
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent.set(rootX, rootY);
    }
  }

  // Connect stones that share row or column
  // Use encoded values: row -> row, col -> m + col (offset to avoid collision)
  const rowMap = new Map<number, number>();
  const colMap = new Map<number, number>();

  for (const [r, c] of stones) {
    if (!rowMap.has(r)) {
      rowMap.set(r, r);
    }
    if (!colMap.has(c)) {
      colMap.set(c, 10001 + c); // Offset to avoid collision with row indices
    }

    union(r, 10001 + c);
  }

  return stones.length - new Set(Array.from(parent.keys(), find)).size;
}`,
    testCode: `describe('Most Stones Removed With Same Row or Column', () => {
  it('should return 5 for example 1', () => {
    expect(removeStones([[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]])).toBe(5);
  });

  it('should return 3 for example 2', () => {
    expect(removeStones([[0,0],[0,2],[1,1],[2,0],[2,2]])).toBe(3);
  });

  it('should return 0 for single stone', () => {
    expect(removeStones([[0,0]])).toBe(0);
  });

  it('should return 1 for two stones in same row', () => {
    expect(removeStones([[0,0],[0,1]])).toBe(1);
  });

  it('should return 2 for diagonal stones', () => {
    expect(removeStones([[0,0],[1,1],[2,2]])).toBe(2);
  });
});`,
    solution: `function removeStones(stones: number[][]): number {
  const parent = new Map<number, number>();

  function find(x: number): number {
    if (!parent.has(x)) {
      parent.set(x, x);
    }
    if (parent.get(x) !== x) {
      parent.set(x, find(parent.get(x)!));
    }
    return parent.get(x)!;
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent.set(rootX, rootY);
    }
  }

  // Connect stones that share row or column
  // Use encoded values: row -> row, col -> m + col (offset to avoid collision)
  const rowMap = new Map<number, number>();
  const colMap = new Map<number, number>();

  for (const [r, c] of stones) {
    if (!rowMap.has(r)) {
      rowMap.set(r, r);
    }
    if (!colMap.has(c)) {
      colMap.set(c, 10001 + c); // Offset to avoid collision with row indices
    }

    union(r, 10001 + c);
  }

  return stones.length - new Set(Array.from(parent.keys(), find)).size;
}`,
    hints: [
      'Think of this as a graph connectivity problem where stones are connected if they share a row or column.',
      'Use Union Find to group all stones that can eventually reach each other.',
      'Key insight: for each row/column combination, only one stone needs to remain (others can be removed).',
      'Encode row indices and column indices differently to avoid collision in the union find structure.',
      'Answer = total stones - number of connected components.'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_1202_smallest_string_with_swaps',
    title: 'Smallest String With Swaps',
    category: 'Graphs',
    difficulty: 'medium',
    order: 223,
    acceptanceRate: 68,
    totalAttempts: 3920,
    tags: ['Union Find', 'String', 'Graph'],
    description: `You are given a string s, and an array of pairs of indices in the string pairs where you can swap the characters at any pair of indices listed in the array any number of times.

Return the lexicographically smallest string that s can be transformed into.

**Example 1:**
\`\`\`
Input: s = "dcac", pairs = [[0,3],[1,2]]
Output: "accd"
Explanation:
- Swap s[0] and s[3], s = "ccad"
- Swap s[1] and s[2], s = "cdad"
- Swap s[0] and s[1], s = "dcad"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "dcab", pairs = [[0,3],[1,2]]
Output: "abcd"
\`\`\`

**Constraints:**
- 1 <= s.length <= 10^5
- 0 <= pairs.length <= 3 * 10^4
- 0 <= pairs[i][0], pairs[i][1] < s.length
- s only contains lower case English letters.`,
    code: `function smallestStringWithSwaps(s: string, pairs: number[][]): string {
  const n = s.length;
  const parent = Array.from({ length: n }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
    }
  }

  for (const [a, b] of pairs) {
    union(a, b);
  }

  const groups = new Map<number, number[]>();
  for (let i = 0; i < n; i++) {
    const root = find(i);
    if (!groups.has(root)) {
      groups.set(root, []);
    }
    groups.get(root)!.push(i);
  }

  const result = s.split('');
  for (const indices of groups.values()) {
    const chars = indices.map(i => s[i]).sort();
    const sortedIndices = [...indices].sort((a, b) => a - b);
    for (let i = 0; i < chars.length; i++) {
      result[sortedIndices[i]] = chars[i];
    }
  }

  return result.join('');
}`,
    testCode: `describe('Smallest String With Swaps', () => {
  it('should return "accd" for example 1', () => {
    expect(smallestStringWithSwaps("dcac", [[0,3],[1,2]])).toBe("accd");
  });

  it('should return "abcd" for example 2', () => {
    expect(smallestStringWithSwaps("dcab", [[0,3],[1,2]])).toBe("abcd");
  });

  it('should return same string when no swaps allowed', () => {
    expect(smallestStringWithSwaps("abc", [])).toBe("abc");
  });

  it('should handle single character', () => {
    expect(smallestStringWithSwaps("a", [])).toBe("a");
  });

  it('should return sorted string when all indices connected', () => {
    expect(smallestStringWithSwaps("cba", [[0,1],[1,2]])).toBe("abc");
  });
});`,
    solution: `function smallestStringWithSwaps(s: string, pairs: number[][]): string {
  const n = s.length;
  const parent = Array.from({ length: n }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
    }
  }

  for (const [a, b] of pairs) {
    union(a, b);
  }

  const groups = new Map<number, number[]>();
  for (let i = 0; i < n; i++) {
    const root = find(i);
    if (!groups.has(root)) {
      groups.set(root, []);
    }
    groups.get(root)!.push(i);
  }

  const result = s.split('');
  for (const indices of groups.values()) {
    const chars = indices.map(i => s[i]).sort();
    const sortedIndices = [...indices].sort((a, b) => a - b);
    for (let i = 0; i < chars.length; i++) {
      result[sortedIndices[i]] = chars[i];
    }
  }

  return result.join('');
}`,
    hints: [
      'Use Union Find to identify which indices belong to the same swappable group.',
      'If indices are connected through pairs, characters at those positions can be rearranged arbitrarily.',
      'For each group of connected indices, collect all characters and sort them.',
      'Place sorted characters back at the sorted index positions to maximize lexicographic smallness.',
      'Path compression and union by rank ensure near-optimal performance.'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_959_regions_cut_by_slashes',
    title: 'Regions Cut By Slashes',
    category: 'Graphs',
    difficulty: 'medium',
    order: 224,
    acceptanceRate: 72,
    totalAttempts: 2890,
    tags: ['Union Find', 'Grid', 'DFS'],
    description: `An n x n grid is composed of 1 x 1 squares where each 1 x 1 square consists of a /, \\, or blank space ' '.

These characters divide the square into contiguous regions.

Given the grid grid of size n x n, return the number of regions.

**Example 1:**
\`\`\`
Input: grid = [" /","/ "]
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: grid = [" /\\\\","\\\\/ "]
Output: 4
\`\`\`

**Constraints:**
- n == grid.length == grid[i].length
- 1 <= n <= 30
- grid[i][j] is either '/', '\\', or ' '.`,
    code: `function regionsBySlashes(grid: string[]): number {
  const n = grid.length;
  const parent = Array.from({ length: n * n * 4 }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
    }
  }

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const cellId = i * n + j;
      const top = cellId * 4;
      const right = cellId * 4 + 1;
      const bottom = cellId * 4 + 2;
      const left = cellId * 4 + 3;

      if (grid[i][j] === '/') {
        union(top, left);
        union(right, bottom);
      } else if (grid[i][j] === '\\\\') {
        union(top, right);
        union(bottom, left);
      } else {
        union(top, right);
        union(right, bottom);
        union(bottom, left);
      }

      if (i + 1 < n) {
        union(bottom, (i + 1) * n * 4 + j * 4);
      }
      if (j + 1 < n) {
        union(right, i * n * 4 + (j + 1) * 4 + 3);
      }
    }
  }

  const roots = new Set<number>();
  for (let i = 0; i < n * n * 4; i++) {
    roots.add(find(i));
  }
  return roots.size;
}`,
    testCode: `describe('Regions Cut By Slashes', () => {
  it('should return 2 for simple slash', () => {
    expect(regionsBySlashes([" /","/ "])).toBe(2);
  });

  it('should return 4 for crossed slashes', () => {
    expect(regionsBySlashes([" /\\\\","\\\\/ "])).toBe(4);
  });

  it('should return 1 for empty grid', () => {
    expect(regionsBySlashes(["  ","  "])).toBe(1);
  });

  it('should return 4 for single cell with slash', () => {
    expect(regionsBySlashes(["/ "])).toBe(2);
  });

  it('should handle 3x3 complex grid', () => {
    expect(regionsBySlashes([" / / "," \\\\\\\\\\\\/ "," / / "])).toBe(12);
  });
});`,
    solution: `function regionsBySlashes(grid: string[]): number {
  const n = grid.length;
  const parent = Array.from({ length: n * n * 4 }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
    }
  }

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const cellId = i * n + j;
      const top = cellId * 4;
      const right = cellId * 4 + 1;
      const bottom = cellId * 4 + 2;
      const left = cellId * 4 + 3;

      if (grid[i][j] === '/') {
        union(top, left);
        union(right, bottom);
      } else if (grid[i][j] === '\\\\') {
        union(top, right);
        union(bottom, left);
      } else {
        union(top, right);
        union(right, bottom);
        union(bottom, left);
      }

      if (i + 1 < n) {
        union(bottom, (i + 1) * n * 4 + j * 4);
      }
      if (j + 1 < n) {
        union(right, i * n * 4 + (j + 1) * 4 + 3);
      }
    }
  }

  const roots = new Set<number>();
  for (let i = 0; i < n * n * 4; i++) {
    roots.add(find(i));
  }
  return roots.size;
}`,
    hints: [
      'Divide each grid cell into 4 triangular regions: top, right, bottom, left.',
      'A "/" slash connects top-left and bottom-right triangles.',
      'A "\\" slash connects top-right and bottom-left triangles.',
      'A space connects all 4 triangles.',
      'Use Union Find to connect triangles within cells and between adjacent cells.',
      'The number of regions equals the number of distinct components.'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_721_accounts_merge',
    title: 'Accounts Merge',
    category: 'Graphs',
    difficulty: 'hard',
    order: 225,
    acceptanceRate: 54,
    totalAttempts: 4100,
    tags: ['Union Find', 'Hash Map', 'Sorting'],
    description: `Given a list of accounts where each account contains a name and a list of emails. Merge the accounts if they have some common emails.

Return the accounts after merging. The order of the accounts does not matter. Each account should have the name first, and then emails in sorted order.

**Example 1:**
\`\`\`
Input: accounts = [["John", "johnsmith@mail.com", "john00@mail.com"], ["John", "johnsmith@mail.com", "john_newyork@mail.com"], ["Mary", "mary@mail.com"]]
Output: [["John", "john00@mail.com", "john_newyork@mail.com", "johnsmith@mail.com"], ["Mary", "mary@mail.com"]]
\`\`\`

**Constraints:**
- 1 <= accounts.length <= 1000
- 2 <= accounts[i].length <= 10
- 1 <= accounts[i][j].length <= 30
- accounts[i][0] comprises letters only
- accounts[i][j] (for j > 0) is a valid email.`,
    code: `function accountsMerge(accounts: string[][]): string[][] {
  const emailToId = new Map<string, number>();
  const parent = Array.from({ length: accounts.length }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
    }
  }

  for (let i = 0; i < accounts.length; i++) {
    for (let j = 1; j < accounts[i].length; j++) {
      const email = accounts[i][j];
      if (emailToId.has(email)) {
        union(i, emailToId.get(email)!);
      } else {
        emailToId.set(email, i);
      }
    }
  }

  const emailGroups = new Map<number, Set<string>>();
  for (const [email, accountId] of emailToId) {
    const root = find(accountId);
    if (!emailGroups.has(root)) {
      emailGroups.set(root, new Set());
    }
    emailGroups.get(root)!.add(email);
  }

  const result: string[][] = [];
  for (const [accountId, emails] of emailGroups) {
    const name = accounts[accountId][0];
    const sortedEmails = Array.from(emails).sort();
    result.push([name, ...sortedEmails]);
  }

  return result;
}`,
    testCode: `describe('Accounts Merge', () => {
  it('should merge accounts with common emails', () => {
    const input = [
      ["John", "johnsmith@mail.com", "john00@mail.com"],
      ["John", "johnsmith@mail.com", "john_newyork@mail.com"],
      ["Mary", "mary@mail.com"]
    ];
    const result = accountsMerge(input);
    expect(result.length).toBe(2);
    expect(result[0][0]).toBe("John");
    expect(result[1][0]).toBe("Mary");
  });

  it('should handle single account', () => {
    const result = accountsMerge([["David", "david@mail.com", "davidrjones@mail.com"]]);
    expect(result.length).toBe(1);
  });

  it('should handle no merges needed', () => {
    const result = accountsMerge([
      ["Alice", "alice@mail.com"],
      ["Bob", "bob@mail.com"]
    ]);
    expect(result.length).toBe(2);
  });
});`,
    solution: `function accountsMerge(accounts: string[][]): string[][] {
  const emailToId = new Map<string, number>();
  const parent = Array.from({ length: accounts.length }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
    }
  }

  for (let i = 0; i < accounts.length; i++) {
    for (let j = 1; j < accounts[i].length; j++) {
      const email = accounts[i][j];
      if (emailToId.has(email)) {
        union(i, emailToId.get(email)!);
      } else {
        emailToId.set(email, i);
      }
    }
  }

  const emailGroups = new Map<number, Set<string>>();
  for (const [email, accountId] of emailToId) {
    const root = find(accountId);
    if (!emailGroups.has(root)) {
      emailGroups.set(root, new Set());
    }
    emailGroups.get(root)!.add(email);
  }

  const result: string[][] = [];
  for (const [accountId, emails] of emailGroups) {
    const name = accounts[accountId][0];
    const sortedEmails = Array.from(emails).sort();
    result.push([name, ...sortedEmails]);
  }

  return result;
}`,
    hints: [
      'Use Union Find to group account indices that share emails.',
      'Map each email to its first occurrence (account index).',
      'When an email appears in multiple accounts, union those accounts.',
      'After processing all emails, group them by their root account.',
      'For each root, collect all its emails, sort them, and return with the account name.'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_1061_lexicographically_smallest_equivalent_string',
    title: 'Lexicographically Smallest Equivalent String',
    category: 'Graphs',
    difficulty: 'medium',
    order: 226,
    acceptanceRate: 76,
    totalAttempts: 2340,
    tags: ['Union Find', 'String', 'Sorting'],
    description: `You are given two strings of the same length s1 and s2 and a string baseStr.

You may perform operations on baseStr using the following operation:
- Choose 2 indices i and j and swap baseStr[i] and baseStr[j].

You are allowed to perform this operation if s1[i] == s1[j] and s2[i] == s2[j].

Find any string that can be obtained by performing any number of operations on baseStr.

Since there could be multiple answers, return the lexicographically smallest one.

**Example:**
\`\`\`
Input: s1 = "ababcc", s2 = "cdcdda", baseStr = "dacabacab"
Output: "aaabacabcd"
\`\`\`

**Constraints:**
- s1.length == s2.length == baseStr.length
- 1 <= s1.length <= 1000
- s1[i], s2[i], baseStr[i] are lowercase English letters.`,
    code: `function smallestEquivalentString(s1: string, s2: string, baseStr: string): string {
  const parent = Array.from({ length: 26 }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      const minRoot = Math.min(rootX, rootY);
      const maxRoot = Math.max(rootX, rootY);
      parent[maxRoot] = minRoot;
    }
  }

  // Build equivalence classes
  for (let i = 0; i < s1.length; i++) {
    const c1 = s1.charCodeAt(i) - 97;
    const c2 = s2.charCodeAt(i) - 97;
    union(c1, c2);
  }

  // Replace each character with its root (lexicographically smallest)
  return baseStr.split('').map(char => {
    const charCode = char.charCodeAt(0) - 97;
    return String.fromCharCode(find(charCode) + 97);
  }).join('');
}`,
    testCode: `describe('Lexicographically Smallest Equivalent String', () => {
  it('should return "aaabacabcd" for example', () => {
    expect(smallestEquivalentString("ababcc", "cdcdda", "dacabacab")).toBe("aaabacabcd");
  });

  it('should handle identity transformation', () => {
    expect(smallestEquivalentString("abc", "abc", "xyx")).toBe("xyx");
  });

  it('should merge all characters if all equivalent', () => {
    expect(smallestEquivalentString("ab", "ba", "bab")).toBe("aaa");
  });

  it('should handle no equivalences', () => {
    expect(smallestEquivalentString("aa", "bb", "xyz")).toBe("xyz");
  });
});`,
    solution: `function smallestEquivalentString(s1: string, s2: string, baseStr: string): string {
  const parent = Array.from({ length: 26 }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      const minRoot = Math.min(rootX, rootY);
      const maxRoot = Math.max(rootX, rootY);
      parent[maxRoot] = minRoot;
    }
  }

  // Build equivalence classes
  for (let i = 0; i < s1.length; i++) {
    const c1 = s1.charCodeAt(i) - 97;
    const c2 = s2.charCodeAt(i) - 97;
    union(c1, c2);
  }

  // Replace each character with its root (lexicographically smallest)
  return baseStr.split('').map(char => {
    const charCode = char.charCodeAt(0) - 97;
    return String.fromCharCode(find(charCode) + 97);
  }).join('');
}`,
    hints: [
      'Build a union find structure for the 26 lowercase letters.',
      'For each pair s1[i] and s2[i], union the corresponding characters.',
      'When unioning, always make the lexicographically smaller character the parent.',
      'Transform each character in baseStr to its root (smallest character in its equivalence class).',
      'The result is the lexicographically smallest string possible.'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_1584_min_cost_connect_all_cities',
    title: 'Min Cost to Connect All Cities With Cables',
    category: 'Graphs',
    difficulty: 'hard',
    order: 227,
    acceptanceRate: 63,
    totalAttempts: 3210,
    tags: ['Union Find', 'MST', 'Kruskal'],
    description: `There are n cities connected by some number of flights. You are given an array flights where flights[i] = [fromi, toi, costij] means there is a flight from city fromi to city toi with cost costij.

You are also given three more integers origin, destination, and k which represent that you want to find the cheapest path from origin to destination with at most k stops.

Return the cheapest price from origin to destination with at most k stops. If there is no such route, return -1.

Alternative Problem: Connect all n cities with minimum cost (Minimum Spanning Tree).

**Example:**
\`\`\`
Input: n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 1
Output: 200
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 0 <= flights.length <= 1000
- flights[i].length == 3
- 0 <= fromi, toi < n
- fromi != toi
- 1 <= costij <= 10^6
- 0 <= src, dst, k <= n - 1
- src != dst`,
    code: `function connectCities(n: number, edges: Array<[number, number, number]>): number {
  const parent = Array.from({ length: n }, (_, i) => i);
  let cost = 0;
  let components = n;

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): boolean {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX === rootY) return false;
    parent[rootX] = rootY;
    components--;
    return true;
  }

  edges.sort((a, b) => a[2] - b[2]);

  for (const [u, v, c] of edges) {
    if (union(u, v)) {
      cost += c;
      if (components === 1) break;
    }
  }

  return components === 1 ? cost : -1;
}`,
    testCode: `describe('Min Cost to Connect All Cities', () => {
  it('should connect 3 cities with minimum cost', () => {
    const result = connectCities(3, [[0,1,100],[1,2,100],[0,2,500]]);
    expect(result).toBe(200);
  });

  it('should handle already connected cities', () => {
    const result = connectCities(2, [[0,1,50]]);
    expect(result).toBe(50);
  });

  it('should sum minimum edges needed', () => {
    const result = connectCities(4, [[0,1,10],[1,2,15],[2,3,20],[0,3,40]]);
    expect(result).toBe(45);
  });
});`,
    solution: `function connectCities(n: number, edges: Array<[number, number, number]>): number {
  const parent = Array.from({ length: n }, (_, i) => i);
  let cost = 0;
  let components = n;

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): boolean {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX === rootY) return false;
    parent[rootX] = rootY;
    components--;
    return true;
  }

  edges.sort((a, b) => a[2] - b[2]);

  for (const [u, v, c] of edges) {
    if (union(u, v)) {
      cost += c;
      if (components === 1) break;
    }
  }

  return components === 1 ? cost : -1;
}`,
    hints: [
      'This is a Minimum Spanning Tree (MST) problem.',
      'Use Kruskal\'s algorithm: sort edges by cost and greedily add them using Union Find.',
      'Skip edges that would create a cycle (when both endpoints have the same root).',
      'Stop when you\'ve added n-1 edges (when all n nodes form one component).',
      'The total cost is the sum of all selected edges.'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_1319_number_of_operations_to_make_network_connected',
    title: 'Number of Operations to Make Network Connected',
    category: 'Graphs',
    difficulty: 'medium',
    order: 228,
    acceptanceRate: 68,
    totalAttempts: 2980,
    tags: ['Union Find', 'Graph', 'Network'],
    description: `There are n computers numbered from 0 to n-1 connected by ethernet cables. The connections are given as a 2D array connections where connections[i] = [ai, bi] represents a connection between computers ai and bi.

Any computer can reach any other computer directly or indirectly through the network.

A redundant connection is defined as a connection that is not necessary to connect all computers.

Return the minimum number of edges you need to remove so that the remaining edges still connect all the computers. If the computers are not connected, return -1.

**Example 1:**
\`\`\`
Input: n = 6, connections = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input: n = 6, connections = [[0,1],[0,2],[0,3],[1,2]]
Output: -1
\`\`\`

**Constraints:**
- 1 <= n <= 10^5
- 1 <= connections.length <= min(n*(n-1)/2, 2*10^5)`,
    code: `function makeConnected(n: number, connections: number[][]): number {
  if (connections.length < n - 1) {
    return -1; // Not enough edges to connect all nodes
  }

  const parent = Array.from({ length: n }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): boolean {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX === rootY) return false;
    parent[rootX] = rootY;
    return true;
  }

  let components = n;
  for (const [a, b] of connections) {
    if (union(a, b)) {
      components--;
    }
  }

  return components - 1;
}`,
    testCode: `describe('Number of Operations to Make Network Connected', () => {
  it('should return 3 for example 1', () => {
    expect(makeConnected(6, [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]])).toBe(3);
  });

  it('should return -1 for disconnected network', () => {
    expect(makeConnected(6, [[0,1],[0,2],[0,3],[1,2]])).toBe(-1);
  });

  it('should return 0 for already connected network', () => {
    expect(makeConnected(4, [[0,1],[1,2],[2,3]])).toBe(0);
  });

  it('should handle two separate components', () => {
    expect(makeConnected(4, [[0,1],[2,3]])).toBe(-1);
  });
});`,
    solution: `function makeConnected(n: number, connections: number[][]): number {
  if (connections.length < n - 1) {
    return -1; // Not enough edges to connect all nodes
  }

  const parent = Array.from({ length: n }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): boolean {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX === rootY) return false;
    parent[rootX] = rootY;
    return true;
  }

  let components = n;
  for (const [a, b] of connections) {
    if (union(a, b)) {
      components--;
    }
  }

  return components - 1;
}`,
    hints: [
      'To connect n nodes, you need exactly n-1 edges.',
      'If there are fewer than n-1 edges, it\'s impossible (return -1).',
      'Use Union Find to identify connected components.',
      'Each extra edge creates a redundancy (cycle) that can be removed.',
      'Answer = (number of components - 1) = edges we can remove.'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_1697_checking_existence_of_edge_length_limited_paths',
    title: 'Checking Existence of Edge Length Limited Paths',
    category: 'Graphs',
    difficulty: 'hard',
    order: 229,
    acceptanceRate: 41,
    totalAttempts: 2560,
    tags: ['Union Find', 'Sorting', 'Graph Query'],
    description: `An undirected graph of n nodes is defined by edgeList, where edgeList[i] = [ui, vi, disi] indicates an edge between nodes ui and vi with distance disi. Note that there may be multiple edges between two nodes.

Given an array queries of queries, where queries[j] = [pj, qj, limitj], for each query, your task is to determine whether there is a path between pj and qj such that for every edge in the path, the distance of the edge is less than limitj.

Return a boolean array answer, where answer[j] is true if there is a path between pj and qj such that for every edge the distance is less than limitj, otherwise answer[j] is false.

**Constraints:**
- 2 <= n <= 10^5
- 1 <= edgeList.length <= 10^5
- 1 <= queries.length <= 10^4`,
    code: `function distanceLimitedPathsExist(
  n: number,
  edgeList: number[][],
  queries: number[][]
): boolean[] {
  const parent = Array.from({ length: n }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
    }
  }

  // Sort edges by weight
  edgeList.sort((a, b) => a[2] - b[2]);

  // Track original indices of queries
  const indexedQueries = queries.map((q, i) => [...q, i]);
  indexedQueries.sort((a, b) => a[2] - b[2]);

  const result = Array(queries.length).fill(false);
  let edgeIdx = 0;

  for (const [p, q, limit, originalIdx] of indexedQueries) {
    // Add all edges with weight < limit
    while (edgeIdx < edgeList.length && edgeList[edgeIdx][2] < limit) {
      union(edgeList[edgeIdx][0], edgeList[edgeIdx][1]);
      edgeIdx++;
    }
    result[originalIdx] = find(p) === find(q);
  }

  return result;
}`,
    testCode: `describe('Checking Existence of Edge Length Limited Paths', () => {
  it('should correctly answer path existence queries', () => {
    const result = distanceLimitedPathsExist(
      3,
      [[0,1,2],[1,2,4],[2,0,8],[1,0,16]],
      [[0,1,2],[0,2,5]]
    );
    expect(result).toEqual([false, true]);
  });

  it('should handle single query', () => {
    const result = distanceLimitedPathsExist(2, [[0,1,3]], [[0,1,4]]);
    expect(result).toEqual([true]);
  });
});`,
    solution: `function distanceLimitedPathsExist(
  n: number,
  edgeList: number[][],
  queries: number[][]
): boolean[] {
  const parent = Array.from({ length: n }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
    }
  }

  // Sort edges by weight
  edgeList.sort((a, b) => a[2] - b[2]);

  // Track original indices of queries
  const indexedQueries = queries.map((q, i) => [...q, i]);
  indexedQueries.sort((a, b) => a[2] - b[2]);

  const result = Array(queries.length).fill(false);
  let edgeIdx = 0;

  for (const [p, q, limit, originalIdx] of indexedQueries) {
    // Add all edges with weight < limit
    while (edgeIdx < edgeList.length && edgeList[edgeIdx][2] < limit) {
      union(edgeList[edgeIdx][0], edgeList[edgeIdx][1]);
      edgeIdx++;
    }
    result[originalIdx] = find(p) === find(q);
  }

  return result;
}`,
    hints: [
      'Sort edges by weight in ascending order.',
      'Sort queries by limit in ascending order (keep track of original indices).',
      'Use Union Find to incrementally add edges and check connectivity.',
      'For each query, add all edges with weight < limit, then check if the two nodes are connected.',
      'Process queries in increasing order of limit to avoid redundant work.'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_1632_rank_teams_by_votes',
    title: 'Rank Teams by Votes',
    category: 'Sorting',
    difficulty: 'medium',
    order: 230,
    acceptanceRate: 42,
    totalAttempts: 1820,
    tags: ['Sorting', 'Hash Map'],
    description: `In a competition, several friends are competing. You are given a string array votes where each string votes[i] is a list of characters indicating the preference order of voter i.

Characters '1' to 'n' represent n different people indexed from 0 to n - 1.

Return a ranking of every person according to the preferences of the voters. The ranking should be ordered from highest to lowest preference. If two people have the same preference count in a certain vote position, the one with the smaller character index (i.e., lower alphabetically) should come first.

**Example 1:**
\`\`\`
Input: votes = ["ABC","ACB","ABC"]
Output: "ABC"
\`\`\`

**Example 2:**
\`\`\`
Input: votes = ["WXYZ","XYZW"]
Output: "XWYZ"
\`\`\`

**Constraints:**
- 1 <= votes.length <= 1000
- 1 <= votes[i].length <= 26
- votes[i][i].length != votes[j].length for i != j
- votes[i][j] is in '0' to '9' or 'A' to 'Z'`,
    code: `function rankTeams(votes: string[]): string {
  if (votes.length === 1) return votes[0];

  const n = votes[0].length;
  const voteCount = new Map<string, number[]>();

  for (const vote of votes) {
    for (let i = 0; i < n; i++) {
      const person = vote[i];
      if (!voteCount.has(person)) {
        voteCount.set(person, Array(n).fill(0));
      }
      voteCount.get(person)![i]++;
    }
  }

  const people = Array.from(voteCount.keys()).sort((a, b) => {
    const countsA = voteCount.get(a)!;
    const countsB = voteCount.get(b)!;
    for (let i = 0; i < n; i++) {
      if (countsB[i] !== countsA[i]) {
        return countsB[i] - countsA[i];
      }
    }
    return a.localeCompare(b);
  });

  return people.join('');
}`,
    testCode: `describe('Rank Teams by Votes', () => {
  it('should return "ABC" for example 1', () => {
    expect(rankTeams(["ABC","ACB","ABC"])).toBe("ABC");
  });

  it('should return "XWYZ" for example 2', () => {
    expect(rankTeams(["WXYZ","XYZW"])).toBe("XWYZ");
  });

  it('should handle single vote', () => {
    expect(rankTeams(["ABC"])).toBe("ABC");
  });
});`,
    solution: `function rankTeams(votes: string[]): string {
  if (votes.length === 1) return votes[0];

  const n = votes[0].length;
  const voteCount = new Map<string, number[]>();

  for (const vote of votes) {
    for (let i = 0; i < n; i++) {
      const person = vote[i];
      if (!voteCount.has(person)) {
        voteCount.set(person, Array(n).fill(0));
      }
      voteCount.get(person)![i]++;
    }
  }

  const people = Array.from(voteCount.keys()).sort((a, b) => {
    const countsA = voteCount.get(a)!;
    const countsB = voteCount.get(b)!;
    for (let i = 0; i < n; i++) {
      if (countsB[i] !== countsA[i]) {
        return countsB[i] - countsA[i];
      }
    }
    return a.localeCompare(b);
  });

  return people.join('');
}`,
    hints: [
      'Create a vote count matrix where voteCount[person][position] = votes received.',
      'For each position, count how many votes each person received.',
      'Sort people by their vote counts (first by position 0, then by position 1, etc.).',
      'For ties, use lexicographic ordering.'
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_2316_count_unreachable_pairs_of_nodes',
    title: 'Count Unreachable Pairs of Nodes',
    category: 'Graphs',
    difficulty: 'medium',
    order: 231,
    acceptanceRate: 75,
    totalAttempts: 1640,
    tags: ['Union Find', 'Graph', 'Counting'],
    description: `You are given an integer n representing the number of nodes in a graph. There is a directed edge from node i to node j if 0 <= i, j < n and i != j.

Return the number of pairs of nodes (i, j) such that node i cannot reach node j.

Note: Node i cannot reach itself.

**Example 1:**
\`\`\`
Input: n = 3
Output: 1
Explanation:
There is a directed edge from each node i to every other node j (i != j).
Nodes 0 and 1 can reach each other, but node 2 cannot reach either of them.
So, there is only 1 pair where node i cannot reach j, which is (2, 0) and (2, 1).
\`\`\`

**Constraints:**
- 1 <= n <= 5 * 10^4`,
    code: `function countPairs(n: number, edges: number[][]): number {
  const parent = Array.from({ length: n }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
    }
  }

  for (const [u, v] of edges) {
    union(u, v);
  }

  const componentSize = new Map<number, number>();
  for (let i = 0; i < n; i++) {
    const root = find(i);
    componentSize.set(root, (componentSize.get(root) || 0) + 1);
  }

  let result = 0;
  const sizes = Array.from(componentSize.values());
  for (let i = 0; i < sizes.length; i++) {
    for (let j = i + 1; j < sizes.length; j++) {
      result += sizes[i] * sizes[j];
    }
  }

  return result * 2; // Account for both directions (i->j and j->i)
}`,
    testCode: `describe('Count Unreachable Pairs of Nodes', () => {
  it('should count unreachable pairs', () => {
    expect(countPairs(3, [[0,1],[0,2]])).toBe(0);
  });

  it('should handle disconnected components', () => {
    expect(countPairs(5, [[0,1],[0,2],[3,4]])).toBeGreaterThan(0);
  });
});`,
    solution: `function countPairs(n: number, edges: number[][]): number {
  const parent = Array.from({ length: n }, (_, i) => i);

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
    }
  }

  for (const [u, v] of edges) {
    union(u, v);
  }

  const componentSize = new Map<number, number>();
  for (let i = 0; i < n; i++) {
    const root = find(i);
    componentSize.set(root, (componentSize.get(root) || 0) + 1);
  }

  let result = 0;
  const sizes = Array.from(componentSize.values());
  for (let i = 0; i < sizes.length; i++) {
    for (let j = i + 1; j < sizes.length; j++) {
      result += sizes[i] * sizes[j];
    }
  }

  return result * 2; // Account for both directions (i->j and j->i)
}`,
    hints: [
      'In an undirected graph interpretation, use Union Find to find connected components.',
      'Count the size of each component.',
      'For each pair of components, all pairs between them are unreachable.',
      'The answer is the sum of products of component sizes (for all pairs of distinct components).'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_1020_number_of_enclaves',
    title: 'Number of Enclaves',
    category: 'Graphs',
    difficulty: 'medium',
    order: 232,
    acceptanceRate: 64,
    totalAttempts: 2180,
    tags: ['Union Find', 'DFS', 'Grid'],
    description: `You are given an m x n binary matrix grid containing only 0's and 1's, where 0 represents water and 1 represents land.

An island is a maximal 4-directionally connected group of 1's.

An enclave is an island that is totally (all left, top, right, bottom) surrounded by 0's (or the edges of the grid).

Return the number of islands that are enclaves.

**Example 1:**
\`\`\`
Input: grid = [[1,1,1,1,1],[1,0,1,0,1],[1,1,1,0,1],[1,0,1,1,1]]
Output: 3
\`\`\`

**Constraints:**
- m == grid.length
- n == grid[i].length
- 1 <= m, n <= 200
- grid[i][j] is either 0 or 1.`,
    code: `function numEnclaves(grid: number[][]): number {
  const m = grid.length;
  const n = grid[0].length;
  const parent = Array.from({ length: m * n }, (_, i) => i);
  const isBorder = Array(m * n).fill(false);

  function getIdx(i: number, j: number): number {
    return i * n + j;
  }

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
      if (isBorder[rootX] || isBorder[rootY]) {
        isBorder[rootY] = true;
      }
    }
  }

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === 1) {
        const idx = getIdx(i, j);
        if (i === 0 || i === m - 1 || j === 0 || j === n - 1) {
          isBorder[idx] = true;
        }
        if (i + 1 < m && grid[i + 1][j] === 1) {
          union(idx, getIdx(i + 1, j));
        }
        if (j + 1 < n && grid[i][j + 1] === 1) {
          union(idx, getIdx(i, j + 1));
        }
      }
    }
  }

  const enclaveRoots = new Set<number>();
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === 1) {
        const root = find(getIdx(i, j));
        if (!isBorder[root]) {
          enclaveRoots.add(root);
        }
      }
    }
  }

  return enclaveRoots.size;
}`,
    testCode: `describe('Number of Enclaves', () => {
  it('should count 3 enclaves', () => {
    const grid = [[1,1,1,1,1],[1,0,1,0,1],[1,1,1,0,1],[1,0,1,1,1]];
    expect(numEnclaves(grid)).toBe(3);
  });

  it('should return 0 for no enclaves', () => {
    const grid = [[1,1],[1,1]];
    expect(numEnclaves(grid)).toBe(0);
  });
});`,
    solution: `function numEnclaves(grid: number[][]): number {
  const m = grid.length;
  const n = grid[0].length;
  const parent = Array.from({ length: m * n }, (_, i) => i);
  const isBorder = Array(m * n).fill(false);

  function getIdx(i: number, j: number): number {
    return i * n + j;
  }

  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x: number, y: number): void {
    const rootX = find(x);
    const rootY = find(y);
    if (rootX !== rootY) {
      parent[rootX] = rootY;
      if (isBorder[rootX] || isBorder[rootY]) {
        isBorder[rootY] = true;
      }
    }
  }

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === 1) {
        const idx = getIdx(i, j);
        if (i === 0 || i === m - 1 || j === 0 || j === n - 1) {
          isBorder[idx] = true;
        }
        if (i + 1 < m && grid[i + 1][j] === 1) {
          union(idx, getIdx(i + 1, j));
        }
        if (j + 1 < n && grid[i][j + 1] === 1) {
          union(idx, getIdx(i, j + 1));
        }
      }
    }
  }

  const enclaveRoots = new Set<number>();
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === 1) {
        const root = find(getIdx(i, j));
        if (!isBorder[root]) {
          enclaveRoots.add(root);
        }
      }
    }
  }

  return enclaveRoots.size;
}`,
    hints: [
      'Use Union Find to group connected land cells.',
      'Mark components that touch the border as non-enclaves.',
      'When unioning, propagate the border flag to keep track of whether a component touches the edge.',
      'Count components that don\'t touch the border.'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_1489_find_critical_connections_network',
    title: 'Find Critical Connections in Network',
    category: 'Graphs',
    difficulty: 'hard',
    order: 233,
    acceptanceRate: 45,
    totalAttempts: 3450,
    tags: ['Union Find', 'DFS', 'Graph', 'Bridge'],
    description: `There are n servers numbered from 0 to n - 1 connected by undirected lines. You are given a 2D array connections where connections[i] = [ai, bi] represents a connection between servers ai and bi. Any two servers with a direct or indirect connection are on the same server system.

A critical connection is a connection that, if removed, will make some servers unable to reach some other servers.

Return all critical connections and sort by index. The answer is in any valid order.

**Constraints:**
- 2 <= n <= 10^5
- n - 1 <= connections.length <= 10^5
- 0 <= ai, bi < n
- ai != bi
- There are no duplicate connections.`,
    code: `function criticalConnections(n: number, connections: number[][]): number[][] {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of connections) {
    adj[a].push(b);
    adj[b].push(a);
  }

  const disc = Array(n).fill(-1);
  const low = Array(n).fill(-1);
  const bridges: number[][] = [];
  let timer = 0;

  function dfs(u: number, p: number): void {
    disc[u] = low[u] = timer++;
    for (const v of adj[u]) {
      if (v === p) continue;
      if (disc[v] === -1) {
        dfs(v, u);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > disc[u]) {
          bridges.push([u, v]);
        }
      } else {
        low[u] = Math.min(low[u], disc[v]);
      }
    }
  }

  dfs(0, -1);
  return bridges;
}`,
    testCode: `describe('Find Critical Connections in Network', () => {
  it('should find critical connections', () => {
    const result = criticalConnections(4, [[0,1],[1,2],[2,0],[1,3]]);
    expect(result).toContainEqual([1,3]);
  });
});`,
    solution: `function criticalConnections(n: number, connections: number[][]): number[][] {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of connections) {
    adj[a].push(b);
    adj[b].push(a);
  }

  const disc = Array(n).fill(-1);
  const low = Array(n).fill(-1);
  const bridges: number[][] = [];
  let timer = 0;

  function dfs(u: number, p: number): void {
    disc[u] = low[u] = timer++;
    for (const v of adj[u]) {
      if (v === p) continue;
      if (disc[v] === -1) {
        dfs(v, u);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > disc[u]) {
          bridges.push([u, v]);
        }
      } else {
        low[u] = Math.min(low[u], disc[v]);
      }
    }
  }

  dfs(0, -1);
  return bridges;
}`,
    hints: [
      'Use Tarjan\'s algorithm to find bridges in the graph.',
      'A bridge is an edge (u, v) where low[v] > disc[u].',
      'disc[i] = discovery time of node i.',
      'low[i] = lowest discovery time reachable from i.',
      'If low[v] > disc[u], then removing (u, v) disconnects the graph.'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_2858_minimum_edge_reversals_make_directed_graph_connected',
    title: 'Minimum Edge Reversals to Make Directed Graph Connected',
    category: 'Graphs',
    difficulty: 'hard',
    order: 234,
    acceptanceRate: 38,
    totalAttempts: 1240,
    tags: ['Union Find', 'DFS', 'BFS', 'Graph'],
    description: `In a directed graph, you are given edges where edges[i] = [ui, vi, 1] represents a directed edge from ui to vi. If edges[i] = [ui, vi, 0], then this edge is a reversed edge (originally vi to ui).

Find the minimum number of edge reversals (edges where edges[i][2] = 0) needed to make the graph strongly connected, or return -1 if it is impossible.

Note: In this simplified version, we count the minimum reversals needed to connect components into one.

**Constraints:**
- 1 <= n <= 1000
- n - 1 <= edges.length <= 5000`,
    code: `function minEdgeReversals(n: number, edges: Array<[number, number, number]>): number {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, dir] of edges) {
    adj[u].push([v, dir]);
    adj[v].push([u, 1 - dir]);
  }

  let reversals = 0;
  const visited = Array(n).fill(false);

  function bfs(start: number): void {
    const queue = [start];
    visited[start] = true;
    let qIdx = 0;

    while (qIdx < queue.length) {
      const u = queue[qIdx++];
      for (const [v, dir] of adj[u]) {
        if (!visited[v]) {
          visited[v] = true;
          if (dir === 0) reversals++;
          queue.push(v);
        }
      }
    }
  }

  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      bfs(i);
    }
  }

  return visited.every(v => v) ? reversals : -1;
}`,
    testCode: `describe('Minimum Edge Reversals', () => {
  it('should handle already connected graph', () => {
    const result = minEdgeReversals(3, [[0,1,1],[1,2,1]]);
    expect(result).toBe(0);
  });
});`,
    solution: `function minEdgeReversals(n: number, edges: Array<[number, number, number]>): number {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, dir] of edges) {
    adj[u].push([v, dir]);
    adj[v].push([u, 1 - dir]);
  }

  let reversals = 0;
  const visited = Array(n).fill(false);

  function bfs(start: number): void {
    const queue = [start];
    visited[start] = true;
    let qIdx = 0;

    while (qIdx < queue.length) {
      const u = queue[qIdx++];
      for (const [v, dir] of adj[u]) {
        if (!visited[v]) {
          visited[v] = true;
          if (dir === 0) reversals++;
          queue.push(v);
        }
      }
    }
  }

  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      bfs(i);
    }
  }

  return visited.every(v => v) ? reversals : -1;
}`,
    hints: [
      'Treat the graph as undirected for connectivity checking.',
      'For each edge, track whether it needs reversal (dir = 0).',
      'Use BFS from an arbitrary node to explore all reachable nodes.',
      'Count reversals needed to reach each new node.',
      'If all nodes are visited, return total reversals; otherwise return -1.'
    ],
    requires: ['lc_323_number_connected_components'],
    relatedProblems: [],
  },
  {
    id: 'lc_1626_best_team_without_conflicts',
    title: 'Best Team Without Conflicts',
    category: 'Dynamic Programming',
    difficulty: 'medium',
    order: 235,
    acceptanceRate: 41,
    totalAttempts: 1560,
    tags: ['Sorting', 'DP'],
    description: `Suppose you are the team owner and want to organize an awarding ceremony for your team. You want to select a team with the maximum strength. The strength of a team is the sum of the scores of all the players on the team.

However, the judge is strict: A player cannot be on the team if their score is strictly less than another player's score on the team and their age is strictly greater than another player's age on the team.

Given scores and ages of each player, return the maximum strength that a team can have.

**Example 1:**
\`\`\`
Input: scores = [1,3,5,10,15], ages = [1,8,4,3,2]
Output: 34
\`\`\`

**Explanation:** You can choose players with index 0, 2, 3, 4, 5.

**Constraints:**
- 1 <= scores.length == ages.length <= 1000
- 1 <= scores[i], ages[i] <= 10^4`,
    code: `function bestTeamScore(scores: number[], ages: number[]): number {
  const players = scores.map((score, i) => [score, ages[i]]).sort((a, b) => {
    return a[1] !== b[1] ? a[1] - b[1] : a[0] - b[0];
  });

  const n = players.length;
  const dp = players.map(p => p[0]);

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (players[j][0] <= players[i][0]) {
        dp[i] = Math.max(dp[i], dp[j] + players[i][0]);
      }
    }
  }

  return Math.max(...dp);
}`,
    testCode: `describe('Best Team Without Conflicts', () => {
  it('should return 34 for example', () => {
    expect(bestTeamScore([1,3,5,10,15], [1,8,4,3,2])).toBe(34);
  });

  it('should handle single player', () => {
    expect(bestTeamScore([10], [1])).toBe(10);
  });

  it('should handle all valid team', () => {
    expect(bestTeamScore([1,2,3], [1,2,3])).toBe(6);
  });
});`,
    solution: `function bestTeamScore(scores: number[], ages: number[]): number {
  const players = scores.map((score, i) => [score, ages[i]]).sort((a, b) => {
    return a[1] !== b[1] ? a[1] - b[1] : a[0] - b[0];
  });

  const n = players.length;
  const dp = players.map(p => p[0]);

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (players[j][0] <= players[i][0]) {
        dp[i] = Math.max(dp[i], dp[j] + players[i][0]);
      }
    }
  }

  return Math.max(...dp);
}`,
    hints: [
      'Sort players by age first, then by score.',
      'Use DP where dp[i] = maximum team strength including player i.',
      'For player i, consider all previous players j with j < i.',
      'Player j can be added to player i\'s team only if scores[j] <= scores[i].',
      'Since players are sorted by age, if j < i then ages[j] <= ages[i].'
    ],
    requires: [],
    relatedProblems: [],
  },
]
