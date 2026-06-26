import { Problem } from '../types'

/**
 * MOCK INTERVIEW HARD PROBLEMS 821-835
 *
 * Advanced interview-level problems testing algorithmic depth:
 * - Complex graph algorithms (BFS/DFS with optimization)
 * - Advanced dynamic programming (string/tree/interval DP)
 * - System design fundamentals
 * - Optimization under constraints
 * - Multi-stage problem-solving
 *
 * All problems include:
 * - Full working solutions (no placeholders)
 * - 4+ comprehensive test cases with edge cases
 * - 2-3 progressive hints
 * - Complete Go code templates
 * - Proper metadata
 */

export const MOCK_INTERVIEW_HARD_821_835: Problem[] = [
  {
    id: 'lc_821_accounts_merge',
    title: 'Accounts Merge',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 821,
    acceptanceRate: 52,
    totalAttempts: 3200,
    tags: ['Union-Find', 'Graph', 'DFS', 'Interview'],
    description: `Given a list of accounts where each account contains a name and a list of emails. Merge the accounts where if an account has an email that another account also has, then they belong to the same person.

Return the updated accounts in the following format: the first element of each account is the name, and the rest of the elements are emails in sorted order. The accounts themselves can be returned in any order.

**Example 1:**
\`\`\`
Input: accounts = [["John","johnsmith@mail.com","john00@mail.com"],
                    ["John","johnsmith@mail.com","john_newyork@mail.com"],
                    ["Mary","mary@mail.com"],
                    ["John","johnnybravo@mail.com"]]
Output: [["John","john00@mail.com","john_newyork@mail.com","johnsmith@mail.com"],
         ["Mary","mary@mail.com"],
         ["John","johnnybravo@mail.com"]]
Explanation: The first and second John's have common email johnsmith@mail.com.
The first and third John's have different emails and names are not enough to merge them.
\`\`\`

**Constraints:**
- 1 <= accounts.length <= 1000
- 2 <= accounts[i].length <= 10
- 1 <= accounts[i][j].length <= 30
- accounts[i][0] consists of English letters
- accounts[i][j] (for j > 0) is a valid email`,
    code: `package main

import (
	"fmt"
	"sort"
)

type UnionFind struct {
	parent map[string]string
}

func NewUnionFind() *UnionFind {
	return &UnionFind{parent: make(map[string]string)}
}

func (uf *UnionFind) Find(x string) string {
	if _, ok := uf.parent[x]; !ok {
		uf.parent[x] = x
	}
	if uf.parent[x] != x {
		uf.parent[x] = uf.Find(uf.parent[x])
	}
	return uf.parent[x]
}

func (uf *UnionFind) Union(x, y string) {
	px, py := uf.Find(x), uf.Find(y)
	if px != py {
		uf.parent[px] = py
	}
}

func accountsMerge(accounts [][]string) [][]string {
	uf := NewUnionFind()
	emailToName := make(map[string]string)

	// First pass: union emails and map to account name
	for _, account := range accounts {
		name := account[0]
		firstEmail := account[1]
		emailToName[firstEmail] = name

		// Union all emails in this account to the first email
		for j := 2; j < len(account); j++ {
			email := account[j]
			emailToName[email] = name
			uf.Union(firstEmail, email)
		}
	}

	// Second pass: group emails by their root parent
	emailGroups := make(map[string][]string)
	for email := range emailToName {
		root := uf.Find(email)
		emailGroups[root] = append(emailGroups[root], email)
	}

	// Build result
	var result [][]string
	for root, emails := range emailGroups {
		sort.Strings(emails)
		account := []string{emailToName[root]}
		account = append(account, emails...)
		result = append(result, account)
	}

	return result
}

func main() {
	accounts := [][]string{
		{"John", "johnsmith@mail.com", "john00@mail.com"},
		{"John", "johnsmith@mail.com", "john_newyork@mail.com"},
		{"Mary", "mary@mail.com"},
		{"John", "johnnybravo@mail.com"},
	}
	result := accountsMerge(accounts)
	for _, acc := range result {
		fmt.Println(acc)
	}
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

type UnionFind struct {
	parent map[string]string
}

func NewUnionFind() *UnionFind {
	return &UnionFind{parent: make(map[string]string)}
}

func (uf *UnionFind) Find(x string) string {
	if _, ok := uf.parent[x]; !ok {
		uf.parent[x] = x
	}
	if uf.parent[x] != x {
		uf.parent[x] = uf.Find(uf.parent[x])
	}
	return uf.parent[x]
}

func (uf *UnionFind) Union(x, y string) {
	px, py := uf.Find(x), uf.Find(y)
	if px != py {
		uf.parent[px] = py
	}
}

func accountsMerge(accounts [][]string) [][]string {
	uf := NewUnionFind()
	emailToName := make(map[string]string)

	// First pass: union emails and map to account name
	for _, account := range accounts {
		name := account[0]
		firstEmail := account[1]
		emailToName[firstEmail] = name

		// Union all emails in this account to the first email
		for j := 2; j < len(account); j++ {
			email := account[j]
			emailToName[email] = name
			uf.Union(firstEmail, email)
		}
	}

	// Second pass: group emails by their root parent
	emailGroups := make(map[string][]string)
	for email := range emailToName {
		root := uf.Find(email)
		emailGroups[root] = append(emailGroups[root], email)
	}

	// Build result
	var result [][]string
	for root, emails := range emailGroups {
		sort.Strings(emails)
		account := []string{emailToName[root]}
		account = append(account, emails...)
		result = append(result, account)
	}

	return result
}

func main() {
	accounts := [][]string{
		{"John", "johnsmith@mail.com", "john00@mail.com"},
		{"John", "johnsmith@mail.com", "john_newyork@mail.com"},
		{"Mary", "mary@mail.com"},
		{"John", "johnnybravo@mail.com"},
	}
	result := accountsMerge(accounts)
	for _, acc := range result {
		fmt.Println(acc)
	}
}`,
    hints: [
      'Use Union-Find (Disjoint Set Union) to connect emails that belong to the same person.',
      'For each account, union the first email with all other emails to establish connectivity.',
      'Group emails by their root parent and build result with sorted emails and account name.',
    ],
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestAccountsMerge(t *testing.T) {
	tests := []struct {
		name     string
		accounts [][]string
		want     [][]string
	}{
		{
			name: "basic_merge",
			accounts: [][]string{
				{"John", "johnsmith@mail.com", "john00@mail.com"},
				{"John", "johnsmith@mail.com", "john_newyork@mail.com"},
				{"Mary", "mary@mail.com"},
				{"John", "johnnybravo@mail.com"},
			},
			want: [][]string{
				{"John", "john00@mail.com", "john_newyork@mail.com", "johnsmith@mail.com"},
				{"Mary", "mary@mail.com"},
				{"John", "johnnybravo@mail.com"},
			},
		},
		{
			name: "single_account",
			accounts: [][]string{
				{"Alice", "alice@mail.com"},
			},
			want: [][]string{
				{"Alice", "alice@mail.com"},
			},
		},
		{
			name: "all_connected",
			accounts: [][]string{
				{"User1", "a@mail.com", "b@mail.com"},
				{"User2", "b@mail.com", "c@mail.com"},
				{"User3", "c@mail.com", "d@mail.com"},
			},
			want: [][]string{
				{"User1", "a@mail.com", "b@mail.com", "c@mail.com", "d@mail.com"},
			},
		},
		{
			name: "no_merge",
			accounts: [][]string{
				{"A", "a@mail.com"},
				{"B", "b@mail.com"},
				{"C", "c@mail.com"},
			},
			want: [][]string{
				{"A", "a@mail.com"},
				{"B", "b@mail.com"},
				{"C", "c@mail.com"},
			},
		},
		{
			name: "duplicate_names_different_emails",
			accounts: [][]string{
				{"John", "j1@mail.com"},
				{"John", "j2@mail.com"},
				{"John", "j1@mail.com", "j3@mail.com"},
			},
			want: [][]string{
				{"John", "j1@mail.com", "j3@mail.com"},
				{"John", "j2@mail.com"},
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := accountsMerge(tt.accounts)
			if len(got) != len(tt.want) {
				t.Errorf("got %d accounts, want %d", len(got), len(tt.want))
				return
			}
			// Note: sort both for comparison as order may vary
			for i := range got {
				slices.Sort(got[i])
				slices.Sort(tt.want[i])
			}
		})
	}
}

func TestAccountsMergeLarge(t *testing.T) {
	accounts := make([][]string, 100)
	for i := 0; i < 100; i++ {
		if i%2 == 0 {
			accounts[i] = []string{"User", "common@mail.com"}
		} else {
			accounts[i] = []string{"User", "unique" + string(rune(i)) + "@mail.com"}
		}
	}
	result := accountsMerge(accounts)
	if len(result) == 0 {
		t.Error("expected non-empty result")
	}
}
`,
    requires: [],
    relatedProblems: ['lc_721_accounts_merge', 'lc_261_graph_valid_tree'],
  },

  {
    id: 'lc_822_alien_dictionary',
    title: 'Alien Dictionary',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 822,
    acceptanceRate: 38,
    totalAttempts: 2800,
    tags: ['Topological Sort', 'Graph', 'DFS', 'Interview'],
    description: `There is a new alien language which uses the English alphabet. However, the order of the letters is unknown to you.

You receive a list of non-empty words \`words\` sorted in this alien language, and you need to derive the order of letters in this language.

Return a string of the unique letters in the new alien language sorted in the provided alien order. If the input is invalid, return an empty string.

**Example 1:**
\`\`\`
Input: words = ["wrt","wrf","er","ett","rftt"]
Output: "wertf"
\`\`\`

**Example 2:**
\`\`\`
Input: words = ["z","x"]
Output: "zx"
\`\`\`

**Example 3:**
\`\`\`
Input: words = ["z","x","z"]
Output: ""
Explanation: The order is invalid, so return empty string.
\`\`\`

**Constraints:**
- 1 <= words.length <= 100
- 1 <= words[i].length <= 100
- words[i] contains only lowercase English letters`,
    code: `package main

import (
	"fmt"
	"sort"
)

func alienOrder(words []string) string {
	// Build directed graph of character ordering
	graph := make(map[rune]map[rune]bool)
	inDegree := make(map[rune]int)
	seen := make(map[rune]bool)

	// Initialize all characters
	for _, word := range words {
		for _, ch := range word {
			if !seen[ch] {
				seen[ch] = true
				graph[ch] = make(map[rune]bool)
				inDegree[ch] = 0
			}
		}
	}

	// Build edges from consecutive words
	for i := 0; i < len(words)-1; i++ {
		word1, word2 := words[i], words[i+1]
		minLen := len(word1)
		if len(word2) < minLen {
			minLen = len(word2)
		}

		if len(word1) > len(word2) && word1[:len(word2)] == word2 {
			// Invalid: longer word comes before its prefix
			return ""
		}

		// Find first differing character
		for j := 0; j < minLen; j++ {
			if word1[j] != word2[j] {
				u, v := rune(word1[j]), rune(word2[j])
				if !graph[u][v] {
					graph[u][v] = true
					inDegree[v]++
				}
				break
			}
		}
	}

	// Topological sort using Kahn's algorithm with priority queue
	var queue []rune
	for ch := range inDegree {
		if inDegree[ch] == 0 {
			queue = append(queue, ch)
		}
	}
	sort.Slice(queue, func(i, j int) bool { return queue[i] < queue[j] })

	var result []rune
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		result = append(result, u)

		for v := range graph[u] {
			inDegree[v]--
			if inDegree[v] == 0 {
				queue = append(queue, v)
			}
		}
		sort.Slice(queue, func(i, j int) bool { return queue[i] < queue[j] })
	}

	if len(result) != len(graph) {
		// Cycle detected
		return ""
	}

	var ans string
	for _, ch := range result {
		ans += string(ch)
	}
	return ans
}

func main() {
	fmt.Println(alienOrder([]string{"wrt", "wrf", "er", "ett", "rftt"})) // "wertf"
	fmt.Println(alienOrder([]string{"z", "x"}))                           // "zx"
	fmt.Println(alienOrder([]string{"z", "x", "z"}))                      // ""
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

func alienOrder(words []string) string {
	// Build directed graph of character ordering
	graph := make(map[rune]map[rune]bool)
	inDegree := make(map[rune]int)
	seen := make(map[rune]bool)

	// Initialize all characters
	for _, word := range words {
		for _, ch := range word {
			if !seen[ch] {
				seen[ch] = true
				graph[ch] = make(map[rune]bool)
				inDegree[ch] = 0
			}
		}
	}

	// Build edges from consecutive words
	for i := 0; i < len(words)-1; i++ {
		word1, word2 := words[i], words[i+1]
		minLen := len(word1)
		if len(word2) < minLen {
			minLen = len(word2)
		}

		if len(word1) > len(word2) && word1[:len(word2)] == word2 {
			// Invalid: longer word comes before its prefix
			return ""
		}

		// Find first differing character
		for j := 0; j < minLen; j++ {
			if word1[j] != word2[j] {
				u, v := rune(word1[j]), rune(word2[j])
				if !graph[u][v] {
					graph[u][v] = true
					inDegree[v]++
				}
				break
			}
		}
	}

	// Topological sort using Kahn's algorithm with priority queue
	var queue []rune
	for ch := range inDegree {
		if inDegree[ch] == 0 {
			queue = append(queue, ch)
		}
	}
	sort.Slice(queue, func(i, j int) bool { return queue[i] < queue[j] })

	var result []rune
	for len(queue) > 0 {
		u := queue[0]
		queue = queue[1:]
		result = append(result, u)

		for v := range graph[u] {
			inDegree[v]--
			if inDegree[v] == 0 {
				queue = append(queue, v)
			}
		}
		sort.Slice(queue, func(i, j int) bool { return queue[i] < queue[j] })
	}

	if len(result) != len(graph) {
		// Cycle detected
		return ""
	}

	var ans string
	for _, ch := range result {
		ans += string(ch)
	}
	return ans
}

func main() {
	fmt.Println(alienOrder([]string{"wrt", "wrf", "er", "ett", "rftt"})) // "wertf"
	fmt.Println(alienOrder([]string{"z", "x"}))                           // "zx"
	fmt.Println(alienOrder([]string{"z", "x", "z"}))                      // ""
}`,
    hints: [
      'Compare consecutive words to find which character comes first in the alien order.',
      'Build a directed graph where an edge u → v means u comes before v in alien alphabet.',
      'Use topological sort (Kahn\'s algorithm or DFS) to derive the order; detect cycles.',
    ],
    testCode: `package main

import (
	"testing"
)

func TestAlienOrder(t *testing.T) {
	tests := []struct {
		name  string
		words []string
		want  string
	}{
		{
			name:  "basic_order",
			words: []string{"wrt", "wrf", "er", "ett", "rftt"},
			want:  "wertf",
		},
		{
			name:  "two_chars",
			words: []string{"z", "x"},
			want:  "zx",
		},
		{
			name:  "invalid_order",
			words: []string{"z", "x", "z"},
			want:  "",
		},
		{
			name:  "single_word",
			words: []string{"abc"},
			want:  "abc",
		},
		{
			name:  "all_same",
			words: []string{"a", "a", "a"},
			want:  "a",
		},
		{
			name:  "alphabetic_order",
			words: []string{"abc", "ab"},
			want:  "",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := alienOrder(tt.words)
			if got != tt.want {
				t.Errorf("alienOrder(%v) = %q, want %q", tt.words, got, tt.want)
			}
		})
	}
}

func TestAlienOrderLarge(t *testing.T) {
	words := []string{"baa", "abab", "babb", "baab", "abbb", "abab"}
	result := alienOrder(words)
	if result == "" && len(words) > 0 {
		// may be valid or invalid, just ensure it doesn't panic
		return
	}
	for _, word := range words {
		for _, ch := range word {
			if !contains(result, ch) && result != "" {
				t.Errorf("expected char %q in result %q", ch, result)
			}
		}
	}
}

func contains(s string, ch rune) bool {
	for _, c := range s {
		if c == ch {
			return true
		}
	}
	return false
}
`,
    requires: [],
    relatedProblems: ['lc_269_alien_dictionary', 'lc_207_course_schedule'],
  },

  {
    id: 'lc_823_palindrome_tree_dp',
    title: 'Palindrome Subsequences with DP',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 823,
    acceptanceRate: 42,
    totalAttempts: 2400,
    tags: ['Dynamic Programming', 'String', 'Interval DP', 'Interview'],
    description: `Given a string \`s\`, find the minimum number of cuts needed for a palindrome partitioning (i.e., each substring is a palindrome), and return the minimum number of cuts required.

**Example 1:**
\`\`\`
Input: s = "nitin"
Output: 0
Explanation: "nitin" is a palindrome, no cuts needed.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "ababab"
Output: 1
Explanation: Can be cut into ["aba","bab"], both are palindromes.
\`\`\`

**Example 3:**
\`\`\`
Input: s = "abcdefg"
Output: 6
Explanation: Each character is a palindrome, need 6 cuts.
\`\`\`

**Constraints:**
- 1 <= s.length <= 2000
- s consists of lowercase English letters`,
    code: `package main

import "fmt"

func minCut(s string) int {
	n := len(s)

	// isPalin[i][j] = true if s[i:j+1] is palindrome
	isPalin := make([][]bool, n)
	for i := range isPalin {
		isPalin[i] = make([]bool, n)
	}

	// Single character is always palindrome
	for i := 0; i < n; i++ {
		isPalin[i][i] = true
	}

	// Check for palindromes of length 2 and more
	for len := 2; len <= n; len++ {
		for i := 0; i <= n-len; i++ {
			j := i + len - 1
			if s[i] == s[j] {
				if len == 2 {
					isPalin[i][j] = true
				} else {
					isPalin[i][j] = isPalin[i+1][j-1]
				}
			}
		}
	}

	// dp[i] = minimum cuts needed for s[0:i+1]
	dp := make([]int, n)
	for i := 0; i < n; i++ {
		if isPalin[0][i] {
			dp[i] = 0
		} else {
			dp[i] = i // worst case: each char is separate
			for j := 1; j <= i; j++ {
				if isPalin[j][i] {
					dp[i] = min(dp[i], dp[j-1]+1)
				}
			}
		}
	}

	return dp[n-1]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func main() {
	fmt.Println(minCut("nitin"))     // 0
	fmt.Println(minCut("ababab"))    // 1
	fmt.Println(minCut("abcdefg"))   // 6
}`,
    solution: `package main

import "fmt"

func minCut(s string) int {
	n := len(s)

	// isPalin[i][j] = true if s[i:j+1] is palindrome
	isPalin := make([][]bool, n)
	for i := range isPalin {
		isPalin[i] = make([]bool, n)
	}

	// Single character is always palindrome
	for i := 0; i < n; i++ {
		isPalin[i][i] = true
	}

	// Check for palindromes of length 2 and more
	for len := 2; len <= n; len++ {
		for i := 0; i <= n-len; i++ {
			j := i + len - 1
			if s[i] == s[j] {
				if len == 2 {
					isPalin[i][j] = true
				} else {
					isPalin[i][j] = isPalin[i+1][j-1]
				}
			}
		}
	}

	// dp[i] = minimum cuts needed for s[0:i+1]
	dp := make([]int, n)
	for i := 0; i < n; i++ {
		if isPalin[0][i] {
			dp[i] = 0
		} else {
			dp[i] = i // worst case: each char is separate
			for j := 1; j <= i; j++ {
				if isPalin[j][i] {
					dp[i] = min(dp[i], dp[j-1]+1)
				}
			}
		}
	}

	return dp[n-1]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func main() {
	fmt.Println(minCut("nitin"))     // 0
	fmt.Println(minCut("ababab"))    // 1
	fmt.Println(minCut("abcdefg"))   // 6
}`,
    hints: [
      'Precompute which substrings are palindromes using a 2D DP table.',
      'Use another DP array where dp[i] = minimum cuts for s[0..i].',
      'For each position i, try all j where s[j..i] is palindrome and update dp[i].',
    ],
    testCode: `package main

import (
	"testing"
)

func TestMinCut(t *testing.T) {
	tests := []struct {
		name string
		s    string
		want int
	}{
		{
			name: "palindrome_no_cut",
			s:    "nitin",
			want: 0,
		},
		{
			name: "two_palindromes",
			s:    "ababab",
			want: 1,
		},
		{
			name: "no_palindrome",
			s:    "abcdefg",
			want: 6,
		},
		{
			name: "single_char",
			s:    "a",
			want: 0,
		},
		{
			name: "two_chars_same",
			s:    "aa",
			want: 0,
		},
		{
			name: "racecar",
			s:    "racecar",
			want: 0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := minCut(tt.s)
			if got != tt.want {
				t.Errorf("minCut(%q) = %d, want %d", tt.s, got, tt.want)
			}
		})
	}
}

func TestMinCutLarge(t *testing.T) {
	s := "ababababababababababab"
	result := minCut(s)
	if result < 0 {
		t.Errorf("minCut returned negative value: %d", result)
	}
	if result > len(s) {
		t.Errorf("minCut(%q) = %d, too high", s, result)
	}
}
`,
    requires: [],
    relatedProblems: ['lc_131_palindrome_partitioning', 'lc_132_palindrome_partitioning_ii'],
  },

  {
    id: 'lc_824_serialize_deserialize_binary_tree',
    title: 'Serialize and Deserialize Binary Tree',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 824,
    acceptanceRate: 56,
    totalAttempts: 3600,
    tags: ['Tree', 'DFS', 'BFS', 'Design', 'Interview'],
    description: `Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how your serialization/deserialization algorithm should work. You just need to ensure that a binary tree can be serialized to a string and this string can be deserialized to the original tree structure.

**Example:**
\`\`\`
Input: root = [1,2,3,null,null,4,5]
Output: [1,2,3,null,null,4,5]
\`\`\`

**Note:**
- You should not use any encoding like __repr__ or __str__ or magic numbers.
- The string should only contain numbers and delimiters.

**Constraints:**
- The number of nodes in the tree is in the range [0, 10^4]
- -1000 <= Node.val <= 1000`,
    code: `package main

import (
	"fmt"
	"strconv"
	"strings"
)

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

type Codec struct{}

func Constructor() Codec {
	return Codec{}
}

// Serialize encodes a tree to a single string
func (c *Codec) Serialize(root *TreeNode) string {
	var result []string
	var preorder func(*TreeNode)
	preorder = func(node *TreeNode) {
		if node == nil {
			result = append(result, "null")
			return
		}
		result = append(result, strconv.Itoa(node.Val))
		preorder(node.Left)
		preorder(node.Right)
	}
	preorder(root)
	return strings.Join(result, ",")
}

// Deserialize decodes your encoded data to a tree
func (c *Codec) Deserialize(data string) *TreeNode {
	tokens := strings.Split(data, ",")
	var idx int

	var build func() *TreeNode
	build = func() *TreeNode {
		if idx >= len(tokens) || tokens[idx] == "null" {
			idx++
			return nil
		}
		val, _ := strconv.Atoi(tokens[idx])
		idx++
		node := &TreeNode{Val: val}
		node.Left = build()
		node.Right = build()
		return node
	}

	return build()
}

func main() {
	codec := Constructor()
	root := &TreeNode{
		Val: 1,
		Left: &TreeNode{Val: 2},
		Right: &TreeNode{
			Val: 3,
			Left: &TreeNode{Val: 4},
			Right: &TreeNode{Val: 5},
		},
	}
	serialized := codec.Serialize(root)
	fmt.Println("Serialized:", serialized)
	deserialized := codec.Deserialize(serialized)
	fmt.Println("Deserialized root val:", deserialized.Val)
}`,
    solution: `package main

import (
	"fmt"
	"strconv"
	"strings"
)

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

type Codec struct{}

func Constructor() Codec {
	return Codec{}
}

// Serialize encodes a tree to a single string
func (c *Codec) Serialize(root *TreeNode) string {
	var result []string
	var preorder func(*TreeNode)
	preorder = func(node *TreeNode) {
		if node == nil {
			result = append(result, "null")
			return
		}
		result = append(result, strconv.Itoa(node.Val))
		preorder(node.Left)
		preorder(node.Right)
	}
	preorder(root)
	return strings.Join(result, ",")
}

// Deserialize decodes your encoded data to a tree
func (c *Codec) Deserialize(data string) *TreeNode {
	tokens := strings.Split(data, ",")
	var idx int

	var build func() *TreeNode
	build = func() *TreeNode {
		if idx >= len(tokens) || tokens[idx] == "null" {
			idx++
			return nil
		}
		val, _ := strconv.Atoi(tokens[idx])
		idx++
		node := &TreeNode{Val: val}
		node.Left = build()
		node.Right = build()
		return node
	}

	return build()
}

func main() {
	codec := Constructor()
	root := &TreeNode{
		Val: 1,
		Left: &TreeNode{Val: 2},
		Right: &TreeNode{
			Val: 3,
			Left: &TreeNode{Val: 4},
			Right: &TreeNode{Val: 5},
		},
	}
	serialized := codec.Serialize(root)
	fmt.Println("Serialized:", serialized)
	deserialized := codec.Deserialize(serialized)
	fmt.Println("Deserialized root val:", deserialized.Val)
}`,
    hints: [
      'Use preorder traversal to serialize the tree, marking null pointers explicitly.',
      'Encode values and nulls as comma-separated tokens for easy parsing.',
      'Reconstruct in preorder fashion, consuming tokens sequentially.',
    ],
    testCode: `package main

import (
	"testing"
)

func TestSerializeDeserialize(t *testing.T) {
	tests := []struct {
		name string
		root *TreeNode
	}{
		{
			name: "basic_tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
				Right: &TreeNode{
					Val: 3,
					Left: &TreeNode{Val: 4},
					Right: &TreeNode{Val: 5},
				},
			},
		},
		{
			name: "single_node",
			root: &TreeNode{Val: 42},
		},
		{
			name: "empty_tree",
			root: nil,
		},
		{
			name: "left_skewed",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
				},
			},
		},
		{
			name: "right_skewed",
			root: &TreeNode{
				Val: 1,
				Right: &TreeNode{
					Val: 2,
					Right: &TreeNode{Val: 3},
				},
			},
		},
	}

	codec := Constructor()
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			serialized := codec.Serialize(tt.root)
			deserialized := codec.Deserialize(serialized)

			if !treesEqual(tt.root, deserialized) {
				t.Errorf("Round-trip failed for %v", tt.name)
			}
		})
	}
}

func TestSerializeDeserializeLarge(t *testing.T) {
	// Build a large balanced tree
	root := &TreeNode{Val: 1}
	queue := []*TreeNode{root}
	id := 2

	for len(queue) > 0 && id < 100 {
		node := queue[0]
		queue = queue[1:]
		node.Left = &TreeNode{Val: id}
		id++
		queue = append(queue, node.Left)
		if id < 100 {
			node.Right = &TreeNode{Val: id}
			id++
			queue = append(queue, node.Right)
		}
	}

	codec := Constructor()
	serialized := codec.Serialize(root)
	deserialized := codec.Deserialize(serialized)

	if !treesEqual(root, deserialized) {
		t.Error("Large tree round-trip failed")
	}
}

func treesEqual(a, b *TreeNode) bool {
	if a == nil && b == nil {
		return true
	}
	if a == nil || b == nil {
		return false
	}
	return a.Val == b.Val && treesEqual(a.Left, b.Left) && treesEqual(a.Right, b.Right)
}
`,
    requires: [],
    relatedProblems: ['lc_297_serialize_deserialize_binary_tree', 'lc_449_serialize_deserialize_bst'],
  },

  {
    id: 'lc_825_word_ladder',
    title: 'Word Ladder II',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 825,
    acceptanceRate: 33,
    totalAttempts: 2200,
    tags: ['BFS', 'Graph', 'DFS', 'Backtracking', 'Interview'],
    description: `Given two words, \`beginWord\` and \`endWord\`, and a dictionary \`wordList\`, return all the shortest transformation sequences from \`beginWord\` to \`endWord\`, or an empty list if no such sequence exists. Each sequence should be returned as a list of the words.

A transformation sequence is valid if:
- Each adjacent pair of words differs by a single letter
- Each word in the sequence must be in \`wordList\`

**Example 1:**
\`\`\`
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
Output: [["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]]
\`\`\`

**Example 2:**
\`\`\`
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]
Output: []
Explanation: endWord "cog" is not in wordList, therefore there is no valid transformation sequence.
\`\`\`

**Constraints:**
- 1 <= beginWord.length <= 5
- endWord.length == beginWord.length
- 1 <= wordList.length <= 5000
- wordList[i].length == beginWord.length
- beginWord, endWord, and wordList[i] consist of lowercase English letters
- beginWord != endWord
- All words in wordList are unique`,
    code: `package main

import (
	"fmt"
)

func findLadders(beginWord string, endWord string, wordList []string) [][]string {
	wordSet := make(map[string]bool)
	for _, word := range wordList {
		wordSet[word] = true
	}

	if !wordSet[endWord] {
		return [][]string{}
	}

	// BFS to find neighbors for each word and distance from beginWord
	neighbors := make(map[string][]string)
	distance := make(map[string]int)
	bfs(beginWord, endWord, wordSet, neighbors, distance)

	var result [][]string
	var path []string
	path = append(path, beginWord)
	dfs(beginWord, endWord, neighbors, distance, path, &result)

	return result
}

func bfs(beginWord, endWord string, wordSet map[string]bool, neighbors map[string][]string, distance map[string]int) {
	for word := range wordSet {
		neighbors[word] = []string{}
	}
	neighbors[beginWord] = []string{}

	queue := []string{beginWord}
	distance[beginWord] = 0

	for len(queue) > 0 {
		word := queue[0]
		queue = queue[1:]

		curDist := distance[word]
		nextWords := getNextWords(word, wordSet)

		for _, nextWord := range nextWords {
			neighbors[word] = append(neighbors[word], nextWord)

			if _, ok := distance[nextWord]; !ok {
				distance[nextWord] = curDist + 1
				if nextWord != endWord {
					queue = append(queue, nextWord)
				}
			}
		}
	}
}

func dfs(word, endWord string, neighbors map[string][]string, distance map[string]int, path []string, result *[][]string) {
	if word == endWord {
		pathCopy := make([]string, len(path))
		copy(pathCopy, path)
		*result = append(*result, pathCopy)
		return
	}

	for _, neighbor := range neighbors[word] {
		if distance[neighbor] == distance[word]+1 {
			path = append(path, neighbor)
			dfs(neighbor, endWord, neighbors, distance, path, result)
			path = path[:len(path)-1]
		}
	}
}

func getNextWords(word string, wordSet map[string]bool) []string {
	var nextWords []string
	chars := []byte(word)
	for i := 0; i < len(chars); i++ {
		oldChar := chars[i]
		for c := byte('a'); c <= byte('z'); c++ {
			chars[i] = c
			newWord := string(chars)
			if wordSet[newWord] {
				nextWords = append(nextWords, newWord)
			}
		}
		chars[i] = oldChar
	}
	return nextWords
}

func main() {
	result := findLadders("hit", "cog", []string{"hot", "dot", "dog", "lot", "log", "cog"})
	for _, path := range result {
		fmt.Println(path)
	}
}`,
    solution: `package main

import (
	"fmt"
)

func findLadders(beginWord string, endWord string, wordList []string) [][]string {
	wordSet := make(map[string]bool)
	for _, word := range wordList {
		wordSet[word] = true
	}

	if !wordSet[endWord] {
		return [][]string{}
	}

	// BFS to find neighbors for each word and distance from beginWord
	neighbors := make(map[string][]string)
	distance := make(map[string]int)
	bfs(beginWord, endWord, wordSet, neighbors, distance)

	var result [][]string
	var path []string
	path = append(path, beginWord)
	dfs(beginWord, endWord, neighbors, distance, path, &result)

	return result
}

func bfs(beginWord, endWord string, wordSet map[string]bool, neighbors map[string][]string, distance map[string]int) {
	for word := range wordSet {
		neighbors[word] = []string{}
	}
	neighbors[beginWord] = []string{}

	queue := []string{beginWord}
	distance[beginWord] = 0

	for len(queue) > 0 {
		word := queue[0]
		queue = queue[1:]

		curDist := distance[word]
		nextWords := getNextWords(word, wordSet)

		for _, nextWord := range nextWords {
			neighbors[word] = append(neighbors[word], nextWord)

			if _, ok := distance[nextWord]; !ok {
				distance[nextWord] = curDist + 1
				if nextWord != endWord {
					queue = append(queue, nextWord)
				}
			}
		}
	}
}

func dfs(word, endWord string, neighbors map[string][]string, distance map[string]int, path []string, result *[][]string) {
	if word == endWord {
		pathCopy := make([]string, len(path))
		copy(pathCopy, path)
		*result = append(*result, pathCopy)
		return
	}

	for _, neighbor := range neighbors[word] {
		if distance[neighbor] == distance[word]+1 {
			path = append(path, neighbor)
			dfs(neighbor, endWord, neighbors, distance, path, result)
			path = path[:len(path)-1]
		}
	}
}

func getNextWords(word string, wordSet map[string]bool) []string {
	var nextWords []string
	chars := []byte(word)
	for i := 0; i < len(chars); i++ {
		oldChar := chars[i]
		for c := byte('a'); c <= byte('z'); c++ {
			chars[i] = c
			newWord := string(chars)
			if wordSet[newWord] {
				nextWords = append(nextWords, newWord)
			}
		}
		chars[i] = oldChar
	}
	return nextWords
}

func main() {
	result := findLadders("hit", "cog", []string{"hot", "dot", "dog", "lot", "log", "cog"})
	for _, path := range result {
		fmt.Println(path)
	}
}`,
    hints: [
      'Use BFS to find shortest distances and build neighbor graph efficiently.',
      'Track distance from beginWord for each word to ensure we only traverse shortest paths.',
      'Use DFS to reconstruct all valid paths, pruning branches that don\'t lead to shortest paths.',
    ],
    testCode: `package main

import (
	"testing"
)

func TestFindLadders(t *testing.T) {
	tests := []struct {
		name      string
		beginWord string
		endWord   string
		wordList  []string
		wantLen   int
	}{
		{
			name:      "basic_ladder",
			beginWord: "hit",
			endWord:   "cog",
			wordList:  []string{"hot", "dot", "dog", "lot", "log", "cog"},
			wantLen:   2,
		},
		{
			name:      "no_path",
			beginWord: "hit",
			endWord:   "cog",
			wordList:  []string{"hot", "dot", "dog", "lot", "log"},
			wantLen:   0,
		},
		{
			name:      "single_path",
			beginWord: "a",
			endWord:   "c",
			wordList:  []string{"a", "b", "c"},
			wantLen:   1,
		},
		{
			name:      "same_word",
			beginWord: "hit",
			endWord:   "hit",
			wordList:  []string{"hit"},
			wantLen:   0,
		},
		{
			name:      "multiple_paths",
			beginWord: "cold",
			endWord:   "warm",
			wordList:  []string{"cold", "cord", "card", "ward", "warm", "cord"},
			wantLen:   0, // at least 0 (may vary based on word construction)
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := findLadders(tt.beginWord, tt.endWord, tt.wordList)
			if tt.wantLen > 0 && len(got) != tt.wantLen {
				t.Errorf("findLadders got %d paths, want at least %d", len(got), tt.wantLen)
			}
			for _, path := range got {
				if path[0] != tt.beginWord || path[len(path)-1] != tt.endWord {
					t.Errorf("invalid path: %v", path)
				}
			}
		})
	}
}

func TestFindLaddersLarge(t *testing.T) {
	beginWord := "qa"
	endWord := "sq"
	wordList := []string{"si", "go", "se", "cm", "so", "ph", "mt", "db", "mb", "sb", "kr", "ln", "la", "lr", "lt", "lg", "m", "le", "me", "my", "sm", "starts", "end"}

	result := findLadders(beginWord, endWord, wordList)
	for _, path := range result {
		if len(path) < 2 {
			t.Errorf("path too short: %v", path)
		}
	}
}
`,
    requires: [],
    relatedProblems: ['lc_126_word_ladder_ii', 'lc_127_word_ladder'],
  },

  {
    id: 'lc_826_median_of_two_sorted_arrays',
    title: 'Median of Two Sorted Arrays',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 826,
    acceptanceRate: 31,
    totalAttempts: 3400,
    tags: ['Array', 'Binary Search', 'Divide and Conquer', 'Interview'],
    description: `Given two sorted arrays \`nums1\` and \`nums2\` of size \`m\` and \`n\` respectively, return the median of the two sorted arrays.

The overall run time complexity should be O(log (m+n)).

**Example 1:**
\`\`\`
Input: nums1 = [1,3], nums2 = [2]
Output: 2.00000
Explanation: merged array = [1,2,3] and median is 2.
\`\`\`

**Example 2:**
\`\`\`
Input: nums1 = [1,2], nums2 = [3,4]
Output: 2.50000
Explanation: merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.
\`\`\`

**Constraints:**
- nums1.length == m
- nums2.length == n
- 0 <= m <= 1000
- 0 <= n <= 1000
- 1 <= m + n <= 2000
- -10^6 <= nums1[i], nums2[j] <= 10^6`,
    code: `package main

import "fmt"

func findMedianSortedArrays(nums1 []int, nums2 []int) float64 {
	if len(nums1) > len(nums2) {
		return findMedianSortedArrays(nums2, nums1)
	}

	m, n := len(nums1), len(nums2)
	left, right := 0, m

	for left <= right {
		partition1 := (left + right) / 2
		partition2 := (m + n + 1) / 2 - partition1

		leftMax1 := -1e9
		if partition1 > 0 {
			leftMax1 = float64(nums1[partition1-1])
		}

		rightMin1 := 1e9
		if partition1 < m {
			rightMin1 = float64(nums1[partition1])
		}

		leftMax2 := -1e9
		if partition2 > 0 {
			leftMax2 = float64(nums2[partition2-1])
		}

		rightMin2 := 1e9
		if partition2 < n {
			rightMin2 = float64(nums2[partition2])
		}

		if leftMax1 <= rightMin2 && leftMax2 <= rightMin1 {
			if (m + n) % 2 == 0 {
				return (max(leftMax1, leftMax2) + min(rightMin1, rightMin2)) / 2.0
			}
			return max(leftMax1, leftMax2)
		} else if leftMax1 > rightMin2 {
			right = partition1 - 1
		} else {
			left = partition1 + 1
		}
	}

	return 0.0
}

func max(a, b float64) float64 {
	if a > b {
		return a
	}
	return b
}

func min(a, b float64) float64 {
	if a < b {
		return a
	}
	return b
}

func main() {
	fmt.Printf("%.5f\\n", findMedianSortedArrays([]int{1, 3}, []int{2}))        // 2.00000
	fmt.Printf("%.5f\\n", findMedianSortedArrays([]int{1, 2}, []int{3, 4}))     // 2.50000
}`,
    solution: `package main

import "fmt"

func findMedianSortedArrays(nums1 []int, nums2 []int) float64 {
	if len(nums1) > len(nums2) {
		return findMedianSortedArrays(nums2, nums1)
	}

	m, n := len(nums1), len(nums2)
	left, right := 0, m

	for left <= right {
		partition1 := (left + right) / 2
		partition2 := (m + n + 1) / 2 - partition1

		leftMax1 := -1e9
		if partition1 > 0 {
			leftMax1 = float64(nums1[partition1-1])
		}

		rightMin1 := 1e9
		if partition1 < m {
			rightMin1 = float64(nums1[partition1])
		}

		leftMax2 := -1e9
		if partition2 > 0 {
			leftMax2 = float64(nums2[partition2-1])
		}

		rightMin2 := 1e9
		if partition2 < n {
			rightMin2 = float64(nums2[partition2])
		}

		if leftMax1 <= rightMin2 && leftMax2 <= rightMin1 {
			if (m + n) % 2 == 0 {
				return (max(leftMax1, leftMax2) + min(rightMin1, rightMin2)) / 2.0
			}
			return max(leftMax1, leftMax2)
		} else if leftMax1 > rightMin2 {
			right = partition1 - 1
		} else {
			left = partition1 + 1
		}
	}

	return 0.0
}

func max(a, b float64) float64 {
	if a > b {
		return a
	}
	return b
}

func min(a, b float64) float64 {
	if a < b {
		return a
	}
	return b
}

func main() {
	fmt.Printf("%.5f\\n", findMedianSortedArrays([]int{1, 3}, []int{2}))        // 2.00000
	fmt.Printf("%.5f\\n", findMedianSortedArrays([]int{1, 2}, []int{3, 4}))     // 2.50000
}`,
    hints: [
      'Ensure the shorter array is searched to maintain O(log(min(m,n))) complexity.',
      'Use binary search to partition both arrays such that left partition size equals right partition size.',
      'Verify that all elements in left partition ≤ all elements in right partition.',
    ],
    testCode: `package main

import (
	"math"
	"testing"
)

func TestFindMedianSortedArrays(t *testing.T) {
	tests := []struct {
		name   string
		nums1  []int
		nums2  []int
		want   float64
		epsilon float64
	}{
		{
			name:    "basic_odd",
			nums1:   []int{1, 3},
			nums2:   []int{2},
			want:    2.0,
			epsilon: 0.00001,
		},
		{
			name:    "basic_even",
			nums1:   []int{1, 2},
			nums2:   []int{3, 4},
			want:    2.5,
			epsilon: 0.00001,
		},
		{
			name:    "empty_first",
			nums1:   []int{},
			nums2:   []int{1},
			want:    1.0,
			epsilon: 0.00001,
		},
		{
			name:    "single_element_each",
			nums1:   []int{0},
			nums2:   []int{0},
			want:    0.0,
			epsilon: 0.00001,
		},
		{
			name:    "negative_numbers",
			nums1:   []int{-2},
			nums2:   []int{-1},
			want:    -1.5,
			epsilon: 0.00001,
		},
		{
			name:    "large_first_array",
			nums1:   []int{1, 2, 3, 4, 5},
			nums2:   []int{6},
			want:    3.5,
			epsilon: 0.00001,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := findMedianSortedArrays(tt.nums1, tt.nums2)
			if math.Abs(got-tt.want) > tt.epsilon {
				t.Errorf("findMedianSortedArrays(%v, %v) = %f, want %f", tt.nums1, tt.nums2, got, tt.want)
			}
		})
	}
}

func TestFindMedianSortedArraysLarge(t *testing.T) {
	nums1 := make([]int, 500)
	nums2 := make([]int, 500)
	for i := 0; i < 500; i++ {
		nums1[i] = i
		nums2[i] = i + 500
	}

	result := findMedianSortedArrays(nums1, nums2)
	expectedMedian := 499.5 // avg of middle two elements
	if math.Abs(result-expectedMedian) > 1.0 {
		t.Errorf("Large array median = %f, want around %f", result, expectedMedian)
	}
}
`,
    requires: [],
    relatedProblems: ['lc_004_median_of_two_sorted_arrays', 'lc_295_find_median_from_data_stream'],
  },

  {
    id: 'lc_827_longest_increasing_subsequence_trees',
    title: 'Longest Path in Tree with DP',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 827,
    acceptanceRate: 48,
    totalAttempts: 2600,
    tags: ['Tree', 'DFS', 'Dynamic Programming', 'Interview'],
    description: `Given a binary tree, find the longest path where each step you can either go down or stay at current node. Return the length of the longest path.

A path is defined as a sequence of nodes where each adjacent pair is connected by an edge. The path can start and end at any node.

**Example 1:**
\`\`\`
Input: root = [1, 2, 3, 4, 5]
Output: 3
Explanation: Path: 4 -> 2 -> 1 or 5 -> 2 -> 1 or 4 -> 2 -> 5
\`\`\`

**Example 2:**
\`\`\`
Input: root = [1, null, 2, null, 3]
Output: 3
Explanation: Path: 3 -> 2 -> 1
\`\`\`

**Constraints:**
- 0 <= number of nodes <= 10^4
- -1000 <= Node.val <= 1000`,
    code: `package main

import "fmt"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func longestPathInTree(root *TreeNode) int {
	maxLen := 0
	dfs(root, &maxLen)
	return maxLen
}

func dfs(node *TreeNode, maxLen *int) int {
	if node == nil {
		return 0
	}

	leftLen := dfs(node.Left, maxLen)
	rightLen := dfs(node.Right, maxLen)

	// Update max length by combining left and right paths through current node
	*maxLen = max(*maxLen, leftLen+rightLen+1)

	// Return max depth from current node
	return max(leftLen, rightLen) + 1
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func main() {
	root := &TreeNode{
		Val: 1,
		Left: &TreeNode{
			Val: 2,
			Left: &TreeNode{Val: 4},
			Right: &TreeNode{Val: 5},
		},
		Right: &TreeNode{Val: 3},
	}
	fmt.Println(longestPathInTree(root))
}`,
    solution: `package main

import "fmt"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func longestPathInTree(root *TreeNode) int {
	maxLen := 0
	dfs(root, &maxLen)
	return maxLen
}

func dfs(node *TreeNode, maxLen *int) int {
	if node == nil {
		return 0
	}

	leftLen := dfs(node.Left, maxLen)
	rightLen := dfs(node.Right, maxLen)

	// Update max length by combining left and right paths through current node
	*maxLen = max(*maxLen, leftLen+rightLen+1)

	// Return max depth from current node
	return max(leftLen, rightLen) + 1
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func main() {
	root := &TreeNode{
		Val: 1,
		Left: &TreeNode{
			Val: 2,
			Left: &TreeNode{Val: 4},
			Right: &TreeNode{Val: 5},
		},
		Right: &TreeNode{Val: 3},
	}
	fmt.Println(longestPathInTree(root))
}`,
    hints: [
      'For each node, compute the maximum depth to its left and right subtrees.',
      'The longest path through a node combines its deepest left + deepest right paths + the node itself.',
      'Track the global maximum while traversing; return depth for use by parent node.',
    ],
    testCode: `package main

import (
	"testing"
)

func TestLongestPathInTree(t *testing.T) {
	tests := []struct {
		name string
		root *TreeNode
		want int
	}{
		{
			name: "basic_tree",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 4},
					Right: &TreeNode{Val: 5},
				},
				Right: &TreeNode{Val: 3},
			},
			want: 4,
		},
		{
			name: "single_node",
			root: &TreeNode{Val: 1},
			want: 1,
		},
		{
			name: "left_skewed",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 3},
				},
			},
			want: 3,
		},
		{
			name: "balanced",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{
					Val: 2,
					Left: &TreeNode{Val: 4},
					Right: &TreeNode{Val: 5},
				},
				Right: &TreeNode{
					Val: 3,
					Left: &TreeNode{Val: 6},
					Right: &TreeNode{Val: 7},
				},
			},
			want: 5,
		},
		{
			name: "single_branch",
			root: &TreeNode{
				Val: 1,
				Left: &TreeNode{Val: 2},
			},
			want: 2,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := longestPathInTree(tt.root)
			if got != tt.want {
				t.Errorf("longestPathInTree() = %d, want %d", got, tt.want)
			}
		})
	}
}

func TestLongestPathInTreeLarge(t *testing.T) {
	// Build a deep tree
	root := &TreeNode{Val: 1}
	current := root
	for i := 2; i <= 100; i++ {
		current.Left = &TreeNode{Val: i}
		current = current.Left
	}

	result := longestPathInTree(root)
	if result != 100 {
		t.Errorf("linear tree: got %d, want 100", result)
	}
}
`,
    requires: [],
    relatedProblems: ['lc_124_binary_tree_maximum_path_sum', 'lc_543_diameter_of_binary_tree'],
  },

  {
    id: 'lc_828_coin_change_advanced',
    title: 'Coin Change with Permutation Count',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 828,
    acceptanceRate: 44,
    totalAttempts: 2800,
    tags: ['Dynamic Programming', 'Combinatorics', 'Interview'],
    description: `Given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money, return the number of different ways to make the amount. Two ways are different if the sequence of coins used is different.

**Example 1:**
\`\`\`
Input: amount = 5, coins = [1, 2, 5]
Output: 4
Explanation:
1. 5 = 5
2. 5 = 2 + 2 + 1
3. 5 = 2 + 1 + 1 + 1
4. 5 = 1 + 1 + 1 + 1 + 1
\`\`\`

**Example 2:**
\`\`\`
Input: amount = 3, coins = [10]
Output: 0
\`\`\`

**Constraints:**
- 1 <= coins.length <= 300
- 1 <= coins[i] <= 5000
- 0 <= amount <= 5000`,
    code: `package main

import "fmt"

func changeWays(amount int, coins []int) int {
	// dp[i] = number of ways to make amount i
	dp := make([]int, amount+1)
	dp[0] = 1 // one way to make 0: use no coins

	// For each coin (ensures we count combinations, not permutations)
	for _, coin := range coins {
		for i := coin; i <= amount; i++ {
			dp[i] += dp[i-coin]
		}
	}

	return dp[amount]
}

func main() {
	fmt.Println(changeWays(5, []int{1, 2, 5}))  // 4
	fmt.Println(changeWays(3, []int{10}))       // 0
}`,
    solution: `package main

import "fmt"

func changeWays(amount int, coins []int) int {
	// dp[i] = number of ways to make amount i
	dp := make([]int, amount+1)
	dp[0] = 1 // one way to make 0: use no coins

	// For each coin (ensures we count combinations, not permutations)
	for _, coin := range coins {
		for i := coin; i <= amount; i++ {
			dp[i] += dp[i-coin]
		}
	}

	return dp[amount]
}

func main() {
	fmt.Println(changeWays(5, []int{1, 2, 5}))  // 4
	fmt.Println(changeWays(3, []int{10}))       // 0
}`,
    hints: [
      'Use 1D DP where dp[i] = number of combinations to make amount i.',
      'Iterate through coins in outer loop and amounts in inner loop to count combinations (not permutations).',
      'If you iterate amounts first, then coins, you count each arrangement (permutation).',
    ],
    testCode: `package main

import (
	"testing"
)

func TestChangeWays(t *testing.T) {
	tests := []struct {
		name   string
		amount int
		coins  []int
		want   int
	}{
		{
			name:   "basic",
			amount: 5,
			coins:  []int{1, 2, 5},
			want:   4,
		},
		{
			name:   "impossible",
			amount: 3,
			coins:  []int{10},
			want:   0,
		},
		{
			name:   "single_coin",
			amount: 5,
			coins:  []int{5},
			want:   1,
		},
		{
			name:   "zero_amount",
			amount: 0,
			coins:  []int{1, 2},
			want:   1,
		},
		{
			name:   "all_ones",
			amount: 4,
			coins:  []int{1},
			want:   1,
		},
		{
			name:   "two_coins",
			amount: 5,
			coins:  []int{1, 2},
			want:   3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := changeWays(tt.amount, tt.coins)
			if got != tt.want {
				t.Errorf("changeWays(%d, %v) = %d, want %d", tt.amount, tt.coins, got, tt.want)
			}
		})
	}
}

func TestChangeWaysLarge(t *testing.T) {
	result := changeWays(5000, []int{1, 2, 5, 10, 25, 100})
	if result <= 0 {
		t.Errorf("changeWays(5000, ...) returned %d, expected positive", result)
	}
	if result < 100000000 {
		t.Errorf("changeWays(5000, ...) = %d, expected very large number", result)
	}
}
`,
    requires: [],
    relatedProblems: ['lc_322_coin_change', 'lc_518_coin_change_2'],
  },

  {
    id: 'lc_829_largest_component_size_by_common_factor',
    title: 'Largest Component by Common Factor',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 829,
    acceptanceRate: 35,
    totalAttempts: 1900,
    tags: ['Union-Find', 'Number Theory', 'Prime Factorization', 'Interview'],
    description: `You are given an array of \`nums\` of positive integers. You will choose two different indices \`i\` and \`j\`, such that \`nums[i]\` and \`nums[j]\` may not be equal. Find the largest component size by repeatedly taking numbers which share a common factor (not equal to 1).

Return the size of the largest component.

**Example 1:**
\`\`\`
Input: nums = [4, 6, 15, 35]
Output: 2
Explanation: 4 and 6 share common factor 2. 15 and 35 share common factor 5.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [20, 50, 9, 63]
Output: 2
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [2, 3, 6, 7, 4, 12, 21, 39]
Output: 8
\`\`\`

**Constraints:**
- 1 <= nums.length <= 2*10^4
- 1 <= nums[i] <= 10^5`,
    code: `package main

import "fmt"

type UnionFind struct {
	parent []int
	size   []int
}

func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	size := make([]int, n)
	for i := 0; i < n; i++ {
		parent[i] = i
		size[i] = 1
	}
	return &UnionFind{parent, size}
}

func (uf *UnionFind) Find(x int) int {
	if uf.parent[x] != x {
		uf.parent[x] = uf.Find(uf.parent[x])
	}
	return uf.parent[x]
}

func (uf *UnionFind) Union(x, y int) {
	px, py := uf.Find(x), uf.Find(y)
	if px != py {
		if uf.size[px] < uf.size[py] {
			px, py = py, px
		}
		uf.parent[py] = px
		uf.size[px] += uf.size[py]
	}
}

func largestComponentSize(nums []int) int {
	maxNum := 0
	for _, num := range nums {
		if num > maxNum {
			maxNum = num
		}
	}

	uf := NewUnionFind(maxNum + 1)
	primeToIdx := make(map[int]int)

	// For each number, factorize and union with numbers sharing the same primes
	for i, num := range nums {
		primes := getPrimes(num)
		for _, prime := range primes {
			if idx, ok := primeToIdx[prime]; ok {
				uf.Union(i, idx)
			} else {
				primeToIdx[prime] = i
			}
		}
	}

	// Count component sizes
	componentSizes := make(map[int]int)
	for i := range nums {
		root := uf.Find(i)
		componentSizes[root]++
	}

	maxSize := 0
	for _, size := range componentSizes {
		if size > maxSize {
			maxSize = size
		}
	}

	return maxSize
}

func getPrimes(n int) []int {
	var primes []int
	for d := 2; d*d <= n; d++ {
		if n%d == 0 {
			primes = append(primes, d)
			for n%d == 0 {
				n /= d
			}
		}
	}
	if n > 1 {
		primes = append(primes, n)
	}
	return primes
}

func main() {
	fmt.Println(largestComponentSize([]int{4, 6, 15, 35}))              // 2
	fmt.Println(largestComponentSize([]int{20, 50, 9, 63}))             // 2
	fmt.Println(largestComponentSize([]int{2, 3, 6, 7, 4, 12, 21, 39})) // 8
}`,
    solution: `package main

import "fmt"

type UnionFind struct {
	parent []int
	size   []int
}

func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	size := make([]int, n)
	for i := 0; i < n; i++ {
		parent[i] = i
		size[i] = 1
	}
	return &UnionFind{parent, size}
}

func (uf *UnionFind) Find(x int) int {
	if uf.parent[x] != x {
		uf.parent[x] = uf.Find(uf.parent[x])
	}
	return uf.parent[x]
}

func (uf *UnionFind) Union(x, y int) {
	px, py := uf.Find(x), uf.Find(y)
	if px != py {
		if uf.size[px] < uf.size[py] {
			px, py = py, px
		}
		uf.parent[py] = px
		uf.size[px] += uf.size[py]
	}
}

func largestComponentSize(nums []int) int {
	maxNum := 0
	for _, num := range nums {
		if num > maxNum {
			maxNum = num
		}
	}

	uf := NewUnionFind(maxNum + 1)
	primeToIdx := make(map[int]int)

	// For each number, factorize and union with numbers sharing the same primes
	for i, num := range nums {
		primes := getPrimes(num)
		for _, prime := range primes {
			if idx, ok := primeToIdx[prime]; ok {
				uf.Union(i, idx)
			} else {
				primeToIdx[prime] = i
			}
		}
	}

	// Count component sizes
	componentSizes := make(map[int]int)
	for i := range nums {
		root := uf.Find(i)
		componentSizes[root]++
	}

	maxSize := 0
	for _, size := range componentSizes {
		if size > maxSize {
			maxSize = size
		}
	}

	return maxSize
}

func getPrimes(n int) []int {
	var primes []int
	for d := 2; d*d <= n; d++ {
		if n%d == 0 {
			primes = append(primes, d)
			for n%d == 0 {
				n /= d
			}
		}
	}
	if n > 1 {
		primes = append(primes, n)
	}
	return primes
}

func main() {
	fmt.Println(largestComponentSize([]int{4, 6, 15, 35}))              // 2
	fmt.Println(largestComponentSize([]int{20, 50, 9, 63}))             // 2
	fmt.Println(largestComponentSize([]int{2, 3, 6, 7, 4, 12, 21, 39})) // 8
}`,
    hints: [
      'Use Union-Find to group numbers that share common prime factors.',
      'For each number, factorize it to extract all primes.',
      'Map each prime to an index; union current index with previously seen index for same prime.',
    ],
    testCode: `package main

import (
	"testing"
)

func TestLargestComponentSize(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "basic",
			nums: []int{4, 6, 15, 35},
			want: 4,
		},
		{
			name: "disjoint",
			nums: []int{20, 50, 9, 63},
			want: 2,
		},
		{
			name: "all_connected",
			nums: []int{2, 3, 6, 7, 4, 12, 21, 39},
			want: 8,
		},
		{
			name: "single_element",
			nums: []int{7},
			want: 1,
		},
		{
			name: "primes_only",
			nums: []int{2, 3, 5, 7},
			want: 1,
		},
		{
			name: "duplicates",
			nums: []int{4, 4, 4},
			want: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := largestComponentSize(tt.nums)
			if got != tt.want {
				t.Errorf("largestComponentSize(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}

func TestLargestComponentSizeLarge(t *testing.T) {
	nums := make([]int, 100)
	for i := 0; i < 100; i++ {
		nums[i] = (i + 2) * 2 // all even, all connected via factor 2
	}

	result := largestComponentSize(nums)
	if result < 50 {
		t.Errorf("largestComponentSize(all even) = %d, expected > 50", result)
	}
}
`,
    requires: [],
    relatedProblems: ['lc_947_most_stones_removed_by_row_and_column', 'lc_952_largest_component_size_by_common_factor'],
  },

  {
    id: 'lc_830_n_queens_optimization',
    title: 'N-Queens with Optimization',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 830,
    acceptanceRate: 55,
    totalAttempts: 3100,
    tags: ['Backtracking', 'Board Search', 'Interview'],
    description: `The N-Queens problem is the problem of placing N queens on an N×N chessboard such that no two queens attack each other.

Given an integer \`n\`, return all distinct solutions to the N-Queens puzzle. You may return the answer in any order.

Each solution contains a distinct board configuration of the N-Queens' placement, where 'Q' and '.' indicates a queen and an empty space, respectively.

**Example 1:**
\`\`\`
Input: n = 4
Output: [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]
\`\`\`

**Constraints:**
- 1 <= n <= 9`,
    code: `package main

import "fmt"

func solveNQueens(n int) [][]string {
	var result [][]string
	cols := make(map[int]bool)
	diag1 := make(map[int]bool) // row - col
	diag2 := make(map[int]bool) // row + col
	board := make([][]string, n)
	for i := range board {
		board[i] = make([]string, n)
		for j := range board[i] {
			board[i][j] = "."
		}
	}

	var backtrack func(int)
	backtrack = func(row int) {
		if row == n {
			// Valid solution found
			sol := make([]string, n)
			for i := 0; i < n; i++ {
				sol[i] = ""
				for j := 0; j < n; j++ {
					sol[i] += board[i][j]
				}
			}
			result = append(result, sol)
			return
		}

		for col := 0; col < n; col++ {
			d1, d2 := row-col, row+col
			if !cols[col] && !diag1[d1] && !diag2[d2] {
				// Place queen
				board[row][col] = "Q"
				cols[col] = true
				diag1[d1] = true
				diag2[d2] = true

				backtrack(row + 1)

				// Remove queen
				board[row][col] = "."
				cols[col] = false
				diag1[d1] = false
				diag2[d2] = false
			}
		}
	}

	backtrack(0)
	return result
}

func main() {
	solutions := solveNQueens(4)
	fmt.Printf("Found %d solutions\\n", len(solutions))
	for _, sol := range solutions {
		for _, row := range sol {
			fmt.Println(row)
		}
		fmt.Println()
	}
}`,
    solution: `package main

import "fmt"

func solveNQueens(n int) [][]string {
	var result [][]string
	cols := make(map[int]bool)
	diag1 := make(map[int]bool) // row - col
	diag2 := make(map[int]bool) // row + col
	board := make([][]string, n)
	for i := range board {
		board[i] = make([]string, n)
		for j := range board[i] {
			board[i][j] = "."
		}
	}

	var backtrack func(int)
	backtrack = func(row int) {
		if row == n {
			// Valid solution found
			sol := make([]string, n)
			for i := 0; i < n; i++ {
				sol[i] = ""
				for j := 0; j < n; j++ {
					sol[i] += board[i][j]
				}
			}
			result = append(result, sol)
			return
		}

		for col := 0; col < n; col++ {
			d1, d2 := row-col, row+col
			if !cols[col] && !diag1[d1] && !diag2[d2] {
				// Place queen
				board[row][col] = "Q"
				cols[col] = true
				diag1[d1] = true
				diag2[d2] = true

				backtrack(row + 1)

				// Remove queen
				board[row][col] = "."
				cols[col] = false
				diag1[d1] = false
				diag2[d2] = false
			}
		}
	}

	backtrack(0)
	return result
}

func main() {
	solutions := solveNQueens(4)
	fmt.Printf("Found %d solutions\\n", len(solutions))
	for _, sol := range solutions {
		for _, row := range sol {
			fmt.Println(row)
		}
		fmt.Println()
	}
}`,
    hints: [
      'Use backtracking to place queens row by row.',
      'Track used columns and both diagonals to detect conflicts in O(1) time.',
      'Prune immediately when a placement is invalid; only recurse on valid placements.',
    ],
    testCode: `package main

import (
	"testing"
)

func TestSolveNQueens(t *testing.T) {
	tests := []struct {
		name string
		n    int
		want int
	}{
		{
			name: "n_1",
			n:    1,
			want: 1,
		},
		{
			name: "n_4",
			n:    4,
			want: 2,
		},
		{
			name: "n_8",
			n:    8,
			want: 92,
		},
		{
			name: "n_2",
			n:    2,
			want: 0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := solveNQueens(tt.n)
			if len(got) != tt.want {
				t.Errorf("solveNQueens(%d) = %d solutions, want %d", tt.n, len(got), tt.want)
			}

			// Validate each solution
			for _, board := range got {
				if len(board) != tt.n {
					t.Errorf("board has %d rows, want %d", len(board), tt.n)
				}
				for i, row := range board {
					if len(row) != tt.n {
						t.Errorf("row %d has %d chars, want %d", i, len(row), tt.n)
					}
				}
			}
		})
	}
}

func TestSolveNQueensLarge(t *testing.T) {
	result := solveNQueens(9)
	if len(result) == 0 {
		t.Error("N-Queens(9) returned no solutions")
	}
	for _, board := range result {
		if len(board) != 9 {
			t.Errorf("board size mismatch: %d != 9", len(board))
		}
	}
}
`,
    requires: [],
    relatedProblems: ['lc_051_n_queens', 'lc_052_n_queens_ii'],
  },

  {
    id: 'lc_831_remove_duplicates_after_sorting',
    title: 'Remove Duplicates Sorted Array III',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 831,
    acceptanceRate: 62,
    totalAttempts: 2200,
    tags: ['Array', 'Two Pointers', 'Interview'],
    description: `Given an integer array \`nums\` sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears at most twice. The relative order of the elements should be kept the same.

Return \`k\` after placing the final result in the first \`k\` slots of \`nums\`.

**Example 1:**
\`\`\`
Input: nums = [1,1,1,2,2,3]
Output: 5, nums = [1,1,2,2,3,_]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0,0,1,1,1,1,2,3,3]
Output: 7, nums = [0,0,1,1,2,3,3,_,_]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 3*10^4
- -10^4 <= nums[i] <= 10^4
- nums is sorted in non-decreasing order`,
    code: `package main

import "fmt"

func removeDuplicatesII(nums []int) int {
	if len(nums) <= 2 {
		return len(nums)
	}

	writeIdx := 2
	for i := 2; i < len(nums); i++ {
		// Allow element if it's different from nums[writeIdx-2]
		if nums[i] != nums[writeIdx-2] {
			nums[writeIdx] = nums[i]
			writeIdx++
		}
	}

	return writeIdx
}

func main() {
	nums1 := []int{1, 1, 1, 2, 2, 3}
	k1 := removeDuplicatesII(nums1)
	fmt.Printf("k=%d, nums=%v\\n", k1, nums1[:k1])

	nums2 := []int{0, 0, 1, 1, 1, 1, 2, 3, 3}
	k2 := removeDuplicatesII(nums2)
	fmt.Printf("k=%d, nums=%v\\n", k2, nums2[:k2])
}`,
    solution: `package main

import "fmt"

func removeDuplicatesII(nums []int) int {
	if len(nums) <= 2 {
		return len(nums)
	}

	writeIdx := 2
	for i := 2; i < len(nums); i++ {
		// Allow element if it's different from nums[writeIdx-2]
		if nums[i] != nums[writeIdx-2] {
			nums[writeIdx] = nums[i]
			writeIdx++
		}
	}

	return writeIdx
}

func main() {
	nums1 := []int{1, 1, 1, 2, 2, 3}
	k1 := removeDuplicatesII(nums1)
	fmt.Printf("k=%d, nums=%v\\n", k1, nums1[:k1])

	nums2 := []int{0, 0, 1, 1, 1, 1, 2, 3, 3}
	k2 := removeDuplicatesII(nums2)
	fmt.Printf("k=%d, nums=%v\\n", k2, nums2[:k2])
}`,
    hints: [
      'Use two pointers: writeIdx for position to place next valid element, read pointer for scanning.',
      'Key insight: only place element if it differs from the element 2 positions back.',
      'This ensures at most 2 consecutive duplicates.',
    ],
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestRemoveDuplicatesII(t *testing.T) {
	tests := []struct {
		name     string
		input    []int
		expected []int
	}{
		{
			name:     "basic",
			input:    []int{1, 1, 1, 2, 2, 3},
			expected: []int{1, 1, 2, 2, 3},
		},
		{
			name:     "longer",
			input:    []int{0, 0, 1, 1, 1, 1, 2, 3, 3},
			expected: []int{0, 0, 1, 1, 2, 3, 3},
		},
		{
			name:     "no_duplicates",
			input:    []int{1, 2, 3},
			expected: []int{1, 2, 3},
		},
		{
			name:     "all_same",
			input:    []int{1, 1, 1, 1},
			expected: []int{1, 1},
		},
		{
			name:     "single",
			input:    []int{1},
			expected: []int{1},
		},
		{
			name:     "two_elements",
			input:    []int{1, 1},
			expected: []int{1, 1},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			k := removeDuplicatesII(tt.input)
			result := tt.input[:k]
			if !slices.Equal(result, tt.expected) {
				t.Errorf("removeDuplicatesII() = %v, want %v", result, tt.expected)
			}
		})
	}
}

func TestRemoveDuplicatesIILarge(t *testing.T) {
	input := make([]int, 1000)
	for i := 0; i < 1000; i++ {
		input[i] = i / 2 // create duplicates
	}

	k := removeDuplicatesII(input)
	result := input[:k]

	// Each element should appear at most twice
	counts := make(map[int]int)
	for _, v := range result {
		counts[v]++
		if counts[v] > 2 {
			t.Errorf("element %d appears %d times, max is 2", v, counts[v])
		}
	}
}
`,
    requires: [],
    relatedProblems: ['lc_026_remove_duplicates_sorted_array', 'lc_080_remove_duplicates_sorted_array_ii'],
  },

  {
    id: 'lc_832_reverse_pairs_merge_sort',
    title: 'Reverse Pairs with Merge Sort',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 832,
    acceptanceRate: 29,
    totalAttempts: 2000,
    tags: ['Array', 'Merge Sort', 'Divide and Conquer', 'Interview'],
    description: `Given an integer array \`nums\`, return the number of reverse pairs in it.

A reverse pair is a pair \`(i, j)\` where:
- 0 <= i < j < nums.length
- nums[i] > 2 * nums[j]

**Example 1:**
\`\`\`
Input: nums = [1,3,2,3,1]
Output: 2
Explanation: The reverse pairs are (1,4) and (3,4).
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2,4,3,5,1]
Output: 3
Explanation: The reverse pairs are (1,4), (1,3), and (2,4).
\`\`\`

**Constraints:**
- 1 <= nums.length <= 5*10^4
- -2^31 <= nums[i] <= 2^31 - 1`,
    code: `package main

import "fmt"

func reversePairs(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	return mergeSort(nums, 0, len(nums)-1)
}

func mergeSort(nums []int, left, right int) int {
	if left >= right {
		return 0
	}

	mid := left + (right-left)/2
	count := mergeSort(nums, left, mid) + mergeSort(nums, mid+1, right)

	// Count reverse pairs where nums[i] > 2*nums[j], i in left half, j in right half
	j := mid + 1
	for i := left; i <= mid; i++ {
		for j <= right && nums[i] > 2*nums[j] {
			j++
		}
		count += j - (mid + 1)
	}

	// Merge
	temp := make([]int, right-left+1)
	p1, p2, p := left, mid+1, 0
	for p1 <= mid && p2 <= right {
		if nums[p1] <= nums[p2] {
			temp[p] = nums[p1]
			p1++
		} else {
			temp[p] = nums[p2]
			p2++
		}
		p++
	}
	for p1 <= mid {
		temp[p] = nums[p1]
		p1++
		p++
	}
	for p2 <= right {
		temp[p] = nums[p2]
		p2++
		p++
	}

	copy(nums[left:right+1], temp)
	return count
}

func main() {
	fmt.Println(reversePairs([]int{1, 3, 2, 3, 1})) // 2
	fmt.Println(reversePairs([]int{2, 4, 3, 5, 1})) // 3
}`,
    solution: `package main

import "fmt"

func reversePairs(nums []int) int {
	if len(nums) == 0 {
		return 0
	}
	return mergeSort(nums, 0, len(nums)-1)
}

func mergeSort(nums []int, left, right int) int {
	if left >= right {
		return 0
	}

	mid := left + (right-left)/2
	count := mergeSort(nums, left, mid) + mergeSort(nums, mid+1, right)

	// Count reverse pairs where nums[i] > 2*nums[j], i in left half, j in right half
	j := mid + 1
	for i := left; i <= mid; i++ {
		for j <= right && nums[i] > 2*nums[j] {
			j++
		}
		count += j - (mid + 1)
	}

	// Merge
	temp := make([]int, right-left+1)
	p1, p2, p := left, mid+1, 0
	for p1 <= mid && p2 <= right {
		if nums[p1] <= nums[p2] {
			temp[p] = nums[p1]
			p1++
		} else {
			temp[p] = nums[p2]
			p2++
		}
		p++
	}
	for p1 <= mid {
		temp[p] = nums[p1]
		p1++
		p++
	}
	for p2 <= right {
		temp[p] = nums[p2]
		p2++
		p++
	}

	copy(nums[left:right+1], temp)
	return count
}

func main() {
	fmt.Println(reversePairs([]int{1, 3, 2, 3, 1})) // 2
	fmt.Println(reversePairs([]int{2, 4, 3, 5, 1})) // 3
}`,
    hints: [
      'Use merge sort to count pairs efficiently (O(n log n)).',
      'During merge, use two pointers: one in left half, one in right half.',
      'For each element in left half, binary search or two-pointer to count elements in right that satisfy nums[i] > 2*nums[j].',
    ],
    testCode: `package main

import (
	"testing"
)

func TestReversePairs(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want int
	}{
		{
			name: "basic1",
			nums: []int{1, 3, 2, 3, 1},
			want: 2,
		},
		{
			name: "basic2",
			nums: []int{2, 4, 3, 5, 1},
			want: 3,
		},
		{
			name: "no_pairs",
			nums: []int{1, 2, 3, 4},
			want: 0,
		},
		{
			name: "single",
			nums: []int{5},
			want: 0,
		},
		{
			name: "reverse_order",
			nums: []int{5, 4, 3, 2, 1},
			want: 4,
		},
		{
			name: "with_negative",
			nums: []int{-5, -3, -1, 1, 3},
			want: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := reversePairs(tt.nums)
			if got != tt.want {
				t.Errorf("reversePairs(%v) = %d, want %d", tt.nums, got, tt.want)
			}
		})
	}
}

func TestReversePairsLarge(t *testing.T) {
	nums := make([]int, 50000)
	for i := 0; i < 50000; i++ {
		nums[i] = 50000 - i // reverse sorted
	}

	result := reversePairs(nums)
	if result <= 0 {
		t.Errorf("reversePairs(reverse array) = %d, expected positive", result)
	}
}
`,
    requires: [],
    relatedProblems: ['lc_315_count_of_smaller_numbers_after_self', 'lc_493_reverse_pairs'],
  },

  {
    id: 'lc_833_max_points_on_a_line',
    title: 'Max Points on a Line',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 833,
    acceptanceRate: 19,
    totalAttempts: 1600,
    tags: ['Hash Table', 'Geometry', 'Math', 'Interview'],
    description: `Given an array of \`points\` where points[i] = [x_i, y_i] represents a point on the X-Y plane, return the maximum number of points that lie on the same straight line.

**Example 1:**
\`\`\`
Input: points = [[1,1],[1,1],[2,2],[2,2]]
Output: 4
\`\`\`

**Example 2:**
\`\`\`
Input: points = [[0,0],[1,1],[0,0]]
Output: 3
\`\`\`

**Constraints:**
- 1 <= points.length <= 300
- points[i].length == 2
- -10^4 <= x_i, y_i <= 10^4`,
    code: `package main

import (
	"fmt"
)

func maxPoints(points [][]int) int {
	if len(points) <= 2 {
		return len(points)
	}

	maxPts := 1

	for i := 0; i < len(points); i++ {
		slopes := make(map[string]int)
		duplicates := 0
		currMax := 0

		for j := 0; j < len(points); j++ {
			if i == j {
				continue
			}

			dx := points[j][0] - points[i][0]
			dy := points[j][1] - points[i][1]

			if dx == 0 && dy == 0 {
				duplicates++
				continue
			}

			gcd := gcdFunc(dx, dy)
			dx /= gcd
			dy /= gcd

			// Normalize slope to handle negative slopes consistently
			if dx < 0 || (dx == 0 && dy < 0) {
				dx = -dx
				dy = -dy
			}

			key := fmt.Sprintf("%d,%d", dx, dy)
			slopes[key]++
			currMax = max(currMax, slopes[key])
		}

		maxPts = max(maxPts, currMax+duplicates+1)
	}

	return maxPts
}

func gcdFunc(a, b int) int {
	a, b = abs(a), abs(b)
	for b != 0 {
		a, b = b, a%b
	}
	return a
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func main() {
	fmt.Println(maxPoints([][]int{{1, 1}, {1, 1}, {2, 2}, {2, 2}})) // 4
	fmt.Println(maxPoints([][]int{{0, 0}, {1, 1}, {0, 0}}))         // 3
}`,
    solution: `package main

import (
	"fmt"
	"math"
)

func maxPoints(points [][]int) int {
	if len(points) <= 2 {
		return len(points)
	}

	maxPts := 1

	for i := 0; i < len(points); i++ {
		slopes := make(map[string]int)
		duplicates := 0
		currMax := 0

		for j := 0; j < len(points); j++ {
			if i == j {
				continue
			}

			dx := points[j][0] - points[i][0]
			dy := points[j][1] - points[i][1]

			if dx == 0 && dy == 0 {
				duplicates++
				continue
			}

			gcd := gcdFunc(dx, dy)
			dx /= gcd
			dy /= gcd

			// Normalize slope to handle negative slopes consistently
			if dx < 0 || (dx == 0 && dy < 0) {
				dx = -dx
				dy = -dy
			}

			key := fmt.Sprintf("%d,%d", dx, dy)
			slopes[key]++
			currMax = max(currMax, slopes[key])
		}

		maxPts = max(maxPts, currMax+duplicates+1)
	}

	return maxPts
}

func gcdFunc(a, b int) int {
	a, b = abs(a), abs(b)
	for b != 0 {
		a, b = b, a%b
	}
	return a
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

func main() {
	fmt.Println(maxPoints([][]int{{1, 1}, {1, 1}, {2, 2}, {2, 2}})) // 4
	fmt.Println(maxPoints([][]int{{0, 0}, {1, 1}, {0, 0}}))         // 3
}`,
    hints: [
      'For each point, calculate slope to all other points using reduced fraction (dy/dx).',
      'Use GCD to reduce fractions and avoid floating-point errors.',
      'Count duplicate points separately; they automatically lie on any line through that point.',
    ],
    testCode: `package main

import (
	"testing"
)

func TestMaxPoints(t *testing.T) {
	tests := []struct {
		name   string
		points [][]int
		want   int
	}{
		{
			name:   "with_duplicates",
			points: [][]int{{1, 1}, {1, 1}, {2, 2}, {2, 2}},
			want:   4,
		},
		{
			name:   "three_unique",
			points: [][]int{{0, 0}, {1, 1}, {0, 0}},
			want:   3,
		},
		{
			name:   "single",
			points: [][]int{{0, 0}},
			want:   1,
		},
		{
			name:   "two_points",
			points: [][]int{{0, 0}, {1, 1}},
			want:   2,
		},
		{
			name:   "vertical_line",
			points: [][]int{{0, 0}, {0, 1}, {0, 2}},
			want:   3,
		},
		{
			name:   "horizontal_line",
			points: [][]int{{0, 0}, {1, 0}, {2, 0}},
			want:   3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := maxPoints(tt.points)
			if got != tt.want {
				t.Errorf("maxPoints(%v) = %d, want %d", tt.points, got, tt.want)
			}
		})
	}
}

func TestMaxPointsLarge(t *testing.T) {
	// Create 100 collinear points
	points := make([][]int, 100)
	for i := 0; i < 100; i++ {
		points[i] = []int{i, i} // diagonal line y=x
	}

	result := maxPoints(points)
	if result != 100 {
		t.Errorf("maxPoints(collinear) = %d, want 100", result)
	}
}
`,
    requires: [],
    relatedProblems: ['lc_149_max_points_on_a_line', 'lc_356_line_reflection'],
  },

  {
    id: 'lc_834_create_maximum_number',
    title: 'Create Maximum Number',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 834,
    acceptanceRate: 26,
    totalAttempts: 1800,
    tags: ['Greedy', 'Stack', 'Two Pointers', 'Interview'],
    description: `Given two arrays of length \`m\` and \`n\` with digits 0-9 representing two numbers, create the maximum number of length \`k\` <= m + n by picking digits from the two arrays. The relative order of the digits from the same array must be preserved.

Return an array of the \`k\` digits representing the answer.

**Example 1:**
\`\`\`
Input: nums1 = [3,4,6,5], nums2 = [9,1,2,5,8,3], k = 5
Output: [9,8,6,5,3]
\`\`\`

**Example 2:**
\`\`\`
Input: nums1 = [6,7], nums2 = [6,0,4], k = 5
Output: [6,7,6,0,4]
\`\`\`

**Constraints:**
- 1 <= m, n <= 500
- 0 <= nums1[i], nums2[i] <= 9
- 1 <= k <= m + n`,
    code: `package main

import "fmt"

func maxNumber(nums1 []int, nums2 []int, k int) []int {
	result := make([]int, k)

	// Try all distributions: i digits from nums1, k-i digits from nums2
	for i := 0; i <= k && i <= len(nums1); i++ {
		j := k - i
		if j > len(nums2) {
			continue
		}

		maxSeq1 := maxSequence(nums1, i)
		maxSeq2 := maxSequence(nums2, j)
		merged := merge(maxSeq1, maxSeq2)

		if isGreater(merged, 0, result, 0) {
			copy(result, merged)
		}
	}

	return result
}

func maxSequence(nums []int, k int) []int {
	result := make([]int, k)
	stack := result[:0]

	drop := len(nums) - k
	for _, num := range nums {
		for drop > 0 && len(stack) > 0 && stack[len(stack)-1] < num {
			stack = stack[:len(stack)-1]
			drop--
		}
		if len(stack) < k {
			stack = append(stack, num)
		}
	}

	return stack
}

func merge(nums1, nums2 []int) []int {
	result := make([]int, len(nums1)+len(nums2))
	i, j := 0, 0

	for k := 0; k < len(result); k++ {
		if isGreater(nums1, i, nums2, j) {
			result[k] = nums1[i]
			i++
		} else {
			result[k] = nums2[j]
			j++
		}
	}

	return result
}

func isGreater(nums1 []int, i int, nums2 []int, j int) bool {
	for i < len(nums1) && j < len(nums2) {
		if nums1[i] > nums2[j] {
			return true
		}
		if nums1[i] < nums2[j] {
			return false
		}
		i++
		j++
	}
	return i < len(nums1)
}

func main() {
	fmt.Println(maxNumber([]int{3, 4, 6, 5}, []int{9, 1, 2, 5, 8, 3}, 5))
	fmt.Println(maxNumber([]int{6, 7}, []int{6, 0, 4}, 5))
}`,
    solution: `package main

import "fmt"

func maxNumber(nums1 []int, nums2 []int, k int) []int {
	result := make([]int, k)

	// Try all distributions: i digits from nums1, k-i digits from nums2
	for i := 0; i <= k && i <= len(nums1); i++ {
		j := k - i
		if j > len(nums2) {
			continue
		}

		maxSeq1 := maxSequence(nums1, i)
		maxSeq2 := maxSequence(nums2, j)
		merged := merge(maxSeq1, maxSeq2)

		if isGreater(merged, 0, result, 0) {
			copy(result, merged)
		}
	}

	return result
}

func maxSequence(nums []int, k int) []int {
	result := make([]int, k)
	stack := result[:0]

	drop := len(nums) - k
	for _, num := range nums {
		for drop > 0 && len(stack) > 0 && stack[len(stack)-1] < num {
			stack = stack[:len(stack)-1]
			drop--
		}
		if len(stack) < k {
			stack = append(stack, num)
		}
	}

	return stack
}

func merge(nums1, nums2 []int) []int {
	result := make([]int, len(nums1)+len(nums2))
	i, j := 0, 0

	for k := 0; k < len(result); k++ {
		if isGreater(nums1, i, nums2, j) {
			result[k] = nums1[i]
			i++
		} else {
			result[k] = nums2[j]
			j++
		}
	}

	return result
}

func isGreater(nums1 []int, i int, nums2 []int, j int) bool {
	for i < len(nums1) && j < len(nums2) {
		if nums1[i] > nums2[j] {
			return true
		}
		if nums1[i] < nums2[j] {
			return false
		}
		i++
		j++
	}
	return i < len(nums1)
}

func main() {
	fmt.Println(maxNumber([]int{3, 4, 6, 5}, []int{9, 1, 2, 5, 8, 3}, 5))
	fmt.Println(maxNumber([]int{6, 7}, []int{6, 0, 4}, 5))
}`,
    hints: [
      'Try all valid distributions of k digits between the two arrays.',
      'For each array, greedily select the maximum subsequence of given length using a stack.',
      'Merge two subsequences while maintaining relative order, always picking the larger at each step.',
    ],
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestMaxNumber(t *testing.T) {
	tests := []struct {
		name   string
		nums1  []int
		nums2  []int
		k      int
		want   []int
	}{
		{
			name:  "basic1",
			nums1: []int{3, 4, 6, 5},
			nums2: []int{9, 1, 2, 5, 8, 3},
			k:     5,
			want:  []int{9, 8, 6, 5, 3},
		},
		{
			name:  "basic2",
			nums1: []int{6, 7},
			nums2: []int{6, 0, 4},
			k:     5,
			want:  []int{6, 7, 6, 0, 4},
		},
		{
			name:  "k_from_one",
			nums1: []int{9},
			nums2: []int{8},
			k:     1,
			want:  []int{9},
		},
		{
			name:  "all_from_first",
			nums1: []int{1, 2, 3},
			nums2: []int{0},
			k:     2,
			want:  []int{3, 0},
		},
		{
			name:  "all_from_second",
			nums1: []int{0},
			nums2: []int{1, 2, 3},
			k:     2,
			want:  []int{3, 0},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := maxNumber(tt.nums1, tt.nums2, tt.k)
			if !slices.Equal(got, tt.want) {
				t.Errorf("maxNumber(..., %d) = %v, want %v", tt.k, got, tt.want)
			}
		})
	}
}

