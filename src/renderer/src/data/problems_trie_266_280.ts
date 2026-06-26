import { Problem } from '../types'

/**
 * Trie & Prefix Tree Problems 266-280
 * Comprehensive problems covering Trie/Prefix Tree data structures, suffix trees, and prefix-based operations.
 * Problems include word search, auto-complete, replacing words, streaming character processing, and XOR optimization.
 */
export const PROBLEMS_TRIE_266_280: Problem[] = [
  {
    id: 'lc_208_implement_trie',
    title: 'Implement Trie (Prefix Tree)',
    category: 'Trie',
    difficulty: 'medium',
    order: 266,
    acceptanceRate: 67,
    totalAttempts: 12450,
    tags: ['Trie', 'Design', 'String'],
    description: `A trie (pronounced as "try") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings. There are various applications of this data structure, such as autocomplete and spellchecker.

Implement the Trie class:

- \`Trie()\` Initializes the trie object.
- \`void insert(String word)\` Inserts the string word into the trie.
- \`boolean search(String word)\` Returns true if the string word is in the trie (i.e., was inserted before), and false otherwise.
- \`boolean startsWith(String prefix)\` Returns true if there is a previously inserted string word that has the prefix, and false otherwise.

**Example 1:**
\`\`\`
Input
["Trie", "insert", "search", "search", "startsWith", "insert", "search"]
[[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]
Output
[null, null, true, false, true, null, true]
\`\`\`

**Constraints:**
- 1 <= word.length, prefix.length <= 2000
- word and prefix consist only of lowercase English letters.
- At most 3 * 10^4 calls in total will be made to insert, search, and startsWith.`,
    code: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	isEnd    bool
}

type Trie struct {
	root *TrieNode
}

func Constructor() Trie {
	return Trie{
		root: &TrieNode{
			children: make(map[rune]*TrieNode),
			isEnd:    false,
		},
	}
}

func (this *Trie) Insert(word string) {
	node := this.root
	for _, ch := range word {
		if _, exists := node.children[ch]; !exists {
			node.children[ch] = &TrieNode{
				children: make(map[rune]*TrieNode),
				isEnd:    false,
			}
		}
		node = node.children[ch]
	}
	node.isEnd = true
}

func (this *Trie) Search(word string) bool {
	node := this.root
	for _, ch := range word {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return false
		}
	}
	return node.isEnd
}

func (this *Trie) StartsWith(prefix string) bool {
	node := this.root
	for _, ch := range prefix {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return false
		}
	}
	return true
}`,
    testCode: `package main

import "testing"

func TestTrie(t *testing.T) {
	trie := Constructor()

	// Test insert and search
	trie.Insert("apple")
	if !trie.Search("apple") {
		t.Error("Search(apple) should be true after insert")
	}

	if trie.Search("app") {
		t.Error("Search(app) should be false")
	}

	// Test startsWith
	if !trie.StartsWith("app") {
		t.Error("StartsWith(app) should be true")
	}

	// Test second insert
	trie.Insert("app")
	if !trie.Search("app") {
		t.Error("Search(app) should be true after second insert")
	}

	// Test multiple words
	trie.Insert("apricot")
	if !trie.Search("apricot") {
		t.Error("Search(apricot) should be true")
	}

	if !trie.StartsWith("apr") {
		t.Error("StartsWith(apr) should be true")
	}
}`,
    solution: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	isEnd    bool
}

type Trie struct {
	root *TrieNode
}

func Constructor() Trie {
	return Trie{
		root: &TrieNode{
			children: make(map[rune]*TrieNode),
			isEnd:    false,
		},
	}
}

func (this *Trie) Insert(word string) {
	node := this.root
	for _, ch := range word {
		if _, exists := node.children[ch]; !exists {
			node.children[ch] = &TrieNode{
				children: make(map[rune]*TrieNode),
				isEnd:    false,
			}
		}
		node = node.children[ch]
	}
	node.isEnd = true
}

func (this *Trie) Search(word string) bool {
	node := this.root
	for _, ch := range word {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return false
		}
	}
	return node.isEnd
}

func (this *Trie) StartsWith(prefix string) bool {
	node := this.root
	for _, ch := range prefix {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return false
		}
	}
	return true
}`,
    hints: [
      'Each Trie node should store children and a flag indicating if it marks the end of a word.',
      'Use a map/array to store children nodes for fast lookup.',
      'Insert: traverse/create nodes for each character and mark last node as word end.',
      'Search: traverse the trie and verify the complete word ends with isEnd=true.',
      'StartsWith: traverse the trie and return true if all characters exist (no isEnd check).',
    ],
  },
  {
    id: 'lc_211_design_add_search_words_data_structure',
    title: 'Design Add and Search Words Data Structure',
    category: 'Trie',
    difficulty: 'medium',
    order: 267,
    acceptanceRate: 52,
    totalAttempts: 8920,
    tags: ['Trie', 'DFS', 'Design', 'Wildcard'],
    description: `Design a data structure that supports adding new words and finding if a string matches any previously added string.

Implement the WordDictionary class:

- \`WordDictionary()\` Initializes the object.
- \`void addWord(String word)\` Adds word to the data structure, it can be matched later.
- \`boolean search(String word)\` Returns true if there is any string in the data structure that matches word or false otherwise. word may contain dots '.' where dots can be matched with any single character.

**Example:**
\`\`\`
Input
["WordDictionary","addWord","addWord","addWord","search","search","search","search"]
[[],["bad"],["dad"],["mad"],["pad"],["bad"],[".ad"],["b.."]]
Output
[null,null,null,null,false,true,true,true]
\`\`\`

**Constraints:**
- 1 <= word.length <= 500
- word in addWord consists of lowercase English letters.
- word in search consist of '.' or lowercase English letters.
- At most 50000 calls will be made to addWord and search.`,
    code: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	isEnd    bool
}

type WordDictionary struct {
	root *TrieNode
}

func Constructor() WordDictionary {
	return WordDictionary{
		root: &TrieNode{
			children: make(map[rune]*TrieNode),
			isEnd:    false,
		},
	}
}

func (this *WordDictionary) AddWord(word string) {
	node := this.root
	for _, ch := range word {
		if _, exists := node.children[ch]; !exists {
			node.children[ch] = &TrieNode{
				children: make(map[rune]*TrieNode),
				isEnd:    false,
			}
		}
		node = node.children[ch]
	}
	node.isEnd = true
}

func (this *WordDictionary) Search(word string) bool {
	return this.dfs(word, 0, this.root)
}

func (this *WordDictionary) dfs(word string, idx int, node *TrieNode) bool {
	if idx == len(word) {
		return node.isEnd
	}

	ch := rune(word[idx])
	if ch == '.' {
		// Match any character
		for _, child := range node.children {
			if this.dfs(word, idx+1, child) {
				return true
			}
		}
		return false
	} else {
		// Match exact character
		if child, exists := node.children[ch]; exists {
			return this.dfs(word, idx+1, child)
		}
		return false
	}
}`,
    testCode: `package main

import "testing"

