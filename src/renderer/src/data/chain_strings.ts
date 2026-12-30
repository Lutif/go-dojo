import { Problem } from '../types'
import type { ConceptChain } from './chains'

// Stage 2 concept chain: Strings & String DP.
//
// Arc: bytes as integers and character arithmetic → counting and comparing
// strings → building strings by simulating arithmetic → stack-like parsing
// → palindromic substrings via expand-around-centre → two-string DP (LCS
// table, edit distance, shortest common supersequence).
//
// Learners arrive having finished Stage 1 (two pointers, valid palindrome).
// They have NOT yet met dynamic programming; the DP section introduces the
// 2-D table one idea at a time before the full LCS and edit-distance problems.
//
// Validate with: bun scripts/check-chains.ts --chain src/renderer/src/data/chain_strings.ts

export const STRINGS_CHAIN: ConceptChain = {
  stageId: 'strings',
  steps: [
    {
      id: 'str_01_ascii_char_freq',
      concept: "A string's bytes are integers; subtract 'a' to map each lowercase letter to a slot in a fixed-size array.",
      requires: [],
    },
    {
      id: 'lc_14_longest_common_prefix',
      concept: 'Compare all strings column by column; the shared prefix ends at the first mismatch or the shortest string.',
      requires: ['str_01_ascii_char_freq'],
    },
    {
      id: 'lc_28_find_the_index_of_the_first_occurrence_in_a_string',
      concept: 'Slide a window of len(needle) across haystack, checking for a byte-for-byte match at each position.',
      requires: ['lc_14_longest_common_prefix'],
    },
    {
      id: 'lc_13_roman_to_integer',
      concept: "Scan left to right; when a symbol's value is less than the next one's, subtract it rather than adding.",
      requires: ['str_01_ascii_char_freq'],
    },
    {
      id: 'lc_415_add_strings',
      concept: 'Work from the rightmost digit left, adding digits plus a carry, exactly like grade-school addition.',
      requires: ['str_01_ascii_char_freq'],
    },
    {
      id: 'lc_43_multiply_strings',
      concept: 'num1[i] × num2[j] lands at positions i+j and i+j+1 of the product array; accumulate all pairs then convert.',
      requires: ['lc_415_add_strings'],
    },
    {
      id: 'lc_8_string_to_integer_atoi',
      concept: 'Skip whitespace, record an optional sign, then accumulate digits while clamping to 32-bit bounds before each step.',
      requires: ['lc_13_roman_to_integer'],
    },
    {
      id: 'lc_71_simplify_unix_path',
      concept: "Split on '/', push valid names onto a stack; skip '.' and empty segments, pop on '..'.",
      requires: ['lc_28_find_the_index_of_the_first_occurrence_in_a_string'],
    },
    {
      id: 'lc_005_longest_palindromic_substring',
      concept: 'Try every index as a palindrome centre; expand outward while both ends match and keep the longest span.',
      requires: ['lc_14_longest_common_prefix'],
    },
    {
      id: 'lc_647_palindromic_substrings',
      concept: 'Reuse expand-around-centre for every position; count one for each successful expansion step.',
      requires: ['lc_005_longest_palindromic_substring'],
    },
    {
      id: 'str_02_lcs_table_fill',
      concept: 'Fill a 2-D table where each cell holds the LCS length of the two string prefixes ending there; each cell follows from just three neighbours.',
      requires: ['lc_14_longest_common_prefix'],
    },
    {
      id: 'lc_1143_longest_common_subsequence',
      concept: 'Scale the same DP table to full-size strings with no length limit.',
      requires: ['str_02_lcs_table_fill'],
    },
    {
      id: 'lc_072_edit_distance',
      concept: 'Add three edit operations to the LCS table: insert (from left cell + 1), delete (from top cell + 1), replace (from diagonal cell + 1 when chars differ).',
      requires: ['lc_1143_longest_common_subsequence'],
    },
    {
      id: 'lc_1092_shortest_common_supersequence',
      concept: 'Reconstruct the shortest string containing both inputs by tracing back the LCS table: shared chars appear once, unshared chars from whichever string moved.',
      requires: ['lc_1143_longest_common_subsequence', 'lc_072_edit_distance'],
    },
  ],
}

type Draft = Omit<Problem, 'category' | 'order' | 'acceptanceRate' | 'totalAttempts' | 'requires'>

