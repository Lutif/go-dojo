#!/usr/bin/env bun
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';

// Helper functions needed by tests
const HELPER_FUNCTIONS = `
func deepEqualInt(a, b []int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if a[i] != b[i] {
			return false
		}
	}
	return true
}

func deepEqualInt2D(a, b [][]int) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if !deepEqualInt(a[i], b[i]) {
			return false
		}
	}
	return true
}

func deepEqualString(a, b []string) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if a[i] != b[i] {
			return false
		}
	}
	return true
}

func deepEqualStringSlice(a, b [][]string) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if !deepEqualString(a[i], b[i]) {
			return false
		}
	}
	return true
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
`;

// Go-only files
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

console.log(`🔧 Adding test helpers to ${goFiles.length} files...\n`);

let filesModified = 0;
let problemsFixed = 0;

for (const file of goFiles) {
  const filePath = join(dataDir, file);
  let content = readFileSync(filePath, 'utf8');
  let fileFixed = false;

  // Find problems that need helpers
  const problemPattern = /testCode:\s*`([^`]*(?:`[^`]*`[^`]*)*)`/g;
  let match;

  // Check if any test code uses helper functions
  const helperNames = ['deepEqualInt', 'deepEqualString', 'abs', 'TreeNode'];
  let needsHelpers = false;

  for (const helperName of helperNames) {
    if (content.includes(helperName) && !content.includes(`func ${helperName}`)) {
      needsHelpers = true;
      break;
    }
  }

  if (!needsHelpers) continue;

  // Find all problem definitions and add helpers after `import "testing"` in testCode
  const problemIds = [];
  const idPattern = /id:\s*['"]([^'"]+)['"]/g;
  while ((match = idPattern.exec(content)) !== null) {
    problemIds.push(match[1]);
  }

  for (const id of problemIds) {
    // Find testCode for this problem
    const testCodePattern = new RegExp(`(id:\\s*['"]${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]].*?)testCode:\\s*\``, 's');
    const testMatch = testCodePattern.exec(content);

    if (!testMatch) continue;

    // Extract testCode
    const testStart = testMatch[0].length - 1;
    const testEnd = content.indexOf('`', testStart + 1);
    if (testEnd === -1) continue;

    const testCode = content.substring(testStart + 1, testEnd);

    // Check if testCode uses any undefined helpers
    const usesUndefinedHelper = ['deepEqualInt', 'deepEqualString', 'abs'].some(h => {
      return testCode.includes(h) && !testCode.includes(`func ${h}`);
    });

    if (!usesUndefinedHelper) continue;

    // Insert helpers after `import "testing"`
    const importPattern = /import\s+"testing"/;
    const importMatch = importPattern.exec(testCode);

    if (!importMatch) continue;

    const insertPos = testStart + 1 + importMatch.index + importMatch[0].length;
    const newTestCode = testCode.substring(0, insertPos - testStart - 1) +
                       '\n' + HELPER_FUNCTIONS + '\n' +
                       testCode.substring(insertPos - testStart - 1);

    // Replace in full content
    const oldTestCode = `testCode: \`${testCode}\``;
    const newTestCodeFull = `testCode: \`${newTestCode}\``;

    if (content.includes(oldTestCode)) {
      content = content.replace(oldTestCode, newTestCodeFull);
      fileFixed = true;
      problemsFixed++;
    }
  }

  if (fileFixed) {
    writeFileSync(filePath, content, 'utf8');
    console.log(`✓ ${file}: Added helpers`);
    filesModified++;
  }
}

console.log(`\n✅ Modified ${filesModified} files, fixed ${problemsFixed} problems with test helpers`);

require('fs').writeFileSync('/tmp/helper_additions.json', JSON.stringify({
  filesModified,
  problemsFixed
}, null, 2));
