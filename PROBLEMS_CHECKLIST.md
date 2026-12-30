# LeetCode Problems Evaluation Checklist

## Quality Standards for Each Problem

### 1. Description ✓
- [ ] Clear problem statement (2-3 sentences minimum)
- [ ] Real-world context or motivation
- [ ] **Example input/output with explanation**
- [ ] **Constraints listed** (array size, value ranges, time/space limits)
- [ ] At least one edge case mentioned
- Format: Markdown with backticks for code, code blocks for examples

### 2. Code Template ✓
- [ ] Proper Go function signature
- [ ] **Meaningful TODO comment** explaining the approach, not just "implement"
- [ ] Valid Go syntax (compiles)
- [ ] Placeholder return value (correct type, not random)
- [ ] Package/import declarations if needed

### 3. Test Code ✓
- [ ] **Minimum 3-4 test cases** (not just 1-2)
- [ ] **Edge cases covered**: empty input, single element, boundary values
- [ ] **Multiple scenarios**: best case, worst case, normal case
- [ ] Proper `testing.T` assertions with clear error messages
- [ ] Function table structure or clear test organization
- [ ] Each test has descriptive name or comment

### 4. Solution ✓
- [ ] **Full, working implementation** (not `/* impl */`)
- [ ] Solves the stated problem correctly
- [ ] Reasonable time/space complexity for the problem
- [ ] Clean, readable code
- [ ] Comments on tricky parts (e.g., "avoid integer overflow", "use reverse two-pointer")

### 5. Hints ✓
- [ ] **Exactly 2-3 hints** (not 1, not 5)
- [ ] **Progressive difficulty**: start broad, get specific
- [ ] Hint 1: High-level approach or data structure
- [ ] Hint 2: Algorithm technique or pattern
- [ ] Hint 3 (if needed): Implementation detail or optimization
- [ ] No hints are too obvious or trivial

### 6. Metadata ✓
- [ ] Unique `id` (format: `lc_XXX_problem_name`)
- [ ] Clear `title`
- [ ] Correct `category` (Arrays, Hashing, Strings, Linked Lists, Stacks, Binary Search, Trees, Graphs, DP, etc.)
- [ ] Appropriate `difficulty` (easy/medium/hard)
- [ ] Reasonable `order` (sequential)
- [ ] Accurate `tags` (2-4 tags)
- [ ] `acceptanceRate` and `totalAttempts` (realistic values)

### 7. Code Quality ✓
- [ ] No escaping errors in template literals
- [ ] Proper string handling (\n not n, \" not ", backticks concat)
- [ ] No syntax errors
- [ ] Consistent formatting

### 8. Prerequisites (Optional but Important) ✓
- [ ] `requires` array correctly lists dependent problems
- [ ] `relatedProblems` references similar problems

---

## Validation Checklist Before Adding to problems.ts

For each problem created:
- [ ] Passes own test cases
- [ ] All 8 sections complete
- [ ] No `/* impl */` placeholders
- [ ] Minimum 3 test cases
- [ ] Minimum 2-3 hints
- [ ] Description includes examples and constraints
- [ ] Follows Two Sum as quality standard

---

## Current Progress
- **Done**: 20 problems (Two Sum through Binary Search)
- **Remaining**: 80 problems
- **Target**: 100 total
