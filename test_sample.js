#!/usr/bin/env bun
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const testDir = '/tmp/gtest';

// Sample problems from different files to test
const testProblems = [
  { file: 'problems_dp_71_85.ts', id: 'lc_322_coin_change' },
  { file: 'problems_dp_71_85.ts', id: 'lc_518_coin_change_ii' },
  { file: 'problems_advanced_geometry_896_910.ts', id: 'lc_896_line_intersection' },
  { file: 'problems_advanced_geometry_896_910.ts', id: 'lc_898_point_in_polygon' },
  { file: 'problems_linked_list_advanced_971_985.ts', id: 'lc_971_merge_k_sorted_lists' },
  { file: 'problems_string_pattern_matching_491_505.ts', id: 'lc_491_wildcard_matching' },
];

mkdirSync(testDir, { recursive: true });

const results = { passed: [], failed: [] };

console.log(`Testing ${testProblems.length} sample problems...\n`);

testProblems.forEach(({ file, id }) => {
  const content = readFileSync(join(dataDir, file), 'utf8');

  // Extract code and testCode for this problem
  const idIdx = content.indexOf(`id: '${id}'`) || content.indexOf(`id: "${id}"`);
  if (idIdx === -1) {
    console.log(`❌ ${id}: Not found in file`);
    results.failed.push(id);
    return;
  }

  // Find code section
  const codeStart = content.indexOf('code: `', idIdx);
  const codeEnd = content.indexOf('`', codeStart + 7);
  const code = content.substring(codeStart + 7, codeEnd);

  // Find testCode section
  const testStart = content.indexOf('testCode: `', idIdx);
  const testEnd = content.indexOf('`', testStart + 11);
  const testCode = content.substring(testStart + 11, testEnd);

  if (!code || !testCode) {
    console.log(`❌ ${id}: Failed to extract code/test`);
    results.failed.push(id);
    return;
  }

  // Write to temp files
  const tempGo = join(testDir, `${id}.go`);
  const tempTest = join(testDir, `${id}_test.go`);

  try {
    writeFileSync(tempGo, code);
    writeFileSync(tempTest, testCode);

    // Run go test
    const output = execSync(`cd ${testDir} && go test -run Test -v 2>&1 || true`, {
      encoding: 'utf8',
      maxBuffer: 1024 * 1024
    });

    // Clean up
    try { rmSync(tempGo); } catch (e) {}
    try { rmSync(tempTest); } catch (e) {}

    if (output.includes('ok') || output.includes('PASS')) {
      console.log(`✅ ${id}: PASS`);
      results.passed.push(id);
    } else {
      console.log(`❌ ${id}: FAIL`);
      results.failed.push(id);
      // Show error snippet
      const lines = output.split('\n');
      const errorIdx = lines.findIndex(l => l.includes('FAIL') || l.includes('error'));
      if (errorIdx > 0) {
        console.log(`   ${lines[errorIdx].substring(0, 80)}`);
      }
    }
  } catch (e) {
    console.log(`❌ ${id}: ERROR - ${e.message.substring(0, 60)}`);
    results.failed.push(id);
    try { rmSync(tempGo); } catch (e) {}
    try { rmSync(tempTest); } catch (e) {}
  }
});

console.log(`\n📊 Sample Results:`);
console.log(`   Passed: ${results.passed.length}/${testProblems.length}`);
console.log(`   Pass Rate: ${Math.round(results.passed.length / testProblems.length * 100)}%`);

writeFileSync('/tmp/sample_results.json', JSON.stringify(results, null, 2));
