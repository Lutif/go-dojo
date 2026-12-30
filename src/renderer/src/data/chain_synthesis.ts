import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 13 concept chain: Synthesis & Interview Prep.
//
// Tracks: Stacks (valid parens → min stack → RPN → monotonic stack →
// daily temps → hard: largest rect → hard: maximal rect),
// Linked Lists (reverse → merge two → middle/fast-slow → remove nth →
// reorder → hard: merge k), Matrix (spiral → rotate → set zeroes),
// Design / combination (queue from two stacks, time-based KV store).

export const SYNTHESIS_CHAIN: ConceptChain = {
  stageId: 'synthesis-interview',
  steps: [
    // ── Stack track ───────────────────────────────────────────────────────
    {
      id: 'lc_020_valid_parentheses',
      concept: 'Push every opener onto a stack; each closer must match the top.',
      requires: [],
    },
    {
      id: 'syn_01_min_stack',
      concept: 'Store a parallel running-minimum alongside every stack element so GetMin is O(1).',
      requires: ['lc_020_valid_parentheses'],
    },
    {
      id: 'lc_150_evaluate_reverse_polish_notation',
      concept: 'Operands go onto a stack; each operator pops two and pushes the result.',
      requires: ['syn_01_min_stack'],
    },
    {
      id: 'syn_02_next_greater_element',
      concept: 'A monotonic (decreasing) stack keeps only candidates that might still answer a future query.',
      requires: ['lc_020_valid_parentheses'],
    },
    {
      id: 'lc_739_daily_temperatures',
      concept: 'Store indices instead of values on the monotonic stack so the wait distance is a subtraction.',
      requires: ['syn_02_next_greater_element'],
    },
    {
      id: 'lc_084_largest_rectangle_histogram',
      concept: 'For each bar, a monotonic increasing stack identifies the first shorter bar on each side, bounding the rectangle that bar can limit.',
      requires: ['lc_739_daily_temperatures', 'syn_02_next_greater_element'],
    },
    {
      id: 'lc_085_maximal_rectangle',
      concept: 'Build a running histogram per matrix row (height resets on 0, grows on 1) and apply the histogram algorithm to each row.',
      requires: ['lc_084_largest_rectangle_histogram'],
    },
    // ── Linked-list track ─────────────────────────────────────────────────
    {
      id: 'lc_206_reverse_linked_list',
      concept: 'Three local pointers — prev, curr, next — advance in lockstep to redirect every link backward.',
      requires: ['lc_020_valid_parentheses'],
    },
    {
      id: 'lc_021_merge_two_sorted_lists',
      concept: 'Compare the two front nodes and always advance the smaller one, stitching them onto a dummy head.',
      requires: ['lc_206_reverse_linked_list'],
    },
    {
      id: 'lc_876_middle_of_linked_list',
      concept: 'Fast pointer at double speed reaches the end exactly when slow pointer reaches the middle.',
      requires: ['lc_206_reverse_linked_list'],
    },
    {
      id: 'lc_019_remove_nth_node',
      concept: 'Advance the fast pointer N steps ahead so when it falls off the end, slow sits just before the target node.',
      requires: ['lc_876_middle_of_linked_list'],
    },
    {
      id: 'lc_143_reorder_list',
      concept: 'Find the middle (fast/slow), reverse the second half, then interleave both halves node by node.',
      requires: ['lc_876_middle_of_linked_list', 'lc_206_reverse_linked_list'],
    },
    {
      id: 'lc_023_merge_k_sorted_lists',
      concept: 'Divide-and-conquer: recursively split the list array in half and merge each pair until one list remains.',
      requires: ['lc_021_merge_two_sorted_lists', 'lc_143_reorder_list'],
    },
    // ── Matrix track ──────────────────────────────────────────────────────
    {
      id: 'lc_054_spiral_order',
      concept: 'Four boundary pointers (top, bottom, left, right) shrink inward as each side of the rectangle is consumed.',
      requires: ['lc_021_merge_two_sorted_lists'],
    },
    {
      id: 'lc_048_rotate_image',
      concept: 'A 90° clockwise rotation equals a transpose followed by reversing each row — both in place.',
      requires: ['lc_054_spiral_order'],
    },
    {
      id: 'lc_073_set_matrix_zeroes',
      concept: 'Use the first row and first column as flag arrays so no extra space is needed; handle them last.',
      requires: ['lc_054_spiral_order'],
    },
    // ── Design / combination ──────────────────────────────────────────────
    {
      id: 'syn_03_queue_from_stacks',
      concept: 'Two stacks (inbox and outbox) simulate a FIFO queue; transfer lazily from inbox to outbox only when outbox is empty.',
      requires: ['lc_150_evaluate_reverse_polish_notation'],
    },
    {
      id: 'syn_04_time_based_kv_store',
      concept: 'Combine a hash map with a sorted list of (timestamp, value) entries per key; binary search finds the right version in O(log n).',
      requires: ['syn_03_queue_from_stacks'],
    },
  ],
}

// ── Problem drafts ────────────────────────────────────────────────────────────