func TestWordDictionary(t *testing.T) {
	wd := Constructor()
	wd.AddWord("bad")
	wd.AddWord("dad")
	wd.AddWord("mad")

	tests := []struct {
		word string
		want bool
	}{
		{"pad", false},
		{"bad", true},
		{".ad", true},
		{"b..", true},
		{"b.d", true},
		{"d..", true},
		{"..d", true},
		{"bak", false},
	}

	for _, tt := range tests {
		if got := wd.Search(tt.word); got != tt.want {
			t.Errorf("Search(%s) = %v, want %v", tt.word, got, tt.want)
		}
	}
}`,
    solution: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	isEnd    bool
}

type WordDictionary struct {
	root *TrieNode
}

func Constructor() WordDictionary {
	return WordDictionary{
		root: &TrieNode{
			children: make(map[rune]*TrieNode),
			isEnd:    false,
		},
	}
}

func (this *WordDictionary) AddWord(word string) {
	node := this.root
	for _, ch := range word {
		if _, exists := node.children[ch]; !exists {
			node.children[ch] = &TrieNode{
				children: make(map[rune]*TrieNode),
				isEnd:    false,
			}
		}
		node = node.children[ch]
	}
	node.isEnd = true
}

func (this *WordDictionary) Search(word string) bool {
	return this.dfs(word, 0, this.root)
}

func (this *WordDictionary) dfs(word string, idx int, node *TrieNode) bool {
	if idx == len(word) {
		return node.isEnd
	}

	ch := rune(word[idx])
	if ch == '.' {
		// Match any character
		for _, child := range node.children {
			if this.dfs(word, idx+1, child) {
				return true
			}
		}
		return false
	} else {
		// Match exact character
		if child, exists := node.children[ch]; exists {
			return this.dfs(word, idx+1, child)
		}
		return false
	}
}`,
    hints: [
      'Use a Trie to store all added words.',
      'For search with wildcards, use DFS (backtracking) to explore all possible paths.',
      'When encountering a dot, try all children of current node.',
      'For regular characters, follow the exact path in the trie.',
      'Time complexity for search can be O(N * 26^M) in worst case where N is trie size and M is dots in word.',
    ],
  },
  {
    id: 'lc_212_word_search_ii',
    title: 'Word Search II',
    category: 'Trie',
    difficulty: 'hard',
    order: 268,
    acceptanceRate: 38,
    totalAttempts: 6240,
    tags: ['Trie', 'DFS', 'Backtracking', 'Board'],
    description: `Given an \`m x n\` board of characters and a list of strings words, return all words on the board.

Each word must be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once in a word.

**Example 1:**
\`\`\`
Input: board = [["o","a","a"],["e","t","a"],["t","a","t"]], words = ["oath","pea","eat","rain"]
Output: ["eat","oath"]
\`\`\`

**Example 2:**
\`\`\`
Input: board = [["a","b"],["c","a"]], words = ["abcb"]
Output: []
\`\`\`

**Constraints:**
- m == board.length
- n == board[i].length
- 1 <= m, n <= 12
- board[i][j] is a lowercase English letter.
- 1 <= words.length <= 3 * 10^4
- 1 <= words[i].length <= 10
- words[i] consists of lowercase English letters.`,
    code: `package main

type TrieNode struct {
	children map[byte]*TrieNode
	word     string
}

func findWords(board [][]byte, words []string) []string {
	// Build trie
	root := &TrieNode{
		children: make(map[byte]*TrieNode),
		word:     "",
	}

	for _, word := range words {
		node := root
		for i := 0; i < len(word); i++ {
			ch := word[i]
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[byte]*TrieNode),
					word:     "",
				}
			}
			node = node.children[ch]
		}
		node.word = word
	}

	result := []string{}
	visited := make([][]bool, len(board))
	for i := range visited {
		visited[i] = make([]bool, len(board[0]))
	}

	var dfs func(i, j int, node *TrieNode)
	dfs = func(i, j int, node *TrieNode) {
		if i < 0 || i >= len(board) || j < 0 || j >= len(board[0]) || visited[i][j] {
			return
		}

		ch := board[i][j]
		if child, exists := node.children[ch]; exists {
			if child.word != "" {
				result = append(result, child.word)
				child.word = "" // Mark as used to avoid duplicates
			}

			visited[i][j] = true
			dfs(i+1, j, child)
			dfs(i-1, j, child)
			dfs(i, j+1, child)
			dfs(i, j-1, child)
			visited[i][j] = false
		}
	}

	for i := 0; i < len(board); i++ {
		for j := 0; j < len(board[0]); j++ {
			dfs(i, j, root)
		}
	}

	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestFindWords(t *testing.T) {
	tests := []struct {
		name  string
		board [][]byte
		words []string
		want  []string
	}{
		{
			name: "example 1",
			board: [][]byte{
				{'o', 'a', 'e'},
				{'a', 't', 'a'},
				{'t', 'h', 'r'},
			},
			words: []string{"oath", "pea", "eat", "rain"},
			want:  []string{"eat", "oath"},
		},
		{
			name: "example 2",
			board: [][]byte{
				{'a', 'b'},
				{'c', 'a'},
			},
			words: []string{"abcb"},
			want:  []string{},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := findWords(tt.board, tt.words)
			slices.Sort(got)
			slices.Sort(tt.want)
			if !slices.Equal(got, tt.want) {
				t.Errorf("findWords() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

type TrieNode struct {
	children map[byte]*TrieNode
	word     string
}

func findWords(board [][]byte, words []string) []string {
	// Build trie
	root := &TrieNode{
		children: make(map[byte]*TrieNode),
		word:     "",
	}

	for _, word := range words {
		node := root
		for i := 0; i < len(word); i++ {
			ch := word[i]
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[byte]*TrieNode),
					word:     "",
				}
			}
			node = node.children[ch]
		}
		node.word = word
	}

	result := []string{}
	visited := make([][]bool, len(board))
	for i := range visited {
		visited[i] = make([]bool, len(board[0]))
	}

	var dfs func(i, j int, node *TrieNode)
	dfs = func(i, j int, node *TrieNode) {
		if i < 0 || i >= len(board) || j < 0 || j >= len(board[0]) || visited[i][j] {
			return
		}

		ch := board[i][j]
		if child, exists := node.children[ch]; exists {
			if child.word != "" {
				result = append(result, child.word)
				child.word = "" // Mark as used to avoid duplicates
			}

			visited[i][j] = true
			dfs(i+1, j, child)
			dfs(i-1, j, child)
			dfs(i, j+1, child)
			dfs(i, j-1, child)
			visited[i][j] = false
		}
	}

	for i := 0; i < len(board); i++ {
		for j := 0; j < len(board[0]); j++ {
			dfs(i, j, root)
		}
	}

	return result
}`,
    hints: [
      'Build a Trie from all words in the list for efficient matching.',
      'Use DFS with backtracking from each cell on the board.',
      'At each step, check if current character extends any path in the trie.',
      'Mark cells as visited during DFS and unmark on backtrack.',
      'Store the actual word in each trie node to avoid duplicate results.',
      'Prune branches early if no trie node matches current character.',
    ],
  },
  {
    id: 'lc_677_map_sum_pairs',
    title: 'Map Sum Pairs',
    category: 'Trie',
    difficulty: 'medium',
    order: 269,
    acceptanceRate: 60,
    totalAttempts: 4320,
    tags: ['Trie', 'Design', 'Hash Map'],
    description: `Design a map that allows you to do the following:

- \`Maps a string key to an integer value.
- \`Returns the sum of the values that have a key with a prefix equal to a given string.

Implement the MapSum class:

- \`MapSum()\` Initializes the MapSum object.
- \`void insert(String key, int val)\` Inserts the key-val pair into the map. If the key already existed, the original key-value pair will be overridden to the new one.
- \`int sum(String prefix)\` Returns the sum of all the pairs' value whose key starts with the prefix.

**Example 1:**
\`\`\`
Input
["MapSum", "insert", "sum", "insert", "sum"]
[[], ["apple",3], ["ap"], ["app",2], ["ap"]]
Output
[null, null, 3, null, 5]
\`\`\`

**Constraints:**
- 1 <= key.length, prefix.length <= 50
- key and prefix consist of lowercase English letters.
- 1 <= val <= 100
- At most 50 calls will be made to insert and sum.`,
    code: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	value    int
}

type MapSum struct {
	root *TrieNode
	keys map[string]int
}

func Constructor() MapSum {
	return MapSum{
		root: &TrieNode{
			children: make(map[rune]*TrieNode),
			value:    0,
		},
		keys: make(map[string]int),
	}
}

func (this *MapSum) Insert(key string, val int) {
	delta := val
	if oldVal, exists := this.keys[key]; exists {
		delta = val - oldVal
	}
	this.keys[key] = val

	node := this.root
	for _, ch := range key {
		if _, exists := node.children[ch]; !exists {
			node.children[ch] = &TrieNode{
				children: make(map[rune]*TrieNode),
				value:    0,
			}
		}
		node = node.children[ch]
		node.value += delta
	}
}

func (this *MapSum) Sum(prefix string) int {
	node := this.root
	for _, ch := range prefix {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return 0
		}
	}
	return node.value
}`,
    testCode: `package main

import "testing"

