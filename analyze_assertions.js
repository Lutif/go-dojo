#!/usr/bin/env bun
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const testDir = '/tmp/gtest_assertions';

mkdirSync(testDir, { recursive: true });

// Get 50 failures from test results
let failedProblems = [];
try {
  const results = JSON.parse(readFileSync('/tmp/go_only_results.json', 'utf8'));
  failedProblems = results.failed.slice(0, 50);
} catch (e) {
  console.error('Could not load test results');
  process.exit(1);
}

const analysis = {
  failures: [],
  patterns: {},
  suggestions: []
};

console.log(`🔍 Analyzing ${failedProblems.length} assertion failures...\n`);

for (let idx = 0; idx < failedProblems.length; idx++) {
  const problemId = failedProblems[idx];

  const files = execSync(`grep -l "id: ['\\\"]${problemId}['\\\"]" /Users/lutifali/code/learn/go-dojo/src/renderer/src/data/problems_*.ts 2>/dev/null || true`, {
    encoding: 'utf8'
  }).trim().split('\n').filter(Boolean);

  if (files.length === 0) continue;

  const file = files[0];
  const content = readFileSync(file, 'utf8');

  const idIdx = content.indexOf(`'${problemId}'`) || content.indexOf(`"${problemId}"`);
  if (idIdx === -1) continue;

  const codeStart = content.indexOf('code: `', idIdx);
  const codeEnd = content.indexOf('`', codeStart + 7);
  const code = codeStart >= 0 && codeEnd > codeStart ? content.substring(codeStart + 7, codeEnd) : '';

  const testStart = content.indexOf('testCode: `', idIdx);
  const testEnd = content.indexOf('`', testStart + 11);
  const testCode = testStart >= 0 && testEnd > testStart ? content.substring(testStart + 11, testEnd) : '';

  if (!code || !testCode) continue;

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

    // Extract failure details
    const lines = output.split('\n');
    const failLine = lines.find(l => l.includes('---') || l.includes('FAIL') || l.includes('got'));

    let failureType = 'unknown';
    let suggestion = '';

    if (code.includes('// TODO')) {
      failureType = 'has_todo';
      suggestion = 'Code still has TODO stub - needs implementation';
    } else if (output.includes('return 0') || output.includes('return false') || output.includes('return nil')) {
      failureType = 'default_return';
      suggestion = 'Code returns default value - likely incomplete implementation';
    } else if (output.includes('index out of range')) {
      failureType = 'out_of_bounds';
      suggestion = 'Index out of range - check boundary conditions';
    } else if (output.includes('nil pointer')) {
      failureType = 'nil_pointer';
      suggestion = 'Nil pointer dereference - add nil checks';
    } else if (output.includes('logic error') || failLine) {
      failureType = 'logic_error';
      suggestion = failLine ? failLine.substring(0, 100) : 'Logic error - output does not match expected';
    }

    if (!analysis.patterns[failureType]) {
      analysis.patterns[failureType] = [];
    }
    analysis.patterns[failureType].push(problemId);

    analysis.failures.push({
      id: problemId,
      type: failureType,
      suggestion,
      codeLength: code.length,
      file: file.split('/').pop()
    });

    try { require('fs').rmSync(tempGo); } catch (e) {}
    try { require('fs').rmSync(tempTest); } catch (e) {}

    if ((idx + 1) % 10 === 0) {
      process.stdout.write(`\r✓ Analyzed ${idx + 1}/${failedProblems.length}...`);
    }
  } catch (e) {
    // Skip
  }
}

console.log(`\n\n📊 Assertion Failure Breakdown:\n`);
Object.entries(analysis.patterns)
  .sort((a, b) => b[1].length - a[1].length)
  .forEach(([type, ids]) => {
    console.log(`  ${type}: ${ids.length}`);
    console.log(`    Examples: ${ids.slice(0, 3).join(', ')}`);
  });

writeFileSync('/tmp/assertion_analysis.json', JSON.stringify({
  analyzed: analysis.failures.length,
  patterns: analysis.patterns,
  failures: analysis.failures.slice(0, 25)
}, null, 2));

console.log('\n✓ Analysis saved to /tmp/assertion_analysis.json');
