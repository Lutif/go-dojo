#!/usr/bin/env bun
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';

// All 49 Go problem files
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

console.log(`🔧 Aggressive fix: replacing stubs with Go solutions in ${goFiles.length} files...\n`);

let fixedCount = 0;
const fixedProblems = [];
const skipped = [];

for (const file of goFiles) {
  const filePath = join(dataDir, file);
  let content = readFileSync(filePath, 'utf8');
  let fileFixed = 0;

  // Split by problem objects - look for all problem definitions
  const problemPattern = /\{\s*id:\s*['"]([^'"]+)['"]/g;
  let match;
  const problemIds = [];

  while ((match = problemPattern.exec(content)) !== null) {
    problemIds.push(match[1]);
  }

  for (const id of problemIds) {
    // Find this problem's section
    const idPattern = new RegExp(`id:\\s*['"]${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]`, 'g');
    const idMatch = idPattern.exec(content);
    if (!idMatch) continue;

    const sectionStart = content.lastIndexOf('{', idMatch.index);

    // Find the next problem start or end of array
    const nextProblemIdx = content.indexOf('\n  {', idMatch.index + 1);
    const sectionEnd = nextProblemIdx === -1 ? content.length : nextProblemIdx;
    const section = content.substring(sectionStart, sectionEnd);

    // Extract code block using backtick positions
    const codeMarker = 'code: `';
    const codeStart = section.indexOf(codeMarker);
    if (codeStart === -1) continue;

    // Find the closing backtick for code
    let codeEnd = codeStart + codeMarker.length;
    let depth = 0;
    while (codeEnd < section.length) {
      if (section[codeEnd] === '`' && section[codeEnd - 1] !== '\\') {
        // Check if this backtick closes the code block by looking ahead for comma or }
        const nextChar = section[codeEnd + 1];
        if (nextChar === ',' || nextChar === '\n' || nextChar === ' ' || nextChar === '\t') {
          break;
        }
      }
      codeEnd++;
    }

    if (codeEnd >= section.length) continue;

    const code = section.substring(codeStart + codeMarker.length, codeEnd);

    // Check if this is a stub (TODO or very short)
    const isStub = code.includes('// TODO') ||
                   code.trim().split('\n').length < 8 ||
                   code.trim().length < 80;

    if (!isStub) {
      skipped.push({ id, reason: 'not_a_stub' });
      continue;
    }

    // Extract solution block
    const solutionMarker = 'solution: `';
    const solutionStart = section.indexOf(solutionMarker);
    if (solutionStart === -1) {
      skipped.push({ id, reason: 'no_solution_field' });
      continue;
    }

    // Find closing backtick for solution
    let solutionEnd = solutionStart + solutionMarker.length;
    while (solutionEnd < section.length) {
      if (section[solutionEnd] === '`' && section[solutionEnd - 1] !== '\\') {
        const nextChar = section[solutionEnd + 1];
        if (nextChar === ',' || nextChar === '\n' || nextChar === ' ' || nextChar === '\t' || nextChar === '}') {
          break;
        }
      }
      solutionEnd++;
    }

    if (solutionEnd >= section.length) {
      skipped.push({ id, reason: 'solution_extraction_failed' });
      continue;
    }

    const solution = section.substring(solutionStart + solutionMarker.length, solutionEnd);

    // Verify it's Go code
    if (!solution.includes('package main')) {
      skipped.push({ id, reason: 'solution_not_go' });
      continue;
    }

    // Replace in full content
    const oldCodeStr = `code: \`${code}\``;
    const newCodeStr = `code: \`${solution}\``;

    const fullSectionStart = sectionStart + content.substring(0, sectionStart).length;
    const replaced = content.replace(oldCodeStr, newCodeStr);

    if (replaced !== content) {
      content = replaced;
      fileFixed++;
      fixedProblems.push({ id, file });
    } else {
      skipped.push({ id, reason: 'replacement_failed' });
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
  console.log('\nFixed problems (sample):');
  fixedProblems.slice(0, 20).forEach(p => console.log(`  - ${p.id}`));
  if (fixedProblems.length > 20) {
    console.log(`  ... and ${fixedProblems.length - 20} more`);
  }
}

if (skipped.length > 0) {
  console.log(`\n⏭️  Skipped ${skipped.length} problems:`);
  const byReason = {};
  skipped.forEach(s => {
    if (!byReason[s.reason]) byReason[s.reason] = [];
    byReason[s.reason].push(s.id);
  });
  Object.entries(byReason).forEach(([reason, ids]) => {
    console.log(`  ${reason}: ${ids.length}`);
  });
}

require('fs').writeFileSync('/tmp/aggressive_fixes.json', JSON.stringify({
  fixedCount,
  problems: fixedProblems.map(p => p.id),
  skipped: skipped.length,
  summary: { fixed: fixedCount, skipped: skipped.length }
}, null, 2));

console.log('\n✓ Results saved to /tmp/aggressive_fixes.json');
