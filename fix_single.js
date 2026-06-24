import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'fs';
import { execSync } from 'child_process';

const id = process.argv[2];
if (!id) {
  console.error('Usage: bun fix_single.js PROBLEM_ID');
  process.exit(1);
}

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const testDir = '/tmp/gtest_fix';

// Clean and recreate test directory
if (existsSync(testDir)) {
  rmSync(testDir, { recursive: true, force: true });
}
mkdirSync(testDir, { recursive: true });

try {
  // Find file containing this problem using simpler grep
  const result = execSync(`grep -l "'${id}'" ${dataDir}/problems_*.ts 2>/dev/null || true`, {
    encoding: 'utf8',
    shell: '/bin/bash'
  }).trim();

  const files = result.split('\n').filter(Boolean);
  if (files.length === 0) {
    console.error(`Problem ${id} not found in any problems_*.ts file`);
    process.exit(1);
  }

  const sourceFile = files[0];
  console.log(`Found problem in: ${sourceFile}`);

  const content = readFileSync(sourceFile, 'utf8');

  // Find the problem object by searching for id line then extracting from there
  const idIdx = content.indexOf(`id: '${id}'`);
  if (idIdx === -1) {
    console.error(`Could not find problem ${id}`);
    process.exit(1);
  }

  // Extract code block - find the code: ` after the id line
  const codeStart = content.indexOf('code: `', idIdx);
  const codeEnd = content.indexOf('`', codeStart + 7);
  const code = content.substring(codeStart + 7, codeEnd);

  // Extract testCode block
  const testStart = content.indexOf('testCode: `', idIdx);
  const testEnd = content.indexOf('`', testStart + 11);
  const testCode = content.substring(testStart + 11, testEnd);

  if (!code || !testCode) {
    console.error(`Could not extract code or testCode from problem ${id}`);
    process.exit(1);
  }

  // Write to temp files
  writeFileSync(`${testDir}/${id}.go`, code);
  writeFileSync(`${testDir}/${id}_test.go`, testCode);

  console.log(`\nExtracted to: ${testDir}/${id}.go and ${testDir}/${id}_test.go`);
  console.log(`\nCode (first 400 chars):\n${code.substring(0, 400)}...\n`);
  console.log(`\nTest Code (first 400 chars):\n${testCode.substring(0, 400)}...\n`);

  // Run the test
  console.log(`Running tests...\n`);
  try {
    execSync(`cd ${testDir} && go test ./${id}.go ./${id}_test.go -v 2>&1`, {
      encoding: 'utf8',
      stdio: 'inherit'
    });
  } catch (e) {
    // go test returns non-zero on failure, but we want to see the output
  }

} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(1);
}