type Draft = Omit<Problem, 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ── 1. Valid Parentheses ──────────────────────────────────────────────────
  {
    id: 'lc_020_valid_parentheses',
    title: 'Valid Parentheses',
    category: 'Stacks',
    difficulty: 'easy',
    tags: ['Stack', 'String'],
    description: `Given a string containing only the characters \`(\`, \`)\`, \`{\`, \`}\`, \`[\`, and \`]\`, return \`true\` if every opener is closed by the matching closer in the correct order, and \`false\` otherwise.

**Example 1:**
\`\`\`
Input: s = "()[]{}"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: s = "([)]"
Output: false
\`\`\`

**Constraints:**
- 1 <= len(s) <= 10^4
- s contains only \`()[]{}\``,
    code: `package main

// IsValid reports whether every bracket in s is properly matched and nested.
func IsValid(s string) bool {
	// TODO: push openers; on each closer, check and pop the top
	return false
}
`,
    testCode: `package main

import "testing"

func TestIsValid(t *testing.T) {
	tests := []struct {
		s    string
		want bool
	}{
		{"()", true},
		{"()[]{}", true},
		{"(]", false},
		{"([)]", false},
		{"{[]}", true},
		{"", true},
		{"((", false},
		{"]", false},
		{"([{", false},
		{"{}", true},
	}
	for _, tt := range tests {
		if got := IsValid(tt.s); got != tt.want {
			t.Errorf("IsValid(%q) = %v, want %v", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// IsValid reports whether every bracket in s is properly matched and nested.
func IsValid(s string) bool {
	stack := []byte{}
	for i := 0; i < len(s); i++ {
		c := s[i]
		switch c {
		case '(', '[', '{':
			stack = append(stack, c)
		case ')':
			if len(stack) == 0 || stack[len(stack)-1] != '(' {
				return false
			}
			stack = stack[:len(stack)-1]
		case ']':
			if len(stack) == 0 || stack[len(stack)-1] != '[' {
				return false
			}
			stack = stack[:len(stack)-1]
		case '}':
			if len(stack) == 0 || stack[len(stack)-1] != '{' {
				return false
			}
			stack = stack[:len(stack)-1]
		}
	}
	return len(stack) == 0
}
`,
    hints: [
      'Push every opener \'(\', \'[\', \'{\' onto a byte slice used as a stack.',
      'On a closer, the stack must be non-empty and its top must be the matching opener; if not, return false.',
      'At the end, the stack must be empty — any unmatched opener means false.',
    ],
  },

  // ── 2. Min Stack ─────────────────────────────────────────────────────────
  {
    id: 'syn_01_min_stack',
    title: 'Min Stack',
    category: 'Stacks',
    difficulty: 'easy',
    tags: ['Stack', 'Design'],
    description: `Design a stack that supports \`Push\`, \`Pop\`, \`Top\`, and \`GetMin\` — all in O(1) time.

- \`Push(val)\` — push val onto the stack.
- \`Pop()\` — remove the top element.
- \`Top()\` — return the top element without removing it.
- \`GetMin()\` — return the minimum value currently in the stack.

**Example:**
\`\`\`
s := NewMinStack()
s.Push(-2); s.Push(0); s.Push(-3)
s.GetMin() // -3
s.Pop()
s.Top()    // 0
s.GetMin() // -2
\`\`\`

**Constraints:**
- Push, Pop, Top and GetMin each run in O(1) time
- Pop and Top are only called on a non-empty stack`,
    code: `package main

// MinStack supports Push, Pop, Top, and GetMin in O(1) time.
type MinStack struct {
	// TODO: keep a parallel slice that tracks the running minimum
}

func NewMinStack() *MinStack { return &MinStack{} }

// Push adds val to the top of the stack.
func (s *MinStack) Push(val int) {}

// Pop removes the top element.
func (s *MinStack) Pop() {}

// Top returns the top element without removing it.
func (s *MinStack) Top() int { return 0 }

// GetMin returns the minimum element in the stack.
func (s *MinStack) GetMin() int { return 0 }
`,
    testCode: `package main

import "testing"

func TestMinStack(t *testing.T) {
	// Classic sequence from the problem statement
	s := NewMinStack()
	s.Push(-2)
	s.Push(0)
	s.Push(-3)
	if got := s.GetMin(); got != -3 {
		t.Errorf("GetMin() = %d after [-2,0,-3], want -3", got)
	}
	s.Pop()
	if got := s.Top(); got != 0 {
		t.Errorf("Top() = %d after pop -3, want 0", got)
	}
	if got := s.GetMin(); got != -2 {
		t.Errorf("GetMin() = %d after pop -3, want -2", got)
	}

	// Min does not change when a larger element is pushed/popped
	s2 := NewMinStack()
	s2.Push(5)
	s2.Push(3)
	if got := s2.GetMin(); got != 3 {
		t.Errorf("GetMin() = %d after [5,3], want 3", got)
	}
	s2.Push(7)
	if got := s2.GetMin(); got != 3 {
		t.Errorf("GetMin() = %d after pushing 7, want 3", got)
	}
	s2.Pop()
	if got := s2.GetMin(); got != 3 {
		t.Errorf("GetMin() = %d after popping 7, want 3", got)
	}
	s2.Pop()
	if got := s2.GetMin(); got != 5 {
		t.Errorf("GetMin() = %d after popping 3, want 5", got)
	}

	// Single element
	s3 := NewMinStack()
	s3.Push(42)
	if got := s3.GetMin(); got != 42 {
		t.Errorf("GetMin() = %d for single element, want 42", got)
	}
	if got := s3.Top(); got != 42 {
		t.Errorf("Top() = %d for single element, want 42", got)
	}

	// Duplicate minimums
	s4 := NewMinStack()
	s4.Push(1)
	s4.Push(1)
	if got := s4.GetMin(); got != 1 {
		t.Errorf("GetMin() = %d after [1,1], want 1", got)
	}
	s4.Pop()
	if got := s4.GetMin(); got != 1 {
		t.Errorf("GetMin() = %d after popping one 1, want 1", got)
	}
}
`,
    solution: `package main

// MinStack supports Push, Pop, Top, and GetMin in O(1) time.
type MinStack struct {
	vals []int
	mins []int // mins[i] = minimum of vals[0..i]
}

func NewMinStack() *MinStack { return &MinStack{} }

func (s *MinStack) Push(val int) {
	s.vals = append(s.vals, val)
	curMin := val
	if len(s.mins) > 0 && s.mins[len(s.mins)-1] < curMin {
		curMin = s.mins[len(s.mins)-1]
	}
	s.mins = append(s.mins, curMin)
}

func (s *MinStack) Pop() {
	s.vals = s.vals[:len(s.vals)-1]
	s.mins = s.mins[:len(s.mins)-1]
}

func (s *MinStack) Top() int { return s.vals[len(s.vals)-1] }

// GetMin returns the current minimum in O(1) by reading the top of mins.
func (s *MinStack) GetMin() int { return s.mins[len(s.mins)-1] }
`,
    hints: [
      'Keep a second slice "mins" alongside "vals". When you push val, also push min(val, mins.top) onto mins.',
      'Pop both slices together. GetMin returns mins.top. All four operations stay O(1).',
      'Edge: when the stack is empty, the first Push sets mins[0] = val with no comparison needed.',
    ],
  },

  // ── 3. Evaluate Reverse Polish Notation ───────────────────────────────────
  {
    id: 'lc_150_evaluate_reverse_polish_notation',
    title: 'Evaluate Reverse Polish Notation',
    category: 'Stacks',
    difficulty: 'medium',
    tags: ['Stack', 'Math'],
    description: `Evaluate an arithmetic expression given as a slice of tokens in Reverse Polish (postfix) notation. Valid operators are \`+\`, \`-\`, \`*\`, and \`/\`. Each other token is an integer (possibly negative). Division truncates toward zero.

**Example 1:**
\`\`\`
Input: tokens = ["2","1","+","3","*"]
Output: 9
Explanation: (2 + 1) × 3 = 9
\`\`\`

**Example 2:**
\`\`\`
Input: tokens = ["4","13","5","/","+"]
Output: 6
Explanation: 4 + (13 / 5) = 4 + 2 = 6
\`\`\`

**Constraints:**
- 1 <= len(tokens) <= 10^4
- Each token is an integer in [-200, 200] or one of \`+ - * /\`
- The expression is always valid`,
    code: `package main

// EvalRPN evaluates the postfix expression given as a token slice.
func EvalRPN(tokens []string) int {
	// TODO: push numbers; on an operator pop two operands, compute, push result
	return 0
}
`,
    testCode: `package main

import "testing"

func TestEvalRPN(t *testing.T) {
	tests := []struct {
		tokens []string
		want   int
	}{
		{[]string{"2", "1", "+", "3", "*"}, 9},
		{[]string{"4", "13", "5", "/", "+"}, 6},
		{[]string{"10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"}, 22},
		{[]string{"3", "4", "*", "2", "/"}, 6},
		{[]string{"5"}, 5},
		{[]string{"6", "0", "-"}, 6},
		{[]string{"-3", "4", "+"}, 1},
		{[]string{"15", "7", "1", "1", "+", "-", "/", "3", "*", "2", "1", "1", "+", "+", "-"}, 5},
	}
	for _, tt := range tests {
		if got := EvalRPN(tt.tokens); got != tt.want {
			t.Errorf("EvalRPN(%v) = %d, want %d", tt.tokens, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "strconv"

// EvalRPN evaluates the postfix expression given as a token slice.
func EvalRPN(tokens []string) int {
	stack := []int{}
	for _, tok := range tokens {
		switch tok {
		case "+", "-", "*", "/":
			// top of stack is the right operand
			b, a := stack[len(stack)-1], stack[len(stack)-2]
			stack = stack[:len(stack)-2]
			var res int
			switch tok {
			case "+":
				res = a + b
			case "-":
				res = a - b
			case "*":
				res = a * b
			case "/":
				res = a / b // Go integer division truncates toward zero
			}
			stack = append(stack, res)
		default:
			n, _ := strconv.Atoi(tok)
			stack = append(stack, n)
		}
	}
	return stack[0]
}
`,
    hints: [
      'Walk the tokens left to right. Any token that is not an operator is a number — parse it and push.',
      'When you see an operator, pop the top two values. The second-to-top is the left operand, the top is the right.',
      'Go\'s integer division already truncates toward zero, so a/b is correct for the \'/\' case.',
    ],
  },

  // ── 4. Next Greater Element (teaching problem) ────────────────────────────
  {
    id: 'syn_02_next_greater_element',
    title: 'Next Greater Element',
    category: 'Stacks',
    difficulty: 'easy',
    tags: ['Stack', 'Monotonic Stack'],
    description: `Given a slice of distinct integers \`nums\`, return a slice \`result\` where \`result[i]\` is the first element to the right of \`nums[i]\` that is strictly greater than it, or \`-1\` if no such element exists.

**Example 1:**
\`\`\`
Input: nums = [4, 1, 2]
Output: [-1, 2, -1]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2, 1, 2, 4, 3]
Output: [4, 2, 4, -1, -1]
\`\`\`

**Constraints:**
- 1 <= len(nums) <= 10^4
- All values in nums are distinct`,
    code: `package main

// NextGreaterElement returns, for each position, the nearest value to its
// right that is strictly larger, or -1 if none exists.
func NextGreaterElement(nums []int) []int {
	// TODO: scan right to left; use a monotonic stack of indices
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestNextGreaterElement(t *testing.T) {
	tests := []struct {
		nums []int
		want []int
	}{
		{[]int{4, 1, 2}, []int{-1, 2, -1}},
		{[]int{2, 1, 2, 4, 3}, []int{4, 2, 4, -1, -1}},
		{[]int{1, 2, 3, 4, 5}, []int{2, 3, 4, 5, -1}},
		{[]int{5, 4, 3, 2, 1}, []int{-1, -1, -1, -1, -1}},
		{[]int{1}, []int{-1}},
		{[]int{3, 1, 3}, []int{-1, 3, -1}},
		{[]int{1, 3, 2}, []int{3, -1, -1}},
	}
	for _, tt := range tests {
		got := NextGreaterElement(tt.nums)
		if !slices.Equal(got, tt.want) {
			t.Errorf("NextGreaterElement(%v) = %v, want %v", tt.nums, got, tt.want)
		}
	}
}
`,
    solution: `package main

// NextGreaterElement returns, for each position, the nearest value to its
// right that is strictly larger, or -1 if none exists.
func NextGreaterElement(nums []int) []int {
	result := make([]int, len(nums))
	// stack stores indices; invariant: values at those indices are decreasing
	stack := []int{}
	for i := len(nums) - 1; i >= 0; i-- {
		// pop indices whose values are not greater than nums[i]
		for len(stack) > 0 && nums[stack[len(stack)-1]] <= nums[i] {
			stack = stack[:len(stack)-1]
		}
		if len(stack) == 0 {
			result[i] = -1
		} else {
			result[i] = nums[stack[len(stack)-1]]
		}
		stack = append(stack, i)
	}
	return result
}
`,
    hints: [
      'Scan from right to left. For each position i, everything already on the stack is to the right of i.',
      'Pop any index j whose value nums[j] is not strictly greater than nums[i] — it can never be anyone\'s answer once nums[i] blocks it.',
      'The surviving top of the stack (if any) is the nearest greater element. Push i and move on.',
    ],
  },

  // ── 5. Daily Temperatures ─────────────────────────────────────────────────
  {
    id: 'lc_739_daily_temperatures',
    title: 'Daily Temperatures',
    category: 'Stacks',
    difficulty: 'medium',
    tags: ['Stack', 'Monotonic Stack', 'Array'],
    description: `Given an array \`temperatures\` where \`temperatures[i]\` is the temperature on day \`i\`, return an array \`result\` where \`result[i]\` is the number of days you have to wait after day \`i\` to get a warmer temperature. Use \`0\` if no warmer day ever comes.

**Example 1:**
\`\`\`
Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]
\`\`\`

**Example 2:**
\`\`\`
Input: temperatures = [30,60,90]
Output: [1,1,0]
\`\`\`

**Constraints:**
- 1 <= len(temperatures) <= 10^5
- 30 <= temperatures[i] <= 100`,
    code: `package main

// DailyTemperatures returns for each day how many days until a warmer day,
// or 0 if no warmer day follows.
func DailyTemperatures(temperatures []int) []int {
	// TODO: push indices; pop and record the gap whenever a warmer day arrives
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestDailyTemperatures(t *testing.T) {
	tests := []struct {
		temps []int
		want  []int
	}{
		{[]int{73, 74, 75, 71, 69, 72, 76, 73}, []int{1, 1, 4, 2, 1, 1, 0, 0}},
		{[]int{30, 60, 90}, []int{1, 1, 0}},
		{[]int{30, 40, 50, 60}, []int{1, 1, 1, 0}},
		{[]int{60, 30}, []int{0, 0}},
		{[]int{80, 70, 60}, []int{0, 0, 0}},
		{[]int{50}, []int{0}},
		{[]int{50, 50, 60}, []int{2, 1, 0}},
	}
	for _, tt := range tests {
		got := DailyTemperatures(tt.temps)
		if !slices.Equal(got, tt.want) {
			t.Errorf("DailyTemperatures(%v) = %v, want %v", tt.temps, got, tt.want)
		}
	}
}
`,
    solution: `package main

// DailyTemperatures returns for each day how many days until a warmer day,
// or 0 if no warmer day follows.
func DailyTemperatures(temperatures []int) []int {
	result := make([]int, len(temperatures))
	stack := []int{} // indices of days whose answer is not yet known
	for i, t := range temperatures {
		// every day on the stack that is colder than today gets its answer
		for len(stack) > 0 && temperatures[stack[len(stack)-1]] < t {
			j := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			result[j] = i - j
		}
		stack = append(stack, i)
	}
	// remaining indices have no warmer day; result already holds 0
	return result
}
`,
    hints: [
      'Same monotonic stack idea as Next Greater Element, but now you need the index gap, so store indices on the stack.',
      'Scan left to right. When temperature[i] > temperature[stack.top], pop the top index j and set result[j] = i - j.',
      'Days left on the stack at the end never found a warmer day; the zero-initialised result slice already handles them.',
    ],
  },

  // ── 6. Largest Rectangle in Histogram ─────────────────────────────────────
  {
    id: 'lc_084_largest_rectangle_histogram',
    title: 'Largest Rectangle in Histogram',
    category: 'Stacks',
    difficulty: 'hard',
    tags: ['Stack', 'Monotonic Stack', 'Array'],
    description: `Given an array \`heights\` where \`heights[i]\` is the height of a histogram bar of width 1, return the area of the largest rectangle that fits entirely within the histogram.

**Example 1:**
\`\`\`
Input: heights = [2,1,5,6,2,3]
Output: 10
Explanation: rectangle of height 5 spanning bars at indices 2–3 (width 2): 5 × 2 = 10.
\`\`\`

**Example 2:**
\`\`\`
Input: heights = [2,4]
Output: 4
\`\`\`

**Constraints:**
- 1 <= len(heights) <= 10^5
- 0 <= heights[i] <= 10^4`,
    code: `package main

// LargestRectangleArea returns the area of the largest rectangle in the histogram.
func LargestRectangleArea(heights []int) int {
	// TODO: use a monotonic increasing stack of indices.
	// When a shorter bar is encountered, pop and compute the rectangle
	// whose height is the popped bar.
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLargestRectangleArea(t *testing.T) {
	tests := []struct {
		heights []int
		want    int
	}{
		{[]int{2, 1, 5, 6, 2, 3}, 10},
		{[]int{2, 4}, 4},
		{[]int{1}, 1},
		{[]int{1, 1}, 2},
		{[]int{0, 9}, 9},
		{[]int{3, 3, 3, 3}, 12},
		{[]int{6, 2, 5, 4, 5, 1, 6}, 12},
		{[]int{0, 0, 0}, 0},
		{[]int{4, 2, 0, 3, 2, 4, 3, 4}, 10},
	}
	for _, tt := range tests {
		if got := LargestRectangleArea(tt.heights); got != tt.want {
			t.Errorf("LargestRectangleArea(%v) = %d, want %d", tt.heights, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LargestRectangleArea returns the area of the largest rectangle in the histogram.
func LargestRectangleArea(heights []int) int {
	stack := []int{} // indices; heights at those indices are strictly increasing
	maxArea := 0
	for i := 0; i <= len(heights); i++ {
		// sentinel height 0 at the end flushes the remaining stack
		cur := 0
		if i < len(heights) {
			cur = heights[i]
		}
		for len(stack) > 0 && heights[stack[len(stack)-1]] >= cur {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]
			// width: from the new top (exclusive) to i (exclusive)
			w := i
			if len(stack) > 0 {
				w = i - stack[len(stack)-1] - 1
			}
			if h*w > maxArea {
				maxArea = h * w
			}
		}
		stack = append(stack, i)
	}
	return maxArea
}
`,
    hints: [
      'Think of each bar as potentially the shortest bar in its rectangle. The rectangle extends left until a shorter bar stops it, and right until another shorter bar stops it.',
      'Maintain a monotonic increasing stack of indices. When bar i is shorter than the stack top, pop: the popped bar is the height limiter, and the width spans from the new top\'s index to i.',
      'Append a sentinel height of 0 at the end (loop to i = len(heights)) to flush every remaining index from the stack. Width when the stack is empty is simply i.',
    ],
  },

  // ── 7. Maximal Rectangle ──────────────────────────────────────────────────
  {
    id: 'lc_085_maximal_rectangle',
    title: 'Maximal Rectangle',
    category: 'MATRIX & GRID',
    difficulty: 'hard',
    tags: ['Stack', 'Matrix', 'Dynamic Programming'],
    description: `Given a binary matrix of \`'0'\` and \`'1'\` characters, find the largest rectangle containing only \`'1'\`s and return its area.

**Example:**
\`\`\`
Input:
  [["1","0","1","0","0"],
   ["1","0","1","1","1"],
   ["1","1","1","1","1"],
   ["1","0","0","1","0"]]
Output: 6
Explanation: the 2×3 block of 1s in rows 1–2, cols 2–4 has area 6.
\`\`\`

**Constraints:**
- 1 <= rows, cols <= 200
- matrix[i][j] is '0' or '1'`,
    code: `package main

// MaximalRectangle returns the area of the largest all-1 rectangle in matrix.
func MaximalRectangle(matrix [][]byte) int {
	// TODO: maintain a running histogram per column.
	// For each row, increment heights[j] when matrix[row][j]=='1', reset to 0
	// otherwise, then apply the Largest Rectangle in Histogram algorithm.
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMaximalRectangle(t *testing.T) {
	tests := []struct {
		matrix [][]byte
		want   int
	}{
		{
			[][]byte{
				{'1', '0', '1', '0', '0'},
				{'1', '0', '1', '1', '1'},
				{'1', '1', '1', '1', '1'},
				{'1', '0', '0', '1', '0'},
			},
			6,
		},
		{[][]byte{{'0'}}, 0},
		{[][]byte{{'1'}}, 1},
		{[][]byte{{'1', '1'}, {'1', '1'}}, 4},
		{
			[][]byte{
				{'0', '1', '1', '0'},
				{'1', '1', '1', '1'},
				{'0', '1', '1', '0'},
			},
			6,
		},
		{
			[][]byte{
				{'1', '0'},
				{'1', '1'},
			},
			2,
		},
	}
	for _, tt := range tests {
		if got := MaximalRectangle(tt.matrix); got != tt.want {
			t.Errorf("MaximalRectangle(%v) = %d, want %d", tt.matrix, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MaximalRectangle returns the area of the largest all-1 rectangle in matrix.
func MaximalRectangle(matrix [][]byte) int {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return 0
	}
	cols := len(matrix[0])
	heights := make([]int, cols)
	maxArea := 0
	for _, row := range matrix {
		// update the running histogram
		for j, cell := range row {
			if cell == '1' {
				heights[j]++
			} else {
				heights[j] = 0
			}
		}
		a := largestInHistogram(heights)
		if a > maxArea {
			maxArea = a
		}
	}
	return maxArea
}

// largestInHistogram is the O(n) monotonic-stack solution for a single row.
func largestInHistogram(heights []int) int {
	stack := []int{}
	maxArea := 0
	for i := 0; i <= len(heights); i++ {
		cur := 0
		if i < len(heights) {
			cur = heights[i]
		}
		for len(stack) > 0 && heights[stack[len(stack)-1]] >= cur {
			h := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]
			w := i
			if len(stack) > 0 {
				w = i - stack[len(stack)-1] - 1
			}
			if h*w > maxArea {
				maxArea = h * w
			}
		}
		stack = append(stack, i)
	}
	return maxArea
}
`,
    hints: [
      'Think of each row as the floor of a histogram: heights[j] is how many consecutive \'1\'s end at the current row in column j.',
      'Increment heights[j] when matrix[row][j]==\'1\', reset to 0 when it\'s \'0\'. After updating, run the O(n) histogram algorithm on this row\'s heights.',
      'The histogram algorithm is identical to Largest Rectangle in Histogram — reuse that solution as a helper.',
    ],
  },

  // ── 8. Reverse Linked List ────────────────────────────────────────────────
  {
    id: 'lc_206_reverse_linked_list',
    title: 'Reverse Linked List',
    category: 'Linked Lists',
    difficulty: 'easy',
    tags: ['Linked List', 'Two Pointers'],
    description: `Given the head of a singly linked list, reverse the list and return the new head.

\`\`\`
type ListNode struct {
    Val  int
    Next *ListNode
}
\`\`\`

**Example 1:**
\`\`\`
Input:  1 -> 2 -> 3 -> 4 -> 5
Output: 5 -> 4 -> 3 -> 2 -> 1
\`\`\`

**Example 2:**
\`\`\`
Input:  1 -> 2
Output: 2 -> 1
\`\`\`

**Constraints:**
- 0 <= number of nodes <= 5000
- -5000 <= Node.Val <= 5000`,
    code: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// ReverseList reverses the linked list and returns the new head.
func ReverseList(head *ListNode) *ListNode {
	// TODO: use prev, curr, next to redirect each link backward
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func makeList(vals []int) *ListNode {
	dummy := &ListNode{}
	cur := dummy
	for _, v := range vals {
		cur.Next = &ListNode{Val: v}
		cur = cur.Next
	}
	return dummy.Next
}

func listToSlice(head *ListNode) []int {
	result := []int{}
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func TestReverseList(t *testing.T) {
	tests := []struct {
		input []int
		want  []int
	}{
		{[]int{1, 2, 3, 4, 5}, []int{5, 4, 3, 2, 1}},
		{[]int{1, 2}, []int{2, 1}},
		{[]int{1}, []int{1}},
		{[]int{}, []int{}},
		{[]int{-1, 0, 1}, []int{1, 0, -1}},
	}
	for _, tt := range tests {
		got := listToSlice(ReverseList(makeList(tt.input)))
		want := tt.want
		if want == nil {
			want = []int{}
		}
		if !slices.Equal(got, want) {
			t.Errorf("ReverseList(%v) = %v, want %v", tt.input, got, want)
		}
	}
}
`,
    solution: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// ReverseList reverses the linked list and returns the new head.
func ReverseList(head *ListNode) *ListNode {
	var prev *ListNode
	curr := head
	for curr != nil {
		next := curr.Next // save before overwriting
		curr.Next = prev  // reverse the link
		prev = curr
		curr = next
	}
	return prev // prev is the new head
}
`,
    hints: [
      'Use three pointers: prev (starts nil), curr (starts at head), and a temporary next.',
      'Each iteration: save curr.Next in next, set curr.Next = prev (reverse the link), advance prev = curr, curr = next.',
      'When curr is nil the whole list is reversed and prev points to the new head.',
    ],
  },

  // ── 9. Merge Two Sorted Lists ─────────────────────────────────────────────
  {
    id: 'lc_021_merge_two_sorted_lists',
    title: 'Merge Two Sorted Lists',
    category: 'Linked Lists',
    difficulty: 'easy',
    tags: ['Linked List', 'Two Pointers'],
    description: `Merge two sorted linked lists and return the head of the merged list. The merged list should be sorted in non-decreasing order and built from the nodes of the two input lists.

**Example 1:**
\`\`\`
Input:  list1 = 1->2->4, list2 = 1->3->4
Output: 1->1->2->3->4->4
\`\`\`

**Example 2:**
\`\`\`
Input:  list1 = [], list2 = []
Output: []
\`\`\`

**Constraints:**
- 0 <= number of nodes in each list <= 50
- -100 <= Node.Val <= 100
- Both lists are sorted in non-decreasing order`,
    code: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// MergeTwoLists merges two sorted linked lists and returns the sorted head.
func MergeTwoLists(list1, list2 *ListNode) *ListNode {
	// TODO: use a dummy head and a tail pointer; always advance the smaller list
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func makeList(vals []int) *ListNode {
	dummy := &ListNode{}
	cur := dummy
	for _, v := range vals {
		cur.Next = &ListNode{Val: v}
		cur = cur.Next
	}
	return dummy.Next
}

func listToSlice(head *ListNode) []int {
	result := []int{}
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func TestMergeTwoLists(t *testing.T) {
	tests := []struct {
		a, b []int
		want []int
	}{
		{[]int{1, 2, 4}, []int{1, 3, 4}, []int{1, 1, 2, 3, 4, 4}},
		{[]int{}, []int{}, []int{}},
		{[]int{}, []int{0}, []int{0}},
		{[]int{1, 3, 5}, []int{2, 4, 6}, []int{1, 2, 3, 4, 5, 6}},
		{[]int{1}, []int{2}, []int{1, 2}},
		{[]int{2}, []int{1}, []int{1, 2}},
		{[]int{-3, -1, 0}, []int{-2, 2}, []int{-3, -2, -1, 0, 2}},
	}
	for _, tt := range tests {
		got := listToSlice(MergeTwoLists(makeList(tt.a), makeList(tt.b)))
		want := tt.want
		if want == nil {
			want = []int{}
		}
		if !slices.Equal(got, want) {
			t.Errorf("MergeTwoLists(%v, %v) = %v, want %v", tt.a, tt.b, got, want)
		}
	}
}
`,
    solution: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// MergeTwoLists merges two sorted linked lists and returns the sorted head.
func MergeTwoLists(list1, list2 *ListNode) *ListNode {
	dummy := &ListNode{}
	tail := dummy
	for list1 != nil && list2 != nil {
		if list1.Val <= list2.Val {
			tail.Next = list1
			list1 = list1.Next
		} else {
			tail.Next = list2
			list2 = list2.Next
		}
		tail = tail.Next
	}
	// attach the remaining non-empty list
	if list1 != nil {
		tail.Next = list1
	} else {
		tail.Next = list2
	}
	return dummy.Next
}
`,
    hints: [
      'Create a dummy node and a tail pointer. This avoids a special case for the very first node.',
      'Compare list1.Val and list2.Val; attach the smaller node to tail, advance that list pointer, then advance tail.',
      'When one list runs out, attach the other directly — it is already sorted.',
    ],
  },

  // ── 10. Middle of Linked List ─────────────────────────────────────────────
  {
    id: 'lc_876_middle_of_linked_list',
    title: 'Middle of the Linked List',
    category: 'Linked Lists',
    difficulty: 'easy',
    tags: ['Linked List', 'Two Pointers'],
    description: `Return the middle node of a singly linked list. If there are two middle nodes (even length), return the second one.

**Example 1:**
\`\`\`
Input:  1->2->3->4->5
Output: node with value 3  (the list is [3,4,5])
\`\`\`

**Example 2:**
\`\`\`
Input:  1->2->3->4->5->6
Output: node with value 4  (the list is [4,5,6])
\`\`\`

**Constraints:**
- 1 <= number of nodes <= 100`,
    code: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// MiddleNode returns the middle node of the linked list (second middle for even length).
func MiddleNode(head *ListNode) *ListNode {
	// TODO: fast pointer moves two steps for every one step of slow
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func makeList(vals []int) *ListNode {
	dummy := &ListNode{}
	cur := dummy
	for _, v := range vals {
		cur.Next = &ListNode{Val: v}
		cur = cur.Next
	}
	return dummy.Next
}

func listToSlice(head *ListNode) []int {
	result := []int{}
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func TestMiddleNode(t *testing.T) {
	tests := []struct {
		input []int
		want  []int // from middle to end
	}{
		{[]int{1, 2, 3, 4, 5}, []int{3, 4, 5}},
		{[]int{1, 2, 3, 4, 5, 6}, []int{4, 5, 6}},
		{[]int{1}, []int{1}},
		{[]int{1, 2}, []int{2}},
		{[]int{1, 2, 3}, []int{2, 3}},
		{[]int{10, 20, 30, 40}, []int{30, 40}},
	}
	for _, tt := range tests {
		got := listToSlice(MiddleNode(makeList(tt.input)))
		if !slices.Equal(got, tt.want) {
			t.Errorf("MiddleNode(%v) = %v, want %v", tt.input, got, tt.want)
		}
	}
}
`,
    solution: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// MiddleNode returns the middle node of the linked list (second middle for even length).
func MiddleNode(head *ListNode) *ListNode {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}
	// When fast reaches the end, slow is at the middle.
	// For even length fast.Next == nil stops at second middle.
	return slow
}
`,
    hints: [
      'Start both slow and fast at head. Move slow one step and fast two steps each iteration.',
      'Stop when fast is nil or fast.Next is nil. For odd length fast lands on the last node; for even length fast.Next is nil.',
      'At that point slow is exactly at the middle (second middle for even length).',
    ],
  },

  // ── 11. Remove Nth Node from End ──────────────────────────────────────────
  {
    id: 'lc_019_remove_nth_node',
    title: 'Remove Nth Node From End of List',
    category: 'Linked Lists',
    difficulty: 'medium',
    tags: ['Linked List', 'Two Pointers'],
    description: `Given the head of a linked list, remove the nth node from the end of the list and return the head. Do it in one pass.

**Example 1:**
\`\`\`
Input:  head = 1->2->3->4->5, n = 2
Output: 1->2->3->5
\`\`\`

**Example 2:**
\`\`\`
Input:  head = 1, n = 1
Output: []
\`\`\`

**Constraints:**
- 1 <= number of nodes <= 30
- 1 <= n <= number of nodes`,
    code: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// RemoveNthFromEnd removes the nth node from the end and returns the new head.
func RemoveNthFromEnd(head *ListNode, n int) *ListNode {
	// TODO: advance fast n+1 steps ahead of slow (using a dummy head);
	// when fast is nil, slow is just before the node to remove
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func makeList(vals []int) *ListNode {
	dummy := &ListNode{}
	cur := dummy
	for _, v := range vals {
		cur.Next = &ListNode{Val: v}
		cur = cur.Next
	}
	return dummy.Next
}

func listToSlice(head *ListNode) []int {
	result := []int{}
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func TestRemoveNthFromEnd(t *testing.T) {
	tests := []struct {
		input []int
		n     int
		want  []int
	}{
		{[]int{1, 2, 3, 4, 5}, 2, []int{1, 2, 3, 5}},
		{[]int{1}, 1, []int{}},
		{[]int{1, 2}, 1, []int{1}},
		{[]int{1, 2}, 2, []int{2}},
		{[]int{1, 2, 3}, 3, []int{2, 3}},
		{[]int{1, 2, 3, 4, 5}, 1, []int{1, 2, 3, 4}},
		{[]int{1, 2, 3, 4, 5}, 5, []int{2, 3, 4, 5}},
	}
	for _, tt := range tests {
		got := listToSlice(RemoveNthFromEnd(makeList(tt.input), tt.n))
		want := tt.want
		if want == nil {
			want = []int{}
		}
		if !slices.Equal(got, want) {
			t.Errorf("RemoveNthFromEnd(%v, %d) = %v, want %v", tt.input, tt.n, got, want)
		}
	}
}
`,
    solution: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// RemoveNthFromEnd removes the nth node from the end and returns the new head.
func RemoveNthFromEnd(head *ListNode, n int) *ListNode {
	dummy := &ListNode{Next: head}
	fast, slow := dummy, dummy
	// advance fast n+1 steps so the gap between fast and slow is n
	for i := 0; i <= n; i++ {
		fast = fast.Next
	}
	// move both until fast falls off the end
	for fast != nil {
		fast = fast.Next
		slow = slow.Next
	}
	// slow is just before the node to remove
	slow.Next = slow.Next.Next
	return dummy.Next
}
`,
    hints: [
      'Use a dummy node before head so removing the first node needs no special case.',
      'Advance fast exactly n+1 steps from dummy. Now fast is n+1 nodes ahead of slow.',
      'Move both until fast is nil. slow.Next is the node to remove; set slow.Next = slow.Next.Next.',
    ],
  },

  // ── 12. Reorder List ──────────────────────────────────────────────────────
  {
    id: 'lc_143_reorder_list',
    title: 'Reorder List',
    category: 'Linked Lists',
    difficulty: 'medium',
    tags: ['Linked List', 'Two Pointers'],
    description: `Given the head of a singly linked list L0 -> L1 -> ... -> Ln, reorder it in place to: L0 -> Ln -> L1 -> Ln-1 -> L2 -> Ln-2 -> ...

**Example 1:**
\`\`\`
Input:  1->2->3->4
Output: 1->4->2->3
\`\`\`

**Example 2:**
\`\`\`
Input:  1->2->3->4->5
Output: 1->5->2->4->3
\`\`\`

**Constraints:**
- 1 <= number of nodes <= 5 × 10^4
- 1 <= Node.Val <= 1000`,
    code: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// ReorderList rearranges the list in place: L0->Ln->L1->Ln-1->...
func ReorderList(head *ListNode) {
	// TODO: 1) find middle (fast/slow), 2) reverse second half,
	// 3) interleave first and reversed-second halves
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func makeList(vals []int) *ListNode {
	dummy := &ListNode{}
	cur := dummy
	for _, v := range vals {
		cur.Next = &ListNode{Val: v}
		cur = cur.Next
	}
	return dummy.Next
}

func listToSlice(head *ListNode) []int {
	result := []int{}
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func TestReorderList(t *testing.T) {
	tests := []struct {
		input []int
		want  []int
	}{
		{[]int{1, 2, 3, 4}, []int{1, 4, 2, 3}},
		{[]int{1, 2, 3, 4, 5}, []int{1, 5, 2, 4, 3}},
		{[]int{1}, []int{1}},
		{[]int{1, 2}, []int{1, 2}},
		{[]int{1, 2, 3}, []int{1, 3, 2}},
		{[]int{1, 2, 3, 4, 5, 6}, []int{1, 6, 2, 5, 3, 4}},
	}
	for _, tt := range tests {
		head := makeList(tt.input)
		ReorderList(head)
		got := listToSlice(head)
		if !slices.Equal(got, tt.want) {
			t.Errorf("ReorderList(%v) => %v, want %v", tt.input, got, tt.want)
		}
	}
}
`,
    solution: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// ReorderList rearranges the list in place: L0->Ln->L1->Ln-1->...
func ReorderList(head *ListNode) {
	if head == nil || head.Next == nil {
		return
	}

	// 1. Find the first middle (for even length, prefer the left middle)
	slow, fast := head, head
	for fast.Next != nil && fast.Next.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}

	// 2. Reverse the second half starting at slow.Next
	second := slow.Next
	slow.Next = nil // cut the list
	var prev *ListNode
	for second != nil {
		next := second.Next
		second.Next = prev
		prev = second
		second = next
	}
	second = prev // new head of reversed second half

	// 3. Interleave first half and reversed second half
	first := head
	for second != nil {
		tmp1 := first.Next
		tmp2 := second.Next
		first.Next = second
		second.Next = tmp1
		first = tmp1
		second = tmp2
	}
}
`,
    hints: [
      'Step 1: find the middle with fast/slow pointers (stop when fast.Next or fast.Next.Next is nil). Cut the list at the middle.',
      'Step 2: reverse the second half using the same three-pointer technique from Reverse Linked List.',
      'Step 3: interleave by alternately taking one node from each half. The first half is always the same length or one longer, so second runs out first.',
    ],
  },

  // ── 13. Merge K Sorted Lists ──────────────────────────────────────────────
  {
    id: 'lc_023_merge_k_sorted_lists',
    title: 'Merge K Sorted Lists',
    category: 'Linked Lists',
    difficulty: 'hard',
    tags: ['Linked List', 'Divide and Conquer'],
    description: `Given an array of k sorted linked lists, merge them all into one sorted linked list and return its head.

**Example 1:**
\`\`\`
Input:  lists = [[1,4,5],[1,3,4],[2,6]]
Output: 1->1->2->3->4->4->5->6
\`\`\`

**Example 2:**
\`\`\`
Input:  lists = []
Output: []
\`\`\`

**Constraints:**
- 0 <= k <= 10^4
- 0 <= each list length <= 500
- -10^4 <= Node.Val <= 10^4`,
    code: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// MergeKLists merges k sorted linked lists into one sorted list.
func MergeKLists(lists []*ListNode) *ListNode {
	// TODO: divide-and-conquer — recursively split the slice in half and
	// merge each pair using the two-list merge you already know
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func makeList(vals []int) *ListNode {
	dummy := &ListNode{}
	cur := dummy
	for _, v := range vals {
		cur.Next = &ListNode{Val: v}
		cur = cur.Next
	}
	return dummy.Next
}

func listToSlice(head *ListNode) []int {
	result := []int{}
	for head != nil {
		result = append(result, head.Val)
		head = head.Next
	}
	return result
}

func TestMergeKLists(t *testing.T) {
	tests := []struct {
		inputs [][]int
		want   []int
	}{
		{[][]int{{1, 4, 5}, {1, 3, 4}, {2, 6}}, []int{1, 1, 2, 3, 4, 4, 5, 6}},
		{[][]int{}, []int{}},
		{[][]int{{}}, []int{}},
		{[][]int{{1, 2}, {3, 4}}, []int{1, 2, 3, 4}},
		{[][]int{{-1, 0, 0}, {-2, -1}}, []int{-2, -1, -1, 0, 0}},
		{[][]int{{1}}, []int{1}},
		{[][]int{{1}, {2}}, []int{1, 2}},
	}
	for _, tt := range tests {
		lists := make([]*ListNode, len(tt.inputs))
		for i, vals := range tt.inputs {
			lists[i] = makeList(vals)
		}
		got := listToSlice(MergeKLists(lists))
		want := tt.want
		if want == nil {
			want = []int{}
		}
		if !slices.Equal(got, want) {
			t.Errorf("MergeKLists(%v) = %v, want %v", tt.inputs, got, want)
		}
	}
}
`,
    solution: `package main

// ListNode is a singly-linked list node.
type ListNode struct {
	Val  int
	Next *ListNode
}

// MergeKLists merges k sorted linked lists into one sorted list.
func MergeKLists(lists []*ListNode) *ListNode {
	if len(lists) == 0 {
		return nil
	}
	return mergeRange(lists, 0, len(lists)-1)
}

func mergeRange(lists []*ListNode, lo, hi int) *ListNode {
	if lo == hi {
		return lists[lo]
	}
	mid := (lo + hi) / 2
	left := mergeRange(lists, lo, mid)
	right := mergeRange(lists, mid+1, hi)
	return mergePair(left, right)
}

func mergePair(a, b *ListNode) *ListNode {
	dummy := &ListNode{}
	tail := dummy
	for a != nil && b != nil {
		if a.Val <= b.Val {
			tail.Next = a
			a = a.Next
		} else {
			tail.Next = b
			b = b.Next
		}
		tail = tail.Next
	}
	if a != nil {
		tail.Next = a
	} else {
		tail.Next = b
	}
	return dummy.Next
}
`,
    hints: [
      'Calling merge-two-lists on all k lists one by one is O(n × k²); divide-and-conquer brings it to O(n × k × log k).',
      'Split the lists slice in half, recursively merge each half to a single list, then merge those two lists.',
      'The base case is a single-element slice: return lists[lo] directly (the recursive pair merge handles nil lists naturally).',
    ],
  },

  // ── 14. Spiral Order ──────────────────────────────────────────────────────
  {
    id: 'lc_054_spiral_order',
    title: 'Spiral Matrix',
    category: 'MATRIX & GRID',
    difficulty: 'medium',
    tags: ['Matrix', 'Array', 'Simulation'],
    description: `Given an m × n matrix, return all its elements in spiral order: right along the top row, down the right column, left along the bottom row, up the left column, and repeat on the inner rectangle.

**Example 1:**
\`\`\`
Input:
  [[1,2,3],
   [4,5,6],
   [7,8,9]]
Output: [1,2,3,6,9,8,7,4,5]
\`\`\`

**Example 2:**
\`\`\`
Input:  [[1,2,3,4],[5,6,7,8],[9,10,11,12]]
Output: [1,2,3,4,8,12,11,10,9,5,6,7]
\`\`\`

**Constraints:**
- m == len(matrix), n == len(matrix[0])
- 1 <= m, n <= 10`,
    code: `package main

// SpiralOrder returns the elements of matrix in spiral order.
func SpiralOrder(matrix [][]int) []int {
	// TODO: maintain top/bottom/left/right boundaries;
	// traverse each side then shrink the boundary inward
	return nil
}
`,
    testCode: `package main

import (
	"slices"
	"testing"
)

func TestSpiralOrder(t *testing.T) {
	tests := []struct {
		matrix [][]int
		want   []int
	}{
		{
			[][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}},
			[]int{1, 2, 3, 6, 9, 8, 7, 4, 5},
		},
		{
			[][]int{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}},
			[]int{1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7},
		},
		{[][]int{{1}}, []int{1}},
		{[][]int{{1, 2}, {3, 4}}, []int{1, 2, 4, 3}},
		{[][]int{{1, 2, 3}}, []int{1, 2, 3}},
		{[][]int{{1}, {2}, {3}}, []int{1, 2, 3}},
	}
	for _, tt := range tests {
		got := SpiralOrder(tt.matrix)
		if !slices.Equal(got, tt.want) {
			t.Errorf("SpiralOrder(%v) = %v, want %v", tt.matrix, got, tt.want)
		}
	}
}
`,
    solution: `package main

// SpiralOrder returns the elements of matrix in spiral order.
func SpiralOrder(matrix [][]int) []int {
	if len(matrix) == 0 {
		return nil
	}
	top, bottom, left, right := 0, len(matrix)-1, 0, len(matrix[0])-1
	result := []int{}
	for top <= bottom && left <= right {
		// traverse right along top row
		for col := left; col <= right; col++ {
			result = append(result, matrix[top][col])
		}
		top++
		// traverse down along right column
		for row := top; row <= bottom; row++ {
			result = append(result, matrix[row][right])
		}
		right--
		// traverse left along bottom row (only if rows remain)
		if top <= bottom {
			for col := right; col >= left; col-- {
				result = append(result, matrix[bottom][col])
			}
			bottom--
		}
		// traverse up along left column (only if columns remain)
		if left <= right {
			for row := bottom; row >= top; row-- {
				result = append(result, matrix[row][left])
			}
			left++
		}
	}
	return result
}
`,
    hints: [
      'Keep four boundary variables: top, bottom, left, right. Each pass consumes one full layer of the spiral.',
      'Four traversals per layer: right along top (then top++), down along right (then right--), left along bottom (then bottom--), up along left (then left++).',
      'Guard the bottom and left traversals with top<=bottom and left<=right checks — a single-row or single-column layer must not be traversed twice.',
    ],
  },

  // ── 15. Rotate Image ──────────────────────────────────────────────────────
  {
    id: 'lc_048_rotate_image',
    title: 'Rotate Image',
    category: 'MATRIX & GRID',
    difficulty: 'medium',
    tags: ['Matrix', 'Array', 'Math'],
    description: `You are given an n × n 2D matrix representing an image. Rotate the matrix 90° clockwise in place.

**Example 1:**
\`\`\`
Input:
  [[1,2,3],
   [4,5,6],
   [7,8,9]]
Output:
  [[7,4,1],
   [8,5,2],
   [9,6,3]]
\`\`\`

**Example 2:**
\`\`\`
Input:
  [[1,2],
   [3,4]]
Output:
  [[3,1],
   [4,2]]
\`\`\`

**Constraints:**
- n == len(matrix) == len(matrix[0])
- 1 <= n <= 20
- Modify the matrix in place; do not allocate another matrix`,
    code: `package main

// Rotate rotates the n×n matrix 90° clockwise in place.
func Rotate(matrix [][]int) {
	// TODO: transpose (swap matrix[i][j] with matrix[j][i] for j > i),
	// then reverse each row
}
`,
    testCode: `package main

import "testing"

func matrixEqual(a, b [][]int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if len(a[i]) != len(b[i]) {
			return false
		}
		for j := range a[i] {
			if a[i][j] != b[i][j] {
				return false
			}
		}
	}
	return true
}

func cloneMatrix(m [][]int) [][]int {
	c := make([][]int, len(m))
	for i, row := range m {
		c[i] = make([]int, len(row))
		copy(c[i], row)
	}
	return c
}

func TestRotate(t *testing.T) {
	tests := []struct {
		input [][]int
		want  [][]int
	}{
		{
			[][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}},
			[][]int{{7, 4, 1}, {8, 5, 2}, {9, 6, 3}},
		},
		{
			[][]int{{5, 1, 9, 11}, {2, 4, 8, 10}, {13, 3, 6, 7}, {15, 14, 12, 16}},
			[][]int{{15, 13, 2, 5}, {14, 3, 4, 1}, {12, 6, 8, 9}, {16, 7, 10, 11}},
		},
		{[][]int{{1}}, [][]int{{1}}},
		{[][]int{{1, 2}, {3, 4}}, [][]int{{3, 1}, {4, 2}}},
	}
	for _, tt := range tests {
		got := cloneMatrix(tt.input)
		Rotate(got)
		if !matrixEqual(got, tt.want) {
			t.Errorf("Rotate(%v) => %v, want %v", tt.input, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Rotate rotates the n×n matrix 90° clockwise in place.
func Rotate(matrix [][]int) {
	n := len(matrix)
	// Step 1: transpose — swap matrix[i][j] with matrix[j][i] for j > i
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
		}
	}
	// Step 2: reverse each row
	for i := 0; i < n; i++ {
		for l, r := 0, n-1; l < r; l, r = l+1, r-1 {
			matrix[i][l], matrix[i][r] = matrix[i][r], matrix[i][l]
		}
	}
}
`,
    hints: [
      'A 90° clockwise rotation equals a transpose followed by reversing each row. Both steps are in place.',
      'Transpose: for every pair i < j, swap matrix[i][j] and matrix[j][i].',
      'Reverse each row with a two-pointer swap: left starts at 0, right at n-1, swap and converge.',
    ],
  },

  // ── 16. Set Matrix Zeroes ─────────────────────────────────────────────────
  {
    id: 'lc_073_set_matrix_zeroes',
    title: 'Set Matrix Zeroes',
    category: 'MATRIX & GRID',
    difficulty: 'medium',
    tags: ['Matrix', 'Array', 'Hash Table'],
    description: `Given an m × n integer matrix, if any element is 0, set its entire row and entire column to 0s. Do it in place using O(1) extra space (beyond a couple of boolean variables).

**Example 1:**
\`\`\`
Input:
  [[1,1,1],
   [1,0,1],
   [1,1,1]]
Output:
  [[1,0,1],
   [0,0,0],
   [1,0,1]]
\`\`\`

**Example 2:**
\`\`\`
Input:  [[0,1,2,0],[3,4,5,2],[1,3,1,5]]
Output: [[0,0,0,0],[0,4,5,0],[0,3,1,0]]
\`\`\`

**Constraints:**
- m == len(matrix), n == len(matrix[0])
- 1 <= m, n <= 200`,
    code: `package main

// SetZeroes zeroes entire rows and columns wherever a 0 is found, in place.
func SetZeroes(matrix [][]int) {
	// TODO: use the first row and first column as flag arrays.
	// Record separately whether the first row/col themselves need zeroing.
}
`,
    testCode: `package main

import "testing"

func matrixEqual(a, b [][]int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if len(a[i]) != len(b[i]) {
			return false
		}
		for j := range a[i] {
			if a[i][j] != b[i][j] {
				return false
			}
		}
	}
	return true
}

func cloneMatrix(m [][]int) [][]int {
	c := make([][]int, len(m))
	for i, row := range m {
		c[i] = make([]int, len(row))
		copy(c[i], row)
	}
	return c
}

func TestSetZeroes(t *testing.T) {
	tests := []struct {
		input [][]int
		want  [][]int
	}{
		{
			[][]int{{1, 1, 1}, {1, 0, 1}, {1, 1, 1}},
			[][]int{{1, 0, 1}, {0, 0, 0}, {1, 0, 1}},
		},
		{
			[][]int{{0, 1, 2, 0}, {3, 4, 5, 2}, {1, 3, 1, 5}},
			[][]int{{0, 0, 0, 0}, {0, 4, 5, 0}, {0, 3, 1, 0}},
		},
		{[][]int{{1}}, [][]int{{1}}},
		{[][]int{{0}}, [][]int{{0}}},
		{
			[][]int{{1, 2, 3}, {4, 0, 6}, {7, 8, 9}},
			[][]int{{1, 0, 3}, {0, 0, 0}, {7, 0, 9}},
		},
	}
	for _, tt := range tests {
		got := cloneMatrix(tt.input)
		SetZeroes(got)
		if !matrixEqual(got, tt.want) {
			t.Errorf("SetZeroes(%v) => %v, want %v", tt.input, got, tt.want)
		}
	}
}
`,
    solution: `package main

// SetZeroes zeroes entire rows and columns wherever a 0 is found, in place.
func SetZeroes(matrix [][]int) {
	rows := len(matrix)
	if rows == 0 {
		return
	}
	cols := len(matrix[0])

	// Remember whether row 0 or col 0 originally contained a zero
	firstRowZero := false
	for j := 0; j < cols; j++ {
		if matrix[0][j] == 0 {
			firstRowZero = true
			break
		}
	}
	firstColZero := false
	for i := 0; i < rows; i++ {
		if matrix[i][0] == 0 {
			firstColZero = true
			break
		}
	}

	// Use first row/col as flags for the interior cells
	for i := 1; i < rows; i++ {
		for j := 1; j < cols; j++ {
			if matrix[i][j] == 0 {
				matrix[0][j] = 0
				matrix[i][0] = 0
			}
		}
	}

	// Apply the flags to interior cells
	for i := 1; i < rows; i++ {
		for j := 1; j < cols; j++ {
			if matrix[0][j] == 0 || matrix[i][0] == 0 {
				matrix[i][j] = 0
			}
		}
	}

	// Finally zero the first row and column if originally needed
	if firstRowZero {
		for j := 0; j < cols; j++ {
			matrix[0][j] = 0
		}
	}
	if firstColZero {
		for i := 0; i < rows; i++ {
			matrix[i][0] = 0
		}
	}
}
`,
    hints: [
      'The trick is using the first row and first column as flags instead of a separate boolean matrix: matrix[0][j]=0 means column j must be zeroed, matrix[i][0]=0 means row i must be zeroed.',
      'Before using them as flags, record separately whether the first row and first column themselves originally contained a zero.',
      'Mark flags from interior cells first, apply them to interior cells, then zero the first row/column using the booleans you saved.',
    ],
  },

  // ── 17. Queue from Two Stacks ─────────────────────────────────────────────
  {
    id: 'syn_03_queue_from_stacks',
    title: 'Implement Queue Using Stacks',
    category: 'Stacks',
    difficulty: 'medium',
    tags: ['Stack', 'Queue', 'Design'],
    description: `Implement a first-in-first-out (FIFO) queue using only two stacks. The queue must support Push, Pop, Peek, and Empty. Each operation must run in amortized O(1) time.

- \`Push(x)\` — push x to the back of the queue.
- \`Pop()\` — remove and return the front element.
- \`Peek()\` — return the front element without removing it.
- \`Empty()\` — return true if the queue is empty.

**Example:**
\`\`\`
q := NewMyQueue()
q.Push(1); q.Push(2)
q.Peek()  // 1
q.Pop()   // 1
q.Empty() // false
\`\`\`

**Constraints:**
- Pop and Peek are only called on a non-empty queue
- At most 100 operations in total`,
    code: `package main

// MyQueue is a FIFO queue backed by two stacks.
type MyQueue struct {
	// TODO: one stack receives pushes (inbox), one serves pops (outbox)
}

func NewMyQueue() *MyQueue { return &MyQueue{} }

// Push adds x to the back of the queue.
func (q *MyQueue) Push(x int) {}

// Pop removes and returns the front element.
func (q *MyQueue) Pop() int { return 0 }

// Peek returns the front element without removing it.
func (q *MyQueue) Peek() int { return 0 }

// Empty reports whether the queue is empty.
func (q *MyQueue) Empty() bool { return true }
`,
    testCode: `package main

import "testing"

func TestMyQueue(t *testing.T) {
	q := NewMyQueue()
	if !q.Empty() {
		t.Error("new queue should be empty")
	}
	q.Push(1)
	q.Push(2)
	if got := q.Peek(); got != 1 {
		t.Errorf("Peek() = %d, want 1", got)
	}
	if got := q.Pop(); got != 1 {
		t.Errorf("Pop() = %d, want 1", got)
	}
	if q.Empty() {
		t.Error("queue should not be empty after one pop")
	}
	if got := q.Pop(); got != 2 {
		t.Errorf("Pop() = %d, want 2", got)
	}
	if !q.Empty() {
		t.Error("queue should be empty after all pops")
	}

	// FIFO order preserved across multiple pushes
	q2 := NewMyQueue()
	for i := 1; i <= 5; i++ {
		q2.Push(i)
	}
	for i := 1; i <= 5; i++ {
		if got := q2.Pop(); got != i {
			t.Errorf("Pop() at position %d = %d, want %d", i, got, i)
		}
	}

	// Interleaved push/pop
	q3 := NewMyQueue()
	q3.Push(10)
	if got := q3.Pop(); got != 10 {
		t.Errorf("Pop() = %d, want 10", got)
	}
	q3.Push(20)
	q3.Push(30)
	if got := q3.Peek(); got != 20 {
		t.Errorf("Peek() = %d, want 20", got)
	}
	if got := q3.Pop(); got != 20 {
		t.Errorf("Pop() = %d, want 20", got)
	}
}
`,
    solution: `package main

// MyQueue is a FIFO queue backed by two stacks.
type MyQueue struct {
	inbox  []int // new elements arrive here
	outbox []int // elements leave from here (reversed order)
}

func NewMyQueue() *MyQueue { return &MyQueue{} }

func (q *MyQueue) Push(x int) {
	q.inbox = append(q.inbox, x)
}

func (q *MyQueue) Pop() int {
	q.refill()
	n := len(q.outbox)
	val := q.outbox[n-1]
	q.outbox = q.outbox[:n-1]
	return val
}

func (q *MyQueue) Peek() int {
	q.refill()
	return q.outbox[len(q.outbox)-1]
}

func (q *MyQueue) Empty() bool {
	return len(q.inbox) == 0 && len(q.outbox) == 0
}

// refill moves all inbox elements into outbox (reversing order) when outbox
// is empty. Each element is transferred at most once, so amortized O(1).
func (q *MyQueue) refill() {
	if len(q.outbox) == 0 {
		for len(q.inbox) > 0 {
			n := len(q.inbox)
			q.outbox = append(q.outbox, q.inbox[n-1])
			q.inbox = q.inbox[:n-1]
		}
	}
}
`,
    hints: [
      'Use an "inbox" slice for Push and an "outbox" slice for Pop/Peek. Inbox is a normal stack; outbox serves elements in FIFO order because they are reversed.',
      'Transfer elements lazily: only move inbox → outbox when outbox is empty. Each element moves at most once, so amortized O(1) per operation.',
      'Pop and Peek are simply stack-top operations on outbox after refilling. Empty returns true only when both slices are empty.',
    ],
  },

  // ── 18. Time-Based Key-Value Store ────────────────────────────────────────
  {
    id: 'syn_04_time_based_kv_store',
    title: 'Time Based Key-Value Store',
    category: 'System Design',
    difficulty: 'medium',
    tags: ['Hash Map', 'Binary Search', 'Design'],
    description: `Design a data structure that stores key-value pairs with timestamps, and can retrieve the value for a key at a given timestamp.

- \`Set(key, value string, timestamp int)\` — stores the key-value pair at the given timestamp. Timestamps are strictly increasing for the same key.
- \`Get(key string, timestamp int) string\` — returns the most recently set value for key such that its stored timestamp is less than or equal to \`timestamp\`. Return \`""\` if no such value exists.

**Example:**
\`\`\`
m := NewTimeMap()
m.Set("foo", "bar", 1)
m.Get("foo", 1)  // "bar"
m.Get("foo", 3)  // "bar"
m.Set("foo", "bar2", 4)
m.Get("foo", 4)  // "bar2"
m.Get("foo", 3)  // "bar"
\`\`\`

**Constraints:**
- 1 <= len(key), len(value) <= 100
- 1 <= timestamp <= 10^7
- Timestamps for a given key are strictly increasing across Set calls`,
    code: `package main

// TimeMap stores versioned key-value pairs and retrieves by timestamp.
type TimeMap struct {
	// TODO: map each key to a sorted list of (timestamp, value) entries
}

type tsEntry struct {
	ts  int
	val string
}

func NewTimeMap() *TimeMap { return &TimeMap{} }

// Set stores key=value at the given timestamp.
func (m *TimeMap) Set(key, value string, timestamp int) {}

// Get returns the value with the largest stored timestamp <= timestamp,
// or "" if no such value exists.
func (m *TimeMap) Get(key string, timestamp int) string { return "" }
`,
    testCode: `package main

import "testing"

func TestTimeMap(t *testing.T) {
	m := NewTimeMap()
	m.Set("foo", "bar", 1)
	if got := m.Get("foo", 1); got != "bar" {
		t.Errorf("Get(foo,1) = %q, want %q", got, "bar")
	}
	if got := m.Get("foo", 3); got != "bar" {
		t.Errorf("Get(foo,3) = %q, want %q", got, "bar")
	}
	m.Set("foo", "bar2", 4)
	if got := m.Get("foo", 4); got != "bar2" {
		t.Errorf("Get(foo,4) = %q, want %q", got, "bar2")
	}
	if got := m.Get("foo", 5); got != "bar2" {
		t.Errorf("Get(foo,5) = %q, want %q", got, "bar2")
	}
	if got := m.Get("foo", 3); got != "bar" {
		t.Errorf("Get(foo,3) = %q, want %q", got, "bar")
	}
	if got := m.Get("foo", 0); got != "" {
		t.Errorf("Get(foo,0) = %q, want %q", got, "")
	}
	if got := m.Get("missing", 5); got != "" {
		t.Errorf("Get(missing,5) = %q, want %q", got, "")
	}

	// Different keys do not interfere
	m.Set("a", "one", 1)
	m.Set("b", "two", 1)
	if got := m.Get("a", 1); got != "one" {
		t.Errorf("Get(a,1) = %q, want %q", got, "one")
	}
	if got := m.Get("b", 1); got != "two" {
		t.Errorf("Get(b,1) = %q, want %q", got, "two")
	}
}
`,
    solution: `package main

// TimeMap stores versioned key-value pairs and retrieves by timestamp.
type TimeMap struct {
	store map[string][]tsEntry
}

type tsEntry struct {
	ts  int
	val string
}

func NewTimeMap() *TimeMap {
	return &TimeMap{store: make(map[string][]tsEntry)}
}

// Set stores key=value at the given timestamp.
func (m *TimeMap) Set(key, value string, timestamp int) {
	m.store[key] = append(m.store[key], tsEntry{timestamp, value})
}

// Get returns the value with the largest stored timestamp <= timestamp.
// Since Set is called with strictly increasing timestamps, entries are sorted
// and binary search finds the right position in O(log n).
func (m *TimeMap) Get(key string, timestamp int) string {
	entries := m.store[key]
	lo, hi := 0, len(entries)-1
	res := ""
	for lo <= hi {
		mid := (lo + hi) / 2
		if entries[mid].ts <= timestamp {
			res = entries[mid].val // best so far; look for a later one
			lo = mid + 1
		} else {
			hi = mid - 1
		}
	}
	return res
}
`,
    hints: [
      'Map each key to a slice of (timestamp, value) structs. Because timestamps for a given key are strictly increasing, the slice is always sorted — no sorting needed.',
      'Get needs the entry with the largest timestamp that is still <= the query timestamp. That is a classic binary-search-for-the-last-valid-position pattern.',
      'Binary search: when entries[mid].ts <= timestamp, record entries[mid].val as the best answer so far and move lo right to look for a later match. When > timestamp, move hi left.',
    ],
  },
]

export const SYNTHESIS_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  order: 11301 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
