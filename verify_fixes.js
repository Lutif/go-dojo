#!/usr/bin/env bun
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const testDir = '/tmp/gtest';
const files = readdirSync(dataDir).filter(
  f => f.startsWith('problems_') && f.endsWith('.ts') && !f.includes('_audit')
);

const results = { passed: [], failed: [], error: [] };
let tested = 0;

// Ensure test dir exists
mkdirSync(testDir, { recursive: true });

console.log(`Verifying fixed problems across ${files.length} files...\n`);

for (const file of files) {
  const content = readFileSync(join(dataDir, file), 'utf8');

  // Extract all problem objects
  const idMatches = content.match(/id:\s*['"]([^'"]+)['"]/g) || [];

  for (const idMatch of idMatches) {
    const id = idMatch.replace(/id:\s*['"]([^'"]+)['"]/, '$1');

    // Find this problem's code and testCode
    const problemStart = content.indexOf(`id: '${id}'`) || content.indexOf(`id: "${id}"`);
    if (problemStart === -1) continue;

    // Find code section
    const codeStart = content.indexOf('code: `', problemStart);
    const codeEnd = content.indexOf('`', codeStart + 7);
    const code = content.substring(codeStart + 7, codeEnd);

    // Find testCode section
    const testStart = content.indexOf('testCode: `', problemStart);
    if (testStart === -1) continue;
    const testEnd = content.indexOf('`', testStart + 11);
    const testCode = content.substring(testStart + 11, testEnd);

    if (!code || !testCode) continue;

    tested++;

    // Write to temp files
    const tempGo = join(testDir, `${id}.go`);
    const tempTest = join(testDir, `${id}_test.go`);

    try {
      writeFileSync(tempGo, code);
      writeFileSync(tempTest, testCode);

      // Run go test
      const output = execSync(`cd ${testDir} && go test -run Test${id.replace(/_/g, '')} -v 2>&1 || true`, {
        encoding: 'utf8',
        maxBuffer: 1024 * 1024 * 10
      });

      if (output.includes('PASS') || output.includes('ok')) {
        results.passed.push(id);
      } else if (output.includes('FAIL') || output.includes('fail')) {
        results.failed.push({ id, reason: 'test_failed' });
      } else {
        results.error.push({ id, reason: 'unknown_error' });
      }

      // Cleanup
      try {
        rmSync(tempGo);
        rmSync(tempTest);
      } catch (e) {
        // ignore cleanup errors
      }

      if (tested % 50 === 0) {
        console.log(`  Tested ${tested} problems... (${results.passed.length} passed)`);
      }
    } catch (e) {
      results.error.push({ id, reason: 'extraction_error' });
    }
  }
}

console.log(`\n✅ Verification Complete`);
console.log(`   Passed: ${results.passed.length}`);
console.log(`   Failed: ${results.failed.length}`);
console.log(`   Error:  ${results.error.length}`);
console.log(`   Total:  ${tested}`);

if (results.failed.length > 0 && results.failed.length <= 20) {
  console.log('\nFailed tests:');
  results.failed.forEach(f => console.log(`  - ${f.id}`));
}

// Save results
writeFileSync('/tmp/verify_results.json', JSON.stringify(results, null, 2));
console.log('\nResults saved to /tmp/verify_results.json');
