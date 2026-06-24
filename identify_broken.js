#!/usr/bin/env bun
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';

// Get ready problems from status file
const statusContent = readFileSync(join(dataDir, 'problem_status.ts'), 'utf8');
const readyMatch = statusContent.match(/READY_PROBLEM_IDS = new Set<string>\(\[([\s\S]*?)\]\)/);
const readyProblemsStr = readyMatch ? readyMatch[1] : '';
const readyProblems = new Set(
  readyProblemsStr.match(/'([^']+)'/g)?.map(m => m.replace(/'/g, '')) || []
);

console.log(`Ready problems from status file: ${readyProblems.size}\n`);

// Get all problems from files
const allProblems = new Set();
const files = readdirSync(dataDir).filter(
  f => f.startsWith('problems_') && f.endsWith('.ts') && !f.includes('_audit')
);

files.forEach(file => {
  const content = readFileSync(join(dataDir, file), 'utf8');
  const matches = content.match(/id:\s*['"]([^'"]+)['"]/g) || [];
  matches.forEach(m => {
    const id = m.replace(/id:\s*['"]([^'"]+)['"]/, '$1');
    allProblems.add(id);
  });
});

console.log(`Total problems found: ${allProblems.size}`);

// Find broken problems
const broken = Array.from(allProblems).filter(id => !readyProblems.has(id)).sort();

console.log(`Broken problems: ${broken.length}\n`);

// Group by prefix for easier reading
const byPrefix = {};
broken.forEach(id => {
  const prefix = id.split('_')[0];
  if (!byPrefix[prefix]) byPrefix[prefix] = [];
  byPrefix[prefix].push(id);
});

// Show samples
console.log('Broken by category:');
Object.keys(byPrefix).sort().forEach(prefix => {
  const count = byPrefix[prefix].length;
  const samples = byPrefix[prefix].slice(0, 2).join(', ');
  console.log(`  ${prefix}: ${count} (${samples}${count > 2 ? ', ...' : ''})`);
});

// Save list for testing
const fs = require('fs');
fs.writeFileSync('/tmp/broken_ids.json', JSON.stringify(broken, null, 2));
console.log(`\n✓ Saved ${broken.length} broken IDs to /tmp/broken_ids.json`);
