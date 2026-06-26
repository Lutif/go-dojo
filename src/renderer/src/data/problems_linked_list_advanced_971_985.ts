import { Problem } from '../types'

export const PROBLEMS_LINKED_LIST_ADVANCED_971_985: Problem[] = [
  {
    id: 'lc_971_merge_k_sorted_lists',
    title: 'Merge K Sorted Lists',
    category: 'Linked Lists',
    difficulty: 'hard',
    order: 971,
    acceptanceRate: 38,
    totalAttempts: 4200,
    tags: ['Linked List', 'Divide and Conquer', 'Heap', 'Advanced'],
    description: `You are given an array of \`k\` linked-lists \`lists\`, each linked-list is sorted in ascending order.

Merge all the linked-lists into one sorted linked-list and return it.

**Example 1:**
\`\`\`
Input: lists = [[1,4,5],[1,3,4],[2,6]]
Output: [1,1,2,1,3,4,4,5,6]
\`\`\`

**Example 2:**
\`\`\`
Input: lists = []
Output: []
\`\`\`

**Example 3:**
\`\`\`
Input: lists = [[]]
Output: []
\`\`\`

**Constraints:**
- 0 <= k <= 10^4
- 0 <= sum of all lists.length <= 10^4
- -10^9 <= Node.val <= 10^9`,
    code: `package main

import "container/heap"

type ListNode struct {
    Val  int
    Next *ListNode
}

type minHeap []*ListNode

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i].Val < h[j].Val }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x interface{}) {
    *h = append(*h, x.(*ListNode))
}
func (h *minHeap) Pop() interface{} {
    old := *h
    n := len(old)
    x := old[n-1]
    *h = old[0 : n-1]
    return x
}

// MergeKLists merges k sorted linked lists using a min-heap.
// Time: O(n log k), Space: O(k)
func MergeKLists(lists []*ListNode) *ListNode {
    h := &minHeap{}
    heap.Init(h)

    // Add the first node from each list to the heap
    for _, list := range lists {
        if list != nil {
            heap.Push(h, list)
        }
    }

    if h.Len() == 0 {
        return nil
    }

    dummy := &ListNode{}
    current := dummy

    // Extract minimum, add its next, repeat
    for h.Len() > 0 {
        minNode := heap.Pop(h).(*ListNode)
        current.Next = minNode
        current = current.Next

        if minNode.Next != nil {
            heap.Push(h, minNode.Next)
        }
    }

    return dummy.Next
}`,
    testCode: `package main

import "testing"

func TestMergeKLists(t *testing.T) {
    tests := []struct {
        name  string
        lists []*ListNode
        want  []int
    }{
        {
            name: "basic merge",
            lists: []*ListNode{
                createList([]int{1, 4, 5}),
                createList([]int{1, 3, 4}),
                createList([]int{2, 6}),
            },
            want: []int{1, 1, 2, 3, 4, 4, 5, 6},
        },
        {
            name: "empty lists",
            lists: []*ListNode{},
            want:  []int{},
        },
        {
            name: "single empty list",
            lists: []*ListNode{nil},
            want:  []int{},
        },
        {
            name: "single list",
            lists: []*ListNode{
                createList([]int{1, 2, 3}),
            },
            want: []int{1, 2, 3},
        },
        {
            name: "multiple lists with duplicates",
            lists: []*ListNode{
                createList([]int{1, 1}),
                createList([]int{1, 2}),
                createList([]int{1, 3}),
            },
            want: []int{1, 1, 1, 1, 2, 3},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            result := MergeKLists(tt.lists)
            got := listToSlice(result)
            if !slicesEqual(got, tt.want) {
                t.Errorf("got %v, want %v", got, tt.want)
            }
        })
    }
}

func createList(vals []int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    for _, v := range vals[1:] {
        curr.Next = &ListNode{Val: v}
        curr = curr.Next
    }
    return head
}

func listToSlice(node *ListNode) []int {
    var result []int
    for node != nil {
        result = append(result, node.Val)
        node = node.Next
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

import "container/heap"

type minHeap []*ListNode

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i].Val < h[j].Val }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x interface{}) {
    *h = append(*h, x.(*ListNode))
}
func (h *minHeap) Pop() interface{} {
    old := *h
    n := len(old)
    x := old[n-1]
    *h = old[0 : n-1]
    return x
}

// MergeKLists merges k sorted linked lists using a min-heap.
// Time: O(n log k), Space: O(k)
func MergeKLists(lists []*ListNode) *ListNode {
    h := &minHeap{}
    heap.Init(h)

    // Add the first node from each list to the heap
    for _, list := range lists {
        if list != nil {
            heap.Push(h, list)
        }
    }

    if h.Len() == 0 {
        return nil
    }

    dummy := &ListNode{}
    current := dummy

    // Extract minimum, add its next, repeat
    for h.Len() > 0 {
        minNode := heap.Pop(h).(*ListNode)
        current.Next = minNode
        current = current.Next

        if minNode.Next != nil {
            heap.Push(h, minNode.Next)
        }
    }

    return dummy.Next
}`,
    hints: [
      'Brute force: collect all nodes, sort, rebuild the list. Time: O(n log n), Space: O(n). Can we do better?',
      'Use a min-heap to efficiently get the smallest node among all k list heads. Each extraction takes O(log k) time. Insert the next node of the extracted node back into the heap.',
      'Divide and conquer approach: recursively merge pairs of lists, reducing k lists to 1 list by repeatedly merging adjacent pairs. Time: O(n log k) where n is total nodes.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_972_reverse_k_group',
    title: 'Reverse Nodes in K-Group',
    category: 'Linked Lists',
    difficulty: 'hard',
    order: 972,
    acceptanceRate: 42,
    totalAttempts: 3800,
    tags: ['Linked List', 'Recursion', 'Advanced'],
    description: `Given the \`head\` of a linked list, reverse the nodes of the list \`k\` at a time, and return the modified list.

\`k\` is a positive integer and is less than or equal to the length of the linked list. If the number of nodes is not a multiple of \`k\` then left-out nodes, in the end, should remain as is.

You may not alter the values in the list's nodes, only nodes themselves may be changed.

**Example 1:**
\`\`\`
Input: head = [1,2,3,4,5], k = 2
Output: [2,1,4,3,5]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1,2,3,4,5], k = 3
Output: [3,2,1,4,5]
\`\`\`

**Constraints:**
- 1 <= k <= 500
- 1 <= Node.val <= 10^4
- The number of nodes in the list is \`n\`.
- 1 <= n <= 5000`,
    code: `package main

type ListNode struct {
    Val  int
    Next *ListNode
}

// ReverseKGroup reverses k nodes at a time using recursion.
// Time: O(n), Space: O(n/k) for recursion depth
func ReverseKGroup(head *ListNode, k int) *ListNode {
    // Check if there are at least k nodes
    curr := head
    count := 0
    for curr != nil && count < k {
        curr = curr.Next
        count++
    }

    // If fewer than k nodes, return as is
    if count < k {
        return head
    }

    // Reverse the first k nodes
    prev := (*ListNode)(nil)
    curr = head
    for i := 0; i < k; i++ {
        next := curr.Next
        curr.Next = prev
        prev = curr
        curr = next
    }

    // Recursively process remaining nodes
    head.Next = ReverseKGroup(curr, k)
    return prev
}`,
    testCode: `package main

import "testing"

func TestReverseKGroup(t *testing.T) {
    tests := []struct {
        name string
        vals []int
        k    int
        want []int
    }{
        {
            name: "basic k=2",
            vals: []int{1, 2, 3, 4, 5},
            k:    2,
            want: []int{2, 1, 4, 3, 5},
        },
        {
            name: "basic k=3",
            vals: []int{1, 2, 3, 4, 5},
            k:    3,
            want: []int{3, 2, 1, 4, 5},
        },
        {
            name: "k equals length",
            vals: []int{1, 2, 3},
            k:    3,
            want: []int{3, 2, 1},
        },
        {
            name: "k=1 no change",
            vals: []int{1, 2, 3},
            k:    1,
            want: []int{1, 2, 3},
        },
        {
            name: "single node",
            vals: []int{1},
            k:    1,
            want: []int{1},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            head := createList(tt.vals)
            result := ReverseKGroup(head, tt.k)
            got := listToSlice(result)
            if !slicesEqual(got, tt.want) {
                t.Errorf("got %v, want %v", got, tt.want)
            }
        })
    }
}

func createList(vals []int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    for _, v := range vals[1:] {
        curr.Next = &ListNode{Val: v}
        curr = curr.Next
    }
    return head
}

func listToSlice(node *ListNode) []int {
    var result []int
    for node != nil {
        result = append(result, node.Val)
        node = node.Next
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

// ReverseKGroup reverses k nodes at a time using recursion.
// Time: O(n), Space: O(n/k) for recursion depth
func ReverseKGroup(head *ListNode, k int) *ListNode {
    // Check if there are at least k nodes
    curr := head
    count := 0
    for curr != nil && count < k {
        curr = curr.Next
        count++
    }

    // If fewer than k nodes, return as is
    if count < k {
        return head
    }

    // Reverse the first k nodes
    prev := (*ListNode)(nil)
    curr = head
    for i := 0; i < k; i++ {
        next := curr.Next
        curr.Next = prev
        prev = curr
        curr = next
    }

    // Recursively process remaining nodes
    head.Next = ReverseKGroup(curr, k)
    return prev
}`,
    hints: [
      'First, check if there are at least k nodes remaining. If not, return the head as is.',
      'Use a simple iterative reversal on the next k nodes, keeping track of the previous, current, and next pointers.',
      'After reversing k nodes, recursively call the function on the remaining list and attach the result.',
      'The head of the original k-group becomes the tail after reversal, so connect it to the result of the recursive call.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_973_copy_random_pointer',
    title: 'Copy List with Random Pointer (Advanced)',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 973,
    acceptanceRate: 52,
    totalAttempts: 3100,
    tags: ['Linked List', 'Hash Map', 'Advanced'],
    description: `A linked list of length \`n\` is given such that each node contains an additional random pointer, which could point to any node in the list, or \`null\`.

Construct a **deep copy** of the list. The deep copy should consist of exactly \`n\` **brand new** nodes, where each new node has its value set to the value of its corresponding original node. Both the next and random pointer of the new nodes should point to new nodes in the copied list such that the pointers in the copy represent the same relationships as the pointers in the original list.

Return the head of the copied linked list.

**Example:**
\`\`\`
Input: head = [[7,null],[13,0],[11,4],[10,2],[1,0]]
Output: [[7,null],[13,0],[11,4],[10,2],[1,0]]
\`\`\`

**Constraints:**
- 0 <= n <= 100
- -10^9 <= Node.val <= 10^9
- Node.random is null or is pointing to some node in the linked list.`,
    code: `package main

// CopyRandomList creates a deep copy of a linked list with random pointers.
// Time: O(n), Space: O(n)
func CopyRandomList(head *Node) *Node {
    if head == nil {
        return nil
    }

    // Map to store mapping from original nodes to copied nodes
    nodeMap := make(map[*Node]*Node)

    // First pass: create all nodes
    curr := head
    for curr != nil {
        nodeMap[curr] = &Node{Val: curr.Val}
        curr = curr.Next
    }

    // Second pass: set next and random pointers
    curr = head
    for curr != nil {
        if curr.Next != nil {
            nodeMap[curr].Next = nodeMap[curr.Next]
        }
        if curr.Random != nil {
            nodeMap[curr].Random = nodeMap[curr.Random]
        }
        curr = curr.Next
    }

    return nodeMap[head]
}`,
    testCode: `package main

import "testing"

type Node struct {
	Key    int
	Val    int
	Prev   *Node
	Next   *Node
	Random *Node
	Freq   int
}

func TestCopyRandomList(t *testing.T) {
    tests := []struct {
        name string
        vals []int
        rand []int // index of random pointer for each node (-1 for null)
    }{
        {
            name: "basic copy",
            vals: []int{7, 13, 11, 10, 1},
            rand: []int{-1, 0, 4, 2, 0},
        },
        {
            name: "single node",
            vals: []int{1},
            rand: []int{0},
        },
        {
            name: "all null random",
            vals: []int{1, 2, 3},
            rand: []int{-1, -1, -1},
        },
        {
            name: "cyclic random",
            vals: []int{1, 2},
            rand: []int{1, 0},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            head := createNodeList(tt.vals, tt.rand)
            copy := CopyRandomList(head)

            if !isValidCopy(head, copy, tt.vals) {
                t.Errorf("Copy is not a valid deep copy")
            }
        })
    }
}

func createNodeList(vals []int, rand []int) *Node {
    if len(vals) == 0 {
        return nil
    }
    nodes := make([]*Node, len(vals))
    for i, v := range vals {
        nodes[i] = &Node{Val: v}
    }
    for i := 0; i < len(nodes)-1; i++ {
        nodes[i].Next = nodes[i+1]
    }
    for i, r := range rand {
        if r >= 0 {
            nodes[i].Random = nodes[r]
        }
    }
    return nodes[0]
}

func isValidCopy(orig, copy *Node, vals []int) bool {
    if orig == nil && copy == nil {
        return true
    }
    if orig == nil || copy == nil {
        return false
    }
    // Check all values match
    o, c := orig, copy
    for o != nil && c != nil {
        if o.Val != c.Val {
            return false
        }
        // Ensure deep copy (different pointers)
        if o == c {
            return false
        }
        o, c = o.Next, c.Next
    }
    return o == nil && c == nil
}`,
    solution: `package main

// CopyRandomList creates a deep copy of a linked list with random pointers.
// Time: O(n), Space: O(n)
func CopyRandomList(head *Node) *Node {
    if head == nil {
        return nil
    }

    // Map to store mapping from original nodes to copied nodes
    nodeMap := make(map[*Node]*Node)

    // First pass: create all nodes
    curr := head
    for curr != nil {
        nodeMap[curr] = &Node{Val: curr.Val}
        curr = curr.Next
    }

    // Second pass: set next and random pointers
    curr = head
    for curr != nil {
        if curr.Next != nil {
            nodeMap[curr].Next = nodeMap[curr.Next]
        }
        if curr.Random != nil {
            nodeMap[curr].Random = nodeMap[curr.Random]
        }
        curr = curr.Next
    }

    return nodeMap[head]
}`,
    hints: [
      'Use a hash map to store the mapping between original nodes and their corresponding copies.',
      'First pass: iterate through the list and create a new Node for each original node, storing the mapping.',
      'Second pass: iterate again and set the Next and Random pointers of the copied nodes based on the original nodes.',
      'Return the copied head node from the map.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_974_lru_cache',
    title: 'LRU Cache',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 974,
    acceptanceRate: 36,
    totalAttempts: 5200,
    tags: ['Linked List', 'Hash Map', 'Design', 'Advanced'],
    description: `Design a data structure that follows the constraints of a **Least Recently Used (LRU) Cache**.

Implement the \`LRUCache\` class:
- \`LRUCache(int capacity)\` Initialize the LRU cache with positive size \`capacity\`.
- \`int Get(int key)\` Return the value of the \`key\` if the key exists, otherwise return \`-1\`.
- \`Put(int key, int value)\` Update the value of the \`key\` if the key exists. Otherwise, add the \`key-value\` pair to the cache. If the number of keys exceeds the \`capacity\`, evict the least recently used key.

Both Get and Put operations must run in O(1) average time complexity.

**Example:**
\`\`\`
LRUCache(2)
Put(1, 1)
Put(2, 2)
Get(1) -> 1
Put(3, 3) // evict 2
Get(2) -> -1
\`\`\`

**Constraints:**
- 1 <= capacity <= 3000
- 0 <= key <= 10^4
- 0 <= value <= 10^5`,
    code: `package main

type LRUCache struct {
    capacity int
    cache    map[int]*DNode
    head     *DNode // most recently used
    tail     *DNode // least recently used
}

type DNode struct {
    key  int
    val  int
    prev *DNode
    next *DNode
}

func NewLRUCache(capacity int) *LRUCache {
    cache := &LRUCache{
        capacity: capacity,
        cache:    make(map[int]*DNode),
    }
    cache.head = &DNode{}
    cache.tail = &DNode{}
    cache.head.next = cache.tail
    cache.tail.prev = cache.head
    return cache
}

func (c *LRUCache) Get(key int) int {
    if node, ok := c.cache[key]; ok {
        c.moveToHead(node)
        return node.val
    }
    return -1
}

func (c *LRUCache) Put(key int, value int) {
    if node, ok := c.cache[key]; ok {
        node.val = value
        c.moveToHead(node)
    } else {
        newNode := &DNode{key: key, val: value}
        c.cache[key] = newNode
        c.addToHead(newNode)

        if len(c.cache) > c.capacity {
            removed := c.tail.prev
            c.removeNode(removed)
            delete(c.cache, removed.key)
        }
    }
}

func (c *LRUCache) moveToHead(node *DNode) {
    c.removeNode(node)
    c.addToHead(node)
}

func (c *LRUCache) addToHead(node *DNode) {
    node.prev = c.head
    node.next = c.head.next
    c.head.next.prev = node
    c.head.next = node
}

func (c *LRUCache) removeNode(node *DNode) {
    node.prev.next = node.next
    node.next.prev = node.prev
}`,
    testCode: `package main

import "testing"

func TestLRUCache(t *testing.T) {
    tests := []struct {
        name string
        ops  []operation
    }{
        {
            name: "basic operations",
            ops: []operation{
                {op: "put", key: 1, value: 1},
                {op: "put", key: 2, value: 2},
                {op: "get", key: 1, want: 1},
                {op: "put", key: 3, value: 3},
                {op: "get", key: 2, want: -1},
            },
        },
        {
            name: "single capacity",
            ops: []operation{
                {op: "put", key: 1, value: 1},
                {op: "get", key: 1, want: 1},
                {op: "put", key: 2, value: 2},
                {op: "get", key: 1, want: -1},
                {op: "get", key: 2, want: 2},
            },
        },
        {
            name: "update existing key",
            ops: []operation{
                {op: "put", key: 1, value: 1},
                {op: "put", key: 1, value: 2},
                {op: "get", key: 1, want: 2},
            },
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            var cache *LRUCache
            if tt.name == "single capacity" {
                cache = NewLRUCache(1)
            } else {
                cache = NewLRUCache(2)
            }
            for _, o := range tt.ops {
                if o.op == "put" {
                    cache.Put(o.key, o.value)
                } else {
                    got := cache.Get(o.key)
                    if got != o.want {
                        t.Errorf("Get(%d) = %d, want %d", o.key, got, o.want)
                    }
                }
            }
        })
    }
}

type operation struct {
    op    string
    key   int
    value int
    want  int
}`,
    solution: `package main

type LRUCache struct {
    capacity int
    cache    map[int]*DNode
    head     *DNode // most recently used
    tail     *DNode // least recently used
}

type DNode struct {
    key  int
    val  int
    prev *DNode
    next *DNode
}

func NewLRUCache(capacity int) *LRUCache {
    cache := &LRUCache{
        capacity: capacity,
        cache:    make(map[int]*DNode),
    }
    cache.head = &DNode{}
    cache.tail = &DNode{}
    cache.head.next = cache.tail
    cache.tail.prev = cache.head
    return cache
}

func (c *LRUCache) Get(key int) int {
    if node, ok := c.cache[key]; ok {
        c.moveToHead(node)
        return node.val
    }
    return -1
}

func (c *LRUCache) Put(key int, value int) {
    if node, ok := c.cache[key]; ok {
        node.val = value
        c.moveToHead(node)
    } else {
        newNode := &DNode{key: key, val: value}
        c.cache[key] = newNode
        c.addToHead(newNode)

        if len(c.cache) > c.capacity {
            removed := c.tail.prev
            c.removeNode(removed)
            delete(c.cache, removed.key)
        }
    }
}

func (c *LRUCache) moveToHead(node *DNode) {
    c.removeNode(node)
    c.addToHead(node)
}

func (c *LRUCache) addToHead(node *DNode) {
    node.prev = c.head
    node.next = c.head.next
    c.head.next.prev = node
    c.head.next = node
}

func (c *LRUCache) removeNode(node *DNode) {
    node.prev.next = node.next
    node.next.prev = node.prev
}`,
    hints: [
      'Use a doubly linked list to maintain the order of access. Most recently used at head, least recently used at tail.',
      'Use a hash map to achieve O(1) lookup of any key.',
      'When a key is accessed (Get), move its node to the head.',
      'When adding a new key, add it to the head. If capacity is exceeded, remove the node at the tail.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_975_flatten_multilevel_list',
    title: 'Flatten a Multilevel Doubly Linked List',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 975,
    acceptanceRate: 58,
    totalAttempts: 2100,
    tags: ['Linked List', 'Depth-First Search', 'Recursion'],
    description: `You are given a doubly linked list, which contains nodes that may have a child pointer, pointing to a separate doubly linked list. These child lists may have one or more children of their own, and so on, to produce a multilevel data structure as shown in the example.

Flatten the list so that all the nodes appear in a single-level, doubly linked list with the following rules:
- The nodes in the first list come before nodes in the second list.
- When flattening a list, the child list nodes should appear right after the parent before considering the sibling.

**Example:**
\`\`\`
Input: 1-2-3-4
      |
      7-8-9

Output: 1-2-7-8-9-3-4 (or 1-2-7-8-9-4-3 depending on structure)
\`\`\`

**Constraints:**
- 0 <= Node.val <= 10^5
- The depth of the list is less than or equal to 5.`,
    code: `package main

type MLNode struct {
	Val   int
	Prev  *MLNode
	Next  *MLNode
	Child *MLNode
}

// FlattenMLList flattens a multilevel doubly linked list using DFS.
// Time: O(n), Space: O(h) where h is max depth
func FlattenMLList(head *MLNode) *MLNode {
    if head == nil {
        return head
    }
    flattenDFS(head)
    return head
}

// flattenDFS returns the tail of the flattened list starting from curr
func flattenDFS(curr *MLNode) *MLNode {
    if curr == nil {
        return nil
    }

    tail := curr
    for tail.Next != nil {
        if tail.Child != nil {
            // Find the tail of the flattened child
            childTail := flattenDFS(tail.Child)

            // Connect current to child
            next := tail.Next
            tail.Next = tail.Child
            tail.Child.Prev = tail
            tail.Child = nil

            // Connect child tail to next
            childTail.Next = next
            if next != nil {
                next.Prev = childTail
            }
            tail = childTail
        } else {
            tail = tail.Next
        }
    }

    // Handle last node's child
    if tail.Child != nil {
        childTail := flattenDFS(tail.Child)
        tail.Next = tail.Child
        tail.Child.Prev = tail
        tail.Child = nil
        tail = childTail
    }

    return tail
}`,
    testCode: `package main

import "testing"

func TestFlattenMLList(t *testing.T) {
    tests := []struct {
        name string
        want []int
    }{
        {
            name: "basic multilevel",
            want: []int{1, 2, 7, 8, 9, 3, 4},
        },
        {
            name: "no children",
            want: []int{1, 2, 3},
        },
        {
            name: "deep nesting",
            want: []int{1, 2, 11, 111, 3},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            var head *MLNode
            if tt.name == "basic multilevel" {
                // 1-2-3-4 with 2 having children 7-8-9
                head = &MLNode{Val: 1}
                node2 := &MLNode{Val: 2}
                node3 := &MLNode{Val: 3}
                node4 := &MLNode{Val: 4}
                node7 := &MLNode{Val: 7}
                node8 := &MLNode{Val: 8}
                node9 := &MLNode{Val: 9}

                head.Next = node2
                node2.Prev = head
                node2.Next = node3
                node3.Prev = node2
                node3.Next = node4
                node4.Prev = node3

                node2.Child = node7
                node7.Next = node8
                node8.Prev = node7
                node8.Next = node9
                node9.Prev = node8
            } else if tt.name == "no children" {
                head = createMLList([]int{1, 2, 3}, []int{-1, -1, -1})
            } else if tt.name == "deep nesting" {
                // 1-2-3 with 2 having child 11 which has child 111
                head = &MLNode{Val: 1}
                node2 := &MLNode{Val: 2}
                node3 := &MLNode{Val: 3}
                node11 := &MLNode{Val: 11}
                node111 := &MLNode{Val: 111}

                head.Next = node2
                node2.Prev = head
                node2.Next = node3
                node3.Prev = node2

                node2.Child = node11
                node11.Child = node111
            }

            result := FlattenMLList(head)
            got := mlListToSlice(result)
            if !slicesEqual(got, tt.want) {
                t.Errorf("got %v, want %v", got, tt.want)
            }
        })
    }
}

func createMLList(vals []int, childIndices []int) *MLNode {
    if len(vals) == 0 {
        return nil
    }
    nodes := make([]*MLNode, len(vals))
    for i, v := range vals {
        nodes[i] = &MLNode{Val: v}
    }
    for i := 0; i < len(nodes)-1; i++ {
        nodes[i].Next = nodes[i+1]
        nodes[i+1].Prev = nodes[i]
    }
    // Handle child indices for deep nesting case
    for i := 0; i < len(childIndices); i++ {
        if childIndices[i] >= 0 {
            nodes[i].Child = nodes[childIndices[i]]
        }
    }
    return nodes[0]
}

func mlListToSlice(node *MLNode) []int {
    var result []int
    for node != nil {
        result = append(result, node.Val)
        node = node.Next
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

// FlattenMLList flattens a multilevel doubly linked list using DFS.
// Time: O(n), Space: O(h) where h is max depth
func FlattenMLList(head *MLNode) *MLNode {
    if head == nil {
        return head
    }
    flattenDFS(head)
    return head
}

// flattenDFS returns the tail of the flattened list starting from curr
func flattenDFS(curr *MLNode) *MLNode {
    if curr == nil {
        return nil
    }

    tail := curr
    for tail.Next != nil {
        if tail.Child != nil {
            // Find the tail of the flattened child
            childTail := flattenDFS(tail.Child)

            // Connect current to child
            next := tail.Next
            tail.Next = tail.Child
            tail.Child.Prev = tail
            tail.Child = nil

            // Connect child tail to next
            childTail.Next = next
            if next != nil {
                next.Prev = childTail
            }
            tail = childTail
        } else {
            tail = tail.Next
        }
    }

    // Handle last node's child
    if tail.Child != nil {
        childTail := flattenDFS(tail.Child)
        tail.Next = tail.Child
        tail.Child.Prev = tail
        tail.Child = nil
        tail = childTail
    }

    return tail
}`,
    hints: [
      'Use depth-first search (DFS) to traverse the multilevel list.',
      'For each node, if it has a child, recursively flatten the child list first.',
      'Insert the flattened child list between the current node and its next sibling.',
      'Return the tail of the flattened portion so parent levels can connect properly.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_976_linked_list_cycle_ii',
    title: 'Linked List Cycle II (Advanced Detection)',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 976,
    acceptanceRate: 44,
    totalAttempts: 3900,
    tags: ['Linked List', 'Two Pointers', 'Advanced'],
    description: `Given the \`head\` of a linked list, return the node where the cycle begins. If there is no cycle, return \`null\`.

There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the \`next\` pointer.

**Example:**
\`\`\`
Input: head = [3,2,0,-4], pos = 1
Output: Node with value 2
Explanation: There is a cycle in the list, and the tail connects to the node at index 1.
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [1, 10^4].
- -10^5 <= Node.val <= 10^5
- pos is -1 or a valid index in the linked list.`,
    code: `package main

type ListNode struct {
    Val  int
    Next *ListNode
}

// DetectCycleStart returns the node where the cycle begins, or nil if no cycle.
// Time: O(n), Space: O(1)
func DetectCycleStart(head *ListNode) *ListNode {
    if head == nil || head.Next == nil {
        return nil
    }

    slow := head
    fast := head

    // Find meeting point in the cycle
    for fast != nil && fast.Next != nil {
        slow = slow.Next
        fast = fast.Next.Next
        if slow == fast {
            // Cycle detected
            break
        }
    }

    // If no cycle found
    if fast == nil || fast.Next == nil {
        return nil
    }

    // Find the cycle start
    // Reset slow to head, keep fast at meeting point
    slow = head
    for slow != fast {
        slow = slow.Next
        fast = fast.Next
    }

    return slow
}`,
    testCode: `package main

import "testing"

func TestDetectCycleStart(t *testing.T) {
    tests := []struct {
        name     string
        vals     []int
        cyclePos int // -1 for no cycle, else the index where cycle begins
        want     int // value at cycle start
    }{
        {
            name:     "cycle at index 1",
            vals:     []int{3, 2, 0, -4},
            cyclePos: 1,
            want:     2,
        },
        {
            name:     "cycle at index 0",
            vals:     []int{1, 2},
            cyclePos: 0,
            want:     1,
        },
        {
            name:     "no cycle",
            vals:     []int{1, 2, 3},
            cyclePos: -1,
            want:     -1,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            head := createListWithCycle(tt.vals, tt.cyclePos)
            result := DetectCycleStart(head)
            if tt.cyclePos == -1 {
                if result != nil {
                    t.Errorf("expected nil, got node with value %d", result.Val)
                }
            } else {
                if result == nil || result.Val != tt.want {
                    t.Errorf("expected node with value %d, got nil or wrong value", tt.want)
                }
            }
        })
    }
}

func createListWithCycle(vals []int, cyclePos int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    var cycleNode *ListNode
    if cyclePos == 0 {
        cycleNode = head
    }
    for i := 1; i < len(vals); i++ {
        curr.Next = &ListNode{Val: vals[i]}
        if i == cyclePos {
            cycleNode = curr.Next
        }
        curr = curr.Next
    }
    if cyclePos >= 0 && cycleNode != nil {
        curr.Next = cycleNode
    }
    return head
}`,
    solution: `package main

// DetectCycleStart returns the node where the cycle begins, or nil if no cycle.
// Time: O(n), Space: O(1)
func DetectCycleStart(head *ListNode) *ListNode {
    if head == nil || head.Next == nil {
        return nil
    }

    slow := head
    fast := head

    // Find meeting point in the cycle
    for fast != nil && fast.Next != nil {
        slow = slow.Next
        fast = fast.Next.Next
        if slow == fast {
            // Cycle detected
            break
        }
    }

    // If no cycle found
    if fast == nil || fast.Next == nil {
        return nil
    }

    // Find the cycle start
    // Reset slow to head, keep fast at meeting point
    slow = head
    for slow != fast {
        slow = slow.Next
        fast = fast.Next
    }

    return slow
}`,
    hints: [
      'Use Floyd\'s cycle detection algorithm: slow pointer moves 1 step, fast pointer moves 2 steps.',
      'If they meet, a cycle exists. If fast reaches nil, no cycle.',
      'After detecting a cycle, the key insight: distance from head to cycle start equals distance from meeting point to cycle start.',
      'Reset one pointer to head, move both one step at a time. They will meet at the cycle start.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_977_reorder_list',
    title: 'Reorder List',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 977,
    acceptanceRate: 50,
    totalAttempts: 2800,
    tags: ['Linked List', 'Two Pointers', 'Stack'],
    description: `You are given the head of a singly linked list. The list can be represented as:

\`L0 → L1 → ... → Ln - 1 → Ln\`

Reorder the list to be on the following form:

\`L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → ...\`

You may not modify the values in the list's nodes, only nodes themselves may be changed.

**Example:**
\`\`\`
Input: head = [1,2,3,4]
Output: [1,4,2,3]
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [1, 5 × 10^4].
- 1 <= Node.val <= 10^9`,
    code: `package main

// ReorderList reorders a linked list in place.
// Time: O(n), Space: O(1)
func ReorderList(head *ListNode) {
    if head == nil || head.Next == nil {
        return
    }

    // Find middle using slow and fast pointers
    slow := head
    fast := head
    var prev *ListNode
    for fast != nil && fast.Next != nil {
        prev = slow
        slow = slow.Next
        fast = fast.Next.Next
    }

    // Split the list
    if prev != nil {
        prev.Next = nil
    }

    // Reverse second half
    second := reverseList(slow)

    // Merge the two halves
    first := head
    for first != nil && second != nil {
        firstNext := first.Next
        secondNext := second.Next

        first.Next = second
        second.Next = firstNext

        first = firstNext
        second = secondNext
    }
}

func reverseList(head *ListNode) *ListNode {
    var prev *ListNode
    curr := head
    for curr != nil {
        next := curr.Next
        curr.Next = prev
        prev = curr
        curr = next
    }
    return prev
}`,
    testCode: `package main

import "testing"

func TestReorderList(t *testing.T) {
    tests := []struct {
        name string
        vals []int
        want []int
    }{
        {
            name: "four elements",
            vals: []int{1, 2, 3, 4},
            want: []int{1, 4, 2, 3},
        },
        {
            name: "five elements",
            vals: []int{1, 2, 3, 4, 5},
            want: []int{1, 5, 2, 4, 3},
        },
        {
            name: "single element",
            vals: []int{1},
            want: []int{1},
        },
        {
            name: "two elements",
            vals: []int{1, 2},
            want: []int{1, 2},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            head := createList(tt.vals)
            ReorderList(head)
            got := listToSlice(head)
            if !slicesEqual(got, tt.want) {
                t.Errorf("got %v, want %v", got, tt.want)
            }
        })
    }
}

func createList(vals []int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    for _, v := range vals[1:] {
        curr.Next = &ListNode{Val: v}
        curr = curr.Next
    }
    return head
}

func listToSlice(node *ListNode) []int {
    var result []int
    for node != nil {
        result = append(result, node.Val)
        node = node.Next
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

// ReorderList reorders a linked list in place.
// Time: O(n), Space: O(1)
func ReorderList(head *ListNode) {
    if head == nil || head.Next == nil {
        return
    }

    // Find middle using slow and fast pointers
    slow := head
    fast := head
    var prev *ListNode
    for fast != nil && fast.Next != nil {
        prev = slow
        slow = slow.Next
        fast = fast.Next.Next
    }

    // Split the list
    if prev != nil {
        prev.Next = nil
    }

    // Reverse second half
    second := reverseList(slow)

    // Merge the two halves
    first := head
    for first != nil && second != nil {
        firstNext := first.Next
        secondNext := second.Next

        first.Next = second
        second.Next = firstNext

        first = firstNext
        second = secondNext
    }
}

func reverseList(head *ListNode) *ListNode {
    var prev *ListNode
    curr := head
    for curr != nil {
        next := curr.Next
        curr.Next = prev
        prev = curr
        curr = next
    }
    return prev
}`,
    hints: [
      'Find the middle of the list using slow and fast pointers.',
      'Reverse the second half of the list.',
      'Merge the two halves by alternating nodes from first and second half.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_978_remove_nth_node',
    title: 'Remove Nth Node From End of List',
    category: 'Linked Lists',
    difficulty: 'easy',
    order: 978,
    acceptanceRate: 55,
    totalAttempts: 4100,
    tags: ['Linked List', 'Two Pointers'],
    description: `Given the \`head\` of a linked list, remove the \`n\`th node from the end of the list and return the head of the list.

**Example 1:**
\`\`\`
Input: head = [1,2,3,4,5], n = 2
Output: [1,2,3,5]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1], n = 1
Output: []
\`\`\`

**Constraints:**
- The number of nodes in the list is \`sz\`.
- 1 <= sz <= 30
- 0 <= Node.val <= 100
- 1 <= n <= sz`,
    code: `package main

// RemoveNthFromEnd removes the nth node from the end and returns the new head.
// Time: O(n), Space: O(1)
func RemoveNthFromEnd(head *ListNode, n int) *ListNode {
    // Create dummy node to handle edge case of removing the head
    dummy := &ListNode{Next: head}

    // Use two pointers n+1 apart
    first := dummy
    second := dummy

    // Move first pointer n+1 steps ahead
    for i := 0; i <= n; i++ {
        if first == nil {
            return head
        }
        first = first.Next
    }

    // Move both pointers until first reaches the end
    for first != nil {
        first = first.Next
        second = second.Next
    }

    // Remove the nth node
    second.Next = second.Next.Next

    return dummy.Next
}`,
    testCode: `package main

import "testing"

func TestRemoveNthFromEnd(t *testing.T) {
    tests := []struct {
        name string
        vals []int
        n    int
        want []int
    }{
        {
            name: "remove middle",
            vals: []int{1, 2, 3, 4, 5},
            n:    2,
            want: []int{1, 2, 3, 5},
        },
        {
            name: "remove head",
            vals: []int{1},
            n:    1,
            want: []int{},
        },
        {
            name: "remove first of two",
            vals: []int{1, 2},
            n:    2,
            want: []int{2},
        },
        {
            name: "remove last of two",
            vals: []int{1, 2},
            n:    1,
            want: []int{1},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            head := createList(tt.vals)
            result := RemoveNthFromEnd(head, tt.n)
            got := listToSlice(result)
            if !slicesEqual(got, tt.want) {
                t.Errorf("got %v, want %v", got, tt.want)
            }
        })
    }
}

func createList(vals []int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    for _, v := range vals[1:] {
        curr.Next = &ListNode{Val: v}
        curr = curr.Next
    }
    return head
}

func listToSlice(node *ListNode) []int {
    var result []int
    for node != nil {
        result = append(result, node.Val)
        node = node.Next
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

// RemoveNthFromEnd removes the nth node from the end and returns the new head.
// Time: O(n), Space: O(1)
func RemoveNthFromEnd(head *ListNode, n int) *ListNode {
    // Create dummy node to handle edge case of removing the head
    dummy := &ListNode{Next: head}

    // Use two pointers n+1 apart
    first := dummy
    second := dummy

    // Move first pointer n+1 steps ahead
    for i := 0; i <= n; i++ {
        if first == nil {
            return head
        }
        first = first.Next
    }

    // Move both pointers until first reaches the end
    for first != nil {
        first = first.Next
        second = second.Next
    }

    // Remove the nth node
    second.Next = second.Next.Next

    return dummy.Next
}`,
    hints: [
      'Use a dummy node pointing to head to handle the edge case of removing the head node.',
      'Create two pointers with n+1 nodes gap between them.',
      'Move both pointers until the first pointer reaches the end.',
      'Remove the node by setting second.Next to second.Next.Next.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_979_swap_pairs',
    title: 'Swap Nodes in Pairs',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 979,
    acceptanceRate: 58,
    totalAttempts: 2900,
    tags: ['Linked List', 'Recursion', 'Iteration'],
    description: `Given a linked list, swap every two adjacent nodes and return its head. You must solve the problem without modifying the values in the list's nodes (i.e., only nodes themselves may be changed).

**Example 1:**
\`\`\`
Input: head = [1,2,3,4]
Output: [2,1,4,3]
\`\`\`

**Example 2:**
\`\`\`
Input: head = []
Output: []
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [0, 100].
- 0 <= Node.val <= 100`,
    code: `package main

// SwapPairs swaps every two adjacent nodes iteratively.
// Time: O(n), Space: O(1)
func SwapPairs(head *ListNode) *ListNode {
    dummy := &ListNode{Next: head}
    prev := dummy

    for prev.Next != nil && prev.Next.Next != nil {
        // Nodes to be swapped
        first := prev.Next
        second := prev.Next.Next

        // Swap
        prev.Next = second
        first.Next = second.Next
        second.Next = first

        // Move to next pair
        prev = first
    }

    return dummy.Next
}`,
    testCode: `package main

import "testing"

func TestSwapPairs(t *testing.T) {
    tests := []struct {
        name string
        vals []int
        want []int
    }{
        {
            name: "four elements",
            vals: []int{1, 2, 3, 4},
            want: []int{2, 1, 4, 3},
        },
        {
            name: "empty list",
            vals: []int{},
            want: []int{},
        },
        {
            name: "single element",
            vals: []int{1},
            want: []int{1},
        },
        {
            name: "odd elements",
            vals: []int{1, 2, 3},
            want: []int{2, 1, 3},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            head := createList(tt.vals)
            result := SwapPairs(head)
            got := listToSlice(result)
            if !slicesEqual(got, tt.want) {
                t.Errorf("got %v, want %v", got, tt.want)
            }
        })
    }
}

func createList(vals []int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    for _, v := range vals[1:] {
        curr.Next = &ListNode{Val: v}
        curr = curr.Next
    }
    return head
}

func listToSlice(node *ListNode) []int {
    var result []int
    for node != nil {
        result = append(result, node.Val)
        node = node.Next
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

// SwapPairs swaps every two adjacent nodes iteratively.
// Time: O(n), Space: O(1)
func SwapPairs(head *ListNode) *ListNode {
    dummy := &ListNode{Next: head}
    prev := dummy

    for prev.Next != nil && prev.Next.Next != nil {
        // Nodes to be swapped
        first := prev.Next
        second := prev.Next.Next

        // Swap
        prev.Next = second
        first.Next = second.Next
        second.Next = first

        // Move to next pair
        prev = first
    }

    return dummy.Next
}`,
    hints: [
      'Use a dummy node pointing to head to simplify the logic.',
      'Iterate through the list in pairs. For each pair, swap them by adjusting pointers.',
      'After swapping, move the prev pointer to the first node of the pair (which is now second).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_980_partition_list',
    title: 'Partition List',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 980,
    acceptanceRate: 52,
    totalAttempts: 2200,
    tags: ['Linked List', 'Two Pointers'],
    description: `Given the head of a linked list and a value x, partition the list such that all nodes less than x come before nodes greater than or equal to x.

You should preserve the original relative order of the nodes in each of the two partitions.

**Example:**
\`\`\`
Input: head = [1,4,3,2,5,2], x = 3
Output: [1,2,2,4,3,5]
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [0, 200].
- -100 <= Node.val <= 100
- -200 <= x <= 200`,
    code: `package main

// ListNode definition for linked list
type ListNode struct {
	Val  int
	Next *ListNode
}

// PartitionList partitions the list around value x.
// Time: O(n), Space: O(1)
func PartitionList(head *ListNode, x int) *ListNode {
    // Create two dummy nodes for two separate lists
    dummy1 := &ListNode{}
    dummy2 := &ListNode{}
    list1 := dummy1
    list2 := dummy2

    // Partition nodes into two lists
    curr := head
    for curr != nil {
        if curr.Val < x {
            list1.Next = curr
            list1 = list1.Next
        } else {
            list2.Next = curr
            list2 = list2.Next
        }
        curr = curr.Next
    }

    // Connect the two lists
    list2.Next = nil
    list1.Next = dummy2.Next

    return dummy1.Next
}`,
    testCode: `package main

import "testing"

func TestPartitionList(t *testing.T) {
    tests := []struct {
        name string
        vals []int
        x    int
        want []int
    }{
        {
            name: "basic partition",
            vals: []int{1, 4, 3, 2, 5, 2},
            x:    3,
            want: []int{1, 2, 2, 4, 3, 5},
        },
        {
            name: "all less than x",
            vals: []int{1, 2, 3},
            x:    5,
            want: []int{1, 2, 3},
        },
        {
            name: "all greater than x",
            vals: []int{5, 6, 7},
            x:    3,
            want: []int{5, 6, 7},
        },
        {
            name: "empty list",
            vals: []int{},
            x:    3,
            want: []int{},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            head := createList(tt.vals)
            result := PartitionList(head, tt.x)
            got := listToSlice(result)
            if !slicesEqual(got, tt.want) {
                t.Errorf("got %v, want %v", got, tt.want)
            }
        })
    }
}

func createList(vals []int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    for _, v := range vals[1:] {
        curr.Next = &ListNode{Val: v}
        curr = curr.Next
    }
    return head
}

func listToSlice(node *ListNode) []int {
    var result []int
    for node != nil {
        result = append(result, node.Val)
        node = node.Next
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

// PartitionList partitions the list around value x.
// Time: O(n), Space: O(1)
func PartitionList(head *ListNode, x int) *ListNode {
    // Create two dummy nodes for two separate lists
    dummy1 := &ListNode{}
    dummy2 := &ListNode{}
    list1 := dummy1
    list2 := dummy2

    // Partition nodes into two lists
    curr := head
    for curr != nil {
        if curr.Val < x {
            list1.Next = curr
            list1 = list1.Next
        } else {
            list2.Next = curr
            list2 = list2.Next
        }
        curr = curr.Next
    }

    // Connect the two lists
    list2.Next = nil
    list1.Next = dummy2.Next

    return dummy1.Next
}`,
    hints: [
      'Create two separate lists: one for nodes < x, one for nodes >= x.',
      'Iterate through the original list and append each node to the appropriate list.',
      'Connect the end of the first list to the beginning of the second list.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_981_palindrome_linked_list',
    title: 'Palindrome Linked List',
    category: 'Linked Lists',
    difficulty: 'easy',
    order: 981,
    acceptanceRate: 48,
    totalAttempts: 3500,
    tags: ['Linked List', 'Two Pointers', 'Stack'],
    description: `Given the head of a singly linked list, return \`true\` if it is a **palindrome** or \`false\` otherwise.

**Example 1:**
\`\`\`
Input: head = [1,2,2,1]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1,2]
Output: false
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [1, 10^5].
- 0 <= Node.val <= 9`,
    code: `package main

// ListNode definition for linked list
type ListNode struct {
	Val  int
	Next *ListNode
}

// IsPalindrome checks if the linked list is a palindrome.
// Time: O(n), Space: O(1)
func IsPalindrome(head *ListNode) bool {
    if head == nil || head.Next == nil {
        return true
    }

    // Find middle using slow and fast pointers
    slow := head
    fast := head
    for fast != nil && fast.Next != nil {
        slow = slow.Next
        fast = fast.Next.Next
    }

    // Reverse second half
    second := reverseList(slow)

    // Compare first half and reversed second half
    first := head
    for second != nil { // second is shorter or equal length
        if first.Val != second.Val {
            return false
        }
        first = first.Next
        second = second.Next
    }

    return true
}

func reverseList(head *ListNode) *ListNode {
    var prev *ListNode
    curr := head
    for curr != nil {
        next := curr.Next
        curr.Next = prev
        prev = curr
        curr = next
    }
    return prev
}`,
    testCode: `package main

import "testing"

func TestIsPalindrome(t *testing.T) {
    tests := []struct {
        name string
        vals []int
        want bool
    }{
        {
            name: "four elements palindrome",
            vals: []int{1, 2, 2, 1},
            want: true,
        },
        {
            name: "not palindrome",
            vals: []int{1, 2},
            want: false,
        },
        {
            name: "single element",
            vals: []int{1},
            want: true,
        },
        {
            name: "five elements palindrome",
            vals: []int{1, 2, 3, 2, 1},
            want: true,
        },
        {
            name: "five elements not palindrome",
            vals: []int{1, 2, 3, 4, 5},
            want: false,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            head := createList(tt.vals)
            got := IsPalindrome(head)
            if got != tt.want {
                t.Errorf("got %v, want %v", got, tt.want)
            }
        })
    }
}

func createList(vals []int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    for _, v := range vals[1:] {
        curr.Next = &ListNode{Val: v}
        curr = curr.Next
    }
    return head
}`,
    solution: `package main

// IsPalindrome checks if the linked list is a palindrome.
// Time: O(n), Space: O(1)
func IsPalindrome(head *ListNode) bool {
    if head == nil || head.Next == nil {
        return true
    }

    // Find middle using slow and fast pointers
    slow := head
    fast := head
    for fast != nil && fast.Next != nil {
        slow = slow.Next
        fast = fast.Next.Next
    }

    // Reverse second half
    second := reverseList(slow)

    // Compare first half and reversed second half
    first := head
    for second != nil { // second is shorter or equal length
        if first.Val != second.Val {
            return false
        }
        first = first.Next
        second = second.Next
    }

    return true
}

func reverseList(head *ListNode) *ListNode {
    var prev *ListNode
    curr := head
    for curr != nil {
        next := curr.Next
        curr.Next = prev
        prev = curr
        curr = next
    }
    return prev
}`,
    hints: [
      'Find the middle of the list using slow and fast pointers.',
      'Reverse the second half of the list.',
      'Compare values from the start and the reversed second half simultaneously.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_982_add_two_numbers',
    title: 'Add Two Numbers (Linked Lists)',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 982,
    acceptanceRate: 56,
    totalAttempts: 4800,
    tags: ['Linked List', 'Math', 'Recursion'],
    description: `You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.

You may assume the two numbers do not contain any leading zero, except the number 0 itself.

**Example:**
\`\`\`
Input: l1 = [2,4,3], l2 = [5,6,4]
Output: [7,0,8]
Explanation: 342 + 465 = 807.
\`\`\`

**Constraints:**
- The number of nodes in each linked list is in the range [1, 100].
- 0 <= Node.val <= 9
- It is guaranteed that the list represents a number that does not have leading zeros.`,
    code: `package main

// ListNode definition for linked list
type ListNode struct {
	Val  int
	Next *ListNode
}

// AddTwoNumbers adds two numbers represented by linked lists.
// Time: O(max(m, n)), Space: O(max(m, n))
func AddTwoNumbers(l1, l2 *ListNode) *ListNode {
    dummy := &ListNode{}
    current := dummy
    carry := 0

    for l1 != nil || l2 != nil || carry != 0 {
        val1, val2 := 0, 0

        if l1 != nil {
            val1 = l1.Val
            l1 = l1.Next
        }

        if l2 != nil {
            val2 = l2.Val
            l2 = l2.Next
        }

        sum := val1 + val2 + carry
        carry = sum / 10
        digit := sum % 10

        current.Next = &ListNode{Val: digit}
        current = current.Next
    }

    return dummy.Next
}`,
    testCode: `package main

import "testing"

func TestAddTwoNumbers(t *testing.T) {
    tests := []struct {
        name string
        l1   []int
        l2   []int
        want []int
    }{
        {
            name: "basic add",
            l1:   []int{2, 4, 3},
            l2:   []int{5, 6, 4},
            want: []int{7, 0, 8},
        },
        {
            name: "different lengths",
            l1:   []int{9, 9, 9, 9, 9, 9, 9},
            l2:   []int{9, 9, 9, 9},
            want: []int{8, 9, 9, 9, 0, 0, 0, 1},
        },
        {
            name: "carry propagation",
            l1:   []int{2, 4},
            l2:   []int{5, 6},
            want: []int{7, 0, 1},
        },
        {
            name: "single digits",
            l1:   []int{5},
            l2:   []int{5},
            want: []int{0, 1},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            l1 := createList(tt.l1)
            l2 := createList(tt.l2)
            result := AddTwoNumbers(l1, l2)
            got := listToSlice(result)
            if !slicesEqual(got, tt.want) {
                t.Errorf("got %v, want %v", got, tt.want)
            }
        })
    }
}

func createList(vals []int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    for _, v := range vals[1:] {
        curr.Next = &ListNode{Val: v}
        curr = curr.Next
    }
    return head
}

func listToSlice(node *ListNode) []int {
    var result []int
    for node != nil {
        result = append(result, node.Val)
        node = node.Next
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

// AddTwoNumbers adds two numbers represented by linked lists.
// Time: O(max(m, n)), Space: O(max(m, n))
func AddTwoNumbers(l1, l2 *ListNode) *ListNode {
    dummy := &ListNode{}
    current := dummy
    carry := 0

    for l1 != nil || l2 != nil || carry != 0 {
        val1, val2 := 0, 0

        if l1 != nil {
            val1 = l1.Val
            l1 = l1.Next
        }

        if l2 != nil {
            val2 = l2.Val
            l2 = l2.Next
        }

        sum := val1 + val2 + carry
        carry = sum / 10
        digit := sum % 10

        current.Next = &ListNode{Val: digit}
        current = current.Next
    }

    return dummy.Next
}`,
    hints: [
      'Initialize a dummy node to simplify the result list creation.',
      'Use a carry variable to track the carry over from the previous digit.',
      'Iterate through both lists simultaneously, handling cases where one list is shorter.',
      'Create a new node for each digit of the sum (digit % 10), and update the carry.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_983_odd_even_list',
    title: 'Odd Even Linked List',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 983,
    acceptanceRate: 54,
    totalAttempts: 2600,
    tags: ['Linked List', 'Two Pointers'],
    description: `Given the head of a singly linked list, group all nodes with odd indices together followed by the nodes with even indices, and return the new head.

Here, the index of the first node is considered odd, and the index of the second node is even, and so on.

Note that the relative order inside both the even and odd groups should remain as it was in the input.

**Example:**
\`\`\`
Input: head = [1,2,3,4,5]
Output: [1,3,5,2,4]
\`\`\`

**Constraints:**
- The number of nodes in the linked list is in the range [1, 10^4].
- 1 <= Node.val <= 10^6`,
    code: `package main

// ListNode definition for linked list
type ListNode struct {
	Val  int
	Next *ListNode
}

// OddEvenList groups odd-indexed nodes before even-indexed nodes.
// Time: O(n), Space: O(1)
func OddEvenList(head *ListNode) *ListNode {
    if head == nil {
        return head
    }

    oddHead := head
    evenHead := head.Next
    oddCurr := oddHead
    evenCurr := evenHead

    for evenCurr != nil && evenCurr.Next != nil {
        oddCurr.Next = evenCurr.Next
        oddCurr = oddCurr.Next

        evenCurr.Next = oddCurr.Next
        evenCurr = evenCurr.Next
    }

    oddCurr.Next = evenHead

    return oddHead
}`,
    testCode: `package main

import "testing"

func TestOddEvenList(t *testing.T) {
    tests := []struct {
        name string
        vals []int
        want []int
    }{
        {
            name: "five elements",
            vals: []int{1, 2, 3, 4, 5},
            want: []int{1, 3, 5, 2, 4},
        },
        {
            name: "single element",
            vals: []int{1},
            want: []int{1},
        },
        {
            name: "two elements",
            vals: []int{1, 2},
            want: []int{1, 2},
        },
        {
            name: "six elements",
            vals: []int{1, 2, 3, 4, 5, 6},
            want: []int{1, 3, 5, 2, 4, 6},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            head := createList(tt.vals)
            result := OddEvenList(head)
            got := listToSlice(result)
            if !slicesEqual(got, tt.want) {
                t.Errorf("got %v, want %v", got, tt.want)
            }
        })
    }
}

func createList(vals []int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    for _, v := range vals[1:] {
        curr.Next = &ListNode{Val: v}
        curr = curr.Next
    }
    return head
}

func listToSlice(node *ListNode) []int {
    var result []int
    for node != nil {
        result = append(result, node.Val)
        node = node.Next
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

// OddEvenList groups odd-indexed nodes before even-indexed nodes.
// Time: O(n), Space: O(1)
func OddEvenList(head *ListNode) *ListNode {
    if head == nil {
        return head
    }

    oddHead := head
    evenHead := head.Next
    oddCurr := oddHead
    evenCurr := evenHead

    for evenCurr != nil && evenCurr.Next != nil {
        oddCurr.Next = evenCurr.Next
        oddCurr = oddCurr.Next

        evenCurr.Next = oddCurr.Next
        evenCurr = evenCurr.Next
    }

    oddCurr.Next = evenHead

    return oddHead
}`,
    hints: [
      'Use two pointers: one for odd-indexed nodes, one for even-indexed nodes.',
      'Iterate through the list, separating nodes into two groups while maintaining relative order.',
      'Connect the last odd node to the head of the even nodes.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_984_intersection_list',
    title: 'Intersection of Two Linked Lists',
    category: 'Linked Lists',
    difficulty: 'easy',
    order: 984,
    acceptanceRate: 62,
    totalAttempts: 2300,
    tags: ['Linked List', 'Two Pointers', 'Hash Map'],
    description: `Given the heads of two singly linked-lists \`headA\` and \`headB\`, return *the node at which the two lists intersect*. If the two linked lists have no intersection at all, return \`null\`.

For example, the following two linked lists begin to intersect at node \`c1\`:
\`\`\`
Input: headA = [4,1,8,4,5], headB = [5,6,1,8,4,5], skipA = 2, skipB = 3
Output: Intersected at '8'
\`\`\`

**Constraints:**
- The number of nodes of listA is in the range [0, 104].
- The number of nodes of listB is in the range [0, 104].
- -10^9 <= Node.val <= 10^9`,
    code: `package main

// ListNode definition for linked list
type ListNode struct {
	Val  int
	Next *ListNode
}

// GetIntersectionNode returns the node at which two lists intersect.
// Time: O(m + n), Space: O(1)
func GetIntersectionNode(headA, headB *ListNode) *ListNode {
    if headA == nil || headB == nil {
        return nil
    }

    pointerA := headA
    pointerB := headB

    // Traverse both lists. When one reaches the end, switch to the other head.
    // If they intersect, they will meet at the intersection node.
    // If they don't intersect, both will be nil at the same time.
    for pointerA != pointerB {
        if pointerA == nil {
            pointerA = headB
        } else {
            pointerA = pointerA.Next
        }

        if pointerB == nil {
            pointerB = headA
        } else {
            pointerB = pointerB.Next
        }
    }

    return pointerA
}`,
    testCode: `package main

import "testing"

func TestGetIntersectionNode(t *testing.T) {
    tests := []struct {
        name string
        valsA []int
        valsB []int
        intersectAt int // index in the merged list where intersection occurs
    }{
        {
            name: "with intersection",
            valsA: []int{4, 1, 8, 4, 5},
            valsB: []int{5, 6, 1, 8, 4, 5},
            intersectAt: 2,
        },
        {
            name: "no intersection",
            valsA: []int{2, 6, 4},
            valsB: []int{1, 5},
            intersectAt: -1,
        },
        {
            name: "single node intersection",
            valsA: []int{1},
            valsB: []int{2, 1},
            intersectAt: 0,
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            headA, headB, expected := createIntersectingLists(tt.valsA, tt.valsB, tt.intersectAt)
            result := GetIntersectionNode(headA, headB)
            if (result == nil) != (expected == nil) {
                t.Errorf("expected nil: %v, got nil: %v", expected == nil, result == nil)
            }
            if result != nil && expected != nil && result.Val != expected.Val {
                t.Errorf("got node with value %d, want %d", result.Val, expected.Val)
            }
        })
    }
}

func createIntersectingLists(valsA, valsB []int, intersectAt int) (*ListNode, *ListNode, *ListNode) {
    if intersectAt < 0 {
        // No intersection case
        headA := createList(valsA)
        headB := createList(valsB)
        return headA, headB, nil
    }

    // Create the shared tail (starting from intersectAt index in valsA)
    var sharedTail *ListNode
    if intersectAt < len(valsA) {
        sharedTail = createList(valsA[intersectAt:])
    } else {
        return createList(valsA), createList(valsB), nil
    }

    // Create list A with unique prefix
    var headA *ListNode
    if intersectAt > 0 {
        headA = createList(valsA[:intersectAt])
        // Connect to shared tail
        curr := headA
        for curr.Next != nil {
            curr = curr.Next
        }
        curr.Next = sharedTail
    } else {
        headA = sharedTail
    }

    // Create list B with unique prefix
    var headB *ListNode
    if len(valsB) > intersectAt {
        headB = createList(valsB[:len(valsB)-len(valsA[intersectAt:])])
        // Connect to shared tail
        curr := headB
        for curr.Next != nil {
            curr = curr.Next
        }
        curr.Next = sharedTail
    } else {
        headB = sharedTail
    }

    return headA, headB, sharedTail
}

func createList(vals []int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    for _, v := range vals[1:] {
        curr.Next = &ListNode{Val: v}
        curr = curr.Next
    }
    return head
}`,
    solution: `package main

// GetIntersectionNode returns the node at which two lists intersect.
// Time: O(m + n), Space: O(1)
func GetIntersectionNode(headA, headB *ListNode) *ListNode {
    if headA == nil || headB == nil {
        return nil
    }

    pointerA := headA
    pointerB := headB

    // Traverse both lists. When one reaches the end, switch to the other head.
    // If they intersect, they will meet at the intersection node.
    // If they don't intersect, both will be nil at the same time.
    for pointerA != pointerB {
        if pointerA == nil {
            pointerA = headB
        } else {
            pointerA = pointerA.Next
        }

        if pointerB == nil {
            pointerB = headA
        } else {
            pointerB = pointerB.Next
        }
    }

    return pointerA
}`,
    hints: [
      'Calculate the lengths of both lists.',
      'Use two pointers: start the second pointer in the longer list ahead by the length difference.',
      'Move both pointers one step at a time. When they meet, that\'s the intersection. If both reach nil, no intersection.',
      'Alternatively, traverse both lists. When one reaches end, switch to the head of the other. Both will meet at intersection (or both become nil).',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_985_sort_list',
    title: 'Sort List',
    category: 'Linked Lists',
    difficulty: 'medium',
    order: 985,
    acceptanceRate: 46,
    totalAttempts: 3700,
    tags: ['Linked List', 'Merge Sort', 'Advanced'],
    description: `Given the head of a linked list, return *the list after sorting it in ascending order*.

Can you sort the linked list in O(n log n) time and O(1) space?

**Example 1:**
\`\`\`
Input: head = [4,2,1,3]
Output: [1,2,3,4]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [-1,5,3,4,0]
Output: [-1,0,3,4,5]
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [0, 5 × 10^4].
- -10^5 <= Node.val <= 10^5`,
    code: `package main

// ListNode definition for linked list
type ListNode struct {
	Val  int
	Next *ListNode
}

// SortList sorts the linked list using merge sort.
// Time: O(n log n), Space: O(log n) for recursion
func SortList(head *ListNode) *ListNode {
    if head == nil || head.Next == nil {
        return head
    }

    // Find middle
    slow := head
    fast := head
    var prev *ListNode
    for fast != nil && fast.Next != nil {
        prev = slow
        slow = slow.Next
        fast = fast.Next.Next
    }

    // Split the list
    if prev != nil {
        prev.Next = nil
    }

    // Recursively sort both halves
    left := SortList(head)
    right := SortList(slow)

    // Merge sorted halves
    return merge(left, right)
}

func merge(l1, l2 *ListNode) *ListNode {
    dummy := &ListNode{}
    current := dummy

    for l1 != nil && l2 != nil {
        if l1.Val < l2.Val {
            current.Next = l1
            l1 = l1.Next
        } else {
            current.Next = l2
            l2 = l2.Next
        }
        current = current.Next
    }

    if l1 != nil {
        current.Next = l1
    } else {
        current.Next = l2
    }

    return dummy.Next
}`,
    testCode: `package main

import "testing"

func TestSortList(t *testing.T) {
    tests := []struct {
        name string
        vals []int
        want []int
    }{
        {
            name: "unsorted list",
            vals: []int{4, 2, 1, 3},
            want: []int{1, 2, 3, 4},
        },
        {
            name: "with negative",
            vals: []int{-1, 5, 3, 4, 0},
            want: []int{-1, 0, 3, 4, 5},
        },
        {
            name: "already sorted",
            vals: []int{1, 2, 3},
            want: []int{1, 2, 3},
        },
        {
            name: "reverse sorted",
            vals: []int{5, 4, 3, 2, 1},
            want: []int{1, 2, 3, 4, 5},
        },
        {
            name: "single element",
            vals: []int{1},
            want: []int{1},
        },
        {
            name: "empty list",
            vals: []int{},
            want: []int{},
        },
    }

    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            head := createList(tt.vals)
            result := SortList(head)
            got := listToSlice(result)
            if !slicesEqual(got, tt.want) {
                t.Errorf("got %v, want %v", got, tt.want)
            }
        })
    }
}

func createList(vals []int) *ListNode {
    if len(vals) == 0 {
        return nil
    }
    head := &ListNode{Val: vals[0]}
    curr := head
    for _, v := range vals[1:] {
        curr.Next = &ListNode{Val: v}
        curr = curr.Next
    }
    return head
}

func listToSlice(node *ListNode) []int {
    var result []int
    for node != nil {
        result = append(result, node.Val)
        node = node.Next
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

// SortList sorts the linked list using merge sort.
// Time: O(n log n), Space: O(log n) for recursion
func SortList(head *ListNode) *ListNode {
    if head == nil || head.Next == nil {
        return head
    }

    // Find middle
    slow := head
    fast := head
    var prev *ListNode
    for fast != nil && fast.Next != nil {
        prev = slow
        slow = slow.Next
        fast = fast.Next.Next
    }

    // Split the list
    if prev != nil {
        prev.Next = nil
    }

    // Recursively sort both halves
    left := SortList(head)
    right := SortList(slow)

    // Merge sorted halves
    return merge(left, right)
}

func merge(l1, l2 *ListNode) *ListNode {
    dummy := &ListNode{}
    current := dummy

    for l1 != nil && l2 != nil {
        if l1.Val < l2.Val {
            current.Next = l1
            l1 = l1.Next
        } else {
            current.Next = l2
            l2 = l2.Next
        }
        current = current.Next
    }

    if l1 != nil {
        current.Next = l1
    } else {
        current.Next = l2
    }

    return dummy.Next
}`,
    hints: [
      'Use merge sort approach: find middle using slow and fast pointers, split the list, recursively sort both halves.',
      'Implement a merge function that combines two sorted lists into one sorted list.',
      'Base case: if head is nil or has only one node, return it (already sorted).',
      'Time complexity: O(n log n), Space complexity: O(log n) for recursion stack.',
    ],
    requires: [],
    relatedProblems: [],
  },
]
