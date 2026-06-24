#!/usr/bin/env bun
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';

// Go-only files (49 files with Go problems)
const goFiles = readdirSync(dataDir).filter(f =>
  f.startsWith('problems_') &&
  f.endsWith('.ts') &&
  !f.includes('geometry_311') &&
  !f.includes('intervals_ranges') &&
  !f.includes('scheduling_341') &&
  !f.includes('segment_tree_281') &&
  !f.includes('two_pointers_greedy') &&
  !f.includes('union_find_221')
);

console.log(`🔧 Fixing Go problems in ${goFiles.length} files...\n`);

let fixedCount = 0;
const fixedProblems = [];

for (const file of goFiles) {
  const filePath = join(dataDir, file);
  let content = readFileSync(filePath, 'utf8');
  let fileFixed = 0;

  // Find all problems in this file
  const idMatches = content.match(/id:\s*['"]([^'"]+)['"]/g) || [];

  for (const idMatch of idMatches) {
    const id = idMatch.replace(/id:\s*['"]([^'"]+)['"]/, '$1');

    const idIdx = content.indexOf(`'${id}'`) || content.indexOf(`"${id}"`);
    if (idIdx === -1) continue;

    // Find next problem boundary
    const nextIdIdx = content.indexOf('id:', idIdx + 1);
    const problemEnd = nextIdIdx === -1 ? content.length : nextIdIdx;
    const problemSection = content.substring(idIdx, problemEnd);

    // Extract code
    const codeStart = problemSection.indexOf('code: `');
    if (codeStart === -1) continue;
    const codeEnd = problemSection.indexOf('`', codeStart + 7);
    const code = problemSection.substring(codeStart + 7, codeEnd);

    // Check if code is a stub (has TODO or returns default)
    const isStub = code.includes('// TODO') ||
                   (code.includes('return') && code.split('\n').length < 15) ||
                   code.trim().length < 100;

    if (!isStub) continue; // Code already implemented

    // Extract solution
    const solutionStart = problemSection.indexOf('solution: `');
    if (solutionStart === -1) continue;
    const solutionEnd = problemSection.indexOf('`', solutionStart + 11);
    const solution = problemSection.substring(solutionStart + 11, solutionEnd);

    // Check if solution is Go (not TypeScript/JavaScript)
    if (!solution.includes('package main')) continue;

    // Replace code with solution
    const oldCode = `code: \`${code}\``;
    const newCode = `code: \`${solution}\``;

    const fullOldCode = content.substring(
      content.indexOf(oldCode),
      content.indexOf(oldCode) + oldCode.length
    );

    if (content.includes(fullOldCode)) {
      content = content.replace(fullOldCode, newCode);
      fileFixed++;
      fixedProblems.push({ id, file });
    }
  }

  if (fileFixed > 0) {
    writeFileSync(filePath, content, 'utf8');
    console.log(`✓ ${file}: Fixed ${fileFixed} problems`);
    fixedCount += fileFixed;
  }
}

console.log(`\n✅ Fixed ${fixedCount} Go problems total`);
if (fixedProblems.length > 0) {
  console.log('\nSample of fixed problems:');
  fixedProblems.slice(0, 15).forEach(p => console.log(`  - ${p.id}`));
  if (fixedProblems.length > 15) {
    console.log(`  ... and ${fixedProblems.length - 15} more`);
  }
}

require('fs').writeFileSync('/tmp/go_fixes_applied.json', JSON.stringify({
  fixedCount,
  problems: fixedProblems.map(p => p.id)
}, null, 2));
