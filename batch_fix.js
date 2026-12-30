import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const problemIds = [
  'lc_629_distinct_elements_in_range',
  'lc_631_2d_range_sum',
  'lc_636_prefix_suffix_distinct',
  'lc_638_missing_numbers_permutation',
  'lc_639_frequency_updates_kth_query',
];

const tmpDir = '/tmp/gtest_fix_batch';
if (!fs.existsSync(tmpDir)) {
  fs.mkdirSync(tmpDir, { recursive: true });
}

for (const id of problemIds) {
  try {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`Testing: ${id}`);
    console.log('='.repeat(60));
    
    execSync(`node fix_single.js ${id} 2>&1 | head -150`, {
      cwd: '/Users/lutifali/code/learn/go-dojo',
      stdio: 'inherit',
    });
  } catch (e) {
    console.log(`Error testing ${id}: ${e.message}`);
  }
}
