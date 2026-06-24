#!/usr/bin/env bun
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const testDir = '/tmp/gtest_comprehensive';

mkdirSync(testDir, { recursive: true });

// Initialize go module
try {
  execSync(`cd ${testDir} && rm -f go.mod go.sum && go mod init test 2>&1`, { encoding: 'utf8' });
} catch (e) {
  // ignore if already initialized
}

const results = { passed: [], failed: [], error: [] };
let tested = 0;

console.log('🧪 Comprehensive Problem Testing\n');

// Get all problem files
const fs = require('fs');
const files = fs.readdirSync(dataDir).filter(
  f => f.startsWith('problems_') && f.endsWith('.ts') && !f.includes('_audit')
);

for (const file of files) {
  const content = readFileSync(join(dataDir, file), 'utf8');

  // Extract all problem IDs from this file
  const idMatches = content.match(/id:\s*['"]([^'"]+)['"]/g) || [];

  for (const idMatch of idMatches) {
    const id = idMatch.replace(/id:\s*['"]([^'"]+)['"]/, '$1');

    // Find problem boundaries
    const idIdx = content.indexOf(`'${id}'`) || content.indexOf(`"${id}"`);
    if (idIdx === -1) continue;

    // Find next problem (next "id:") or end of file
    const nextIdIdx = content.indexOf('id:', idIdx + 1);
    const problemEnd = nextIdIdx === -1 ? content.length : nextIdIdx;
    const problemStr = content.substring(idIdx, problemEnd);

    // Extract code
    const codeStart = problemStr.indexOf('code: `');
    if (codeStart === -1) continue;
    const codeEnd = problemStr.indexOf('`', codeStart + 7);
    const code = problemStr.substring(codeStart + 7, codeEnd);

    // Extract testCode
    const testStart = problemStr.indexOf('testCode: `');
    if (testStart === -1) continue;
    const testEnd = problemStr.indexOf('`', testStart + 11);
    const testCode = problemStr.substring(testStart + 11, testEnd);

    if (!code.trim() || !testCode.trim()) {
      results.error.push({ id, reason: 'empty_code_or_test' });
      continue;
    }

    tested++;

    // Write to temp files
    const tempGo = join(testDir, `${id}.go`);
    const tempTest = join(testDir, `${id}_test.go`);

    try {
      writeFileSync(tempGo, code);
      writeFileSync(tempTest, testCode);

      // Run go test with a timeout
      let passed = false;
      try {
        const output = execSync(`cd ${testDir} && go test ./${id}.go ./${id}_test.go -v -timeout 5s 2>&1`, {
          encoding: 'utf8',
          maxBuffer: 1024 * 1024 * 10,
          stdio: ['pipe', 'pipe', 'pipe']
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

      // Cleanup
      try { rmSync(tempGo); } catch (e) {}
      try { rmSync(tempTest); } catch (e) {}

      // Progress indicator every 50 problems
      if (tested % 50 === 0) {
        const passRate = Math.round(results.passed.length / tested * 100);
        process.stdout.write(`\r✓ Tested ${tested}... (${passRate}% pass rate)`);
      }
    } catch (e) {
      results.error.push({ id, reason: 'test_error' });
      try { rmSync(tempGo); } catch (e) {}
      try { rmSync(tempTest); } catch (e) {}
    }
  }
}

console.log(`\n\n📊 FINAL RESULTS`);
console.log(`   Passed: ${results.passed.length}/${tested}`);
console.log(`   Failed: ${results.failed.length}/${tested}`);
console.log(`   Error:  ${results.error.length}/${tested}`);
console.log(`   Pass Rate: ${Math.round(results.passed.length / tested * 100)}%`);

// Save detailed results
writeFileSync('/tmp/comprehensive_results.json', JSON.stringify({
  summary: {
    passed: results.passed.length,
    failed: results.failed.length,
    error: results.error.length,
    total: tested,
    passRate: Math.round(results.passed.length / tested * 100)
  },
  passed: results.passed.sort(),
  failed: results.failed.sort(),
  errors: results.error
}, null, 2));

console.log('\n✓ Results saved to /tmp/comprehensive_results.json');

// Show some failed examples
if (results.failed.length > 0) {
  console.log(`\nFirst 10 failed problems:`);
  results.failed.slice(0, 10).forEach(id => console.log(`  - ${id}`));
}