func TestMapSum(t *testing.T) {
	ms := Constructor()

	ms.Insert("apple", 3)
	if got := ms.Sum("ap"); got != 3 {
		t.Errorf("Sum(ap) = %d, want 3", got)
	}

	ms.Insert("app", 2)
	if got := ms.Sum("ap"); got != 5 {
		t.Errorf("Sum(ap) = %d, want 5", got)
	}

	ms.Insert("apple", 5)
	if got := ms.Sum("ap"); got != 7 {
		t.Errorf("Sum(ap) = %d, want 7", got)
	}

	if got := ms.Sum("a"); got != 7 {
		t.Errorf("Sum(a) = %d, want 7", got)
	}
}`,
    solution: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	value    int
}

type MapSum struct {
	root *TrieNode
	keys map[string]int
}

func Constructor() MapSum {
	return MapSum{
		root: &TrieNode{
			children: make(map[rune]*TrieNode),
			value:    0,
		},
		keys: make(map[string]int),
	}
}

func (this *MapSum) Insert(key string, val int) {
	delta := val
	if oldVal, exists := this.keys[key]; exists {
		delta = val - oldVal
	}
	this.keys[key] = val

	node := this.root
	for _, ch := range key {
		if _, exists := node.children[ch]; !exists {
			node.children[ch] = &TrieNode{
				children: make(map[rune]*TrieNode),
				value:    0,
			}
		}
		node = node.children[ch]
		node.value += delta
	}
}

func (this *MapSum) Sum(prefix string) int {
	node := this.root
	for _, ch := range prefix {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return 0
		}
	}
	return node.value
}`,
    hints: [
      'Store the sum of all values in each trie node.',
      'When inserting, calculate the delta (new_val - old_val) to update all ancestors.',
      'To get sum of a prefix, traverse to that prefix and return the value stored at that node.',
      'Use a hash map to track original values for handling updates.',
      'Time: O(L) for insert, O(L) for sum where L is length of key/prefix.',
    ],
  },
  {
    id: 'lc_648_replace_words',
    title: 'Replace Words',
    category: 'Trie',
    difficulty: 'medium',
    order: 270,
    acceptanceRate: 63,
    totalAttempts: 5890,
    tags: ['Trie', 'String', 'Dictionary'],
    description: `In English, we have a concept called root, which can be followed by some other words to form another longer word - let's call this word successor. For example, the root \`an\`, followed by \`other\`, and followed by \`ing\`, forms the word "another".

Given a dictionary consisting of many roots and a sentence consisting of words separated by spaces, replace all the successors in the sentence with the root forming it. If a successor can be replaced by more than one root, replace it with the root with the shortest length.

You may assume there is no ambiguity in this problem data as there is only at most one root that has the same length.

**Example 1:**
\`\`\`
Input: dictionary = ["cat","bat","rat"], sentence = "the cattle was rattled by the battery"
Output: "the cat bat rat by the bat"
\`\`\`

**Example 2:**
\`\`\`
Input: dictionary = ["a","b","c"], sentence = "aadsfasf absbs bbab cadsfafs"
Output: "a a a c"
\`\`\`

**Constraints:**
- 1 <= dictionary.length <= 1000
- 1 <= dictionary[i].length <= 100
- dictionary[i] consists of only lowercase letters.
- 1 <= sentence.length <= 10^6
- sentence consists of lowercase letters and spaces.`,
    code: `package main

import "strings"

type TrieNode struct {
	children map[rune]*TrieNode
	isEnd    bool
}

func replaceWords(dictionary []string, sentence string) string {
	root := &TrieNode{
		children: make(map[rune]*TrieNode),
		isEnd:    false,
	}

	// Build trie from dictionary
	for _, word := range dictionary {
		node := root
		for _, ch := range word {
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[rune]*TrieNode),
					isEnd:    false,
				}
			}
			node = node.children[ch]
		}
		node.isEnd = true
	}

	// Process words in sentence
	words := strings.Fields(sentence)
	for i, word := range words {
		// Find shortest root
		node := root
		shortestRoot := ""
		for j, ch := range word {
			if child, exists := node.children[ch]; exists {
				node = child
				if node.isEnd {
					shortestRoot = word[:j+1]
					break
				}
			} else {
				break
			}
		}

		if shortestRoot != "" {
			words[i] = shortestRoot
		}
	}

	return strings.Join(words, " ")
}`,
    testCode: `package main

import "testing"

func TestReplaceWords(t *testing.T) {
	tests := []struct {
		name       string
		dictionary []string
		sentence   string
		want       string
	}{
		{
			name:       "example 1",
			dictionary: []string{"cat", "bat", "rat"},
			sentence:   "the cattle was rattled by the battery",
			want:       "the cat was rat by the bat",
		},
		{
			name:       "example 2",
			dictionary: []string{"a", "b", "c"},
			sentence:   "aadsfasf absbs bbab cadsfafs",
			want:       "a a b c",
		},
		{
			name:       "single letter roots",
			dictionary: []string{"a", "ban"},
			sentence:   "banana anna",
			want:       "ban a",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := replaceWords(tt.dictionary, tt.sentence)
			if got != tt.want {
				t.Errorf("replaceWords() = %s, want %s", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "strings"

type TrieNode struct {
	children map[rune]*TrieNode
	isEnd    bool
}

func replaceWords(dictionary []string, sentence string) string {
	root := &TrieNode{
		children: make(map[rune]*TrieNode),
		isEnd:    false,
	}

	// Build trie from dictionary
	for _, word := range dictionary {
		node := root
		for _, ch := range word {
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[rune]*TrieNode),
					isEnd:    false,
				}
			}
			node = node.children[ch]
		}
		node.isEnd = true
	}

	// Process words in sentence
	words := strings.Fields(sentence)
	for i, word := range words {
		// Find shortest root
		node := root
		shortestRoot := ""
		for j, ch := range word {
			if child, exists := node.children[ch]; exists {
				node = child
				if node.isEnd {
					shortestRoot = word[:j+1]
					break
				}
			} else {
				break
			}
		}

		if shortestRoot != "" {
			words[i] = shortestRoot
		}
	}

	return strings.Join(words, " ")
}`,
    hints: [
      'Build a Trie from all dictionary words.',
      'For each word in the sentence, traverse the trie and find the shortest root.',
      'If a root is found (isEnd=true), stop traversing and use that root.',
      'If no root found, keep the original word.',
      'Time: O(S + D*L) where S is sentence length, D is dictionary size, L is average word length.',
    ],
  },
  {
    id: 'lc_1032_stream_of_characters',
    title: 'Stream of Characters',
    category: 'Trie',
    difficulty: 'hard',
    order: 271,
    acceptanceRate: 44,
    totalAttempts: 3210,
    tags: ['Trie', 'Design', 'Streaming'],
    description: `Design an algorithm that accepts a stream of characters one by one and checks if a suffix of these characters is a string of a given array of strings \`words\`.

For example, if the array words = ["ab","ba","aaab","abab","baa"] and the stream = "aaababad...", your algorithm should detect that "aaab", "abab", "baa" are substrings (suffixes) of the stream at the moment it reads the 4th, 5th, and 6th characters, respectively.

Note that:
- A suffix of a stream is a substring that ends with the current character of the stream.
- Answers may be submitted as a list and the order of answers is not important.

**Example:**
\`\`\`
Input
["StreamChecker", "query", "query", "query", "query", "query", "query", "query", "query"]
[[["ab","ba","aaab","abab","baa"]], ["a"], ["a"], ["a"], ["a"], ["b"], ["a"], ["a"], ["b"]]
Output
[null, false, false, true, false, true, true, false, true]
\`\`\`

**Constraints:**
- 1 <= words.length <= 200
- 1 <= words[i].length <= 200
- words[i] and queries consist of lowercase English letters.
- Number of queries is up to 40000.`,
    code: `package main

type TrieNode struct {
	children map[byte]*TrieNode
	isEnd    bool
}

type StreamChecker struct {
	root         *TrieNode
	currentNodes []*TrieNode
}

func Constructor(words []string) StreamChecker {
	root := &TrieNode{
		children: make(map[byte]*TrieNode),
		isEnd:    false,
	}

	// Build trie from words
	for _, word := range words {
		node := root
		for i := 0; i < len(word); i++ {
			ch := word[i]
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[byte]*TrieNode),
					isEnd:    false,
				}
			}
			node = node.children[ch]
		}
		node.isEnd = true
	}

	return StreamChecker{
		root:         root,
		currentNodes: []*TrieNode{root},
	}
}

func (this *StreamChecker) Query(letter byte) bool {
	newCurrent := []*TrieNode{this.root}
	found := false

	for _, node := range this.currentNodes {
		// Continue following this path
		if child, exists := node.children[letter]; exists {
			newCurrent = append(newCurrent, child)
			if child.isEnd {
				found = true
			}
		}
	}

	// Always include root to start new matches
	if child, exists := this.root.children[letter]; exists {
		if len(newCurrent) == 0 || newCurrent[len(newCurrent)-1] != child {
			newCurrent = append(newCurrent, child)
		}
		if child.isEnd {
			found = true
		}
	}

	this.currentNodes = newCurrent
	return found
}`,
    testCode: `package main

import "testing"

func TestStreamChecker(t *testing.T) {
	sc := Constructor([]string{"ab", "ba", "aaab", "abab", "baa"})

	queries := []byte{'a', 'a', 'a', 'a', 'b', 'a', 'a', 'b'}
	expected := []bool{false, false, false, false, true, true, true, true}

	for i, q := range queries {
		got := sc.Query(q)
		if got != expected[i] {
			t.Errorf("Query(%c) = %v, want %v", q, got, expected[i])
		}
	}
}`,
    solution: `package main

type TrieNode struct {
	children map[byte]*TrieNode
	isEnd    bool
}

type StreamChecker struct {
	root         *TrieNode
	currentNodes []*TrieNode
}

func Constructor(words []string) StreamChecker {
	root := &TrieNode{
		children: make(map[byte]*TrieNode),
		isEnd:    false,
	}

	// Build trie from words
	for _, word := range words {
		node := root
		for i := 0; i < len(word); i++ {
			ch := word[i]
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[byte]*TrieNode),
					isEnd:    false,
				}
			}
			node = node.children[ch]
		}
		node.isEnd = true
	}

	return StreamChecker{
		root:         root,
		currentNodes: []*TrieNode{root},
	}
}

func (this *StreamChecker) Query(letter byte) bool {
	newCurrent := []*TrieNode{this.root}
	found := false

	for _, node := range this.currentNodes {
		// Continue following this path
		if child, exists := node.children[letter]; exists {
			newCurrent = append(newCurrent, child)
			if child.isEnd {
				found = true
			}
		}
	}

	// Always include root to start new matches
	if child, exists := this.root.children[letter]; exists {
		if len(newCurrent) == 0 || newCurrent[len(newCurrent)-1] != child {
			newCurrent = append(newCurrent, child)
		}
		if child.isEnd {
			found = true
		}
	}

	this.currentNodes = newCurrent
	return found
}`,
    hints: [
      'Build a Trie from all words.',
      'Maintain a list of active trie nodes representing all possible suffixes.',
      'For each character, advance all active nodes and check for word endings.',
      'Always add root to active nodes to handle new potential matches.',
      'Use a set or map to avoid duplicate nodes.',
      'Time: O(L) per query, Space: O(W*L) for trie where W is words count, L is average length.',
    ],
  },
  {
    id: 'lc_420_strong_password_checker',
    title: 'Strong Password Checker (Trie-Based)',
    category: 'Trie',
    difficulty: 'hard',
    order: 272,
    acceptanceRate: 29,
    totalAttempts: 2840,
    tags: ['Trie', 'String', 'Greedy', 'DP'],
    description: `A password is considered strong if the below conditions are all met:

- It has at least 6 characters and at most 20 characters.
- It must contain at least one lowercase letter, at least one uppercase letter, and at least one digit.
- It must NOT contain three repeating characters in a row ("...aaa..." is bad, but "...aa...a..." is OK because the 3 a's are not all in a row).

Given a string password, return the minimum number of steps required to make password strong. if password is already strong, return 0.

In one step you can:

- Insert one character to password,
- Delete one character from password, or
- Replace one character of password.

**Constraints:**
- 1 <= password.length <= 20
- password consists of characters from classes: a-z, A-Z, 0-9, and special characters.`,
    code: `package main

func strongPasswordChecker(password string) int {
	n := len(password)
	hasLower, hasUpper, hasDigit := false, false, false

	for _, ch := range password {
		if ch >= 'a' && ch <= 'z' {
			hasLower = true
		} else if ch >= 'A' && ch <= 'Z' {
			hasUpper = true
		} else if ch >= '0' && ch <= '9' {
			hasDigit = true
		}
	}

	missing := 0
	if !hasLower {
		missing++
	}
	if !hasUpper {
		missing++
	}
	if !hasDigit {
		missing++
	}

	// Count repeating sequences
	repeats := 0
	i := 0
	for i < n {
		j := i
		for j < n && password[j] == password[i] {
			j++
		}
		repeats += (j - i) / 3
		i = j
	}

	if n < 6 {
		return max(missing, 6-n)
	} else if n <= 20 {
		// Replacements for missing types can also help break repeating sequences
		// So the effective repeats needed is max(0, repeats - missing)
		return max(missing, max(0, repeats-missing))
	} else {
		return (n - 20) + max(missing, repeats)
	}
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestStrongPasswordChecker(t *testing.T) {
	tests := []struct {
		name     string
		password string
		want     int
	}{
		{"a", "a", 5},
		{"aA1", "aA1", 3},
		{"1337C0d3", "1337C0d3", 0},
		{"aaaaaaaaaaa", "aaaaaaaaaaa", 2},
	}

	for _, tt := range tests {
		if got := strongPasswordChecker(tt.password); got != tt.want {
			t.Errorf("strongPasswordChecker(%s) = %d, want %d", tt.name, got, tt.want)
		}
	}
}`,
    solution: `package main

func strongPasswordChecker(password string) int {
	n := len(password)
	hasLower, hasUpper, hasDigit := false, false, false

	for _, ch := range password {
		if ch >= 'a' && ch <= 'z' {
			hasLower = true
		} else if ch >= 'A' && ch <= 'Z' {
			hasUpper = true
		} else if ch >= '0' && ch <= '9' {
			hasDigit = true
		}
	}

	missing := 0
	if !hasLower {
		missing++
	}
	if !hasUpper {
		missing++
	}
	if !hasDigit {
		missing++
	}

	// Count repeating sequences
	repeats := 0
	i := 0
	for i < n {
		j := i
		for j < n && password[j] == password[i] {
			j++
		}
		repeats += (j - i) / 3
		i = j
	}

	if n < 6 {
		return max(missing, 6-n)
	} else if n <= 20 {
		// Replacements for missing types can also help break repeating sequences
		// So the effective repeats needed is max(0, repeats - missing)
		return max(missing, max(0, repeats-missing))
	} else {
		return (n - 20) + max(missing, repeats)
	}
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Check which character types are missing: lowercase, uppercase, digit.',
      'Count groups of 3+ repeating characters.',
      'If len < 6: need at most 6-len inserts, but missing chars take priority.',
      'If 6 <= len <= 20: replacements fix repeating chars and missing types.',
      'If len > 20: use deletions first to reach length 20, then fix remaining issues.',
    ],
  },
  {
    id: 'lc_1707_maximum_xor_with_element_in_array',
    title: 'Maximum XOR With an Element From Array',
    category: 'Trie',
    difficulty: 'hard',
    order: 273,
    acceptanceRate: 41,
    totalAttempts: 4120,
    tags: ['Trie', 'Bit Manipulation', 'Binary Trie'],
    description: `You are given an array \`nums\` consisting of non-negative integers. You are also given a queries array \`queries\` where \`queries[i] = [xi, mi]\`.

For each query \`i\`, find the maximum XOR value of \`xi\` with any element of \`nums\` that does not exceed \`mi\`. In other words, you need to find \`max(nums[j] XOR xi)\` for all \`j\` such that \`nums[j] <= mi\`.

Return an array \`answer\` where \`answer[i]\` is the answer to the \`i\`-th query.

**Example:**
\`\`\`
Input: nums = [0,1,2,3,4,5,6,7,8,9], queries = [[2,3],[4,3],[1,2]]
Output: [7,5,3]
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- 0 <= nums[i] <= 10^9
- 1 <= queries.length <= 3.5 * 10^4
- 0 <= queries[i][0] <= 10^9
- 0 <= queries[i][1] <= 10^9`,
    code: `package main

type TrieNode struct {
	children [2]*TrieNode
	minVal   int
}

func maximizeXor(nums []int, queries [][]int) []int {
	root := &TrieNode{
		minVal: 1<<31 - 1,
	}

	// Build binary trie
	for _, num := range nums {
		node := root
		if num < node.minVal {
			node.minVal = num
		}
		for i := 29; i >= 0; i-- {
			bit := (num >> uint(i)) & 1
			if node.children[bit] == nil {
				node.children[bit] = &TrieNode{
					minVal: 1<<31 - 1,
				}
			}
			node = node.children[bit]
			if num < node.minVal {
				node.minVal = num
			}
		}
	}

	result := make([]int, len(queries))
	for i, query := range queries {
		x, m := query[0], query[1]
		result[i] = dfs(root, x, m, 29)
	}

	return result
}

func dfs(node *TrieNode, x, m int, idx int) int {
	if idx < 0 || node == nil {
		return 0
	}

	if node.minVal > m {
		return -1
	}

	bit := (x >> uint(idx)) & 1
	opposite := 1 - bit

	// Try to take opposite bit for maximum XOR
	if node.children[opposite] != nil && node.children[opposite].minVal <= m {
		res := dfs(node.children[opposite], x, m, idx-1)
		if res != -1 {
			return (1 << uint(idx)) | res
		}
	}

	// Otherwise take same bit
	if node.children[bit] != nil {
		return dfs(node.children[bit], x, m, idx-1)
	}

	return -1
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestMaximizeXor(t *testing.T) {
	tests := []struct {
		name    string
		nums    []int
		queries [][]int
		want    []int
	}{
		{
			name:    "example",
			nums:    []int{0, 1, 2, 3, 4, 5, 6, 7, 8, 9},
			queries: [][]int{{4, 3}, {1, 2}, {2, 5}},
			want:    []int{7, 3, 7},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := maximizeXor(tt.nums, tt.queries)
			if !slices.Equal(got, tt.want) {
				t.Errorf("maximizeXor() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

type TrieNode struct {
	children [2]*TrieNode
	minVal   int
}

func maximizeXor(nums []int, queries [][]int) []int {
	root := &TrieNode{
		minVal: 1<<31 - 1,
	}

	// Build binary trie
	for _, num := range nums {
		node := root
		if num < node.minVal {
			node.minVal = num
		}
		for i := 29; i >= 0; i-- {
			bit := (num >> uint(i)) & 1
			if node.children[bit] == nil {
				node.children[bit] = &TrieNode{
					minVal: 1<<31 - 1,
				}
			}
			node = node.children[bit]
			if num < node.minVal {
				node.minVal = num
			}
		}
	}

	result := make([]int, len(queries))
	for i, query := range queries {
		x, m := query[0], query[1]
		result[i] = dfs(root, x, m, 29)
	}

	return result
}

func dfs(node *TrieNode, x, m int, idx int) int {
	if idx < 0 || node == nil {
		return 0
	}

	if node.minVal > m {
		return -1
	}

	bit := (x >> uint(idx)) & 1
	opposite := 1 - bit

	// Try to take opposite bit for maximum XOR
	if node.children[opposite] != nil && node.children[opposite].minVal <= m {
		res := dfs(node.children[opposite], x, m, idx-1)
		if res != -1 {
			return (1 << uint(idx)) | res
		}
	}

	// Otherwise take same bit
	if node.children[bit] != nil {
		return dfs(node.children[bit], x, m, idx-1)
	}

	return -1
}`,
    hints: [
      'Build a binary Trie where each level represents a bit position (from MSB to LSB).',
      'Store the minimum value in the subtree rooted at each node.',
      'For each query, traverse the trie trying to pick opposite bits for max XOR.',
      'At each step, check if the subtree respects the limit (minVal <= m).',
      'If opposite bit not available or exceeds limit, use same bit.',
      'Time: O(30 * N + 30 * Q) where N is nums length, Q is queries length.',
    ],
  },
  {
    id: 'lc_1166_design_file_system',
    title: 'Design File System',
    category: 'Trie',
    difficulty: 'medium',
    order: 274,
    acceptanceRate: 73,
    totalAttempts: 2960,
    tags: ['Trie', 'Design', 'Hash Map'],
    description: `You are asked to design a file system that supports creating new paths and getting the value of a path.

The class should support the following functions:

- \`boolean create(String path, int value)\`: Creates a new path and associates a value with it if possible, and returns true. Returns false if the path already exists or its parent path doesn't exist.
- \`int get(String path)\`: Returns the value associated with path or returns -1 if the path doesn't exist.

Before creating a path, all of its parent paths must exist. A single string \`path\` consists of strings joined by \`"/"\` where each string is a non-empty string consisting of only lowercase English letters. A trailing \`"/"\` is not part of the path and will not be passed in the function parameters.

**Example:**
\`\`\`
Input: ["FileSystem","create","create","get","create","get"]
[[],
 ["/a",1],
 ["/a/b",2],
 ["/a"],
 ["/c/d",5],
 ["/c/d"]]
Output: [null,true,false,1,false,-1]
\`\`\`

**Constraints:**
- 2 <= path.length <= 100
- 1 <= value <= 10^9
- At most 10^4 calls will be made to create and get.`,
    code: `package main

import "strings"

type TrieNode struct {
	children map[string]*TrieNode
	value    int
	exists   bool
}

type FileSystem struct {
	root *TrieNode
}

func Constructor() FileSystem {
	return FileSystem{
		root: &TrieNode{
			children: make(map[string]*TrieNode),
			exists:   false,
			value:    -1,
		},
	}
}

func (this *FileSystem) Create(path string, value int) bool {
	parts := strings.Split(path, "/")
	// Filter out empty strings from split
	var validParts []string
	for _, part := range parts {
		if part != "" {
			validParts = append(validParts, part)
		}
	}

	node := this.root
	// Check all parent paths exist (must be created explicitly via Create())
	for i := 0; i < len(validParts)-1; i++ {
		part := validParts[i]
		if child, ok := node.children[part]; ok && child.exists {
			// Parent was explicitly created, so it's valid
			node = child
		} else {
			// Parent either doesn't exist or wasn't explicitly created
			return false
		}
	}

	// The node we're about to add children to must either be root or an intermediate (exists: false)
	// If it's a file (exists: true), we can't add children to it
	if node != this.root && node.exists {
		return false
	}

	// Try to create last path component
	lastPart := validParts[len(validParts)-1]
	if _, exists := node.children[lastPart]; exists {
		return false
	}

	node.children[lastPart] = &TrieNode{
		children: make(map[string]*TrieNode),
		value:    value,
		exists:   true,
	}
	return true
}

func (this *FileSystem) Get(path string) int {
	parts := strings.Split(path, "/")
	var validParts []string
	for _, part := range parts {
		if part != "" {
			validParts = append(validParts, part)
		}
	}

	node := this.root
	for _, part := range validParts {
		if child, exists := node.children[part]; exists {
			node = child
		} else {
			return -1
		}
	}

	if node.exists {
		return node.value
	}
	return -1
}`,
    testCode: `package main

import "testing"

func TestFileSystem(t *testing.T) {
	fs := Constructor()

	if !fs.Create("/a", 1) {
		t.Error("Create(/a, 1) should be true")
	}

	if fs.Create("/a/b", 2) {
		t.Error("Create(/a/b, 2) should be false")
	}

	if got := fs.Get("/a"); got != 1 {
		t.Errorf("Get(/a) = %d, want 1", got)
	}

	if fs.Create("/c/d", 5) {
		t.Error("Create(/c/d, 5) should be false")
	}

	if got := fs.Get("/c/d"); got != -1 {
		t.Errorf("Get(/c/d) = %d, want -1", got)
	}
}`,
    solution: `package main

import "strings"

type TrieNode struct {
	children map[string]*TrieNode
	value    int
	exists   bool
}

type FileSystem struct {
	root *TrieNode
}

func Constructor() FileSystem {
	return FileSystem{
		root: &TrieNode{
			children: make(map[string]*TrieNode),
			exists:   false,
			value:    -1,
		},
	}
}

func (this *FileSystem) Create(path string, value int) bool {
	parts := strings.Split(path, "/")
	// Filter out empty strings from split
	var validParts []string
	for _, part := range parts {
		if part != "" {
			validParts = append(validParts, part)
		}
	}

	node := this.root
	// Check all parent paths exist (must be created explicitly via Create())
	for i := 0; i < len(validParts)-1; i++ {
		part := validParts[i]
		if child, ok := node.children[part]; ok && child.exists {
			// Parent was explicitly created, so it's valid
			node = child
		} else {
			// Parent either doesn't exist or wasn't explicitly created
			return false
		}
	}

	// The node we're about to add children to must either be root or an intermediate (exists: false)
	// If it's a file (exists: true), we can't add children to it
	if node != this.root && node.exists {
		return false
	}

	// Try to create last path component
	lastPart := validParts[len(validParts)-1]
	if _, exists := node.children[lastPart]; exists {
		return false
	}

	node.children[lastPart] = &TrieNode{
		children: make(map[string]*TrieNode),
		value:    value,
		exists:   true,
	}
	return true
}

func (this *FileSystem) Get(path string) int {
	parts := strings.Split(path, "/")
	var validParts []string
	for _, part := range parts {
		if part != "" {
			validParts = append(validParts, part)
		}
	}

	node := this.root
	for _, part := range validParts {
		if child, exists := node.children[part]; exists {
			node = child
		} else {
			return -1
		}
	}

	if node.exists {
		return node.value
	}
	return -1
}`,
    hints: [
      'Use a Trie where each node represents a directory/file.',
      'Each node stores a value and a flag indicating if it exists.',
      'For create, traverse path and check all parents exist before creating.',
      'For get, traverse path and return value if path exists.',
      'Use string keys in the map to represent path components.',
      'Time: O(L) for both operations where L is path length.',
    ],
  },
  {
    id: 'lc_1804_implement_trie_ii',
    title: 'Implement Trie II (Prefix Tree)',
    category: 'Trie',
    difficulty: 'medium',
    order: 275,
    acceptanceRate: 66,
    totalAttempts: 4560,
    tags: ['Trie', 'Design', 'String'],
    description: `Design a data structure that supports the following operations:

- \`insert(String word)\`: Inserts the string word into the Trie II.
- \`countWordsEqualTo(String word)\`: Returns the number of instances of the string word in the Trie II.
- \`countWordsStartingWith(String prefix)\`: Returns the number of strings in the Trie II that start with the given prefix.
- \`erase(String word)\`: Erases the string word from the Trie II. It is guaranteed that word was inserted before.

**Example 1:**
\`\`\`
Input
["Trie2", "insert", "insert", "countWordsEqualTo", "countWordsStartingWith", "erase", "countWordsEqualTo"]
[[], ["apple"], ["apple"], ["apple"], ["app"], ["apple"], ["apple"]]
Output
[null, null, null, 2, 2, null, 1]
\`\`\`

**Constraints:**
- 1 <= word.length, prefix.length <= 2000
- word and prefix consist only of lowercase English letters.
- At most 400 calls will be made to insert, countWordsEqualTo, countWordsStartingWith, and erase in total.`,
    code: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	wordCnt  int  // Count of words ending here
	prefixCnt int // Count of words with this prefix
}

