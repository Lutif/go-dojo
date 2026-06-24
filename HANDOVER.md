# Problem Fixing Handover Guide

## Current State
- **Pass Rate:** 54% (369/685 problems)
- **Remaining:** 316 failures (all are logic/algorithm bugs)
- **Branch:** feat/problem-solutions-audit
- **Last commit:** analysis: 48/50 remaining failures are logic errors requiring algorithm fixes

## What's Been Done
✅ Separated 49 Go files from 6 TypeScript files
✅ Applied 60 aggressive solution-to-code replacements
✅ Added ListNode struct to 11 linked list problems
✅ Added deepEqualInt/Int2D helpers to 11 tree problems
✅ Updated problem_status.ts with accurate pass/fail lists

## Your Task
Fix remaining 316 problems **one at a time**, documenting progress.

## Process (CRITICAL - Follow Exactly)

### 1. Get the Failing Problem List
```bash
jq '.failed | sort' /tmp/go_only_results.json | head -50
```
This shows first 50 failures to work from.

### 2. For Each Problem

#### Step A: Extract Safely
Use the existing **test_go_only.js** pattern (it handles backtick-concat):
```javascript
// In a new file, e.g., fix_single.js:
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { execSync } from 'child_process';
import { join } from 'path';

const id = 'PROBLEM_ID_HERE';
const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const testDir = '/tmp/gtest_fix';

mkdirSync(testDir, { recursive: true });

// Find file containing this problem
const files = execSync(`grep -l "id: ['\\"]${id}['\\"]" ${dataDir}/problems_*.ts`, {
  encoding: 'utf8'
}).trim().split('\n').filter(Boolean);

const content = readFileSync(files[0], 'utf8');
const idIdx = content.indexOf(`'${id}'`);

// Extract code
const codeStart = content.indexOf('code: `', idIdx);
const codeEnd = content.indexOf('`', codeStart + 7);
const code = content.substring(codeStart + 7, codeEnd);

// Extract testCode
const testStart = content.indexOf('testCode: `', idIdx);
const testEnd = content.indexOf('`', testStart + 11);
const testCode = content.substring(testStart + 11, testEnd);

// Write to temp files
writeFileSync(`${testDir}/${id}.go`, code);
writeFileSync(`${testDir}/${id}_test.go`, testCode);
```

#### Step B: Test to Understand the Failure
```bash
cd /tmp/gtest_fix && go test ./PROBLEM_ID.go ./PROBLEM_ID_test.go -v
```

Capture the error output. Look for:
- **Assertion failure**: "got X, want Y" - algorithm bug
- **Index error**: boundary issue
- **Nil pointer**: missing nil check
- **Wrong return**: logic error in control flow

#### Step C: Read the Solution
In the source file, find the `solution:` field. Compare it to `code:` field to understand:
- What differs?
- Is solution actually correct?
- What logic is missing?

#### Step D: Fix in Source File
Edit `/Users/lutifali/code/learn/go-dojo/src/renderer/src/data/problems_*.ts` directly:
- Find the problem's `code: \`....\`` block
- Apply the fix
- Keep testCode unchanged unless it's broken too

**DO NOT** batch-edit multiple problems. Edit one, test one, commit one.

#### Step E: Test the Fix Locally
```bash
# Use the fix_single.js to re-extract and test
bun fix_single.js PROBLEM_ID
cd /tmp/gtest_fix && go test ./PROBLEM_ID.go ./PROBLEM_ID_test.go -v
```

Verify: "ok" in output = success.

#### Step F: Commit
```bash
git add src/renderer/src/data/problems_*.ts
git commit -m "fix: PROBLEM_ID - [brief description of what was wrong]"
```

### 3. Update Status Document
After every 5-10 fixes, update this file:

```bash
cat >> /tmp/fix_session.md << 'EOF'
## Fixed Problems
- lc_XXX: [what was wrong]
- lc_YYY: [what was wrong]

## Running Stats
- Tested: N / 316
- Pass Rate: X%
- Time: Yh Zm
EOF
```

### 4. Run Full Test (Every 20 Fixes)
```bash
# CAREFUL: Run ONCE, not in parallel
bun /Users/lutifali/code/learn/go-dojo/test_go_only.js > /tmp/latest_test.log 2>&1
# Monitor: tail -f /tmp/latest_test.log
# When done: jq '.stats' /tmp/go_only_results.json
```

Update `src/renderer/src/data/problem_status.ts` with new results:
```bash
bun /tmp/gen_status_54.js  # Update this script with new pass count
cp /tmp/new_problem_status_XX.ts src/renderer/src/data/problem_status.ts
git add problem_status.ts
git commit -m "audit: updated status - X/685 passing (Y%)"
```

## Important Constraints

### Memory
- ❌ DO NOT run multiple test processes in parallel
- ❌ DO NOT create large temp file arrays
- ✅ DELETE temp test files after each test
- ✅ Run comprehensive test only every 20 fixes

### Code Changes
- Fix ONE problem per commit
- Keep commits small and focused
- Include what was wrong in commit message
- Example: "fix: lc_123_problem_name - off-by-one in loop boundary"

### Testing
- Always test after fixing
- If test passes, move on
- If test still fails, investigate deeper or skip to next

## Files You'll Edit
- `src/renderer/src/data/problems_*.ts` (the problem implementations)
- `src/renderer/src/data/problem_status.ts` (update after 20 fixes)

## Expected Outcomes
- **Conservative estimate:** 60 fixes = 2-3 hours = +5-7% pass rate
- **Goal:** Get to 60%+ (400+/685 passing)

## Tools Already Created
```bash
/Users/lutifali/code/learn/go-dojo/test_go_only.js       # Comprehensive test runner
/Users/lutifali/code/learn/go-dojo/analyze_assertions.js # Analyze failures
```

Use these carefully, don't modify them.

## Success Criteria
1. ✅ Each fix tested individually
2. ✅ Commits are atomic (one problem per commit)
3. ✅ Status file updated every 20 fixes
4. ✅ No memory issues (monitor RAM)
5. ✅ Pass rate increases monotonically

## Questions to Ask Yourself When Stuck
1. Is the algorithm fundamentally wrong? (restart with fresh approach)
2. Is there an off-by-one error? (check loop boundaries)
3. Is there a nil pointer issue? (add nil checks)
4. Is the test expectation different from logic? (compare code vs test)
5. Is there a missing edge case? (check constraints in problem description)

---

**Good luck! Start with the first 10 problems, document patterns, then decide strategy for remaining 306.**
