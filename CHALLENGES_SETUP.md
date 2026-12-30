# LeetCode Challenges for Go Dojo

This document describes the new **Challenges** system for go-dojo, which converts LeetCode problems into go-dojo style exercises.

## Overview

The challenges system integrates LeetCode problems into the go-dojo learning platform, with each problem converted to the go-dojo exercise format featuring:

- **Rich description** with conceptual explanation and examples
- **Starter code** with TODO comments guiding implementation
- **Comprehensive test suite** covering edge cases
- **Clear hints** for problem-solving approach
- **Full solution** for reference after completing the exercise
- **Dependency tracking** showing prerequisite go-dojo basics

## Created Challenges (Foundation Set)

### 1. Two Sum (LeetCode #1)
- **File:** `src/renderer/src/exercises/challenges/arrays/lc_001_two_sum.ts`
- **Pattern:** Hash Map
- **Difficulty:** Beginner
- **Teaches:** Efficient hash map lookups for O(n) solution
- **Prerequisites:** `basics_24_maps`, `basics_16_for_loop`

### 2. Remove Duplicates from Sorted Array (LeetCode #26)
- **File:** `src/renderer/src/exercises/challenges/arrays/lc_026_remove_duplicates.ts`
- **Pattern:** Two Pointer
- **Difficulty:** Beginner
- **Teaches:** In-place array modification with O(1) space
- **Prerequisites:** `basics_23_slices`, `basics_16_for_loop`

### 3. Valid Anagram (LeetCode #242)
- **File:** `src/renderer/src/exercises/challenges/hashing/lc_242_valid_anagram.ts`
- **Pattern:** Hash Map
- **Difficulty:** Beginner
- **Teaches:** Character frequency counting and comparison
- **Prerequisites:** `basics_24_maps`, `basics_19_strings`

### 4. Reverse String (LeetCode #344)
- **File:** `src/renderer/src/exercises/challenges/twopointer/lc_344_reverse_string.ts`
- **Pattern:** Two Pointer
- **Difficulty:** Beginner
- **Teaches:** Two-pointer in-place reversal
- **Prerequisites:** `basics_23_slices`, `basics_16_for_loop`

## Directory Structure

```
src/renderer/src/exercises/challenges/
├── arrays/
│   ├── lc_001_two_sum.ts
│   └── lc_026_remove_duplicates.ts
├── strings/
├── hashing/
│   └── lc_242_valid_anagram.ts
├── twopointer/
│   └── lc_344_reverse_string.ts
├── sorting/
├── dynamic_programming/
└── index.ts                 # Master export file
```

## Exercise File Structure

Each challenge follows this TypeScript structure:

```typescript
import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_XXX_problem_name',
  title: 'Problem Title',
  category: 'Patterns',        // go-dojo category
  subcategory: 'Pattern Name', // e.g., "Hash Map", "Two Pointer"
  difficulty: 'beginner',      // beginner, intermediate, advanced, expert
  order: 1,
  description: `Markdown description with theory, examples, task`,
  code: `package main\n\n// Starter code with TODO comments`,
  testCode: `package main\n\nimport "testing"\n\n// Comprehensive test cases`,
  solution: `package main\n\n// Full working solution`,
  hints: [
    'Hint 1 for problem-solving approach',
    'Hint 2...',
  ],
}

export default exercise
```

## Integration Points

### 1. Dependencies (dependencies.ts)
Added to `REQUIRES` mapping with prerequisite basics exercises:
```typescript
'lc_001_two_sum':           ['basics_24_maps', 'basics_16_for_loop'],
'lc_026_remove_duplicates': ['basics_23_slices', 'basics_16_for_loop'],
'lc_242_valid_anagram':     ['basics_24_maps', 'basics_19_strings'],
'lc_344_reverse_string':    ['basics_23_slices', 'basics_16_for_loop'],
```

Added to `EXERCISE_TITLES` for UI display:
```typescript
'lc_001_two_sum': 'Two Sum',
'lc_026_remove_duplicates': 'Remove Duplicates from Sorted Array',
// ... etc
```

### 2. Index Export (challenges/index.ts)
Centralizes all challenge imports and exports:
```typescript
import { Exercise } from '../../types'
import lc001_twosum from './arrays/lc_001_two_sum'
import lc026_removeduplicates from './arrays/lc_026_remove_duplicates'
// ... more imports

export const challenges: Exercise[] = [
  lc001_twosum,
  lc026_removeduplicates,
  // ... more challenges
]
```

### 3. ChallengesView Component
The existing `ChallengesView.tsx` component is already set up to display challenges from the `problems` prop. To integrate the challenges:

Update the component loader to merge challenges with existing problems:
```typescript
// In the main app or loader
import { challenges } from './exercises/challenges'
import { allExercises } from './exercises' // existing exercises

