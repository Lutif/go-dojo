#!/usr/bin/env bun
import { readFileSync, writeFileSync } from 'fs';

const files = [
  '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data/problems_trees_41_55.ts',
  '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data/problems_tree_dp_731_745.ts',
  '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data/problems_trees_146_160.ts'
];

const helpers = {
  deepEqualInt: `func deepEqualInt(a, b []int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if a[i] != b[i] {
			return false
		}
	}
	return true
}`,
  deepEqualInt2D: `func deepEqualInt2D(a, b [][]int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if !deepEqualInt(a[i], b[i]) {
			return false
		}
	}
	return true
}`
};

let totalModified = 0;

for (const file of files) {
  let content = readFileSync(file, 'utf8');
  let fileModified = 0;
  let offset = 0;

  while (true) {
    const testStart = content.indexOf('testCode: `', offset);
    if (testStart === -1) break;

    const testCodeStart = testStart + 11;
    const testEnd = content.indexOf('`', testCodeStart);
    if (testEnd === -1) break;

    const testCode = content.substring(testCodeStart, testEnd);

    // Check which helpers are needed
    const needsDeepEqualInt = testCode.includes('deepEqualInt(') && !testCode.includes('func deepEqualInt');
    const needsDeepEqualInt2D = testCode.includes('deepEqualInt2D(') && !testCode.includes('func deepEqualInt2D');

    if (!needsDeepEqualInt && !needsDeepEqualInt2D) {
      offset = testEnd + 1;
      continue;
    }

    // Find import "testing" line
    const importIdx = testCode.indexOf('import "testing"');
    if (importIdx === -1) {
      offset = testEnd + 1;
      continue;
    }

    // Find the newline after import
    const importEnd = testCode.indexOf('\n', importIdx);
    if (importEnd === -1) {
      offset = testEnd + 1;
      continue;
    }

    // Build helper code
    let helperCode = '';
    if (needsDeepEqualInt2D) {
      // deepEqualInt2D needs deepEqualInt first
      helperCode = helpers.deepEqualInt + '\n\n' + helpers.deepEqualInt2D;
    } else if (needsDeepEqualInt) {
      helperCode = helpers.deepEqualInt;
    }

    // Insert helpers after import
    const newTestCode = testCode.substring(0, importEnd + 1) +
                       '\n\n' + helperCode + '\n' +
                       testCode.substring(importEnd + 1);

    // Replace in content
    const oldBlock = `testCode: \`${testCode}\``;
    const newBlock = `testCode: \`${newTestCode}\``;

    if (content.includes(oldBlock)) {
      content = content.replace(oldBlock, newBlock);
      fileModified++;
      offset = testStart + newBlock.length;
    } else {
      offset = testEnd + 1;
    }
  }

  if (fileModified > 0) {
    writeFileSync(file, content, 'utf8');
    console.log(`✓ ${file.split('/').pop()}: Added helpers to ${fileModified} problems`);
    totalModified += fileModified;
  }
}

console.log(`\n✅ Total: Modified ${totalModified} problems with deepEqual helpers`);
