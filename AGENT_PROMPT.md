# Agent Handoff Prompt

Copy and paste this entire message to an agent to continue the work:

---

## Task: Fix Remaining 316 Go Problem Solutions (One-by-One)

You're taking over a problem-fixing initiative on the go-dojo project. **Current state: 54% pass rate (369/685 problems).**

### What's Already Done
- Separated 49 Go-only files from 6 TypeScript files
- Fixed structural issues (added ListNode, deepEqual helpers)
- Applied bulk solution replacements
- Identified remaining 316 failures as logic/algorithm bugs
- Created detailed handover guide

### Your Task
Fix remaining **316 problems** one at a time. Each fix:
1. Extract the problem code safely
2. Test it to understand the failure
3. Analyze what's wrong
4. Fix it in the source file
5. Test again to verify
6. Commit atomically (one problem per commit)
7. Update status document every 20 fixes

### Critical Files
- **Handover guide:** `/Users/lutifali/code/learn/go-dojo/HANDOVER.md` — Read this FIRST
- **Current status:** `/tmp/go_only_results.json` — Shows which problems pass/fail
- **Problem source:** `src/renderer/src/data/problems_*.ts` — Edit these files
- **Status tracker:** `src/renderer/src/data/problem_status.ts` — Update after every 20 fixes
- **Test runner:** `/Users/lutifali/code/learn/go-dojo/test_go_only.js` — Use carefully, not in parallel

### Memory Warning
Previous work hit 277GB memory spike. **CRITICAL CONSTRAINTS:**
- Never run multiple test processes in parallel
- Never create large background operations
- Run comprehensive tests (test_go_only.js) only every 20 fixes
- Monitor RAM usage constantly
- Clean up /tmp/gtest_* directories after each test

### Expected Work
- Fix 1 problem: 15-30 mins (extract → debug → fix → test → commit)
- After 10 fixes: document patterns
- After 20 fixes: run comprehensive test, update status file
- Goal: Reach 60%+ pass rate (400+/685)

### Success Metrics
✅ Each fix tested individually before commit
✅ One commit per problem (atomic changes)
✅ Status file updated every 20 fixes
✅ No memory issues
✅ Pass rate increases

### Start Here
1. Read `/Users/lutifali/code/learn/go-dojo/HANDOVER.md` completely
2. Look at first 5 failures: `jq '.failed[0:5]' /tmp/go_only_results.json`
3. Pick the first one
4. Follow the process in HANDOVER.md step by step
5. When stuck, consult the "Questions to Ask Yourself" section

### Branch
- Working on: `feat/problem-solutions-audit`
- Will merge to: `master` (once complete or at desired pass rate)

### Do NOT
- ❌ Run tests in parallel
- ❌ Create large temp arrays in memory
- ❌ Batch-edit multiple problems without testing each
- ❌ Ignore the escaping gotchas (see HANDOVER.md)
- ❌ Skip documentation/commits

### Do This
- ✅ Work methodically (one problem = one cycle)
- ✅ Test each fix before moving on
- ✅ Commit atomically with clear messages
- ✅ Document progress every 10 fixes
- ✅ Monitor memory and system resources

---

**Good luck! Start with the first problem and follow HANDOVER.md exactly.**