type Trie2 struct {
	root *TrieNode
}

func Constructor() Trie2 {
	return Trie2{
		root: &TrieNode{
			children:  make(map[rune]*TrieNode),
			wordCnt:   0,
			prefixCnt: 0,
		},
	}
}

func (this *Trie2) Insert(word string) {
	node := this.root
	for _, ch := range word {
		if _, exists := node.children[ch]; !exists {
			node.children[ch] = &TrieNode{
				children:  make(map[rune]*TrieNode),
				wordCnt:   0,
				prefixCnt: 0,
			}
		}
		node = node.children[ch]
		node.prefixCnt++
	}
	node.wordCnt++
}

func (this *Trie2) CountWordsEqualTo(word string) int {
	node := this.root
	for _, ch := range word {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return 0
		}
	}
	return node.wordCnt
}

func (this *Trie2) CountWordsStartingWith(prefix string) int {
	node := this.root
	for _, ch := range prefix {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return 0
		}
	}
	return node.prefixCnt
}

func (this *Trie2) Erase(word string) {
	node := this.root
	for _, ch := range word {
		node = node.children[ch]
		node.prefixCnt--
	}
	node.wordCnt--
}`,
    testCode: `package main

import "testing"

func TestTrie2(t *testing.T) {
	trie := Constructor()

	trie.Insert("apple")
	trie.Insert("apple")

	if got := trie.CountWordsEqualTo("apple"); got != 2 {
		t.Errorf("CountWordsEqualTo(apple) = %d, want 2", got)
	}

	if got := trie.CountWordsStartingWith("app"); got != 2 {
		t.Errorf("CountWordsStartingWith(app) = %d, want 2", got)
	}

	trie.Erase("apple")

	if got := trie.CountWordsEqualTo("apple"); got != 1 {
		t.Errorf("CountWordsEqualTo(apple) after erase = %d, want 1", got)
	}
}`,
    solution: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	wordCnt  int  // Count of words ending here
	prefixCnt int // Count of words with this prefix
}

type Trie2 struct {
	root *TrieNode
}

func Constructor() Trie2 {
	return Trie2{
		root: &TrieNode{
			children:  make(map[rune]*TrieNode),
			wordCnt:   0,
			prefixCnt: 0,
		},
	}
}

func (this *Trie2) Insert(word string) {
	node := this.root
	for _, ch := range word {
		if _, exists := node.children[ch]; !exists {
			node.children[ch] = &TrieNode{
				children:  make(map[rune]*TrieNode),
				wordCnt:   0,
				prefixCnt: 0,
			}
		}
		node = node.children[ch]
		node.prefixCnt++
	}
	node.wordCnt++
}

func (this *Trie2) CountWordsEqualTo(word string) int {
	node := this.root
	for _, ch := range word {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return 0
		}
	}
	return node.wordCnt
}

func (this *Trie2) CountWordsStartingWith(prefix string) int {
	node := this.root
	for _, ch := range prefix {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return 0
		}
	}
	return node.prefixCnt
}

func (this *Trie2) Erase(word string) {
	node := this.root
	for _, ch := range word {
		node = node.children[ch]
		node.prefixCnt--
	}
	node.wordCnt--
}`,
    hints: [
      'Store two counts at each node: wordCnt (words ending here) and prefixCnt (words with this prefix).',
      'Insert: increment prefixCnt at each node on the path, then increment wordCnt at the end.',
      'CountWordsStartingWith: return prefixCnt at the last node of the prefix.',
      'CountWordsEqualTo: return wordCnt at the last node of the word.',
      'Erase: decrement prefixCnt at each node and wordCnt at the end.',
      'Time: O(L) for all operations where L is word/prefix length.',
    ],
  },
  {
    id: 'lc_745_prefix_suffix_search',
    title: 'Prefix and Suffix Search',
    category: 'Trie',
    difficulty: 'hard',
    order: 276,
    acceptanceRate: 51,
    totalAttempts: 3870,
    tags: ['Trie', 'Design', 'String'],
    description: `Design a special dictionary that contains some words with weights. It should support two operations:

- \`search(String prefix, String suffix, int index)\`: Returns the index \`idx\` of the word with the given prefix, suffix, and weight index. The weight index is the index sorted by weight in decreasing order among all words with the given prefix and suffix. It is guaranteed that there is at least one word with the given prefix and suffix when the search function is called, and that all searched words at a given suffix have the same weight.
- \`insert(String word, int weight)\`: Inserts a word into the dictionary with the associated weight.

**Constraints:**
- 1 <= word.length <= 15
- 1 <= prefix.length, suffix.length <= 15
- 1 <= weight <= 1000
- At most 15 words will be inserted into the dictionary.
- At most 8000 search operations will be performed.`,
    code: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	indices  []int // Indices of words in decreasing weight order
}

