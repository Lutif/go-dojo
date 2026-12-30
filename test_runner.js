// Extract and test each problem
const problems = [
  {
    name: 'lc_341_activity_selection',
    fn: `function activitySelection(activities) {
    return 0
}`,
    tests: [
      { input: [[1,2],[3,4],[0,6],[5,7],[8,9],[5,9]], expected: 4 },
      { input: [[1,3]], expected: 1 },
      { input: [[1,5],[2,4],[3,6]], expected: 1 },
      { input: [[1,2],[2,3],[3,4],[4,5]], expected: 4 },
    ]
  },
];

// Run quick checks
console.log('Testing problem implementations...\n');
