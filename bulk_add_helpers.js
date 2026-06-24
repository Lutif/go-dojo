#!/usr/bin/env bun
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';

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

console.log(`🔧 Bulk-adding test helpers to ${goFiles.length} files...\n`);

let filesModified = 0;
let problemsFixed = 0;

// Helper functions to add
const HELPERS = {
  'deepEqualInt': `func deepEqualInt(a, b []int) bool {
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
  'deepEqualInt2D': `func deepEqualInt2D(a, b [][]int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if !deepEqualInt(a[i], b[i]) {
			return false
		}
	}
	return true
}`,
  'deepEqualString': `func deepEqualString(a, b []string) bool {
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
  'abs': `func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}`
};

for (const file of goFiles) {
  const filePath = join(dataDir, file);
  let content = readFileSync(filePath, 'utf8');
  let fileModified = false;

  // Find all testCode blocks and check what helpers they need
  const problemSections = content.match(/{\s*id:\s*['"][^'"]+['"][^}]*?testCode:\s*`[^`]*`[^}]*?(?=\n\s*},|\n\s*\]\s*;)/gs) || [];

  for (const section of problemSections) {
    // Extract the testCode
    const testCodeMatch = section.match(/testCode:\s*`([^`]*)`/s);
    if (!testCodeMatch) continue;

    const testCode = testCodeMatch[1];

    // Check which helpers are needed
    const neededHelpers = [];
    for (const [helperName] of Object.entries(HELPERS)) {
      if (testCode.includes(helperName) && !testCode.includes(`func ${helperName}`)) {
        neededHelpers.push(helperName);
      }
    }

    if (neededHelpers.length === 0) continue;

    // Check if helpers are already present
    if (testCode.includes(`func ${neededHelpers[0]}`)) continue;

    // Find where to insert (after import "testing")
    const importPos = testCode.indexOf('import "testing"');
    if (importPos === -1) continue;

    const lineEnd = testCode.indexOf('\n', importPos);
    if (lineEnd === -1) continue;

    // Build helper code
    const helperCode = neededHelpers.map(h => HELPERS[h]).join('\n\n');

    // Create new testCode with helpers inserted
    const newTestCode = testCode.substring(0, lineEnd + 1) +
                       '\n' + helperCode + '\n' +
                       testCode.substring(lineEnd + 1);

    // Replace in content
    const oldBlock = `testCode: \`${testCode}\``;
    const newBlock = `testCode: \`${newTestCode}\``;

    if (content.includes(oldBlock)) {
      content = content.replace(oldBlock, newBlock);
      fileModified = true;
      problemsFixed++;
    }
  }

  if (fileModified) {
    writeFileSync(filePath, content, 'utf8');
    console.log(`✓ ${file}: Added helpers`);
    filesModified++;
  }
}

console.log(`\n✅ Fixed ${filesModified} files, ${problemsFixed} problems total`);

require('fs').writeFileSync('/tmp/bulk_helper_results.json', JSON.stringify({
  filesModified,
  problemsFixed
}, null, 2));