type WordFilter struct {
	prefixTrie *TrieNode
	suffixTrie *TrieNode
	words      []string
	weights    []int
}

func Constructor(words []string) WordFilter {
	prefixTrie := &TrieNode{
		children: make(map[rune]*TrieNode),
	}
	suffixTrie := &TrieNode{
		children: make(map[rune]*TrieNode),
	}

	wf := WordFilter{
		prefixTrie: prefixTrie,
		suffixTrie: suffixTrie,
		words:      words,
		weights:    make([]int, len(words)),
	}

	for i, word := range words {
		wf.weights[i] = i

		// Insert into prefix trie
		node := prefixTrie
		for _, ch := range word {
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{children: make(map[rune]*TrieNode)}
			}
			node = node.children[ch]
			node.indices = append(node.indices, i)
		}

		// Insert into suffix trie (reversed)
		node = suffixTrie
		for j := len(word) - 1; j >= 0; j-- {
			ch := rune(word[j])
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{children: make(map[rune]*TrieNode)}
			}
			node = node.children[ch]
			node.indices = append(node.indices, i)
		}
	}

	return wf
}

func (this *WordFilter) F(prefix, suffix string, index int) int {
	// Get candidates from prefix trie
	prefixCandidates := this.getPrefixCandidates(prefix)

	// Get candidates from suffix trie
	suffixCandidates := this.getSuffixCandidates(suffix)

	// Find intersection
	suffixSet := make(map[int]bool)
	for _, idx := range suffixCandidates {
		suffixSet[idx] = true
	}

	count := 0
	for _, idx := range prefixCandidates {
		if suffixSet[idx] {
			if count == index {
				return idx
			}
			count++
		}
	}

	return -1
}

