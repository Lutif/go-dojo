#!/usr/bin/env bun
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const testDir = '/tmp/gtest_analyze';

mkdirSync(testDir, { recursive: true });

// Get failures from comprehensive results
const results = JSON.parse(readFileSync('/tmp/comprehensive_results.json', 'utf8'));
const failedProblems = results.failed.slice(0, 30); // Sample first 30 failures

const analysis = { failures: [] };

console.log(`Analyzing ${failedProblems.length} failure patterns...\n`);

for (const problemId of failedProblems) {
  // Find problem in files
  const files = execSync(`grep -l "id: ['\\\"]${problemId}['\\\"]" /Users/lutifali/code/learn/go-dojo/src/renderer/src/data/problems_*.ts 2>/dev/null || true`, {
    encoding: 'utf8'
  }).trim().split('\n').filter(Boolean);

  if (files.length === 0) {
    analysis.failures.push({ id: problemId, error: 'not_found' });
    continue;
  }

  const file = files[0];
  const content = readFileSync(file, 'utf8');

  // Extract code and testCode
  const idIdx = content.indexOf(`'${problemId}'`) || content.indexOf(`"${problemId}"`);
  if (idIdx === -1) continue;

  const codeStart = content.indexOf('code: `', idIdx);
  const codeEnd = content.indexOf('`', codeStart + 7);
  const code = codeStart >= 0 && codeEnd > codeStart ? content.substring(codeStart + 7, codeEnd) : '';

  const testStart = content.indexOf('testCode: `', idIdx);
  const testEnd = content.indexOf('`', testStart + 11);
  const testCode = testStart >= 0 && testEnd > testStart ? content.substring(testStart + 11, testEnd) : '';

  if (!code || !testCode) {
    analysis.failures.push({ id: problemId, error: 'extraction_failed' });
    continue;
  }

  // Try to run test and capture error
  const tempGo = join(testDir, `${problemId}.go`);
  const tempTest = join(testDir, `${problemId}_test.go`);

  try {
    writeFileSync(tempGo, code);
    writeFileSync(tempTest, testCode);

    let output = '';
    try {
      output = execSync(`cd ${testDir} && go test ./${problemId}.go ./${problemId}_test.go -v 2>&1`, {
        encoding: 'utf8',
        maxBuffer: 1024 * 1024
      });
    } catch (e) {
      output = e.toString();
    }

    // Categorize error
    let errorType = 'unknown';
    let errorMsg = '';

    if (output.includes('undefined')) {
      errorType = 'undefined_function';
      const match = output.match(/undefined: (\w+)/);
      errorMsg = match ? match[1] : 'unknown function';
    } else if (output.includes('type mismatch') || output.includes('cannot use')) {
      errorType = 'type_mismatch';
      const lines = output.split('\n');
      errorMsg = lines.find(l => l.includes('cannot use')) || 'type mismatch';
    } else if (output.includes('syntax error')) {
      errorType = 'syntax_error';
      errorMsg = output.split('\n').find(l => l.includes('syntax')) || '';
    } else if (output.includes('no test files')) {
      errorType = 'no_test';
    } else if (output.includes('FAIL')) {
      errorType = 'test_failure';
      const lines = output.split('\n');
      errorMsg = lines.find(l => l.includes('want') || l.includes('got')) || '';
    }

    analysis.failures.push({
      id: problemId,
      error: errorType,
      details: errorMsg.substring(0, 80)
    });

    // Cleanup
    try { require('fs').rmSync(tempGo); } catch (e) {}
    try { require('fs').rmSync(tempTest); } catch (e) {}
  } catch (e) {
    analysis.failures.push({ id: problemId, error: 'test_error', details: e.toString().substring(0, 60) });
  }
}

// Categorize by error type
const byType = {};
analysis.failures.forEach(f => {
  if (!byType[f.error]) byType[f.error] = [];
  byType[f.error].push(f.id);
});

console.log('\n📊 Error Pattern Analysis:\n');
Object.entries(byType).forEach(([type, problems]) => {
  console.log(`${type}: ${problems.length}`);
  console.log(`  ${problems.slice(0, 3).join(', ')}${problems.length > 3 ? ', ...' : ''}\n`);
});

writeFileSync('/tmp/failure_analysis.json', JSON.stringify(analysis, null, 2));
console.log('✓ Full analysis saved to /tmp/failure_analysis.json');
