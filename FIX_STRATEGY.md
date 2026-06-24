# Comprehensive Fix Strategy for Remaining 309 Problems

## Session 1 Completed (7 fixes)
1. ✅ adv_string_boyer_moore - Infinite loop fix
2. ✅ adv_string_interleaving_strings - Test expectation fix
3. ✅ adv_string_longest_substring_distinct - Test expectation fix
4. ✅ adv_string_rabin_karp - Rolling hash formula fix
5. ✅ lc_108_convert_sorted_array_to_bst - Add TreeNode struct
6. ✅ lc_257_binary_tree_paths - Add helpers and fix type conversion
7. ✅ lc_226_invert_tree - Fix test traversal order (preorder→levelorder)

**Current status:** 376/685 passing (54.9%)

---

## Categorized Remaining Problems

### Category A: Missing Struct/Helper Definitions (~30 problems, 30 min)
**Symptoms:** Compile error with "undefined: TreeNode", "undefined: deepEqualStr", etc.
**Solution:** Add struct definition or helper function to code/testCode blocks

**Known Problems Needing Fixes:**
- Tree problems (check for `undefined: TreeNode`)
- Test utilities (check for `undefined: deepEqualStr`, `deepEqualInt`, `deepEqualInt2D`)

**Quick Fix Script Template:**
```bash
# Find all compile errors
for file in src/renderer/src/data/problems*.ts; do
  cd /tmp && bun fix_single.js <problem_id> 2>&1 | grep "undefined:" && echo "$file"
done
```

### Category B: Test Case Expected Value Errors (~15 problems, 20 min)
**Symptoms:** Algorithm returns correct value, test assertion fails (got X, want Y)
**Detection:** Run test, see "got [X], want [Y]" with algorithm logic seeming sound

**Known Examples:**
- Traversal order mismatch (preorder vs level-order vs inorder)
- Off-by-one index errors  
- Incorrect expected outputs in test case setup

**Verification Method:**
1. Manually trace algorithm logic
2. Verify expected output makes sense for input
3. Check if test is checking correct property (e.g., palindrome validation)
4. Fix test case, not algorithm

### Category C: Type/Conversion Errors (~8 problems, 30 min)
**Symptoms:** Wrong string output or character handling
**Examples:**
- `string(rune(intVal))` should be `strconv.Itoa(intVal)`
- Missing imports (strconv, fmt)
- Type mismatches in operations

**Quick Fix Pattern:**
```bash
grep -r "string(rune(" src/renderer/src/data/ | wc -l  # Find all occurrences
```

### Category D: Algorithm Logic Bugs - String Matching (~10 problems, 2 hours)
**Symptoms:** Returns empty, wrong count, timeout, or incorrect results for pattern matching
**Affected:** Boyer-Moore, KMP, Rabin-Karp, Z-Algorithm, Regex matching

**Common Issues:**
- Infinite loops from shift=0
- Incorrect hash calculations
- Wrong LPS/bad character table computation
- State machine logic errors

**Fix Approach:**
1. Trace algorithm with small example
2. Check initialization (base cases, tables)
3. Verify loop conditions and termination
4. Validate state transitions

### Category E: Algorithm Logic Bugs - Dynamic Programming (~80 problems, 4+ hours)
**Symptoms:** Returns wrong value, wrong state transitions, missing cases

**Common Issues:**
- Wrong DP state initialization
- Missing base cases
- Incorrect recurrence relation
- State access out of bounds

**Affected Categories:**
- Stock trading (buy/sell with cooldown, transaction limits)
- House robber (variants)
- Merge stones
- Cutting problems (cut wood, paint house, etc.)
- Partition problems

### Category F: Tree/Graph Structure Bugs (~30 problems, 3+ hours)
**Symptoms:** Returns empty results, wrong structure, missing nodes

**Common Issues:**
- Trie construction errors
- Tree node wiring wrong
- Graph traversal missing nodes
- Path construction incomplete

**Affected:**
- Word search (LC 212)
- Trie problems (LC 208, etc.)
- Tree problems (LC 1110, LC 1367, etc.)

