import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 11 concept chain: Advanced DP & Greedy.
//
// Five tracks build in parallel after a shared grid-DP warm-up:
//   Grid DP   → Knapsack family → Interval DP
//   State-machine DP (stocks)
//   Greedy (jump / gas / partition / candy)
//
// Each step adds exactly one new idea and names the earlier steps it builds on.
// Validate with: bun scripts/check-chains.ts --chain src/renderer/src/data/chain_advanced_dp.ts

export const ADVANCED_DP_CHAIN: ConceptChain = {
  stageId: 'advanced-dp',
  steps: [
    // ── Track 1: Grid DP ─────────────────────────────────────────────────────
    {
      id: 'lc_062_unique_paths',
      concept: 'Fill a 2-D table row-by-row: dp[i][j] = dp[i-1][j] + dp[i][j-1].',
      requires: [],
    },
    {
      id: 'lc_063_unique_paths_ii',
      concept: 'Zero out obstacle cells before propagating — the rest of the recurrence is unchanged.',
      requires: ['lc_062_unique_paths'],
    },
    {
      id: 'lc_064_minimum_path_sum',
      concept: 'Store a cost instead of a count: dp[i][j] = grid[i][j] + min(above, left).',
      requires: ['lc_062_unique_paths'],
    },
    {
      id: 'lc_120_triangle',
      concept: 'Fill bottom-up so each row reads from the row below; a 1-D array suffices.',
      requires: ['lc_064_minimum_path_sum'],
    },
    {
      id: 'lc_221_maximal_square',
      concept: 'The side of the largest all-1 square ending at (i,j) equals the minimum of its three DP neighbours plus one.',
      requires: ['lc_063_unique_paths_ii'],
    },
    {
      id: 'lc_174_dungeon_game',
      concept: 'Work backwards from the goal: dp[i][j] is the minimum health needed to survive from that cell onward.',
      requires: ['lc_221_maximal_square', 'lc_064_minimum_path_sum'],
    },
    // ── Track 2: Knapsack family ──────────────────────────────────────────────
    {
      id: 'adp_01_knapsack_01',
      concept: '0/1 knapsack: iterate capacity in reverse so each item is considered at most once.',
      requires: ['lc_062_unique_paths'],
    },
    {
      id: 'lc_474_ones_and_zeroes',
      concept: 'Two-capacity knapsack: the DP table has two dimensions, one per resource budget.',
      requires: ['adp_01_knapsack_01'],
    },
    // ── Track 3: Interval DP ─────────────────────────────────────────────────
    {
      id: 'lc_516_longest_palindromic_subsequence',
      concept: 'Interval DP: dp[i][j] depends on dp[i+1][j-1] and shorter intervals; fill by increasing length.',
      requires: ['lc_064_minimum_path_sum'],
    },
    {
      id: 'adp_02_stone_merge',
      concept: 'Enumerate every split point k as the last merge in a range: dp[i][j] = min over k of dp[i][k] + dp[k+1][j] + rangeSum.',
      requires: ['lc_516_longest_palindromic_subsequence'],
    },
    {
      id: 'lc_312_burst_balloons',
      concept: 'Enumerate the LAST balloon burst in a range, not the first: the sentinels are always present when k pops.',
      requires: ['adp_02_stone_merge'],
    },
    // ── Track 4: State-machine DP (stocks) ───────────────────────────────────
    {
      id: 'lc_309_best_time_to_buy_and_sell_stock_with_cooldown',
      concept: 'State-machine DP: three states (hold, sold, rest) transition each day; track all three in O(1) space.',
      requires: ['adp_01_knapsack_01'],
    },
    {
      id: 'lc_714_best_time_to_buy_and_sell_stock_with_transaction_fee',
      concept: 'The same two-state machine (hold/rest) works when you subtract the fee at sell time instead of enforcing a cooldown.',
      requires: ['lc_309_best_time_to_buy_and_sell_stock_with_cooldown'],
    },
    {
      id: 'lc_188_best_time_to_buy_and_sell_stock_iv',
      concept: 'Add a third dimension k (transactions used); when k is large enough treat it as unlimited.',
      requires: [
        'lc_714_best_time_to_buy_and_sell_stock_with_transaction_fee',
        'lc_309_best_time_to_buy_and_sell_stock_with_cooldown',
      ],
    },
    // ── Track 5: Greedy ───────────────────────────────────────────────────────
    {
      id: 'lc_055_jump_game',
      concept: 'The reachability DP collapses to a single running maximum: if you can reach i, you can reach every j ≤ i.',
      requires: ['lc_064_minimum_path_sum'],
    },
    {
      id: 'lc_045_jump_game_ii',
      concept: 'Count greedy levels: extend your reach as far as possible within each jump-budget before committing.',
      requires: ['lc_055_jump_game'],
    },
    {
      id: 'lc_134_gas_station',
      concept: 'If total gas ≥ total cost, the unique solution is the first station after a negative-cumulative reset.',
      requires: ['lc_055_jump_game'],
    },
    {
      id: 'lc_763_partition_labels',
      concept: 'Extend the current partition to include the last occurrence of every character seen so far, then cut.',
      requires: ['lc_134_gas_station'],
    },
    {
      id: 'lc_135_candy',
      concept: 'Two independent greedy passes — left satisfies left neighbours, right satisfies right neighbours — then take the max at each position.',
      requires: ['lc_763_partition_labels', 'lc_045_jump_game_ii'],
    },
  ],
}

