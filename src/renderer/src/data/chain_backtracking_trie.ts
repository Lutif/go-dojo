import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 9 concept chain: Backtracking & Trie.
//
// Two tracks that merge at Word Search II:
//   Backtracking: binary strings → subsets → permutations → combinations →
//     combination sum → subsets/permutations II → parentheses → letter combos →
//     palindrome partitioning → word search → queen safety → N-Queens
//   Trie: basic insert+search → startsWith (lc_208) → wildcard search →
//     replace words → word search II (requires both tracks)

export const BACKTRACKING_TRIE_CHAIN: ConceptChain = {
  stageId: 'backtracking-trie',
  steps: [
    {
      id: 'bt_01_gen_binary_strings',
      concept:
        'At each position choose 0 or 1, recurse to the next position, then undo the choice — the universal backtracking template.',
      requires: [],
    },
    {
      id: 'bt_04_count_subset_sums',
      concept:
        'The same two branches, now over an array: for each number either take it or skip it, and count the leaves that hit the target.',
      requires: ['bt_01_gen_binary_strings'],
    },
    {
      id: 'bt_05_alphabet_strings',
      concept:
        'More than two choices per position: loop over every option, place it, recurse, and let the next loop iteration overwrite it.',
      requires: ['bt_01_gen_binary_strings'],
    },
    {
      id: 'lc_78_subsets',
      concept:
        'Collect the subsets instead of counting them: keep the current path in a slice, append a copy at each leaf, and pop after the include branch.',
      requires: ['bt_04_count_subset_sums'],
    },
    {
      id: 'lc_46_permutations',
      concept:
        'The choice loop from Alphabet Strings, but each element may be used once: mark it in a boolean array, recurse, then unmark it.',
      requires: ['bt_05_alphabet_strings'],
    },
    {
      id: 'lc_77_combinations',
      concept:
        'Pass a start index so each element is chosen at most once and in increasing order, eliminating duplicate orderings from the start.',
      requires: ['lc_78_subsets'],
    },
    {
      id: 'lc_39_combination_sum',
      concept:
        'Allow reuse of a candidate by not advancing the start index, and prune the branch as soon as the running sum exceeds the target.',
      requires: ['lc_77_combinations'],
    },
    {
      id: 'lc_90_subsets_ii',
      concept:
        'Sort first, then at each recursion level skip a candidate equal to the previous sibling to avoid duplicate subsets.',
      requires: ['lc_78_subsets', 'lc_46_permutations'],
    },
    {
      id: 'lc_47_permutations_ii',
      concept:
        'Apply the same sibling-skip to permutations: skip nums[i] when it equals nums[i-1] and nums[i-1] is not currently in the path.',
      requires: ['lc_46_permutations', 'lc_90_subsets_ii'],
    },
    {
      id: 'lc_22_generate_parentheses',
      concept:
        'Prune invalid branches with a validity constraint: add an open bracket only when fewer than n are open, close only when fewer are closed than open.',
      requires: ['bt_04_count_subset_sums'],
    },
    {
      id: 'lc_17_letter_combinations_of_phone_number',
      concept:
        'At each position iterate over the letters assigned to the digit by a lookup table rather than a fixed pair of choices.',
      requires: ['bt_05_alphabet_strings'],
    },
    {
      id: 'lc_131_palindrome_partitioning',
      concept:
        'Try every prefix at the current position; if it is a palindrome, recurse on the remaining suffix — the same start-index advance as Combinations.',
      requires: ['lc_77_combinations'],
    },
    {
      id: 'lc_79_word_search',
      concept:
        'Mark a grid cell visited by overwriting it before recursing in four directions, then restore the original value on return.',
      requires: ['lc_46_permutations'],
    },
    {
      id: 'bt_02_queen_placement',
      concept:
        'A queen at (row, col) conflicts with another at (r, c) when they share a column or a diagonal — test both conditions in a single loop.',
      requires: [],
    },
    {
      id: 'lc_51_n_queens',
      concept:
        'Place one queen per row and prune the moment the safety check fails, combining the safety predicate from Queen Placement with the undo pattern from Word Search.',
      requires: ['bt_02_queen_placement', 'lc_79_word_search'],
    },
    {
      id: 'bt_03_trie_insert_search',
      concept:
        'Store each string letter-by-letter in a tree where each node holds its children in a [26]-slot array; a boolean marks the end of a word.',
      requires: [],
    },
    {
      id: 'lc_208_implement_trie',
      concept:
        'Add startsWith: traverse while characters match and return true if you reach the end of the prefix without falling off the trie.',
      requires: ['bt_03_trie_insert_search'],
    },
    {
      id: 'lc_211_design_add_search_words_data_structure',
      concept:
        "Handle the '.' wildcard by branching into every child node with DFS at the level where the dot appears.",
      requires: ['lc_208_implement_trie'],
    },
    {
      id: 'lc_648_replace_words',
      concept:
        'Walk the trie for each word in the sentence; the first node marked as a word-end gives the shortest matching root.',
      requires: ['lc_208_implement_trie'],
    },
    {
      id: 'lc_212_word_search_ii',
      concept:
        'Build a trie of all query words, then do one grid DFS that prunes paths not in the trie — trie traversal from Add and Search Words combined with the visited-marking from Word Search.',
      requires: ['lc_79_word_search', 'lc_211_design_add_search_words_data_structure'],
    },
  ],
}