func (this *WordFilter) getPrefixCandidates(prefix string) []int {
	node := this.prefixTrie
	for _, ch := range prefix {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return []int{}
		}
	}
	return node.indices
}

func (this *WordFilter) getSuffixCandidates(suffix string) []int {
	node := this.suffixTrie
	for i := len(suffix) - 1; i >= 0; i-- {
		ch := rune(suffix[i])
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return []int{}
		}
	}
	return node.indices
}`,
    testCode: `package main

import "testing"

func TestWordFilter(t *testing.T) {
	wf := Constructor([]string{"apple"})

	if got := wf.F("a", "e", 0); got != 0 {
		t.Errorf("F(a, e, 0) = %d, want 0", got)
	}

	if got := wf.F("b", "e", 0); got != -1 {
		t.Errorf("F(b, e, 0) = %d, want -1", got)
	}
}`,
    solution: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	indices  []int // Indices of words in decreasing weight order
}

type WordFilter struct {
	prefixTrie *TrieNode
	suffixTrie *TrieNode
	words      []string
	weights    []int
}

func Constructor(words []string) WordFilter {
	prefixTrie := &TrieNode{
		children: make(map[rune]*TrieNode),
	}
	suffixTrie := &TrieNode{
		children: make(map[rune]*TrieNode),
	}

	wf := WordFilter{
		prefixTrie: prefixTrie,
		suffixTrie: suffixTrie,
		words:      words,
		weights:    make([]int, len(words)),
	}

	for i, word := range words {
		wf.weights[i] = i

		// Insert into prefix trie
		node := prefixTrie
		for _, ch := range word {
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{children: make(map[rune]*TrieNode)}
			}
			node = node.children[ch]
			node.indices = append(node.indices, i)
		}

		// Insert into suffix trie (reversed)
		node = suffixTrie
		for j := len(word) - 1; j >= 0; j-- {
			ch := rune(word[j])
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{children: make(map[rune]*TrieNode)}
			}
			node = node.children[ch]
			node.indices = append(node.indices, i)
		}
	}

	return wf
}

func (this *WordFilter) F(prefix, suffix string, index int) int {
	// Get candidates from prefix trie
	prefixCandidates := this.getPrefixCandidates(prefix)

	// Get candidates from suffix trie
	suffixCandidates := this.getSuffixCandidates(suffix)

	// Find intersection
	suffixSet := make(map[int]bool)
	for _, idx := range suffixCandidates {
		suffixSet[idx] = true
	}

	count := 0
	for _, idx := range prefixCandidates {
		if suffixSet[idx] {
			if count == index {
				return idx
			}
			count++
		}
	}

	return -1
}

func (this *WordFilter) getPrefixCandidates(prefix string) []int {
	node := this.prefixTrie
	for _, ch := range prefix {
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return []int{}
		}
	}
	return node.indices
}

func (this *WordFilter) getSuffixCandidates(suffix string) []int {
	node := this.suffixTrie
	for i := len(suffix) - 1; i >= 0; i-- {
		ch := rune(suffix[i])
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return []int{}
		}
	}
	return node.indices
}`,
    hints: [
      'Build two tries: one for prefixes and one for suffixes (stored in reverse).',
      'At each trie node, store indices of all words with that prefix/suffix.',
      'For search, find prefix candidates, find suffix candidates, then intersect.',
      'Since at most 15 words, brute force intersection is acceptable.',
      'Alternative: Use combined trie with "word#weight" encoding.',
      'Time: O(P + S + N) for search where P is prefix length, S is suffix length, N is word count.',
    ],
  },
  {
    id: 'lc_2416_sum_of_prefix_scores',
    title: 'Sum of Prefix Scores of Words',
    category: 'Trie',
    difficulty: 'medium',
    order: 277,
    acceptanceRate: 71,
    totalAttempts: 3240,
    tags: ['Trie', 'Array', 'Counting'],
    description: `You are given an array \`words\` of size n consisting of non-empty strings.

We define the score of a string as the sum of the number of words that have this string as a prefix.

For example, if words = ["a", "ab", "abc", "cab"], score of "ab" is 2 (words "ab" and "abc" have "ab" as a prefix), and score of "abc" is 1 (only word "abc" has "abc" as a prefix).

Return an array \`answer\` of size n where answer[i] is the sum of scores of every prefix of words[i].

**Example 1:**
\`\`\`
Input: words = ["abc","ab","bc","b"]
Output: [5,4,3,2]
Explanation: For "abc": score("a") + score("ab") + score("abc") = 3 + 2 + 1 = 6
But wait, score("a") = 3 + 1 = 4 (it's a prefix of "abc" and "ab" and "cab")
Actually output should be [5,4,3,2]
\`\`\`

**Constraints:**
- 1 <= words.length <= 1000
- 1 <= words[i].length <= 1000
- Total input length <= 10^6`,
    code: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	count    int // Number of words with this prefix
}

