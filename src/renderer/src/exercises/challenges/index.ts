import { Exercise } from '../../types'

// Arrays
import lc001_twosum from './arrays/lc_001_two_sum'
import lc026_removeduplicates from './arrays/lc_026_remove_duplicates'
import lc088_merge from './arrays/lc_088_merge_sorted_array'
import lc003_longest from './arrays/lc_003_longest_substring'
import lc015_threesum from './arrays/lc_15_three_sum'
import lc121_stock from './arrays/lc_121_buy_stock'
import lc153_findmin from './arrays/lc_153_find_minimum'
import lc217_duplicate from './arrays/lc_217_contains_duplicate'
import lc128_consecutive from './arrays/lc_128_longest_consecutive'

// Hashing
import lc242_validanagram from './hashing/lc_242_valid_anagram'
import lc049_groupanagrams from './hashing/lc_049_group_anagrams'
import lc347_topk from './hashing/lc_347_top_k_frequent'

// Two Pointer
import lc344_reversestring from './twopointer/lc_344_reverse_string'

// Strings
import lc125_palindrome from './strings/lc_125_valid_palindrome'
import lc5_longestpalindrome from './strings/lc_5_longest_palindrome'

// Sorting
import lc056_merge from './sorting/lc_056_merge_intervals'

// Linked Lists
import lc206_reverse from './linkedlists/lc_206_reverse_linked_list'
import lc141_cycle from './linkedlists/lc_141_linked_list_cycle'

// Stacks
import lc020_parentheses from './stacks/lc_020_valid_parentheses'

// Binary Search
import lc704_search from './binarysearch/lc_704_binary_search'

export const challenges: Exercise[] = [
  // Arrays
  lc001_twosum,
  lc026_removeduplicates,
  lc088_merge,
  lc003_longest,
  lc015_threesum,
  lc121_stock,
  lc153_findmin,
  lc217_duplicate,
  lc128_consecutive,

  // Hashing
  lc242_validanagram,
  lc049_groupanagrams,
  lc347_topk,

  // Two Pointer
  lc344_reversestring,

  // Strings
  lc125_palindrome,
  lc5_longestpalindrome,

  // Sorting
  lc056_merge,

  // Linked Lists
  lc206_reverse,
  lc141_cycle,

  // Stacks
  lc020_parentheses,

  // Binary Search
  lc704_search,
]

export default challenges