const drafts: Draft[] = [
  // ─── 1. Character frequencies ───────────────────────────────────────────
  {
    id: 'str_01_ascii_char_freq',
    title: 'Count Character Frequencies',
    difficulty: 'easy',
    tags: ['Strings'],
    description: `Given a string \`s\` of lowercase English letters, return a \`[26]int\` where slot \`i\` holds the number of times the letter \`'a'+i\` appears in \`s\`.

**Example 1:**
\`\`\`
Input:  s = "hello"
Output: freq[4]=1, freq[7]=1, freq[11]=2, freq[14]=1  (all others 0)
\`\`\`

**Example 2:**
\`\`\`
Input:  s = "aab"
Output: freq[0]=2, freq[1]=1  (all others 0)
\`\`\`

**Constraints:**
- 0 <= len(s) <= 10^5
- s contains only lowercase English letters`,
    code: `package main

// CharFreq returns a 26-element array where slot i is the count of
// the letter 'a'+i in s.
func CharFreq(s string) [26]int {
	// TODO: s[i] is a byte; subtract 'a' to get its slot index, then increment
	return [26]int{}
}
`,
    testCode: `package main

import "testing"

func TestCharFreq(t *testing.T) {
	makeFreq := func(pairs ...int) [26]int {
		var f [26]int
		for i := 0; i+1 < len(pairs); i += 2 {
			f[pairs[i]] = pairs[i+1]
		}
		return f
	}
	tests := []struct {
		name string
		s    string
		want [26]int
	}{
		{"empty", "", makeFreq()},
		{"single a", "a", makeFreq(0, 1)},
		{"abc", "abc", makeFreq(0, 1, 1, 1, 2, 1)},
		{"aab", "aab", makeFreq(0, 2, 1, 1)},
		{"zz", "zz", makeFreq(25, 2)},
		// h=7 e=4 l=11 o=14
		{"hello", "hello", makeFreq(4, 1, 7, 1, 11, 2, 14, 1)},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := CharFreq(tt.s)
			if got != tt.want {
				t.Errorf("CharFreq(%q) = %v, want %v", tt.s, got, tt.want)
			}
		})
	}
}
`,
    solution: `package main

// CharFreq returns a 26-element array where slot i is the count of
// the letter 'a'+i in s.
func CharFreq(s string) [26]int {
	var freq [26]int
	for i := 0; i < len(s); i++ {
		freq[s[i]-'a']++
	}
	return freq
}
`,
    hints: [
      "In Go, s[i] gives a byte (uint8). For a lowercase letter, s[i]-'a' gives 0 for 'a', 1 for 'b', …, 25 for 'z'.",
      'Loop over the bytes with a plain index loop: for i := 0; i < len(s); i++. The range form gives runes, which is unnecessary here.',
      'The return type is [26]int (a value, not a slice). Declare it with var freq [26]int, increment the right slot for each byte, then return freq.',
    ],
  },

  // ─── 2. Valid Anagram ────────────────────────────────────────────────────
  {
    id: 'lc_14_longest_common_prefix',
    title: 'Longest Common Prefix',
    difficulty: 'easy',
    tags: ['Strings'],
    description: `Given a slice of strings \`strs\`, return the longest string that is a prefix of every element. If there is no common prefix, return \`""\`.

**Example 1:**
\`\`\`
Input:  strs = ["flower", "flow", "flight"]
Output: "fl"
\`\`\`

**Example 2:**
\`\`\`
Input:  strs = ["dog", "racecar", "car"]
Output: ""
\`\`\`

**Constraints:**
- 0 <= len(strs) <= 200
- 0 <= len(strs[i]) <= 200
- strs[i] consists of lowercase English letters`,
    code: `package main

// LongestCommonPrefix returns the longest prefix shared by all strings in strs.
func LongestCommonPrefix(strs []string) string {
	// TODO: advance one column at a time; stop when any string ends or disagrees
	return ""
}
`,
    testCode: `package main

import "testing"

func TestLongestCommonPrefix(t *testing.T) {
	tests := []struct {
		strs []string
		want string
	}{
		{[]string{"flower", "flow", "flight"}, "fl"},
		{[]string{"dog", "racecar", "car"}, ""},
		{[]string{"a"}, "a"},
		{[]string{}, ""},
		{[]string{"abc", "abc"}, "abc"},
		{[]string{"ab", "a"}, "a"},
		{[]string{"", "b"}, ""},
		{[]string{"interview", "inter", "interact", "interface"}, "inter"},
	}
	for _, tt := range tests {
		got := LongestCommonPrefix(tt.strs)
		if got != tt.want {
			t.Errorf("LongestCommonPrefix(%v) = %q, want %q", tt.strs, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LongestCommonPrefix returns the longest prefix shared by all strings in strs.
func LongestCommonPrefix(strs []string) string {
	if len(strs) == 0 {
		return ""
	}
	for col := 0; col < len(strs[0]); col++ {
		for _, s := range strs[1:] {
			if col >= len(s) || s[col] != strs[0][col] {
				return strs[0][:col]
			}
		}
	}
	return strs[0]
}
`,
    hints: [
      'Use strs[0] as the reference. Walk column by column (outer loop) and check every other string at that column (inner loop).',
      'Two stop conditions at column col: either some string is shorter than col, or its byte at col differs from strs[0][col].',
      'When you stop at column col, strs[0][:col] is the answer. If the outer loop finishes without stopping, the whole of strs[0] is the prefix.',
    ],
  },

  // ─── 4. Find First Occurrence ────────────────────────────────────────────
  {
    id: 'lc_28_find_the_index_of_the_first_occurrence_in_a_string',
    title: 'Find First Occurrence in String',
    difficulty: 'easy',
    tags: ['Strings', 'Two Pointers'],
    description: `Given strings \`haystack\` and \`needle\`, return the index of the first occurrence of \`needle\` inside \`haystack\`, or \`-1\` if it does not appear. An empty needle is found at index 0.

**Example 1:**
\`\`\`
Input:  haystack = "sadbutsad", needle = "sad"
Output: 0
\`\`\`

**Example 2:**
\`\`\`
Input:  haystack = "leetcode", needle = "leeto"
Output: -1
\`\`\`

**Constraints:**
- 1 <= len(haystack) <= 10^4
- 0 <= len(needle) <= 10^4`,
    code: `package main

// StrStr returns the index of the first occurrence of needle in haystack,
// or -1 if needle is not present. Returns 0 when needle is empty.
func StrStr(haystack, needle string) int {
	// TODO: at each start position, check whether the next len(needle) bytes match
	return -1
}
`,
    testCode: `package main

import "testing"

func TestStrStr(t *testing.T) {
	tests := []struct {
		haystack, needle string
		want             int
	}{
		{"sadbutsad", "sad", 0},
		{"leetcode", "leeto", -1},
		{"", "", 0},
		{"a", "a", 0},
		{"aa", "aaa", -1},
		{"mississippi", "issipi", -1},
		{"hello", "ll", 2},
		{"aabcaab", "aab", 0},
	}
	for _, tt := range tests {
		got := StrStr(tt.haystack, tt.needle)
		if got != tt.want {
			t.Errorf("StrStr(%q, %q) = %d, want %d", tt.haystack, tt.needle, got, tt.want)
		}
	}
}
`,
    solution: `package main

// StrStr returns the index of the first occurrence of needle in haystack,
// or -1 if needle is not present. Returns 0 when needle is empty.
func StrStr(haystack, needle string) int {
	n, m := len(haystack), len(needle)
	if m == 0 {
		return 0
	}
	for i := 0; i <= n-m; i++ {
		if haystack[i:i+m] == needle {
			return i
		}
	}
	return -1
}
`,
    hints: [
      'Handle the empty needle first: return 0.',
      'The last valid start position is len(haystack)-len(needle). The loop runs for i from 0 up to and including that value.',
      'Go slice comparison with == does a byte-for-byte check: haystack[i:i+m] == needle is true when every byte matches. This is O(m) per position.',
    ],
  },

  // ─── 5. Roman to Integer ─────────────────────────────────────────────────
  {
    id: 'lc_13_roman_to_integer',
    title: 'Roman to Integer',
    difficulty: 'easy',
    tags: ['Strings', 'Math'],
    description: `Given a valid Roman numeral string \`s\`, convert it to an integer.

Roman numerals use these symbols: I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Normally a symbol is added, but when a smaller symbol precedes a larger one it is subtracted (e.g. IV=4, IX=9, XL=40, XC=90, CD=400, CM=900).

**Example 1:**
\`\`\`
Input:  s = "MCMXCIV"
Output: 1994
Explanation: M=1000, CM=900, XC=90, IV=4
\`\`\`

**Example 2:**
\`\`\`
Input:  s = "LVIII"
Output: 58
Explanation: L=50, V=5, III=3
\`\`\`

**Constraints:**
- 1 <= len(s) <= 15
- s is a valid Roman numeral in the range [1, 3999]`,
    code: `package main

// RomanToInt converts a Roman numeral string to its integer value.
func RomanToInt(s string) int {
	// TODO: scan left to right; subtract the current value when it is less than the next one
	return 0
}
`,
    testCode: `package main

import "testing"

func TestRomanToInt(t *testing.T) {
	tests := []struct {
		s    string
		want int
	}{
		{"III", 3},
		{"LVIII", 58},
		{"MCMXCIV", 1994},
		{"IX", 9},
		{"IV", 4},
		{"DCXXI", 621},
		{"XL", 40},
		{"CM", 900},
	}
	for _, tt := range tests {
		got := RomanToInt(tt.s)
		if got != tt.want {
			t.Errorf("RomanToInt(%q) = %d, want %d", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// RomanToInt converts a Roman numeral string to its integer value.
func RomanToInt(s string) int {
	val := map[byte]int{
		'I': 1, 'V': 5, 'X': 10, 'L': 50,
		'C': 100, 'D': 500, 'M': 1000,
	}
	result := 0
	for i := 0; i < len(s); i++ {
		v := val[s[i]]
		// If this symbol is smaller than the next, it is a subtractive pair.
		if i+1 < len(s) && v < val[s[i+1]] {
			result -= v
		} else {
			result += v
		}
	}
	return result
}
`,
    hints: [
      "Build a map[byte]int from each Roman letter to its value: 'I'→1, 'V'→5, etc.",
      "The rule is simple: if the current symbol's value is less than the next symbol's value, subtract it; otherwise add it.",
      'The last character always has nothing after it, so it is always added. No special-casing needed if you check i+1 < len(s) before accessing s[i+1].',
    ],
  },

  // ─── 6. Add Strings ──────────────────────────────────────────────────────
  {
    id: 'lc_415_add_strings',
    title: 'Add Strings',
    difficulty: 'easy',
    tags: ['Strings', 'Math'],
    description: `Given two non-negative integers represented as digit strings \`num1\` and \`num2\`, return their sum as a string. Do not convert the strings to integers.

**Example 1:**
\`\`\`
Input:  num1 = "11", num2 = "123"
Output: "134"
\`\`\`

**Example 2:**
\`\`\`
Input:  num1 = "9", num2 = "1"
Output: "10"
\`\`\`

**Constraints:**
- 1 <= len(num1), len(num2) <= 10^4
- num1 and num2 consist of digits only
- Neither string has leading zeros except "0" itself`,
    code: `package main

// AddStrings returns the sum of two non-negative integers given as digit strings.
func AddStrings(num1, num2 string) string {
	// TODO: walk from the rightmost digit left, add digit + digit + carry, build the result byte by byte
	return ""
}
`,
    testCode: `package main

import "testing"

func TestAddStrings(t *testing.T) {
	tests := []struct {
		num1, num2, want string
	}{
		{"11", "123", "134"},
		{"456", "77", "533"},
		{"0", "0", "0"},
		{"9", "1", "10"},
		{"999", "1", "1000"},
		{"1", "9", "10"},
		{"999999999", "1", "1000000000"},
	}
	for _, tt := range tests {
		got := AddStrings(tt.num1, tt.num2)
		if got != tt.want {
			t.Errorf("AddStrings(%q, %q) = %q, want %q", tt.num1, tt.num2, got, tt.want)
		}
	}
}
`,
    solution: `package main

// AddStrings returns the sum of two non-negative integers given as digit strings.
func AddStrings(num1, num2 string) string {
	i, j := len(num1)-1, len(num2)-1
	carry := 0
	var out []byte
	for i >= 0 || j >= 0 || carry > 0 {
		sum := carry
		if i >= 0 {
			sum += int(num1[i] - '0')
			i--
		}
		if j >= 0 {
			sum += int(num2[j] - '0')
			j--
		}
		out = append(out, byte(sum%10)+'0')
		carry = sum / 10
	}
	// out is built least-significant digit first; reverse it
	for l, r := 0, len(out)-1; l < r; l, r = l+1, r-1 {
		out[l], out[r] = out[r], out[l]
	}
	return string(out)
}
`,
    hints: [
      "Start two indices i = len(num1)-1 and j = len(num2)-1 and a carry = 0. Each iteration: sum = carry + (digit from num1 if i >= 0) + (digit from num2 if j >= 0). Convert a digit byte to int with num1[i]-'0'.",
      'Append sum%10 (as a byte digit) to an output slice and set carry = sum/10. Loop while i >= 0 || j >= 0 || carry > 0 so a final carry like 1000 is not dropped.',
      'The output is built from least-significant to most-significant digit, so reverse it before converting to string.',
    ],
  },

  // ─── 7. Multiply Strings ─────────────────────────────────────────────────
  {
    id: 'lc_43_multiply_strings',
    title: 'Multiply Strings',
    difficulty: 'medium',
    tags: ['Strings', 'Math'],
    description: `Given two non-negative integers represented as digit strings \`num1\` and \`num2\`, return their product as a string. Do not convert the strings to integers.

**Example 1:**
\`\`\`
Input:  num1 = "2", num2 = "3"
Output: "6"
\`\`\`

**Example 2:**
\`\`\`
Input:  num1 = "123", num2 = "456"
Output: "56088"
\`\`\`

**Constraints:**
- 1 <= len(num1), len(num2) <= 200
- num1 and num2 consist of digits only
- Neither string has leading zeros except "0" itself`,
    code: `package main

// Multiply returns the product of two non-negative integers given as digit strings.
func Multiply(num1, num2 string) string {
	// TODO: num1[i] × num2[j] lands at position i+j (carry) and i+j+1 (units) in the product array
	return ""
}
`,
    testCode: `package main

import "testing"

func TestMultiply(t *testing.T) {
	tests := []struct {
		num1, num2, want string
	}{
		{"2", "3", "6"},
		{"123", "456", "56088"},
		{"0", "0", "0"},
		{"0", "52", "0"},
		{"9", "9", "81"},
		{"99", "99", "9801"},
		{"999", "999", "998001"},
	}
	for _, tt := range tests {
		got := Multiply(tt.num1, tt.num2)
		if got != tt.want {
			t.Errorf("Multiply(%q, %q) = %q, want %q", tt.num1, tt.num2, got, tt.want)
		}
	}
}
`,
    solution: `package main

// Multiply returns the product of two non-negative integers given as digit strings.
func Multiply(num1, num2 string) string {
	if num1 == "0" || num2 == "0" {
		return "0"
	}
	m, n := len(num1), len(num2)
	pos := make([]int, m+n) // pos[k] holds the digit value at position k before normalisation
	for i := m - 1; i >= 0; i-- {
		for j := n - 1; j >= 0; j-- {
			mul := int(num1[i]-'0') * int(num2[j]-'0')
			p1, p2 := i+j, i+j+1 // p1 is the tens position, p2 the units
			sum := mul + pos[p2]
			pos[p2] = sum % 10
			pos[p1] += sum / 10
		}
	}
	var out []byte
	for _, v := range pos {
		if len(out) == 0 && v == 0 {
			continue // skip leading zeros
		}
		out = append(out, byte(v)+'0')
	}
	return string(out)
}
`,
    hints: [
      'Allocate a result array of length len(num1)+len(num2). The product of a num1 digit at index i and a num2 digit at index j contributes to positions i+j (tens) and i+j+1 (units) of that array.',
      "For each pair (i, j), compute mul = int(num1[i]-'0') * int(num2[j]-'0'). Then sum = mul + pos[i+j+1]; pos[i+j+1] = sum%10; pos[i+j] += sum/10. This handles carrying without a separate pass.",
      'After filling the array, skip leading zeros and build the output string. The zero-times-anything case is worth special-casing at the top to avoid an empty output.',
    ],
  },

  // ─── 8. String to Integer (atoi) ─────────────────────────────────────────
  {
    id: 'lc_8_string_to_integer_atoi',
    title: 'String to Integer (atoi)',
    difficulty: 'medium',
    tags: ['Strings'],
    description: `Implement \`MyAtoi\` which converts a string to a 32-bit signed integer by following these steps in order:

1. Skip any leading whitespace.
2. Read an optional \`+\` or \`-\` sign.
3. Read digits until a non-digit character or the end of the string.
4. Clamp the result to the 32-bit signed range [−2^31, 2^31−1].

Return 0 if no digits are found.

**Example 1:**
\`\`\`
Input:  s = "   -42"
Output: -42
\`\`\`

**Example 2:**
\`\`\`
Input:  s = "4193 with words"
Output: 4193
\`\`\`

**Constraints:**
- 0 <= len(s) <= 200
- s consists of English letters, digits, spaces, and the characters '+' and '-'`,
    code: `package main

// MyAtoi converts a string to a 32-bit signed integer following the atoi rules.
func MyAtoi(s string) int {
	// TODO: skip spaces, read sign, accumulate digits, clamp to 32-bit range
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMyAtoi(t *testing.T) {
	tests := []struct {
		s    string
		want int
	}{
		{"42", 42},
		{"   -42", -42},
		{"4193 with words", 4193},
		{"+100", 100},
		{"2147483648", 2147483647},
		{"-2147483649", -2147483648},
		{"", 0},
		{"words and 987", 0},
		{"  -0012", -12},
		{"-2147483648", -2147483648},
	}
	for _, tt := range tests {
		got := MyAtoi(tt.s)
		if got != tt.want {
			t.Errorf("MyAtoi(%q) = %d, want %d", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MyAtoi converts a string to a 32-bit signed integer following the atoi rules.
func MyAtoi(s string) int {
	const maxInt32 = 1<<31 - 1
	const minInt32 = -(1 << 31)

	i, n := 0, len(s)
	for i < n && s[i] == ' ' {
		i++
	}
	sign := 1
	if i < n && (s[i] == '+' || s[i] == '-') {
		if s[i] == '-' {
			sign = -1
		}
		i++
	}
	result := 0
	for i < n && s[i] >= '0' && s[i] <= '9' {
		digit := int(s[i] - '0')
		// Check overflow before updating: if result*10+digit > maxInt32, clamp.
		if result > (maxInt32-digit)/10 {
			if sign == 1 {
				return maxInt32
			}
			return minInt32
		}
		result = result*10 + digit
		i++
	}
	return sign * result
}
`,
    hints: [
      "Three sequential phases: (1) skip spaces with for i < n && s[i] == ' ' { i++ }; (2) read the optional sign and remember it; (3) accumulate digits while s[i] >= '0' && s[i] <= '9'.",
      "In phase 3, convert the digit byte with int(s[i]-'0'). Stop as soon as a non-digit appears — do not skip it.",
      "Overflow check before updating: if result > (maxInt32 - digit) / 10, adding digit would exceed 32-bit bounds. Return maxInt32 for positive and minInt32 for negative. Use constants (1<<31 - 1 and -(1<<31)) to avoid importing math.",
    ],
  },

  // ─── 9. Simplify Unix Path ───────────────────────────────────────────────
  {
    id: 'lc_71_simplify_unix_path',
    title: 'Simplify Unix Path',
    difficulty: 'medium',
    tags: ['Strings', 'Stacks'],
    description: `Given an absolute Unix file-system path \`path\`, return its canonical (simplified) form. The rules are:

- A single dot \`.\` refers to the current directory; ignore it.
- A double dot \`...\` moves up one level; pop the last directory if one exists.

Wait — only \`.\` and \`..\` are special. Any other token (including \`...\`) is a valid directory name.

- Multiple consecutive slashes are treated as a single slash.
- The result always starts with \`/\` and never ends with \`/\` (unless it is the root).

**Example 1:**
\`\`\`
Input:  path = "/home//foo/"
Output: "/home/foo"
\`\`\`

**Example 2:**
\`\`\`
Input:  path = "/a/./b/../../c/"
Output: "/c"
\`\`\`

**Constraints:**
- 1 <= len(path) <= 3000
- path is a valid absolute Unix path starting with '/'`,
    code: `package main

// SimplifyPath returns the canonical form of an absolute Unix path.
func SimplifyPath(path string) string {
	// TODO: split on "/", skip "." and empty segments, pop the stack on "..", then join
	return ""
}
`,
    testCode: `package main

import "testing"

func TestSimplifyPath(t *testing.T) {
	tests := []struct {
		path, want string
	}{
		{"/home/", "/home"},
		{"/../", "/"},
		{"/home//foo/", "/home/foo"},
		{"/a/./b/../../c/", "/c"},
		{"/...", "/..."},
		{"/a//b////c/d//././/..", "/a/b/c"},
		{"/", "/"},
	}
	for _, tt := range tests {
		got := SimplifyPath(tt.path)
		if got != tt.want {
			t.Errorf("SimplifyPath(%q) = %q, want %q", tt.path, got, tt.want)
		}
	}
}
`,
    solution: `package main

import "strings"

// SimplifyPath returns the canonical form of an absolute Unix path.
func SimplifyPath(path string) string {
	parts := strings.Split(path, "/")
	var stack []string
	for _, p := range parts {
		switch p {
		case "", ".":
			// empty segment (from leading slash or "//") or current dir: skip
		case "..":
			if len(stack) > 0 {
				stack = stack[:len(stack)-1]
			}
		default:
			stack = append(stack, p)
		}
	}
	return "/" + strings.Join(stack, "/")
}
`,
    hints: [
      'strings.Split(path, "/") turns the path into segments. Multiple consecutive slashes produce empty strings — treat them like ".".',
      'Use a []string as a stack. Push every segment that is not ".", "..", or empty. On "..", pop the top (if the stack is not empty).',
      'At the end, strings.Join(stack, "/") glues the segments back together. Prepend "/" and you have the canonical path. The root "/" is handled for free because Join of an empty slice is "".',
    ],
  },

  // ─── 10. Longest Palindromic Substring ───────────────────────────────────
  {
    id: 'lc_005_longest_palindromic_substring',
    title: 'Longest Palindromic Substring',
    difficulty: 'medium',
    tags: ['Strings', 'Two Pointers'],
    description: `Given a string \`s\`, return the longest substring of \`s\` that is a palindrome. If several substrings tie for longest, return any one of them.

**Example 1:**
\`\`\`
Input:  s = "babad"
Output: "bab"   (or "aba" — both are accepted)
\`\`\`

**Example 2:**
\`\`\`
Input:  s = "cbbd"
Output: "bb"
\`\`\`

**Constraints:**
- 1 <= len(s) <= 1000
- s consists of lowercase English letters`,
    code: `package main

// LongestPalindrome returns the longest palindromic substring of s.
func LongestPalindrome(s string) string {
	// TODO: for each index, expand outward in two modes (odd- and even-length centres)
	// and keep track of the longest palindrome found so far
	return ""
}
`,
    testCode: `package main

import "testing"

// isPalin checks whether a string reads the same forwards and backwards.
func isPalin(s string) bool {
	for l, r := 0, len(s)-1; l < r; l, r = l+1, r-1 {
		if s[l] != s[r] {
			return false
		}
	}
	return true
}

func TestLongestPalindrome(t *testing.T) {
	tests := []struct {
		s       string
		wantLen int // length of the expected palindrome; content may vary
	}{
		{"babad", 3},
		{"cbbd", 2},
		{"a", 1},
		{"racecar", 7},
		{"ac", 1},
		{"aaaa", 4},
		{"abba", 4},
	}
	for _, tt := range tests {
		got := LongestPalindrome(tt.s)
		if len(got) != tt.wantLen {
			t.Errorf("LongestPalindrome(%q) = %q (len %d), want len %d",
				tt.s, got, len(got), tt.wantLen)
			continue
		}
		if !isPalin(got) {
			t.Errorf("LongestPalindrome(%q) = %q: not a palindrome", tt.s, got)
		}
	}
}
`,
    solution: `package main

// LongestPalindrome returns the longest palindromic substring of s.
func LongestPalindrome(s string) string {
	start, maxLen := 0, 1

	expand := func(lo, hi int) {
		for lo >= 0 && hi < len(s) && s[lo] == s[hi] {
			lo--
			hi++
		}
		// After the loop, s[lo+1 : hi] is the palindrome (length hi-lo-1).
		if length := hi - lo - 1; length > maxLen {
			maxLen = length
			start = lo + 1
		}
	}

	for i := 0; i < len(s); i++ {
		expand(i, i)   // odd-length palindrome centred at i
		expand(i, i+1) // even-length palindrome centred between i and i+1
	}
	return s[start : start+maxLen]
}
`,
    hints: [
      'A palindrome has a centre: a single character (odd length) or the gap between two equal adjacent characters (even length). Try every position as a centre.',
      'Write a helper expand(lo, hi int) that expands outward while s[lo] == s[hi] and both indices stay in bounds. After the loop, s[lo+1:hi] is the palindrome just found.',
      'Call expand(i, i) and expand(i, i+1) for each index i. Keep start and maxLen updated. Because expand is a closure, it can update these directly without returning them.',
    ],
  },

  // ─── 11. Count Palindromic Substrings ────────────────────────────────────
  {
    id: 'lc_647_palindromic_substrings',
    title: 'Count Palindromic Substrings',
    difficulty: 'medium',
    tags: ['Strings', 'Two Pointers'],
    description: `Given a string \`s\`, return the total number of substrings that are palindromes. A single character always counts as a palindrome.

**Example 1:**
\`\`\`
Input:  s = "abc"
Output: 3   (each single character)
\`\`\`

**Example 2:**
\`\`\`
Input:  s = "aaa"
Output: 6   ("a", "a", "a", "aa", "aa", "aaa")
\`\`\`

**Constraints:**
- 1 <= len(s) <= 1000
- s consists of lowercase English letters`,
    code: `package main

// CountSubstrings returns the number of palindromic substrings in s.
func CountSubstrings(s string) int {
	// TODO: expand around each centre (odd and even) and count every successful expansion
	return 0
}
`,
    testCode: `package main

import "testing"

func TestCountSubstrings(t *testing.T) {
	tests := []struct {
		s    string
		want int
	}{
		{"abc", 3},
		{"aaa", 6},
		{"aba", 4},
		{"a", 1},
		{"aa", 3},
		{"abbc", 5},
		{"racecar", 10},
	}
	for _, tt := range tests {
		got := CountSubstrings(tt.s)
		if got != tt.want {
			t.Errorf("CountSubstrings(%q) = %d, want %d", tt.s, got, tt.want)
		}
	}
}
`,
    solution: `package main

// CountSubstrings returns the number of palindromic substrings in s.
func CountSubstrings(s string) int {
	count := 0
	expand := func(lo, hi int) {
		for lo >= 0 && hi < len(s) && s[lo] == s[hi] {
			count++ // s[lo:hi+1] is a palindrome
			lo--
			hi++
		}
	}
	for i := 0; i < len(s); i++ {
		expand(i, i)   // odd-length centres
		expand(i, i+1) // even-length centres
	}
	return count
}
`,
    hints: [
      'Reuse the expand-around-centre idea from Longest Palindromic Substring. The only change: instead of tracking the longest span, increment a counter each time the expansion succeeds.',
      'Each successful step inside the while loop means a new palindrome was found. Count it immediately with count++.',
      'Verify on "aaa": centre i=1 (odd) expands three times — "a", "aaa" after two steps — wait, it expands to (0,2) giving "aaa" in one step after (1,1). Re-read: each step of the loop counts one palindrome. i=1 odd: (1,1)→count, (0,2)→count, (-1,3)→stop → 2 palindromes. Add centres for i=0, i=2 and even pairs to reach 6.',
    ],
  },

  // ─── 12. LCS Table Fill (teaching problem) ───────────────────────────────
  {
    id: 'str_02_lcs_table_fill',
    title: 'Tabulate Common Subsequences',
    difficulty: 'easy',
    tags: ['Strings', 'Dynamic Programming'],
    description: `Given two strings \`s\` and \`t\` (each at most 6 characters, lowercase), return the length of their longest common subsequence (LCS).

A **subsequence** is any subset of characters taken in order without rearranging. For example, "ace" is a subsequence of "abcde".

Solve it by filling a 2-D table: \`dp[i][j]\` = LCS length of \`s[:i]\` and \`t[:j]\`. Each cell follows one rule:

- If \`s[i-1] == t[j-1]\`: \`dp[i][j] = dp[i-1][j-1] + 1\`
- Otherwise: \`dp[i][j] = max(dp[i-1][j], dp[i][j-1])\`

**Example 1:**
\`\`\`
Input:  s = "abcde", t = "ace"
Output: 3   (the subsequence "ace")
\`\`\`

**Example 2:**
\`\`\`
Input:  s = "abc", t = "def"
Output: 0
\`\`\`

**Constraints:**
- 0 <= len(s), len(t) <= 6
- s and t consist of lowercase letters`,
    code: `package main

// LCSLength returns the length of the longest common subsequence of s and t.
func LCSLength(s, t string) int {
	// TODO: allocate a (len(s)+1) x (len(t)+1) table of ints; fill row by row
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLCSLength(t *testing.T) {
	tests := []struct {
		s, tt string
		want  int
	}{
		{"abcde", "ace", 3},
		{"abc", "abc", 3},
		{"abc", "def", 0},
		{"ab", "b", 1},
		{"aab", "azb", 2},
		{"", "ab", 0},
		{"a", "a", 1},
	}
	for _, tc := range tests {
		got := LCSLength(tc.s, tc.tt)
		if got != tc.want {
			t.Errorf("LCSLength(%q, %q) = %d, want %d", tc.s, tc.tt, got, tc.want)
		}
	}
}
`,
    solution: `package main

// LCSLength returns the length of the longest common subsequence of s and t.
func LCSLength(s, t string) int {
	m, n := len(s), len(t)
	// dp[i][j] = LCS length of s[:i] and t[:j]
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if s[i-1] == t[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}
	return dp[m][n]
}
`,
    hints: [
      'Allocate dp as a (m+1) × (n+1) slice of int slices. The extra row and column of zeros serve as base cases: LCS of anything with an empty string is 0.',
      'Fill the table left-to-right, top-to-bottom. At each (i, j): if s[i-1] == t[j-1], this character extends the LCS of the two shorter prefixes — take dp[i-1][j-1]+1. Otherwise, the best you can do is the larger of skipping from s (dp[i-1][j]) or skipping from t (dp[i][j-1]).',
      "Trace the \"abcde\" vs \"ace\" table by hand: row by row you'll see the diagonal bumps grow wherever characters match. The answer is in dp[m][n].",
    ],
  },

  // ─── 13. Longest Common Subsequence ──────────────────────────────────────
  {
    id: 'lc_1143_longest_common_subsequence',
    title: 'Longest Common Subsequence',
    difficulty: 'medium',
    tags: ['Strings', 'Dynamic Programming'],
    description: `Given two strings \`text1\` and \`text2\`, return the length of their longest common subsequence. If there is no common subsequence, return 0.

A **subsequence** is a sequence derived from a string by deleting some or no characters without changing the order of the remaining characters.

**Example 1:**
\`\`\`
Input:  text1 = "abcde", text2 = "ace"
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input:  text1 = "abc", text2 = "def"
Output: 0
\`\`\`

**Constraints:**
- 1 <= len(text1), len(text2) <= 1000
- text1 and text2 consist of lowercase English letters`,
    code: `package main

// LongestCommonSubsequence returns the length of the LCS of text1 and text2.
func LongestCommonSubsequence(text1, text2 string) int {
	// TODO: same DP table as before — allocate, fill, return dp[m][n]
	return 0
}
`,
    testCode: `package main

import "testing"

func TestLongestCommonSubsequence(t *testing.T) {
	tests := []struct {
		text1, text2 string
		want         int
	}{
		{"abcde", "ace", 3},
		{"abc", "abc", 3},
		{"abc", "def", 0},
		{"ABCBDAB", "BDCAB", 4},
		{"", "abc", 0},
		{"abc", "", 0},
		{"a", "a", 1},
	}
	for _, tt := range tests {
		got := LongestCommonSubsequence(tt.text1, tt.text2)
		if got != tt.want {
			t.Errorf("LongestCommonSubsequence(%q, %q) = %d, want %d",
				tt.text1, tt.text2, got, tt.want)
		}
	}
}
`,
    solution: `package main

// LongestCommonSubsequence returns the length of the LCS of text1 and text2.
func LongestCommonSubsequence(text1, text2 string) int {
	m, n := len(text1), len(text2)
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if text1[i-1] == text2[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}
	return dp[m][n]
}
`,
    hints: [
      'This is exactly the same recurrence as Tabulate Common Subsequences, now applied to strings up to 1000 characters. The table has (m+1) × (n+1) cells.',
      'The two decisions at each cell: if the characters match, extend the diagonal by one; otherwise carry forward the best of the cell above or the cell to the left.',
      'Time is O(m × n), space is also O(m × n). If you want O(min(m,n)) space, you only need the previous row — but the 2-D form is clearer and passes within limits.',
    ],
  },

  // ─── 14. Edit Distance ───────────────────────────────────────────────────
  {
    id: 'lc_072_edit_distance',
    title: 'Edit Distance',
    difficulty: 'hard',
    tags: ['Strings', 'Dynamic Programming'],
    description: `Given two strings \`word1\` and \`word2\`, return the minimum number of single-character operations needed to transform \`word1\` into \`word2\`. The allowed operations are:

- **Insert** one character
- **Delete** one character
- **Replace** one character with another

**Example 1:**
\`\`\`
Input:  word1 = "horse", word2 = "ros"
Output: 3
Explanation: horse → rorse (replace h→r) → rose (delete r) → ros (delete e)
\`\`\`

**Example 2:**
\`\`\`
Input:  word1 = "intention", word2 = "execution"
Output: 5
\`\`\`

**Constraints:**
- 0 <= len(word1), len(word2) <= 500
- word1 and word2 consist of lowercase English letters`,
    code: `package main

// MinDistance returns the minimum edit distance between word1 and word2.
func MinDistance(word1, word2 string) int {
	// TODO: same (m+1)×(n+1) table as LCS, but initialise edges with i and j,
	// and choose min(insert, delete, replace) when characters differ
	return 0
}
`,
    testCode: `package main

import "testing"

func TestMinDistance(t *testing.T) {
	tests := []struct {
		word1, word2 string
		want         int
	}{
		{"horse", "ros", 3},
		{"intention", "execution", 5},
		{"", "abc", 3},
		{"abc", "", 3},
		{"a", "b", 1},
		{"abc", "abc", 0},
		{"ab", "bc", 2},
		{"kitten", "sitting", 3},
	}
	for _, tt := range tests {
		got := MinDistance(tt.word1, tt.word2)
		if got != tt.want {
			t.Errorf("MinDistance(%q, %q) = %d, want %d",
				tt.word1, tt.word2, got, tt.want)
		}
	}
}
`,
    solution: `package main

// MinDistance returns the minimum edit distance between word1 and word2.
func MinDistance(word1, word2 string) int {
	m, n := len(word1), len(word2)
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}
	// Base cases: transforming a prefix into an empty string costs its length.
	for i := 0; i <= m; i++ {
		dp[i][0] = i
	}
	for j := 0; j <= n; j++ {
		dp[0][j] = j
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if word1[i-1] == word2[j-1] {
				dp[i][j] = dp[i-1][j-1] // characters match: free
			} else {
				// insert: finish word2[:j] from word1[:i] by inserting word2[j-1] → dp[i][j-1]+1
				// delete: remove word1[i-1] and solve the rest → dp[i-1][j]+1
				// replace: replace word1[i-1] with word2[j-1] → dp[i-1][j-1]+1
				dp[i][j] = min(dp[i][j-1], min(dp[i-1][j], dp[i-1][j-1])) + 1
			}
		}
	}
	return dp[m][n]
}
`,
    hints: [
      'Start with the LCS table structure. The key difference: initialise dp[i][0] = i (delete all of word1 to get empty word2) and dp[0][j] = j (insert all of word2 from empty word1). Without this the base cases are wrong.',
      'When characters match, dp[i][j] = dp[i-1][j-1] — zero cost, same as LCS. When they differ, choose the cheapest of three operations: insert (dp[i][j-1]+1), delete (dp[i-1][j]+1), or replace (dp[i-1][j-1]+1).',
      'Verify on "horse" vs "ros" by filling a 6×4 table by hand. Each cell is determined by just three neighbours, so tracing 20 cells is enough to build intuition for the recurrence.',
    ],
  },

  // ─── 15. Shortest Common Supersequence ───────────────────────────────────
  {
    id: 'lc_1092_shortest_common_supersequence',
    title: 'Shortest Common Supersequence',
    difficulty: 'hard',
    tags: ['Strings', 'Dynamic Programming'],
    description: `Given two strings \`str1\` and \`str2\`, return the shortest string that has both \`str1\` and \`str2\` as subsequences. If there are multiple valid answers, return any one of them.

**Example 1:**
\`\`\`
Input:  str1 = "abac", str2 = "cab"
Output: "cabac"
Explanation: "abac" appears as a→b→a→c (positions 1,2,3,4) and "cab" as c→a→b (positions 0,1,2).
\`\`\`

**Example 2:**
\`\`\`
Input:  str1 = "abc", str2 = "abc"
Output: "abc"
\`\`\`

**Constraints:**
- 1 <= len(str1), len(str2) <= 1000
- str1 and str2 consist of lowercase English letters`,
    code: `package main

// ShortestCommonSupersequence returns the shortest string containing both
// str1 and str2 as subsequences.
func ShortestCommonSupersequence(str1, str2 string) string {
	// TODO: build the LCS DP table, then trace back: shared chars appear once,
	// unshared chars from whichever string moved
	return ""
}
`,
    testCode: `package main

import "testing"

func TestShortestCommonSupersequence(t *testing.T) {
	isSubseq := func(sub, s string) bool {
		j := 0
		for i := 0; i < len(s) && j < len(sub); i++ {
			if s[i] == sub[j] {
				j++
			}
		}
		return j == len(sub)
	}

	tests := []struct {
		str1, str2 string
		wantLen    int
	}{
		{"abac", "cab", 5},
		{"ab", "ba", 3},
		{"abc", "abc", 3},
		{"a", "b", 2},
		{"", "abc", 3},
		{"abc", "", 3},
		{"xyz", "abc", 6},
	}
	for _, tt := range tests {
		got := ShortestCommonSupersequence(tt.str1, tt.str2)
		if len(got) != tt.wantLen {
			t.Errorf("ShortestCommonSupersequence(%q, %q) = %q (len %d), want len %d",
				tt.str1, tt.str2, got, len(got), tt.wantLen)
			continue
		}
		if !isSubseq(tt.str1, got) {
			t.Errorf("ShortestCommonSupersequence(%q, %q) = %q: %q is not a subsequence",
				tt.str1, tt.str2, got, tt.str1)
		}
		if !isSubseq(tt.str2, got) {
			t.Errorf("ShortestCommonSupersequence(%q, %q) = %q: %q is not a subsequence",
				tt.str1, tt.str2, got, tt.str2)
		}
	}
}
`,
    solution: `package main

// ShortestCommonSupersequence returns the shortest string containing both
// str1 and str2 as subsequences.
func ShortestCommonSupersequence(str1, str2 string) string {
	m, n := len(str1), len(str2)

	// Step 1: build the LCS DP table (same recurrence as LongestCommonSubsequence).
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if str1[i-1] == str2[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else {
				dp[i][j] = max(dp[i-1][j], dp[i][j-1])
			}
		}
	}

	// Step 2: trace back from dp[m][n] to reconstruct the SCS.
	// A shared LCS character appears once; unshared characters come from
	// whichever string moved to reach this cell.
	var out []byte
	i, j := m, n
	for i > 0 && j > 0 {
		if str1[i-1] == str2[j-1] {
			out = append(out, str1[i-1]) // part of the LCS: include once
			i--
			j--
		} else if dp[i-1][j] > dp[i][j-1] {
			out = append(out, str1[i-1]) // str1 moved down: include str1's char
			i--
		} else {
			out = append(out, str2[j-1]) // str2 moved right: include str2's char
			j--
		}
	}
	// Drain any remaining characters from the string that still has some.
	for i > 0 {
		out = append(out, str1[i-1])
		i--
	}
	for j > 0 {
		out = append(out, str2[j-1])
		j--
	}
	// Traceback builds the result in reverse; flip it.
	for l, r := 0, len(out)-1; l < r; l, r = l+1, r-1 {
		out[l], out[r] = out[r], out[l]
	}
	return string(out)
}
`,
    hints: [
      'The shortest common supersequence has length len(str1) + len(str2) - LCS(str1, str2). Build the full LCS DP table first — you need it to trace back the actual string, not just the length.',
      'Trace back from dp[m][n]. When str1[i-1] == str2[j-1], this character is part of the LCS: include it once and move both i and j. Otherwise, follow the larger neighbour (dp[i-1][j] vs dp[i][j-1]) and include the character from the string that moved.',
      'After the loop, one string may still have characters left. Drain it completely — those characters have no match in the other string and must appear in the SCS. Collect everything in an output slice built right-to-left, then reverse it.',
    ],
  },
]

export const STRINGS_PROBLEMS: Problem[] = drafts.map((d, i) => ({
  ...d,
  category: 'Strings',
  order: 10201 + i,
  acceptanceRate: 0,
  totalAttempts: 0,
}))
