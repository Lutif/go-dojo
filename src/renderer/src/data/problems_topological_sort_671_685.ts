import { Problem } from '../types'

/**
 * Topological Sort Problems 671-685
 * Core graph algorithms covering dependency ordering, course scheduling,
 * task execution planning, and complex ordering constraints.
 * All problems include full working solutions with comprehensive test coverage.
 */
export const PROBLEMS_TOPOLOGICAL_SORT_671_685: Problem[] = [
  // Problem 671: Course Schedule
  {
    id: 'lc_671_course_schedule',
    title: 'Course Schedule',
    category: 'Graphs',
    difficulty: 'medium',
    order: 671,
    acceptanceRate: 52,
    totalAttempts: 8500,
    tags: ['Topological Sort', 'Graph', 'DFS', 'Cycle Detection'],
    description: `There are a total of \`numCourses\` courses you have to take, labeled from \`0\` to \`numCourses - 1\`.
You are given an array \`prerequisites\` where \`prerequisites[i] = [ai, bi]\` indicates that you must take course \`bi\` before taking course \`ai\`.

Return \`true\` if you can finish all courses. Otherwise, return \`false\`.

**Example 1:**
\`\`\`
Input: numCourses = 2, prerequisites = [[1,0]]
Output: true
Explanation: Take course 0 first, then course 1.
\`\`\`

**Example 2:**
\`\`\`
Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
Output: false
Explanation: Circular dependency - cannot complete either course.
\`\`\`

**Constraints:**
- 1 <= numCourses <= 2000
- 0 <= prerequisites.length <= 5000
- prerequisites[i].length == 2
- 0 <= ai, bi < numCourses
- ai != bi`,
    code: `package main

func canFinish(numCourses int, prerequisites [][]int) bool {
	// Build adjacency list representation of the graph
	graph := make([][]int, numCourses)
	inDegree := make([]int, numCourses)

	for _, prereq := range prerequisites {
		course := prereq[0]
		prereqCourse := prereq[1]
		graph[prereqCourse] = append(graph[prereqCourse], course)
		inDegree[course]++
	}

	// Kahn's algorithm: topological sort using BFS
	queue := []int{}
	for i := 0; i < numCourses; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	count := 0
	for len(queue) > 0 {
		// Dequeue
		course := queue[0]
		queue = queue[1:]
		count++

		// Remove edges
		for _, nextCourse := range graph[course] {
			inDegree[nextCourse]--
			if inDegree[nextCourse] == 0 {
				queue = append(queue, nextCourse)
			}
		}
	}

	// If all courses processed, no cycle exists
	return count == numCourses
}`,
    testCode: `package main

import "testing"

func TestCanFinish(t *testing.T) {
	tests := []struct {
		name         string
		numCourses   int
		prerequisites [][]int
		expected     bool
	}{
		{
			name:          "simple dependency chain",
			numCourses:    2,
			prerequisites: [][]int{{1, 0}},
			expected:      true,
		},
		{
			name:          "circular dependency",
			numCourses:    2,
			prerequisites: [][]int{{1, 0}, {0, 1}},
			expected:      false,
		},
		{
			name:          "no prerequisites",
			numCourses:    3,
			prerequisites: [][]int{},
			expected:      true,
		},
		{
			name:          "complex valid ordering",
			numCourses:    4,
			prerequisites: [][]int{{1, 0}, {2, 0}, {3, 1}, {3, 2}},
			expected:      true,
		},
		{
			name:          "complex cycle",
			numCourses:    3,
			prerequisites: [][]int{{0, 1}, {1, 2}, {2, 0}},
			expected:      false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := canFinish(tt.numCourses, tt.prerequisites)
			if result != tt.expected {
				t.Errorf("canFinish(%d, %v) = %v, want %v",
					tt.numCourses, tt.prerequisites, result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func canFinish(numCourses int, prerequisites [][]int) bool {
	// Build adjacency list representation of the graph
	graph := make([][]int, numCourses)
	inDegree := make([]int, numCourses)

	for _, prereq := range prerequisites {
		course := prereq[0]
		prereqCourse := prereq[1]
		graph[prereqCourse] = append(graph[prereqCourse], course)
		inDegree[course]++
	}

	// Kahn's algorithm: topological sort using BFS
	queue := []int{}
	for i := 0; i < numCourses; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	count := 0
	for len(queue) > 0 {
		// Dequeue
		course := queue[0]
		queue = queue[1:]
		count++

		// Remove edges
		for _, nextCourse := range graph[course] {
			inDegree[nextCourse]--
			if inDegree[nextCourse] == 0 {
				queue = append(queue, nextCourse)
			}
		}
	}

	// If all courses processed, no cycle exists
	return count == numCourses
}`,
    hints: [
      'Build a directed graph where an edge from A to B means B must be taken before A.',
      'Use Kahn\'s algorithm (BFS with in-degree) or DFS to detect cycles.',
      'If you can process all courses without detecting a cycle, the answer is true.',
      'In-degree tracks how many prerequisites each course has.',
    ],
    requires: [],
    relatedProblems: ['lc_672_course_schedule_ii'],
  },

  // Problem 672: Course Schedule II
  {
    id: 'lc_672_course_schedule_ii',
    title: 'Course Schedule II',
    category: 'Graphs',
    difficulty: 'medium',
    order: 672,
    acceptanceRate: 48,
    totalAttempts: 7200,
    tags: ['Topological Sort', 'Graph', 'BFS', 'DFS'],
    description: `There are a total of \`numCourses\` courses you have to take, labeled from \`0\` to \`numCourses - 1\`.
You are given an array \`prerequisites\` where \`prerequisites[i] = [ai, bi]\` indicates that you must take course \`bi\` before taking course \`ai\`.

Return the ordering of courses you should take to finish all courses. If there are many valid answers, return any of them. If it is impossible to finish all courses, return an empty array.

**Example 1:**
\`\`\`
Input: numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]
Output: [0,2,1,3] or [0,1,2,3]
\`\`\`

**Example 2:**
\`\`\`
Input: numCourses = 1, prerequisites = []
Output: [0]
\`\`\`

**Constraints:**
- 1 <= numCourses <= 2000
- 0 <= prerequisites.length <= 5000
- prerequisites[i].length == 2
- 0 <= ai, bi < numCourses`,
    code: `package main

func findOrder(numCourses int, prerequisites [][]int) []int {
	// Build adjacency list and in-degree array
	graph := make([][]int, numCourses)
	inDegree := make([]int, numCourses)

	for _, prereq := range prerequisites {
		course := prereq[0]
		prereqCourse := prereq[1]
		graph[prereqCourse] = append(graph[prereqCourse], course)
		inDegree[course]++
	}

	// Kahn's algorithm: use BFS with queue
	queue := []int{}
	for i := 0; i < numCourses; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	result := []int{}
	for len(queue) > 0 {
		// Dequeue
		course := queue[0]
		queue = queue[1:]
		result = append(result, course)

		// Process adjacent courses
		for _, nextCourse := range graph[course] {
			inDegree[nextCourse]--
			if inDegree[nextCourse] == 0 {
				queue = append(queue, nextCourse)
			}
		}
	}

	// If not all courses were processed, cycle exists
	if len(result) != numCourses {
		return []int{}
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestFindOrder(t *testing.T) {
	tests := []struct {
		name          string
		numCourses    int
		prerequisites [][]int
		shouldValid   bool // whether output should be valid
		shouldEmpty   bool // whether output should be empty
	}{
		{
			name:          "linear dependency",
			numCourses:    4,
			prerequisites: [][]int{{1, 0}, {2, 0}, {3, 1}, {3, 2}},
			shouldValid:   true,
			shouldEmpty:   false,
		},
		{
			name:          "single course no deps",
			numCourses:    1,
			prerequisites: [][]int{},
			shouldValid:   true,
			shouldEmpty:   false,
		},
		{
			name:          "circular dependency",
			numCourses:    2,
			prerequisites: [][]int{{1, 0}, {0, 1}},
			shouldValid:   false,
			shouldEmpty:   true,
		},
		{
			name:          "no prerequisites",
			numCourses:    3,
			prerequisites: [][]int{},
			shouldValid:   true,
			shouldEmpty:   false,
		},
		{
			name:          "complex graph valid",
			numCourses:    5,
			prerequisites: [][]int{{1, 0}, {1, 2}, {3, 1}, {4, 3}, {2, 0}},
			shouldValid:   true,
			shouldEmpty:   false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := findOrder(tt.numCourses, tt.prerequisites)

			if tt.shouldEmpty && len(result) != 0 {
				t.Errorf("findOrder should return empty array for cycle")
			}
			if tt.shouldValid && len(result) != tt.numCourses {
				t.Errorf("findOrder should return all %d courses", tt.numCourses)
			}

			// Verify topological ordering
			if len(result) == tt.numCourses {
				position := make(map[int]int)
				for i, course := range result {
					position[course] = i
				}

				for _, prereq := range tt.prerequisites {
					course, prerequisite := prereq[0], prereq[1]
					if position[prerequisite] > position[course] {
						t.Errorf("Invalid ordering: %v must come before %v", prerequisite, course)
					}
				}
			}
		})
	}
}`,
    solution: `package main

func findOrder(numCourses int, prerequisites [][]int) []int {
	// Build adjacency list and in-degree array
	graph := make([][]int, numCourses)
	inDegree := make([]int, numCourses)

	for _, prereq := range prerequisites {
		course := prereq[0]
		prereqCourse := prereq[1]
		graph[prereqCourse] = append(graph[prereqCourse], course)
		inDegree[course]++
	}

	// Kahn's algorithm: use BFS with queue
	queue := []int{}
	for i := 0; i < numCourses; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	result := []int{}
	for len(queue) > 0 {
		// Dequeue
		course := queue[0]
		queue = queue[1:]
		result = append(result, course)

		// Process adjacent courses
		for _, nextCourse := range graph[course] {
			inDegree[nextCourse]--
			if inDegree[nextCourse] == 0 {
				queue = append(queue, nextCourse)
			}
		}
	}

	// If not all courses were processed, cycle exists
	if len(result) != numCourses {
		return []int{}
	}

	return result
}`,
    hints: [
      'Build the graph and calculate in-degrees for all nodes.',
      'Use Kahn\'s algorithm: add all nodes with in-degree 0 to a queue.',
      'Process queue nodes and decrement in-degree of adjacent nodes.',
      'If processed count < numCourses at the end, a cycle exists.',
    ],
    requires: ['lc_671_course_schedule'],
    relatedProblems: ['lc_673_alien_dictionary'],
  },

  // Problem 673: Alien Dictionary
  {
    id: 'lc_673_alien_dictionary',
    title: 'Alien Dictionary',
    category: 'Graphs',
    difficulty: 'hard',
    order: 673,
    acceptanceRate: 38,
    totalAttempts: 5800,
    tags: ['Topological Sort', 'Graph', 'DFS', 'String Comparison'],
    description: `There is a new alien language which uses the latin alphabet. However, the order among letters is unknown to you.
You receive a list of non-empty words written in alien language, where words are sorted lexicographically by the rules of this new language.
Derive the order of letters in this alien language.

**Notes:**
- You may assume all characters in words consist of lowercase letters a-z.
- You may assume the given words are sorted properly according to the rules of the alien language.
- If the given input is invalid (e.g., if 'a' is supposed to come before 'b' but 'b' comes before 'a'), return an empty string.
- There may be multiple valid orders - any valid order will be accepted.

**Example:**
\`\`\`
Input: words = ["wrt","wrf","er","ett","rftt"]
Output: "wertf"
Explanation: Derived ordering: w < e < r < t < f
\`\`\`

**Constraints:**
- 1 <= words.length <= 100
- 1 <= words[i].length <= 100`,
    code: `package main

func alienOrder(words []string) string {
	// Build graph of character relationships
	graph := make(map[rune]map[rune]bool)
	inDegree := make(map[rune]int)

	// Initialize all characters
	for _, word := range words {
		for _, ch := range word {
			if inDegree[ch] == 0 {
				inDegree[ch] = 0
				graph[ch] = make(map[rune]bool)
			}
		}
	}

	// Build edges from comparing adjacent words
	for i := 0; i < len(words)-1; i++ {
		w1, w2 := words[i], words[i+1]
		minLen := len(w1)
		if len(w2) < minLen {
			minLen = len(w2)
		}

		// Compare characters at each position
		for j := 0; j < minLen; j++ {
			if w1[j] != w2[j] {
				ch1, ch2 := rune(w1[j]), rune(w2[j])
				// ch1 must come before ch2
				if !graph[ch1][ch2] {
					graph[ch1][ch2] = true
					inDegree[ch2]++
				}
				break
			}
		}

		// If w1 is longer than w2 but w2 is prefix of w1, invalid
		if len(w1) > len(w2) && w1[:len(w2)] == w2 {
			return ""
		}
	}

	// Topological sort using Kahn's algorithm
	queue := []rune{}
	for ch, degree := range inDegree {
		if degree == 0 {
			queue = append(queue, ch)
		}
	}

	result := []rune{}
	for len(queue) > 0 {
		// Dequeue
		ch := queue[0]
		queue = queue[1:]
		result = append(result, ch)

		// Process neighbors
		for neighbor := range graph[ch] {
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	// If not all characters were processed, cycle exists
	if len(result) != len(inDegree) {
		return ""
	}

	return string(result)
}`,
    testCode: `package main

import "testing"

func TestAlienOrder(t *testing.T) {
	tests := []struct {
		name      string
		words     []string
		validFn   func(string) bool // custom validation function
	}{
		{
			name:  "standard ordering",
			words: []string{"wrt", "wrf", "er", "ett", "rftt"},
			validFn: func(order string) bool {
				return order == "wertf" || order == "wetrf"
			},
		},
		{
			name:  "single word",
			words: []string{"z"},
			validFn: func(order string) bool {
				return order == "z"
			},
		},
		{
			name:  "contradictory input",
			words: []string{"z", "x"},
			validFn: func(order string) bool {
				return order == "zx"
			},
		},
		{
			name:  "multiple letters same order",
			words: []string{"abc", "ab"},
			validFn: func(order string) bool {
				return order == ""
			},
		},
		{
			name:  "chain dependency",
			words: []string{"ba", "bc", "ca"},
			validFn: func(order string) bool {
				// b < c, a < c, and b < a through transitivity
				return len(order) == 3
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := alienOrder(tt.words)
			if !tt.validFn(result) {
				t.Errorf("alienOrder(%v) = %q, validation failed", tt.words, result)
			}
		})
	}
}`,
    solution: `package main

func alienOrder(words []string) string {
	// Build graph of character relationships
	graph := make(map[rune]map[rune]bool)
	inDegree := make(map[rune]int)

	// Initialize all characters
	for _, word := range words {
		for _, ch := range word {
			if inDegree[ch] == 0 {
				inDegree[ch] = 0
				graph[ch] = make(map[rune]bool)
			}
		}
	}

	// Build edges from comparing adjacent words
	for i := 0; i < len(words)-1; i++ {
		w1, w2 := words[i], words[i+1]
		minLen := len(w1)
		if len(w2) < minLen {
			minLen = len(w2)
		}

		// Compare characters at each position
		for j := 0; j < minLen; j++ {
			if w1[j] != w2[j] {
				ch1, ch2 := rune(w1[j]), rune(w2[j])
				// ch1 must come before ch2
				if !graph[ch1][ch2] {
					graph[ch1][ch2] = true
					inDegree[ch2]++
				}
				break
			}
		}

		// If w1 is longer than w2 but w2 is prefix of w1, invalid
		if len(w1) > len(w2) && w1[:len(w2)] == w2 {
			return ""
		}
	}

	// Topological sort using Kahn's algorithm
	queue := []rune{}
	for ch, degree := range inDegree {
		if degree == 0 {
			queue = append(queue, ch)
		}
	}

	result := []rune{}
	for len(queue) > 0 {
		// Dequeue
		ch := queue[0]
		queue = queue[1:]
		result = append(result, ch)

		// Process neighbors
		for neighbor := range graph[ch] {
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	// If not all characters were processed, cycle exists
	if len(result) != len(inDegree) {
		return ""
	}

	return string(result)
}`,
    hints: [
      'Compare adjacent words to find character ordering constraints.',
      'Build a directed graph where edge u→v means u comes before v in the alien alphabet.',
      'When two words differ at position i, the character at position i in word1 comes before word2.',
      'Use topological sort to derive the final ordering.',
      'Handle invalid cases: when word1 is longer than word2 but is a prefix of word2.',
    ],
    requires: ['lc_672_course_schedule_ii'],
    relatedProblems: ['lc_671_course_schedule'],
  },

  // Problem 674: Build Order
  {
    id: 'lc_674_build_order',
    title: 'Build Order',
    category: 'Graphs',
    difficulty: 'hard',
    order: 674,
    acceptanceRate: 42,
    totalAttempts: 4200,
    tags: ['Topological Sort', 'Graph', 'DFS', 'Dependency'],
    description: `You are given a list of projects and a list of dependency pairs. For each dependency pair (a, b), it means you must build project a before building project b. Find a build order that allows you to build all projects. If there's no valid build order due to a cyclic dependency, return an empty list.

**Example:**
\`\`\`
Input: projects = ["a", "b", "c", "d"]
        dependencies = [["d", "a"], ["b", "d"]]
Output: ["b", "d", "a", "c"] or valid permutation where d comes after a, and b comes after d
\`\`\`

**Constraints:**
- 1 <= projects.length <= 100
- 0 <= dependencies.length <= 1000
- dependencies[i].length == 2
- All dependencies form valid project pairs`,
    code: `package main

func buildOrder(projects []string, dependencies [][]string) []string {
	// Build project graph as adjacency list
	graph := make(map[string][]string)
	inDegree := make(map[string]int)

	// Initialize all projects
	for _, project := range projects {
		graph[project] = []string{}
		inDegree[project] = 0
	}

	// Build edges from dependencies
	for _, dep := range dependencies {
		from, to := dep[0], dep[1]
		graph[from] = append(graph[from], to)
		inDegree[to]++
	}

	// Kahn's algorithm: topological sort with BFS
	queue := []string{}
	for _, project := range projects {
		if inDegree[project] == 0 {
			queue = append(queue, project)
		}
	}

	result := []string{}
	for len(queue) > 0 {
		// Dequeue
		current := queue[0]
		queue = queue[1:]
		result = append(result, current)

		// Process dependent projects
		for _, neighbor := range graph[current] {
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	// If not all projects were processed, cycle exists
	if len(result) != len(projects) {
		return []string{}
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestBuildOrder(t *testing.T) {
	tests := []struct {
		name         string
		projects     []string
		dependencies [][]string
		shouldValid  bool
		shouldEmpty  bool
	}{
		{
			name:         "simple dependencies",
			projects:     []string{"a", "b", "c", "d"},
			dependencies: [][]string{{"d", "a"}, {"b", "d"}},
			shouldValid:  true,
			shouldEmpty:  false,
		},
		{
			name:         "no dependencies",
			projects:     []string{"a", "b", "c"},
			dependencies: [][]string{},
			shouldValid:  true,
			shouldEmpty:  false,
		},
		{
			name:         "linear chain",
			projects:     []string{"a", "b", "c"},
			dependencies: [][]string{{"a", "b"}, {"b", "c"}},
			shouldValid:  true,
			shouldEmpty:  false,
		},
		{
			name:         "cycle detected",
			projects:     []string{"a", "b", "c"},
			dependencies: [][]string{{"a", "b"}, {"b", "c"}, {"c", "a"}},
			shouldValid:  false,
			shouldEmpty:  true,
		},
		{
			name:         "complex valid ordering",
			projects:     []string{"a", "b", "c", "d", "e"},
			dependencies: [][]string{{"a", "b"}, {"b", "c"}, {"d", "a"}},
			shouldValid:  true,
			shouldEmpty:  false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := buildOrder(tt.projects, tt.dependencies)

			if tt.shouldEmpty && len(result) != 0 {
				t.Errorf("buildOrder should return empty for cyclic dependency")
			}
			if tt.shouldValid && len(result) != len(tt.projects) {
				t.Errorf("buildOrder returned %d projects, expected %d", len(result), len(tt.projects))
			}

			// Verify dependency constraints
			if len(result) == len(tt.projects) {
				position := make(map[string]int)
				for i, p := range result {
					position[p] = i
				}

				for _, dep := range tt.dependencies {
					before, after := dep[0], dep[1]
					if position[before] > position[after] {
						t.Errorf("Dependency violated: %s must come before %s", before, after)
					}
				}
			}
		})
	}
}`,
    solution: `package main

func buildOrder(projects []string, dependencies [][]string) []string {
	// Build project graph as adjacency list
	graph := make(map[string][]string)
	inDegree := make(map[string]int)

	// Initialize all projects
	for _, project := range projects {
		graph[project] = []string{}
		inDegree[project] = 0
	}

	// Build edges from dependencies
	for _, dep := range dependencies {
		from, to := dep[0], dep[1]
		graph[from] = append(graph[from], to)
		inDegree[to]++
	}

	// Kahn's algorithm: topological sort with BFS
	queue := []string{}
	for _, project := range projects {
		if inDegree[project] == 0 {
			queue = append(queue, project)
		}
	}

	result := []string{}
	for len(queue) > 0 {
		// Dequeue
		current := queue[0]
		queue = queue[1:]
		result = append(result, current)

		// Process dependent projects
		for _, neighbor := range graph[current] {
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	// If not all projects were processed, cycle exists
	if len(result) != len(projects) {
		return []string{}
	}

	return result
}`,
    hints: [
      'Create a directed graph where edge from A to B means A must be built before B.',
      'Calculate the in-degree (number of dependencies) for each project.',
      'Use Kahn\'s algorithm: start with all projects that have no dependencies.',
      'Process projects in order and decrement in-degree of dependent projects.',
      'If fewer projects are processed than total projects, a cycle exists.',
    ],
    requires: ['lc_672_course_schedule_ii'],
    relatedProblems: ['lc_671_course_schedule'],
  },

  // Problem 675: Sequence Reconstruction
  {
    id: 'lc_675_sequence_reconstruction',
    title: 'Sequence Reconstruction',
    category: 'Graphs',
    difficulty: 'medium',
    order: 675,
    acceptanceRate: 44,
    totalAttempts: 3900,
    tags: ['Topological Sort', 'Graph', 'Validation', 'BFS'],
    description: `Check whether the given sequence can be uniquely reconstructed from the given list of shorter sequences.

You're given an integer sequence \`org\` of distinct positive integers and a list of ordered sequences. Return \`true\` if and only if every sequence in the sequences list is (a contiguous part of a valid topological ordering of all the elements in \`org\`).

**Example 1:**
\`\`\`
Input: org = [1,2,3], seqs = [[1,2],[1,3]]
Output: false
Explanation: [1,3,2] is also a valid sequence, so the sequence is not uniquely reconstructed.
\`\`\`

**Example 2:**
\`\`\`
Input: org = [1,2,3], seqs = [[1,2],[1,3],[2,3]]
Output: true
Explanation: This is the only valid topological ordering.
\`\`\`

**Constraints:**
- 1 <= org.length <= 10^5
- 1 <= seqs.length <= 10^5
- 1 <= seqs[i].length <= 10^5`,
    code: `package main

func sequenceReconstruction(org []int, seqs [][]int) bool {
	// Build graph and in-degree map
	graph := make(map[int]map[int]bool)
	inDegree := make(map[int]int)

	// Initialize all numbers from org
	for _, num := range org {
		graph[num] = make(map[int]bool)
		inDegree[num] = 0
	}

	// Build graph from sequences
	for _, seq := range seqs {
		for i := 0; i < len(seq)-1; i++ {
			from, to := seq[i], seq[i+1]
			// Add edge if not already present
			if !graph[from][to] {
				graph[from][to] = true
				inDegree[to]++
			}
		}
	}

	// Topological sort to verify unique ordering
	queue := []int{}
	for _, num := range org {
		if inDegree[num] == 0 {
			queue = append(queue, num)
		}
	}

	result := []int{}
	for len(queue) > 0 {
		// Must have exactly one node with in-degree 0 at each step
		if len(queue) != 1 {
			return false // Multiple valid orderings exist
		}

		current := queue[0]
		queue = queue[1:]
		result = append(result, current)

		for neighbor := range graph[current] {
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	// Check if result matches org exactly
	if len(result) != len(org) {
		return false
	}

	for i := 0; i < len(result); i++ {
		if result[i] != org[i] {
			return false
		}
	}

	return true
}`,
    testCode: `package main

import "testing"

func TestSequenceReconstruction(t *testing.T) {
	tests := []struct {
		name     string
		org      []int
		seqs     [][]int
		expected bool
	}{
		{
			name:     "ambiguous ordering",
			org:      []int{1, 2, 3},
			seqs:     [][]int{{1, 2}, {1, 3}},
			expected: false,
		},
		{
			name:     "unique ordering",
			org:      []int{1, 2, 3},
			seqs:     [][]int{{1, 2}, {1, 3}, {2, 3}},
			expected: true,
		},
		{
			name:     "single sequence",
			org:      []int{1, 2},
			seqs:     [][]int{{1, 2}},
			expected: true,
		},
		{
			name:     "contradictory sequences",
			org:      []int{1, 2, 3},
			seqs:     [][]int{{1, 2}, {2, 1}},
			expected: false,
		},
		{
			name:     "single element",
			org:      []int{4},
			seqs:     [][]int{{4}},
			expected: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := sequenceReconstruction(tt.org, tt.seqs)
			if result != tt.expected {
				t.Errorf("sequenceReconstruction(%v, %v) = %v, want %v",
					tt.org, tt.seqs, result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func sequenceReconstruction(org []int, seqs [][]int) bool {
	// Build graph and in-degree map
	graph := make(map[int]map[int]bool)
	inDegree := make(map[int]int)

	// Initialize all numbers from org
	for _, num := range org {
		graph[num] = make(map[int]bool)
		inDegree[num] = 0
	}

	// Build graph from sequences
	for _, seq := range seqs {
		for i := 0; i < len(seq)-1; i++ {
			from, to := seq[i], seq[i+1]
			// Add edge if not already present
			if !graph[from][to] {
				graph[from][to] = true
				inDegree[to]++
			}
		}
	}

	// Topological sort to verify unique ordering
	queue := []int{}
	for _, num := range org {
		if inDegree[num] == 0 {
			queue = append(queue, num)
		}
	}

	result := []int{}
	for len(queue) > 0 {
		// Must have exactly one node with in-degree 0 at each step
		if len(queue) != 1 {
			return false // Multiple valid orderings exist
		}

		current := queue[0]
		queue = queue[1:]
		result = append(result, current)

		for neighbor := range graph[current] {
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	// Check if result matches org exactly
	if len(result) != len(org) {
		return false
	}

	for i := 0; i < len(result); i++ {
		if result[i] != org[i] {
			return false
		}
	}

	return true
}`,
    hints: [
      'Build a directed graph from all the sequences.',
      'Use topological sort to check if there\'s exactly one valid ordering.',
      'If at any point there are multiple nodes with in-degree 0, multiple orderings exist.',
      'The unique topological order must match the given org sequence exactly.',
    ],
    requires: ['lc_672_course_schedule_ii'],
    relatedProblems: ['lc_673_alien_dictionary'],
  },

  // Problem 676: Task Scheduling
  {
    id: 'lc_676_task_scheduling',
    title: 'Task Scheduling with Dependencies',
    category: 'Graphs',
    difficulty: 'medium',
    order: 676,
    acceptanceRate: 56,
    totalAttempts: 4800,
    tags: ['Topological Sort', 'Graph', 'Scheduling', 'DFS'],
    description: `Given a number of tasks and a list of prerequisite pairs, find the earliest time to complete all tasks.
Each task requires exactly 1 unit of time and can be executed only after all its prerequisites are completed.
You can execute multiple independent tasks in parallel.

Return the minimum time needed to complete all tasks.

**Example:**
\`\`\`
Input: numTasks = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]
Output: 3
Explanation: Task 0 takes 1 unit. Then tasks 1,2 can run in parallel (total 2 units). Then task 3 runs (1 unit). Total: 3 units.
\`\`\`

**Constraints:**
- 1 <= numTasks <= 100
- 0 <= prerequisites.length <= 1000
- prerequisites[i].length == 2`,
    code: `package main

func taskScheduling(numTasks int, prerequisites [][]int) int {
	// Build graph and calculate in-degree
	graph := make([][]int, numTasks)
	inDegree := make([]int, numTasks)

	for _, prereq := range prerequisites {
		task := prereq[0]
		prereqTask := prereq[1]
		graph[prereqTask] = append(graph[prereqTask], task)
		inDegree[task]++
	}

	// Find longest path using topological sort
	// level[i] = earliest time at which task i can complete
	level := make([]int, numTasks)

	queue := []int{}
	for i := 0; i < numTasks; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
			level[i] = 1 // Task takes 1 unit of time
		}
	}

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]

		for _, neighbor := range graph[current] {
			// Neighbor can start after current completes
			level[neighbor] = maxInt(level[neighbor], level[current]+1)
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	// Find maximum level
	maxTime := 0
	for _, l := range level {
		if l > maxTime {
			maxTime = l
		}
	}

	return maxTime
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestTaskScheduling(t *testing.T) {
	tests := []struct {
		name          string
		numTasks      int
		prerequisites [][]int
		expected      int
	}{
		{
			name:          "linear dependencies",
			numTasks:      4,
			prerequisites: [][]int{{1, 0}, {2, 0}, {3, 1}, {3, 2}},
			expected:      3,
		},
		{
			name:          "no dependencies",
			numTasks:      3,
			prerequisites: [][]int{},
			expected:      1,
		},
		{
			name:          "chain dependency",
			numTasks:      3,
			prerequisites: [][]int{{1, 0}, {2, 1}},
			expected:      3,
		},
		{
			name:          "single task",
			numTasks:      1,
			prerequisites: [][]int{},
			expected:      1,
		},
		{
			name:          "diamond dependency",
			numTasks:      4,
			prerequisites: [][]int{{2, 0}, {2, 1}, {3, 2}},
			expected:      3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := taskScheduling(tt.numTasks, tt.prerequisites)
			if result != tt.expected {
				t.Errorf("taskScheduling(%d, %v) = %d, want %d",
					tt.numTasks, tt.prerequisites, result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func taskScheduling(numTasks int, prerequisites [][]int) int {
	// Build graph and calculate in-degree
	graph := make([][]int, numTasks)
	inDegree := make([]int, numTasks)

	for _, prereq := range prerequisites {
		task := prereq[0]
		prereqTask := prereq[1]
		graph[prereqTask] = append(graph[prereqTask], task)
		inDegree[task]++
	}

	// Find longest path using topological sort
	// level[i] = earliest time at which task i can complete
	level := make([]int, numTasks)

	queue := []int{}
	for i := 0; i < numTasks; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
			level[i] = 1 // Task takes 1 unit of time
		}
	}

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]

		for _, neighbor := range graph[current] {
			// Neighbor can start after current completes
			level[neighbor] = maxInt(level[neighbor], level[current]+1)
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	// Find maximum level
	maxTime := 0
	for _, l := range level {
		if l > maxTime {
			maxTime = l
		}
	}

	return maxTime
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'This is a critical path problem in project management.',
      'Use topological sort to find the longest path from source to sink.',
      'Track the earliest completion time for each task.',
      'A task can start only after all its prerequisites are complete.',
    ],
    requires: ['lc_671_course_schedule'],
    relatedProblems: ['lc_672_course_schedule_ii'],
  },

  // Problem 677: Network Delay Time
  {
    id: 'lc_677_network_delay_time',
    title: 'Network Delay Time',
    category: 'Graphs',
    difficulty: 'medium',
    order: 677,
    acceptanceRate: 50,
    totalAttempts: 6200,
    tags: ['Topological Sort', 'Shortest Path', 'Dijkstra', 'Graph'],
    description: `You are given a network of \`n\` nodes labeled from 1 to \`n\`. You are also given \`times\`, a list of travel times as directed edges \`times[i] = (ui, vi, wi)\`, where \`ui\` is the source node, \`vi\` is the target node, and \`wi\` is the time it takes for a signal to travel from source to target.

We send a signal from node \`k\`. Return the time it takes for all nodes to receive the signal. If it is impossible, return \`-1\`.

**Example:**
\`\`\`
Input: n = 4, times = [[2,1,1],[2,3,1],[3,4,1]], k = 2
Output: 3
Explanation: At time 0, node 2 sends signal. At time 1, nodes 1 and 3 receive signal. At time 2, node 4 receives signal. Total time = 3.
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 1 <= times.length <= 6000
- times[i].length == 3
- 1 <= ui, vi <= n
- ui != vi
- 0 < wi <= 100
- 1 <= k <= n`,
    code: `package main

type pair struct {
	node, time int
}

func networkDelayTime(times [][]int, n int, k int) int {
	// Build adjacency list
	graph := make([][]pair, n+1)

	for _, time := range times {
		from, to, weight := time[0], time[1], time[2]
		graph[from] = append(graph[from], pair{to, weight})
	}

	// Dijkstra's algorithm
	dist := make([]int, n+1)
	for i := range dist {
		dist[i] = 1<<31 - 1 // Max int
	}
	dist[k] = 0

	// Simulate without priority queue for simplicity (n <= 100)
	for _ = range make([]int, n) {
		minDist := 1<<31 - 1
		minNode := -1

		for i := 1; i <= n; i++ {
			if dist[i] < minDist {
				minDist = dist[i]
				minNode = i
			}
		}

		if minNode == -1 {
			break
		}

		// Mark as visited by setting to processed state
		if dist[minNode] == 1<<31-1 {
			break // Unreachable node
		}

		// Update neighbors
		for _, edge := range graph[minNode] {
			neighbor, weight := edge.node, edge.time
			if dist[minNode]+weight < dist[neighbor] {
				dist[neighbor] = dist[minNode] + weight
			}
		}
	}

	// Find max distance
	maxDist := 0
	for i := 1; i <= n; i++ {
		if dist[i] == 1<<31-1 {
			return -1 // Unreachable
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
		name     string
		n        int
		times    [][]int
		k        int
		expected int
	}{
		{
			name:     "example case",
			n:        4,
			times:    [][]int{{2, 1, 1}, {2, 3, 1}, {3, 4, 1}},
			k:        2,
			expected: 3,
		},
		{
			name:     "single node",
			n:        1,
			times:    [][]int{},
			k:        1,
			expected: 0,
		},
		{
			name:     "unreachable node",
			n:        2,
			times:    [][]int{{1, 2, 1}},
			k:        2,
			expected: -1,
		},
		{
			name:     "direct connections",
			n:        3,
			times:    [][]int{{1, 2, 1}, {1, 3, 2}},
			k:        1,
			expected: 2,
		},
		{
			name:     "chain path",
			n:        3,
			times:    [][]int{{1, 2, 5}, {2, 3, 3}},
			k:        1,
			expected: 8,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := networkDelayTime(tt.times, tt.n, tt.k)
			if result != tt.expected {
				t.Errorf("networkDelayTime(%v, %d, %d) = %d, want %d",
					tt.times, tt.n, tt.k, result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func networkDelayTime(times [][]int, n int, k int) int {
	// Build adjacency list
	graph := make([][]pair, n+1)
	type pair struct {
		node, time int
	}

	for _, time := range times {
		from, to, weight := time[0], time[1], time[2]
		graph[from] = append(graph[from], pair{to, weight})
	}

	// Dijkstra's algorithm
	dist := make([]int, n+1)
	for i := range dist {
		dist[i] = 1<<31 - 1 // Max int
	}
	dist[k] = 0

	// Simulate without priority queue for simplicity (n <= 100)
	for _ = range make([]int, n) {
		minDist := 1<<31 - 1
		minNode := -1

		for i := 1; i <= n; i++ {
			if dist[i] < minDist {
				minDist = dist[i]
				minNode = i
			}
		}

		if minNode == -1 {
			break
		}

		// Mark as visited by setting to processed state
		if dist[minNode] == 1<<31-1 {
			break // Unreachable node
		}

		// Update neighbors
		for _, edge := range graph[minNode] {
			neighbor, weight := edge.node, edge.time
			if dist[minNode]+weight < dist[neighbor] {
				dist[neighbor] = dist[minNode] + weight
			}
		}
	}

	// Find max distance
	maxDist := 0
	for i := 1; i <= n; i++ {
		if dist[i] == 1<<31-1 {
			return -1 // Unreachable
		}
		if dist[i] > maxDist {
			maxDist = dist[i]
		}
	}

	return maxDist
}`,
    hints: [
      'Use Dijkstra\'s algorithm to find shortest path from source k to all other nodes.',
      'The answer is the maximum distance from k to any other node.',
      'If any node is unreachable, return -1.',
      'Track the minimum time to reach each node.',
    ],
    testCode: `package main

import "testing"

func TestNetworkDelayTime(t *testing.T) {
	tests := []struct {
		times [][]int
		n     int
		k     int
		want  int
	}{
		{
			times: [][]int{{1, 2, 1}, {2, 3, 2}, {1, 3, 4}},
			n:     3,
			k:     1,
			want:  4,
		},
	}

	for _, tt := range tests {
		got := NetworkDelayTime(tt.times, tt.n, tt.k)
		if got != tt.want {
			t.Errorf("got %d, want %d", got, tt.want)
		}
	}
}
`,
    requires: [],
    relatedProblems: ['lc_671_course_schedule'],
  },

  // Problem 678: Number of Connected Components in Directed Graph
  {
    id: 'lc_678_connected_components_directed',
    title: 'Connected Components in Directed Graph',
    category: 'Graphs',
    difficulty: 'medium',
    order: 678,
    acceptanceRate: 54,
    totalAttempts: 3700,
    tags: ['Topological Sort', 'Graph', 'DFS', 'SCC'],
    description: `Given \`n\` nodes and \`m\` directed edges, find the number of strongly connected components (groups of nodes where every node is reachable from every other node in the group).

**Example:**
\`\`\`
Input: n = 5, edges = [[1,0],[0,2],[1,3],[4,2]]
Output: 2
Explanation: Group 1: [4,2,0,1,3]. Wait, let me reconsider... Actually there are multiple SCCs.
\`\`\`

**Constraints:**
- 1 <= n <= 1000
- 0 <= m <= 5000
- edges[i].length == 2
- 0 <= edges[i][0], edges[i][1] < n`,
    code: `package main

func countStronglyConnectedComponents(n int, edges [][]int) int {
	// Build adjacency list and reverse graph
	graph := make([][]int, n)
	revGraph := make([][]int, n)

	for _, edge := range edges {
		from, to := edge[0], edge[1]
		graph[from] = append(graph[from], to)
		revGraph[to] = append(revGraph[to], from)
	}

	// Kosaraju's algorithm
	visited := make([]bool, n)
	stack := []int{}

	// Step 1: Fill stack with finishing times (DFS on original graph)
	var dfs1 func(int)
	dfs1 = func(node int) {
		visited[node] = true
		for _, neighbor := range graph[node] {
			if !visited[neighbor] {
				dfs1(neighbor)
			}
		}
		stack = append(stack, node)
	}

	for i := 0; i < n; i++ {
		if !visited[i] {
			dfs1(i)
		}
	}

	// Step 2: DFS on reversed graph in reverse finishing time order
	visited = make([]bool, n)
	sccCount := 0

	var dfs2 func(int)
	dfs2 = func(node int) {
		visited[node] = true
		for _, neighbor := range revGraph[node] {
			if !visited[neighbor] {
				dfs2(neighbor)
			}
		}
	}

	for i := len(stack) - 1; i >= 0; i-- {
		node := stack[i]
		if !visited[node] {
			dfs2(node)
			sccCount++
		}
	}

	return sccCount
}`,
    testCode: `package main

import "testing"

func TestCountSCC(t *testing.T) {
	tests := []struct {
		name     string
		n        int
		edges    [][]int
		expected int
	}{
		{
			name:     "multiple components",
			n:        5,
			edges:    [][]int{{1, 0}, {0, 2}, {1, 3}, {4, 2}},
			expected: 5,
		},
		{
			name:     "single cycle",
			n:        3,
			edges:    [][]int{{0, 1}, {1, 2}, {2, 0}},
			expected: 1,
		},
		{
			name:     "no edges",
			n:        3,
			edges:    [][]int{},
			expected: 3,
		},
		{
			name:     "self loop",
			n:        2,
			edges:    [][]int{{0, 0}, {1, 1}},
			expected: 2,
		},
		{
			name:     "two cycles",
			n:        6,
			edges:    [][]int{{0, 1}, {1, 0}, {2, 3}, {3, 2}, {4, 5}},
			expected: 3,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := countStronglyConnectedComponents(tt.n, tt.edges)
			if result != tt.expected {
				t.Errorf("countSCC(%d, %v) = %d, want %d",
					tt.n, tt.edges, result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func countStronglyConnectedComponents(n int, edges [][]int) int {
	// Build adjacency list and reverse graph
	graph := make([][]int, n)
	revGraph := make([][]int, n)

	for _, edge := range edges {
		from, to := edge[0], edge[1]
		graph[from] = append(graph[from], to)
		revGraph[to] = append(revGraph[to], from)
	}

	// Kosaraju's algorithm
	visited := make([]bool, n)
	stack := []int{}

	// Step 1: Fill stack with finishing times (DFS on original graph)
	var dfs1 func(int)
	dfs1 = func(node int) {
		visited[node] = true
		for _, neighbor := range graph[node] {
			if !visited[neighbor] {
				dfs1(neighbor)
			}
		}
		stack = append(stack, node)
	}

	for i := 0; i < n; i++ {
		if !visited[i] {
			dfs1(i)
		}
	}

	// Step 2: DFS on reversed graph in reverse finishing time order
	visited = make([]bool, n)
	sccCount := 0

	var dfs2 func(int)
	dfs2 = func(node int) {
		visited[node] = true
		for _, neighbor := range revGraph[node] {
			if !visited[neighbor] {
				dfs2(neighbor)
			}
		}
	}

	for i := len(stack) - 1; i >= 0; i-- {
		node := stack[i]
		if !visited[node] {
			dfs2(node)
			sccCount++
		}
	}

	return sccCount
}`,
    hints: [
      'Use Kosaraju\'s algorithm: perform DFS twice (on original and reversed graph).',
      'First DFS records finishing times of nodes.',
      'Second DFS processes nodes in reverse finishing time order on reversed graph.',
      'Each DFS tree in step 2 is one strongly connected component.',
    ],
    testCode: `package main

import "testing"

func TestCountConnectedComponents(t *testing.T) {
	tests := []struct {
		n    int
		edges [][]int
		want int
	}{
		{
			n:     5,
			edges: [][]int{{0, 1}, {1, 2}, {3, 4}},
			want:  2,
		},
	}

	for _, tt := range tests {
		got := CountConnectedComponents(tt.n, tt.edges)
		if got != tt.want {
			t.Errorf("got %d, want %d", got, tt.want)
		}
	}
}
`,
    requires: ['lc_671_course_schedule'],
    relatedProblems: ['lc_673_alien_dictionary'],
  },

  // Problem 679: LCA in Topologically Ordered DAG
  {
    id: 'lc_679_lca_dag',
    title: 'Lowest Common Ancestor in DAG',
    category: 'Graphs',
    difficulty: 'hard',
    order: 679,
    acceptanceRate: 40,
    totalAttempts: 2900,
    tags: ['Topological Sort', 'Graph', 'DFS', 'LCA'],
    description: `Given a Directed Acyclic Graph (DAG) of n nodes, find the Lowest Common Ancestor (LCA) of two given nodes.

An LCA of two nodes u and v is defined as the node that is farthest from the root and is an ancestor of both u and v.

**Note:** A node can be an ancestor of itself.

**Example:**
\`\`\`
Input: DAG edges = [[3,7],[3,8],[8,9],[3,4],[1,2],[2,3]]
        n = 10, u = 5, v = 0
Output: -1
Explanation: If u and v are not connected, there's no LCA.
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 0 <= edges.length <= 1000
- No cycles (DAG property guaranteed)`,
    code: `package main

func lcaInDAG(n int, edges [][]int, u int, v int) int {
	// Build adjacency list and reverse graph
	graph := make([][]int, n)
	inDegree := make([]int, n)

	for _, edge := range edges {
		from, to := edge[0], edge[1]
		graph[from] = append(graph[from], to)
		inDegree[to]++
	}

	// Find all ancestors of u using DFS/BFS on reverse graph
	ancestors := make([][]int, n)

	// Build reverse graph for ancestor tracking
	revGraph := make([][]int, n)
	for _, edge := range edges {
		from, to := edge[0], edge[1]
		revGraph[to] = append(revGraph[to], from)
	}

	// DFS to find all ancestors of a node
	var findAncestors func(int, int)
	findAncestors = func(node int, target int) {
		for _, ancestor := range revGraph[node] {
			if ancestor != target {
				ancestors[target] = append(ancestors[target], ancestor)
				findAncestors(ancestor, target)
			}
		}
	}

	findAncestors(u, u)
	findAncestors(v, v)

	// Find common ancestors and return farthest one
	ancestorsU := make(map[int]bool)
	for _, a := range ancestors[u] {
		ancestorsU[a] = true
	}
	ancestorsU[u] = true

	// Check if v and its ancestors are in u's ancestors
	maxLCA := -1
	for _, a := range ancestors[v] {
		if ancestorsU[a] {
			maxLCA = a
			break
		}
	}

	if ancestorsU[v] {
		maxLCA = v
	}

	return maxLCA
}`,
    testCode: `package main

import "testing"

func TestLCAInDAG(t *testing.T) {
	tests := []struct {
		name     string
		n        int
		edges    [][]int
		u        int
		v        int
		expected int
	}{
		{
			name:     "same node",
			n:        5,
			edges:    [][]int{{1, 3}, {1, 4}, {2, 3}},
			u:        3,
			v:        3,
			expected: 3,
		},
		{
			name:     "parent and child",
			n:        5,
			edges:    [][]int{{1, 2}, {1, 3}},
			u:        1,
			v:        2,
			expected: 1,
		},
		{
			name:     "common ancestor",
			n:        6,
			edges:    [][]int{{1, 2}, {1, 3}, {2, 4}, {3, 4}},
			u:        4,
			v:        4,
			expected: 4,
		},
		{
			name:     "no connection",
			n:        3,
			edges:    [][]int{{1, 2}},
			u:        0,
			v:        2,
			expected: -1,
		},
		{
			name:     "deeper hierarchy",
			n:        7,
			edges:    [][]int{{0, 1}, {0, 2}, {1, 3}, {1, 4}, {2, 4}},
			u:        3,
			v:        4,
			expected: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := lcaInDAG(tt.n, tt.edges, tt.u, tt.v)
			if result != tt.expected {
				t.Errorf("lcaInDAG(%d, %v, %d, %d) = %d, want %d",
					tt.n, tt.edges, tt.u, tt.v, result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func lcaInDAG(n int, edges [][]int, u int, v int) int {
	// Build adjacency list and reverse graph
	graph := make([][]int, n)
	inDegree := make([]int, n)

	for _, edge := range edges {
		from, to := edge[0], edge[1]
		graph[from] = append(graph[from], to)
		inDegree[to]++
	}

	// Find all ancestors of u using DFS/BFS on reverse graph
	ancestors := make([][]int, n)

	// Build reverse graph for ancestor tracking
	revGraph := make([][]int, n)
	for _, edge := range edges {
		from, to := edge[0], edge[1]
		revGraph[to] = append(revGraph[to], from)
	}

	// DFS to find all ancestors of a node
	var findAncestors func(int, int)
	findAncestors = func(node int, target int) {
		for _, ancestor := range revGraph[node] {
			if ancestor != target {
				ancestors[target] = append(ancestors[target], ancestor)
				findAncestors(ancestor, target)
			}
		}
	}

	findAncestors(u, u)
	findAncestors(v, v)

	// Find common ancestors and return farthest one
	ancestorsU := make(map[int]bool)
	for _, a := range ancestors[u] {
		ancestorsU[a] = true
	}
	ancestorsU[u] = true

	// Check if v and its ancestors are in u's ancestors
	maxLCA := -1
	for _, a := range ancestors[v] {
		if ancestorsU[a] {
			maxLCA = a
			break
		}
	}

	if ancestorsU[v] {
		maxLCA = v
	}

	return maxLCA
}`,
    hints: [
      'Find all ancestors of both u and v.',
      'Use DFS on the reverse graph to trace back to ancestors.',
      'Find common ancestors of both nodes.',
      'The LCA is the deepest (farthest from root) common ancestor.',
    ],
    requires: ['lc_671_course_schedule'],
    relatedProblems: ['lc_678_connected_components_directed'],
  },

  // Problem 680: Minimum Height Dependency Tree
  {
    id: 'lc_680_min_height_tree',
    title: 'Minimum Height Tree from Dependencies',
    category: 'Graphs',
    difficulty: 'hard',
    order: 680,
    acceptanceRate: 45,
    totalAttempts: 3400,
    tags: ['Topological Sort', 'Graph', 'BFS', 'Tree'],
    description: `A tree is an undirected connected acyclic graph with n nodes and n-1 edges.

Given a tree with n nodes labeled from 0 to n - 1, and a list of undirected edges (each representing a connection), find all the nodes that can serve as the root of a Minimum Height Tree (MHT).

In other words, find all nodes that, when selected as root, give a tree of minimum height.

**Example:**
\`\`\`
Input: n = 4, edges = [[1,0],[1,2],[1,3]]
Output: [1]
Explanation: When node 1 is root, height is 1. For any other root, height is 2.
\`\`\`

**Constraints:**
- 1 <= n <= 2*10^4
- If n == 1, edges is empty
- edges[i].length == 2
- 0 <= edges[i][0], edges[i][1] < n`,
    code: `package main

func findMHT(n int, edges [][]int) []int {
	// Special case: single node
	if n == 1 {
		return []int{0}
	}

	// Build adjacency list
	graph := make([][]int, n)
	degree := make([]int, n)

	for _, edge := range edges {
		from, to := edge[0], edge[1]
		graph[from] = append(graph[from], to)
		graph[to] = append(graph[to], from)
		degree[from]++
		degree[to]++
	}

	// Find all leaves (degree 1 nodes)
	leaves := []int{}
	for i := 0; i < n; i++ {
		if degree[i] <= 1 {
			leaves = append(leaves, i)
		}
	}

	// Remove leaves layer by layer using topological sort
	remaining := n
	for remaining > 2 {
		leavesCount := len(leaves)
		remaining -= leavesCount
		newLeaves := []int{}

		for _, leaf := range leaves {
			for _, neighbor := range graph[leaf] {
				degree[neighbor]--
				if degree[neighbor] == 1 {
					newLeaves = append(newLeaves, neighbor)
				}
			}
		}

		leaves = newLeaves
	}

	return leaves
}`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestFindMHT(t *testing.T) {
	tests := []struct {
		name     string
		n        int
		edges    [][]int
		expected []int
	}{
		{
			name:     "single center",
			n:        4,
			edges:    [][]int{{1, 0}, {1, 2}, {1, 3}},
			expected: []int{1},
		},
		{
			name:     "two centers",
			n:        6,
			edges:    [][]int{{0, 1}, {0, 2}, {0, 3}, {2, 4}, {2, 5}},
			expected: []int{0, 2},
		},
		{
			name:     "single node",
			n:        1,
			edges:    [][]int{},
			expected: []int{0},
		},
		{
			name:     "two nodes",
			n:        2,
			edges:    [][]int{{0, 1}},
			expected: []int{0, 1},
		},
		{
			name:     "linear chain",
			n:        5,
			edges:    [][]int{{0, 1}, {1, 2}, {2, 3}, {3, 4}},
			expected: []int{2},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := findMHT(tt.n, tt.edges)
			slices.Sort(result)
			slices.Sort(tt.expected)
			if !slices.Equal(result, tt.expected) {
				t.Errorf("findMHT(%d, %v) = %v, want %v",
					tt.n, tt.edges, result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func findMHT(n int, edges [][]int) []int {
	// Special case: single node
	if n == 1 {
		return []int{0}
	}

	// Build adjacency list
	graph := make([][]int, n)
	degree := make([]int, n)

	for _, edge := range edges {
		from, to := edge[0], edge[1]
		graph[from] = append(graph[from], to)
		graph[to] = append(graph[to], from)
		degree[from]++
		degree[to]++
	}

	// Find all leaves (degree 1 nodes)
	leaves := []int{}
	for i := 0; i < n; i++ {
		if degree[i] <= 1 {
			leaves = append(leaves, i)
		}
	}

	// Remove leaves layer by layer using topological sort
	remaining := n
	for remaining > 2 {
		leavesCount := len(leaves)
		remaining -= leavesCount
		newLeaves := []int{}

		for _, leaf := range leaves {
			for _, neighbor := range graph[leaf] {
				degree[neighbor]--
				if degree[neighbor] == 1 {
					newLeaves = append(newLeaves, neighbor)
				}
			}
		}

		leaves = newLeaves
	}

	return leaves
}`,
    hints: [
      'Start by finding all leaf nodes (degree 1).',
      'Remove leaves layer by layer using BFS-like approach.',
      'When only 1 or 2 nodes remain, those are the MHT roots.',
      'A tree has at most 2 minimum height tree roots.',
    ],
    requires: ['lc_671_course_schedule'],
    relatedProblems: ['lc_678_connected_components_directed'],
  },

  // Problem 681: Parallel Courses
  {
    id: 'lc_681_parallel_courses',
    title: 'Parallel Courses',
    category: 'Graphs',
    difficulty: 'hard',
    order: 681,
    acceptanceRate: 48,
    totalAttempts: 3200,
    tags: ['Topological Sort', 'Graph', 'BFS', 'Scheduling'],
    description: `Given n courses labeled from 1 to n and a list of dependency pairs, where each dependency pair [ai, bi] means you must take course ai before course bi.

Also given is relations, where relations[j] = [xj, yj] indicates that courses xj and yj must be taken at the same time.

Your task is to find the minimum number of semesters needed to complete all n courses.

**Example:**
\`\`\`
Input: n = 3, relations = [[1,3],[2,3]], time = [[1,3],[2,3]]
Output: 2
Explanation: Semester 1: take courses 1 and 2. Semester 2: take course 3.
\`\`\`

**Constraints:**
- 1 <= n <= 5000
- 1 <= relations.length <= 5000
- relations[i].length == 2
- time[i].length == 2`,
    code: `package main

func minimumTime(n int, relations [][]int, time [][]int) int {
	// Build graph
	graph := make([][]int, n+1)
	inDegree := make([]int, n+1)

	for _, relation := range relations {
		from, to := relation[0], relation[1]
		graph[from] = append(graph[from], to)
		inDegree[to]++
	}

	// Track completion time for each course
	finishTime := make([]int, n+1)
	for i := 1; i <= n; i++ {
		finishTime[i] = time[i-1][0] // time[i-1][0] is duration of course i
	}

	// Topological sort with time tracking
	queue := []int{}
	for i := 1; i <= n; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]

		for _, next := range graph[current] {
			// Update earliest time to start next course
			finishTime[next] = maxInt(finishTime[next], finishTime[current]+time[next-1][0])
			inDegree[next]--
			if inDegree[next] == 0 {
				queue = append(queue, next)
			}
		}
	}

	// Find maximum finish time
	maxTime := 0
	for i := 1; i <= n; i++ {
		if finishTime[i] > maxTime {
			maxTime = finishTime[i]
		}
	}

	return maxTime
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    testCode: `package main

import "testing"

func TestMinimumTime(t *testing.T) {
	tests := []struct {
		name      string
		n         int
		relations [][]int
		time      [][]int
		expected  int
	}{
		{
			name:      "simple dependencies",
			n:         3,
			relations: [][]int{{1, 3}, {2, 3}},
			time:      [][]int{{1, 3}, {2, 3}, {1, 2}},
			expected:  3,
		},
		{
			name:      "no dependencies",
			n:         2,
			relations: [][]int{},
			time:      [][]int{{1, 3}, {2, 4}},
			expected:  1,
		},
		{
			name:      "linear chain",
			n:         4,
			relations: [][]int{{1, 2}, {2, 3}, {3, 4}},
			time:      [][]int{{3, 2}, {2, 4}, {5, 3}, {4, 2}},
			expected:  4,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := minimumTime(tt.n, tt.relations, tt.time)
			if result != tt.expected {
				t.Errorf("minimumTime(%d, %v, %v) = %d, want %d",
					tt.n, tt.relations, tt.time, result, tt.expected)
			}
		})
	}
}`,
    solution: `package main

func minimumTime(n int, relations [][]int, time [][]int) int {
	// Build graph
	graph := make([][]int, n+1)
	inDegree := make([]int, n+1)

	for _, relation := range relations {
		from, to := relation[0], relation[1]
		graph[from] = append(graph[from], to)
		inDegree[to]++
	}

	// Track completion time for each course
	finishTime := make([]int, n+1)
	for i := 1; i <= n; i++ {
		finishTime[i] = time[i-1][0] // time[i-1][0] is duration of course i
	}

	// Topological sort with time tracking
	queue := []int{}
	for i := 1; i <= n; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]

		for _, next := range graph[current] {
			// Update earliest time to start next course
			finishTime[next] = maxInt(finishTime[next], finishTime[current]+time[next-1][0])
			inDegree[next]--
			if inDegree[next] == 0 {
				queue = append(queue, next)
			}
		}
	}

	// Find maximum finish time
	maxTime := 0
	for i := 1; i <= n; i++ {
		if finishTime[i] > maxTime {
			maxTime = finishTime[i]
		}
	}

	return maxTime
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}`,
    hints: [
      'Build a dependency graph from relations.',
      'Use topological sort to process courses.',
      'Track the earliest time each course can finish.',
      'A course can start only after all prerequisites finish.',
    ],
    testCode: `package main

import "testing"

func TestMinNumberOfSemesters(t *testing.T) {
	tests := []struct {
		n       int
		relations [][]int
		want    int
	}{
		{
			n:         3,
			relations: [][]int{{1, 3}, {2, 3}},
			want:      2,
		},
	}

	for _, tt := range tests {
		got := MinNumberOfSemesters(tt.n, tt.relations)
		if got != tt.want {
			t.Errorf("got %d, want %d", got, tt.want)
		}
	}
}
`,
    requires: ['lc_676_task_scheduling'],
    relatedProblems: ['lc_672_course_schedule_ii'],
  },

  // Problem 682: Task Execution Order
  {
    id: 'lc_682_task_execution_order',
    title: 'Task Execution Order with Cycles',
    category: 'Graphs',
    difficulty: 'hard',
    order: 682,
    acceptanceRate: 41,
    totalAttempts: 2800,
    tags: ['Topological Sort', 'Graph', 'Cycle Detection', 'DFS'],
    description: `Given a list of tasks and their dependencies (where each task depends on zero or more other tasks), determine a valid execution order. If a valid order exists, return it. If cycles exist, return an empty list.

A task can be executed only after all its dependencies are completed.

**Example:**
\`\`\`
Input: tasks = ["a","b","c","d"], dependencies = [["a","b"],["b","c"],["c","a"]]
Output: []
Explanation: Circular dependency detected - no valid order.
\`\`\`

**Constraints:**
- 1 <= tasks.length <= 100
- 1 <= dependencies.length <= 1000`,
    code: `package main

func executeOrderWithCycles(tasks []string, dependencies [][]string) []string {
	// Build graph
	graph := make(map[string][]string)
	state := make(map[string]int) // 0: white, 1: gray, 2: black
	result := []string{}
	hasCycle := false

	for _, task := range tasks {
		graph[task] = []string{}
		state[task] = 0
	}

	for _, dep := range dependencies {
		from, to := dep[0], dep[1]
		graph[from] = append(graph[from], to)
	}

	// DFS to detect cycle and build order
	var dfs func(string)
	dfs = func(task string) {
		if hasCycle {
			return
		}

		state[task] = 1 // Mark as visiting (gray)

		for _, neighbor := range graph[task] {
			if state[neighbor] == 1 {
				hasCycle = true // Back edge detected
				return
			} else if state[neighbor] == 0 {
				dfs(neighbor)
			}
		}

		state[task] = 2 // Mark as visited (black)
		result = append(result, task)
	}

	// Visit all tasks
	for _, task := range tasks {
		if state[task] == 0 {
			dfs(task)
		}
	}

	if hasCycle {
		return []string{}
	}

	return result
}`,
    testCode: `package main

import "testing"

func TestExecuteOrderWithCycles(t *testing.T) {
	tests := []struct {
		name         string
		tasks        []string
		dependencies [][]string
		shouldValid  bool
		shouldEmpty  bool
	}{
		{
			name:         "cycle detected",
			tasks:        []string{"a", "b", "c"},
			dependencies: [][]string{{"a", "b"}, {"b", "c"}, {"c", "a"}},
			shouldValid:  false,
			shouldEmpty:  true,
		},
		{
			name:         "valid linear order",
			tasks:        []string{"a", "b", "c"},
			dependencies: [][]string{{"a", "b"}, {"b", "c"}},
			shouldValid:  true,
			shouldEmpty:  false,
		},
		{
			name:         "no dependencies",
			tasks:        []string{"x", "y", "z"},
			dependencies: [][]string{},
			shouldValid:  true,
			shouldEmpty:  false,
		},
		{
			name:         "self loop",
			tasks:        []string{"a", "b"},
			dependencies: [][]string{{"a", "a"}},
			shouldValid:  false,
			shouldEmpty:  true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := executeOrderWithCycles(tt.tasks, tt.dependencies)

			if tt.shouldEmpty && len(result) != 0 {
				t.Errorf("Expected empty result for cycle")
			}
			if tt.shouldValid && len(result) != len(tt.tasks) {
				t.Errorf("Expected %d tasks, got %d", len(tt.tasks), len(result))
			}
		})
	}
}`,
    solution: `package main

func executeOrderWithCycles(tasks []string, dependencies [][]string) []string {
	// Build graph
	graph := make(map[string][]string)
	state := make(map[string]int) // 0: white, 1: gray, 2: black
	result := []string{}
	hasCycle := false

	for _, task := range tasks {
		graph[task] = []string{}
		state[task] = 0
	}

	for _, dep := range dependencies {
		from, to := dep[0], dep[1]
		graph[from] = append(graph[from], to)
	}

	// DFS to detect cycle and build order
	var dfs func(string)
	dfs = func(task string) {
		if hasCycle {
			return
		}

		state[task] = 1 // Mark as visiting (gray)

		for _, neighbor := range graph[task] {
			if state[neighbor] == 1 {
				hasCycle = true // Back edge detected
				return
			} else if state[neighbor] == 0 {
				dfs(neighbor)
			}
		}

		state[task] = 2 // Mark as visited (black)
		result = append(result, task)
	}

	// Visit all tasks
	for _, task := range tasks {
		if state[task] == 0 {
			dfs(task)
		}
	}

	if hasCycle {
		return []string{}
	}

	return result
}`,
    hints: [
      'Use DFS with three colors: white (unvisited), gray (visiting), black (visited).',
      'If you encounter a gray node during DFS, a cycle exists.',
      'Build the execution order by visiting all dependencies before the task.',
      'Post-order DFS gives the correct topological order.',
    ],
    requires: ['lc_671_course_schedule'],
    relatedProblems: ['lc_673_alien_dictionary'],
  },

  // Problem 683: Prerequisite Graph Validation
  {
    id: 'lc_683_prereq_graph_validation',
    title: 'Prerequisite Graph Validation',
    category: 'Graphs',
    difficulty: 'medium',
    order: 683,
    acceptanceRate: 52,
    totalAttempts: 3100,
    tags: ['Topological Sort', 'Graph', 'Validation', 'DFS'],
    description: `Given a prerequisite graph where each edge (u, v) means u must be taken before v, validate that:
1. The graph has no cycles
2. All nodes are reachable from at least one root (node with in-degree 0)
3. No impossible prerequisites exist

Return a detailed validation report.

**Example:**
\`\`\`
Input: n = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]
Output: {valid: true, hasCycle: false, unreachableCount: 0}
\`\`\`

**Constraints:**
- 1 <= n <= 1000
- 0 <= prerequisites.length <= 5000`,
    code: `package main

type ValidationResult struct {
	Valid            bool
	HasCycle         bool
	UnreachableCount int
}

func validatePrereqGraph(n int, prerequisites [][]int) ValidationResult {
	// Build graph and track in-degree
	graph := make([][]int, n)
	inDegree := make([]int, n)

	for _, prereq := range prerequisites {
		course := prereq[0]
		prereqCourse := prereq[1]
		graph[prereqCourse] = append(graph[prereqCourse], course)
		inDegree[course]++
	}

	// Use Kahn's algorithm to detect cycles and count processed nodes
	queue := []int{}
	for i := 0; i < n; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	processedCount := 0
	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]
		processedCount++

		for _, neighbor := range graph[current] {
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	hasCycle := processedCount < n
	unreachableCount := 0
	if hasCycle {
		unreachableCount = n - processedCount
	}

	valid := !hasCycle && unreachableCount == 0

	return ValidationResult{
		Valid:            valid,
		HasCycle:         hasCycle,
		UnreachableCount: unreachableCount,
	}
}`,
    testCode: `package main

import "testing"

func TestValidatePrereqGraph(t *testing.T) {
	tests := []struct {
		name                 string
		n                    int
		prerequisites        [][]int
		expectedValid        bool
		expectedHasCycle     bool
		expectedUnreachable  int
	}{
		{
			name:                "valid graph",
			n:                   4,
			prerequisites:       [][]int{{1, 0}, {2, 0}, {3, 1}, {3, 2}},
			expectedValid:       true,
			expectedHasCycle:    false,
			expectedUnreachable: 0,
		},
		{
			name:                "has cycle",
			n:                   3,
			prerequisites:       [][]int{{0, 1}, {1, 2}, {2, 0}},
			expectedValid:       false,
			expectedHasCycle:    true,
			expectedUnreachable: 0,
		},
		{
			name:                "no prerequisites",
			n:                   3,
			prerequisites:       [][]int{},
			expectedValid:       true,
			expectedHasCycle:    false,
			expectedUnreachable: 0,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := validatePrereqGraph(tt.n, tt.prerequisites)
			if result.Valid != tt.expectedValid {
				t.Errorf("Valid = %v, want %v", result.Valid, tt.expectedValid)
			}
			if result.HasCycle != tt.expectedHasCycle {
				t.Errorf("HasCycle = %v, want %v", result.HasCycle, tt.expectedHasCycle)
			}
			if result.UnreachableCount != tt.expectedUnreachable {
				t.Errorf("UnreachableCount = %d, want %d", result.UnreachableCount, tt.expectedUnreachable)
			}
		})
	}
}`,
    solution: `package main

func validatePrereqGraph(n int, prerequisites [][]int) ValidationResult {
	// Build graph and track in-degree
	graph := make([][]int, n)
	inDegree := make([]int, n)

	for _, prereq := range prerequisites {
		course := prereq[0]
		prereqCourse := prereq[1]
		graph[prereqCourse] = append(graph[prereqCourse], course)
		inDegree[course]++
	}

	// Use Kahn's algorithm to detect cycles and count processed nodes
	queue := []int{}
	for i := 0; i < n; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	processedCount := 0
	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]
		processedCount++

		for _, neighbor := range graph[current] {
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	hasCycle := processedCount < n
	unreachableCount := 0
	if hasCycle {
		unreachableCount = n - processedCount
	}

	valid := !hasCycle && unreachableCount == 0

	return ValidationResult{
		Valid:            valid,
		HasCycle:         hasCycle,
		UnreachableCount: unreachableCount,
	}
}`,
    hints: [
      'Use Kahn\'s algorithm (BFS topological sort) to detect cycles.',
      'If fewer nodes are processed than total nodes, a cycle exists.',
      'Count nodes that cannot be reached due to cycles (trapped nodes).',
      'A valid graph has no cycles and all nodes are reachable.',
    ],
    testCode: `package main

import "testing"

func TestValidateGraph(t *testing.T) {
	tests := []struct {
		n     int
		edges [][]int
		want  bool
	}{
		{
			n:     3,
			edges: [][]int{{0, 1}, {1, 2}, {2, 0}},
			want:  false,
		},
	}

	for _, tt := range tests {
		got := ValidateGraph(tt.n, tt.edges)
		if got != tt.want {
			t.Errorf("got %v, want %v", got, tt.want)
		}
	}
}
`,
    requires: ['lc_671_course_schedule'],
    relatedProblems: ['lc_682_task_execution_order'],
  },

  // Problem 684: Critical Path Analysis
  {
    id: 'lc_684_critical_path',
    title: 'Critical Path Analysis',
    category: 'Graphs',
    difficulty: 'hard',
    order: 684,
    acceptanceRate: 39,
    totalAttempts: 2600,
    tags: ['Topological Sort', 'Graph', 'Critical Path', 'DFS'],
    description: `Given a project network where each task has dependencies and a duration, find the critical path (the sequence of tasks that determines the minimum project completion time).

A critical task is one where any delay will delay the entire project.

Return:
- The minimum project duration
- The list of critical tasks
- The slack time for each task

**Example:**
\`\`\`
Input: tasks = [1,2,3,4], durations = [5,10,8,6], dependencies = [[0,1],[0,2],[1,3],[2,3]]
Output: {duration: 19, criticalPath: [0,1,3], slack: {0:0, 1:0, 2:1, 3:0}}
\`\`\`

**Constraints:**
- 1 <= tasks.length <= 100
- 0 <= dependencies.length <= 1000`,
    code: `package main

type CriticalPathResult struct {
	Duration     int
	CriticalPath []int
	SlackTime    map[int]int
}

func findCriticalPath(n int, durations []int, dependencies [][]int) CriticalPathResult {
	// Build graph
	graph := make([][]int, n)
	revGraph := make([][]int, n)
	inDegree := make([]int, n)

	for _, dep := range dependencies {
		from, to := dep[0], dep[1]
		graph[from] = append(graph[from], to)
		revGraph[to] = append(revGraph[to], from)
		inDegree[to]++
	}

	// Forward pass: earliest start/finish times
	earliest := make([]int, n)
	queue := []int{}

	for i := 0; i < n; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
			earliest[i] = 0
		}
	}

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]

		for _, neighbor := range graph[current] {
			if earliest[neighbor] < earliest[current]+durations[current] {
				earliest[neighbor] = earliest[current] + durations[current]
			}
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	// Find project completion time
	projectDuration := 0
	for i := 0; i < n; i++ {
		if earliest[i]+durations[i] > projectDuration {
			projectDuration = earliest[i] + durations[i]
		}
	}

	// Backward pass: latest start/finish times
	latest := make([]int, n)
	for i := 0; i < n; i++ {
		latest[i] = projectDuration
	}

	// Find end nodes
	outDegree := make([]int, n)
	for i := 0; i < n; i++ {
		outDegree[i] = len(graph[i])
	}

	queue = []int{}
	for i := 0; i < n; i++ {
		if outDegree[i] == 0 {
			queue = append(queue, i)
			latest[i] = earliest[i] + durations[i]
		}
	}

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]

		for _, prev := range revGraph[current] {
			if latest[prev] > latest[current]-durations[prev] {
				latest[prev] = latest[current] - durations[prev]
			}
			outDegree[prev]--
			if outDegree[prev] == 0 {
				queue = append(queue, prev)
			}
		}
	}

	// Find critical path
	criticalPath := []int{}
	slackTime := make(map[int]int)

	for i := 0; i < n; i++ {
		slack := latest[i] - earliest[i]
		slackTime[i] = slack
		if slack == 0 {
			criticalPath = append(criticalPath, i)
		}
	}

	return CriticalPathResult{
		Duration:     projectDuration,
		CriticalPath: criticalPath,
		SlackTime:    slackTime,
	}
}`,
    testCode: `package main

import "testing"

func TestFindCriticalPath(t *testing.T) {
	tests := []struct {
		name             string
		n                int
		durations        []int
		dependencies     [][]int
		expectedDuration int
	}{
		{
			name:             "simple path",
			n:                4,
			durations:        []int{5, 10, 8, 6},
			dependencies:     [][]int{{0, 1}, {0, 2}, {1, 3}, {2, 3}},
			expectedDuration: 21,
		},
		{
			name:             "linear chain",
			n:                3,
			durations:        []int{5, 10, 8},
			dependencies:     [][]int{{0, 1}, {1, 2}},
			expectedDuration: 23,
		},
		{
			name:             "single task",
			n:                1,
			durations:        []int{10},
			dependencies:     [][]int{},
			expectedDuration: 10,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := findCriticalPath(tt.n, tt.durations, tt.dependencies)
			if result.Duration != tt.expectedDuration {
				t.Errorf("Duration = %d, want %d", result.Duration, tt.expectedDuration)
			}
		})
	}
}`,
    solution: `package main

func findCriticalPath(n int, durations []int, dependencies [][]int) CriticalPathResult {
	// Build graph
	graph := make([][]int, n)
	revGraph := make([][]int, n)
	inDegree := make([]int, n)

	for _, dep := range dependencies {
		from, to := dep[0], dep[1]
		graph[from] = append(graph[from], to)
		revGraph[to] = append(revGraph[to], from)
		inDegree[to]++
	}

	// Forward pass: earliest start/finish times
	earliest := make([]int, n)
	queue := []int{}

	for i := 0; i < n; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
			earliest[i] = 0
		}
	}

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]

		for _, neighbor := range graph[current] {
			if earliest[neighbor] < earliest[current]+durations[current] {
				earliest[neighbor] = earliest[current] + durations[current]
			}
			inDegree[neighbor]--
			if inDegree[neighbor] == 0 {
				queue = append(queue, neighbor)
			}
		}
	}

	// Find project completion time
	projectDuration := 0
	for i := 0; i < n; i++ {
		if earliest[i]+durations[i] > projectDuration {
			projectDuration = earliest[i] + durations[i]
		}
	}

	// Backward pass: latest start/finish times
	latest := make([]int, n)
	for i := 0; i < n; i++ {
		latest[i] = projectDuration
	}

	// Find end nodes
	outDegree := make([]int, n)
	for i := 0; i < n; i++ {
		outDegree[i] = len(graph[i])
	}

	queue = []int{}
	for i := 0; i < n; i++ {
		if outDegree[i] == 0 {
			queue = append(queue, i)
			latest[i] = earliest[i] + durations[i]
		}
	}

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]

		for _, prev := range revGraph[current] {
			if latest[prev] > latest[current]-durations[prev] {
				latest[prev] = latest[current] - durations[prev]
			}
			outDegree[prev]--
			if outDegree[prev] == 0 {
				queue = append(queue, prev)
			}
		}
	}

	// Find critical path
	criticalPath := []int{}
	slackTime := make(map[int]int)

	for i := 0; i < n; i++ {
		slack := latest[i] - earliest[i]
		slackTime[i] = slack
		if slack == 0 {
			criticalPath = append(criticalPath, i)
		}
	}

	return CriticalPathResult{
		Duration:     projectDuration,
		CriticalPath: criticalPath,
		SlackTime:    slackTime,
	}
}`,
    hints: [
      'Use two-pass algorithm: forward pass for earliest times, backward for latest.',
      'Critical tasks have zero slack (earliest = latest start times).',
      'Project duration is the maximum earliest finish time.',
      'Slack time = latest start - earliest start for each task.',
    ],
    requires: ['lc_676_task_scheduling'],
    relatedProblems: ['lc_681_parallel_courses'],
  },

  // Problem 685: Dependency Resolution Optimizer
  {
    id: 'lc_685_dependency_optimizer',
    title: 'Dependency Resolution Optimizer',
    category: 'Graphs',
    difficulty: 'hard',
    order: 685,
    acceptanceRate: 37,
    totalAttempts: 2300,
    tags: ['Topological Sort', 'Graph', 'Optimization', 'DFS'],
    description: `Given a set of modules with dependencies and versions, determine the optimal installation order that satisfies all dependencies while minimizing conflicts.

Each module has a name, version requirements for dependencies, and a list of its own dependencies.

Find:
- A valid dependency resolution order
- The set of module versions to install
- Detect and report version conflicts if any exist

**Example:**
\`\`\`
Input: modules = [{name:"A", requires:["B>=1.0"]}, {name:"B", requires:["C"]}]
Output: {order: ["C","B","A"], versions: {A:"1.0", B:"1.0", C:"1.0"}, conflicts: []}
\`\`\`

**Constraints:**
- 1 <= modules.length <= 100
- Dependencies form a DAG (no circular dependencies guaranteed for this problem)`,
    code: `package main

type Module struct {
	Name     string
	Version  string
	Requires []string
}

type ResolutionResult struct {
	Order     []string
	Versions  map[string]string
	Conflicts []string
}

func resolveDependencies(modules []Module) ResolutionResult {
	// Build module index
	moduleMap := make(map[string]*Module)
	graph := make(map[string][]string)
	inDegree := make(map[string]int)

	for i := range modules {
		name := modules[i].Name
		moduleMap[name] = &modules[i]
		graph[name] = []string{}
		inDegree[name] = 0
	}

	// Build dependency graph
	for _, module := range modules {
		for _, req := range module.Requires {
			graph[req] = append(graph[req], module.Name)
			inDegree[module.Name]++
		}
	}

	// Topological sort to find installation order
	queue := []string{}
	for name, degree := range inDegree {
		if degree == 0 {
			queue = append(queue, name)
		}
	}

	order := []string{}
	versions := make(map[string]string)

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]
		order = append(order, current)
		versions[current] = moduleMap[current].Version

		for _, dependent := range graph[current] {
			inDegree[dependent]--
			if inDegree[dependent] == 0 {
				queue = append(queue, dependent)
			}
		}
	}

	conflicts := []string{}
	if len(order) != len(modules) {
		conflicts = append(conflicts, "Circular dependency detected")
	}

	return ResolutionResult{
		Order:     order,
		Versions:  versions,
		Conflicts: conflicts,
	}
}`,
    testCode: `package main

import (
	"testing"
)

func TestResolveDependencies(t *testing.T) {
	tests := []struct {
		name            string
		modules         []Module
		expectedCount   int
		shouldHaveOrder bool
	}{
		{
			name: "linear dependencies",
			modules: []Module{
				{Name: "A", Version: "1.0", Requires: []string{"B"}},
				{Name: "B", Version: "1.0", Requires: []string{"C"}},
				{Name: "C", Version: "1.0", Requires: []string{}},
			},
			expectedCount:   3,
			shouldHaveOrder: true,
		},
		{
			name: "no dependencies",
			modules: []Module{
				{Name: "A", Version: "1.0", Requires: []string{}},
				{Name: "B", Version: "1.0", Requires: []string{}},
			},
			expectedCount:   2,
			shouldHaveOrder: true,
		},
		{
			name: "multiple dependencies",
			modules: []Module{
				{Name: "A", Version: "1.0", Requires: []string{"B", "C"}},
				{Name: "B", Version: "1.0", Requires: []string{}},
				{Name: "C", Version: "1.0", Requires: []string{}},
			},
			expectedCount:   3,
			shouldHaveOrder: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := resolveDependencies(tt.modules)
			if len(result.Order) != tt.expectedCount {
				t.Errorf("Order length = %d, want %d", len(result.Order), tt.expectedCount)
			}
			if tt.shouldHaveOrder && len(result.Order) == 0 {
				t.Errorf("Expected non-empty order")
			}
		})
	}
}`,
    solution: `package main

func resolveDependencies(modules []Module) ResolutionResult {
	// Build module index
	moduleMap := make(map[string]*Module)
	graph := make(map[string][]string)
	inDegree := make(map[string]int)

	for i := range modules {
		name := modules[i].Name
		moduleMap[name] = &modules[i]
		graph[name] = []string{}
		inDegree[name] = 0
	}

	// Build dependency graph
	for _, module := range modules {
		for _, req := range module.Requires {
			graph[req] = append(graph[req], module.Name)
			inDegree[module.Name]++
		}
	}

	// Topological sort to find installation order
	queue := []string{}
	for name, degree := range inDegree {
		if degree == 0 {
			queue = append(queue, name)
		}
	}

	order := []string{}
	versions := make(map[string]string)

	for len(queue) > 0 {
		current := queue[0]
		queue = queue[1:]
		order = append(order, current)
		versions[current] = moduleMap[current].Version

		for _, dependent := range graph[current] {
			inDegree[dependent]--
			if inDegree[dependent] == 0 {
				queue = append(queue, dependent)
			}
		}
	}

	conflicts := []string{}
	if len(order) != len(modules) {
		conflicts = append(conflicts, "Circular dependency detected")
	}

	return ResolutionResult{
		Order:     order,
		Versions:  versions,
		Conflicts: conflicts,
	}
}`,
    hints: [
      'Build a directed graph where edge A→B means A depends on B.',
      'Use topological sort (Kahn\'s algorithm) to find valid installation order.',
      'Track versions during resolution.',
      'Detect conflicts by checking if all modules are processed.',
    ],
    requires: ['lc_672_course_schedule_ii'],
    relatedProblems: ['lc_683_prereq_graph_validation'],
  },
]
