import { Problem } from '../types';

export const PROBLEMS_MOCK_INTERVIEW_EASY_791_805: Problem[] = [
  // Problem 791: FizzBuzz
  {
    id: 'lc_791_fizzbuzz',
    title: 'FizzBuzz',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 791,
    tags: ['Interview', 'Easy', 'Foundation', 'Logic'],
    acceptanceRate: 72,
    totalAttempts: 4200,
    description: `
Given an integer n, return a string array answer (1-indexed) where:
- answer[i] == "FizzBuzz" if i is divisible by both 3 and 5
- answer[i] == "Fizz" if i is divisible by 3
- answer[i] == "Buzz" if i is divisible by 5
- answer[i] == i (as a string) if none of the above conditions are met

**Example 1:**
\`\`\`
Input: n = 3
Output: ["1","2","Fizz"]
\`\`\`

**Example 2:**
\`\`\`
Input: n = 5
Output: ["1","2","Fizz","4","Buzz"]
\`\`\`

**Example 3:**
\`\`\`
Input: n = 15
Output: ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]
\`\`\`

**Constraints:**
- 1 <= n <= 10^4
    `.trim(),
    code: `package main

import "strconv"

func fizzBuzz(n int) []string {
    result := make([]string, n)

    for i := 1; i <= n; i++ {
        if i%15 == 0 {
            result[i-1] = "FizzBuzz"
        } else if i%3 == 0 {
            result[i-1] = "Fizz"
        } else if i%5 == 0 {
            result[i-1] = "Buzz"
        } else {
            result[i-1] = strconv.Itoa(i)
        }
    }

    return result
}`,
    testCode: `package main

import (
    "testing"
)

func TestFizzBuzz(t *testing.T) {
    tests := []struct {
        n    int
        want []string
    }{
        {3, []string{"1", "2", "Fizz"}},
        {5, []string{"1", "2", "Fizz", "4", "Buzz"}},
        {15, []string{"1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"}},
        {1, []string{"1"}},
    }

    for _, tt := range tests {
        result := fizzBuzz(tt.n)
        if len(result) != len(tt.want) {
            t.Errorf("fizzBuzz(%d) = %v, want %v", tt.n, result, tt.want)
        }
        for i, v := range result {
            if v != tt.want[i] {
                t.Errorf("fizzBuzz(%d)[%d] = %s, want %s", tt.n, i, v, tt.want[i])
            }
        }
    }
}`,
    solution: `package main

import "strconv"

func fizzBuzz(n int) []string {
    result := make([]string, n)

    for i := 1; i <= n; i++ {
        if i%15 == 0 {
            result[i-1] = "FizzBuzz"
        } else if i%3 == 0 {
            result[i-1] = "Fizz"
        } else if i%5 == 0 {
            result[i-1] = "Buzz"
        } else {
            result[i-1] = strconv.Itoa(i)
        }
    }

    return result
}`,
    hints: [
      'Start by iterating through numbers from 1 to n. For each number, check divisibility conditions in order.',
      'Check if divisible by 15 first (both 3 and 5), then by 3, then by 5. This ordering matters to handle the FizzBuzz case correctly.',
      'Convert numbers to strings using strconv.Itoa when the number doesn\'t meet any divisibility condition.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 792: Palindrome Number
  {
    id: 'lc_792_palindrome_number',
    title: 'Palindrome Number',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 792,
    tags: ['Interview', 'Easy', 'Math', 'String'],
    acceptanceRate: 56,
    totalAttempts: 3800,
    description: `
Given an integer x, return true if x is a palindrome, and false otherwise.

A palindrome is a number that reads the same forward and backward.

**Example 1:**
\`\`\`
Input: x = 121
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: x = -121
Output: false
Explanation: From left to right, it reads -121. From right to left, it becomes 121-. Therefore it is not a palindrome.
\`\`\`

**Example 3:**
\`\`\`
Input: x = 10
Output: false
Explanation: Reads 01 from right to left. Therefore it is not a palindrome.
\`\`\`

**Constraints:**
- -2^31 <= x <= 2^31 - 1

**Follow-up:** Can you solve it without converting the integer to a string?
    `.trim(),
    code: `package main

func isPalindrome(x int) bool {
    // Negative numbers are not palindromes
    if x < 0 {
        return false
    }

    // Numbers ending with 0 (except 0 itself) are not palindromes
    if x != 0 && x%10 == 0 {
        return false
    }

    // Reverse half of the number and compare
    reversed := 0
    for x > reversed {
        reversed = reversed*10 + x%10
        x /= 10
    }

    // For even length: x == reversed
    // For odd length: x == reversed/10 (middle digit doesn't need to match itself)
    return x == reversed || x == reversed/10
}`,
    testCode: `package main

import (
    "testing"
)

func TestIsPalindrome(t *testing.T) {
    tests := []struct {
        x    int
        want bool
    }{
        {121, true},
        {-121, false},
        {10, false},
        {0, true},
        {9, true},
        {1001, true},
        {1000, false},
    }

    for _, tt := range tests {
        result := isPalindrome(tt.x)
        if result != tt.want {
            t.Errorf("isPalindrome(%d) = %v, want %v", tt.x, result, tt.want)
        }
    }
}`,
    solution: `package main

func isPalindrome(x int) bool {
    // Negative numbers are not palindromes
    if x < 0 {
        return false
    }

    // Numbers ending with 0 (except 0 itself) are not palindromes
    if x != 0 && x%10 == 0 {
        return false
    }

    // Reverse half of the number and compare
    reversed := 0
    for x > reversed {
        reversed = reversed*10 + x%10
        x /= 10
    }

    // For even length: x == reversed
    // For odd length: x == reversed/10 (middle digit doesn't need to match itself)
    return x == reversed || x == reversed/10
}`,
    hints: [
      'Negative numbers cannot be palindromes. Also, numbers ending with 0 (except 0 itself) cannot be palindromes.',
      'You can reverse half of the number and compare it with the other half without converting to a string.',
      'Keep extracting the last digit of x and building the reversed number until x becomes smaller than the reversed number.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 793: Valid Parentheses
  {
    id: 'lc_793_valid_parentheses',
    title: 'Valid Parentheses',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 793,
    tags: ['Interview', 'Easy', 'Stack', 'String'],
    acceptanceRate: 68,
    totalAttempts: 5200,
    description: `
Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

**Example 1:**
\`\`\`
Input: s = "()"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: s = "()[]{}"
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: s = "(]"
Output: false
\`\`\`

**Example 4:**
\`\`\`
Input: s = "([)]"
Output: false
\`\`\`

**Constraints:**
- 1 <= s.length <= 10^4
- s consists of parentheses only '()[]{}'
    `.trim(),
    code: `package main

func isValid(s string) bool {
    stack := []rune{}
    pairs := map[rune]rune{
        ')': '(',
        '}': '{',
        ']': '[',
    }

    for _, char := range s {
        if char == '(' || char == '{' || char == '[' {
            stack = append(stack, char)
        } else {
            if len(stack) == 0 || stack[len(stack)-1] != pairs[char] {
                return false
            }
            stack = stack[:len(stack)-1]
        }
    }

    return len(stack) == 0
}`,
    testCode: `package main

import (
    "testing"
)

func TestIsValid(t *testing.T) {
    tests := []struct {
        s    string
        want bool
    }{
        {"()", true},
        {"()[]{}", true},
        {"(]", false},
        {"([)]", false},
        {"{[]}", true},
        {"", true},
        {"(", false},
        {")", false},
    }

    for _, tt := range tests {
        result := isValid(tt.s)
        if result != tt.want {
            t.Errorf("isValid(%q) = %v, want %v", tt.s, result, tt.want)
        }
    }
}`,
    solution: `package main

func isValid(s string) bool {
    stack := []rune{}
    pairs := map[rune]rune{
        ')': '(',
        '}': '{',
        ']': '[',
    }

    for _, char := range s {
        if char == '(' || char == '{' || char == '[' {
            stack = append(stack, char)
        } else {
            if len(stack) == 0 || stack[len(stack)-1] != pairs[char] {
                return false
            }
            stack = stack[:len(stack)-1]
        }
    }

    return len(stack) == 0
}`,
    hints: [
      'Use a stack to keep track of opening brackets. When you encounter a closing bracket, check if it matches the most recent opening bracket.',
      'Use a map to store the relationship between closing and opening brackets for easy lookup.',
      'If the stack is not empty at the end, it means there are unmatched opening brackets. If you encounter a closing bracket without a matching opening bracket, it\'s invalid.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 794: Merge Two Sorted Lists
  {
    id: 'lc_794_merge_two_sorted_lists',
    title: 'Merge Two Sorted Lists',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 794,
    tags: ['Interview', 'Easy', 'Linked List', 'Recursion'],
    acceptanceRate: 71,
    totalAttempts: 4100,
    description: `
You are given the heads of two sorted linked lists list1 and list2.

Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the two lists.

Return the head of the merged linked list.

**Example 1:**
\`\`\`
Input: list1 = [1,2,4], list2 = [1,3,4]
Output: [1,1,2,3,4,4]
\`\`\`

**Example 2:**
\`\`\`
Input: list1 = [], list2 = []
Output: []
\`\`\`

**Example 3:**
\`\`\`
Input: list1 = [], list2 = [0]
Output: [0]
\`\`\`

**Constraints:**
- The number of nodes in both lists is in the range [0, 50].
- -100 <= Node.val <= 100
- Both list1 and list2 are sorted in non-decreasing order.
    `.trim(),
    code: `package main

type ListNode struct {
    Val  int
    Next *ListNode
}

func mergeTwoLists(list1 *ListNode, list2 *ListNode) *ListNode {
    dummy := &ListNode{Val: 0}
    current := dummy

    for list1 != nil && list2 != nil {
        if list1.Val <= list2.Val {
            current.Next = list1
            list1 = list1.Next
        } else {
            current.Next = list2
            list2 = list2.Next
        }
        current = current.Next
    }

    if list1 != nil {
        current.Next = list1
    } else {
        current.Next = list2
    }

    return dummy.Next
}`,
    testCode: `package main

import (
    "testing"
)

func TestMergeTwoLists(t *testing.T) {
    tests := []struct {
        list1 []int
        list2 []int
        want  []int
    }{
        {[]int{1, 2, 4}, []int{1, 3, 4}, []int{1, 1, 2, 3, 4, 4}},
        {[]int{}, []int{}, []int{}},
        {[]int{}, []int{0}, []int{0}},
        {[]int{2}, []int{1}, []int{1, 2}},
    }

    for _, tt := range tests {
        l1 := sliceToList(tt.list1)
        l2 := sliceToList(tt.list2)
        result := mergeTwoLists(l1, l2)
        resultSlice := listToSlice(result)

        if !slicesEqual(resultSlice, tt.want) {
            t.Errorf("mergeTwoLists(%v, %v) = %v, want %v", tt.list1, tt.list2, resultSlice, tt.want)
        }
    }
}

func sliceToList(slice []int) *ListNode {
    if len(slice) == 0 {
        return nil
    }
    head := &ListNode{Val: slice[0]}
    current := head
    for i := 1; i < len(slice); i++ {
        current.Next = &ListNode{Val: slice[i]}
        current = current.Next
    }
    return head
}

func listToSlice(head *ListNode) []int {
    var result []int
    for head != nil {
        result = append(result, head.Val)
        head = head.Next
    }
    return result
}

func slicesEqual(a, b []int) bool {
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
    solution: `package main

type ListNode struct {
    Val  int
    Next *ListNode
}

func mergeTwoLists(list1 *ListNode, list2 *ListNode) *ListNode {
    dummy := &ListNode{Val: 0}
    current := dummy

    for list1 != nil && list2 != nil {
        if list1.Val <= list2.Val {
            current.Next = list1
            list1 = list1.Next
        } else {
            current.Next = list2
            list2 = list2.Next
        }
        current = current.Next
    }

    if list1 != nil {
        current.Next = list1
    } else {
        current.Next = list2
    }

    return dummy.Next
}`,
    hints: [
      'Use two pointers, one for each list. Start from the head of both lists.',
      'Create a dummy node to simplify the logic. Compare nodes from both lists and attach the smaller one to the result.',
      'After one list is exhausted, attach the remaining nodes from the other list to complete the merge.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 795: Reverse String
  {
    id: 'lc_795_reverse_string',
    title: 'Reverse String',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 795,
    tags: ['Interview', 'Easy', 'String', 'Two Pointers'],
    acceptanceRate: 86,
    totalAttempts: 3500,
    description: `
Write a function that reverses a string. The input string is given as an array of characters s.

You must do this by modifying the input array in-place with O(1) extra memory.

**Example 1:**
\`\`\`
Input: s = ["h","e","l","l","o"]
Output: ["o","l","l","e","h"]
\`\`\`

**Example 2:**
\`\`\`
Input: s = ["H","a","n","n","a","h"]
Output: ["h","a","n","n","a","H"]
\`\`\`

**Constraints:**
- 1 <= s.length <= 10^5
- s[i] is a printable ASCII character.
    `.trim(),
    code: `package main

func reverseString(s []string) {
    left := 0
    right := len(s) - 1

    for left < right {
        s[left], s[right] = s[right], s[left]
        left++
        right--
    }
}`,
    testCode: `package main

import (
    "testing"
)

func TestReverseString(t *testing.T) {
    tests := []struct {
        input []string
        want  []string
    }{
        {[]string{"h", "e", "l", "l", "o"}, []string{"o", "l", "l", "e", "h"}},
        {[]string{"H", "a", "n", "n", "a", "h"}, []string{"h", "a", "n", "n", "a", "H"}},
        {[]string{"a"}, []string{"a"}},
        {[]string{"a", "b"}, []string{"b", "a"}},
    }

    for _, tt := range tests {
        s := make([]string, len(tt.input))
        copy(s, tt.input)
        reverseString(s)

        if len(s) != len(tt.want) {
            t.Errorf("reverseString(%v) length mismatch, got %d, want %d", tt.input, len(s), len(tt.want))
        }
        for i, v := range s {
            if v != tt.want[i] {
                t.Errorf("reverseString(%v) = %v, want %v", tt.input, s, tt.want)
                break
            }
        }
    }
}`,
    solution: `package main

func reverseString(s []string) {
    left := 0
    right := len(s) - 1

    for left < right {
        s[left], s[right] = s[right], s[left]
        left++
        right--
    }
}`,
    hints: [
      'Use two pointers, one at the start and one at the end of the array.',
      'Swap the characters at the two pointers and move them towards the middle.',
      'Continue until the two pointers meet or cross in the middle.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 796: Best Time to Buy and Sell Stock
  {
    id: 'lc_796_best_time_buy_sell_stock',
    title: 'Best Time to Buy and Sell Stock',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 796,
    tags: ['Interview', 'Easy', 'Array', 'Dynamic Programming'],
    acceptanceRate: 59,
    totalAttempts: 4700,
    description: `
You are given an array prices where prices[i] is the price of a given stock on the ith day.

You want to maximize your profit by choosing a single day to buy one stock and a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.

**Example 1:**
\`\`\`
Input: prices = [7,1,5,3,6,4]
Output: 5
Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
\`\`\`

**Example 2:**
\`\`\`
Input: prices = [7,6,4,3,1]
Output: 0
Explanation: In this case, no transactions are done and the max profit = 0.
\`\`\`

**Constraints:**
- 1 <= prices.length <= 10^5
- 0 <= prices[i] <= 10^4
    `.trim(),
    code: `package main

func maxProfit(prices []int) int {
    if len(prices) == 0 {
        return 0
    }

    minPrice := prices[0]
    maxProfit := 0

    for i := 1; i < len(prices); i++ {
        profit := prices[i] - minPrice
        if profit > maxProfit {
            maxProfit = profit
        }
        if prices[i] < minPrice {
            minPrice = prices[i]
        }
    }

    return maxProfit
}`,
    testCode: `package main

import (
    "testing"
)

func TestMaxProfit(t *testing.T) {
    tests := []struct {
        prices []int
        want   int
    }{
        {[]int{7, 1, 5, 3, 6, 4}, 5},
        {[]int{7, 6, 4, 3, 1}, 0},
        {[]int{2, 4, 1}, 2},
        {[]int{1, 2, 3, 4, 5}, 4},
    }

    for _, tt := range tests {
        result := maxProfit(tt.prices)
        if result != tt.want {
            t.Errorf("maxProfit(%v) = %d, want %d", tt.prices, result, tt.want)
        }
    }
}`,
    solution: `package main

func maxProfit(prices []int) int {
    if len(prices) == 0 {
        return 0
    }

    minPrice := prices[0]
    maxProfit := 0

    for i := 1; i < len(prices); i++ {
        profit := prices[i] - minPrice
        if profit > maxProfit {
            maxProfit = profit
        }
        if prices[i] < minPrice {
            minPrice = prices[i]
        }
    }

    return maxProfit
}`,
    hints: [
      'As you iterate through the prices, keep track of the minimum price you\'ve seen so far. This represents the best day to buy.',
      'For each price, calculate the profit if you were to sell at that price (price - minPrice).',
      'Keep track of the maximum profit seen so far and return it at the end.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 797: Majority Element
  {
    id: 'lc_797_majority_element',
    title: 'Majority Element',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 797,
    tags: ['Interview', 'Easy', 'Array', 'Voting'],
    acceptanceRate: 63,
    totalAttempts: 3600,
    description: `
Given an array nums of size n, return the majority element.

The majority element is the element that appears more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array.

**Example 1:**
\`\`\`
Input: nums = [3,2,3]
Output: 3
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2,2,1,1,1,2,2]
Output: 2
\`\`\`

**Constraints:**
- n == nums.length
- 1 <= n <= 5 * 10^4
- -10^9 <= nums[i] <= 10^9

**Follow-up:** Could you solve it in linear time and in O(1) space?
    `.trim(),
    code: `package main

func majorityElement(nums []int) int {
    // Boyer-Moore voting algorithm
    candidate := 0
    count := 0

    for _, num := range nums {
        if count == 0 {
            candidate = num
            count = 1
        } else if num == candidate {
            count++
        } else {
            count--
        }
    }

    return candidate
}`,
    testCode: `package main

import (
    "testing"
)

func TestMajorityElement(t *testing.T) {
    tests := []struct {
        nums []int
        want int
    }{
        {[]int{3, 2, 3}, 3},
        {[]int{2, 2, 1, 1, 1, 2, 2}, 2},
        {[]int{1}, 1},
        {[]int{1, 1, 1, 1, 2}, 1},
    }

    for _, tt := range tests {
        result := majorityElement(tt.nums)
        if result != tt.want {
            t.Errorf("majorityElement(%v) = %d, want %d", tt.nums, result, tt.want)
        }
    }
}`,
    solution: `package main

func majorityElement(nums []int) int {
    // Boyer-Moore voting algorithm
    candidate := 0
    count := 0

    for _, num := range nums {
        if count == 0 {
            candidate = num
            count = 1
        } else if num == candidate {
            count++
        } else {
            count--
        }
    }

    return candidate
}`,
    hints: [
      'Use the Boyer-Moore voting algorithm. Maintain a candidate and a count.',
      'When count reaches 0, update the candidate to the current number. Increment count if current number matches candidate, decrement otherwise.',
      'The last remaining candidate is guaranteed to be the majority element since it appears more than n/2 times.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 798: Contains Duplicate
  {
    id: 'lc_798_contains_duplicate',
    title: 'Contains Duplicate',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 798,
    tags: ['Interview', 'Easy', 'Hash Map', 'Array'],
    acceptanceRate: 74,
    totalAttempts: 4500,
    description: `
Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.

**Example 1:**
\`\`\`
Input: nums = [1,2,3,1]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,3,4]
Output: false
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [99,99]
Output: true
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^5
- -10^9 <= nums[i] <= 10^9
    `.trim(),
    code: `package main

func containsDuplicate(nums []int) bool {
    seen := make(map[int]bool)

    for _, num := range nums {
        if seen[num] {
            return true
        }
        seen[num] = true
    }

    return false
}`,
    testCode: `package main

import (
    "testing"
)

func TestContainsDuplicate(t *testing.T) {
    tests := []struct {
        nums []int
        want bool
    }{
        {[]int{1, 2, 3, 1}, true},
        {[]int{1, 2, 3, 4}, false},
        {[]int{99, 99}, true},
        {[]int{1}, false},
    }

    for _, tt := range tests {
        result := containsDuplicate(tt.nums)
        if result != tt.want {
            t.Errorf("containsDuplicate(%v) = %v, want %v", tt.nums, result, tt.want)
        }
    }
}`,
    solution: `package main

func containsDuplicate(nums []int) bool {
    seen := make(map[int]bool)

    for _, num := range nums {
        if seen[num] {
            return true
        }
        seen[num] = true
    }

    return false
}`,
    hints: [
      'Use a hash map (set) to track numbers you\'ve already seen.',
      'Iterate through the array. For each number, check if it\'s in the set. If yes, return true.',
      'If no duplicates are found after iterating through all numbers, return false.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 799: Roman to Integer
  {
    id: 'lc_799_roman_to_integer',
    title: 'Roman to Integer',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 799,
    tags: ['Interview', 'Easy', 'String', 'Hash Map'],
    acceptanceRate: 69,
    totalAttempts: 3200,
    description: `
Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M.

Symbol       Value
I             1
V             5
X             10
L             50
C             100
D             500
M             1000

For example, 2 is written as II in Roman numeral, just two one's added together. 12 is written as XII, which is simply X + II. The number 27 is written as XXVII, which is XX + V + II.

Roman numerals are usually written largest to smallest from left to right. However, the subtractive case must be applied for four cases: IV (4), IX (9), XL (40), XC (90), CD (400) and CM (900).

Given a Roman numeral string s, convert it to an integer.

**Example 1:**
\`\`\`
Input: s = "III"
Output: 3
Explanation: III = 3.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "LVIII"
Output: 58
Explanation: L = 50, V = 5, III = 3.
\`\`\`

**Example 3:**
\`\`\`
Input: s = "MCMXCIV"
Output: 1994
Explanation: M = 1000, CM = 900, XC = 90 and IV = 4.
\`\`\`

**Constraints:**
- 1 <= s.length <= 15
- s contains only the characters ('I', 'V', 'X', 'L', 'C', 'D', 'M').
- It is guaranteed that s is a valid Roman numeral in the range [1, 3999].
    `.trim(),
    code: `package main

func romanToInt(s string) int {
    romanValues := map[rune]int{
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000,
    }

    result := 0
    prevValue := 0

    // Iterate from right to left
    for i := len(s) - 1; i >= 0; i-- {
        value := romanValues[rune(s[i])]

        // If current value is less than previous, subtract it (subtractive case)
        if value < prevValue {
            result -= value
        } else {
            result += value
        }

        prevValue = value
    }

    return result
}`,
    testCode: `package main

import (
    "testing"
)

func TestRomanToInt(t *testing.T) {
    tests := []struct {
        s    string
        want int
    }{
        {"III", 3},
        {"LVIII", 58},
        {"MCMXCIV", 1994},
        {"IV", 4},
        {"IX", 9},
        {"I", 1},
    }

    for _, tt := range tests {
        result := romanToInt(tt.s)
        if result != tt.want {
            t.Errorf("romanToInt(%q) = %d, want %d", tt.s, result, tt.want)
        }
    }
}`,
    solution: `package main

func romanToInt(s string) int {
    romanValues := map[rune]int{
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000,
    }

    result := 0
    prevValue := 0

    // Iterate from right to left
    for i := len(s) - 1; i >= 0; i-- {
        value := romanValues[rune(s[i])]

        // If current value is less than previous, subtract it (subtractive case)
        if value < prevValue {
            result -= value
        } else {
            result += value
        }

        prevValue = value
    }

    return result
}`,
    hints: [
      'Iterate through the Roman numeral string from right to left, not left to right.',
      'Use a map to store the value of each Roman character.',
      'If a character\'s value is less than the previous character\'s value, subtract it (subtractive case like IV, IX). Otherwise, add it.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 800: First Unique Character in String
  {
    id: 'lc_800_first_unique_char',
    title: 'First Unique Character in a String',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 800,
    tags: ['Interview', 'Easy', 'String', 'Hash Map'],
    acceptanceRate: 64,
    totalAttempts: 3900,
    description: `
Given a string s, find the first non-repeating character in it and return its index. If the string does not contain a non-repeating character, return -1.

**Example 1:**
\`\`\`
Input: s = "leetcode"
Output: 0
\`\`\`

**Example 2:**
\`\`\`
Input: s = "loveleetcode"
Output: 2
\`\`\`

**Example 3:**
\`\`\`
Input: s = "aabb"
Output: -1
\`\`\`

**Constraints:**
- 1 <= s.length <= 10^5
- s consists of only lowercase English letters.
    `.trim(),
    code: `package main

func firstUniqChar(s string) int {
    // Count frequency of each character
    charCount := make(map[rune]int)
    for _, char := range s {
        charCount[char]++
    }

    // Find first character with count 1
    for i, char := range s {
        if charCount[char] == 1 {
            return i
        }
    }

    return -1
}`,
    testCode: `package main

import (
    "testing"
)

func TestFirstUniqChar(t *testing.T) {
    tests := []struct {
        s    string
        want int
    }{
        {"leetcode", 0},
        {"loveleetcode", 2},
        {"aabb", -1},
        {"a", 0},
        {"au", 0},
        {"aa", -1},
    }

    for _, tt := range tests {
        result := firstUniqChar(tt.s)
        if result != tt.want {
            t.Errorf("firstUniqChar(%q) = %d, want %d", tt.s, result, tt.want)
        }
    }
}`,
    solution: `package main

func firstUniqChar(s string) int {
    // Count frequency of each character
    charCount := make(map[rune]int)
    for _, char := range s {
        charCount[char]++
    }

    // Find first character with count 1
    for i, char := range s {
        if charCount[char] == 1 {
            return i
        }
    }

    return -1
}`,
    hints: [
      'Use a hash map to count the frequency of each character in the string.',
      'Iterate through the string again and find the first character with a frequency of 1.',
      'If no such character exists, return -1.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 801: Counting Bits
  {
    id: 'lc_801_counting_bits',
    title: 'Counting Bits',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 801,
    tags: ['Interview', 'Easy', 'Bit Manipulation', 'Dynamic Programming'],
    acceptanceRate: 78,
    totalAttempts: 2800,
    description: `
Given an integer n, return an array ans of length n + 1 such that for each i (0 <= i <= n), ans[i] is the number of 1's in the binary representation of i.

**Example 1:**
\`\`\`
Input: n = 5
Output: [0,1,1,2,1,2]
Explanation:
0 --> 0
1 --> 1
2 --> 10
3 --> 11
4 --> 100
5 --> 101
\`\`\`

**Example 2:**
\`\`\`
Input: n = 2
Output: [0,1,1]
\`\`\`

**Constraints:**
- 0 <= n <= 10^5

**Follow-up:** It is very easy to come up with a solution with a runtime of O(n log n). Can you do it in linear time O(n) and possibly in one single pass?
    `.trim(),
    code: `package main

func countBits(n int) []int {
    result := make([]int, n+1)

    for i := 1; i <= n; i++ {
        // i & (i-1) removes the rightmost 1 bit
        // So countBits[i] = countBits[i & (i-1)] + 1
        result[i] = result[i&(i-1)] + 1
    }

    return result
}`,
    testCode: `package main

import (
    "testing"
)

func TestCountBits(t *testing.T) {
    tests := []struct {
        n    int
        want []int
    }{
        {5, []int{0, 1, 1, 2, 1, 2}},
        {2, []int{0, 1, 1}},
        {0, []int{0}},
        {1, []int{0, 1}},
    }

    for _, tt := range tests {
        result := countBits(tt.n)
        if len(result) != len(tt.want) {
            t.Errorf("countBits(%d) length mismatch", tt.n)
        }
        for i, v := range result {
            if v != tt.want[i] {
                t.Errorf("countBits(%d) = %v, want %v", tt.n, result, tt.want)
                break
            }
        }
    }
}`,
    solution: `package main

func countBits(n int) []int {
    result := make([]int, n+1)

    for i := 1; i <= n; i++ {
        // i & (i-1) removes the rightmost 1 bit
        // So countBits[i] = countBits[i & (i-1)] + 1
        result[i] = result[i&(i-1)] + 1
    }

    return result
}`,
    hints: [
      'Use dynamic programming. The key insight is: i & (i-1) removes the rightmost 1 bit from i.',
      'So the number of 1s in i equals the number of 1s in i & (i-1) plus 1.',
      'Build the array incrementally using this recurrence relation.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 802: Isomorphic Strings
  {
    id: 'lc_802_isomorphic_strings',
    title: 'Isomorphic Strings',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 802,
    tags: ['Interview', 'Easy', 'String', 'Hash Map'],
    acceptanceRate: 53,
    totalAttempts: 3100,
    description: `
Given two strings s and t, determine if they are isomorphic.

Two strings s and t are isomorphic if the characters in s can be replaced to get t.

All occurrences of a character must be replaced with another character while preserving the order of characters. No two characters may map to the same character, but a character may map to itself.

**Example 1:**
\`\`\`
Input: s = "egg", t = "add"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: s = "badc", t = "baba"
Output: false
\`\`\`

**Example 3:**
\`\`\`
Input: s = "paper", t = "title"
Output: true
\`\`\`

**Constraints:**
- 1 <= s.length <= 5 * 10^4
- t.length == s.length
- s and t consist of any valid ascii character.
    `.trim(),
    code: `package main

func isIsomorphic(s string, t string) bool {
    sToT := make(map[byte]byte)
    tToS := make(map[byte]byte)

    for i := 0; i < len(s); i++ {
        sChar := s[i]
        tChar := t[i]

        // Check if sChar already maps to a different character in t
        if mappedT, exists := sToT[sChar]; exists {
            if mappedT != tChar {
                return false
            }
        } else {
            sToT[sChar] = tChar
        }

        // Check if tChar already maps to a different character in s
        if mappedS, exists := tToS[tChar]; exists {
            if mappedS != sChar {
                return false
            }
        } else {
            tToS[tChar] = sChar
        }
    }

    return true
}`,
    testCode: `package main

import (
    "testing"
)

func TestIsIsomorphic(t *testing.T) {
    tests := []struct {
        s    string
        t    string
        want bool
    }{
        {"egg", "add", true},
        {"badc", "baba", false},
        {"paper", "title", true},
        {"ab", "aa", false},
        {"a", "a", true},
    }

    for _, tt := range tests {
        result := isIsomorphic(tt.s, tt.t)
        if result != tt.want {
            t.Errorf("isIsomorphic(%q, %q) = %v, want %v", tt.s, tt.t, result, tt.want)
        }
    }
}`,
    solution: `package main

func isIsomorphic(s string, t string) bool {
    sToT := make(map[byte]byte)
    tToS := make(map[byte]byte)

    for i := 0; i < len(s); i++ {
        sChar := s[i]
        tChar := t[i]

        // Check if sChar already maps to a different character in t
        if mappedT, exists := sToT[sChar]; exists {
            if mappedT != tChar {
                return false
            }
        } else {
            sToT[sChar] = tChar
        }

        // Check if tChar already maps to a different character in s
        if mappedS, exists := tToS[tChar]; exists {
            if mappedS != sChar {
                return false
            }
        } else {
            tToS[tChar] = sChar
        }
    }

    return true
}`,
    hints: [
      'Create a bidirectional mapping. One map from s characters to t characters, and one reverse map.',
      'For each character pair, verify that the mappings are consistent. If a character in s should map to two different characters in t, return false.',
      'Similarly, ensure no two characters from s map to the same character in t.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 803: Search Insert Position
  {
    id: 'lc_803_search_insert_position',
    title: 'Search Insert Position',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 803,
    tags: ['Interview', 'Easy', 'Binary Search', 'Array'],
    acceptanceRate: 75,
    totalAttempts: 3400,
    description: `
Given a sorted array and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.

You must write an algorithm with O(log n) runtime complexity.

**Example 1:**
\`\`\`
Input: nums = [1,3,5,6], target = 5
Output: 2
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,3,5,6], target = 2
Output: 1
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [1,3,5,6], target = 7
Output: 4
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- -10^4 <= nums[i] <= 10^4
- nums contains distinct values and is sorted in ascending order.
- -10^4 <= target <= 10^4
    `.trim(),
    code: `package main

func searchInsert(nums []int, target int) int {
    left := 0
    right := len(nums) - 1

    for left <= right {
        mid := left + (right-left)/2

        if nums[mid] == target {
            return mid
        } else if nums[mid] < target {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    // If not found, left pointer is at insertion position
    return left
}`,
    testCode: `package main

import (
    "testing"
)

func TestSearchInsert(t *testing.T) {
    tests := []struct {
        nums   []int
        target int
        want   int
    }{
        {[]int{1, 3, 5, 6}, 5, 2},
        {[]int{1, 3, 5, 6}, 2, 1},
        {[]int{1, 3, 5, 6}, 7, 4},
        {[]int{1}, 1, 0},
        {[]int{1}, 0, 0},
    }

    for _, tt := range tests {
        result := searchInsert(tt.nums, tt.target)
        if result != tt.want {
            t.Errorf("searchInsert(%v, %d) = %d, want %d", tt.nums, tt.target, result, tt.want)
        }
    }
}`,
    solution: `package main

func searchInsert(nums []int, target int) int {
    left := 0
    right := len(nums) - 1

    for left <= right {
        mid := left + (right-left)/2

        if nums[mid] == target {
            return mid
        } else if nums[mid] < target {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    // If not found, left pointer is at insertion position
    return left
}`,
    hints: [
      'Use binary search to find the target or its insertion position.',
      'If the target is found, return its index.',
      'If not found, the left pointer will be at the correct insertion position when the loop ends.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 804: Binary Search
  {
    id: 'lc_804_binary_search',
    title: 'Binary Search',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 804,
    tags: ['Interview', 'Easy', 'Binary Search', 'Array'],
    acceptanceRate: 82,
    totalAttempts: 2600,
    description: `
Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.

You must write an algorithm with O(log n) runtime complexity.

**Example 1:**
\`\`\`
Input: nums = [-1,0,3,5,9,12], target = 9
Output: 4
Explanation: 9 exists in nums and its index is 4
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [-1,0,3,5,9,12], target = 13
Output: -1
Explanation: 13 does not exist in nums so return -1
\`\`\`

**Constraints:**
- 1 <= nums.length <= 10^4
- -10^4 <= nums[i], target <= 10^4
- All the integers in nums are unique.
- nums is sorted in ascending order.
    `.trim(),
    code: `package main

func search(nums []int, target int) int {
    left := 0
    right := len(nums) - 1

    for left <= right {
        mid := left + (right-left)/2

        if nums[mid] == target {
            return mid
        } else if nums[mid] < target {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    return -1
}`,
    testCode: `package main

import (
    "testing"
)

func TestBinarySearch(t *testing.T) {
    tests := []struct {
        nums   []int
        target int
        want   int
    }{
        {[]int{-1, 0, 3, 5, 9, 12}, 9, 4},
        {[]int{-1, 0, 3, 5, 9, 12}, 13, -1},
        {[]int{5}, 5, 0},
        {[]int{5}, 1, -1},
    }

    for _, tt := range tests {
        result := search(tt.nums, tt.target)
        if result != tt.want {
            t.Errorf("search(%v, %d) = %d, want %d", tt.nums, tt.target, result, tt.want)
        }
    }
}`,
    solution: `package main

func search(nums []int, target int) int {
    left := 0
    right := len(nums) - 1

    for left <= right {
        mid := left + (right-left)/2

        if nums[mid] == target {
            return mid
        } else if nums[mid] < target {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    return -1
}`,
    hints: [
      'Implement standard binary search with left and right pointers.',
      'Calculate the middle index to avoid overflow: mid = left + (right - left) / 2.',
      'Narrow the search space by half with each comparison until target is found or search space is exhausted.'
    ],
    requires: [],
    relatedProblems: [],
  },

  // Problem 805: Plus One
  {
    id: 'lc_805_plus_one',
    title: 'Plus One',
    category: 'Mock Interview',
    difficulty: 'easy',
    order: 805,
    tags: ['Interview', 'Easy', 'Array', 'Math'],
    acceptanceRate: 76,
    totalAttempts: 3300,
    description: `
You are given a large integer represented as an integer array digits, where each digits[i] is the ith digit of the integer. The digits are ordered from most significant to least significant in left-to-right order. The large integer does not contain a leading 0.

Increment the large integer by one and return the resulting array of digits.

**Example 1:**
\`\`\`
Input: digits = [1,2,3]
Output: [1,2,4]
Explanation: The array represents the integer 123 and incrementing by one gives 124.
\`\`\`

**Example 2:**
\`\`\`
Input: digits = [4,3,2,1]
Output: [4,3,2,2]
Explanation: The array represents the integer 4321 and incrementing by one gives 4322.
\`\`\`

**Example 3:**
\`\`\`
Input: digits = [9]
Output: [1,0]
Explanation: The array represents the integer 9 and incrementing by one gives 10.
\`\`\`

**Constraints:**
- 1 <= digits.length <= 100
- 0 <= digits[i] <= 9
- digits does not contain a leading 0.
    `.trim(),
    code: `package main

func plusOne(digits []int) []int {
    // Start from the rightmost digit
    for i := len(digits) - 1; i >= 0; i-- {
        if digits[i] < 9 {
            digits[i]++
            return digits
        }
        digits[i] = 0
    }

    // If all digits were 9, we need an extra digit
    result := make([]int, len(digits)+1)
    result[0] = 1
    return result
}`,
    testCode: `package main

import (
    "testing"
)

func TestPlusOne(t *testing.T) {
    tests := []struct {
        digits []int
        want   []int
    }{
        {[]int{1, 2, 3}, []int{1, 2, 4}},
        {[]int{4, 3, 2, 1}, []int{4, 3, 2, 2}},
        {[]int{9}, []int{1, 0}},
        {[]int{9, 9, 9}, []int{1, 0, 0, 0}},
        {[]int{1}, []int{2}},
    }

    for _, tt := range tests {
        result := plusOne(tt.digits)
        if len(result) != len(tt.want) {
            t.Errorf("plusOne(%v) length mismatch", tt.digits)
        }
        for i, v := range result {
            if v != tt.want[i] {
                t.Errorf("plusOne(%v) = %v, want %v", tt.digits, result, tt.want)
                break
            }
        }
    }
}`,
    solution: `package main

func plusOne(digits []int) []int {
    // Start from the rightmost digit
    for i := len(digits) - 1; i >= 0; i-- {
        if digits[i] < 9 {
            digits[i]++
            return digits
        }
        digits[i] = 0
    }

    // If all digits were 9, we need an extra digit
    result := make([]int, len(digits)+1)
    result[0] = 1
    return result
}`,
    hints: [
      'Start from the rightmost digit (least significant) and add 1.',
      'If a digit is less than 9, increment it and return. If it\'s 9, set it to 0 and continue to the next digit (carry).',
      'If all digits are 9, create a new array with one extra digit (1 followed by all 0s).'
    ],
    requires: [],
    relatedProblems: [],
  },
];
