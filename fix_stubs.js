#!/usr/bin/env bun
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const files = readdirSync(dataDir).filter(
  f => f.startsWith('problems_') && f.endsWith('.ts') && !f.includes('_audit')
);

let fixedCount = 0;
const fixedProblems = [];

console.log(`Processing ${files.length} problem files...\n`);

for (const file of files) {
  const filePath = join(dataDir, file);
  let content = readFileSync(filePath, 'utf8');
  let fileFixed = 0;

  // Find all problem objects - look for id, code, testCode, and solution fields
  // This regex finds problems with all three sections
  const problemRegex = /\{\s*id:\s*['"]([^'"]+)['"][^}]*?code:\s*`([\s\S]*?)`\s*,\s*testCode:\s*`[\s\S]*?`\s*,[\s\S]*?solution:\s*`([\s\S]*?)`/g;

  let match;
  while ((match = problemRegex.exec(content)) !== null) {
    const id = match[1];
    const codeStr = match[2];
    const solutionStr = match[3];

    // Check if code is a stub (common patterns)
    const isStub =
      codeStr.includes('// TODO') ||
      codeStr.includes('return -1') ||
      codeStr.includes('return 0\n') ||
      codeStr.includes('panic("not implemented")') ||
      codeStr.includes('func Foo() {') ||
      codeStr.trim().length < 100 ||
      (codeStr.includes('return') && codeStr.split('\n').length < 5);

    // Only replace if solution is longer and more complete
    if (isStub && solutionStr.trim().length > codeStr.trim().length * 1.5) {
      // Replace this code section with solution
      const oldCode = `code: \`${codeStr}\``;
      const newCode = `code: \`${solutionStr}\``;

      const oldIndex = content.indexOf(oldCode);
      if (oldIndex !== -1) {
        content = content.substring(0, oldIndex) + newCode + content.substring(oldIndex + oldCode.length);
        fileFixed++;
        fixedProblems.push({ id, file });
      }
    }
  }

  if (fileFixed > 0) {
    writeFileSync(filePath, content, 'utf8');
    console.log(`✓ ${file}: Fixed ${fileFixed} problems`);
    fixedCount += fileFixed;
  }
}

console.log(`\n✅ Fixed ${fixedCount} total problems`);
if (fixedProblems.length > 0) {
  console.log('\nFixed problems:');
  fixedProblems.slice(0, 20).forEach(p => console.log(`  - ${p.id} (${p.file})`));
  if (fixedProblems.length > 20) {
    console.log(`  ... and ${fixedProblems.length - 20} more`);
  }
}
