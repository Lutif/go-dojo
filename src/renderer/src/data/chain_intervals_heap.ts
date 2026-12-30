import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 8 concept chain: Intervals, Heap & Union Find.
//
// Three interlocking tracks, each building from a simple teaching problem
// through classic LeetCode problems to a hard capstone:
//   Track 1 — Intervals: overlap test → merge → insert → greedy removal → intersections
//   Track 2 — Heap: sift-up → sift-down → container/heap classics → two-heap median
//   Track 3 — Union Find: basic UF → optimised UF → component problems → accounts merge

export const INTERVALS_HEAP_CHAIN: ConceptChain = {
  stageId: 'intervals-heap',
  steps: [
    // ── Track 1: Intervals ──────────────────────────────────────────────────
    {
      id: 'ih_01_do_intervals_overlap',
      concept: 'Two intervals [a,b) and [c,d) overlap when a < d AND c < b — the only formula you need for all interval problems.',
      requires: [],
    },
    {
      id: 'lc_252_meeting_rooms',
      concept: 'Sort by start time; if any meeting starts before the previous one ends, there is a conflict.',
      requires: ['ih_01_do_intervals_overlap'],
    },
    {
      id: 'lc_56_merge_intervals',
      concept: 'Sort by start, then one sweep can extend the last merged interval whenever the next one overlaps it.',
      requires: ['lc_252_meeting_rooms'],
    },
    {
      id: 'lc_57_insert_interval',
      concept: 'Without re-sorting, skip intervals that end before the new one, merge those that overlap it, then append the rest.',
      requires: ['lc_56_merge_intervals'],
    },
    {
      id: 'lc_435_non_overlapping_intervals',
      concept: 'Sort by end time and greedily keep the interval with the earliest end — this greedy maximises what you keep.',
      requires: ['lc_252_meeting_rooms'],
    },
    {
      id: 'lc_986_interval_list_intersections',
      concept: 'Two pointers — one per list — advance the pointer whose interval ends first; output the overlap whenever one exists.',
      requires: ['ih_01_do_intervals_overlap', 'lc_56_merge_intervals'],
    },
    // ── Track 2: Heap ───────────────────────────────────────────────────────
    {
      id: 'ih_03_min_heap_push',
      concept: 'The heap property is restored after an insert by sifting the new element up: swap it with its parent while it is smaller.',
      requires: ['ih_01_do_intervals_overlap'],
    },
    {
      id: 'ih_04_min_heap_pop',
      concept: 'Remove-min by putting the last element at the root and sifting it down: always swap with the smaller child.',
      requires: ['ih_03_min_heap_push'],
    },
    {
      id: 'lc_1046_last_stone_weight',
      concept: 'Use container/heap instead of a hand-rolled heap; a max-heap is a min-heap with negated comparisons.',
      requires: ['ih_04_min_heap_pop'],
    },
    {
      id: 'lc_215_kth_largest_element',
      concept: 'A min-heap of size k holds the k largest elements seen; its root is the answer.',
      requires: ['ih_04_min_heap_pop'],
    },
    {
      id: 'lc_973_k_closest_points',
      concept: 'A max-heap by distance keeps the k closest points seen; evict the farthest whenever the heap exceeds k.',
      requires: ['lc_215_kth_largest_element'],
    },
    {
      id: 'ih_05_merge_k_sorted_arrays',
      concept: 'A min-heap over (value, array index, element index) always gives the global minimum across k arrays.',
      requires: ['ih_04_min_heap_pop'],
    },
    {
      id: 'lc_253_meeting_rooms_ii',
      concept: 'Sort meetings by start; a min-heap of end times tells you whether the earliest-ending room is free.',
      requires: ['lc_56_merge_intervals', 'ih_04_min_heap_pop'],
    },
    {
      id: 'ih_06_keep_two_halves',
      concept: 'Two heaps split the stream at the median: a max-heap for the lower half and a min-heap for the upper half, kept within one element of each other.',
      requires: ['ih_04_min_heap_pop'],
    },
    {
      id: 'lc_295_find_median_data_stream',
      concept: 'Wrap the two balanced halves in a struct with AddNum and FindMedian to answer each query in O(log n).',
      requires: ['ih_06_keep_two_halves'],
    },
    // ── Track 3: Union Find ─────────────────────────────────────────────────
    {
      id: 'ih_07_union_find_basic',
      concept: 'Union-Find stores a parent pointer per node; Find walks to the root, Union sets one root\'s parent to the other.',
      requires: ['ih_01_do_intervals_overlap'],
    },
    {
      id: 'ih_08_union_find_optimized',
      concept: 'Path compression flattens each Find path; union-by-size always attaches the smaller tree under the larger — both together give near-O(1) per operation.',
      requires: ['ih_07_union_find_basic'],
    },
    {
      id: 'lc_547_number_of_provinces',
      concept: 'Union all directly connected cities; the number of remaining roots is the number of provinces.',
      requires: ['ih_08_union_find_optimized'],
    },
    {
      id: 'lc_684_redundant_connection',
      concept: 'Add edges one by one; the first edge whose endpoints are already in the same component creates a cycle.',
      requires: ['ih_08_union_find_optimized'],
    },
    {
      id: 'lc_721_accounts_merge',
      concept: 'Map each email to an account; union accounts that share an email; group all emails by their root account.',
      requires: ['lc_547_number_of_provinces', 'lc_684_redundant_connection'],
    },
  ],
}