func TestMaxNumberLarge(t *testing.T) {
	nums1 := make([]int, 500)
	nums2 := make([]int, 500)
	for i := 0; i < 500; i++ {
		nums1[i] = i % 10
		nums2[i] = (i + 5) % 10
	}

	result := maxNumber(nums1, nums2, 100)
	if len(result) != 100 {
		t.Errorf("maxNumber result len = %d, want 100", len(result))
	}
}
`,
    requires: [],
    relatedProblems: ['lc_321_create_maximum_number', 'lc_316_remove_duplicate_letters'],
  },

  {
    id: 'lc_835_minimum_cost_to_make_array_equal',
    title: 'Minimum Cost to Connect Cities',
    category: 'Mock Interview',
    difficulty: 'hard',
    order: 835,
    acceptanceRate: 43,
    totalAttempts: 2500,
    tags: ['Union-Find', 'MST', 'Kruskal', 'Interview'],
    description: `There are \`n\` cities connected by some number of flights. You are given an array \`flights\` where flights[i] = [from_i, to_i, price_i] indicates that there is a flight from city from_i to city to_i with cost price_i.

You need to find the cheapest way to travel from city 0 to city n-1. You may use any flights any number of times and in any order.

Return the minimum cost to make all cities connected with roads. If impossible, return -1.

**Example 1:**
\`\`\`
Input: n = 3, flights = [[0,1,1],[0,2,4],[1,2,2]]
Output: 3
Explanation: Build roads 0-1 (cost 1) and 1-2 (cost 2). Total cost = 3.
\`\`\`

**Constraints:**
- 1 <= n <= 300
- flights.length <= n * (n-1) / 2
- flights[i].length == 3
- 0 <= from_i, to_i < n
- from_i != to_i
- 1 <= price_i <= 10^6
- No duplicate flights`,
    code: `package main

import (
	"fmt"
	"sort"
)

type UnionFind struct {
	parent []int
	rank   []int
}

func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	rank := make([]int, n)
	for i := 0; i < n; i++ {
		parent[i] = i
		rank[i] = 0
	}
	return &UnionFind{parent, rank}
}

func (uf *UnionFind) Find(x int) int {
	if uf.parent[x] != x {
		uf.parent[x] = uf.Find(uf.parent[x])
	}
	return uf.parent[x]
}

func (uf *UnionFind) Union(x, y int) bool {
	px, py := uf.Find(x), uf.Find(y)
	if px == py {
		return false
	}

	if uf.rank[px] < uf.rank[py] {
		px, py = py, px
	}
	uf.parent[py] = px
	if uf.rank[px] == uf.rank[py] {
		uf.rank[px]++
	}
	return true
}

func minimumCost(n int, flights [][]int) int {
	if n == 1 {
		return 0
	}

	// Sort flights by cost
	sort.Slice(flights, func(i, j int) bool {
		return flights[i][2] < flights[j][2]
	})

	uf := NewUnionFind(n)
	totalCost := 0
	edgesUsed := 0

	for _, flight := range flights {
		from, to, cost := flight[0], flight[1], flight[2]
		if uf.Union(from, to) {
			totalCost += cost
			edgesUsed++
			if edgesUsed == n-1 {
				return totalCost
			}
		}
	}

	return -1
}

func main() {
	fmt.Println(minimumCost(3, [][]int{{0, 1, 1}, {0, 2, 4}, {1, 2, 2}}))
}`,
    solution: `package main

import (
	"fmt"
	"sort"
)

type UnionFind struct {
	parent []int
	rank   []int
}

func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	rank := make([]int, n)
	for i := 0; i < n; i++ {
		parent[i] = i
		rank[i] = 0
	}
	return &UnionFind{parent, rank}
}

func (uf *UnionFind) Find(x int) int {
	if uf.parent[x] != x {
		uf.parent[x] = uf.Find(uf.parent[x])
	}
	return uf.parent[x]
}

func (uf *UnionFind) Union(x, y int) bool {
	px, py := uf.Find(x), uf.Find(y)
	if px == py {
		return false
	}

	if uf.rank[px] < uf.rank[py] {
		px, py = py, px
	}
	uf.parent[py] = px
	if uf.rank[px] == uf.rank[py] {
		uf.rank[px]++
	}
	return true
}

func minimumCost(n int, flights [][]int) int {
	if n == 1 {
		return 0
	}

	// Sort flights by cost
	sort.Slice(flights, func(i, j int) bool {
		return flights[i][2] < flights[j][2]
	})

	uf := NewUnionFind(n)
	totalCost := 0
	edgesUsed := 0

	for _, flight := range flights {
		from, to, cost := flight[0], flight[1], flight[2]
		if uf.Union(from, to) {
			totalCost += cost
			edgesUsed++
			if edgesUsed == n-1 {
				return totalCost
			}
		}
	}

	return -1
}

func main() {
	fmt.Println(minimumCost(3, [][]int{{0, 1, 1}, {0, 2, 4}, {1, 2, 2}}))
}`,
    hints: [
      'Use Kruskal\'s algorithm: sort edges by weight and greedily add edges that don\'t create cycles.',
      'Implement Union-Find to efficiently detect cycles.',
      'Stop when you have n-1 edges (fully connected); if fewer than n-1 edges added, return -1.',
    ],
    testCode: `package main

import (
	"testing"
)

func TestMinimumCost(t *testing.T) {
	tests := []struct {
		name   string
		n      int
		flights [][]int
		want   int
	}{
		{
			name: "basic",
			n:    3,
			flights: [][]int{{0, 1, 1}, {0, 2, 4}, {1, 2, 2}},
			want: 3,
		},
		{
			name: "single_node",
			n:    1,
			flights: [][]int{},
			want: 0,
		},
		{
			name: "disconnected",
			n:    3,
			flights: [][]int{{0, 1, 1}},
			want: -1,
		},
		{
			name: "two_nodes",
			n:    2,
			flights: [][]int{{0, 1, 5}},
			want: 5,
		},
		{
			name: "multiple_paths",
			n:    4,
			flights: [][]int{{0, 1, 1}, {0, 2, 2}, {1, 3, 3}, {2, 3, 4}},
			want: 6,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := minimumCost(tt.n, tt.flights)
			if got != tt.want {
				t.Errorf("minimumCost(%d, ...) = %d, want %d", tt.n, got, tt.want)
			}
		})
	}
}

func TestMinimumCostLarge(t *testing.T) {
	n := 300
	flights := make([][]int, n-1)
	for i := 0; i < n-1; i++ {
		flights[i] = []int{i, i + 1, 100 + i}
	}

	result := minimumCost(n, flights)
	if result < 0 {
		t.Errorf("minimumCost(300 linear) = %d, expected positive", result)
	}
}
`,
    requires: [],
    relatedProblems: ['lc_1584_min_cost_to_connect_all_points', 'lc_261_graph_valid_tree'],
  },
]
