#!/usr/bin/env bun
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const testDir = '/tmp/gtest_analyze_real';

mkdirSync(testDir, { recursive: true });

// Get first 50 failures from last test results
let failedProblems = [];
try {
  const results = JSON.parse(readFileSync('/tmp/go_only_results.json', 'utf8'));
  failedProblems = results.failed.slice(0, 50);
} catch (e) {
  console.error('No previous results found, using sample problems');
  failedProblems = ['adv_string_aho_corasick', 'lc_015_3sum', 'lc_042_trapping_rain_water'];
}

const analysis = { failures: [], errorTypes: {} };

console.log(`Analyzing ${failedProblems.length} failures with actual error output...\n`);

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

  // Try to run test and capture full error
  const tempGo = join(testDir, `${problemId}.go`);
  const tempTest = join(testDir, `${problemId}_test.go`);

  try {
    writeFileSync(tempGo, code);
    writeFileSync(tempTest, testCode);

    let output = '';
    let stderr = '';
    try {
      output = execSync(`cd ${testDir} && go test ./${problemId}.go ./${problemId}_test.go -v 2>&1`, {
        encoding: 'utf8',
        maxBuffer: 2 * 1024 * 1024
      });
    } catch (e) {
      output = e.stdout || '';
      stderr = e.stderr || e.toString();
    }

    const fullOutput = (output + '\n' + stderr).trim();

    // Categorize error type
    let errorType = 'unknown';
    let errorMsg = '';

    if (fullOutput.includes('undefined:')) {
      errorType = 'undefined_function';
      const match = fullOutput.match(/undefined:\s*(\w+)/);
      errorMsg = match ? match[1] : 'unknown function';
    } else if (fullOutput.includes('cannot use') || fullOutput.includes('type mismatch')) {
      errorType = 'type_mismatch';
      const lines = fullOutput.split('\n');
      errorMsg = lines.find(l => l.includes('cannot use')) || '';
    } else if (fullOutput.includes('syntax error')) {
      errorType = 'syntax_error';
      const lines = fullOutput.split('\n');
      errorMsg = lines.find(l => l.includes('syntax')) || '';
    } else if (fullOutput.includes('format string')) {
      errorType = 'format_string';
      const lines = fullOutput.split('\n');
      errorMsg = lines.find(l => l.includes('format')) || '';
    } else if (fullOutput.includes('no such method')) {
      errorType = 'no_method';
      const match = fullOutput.match(/no such method:\s*([^\n]+)/);
      errorMsg = match ? match[1] : 'unknown method';
    } else if (fullOutput.includes('FAIL')) {
      errorType = 'test_assertion_failure';
      const lines = fullOutput.split('\n');
      const failLine = lines.find(l => l.includes('---'));
      errorMsg = failLine ? failLine.substring(0, 120) : '';
    } else if (fullOutput.includes('ok')) {
      errorType = 'passed';
    }

    analysis.failures.push({
      id: problemId,
      error: errorType,
      details: errorMsg.substring(0, 150),
      codeLength: code.length,
      hasStub: code.includes('// TODO')
    });

    if (!analysis.errorTypes[errorType]) {
      analysis.errorTypes[errorType] = [];
    }
    analysis.errorTypes[errorType].push(problemId);

    // Cleanup
    try { require('fs').rmSync(tempGo); } catch (e) {}
    try { require('fs').rmSync(tempTest); } catch (e) {}

    process.stdout.write(`\r✓ Tested ${failedProblems.indexOf(problemId) + 1}/${failedProblems.length}...`);
  } catch (e) {
    analysis.failures.push({
      id: problemId,
      error: 'test_error',
      details: e.toString().substring(0, 100)
    });
  }
}

console.log(`\n\n📊 Error Pattern Analysis:\n`);
Object.entries(analysis.errorTypes).forEach(([type, problems]) => {
  console.log(`${type}: ${problems.length}`);
  console.log(`  Examples: ${problems.slice(0, 3).join(', ')}${problems.length > 3 ? ', ...' : ''}\n`);
});

// Group stubs
const withStubs = analysis.failures.filter(f => f.hasStub).length;
const withoutStubs = analysis.failures.filter(f => !f.hasStub).length;
console.log(`\nStub Status:`);
console.log(`  Still has TODO: ${withStubs}`);
console.log(`  Has code implementation: ${withoutStubs}`);

writeFileSync('/tmp/real_failure_analysis.json', JSON.stringify(analysis, null, 2));
console.log('\n✓ Full analysis saved to /tmp/real_failure_analysis.json');