// Draft omits the fields that are computed uniformly at the bottom.
type Draft = Omit<Problem, 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ── 1 ───────────────────────────────────────────────────────────────────
  {
    id: 'ih_01_do_intervals_overlap',
    title: 'Do Two Intervals Overlap?',
    category: 'Intervals & Ranges',
    difficulty: 'easy',
    tags: ['Intervals'],
    description: `Given two half-open intervals \`[a, b)\` and \`[c, d)\`, return \`true\` if they share at least one point, \`false\` otherwise.

Two intervals overlap when neither one ends before the other starts.

**Example 1:**
\`\`\`
Input: a=0, b=10, c=5, d=15
Output: true   // they share [5,10)
\`\`\`

**Example 2:**
\`\`\`
Input: a=0, b=10, c=10, d=20
Output: false  // back-to-back, no shared point
\`\`\`

**Constraints:**
- All values are integers; a < b and c < d`,
    code: `package main

// Overlaps reports whether the half-open intervals [a,b) and [c,d) share any point.
func Overlaps(a, b, c, d int) bool {
	// TODO: they overlap when neither ends before the other starts
	return false
}
`,
    testCode: `package main

import "testing"

func TestOverlaps(t *testing.T) {
	tests := []struct {
		a, b, c, d int
		want        bool
	}{
		{0, 10, 5, 15, true},   // partial right overlap
		{0, 10, 10, 20, false}, // back-to-back, no overlap
		{0, 10, 15, 25, false}, // gap between them
		{0, 10, 0, 10, true},   // identical
		{5, 10, 3, 7, true},    // partial left overlap
		{5, 10, 3, 5, false},   // ends exactly at start
		{1, 5, 2, 4, true},     // contained
		{0, 1, 1, 2, false},    // just touching
	}
	for _, tt := range tests {
		got := Overlaps(tt.a, tt.b, tt.c, tt.d)
		if got != tt.want {
			t.Errorf("Overlaps(%d,%d,%d,%d) = %v, want %v", tt.a, tt.b, tt.c, tt.d, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Overlaps reports whether the half-open intervals [a,b) and [c,d) share any point.
// They overlap iff neither ends before the other starts.
func Overlaps(a, b, c, d int) bool {
	return a < d && c < b
}
`,
    hints: [
      'Think about when they do NOT overlap: either [a,b) ends at or before c starts (b <= c), or [c,d) ends at or before a starts (d <= a).',
      'Negate that condition: they overlap when b > c AND d > a — which is the same as a < d && c < b.',
      'This one-liner works for all interval problems in this stage. Keep it in mind.',
    ],
  },
  // ── 2 ───────────────────────────────────────────────────────────────────
  {
    id: 'lc_252_meeting_rooms',
    title: 'Meeting Rooms',
    category: 'Intervals & Ranges',
    difficulty: 'easy',
    tags: ['Intervals', 'Sorting'],
    description: `You are given a list of meeting time intervals where each interval is \`[start, end)\`. Determine if a person can attend all the meetings — that is, no two meetings overlap.

Two meetings can be held back-to-back (one ends exactly when the next starts).

**Example 1:**
\`\`\`
Input: intervals = [[0,30],[5,10],[15,20]]
Output: false  // [0,30) and [5,10) overlap
\`\`\`

**Example 2:**
\`\`\`
Input: intervals = [[7,10],[2,4]]
Output: true   // after sorting: [2,4) then [7,10), no overlap
\`\`\`

**Constraints:**
- 0 <= len(intervals) <= 10^4
- 0 <= start < end <= 10^6`,
    code: `package main

// CanAttendMeetings reports whether all meetings in intervals can be attended
// without any two overlapping. Each interval is [start, end).
func CanAttendMeetings(intervals [][]int) bool {
	// TODO: sort by start time (import "sort"), then check consecutive pairs
	return true
}
`,
    testCode: `package main

import "testing"

func TestCanAttendMeetings(t *testing.T) {
	tests := []struct {
		name      string
		intervals [][]int
		want      bool
	}{
		{"overlap in middle", [][]int{{0, 30}, {5, 10}, {15, 20}}, false},
		{"needs sorting", [][]int{{7, 10}, {2, 4}}, true},
		{"back-to-back ok", [][]int{{0, 8}, {8, 10}}, true},
		{"direct overlap", [][]int{{1, 5}, {3, 9}}, false},
		{"empty", [][]int{}, true},
		{"single", [][]int{{1, 2}}, true},
		{"three non-overlapping", [][]int{{1, 2}, {3, 4}, {5, 6}}, true},
	}
	for _, tt := range tests {
		// clone so sort does not corrupt shared test data
		cp := make([][]int, len(tt.intervals))
		for i, iv := range tt.intervals {
			cp[i] = []int{iv[0], iv[1]}
		}
		got := CanAttendMeetings(cp)
		if got != tt.want {
			t.Errorf("%s: CanAttendMeetings(%v) = %v, want %v", tt.name, tt.intervals, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "sort"

// CanAttendMeetings reports whether all meetings can be attended without overlap.
func CanAttendMeetings(intervals [][]int) bool {
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})
	for i := 1; i < len(intervals); i++ {
		// meeting i starts before meeting i-1 ends → conflict
		if intervals[i][0] < intervals[i-1][1] {
			return false
		}
	}
	return true
}
`,
    hints: [
      'Same overlap check as Do Two Intervals Overlap: meeting i conflicts with i-1 when intervals[i][0] < intervals[i-1][1].',
      'Sort by start time first. Then each meeting only needs to be compared with the one directly before it.',
      'An empty list or a single meeting has no conflicts; return true without entering the loop.',
    ],
  },
  // ── 3 ───────────────────────────────────────────────────────────────────
  {
    id: 'lc_56_merge_intervals',
    title: 'Merge Intervals',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    tags: ['Intervals', 'Sorting'],
    description: `Given a list of intervals, merge all overlapping intervals and return the resulting list. The output may be in any order, but each pair of output intervals must be non-overlapping.

**Example 1:**
\`\`\`
Input: [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]
\`\`\`

**Example 2:**
\`\`\`
Input: [[1,4],[4,5]]
Output: [[1,5]]   // touching intervals merge
\`\`\`

**Constraints:**
- 1 <= len(intervals) <= 10^4
- intervals[i] = [start, end] with start <= end
- Intervals use closed notation: [start, end] both inclusive`,
    code: `package main

// Merge merges all overlapping intervals and returns the disjoint result.
func Merge(intervals [][]int) [][]int {
	// TODO: sort by start (import "sort"), then sweep and extend the last merged interval when overlap occurs
	return nil
}
`,
    testCode: `package main

import (
	"reflect"
	"sort"
	"testing"
)

func normalizeIntervals(ivs [][]int) [][]int {
	sort.Slice(ivs, func(i, j int) bool { return ivs[i][0] < ivs[j][0] })
	return ivs
}

func TestMerge(t *testing.T) {
	tests := []struct {
		name      string
		input     [][]int
		want      [][]int
	}{
		{"basic merge", [][]int{{1, 3}, {2, 6}, {8, 10}, {15, 18}}, [][]int{{1, 6}, {8, 10}, {15, 18}}},
		{"touching merge", [][]int{{1, 4}, {4, 5}}, [][]int{{1, 5}}},
		{"contained", [][]int{{1, 4}, {2, 3}}, [][]int{{1, 4}}},
		{"single", [][]int{{1, 2}}, [][]int{{1, 2}}},
		{"already sorted no overlap", [][]int{{1, 2}, {3, 4}}, [][]int{{1, 2}, {3, 4}}},
		{"all merge into one", [][]int{{1, 4}, {0, 2}, {3, 5}}, [][]int{{0, 5}}},
		{"reverse order", [][]int{{3, 5}, {1, 2}}, [][]int{{1, 2}, {3, 5}}},
	}
	for _, tt := range tests {
		cp := make([][]int, len(tt.input))
		for i, iv := range tt.input {
			cp[i] = []int{iv[0], iv[1]}
		}
		got := normalizeIntervals(Merge(cp))
		want := normalizeIntervals(tt.want)
		if !reflect.DeepEqual(got, want) {
			t.Errorf("%s: Merge(%v) = %v, want %v", tt.name, tt.input, got, want)
		}
	}
}
`,
    solution: `package main

import "sort"

// Merge merges all overlapping intervals and returns the disjoint result.
// Time: O(n log n), Space: O(n)
func Merge(intervals [][]int) [][]int {
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})
	merged := [][]int{{intervals[0][0], intervals[0][1]}}
	for _, iv := range intervals[1:] {
		last := merged[len(merged)-1]
		if iv[0] <= last[1] {
			// overlapping or touching: extend the right end if needed
			if iv[1] > last[1] {
				last[1] = iv[1]
			}
		} else {
			merged = append(merged, []int{iv[0], iv[1]})
		}
	}
	return merged
}
`,
    hints: [
      'Sort by start time. After sorting, any interval that overlaps the previous one must start no later than the previous end.',
      'Keep one "current" merged interval. If the next interval starts at or before current.end, extend current.end to max(current.end, next.end).',
      'When the next interval starts after current.end, there is a gap: append the current merged interval and start a new one.',
    ],
  },
  // ── 4 ───────────────────────────────────────────────────────────────────
  {
    id: 'lc_57_insert_interval',
    title: 'Insert Interval',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    tags: ['Intervals'],
    description: `You are given a sorted list of non-overlapping intervals and a new interval. Insert the new interval and merge any overlapping intervals. The list stays sorted and non-overlapping.

**Example 1:**
\`\`\`
Input: intervals = [[1,3],[6,9]], newInterval = [2,5]
Output: [[1,5],[6,9]]
\`\`\`

**Example 2:**
\`\`\`
Input: intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]
Output: [[1,2],[3,10],[12,16]]
\`\`\`

**Constraints:**
- intervals is sorted by start and contains no overlapping intervals
- 0 <= len(intervals) <= 10^4`,
    code: `package main

// InsertInterval inserts newInterval into the sorted, non-overlapping list
// and returns the merged result.
func InsertInterval(intervals [][]int, newInterval []int) [][]int {
	// TODO: skip intervals that end before newInterval starts,
	// merge those that overlap newInterval, then append the rest
	return nil
}
`,
    testCode: `package main

import (
	"reflect"
	"testing"
)

func TestInsertInterval(t *testing.T) {
	tests := []struct {
		intervals   [][]int
		newInterval []int
		want        [][]int
	}{
		{[][]int{{1, 3}, {6, 9}}, []int{2, 5}, [][]int{{1, 5}, {6, 9}}},
		{[][]int{{1, 2}, {3, 5}, {6, 7}, {8, 10}, {12, 16}}, []int{4, 8}, [][]int{{1, 2}, {3, 10}, {12, 16}}},
		{[][]int{}, []int{5, 7}, [][]int{{5, 7}}},
		{[][]int{{1, 5}}, []int{2, 3}, [][]int{{1, 5}}},   // new contained
		{[][]int{{1, 5}}, []int{0, 6}, [][]int{{0, 6}}},   // new wraps existing
		{[][]int{{3, 5}}, []int{1, 2}, [][]int{{1, 2}, {3, 5}}}, // no overlap, prepend
		{[][]int{{1, 2}, {5, 7}}, []int{3, 4}, [][]int{{1, 2}, {3, 4}, {5, 7}}}, // insert middle
	}
	for _, tt := range tests {
		ni := []int{tt.newInterval[0], tt.newInterval[1]}
		cp := make([][]int, len(tt.intervals))
		for i, iv := range tt.intervals {
			cp[i] = []int{iv[0], iv[1]}
		}
		got := InsertInterval(cp, ni)
		if !reflect.DeepEqual(got, tt.want) {
			t.Errorf("InsertInterval(%v, %v) = %v, want %v", tt.intervals, tt.newInterval, got, tt.want)
		}
	}
}
`,
    solution: `package main

// InsertInterval inserts newInterval into sorted non-overlapping intervals and merges.
// Time: O(n), Space: O(n)
func InsertInterval(intervals [][]int, newInterval []int) [][]int {
	result := [][]int{}
	i, n := 0, len(intervals)
	// copy intervals that end before newInterval starts
	for i < n && intervals[i][1] < newInterval[0] {
		result = append(result, intervals[i])
		i++
	}
	// merge all intervals that overlap newInterval
	for i < n && intervals[i][0] <= newInterval[1] {
		if intervals[i][0] < newInterval[0] {
			newInterval[0] = intervals[i][0]
		}
		if intervals[i][1] > newInterval[1] {
			newInterval[1] = intervals[i][1]
		}
		i++
	}
	result = append(result, newInterval)
	// copy the remaining intervals
	result = append(result, intervals[i:]...)
	return result
}
`,
    hints: [
      'Walk three phases: (1) copy intervals that end before the new one starts, (2) merge those that overlap the new one by expanding its bounds, (3) append the rest unchanged.',
      'An interval iv overlaps newInterval when iv[0] <= newInterval[1] (after phase 1 has already skipped non-overlapping ones on the left).',
      'Use min/max to expand newInterval: newInterval[0] = min(newInterval[0], iv[0]) and newInterval[1] = max(newInterval[1], iv[1]).',
    ],
  },
  // ── 5 ───────────────────────────────────────────────────────────────────
  {
    id: 'lc_435_non_overlapping_intervals',
    title: 'Non-Overlapping Intervals',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    tags: ['Intervals', 'Greedy', 'Sorting'],
    description: `Given an array of intervals, return the minimum number of intervals you must remove so that the remaining intervals are non-overlapping.

**Example 1:**
\`\`\`
Input: [[1,2],[2,3],[3,4],[1,3]]
Output: 1   // remove [1,3]
\`\`\`

**Example 2:**
\`\`\`
Input: [[1,2],[1,2],[1,2]]
Output: 2   // keep one copy
\`\`\`

**Example 3:**
\`\`\`
Input: [[1,2],[2,3]]
Output: 0   // already non-overlapping
\`\`\`

**Constraints:**
- 1 <= len(intervals) <= 10^5
- intervals[i] = [start, end] with start < end`,
    code: `package main

// EraseOverlapIntervals returns the minimum number of intervals to remove
// so that the rest are non-overlapping.
func EraseOverlapIntervals(intervals [][]int) int {
	// TODO: sort by end time (import "sort"); greedily keep the interval with the earliest end
	return 0
}
`,
    testCode: `package main

import "testing"

func TestEraseOverlapIntervals(t *testing.T) {
	tests := []struct {
		name      string
		intervals [][]int
		want      int
	}{
		{"remove one", [][]int{{1, 2}, {2, 3}, {3, 4}, {1, 3}}, 1},
		{"all same", [][]int{{1, 2}, {1, 2}, {1, 2}}, 2},
		{"no overlap", [][]int{{1, 2}, {2, 3}}, 0},
		{"single", [][]int{{1, 5}}, 0},
		{"all overlap", [][]int{{1, 100}, {11, 22}, {1, 11}, {2, 12}}, 2},
		{"only two non-overlap", [][]int{{0, 2}, {1, 3}, {2, 4}, {3, 5}}, 2},
	}
	for _, tt := range tests {
		cp := make([][]int, len(tt.intervals))
		for i, iv := range tt.intervals {
			cp[i] = []int{iv[0], iv[1]}
		}
		got := EraseOverlapIntervals(cp)
		if got != tt.want {
			t.Errorf("%s: EraseOverlapIntervals(%v) = %v, want %v", tt.name, tt.intervals, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "sort"

// EraseOverlapIntervals returns the minimum removals to make intervals non-overlapping.
// Greedy: sort by end time, keep the interval with the earliest end whenever possible.
// Time: O(n log n)
func EraseOverlapIntervals(intervals [][]int) int {
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][1] < intervals[j][1]
	})
	removals := 0
	lastEnd := intervals[0][1]
	for _, iv := range intervals[1:] {
		if iv[0] >= lastEnd {
			// no conflict: keep this interval
			lastEnd = iv[1]
		} else {
			// conflict: remove the interval with the later end (which is the current one,
			// since we sorted by end and already committed to lastEnd)
			removals++
		}
	}
	return removals
}
`,
    hints: [
      'Reframe: maximise the number of intervals you KEEP. The greedy choice is always to keep the interval with the earliest end time — it leaves the most room for later intervals.',
      'Sort by end time. Walk through: if the current interval starts at or after lastEnd, keep it and update lastEnd. Otherwise, discard it (increment removals).',
      'The number of intervals you keep plus the number you remove equals len(intervals). Alternatively, count kept and subtract from total.',
    ],
  },
  // ── 6 ───────────────────────────────────────────────────────────────────
  {
    id: 'lc_986_interval_list_intersections',
    title: 'Interval List Intersections',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    tags: ['Intervals', 'Two Pointers'],
    description: `You are given two sorted lists of non-overlapping intervals, \`A\` and \`B\`. Return a list of all intersecting intervals — the parts where both lists overlap.

**Example 1:**
\`\`\`
Input:
  A = [[0,2],[5,10],[13,23],[24,25]]
  B = [[1,5],[8,12],[15,24],[25,26]]
Output: [[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]
\`\`\`

**Example 2:**
\`\`\`
Input: A = [[1,7]], B = [[3,10]]
Output: [[3,7]]
\`\`\`

**Constraints:**
- 0 <= len(A), len(B) <= 1000
- Each list is sorted; each list's intervals are non-overlapping`,
    code: `package main

// IntersectIntervals returns all intersecting sub-intervals from two sorted lists.
func IntersectIntervals(A [][]int, B [][]int) [][]int {
	// TODO: advance the pointer whose interval ends first; output overlap when it exists
	return nil
}
`,
    testCode: `package main

import (
	"reflect"
	"testing"
)

func TestIntersectIntervals(t *testing.T) {
	tests := []struct {
		A, B [][]int
		want [][]int
	}{
		{
			[][]int{{0, 2}, {5, 10}, {13, 23}, {24, 25}},
			[][]int{{1, 5}, {8, 12}, {15, 24}, {25, 26}},
			[][]int{{1, 2}, {5, 5}, {8, 10}, {15, 23}, {24, 24}, {25, 25}},
		},
		{[][]int{{1, 7}}, [][]int{{3, 10}}, [][]int{{3, 7}}},
		{[][]int{{1, 3}, {5, 9}}, [][]int{}, [][]int{}},
		{[][]int{}, [][]int{{4, 8}}, [][]int{}},
		{[][]int{{1, 2}}, [][]int{{1, 2}}, [][]int{{1, 2}}},
		{[][]int{{0, 5}}, [][]int{{6, 10}}, [][]int{}},
	}
	for _, tt := range tests {
		got := IntersectIntervals(tt.A, tt.B)
		if got == nil {
			got = [][]int{}
		}
		if !reflect.DeepEqual(got, tt.want) {
			t.Errorf("IntersectIntervals(%v, %v) = %v, want %v", tt.A, tt.B, got, tt.want)
		}
	}
}
`,
    solution: `package main

// IntersectIntervals returns all pairwise intersections of the two sorted interval lists.
// Two pointers: advance the one whose interval ends first. Time: O(m+n)
func IntersectIntervals(A [][]int, B [][]int) [][]int {
	result := [][]int{}
	i, j := 0, 0
	for i < len(A) && j < len(B) {
		lo := A[i][0]
		if B[j][0] > lo {
			lo = B[j][0]
		}
		hi := A[i][1]
		if B[j][1] < hi {
			hi = B[j][1]
		}
		if lo <= hi {
			result = append(result, []int{lo, hi})
		}
		// advance whichever interval ends first
		if A[i][1] < B[j][1] {
			i++
		} else {
			j++
		}
	}
	return result
}
`,
    hints: [
      'The intersection of [a,b] and [c,d] is [max(a,c), min(b,d)] — it is non-empty when max(a,c) <= min(b,d). Same overlap formula as problem 1.',
      'After computing the intersection, advance the pointer whose interval ends earlier; it cannot overlap the other pointer\'s future intervals.',
      'If one list is empty, return an empty slice immediately. The loop exits naturally when either pointer runs off the end.',
    ],
  },
  // ── 7 ───────────────────────────────────────────────────────────────────
  {
    id: 'ih_03_min_heap_push',
    title: 'Min-Heap: Push and Sift Up',
    category: 'Heap',
    difficulty: 'easy',
    tags: ['Heap'],
    description: `A min-heap is a complete binary tree stored as a slice where \`h[i]\` is always less than or equal to \`h[2*i+1]\` and \`h[2*i+2]\` (its children). The minimum is always at index 0.

Implement \`HeapPush\`, which appends \`val\` to the heap slice and restores the heap property by **sifting up**: repeatedly swap the new element with its parent while it is smaller.

The parent of element at index \`i\` is at index \`(i-1)/2\`.

**Example:**
\`\`\`
Push 3 onto [1, 4, 7, 9]:
  append → [1, 4, 7, 9, 3]
  i=4, parent=1, h[4]=3 < h[1]=4 → swap → [1, 3, 7, 9, 4]
  i=1, parent=0, h[1]=3 > h[0]=1 → stop
  Result: [1, 3, 7, 9, 4]  (valid min-heap)
\`\`\`

**Constraints:**
- The input slice is a valid min-heap; return a valid min-heap`,
    code: `package main

// HeapPush appends val to the min-heap h and restores the heap property by sifting up.
func HeapPush(h []int, val int) []int {
	// TODO: append val, then swap with parent while val < parent
	return nil
}
`,
    testCode: `package main

import "testing"

func isMinHeap(h []int) bool {
	for i := range h {
		if left := 2*i + 1; left < len(h) && h[left] < h[i] {
			return false
		}
		if right := 2*i + 2; right < len(h) && h[right] < h[i] {
			return false
		}
	}
	return true
}

func TestHeapPush(t *testing.T) {
	tests := []struct {
		h    []int
		val  int
	}{
		{[]int{}, 5},
		{[]int{1}, 0},
		{[]int{1, 4, 7, 9}, 3},
		{[]int{1, 2, 3}, 10},
		{[]int{1, 3, 5, 7, 9}, 2},
		{[]int{2, 4, 6, 8}, 1},
	}
	for _, tt := range tests {
		h := make([]int, len(tt.h))
		copy(h, tt.h)
		got := HeapPush(h, tt.val)
		if len(got) != len(tt.h)+1 {
			t.Errorf("HeapPush(%v, %d): len=%d, want %d", tt.h, tt.val, len(got), len(tt.h)+1)
			continue
		}
		if !isMinHeap(got) {
			t.Errorf("HeapPush(%v, %d) = %v: not a valid min-heap", tt.h, tt.val, got)
		}
		// verify val is present
		found := false
		for _, v := range got { if v == tt.val { found = true; break } }
		if !found {
			t.Errorf("HeapPush(%v, %d): val %d missing from result %v", tt.h, tt.val, tt.val, got)
		}
	}
}
`,
    solution: `package main

// HeapPush appends val and sifts it up to restore the min-heap property.
// Time: O(log n)
func HeapPush(h []int, val int) []int {
	h = append(h, val)
	i := len(h) - 1
	for i > 0 {
		parent := (i - 1) / 2
		if h[i] < h[parent] {
			h[i], h[parent] = h[parent], h[i]
			i = parent
		} else {
			break
		}
	}
	return h
}
`,
    hints: [
      'Append the new value to the end of the slice. Its position in the binary tree is the last leaf.',
      'Compare it with its parent at index (i-1)/2. If it is smaller, swap and move i up to the parent index. Repeat.',
      'Stop when i == 0 (reached the root) or h[i] >= h[parent] (heap property satisfied).',
    ],
  },
  // ── 8 ───────────────────────────────────────────────────────────────────
  {
    id: 'ih_04_min_heap_pop',
    title: 'Min-Heap: Pop and Sift Down',
    category: 'Heap',
    difficulty: 'easy',
    tags: ['Heap'],
    description: `Implement \`HeapPop\`, which removes and returns the minimum from a min-heap (the element at index 0).

**Algorithm:**
1. Save \`h[0]\` (the minimum).
2. Move the last element to index 0 and shrink the slice.
3. **Sift down**: repeatedly swap the element at index \`i\` with its **smaller child** until neither child is smaller.

Children of index \`i\`: left = \`2*i+1\`, right = \`2*i+2\`.

**Example:**
\`\`\`
Pop from [1, 3, 7, 9, 4]:
  min = 1; move last: [4, 3, 7, 9]
  i=0, children 3 and 7; smallest child = 3 at i=1; swap → [3, 4, 7, 9]
  i=1, children 9 (no right); 9 > 4, stop
  Returns (1, [3, 4, 7, 9])
\`\`\`

**Constraints:**
- The input slice is a valid min-heap with at least one element`,
    code: `package main

// HeapPop removes and returns the minimum from h, returning the new heap.
func HeapPop(h []int) (int, []int) {
	// TODO: save h[0], move last to front, sift down
	return 0, nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func isMinHeapPop(h []int) bool {
	for i := range h {
		if left := 2*i + 1; left < len(h) && h[left] < h[i] {
			return false
		}
		if right := 2*i + 2; right < len(h) && h[right] < h[i] {
			return false
		}
	}
	return true
}

func buildHeap(vals []int) []int {
	h := []int{}
	for _, v := range vals {
		// manual sift-up
		h = append(h, v)
		i := len(h) - 1
		for i > 0 {
			p := (i - 1) / 2
			if h[i] < h[p] {
				h[i], h[p] = h[p], h[i]
				i = p
			} else {
				break
			}
		}
	}
	return h
}

func TestHeapPop(t *testing.T) {
	inputs := [][]int{
		{5},
		{1, 3},
		{1, 3, 7, 9, 4},
		{2, 4, 6, 8, 10},
		{10, 9, 8, 7, 6, 5, 4, 3, 2, 1},
	}
	for _, vals := range inputs {
		h := buildHeap(slices.Clone(vals))
		sorted := slices.Clone(vals)
		slices.Sort(sorted)
		got := []int{}
		for len(h) > 0 {
			var v int
			v, h = HeapPop(h)
			got = append(got, v)
			if !isMinHeapPop(h) {
				t.Errorf("heap property violated after pop from %v: remaining = %v", vals, h)
			}
		}
		if !slices.Equal(got, sorted) {
			t.Errorf("repeated HeapPop on %v = %v, want %v", vals, got, sorted)
		}
	}
}
`,
    solution: `package main

// HeapPop removes and returns the minimum from h, restoring the heap property by sifting down.
// Time: O(log n)
func HeapPop(h []int) (int, []int) {
	minVal := h[0]
	last := len(h) - 1
	h[0] = h[last]
	h = h[:last]
	// sift down
	i := 0
	for {
		left, right, smallest := 2*i+1, 2*i+2, i
		if left < len(h) && h[left] < h[smallest] {
			smallest = left
		}
		if right < len(h) && h[right] < h[smallest] {
			smallest = right
		}
		if smallest == i {
			break
		}
		h[i], h[smallest] = h[smallest], h[i]
		i = smallest
	}
	return minVal, h
}
`,
    hints: [
      'Put the last element at index 0 and shrink the slice. The minimum has been removed; now the root may violate the heap property.',
      'Sift down: compare h[i] with its left child (2*i+1) and right child (2*i+2). Find the smallest of the three. If it is not i, swap and recurse from the child\'s position.',
      'Stop when both children are larger than h[i], or when i has no children (left >= len(h)).',
    ],
  },
  // ── 9 ───────────────────────────────────────────────────────────────────
  {
    id: 'lc_1046_last_stone_weight',
    title: 'Last Stone Weight',
    category: 'Heap',
    difficulty: 'easy',
    tags: ['Heap'],
    description: `You have a collection of stones, each with a positive weight. Each turn, pick the two heaviest stones \`y >= x\` and smash them together:
- If \`x == y\`: both are destroyed.
- If \`x != y\`: the stone of weight \`x\` is destroyed and the stone of weight \`y - x\` survives.

Repeat until at most one stone remains. Return its weight, or 0 if none remain.

**Example 1:**
\`\`\`
Input: stones = [2,7,4,1,8,1]
Steps: smash 8,7 → 1; smash 4,2 → 2; smash 2,1 → 1; smash 1,1 → gone
Output: 1
\`\`\`

**Example 2:**
\`\`\`
Input: stones = [1]
Output: 1
\`\`\`

**Constraints:**
- 1 <= len(stones) <= 30
- 1 <= stones[i] <= 1000`,
    code: `package main

// LastStoneWeight returns the weight of the last remaining stone, or 0.
func LastStoneWeight(stones []int) int {
	// TODO: use a max-heap (or negate values in a min-heap) to always pick the two heaviest
	return 0
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestLastStoneWeight(t *testing.T) {
	tests := []struct {
		stones []int
		want   int
	}{
		{[]int{2, 7, 4, 1, 8, 1}, 1},
		{[]int{1}, 1},
		{[]int{3, 3}, 0},
		{[]int{1, 3}, 2},
		{[]int{2, 2, 1}, 1},
		{[]int{10, 4, 2, 10}, 2},
		{[]int{1, 1, 1, 1}, 0},
	}
	for _, tt := range tests {
		got := LastStoneWeight(slices.Clone(tt.stones))
		if got != tt.want {
			t.Errorf("LastStoneWeight(%v) = %d, want %d", tt.stones, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "container/heap"

// maxHeap implements a max-heap of ints for container/heap.
type maxHeap []int

func (h maxHeap) Len() int           { return len(h) }
func (h maxHeap) Less(i, j int) bool { return h[i] > h[j] } // reversed for max-heap
func (h maxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *maxHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *maxHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

// LastStoneWeight repeatedly smashes the two heaviest stones using a max-heap.
func LastStoneWeight(stones []int) int {
	h := maxHeap(append([]int{}, stones...))
	heap.Init(&h)
	for h.Len() > 1 {
		y := heap.Pop(&h).(int)
		x := heap.Pop(&h).(int)
		if x != y {
			heap.Push(&h, y-x)
		}
	}
	if h.Len() == 0 {
		return 0
	}
	return h[0]
}
`,
    hints: [
      'You always need the two largest values. A max-heap gives you the max in O(log n) — that is the key upgrade from the hand-rolled heap you built in the previous two problems.',
      'Go\'s container/heap gives a min-heap by default. To get a max-heap, reverse the Less method: return h[i] > h[j].',
      'Pop twice to get y (largest) and x (second largest). If y != x, push y-x back. Repeat until one or zero stones remain.',
    ],
  },
  // ── 10 ──────────────────────────────────────────────────────────────────
  {
    id: 'lc_215_kth_largest_element',
    title: 'Kth Largest Element in an Array',
    category: 'Heap',
    difficulty: 'medium',
    tags: ['Heap', 'Sorting'],
    description: `Given an integer array and an integer \`k\`, return the \`k\`-th largest element. This is the \`k\`-th largest in sorted order, not necessarily a distinct value.

**Example 1:**
\`\`\`
Input: nums = [3,2,1,5,6,4], k = 2
Output: 5
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,3,1,2,4,5,5,6], k = 4
Output: 4
\`\`\`

**Constraints:**
- 1 <= k <= len(nums) <= 10^5`,
    code: `package main

// FindKthLargest returns the k-th largest element in nums.
func FindKthLargest(nums []int, k int) int {
	// TODO: maintain a min-heap of size k; its root is always the k-th largest seen so far
	return 0
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestFindKthLargest(t *testing.T) {
	tests := []struct {
		nums []int
		k    int
		want int
	}{
		{[]int{3, 2, 1, 5, 6, 4}, 2, 5},
		{[]int{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4, 4},
		{[]int{1}, 1, 1},
		{[]int{2, 1}, 1, 2},
		{[]int{2, 1}, 2, 1},
		{[]int{-1, -2, -3, -4, -5}, 2, -2},
		{[]int{7, 7, 7, 7}, 3, 7},
	}
	for _, tt := range tests {
		got := FindKthLargest(slices.Clone(tt.nums), tt.k)
		if got != tt.want {
			t.Errorf("FindKthLargest(%v, %d) = %d, want %d", tt.nums, tt.k, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "container/heap"

type minHeap215 []int

func (h minHeap215) Len() int           { return len(h) }
func (h minHeap215) Less(i, j int) bool { return h[i] < h[j] }
func (h minHeap215) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap215) Push(x any)        { *h = append(*h, x.(int)) }
func (h *minHeap215) Pop() any {
	old := *h; n := len(old); x := old[n-1]; *h = old[:n-1]; return x
}

// FindKthLargest returns the k-th largest element using a min-heap of size k.
// Time: O(n log k), Space: O(k)
func FindKthLargest(nums []int, k int) int {
	h := &minHeap215{}
	for _, v := range nums {
		heap.Push(h, v)
		if h.Len() > k {
			heap.Pop(h) // evict the smallest — the k largest are kept
		}
	}
	return (*h)[0]
}
`,
    hints: [
      'Sort descending and pick index k-1 works in O(n log n), but a heap is O(n log k) — faster when k << n.',
      'Keep a min-heap of size k. When you push a new element and the size exceeds k, pop the minimum. After processing all elements, the heap contains the k largest; its root is the k-th largest.',
      'The heap root (index 0 of the underlying slice) is always the minimum of the k elements kept — which is the k-th largest overall.',
    ],
  },
  // ── 11 ──────────────────────────────────────────────────────────────────
  {
    id: 'lc_973_k_closest_points',
    title: 'K Closest Points to Origin',
    category: 'Heap',
    difficulty: 'medium',
    tags: ['Heap', 'Sorting'],
    description: `Given a list of points and an integer \`k\`, return the \`k\` points closest to the origin \`(0, 0)\`. Distance is Euclidean; you may compare squared distances to avoid square roots. The answer can be in any order.

**Example 1:**
\`\`\`
Input: points = [[1,3],[-2,2]], k = 1
Output: [[-2,2]]
// distances squared: 10 and 8; [-2,2] is closer
\`\`\`

**Example 2:**
\`\`\`
Input: points = [[3,3],[5,-1],[-2,4]], k = 2
Output: [[3,3],[-2,4]]  // any order
// distances squared: 18, 26, 20
\`\`\`

**Constraints:**
- 1 <= k <= len(points) <= 10^4`,
    code: `package main

// KClosest returns the k points closest to the origin (0, 0).
func KClosest(points [][]int, k int) [][]int {
	// TODO: a max-heap by distance keeps the k closest seen; evict the farthest when size > k
	return nil
}
`,
    testCode: `package main

import (
	"sort"
	"testing"
)

func d2(p []int) int { return p[0]*p[0] + p[1]*p[1] }

func normalizePoints(pts [][]int) [][]int {
	sort.Slice(pts, func(i, j int) bool {
		di, dj := d2(pts[i]), d2(pts[j])
		if di != dj {
			return di < dj
		}
		if pts[i][0] != pts[j][0] {
			return pts[i][0] < pts[j][0]
		}
		return pts[i][1] < pts[j][1]
	})
	return pts
}

func TestKClosest(t *testing.T) {
	tests := []struct {
		points [][]int
		k      int
		want   [][]int
	}{
		{[][]int{{1, 3}, {-2, 2}}, 1, [][]int{{-2, 2}}},
		{[][]int{{3, 3}, {5, -1}, {-2, 4}}, 2, [][]int{{3, 3}, {-2, 4}}},
		{[][]int{{0, 1}, {1, 0}}, 2, [][]int{{0, 1}, {1, 0}}},
		{[][]int{{1, 1}}, 1, [][]int{{1, 1}}},
		{[][]int{{1, 2}, {2, 1}, {3, 0}, {0, 3}}, 2, [][]int{{1, 2}, {2, 1}}},
	}
	for _, tt := range tests {
		cp := make([][]int, len(tt.points))
		for i, p := range tt.points {
			cp[i] = []int{p[0], p[1]}
		}
		got := normalizePoints(KClosest(cp, tt.k))
		want := normalizePoints(tt.want)
		if len(got) != len(want) {
			t.Errorf("KClosest(%v, %d): len=%d, want %d", tt.points, tt.k, len(got), len(want))
			continue
		}
		for i := range got {
			if d2(got[i]) != d2(want[i]) {
				t.Errorf("KClosest(%v, %d): point %d dist^2=%d, want %d", tt.points, tt.k, i, d2(got[i]), d2(want[i]))
			}
		}
	}
}
`,
    solution: `package main

import "container/heap"

func sqDist(p []int) int { return p[0]*p[0] + p[1]*p[1] }

// maxDistHeap is a max-heap by squared distance (keeps k closest).
type maxDistHeap [][]int

func (h maxDistHeap) Len() int           { return len(h) }
func (h maxDistHeap) Less(i, j int) bool { return sqDist(h[i]) > sqDist(h[j]) }
func (h maxDistHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *maxDistHeap) Push(x any)        { *h = append(*h, x.([]int)) }
func (h *maxDistHeap) Pop() any {
	old := *h; n := len(old); x := old[n-1]; *h = old[:n-1]; return x
}

// KClosest returns the k points nearest to the origin.
// Time: O(n log k)
func KClosest(points [][]int, k int) [][]int {
	h := &maxDistHeap{}
	for _, p := range points {
		heap.Push(h, []int{p[0], p[1]})
		if h.Len() > k {
			heap.Pop(h) // evict the farthest point
		}
	}
	return [][]int(*h)
}
`,
    hints: [
      'Mirror the kth-largest pattern: replace a min-heap of values with a max-heap by distance, and keep size k.',
      'Compare squared distances (x² + y²) instead of Euclidean — avoids floating-point and is monotone so comparisons stay correct.',
      'After processing all points, the heap holds exactly the k closest. Convert it to a slice — the order does not matter.',
    ],
  },
  // ── 12 ──────────────────────────────────────────────────────────────────
  {
    id: 'ih_05_merge_k_sorted_arrays',
    title: 'Merge K Sorted Arrays',
    category: 'Heap',
    difficulty: 'medium',
    tags: ['Heap'],
    description: `Given \`k\` sorted integer arrays, merge them into one sorted array.

**Example 1:**
\`\`\`
Input: arrays = [[1,4,7],[2,5,8],[3,6,9]]
Output: [1,2,3,4,5,6,7,8,9]
\`\`\`

**Example 2:**
\`\`\`
Input: arrays = [[1,2,3],[],[4,5]]
Output: [1,2,3,4,5]
\`\`\`

**Constraints:**
- 0 <= k <= 10^4; each array is sorted in non-decreasing order
- Total number of elements across all arrays <= 10^5`,
    code: `package main

// MergeKSortedArrays merges k sorted integer arrays into one sorted array.
func MergeKSortedArrays(arrays [][]int) []int {
	// TODO: use a min-heap over (value, array index, element index) to pick the global min each step
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestMergeKSortedArrays(t *testing.T) {
	tests := []struct {
		arrays [][]int
		want   []int
	}{
		{[][]int{{1, 4, 7}, {2, 5, 8}, {3, 6, 9}}, []int{1, 2, 3, 4, 5, 6, 7, 8, 9}},
		{[][]int{{1, 2, 3}, {}, {4, 5}}, []int{1, 2, 3, 4, 5}},
		{[][]int{{1}}, []int{1}},
		{[][]int{}, []int{}},
		{[][]int{{}, {}}, []int{}},
		{[][]int{{1, 3, 5}, {2, 4, 6}}, []int{1, 2, 3, 4, 5, 6}},
		{[][]int{{-3, -1}, {-2, 0}, {1, 2}}, []int{-3, -2, -1, 0, 1, 2}},
	}
	for _, tt := range tests {
		got := MergeKSortedArrays(tt.arrays)
		if got == nil {
			got = []int{}
		}
		if !slices.Equal(got, tt.want) {
			t.Errorf("MergeKSortedArrays(%v) = %v, want %v", tt.arrays, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "container/heap"

type kItem struct{ val, arr, idx int }

type kItemHeap []kItem

func (h kItemHeap) Len() int           { return len(h) }
func (h kItemHeap) Less(i, j int) bool { return h[i].val < h[j].val }
func (h kItemHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *kItemHeap) Push(x any)        { *h = append(*h, x.(kItem)) }
func (h *kItemHeap) Pop() any {
	old := *h; n := len(old); x := old[n-1]; *h = old[:n-1]; return x
}

// MergeKSortedArrays merges k sorted arrays into one sorted array.
// Time: O(N log k) where N is the total number of elements.
func MergeKSortedArrays(arrays [][]int) []int {
	h := &kItemHeap{}
	for i, arr := range arrays {
		if len(arr) > 0 {
			heap.Push(h, kItem{arr[0], i, 0})
		}
	}
	var result []int
	for h.Len() > 0 {
		it := heap.Pop(h).(kItem)
		result = append(result, it.val)
		if it.idx+1 < len(arrays[it.arr]) {
			heap.Push(h, kItem{arrays[it.arr][it.idx+1], it.arr, it.idx + 1})
		}
	}
	return result
}
`,
    hints: [
      'Seed the min-heap with the first element of each non-empty array: store (value, which array, which index).',
      'Each iteration: pop the smallest item, append its value to the result, and push the next element from the same array (if one exists).',
      'The heap never holds more than k items — one per array — so each push/pop is O(log k), and you do N total → O(N log k).',
    ],
  },
  // ── 13 ──────────────────────────────────────────────────────────────────
  {
    id: 'lc_253_meeting_rooms_ii',
    title: 'Meeting Rooms II',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    tags: ['Intervals', 'Heap', 'Sorting'],
    description: `Given a list of meeting intervals \`[start, end)\`, find the minimum number of conference rooms required to hold all meetings simultaneously.

**Example 1:**
\`\`\`
Input: [[0,30],[5,10],[15,20]]
Output: 2
// [0,30) needs its own room; [5,10) and [15,20) share a second room
\`\`\`

**Example 2:**
\`\`\`
Input: [[7,10],[2,4]]
Output: 1   // sequential after sorting
\`\`\`

**Constraints:**
- 0 <= len(intervals) <= 10^4`,
    code: `package main

// MinMeetingRooms returns the minimum number of rooms needed to schedule all meetings.
func MinMeetingRooms(intervals [][]int) int {
	// TODO: sort by start (import "sort"), then use a min-heap of end times to check whether a room is free
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMinMeetingRooms(t *testing.T) {
	tests := []struct {
		name      string
		intervals [][]int
		want      int
	}{
		{"overlap all three", [][]int{{0, 30}, {5, 10}, {15, 20}}, 2},
		{"sequential", [][]int{{7, 10}, {2, 4}}, 1},
		{"back-to-back", [][]int{{0, 10}, {10, 20}}, 1},
		{"empty", [][]int{}, 0},
		{"single", [][]int{{1, 5}}, 1},
		{"all overlap", [][]int{{1, 10}, {2, 9}, {3, 8}}, 3},
		{"no overlap", [][]int{{1, 2}, {3, 4}, {5, 6}}, 1},
	}
	for _, tt := range tests {
		cp := make([][]int, len(tt.intervals))
		for i, iv := range tt.intervals {
			cp[i] = []int{iv[0], iv[1]}
		}
		got := MinMeetingRooms(cp)
		if got != tt.want {
			t.Errorf("%s: MinMeetingRooms(%v) = %d, want %d", tt.name, tt.intervals, got, tt.want)
		}
	}
}
`,
    solution: `package main

import (
	"container/heap"
	"sort"
)

type endHeap []int

func (h endHeap) Len() int           { return len(h) }
func (h endHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h endHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *endHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *endHeap) Pop() any {
	old := *h; n := len(old); x := old[n-1]; *h = old[:n-1]; return x
}

// MinMeetingRooms returns the minimum rooms needed to hold all meetings.
// Time: O(n log n)
func MinMeetingRooms(intervals [][]int) int {
	if len(intervals) == 0 {
		return 0
	}
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})
	h := &endHeap{}
	for _, iv := range intervals {
		if h.Len() > 0 && (*h)[0] <= iv[0] {
			// earliest-ending room is free; reuse it
			heap.Pop(h)
		}
		heap.Push(h, iv[1])
	}
	return h.Len()
}
`,
    hints: [
      'Sort meetings by start time. For each meeting, check whether any existing room is free — a room is free if its last meeting ends at or before the current start.',
      'A min-heap of end times tracks the earliest-ending room efficiently. If heap.top <= current.start, pop that room (reuse it) before pushing the current end.',
      'The size of the heap at the end equals the number of rooms still occupied — which is the minimum rooms needed.',
    ],
  },
  // ── 14 ──────────────────────────────────────────────────────────────────
  {
    id: 'ih_06_keep_two_halves',
    title: 'Running Median with Two Heaps',
    category: 'Heap',
    difficulty: 'medium',
    tags: ['Heap'],
    description: `Given a sequence of integers, insert them one by one and after each insertion return the current median.

The median is the middle value of the sorted sequence; when the count is even, it is the average of the two middle values.

**Example:**
\`\`\`
Input: nums = [5, 15, 1, 3]
After 5:       median = 5.0
After 5,15:    median = 10.0  // (5+15)/2
After 5,15,1:  median = 5.0
After 5,15,1,3: median = 4.0  // (3+5)/2
Output: [5.0, 10.0, 5.0, 4.0]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^5`,
    code: `package main

// RunningMedians inserts each number and returns the median after each insertion.
func RunningMedians(nums []int) []float64 {
	// TODO: use a max-heap (lo) for the lower half and a min-heap (hi) for the upper half,
	// keeping |len(lo) - len(hi)| <= 1
	return nil
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestRunningMedians(t *testing.T) {
	tests := []struct {
		nums []int
		want []float64
	}{
		{[]int{5, 15, 1, 3}, []float64{5, 10, 5, 4}},
		{[]int{1}, []float64{1}},
		{[]int{3, 1}, []float64{3, 2}},
		{[]int{2, 3, 4}, []float64{2, 2.5, 3}},
		{[]int{6, 5, 4, 3, 2, 1}, []float64{6, 5.5, 5, 4.5, 4, 3.5}},
		{[]int{1, 2}, []float64{1, 1.5}},
	}
	const eps = 1e-9
	for _, tt := range tests {
		got := RunningMedians(tt.nums)
		if len(got) != len(tt.want) {
			t.Errorf("RunningMedians(%v): len=%d, want %d", tt.nums, len(got), len(tt.want))
			continue
		}
		for i := range got {
			if math.Abs(got[i]-tt.want[i]) > eps {
				t.Errorf("RunningMedians(%v)[%d] = %v, want %v", tt.nums, i, got[i], tt.want[i])
			}
		}
	}
}
`,
    solution: `package main

import "container/heap"

// loHeap is a max-heap for the lower half.
type loHeap []int

func (h loHeap) Len() int           { return len(h) }
func (h loHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h loHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *loHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *loHeap) Pop() any          { old := *h; n := len(old); x := old[n-1]; *h = old[:n-1]; return x }

// hiHeap is a min-heap for the upper half.
type hiHeap []int

func (h hiHeap) Len() int           { return len(h) }
func (h hiHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h hiHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hiHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *hiHeap) Pop() any          { old := *h; n := len(old); x := old[n-1]; *h = old[:n-1]; return x }

// RunningMedians returns the median after each insertion.
func RunningMedians(nums []int) []float64 {
	lo, hi := &loHeap{}, &hiHeap{} // lo = lower half (max-heap), hi = upper half (min-heap)
	result := make([]float64, 0, len(nums))
	for _, v := range nums {
		// route: if v fits in lower half, push there; otherwise upper half
		if lo.Len() == 0 || v <= (*lo)[0] {
			heap.Push(lo, v)
		} else {
			heap.Push(hi, v)
		}
		// rebalance: lo may have at most one more element than hi
		if lo.Len() > hi.Len()+1 {
			heap.Push(hi, heap.Pop(lo))
		} else if hi.Len() > lo.Len() {
			heap.Push(lo, heap.Pop(hi))
		}
		// compute median
		if lo.Len() == hi.Len() {
			result = append(result, float64((*lo)[0]+(*hi)[0])/2.0)
		} else {
			result = append(result, float64((*lo)[0]))
		}
	}
	return result
}
`,
    hints: [
      'Split the stream into two halves at the median. The lower half is a max-heap (lo) so you can read its max in O(1); the upper half is a min-heap (hi) so you can read its min in O(1).',
      'Invariant: len(lo) >= len(hi) and lo.top <= hi.top. After each insert, rebalance by moving the top of the larger heap to the smaller if they differ by more than one.',
      'Even count: median = (lo.top + hi.top) / 2.0. Odd count: median = lo.top (lo is always the larger one).',
    ],
  },
  // ── 15 ──────────────────────────────────────────────────────────────────
  {
    id: 'lc_295_find_median_data_stream',
    title: 'Find Median from Data Stream',
    category: 'Heap',
    difficulty: 'hard',
    tags: ['Heap', 'Design'],
    description: `Design a data structure that supports two operations on a stream of integers:

- \`AddNum(num)\` — add an integer to the data structure.
- \`FindMedian()\` — return the median of all numbers added so far.

The median of an even-sized set is the average of the two middle values.

**Example:**
\`\`\`
mf := NewMedianFinder()
mf.AddNum(1)   // stream: [1]
mf.FindMedian() // 1.0
mf.AddNum(2)   // stream: [1, 2]
mf.FindMedian() // 1.5
mf.AddNum(3)   // stream: [1, 2, 3]
mf.FindMedian() // 2.0
\`\`\`

**Constraints:**
- -10^5 <= num <= 10^5
- At most 5 × 10^4 calls to AddNum and FindMedian
- FindMedian is called only after at least one AddNum`,
    code: `package main

// MedianFinder maintains a running median over a stream of numbers.
type MedianFinder struct {
	// TODO: add a max-heap for the lower half and a min-heap for the upper half
}

// NewMedianFinder creates an empty MedianFinder.
func NewMedianFinder() *MedianFinder {
	return &MedianFinder{}
}

// AddNum adds num to the data structure.
func (mf *MedianFinder) AddNum(num int) {
	// TODO
}

// FindMedian returns the current median.
func (mf *MedianFinder) FindMedian() float64 {
	// TODO
	return 0
}
`,
    testCode: `package main

import (
	"math"
	"testing"
)

func TestMedianFinder(t *testing.T) {
	mf := NewMedianFinder()
	steps := []struct {
		num  int
		want float64
	}{
		{1, 1.0},
		{2, 1.5},
		{3, 2.0},
		{0, 1.5},
		{-1, 1.0},
	}
	const eps = 1e-9
	for _, s := range steps {
		mf.AddNum(s.num)
		got := mf.FindMedian()
		if math.Abs(got-s.want) > eps {
			t.Errorf("after AddNum(%d): FindMedian() = %v, want %v", s.num, got, s.want)
		}
	}
}

func TestMedianFinderLarger(t *testing.T) {
	mf := NewMedianFinder()
	for _, v := range []int{6, 5, 4, 3, 2, 1} {
		mf.AddNum(v)
	}
	const eps = 1e-9
	got := mf.FindMedian()
	want := 3.5
	if math.Abs(got-want) > eps {
		t.Errorf("FindMedian() = %v, want %v", got, want)
	}
}
`,
    solution: `package main

import "container/heap"

type mfLo []int // max-heap (lower half)

func (h mfLo) Len() int           { return len(h) }
func (h mfLo) Less(i, j int) bool { return h[i] > h[j] }
func (h mfLo) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *mfLo) Push(x any)        { *h = append(*h, x.(int)) }
func (h *mfLo) Pop() any          { old := *h; n := len(old); x := old[n-1]; *h = old[:n-1]; return x }

type mfHi []int // min-heap (upper half)

func (h mfHi) Len() int           { return len(h) }
func (h mfHi) Less(i, j int) bool { return h[i] < h[j] }
func (h mfHi) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *mfHi) Push(x any)        { *h = append(*h, x.(int)) }
func (h *mfHi) Pop() any          { old := *h; n := len(old); x := old[n-1]; *h = old[:n-1]; return x }

// MedianFinder maintains a running median using two balanced heaps.
type MedianFinder struct {
	lo *mfLo // lower half, max-heap
	hi *mfHi // upper half, min-heap
}

func NewMedianFinder() *MedianFinder {
	return &MedianFinder{lo: &mfLo{}, hi: &mfHi{}}
}

// AddNum adds num in O(log n).
func (mf *MedianFinder) AddNum(num int) {
	if mf.lo.Len() == 0 || num <= (*mf.lo)[0] {
		heap.Push(mf.lo, num)
	} else {
		heap.Push(mf.hi, num)
	}
	// rebalance so lo has at most one more element than hi
	if mf.lo.Len() > mf.hi.Len()+1 {
		heap.Push(mf.hi, heap.Pop(mf.lo))
	} else if mf.hi.Len() > mf.lo.Len() {
		heap.Push(mf.lo, heap.Pop(mf.hi))
	}
}

// FindMedian returns the current median in O(1).
func (mf *MedianFinder) FindMedian() float64 {
	if mf.lo.Len() == mf.hi.Len() {
		return float64((*mf.lo)[0]+(*mf.hi)[0]) / 2.0
	}
	return float64((*mf.lo)[0])
}
`,
    hints: [
      'Same two balanced halves as Running Median with Two Heaps — wrap the logic in a struct so AddNum and FindMedian can share state.',
      'lo is a max-heap holding the smaller half; hi is a min-heap holding the larger half. Invariant: lo.top <= hi.top and |len(lo) - len(hi)| <= 1.',
      'FindMedian is O(1): read the tops. AddNum is O(log n): push then rebalance with at most one extra pop+push.',
    ],
  },
  // ── 16 ──────────────────────────────────────────────────────────────────
  {
    id: 'ih_07_union_find_basic',
    title: 'Union-Find: Find and Union',
    category: 'Graphs',
    difficulty: 'easy',
    tags: ['Union Find'],
    description: `Implement a **Union-Find** (Disjoint Set Union) data structure for \`n\` nodes numbered \`0\` to \`n-1\`.

Each node starts in its own set. Support two operations:
- \`Find(x)\` — return the representative (root) of x's set.
- \`Union(x, y)\` — merge the sets containing x and y.
- \`Connected(x, y)\` — return true if x and y are in the same set.

**Example:**
\`\`\`
uf := NewUnionFind(5)  // sets: {0},{1},{2},{3},{4}
uf.Union(0, 1)          // sets: {0,1},{2},{3},{4}
uf.Union(1, 2)          // sets: {0,1,2},{3},{4}
uf.Connected(0, 2)      // true
uf.Connected(0, 3)      // false
\`\`\`

**Constraints:**
- 1 <= n <= 10^4`,
    code: `package main

// UnionFind is a basic disjoint-set structure using a parent array.
type UnionFind struct {
	parent []int
}

// NewUnionFind creates a Union-Find with n nodes, each in its own set.
func NewUnionFind(n int) *UnionFind {
	// TODO: set parent[i] = i for all i
	return &UnionFind{}
}

// Find returns the root representative of x's set.
func (uf *UnionFind) Find(x int) int {
	// TODO: follow parent pointers until parent[x] == x
	return 0
}

// Union merges the sets containing x and y.
func (uf *UnionFind) Union(x, y int) {
	// TODO: set the root of one set as the parent of the other's root
}

// Connected reports whether x and y are in the same set.
func (uf *UnionFind) Connected(x, y int) bool {
	// TODO: same root means same set
	return false
}
`,
    testCode: `package main

import "testing"

func TestUnionFindBasic(t *testing.T) {
	uf := NewUnionFind(5)
	// initially all disconnected
	for i := 0; i < 5; i++ {
		for j := i + 1; j < 5; j++ {
			if uf.Connected(i, j) {
				t.Errorf("initially: Connected(%d,%d) = true, want false", i, j)
			}
		}
	}
	uf.Union(0, 1)
	uf.Union(1, 2)
	if !uf.Connected(0, 2) {
		t.Error("after Union(0,1) Union(1,2): Connected(0,2) = false, want true")
	}
	if uf.Connected(0, 3) {
		t.Error("after Union(0,1) Union(1,2): Connected(0,3) = true, want false")
	}
	uf.Union(3, 4)
	if !uf.Connected(3, 4) {
		t.Error("after Union(3,4): Connected(3,4) = false, want true")
	}
	if uf.Connected(2, 3) {
		t.Error("Connected(2,3) = true, want false (different components)")
	}
	uf.Union(2, 3)
	if !uf.Connected(0, 4) {
		t.Error("after merging all: Connected(0,4) = false, want true")
	}
	// self-connection
	if !uf.Connected(2, 2) {
		t.Error("Connected(2,2) should be true")
	}
}
`,
    solution: `package main

// UnionFind is a basic disjoint-set structure using a parent array.
type UnionFind struct {
	parent []int
}

// NewUnionFind creates a Union-Find with n nodes.
func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	for i := range parent {
		parent[i] = i // each node is its own root
	}
	return &UnionFind{parent: parent}
}

// Find follows parent pointers until it reaches the root.
func (uf *UnionFind) Find(x int) int {
	for uf.parent[x] != x {
		x = uf.parent[x]
	}
	return x
}

// Union merges the sets of x and y by linking their roots.
func (uf *UnionFind) Union(x, y int) {
	rx, ry := uf.Find(x), uf.Find(y)
	if rx != ry {
		uf.parent[rx] = ry
	}
}

// Connected returns true when x and y share the same root.
func (uf *UnionFind) Connected(x, y int) bool {
	return uf.Find(x) == uf.Find(y)
}
`,
    hints: [
      'Start each node as its own parent: parent[i] = i. A node is a root when parent[i] == i.',
      'Find(x): walk up the parent chain until parent[x] == x. This can be a simple for loop.',
      'Union(x, y): find both roots, then set parent[rootX] = rootY (or vice versa). If they are the same root, they are already in the same set — do nothing.',
    ],
  },
  // ── 17 ──────────────────────────────────────────────────────────────────
  {
    id: 'ih_08_union_find_optimized',
    title: 'Union-Find: Path Compression and Union by Size',
    category: 'Graphs',
    difficulty: 'medium',
    tags: ['Union Find'],
    description: `Extend Union-Find with two optimizations that make both operations near-O(1) amortized:

1. **Path compression**: during \`Find(x)\`, make every node on the path point directly to the root (flattens future lookups).
2. **Union by size**: always attach the smaller tree's root under the larger tree's root (prevents tall chains).

Also add a component count that starts at \`n\` and decreases by one on every successful union.

**Example:**
\`\`\`
uf := NewUnionFind(4)  // count = 4
uf.Union(0, 1)          // count = 3
uf.Union(2, 3)          // count = 2
uf.Union(1, 2)          // count = 1
uf.Count()              // 1
uf.Connected(0, 3)      // true
\`\`\`

**Constraints:**
- 1 <= n <= 10^5`,
    code: `package main

// UnionFind is an optimized disjoint-set with path compression and union by size.
type UnionFind struct {
	parent []int
	size   []int
	count  int
}

// NewUnionFind creates a Union-Find with n nodes.
func NewUnionFind(n int) *UnionFind {
	// TODO: parent[i]=i, size[i]=1, count=n
	return &UnionFind{}
}

// Find returns the root of x's component, compressing the path.
func (uf *UnionFind) Find(x int) int {
	// TODO: recursively or iteratively make all nodes point to root
	return 0
}

// Union merges x's and y's components. Returns true if they were different.
func (uf *UnionFind) Union(x, y int) bool {
	// TODO: attach smaller tree under larger; decrement count if merged
	return false
}

// Connected returns true if x and y are in the same component.
func (uf *UnionFind) Connected(x, y int) bool {
	return uf.Find(x) == uf.Find(y)
}

// Count returns the number of distinct components.
func (uf *UnionFind) Count() int {
	return uf.count
}
`,
    testCode: `package main

import "testing"

func TestUnionFindOptimized(t *testing.T) {
	uf := NewUnionFind(6)
	if uf.Count() != 6 {
		t.Errorf("initial Count() = %d, want 6", uf.Count())
	}
	if uf.Union(0, 1) != true {
		t.Error("Union(0,1) should return true (new merge)")
	}
	if uf.Count() != 5 {
		t.Errorf("Count() = %d, want 5", uf.Count())
	}
	if uf.Union(0, 1) != false {
		t.Error("Union(0,1) again should return false (already same)")
	}
	if uf.Count() != 5 {
		t.Errorf("Count() = %d, want 5 (unchanged)", uf.Count())
	}
	uf.Union(2, 3)
	uf.Union(4, 5)
	uf.Union(1, 2) // merge {0,1} and {2,3}
	uf.Union(3, 4) // merge {0,1,2,3} and {4,5}
	if uf.Count() != 1 {
		t.Errorf("Count() = %d, want 1", uf.Count())
	}
	if !uf.Connected(0, 5) {
		t.Error("Connected(0,5) = false, want true")
	}
	// verify path compression: Find should still be correct after compression
	root0 := uf.Find(0)
	if !uf.Connected(root0, 5) {
		t.Error("root of 0 is not connected to 5")
	}
}
`,
    solution: `package main

// UnionFind with path compression and union by size.
type UnionFind struct {
	parent []int
	size   []int
	count  int
}

func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	size := make([]int, n)
	for i := range parent {
		parent[i] = i
		size[i] = 1
	}
	return &UnionFind{parent: parent, size: size, count: n}
}

// Find with path compression (iterative two-pass).
func (uf *UnionFind) Find(x int) int {
	root := x
	for uf.parent[root] != root {
		root = uf.parent[root]
	}
	// compress: point every node on the path directly to root
	for uf.parent[x] != root {
		next := uf.parent[x]
		uf.parent[x] = root
		x = next
	}
	return root
}

// Union by size: smaller tree goes under larger tree.
func (uf *UnionFind) Union(x, y int) bool {
	rx, ry := uf.Find(x), uf.Find(y)
	if rx == ry {
		return false
	}
	if uf.size[rx] < uf.size[ry] {
		rx, ry = ry, rx
	}
	uf.parent[ry] = rx
	uf.size[rx] += uf.size[ry]
	uf.count--
	return true
}

func (uf *UnionFind) Connected(x, y int) bool { return uf.Find(x) == uf.Find(y) }
func (uf *UnionFind) Count() int               { return uf.count }
`,
    hints: [
      'Path compression: after finding the root by walking parent pointers, do a second pass and set parent[x] = root for every node you visited. Future Finds on those nodes take O(1).',
      'Union by size: always attach the smaller component\'s root under the larger one (compare size[rx] vs size[ry]). This keeps tree height O(log n) in the worst case.',
      'Together, these two optimizations give amortized O(α(n)) per operation (inverse Ackermann — effectively O(1) for all practical n).',
    ],
  },
  // ── 18 ──────────────────────────────────────────────────────────────────
  {
    id: 'lc_547_number_of_provinces',
    title: 'Number of Provinces',
    category: 'Graphs',
    difficulty: 'medium',
    tags: ['Union Find', 'Graphs'],
    description: `There are \`n\` cities. You are given an \`n × n\` matrix \`isConnected\` where \`isConnected[i][j] == 1\` means city \`i\` and city \`j\` are directly connected. A **province** is a group of cities that are directly or indirectly connected.

Return the number of provinces.

**Example 1:**
\`\`\`
Input: isConnected = [[1,1,0],[1,1,0],[0,0,1]]
Output: 2
// cities 0 and 1 form one province; city 2 is alone
\`\`\`

**Example 2:**
\`\`\`
Input: isConnected = [[1,0,0],[0,1,0],[0,0,1]]
Output: 3
\`\`\`

**Constraints:**
- 1 <= n <= 200
- isConnected[i][i] == 1; isConnected[i][j] == isConnected[j][i]`,
    code: `package main

// FindCircleNum returns the number of provinces (connected components) in the city graph.
func FindCircleNum(isConnected [][]int) int {
	// TODO: union-find — union i and j for every isConnected[i][j]==1; return count
	return 0
}
`,
    testCode: `package main

import "testing"

func TestFindCircleNum(t *testing.T) {
	tests := []struct {
		isConnected [][]int
		want        int
	}{
		{[][]int{{1, 1, 0}, {1, 1, 0}, {0, 0, 1}}, 2},
		{[][]int{{1, 0, 0}, {0, 1, 0}, {0, 0, 1}}, 3},
		{[][]int{{1, 1, 1}, {1, 1, 1}, {1, 1, 1}}, 1},
		{[][]int{{1}}, 1},
		{[][]int{{1, 0}, {0, 1}}, 2},
		{[][]int{{1, 1}, {1, 1}}, 1},
	}
	for _, tt := range tests {
		got := FindCircleNum(tt.isConnected)
		if got != tt.want {
			t.Errorf("FindCircleNum(%v) = %d, want %d", tt.isConnected, got, tt.want)
		}
	}
}
`,
    solution: `package main

// FindCircleNum counts provinces (connected components) with Union-Find.
// Time: O(n² × α(n)), Space: O(n)
func FindCircleNum(isConnected [][]int) int {
	n := len(isConnected)
	parent := make([]int, n)
	size := make([]int, n)
	for i := range parent {
		parent[i] = i
		size[i] = 1
	}
	count := n

	var find func(int) int
	find = func(x int) int {
		if parent[x] != x {
			parent[x] = find(parent[x]) // path compression
		}
		return parent[x]
	}
	union := func(x, y int) {
		rx, ry := find(x), find(y)
		if rx == ry {
			return
		}
		if size[rx] < size[ry] {
			rx, ry = ry, rx
		}
		parent[ry] = rx
		size[rx] += size[ry]
		count--
	}

	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			if isConnected[i][j] == 1 {
				union(i, j)
			}
		}
	}
	return count
}
`,
    hints: [
      'Create a Union-Find with n nodes. For every cell isConnected[i][j] == 1 with i < j, call Union(i, j).',
      'The initial component count is n. Each successful Union (merging two different components) reduces the count by one.',
      'You only need to look at the upper triangle (j > i) since the matrix is symmetric and the diagonal is always 1.',
    ],
  },
  // ── 19 ──────────────────────────────────────────────────────────────────
  {
    id: 'lc_684_redundant_connection',
    title: 'Redundant Connection',
    category: 'Graphs',
    difficulty: 'medium',
    tags: ['Union Find', 'Graphs'],
    description: `You are given a list of edges that form a graph with \`n\` nodes (numbered 1 to n). The graph was originally a tree, and exactly one extra edge was added, creating a cycle. Find and return that redundant edge. If multiple answers exist, return the one that appears last in the list.

**Example 1:**
\`\`\`
Input: edges = [[1,2],[1,3],[2,3]]
Output: [2,3]
\`\`\`

**Example 2:**
\`\`\`
Input: edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]
Output: [1,4]
\`\`\`

**Constraints:**
- 3 <= n <= 1000
- edges[i] = [u, v] with u != v; no self-loops or multi-edges (before the extra edge)`,
    code: `package main

// FindRedundantConnection returns the redundant edge that creates a cycle.
func FindRedundantConnection(edges [][]int) []int {
	// TODO: add edges one by one; the first edge whose endpoints are already connected is redundant
	return nil
}
`,
    testCode: `package main

import (
	"reflect"
	"testing"
)

func TestFindRedundantConnection(t *testing.T) {
	tests := []struct {
		edges [][]int
		want  []int
	}{
		{[][]int{{1, 2}, {1, 3}, {2, 3}}, []int{2, 3}},
		{[][]int{{1, 2}, {2, 3}, {3, 4}, {1, 4}, {1, 5}}, []int{1, 4}},
		{[][]int{{1, 2}, {2, 3}, {1, 3}}, []int{1, 3}},
		{[][]int{{3, 4}, {1, 2}, {2, 4}, {3, 5}, {2, 5}}, []int{2, 5}},
	}
	for _, tt := range tests {
		cp := make([][]int, len(tt.edges))
		for i, e := range tt.edges {
			cp[i] = []int{e[0], e[1]}
		}
		got := FindRedundantConnection(cp)
		if !reflect.DeepEqual(got, tt.want) {
			t.Errorf("FindRedundantConnection(%v) = %v, want %v", tt.edges, got, tt.want)
		}
	}
}
`,
    solution: `package main

// FindRedundantConnection finds the edge that creates a cycle.
// Time: O(n × α(n))
func FindRedundantConnection(edges [][]int) []int {
	n := len(edges)
	parent := make([]int, n+1)
	size := make([]int, n+1)
	for i := range parent {
		parent[i] = i
		size[i] = 1
	}

	var find func(int) int
	find = func(x int) int {
		if parent[x] != x {
			parent[x] = find(parent[x])
		}
		return parent[x]
	}

	for _, e := range edges {
		u, v := e[0], e[1]
		ru, rv := find(u), find(v)
		if ru == rv {
			return e // already connected → this edge is redundant
		}
		if size[ru] < size[rv] {
			ru, rv = rv, ru
		}
		parent[rv] = ru
		size[ru] += size[rv]
	}
	return nil
}
`,
    hints: [
      'Process edges in order. For each edge [u, v], check if u and v are already in the same component (Find(u) == Find(v)).',
      'If they are already connected, adding this edge creates a cycle — return it immediately. Because you process in order, this is the last such edge (the problem guarantees exactly one cycle).',
      'If they are not connected, Union them and continue. Use path compression and union by size from the previous problem.',
    ],
  },
  // ── 20 ──────────────────────────────────────────────────────────────────
  {
    id: 'lc_721_accounts_merge',
    title: 'Accounts Merge',
    category: 'Graphs',
    difficulty: 'hard',
    tags: ['Union Find', 'Hash Map'],
    description: `You are given a list of accounts where each account is a list of strings: the first string is the account name, and the rest are email addresses belonging to that account.

Two accounts belong to the same person if they share at least one email. Merge all accounts belonging to the same person. Each merged account should start with the name, followed by all unique emails in sorted order. Output order does not matter.

**Example 1:**
\`\`\`
Input:
  [["John","john@mail.com","john00@mail.com"],
   ["John","johnsmith@mail.com","john_newyork@mail.com"],
   ["John","johnsmith@mail.com","john00@mail.com"],
   ["Mary","mary@mail.com"]]
Output:
  [["John","john00@mail.com","john@mail.com","johnsmith@mail.com","john_newyork@mail.com"],
   ["Mary","mary@mail.com"]]
\`\`\`

**Constraints:**
- 1 <= len(accounts) <= 1000
- Each account has 2 to 10 strings; emails are valid ASCII`,
    code: `package main

// AccountsMerge merges accounts that share emails, returning sorted email lists per person.
func AccountsMerge(accounts [][]string) [][]string {
	// TODO:
	// 1. map each email to the index of the first account that owns it
	// 2. union accounts that share an email
	// 3. group all emails by their root account index, sort, and prepend the name
	return nil
}
`,
    testCode: `package main

import (
	"reflect"
	"sort"
	"testing"
)

func normalizeAccounts(accs [][]string) [][]string {
	// sort emails within each account (index 1 onwards), then sort accounts by first email
	for _, acc := range accs {
		sort.Strings(acc[1:])
	}
	sort.Slice(accs, func(i, j int) bool {
		if accs[i][0] != accs[j][0] {
			return accs[i][0] < accs[j][0]
		}
		if len(accs[i]) > 1 && len(accs[j]) > 1 {
			return accs[i][1] < accs[j][1]
		}
		return len(accs[i]) < len(accs[j])
	})
	return accs
}

func TestAccountsMerge(t *testing.T) {
	tests := []struct {
		accounts [][]string
		want     [][]string
	}{
		{
			[][]string{
				{"John", "john@mail.com", "john00@mail.com"},
				{"John", "johnsmith@mail.com", "john_newyork@mail.com"},
				{"John", "johnsmith@mail.com", "john00@mail.com"},
				{"Mary", "mary@mail.com"},
			},
			[][]string{
				{"John", "john00@mail.com", "john@mail.com", "john_newyork@mail.com", "johnsmith@mail.com"},
				{"Mary", "mary@mail.com"},
			},
		},
		{
			[][]string{
				{"Gabe", "Gabe0@m.co", "Gabe3@m.co"},
				{"Kevin", "Kevin3@m.co"},
				{"Ethan", "Ethan5@m.co"},
				{"Hanzo", "Hanzo3@m.co"},
				{"Fern", "Fern5@m.co"},
			},
			[][]string{
				{"Ethan", "Ethan5@m.co"},
				{"Fern", "Fern5@m.co"},
				{"Gabe", "Gabe0@m.co", "Gabe3@m.co"},
				{"Hanzo", "Hanzo3@m.co"},
				{"Kevin", "Kevin3@m.co"},
			},
		},
	}
	for _, tt := range tests {
		got := normalizeAccounts(AccountsMerge(tt.accounts))
		want := normalizeAccounts(tt.want)
		if !reflect.DeepEqual(got, want) {
			t.Errorf("AccountsMerge: got %v, want %v", got, want)
		}
	}
}
`,
    solution: `package main

import "sort"

// AccountsMerge merges accounts sharing emails using Union-Find.
// Time: O(N log N) where N is total emails, Space: O(N)
func AccountsMerge(accounts [][]string) [][]string {
	n := len(accounts)
	parent := make([]int, n)
	size := make([]int, n)
	for i := range parent {
		parent[i] = i
		size[i] = 1
	}

	var find func(int) int
	find = func(x int) int {
		if parent[x] != x {
			parent[x] = find(parent[x])
		}
		return parent[x]
	}
	union := func(x, y int) {
		rx, ry := find(x), find(y)
		if rx == ry {
			return
		}
		if size[rx] < size[ry] {
			rx, ry = ry, rx
		}
		parent[ry] = rx
		size[rx] += size[ry]
	}

	// map each email to the first account index that owns it
	emailToAcc := map[string]int{}
	for i, acc := range accounts {
		for _, email := range acc[1:] {
			if prev, ok := emailToAcc[email]; ok {
				union(i, prev) // same person
			} else {
				emailToAcc[email] = i
			}
		}
	}

	// group all emails by root account
	groups := map[int][]string{}
	for email, acc := range emailToAcc {
		root := find(acc)
		groups[root] = append(groups[root], email)
	}

	result := [][]string{}
	for root, emails := range groups {
		sort.Strings(emails)
		merged := append([]string{accounts[root][0]}, emails...)
		result = append(result, merged)
	}
	return result
}
`,
    hints: [
      'Create a Union-Find over account indices (not emails). For each email, record which account first claimed it. When a later account also has that email, union the two accounts.',
      'After all unions, group emails by the root of their account\'s component. The root\'s name is the person\'s name.',
      'Collect all emails per root into a map, sort them, and prepend the account name. This is the same grouping pattern as Number of Provinces but over emails instead of cities.',
    ],
  },
]

export const INTERVALS_HEAP_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  order: 10801 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