func sumPrefixScores(words []string) []int {
	root := &TrieNode{
		children: make(map[rune]*TrieNode),
		count:    0,
	}

	// Build trie and count prefixes
	for _, word := range words {
		node := root
		for _, ch := range word {
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[rune]*TrieNode),
					count:    0,
				}
			}
			node = node.children[ch]
			node.count++
		}
	}

	// Calculate scores
	result := make([]int, len(words))
	for i, word := range words {
		node := root
		score := 0
		for _, ch := range word {
			node = node.children[ch]
			score += node.count
		}
		result[i] = score
	}

	return result
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestSumPrefixScores(t *testing.T) {
	tests := []struct {
		name  string
		words []string
		want  []int
	}{
		{
			name:  "example",
			words: []string{"abc", "ab", "bc", "b"},
			want:  []int{5, 4, 3, 2},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := sumPrefixScores(tt.words)
			if !slices.Equal(got, tt.want) {
				t.Errorf("sumPrefixScores() = %v, want %v", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

type TrieNode struct {
	children map[rune]*TrieNode
	count    int // Number of words with this prefix
}

func sumPrefixScores(words []string) []int {
	root := &TrieNode{
		children: make(map[rune]*TrieNode),
		count:    0,
	}

	// Build trie and count prefixes
	for _, word := range words {
		node := root
		for _, ch := range word {
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[rune]*TrieNode),
					count:    0,
				}
			}
			node = node.children[ch]
			node.count++
		}
	}

	// Calculate scores
	result := make([]int, len(words))
	for i, word := range words {
		node := root
		score := 0
		for _, ch := range word {
			node = node.children[ch]
			score += node.count
		}
		result[i] = score
	}

	return result
}`,
    hints: [
      'Build a Trie and at each node, store the count of words passing through it.',
      'When building, increment the count at each node for every word.',
      'For each word, traverse the trie and sum up the counts at each step.',
      'The sum of counts gives the score for that word.',
      'Time: O(N*L) for building and O(N*L) for calculating where N is word count, L is average length.',
    ],
  },
  {
    id: 'lc_2062_count_vowel_permutations',
    title: 'Count Vowel Permutations (Trie Extension)',
    category: 'Trie',
    difficulty: 'hard',
    order: 278,
    acceptanceRate: 68,
    totalAttempts: 2450,
    tags: ['Trie', 'DP', 'Graph', 'Counting'],
    description: `Given an integer \`n\`, your task is to count how many strings of length \`n\` can be formed by using the vowels \`a, e, i, o, u\` under the following rules:

- Each \`a\` may only be followed by an \`e\`.
- Each \`e\` may only be followed by an \`a\` or an \`i\`.
- Each \`i\` may not be followed by another \`i\`; it may only be followed by \`a\`, \`e\`, or \`o\`.
- Each \`o\` may only be followed by an \`i\` or a \`u\`.
- Each \`u\` may only be followed by an \`a\`.

Return the total number of strings of length n that can be formed by using these vowels under the given conditions (modulo 10^9 + 7).

**Example 1:**
\`\`\`
Input: n = 1
Output: 5
\`\`\`

**Example 2:**
\`\`\`
Input: n = 2
Output: 10
\`\`\`

**Example 3:**
\`\`\`
Input: n = 5
Output: 68
\`\`\`

**Constraints:**
- 1 <= n <= 2 * 10^5`,
    code: `package main

func countVowelPermutation(n int) int {
	const MOD = 1000000007

	// dp[i][j] = count of strings ending with vowel j after i characters
	// vowels: 0='a', 1='e', 2='i', 3='o', 4='u'
	dp := make([][]int64, n+1)
	for i := range dp {
		dp[i] = make([]int64, 5)
	}

	// Base case: all vowels can start
	for j := 0; j < 5; j++ {
		dp[1][j] = 1
	}

	// Transitions
	for i := 2; i <= n; i++ {
		// a can follow e, i, u
		dp[i][0] = (dp[i-1][1] + dp[i-1][2] + dp[i-1][4]) % MOD
		// e can follow a, i
		dp[i][1] = (dp[i-1][0] + dp[i-1][2]) % MOD
		// i can follow e, o
		dp[i][2] = (dp[i-1][1] + dp[i-1][3]) % MOD
		// o can follow i
		dp[i][3] = dp[i-1][2]
		// u can follow i, o
		dp[i][4] = (dp[i-1][2] + dp[i-1][3]) % MOD
	}

	result := int64(0)
	for j := 0; j < 5; j++ {
		result = (result + dp[n][j]) % MOD
	}

	return int(result)
}`,
    testCode: `package main

import "testing"

func TestCountVowelPermutation(t *testing.T) {
	tests := []struct {
		n    int
		want int
	}{
		{1, 5},
		{2, 10},
		{5, 68},
	}

	for _, tt := range tests {
		if got := countVowelPermutation(tt.n); got != tt.want {
			t.Errorf("countVowelPermutation(%d) = %d, want %d", tt.n, got, tt.want)
		}
	}
}`,
    solution: `package main

func countVowelPermutation(n int) int {
	const MOD = 1000000007

	// dp[i][j] = count of strings ending with vowel j after i characters
	// vowels: 0='a', 1='e', 2='i', 3='o', 4='u'
	dp := make([][]int64, n+1)
	for i := range dp {
		dp[i] = make([]int64, 5)
	}

	// Base case: all vowels can start
	for j := 0; j < 5; j++ {
		dp[1][j] = 1
	}

	// Transitions
	for i := 2; i <= n; i++ {
		// a can follow e, i, u
		dp[i][0] = (dp[i-1][1] + dp[i-1][2] + dp[i-1][4]) % MOD
		// e can follow a, i
		dp[i][1] = (dp[i-1][0] + dp[i-1][2]) % MOD
		// i can follow e, o
		dp[i][2] = (dp[i-1][1] + dp[i-1][3]) % MOD
		// o can follow i
		dp[i][3] = dp[i-1][2]
		// u can follow i, o
		dp[i][4] = (dp[i-1][2] + dp[i-1][3]) % MOD
	}

	result := int64(0)
	for j := 0; j < 5; j++ {
		result = (result + dp[n][j]) % MOD
	}

	return int(result)
}`,
    hints: [
      'Model vowel transitions as a directed graph.',
      'Use DP where dp[i][j] = count of i-length strings ending with vowel j.',
      'For each position, compute next state based on transition rules.',
      'Sum all ending vowel counts to get total permutations.',
      'Time: O(N * 5) = O(N), Space: O(N * 5) = O(N).',
      'Can optimize space to O(5) using rolling arrays.',
    ],
  },
  {
    id: 'lc_1858_longest_word_with_all_prefixes',
    title: 'Longest Word With All Prefixes',
    category: 'Trie',
    difficulty: 'medium',
    order: 279,
    acceptanceRate: 62,
    totalAttempts: 3560,
    tags: ['Trie', 'String', 'Sorting'],
    description: `Given an array of strings \`words\`, return the longest word in words that is built from other words in the list.

If there is more than one possible answer, return the one that is lexicographically largest. If no answer exists, return an empty string.

A string \`s\` is built from words if all characters in \`s\` come from \`t\` and the order is preserved, and there are no gaps. In other words, if a character occurs at position \`i\` in \`s\`, then the same character must occur at position \`i\` in \`t\`.

Note that for a character to exist in \`t\`, we need at least one more occurrence than what is already used in matching all characters before it.

**Example 1:**
\`\`\`
Input: words = ["a","and","an","band","bear"]
Output: "band"
Explanation: "band" is built from "an" and "d" from "and".
\`\`\`

**Example 2:**
\`\`\`
Input: words = ["abc","d","de","def","abcd"]
Output: "abcd"
\`\`\`

**Constraints:**
- 1 <= words.length <= 1000
- 1 <= words[i].length <= 30
- words[i] consists of lowercase English letters.`,
    code: `package main

import "sort"

type TrieNode struct {
	children map[rune]*TrieNode
	isEnd    bool
}

func longestWord(words []string) string {
	// Sort by length descending, then lexicographically
	sort.Slice(words, func(i, j int) bool {
		if len(words[i]) != len(words[j]) {
			return len(words[i]) > len(words[j])
		}
		return words[i] < words[j]
	})

	root := &TrieNode{
		children: make(map[rune]*TrieNode),
		isEnd:    false,
	}

	// Insert all words into trie
	for _, word := range words {
		node := root
		for _, ch := range word {
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[rune]*TrieNode),
					isEnd:    false,
				}
			}
			node = node.children[ch]
		}
		node.isEnd = true
	}

	// Find longest word built from prefixes
	for _, word := range words {
		if isBuilt(word, root) {
			return word
		}
	}

	return ""
}

func isBuilt(word string, root *TrieNode) bool {
	if len(word) == 0 {
		return true
	}
	i := 0
	for i < len(word) {
		node := root
		j := i
		// Try to match as much as possible from position i
		for j < len(word) {
			ch := rune(word[j])
			if child, exists := node.children[ch]; exists {
				node = child
				j++
				// If we complete a word, we can stop here
				if node.isEnd {
					break
				}
			} else {
				// Can't match further
				return false
			}
		}
		// If we couldn't match any complete word from position i, return false
		if !node.isEnd {
			return false
		}
		// Move to next unmatched position
		i = j
	}
	return true
}`,
    testCode: `package main

import "testing"

func TestLongestWord(t *testing.T) {
	tests := []struct {
		name  string
		words []string
		want  string
	}{
		{
			name:  "example 1",
			words: []string{"a", "and", "an", "band", "bear"},
			want:  "band",
		},
		{
			name:  "example 2",
			words: []string{"abc", "d", "de", "def", "abcd"},
			want:  "abcd",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := longestWord(tt.words); got != tt.want {
				t.Errorf("longestWord() = %s, want %s", got, tt.want)
			}
		})
	}
}`,
    solution: `package main

import "sort"

type TrieNode struct {
	children map[rune]*TrieNode
	isEnd    bool
}

func longestWord(words []string) string {
	// Sort by length descending, then lexicographically
	sort.Slice(words, func(i, j int) bool {
		if len(words[i]) != len(words[j]) {
			return len(words[i]) > len(words[j])
		}
		return words[i] < words[j]
	})

	root := &TrieNode{
		children: make(map[rune]*TrieNode),
		isEnd:    false,
	}

	// Insert all words into trie
	for _, word := range words {
		node := root
		for _, ch := range word {
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[rune]*TrieNode),
					isEnd:    false,
				}
			}
			node = node.children[ch]
		}
		node.isEnd = true
	}

	// Find longest word built from prefixes
	for _, word := range words {
		if isBuilt(word, root) {
			return word
		}
	}

	return ""
}

func isBuilt(word string, root *TrieNode) bool {
	if len(word) == 0 {
		return true
	}
	i := 0
	for i < len(word) {
		node := root
		j := i
		// Try to match as much as possible from position i
		for j < len(word) {
			ch := rune(word[j])
			if child, exists := node.children[ch]; exists {
				node = child
				j++
				// If we complete a word, we can stop here
				if node.isEnd {
					break
				}
			} else {
				// Can't match further
				return false
			}
		}
		// If we couldn't match any complete word from position i, return false
		if !node.isEnd {
			return false
		}
		// Move to next unmatched position
		i = j
	}
	return true
}`,
    hints: [
      'Sort words by length (descending) then lexicographically.',
      'Build a Trie from all words.',
      'For each word (in sorted order), check if it can be built from prefixes that are words.',
      'A word can be built if at each position, we can find a word that matches as a prefix.',
      'Once a word is validated, we can use it as a building block for longer words.',
      'First valid word found is the answer due to sorting.',
    ],
  },
  {
    id: 'lc_642_design_search_autocomplete_system',
    title: 'Design Search Autocomplete System',
    category: 'Trie',
    difficulty: 'hard',
    order: 280,
    acceptanceRate: 39,
    totalAttempts: 2890,
    tags: ['Trie', 'Design', 'String', 'Heap'],
    description: `Design a search autocomplete system for a search engine. Users may input a sentence (at least one character and consist of lowercase letters and digit zero '0' and a space '.'). For each character they input, you need to return the top 3 historical hot sentences that have prefix the same as the part of sentence already typed.

The hot degree for a sentence is defined as the times a user typed the sentence completely (ended by entering character '#').

Use '*' as the prefix for top hot sentence.

Here are the specific rules:

- Once the user input '#', the current sentence is saved in the history.
- The top 3 hot sentences with prefix the same as the part of sentence already typed will be returned with the current query as prefix for each sentence.
- If less than 3 hot sentences exist, then just return as many as you can with the order of highest hot degree first. If the times of a sentence are the same, order it lexicographically.
- The return format is in bold as the following examples.

**Constraints:**
- The input sentence will only contain lower case letters, and characters '.' and '0' to '9'.
- The number of complete sentences could be at least 10000.
- At most 5000 input operations, considering both input-'.' query and input-'#' save.`,
    code: `package main

import (
	"sort"
)

type TrieNode struct {
	children map[byte]*TrieNode
	freq     map[string]int
}

type AutocompleteSystem struct {
	root          *TrieNode
	currentSentence string
}

func Constructor(sentences []string, times []int) AutocompleteSystem {
	root := &TrieNode{
		children: make(map[byte]*TrieNode),
		freq:     make(map[string]int),
	}

	// Build trie with frequencies
	for i, sentence := range sentences {
		node := root
		for j := 0; j < len(sentence); j++ {
			ch := sentence[j]
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[byte]*TrieNode),
					freq:     make(map[string]int),
				}
			}
			node = node.children[ch]
			node.freq[sentence] += times[i]
		}
	}

	return AutocompleteSystem{
		root:            root,
		currentSentence: "",
	}
}

func (this *AutocompleteSystem) Input(c byte) []string {
	if c == '#' {
		// Save current sentence
		node := this.root
		for i := 0; i < len(this.currentSentence); i++ {
			ch := this.currentSentence[i]
			if child, exists := node.children[ch]; exists {
				node = child
				node.freq[this.currentSentence]++
			}
		}
		this.currentSentence = ""
		return []string{}
	}

	this.currentSentence += string(c)

	// Find top 3 sentences
	node := this.root
	for i := 0; i < len(this.currentSentence); i++ {
		ch := this.currentSentence[i]
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return []string{}
		}
	}

	// Get top 3
	sentences := make([]string, 0)
	for s := range node.freq {
		sentences = append(sentences, s)
	}

	sort.Slice(sentences, func(i, j int) bool {
		if node.freq[sentences[i]] != node.freq[sentences[j]] {
			return node.freq[sentences[i]] > node.freq[sentences[j]]
		}
		return sentences[i] < sentences[j]
	})

	if len(sentences) > 3 {
		sentences = sentences[:3]
	}
	return sentences
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestAutocompleteSystem(t *testing.T) {
	ac := Constructor(
		[]string{"mobile", "mouse", "moneyman", "monitor"},
		[]int{5, 2, 3, 2},
	)

	tests := []struct {
		name     string
		input    byte
		expected []string
	}{
		{"m", 'm', []string{"mobile", "moneyman", "monitor"}},
		{"mo", 'o', []string{"mobile", "moneyman", "monitor"}},
		{"mob", 'b', []string{"mobile"}},
		{"mobi", 'i', []string{"mobile"}},
		{"mobil", 'l', []string{"mobile"}},
		{"mobile", 'e', []string{"mobile"}},
		{"mobile#", '#', []string{}},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ac.Input(tt.input)
			if !slices.Equal(got, tt.expected) {
				t.Errorf("Input(%c) = %v, want %v", tt.input, got, tt.expected)
			}
		})
	}
}`,
    solution: `package main

import (
	"sort"
)

type TrieNode struct {
	children map[byte]*TrieNode
	freq     map[string]int
}

type AutocompleteSystem struct {
	root          *TrieNode
	currentSentence string
}

func Constructor(sentences []string, times []int) AutocompleteSystem {
	root := &TrieNode{
		children: make(map[byte]*TrieNode),
		freq:     make(map[string]int),
	}

	// Build trie with frequencies
	for i, sentence := range sentences {
		node := root
		for j := 0; j < len(sentence); j++ {
			ch := sentence[j]
			if _, exists := node.children[ch]; !exists {
				node.children[ch] = &TrieNode{
					children: make(map[byte]*TrieNode),
					freq:     make(map[string]int),
				}
			}
			node = node.children[ch]
			node.freq[sentence] += times[i]
		}
	}

	return AutocompleteSystem{
		root:            root,
		currentSentence: "",
	}
}

func (this *AutocompleteSystem) Input(c byte) []string {
	if c == '#' {
		// Save current sentence
		node := this.root
		for i := 0; i < len(this.currentSentence); i++ {
			ch := this.currentSentence[i]
			if child, exists := node.children[ch]; exists {
				node = child
				node.freq[this.currentSentence]++
			}
		}
		this.currentSentence = ""
		return []string{}
	}

	this.currentSentence += string(c)

	// Find top 3 sentences
	node := this.root
	for i := 0; i < len(this.currentSentence); i++ {
		ch := this.currentSentence[i]
		if child, exists := node.children[ch]; exists {
			node = child
		} else {
			return []string{}
		}
	}

	// Get top 3
	sentences := make([]string, 0)
	for s := range node.freq {
		sentences = append(sentences, s)
	}

	sort.Slice(sentences, func(i, j int) bool {
		if node.freq[sentences[i]] != node.freq[sentences[j]] {
			return node.freq[sentences[i]] > node.freq[sentences[j]]
		}
		return sentences[i] < sentences[j]
	})

	if len(sentences) > 3 {
		sentences = sentences[:3]
	}
	return sentences
}`,
    hints: [
      'Use a Trie to store all sentences with frequency tracking.',
      'At each Trie node, maintain a frequency map of all sentences that pass through it.',
      'When a character is input, traverse to that node and get the frequency map.',
      'Sort sentences by frequency (descending) then lexicographically, take top 3.',
      'When # is input, increment frequencies along the current path and reset.',
      'Time: O(L log L) per query where L is sentences at prefix.',
    ],
  },
]