type Draft = Omit<Problem, 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ─── 1. BACKTRACKING FOUNDATION ──────────────────────────────────────────

  {
    id: 'bt_01_gen_binary_strings',
    title: 'Generate All Binary Strings',
    difficulty: 'easy',
    category: 'Recursion',
    tags: ['Recursion', 'Backtracking'],
    description: `Return all binary strings of length \`n\` in any order. A binary string contains only the characters \`'0'\` and \`'1'\`.

This problem exists to teach the backtracking template: at each position, make a choice, recurse deeper, then undo the choice before trying the next option.

**Example 1:**
\`\`\`
Input:  n = 2
Output: ["00","01","10","11"]  (any order)
\`\`\`

**Example 2:**
\`\`\`
Input:  n = 1
Output: ["0","1"]
\`\`\`

**Constraints:**
- 0 <= n <= 20`,
    code: `package main

// GenBinaryStrings returns all binary strings of length n (any order).
func GenBinaryStrings(n int) []string {
	// TODO: allocate a []byte of length n; at each position try '0' then '1',
	// recurse to the next position, then set the byte to the other choice.
	// When you reach position n, append string(buf) to the result.
	return nil
}
`,
    testCode: `package main

import (
	"fmt"
	"slices"
	"strings"
	"testing"
)

func canonStr(ss []string) string {
	cp := slices.Clone(ss)
	slices.Sort(cp)
	return fmt.Sprintf("%d|%s", len(cp), strings.Join(cp, ","))
}

func TestGenBinaryStrings(t *testing.T) {
	tests := []struct {
		n    int
		want []string
	}{
		{0, []string{""}},
		{1, []string{"0", "1"}},
		{2, []string{"00", "01", "10", "11"}},
		{3, []string{"000", "001", "010", "011", "100", "101", "110", "111"}},
	}
	for _, tt := range tests {
		got := GenBinaryStrings(tt.n)
		if canonStr(got) != canonStr(tt.want) {
			t.Errorf("GenBinaryStrings(%d) = %v, want %v", tt.n, got, tt.want)
		}
	}
}
`,
    solution: `package main

// GenBinaryStrings returns all binary strings of length n.
//
// Template: buf[pos] = choice; recurse(pos+1); (try next choice automatically
// since we overwrite buf[pos] in the next iteration).
func GenBinaryStrings(n int) []string {
	result := []string{}
	buf := make([]byte, n)
	var bt func(pos int)
	bt = func(pos int) {
		if pos == n {
			result = append(result, string(buf))
			return
		}
		buf[pos] = '0'
		bt(pos + 1)
		buf[pos] = '1'
		bt(pos + 1)
	}
	bt(0)
	return result
}
`,
    hints: [
      'Allocate a []byte of length n once. At each call to bt(pos), write \'0\' at buf[pos] and recurse, then write \'1\' and recurse again. No explicit undo is needed because the next assignment overwrites.',
      'The base case is pos == n: at that point buf holds a complete binary string. Append string(buf) to the result.',
      'For n=0 the base case fires immediately: string(make([]byte, 0)) is "", so the result is [""], which is correct — there is exactly one binary string of length 0.',
    ],
  },

  // ─── 1b. TAKE / SKIP OVER AN ARRAY ────────────────────────────────────────

  {
    id: 'bt_04_count_subset_sums',
    title: 'Count Subsets With Target Sum',
    difficulty: 'easy',
    category: 'Recursion',
    tags: ['Recursion', 'Backtracking'],
    description: `Given a slice of integers \`nums\` and an integer \`target\`, return how many subsets of \`nums\` add up to exactly \`target\`. Elements at different indices count as different even if their values are equal. The empty subset has sum 0.

This is the binary-strings recursion again, with the two choices renamed: at index \`i\` you either **take** \`nums[i]\` or **skip** it. Nothing has to be collected, so you can focus on the shape of the recursion.

**Example 1:**
\`\`\`
Input:  nums = [1,2,3], target = 3
Output: 2
Explanation: [1,2] and [3].
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [1,1,1], target = 2
Output: 3
\`\`\`

**Constraints:**
- 0 <= len(nums) <= 20
- -100 <= nums[i] <= 100`,
    code: `package main

// CountSubsetSums returns the number of subsets of nums whose sum is target.
func CountSubsetSums(nums []int, target int) int {
	// TODO: write a recursive helper (i, sum). At i == len(nums) return 1 if
	// sum == target, else 0. Otherwise add the result of skipping nums[i]
	// to the result of taking it.
	return -1
}
`,
    testCode: `package main

import "testing"

func TestCountSubsetSums(t *testing.T) {
	tests := []struct {
		nums   []int
		target int
		want   int
	}{
		{[]int{1, 2, 3}, 3, 2},
		{[]int{1, 1, 1}, 2, 3},
		{[]int{}, 0, 1},
		{[]int{}, 5, 0},
		{[]int{5}, 5, 1},
		{[]int{2, 4, 6}, 5, 0},
		{[]int{0, 0}, 0, 4},
		{[]int{1, -1, 2}, 0, 2},
		{[]int{1, 2, 3, 4, 5}, 10, 3},
	}
	for _, tt := range tests {
		if got := CountSubsetSums(tt.nums, tt.target); got != tt.want {
			t.Errorf("CountSubsetSums(%v, %d) = %d, want %d", tt.nums, tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CountSubsetSums returns the number of subsets of nums whose sum is target.
// Each index has two branches: skip the element or take it.
func CountSubsetSums(nums []int, target int) int {
	var count func(i, sum int) int
	count = func(i, sum int) int {
		if i == len(nums) {
			if sum == target {
				return 1
			}
			return 0
		}
		return count(i+1, sum) + count(i+1, sum+nums[i])
	}
	return count(0, 0)
}
`,
    hints: [
      'Compare with binary strings: writing 0 at position i is "skip nums[i]", writing 1 is "take nums[i]". Every binary string of length n is one subset.',
      'Carry the running sum as a parameter. Because it is passed by value, there is nothing to undo when a branch returns.',
      'The base case is i == len(nums): every element has been decided, so return 1 if the sum equals target and 0 otherwise. The answer for a node is the sum of its two branches.',
    ],
  },

  // ─── 1c. A LOOP OF CHOICES ────────────────────────────────────────────────

  {
    id: 'bt_05_alphabet_strings',
    title: 'Strings Over an Alphabet',
    difficulty: 'easy',
    category: 'Recursion',
    tags: ['Recursion', 'Backtracking'],
    description: `Given a string \`alphabet\` of distinct characters and an integer \`n\`, return every string of length \`n\` that uses only characters from \`alphabet\` (a character may repeat). Any order is accepted.

Binary strings had exactly two choices per position, written as two lines. Here the number of choices is \`len(alphabet)\`, so the two lines become a **loop**: for each option, place it, recurse to the next position, and let the next iteration overwrite it.

**Example 1:**
\`\`\`
Input:  alphabet = "ab", n = 2
Output: ["aa","ab","ba","bb"]  (any order)
\`\`\`

**Example 2:**
\`\`\`
Input:  alphabet = "xyz", n = 1
Output: ["x","y","z"]
\`\`\`

**Constraints:**
- 1 <= len(alphabet) <= 5
- 0 <= n <= 6`,
    code: `package main

// AlphabetStrings returns every string of length n over the given alphabet.
func AlphabetStrings(alphabet string, n int) []string {
	// TODO: keep a []byte of length n. At position pos, loop over every
	// character of alphabet: write it at buf[pos] and recurse to pos+1.
	// At pos == n append string(buf) to the result.
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestAlphabetStrings(t *testing.T) {
	tests := []struct {
		alphabet string
		n        int
		want     []string
	}{
		{"ab", 2, []string{"aa", "ab", "ba", "bb"}},
		{"xyz", 1, []string{"x", "y", "z"}},
		{"a", 3, []string{"aaa"}},
		{"abc", 0, []string{""}},
		{"abc", 2, []string{"aa", "ab", "ac", "ba", "bb", "bc", "ca", "cb", "cc"}},
	}
	for _, tt := range tests {
		got := slices.Clone(AlphabetStrings(tt.alphabet, tt.n))
		slices.Sort(got)
		if !slices.Equal(got, tt.want) {
			t.Errorf("AlphabetStrings(%q, %d) = %v, want %v", tt.alphabet, tt.n, got, tt.want)
		}
	}
	if got := len(AlphabetStrings("abcd", 4)); got != 256 {
		t.Errorf("AlphabetStrings(abcd, 4) returned %d strings, want 256", got)
	}
}
`,
    solution: `package main

// AlphabetStrings returns every string of length n over the given alphabet.
// One loop iteration per choice replaces the two hard-coded branches of the
// binary-strings version.
func AlphabetStrings(alphabet string, n int) []string {
	result := []string{}
	buf := make([]byte, n)
	var bt func(pos int)
	bt = func(pos int) {
		if pos == n {
			result = append(result, string(buf))
			return
		}
		for i := 0; i < len(alphabet); i++ {
			buf[pos] = alphabet[i]
			bt(pos + 1)
		}
	}
	bt(0)
	return result
}
`,
    hints: [
      'Start from your binary-strings solution and replace the two assignments with a for loop over the characters of alphabet.',
      'The base case does not change: when pos == n the buffer holds one finished string, so append string(buf).',
      'There are len(alphabet) to the power n results. For n = 0 that is exactly one string, the empty one.',
    ],
  },

  // ─── 2. SUBSETS ───────────────────────────────────────────────────────────

  {
    id: 'lc_78_subsets',
    title: 'Subsets',
    difficulty: 'medium',
    category: 'Recursion',
    tags: ['Array', 'Backtracking'],
    description: `Given a slice \`nums\` of distinct integers, return all possible subsets (the power set). The result may be in any order.

**Example 1:**
\`\`\`
Input:  nums = [1,2,3]
Output: [[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]]
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [0]
Output: [[],[0]]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10
- All elements are distinct`,
    code: `package main

// Subsets returns all subsets of nums (the power set).
func Subsets(nums []int) [][]int {
	// TODO: use the backtracking template from Generate All Binary Strings.
	// At each index, include nums[index] and recurse, then exclude it and recurse.
	// Collect the current path at every recursive call (not just the base case).
	return nil
}
`,
    testCode: `package main

import (
	"fmt"
	"slices"
	"strings"
	"testing"
)

func canonSets(sets [][]int) string {
	rows := make([]string, len(sets))
	for i, s := range sets {
		cp := slices.Clone(s)
		slices.Sort(cp)
		rows[i] = fmt.Sprintf("%v", cp)
	}
	slices.Sort(rows)
	return strings.Join(rows, "|")
}

func TestSubsets(t *testing.T) {
	tests := []struct {
		nums []int
		want [][]int
	}{
		{[]int{1}, [][]int{{}, {1}}},
		{[]int{1, 2}, [][]int{{}, {1}, {2}, {1, 2}}},
		{
			[]int{1, 2, 3},
			[][]int{{}, {1}, {2}, {3}, {1, 2}, {1, 3}, {2, 3}, {1, 2, 3}},
		},
		{[]int{5, 1, 3}, [][]int{{}, {5}, {1}, {3}, {5, 1}, {5, 3}, {1, 3}, {5, 1, 3}}},
	}
	for _, tt := range tests {
		in := slices.Clone(tt.nums)
		got := Subsets(in)
		if canonSets(got) != canonSets(tt.want) {
			t.Errorf("Subsets(%v): got %v, want %v", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Subsets returns all subsets of nums.
//
// At each call we snapshot the current path as a subset, then grow the path
// by appending nums[i] for every i >= start and recursing. Shrinking (the undo)
// is done by truncating the slice after the recursive call returns.
func Subsets(nums []int) [][]int {
	result := [][]int{}
	var bt func(start int, cur []int)
	bt = func(start int, cur []int) {
		tmp := make([]int, len(cur))
		copy(tmp, cur)
		result = append(result, tmp)
		for i := start; i < len(nums); i++ {
			cur = append(cur, nums[i])
			bt(i+1, cur)
			cur = cur[:len(cur)-1] // undo
		}
	}
	bt(0, []int{})
	return result
}
`,
    hints: [
      'Unlike Generate All Binary Strings, collect the current path at EVERY call, not just the base case — an empty slice is a valid subset.',
      'Loop from start to len(nums): append nums[i], recurse with start=i+1, then trim the slice back by one (cur = cur[:len(cur)-1]).',
      'Because start only increases, each element appears at most once in every subset, and no two subsets are the same permutation of the same elements.',
    ],
  },

  // ─── 3. PERMUTATIONS ──────────────────────────────────────────────────────

  {
    id: 'lc_46_permutations',
    title: 'Permutations',
    difficulty: 'medium',
    category: 'Recursion',
    tags: ['Array', 'Backtracking'],
    description: `Given a slice \`nums\` of distinct integers, return all possible permutations in any order.

**Example 1:**
\`\`\`
Input:  nums = [1,2,3]
Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [0,1]
Output: [[0,1],[1,0]]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 8
- All elements are distinct`,
    code: `package main

// Permute returns all permutations of nums.
func Permute(nums []int) [][]int {
	// TODO: keep a boolean used[] array the same length as nums.
	// At each step, try every index i that is not yet used: set used[i]=true,
	// append nums[i], recurse, then undo both before trying the next i.
	return nil
}
`,
    testCode: `package main

import (
	"fmt"
	"slices"
	"strings"
	"testing"
)

func canonPerms(sets [][]int) string {
	rows := make([]string, len(sets))
	for i, s := range sets {
		rows[i] = fmt.Sprintf("%v", s)
	}
	slices.Sort(rows)
	return strings.Join(rows, "|")
}

func TestPermute(t *testing.T) {
	tests := []struct {
		nums []int
		want [][]int
	}{
		{[]int{1}, [][]int{{1}}},
		{[]int{0, 1}, [][]int{{0, 1}, {1, 0}}},
		{[]int{1, 2, 3}, [][]int{{1, 2, 3}, {1, 3, 2}, {2, 1, 3}, {2, 3, 1}, {3, 1, 2}, {3, 2, 1}}},
		{[]int{1, 2}, [][]int{{1, 2}, {2, 1}}},
		{[]int{-1, 0, 1}, [][]int{{-1, 0, 1}, {-1, 1, 0}, {0, -1, 1}, {0, 1, -1}, {1, -1, 0}, {1, 0, -1}}},
	}
	for _, tt := range tests {
		in := slices.Clone(tt.nums)
		got := Permute(in)
		if canonPerms(got) != canonPerms(tt.want) {
			t.Errorf("Permute(%v): got %d perms, want %d", tt.nums, len(got), len(tt.want))
		}
	}
}
`,
    solution: `package main

// Permute returns all permutations of nums.
//
// used[i] prevents the same element from appearing twice in one path.
// After recursing we restore used[i] = false and trim the path — the undo step.
func Permute(nums []int) [][]int {
	result := [][]int{}
	used := make([]bool, len(nums))
	var bt func(cur []int)
	bt = func(cur []int) {
		if len(cur) == len(nums) {
			tmp := make([]int, len(cur))
			copy(tmp, cur)
			result = append(result, tmp)
			return
		}
		for i := 0; i < len(nums); i++ {
			if used[i] {
				continue
			}
			used[i] = true
			cur = append(cur, nums[i])
			bt(cur)
			cur = cur[:len(cur)-1]
			used[i] = false
		}
	}
	bt([]int{})
	return result
}
`,
    hints: [
      'Unlike Subsets, every element appears exactly once in each permutation. A used[] boolean array (same length as nums) prevents reuse in the current path.',
      'Loop over all indices i; skip used ones. Set used[i]=true, append nums[i], recurse, then undo: trim the slice and set used[i]=false.',
      'The base case is len(cur) == len(nums). Copy cur before appending it to the result — the slice is reused across calls.',
    ],
  },

  // ─── 4. COMBINATIONS ──────────────────────────────────────────────────────

  {
    id: 'lc_77_combinations',
    title: 'Combinations',
    difficulty: 'medium',
    category: 'Recursion',
    tags: ['Backtracking', 'Combinatorics'],
    description: `Return all combinations of \`k\` numbers chosen from the range 1 to \`n\`. Each combination must be in ascending order and the result may be in any order.

**Example 1:**
\`\`\`
Input:  n = 4, k = 2
Output: [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]
\`\`\`

**Example 2:**
\`\`\`
Input:  n = 1, k = 1
Output: [[1]]
\`\`\`

**Constraints:**
- 1 <= k <= n <= 20`,
    code: `package main

// Combine returns all k-element combinations from [1..n].
func Combine(n, k int) [][]int {
	// TODO: start index begins at 1 and increases each level so elements stay
	// in ascending order and every combination is unique.
	// Collect when len(cur) == k.
	return nil
}
`,
    testCode: `package main

import (
	"fmt"
	"slices"
	"strings"
	"testing"
)

func canonCombos(sets [][]int) string {
	rows := make([]string, len(sets))
	for i, s := range sets {
		rows[i] = fmt.Sprintf("%v", s)
	}
	slices.Sort(rows)
	return strings.Join(rows, "|")
}

func TestCombine(t *testing.T) {
	tests := []struct {
		n, k int
		want [][]int
	}{
		{4, 2, [][]int{{1, 2}, {1, 3}, {1, 4}, {2, 3}, {2, 4}, {3, 4}}},
		{1, 1, [][]int{{1}}},
		{3, 3, [][]int{{1, 2, 3}}},
		{3, 1, [][]int{{1}, {2}, {3}}},
		{4, 3, [][]int{{1, 2, 3}, {1, 2, 4}, {1, 3, 4}, {2, 3, 4}}},
		{5, 2, [][]int{{1, 2}, {1, 3}, {1, 4}, {1, 5}, {2, 3}, {2, 4}, {2, 5}, {3, 4}, {3, 5}, {4, 5}}},
	}
	for _, tt := range tests {
		got := Combine(tt.n, tt.k)
		if canonCombos(got) != canonCombos(tt.want) {
			t.Errorf("Combine(%d,%d): got %d combos, want %d", tt.n, tt.k, len(got), len(tt.want))
		}
	}
}
`,
    solution: `package main

// Combine returns all k-element combinations from [1..n].
//
// Passing start ensures each element is used at most once and results are
// always in ascending order — the key difference from Permutations.
func Combine(n, k int) [][]int {
	result := [][]int{}
	var bt func(start int, cur []int)
	bt = func(start int, cur []int) {
		if len(cur) == k {
			tmp := make([]int, k)
			copy(tmp, cur)
			result = append(result, tmp)
			return
		}
		for i := start; i <= n; i++ {
			cur = append(cur, i)
			bt(i+1, cur)
			cur = cur[:len(cur)-1]
		}
	}
	bt(1, []int{})
	return result
}
`,
    hints: [
      'Unlike Permutations, there is no used[] array. Instead pass a start index and loop from start to n — this guarantees ascending order and no repeats.',
      'Collect when len(cur) == k (the combination is complete).',
      'Optional pruning: if n - i + 1 < k - len(cur), not enough numbers remain to fill the combination — break early.',
    ],
  },

  // ─── 5. COMBINATION SUM ───────────────────────────────────────────────────

  {
    id: 'lc_39_combination_sum',
    title: 'Combination Sum',
    difficulty: 'medium',
    category: 'Recursion',
    tags: ['Array', 'Backtracking'],
    description: `Given a list of distinct positive integers \`candidates\` and a \`target\`, return all unique combinations that sum to \`target\`. Each candidate may be used an unlimited number of times. The same combination of numbers in a different order counts as the same combination.

**Example 1:**
\`\`\`
Input:  candidates = [2,3,6,7], target = 7
Output: [[2,2,3],[7]]
\`\`\`

**Example 2:**
\`\`\`
Input:  candidates = [2,3], target = 6
Output: [[2,2,2],[3,3]]
\`\`\`

**Constraints:**
- 1 <= len(candidates) <= 30
- 2 <= candidates[i] <= 40
- 1 <= target <= 500`,
    code: `package main

// CombinationSum returns all unique combinations of candidates that sum to target.
// Each candidate may be reused any number of times.
func CombinationSum(candidates []int, target int) [][]int {
	// TODO: sort candidates first so you can break early.
	// Pass the same start index (not i+1) to allow reuse of candidates[i].
	// Prune when candidates[i] > remaining.
	return nil
}
`,
    testCode: `package main

import (
	"fmt"
	"slices"
	"strings"
	"testing"
)

func canonCS(sets [][]int) string {
	rows := make([]string, len(sets))
	for i, s := range sets {
		cp := slices.Clone(s)
		slices.Sort(cp)
		rows[i] = fmt.Sprintf("%v", cp)
	}
	slices.Sort(rows)
	return strings.Join(rows, "|")
}

func TestCombinationSum(t *testing.T) {
	tests := []struct {
		candidates []int
		target     int
		want       [][]int
	}{
		{[]int{2, 3, 6, 7}, 7, [][]int{{2, 2, 3}, {7}}},
		{[]int{2, 3}, 6, [][]int{{2, 2, 2}, {3, 3}}},
		{[]int{7}, 7, [][]int{{7}}},
		{[]int{2}, 1, [][]int{}},
		{[]int{2, 3, 5}, 8, [][]int{{2, 2, 2, 2}, {2, 3, 3}, {3, 5}}},
		{[]int{3, 5, 7}, 10, [][]int{{3, 7}, {5, 5}}},
	}
	for _, tt := range tests {
		in := slices.Clone(tt.candidates)
		got := CombinationSum(in, tt.target)
		if canonCS(got) != canonCS(tt.want) {
			t.Errorf("CombinationSum(%v, %d): got %v, want %v", tt.candidates, tt.target, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "slices"

// CombinationSum returns all unique combinations of candidates that sum to target.
//
// Sorting lets us break early: once candidates[i] > remaining, all subsequent
// candidates are also too large. Reuse is allowed by recurring with start=i (not i+1).
func CombinationSum(candidates []int, target int) [][]int {
	slices.Sort(candidates)
	result := [][]int{}
	var bt func(start, remaining int, cur []int)
	bt = func(start, remaining int, cur []int) {
		if remaining == 0 {
			tmp := make([]int, len(cur))
			copy(tmp, cur)
			result = append(result, tmp)
			return
		}
		for i := start; i < len(candidates); i++ {
			if candidates[i] > remaining {
				break // sorted, so all further candidates are also too large
			}
			cur = append(cur, candidates[i])
			bt(i, remaining-candidates[i], cur) // i, not i+1: reuse allowed
			cur = cur[:len(cur)-1]
		}
	}
	bt(0, target, []int{})
	return result
}
`,
    hints: [
      'Sort candidates first. This lets you break out of the loop the moment candidates[i] > remaining (larger candidates would also exceed the target).',
      'To allow reuse, pass start=i when recursing, not i+1. The combination [2,2,3] is built by picking 2, then recursing from index 0 (the same 2) again.',
      'Collect when remaining==0. The sorted order and fixed start index guarantee no two collected combinations are the same multiset.',
    ],
  },

  // ─── 6. SUBSETS II ────────────────────────────────────────────────────────

  {
    id: 'lc_90_subsets_ii',
    title: 'Subsets II',
    difficulty: 'medium',
    category: 'Recursion',
    tags: ['Array', 'Backtracking', 'Sorting'],
    description: `Given a slice \`nums\` that may contain duplicates, return all possible subsets. The result must not contain duplicate subsets.

**Example 1:**
\`\`\`
Input:  nums = [1,2,2]
Output: [[],[1],[1,2],[1,2,2],[2],[2,2]]
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [0]
Output: [[],[0]]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10
- -10 <= nums[i] <= 10`,
    code: `package main

// SubsetsWithDup returns all distinct subsets of nums (which may contain duplicates).
func SubsetsWithDup(nums []int) [][]int {
	// TODO: sort nums first so duplicates are adjacent.
	// At each level, skip nums[i] when i > start and nums[i] == nums[i-1]:
	// that candidate was already chosen as the first element of a sibling branch.
	return nil
}
`,
    testCode: `package main

import (
	"fmt"
	"slices"
	"strings"
	"testing"
)

func canonDupSets(sets [][]int) string {
	rows := make([]string, len(sets))
	for i, s := range sets {
		cp := slices.Clone(s)
		slices.Sort(cp)
		rows[i] = fmt.Sprintf("%v", cp)
	}
	slices.Sort(rows)
	return strings.Join(rows, "|")
}

func TestSubsetsWithDup(t *testing.T) {
	tests := []struct {
		nums []int
		want [][]int
	}{
		{
			[]int{1, 2, 2},
			[][]int{{}, {1}, {1, 2}, {1, 2, 2}, {2}, {2, 2}},
		},
		{
			[]int{1, 1, 2},
			[][]int{{}, {1}, {1, 1}, {1, 1, 2}, {1, 2}, {2}},
		},
		{
			[]int{1, 1, 1},
			[][]int{{}, {1}, {1, 1}, {1, 1, 1}},
		},
		{
			[]int{1, 2, 3},
			[][]int{{}, {1}, {2}, {3}, {1, 2}, {1, 3}, {2, 3}, {1, 2, 3}},
		},
		{[]int{0}, [][]int{{}, {0}}},
	}
	for _, tt := range tests {
		in := slices.Clone(tt.nums)
		got := SubsetsWithDup(in)
		if canonDupSets(got) != canonDupSets(tt.want) {
			t.Errorf("SubsetsWithDup(%v): got %d subsets, want %d", tt.nums, len(got), len(tt.want))
		}
	}
}
`,
    solution: `package main

import "slices"

// SubsetsWithDup returns all distinct subsets of nums (which may contain duplicates).
//
// Sorting groups equal values together. At each recursion level, if nums[i]
// equals nums[i-1] and i > start, we have already explored the branch where
// that value begins a new sibling — skip it to avoid a duplicate subset.
func SubsetsWithDup(nums []int) [][]int {
	slices.Sort(nums)
	result := [][]int{}
	var bt func(start int, cur []int)
	bt = func(start int, cur []int) {
		tmp := make([]int, len(cur))
		copy(tmp, cur)
		result = append(result, tmp)
		for i := start; i < len(nums); i++ {
			if i > start && nums[i] == nums[i-1] {
				continue // skip duplicate sibling
			}
			cur = append(cur, nums[i])
			bt(i+1, cur)
			cur = cur[:len(cur)-1]
		}
	}
	bt(0, []int{})
	return result
}
`,
    hints: [
      'Sort nums first. Duplicates now sit next to each other, so a duplicate sibling is easy to detect.',
      'The skip condition is i > start && nums[i] == nums[i-1]. The i > start guard is crucial: the first time nums[i] appears at this level (i == start) it must be allowed.',
      'The logic is identical to Subsets, with one extra continue. Collect the current path at every call, as before.',
    ],
  },

  // ─── 7. PERMUTATIONS II ───────────────────────────────────────────────────

  {
    id: 'lc_47_permutations_ii',
    title: 'Permutations II',
    difficulty: 'medium',
    category: 'Recursion',
    tags: ['Array', 'Backtracking', 'Sorting'],
    description: `Given a slice \`nums\` that may contain duplicates, return all distinct permutations in any order.

**Example 1:**
\`\`\`
Input:  nums = [1,1,2]
Output: [[1,1,2],[1,2,1],[2,1,1]]
\`\`\`

**Example 2:**
\`\`\`
Input:  nums = [1,2,3]
Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 8
- -10 <= nums[i] <= 10`,
    code: `package main

// PermuteUnique returns all distinct permutations of nums (which may contain duplicates).
func PermuteUnique(nums []int) [][]int {
	// TODO: sort nums first. Use a used[] boolean array as in Permutations.
	// Add the same sibling-skip from Subsets II:
	//   if i > 0 && nums[i] == nums[i-1] && !used[i-1], skip nums[i].
	return nil
}
`,
    testCode: `package main

import (
	"fmt"
	"slices"
	"strings"
	"testing"
)

func canonUniquePerms(sets [][]int) string {
	rows := make([]string, len(sets))
	for i, s := range sets {
		rows[i] = fmt.Sprintf("%v", s)
	}
	slices.Sort(rows)
	return strings.Join(rows, "|")
}

func TestPermuteUnique(t *testing.T) {
	tests := []struct {
		nums []int
		want [][]int
	}{
		{[]int{1, 1, 2}, [][]int{{1, 1, 2}, {1, 2, 1}, {2, 1, 1}}},
		{[]int{1, 2, 3}, [][]int{{1, 2, 3}, {1, 3, 2}, {2, 1, 3}, {2, 3, 1}, {3, 1, 2}, {3, 2, 1}}},
		{[]int{1, 1, 1}, [][]int{{1, 1, 1}}},
		{[]int{1}, [][]int{{1}}},
		{[]int{2, 2, 1, 1}, nil}, // 4!/(2!2!)=6; just check count
	}
	for _, tt := range tests {
		in := slices.Clone(tt.nums)
		got := PermuteUnique(in)
		if tt.want == nil {
			if len(got) != 6 {
				t.Errorf("PermuteUnique(%v): got %d perms, want 6", tt.nums, len(got))
			}
			continue
		}
		if canonUniquePerms(got) != canonUniquePerms(tt.want) {
			t.Errorf("PermuteUnique(%v): got %v, want %v", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "slices"

// PermuteUnique returns all distinct permutations of nums.
//
// Sorting brings equal values together. The skip condition
// !used[i-1] ensures we only use the second copy of a value
// when the first copy is already in the current path, preventing
// two branches from starting with the same repeated value at the same slot.
func PermuteUnique(nums []int) [][]int {
	slices.Sort(nums)
	used := make([]bool, len(nums))
	result := [][]int{}
	var bt func(cur []int)
	bt = func(cur []int) {
		if len(cur) == len(nums) {
			tmp := make([]int, len(cur))
			copy(tmp, cur)
			result = append(result, tmp)
			return
		}
		for i := 0; i < len(nums); i++ {
			if used[i] {
				continue
			}
			// Skip duplicate sibling: same value as prev, and prev is not in cur path.
			if i > 0 && nums[i] == nums[i-1] && !used[i-1] {
				continue
			}
			used[i] = true
			cur = append(cur, nums[i])
			bt(cur)
			cur = cur[:len(cur)-1]
			used[i] = false
		}
	}
	bt([]int{})
	return result
}
`,
    hints: [
      'Start from Permutations: sort nums and add a used[] array. The skip condition from Subsets II adapts to permutations as: i > 0 && nums[i] == nums[i-1] && !used[i-1].',
      'The !used[i-1] part is key: if nums[i-1] IS in the current path (used[i-1]=true), it is in a different position, so starting a new branch with nums[i] is distinct. We only skip when nums[i-1] is NOT yet chosen at this level.',
      'Think of it as: within one recursion level, the first occurrence of a value opens the branch; subsequent equal values at the same level are silently skipped.',
    ],
  },

  // ─── 8. GENERATE PARENTHESES ──────────────────────────────────────────────

  {
    id: 'lc_22_generate_parentheses',
    title: 'Generate Parentheses',
    difficulty: 'medium',
    category: 'Recursion',
    tags: ['String', 'Backtracking', 'Dynamic Programming'],
    description: `Given \`n\` pairs of parentheses, generate all well-formed parentheses strings of length 2n.

**Example 1:**
\`\`\`
Input:  n = 3
Output: ["((()))","(()())","(())()","()(())","()()()"]
\`\`\`

**Example 2:**
\`\`\`
Input:  n = 1
Output: ["()"]
\`\`\`

**Constraints:**
- 1 <= n <= 8`,
    code: `package main

// GenerateParenthesis returns all well-formed parentheses strings of n pairs.
func GenerateParenthesis(n int) []string {
	// TODO: track open (number of '(' added) and close (number of ')' added).
	// Add '(' when open < n; add ')' when close < open.
	// Collect when len(cur) == 2*n.
	return nil
}
`,
    testCode: `package main

import (
	"fmt"
	"slices"
	"strings"
	"testing"
)

func canonParens(ss []string) string {
	cp := slices.Clone(ss)
	slices.Sort(cp)
	return fmt.Sprintf("%d|%s", len(cp), strings.Join(cp, ","))
}

func TestGenerateParenthesis(t *testing.T) {
	tests := []struct {
		n    int
		want []string
	}{
		{1, []string{"()"}},
		{2, []string{"(())", "()()"}},
		{3, []string{"((()))", "(()())", "(())()", "()(())", "()()()"}},
		{4, nil}, // Catalan(4) = 14; just count
	}
	for _, tt := range tests {
		got := GenerateParenthesis(tt.n)
		if tt.want == nil {
			if len(got) != 14 {
				t.Errorf("GenerateParenthesis(%d): got %d strings, want 14", tt.n, len(got))
			}
			continue
		}
		if canonParens(got) != canonParens(tt.want) {
			t.Errorf("GenerateParenthesis(%d) = %v, want %v", tt.n, got, tt.want)
		}
	}
}
`,
    solution: `package main

// GenerateParenthesis returns all well-formed parentheses strings of n pairs.
//
// Two counts — open and close — replace the used[] array. The constraints
// open < n and close < open guarantee well-formedness at every prefix,
// pruning invalid branches before they are built.
func GenerateParenthesis(n int) []string {
	result := []string{}
	var bt func(open, close int, cur []byte)
	bt = func(open, close int, cur []byte) {
		if len(cur) == 2*n {
			result = append(result, string(cur))
			return
		}
		if open < n {
			cur = append(cur, '(')
			bt(open+1, close, cur)
			cur = cur[:len(cur)-1]
		}
		if close < open {
			cur = append(cur, ')')
			bt(open, close+1, cur)
			cur = cur[:len(cur)-1]
		}
	}
	bt(0, 0, []byte{})
	return result
}
`,
    hints: [
      'Replace the binary 0/1 choice with a validity check. You may add \'(\' only when open < n, and \')\' only when close < open (more opens than closes so far).',
      'Because we only build valid prefixes, every complete string of length 2n is well-formed — no filtering is needed.',
      'The total count equals the n-th Catalan number: C(2n, n) / (n+1). For n=3 that is 5; for n=4 it is 14.',
    ],
  },

  // ─── 9. LETTER COMBINATIONS ───────────────────────────────────────────────

  {
    id: 'lc_17_letter_combinations_of_phone_number',
    title: 'Letter Combinations of a Phone Number',
    difficulty: 'medium',
    category: 'Recursion',
    tags: ['String', 'Hash Map', 'Backtracking'],
    description: `Given a string \`digits\` containing digits from 2 to 9, return all possible letter combinations that the digits could represent on a phone keypad. Return an empty slice for empty input.

Mapping: 2→abc, 3→def, 4→ghi, 5→jkl, 6→mno, 7→pqrs, 8→tuv, 9→wxyz.

**Example 1:**
\`\`\`
Input:  digits = "23"
Output: ["ad","ae","af","bd","be","bf","cd","ce","cf"]
\`\`\`

**Example 2:**
\`\`\`
Input:  digits = "2"
Output: ["a","b","c"]
\`\`\`

**Constraints:**
- 0 <= len(digits) <= 4
- digits[i] is in ['2'..'9']`,
    code: `package main

// LetterCombinations returns all letter combinations the digit string could represent.
func LetterCombinations(digits string) []string {
	// TODO: build a map from digit byte to its letters string.
	// Recurse one digit at a time; at each level iterate over the mapped letters.
	// Return [] for empty input before recursing.
	return nil
}
`,
    testCode: `package main

import (
	"fmt"
	"slices"
	"strings"
	"testing"
)

func canonLetters(ss []string) string {
	cp := slices.Clone(ss)
	slices.Sort(cp)
	return fmt.Sprintf("%d|%s", len(cp), strings.Join(cp, ","))
}

func TestLetterCombinations(t *testing.T) {
	tests := []struct {
		digits string
		want   []string
	}{
		{"", []string{}},
		{"2", []string{"a", "b", "c"}},
		{
			"23",
			[]string{"ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"},
		},
		{"79", nil}, // 4×4 = 16 combinations; just count
		{"2222", nil}, // 3^4 = 81
	}
	for _, tt := range tests {
		got := LetterCombinations(tt.digits)
		if tt.want == nil {
			wantLen := 1
			for _, d := range tt.digits {
				if d == '7' || d == '9' {
					wantLen *= 4
				} else {
					wantLen *= 3
				}
			}
			if len(got) != wantLen {
				t.Errorf("LetterCombinations(%q): got %d combos, want %d", tt.digits, len(got), wantLen)
			}
			continue
		}
		if canonLetters(got) != canonLetters(tt.want) {
			t.Errorf("LetterCombinations(%q) = %v, want %v", tt.digits, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LetterCombinations returns all letter combinations the digit string could represent.
//
// The key idea: at each level the choices come from a lookup table (the phone map)
// rather than a fixed alphabet of two symbols. Otherwise the template is the same
// as Generate Binary Strings.
func LetterCombinations(digits string) []string {
	if len(digits) == 0 {
		return []string{}
	}
	phone := map[byte]string{
		'2': "abc", '3': "def", '4': "ghi", '5': "jkl",
		'6': "mno", '7': "pqrs", '8': "tuv", '9': "wxyz",
	}
	result := []string{}
	var bt func(pos int, cur []byte)
	bt = func(pos int, cur []byte) {
		if pos == len(digits) {
			result = append(result, string(cur))
			return
		}
		for _, ch := range phone[digits[pos]] {
			cur = append(cur, byte(ch))
			bt(pos+1, cur)
			cur = cur[:len(cur)-1]
		}
	}
	bt(0, []byte{})
	return result
}
`,
    hints: [
      'Build the phone map as map[byte]string. At each position, range over phone[digits[pos]] to get the available letters.',
      'The structure is exactly Generate Binary Strings with more than two choices per level and a lookup table deciding which choices are available.',
      'Guard against empty input at the top: return []string{} immediately (not nil) when len(digits)==0.',
    ],
  },

  // ─── 10. PALINDROME PARTITIONING ──────────────────────────────────────────

  {
    id: 'lc_131_palindrome_partitioning',
    title: 'Palindrome Partitioning',
    difficulty: 'medium',
    category: 'Recursion',
    tags: ['String', 'Backtracking', 'Dynamic Programming'],
    description: `Given a string \`s\`, partition it so that every substring in the partition is a palindrome. Return all possible partitions.

**Example 1:**
\`\`\`
Input:  s = "aab"
Output: [["a","a","b"],["aa","b"]]
\`\`\`

**Example 2:**
\`\`\`
Input:  s = "a"
Output: [["a"]]
\`\`\`

**Constraints:**
- 1 <= len(s) <= 16
- s contains only lowercase English letters`,
    code: `package main

// Partition returns all palindrome partitions of s.
func Partition(s string) [][]string {
	// TODO: start with index 0. Try every prefix s[start:end] (end from start+1 to len(s)).
	// If the prefix is a palindrome, add it to the current path and recurse from end.
	// Collect the path when start == len(s) (the whole string is covered).
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"strings"
	"testing"
)

func canonParts(sets [][]string) string {
	rows := make([]string, len(sets))
	for i, s := range sets {
		rows[i] = strings.Join(s, ",")
	}
	slices.Sort(rows)
	return strings.Join(rows, "|")
}

func TestPartition(t *testing.T) {
	tests := []struct {
		s    string
		want [][]string
	}{
		{"a", [][]string{{"a"}}},
		{"aab", [][]string{{"a", "a", "b"}, {"aa", "b"}}},
		{"abba", [][]string{{"a", "b", "b", "a"}, {"a", "bb", "a"}, {"abba"}}},
		{"abc", [][]string{{"a", "b", "c"}}},
		{"aa", [][]string{{"a", "a"}, {"aa"}}},
	}
	for _, tt := range tests {
		got := Partition(tt.s)
		if canonParts(got) != canonParts(tt.want) {
			t.Errorf("Partition(%q) = %v, want %v", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Partition returns all palindrome partitions of s.
//
// At each call, try every prefix s[start:end]. If it is a palindrome, add it
// to the path and recurse from end. The start-index advance is the same idea
// as Combinations: each step commits to a prefix and recurses on what remains.
func Partition(s string) [][]string {
	result := [][]string{}
	var bt func(start int, cur []string)
	bt = func(start int, cur []string) {
		if start == len(s) {
			tmp := make([]string, len(cur))
			copy(tmp, cur)
			result = append(result, tmp)
			return
		}
		for end := start + 1; end <= len(s); end++ {
			sub := s[start:end]
			if isPalindrome(sub) {
				cur = append(cur, sub)
				bt(end, cur)
				cur = cur[:len(cur)-1]
			}
		}
	}
	bt(0, []string{})
	return result
}

func isPalindrome(s string) bool {
	for l, r := 0, len(s)-1; l < r; l, r = l+1, r-1 {
		if s[l] != s[r] {
			return false
		}
	}
	return true
}
`,
    hints: [
      'The skeleton is the same as Combinations: loop end from start+1 to len(s), try prefix s[start:end], and recurse from end (advancing the start index).',
      'The only new piece is the palindrome check. Write isPalindrome(s string) bool separately: two pointers from both ends meeting in the middle.',
      'Collect the path when start == len(s) — that means every character has been assigned to some part of the partition.',
    ],
  },

  // ─── 11. WORD SEARCH ──────────────────────────────────────────────────────

  {
    id: 'lc_79_word_search',
    title: 'Word Search',
    difficulty: 'medium',
    category: 'Recursion',
    tags: ['Array', 'Matrix', 'Backtracking'],
    description: `Given an m×n grid of characters \`board\` and a string \`word\`, return \`true\` if \`word\` exists in the grid. The word must be formed by sequentially adjacent cells (horizontally or vertically). The same cell may not be used more than once.

**Example 1:**
\`\`\`
board = [["A","B","C","E"],
         ["S","F","C","S"],
         ["A","D","E","E"]]
word = "ABCCED"
Output: true   (A→B→C→C→E→D)
\`\`\`

**Example 2:**
\`\`\`
Same board, word = "ABCB"
Output: false  (B would need to be reused)
\`\`\`

**Constraints:**
- 1 <= m, n <= 6
- 1 <= len(word) <= 15
- board and word contain only uppercase English letters`,
    code: `package main

// Exist reports whether word exists in board using adjacent cells without reuse.
func Exist(board [][]byte, word string) bool {
	// TODO: for each cell that matches word[0], run a DFS.
	// Before recursing in four directions, overwrite board[r][c] with '#' to mark it visited.
	// After returning from recursion, restore the original value (undo).
	return false
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func cloneBoard(board [][]byte) [][]byte {
	cp := make([][]byte, len(board))
	for i, row := range board {
		cp[i] = slices.Clone(row)
	}
	return cp
}

func TestExist(t *testing.T) {
	b1 := [][]byte{
		{'A', 'B', 'C', 'E'},
		{'S', 'F', 'C', 'S'},
		{'A', 'D', 'E', 'E'},
	}
	tests := []struct {
		board [][]byte
		word  string
		want  bool
	}{
		{b1, "ABCCED", true},
		{b1, "SEE", true},
		{b1, "ABCB", false},
		{b1, "SFDA", true},
		{[][]byte{{'A', 'B'}, {'C', 'D'}}, "CDBA", true},
		{[][]byte{{'a'}}, "a", true},
		{[][]byte{{'a'}}, "b", false},
		{b1, "ABCESEEEFS", false},
	}
	for _, tt := range tests {
		got := Exist(cloneBoard(tt.board), tt.word)
		if got != tt.want {
			t.Errorf("Exist(board, %q) = %v, want %v", tt.word, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Exist reports whether word exists in board using adjacent cells without reuse.
//
// The visited marker is '#', written over board[r][c] before recursing and
// restored after. This is the undo step: the board returns to its original
// state so other starting positions can explore the same cells.
func Exist(board [][]byte, word string) bool {
	rows, cols := len(board), len(board[0])
	var bt func(r, c, pos int) bool
	bt = func(r, c, pos int) bool {
		if pos == len(word) {
			return true
		}
		if r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] != word[pos] {
			return false
		}
		tmp := board[r][c]
		board[r][c] = '#' // mark visited
		found := bt(r+1, c, pos+1) || bt(r-1, c, pos+1) ||
			bt(r, c+1, pos+1) || bt(r, c-1, pos+1)
		board[r][c] = tmp // restore (undo)
		return found
	}
	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if bt(r, c, 0) {
				return true
			}
		}
	}
	return false
}
`,
    hints: [
      'Try starting from every cell. Only cells matching word[0] will pass the first character check inside bt.',
      'Overwrite board[r][c] with \'#\' to prevent revisiting. After the recursive calls return, restore the original byte — the undo step from Permutations, now applied to a 2-D grid.',
      'The four-direction expansion (r±1, c±1) is a standard DFS. Use short-circuit evaluation: return true as soon as any direction succeeds.',
    ],
  },

  // ─── 12. QUEEN PLACEMENT SAFETY ───────────────────────────────────────────

  {
    id: 'bt_02_queen_placement',
    title: 'Is Queen Placement Safe?',
    difficulty: 'easy',
    category: 'Recursion',
    tags: ['Backtracking', 'Math'],
    description: `You are placing queens on a chessboard one row at a time. \`queens[i]\` is the column of the queen already placed in row \`i\`. Return \`true\` if placing a new queen at column \`col\` in row \`len(queens)\` does not attack any existing queen.

A queen attacks another if they share the same column or the same diagonal.

**Example 1:**
\`\`\`
Input:  queens = [], col = 0
Output: true   (no existing queens)
\`\`\`

**Example 2:**
\`\`\`
Input:  queens = [0], col = 1
Output: false  (diagonal: row diff 1 == col diff 1)
\`\`\`

**Constraints:**
- 0 <= len(queens) <= 8
- 0 <= col < 9`,
    code: `package main

// IsSafeQueen reports whether placing a queen at column col in row len(queens)
// is safe given existing queens (queens[i] = column of queen in row i).
func IsSafeQueen(queens []int, col int) bool {
	// TODO: iterate over each placed queen at (r, queens[r]).
	// Return false if queens[r] == col (same column) or
	// abs(r - row) == abs(queens[r] - col) (same diagonal).
	return false
}
`,
    testCode: `package main

import "testing"

func TestIsSafeQueen(t *testing.T) {
	tests := []struct {
		queens []int
		col    int
		want   bool
	}{
		{[]int{}, 0, true},            // first queen, always safe
		{[]int{0}, 0, false},          // same column
		{[]int{0}, 1, false},          // diagonal: |0-1|==|0-1|
		{[]int{0}, 2, true},           // safe
		{[]int{1}, 3, true},           // safe: |0-1|=1, |1-3|=2 no match
		{[]int{1, 3}, 0, true},        // start of valid 4-queens path [1,3,0,2]
		{[]int{1, 3, 0}, 2, true},     // completing valid solution
		{[]int{0, 2}, 1, false},       // diagonal: row1 at col2, row2 at col1: |1-2|==|2-1|
		{[]int{2, 0}, 3, false},       // row1 at col0, row2 at col3: |1-2|=1, |0-3|=3 safe; row0 at col2, row2 at col3: |0-2|=2, |2-3|=1 safe → true? Let me recalc
		{[]int{0, 3, 1}, 2, false},    // row2 at col1; row3 at col2: |2-3|=1, |1-2|=1 diagonal
	}
	// fix test index 8: queens=[2,0], col=3, row=2
	// row0 at col2: |0-2|=2, |2-3|=1 → no col/diag conflict
	// row1 at col0: |1-2|=1, |0-3|=3 → no conflict
	// → true
	tests[8].want = true

	for _, tt := range tests {
		got := IsSafeQueen(tt.queens, tt.col)
		if got != tt.want {
			t.Errorf("IsSafeQueen(%v, %d) = %v, want %v", tt.queens, tt.col, got, tt.want)
		}
	}
}
`,
    solution: `package main

// IsSafeQueen reports whether placing a queen at column col in row len(queens)
// is safe given existing queens.
func IsSafeQueen(queens []int, col int) bool {
	row := len(queens)
	for r, c := range queens {
		if c == col { // same column
			return false
		}
		if abs(r-row) == abs(c-col) { // same diagonal
			return false
		}
	}
	return true
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
`,
    hints: [
      'The row of the new queen is always len(queens). Loop over each existing queen at (r, queens[r]).',
      'Column conflict: queens[r] == col. Diagonal conflict: the row distance equals the column distance — abs(r - row) == abs(queens[r] - col).',
      'Rows never conflict (each queen is in a different row by construction), so you only need to check columns and diagonals.',
    ],
  },

  // ─── 13. N-QUEENS ─────────────────────────────────────────────────────────

  {
    id: 'lc_51_n_queens',
    title: 'N-Queens',
    difficulty: 'hard',
    category: 'Recursion',
    tags: ['Array', 'Backtracking'],
    description: `Place \`n\` non-attacking queens on an n×n chessboard. Return all distinct solutions. Each solution is represented as a list of n strings, where \`'Q'\` marks a queen and \`'.'\` marks an empty cell.

**Example 1:**
\`\`\`
Input:  n = 4
Output: [[".Q..","...Q","Q...","..Q."],
         ["..Q.","Q...","...Q",".Q.."]]
\`\`\`

**Example 2:**
\`\`\`
Input:  n = 1
Output: [["Q"]]
\`\`\`

**Constraints:**
- 1 <= n <= 9`,
    code: `package main

// SolveNQueens returns all solutions to the N-Queens puzzle.
// Each solution is a list of n strings representing the board.
func SolveNQueens(n int) [][]string {
	// TODO: backtrack row by row. Keep queens []int where queens[r] is the
	// column chosen for row r. Use IsSafeQueen logic to prune.
	// When len(queens)==n, convert to []string and collect.
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"strings"
	"testing"
)

func canonBoards(boards [][]string) string {
	rows := make([]string, len(boards))
	for i, board := range boards {
		rows[i] = strings.Join(board, "/")
	}
	slices.Sort(rows)
	return strings.Join(rows, "|")
}

func TestSolveNQueens(t *testing.T) {
	tests := []struct {
		n        int
		wantLen  int
		wantBoards [][]string
	}{
		{1, 1, [][]string{{"Q"}}},
		{2, 0, [][]string{}},
		{3, 0, [][]string{}},
		{
			4, 2,
			[][]string{
				{".Q..", "...Q", "Q...", "..Q."},
				{"..Q.", "Q...", "...Q", ".Q.."},
			},
		},
		{5, 10, nil},
		{6, 4, nil},
	}
	for _, tt := range tests {
		got := SolveNQueens(tt.n)
		if len(got) != tt.wantLen {
			t.Errorf("SolveNQueens(%d): got %d solutions, want %d", tt.n, len(got), tt.wantLen)
			continue
		}
		if tt.wantBoards != nil && canonBoards(got) != canonBoards(tt.wantBoards) {
			t.Errorf("SolveNQueens(%d) = %v, want %v", tt.n, got, tt.wantBoards)
		}
	}
}
`,
    solution: `package main

// SolveNQueens returns all solutions to the N-Queens puzzle.
//
// queens[r] holds the column of the queen placed in row r.
// isSafe is the predicate from "Is Queen Placement Safe?" — a queen at
// (len(queens), col) is safe when no existing queen shares its column or diagonal.
// The board-string conversion only happens at leaf nodes (len(queens)==n).
func SolveNQueens(n int) [][]string {
	result := [][]string{}
	queens := []int{}

	var bt func(row int)
	bt = func(row int) {
		if row == n {
			board := make([]string, n)
			for r := range board {
				b := make([]byte, n)
				for c := range b {
					if queens[r] == c {
						b[c] = 'Q'
					} else {
						b[c] = '.'
					}
				}
				board[r] = string(b)
			}
			result = append(result, board)
			return
		}
		for col := 0; col < n; col++ {
			if isSafe(queens, col) {
				queens = append(queens, col)
				bt(row + 1)
				queens = queens[:len(queens)-1]
			}
		}
	}
	bt(0)
	return result
}

func isSafe(queens []int, col int) bool {
	row := len(queens)
	for r, c := range queens {
		if c == col || absQ(r-row) == absQ(c-col) {
			return false
		}
	}
	return true
}

func absQ(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
`,
    hints: [
      'Work row by row. Keep queens []int where queens[r] = column of queen in row r. Try each col from 0 to n-1; if isSafe(queens, col) passes, append and recurse.',
      'The undo step is queens = queens[:len(queens)-1] after the recursive call returns — same pattern as Subsets and Permutations.',
      'Build the board strings only at leaf nodes (row == n) to avoid allocating boards for pruned branches.',
    ],
  },

  // ─── 14. BASIC TRIE ───────────────────────────────────────────────────────

  {
    id: 'bt_03_trie_insert_search',
    title: 'Trie: Insert and Search',
    difficulty: 'easy',
    category: 'Trie',
    tags: ['Trie', 'Design'],
    description: `Implement a trie (prefix tree) that supports inserting a word and searching for an exact word match.

A trie node stores an array of 26 child pointers (one per lowercase letter) and a boolean that marks whether a complete word ends at that node.

**Example:**
\`\`\`
trie := NewTrie()
trie.Insert("apple")
trie.Search("apple")  // true
trie.Search("app")    // false (not inserted as a complete word)
trie.Insert("app")
trie.Search("app")    // true
\`\`\`

**Constraints:**
- Words consist of lowercase English letters only
- 1 <= len(word) <= 2000
- At most 3 × 10^4 calls total`,
    code: `package main

// TrieNode is a node in the prefix tree.
type TrieNode struct {
	children [26]*TrieNode
	isEnd    bool
}

// Trie is a prefix tree.
type Trie struct {
	root *TrieNode
}

// NewTrie creates an empty trie.
func NewTrie() *Trie {
	return &Trie{root: &TrieNode{}}
}

// Insert adds word to the trie.
func (t *Trie) Insert(word string) {
	// TODO: start at t.root; for each character create a child node if absent
	// and step into it; mark isEnd = true at the last node.
}

// Search returns true if word was inserted exactly (isEnd must be true).
func (t *Trie) Search(word string) bool {
	// TODO: start at t.root; follow each character's child; return false if
	// any child is missing; return node.isEnd after the loop.
	return false
}
`,
    testCode: `package main

import "testing"

func TestTrie(t *testing.T) {
	trie := NewTrie()

	trie.Insert("apple")
	if !trie.Search("apple") {
		t.Error("Search('apple') = false after Insert('apple')")
	}
	if trie.Search("app") {
		t.Error("Search('app') = true but 'app' was not inserted")
	}
	if trie.Search("apples") {
		t.Error("Search('apples') = true but 'apples' was not inserted")
	}

	trie.Insert("app")
	if !trie.Search("app") {
		t.Error("Search('app') = false after Insert('app')")
	}
	if !trie.Search("apple") {
		t.Error("Search('apple') = false (should still be there)")
	}

	if trie.Search("banana") {
		t.Error("Search('banana') = true but 'banana' was not inserted")
	}

	trie.Insert("hello")
	trie.Insert("world")
	if !trie.Search("hello") {
		t.Error("Search('hello') = false after Insert")
	}
	if !trie.Search("world") {
		t.Error("Search('world') = false after Insert")
	}
	if trie.Search("hell") {
		t.Error("Search('hell') = true but only 'hello' was inserted")
	}
}
`,
    solution: `package main

// TrieNode is a node in the prefix tree.
type TrieNode struct {
	children [26]*TrieNode
	isEnd    bool
}

// Trie is a prefix tree.
type Trie struct {
	root *TrieNode
}

// NewTrie creates an empty trie.
func NewTrie() *Trie {
	return &Trie{root: &TrieNode{}}
}

// Insert adds word to the trie letter by letter, creating nodes as needed.
func (t *Trie) Insert(word string) {
	node := t.root
	for _, ch := range word {
		idx := ch - 'a'
		if node.children[idx] == nil {
			node.children[idx] = &TrieNode{}
		}
		node = node.children[idx]
	}
	node.isEnd = true
}

// Search returns true only if word was inserted exactly (the last node's isEnd is true).
func (t *Trie) Search(word string) bool {
	node := t.root
	for _, ch := range word {
		idx := ch - 'a'
		if node.children[idx] == nil {
			return false
		}
		node = node.children[idx]
	}
	return node.isEnd
}
`,
    hints: [
      'Each character maps to a slot in the [26]children array: index = ch - \'a\'. Walk from t.root one character at a time.',
      'Insert: at each step, create children[idx] if it is nil, then step into it. After the loop, set node.isEnd = true.',
      'Search: same walk, but return false the moment a child is missing. After the loop, return node.isEnd — this distinguishes "apple" from "app" when only "apple" was inserted.',
    ],
  },

  // ─── 15. TRIE WITH STARTSWITH ─────────────────────────────────────────────

  {
    id: 'lc_208_implement_trie',
    title: 'Implement Trie (Prefix Tree)',
    difficulty: 'medium',
    category: 'Trie',
    tags: ['Trie', 'Design', 'Hash Map'],
    description: `Implement a trie that supports three operations: \`Insert(word)\`, \`Search(word)\` (exact match), and \`StartsWith(prefix)\` (any word with that prefix).

**Example:**
\`\`\`
trie := NewTrie()
trie.Insert("apple")
trie.Search("apple")        // true
trie.Search("app")          // false
trie.StartsWith("app")      // true
trie.Insert("app")
trie.Search("app")          // true
trie.StartsWith("apz")      // false
\`\`\`

**Constraints:**
- 1 <= len(word), len(prefix) <= 2000
- All characters are lowercase English letters
- At most 3 × 10^4 calls total`,
    code: `package main

// TrieNode is a node in the prefix tree.
type TrieNode struct {
	children [26]*TrieNode
	isEnd    bool
}

// Trie is a prefix tree supporting Insert, Search, and StartsWith.
type Trie struct {
	root *TrieNode
}

// NewTrie creates an empty trie.
func NewTrie() *Trie {
	return &Trie{root: &TrieNode{}}
}

// Insert adds word to the trie.
func (t *Trie) Insert(word string) {
	// TODO: same as the basic trie Insert
}

// Search returns true if word was inserted exactly.
func (t *Trie) Search(word string) bool {
	// TODO: same as the basic trie Search
	return false
}

// StartsWith returns true if any inserted word starts with prefix.
func (t *Trie) StartsWith(prefix string) bool {
	// TODO: walk the trie following each character of prefix;
	// return true if you reach the end of prefix without falling off the trie.
	return false
}
`,
    testCode: `package main

import "testing"

func TestImplementTrie(t *testing.T) {
	trie := NewTrie()

	trie.Insert("apple")
	if !trie.Search("apple") {
		t.Error("Search('apple') = false after insert")
	}
	if trie.Search("app") {
		t.Error("Search('app') = true but only 'apple' was inserted")
	}
	if !trie.StartsWith("app") {
		t.Error("StartsWith('app') = false but 'apple' was inserted")
	}
	if !trie.StartsWith("apple") {
		t.Error("StartsWith('apple') = false")
	}
	if trie.StartsWith("apz") {
		t.Error("StartsWith('apz') = true but no such prefix exists")
	}

	trie.Insert("app")
	if !trie.Search("app") {
		t.Error("Search('app') = false after inserting 'app'")
	}
	if !trie.StartsWith("ap") {
		t.Error("StartsWith('ap') = false")
	}

	trie.Insert("banana")
	if !trie.StartsWith("ban") {
		t.Error("StartsWith('ban') = false after inserting 'banana'")
	}
	if trie.StartsWith("xyz") {
		t.Error("StartsWith('xyz') = true")
	}
	if trie.Search("ban") {
		t.Error("Search('ban') = true but only 'banana' was inserted")
	}
}
`,
    solution: `package main

// TrieNode is a node in the prefix tree.
type TrieNode struct {
	children [26]*TrieNode
	isEnd    bool
}

// Trie is a prefix tree.
type Trie struct {
	root *TrieNode
}

// NewTrie creates an empty trie.
func NewTrie() *Trie {
	return &Trie{root: &TrieNode{}}
}

// Insert adds word to the trie letter by letter.
func (t *Trie) Insert(word string) {
	node := t.root
	for _, ch := range word {
		idx := ch - 'a'
		if node.children[idx] == nil {
			node.children[idx] = &TrieNode{}
		}
		node = node.children[idx]
	}
	node.isEnd = true
}

// Search returns true only if word was inserted exactly.
func (t *Trie) Search(word string) bool {
	node := t.root
	for _, ch := range word {
		idx := ch - 'a'
		if node.children[idx] == nil {
			return false
		}
		node = node.children[idx]
	}
	return node.isEnd
}

// StartsWith returns true if any inserted word begins with prefix.
// Unlike Search, we do NOT check isEnd — reaching the end of the prefix is enough.
func (t *Trie) StartsWith(prefix string) bool {
	node := t.root
	for _, ch := range prefix {
		idx := ch - 'a'
		if node.children[idx] == nil {
			return false
		}
		node = node.children[idx]
	}
	return true // reached end of prefix without falling off
}
`,
    hints: [
      'Insert and Search are identical to the basic trie. Add StartsWith as a third method.',
      'StartsWith follows the same walk as Search but returns true after the loop without checking isEnd — reaching the end of the prefix without falling off is sufficient.',
      'The root node always exists, so StartsWith("") is always true for any non-empty trie (or even an empty one, since we return true after zero iterations).',
    ],
  },

  // ─── 16. WORD DICTIONARY WITH WILDCARD ────────────────────────────────────

  {
    id: 'lc_211_design_add_search_words_data_structure',
    title: 'Add and Search Words',
    difficulty: 'medium',
    category: 'Trie',
    tags: ['Trie', 'Design', 'Backtracking', 'Depth-First Search'],
    description: `Design a data structure that supports adding words and searching for a string that may contain the wildcard \`'.'\`, which matches any single letter.

Implement \`AddWord(word string)\` and \`Search(word string) bool\`.

**Example:**
\`\`\`
wd := NewWordDictionary()
wd.AddWord("bad")
wd.AddWord("dad")
wd.Search("pad")   // false
wd.Search("bad")   // true
wd.Search(".ad")   // true  ('.' matches 'b' or 'd')
wd.Search("b..")   // true
\`\`\`

**Constraints:**
- 1 <= len(word) <= 25
- word for AddWord contains only lowercase letters
- word for Search contains letters or \`'.'\`
- At most 10^4 calls total`,
    code: `package main

// TrieNode is a node in the prefix tree.
type TrieNode struct {
	children [26]*TrieNode
	isEnd    bool
}

// WordDictionary supports wildcard search.
type WordDictionary struct {
	root *TrieNode
}

// NewWordDictionary creates an empty word dictionary.
func NewWordDictionary() *WordDictionary {
	return &WordDictionary{root: &TrieNode{}}
}

// AddWord inserts word into the dictionary.
func (wd *WordDictionary) AddWord(word string) {
	// TODO: same as trie Insert
}

// Search returns true if any added word matches the pattern.
// '.' in pattern matches any single character.
func (wd *WordDictionary) Search(word string) bool {
	// TODO: when the current character is '.', recurse into every non-nil child.
	// When it is a letter, follow that specific child as usual.
	return false
}
`,
    testCode: `package main

import "testing"

func TestWordDictionary(t *testing.T) {
	wd := NewWordDictionary()
	wd.AddWord("bad")
	wd.AddWord("dad")
	wd.AddWord("mad")

	if wd.Search("pad") {
		t.Error("Search('pad') = true")
	}
	if !wd.Search("bad") {
		t.Error("Search('bad') = false")
	}
	if !wd.Search(".ad") {
		t.Error("Search('.ad') = false (should match bad/dad/mad)")
	}
	if !wd.Search("b..") {
		t.Error("Search('b..') = false (should match bad)")
	}
	if !wd.Search("...") {
		t.Error("Search('...') = false (should match any 3-letter word)")
	}
	if wd.Search("....") {
		t.Error("Search('....') = true (no 4-letter word)")
	}

	wd.AddWord("a")
	if !wd.Search(".") {
		t.Error("Search('.') = false after AddWord('a')")
	}
	if !wd.Search("a") {
		t.Error("Search('a') = false after AddWord('a')")
	}

	wd.AddWord("hello")
	if !wd.Search("h.llo") {
		t.Error("Search('h.llo') = false (should match hello)")
	}
	if wd.Search("h.ll") {
		t.Error("Search('h.ll') = true (no 4-letter word starting with h)")
	}
}
`,
    solution: `package main

// TrieNode is a node in the prefix tree.
type TrieNode struct {
	children [26]*TrieNode
	isEnd    bool
}

// WordDictionary supports wildcard search using a trie.
type WordDictionary struct {
	root *TrieNode
}

// NewWordDictionary creates an empty dictionary.
func NewWordDictionary() *WordDictionary {
	return &WordDictionary{root: &TrieNode{}}
}

// AddWord inserts word into the dictionary (plain trie insert).
func (wd *WordDictionary) AddWord(word string) {
	node := wd.root
	for _, ch := range word {
		idx := ch - 'a'
		if node.children[idx] == nil {
			node.children[idx] = &TrieNode{}
		}
		node = node.children[idx]
	}
	node.isEnd = true
}

// Search returns true if any added word matches the pattern.
// At a '.' character, branch into every non-nil child with DFS.
func (wd *WordDictionary) Search(word string) bool {
	return wd.dfs(wd.root, word)
}

func (wd *WordDictionary) dfs(node *TrieNode, word string) bool {
	for i, ch := range word {
		if ch == '.' {
			// Branch into every child and try the remaining suffix.
			rest := word[i+1:]
			for _, child := range node.children {
				if child != nil && wd.dfs(child, rest) {
					return true
				}
			}
			return false
		}
		idx := ch - 'a'
		if node.children[idx] == nil {
			return false
		}
		node = node.children[idx]
	}
	return node.isEnd
}
`,
    hints: [
      'AddWord is a plain trie Insert. Only Search changes.',
      'When you encounter \'.\', you cannot take one fixed path — you must try all 26 children. For each non-nil child, recurse with the rest of the pattern (suffix after the dot). Return true as soon as any branch succeeds.',
      'Rewrite Search as a recursive helper dfs(node, word). Iterate character by character; when you hit \'.\', extract the remaining suffix with word[i+1:] and fan out into all children.',
    ],
  },

  // ─── 17. REPLACE WORDS ────────────────────────────────────────────────────

  {
    id: 'lc_648_replace_words',
    title: 'Replace Words',
    difficulty: 'medium',
    category: 'Trie',
    tags: ['Trie', 'Array', 'String', 'Hash Map'],
    description: `Given a \`dictionary\` of root strings and a \`sentence\` of space-separated words, replace each word in the sentence with the shortest root from the dictionary that is a prefix of that word. If a word has multiple matching roots, use the shortest one. If no root matches, keep the word unchanged.

**Example 1:**
\`\`\`
Input:  dictionary = ["cat","bat","rat"]
        sentence   = "the cattle was rattled by the battery"
Output: "the cat was rat by the bat"
\`\`\`

**Example 2:**
\`\`\`
Input:  dictionary = ["a","b","c"]
        sentence   = "aadsfasf absbs bbab cadsfafs"
Output: "a a b c"
\`\`\`

**Constraints:**
- 1 <= len(dictionary) <= 1000
- 1 <= len(root) <= 100
- 1 <= number of words in sentence <= 1000`,
    code: `package main

import "strings"

// ReplaceWords replaces each word in sentence with the shortest root from dictionary
// that is a prefix of that word. Words with no matching root are kept unchanged.
func ReplaceWords(dictionary []string, sentence string) string {
	// TODO: insert all roots into a trie.
	// For each word in sentence, walk the trie character by character;
	// the moment you reach a node with isEnd==true, that is the shortest root — use it.
	_ = strings.Fields // hint: use strings.Fields and strings.Join
	return sentence
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestReplaceWords(t *testing.T) {
	tests := []struct {
		dictionary []string
		sentence   string
		want       string
	}{
		{
			[]string{"cat", "bat", "rat"},
			"the cattle was rattled by the battery",
			"the cat was rat by the bat",
		},
		{
			[]string{"a", "b", "c"},
			"aadsfasf absbs bbab cadsfafs",
			"a a b c",
		},
		{
			[]string{},
			"hello world",
			"hello world",
		},
		{
			[]string{"flower"},
			"flowers are beautiful",
			"flower are beautiful",
		},
		{
			[]string{"catt", "cat", "bat", "rat"},
			"the cattle was rattled by the battery",
			"the cat was rat by the bat",
		},
	}
	for _, tt := range tests {
		in := slices.Clone(tt.dictionary)
		got := ReplaceWords(in, tt.sentence)
		if got != tt.want {
			t.Errorf("ReplaceWords(%v, %q) = %q, want %q", tt.dictionary, tt.sentence, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "strings"

type rwNode struct {
	children [26]*rwNode
	isEnd    bool
}

// ReplaceWords replaces each word in sentence with the shortest matching root.
//
// Building a trie of roots lets us find the shortest prefix match in O(len(word))
// time per word: walk until isEnd (shortest root found) or fall off the trie (no root).
func ReplaceWords(dictionary []string, sentence string) string {
	root := &rwNode{}
	for _, r := range dictionary {
		node := root
		for _, ch := range r {
			idx := ch - 'a'
			if node.children[idx] == nil {
				node.children[idx] = &rwNode{}
			}
			node = node.children[idx]
		}
		node.isEnd = true
	}

	words := strings.Fields(sentence)
	for i, word := range words {
		node := root
		for j, ch := range word {
			idx := ch - 'a'
			if node.children[idx] == nil {
				break // no root is a prefix of this word
			}
			node = node.children[idx]
			if node.isEnd {
				words[i] = word[:j+1] // shortest root found
				break
			}
		}
	}
	return strings.Join(words, " ")
}
`,
    hints: [
      'Insert all dictionary roots into a trie (same as Implement Trie). Use a private node type to avoid conflicts.',
      'For each word in the sentence, walk the trie character by character. The moment you land on a node with isEnd==true, you have found the shortest root — replace the word with word[:j+1] and move on.',
      'If you reach a nil child before finding isEnd, no root is a prefix of this word — keep it unchanged. Use strings.Fields to split and strings.Join to reassemble.',
    ],
  },

  // ─── 18. WORD SEARCH II ───────────────────────────────────────────────────

  {
    id: 'lc_212_word_search_ii',
    title: 'Word Search II',
    difficulty: 'hard',
    category: 'Trie',
    tags: ['Array', 'Matrix', 'Backtracking', 'Trie'],
    description: `Given an m×n grid of characters \`board\` and a list of strings \`words\`, return all words that exist in the grid. A word exists if its letters can be traced through sequentially adjacent cells (horizontally or vertically) without reusing the same cell.

**Example 1:**
\`\`\`
board = [["o","a","a","n"],
         ["e","t","a","e"],
         ["i","h","k","r"],
         ["i","f","l","v"]]
words = ["oath","pea","eat","rain"]
Output: ["eat","oath"]
\`\`\`

**Example 2:**
\`\`\`
board = [["a","b"],["c","d"]]
words = ["abdc","abcd","db"]
Output: ["abdc","db"]
\`\`\`

**Constraints:**
- 1 <= m, n <= 12
- board contains only lowercase English letters
- 1 <= len(words) <= 3 × 10^4
- 1 <= len(word) <= 10`,
    code: `package main

// FindWords returns all words from the list that exist in the board.
func FindWords(board [][]byte, words []string) []string {
	// TODO: build a trie of all words (store the full word string at the end node).
	// Run a DFS from every cell; at each step follow the matching trie child.
	// When you reach a node with a non-empty word string, collect that word and
	// clear it to prevent duplicates. Mark cells visited with '#' and restore on return.
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func cloneBoard2(board [][]byte) [][]byte {
	cp := make([][]byte, len(board))
	for i, row := range board {
		cp[i] = slices.Clone(row)
	}
	return cp
}

func canonFound(words []string) string {
	cp := slices.Clone(words)
	slices.Sort(cp)
	result := ""
	for i, w := range cp {
		if i > 0 {
			result += "|"
		}
		result += w
	}
	return result
}

func TestFindWords(t *testing.T) {
	b1 := [][]byte{
		{'o', 'a', 'a', 'n'},
		{'e', 't', 'a', 'e'},
		{'i', 'h', 'k', 'r'},
		{'i', 'f', 'l', 'v'},
	}
	b2 := [][]byte{
		{'a', 'b'},
		{'c', 'd'},
	}
	b3 := [][]byte{
		{'a', 'b', 'c', 'e'},
		{'s', 'f', 'c', 's'},
		{'a', 'd', 'e', 'e'},
	}
	tests := []struct {
		board [][]byte
		words []string
		want  []string
	}{
		{b1, []string{"oath", "pea", "eat", "rain"}, []string{"eat", "oath"}},
		{b2, []string{"abdc", "abcd", "db"}, []string{"abdc", "db"}},
		{b3, []string{"abcced", "see", "xyz"}, []string{"abcced", "see"}},
		{[][]byte{{'a'}}, []string{"a", "b"}, []string{"a"}},
		{b1, []string{"nope"}, []string{}},
	}
	for _, tt := range tests {
		got := FindWords(cloneBoard2(tt.board), tt.words)
		if canonFound(got) != canonFound(tt.want) {
			t.Errorf("FindWords(board, %v) = %v, want %v", tt.words, got, tt.want)
		}
	}
}
`,
    solution: `package main

// wsNode is a trie node that stores the found word at the end of a path.
type wsNode struct {
	children [26]*wsNode
	word     string // non-empty when this node marks the end of a word
}

// FindWords returns all words from the list that exist in the board.
//
// Building a trie over words lets the DFS prune any path the moment it
// leaves the trie — no need to restart from scratch for every word.
// Clearing node.word after collecting prevents duplicate entries when the
// same word can be traced along multiple paths.
func FindWords(board [][]byte, words []string) []string {
	root := &wsNode{}
	for _, w := range words {
		node := root
		for _, ch := range w {
			idx := ch - 'a'
			if node.children[idx] == nil {
				node.children[idx] = &wsNode{}
			}
			node = node.children[idx]
		}
		node.word = w
	}

	rows, cols := len(board), len(board[0])
	result := []string{}

	var dfs func(node *wsNode, r, c int)
	dfs = func(node *wsNode, r, c int) {
		if r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] == '#' {
			return
		}
		ch := board[r][c]
		idx := ch - 'a'
		next := node.children[idx]
		if next == nil {
			return // this path is not in the trie — prune
		}
		if next.word != "" {
			result = append(result, next.word)
			next.word = "" // mark collected to avoid duplicates
		}
		board[r][c] = '#' // mark visited
		dfs(next, r+1, c)
		dfs(next, r-1, c)
		dfs(next, r, c+1)
		dfs(next, r, c-1)
		board[r][c] = ch // restore (undo)
	}

	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			dfs(root, r, c)
		}
	}
	return result
}
`,
    hints: [
      'Build a trie of all words (store the full word string at the terminal node). Then run a single DFS over every cell, following the trie simultaneously.',
      'At each DFS step, look up board[r][c] in the current trie node\'s children. If the child is nil, return immediately — the current path cannot lead to any word.',
      'When next.word != "", you found a word. Collect it and set next.word = "" to avoid duplicates from alternative paths. The visited-marking and undo pattern are identical to Word Search (lc_79).',
    ],
  },
]

export const BACKTRACKING_TRIE_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  order: 10901 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
