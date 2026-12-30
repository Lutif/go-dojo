#!/usr/bin/env bun
import { readFileSync, writeFileSync } from 'fs';

// Add ListNode struct to all testCode blocks that use ListNode but don't define it
const file = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data/problems_linked_lists_506_520.ts';
let content = readFileSync(file, 'utf8');

const listNodeDef = `type ListNode struct {
	Val  int
	Next *ListNode
}

`;

// Find all testCode blocks
let modified = 0;
let offset = 0;

while (true) {
  // Find next testCode block
  const testStart = content.indexOf('testCode: `', offset);
  if (testStart === -1) break;

  // Find the end of this testCode block
  const testCodeStart = testStart + 11; // length of 'testCode: `'
  const testEnd = content.indexOf('`', testCodeStart);
  if (testEnd === -1) break;

  const testCode = content.substring(testCodeStart, testEnd);

  // Check if this testCode uses ListNode but doesn't define it
  if (testCode.includes('*ListNode') && !testCode.includes('type ListNode struct')) {
    // Find import "testing" line
    const importIdx = testCode.indexOf('import "testing"');
    if (importIdx !== -1) {
      // Find the newline after import
      const importEnd = testCode.indexOf('\n', importIdx);
      if (importEnd !== -1) {
        // Insert ListNode definition after import
        const newTestCode = testCode.substring(0, importEnd + 1) +
                           '\n' + listNodeDef +
                           testCode.substring(importEnd + 1);

        // Replace in full content
        const oldTestCode = `testCode: \`${testCode}\``;
        const newTestCodeFull = `testCode: \`${newTestCode}\``;

        content = content.replace(oldTestCode, newTestCodeFull);
        modified++;
        offset = testStart + newTestCodeFull.length;
      } else {
        offset = testEnd + 1;
      }
    } else {
      offset = testEnd + 1;
    }
  } else {
    offset = testEnd + 1;
  }
}

writeFileSync(file, content, 'utf8');
console.log(`✅ Added ListNode to ${modified} test code blocks in problems_linked_lists_506_520.ts`);