// Draft omits the fields that ADVANCED_DP_PROBLEMS adds: order, acceptanceRate,
// totalAttempts, requires.  Category varies per problem so it lives in the draft.
type Draft = Omit<Problem, 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // Track 1 · Grid DP
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'lc_062_unique_paths',
    title: 'Unique Paths',
    difficulty: 'easy',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming', 'Math'],
    description: `A robot starts at the top-left corner of an m × n grid and must reach the bottom-right corner. It can only move **right** or **down** one step at a time. Count the number of distinct paths.

**Example 1:**
\`\`\`
Input: m = 3, n = 7
Output: 28
\`\`\`

**Example 2:**
\`\`\`
Input: m = 3, n = 2
Output: 3
Explanation: right→down→down, down→right→down, down→down→right
\`\`\`

**Constraints:**
- 1 <= m, n <= 100`,
    code: `package main

// UniquePaths counts distinct paths in an m × n grid moving only right or down.
func UniquePaths(m, n int) int {
	// TODO: fill a 2-D table where dp[i][j] = dp[i-1][j] + dp[i][j-1]
	return 0
}
`,
    testCode: `package main

import "testing"

func TestUniquePaths(t *testing.T) {
	tests := []struct {
		m, n int
		want int
	}{
		{3, 7, 28},
		{3, 2, 3},
		{1, 1, 1},
		{1, 5, 1},
		{5, 1, 1},
		{2, 2, 2},
		{3, 3, 6},
		{10, 10, 48620},
	}
	for _, tt := range tests {
		if got := UniquePaths(tt.m, tt.n); got != tt.want {
			t.Errorf("UniquePaths(%d, %d) = %d, want %d", tt.m, tt.n, got, tt.want)
		}
	}
}
`,
    solution: `package main

// UniquePaths counts distinct paths in an m × n grid moving only right or down.
// dp[j] represents paths to column j in the current row; a single row is enough.
func UniquePaths(m, n int) int {
	dp := make([]int, n)
	for j := range dp {
		dp[j] = 1 // first row: only one way (all right)
	}
	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			dp[j] += dp[j-1] // dp[j] (from above) + dp[j-1] (from left)
		}
	}
	return dp[n-1]
}
`,
    hints: [
      'Build a 2-D table where dp[i][j] counts paths to row i, column j. The first row and first column each have exactly 1 path (no choice allowed).',
      'Every other cell is reachable only from above or from the left: dp[i][j] = dp[i-1][j] + dp[i][j-1].',
      'Compress to a 1-D array: iterate rows and update dp[j] += dp[j-1] left-to-right. dp[j] holds the "from above" value until it is overwritten.',
    ],
  },
  {
    id: 'lc_063_unique_paths_ii',
    title: 'Unique Paths II',
    difficulty: 'medium',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming', 'Matrix'],
    description: `Same grid robot problem as Unique Paths, but some cells contain obstacles (value 1). The robot cannot enter an obstacle cell. Count distinct paths from the top-left to the bottom-right corner.

**Example 1:**
\`\`\`
Input: obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: obstacleGrid = [[0,1],[0,0]]
Output: 1
\`\`\`

**Constraints:**
- 1 <= m, n <= 100; each cell is 0 (free) or 1 (obstacle)`,
    code: `package main

// UniquePathsWithObstacles counts paths in a grid that contains obstacles (1).
func UniquePathsWithObstacles(obstacleGrid [][]int) int {
	// TODO: same as Unique Paths but set dp[i][j] = 0 for obstacle cells
	return 0
}
`,
    testCode: `package main

import "testing"

func TestUniquePathsWithObstacles(t *testing.T) {
	tests := []struct {
		grid [][]int
		want int
	}{
		{[][]int{{0, 0, 0}, {0, 1, 0}, {0, 0, 0}}, 2},
		{[][]int{{0, 1}, {0, 0}}, 1},
		{[][]int{{1, 0}}, 0}, // start is an obstacle
		{[][]int{{0, 0}, {0, 1}}, 0}, // end is an obstacle
		{[][]int{{0}}, 1},
		{[][]int{{0, 0, 0}, {0, 0, 0}, {0, 0, 0}}, 6},
		{[][]int{{0, 0}, {0, 0}}, 2},
	}
	for _, tt := range tests {
		// copy grid so the function may not mutate shared test data
		grid := make([][]int, len(tt.grid))
		for i, row := range tt.grid {
			grid[i] = append([]int(nil), row...)
		}
		if got := UniquePathsWithObstacles(grid); got != tt.want {
			t.Errorf("UniquePathsWithObstacles(%v) = %d, want %d", tt.grid, got, tt.want)
		}
	}
}
`,
    solution: `package main

// UniquePathsWithObstacles counts paths in a grid that contains obstacles (1).
func UniquePathsWithObstacles(obstacleGrid [][]int) int {
	m, n := len(obstacleGrid), len(obstacleGrid[0])
	dp := make([]int, n)

	// First row: 1 until an obstacle blocks progress
	for j := 0; j < n; j++ {
		if obstacleGrid[0][j] == 1 {
			break // every cell after an obstacle in row 0 is unreachable
		}
		dp[j] = 1
	}

	for i := 1; i < m; i++ {
		if obstacleGrid[i][0] == 1 {
			dp[0] = 0 // obstacle in leftmost column blocks the whole column below
		}
		for j := 1; j < n; j++ {
			if obstacleGrid[i][j] == 1 {
				dp[j] = 0 // obstacle: no paths through here
			} else {
				dp[j] += dp[j-1] // from above (dp[j]) + from left (dp[j-1])
			}
		}
	}
	return dp[n-1]
}
`,
    hints: [
      'Start from Unique Paths. The only change: whenever obstacleGrid[i][j] == 1, force dp[j] = 0 instead of updating it.',
      'If the start cell (0,0) or end cell (m-1,n-1) is an obstacle, the answer is immediately 0.',
      'When filling the first row or first column, once you hit an obstacle every cell beyond it in that row/column must also be 0 — the robot has no way past.',
    ],
  },
  {
    id: 'lc_064_minimum_path_sum',
    title: 'Minimum Path Sum',
    difficulty: 'medium',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming', 'Matrix'],
    description: `Given an m × n grid of non-negative integers, find a path from the top-left to the bottom-right corner that minimises the sum of all numbers along the path. You may only move right or down.

**Example 1:**
\`\`\`
Input: grid = [[1,3,1],[1,5,1],[4,2,1]]
Output: 7
Explanation: 1 → 3 → 1 → 1 → 1
\`\`\`

**Example 2:**
\`\`\`
Input: grid = [[1,2,3],[4,5,6]]
Output: 12
Explanation: 1 → 2 → 3 → 6
\`\`\`

**Constraints:**
- 1 <= m, n <= 200; 0 <= grid[i][j] <= 200`,
    code: `package main

// MinPathSum returns the minimum-cost path from top-left to bottom-right.
func MinPathSum(grid [][]int) int {
	// TODO: dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMinPathSum(t *testing.T) {
	tests := []struct {
		grid [][]int
		want int
	}{
		{[][]int{{1, 3, 1}, {1, 5, 1}, {4, 2, 1}}, 7},
		{[][]int{{1, 2, 3}, {4, 5, 6}}, 12},
		{[][]int{{1}}, 1},
		{[][]int{{1, 2}, {3, 4}}, 7},
		{[][]int{{0, 0, 0}, {0, 0, 0}}, 0},
		{[][]int{{1, 2, 5}, {3, 2, 1}}, 6},
	}
	for _, tt := range tests {
		grid := make([][]int, len(tt.grid))
		for i, row := range tt.grid {
			grid[i] = append([]int(nil), row...)
		}
		if got := MinPathSum(grid); got != tt.want {
			t.Errorf("MinPathSum(%v) = %d, want %d", tt.grid, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MinPathSum returns the minimum-cost path from top-left to bottom-right.
// Uses a 1-D DP array updated row by row.
func MinPathSum(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	dp := make([]int, n)

	// Initialise first row (can only move right)
	dp[0] = grid[0][0]
	for j := 1; j < n; j++ {
		dp[j] = dp[j-1] + grid[0][j]
	}

	for i := 1; i < m; i++ {
		dp[0] += grid[i][0] // leftmost column: can only come from above
		for j := 1; j < n; j++ {
			dp[j] = grid[i][j] + min(dp[j], dp[j-1]) // above vs left
		}
	}
	return dp[n-1]
}
`,
    hints: [
      'Same 1-D DP trick as Unique Paths: dp[j] holds the best cost to reach column j in the current row.',
      'First row copies the prefix sums of grid[0]. First column accumulates the column sums. Every other cell takes grid[i][j] + min(dp[j] from above, dp[j-1] from left).',
      'dp[j] still holds the previous row\'s value when you read it on the right-hand side, so the update dp[j] = grid[i][j] + min(dp[j], dp[j-1]) is safe to do in a single left-to-right pass.',
    ],
  },
  {
    id: 'lc_120_triangle',
    title: 'Triangle',
    difficulty: 'medium',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming'],
    description: `Given a triangular array of integers, find the minimum path sum from the top to the bottom. At each row you may move to the adjacent cell directly below or to the one diagonally right.

**Example 1:**
\`\`\`
Input: triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]
Output: 11
Explanation: 2 → 3 → 5 → 1
\`\`\`

**Example 2:**
\`\`\`
Input: triangle = [[-10]]
Output: -10
\`\`\`

**Constraints:**
- 1 <= len(triangle) <= 200; each row has one more element than the previous
- -10^4 <= triangle[i][j] <= 10^4`,
    code: `package main

// MinimumTotal returns the minimum path sum from top to bottom of the triangle.
func MinimumTotal(triangle [][]int) int {
	// TODO: fill bottom-up; dp[j] = triangle[i][j] + min(dp[j], dp[j+1])
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMinimumTotal(t *testing.T) {
	tests := []struct {
		triangle [][]int
		want     int
	}{
		{[][]int{{2}, {3, 4}, {6, 5, 7}, {4, 1, 8, 3}}, 11},
		{[][]int{{-10}}, -10},
		{[][]int{{1}, {2, 3}}, 3},
		{[][]int{{1}, {-1, 2}, {3, 4, 5}}, 3},
		{[][]int{{1}, {1, 1}, {1, 1, 1}}, 3},
		{[][]int{{-1}, {2, 3}, {1, -1, -3}}, -1},
	}
	for _, tt := range tests {
		tri := make([][]int, len(tt.triangle))
		for i, row := range tt.triangle {
			tri[i] = append([]int(nil), row...)
		}
		if got := MinimumTotal(tri); got != tt.want {
			t.Errorf("MinimumTotal(%v) = %d, want %d", tt.triangle, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "slices"

// MinimumTotal returns the minimum path sum from top to bottom of the triangle.
// Bottom-up: start from the last row and work upward, keeping a 1-D array.
func MinimumTotal(triangle [][]int) int {
	n := len(triangle)
	dp := slices.Clone(triangle[n-1]) // start with the bottom row

	for i := n - 2; i >= 0; i-- {
		for j := 0; j <= i; j++ {
			dp[j] = triangle[i][j] + min(dp[j], dp[j+1])
		}
	}
	return dp[0]
}
`,
    hints: [
      'Work bottom-up: initialise dp with the last row of the triangle, then for each row above compute dp[j] = triangle[i][j] + min(dp[j], dp[j+1]).',
      'Because you read dp[j] and dp[j+1] before overwriting dp[j], the update is safe in a single left-to-right pass with just the 1-D array.',
      'The final answer is dp[0] after processing all rows up to the apex.',
    ],
  },
  {
    id: 'lc_221_maximal_square',
    title: 'Maximal Square',
    difficulty: 'medium',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming', 'Matrix'],
    description: `Given a binary matrix of characters \`'0'\` and \`'1'\`, find the largest square containing only \`'1'\`s and return its area.

**Example 1:**
\`\`\`
Input: matrix = ["10100","10111","11111","10010"]
Output: 4
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = ["01","10"]
Output: 1
\`\`\`

**Constraints:**
- 1 <= m, n <= 300; matrix[i][j] is \`'0'\` or \`'1'\``,
    code: `package main

// MaximalSquare returns the area of the largest all-1 square in the binary matrix.
func MaximalSquare(matrix []string) int {
	// TODO: dp[i][j] = side of largest square ending at (i,j)
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMaximalSquare(t *testing.T) {
	tests := []struct {
		matrix []string
		want   int
	}{
		{[]string{"10100", "10111", "11111", "10010"}, 4},
		{[]string{"01", "10"}, 1},
		{[]string{"0"}, 0},
		{[]string{"1"}, 1},
		{[]string{"11", "11"}, 4},
		{[]string{"111", "111", "111"}, 9},
		{[]string{"000", "000"}, 0},
		{[]string{"11110", "11110", "11000"}, 4},
	}
	for _, tt := range tests {
		if got := MaximalSquare(tt.matrix); got != tt.want {
			t.Errorf("MaximalSquare(%v) = %d, want %d", tt.matrix, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaximalSquare returns the area of the largest all-1 square in the binary matrix.
// dp[i][j] is the side of the largest square whose bottom-right corner is (i,j).
func MaximalSquare(matrix []string) int {
	m, n := len(matrix), len(matrix[0])
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}
	best := 0
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if matrix[i][j] == '0' {
				continue
			}
			if i == 0 || j == 0 {
				dp[i][j] = 1
			} else {
				// The bottleneck is the smallest of the three neighbouring squares
				dp[i][j] = min(dp[i-1][j], min(dp[i][j-1], dp[i-1][j-1])) + 1
			}
			if dp[i][j] > best {
				best = dp[i][j]
			}
		}
	}
	return best * best
}
`,
    hints: [
      'Define dp[i][j] = side length of the largest all-1 square whose bottom-right corner is at (i,j). It is 0 whenever matrix[i][j] == \'0\'.',
      'For a 1-cell: dp[i][j] = min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1. The minimum of the three neighbours is the bottleneck — the square can only extend as far as its shortest side.',
      'Track the running maximum side length. The answer is bestSide × bestSide.',
    ],
  },
  {
    id: 'lc_174_dungeon_game',
    title: 'Dungeon Game',
    difficulty: 'hard',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming', 'Matrix'],
    description: `A knight starts at the top-left of an m × n dungeon and must reach the princess at the bottom-right. Each cell has an integer: negative values drain health, positive values restore it. The knight dies if health ever drops to 0 or below.

Find the minimum initial health (at least 1) so the knight can reach the princess alive, moving only right or down.

**Example 1:**
\`\`\`
Input: dungeon = [[-2,-3,3],[-5,-10,1],[10,30,-5]]
Output: 7
\`\`\`

**Example 2:**
\`\`\`
Input: dungeon = [[0]]
Output: 1
\`\`\`

**Constraints:**
- 1 <= m, n <= 200; -1000 <= dungeon[i][j] <= 1000`,
    code: `package main

// CalculateMinimumHP returns the minimum starting health to reach the princess.
func CalculateMinimumHP(dungeon [][]int) int {
	// TODO: fill dp backwards from bottom-right
	return 0
}
`,
    testCode: `package main

import "testing"

func TestCalculateMinimumHP(t *testing.T) {
	tests := []struct {
		dungeon [][]int
		want    int
	}{
		{[][]int{{-2, -3, 3}, {-5, -10, 1}, {10, 30, -5}}, 7},
		{[][]int{{0}}, 1},
		{[][]int{{-3}}, 4},
		{[][]int{{5}}, 1},
		{[][]int{{-1, -1}, {-1, -1}}, 4},
		{[][]int{{1, -3, 3}, {0, -2, 0}, {-3, -3, -3}}, 3},
		{[][]int{{0, -3}, {-10, 0}}, 4},
	}
	for _, tt := range tests {
		d := make([][]int, len(tt.dungeon))
		for i, row := range tt.dungeon {
			d[i] = append([]int(nil), row...)
		}
		if got := CalculateMinimumHP(d); got != tt.want {
			t.Errorf("CalculateMinimumHP(%v) = %d, want %d", tt.dungeon, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CalculateMinimumHP returns the minimum starting health to reach the princess.
// dp[i][j] = minimum health needed ON ENTRY to (i,j) to survive to the end.
// Fill backwards from (m-1, n-1).
func CalculateMinimumHP(dungeon [][]int) int {
	m, n := len(dungeon), len(dungeon[0])
	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	// Base case: princess cell
	dp[m-1][n-1] = max(1, 1-dungeon[m-1][n-1])

	// Last column: can only come from below
	for i := m - 2; i >= 0; i-- {
		dp[i][n-1] = max(1, dp[i+1][n-1]-dungeon[i][n-1])
	}
	// Last row: can only come from the right
	for j := n - 2; j >= 0; j-- {
		dp[m-1][j] = max(1, dp[m-1][j+1]-dungeon[m-1][j])
	}

	// Fill the rest bottom-right to top-left
	for i := m - 2; i >= 0; i-- {
		for j := n - 2; j >= 0; j-- {
			needBelow := dp[i+1][j] - dungeon[i][j]
			needRight := dp[i][j+1] - dungeon[i][j]
			dp[i][j] = max(1, min(needBelow, needRight))
		}
	}
	return dp[0][0]
}
`,
    hints: [
      'Working forward fails because a high-value cell early on might make the minimum health look smaller than it really is — health later in the path is determined by what comes after, not before.',
      'Define dp[i][j] = minimum health the knight must have when entering (i,j) to survive to the end. At the princess cell: max(1, 1 - dungeon[m-1][n-1]).',
      'For other cells: choose the exit (below or right) that requires less health, then subtract the cell\'s value: dp[i][j] = max(1, min(dp[i+1][j], dp[i][j+1]) - dungeon[i][j]). The max(1, ...) ensures health never drops to zero.',
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // Track 2 · Knapsack family
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'adp_01_knapsack_01',
    title: '0/1 Knapsack',
    difficulty: 'medium',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming'],
    description: `You have a knapsack with a weight capacity and a list of items, each with a weight and a value. You may take each item at most once. Return the maximum total value you can carry without exceeding the capacity.

**Example 1:**
\`\`\`
Input: weights = [1,2,3], values = [6,10,12], capacity = 5
Output: 22
Explanation: take items with weights 2 and 3 (values 10 + 12)
\`\`\`

**Example 2:**
\`\`\`
Input: weights = [2,3], values = [3,4], capacity = 4
Output: 4
Explanation: only the second item (weight 3, value 4) fits alongside any other choice
\`\`\`

**Constraints:**
- 1 <= len(weights) == len(values) <= 1000
- 1 <= weights[i] <= capacity <= 2000; 0 <= values[i] <= 10^4`,
    code: `package main

// Knapsack01 returns the maximum value achievable with the given weight capacity,
// taking each item at most once.
func Knapsack01(weights, values []int, capacity int) int {
	// TODO: dp[w] = max value with capacity w; iterate capacity in reverse
	return 0
}
`,
    testCode: `package main

import "testing"

func TestKnapsack01(t *testing.T) {
	tests := []struct {
		weights  []int
		values   []int
		capacity int
		want     int
	}{
		{[]int{1, 2, 3}, []int{6, 10, 12}, 5, 22},
		{[]int{2, 3}, []int{3, 4}, 4, 4},
		{[]int{3, 4, 5}, []int{4, 5, 6}, 10, 11},
		{[]int{1}, []int{5}, 1, 5},
		{[]int{1}, []int{5}, 0, 0},
		{[]int{5}, []int{10}, 4, 0},
		{[]int{1, 2, 3, 4}, []int{10, 20, 30, 40}, 5, 50},
		{[]int{3, 4, 2}, []int{4, 5, 3}, 6, 8},
	}
	for _, tt := range tests {
		if got := Knapsack01(tt.weights, tt.values, tt.capacity); got != tt.want {
			t.Errorf("Knapsack01(%v, %v, %d) = %d, want %d",
				tt.weights, tt.values, tt.capacity, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Knapsack01 returns the maximum value achievable with the given weight capacity,
// taking each item at most once.
// dp[w] = max value using capacity w. Reverse iteration prevents re-use.
func Knapsack01(weights, values []int, capacity int) int {
	dp := make([]int, capacity+1)
	for i, w := range weights {
		v := values[i]
		// Iterate high to low so each item is considered at most once
		for cap := capacity; cap >= w; cap-- {
			if dp[cap-w]+v > dp[cap] {
				dp[cap] = dp[cap-w] + v
			}
		}
	}
	return dp[capacity]
}
`,
    hints: [
      'Create a 1-D array dp where dp[w] = best value achievable with exactly capacity w. For each item (weight w_i, value v_i): for cap from capacity down to w_i: dp[cap] = max(dp[cap], dp[cap-w_i] + v_i).',
      'The reverse iteration (high to low) is essential: when you compute dp[cap], dp[cap-w_i] still holds the value from before this item was considered, so each item can be picked at most once.',
      'This is the same 2-D grid idea from Unique Paths compressed to 1-D: dp[w] was formerly dp[i][w] where i is the item index. The forward (top-to-bottom) fill corresponded to iterating items; the left-to-right fill corresponded to iterating capacity.',
    ],
  },
  {
    id: 'lc_474_ones_and_zeroes',
    title: "Ones and Zeroes",
    difficulty: 'medium',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming'],
    description: `You have a list of binary strings and a budget of \`m\` zeros and \`n\` ones. Find the largest subset of strings you can pick without exceeding the budget.

**Example 1:**
\`\`\`
Input: strs = ["10","0001","111001","1","0"], m = 5, n = 3
Output: 4
Explanation: pick "10","0001","1","0" — uses 5 zeros and 3 ones
\`\`\`

**Example 2:**
\`\`\`
Input: strs = ["10","0","1"], m = 1, n = 1
Output: 2
\`\`\`

**Constraints:**
- 1 <= len(strs) <= 600; 1 <= m, n <= 100`,
    code: `package main

// FindMaxForm returns the maximum number of strings pickable within m zeros and n ones.
func FindMaxForm(strs []string, m, n int) int {
	// TODO: 2-D knapsack; dp[i][j] = max items with i zeros and j ones
	return 0
}
`,
    testCode: `package main

import "testing"

func TestFindMaxForm(t *testing.T) {
	tests := []struct {
		strs []string
		m, n int
		want int
	}{
		{[]string{"10", "0001", "111001", "1", "0"}, 5, 3, 4},
		{[]string{"10", "0", "1"}, 1, 1, 2},
		{[]string{"0", "0", "0", "0", "0"}, 3, 0, 3},
		{[]string{"1", "1", "1"}, 0, 2, 2},
		{[]string{"0"}, 1, 0, 1},
		{[]string{"0"}, 0, 1, 0},
		{[]string{"11", "11", "0"}, 1, 2, 2},
	}
	for _, tt := range tests {
		if got := FindMaxForm(tt.strs, tt.m, tt.n); got != tt.want {
			t.Errorf("FindMaxForm(%v, %d, %d) = %d, want %d", tt.strs, tt.m, tt.n, got, tt.want)
		}
	}
}
`,
    solution: `package main

// FindMaxForm returns the maximum number of strings pickable within m zeros and n ones.
// Two-capacity 0/1 knapsack: dp[i][j] = max items using at most i zeros and j ones.
func FindMaxForm(strs []string, m, n int) int {
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}

	for _, s := range strs {
		zeros, ones := 0, 0
		for _, c := range s {
			if c == '0' {
				zeros++
			} else {
				ones++
			}
		}
		// Reverse iteration in both dimensions (0/1 knapsack, two resources)
		for i := m; i >= zeros; i-- {
			for j := n; j >= ones; j-- {
				if dp[i-zeros][j-ones]+1 > dp[i][j] {
					dp[i][j] = dp[i-zeros][j-ones] + 1
				}
			}
		}
	}
	return dp[m][n]
}
`,
    hints: [
      'It is 0/1 Knapsack with two resources instead of one. The DP table is 2-D: dp[i][j] = maximum items using at most i zeros and j ones.',
      'For each string with z zeros and o ones: iterate i from m down to z, and j from n down to o, updating dp[i][j] = max(dp[i][j], dp[i-z][j-o] + 1).',
      'The same reverse-iteration trick from 0/1 Knapsack applies in both dimensions simultaneously — iterating both loops backwards prevents the same string from being picked twice.',
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // Track 3 · Interval DP
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'lc_516_longest_palindromic_subsequence',
    title: 'Longest Palindromic Subsequence',
    difficulty: 'medium',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming', 'String'],
    description: `Given a string \`s\`, find the length of its longest palindromic subsequence (you may delete characters but not rearrange them).

**Example 1:**
\`\`\`
Input: s = "bbbab"
Output: 4
Explanation: "bbbb"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "cbbd"
Output: 2
Explanation: "bb"
\`\`\`

**Constraints:**
- 1 <= len(s) <= 1000; s consists of lowercase English letters`,
    code: `package main

// LongestPalindromeSubseq returns the length of the longest palindromic subsequence.
func LongestPalindromeSubseq(s string) int {
	// TODO: interval DP — dp[i][j] = LPS of s[i..j]; fill by increasing length
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLongestPalindromeSubseq(t *testing.T) {
	tests := []struct {
		s    string
		want int
	}{
		{"bbbab", 4},
		{"cbbd", 2},
		{"a", 1},
		{"aa", 2},
		{"aab", 2},
		{"abcba", 5},
		{"abacaba", 7},
		{"abcd", 1},
	}
	for _, tt := range tests {
		if got := LongestPalindromeSubseq(tt.s); got != tt.want {
			t.Errorf("LongestPalindromeSubseq(%q) = %d, want %d", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LongestPalindromeSubseq returns the length of the longest palindromic subsequence.
// Interval DP: dp[i][j] = LPS length of s[i..j].
// Fill by increasing substring length so shorter intervals are ready when needed.
func LongestPalindromeSubseq(s string) int {
	n := len(s)
	dp := make([][]int, n)
	for i := range dp {
		dp[i] = make([]int, n)
		dp[i][i] = 1 // a single character is a palindrome of length 1
	}

	for length := 2; length <= n; length++ {
		for i := 0; i <= n-length; i++ {
			j := i + length - 1
			if s[i] == s[j] {
				inner := 0
				if length > 2 {
					inner = dp[i+1][j-1]
				}
				dp[i][j] = inner + 2
			} else {
				dp[i][j] = max(dp[i+1][j], dp[i][j-1])
			}
		}
	}
	return dp[0][n-1]
}
`,
    hints: [
      'Define dp[i][j] = length of the LPS of s[i..j]. A single character has LPS 1. Iterate by increasing substring length so dp[i+1][j-1] is already computed when you need it.',
      'If s[i] == s[j]: dp[i][j] = dp[i+1][j-1] + 2 (the two equal ends extend the inner palindrome). Otherwise: dp[i][j] = max(dp[i+1][j], dp[i][j-1]) — drop one end or the other.',
      'Outer loop is length 2..n; inner loop is i from 0 to n-length, with j = i + length - 1. The same filling order works for all interval DP problems in this stage.',
    ],
  },
  {
    id: 'adp_02_stone_merge',
    title: 'Minimum Cost to Merge Stone Piles',
    difficulty: 'medium',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming'],
    description: `You have a row of stone piles. In one operation you may merge any two **adjacent** piles; the cost is the sum of their sizes. Repeat until one pile remains. Return the minimum total cost.

**Example 1:**
\`\`\`
Input: piles = [3,5,2,1]
Output: 22
\`\`\`

**Example 2:**
\`\`\`
Input: piles = [1,1,1]
Output: 5
\`\`\`

**Constraints:**
- 1 <= len(piles) <= 500; 1 <= piles[i] <= 10^4`,
    code: `package main

// MinMergeCost returns the minimum total cost to merge all piles into one.
func MinMergeCost(piles []int) int {
	// TODO: interval DP — try every split point k; total cost of range = rangeSum + sub-costs
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMinMergeCost(t *testing.T) {
	tests := []struct {
		piles []int
		want  int
	}{
		{[]int{3, 5, 2, 1}, 22},
		{[]int{1, 1, 1}, 5},
		{[]int{1}, 0},
		{[]int{1, 2}, 3},
		{[]int{2, 4, 1, 5, 3}, 35},
		{[]int{4, 3, 2, 1}, 19},
		{[]int{1, 2, 3, 4}, 19},
	}
	for _, tt := range tests {
		piles := append([]int(nil), tt.piles...)
		if got := MinMergeCost(piles); got != tt.want {
			t.Errorf("MinMergeCost(%v) = %d, want %d", tt.piles, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MinMergeCost returns the minimum total cost to merge all adjacent piles into one.
// Interval DP: dp[i][j] = min cost to merge piles[i..j] into one pile.
// Every merge of [i..j] costs exactly rangeSum(i,j) for the final step, so
// dp[i][j] = min over k of (dp[i][k] + dp[k+1][j]) + rangeSum(i,j).
func MinMergeCost(piles []int) int {
	n := len(piles)
	if n <= 1 {
		return 0
	}

	// Prefix sums for O(1) range queries
	pre := make([]int, n+1)
	for i, v := range piles {
		pre[i+1] = pre[i] + v
	}
	sum := func(i, j int) int { return pre[j+1] - pre[i] }

	dp := make([][]int, n)
	for i := range dp {
		dp[i] = make([]int, n)
	}

	for length := 2; length <= n; length++ {
		for i := 0; i <= n-length; i++ {
			j := i + length - 1
			dp[i][j] = 1 << 30
			for k := i; k < j; k++ {
				cost := dp[i][k] + dp[k+1][j] + sum(i, j)
				if cost < dp[i][j] {
					dp[i][j] = cost
				}
			}
		}
	}
	return dp[0][n-1]
}
`,
    hints: [
      'Let dp[i][j] = minimum cost to merge piles[i..j] into one pile. Try every split point k: left half [i..k] and right half [k+1..j] are each reduced first, then the two resulting piles merge.',
      'The final merge of range [i..j] always costs exactly sum(i,j). So dp[i][j] = min over k of (dp[i][k] + dp[k+1][j]) + sum(i,j). Fill by increasing length, same as Longest Palindromic Subsequence.',
      'Precompute a prefix-sum array for O(1) range queries: sum(i,j) = pre[j+1] - pre[i]. The base case is dp[i][i] = 0 (a single pile needs no merging).',
    ],
  },
  {
    id: 'lc_312_burst_balloons',
    title: 'Burst Balloons',
    difficulty: 'hard',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming'],
    description: `You have \`n\` balloons numbered 0 to n-1, each with a value \`nums[i]\`. Bursting balloon i earns \`nums[i-1] × nums[i] × nums[i+1]\` coins, where out-of-bounds neighbours are treated as 1. After bursting you may burst any remaining balloon. Maximise total coins.

**Example 1:**
\`\`\`
Input: nums = [3,1,5,8]
Output: 167
Explanation: burst 1 (3×1×5=15), burst 5 (3×5×8=120), burst 3 (1×3×8=24), burst 8 (1×8×1=8)
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,5]
Output: 10
\`\`\`

**Constraints:**
- 1 <= n <= 300; 0 <= nums[i] <= 100`,
    code: `package main

// MaxCoins returns the maximum coins collectible by bursting all balloons.
func MaxCoins(nums []int) int {
	// TODO: enumerate the LAST balloon burst in each range; pad with sentinel 1s
	return 0
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestMaxCoins(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{3, 1, 5, 8}, 167},
		{[]int{1, 5}, 10},
		{[]int{1}, 1},
		{[]int{2, 3}, 9},
		{[]int{3, 1, 5}, 35},
		{[]int{0, 2, 3}, 9},
		{[]int{7, 9, 8, 0, 7, 1, 3, 5, 5, 2, 3}, 1654},
	}
	for _, tt := range tests {
		nums := slices.Clone(tt.nums)
		if got := MaxCoins(nums); got != tt.want {
			t.Errorf("MaxCoins(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaxCoins returns the maximum coins collectible by bursting all balloons.
// Key insight: instead of thinking about which balloon to burst FIRST, think
// about which one to burst LAST in a range. When k is the last to pop between
// sentinels i and j, its neighbours are exactly padded[i] and padded[j].
//
// dp[i][j] = max coins from bursting all balloons strictly between i and j
//            (i and j are sentinels — never burst).
func MaxCoins(nums []int) int {
	n := len(nums)
	padded := make([]int, n+2)
	padded[0] = 1
	copy(padded[1:], nums)
	padded[n+1] = 1
	m := len(padded)

	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, m)
	}

	// Fill by increasing window length (j - i)
	for length := 2; length < m; length++ {
		for i := 0; i+length < m; i++ {
			j := i + length
			for k := i + 1; k < j; k++ {
				coins := padded[i]*padded[k]*padded[j] + dp[i][k] + dp[k][j]
				if coins > dp[i][j] {
					dp[i][j] = coins
				}
			}
		}
	}
	return dp[0][m-1]
}
`,
    hints: [
      'Thinking about which balloon to burst first leads to changing neighbours mid-DP, making the sub-problem definition break. Instead, ask: which balloon is the LAST to burst in the range (i,j)?',
      'Pad nums with 1 at both ends to get sentinels. dp[i][j] = max coins from bursting everything strictly between sentinels i and j. Try each k as the last: dp[i][j] = max over k of (dp[i][k] + padded[i]×padded[k]×padded[j] + dp[k][j]).',
      'When k is the last to burst in (i,j), dp[i][k] and dp[k][j] are already solved — only the sentinels i and j are still present, so the coin formula is exact. Fill by increasing length, same as Stone Merge.',
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // Track 4 · State-machine DP (stocks)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'lc_309_best_time_to_buy_and_sell_stock_with_cooldown',
    title: 'Best Time to Buy and Sell Stock with Cooldown',
    difficulty: 'medium',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming'],
    description: `Given daily stock prices, find the maximum profit from unlimited buy/sell transactions, with the rule that after selling you must wait one cooldown day before buying again.

**Example 1:**
\`\`\`
Input: prices = [1,2,3,0,2]
Output: 3
Explanation: buy day 0, sell day 2, cooldown day 3, buy day 4... profit = 2 + 1 = 3
\`\`\`

**Example 2:**
\`\`\`
Input: prices = [1]
Output: 0
\`\`\`

**Constraints:**
- 1 <= len(prices) <= 5000; 0 <= prices[i] <= 1000`,
    code: `package main

// MaxProfitCooldown returns the maximum profit with a one-day cooldown after each sale.
func MaxProfitCooldown(prices []int) int {
	// TODO: three states — hold, sold, rest — updated each day
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMaxProfitCooldown(t *testing.T) {
	tests := []struct {
		prices []int
		want   int
	}{
		{[]int{1, 2, 3, 0, 2}, 3},
		{[]int{1}, 0},
		{[]int{2, 1}, 0},
		{[]int{1, 2}, 1},
		{[]int{1, 3, 1, 3, 1, 3}, 4},
		{[]int{6, 1, 3, 2, 4, 7}, 6},
		{[]int{1, 4, 2, 7}, 6},
	}
	for _, tt := range tests {
		if got := MaxProfitCooldown(tt.prices); got != tt.want {
			t.Errorf("MaxProfitCooldown(%v) = %d, want %d", tt.prices, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaxProfitCooldown returns the maximum profit with a one-day cooldown after each sale.
//
// Three states per day:
//   hold — currently holding stock
//   sold — just sold (entering cooldown)
//   rest — not holding; free to buy
//
// Transitions (all evaluated with the previous day's values):
//   newHold = max(hold, rest - price)   // keep holding, or buy from rest state
//   newSold = hold + price              // sell what we hold
//   newRest = max(rest, sold)           // stay resting, or exit cooldown
func MaxProfitCooldown(prices []int) int {
	const minInf = -(1 << 30)
	hold, sold, rest := minInf, minInf, 0
	for _, p := range prices {
		hold, sold, rest = max(hold, rest-p), hold+p, max(rest, sold)
	}
	return max(0, max(sold, rest))
}
`,
    hints: [
      'Model three states per day: hold (you own stock), sold (you just sold — now in cooldown), rest (not holding, free to buy). Write transitions from each state: rest or hold→hold (buy from rest); hold→sold; sold→rest or rest→rest.',
      'Track all three with scalar variables updated each step: newHold = max(hold, rest-price); newSold = hold+price; newRest = max(rest, sold). Go evaluates the right-hand side before any assignment, so a single multi-assign works.',
      'Initialise hold = -∞ (never bought), sold = -∞ (never sold), rest = 0. The answer is max(0, sold, rest) after the last day.',
    ],
  },
  {
    id: 'lc_714_best_time_to_buy_and_sell_stock_with_transaction_fee',
    title: 'Best Time to Buy and Sell Stock with Transaction Fee',
    difficulty: 'medium',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming', 'Greedy'],
    description: `Given daily stock prices and a fixed transaction fee, find the maximum profit. You may buy and sell as many times as you like, but each transaction (buy+sell pair) incurs the fee exactly once at the time of selling.

**Example 1:**
\`\`\`
Input: prices = [1,3,2,8,4,9], fee = 2
Output: 8
\`\`\`

**Example 2:**
\`\`\`
Input: prices = [1,3,7,5,10,3], fee = 3
Output: 6
\`\`\`

**Constraints:**
- 1 <= len(prices) <= 5 × 10^4; 1 <= fee <= 50000; 0 <= prices[i] <= 50000`,
    code: `package main

// MaxProfitFee returns the maximum profit when each sell incurs the given fee.
func MaxProfitFee(prices []int, fee int) int {
	// TODO: two states — hold and rest — subtract fee when selling
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMaxProfitFee(t *testing.T) {
	tests := []struct {
		prices []int
		fee    int
		want   int
	}{
		{[]int{1, 3, 2, 8, 4, 9}, 2, 8},
		{[]int{1, 3, 7, 5, 10, 3}, 3, 6},
		{[]int{2, 1, 4}, 1, 2},
		{[]int{1, 2}, 1, 0},
		{[]int{1, 4}, 1, 2},
		{[]int{1}, 1, 0},
		{[]int{4, 5, 2, 4, 3, 3, 1, 3}, 1, 2},
	}
	for _, tt := range tests {
		if got := MaxProfitFee(tt.prices, tt.fee); got != tt.want {
			t.Errorf("MaxProfitFee(%v, %d) = %d, want %d", tt.prices, tt.fee, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaxProfitFee returns the maximum profit when each sell incurs the given fee.
//
// Two states: hold (own stock), rest (free to buy).
// No cooldown — after selling you can buy immediately — but the fee reduces profit.
//   newHold = max(hold, rest - price)
//   newRest = max(rest, hold + price - fee)
func MaxProfitFee(prices []int, fee int) int {
	const minInf = -(1 << 30)
	hold, rest := minInf, 0
	for _, p := range prices {
		hold, rest = max(hold, rest-p), max(rest, hold+p-fee)
	}
	return max(0, rest)
}
`,
    hints: [
      'Without a cooldown there are only two states: hold (own stock) and rest (not holding, free to buy any day). Compare with Stock with Cooldown — the sold state collapses into rest because you can buy again immediately.',
      'newHold = max(hold, rest-price); newRest = max(rest, hold+price-fee). Subtract the fee at sell time only.',
      'If the profit from selling (hold+price-fee) is negative, the max keeps rest unchanged, so you implicitly skip unprofitable trades.',
    ],
  },
  {
    id: 'lc_188_best_time_to_buy_and_sell_stock_iv',
    title: 'Best Time to Buy and Sell Stock IV',
    difficulty: 'hard',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming'],
    description: `Given daily stock prices and an integer \`k\`, find the maximum profit from at most \`k\` buy/sell transactions (each buy followed by a sell counts as one transaction).

**Example 1:**
\`\`\`
Input: k = 2, prices = [2,4,1]
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: k = 2, prices = [3,2,6,5,0,3]
Output: 7
\`\`\`

**Constraints:**
- 0 <= k <= 100; 1 <= len(prices) <= 1000; 0 <= prices[i] <= 1000`,
    code: `package main

// MaxProfitK returns the maximum profit from at most k transactions.
func MaxProfitK(k int, prices []int) int {
	// TODO: buy[j]/sell[j] arrays for each transaction count; handle k >= n/2
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMaxProfitK(t *testing.T) {
	tests := []struct {
		k      int
		prices []int
		want   int
	}{
		{2, []int{2, 4, 1}, 2},
		{2, []int{3, 2, 6, 5, 0, 3}, 7},
		{1, []int{1, 2, 3, 4, 5}, 4},
		{2, []int{1, 2, 3, 4, 5}, 4},
		{0, []int{1, 2, 3}, 0},
		{2, []int{3, 3, 5, 0, 0, 3, 1, 4}, 6},
		{3, []int{1, 3, 1, 2, 4, 2, 7}, 10},
	}
	for _, tt := range tests {
		if got := MaxProfitK(tt.k, tt.prices); got != tt.want {
			t.Errorf("MaxProfitK(%d, %v) = %d, want %d", tt.k, tt.prices, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaxProfitK returns the maximum profit from at most k transactions.
//
// When k >= n/2 (enough budget to trade every day), use the greedy unlimited-
// transaction approach. Otherwise use a k-dimension state machine:
//   buy[j]  = best profit when holding stock, having completed at most j-1 sells
//   sell[j] = best profit not holding, having completed at most j sells
func MaxProfitK(k int, prices []int) int {
	n := len(prices)
	if n == 0 || k == 0 {
		return 0
	}
	if k >= n/2 {
		// Unlimited transactions: collect every upward move
		profit := 0
		for i := 1; i < n; i++ {
			if prices[i] > prices[i-1] {
				profit += prices[i] - prices[i-1]
			}
		}
		return profit
	}

	const minInf = -(1 << 30)
	buy := make([]int, k+1)
	sell := make([]int, k+1)
	for i := range buy {
		buy[i] = minInf
	}

	for _, p := range prices {
		for j := k; j >= 1; j-- {
			sell[j] = max(sell[j], buy[j]+p)
			buy[j] = max(buy[j], sell[j-1]-p)
		}
	}
	return sell[k]
}
`,
    hints: [
      'When k >= n/2 there are more transactions allowed than price changes, so treat it as unlimited and sum all positive differences.',
      'For the bounded case, maintain buy[j] = best profit when holding after at most j-1 sells, and sell[j] = best profit not holding after at most j sells. Update sell[j] = max(sell[j], buy[j]+price), then buy[j] = max(buy[j], sell[j-1]-price) for j from k down to 1.',
      'Compare with Stock with Cooldown and Stock with Fee: this adds a third dimension k (transaction count). The inner loop over j replaces the fixed two-or-three-state machine with k independent machines sharing sell[j-1].',
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // Track 5 · Greedy
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'lc_055_jump_game',
    title: 'Jump Game',
    difficulty: 'medium',
    category: 'Greedy',
    tags: ['Greedy', 'Dynamic Programming'],
    description: `You are given an array \`nums\` where \`nums[i]\` is the maximum number of steps you can jump forward from index i. Starting at index 0, determine whether you can reach the last index.

**Example 1:**
\`\`\`
Input: nums = [2,3,1,1,4]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,1,0,4]
Output: false
Explanation: index 3 always has value 0, trapping you
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^4; 0 <= nums[i] <= 10^5`,
    code: `package main

// CanJump reports whether it is possible to reach the last index from index 0.
func CanJump(nums []int) bool {
	// TODO: track maxReach; if i > maxReach at any point, return false
	return false
}
`,
    testCode: `package main

import "testing"

func TestCanJump(t *testing.T) {
	tests := []struct {
		nums []int
		want bool
	}{
		{[]int{2, 3, 1, 1, 4}, true},
		{[]int{3, 2, 1, 0, 4}, false},
		{[]int{0}, true},
		{[]int{2, 0, 0}, true},
		{[]int{1, 0, 0, 0}, false},
		{[]int{1, 1, 1, 1, 0}, true},
		{[]int{0, 1}, false},
		{[]int{1, 2, 3}, true},
	}
	for _, tt := range tests {
		if got := CanJump(tt.nums); got != tt.want {
			t.Errorf("CanJump(%v) = %v, want %v", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CanJump reports whether it is possible to reach the last index from index 0.
// Greedy: track maxReach, the furthest index reachable so far.
// Reachability is monotone — if you can reach i, you can reach all j <= i —
// so only the frontier matters, not the full DP table.
func CanJump(nums []int) bool {
	maxReach := 0
	for i, jump := range nums {
		if i > maxReach {
			return false // can't get here
		}
		if i+jump > maxReach {
			maxReach = i + jump
		}
		if maxReach >= len(nums)-1 {
			return true
		}
	}
	return true
}
`,
    hints: [
      'The DP approach would be: dp[i] = true if index i is reachable. But dp is monotone — once you reach index i, all indices j ≤ i are also reachable — so you only need to track the furthest reachable index.',
      'Scan left to right keeping maxReach = max(maxReach, i + nums[i]). If you encounter i > maxReach, the index is unreachable — return false.',
      'No explicit DP array needed. If maxReach ≥ last index at any point, return true immediately.',
    ],
  },
  {
    id: 'lc_045_jump_game_ii',
    title: 'Jump Game II',
    difficulty: 'medium',
    category: 'Greedy',
    tags: ['Greedy', 'Dynamic Programming'],
    description: `Same jump game: \`nums[i]\` is the maximum jump from index i. You can always reach the last index. Find the **minimum** number of jumps.

**Example 1:**
\`\`\`
Input: nums = [2,3,1,1,4]
Output: 2
Explanation: jump 1 step to index 1, then 3 steps to index 4
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2,3,0,1,4]
Output: 2
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^4; 0 <= nums[i] <= 1000; can always reach the last index`,
    code: `package main

// Jump returns the minimum number of jumps to reach the last index.
func Jump(nums []int) int {
	// TODO: greedy levels — extend reach as far as possible within each level
	return 0
}
`,
    testCode: `package main

import "testing"

func TestJump(t *testing.T) {
	tests := []struct {
		nums []int
		want int
	}{
		{[]int{2, 3, 1, 1, 4}, 2},
		{[]int{2, 3, 0, 1, 4}, 2},
		{[]int{1}, 0},
		{[]int{1, 1}, 1},
		{[]int{3, 0, 0, 0}, 1},
		{[]int{1, 2, 3}, 2},
		{[]int{1, 2, 1, 1, 1}, 3},
	}
	for _, tt := range tests {
		if got := Jump(tt.nums); got != tt.want {
			t.Errorf("Jump(%v) = %d, want %d", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Jump returns the minimum number of jumps to reach the last index.
// Greedy levels: treat each jump as a BFS level.
// curEnd is the furthest index reachable with the current number of jumps.
// farthest tracks how far a jump from within this level can reach.
func Jump(nums []int) int {
	n := len(nums)
	if n <= 1 {
		return 0
	}
	jumps, curEnd, farthest := 0, 0, 0
	for i := 0; i < n-1; i++ {
		if i+nums[i] > farthest {
			farthest = i + nums[i]
		}
		if i == curEnd { // we have exhausted the current level
			jumps++
			curEnd = farthest
			if curEnd >= n-1 {
				break
			}
		}
	}
	return jumps
}
`,
    hints: [
      'Think of it like BFS levels: all indices reachable in j jumps form one level. Within each level, find the farthest index any element can reach — that becomes the next level.',
      'Track curEnd (end of the current level) and farthest (furthest reachable from within this level). When i hits curEnd, increment jumps and start the next level.',
      'Compare with Jump Game (CanJump): same maxReach idea, but instead of returning early you count how many times the level boundary (curEnd) is crossed.',
    ],
  },
  {
    id: 'lc_134_gas_station',
    title: 'Gas Station',
    difficulty: 'medium',
    category: 'Greedy',
    tags: ['Greedy'],
    description: `There are \`n\` gas stations in a circle. Station i has \`gas[i]\` litres of fuel; travelling from station i to station i+1 costs \`cost[i]\` litres. Starting at an empty tank, find the index of a station from which you can complete the full circuit, or return -1 if no such station exists. The answer is unique if it exists.

**Example 1:**
\`\`\`
Input: gas = [1,2,3,4,5], cost = [3,4,5,1,2]
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input: gas = [2,3,4], cost = [3,4,3]
Output: -1
\`\`\`

**Constraints:**
- 1 <= n <= 10^5; 0 <= gas[i], cost[i] <= 10^4`,
    code: `package main

// CanCompleteCircuit returns the starting station index, or -1 if impossible.
func CanCompleteCircuit(gas, cost []int) int {
	// TODO: if total net is negative return -1; otherwise find the reset point
	return -1
}
`,
    testCode: `package main

import "testing"

func TestCanCompleteCircuit(t *testing.T) {
	tests := []struct {
		gas  []int
		cost []int
		want int
	}{
		{[]int{1, 2, 3, 4, 5}, []int{3, 4, 5, 1, 2}, 3},
		{[]int{2, 3, 4}, []int{3, 4, 3}, -1},
		{[]int{5}, []int{4}, 0},
		{[]int{1, 2, 3, 4, 5}, []int{1, 2, 3, 4, 5}, 0},
		{[]int{3, 1, 1}, []int{1, 2, 2}, 0},
		{[]int{1, 0, 0, 0}, []int{0, 0, 0, 1}, 0},
	}
	for _, tt := range tests {
		if got := CanCompleteCircuit(tt.gas, tt.cost); got != tt.want {
			t.Errorf("CanCompleteCircuit(%v, %v) = %d, want %d", tt.gas, tt.cost, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CanCompleteCircuit returns the starting station index, or -1 if impossible.
// If total gas < total cost, it's impossible. Otherwise exactly one valid start exists.
// Greedy: scan and keep a running tank. When tank goes negative, the current
// segment can't have a valid start, so reset the start to the next station.
func CanCompleteCircuit(gas, cost []int) int {
	total, tank, start := 0, 0, 0
	for i := range gas {
		diff := gas[i] - cost[i]
		total += diff
		tank += diff
		if tank < 0 {
			start = i + 1 // every station up to i has been ruled out
			tank = 0
		}
	}
	if total < 0 {
		return -1
	}
	return start
}
`,
    hints: [
      'If total gas < total cost the circuit is impossible — return -1 immediately. This is the same feasibility check from Jump Game (can you reach the end at all?).',
      'Scan left to right keeping a running net fuel (tank). Whenever tank goes negative, every station from the last start up to and including the current station is an invalid starting point, so reset start to i+1 and tank to 0.',
      'One pass is enough: when total gas ≥ total cost, the leftover ensures the remaining segment (from the last reset) can close the circle. No second pass needed.',
    ],
  },
  {
    id: 'lc_763_partition_labels',
    title: 'Partition Labels',
    difficulty: 'medium',
    category: 'Greedy',
    tags: ['Greedy', 'Hash Map', 'String'],
    description: `Partition string \`s\` into as many parts as possible so that each letter appears in at most one part. Return a list of the part lengths in order. The concatenation of all parts must equal \`s\`.

**Example 1:**
\`\`\`
Input: s = "ababcbacadefegdehijhklij"
Output: [9,7,8]
\`\`\`

**Example 2:**
\`\`\`
Input: s = "eccbbbbdec"
Output: [10]
\`\`\`

**Constraints:**
- 1 <= len(s) <= 500; s consists of lowercase English letters`,
    code: `package main

// PartitionLabels returns the lengths of as many label-unique parts as possible.
func PartitionLabels(s string) []int {
	// TODO: record last occurrence of each letter; extend current partition to cover it
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestPartitionLabels(t *testing.T) {
	tests := []struct {
		s    string
		want []int
	}{
		{"ababcbacadefegdehijhklij", []int{9, 7, 8}},
		{"eccbbbbdec", []int{10}},
		{"a", []int{1}},
		{"ab", []int{1, 1}},
		{"aab", []int{2, 1}},
		{"abcabc", []int{6}},
		{"abcd", []int{1, 1, 1, 1}},
	}
	for _, tt := range tests {
		got := PartitionLabels(tt.s)
		if !slices.Equal(got, tt.want) {
			t.Errorf("PartitionLabels(%q) = %v, want %v", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// PartitionLabels returns the lengths of as many label-unique parts as possible.
// Greedy: extend the current partition to include the last occurrence of every
// character seen so far. Cut whenever the current index reaches the partition end.
func PartitionLabels(s string) []int {
	var last [26]int
	for i, c := range s {
		last[c-'a'] = i
	}

	result := []int{}
	start, end := 0, 0
	for i, c := range s {
		if last[c-'a'] > end {
			end = last[c-'a']
		}
		if i == end {
			result = append(result, end-start+1)
			start = end + 1
		}
	}
	return result
}
`,
    hints: [
      'First pass: record the last index where each character appears. This takes O(n) time and O(1) space.',
      'Second pass: maintain start and end of the current partition. For each character c, extend end to max(end, last[c]). When i == end, the current partition is complete — record its length and start a new one.',
      'Compare with Gas Station: in both problems, once you decide to cut (reset start), you can prove the earlier choices couldn\'t extend to include the next segment.',
    ],
  },
  {
    id: 'lc_135_candy',
    title: 'Candy',
    difficulty: 'hard',
    category: 'Greedy',
    tags: ['Greedy'],
    description: `There are \`n\` children standing in a row with ratings. You must give each child at least 1 candy. A child must receive **more** candy than each adjacent child with a **lower** rating. Return the minimum total number of candies.

**Example 1:**
\`\`\`
Input: ratings = [1,0,2]
Output: 5
Explanation: give [2,1,2] candies
\`\`\`

**Example 2:**
\`\`\`
Input: ratings = [1,2,2]
Output: 4
Explanation: give [1,2,1] candies
\`\`\`

**Constraints:**
- 1 <= n <= 2 × 10^4; 0 <= ratings[i] <= 2 × 10^4`,
    code: `package main

// Candy returns the minimum number of candies satisfying the rating constraints.
func Candy(ratings []int) int {
	// TODO: left pass satisfies left neighbours; right pass satisfies right neighbours
	return 0
}
`,
    testCode: `package main

import "testing"

func TestCandy(t *testing.T) {
	tests := []struct {
		ratings []int
		want    int
	}{
		{[]int{1, 0, 2}, 5},
		{[]int{1, 2, 2}, 4},
		{[]int{1}, 1},
		{[]int{1, 2, 3, 4, 5}, 15},
		{[]int{5, 4, 3, 2, 1}, 15},
		{[]int{1, 3, 2, 2, 1}, 7},
		{[]int{1, 2, 87, 87, 87, 2, 1}, 13},
	}
	for _, tt := range tests {
		if got := Candy(tt.ratings); got != tt.want {
			t.Errorf("Candy(%v) = %d, want %d", tt.ratings, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Candy returns the minimum number of candies satisfying the rating constraints.
//
// Two independent greedy passes:
//   Left to right: satisfy the "left neighbour with lower rating gets fewer" rule.
//   Right to left: satisfy the "right neighbour with lower rating gets fewer" rule.
// Taking the max at each position satisfies both constraints simultaneously.
func Candy(ratings []int) int {
	n := len(ratings)
	candy := make([]int, n)
	for i := range candy {
		candy[i] = 1 // everyone gets at least 1
	}

	// Left pass: if ratings[i] > ratings[i-1], give one more than the left neighbour
	for i := 1; i < n; i++ {
		if ratings[i] > ratings[i-1] {
			candy[i] = candy[i-1] + 1
		}
	}

	// Right pass: if ratings[i] > ratings[i+1], ensure more than the right neighbour
	for i := n - 2; i >= 0; i-- {
		if ratings[i] > ratings[i+1] && candy[i] <= candy[i+1] {
			candy[i] = candy[i+1] + 1
		}
	}

	total := 0
	for _, c := range candy {
		total += c
	}
	return total
}
`,
    hints: [
      'Left pass (left to right): initialise every child to 1 candy. If ratings[i] > ratings[i-1], set candy[i] = candy[i-1]+1. This satisfies every left-neighbour constraint.',
      'Right pass (right to left): if ratings[i] > ratings[i+1], set candy[i] = max(candy[i], candy[i+1]+1). This satisfies every right-neighbour constraint without breaking the left-pass results.',
      'The two passes each solve one half of the constraint independently. Taking the max at each position satisfies both. Compare with Jump Game II: greedy level extensions here correspond to the ascending/descending runs in the ratings.',
    ],
  },
]

export const ADVANCED_DP_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  order: 11101 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
