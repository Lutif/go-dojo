#!/usr/bin/env bun
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const testDir = '/tmp/gtest_analyze_100';

mkdirSync(testDir, { recursive: true });

// Get 100 failures from test results
let failedProblems = [];
try {
  const results = JSON.parse(readFileSync('/tmp/go_only_results.json', 'utf8'));
  failedProblems = results.failed.slice(0, 100);
} catch (e) {
  console.error('Could not load test results');
  process.exit(1);
}

const analysis = { failures: [], patterns: {} };
const errorCounts = {};

console.log(`📊 Analyzing ${failedProblems.length} failures for patterns...\n`);

for (let idx = 0; idx < failedProblems.length; idx++) {
  const problemId = failedProblems[idx];

  // Find problem in files
  const files = execSync(`grep -l "id: ['\\\"]${problemId}['\\\"]" /Users/lutifali/code/learn/go-dojo/src/renderer/src/data/problems_*.ts 2>/dev/null || true`, {
    encoding: 'utf8'
  }).trim().split('\n').filter(Boolean);

  if (files.length === 0) continue;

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

  if (!code || !testCode) continue;

  // Try to run test
  const tempGo = join(testDir, `${problemId}.go`);
  const tempTest = join(testDir, `${problemId}_test.go`);

  try {
    writeFileSync(tempGo, code);
    writeFileSync(tempTest, testCode);

    let output = '';
    try {
      output = execSync(`cd ${testDir} && go test ./${problemId}.go ./${problemId}_test.go -v 2>&1`, {
        encoding: 'utf8',
        maxBuffer: 2 * 1024 * 1024,
        timeout: 5000
      });
    } catch (e) {
      output = e.stdout || e.toString();
    }

    // Extract error info
    let errorType = 'unknown';
    let errorMsg = '';
    let pattern = '';

    if (output.includes('undefined:')) {
      errorType = 'undefined';
      const match = output.match(/undefined:\s*(\w+)/);
      pattern = match ? match[1] : 'unknown';
    } else if (output.includes('cannot use')) {
      errorType = 'type_error';
      const match = output.match(/cannot use\s+([^\n]+)/);
      pattern = match ? match[1].substring(0, 50) : '';
    } else if (output.includes('syntax error')) {
      errorType = 'syntax';
      pattern = 'syntax_error';
    } else if (output.includes('FAIL')) {
      errorType = 'assertion';
      // Try to extract what failed
      const lines = output.split('\n');
      const failLine = lines.find(l => l.includes('---') || l.includes('Expected') || l.includes('want'));
      if (failLine) {
        pattern = failLine.substring(0, 80);
      } else {
        pattern = 'test_failed';
      }
    } else if (output.includes('ok')) {
      errorType = 'passed';
    }

    if (!errorCounts[errorType]) errorCounts[errorType] = 0;
    errorCounts[errorType]++;

    if (!analysis.patterns[pattern]) {
      analysis.patterns[pattern] = [];
    }
    analysis.patterns[pattern].push(problemId);

    analysis.failures.push({
      id: problemId,
      errorType,
      pattern,
      codeHasStub: code.includes('// TODO'),
      codeLength: code.length,
      file: file.split('/').pop()
    });

    try { require('fs').rmSync(tempGo); } catch (e) {}
    try { require('fs').rmSync(tempTest); } catch (e) {}

    if ((idx + 1) % 10 === 0) {
      process.stdout.write(`\r✓ Analyzed ${idx + 1}/${failedProblems.length}...`);
    }
  } catch (e) {
    // Skip on error
  }
}

console.log(`\n\n📈 Error Type Distribution:\n`);
Object.entries(errorCounts).sort((a, b) => b[1] - a[1]).forEach(([type, count]) => {
  console.log(`  ${type}: ${count}`);
});

console.log(`\n📋 Top 10 Failure Patterns:\n`);
Object.entries(analysis.patterns)
  .sort((a, b) => b[1].length - a[1].length)
  .slice(0, 10)
  .forEach(([pattern, ids]) => {
    console.log(`  ${ids.length}x: ${pattern.substring(0, 70)}`);
    console.log(`     Examples: ${ids.slice(0, 2).join(', ')}`);
  });

writeFileSync('/tmp/analysis_100.json', JSON.stringify({
  errorCounts,
  failureCount: analysis.failures.length,
  patterns: analysis.patterns,
  failures: analysis.failures.slice(0, 50)  // Keep first 50 for details
}, null, 2));

console.log('\n✓ Full analysis saved to /tmp/analysis_100.json');