### Category G: Heap/Priority Queue Issues (~5 problems, 1 hour)
**Symptoms:** Wrong ordering, wrong k-th element, wrong median
- Median finder (LC 295)
- Top K frequent elements (LC 347)
- Sliding window maximum (LC 239)

**Common Issues:**
- Heap not maintaining invariant
- Wrong comparison operator
- Missing heap operation

### Category H: Concurrency/Goroutine Issues (~5 problems, 2+ hours)
**Symptoms:** Race conditions, deadlock, wrong synchronization
- Requires careful review of channel operations
- May need buffer size adjustments
- May need additional synchronization

---

## Recommended Fix Sequence

### Phase 1: Quick Wins (1 hour, +10-15 problems)
```
1. Category A: Missing definitions (30 min)
   - Add TreeNode to all tree problems
   - Add helper functions to test code
   
2. Category B: Test expectations (20 min)
   - Review flagged test cases
   - Fix expected values or traversal order
   
3. Category C: Type conversions (10 min)
   - Fix rune/string issues
   - Add missing imports
```

### Phase 2: String Algorithms (2 hours, +8-10 problems)
```
1. Verify all pattern matching algorithms
2. Check hash calculations
3. Test shift logic and loop conditions
4. Fix specific algorithm bugs one by one
```

### Phase 3: DP Algorithms (3-5 hours, +30-40 problems)
```
1. Start with simpler DP (stock trading)
2. Move to complex DP (merge stones, partitioning)
3. Review state transitions carefully
4. Test with multiple examples
```

### Phase 4: Structure Bugs (3+ hours, +20-30 problems)
```
1. Word search and Trie problems
2. Graph traversal issues
3. Tree construction bugs
```

### Phase 5: Remaining (2+ hours, +10-20 problems)
```
1. Heap/PQ issues
2. Concurrency problems
3. Edge cases and corner scenarios
```

---

## Testing Workflow

### Individual Problem Testing
```bash
# Extract and test single problem
cd /tmp && bun fix_single.js <problem_id>

# Verify output ends with PASS or FAIL
```

### Batch Testing After Fixes
```bash
# Run full test suite (takes ~5-10 min)
cd /Users/lutifali/code/learn/go-dojo
bun test_go_only.js

# Check current stats
jq '.stats' /tmp/go_only_results.json

# View pass/fail lists
jq '.passed | length' /tmp/go_only_results.json
jq '.failed | length' /tmp/go_only_results.json
```

### Tracking Progress
```bash
# After each 5-10 fixes
git log --oneline | head -20  # View recent commits
git diff HEAD~10..HEAD  # See all changes in last 10 commits
```

---

## Common Debugging Techniques

### 1. Trace Small Example
- Write test input to file
- Run algorithm step by step
- Compare to expected output

### 2. Check Initialization
- Are base cases correct?
- Are arrays/maps properly sized?
- Are pointers properly initialized?

### 3. Verify Invariants
- Loop conditions
- State machine transitions
- Termination conditions

### 4. Add Debug Output
```go
// Temporary logging during debug
fmt.Printf("At step %d: value=%v, state=%v\n", i, val, state)
```

### 5. Compare with Solution
- Solution field has correct implementation
- Use as reference for what should happen
- Don't copy blindly - understand why it differs

---

## Commit Message Guidelines

```bash
git commit -m "fix: <problem_id> - <type> - <brief description>"
```

Examples:
- `fix: lc_257 - type-conversion - use strconv.Itoa instead of string(rune())`
- `fix: adv_rabin_karp - algorithm - correct rolling hash update formula`
- `fix: lc_226 - test - change preorder to level-order traversal`
- `fix: lc_108 - missing-struct - add TreeNode definition`

---

## Notes for Next Session

- Focus on Phase 1 first (quick wins)
- Use patterns to batch-fix similar problems
- Run full test every 20 fixes to verify progress
- Don't get stuck on hard problems - move to next category
- Goal: Reach 60% (410+/685) by end of next session

Current velocity: ~7 fixes/hour
Estimated time to 60%: 6-8 hours of focused work
