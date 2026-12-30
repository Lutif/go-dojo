#!/usr/bin/env bun
import { readFileSync, readdirSync, writeFileSync } from 'fs';
import { join } from 'path';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const files = readdirSync(dataDir).filter(
  f => f.startsWith('problems_') && f.endsWith('.ts') && !f.includes('_audit')
);

const broken = [];

// Scan all problems
files.forEach(file => {
  const content = readFileSync(join(dataDir, file), 'utf8');

  // Find all id: 'XXX' patterns
  const idRegex = /id:\s*['"]([^'"]+)['"]/g;
  let match;

  while ((match = idRegex.exec(content)) !== null) {
    const id = match[1];

    // Extract the code field for this problem
    const problemStart = content.lastIndexOf('{', match.index);
    const problemEnd = content.indexOf(',\n  {', match.index) || content.indexOf('\n]', match.index);
    const problemStr = content.slice(problemStart, problemEnd);

    // Look for code field - handle both backticks and quotes
    const codeMatch = problemStr.match(/code:\s*`([\s\S]*?)`(?=\s*,\s*testCode:)/);
    if (!codeMatch) {
      broken.push({ id, file, reason: 'no_code' });
      continue;
    }

    const code = codeMatch[1].trim();

    // Check for stub indicators
    if (code.length < 100 ||
        code.includes('return false') ||
        code.includes('return 0\n') ||
        code.includes('return nil') ||
        code.includes('panic("not implemented")') ||
        code.includes('// TODO') ||
        code.match(/func \w+\(\) \{\s*\}/) ||
        code.match(/func \w+\([^)]*\) \w+ \{\s*\}/) ||
        code.endsWith('// implementation here\n}') ||
        code.endsWith('// TODO\n}')) {
      broken.push({
        id,
        file,
        reason: 'likely_stub',
        codeLen: code.length,
        preview: code.slice(0, 60).replace(/\n/g, ' ')
      });
    }
  }
});

console.log(`Found ${broken.length} potentially broken problems\n`);

// Group by file and reason
const byFile = {};
broken.forEach(item => {
  if (!byFile[item.file]) byFile[item.file] = [];
  byFile[item.file].push(item);
});

// Show summary
Object.keys(byFile).sort().forEach(file => {
  const items = byFile[file];
  console.log(`\n${file}: ${items.length}`);
  items.slice(0, 3).forEach(item => {
    console.log(`  - ${item.id} (${item.reason}${item.codeLen ? `, ${item.codeLen}B` : ''})`);
  });
  if (items.length > 3) {
    console.log(`  ... +${items.length - 3} more`);
  }
});

// Export for testing
writeFileSync('/tmp/broken_problems.json', JSON.stringify(broken, null, 2));
console.log(`\n✓ Exported ${broken.length} problems to /tmp/broken_problems.json`);
