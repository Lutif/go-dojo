import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_04_sort',
  title: 'sort Package',
  category: 'Standard Library',
  subcategory: 'Collections',
  difficulty: 'beginner',
  order: 4,
  description: `You have a list of students with scores. You need to rank them (highest first), find the top 10, and answer "what's Alice's rank?" Sorting is the foundation for all of this.

Go's \`sort\` package is powerful because it works on **any** type. For built-in types, it's simple; for custom types, you define the comparison function once and sort handles the rest.

Key insight: **sort.Slice** takes your data and a comparison function. The function answers one question: "is a[i] < a[j]?" That's it. Reverse the comparison for descending order.

\`\`\`go
// Sort ascending by age
sort.Slice(people, func(i, j int) bool {
    return people[i].Age < people[j].Age
})

// Sort descending by score (reverse: >)
sort.Slice(scores, func(i, j int) bool {
    return scores[i] > scores[j]
})

// After sorting, binary search is free
idx := sort.SearchInts(nums, target)  // O(log n) lookup
\`\`\`

**Your task:** Sort a leaderboard by score, extract top performers, and rank individual players. You'll see why sorting unlocks efficient data queries.`,
  code: `package main

import (
	"sort"
)

type Player struct {
	Name  string
	Score int
}

// SortByScore sorts players by score in descending order (highest first).
// Modifies the slice in place.
// Example: SortByScore(players) makes players[0] the highest scorer.
func SortByScore(players []Player) {
	// TODO: Use sort.Slice with > comparison (descending)
}

// TopPlayers returns the top N players by score.
// First sorts by score (descending), then returns first N players.
// If N > len(players), returns all players.
// Example: TopPlayers(players, 3) returns the 3 highest scorers.
func TopPlayers(players []Player, n int) []Player {
	// TODO: Make a copy, sort by score descending, return first n
	return nil
}

// FindRank returns the 1-based rank of target score in sorted scores.
// Must handle duplicates: if score appears 3 times, return the first occurrence's rank.
// Returns -1 if target not found.
// Example: FindRank([]int{100, 90, 90, 80}, 90) → 2 (tied for 2nd, returns 2)
func FindRank(scores []int, target int) int {
	// TODO: First sort, then use sort.SearchInts to find position
	return -1
}

var _ = sort.Slice`,
  testCode: `package main

import (
	"sort"
	"testing"
)

func TestSortByScore(t *testing.T) {
	players := []Player{
		{"Alice", 100},
		{"Bob", 150},
		{"Charlie", 120},
	}
	SortByScore(players)
	want := []string{"Bob", "Charlie", "Alice"}
	for i, name := range want {
		if players[i].Name != name {
			t.Errorf("players[%d].Name = %q, want %q", i, players[i].Name, name)
		}
	}
}

func TestSortByScoreOrder(t *testing.T) {
	// Verify descending order
	players := []Player{
		{"A", 50},
		{"B", 200},
		{"C", 100},
		{"D", 75},
	}
	SortByScore(players)
	for i := 0; i < len(players)-1; i++ {
		if players[i].Score < players[i+1].Score {
			t.Errorf("not descending: players[%d].Score=%d > players[%d].Score=%d", i, players[i].Score, i+1, players[i+1].Score)
		}
	}
}

func TestTopPlayers(t *testing.T) {
	players := []Player{
		{"Alice", 100},
		{"Bob", 150},
		{"Charlie", 120},
		{"Diana", 90},
	}
	got := TopPlayers(players, 2)

	if len(got) != 2 {
		t.Fatalf("got %d players, want 2", len(got))
	}
	if got[0].Score != 150 || got[1].Score != 120 {
		t.Errorf("got scores %d, %d, want 150, 120", got[0].Score, got[1].Score)
	}
}

func TestTopPlayersMoreThanAvailable(t *testing.T) {
	players := []Player{
		{"Alice", 100},
		{"Bob", 150},
	}
	got := TopPlayers(players, 5)
	if len(got) != 2 {
		t.Errorf("got %d players, want 2 (all available)", len(got))
	}
}

func TestFindRank(t *testing.T) {
	tests := []struct {
		scores []int
		target int
		want   int
	}{
		{[]int{100, 90, 80, 70}, 90, 2},         // 2nd highest
		{[]int{100, 90, 80, 70}, 100, 1},        // 1st highest
		{[]int{100, 90, 80, 70}, 70, 4},         // 4th highest
		{[]int{100, 90, 80, 70}, 50, -1},        // not found
		{[]int{100, 100, 90, 80}, 100, 1},       // tied at top
		{[]int{100, 100, 90, 80}, 90, 3},        // after tie
		{[]int{}, 50, -1},                       // empty
	}

	for _, tt := range tests {
		got := FindRank(tt.scores, tt.target)
		if got != tt.want {
			t.Errorf("FindRank(%v, %d) = %d, want %d", tt.scores, tt.target, got, tt.want)
		}
	}
}`,
  solution: `package main

import (
	"sort"
)

func SortByScore(players []Player) {
	sort.Slice(players, func(i, j int) bool {
		return players[i].Score > players[j].Score
	})
}

func TopPlayers(players []Player, n int) []Player {
	// Make a copy to avoid modifying original
	copy := make([]Player, len(players))
	for i := range players {
		copy[i] = players[i]
	}
	SortByScore(copy)

	if n > len(copy) {
		n = len(copy)
	}
	return copy[:n]
}

func FindRank(scores []int, target int) int {
	// First sort the scores
	sorted := make([]int, len(scores))
	copy(sorted, scores)
	sort.Ints(sorted)

	// Binary search to find the target
	// Note: SearchInts finds insertion position, so we need to check if found
	idx := sort.SearchInts(sorted, target)

	// SearchInts returns the position where target would be inserted
	// Check if we actually found it
	if idx < len(sorted) && sorted[idx] == target {
		return idx + 1  // Convert to 1-based rank
	}
	return -1
}

var _ = sort.Slice`,
  hints: [
    'SortByScore: sort.Slice takes players and a comparison. Use > for descending (highest first).',
    'TopPlayers: Make a copy of the slice (to avoid modifying original), sort it, then return the first n elements (use slice notation [:n]).',
    'FindRank: sort.SearchInts expects sorted input. After sorting, SearchInts returns the insertion position. Check if sorted[idx] == target to verify it was found. Remember ranks are 1-based.'
  ],
}

export default exercise
