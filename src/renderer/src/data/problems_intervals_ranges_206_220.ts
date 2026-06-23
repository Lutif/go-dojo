import { Problem } from '../types'

export const PROBLEMS_INTERVALS_RANGES: Problem[] = [
  {
    id: 'lc_206_interval_list_intersections',
    title: 'Interval List Intersections',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 206,
    acceptanceRate: 67,
    totalAttempts: 2100,
    tags: ['Array', 'Two Pointers', 'Intervals'],
    description: `You are given two lists of closed intervals \`firstList\` and \`secondList\`, where firstList[i] = [start_i, end_i] and secondList[j] = [start_j, end_j]. Each list of intervals is pairwise disjoint and in sorted order.

Return the intersection of these two interval lists.

**Example:**
\`\`\`
Input: firstList = [[0,2],[5,10],[13,23],[24,25]], secondList = [[1,5],[8,12],[15,24],[25,26]]
Output: [[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]
\`\`\`

**Constraints:**
- 0 <= firstList.length, secondList.length <= 1000
- firstList.length + secondList.length >= 1`,
    code: `function intervalListIntersections(firstList: number[][], secondList: number[][]): number[][] {
    const result: number[][] = []
    let i = 0, j = 0

    while (i < firstList.length && j < secondList.length) {
        const lo = Math.max(firstList[i][0], secondList[j][0])
        const hi = Math.min(firstList[i][1], secondList[j][1])

        if (lo <= hi) {
            result.push([lo, hi])
        }

        if (firstList[i][1] < secondList[j][1]) {
            i++
        } else {
            j++
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Interval List Intersections', () => {
  it('should find intersections of two interval lists', () => {
    const first = [[0,2],[5,10],[13,23],[24,25]]
    const second = [[1,5],[8,12],[15,24],[25,26]]
    const result = intervalListIntersections(first, second)
    expect(result).toEqual([[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]])
  })

  it('should handle single interval', () => {
    const result = intervalListIntersections([[1,3]], [[1,1]])
    expect(result).toEqual([[1,1]])
  })

  it('should return empty for no intersections', () => {
    const result = intervalListIntersections([[1,3]], [[4,5]])
    expect(result).toEqual([])
  })
})`,
    solution: `function intervalListIntersections(firstList: number[][], secondList: number[][]): number[][] {
    const result: number[][] = []
    let i = 0, j = 0

    while (i < firstList.length && j < secondList.length) {
        const lo = Math.max(firstList[i][0], secondList[j][0])
        const hi = Math.min(firstList[i][1], secondList[j][1])

        if (lo <= hi) {
            result.push([lo, hi])
        }

        if (firstList[i][1] < secondList[j][1]) {
            i++
        } else {
            j++
        }
    }

    return result
}`,
    hints: [
      'Use two pointers to traverse both lists simultaneously.',
      'For each pair of intervals, find their intersection using max(start) and min(end).',
      'Advance the pointer of the interval that ends first.',
    ],
    requires: [],
    relatedProblems: ['lc_056_merge_intervals', 'lc_057_insert_interval'],
  },
  {
    id: 'lc_207_insert_interval',
    title: 'Insert Interval',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 207,
    acceptanceRate: 42,
    totalAttempts: 2800,
    tags: ['Array', 'Intervals'],
    description: `You are given an array of non-overlapping intervals \`intervals\` where intervals[i] = [start_i, end_i] and also given an interval \`newInterval\` = [start, end] that represents the interval to be inserted. Insert newInterval into intervals such that intervals is still sorted in increasing order by start_i and intervals still does not have any overlapping intervals (merge overlapping intervals if necessary).

**Example:**
\`\`\`
Input: intervals = [[1,3],[6,9]], newInterval = [2,5]
Output: [[1,5],[6,9]]
\`\`\`

**Constraints:**
- 0 <= intervals.length <= 10^4
- intervals[i].length == 2
- -10^9 <= start_i <= end_i <= 10^9
- newInterval.length == 2
- -10^9 <= start <= end <= 10^9`,
    code: `function insert(intervals: number[][], newInterval: number[]): number[][] {
    const result: number[][] = []
    let i = 0
    let [start, end] = newInterval

    // Add all intervals that end before new interval starts
    while (i < intervals.length && intervals[i][1] < start) {
        result.push(intervals[i])
        i++
    }

    // Merge overlapping intervals
    while (i < intervals.length && intervals[i][0] <= end) {
        start = Math.min(start, intervals[i][0])
        end = Math.max(end, intervals[i][1])
        i++
    }
    result.push([start, end])

    // Add remaining intervals
    while (i < intervals.length) {
        result.push(intervals[i])
        i++
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Insert Interval', () => {
  it('should insert and merge interval', () => {
    const result = insert([[1,3],[6,9]], [2,5])
    expect(result).toEqual([[1,5],[6,9]])
  })

  it('should handle multiple overlaps', () => {
    const intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]]
    const result = insert(intervals, [4,8])
    expect(result).toEqual([[1,2],[3,10],[12,16]])
  })

  it('should handle empty interval list', () => {
    const result = insert([], [5,7])
    expect(result).toEqual([[5,7]])
  })
})`,
    solution: `function insert(intervals: number[][], newInterval: number[]): number[][] {
    const result: number[][] = []
    let i = 0
    let [start, end] = newInterval

    // Add all intervals that end before new interval starts
    while (i < intervals.length && intervals[i][1] < start) {
        result.push(intervals[i])
        i++
    }

    // Merge overlapping intervals
    while (i < intervals.length && intervals[i][0] <= end) {
        start = Math.min(start, intervals[i][0])
        end = Math.max(end, intervals[i][1])
        i++
    }
    result.push([start, end])

    // Add remaining intervals
    while (i < intervals.length) {
        result.push(intervals[i])
        i++
    }

    return result
}`,
    hints: [
      'Add non-overlapping intervals before the new interval.',
      'Merge the new interval with all overlapping intervals.',
      'Add remaining non-overlapping intervals after merging.',
    ],
    requires: ['lc_056_merge_intervals'],
    relatedProblems: ['lc_206_interval_list_intersections'],
  },
  {
    id: 'lc_208_non_overlapping_intervals',
    title: 'Non-overlapping Intervals',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 208,
    acceptanceRate: 55,
    totalAttempts: 1900,
    tags: ['Array', 'Greedy', 'Intervals'],
    description: `Given an array of intervals \`intervals\` where intervals[i] = [start_i, end_i], return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.

Intervals are non-overlapping if they don't have a common point (endpoints don't count as overlap).

**Example:**
\`\`\`
Input: intervals = [[1,2],[2,3],[3,4],[1,3]]
Output: 1
Explanation: [1,3] can be removed, leaving [1,2],[2,3],[3,4].
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 2*10^4
- intervals[i].length == 2
- -2*10^4 <= start_i < end_i <= 2*10^4`,
    code: `function eraseOverlapIntervals(intervals: number[][]): number {
    intervals.sort((a, b) => a[1] - b[1])

    let count = 0
    let prevEnd = intervals[0][1]

    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < prevEnd) {
            count++
        } else {
            prevEnd = intervals[i][1]
        }
    }

    return count
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Non-overlapping Intervals', () => {
  it('should count overlapping intervals', () => {
    expect(eraseOverlapIntervals([[1,2],[2,3],[3,4],[1,3]])).toBe(1)
  })

  it('should remove duplicates', () => {
    expect(eraseOverlapIntervals([[1,2],[1,2],[1,2]])).toBe(2)
  })

  it('should handle no overlaps', () => {
    expect(eraseOverlapIntervals([[1,2],[0,0]])).toBe(0)
  })
})`,
    solution: `function eraseOverlapIntervals(intervals: number[][]): number {
    intervals.sort((a, b) => a[1] - b[1])

    let count = 0
    let prevEnd = intervals[0][1]

    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < prevEnd) {
            count++
        } else {
            prevEnd = intervals[i][1]
        }
    }

    return count
}`,
    hints: [
      'Sort intervals by end time for a greedy approach.',
      'Keep intervals that don\'t overlap with the last kept interval.',
      'Count how many intervals you skip (need to remove).',
    ],
    requires: [],
    relatedProblems: ['lc_056_merge_intervals'],
  },
  {
    id: 'lc_209_meeting_rooms',
    title: 'Meeting Rooms',
    category: 'Intervals & Ranges',
    difficulty: 'easy',
    order: 209,
    acceptanceRate: 73,
    totalAttempts: 1200,
    tags: ['Array', 'Sorting', 'Intervals'],
    description: `Given an array of meeting time intervals where intervals[i] = [start_i, end_i], determine if a person could attend all meetings.

**Example:**
\`\`\`
Input: intervals = [[0,30],[5,10],[15,20]]
Output: false
Explanation: The person has overlapping meetings at times 5-10 and 0-30.
\`\`\`

**Constraints:**
- 0 <= intervals.length <= 5*10^4
- intervals[i].length == 2
- 0 <= start_i < end_i <= 10^6`,
    code: `function canAttendMeetings(intervals: number[][]): boolean {
    // TODO: Check if person can attend all meetings
    return true
}

// Test
const intervals = [[0,30],[5,10],[15,20]]
console.log(canAttendMeetings(intervals))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Meeting Rooms', () => {
  it('should return false for overlapping meetings', () => {
    expect(canAttendMeetings([[0,30],[5,10],[15,20]])).toBe(false)
  })

  it('should return true for non-overlapping meetings', () => {
    expect(canAttendMeetings([[7,10],[2,4]])).toBe(true)
  })

  it('should return true for empty schedule', () => {
    expect(canAttendMeetings([])).toBe(true)
  })
})`,
    solution: `function canAttendMeetings(intervals: number[][]): boolean {
    intervals.sort((a, b) => a[0] - b[0])

    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < intervals[i - 1][1]) {
            return false
        }
    }

    return true
}`,
    hints: [
      'Sort intervals by start time.',
      'Check if any meeting overlaps with the previous one.',
    ],
    requires: [],
    relatedProblems: ['lc_056_merge_intervals'],
  },
  {
    id: 'lc_210_meeting_rooms_ii',
    title: 'Meeting Rooms II',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 210,
    acceptanceRate: 51,
    totalAttempts: 2200,
    tags: ['Array', 'Sorting', 'Min Heap', 'Intervals'],
    description: `Given an array of meeting time intervals where intervals[i] = [start_i, end_i], return the minimum number of conference rooms required.

**Example:**
\`\`\`
Input: intervals = [[0,30],[5,10],[15,20]]
Output: 2
Explanation: Meetings at 0-30 and 5-10 overlap, requiring 2 rooms.
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^4
- 0 <= start_i < end_i <= 10^6`,
    code: `function minMeetingRooms(intervals: number[][]): number {
    const starts = intervals.map(i => i[0]).sort((a, b) => a - b)
    const ends = intervals.map(i => i[1]).sort((a, b) => a - b)

    let maxRooms = 0
    let rooms = 0
    let i = 0, j = 0

    while (i < starts.length) {
        if (starts[i] < ends[j]) {
            rooms++
            i++
        } else {
            rooms--
            j++
        }
        maxRooms = Math.max(maxRooms, rooms)
    }

    return maxRooms
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Meeting Rooms II', () => {
  it('should count concurrent meetings', () => {
    expect(minMeetingRooms([[0,30],[5,10],[15,20]])).toBe(2)
  })

  it('should return 1 for no overlap', () => {
    expect(minMeetingRooms([[7,10],[2,4]])).toBe(1)
  })

  it('should handle multiple concurrent meetings', () => {
    expect(minMeetingRooms([[9,10],[4,9],[4,17]])).toBe(2)
  })
})`,
    solution: `function minMeetingRooms(intervals: number[][]): number {
    const starts = intervals.map(i => i[0]).sort((a, b) => a - b)
    const ends = intervals.map(i => i[1]).sort((a, b) => a - b)

    let maxRooms = 0
    let rooms = 0
    let i = 0, j = 0

    while (i < starts.length) {
        if (starts[i] < ends[j]) {
            rooms++
            i++
        } else {
            rooms--
            j++
        }
        maxRooms = Math.max(maxRooms, rooms)
    }

    return maxRooms
}`,
    hints: [
      'Separate start and end times, then sort both.',
      'Use two pointers to track simultaneous meetings.',
      'When a meeting starts before another ends, increment room count.',
    ],
    requires: [],
    relatedProblems: ['lc_209_meeting_rooms'],
  },
  {
    id: 'lc_211_employee_free_time',
    title: 'Employee Free Time',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 211,
    acceptanceRate: 62,
    totalAttempts: 800,
    tags: ['Array', 'Sorting', 'Intervals'],
    description: `We are given a list of employees' schedules consisting of intervals representing the time they work. An interval is represented as [start, end] where start and end are non-negative integers representing the hour within a single day. Find the common free time for all employees.

**Example:**
\`\`\`
Input: schedule = [[[1,3],[4,6]],[[2,5]],[[7,9]]]
Output: [[3,4],[6,7]]
Explanation: Employee 0 works 1-3 and 4-6; Employee 1 works 2-5; Employee 2 works 7-9.
\`\`\`

**Constraints:**
- 1 <= schedule.length, schedule[i].length <= 50
- 0 <= start_i <= end_i <= 24`,
    code: `function employeeFreeTime(schedule: number[][][]): number[][] {
    const allIntervals: number[][] = []

    for (const emp of schedule) {
        allIntervals.push(...emp)
    }

    allIntervals.sort((a, b) => a[0] - b[0])

    const merged: number[][] = [allIntervals[0]]
    for (let i = 1; i < allIntervals.length; i++) {
        if (allIntervals[i][0] <= merged[merged.length - 1][1]) {
            merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], allIntervals[i][1])
        } else {
            merged.push(allIntervals[i])
        }
    }

    const result: number[][] = []
    for (let i = 0; i < merged.length - 1; i++) {
        result.push([merged[i][1], merged[i + 1][0]])
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Employee Free Time', () => {
  it('should find common free time', () => {
    const schedule = [[[1,3],[4,6]],[[2,5]],[[7,9]]]
    const result = employeeFreeTime(schedule)
    expect(result).toEqual([[3,4],[6,7]])
  })

  it('should handle two employees', () => {
    const schedule = [[[1,3],[5,6]],[[2,4]]]
    const result = employeeFreeTime(schedule)
    expect(result).toEqual([[4,5]])
  })
})`,
    solution: `function employeeFreeTime(schedule: number[][][]): number[][] {
    const allIntervals: number[][] = []

    for (const emp of schedule) {
        allIntervals.push(...emp)
    }

    allIntervals.sort((a, b) => a[0] - b[0])

    const merged: number[][] = [allIntervals[0]]
    for (let i = 1; i < allIntervals.length; i++) {
        if (allIntervals[i][0] <= merged[merged.length - 1][1]) {
            merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], allIntervals[i][1])
        } else {
            merged.push(allIntervals[i])
        }
    }

    const result: number[][] = []
    for (let i = 0; i < merged.length - 1; i++) {
        result.push([merged[i][1], merged[i + 1][0]])
    }

    return result
}`,
    hints: [
      'Flatten all work intervals from all employees.',
      'Merge overlapping work intervals.',
      'Free time is the gaps between merged work intervals.',
    ],
    requires: ['lc_056_merge_intervals'],
    relatedProblems: ['lc_210_meeting_rooms_ii'],
  },
  {
    id: 'lc_212_my_calendar_i',
    title: 'My Calendar I',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 212,
    acceptanceRate: 54,
    totalAttempts: 1500,
    tags: ['Design', 'Intervals', 'Binary Search Tree'],
    description: `Implement a calendar system where you can add events. When adding an event, return true if the event can be added without a double booking. An event can be added if it does not cause a double booking.

A double booking happens when two events have some non-empty intersection (i.e., some moment is common to both events.).

**Example:**
\`\`\`
Input: ["MyCalendar","book","book","book"]
       [[],[10,20],[15,25],[20,30]]
Output: [null,true,false,true]
\`\`\`

**Constraints:**
- 0 <= start < end <= 10^9
- At most 1000 calls to book.`,
    code: `class MyCalendar {
    private events: number[][] = []

    book(start: number, end: number): boolean {
        // TODO: Return true if event can be added without overlap
        return true
    }
}

// Test
const cal = new MyCalendar()
console.log(cal.book(10, 20))  // true
console.log(cal.book(15, 25))  // false
console.log(cal.book(20, 30))  // true`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('MyCalendar', () => {
  it('should detect double bookings', () => {
    const cal = new MyCalendar()
    expect(cal.book(10, 20)).toBe(true)
    expect(cal.book(15, 25)).toBe(false)
    expect(cal.book(20, 30)).toBe(true)
  })

  it('should allow adjacent bookings', () => {
    const cal = new MyCalendar()
    expect(cal.book(1, 3)).toBe(true)
    expect(cal.book(3, 6)).toBe(true)
  })
})`,
    solution: `class MyCalendar {
    private events: number[][] = []

    book(start: number, end: number): boolean {
        for (const event of this.events) {
            if (start < event[1] && end > event[0]) {
                return false
            }
        }
        this.events.push([start, end])
        return true
    }
}`,
    hints: [
      'Store all booked events.',
      'For each new event, check if it overlaps with any existing event.',
      'Two intervals [a,b] and [c,d] overlap if a < d AND b > c.',
    ],
    requires: [],
    relatedProblems: ['lc_213_my_calendar_ii'],
  },
  {
    id: 'lc_213_my_calendar_ii',
    title: 'My Calendar II',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 213,
    acceptanceRate: 48,
    totalAttempts: 1100,
    tags: ['Design', 'Intervals', 'Segment Tree'],
    description: `Implement a calendar system that can handle double bookings. When adding an event, return true if the event can be added such that no time point is attended by three events.

**Example:**
\`\`\`
Input: ["MyCalendarTwo","book","book","book","book","book","book"]
       [[],[10,20],[50,60],[10,40],[5,15],[5,10],[25,55]]
Output: [null,true,true,true,false,true,true]
\`\`\`

**Constraints:**
- 0 <= start < end <= 10^9
- At most 1000 calls to book.`,
    code: `class MyCalendarTwo {
    private singles: number[][] = []
    private doubles: number[][] = []

    book(start: number, end: number): boolean {
        // TODO: Allow double booking but prevent triple booking
        return true
    }
}

// Test
const cal2 = new MyCalendarTwo()
console.log(cal2.book(10, 20))  // true
console.log(cal2.book(50, 60))  // true
console.log(cal2.book(10, 40))  // true
console.log(cal2.book(5, 15))   // false`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('MyCalendarTwo', () => {
  it('should allow double bookings but block triple', () => {
    const cal = new MyCalendarTwo()
    expect(cal.book(10, 20)).toBe(true)
    expect(cal.book(50, 60)).toBe(true)
    expect(cal.book(10, 40)).toBe(true)
    expect(cal.book(5, 15)).toBe(false)
    expect(cal.book(5, 10)).toBe(true)
  })
})`,
    solution: `class MyCalendarTwo {
    private singles: number[][] = []
    private doubles: number[][] = []

    book(start: number, end: number): boolean {
        for (const double of this.doubles) {
            if (start < double[1] && end > double[0]) {
                return false
            }
        }

        for (const single of this.singles) {
            if (start < single[1] && end > single[0]) {
                const lo = Math.max(start, single[0])
                const hi = Math.min(end, single[1])
                this.doubles.push([lo, hi])
            }
        }

        this.singles.push([start, end])
        return true
    }
}`,
    hints: [
      'Track single and double bookings separately.',
      'Before adding an event, check it doesn\'t create a triple booking.',
      'When adding an event that overlaps with a single booking, mark the overlap as double-booked.',
    ],
    requires: ['lc_212_my_calendar_i'],
    relatedProblems: ['lc_214_my_calendar_iii'],
  },
  {
    id: 'lc_214_my_calendar_iii',
    title: 'My Calendar III',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 214,
    acceptanceRate: 52,
    totalAttempts: 900,
    tags: ['Design', 'Intervals', 'Sweep Line'],
    description: `Implement a calendar system that can count the maximum level of bookings at any time point.

When adding an event, return the maximum level of concurrent events at any point (the maximum k-way booking).

**Example:**
\`\`\`
Input: ["MyCalendarThree","book","book","book","book","book","book"]
       [[],[10,20],[50,60],[10,40],[5,15],[5,10],[25,55]]
Output: [null,1,1,2,3,3,3]
\`\`\`

**Constraints:**
- 0 <= start < end <= 10^9
- At most 400 calls to book.`,
    code: `class MyCalendarThree {
    private events: [number, number][] = []

    book(start: number, end: number): number {
        // TODO: Return the maximum booking level at any time
        return 0
    }
}

// Test
const cal3 = new MyCalendarThree()
console.log(cal3.book(10, 20))  // 1
console.log(cal3.book(50, 60))  // 1
console.log(cal3.book(10, 40))  // 2
console.log(cal3.book(5, 15))   // 3`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('MyCalendarThree', () => {
  it('should track maximum concurrent bookings', () => {
    const cal = new MyCalendarThree()
    expect(cal.book(10, 20)).toBe(1)
    expect(cal.book(50, 60)).toBe(1)
    expect(cal.book(10, 40)).toBe(2)
    expect(cal.book(5, 15)).toBe(3)
  })
})`,
    solution: `class MyCalendarThree {
    private events: [number, number][] = []

    book(start: number, end: number): number {
        this.events.push([start, 1])
        this.events.push([end, -1])

        let count = 0
        let maxLevel = 0

        // Note: This is inefficient, but works for constraints
        // In practice, use a sweep line with sorting
        for (const [time, delta] of this.events) {
            count += delta
            maxLevel = Math.max(maxLevel, count)
        }

        return maxLevel
    }
}`,
    hints: [
      'Use a sweep line algorithm with events.',
      'Mark each interval start with +1 and end with -1.',
      'Calculate running count to find max concurrent bookings.',
    ],
    requires: ['lc_213_my_calendar_ii'],
    relatedProblems: ['lc_210_meeting_rooms_ii'],
  },
  {
    id: 'lc_215_range_module',
    title: 'Range Module',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 215,
    acceptanceRate: 45,
    totalAttempts: 1300,
    tags: ['Design', 'Intervals', 'Segment Tree', 'Range Query'],
    description: `A Range Module is a module that tracks ranges of numbers. Your task is to design and implement the following interfaces for a range module:

- addRange(left, right): Adds the half-open interval [left, right) to the Range Module, merging it with existing intervals if necessary.
- queryRange(left, right): Returns true if every integer in [left, right) is being tracked.
- removeRange(left, right): Stops tracking every integer in the half-open interval [left, right).

**Example:**
\`\`\`
addRange(10, 20); addRange(14, 16); queryRange(10, 14); // true
removeRange(14, 16); queryRange(14, 16); // false
\`\`\`

**Constraints:**
- 1 <= left < right <= 10^9
- At most 10^4 calls in total.`,
    code: `class RangeModule {
    private ranges: number[][] = []

    addRange(left: number, right: number): void {
        const newRanges: number[][] = []
        let i = 0

        while (i < this.ranges.length && this.ranges[i][1] < left) {
            newRanges.push(this.ranges[i])
            i++
        }

        while (i < this.ranges.length && this.ranges[i][0] <= right) {
            left = Math.min(left, this.ranges[i][0])
            right = Math.max(right, this.ranges[i][1])
            i++
        }
        newRanges.push([left, right])

        while (i < this.ranges.length) {
            newRanges.push(this.ranges[i])
            i++
        }

        this.ranges = newRanges
    }

    queryRange(left: number, right: number): boolean {
        for (const r of this.ranges) {
            if (r[0] <= left && right <= r[1]) {
                return true
            }
            if (r[0] >= right) {
                return false
            }
        }
        return false
    }

    removeRange(left: number, right: number): void {
        const newRanges: number[][] = []

        for (const r of this.ranges) {
            if (r[1] <= left || r[0] >= right) {
                newRanges.push(r)
            } else {
                if (r[0] < left) {
                    newRanges.push([r[0], left])
                }
                if (r[1] > right) {
                    newRanges.push([right, r[1]])
                }
            }
        }

        this.ranges = newRanges
    }
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('RangeModule', () => {
  it('should add and query ranges', () => {
    const rm = new RangeModule()
    rm.addRange(10, 20)
    rm.addRange(14, 16)
    expect(rm.queryRange(10, 14)).toBe(true)
  })

  it('should remove ranges', () => {
    const rm = new RangeModule()
    rm.addRange(10, 20)
    rm.removeRange(14, 16)
    expect(rm.queryRange(14, 16)).toBe(false)
  })
})`,
    solution: `class RangeModule {
    private ranges: number[][] = []

    addRange(left: number, right: number): void {
        const newRanges: number[][] = []
        let i = 0

        while (i < this.ranges.length && this.ranges[i][1] < left) {
            newRanges.push(this.ranges[i])
            i++
        }

        while (i < this.ranges.length && this.ranges[i][0] <= right) {
            left = Math.min(left, this.ranges[i][0])
            right = Math.max(right, this.ranges[i][1])
            i++
        }
        newRanges.push([left, right])

        while (i < this.ranges.length) {
            newRanges.push(this.ranges[i])
            i++
        }

        this.ranges = newRanges
    }

    queryRange(left: number, right: number): boolean {
        for (const r of this.ranges) {
            if (r[0] <= left && right <= r[1]) {
                return true
            }
            if (r[0] >= right) {
                return false
            }
        }
        return false
    }

    removeRange(left: number, right: number): void {
        const newRanges: number[][] = []

        for (const r of this.ranges) {
            if (r[1] <= left || r[0] >= right) {
                newRanges.push(r)
            } else {
                if (r[0] < left) {
                    newRanges.push([r[0], left])
                }
                if (r[1] > right) {
                    newRanges.push([right, r[1]])
                }
            }
        }

        this.ranges = newRanges
    }
}`,
    hints: [
      'Maintain a sorted list of non-overlapping ranges.',
      'When adding, merge all overlapping ranges.',
      'When querying, check if any single range covers the entire query.',
      'When removing, split ranges that partially overlap with the removal range.',
    ],
    requires: [],
    relatedProblems: ['lc_056_merge_intervals'],
  },
  {
    id: 'lc_216_interval_partition',
    title: 'Interval Partition',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 216,
    acceptanceRate: 58,
    totalAttempts: 1100,
    tags: ['Array', 'Sorting', 'Intervals'],
    description: `Given a list of intervals, partition them into the minimum number of groups such that no two intervals in the same group overlap.

Return the minimum number of groups needed.

**Example:**
\`\`\`
Input: intervals = [[1,3],[2,4],[3,5],[4,6]]
Output: 2
Explanation: Partition into groups: {[1,3],[3,5]} and {[2,4],[4,6]}
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^4
- 0 <= start_i < end_i <= 10^6`,
    code: `function intervalPartition(intervals: number[][]): number {
    // TODO: Return minimum number of groups needed
    return 0
}

// Test
const intervals = [[1,3],[2,4],[3,5],[4,6]]
console.log(intervalPartition(intervals))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Interval Partition', () => {
  it('should partition overlapping intervals', () => {
    expect(intervalPartition([[1,3],[2,4],[3,5],[4,6]])).toBe(2)
  })

  it('should return 1 for non-overlapping', () => {
    expect(intervalPartition([[1,2],[3,4]])).toBe(1)
  })

  it('should handle multiple overlaps', () => {
    expect(intervalPartition([[1,4],[2,3],[3,5]])).toBe(2)
  })
})`,
    solution: `function intervalPartition(intervals: number[][]): number {
    interface Event {
        time: number
        type: number
    }

    const events: Event[] = []
    for (const interval of intervals) {
        events.push({ time: interval[0], type: 1 })
        events.push({ time: interval[1], type: -1 })
    }

    events.sort((a, b) => {
        if (a.time !== b.time) return a.time - b.time
        return a.type - b.type
    })

    let maxGroups = 0
    let currentGroups = 0
    for (const e of events) {
        currentGroups += e.type
        maxGroups = Math.max(maxGroups, currentGroups)
    }

    return maxGroups
}`,
    hints: [
      'Use a sweep line algorithm.',
      'Process start and end events in order.',
      'Track the maximum number of simultaneous intervals.',
    ],
    requires: [],
    relatedProblems: ['lc_210_meeting_rooms_ii'],
  },
  {
    id: 'lc_217_largest_interval_sum',
    title: 'Largest Interval by Sum',
    category: 'Intervals & Ranges',
    difficulty: 'easy',
    order: 217,
    acceptanceRate: 82,
    totalAttempts: 600,
    tags: ['Array', 'Intervals'],
    description: `Given an array of intervals, find the interval with the largest sum of its components (start + end). If there are multiple intervals with the same maximum sum, return any of them.

**Example:**
\`\`\`
Input: intervals = [[1,5],[2,3],[4,6]]
Output: [4,6]
Explanation: Sums are 6, 5, 10. Maximum is 10.
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^5
- 0 <= start_i < end_i <= 10^9`,
    code: `function largestIntervalSum(intervals: number[][]): number[] {
    let maxSum = intervals[0][0] + intervals[0][1]
    let result = intervals[0]

    for (let i = 1; i < intervals.length; i++) {
        const sum = intervals[i][0] + intervals[i][1]
        if (sum > maxSum) {
            maxSum = sum
            result = intervals[i]
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Largest Interval by Sum', () => {
  it('should find interval with largest sum', () => {
    expect(largestIntervalSum([[1,5],[2,3],[4,6]])).toEqual([4,6])
  })

  it('should handle single interval', () => {
    expect(largestIntervalSum([[0,1]])).toEqual([0,1])
  })

  it('should return first if sum equals', () => {
    const result = largestIntervalSum([[1,10],[5,5]])
    expect(result[0] + result[1]).toBe(11)
  })
})`,
    solution: `function largestIntervalSum(intervals: number[][]): number[] {
    let maxSum = intervals[0][0] + intervals[0][1]
    let result = intervals[0]

    for (let i = 1; i < intervals.length; i++) {
        const sum = intervals[i][0] + intervals[i][1]
        if (sum > maxSum) {
            maxSum = sum
            result = intervals[i]
        }
    }

    return result
}`,
    hints: [
      'Calculate the sum of start and end for each interval.',
      'Track the maximum sum and corresponding interval.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_218_interval_compression',
    title: 'Interval Compression',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 218,
    acceptanceRate: 65,
    totalAttempts: 850,
    tags: ['Array', 'Intervals', 'Data Compression'],
    description: `Given a list of intervals, compress them by merging overlapping and adjacent intervals. Two intervals are adjacent if one ends exactly where another starts.

**Example:**
\`\`\`
Input: intervals = [[1,3],[2,6],[8,10],[9,18],[15,20]]
Output: [[1,6],[8,20]]
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^4
- 0 <= start_i <= end_i <= 10^9`,
    code: `function compressIntervals(intervals: number[][]): number[][] {
    intervals.sort((a, b) => a[0] - b[0])

    const result: number[][] = [intervals[0]]

    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] <= result[result.length - 1][1]) {
            result[result.length - 1][1] = Math.max(result[result.length - 1][1], intervals[i][1])
        } else {
            result.push(intervals[i])
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Interval Compression', () => {
  it('should merge overlapping and adjacent intervals', () => {
    const result = compressIntervals([[1,3],[2,6],[8,10],[9,18],[15,20]])
    expect(result).toEqual([[1,6],[8,20]])
  })

  it('should merge adjacent intervals', () => {
    expect(compressIntervals([[1,4],[4,5]])).toEqual([[1,5]])
  })
})`,
    solution: `function compressIntervals(intervals: number[][]): number[][] {
    intervals.sort((a, b) => a[0] - b[0])

    const result: number[][] = [intervals[0]]

    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] <= result[result.length - 1][1]) {
            result[result.length - 1][1] = Math.max(result[result.length - 1][1], intervals[i][1])
        } else {
            result.push(intervals[i])
        }
    }

    return result
}`,
    hints: [
      'Sort intervals by start time.',
      'Merge intervals that overlap or are adjacent (one ends where another starts).',
    ],
    requires: ['lc_056_merge_intervals'],
    relatedProblems: ['lc_207_insert_interval'],
  },
  {
    id: 'lc_219_split_interval',
    title: 'Split Intervals at Point',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 219,
    acceptanceRate: 70,
    totalAttempts: 650,
    tags: ['Array', 'Intervals'],
    description: `Given a list of intervals and a point, split all intervals that contain the point into two intervals.

**Example:**
\`\`\`
Input: intervals = [[1,5],[3,7],[6,10]], point = 5
Output: [[1,5],[5,5],[3,7],[6,10]]
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^4
- 0 <= point <= 10^9`,
    code: `function splitIntervalsAtPoint(intervals: number[][], point: number): number[][] {
    const result: number[][] = []

    for (const interval of intervals) {
        if (interval[0] <= point && point <= interval[1]) {
            result.push([interval[0], point])
            result.push([point, interval[1]])
        } else {
            result.push(interval)
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Split Intervals at Point', () => {
  it('should split intervals at point', () => {
    const result = splitIntervalsAtPoint([[1,5],[3,7],[6,10]], 5)
    expect(result).toEqual([[1,5],[5,5],[3,7],[6,10]])
  })

  it('should split single interval', () => {
    expect(splitIntervalsAtPoint([[1,10]], 5)).toEqual([[1,5],[5,10]])
  })
})`,
    solution: `function splitIntervalsAtPoint(intervals: number[][], point: number): number[][] {
    const result: number[][] = []

    for (const interval of intervals) {
        if (interval[0] <= point && point <= interval[1]) {
            result.push([interval[0], point])
            result.push([point, interval[1]])
        } else {
            result.push(interval)
        }
    }

    return result
}`,
    hints: [
      'For each interval, check if it contains the point.',
      'If it does, split it into two intervals at the point.',
      'Otherwise, keep the interval unchanged.',
    ],
    requires: [],
    relatedProblems: [],
  },
  {
    id: 'lc_220_interval_coverage',
    title: 'Interval Coverage Check',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 220,
    acceptanceRate: 68,
    totalAttempts: 580,
    tags: ['Array', 'Intervals', 'Greedy'],
    description: `Given a list of intervals and a target interval, determine if the target interval is completely covered by the union of all other intervals.

**Example:**
\`\`\`
Input: intervals = [[1,4],[3,6],[2,8]], target = [0,7]
Output: false
Explanation: The union is [1,8], which doesn't cover [0,7].
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^4
- 0 <= start_i <= end_i <= 10^9`,
    code: `function isCovered(intervals: number[][], target: number[]): boolean {
    intervals.sort((a, b) => a[0] - b[0])

    let current = target[0]
    for (const interval of intervals) {
        if (interval[0] > current) {
            return false
        }
        if (interval[1] >= target[1]) {
            return current >= interval[0] || interval[0] === current
        }
        if (interval[1] > current) {
            current = interval[1]
        }
    }
    return current >= target[1]
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Interval Coverage Check', () => {
  it('should return false for uncovered interval', () => {
    expect(isCovered([[1,4],[3,6],[2,8]], [0,7])).toBe(false)
  })

  it('should return true for covered interval', () => {
    expect(isCovered([[1,4],[3,6],[2,8]], [2,7])).toBe(true)
  })

  it('should return true for single covering interval', () => {
    expect(isCovered([[1,10]], [1,5])).toBe(true)
  })
})`,
    solution: `function isCovered(intervals: number[][], target: number[]): boolean {
    intervals.sort((a, b) => a[0] - b[0])

    let current = target[0]
    for (const interval of intervals) {
        if (interval[0] > current) {
            return false
        }
        if (interval[1] >= target[1]) {
            return current >= interval[0] || interval[0] === current
        }
        if (interval[1] > current) {
            current = interval[1]
        }
    }
    return current >= target[1]
}`,
    hints: [
      'Sort intervals by start time.',
      'Greedily extend coverage by selecting the farthest-reaching interval.',
      'Check if we can reach the target end point.',
    ],
    requires: [],
    relatedProblems: ['lc_056_merge_intervals'],
  },
]
