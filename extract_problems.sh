#!/bin/bash
set -e

testdir="/tmp/gtest_fix"
rm -rf "$testdir"
mkdir -p "$testdir"

# IDs to extract
ids=(
  "lc_566_sum_of_subarray_window"
  "lc_569_sliding_puzzle_pattern"
  "lc_572_subtree_same_tree"
  "lc_573_count_valid_windows"
  "lc_574_substring_with_character_frequency"
  "lc_576_out_of_boundary_paths"
  "lc_578_sliding_window_median"
  "lc_579_best_time_buy_sell_with_cooldown"
  "lc_580_maximum_avg_subarray_length_k"
  "lc_581_largest_rectangle_in_histogram"
)

for id in "${ids[@]}"; do
  echo "Extracting $id..."
  node -e "
const fs = require('fs');
const path = require('path');

const dataDir = '/Users/lutifali/code/learn/go-dojo/src/renderer/src/data';
const files = fs.readdirSync(dataDir).filter(f => f.match(/problems.*\.ts$/));

for (const file of files) {
  const content = fs.readFileSync(path.join(dataDir, file), 'utf8');
  const match = content.match(new RegExp(\`id: ['\\\"]?\${process.argv[1]}['\\\"]?\`, 'i'));
  
  if (match) {
    const idStart = content.indexOf(\`id: '\${process.argv[1]}'\`);
    if (idStart === -1) {
      process.stderr.write(\`Pattern not found for \${process.argv[1]}\n\`);
      process.exit(1);
    }
    
    const codeStart = content.indexOf('code: \`', idStart);
    const codeEnd = content.indexOf('\`', codeStart + 7);
    const code = content.substring(codeStart + 7, codeEnd);
    
    const testStart = content.indexOf('testCode: \`', idStart);
    const testEnd = content.indexOf('\`', testStart + 11);
    const testCode = content.substring(testStart + 11, testEnd);
    
    fs.writeFileSync(\`/tmp/gtest_fix/\${process.argv[1]}.go\`, code);
    fs.writeFileSync(\`/tmp/gtest_fix/\${process.argv[1]}_test.go\`, testCode);
    process.stderr.write(\`✓ Extracted \${process.argv[1]}\n\`);
    process.exit(0);
  }
}

process.stderr.write(\`✗ Not found: \${process.argv[1]}\n\`);
process.exit(1);
  " "$id" 2>&1 || echo "Failed to extract $id"
done
