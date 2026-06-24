#!/usr/bin/env bun
import { readFileSync, readdirSync, mkdirSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const testDir = '/tmp/gtest_go_only';

mkdirSync(testDir, { recursive: true });

// Go-only problem files (exclude TS files)
const goFiles = [
  'problems_advanced_binary_search_536_550.ts',
  'problems_advanced_dp_416_430.ts',
  'problems_advanced_geometry_896_910.ts',
  'problems_advanced_hash_tables_521_535.ts',
  'problems_advanced_heap_656_670.ts',
  'problems_advanced_recursion_611_625.ts',
  'problems_advanced_sliding_window_566_580.ts',
  'problems_advanced_sorting_596_610.ts',
  'problems_advanced_stack_queue_581_595.ts',
  'problems_advanced_synthesis_836_850.ts',
  'problems_advanced_trees_446_460.ts',
  'problems_advanced_two_pointers_551_565.ts',
  'problems_advanced_union_find_641_655.ts',
  'problems_array_matrix_advanced_941_955.ts',
  'problems_bit_101_115.ts',
  'problems_bit_manipulation_advanced_926_940.ts',
  'problems_capstone_986_1000.ts',
  'problems_combinatorics_476_490.ts',
  'problems_concurrency_866_880.ts',
  'problems_dp_176_190.ts',
  'problems_dp_71_85.ts',
  'problems_fenwick_tree_626_640.ts',
  'problems_graph_coloring_701_715.ts',
  'problems_grid_dp_761_775.ts',
  'problems_heap_236_250.ts',
  'problems_linked_list_advanced_971_985.ts',
  'problems_linked_lists_506_520.ts',
  'problems_math_number_theory_461_475.ts',
  'problems_miscellaneous_hard_911_925.ts',
  'problems_mock_interview_easy_791_805.ts',
  'problems_mock_interview_hard_821_835.ts',
  'problems_mock_interview_medium_806_820.ts',
  'problems_number_theory_776_790.ts',
  'problems_recursion_backtracking_251_265.ts',
  'problems_shortest_path_advanced_716_730.ts',
  'problems_sliding_window_251_310.ts',
  'problems_string_advanced_956_970.ts',
  'problems_string_dp_746_760.ts',
  'problems_string_pattern_matching_491_505.ts',
  'problems_strings_116_130.ts',
  'problems_strings_386_400_advanced.ts',
  'problems_topological_sort_671_685.ts',
  'problems_tree_dp_731_745.ts',
  'problems_trees_146_160.ts',
  'problems_trees_41_55.ts',
  'problems_trie_266_280.ts'
];

console.log(`📋 Testing ${goFiles.length} Go problem files\n`);

// Initialize go module
try {
  execSync(`cd ${testDir} && go mod init test 2>&1`, { encoding: 'utf8' });
} catch (e) {}

const results = { passed: [], failed: [] };
let tested = 0;

for (const file of goFiles) {
  const filePath = join(dataDir, file);
  if (!readdirSync(dataDir).includes(file)) continue;

  const content = readFileSync(filePath, 'utf8');
  const idMatches = content.match(/id:\s*['"]([^'"]+)['"]/g) || [];

  for (const idMatch of idMatches) {
    const id = idMatch.replace(/id:\s*['"]([^'"]+)['"]/, '$1');

    const idIdx = content.indexOf(`'${id}'`) || content.indexOf(`"${id}"`);
    const codeStart = content.indexOf('code: `', idIdx);
    const codeEnd = content.indexOf('`', codeStart + 7);
    const code = codeStart >= 0 ? content.substring(codeStart + 7, codeEnd) : '';

    const testStart = content.indexOf('testCode: `', idIdx);
    const testEnd = content.indexOf('`', testStart + 11);
    const testCode = testStart >= 0 ? content.substring(testStart + 11, testEnd) : '';

    if (!code || !code.includes('package main') || !testCode) continue;

    tested++;

    const tempGo = join(testDir, `${id}.go`);
    const tempTest = join(testDir, `${id}_test.go`);

    try {
      require('fs').writeFileSync(tempGo, code);
      require('fs').writeFileSync(tempTest, testCode);

      let passed = false;
      try {
        const output = execSync(`cd ${testDir} && go test ./${id}.go ./${id}_test.go -v -timeout 2s 2>&1`, {
          encoding: 'utf8',
          maxBuffer: 1024 * 1024
        });
        passed = output.includes('ok') || output.includes('PASS');
      } catch (e) {
        const output = e.toString();
        passed = output.includes('ok') || output.includes('PASS');
      }

      if (passed) {
        results.passed.push(id);
      } else {
        results.failed.push(id);
      }

      try { require('fs').rmSync(tempGo); } catch (e) {}
      try { require('fs').rmSync(tempTest); } catch (e) {}

      if (tested % 50 === 0) {
        const rate = Math.round(results.passed.length / tested * 100);
        process.stdout.write(`\r✓ Tested ${tested}... (${rate}% pass)`);
      }
    } catch (e) {
      try { require('fs').rmSync(tempGo); } catch (e) {}
      try { require('fs').rmSync(tempTest); } catch (e) {}
    }
  }
}

console.log(`\n\n✅ Go-Only Test Results:`);
console.log(`   Passed: ${results.passed.length}/${tested}`);
console.log(`   Failed: ${results.failed.length}/${tested}`);
console.log(`   Pass Rate: ${Math.round(results.passed.length / tested * 100)}%`);

require('fs').writeFileSync('/tmp/go_only_results.json', JSON.stringify({
  passed: results.passed.sort(),
  failed: results.failed.sort(),
  stats: { tested, passed: results.passed.length, passRate: Math.round(results.passed.length / tested * 100) }
}, null, 2));

console.log(`\n✓ Results saved to /tmp/go_only_results.json`);