const allProblems = [...challenges, ...otherProblems]
```

## How to Add More Challenges

### 1. Choose a Problem
- Reference `leetcode-chains.md` for organized problem chains
- Pick from a chain that builds on fundamentals

### 2. Create the Exercise File
- Create file in appropriate category subdirectory
- Follow naming: `lc_XXX_problem_name.ts`
- Use the exercise structure above
- Ensure comprehensive test coverage

### 3. Register in Index
- Add import to `challenges/index.ts`
- Add to `challenges` array export

### 4. Register in Dependencies
- Add ID to `REQUIRES` map with prerequisite exercises
- Add title to `EXERCISE_TITLES`

### 5. Testing
Verify the exercise works:
```bash
npm run dev
# Navigate to Challenges section
# Verify problem loads, tests run, solution validates
```

## Example: Adding "Contains Duplicate"

**File:** `src/renderer/src/exercises/challenges/hashing/lc_217_contains_duplicate.ts`

```typescript
import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_217_contains_duplicate',
  title: 'Contains Duplicate',
  category: 'Patterns',
  subcategory: 'Hash Map',
  difficulty: 'beginner',
  order: 5,
  description: `Given an integer array, determine if any value appears more than once.

Your task: Write ContainsDuplicate to return true if duplicates exist, false otherwise.`,
  code: `package main

func ContainsDuplicate(nums []int) bool {
	// TODO: use a map to track seen values
	return false
}
`,
  testCode: `package main

import "testing"

func TestContainsDuplicate(t *testing.T) {
	tests := []struct {
		name string
		nums []int
		want bool
	}{
		{"basic", []int{1, 2, 3, 1}, true},
		{"no duplicates", []int{1, 2, 3, 4}, false},
		{"empty", []int{}, false},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ContainsDuplicate(tt.nums)
			if got != tt.want {
				t.Errorf("got %v, want %v", got, tt.want)
			}
		})
	}
}
`,
  solution: `package main

func ContainsDuplicate(nums []int) bool {
	seen := make(map[int]bool)
	for _, num := range nums {
		if seen[num] {
			return true
		}
		seen[num] = true
	}
	return false
}
`,
  hints: [
    'Use a map to track which values you\'ve already seen.',
    'For each number, check if it\'s in the map.',
    'If found, return true immediately.',
    'If you finish the loop, return false.',
  ],
}

export default exercise
```

Then update:
- `challenges/index.ts`: Add import and to export array
- `dependencies.ts`: Add to REQUIRES and EXERCISE_TITLES
- Map prerequisites: `['basics_24_maps', 'basics_16_for_loop']`

## Recommended Chains to Implement

Based on `leetcode-chains.md`, recommended order:

### Phase 1: Foundational Patterns (10-15 problems)
- ✅ Two Sum (1)
- ✅ Remove Duplicates (26)
- ✅ Valid Anagram (242)
- ✅ Reverse String (344)
- [ ] Contains Duplicate (217)
- [ ] Valid Parentheses (20)
- [ ] Merge Sorted Array (88)

### Phase 2: Arrays & Strings (15-20 problems)
- [ ] Best Time to Buy Stock (121)
- [ ] Longest Substring Without Repeating (3)
- [ ] 3Sum (15)
- [ ] Merge Intervals (56)

### Phase 3: Hash Maps & Sets (10-15 problems)
- [ ] Group Anagrams (49)
- [ ] Top K Frequent Elements (347)
- [ ] Intersection of Two Arrays (349)

### Phase 4: Two Pointers (10-15 problems)
- [ ] Valid Palindrome (125)
- [ ] Two Sum II (167)
- [ ] Container With Most Water (11)

### Phase 5: Stacks & Queues (8-12 problems)
- [ ] Daily Temperatures (739)
- [ ] Implement Queue using Stacks (232)
- [ ] Trapping Rain Water (42)

## Verifying Exercises

To verify a challenge exercise works:

```bash
# Use the Bun test extraction pattern (as documented in go-dojo conventions)
bun scripts/extract-go-test.ts src/renderer/src/exercises/challenges/arrays/lc_001_two_sum.ts
# This extracts solution/testCode to /tmp/gtest/ and runs go test
```

## Notes

- **Escaping:** Remember Go code in TS template literals needs proper escaping
  - Newlines: `\n` (not literal newlines)
  - Quotes: `\"` for escaped quotes
  - Template vars: `\${...}` for literal Go syntax (backslash first)

- **Test Quality:** Each challenge should have 5-8 test cases covering:
  - Basic happy path
  - Edge cases (empty, single element, duplicates)
  - Boundary conditions
  - Large inputs when relevant

- **Prerequisite Linking:** Ensure challenges only require basics exercises, not other challenges yet
  - This keeps the dependency graph clean
  - Once fundamentals are solid, chains naturally guide progression

## UI Integration

The ChallengesView component already supports:
- Filtering by category/difficulty
- Searching problems
- Tracking completion status
- Prerequisites locking (auto-implemented via dependencies.ts)

Just ensure challenges are loaded into the `problems` prop and they'll appear automatically.

## Future Enhancements

- [ ] Auto-generate challenge descriptions from LeetCode API
- [ ] Validate all tests pass with solution code
- [ ] Track solve time for performance metrics
- [ ] Create themed challenge packs (e.g., "Interview Prep", "Weekly Challenges")
- [ ] Add difficulty rating from community feedback
- [ ] Create alternative Go-idiomatic solutions (not just LeetCode solutions)
