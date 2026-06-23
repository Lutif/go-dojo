import { Problem } from '../types'

export const PROBLEMS_SCHEDULING_341_355: Problem[] = [
  {
    id: 'lc_341_activity_selection',
    title: 'Activity Selection Problem',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 341,
    acceptanceRate: 71,
    totalAttempts: 1400,
    tags: ['Greedy', 'Intervals', 'Sorting'],
    description: `Given a set of activities with their start and finish times, select the maximum number of activities that don't overlap.

Each activity is represented as [start, finish]. Two activities are non-overlapping if one finishes before or at the time the other starts.

**Example:**
\`\`\`
Input: activities = [[1,2],[3,4],[0,6],[5,7],[8,9],[5,9]]
Output: 4
Explanation: Maximum non-overlapping activities: [1,2],[3,4],[5,7],[8,9]
\`\`\`

**Constraints:**
- 1 <= activities.length <= 10^5
- 0 <= start_i < finish_i <= 10^6`,
    code: `function activitySelection(activities: number[][]): number {
    activities.sort((a, b) => a[1] - b[1])

    let count = 1
    let lastFinish = activities[0][1]

    for (let i = 1; i < activities.length; i++) {
        if (activities[i][0] >= lastFinish) {
            count++
            lastFinish = activities[i][1]
        }
    }

    return count
}

// Test
const activities = [[1,2],[3,4],[0,6],[5,7],[8,9],[5,9]]
console.log(activitySelection(activities))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Activity Selection', () => {
  it('should select maximum non-overlapping activities', () => {
    expect(activitySelection([[1,2],[3,4],[0,6],[5,7],[8,9],[5,9]])).toBe(4)
  })

  it('should handle single activity', () => {
    expect(activitySelection([[1,3]])).toBe(1)
  })

  it('should handle all overlapping activities', () => {
    expect(activitySelection([[1,5],[2,4],[3,6]])).toBe(1)
  })

  it('should handle consecutive activities', () => {
    expect(activitySelection([[1,2],[2,3],[3,4],[4,5]])).toBe(4)
  })
})`,
    solution: `function activitySelection(activities: number[][]): number {
    // Sort by finish time
    activities.sort((a, b) => a[1] - b[1])

    let count = 1
    let lastFinish = activities[0][1]

    for (let i = 1; i < activities.length; i++) {
        if (activities[i][0] >= lastFinish) {
            count++
            lastFinish = activities[i][1]
        }
    }

    return count
}`,
    hints: [
      'Sort activities by finish time.',
      'Greedily select activities that start after the last selected activity finishes.',
      'This greedy approach always gives optimal solution.',
    ],
    requires: [],
    relatedProblems: ['lc_208_non_overlapping_intervals'],
  },
  {
    id: 'lc_342_weighted_job_scheduling',
    title: 'Weighted Job Scheduling',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 342,
    acceptanceRate: 54,
    totalAttempts: 1800,
    tags: ['Dynamic Programming', 'Intervals', 'Binary Search', 'Sorting'],
    description: `Given \`n\` jobs where each job has a start time, end time, and profit, find the maximum profit from scheduling non-overlapping jobs.

Each job is represented as [start, end, profit]. You can schedule a job only if it doesn't overlap with previously scheduled jobs.

**Example:**
\`\`\`
Input: jobs = [[1,3,10],[2,4,20],[3,6,30],[4,6,15]]
Output: 40
Explanation: Schedule job 0 (profit 10) and job 2 (profit 30) for total 40.
\`\`\`

**Constraints:**
- 1 <= jobs.length <= 5*10^4
- 0 <= start_i < end_i <= 10^9
- 0 <= profit_i <= 10^7`,
    code: `function jobScheduling(jobs: number[][]): number {
    jobs.sort((a, b) => a[0] - b[0])

    const n = jobs.length
    const dp = new Array(n).fill(0)
    dp[0] = jobs[0][2]

    for (let i = 1; i < n; i++) {
        let profit = dp[i - 1]
        const currentProfit = jobs[i][2]

        let latestCompatible = -1
        for (let j = i - 1; j >= 0; j--) {
            if (jobs[j][1] <= jobs[i][0]) {
                latestCompatible = j
                break
            }
        }

        if (latestCompatible !== -1) {
            profit = Math.max(profit, dp[latestCompatible] + currentProfit)
        } else {
            profit = Math.max(profit, currentProfit)
        }

        dp[i] = profit
    }

    return dp[n - 1]
}

// Test
const jobs = [[1,3,10],[2,4,20],[3,6,30],[4,6,15]]
console.log(jobScheduling(jobs))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Weighted Job Scheduling', () => {
  it('should find maximum profit from non-overlapping jobs', () => {
    expect(jobScheduling([[1,3,10],[2,4,20],[3,6,30],[4,6,15]])).toBe(40)
  })

  it('should handle single job', () => {
    expect(jobScheduling([[1,2,10]])).toBe(10)
  })

  it('should handle all overlapping jobs', () => {
    expect(jobScheduling([[1,5,10],[2,4,20],[3,6,15]])).toBe(20)
  })

  it('should handle consecutive non-overlapping jobs', () => {
    expect(jobScheduling([[1,2,5],[2,3,10],[3,4,8]])).toBe(23)
  })
})`,
    solution: `function jobScheduling(jobs: number[][]): number {
    // Sort by start time
    jobs.sort((a, b) => a[0] - b[0])

    const n = jobs.length
    const dp = new Array(n).fill(0)
    dp[0] = jobs[0][2]

    for (let i = 1; i < n; i++) {
        // Option 1: Don't include current job
        let profit = dp[i - 1]

        // Option 2: Include current job
        const currentProfit = jobs[i][2]

        // Find latest job that doesn't conflict with current job
        let latestCompatible = -1
        for (let j = i - 1; j >= 0; j--) {
            if (jobs[j][1] <= jobs[i][0]) {
                latestCompatible = j
                break
            }
        }

        if (latestCompatible !== -1) {
            profit = Math.max(profit, dp[latestCompatible] + currentProfit)
        } else {
            profit = Math.max(profit, currentProfit)
        }

        dp[i] = profit
    }

    return dp[n - 1]
}`,
    hints: [
      'Sort jobs by start time.',
      'Use DP: dp[i] = maximum profit considering jobs 0 to i.',
      'For each job, decide to include it (find compatible jobs) or skip it.',
      'Use binary search to optimize finding compatible jobs to O(n log n).',
    ],
    requires: [],
    relatedProblems: ['lc_208_non_overlapping_intervals'],
  },
  {
    id: 'lc_343_interval_partitioning',
    title: 'Interval Partitioning',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 343,
    acceptanceRate: 58,
    totalAttempts: 1100,
    tags: ['Greedy', 'Intervals', 'Heap'],
    description: `Given a list of intervals, partition them into the minimum number of groups such that no two intervals in the same group overlap.

Return the minimum number of groups needed (equivalent to minimum meeting rooms).

**Example:**
\`\`\`
Input: intervals = [[1,3],[2,4],[3,5],[4,6]]
Output: 2
Explanation: Partition into: {[1,3],[3,5]} and {[2,4],[4,6]}
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^4
- 0 <= start_i < end_i <= 10^6`,
    code: `function intervalPartitioning(intervals: number[][]): number {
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
    for (const event of events) {
        currentGroups += event.type
        maxGroups = Math.max(maxGroups, currentGroups)
    }

    return maxGroups
}

// Test
const intervals = [[1,3],[2,4],[3,5],[4,6]]
console.log(intervalPartitioning(intervals))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Interval Partitioning', () => {
  it('should partition overlapping intervals minimally', () => {
    expect(intervalPartitioning([[1,3],[2,4],[3,5],[4,6]])).toBe(2)
  })

  it('should return 1 for non-overlapping intervals', () => {
    expect(intervalPartitioning([[1,2],[3,4]])).toBe(1)
  })

  it('should handle all overlapping intervals', () => {
    expect(intervalPartitioning([[1,4],[2,3],[3,5]])).toBe(2)
  })

  it('should handle single interval', () => {
    expect(intervalPartitioning([[1,5]])).toBe(1)
  })
})`,
    solution: `function intervalPartitioning(intervals: number[][]): number {
    interface Event {
        time: number
        type: number // 1 for start, -1 for end
    }

    const events: Event[] = []
    for (const interval of intervals) {
        events.push({ time: interval[0], type: 1 })
        events.push({ time: interval[1], type: -1 })
    }

    // Sort by time, with end events before start events for same time
    events.sort((a, b) => {
        if (a.time !== b.time) return a.time - b.time
        return a.type - b.type
    })

    let maxGroups = 0
    let currentGroups = 0
    for (const event of events) {
        currentGroups += event.type
        maxGroups = Math.max(maxGroups, currentGroups)
    }

    return maxGroups
}`,
    hints: [
      'Use a sweep line algorithm with start and end events.',
      'Sort events by time.',
      'Track running count of active intervals to find maximum.',
    ],
    requires: [],
    relatedProblems: ['lc_210_meeting_rooms_ii'],
  },
  {
    id: 'lc_344_video_stitching',
    title: 'Video Stitching',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 344,
    acceptanceRate: 50,
    totalAttempts: 1300,
    tags: ['Greedy', 'Intervals'],
    description: `You are given a list of video segments where each segment is represented as [start, end]. You need to cut a piece of video from 0 to T seconds by stitching these segments together.

Find the minimum number of segments needed to cover the entire video from 0 to T.

**Example:**
\`\`\`
Input: segments = [[0,2],[4,6],[8,10],[1,9],[4,8]], T = 10
Output: 3
Explanation: Stitch segments [0,2], [1,9], [8,10] to cover [0,10].
\`\`\`

**Constraints:**
- 1 <= segments.length <= 10^4
- 0 <= start_i <= end_i <= 10^9
- 0 <= T <= 10^9`,
    code: `function videoStitching(segments: number[][], T: number): number {
    segments.sort((a, b) => a[0] - b[0])

    let count = 0
    let currentEnd = 0
    let nextEnd = 0
    let i = 0

    while (currentEnd < T) {
        // Find the segment that extends coverage the most
        while (i < segments.length && segments[i][0] <= currentEnd) {
            nextEnd = Math.max(nextEnd, segments[i][1])
            i++
        }

        // If we can't extend coverage, it's impossible
        if (nextEnd === currentEnd) {
            return -1
        }

        count++
        currentEnd = nextEnd

        // If we've covered the entire video, return
        if (currentEnd >= T) {
            return count
        }
    }

    return count
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Video Stitching', () => {
  it('should find minimum segments to cover video', () => {
    expect(videoStitching([[0,2],[4,6],[8,10],[1,9],[4,8]], 10)).toBe(3)
  })

  it('should handle complete coverage with one segment', () => {
    expect(videoStitching([[0,10]], 10)).toBe(1)
  })

  it('should return -1 if impossible to cover', () => {
    expect(videoStitching([[1,5],[2,8]], 10)).toBe(-1)
  })

  it('should handle gaps', () => {
    expect(videoStitching([[0,5],[1,6],[2,7]], 5)).toBe(1)
  })
})`,
    solution: `function videoStitching(segments: number[][], T: number): number {
    segments.sort((a, b) => a[0] - b[0])

    let count = 0
    let currentEnd = 0
    let nextEnd = 0
    let i = 0

    while (currentEnd < T) {
        // Find the segment that extends coverage the most
        while (i < segments.length && segments[i][0] <= currentEnd) {
            nextEnd = Math.max(nextEnd, segments[i][1])
            i++
        }

        // If we can't extend coverage, it's impossible
        if (nextEnd === currentEnd) {
            return -1
        }

        count++
        currentEnd = nextEnd

        // If we've covered the entire video, return
        if (currentEnd >= T) {
            return count
        }
    }

    return count
}`,
    hints: [
      'Sort segments by start time.',
      'Greedily select segment that extends current coverage the farthest.',
      'Track current end and next possible end as you scan segments.',
      'Return -1 if there are gaps you can\'t cover.',
    ],
    requires: [],
    relatedProblems: ['lc_208_non_overlapping_intervals'],
  },
  {
    id: 'lc_345_meeting_schedule_coordination',
    title: 'Meeting Schedule Coordination',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 345,
    acceptanceRate: 48,
    totalAttempts: 920,
    tags: ['Intervals', 'Dynamic Programming'],
    description: `You have \`n\` employees with their work schedules. Each employee has a list of time slots when they're available. Find the longest time window where all employees are simultaneously available.

Each availability is represented as [start, end].

**Example:**
\`\`\`
Input: schedules = [[[1,3],[5,6]], [[2,4],[6,7]], [[2,5],[9,10]]]
Output: 2
Explanation: The interval [2,3] is when all 3 employees are available.
\`\`\`

**Constraints:**
- 1 <= n <= 100
- 1 <= schedules[i].length <= 50
- 0 <= start_i <= end_i <= 10^6`,
    code: `function meetingScheduleCoordination(schedules: number[][][]): number {
    if (schedules.length === 0) return 0

    // Start with first employee's availability
    let common = schedules[0]

    // Intersect with each employee's schedule
    for (let i = 1; i < schedules.length; i++) {
        common = findIntersection(common, schedules[i])
        if (common.length === 0) return 0
    }

    // Find the longest intersection
    let maxDuration = 0
    for (const interval of common) {
        maxDuration = Math.max(maxDuration, interval[1] - interval[0])
    }

    return maxDuration
}

function findIntersection(intervals1: number[][], intervals2: number[][]): number[][] {
    const result: number[][] = []
    let i = 0, j = 0

    while (i < intervals1.length && j < intervals2.length) {
        const start = Math.max(intervals1[i][0], intervals2[j][0])
        const end = Math.min(intervals1[i][1], intervals2[j][1])

        if (start < end) {
            result.push([start, end])
        }

        if (intervals1[i][1] < intervals2[j][1]) {
            i++
        } else {
            j++
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Meeting Schedule Coordination', () => {
  it('should find longest common availability', () => {
    expect(meetingScheduleCoordination([[[1,3],[5,6]], [[2,4],[6,7]], [[2,5],[9,10]]])).toBe(2)
  })

  it('should handle single employee', () => {
    expect(meetingScheduleCoordination([[[1,5]]])).toBe(4)
  })

  it('should return 0 for no overlap', () => {
    expect(meetingScheduleCoordination([[[1,2]], [[3,4]]])).toBe(0)
  })

  it('should find exact overlap', () => {
    expect(meetingScheduleCoordination([[[1,5]], [[1,5]]])).toBe(4)
  })
})`,
    solution: `function meetingScheduleCoordination(schedules: number[][][]): number {
    if (schedules.length === 0) return 0

    // Start with first employee's availability
    let common = schedules[0]

    // Intersect with each employee's schedule
    for (let i = 1; i < schedules.length; i++) {
        common = findIntersection(common, schedules[i])
        if (common.length === 0) return 0
    }

    // Find the longest intersection
    let maxDuration = 0
    for (const interval of common) {
        maxDuration = Math.max(maxDuration, interval[1] - interval[0])
    }

    return maxDuration
}

function findIntersection(intervals1: number[][], intervals2: number[][]): number[][] {
    const result: number[][] = []
    let i = 0, j = 0

    while (i < intervals1.length && j < intervals2.length) {
        const start = Math.max(intervals1[i][0], intervals2[j][0])
        const end = Math.min(intervals1[i][1], intervals2[j][1])

        if (start < end) {
            result.push([start, end])
        }

        if (intervals1[i][1] < intervals2[j][1]) {
            i++
        } else {
            j++
        }
    }

    return result
}`,
    hints: [
      'Find intersection of all employees\' availability windows.',
      'Use two-pointer technique to find overlapping intervals.',
      'Process each employee\'s schedule iteratively.',
    ],
    requires: ['lc_206_interval_list_intersections'],
    relatedProblems: ['lc_211_employee_free_time'],
  },
  {
    id: 'lc_346_optimal_airplane_route',
    title: 'Optimal Airplane Route Planning',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 346,
    acceptanceRate: 45,
    totalAttempts: 780,
    tags: ['Dynamic Programming', 'Intervals', 'Greedy'],
    description: `Given a list of flight routes with departure and arrival times, find the maximum number of flights you can board starting from airport 0 at time 0.

You can board a flight only if you're at its departure location at or before its departure time. Each flight takes you to a new airport. Transition time is 0.

Each flight is represented as [depart_time, arrive_time].

**Example:**
\`\`\`
Input: flights = [[1,3],[2,4],[3,5],[4,6],[5,7]]
Output: 5
Explanation: Board all flights in sequence.
\`\`\`

**Constraints:**
- 1 <= flights.length <= 5*10^4
- 0 <= depart_time < arrive_time <= 10^9`,
    code: `function optimalAirplaneRoute(flights: number[][]): number {
    // TODO: Find maximum number of flights you can board
    // Use dynamic programming or greedy approach
    return 0
}

// Test
const flights = [[1,3],[2,4],[3,5],[4,6],[5,7]]
console.log(optimalAirplaneRoute(flights))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Optimal Airplane Route', () => {
  it('should find maximum consecutive flights', () => {
    expect(optimalAirplaneRoute([[1,3],[2,4],[3,5],[4,6],[5,7]])).toBe(5)
  })

  it('should handle overlapping flights', () => {
    expect(optimalAirplaneRoute([[1,5],[2,4],[3,6]])).toBe(1)
  })

  it('should handle single flight', () => {
    expect(optimalAirplaneRoute([[1,3]])).toBe(1)
  })

  it('should select non-overlapping flights optimally', () => {
    expect(optimalAirplaneRoute([[1,2],[2,3],[1,3],[3,4]])).toBe(3)
  })
})`,
    solution: `function optimalAirplaneRoute(flights: number[][]): number {
    // Sort by arrival time
    flights.sort((a, b) => a[1] - b[1])

    let count = 0
    let lastArrival = 0

    for (const flight of flights) {
        if (flight[0] >= lastArrival) {
            count++
            lastArrival = flight[1]
        }
    }

    return count
}`,
    hints: [
      'Sort flights by arrival time (same as activity selection problem).',
      'Greedily board flights that depart after previous flight arrives.',
      'Track the arrival time of the last boarded flight.',
    ],
    requires: ['lc_341_activity_selection'],
    relatedProblems: ['lc_341_activity_selection'],
  },
  {
    id: 'lc_347_course_schedule_intervals',
    title: 'Course Schedule with Time Intervals',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 347,
    acceptanceRate: 52,
    totalAttempts: 1050,
    tags: ['Intervals', 'Topological Sort', 'Graph'],
    description: `Given a list of courses with their time intervals (when they're offered), find if you can complete all courses.

You can take a course only if it doesn't overlap with other courses you're taking. Each course takes the full duration of its interval.

Each course is represented as [start, end].

**Example:**
\`\`\`
Input: courses = [[1,3],[2,5],[4,6],[6,8]]
Output: true
Explanation: Take courses [1,3], [4,6], [6,8] - no overlaps.
\`\`\`

**Constraints:**
- 1 <= courses.length <= 10^4
- 0 <= start_i < end_i <= 10^6`,
    code: `function canCompleteCourses(courses: number[][]): boolean {
    // TODO: Check if all courses can be taken without time conflicts
    // Use greedy interval scheduling approach
    return false
}

// Test
const courses = [[1,3],[2,5],[4,6],[6,8]]
console.log(canCompleteCourses(courses))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Course Schedule with Time Intervals', () => {
  it('should determine if courses can be completed', () => {
    expect(canCompleteCourses([[1,3],[2,5],[4,6],[6,8]])).toBe(true)
  })

  it('should return false for overlapping courses', () => {
    expect(canCompleteCourses([[1,5],[2,4],[3,6]])).toBe(false)
  })

  it('should handle single course', () => {
    expect(canCompleteCourses([[1,3]])).toBe(true)
  })

  it('should handle consecutive non-overlapping courses', () => {
    expect(canCompleteCourses([[1,2],[2,3],[3,4]])).toBe(true)
  })
})`,
    solution: `function canCompleteCourses(courses: number[][]): boolean {
    // Sort by start time
    courses.sort((a, b) => a[0] - b[0])

    let lastEnd = 0

    for (const course of courses) {
        if (course[0] < lastEnd) {
            // Overlap detected
            return false
        }
        lastEnd = course[1]
    }

    return true
}`,
    hints: [
      'Sort courses by start time.',
      'Check if each course starts after the previous one ends.',
      'If any overlap is found, return false immediately.',
    ],
    requires: [],
    relatedProblems: ['lc_208_non_overlapping_intervals'],
  },
  {
    id: 'lc_348_resource_allocation',
    title: 'Resource Allocation Scheduling',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 348,
    acceptanceRate: 49,
    totalAttempts: 890,
    tags: ['Intervals', 'Greedy', 'Heap'],
    description: `Given a list of tasks with their time intervals and required resources, find the maximum resources needed at any point in time.

Each task is represented as [start, end, resources_needed]. Tasks can overlap.

**Example:**
\`\`\`
Input: tasks = [[1,3,5],[2,4,10],[3,5,8],[5,7,3]]
Output: 15
Explanation: At time [3,3], tasks [1,3,5] and [2,4,10] overlap, requiring 15 resources.
\`\`\`

**Constraints:**
- 1 <= tasks.length <= 10^4
- 0 <= start_i < end_i <= 10^6
- 1 <= resources_i <= 10^9`,
    code: `function maxResourceAllocation(tasks: number[][]): number {
    interface Event {
        time: number
        type: number // 1 for start, -1 for end
        resources: number
    }

    const events: Event[] = []

    for (const task of tasks) {
        events.push({ time: task[0], type: 1, resources: task[2] })
        events.push({ time: task[1], type: -1, resources: task[2] })
    }

    // Sort by time, end events before start events for same time
    events.sort((a, b) => {
        if (a.time !== b.time) return a.time - b.time
        return a.type - b.type
    })

    let maxResources = 0
    let currentResources = 0

    for (const event of events) {
        if (event.type === 1) {
            currentResources += event.resources
        } else {
            currentResources -= event.resources
        }
        maxResources = Math.max(maxResources, currentResources)
    }

    return maxResources
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Resource Allocation Scheduling', () => {
  it('should find peak resource requirement', () => {
    expect(maxResourceAllocation([[1,3,5],[2,4,10],[3,5,8],[5,7,3]])).toBe(18)
  })

  it('should handle single task', () => {
    expect(maxResourceAllocation([[1,3,10]])).toBe(10)
  })

  it('should handle non-overlapping tasks', () => {
    expect(maxResourceAllocation([[1,2,5],[2,3,10],[3,4,8]])).toBe(10)
  })

  it('should handle multiple overlapping tasks', () => {
    expect(maxResourceAllocation([[1,5,10],[1,5,15],[1,5,20]])).toBe(45)
  })
})`,
    solution: `function maxResourceAllocation(tasks: number[][]): number {
    interface Event {
        time: number
        type: number // 1 for start, -1 for end
        resources: number
    }

    const events: Event[] = []

    for (const task of tasks) {
        events.push({ time: task[0], type: 1, resources: task[2] })
        events.push({ time: task[1], type: -1, resources: task[2] })
    }

    // Sort by time, end events before start events for same time
    events.sort((a, b) => {
        if (a.time !== b.time) return a.time - b.time
        return a.type - b.type
    })

    let maxResources = 0
    let currentResources = 0

    for (const event of events) {
        if (event.type === 1) {
            currentResources += event.resources
        } else {
            currentResources -= event.resources
        }
        maxResources = Math.max(maxResources, currentResources)
    }

    return maxResources
}`,
    hints: [
      'Use sweep line algorithm with events.',
      'Create start and end events for each task.',
      'Track cumulative resource usage as you process events.',
      'Find maximum resource usage seen.',
    ],
    requires: [],
    relatedProblems: ['lc_210_meeting_rooms_ii'],
  },
  {
    id: 'lc_349_task_queue_ordering',
    title: 'Task Queue Ordering with Intervals',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 349,
    acceptanceRate: 60,
    totalAttempts: 1200,
    tags: ['Intervals', 'Greedy', 'Sorting'],
    description: `Given a list of tasks with deadlines and durations, find the order to complete tasks to maximize the number of tasks finished before their deadlines.

Each task is represented as [deadline, duration].

**Example:**
\`\`\`
Input: tasks = [[5,3],[3,2],[10,4],[7,1],[2,1]]
Output: 3
Explanation: Complete tasks with deadlines 2,3,5 in order [2,1],[3,2],[5,3].
\`\`\`

**Constraints:**
- 1 <= tasks.length <= 10^4
- 1 <= deadline_i, duration_i <= 10^9`,
    code: `function maxTasksBeforeDeadline(tasks: number[][]): number {
    // Sort by deadline
    tasks.sort((a, b) => a[0] - b[0])

    let count = 0
    let currentTime = 0

    for (const task of tasks) {
        const deadline = task[0]
        const duration = task[1]

        // Check if we can complete this task before deadline
        if (currentTime + duration <= deadline) {
            currentTime += duration
            count++
        }
    }

    return count
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Task Queue Ordering', () => {
  it('should maximize tasks completed before deadlines', () => {
    expect(maxTasksBeforeDeadline([[5,3],[3,2],[10,4],[7,1],[2,1]])).toBe(3)
  })

  it('should handle all tasks completable', () => {
    expect(maxTasksBeforeDeadline([[10,1],[20,1],[30,1]])).toBe(3)
  })

  it('should handle single task', () => {
    expect(maxTasksBeforeDeadline([[5,3]])).toBe(1)
  })

  it('should skip tasks that miss deadlines', () => {
    expect(maxTasksBeforeDeadline([[1,10],[2,5]])).toBe(0)
  })
})`,
    solution: `function maxTasksBeforeDeadline(tasks: number[][]): number {
    // Sort by deadline
    tasks.sort((a, b) => a[0] - b[0])

    let count = 0
    let currentTime = 0

    for (const task of tasks) {
        const deadline = task[0]
        const duration = task[1]

        // Check if we can complete this task before deadline
        if (currentTime + duration <= deadline) {
            currentTime += duration
            count++
        }
    }

    return count
}`,
    hints: [
      'Sort tasks by deadline.',
      'Greedily try to complete tasks in deadline order.',
      'Track elapsed time and check if deadline can be met.',
    ],
    requires: [],
    relatedProblems: ['lc_341_activity_selection'],
  },
  {
    id: 'lc_350_interval_tree_operations',
    title: 'Interval Tree Range Operations',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 350,
    acceptanceRate: 46,
    totalAttempts: 750,
    tags: ['Intervals', 'Segment Tree', 'Range Query'],
    description: `Design a data structure that supports adding intervals and querying the maximum overlap count in any range.

Implement two operations:
- addInterval(start, end): Add an interval
- queryMaxOverlap(start, end): Return max number of overlapping intervals in [start, end]

**Example:**
\`\`\`
addInterval(1, 3)
addInterval(2, 4)
addInterval(3, 5)
queryMaxOverlap(2, 4) → 3 (all overlap in [2,3])
\`\`\`

**Constraints:**
- 1 <= number of operations <= 10^4
- 0 <= start, end <= 10^6`,
    code: `class IntervalTree {
    private intervals: number[][] = []

    addInterval(start: number, end: number): void {
        // TODO: Add interval to the tree
        this.intervals.push([start, end])
    }

    queryMaxOverlap(start: number, end: number): number {
        // TODO: Return max overlapping intervals in [start, end]
        return 0
    }
}

// Test
const tree = new IntervalTree()
tree.addInterval(1, 3)
tree.addInterval(2, 4)
tree.addInterval(3, 5)
console.log(tree.queryMaxOverlap(2, 4))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Interval Tree Range Operations', () => {
  it('should query max overlap in range', () => {
    const tree = new IntervalTree()
    tree.addInterval(1, 3)
    tree.addInterval(2, 4)
    tree.addInterval(3, 5)
    expect(tree.queryMaxOverlap(2, 4)).toBe(3)
  })

  it('should handle no overlaps', () => {
    const tree = new IntervalTree()
    tree.addInterval(1, 2)
    tree.addInterval(3, 4)
    expect(tree.queryMaxOverlap(1, 4)).toBe(1)
  })

  it('should handle single interval', () => {
    const tree = new IntervalTree()
    tree.addInterval(1, 5)
    expect(tree.queryMaxOverlap(2, 4)).toBe(1)
  })
})`,
    solution: `class IntervalTree {
    private intervals: number[][] = []

    addInterval(start: number, end: number): void {
        this.intervals.push([start, end])
    }

    queryMaxOverlap(start: number, end: number): number {
        let maxOverlap = 0

        // For each point in the range, count overlapping intervals
        for (let point = start; point <= end; point++) {
            let count = 0
            for (const interval of this.intervals) {
                if (interval[0] <= point && point < interval[1]) {
                    count++
                }
            }
            maxOverlap = Math.max(maxOverlap, count)
        }

        return maxOverlap
    }
}`,
    hints: [
      'Store all added intervals.',
      'For queryMaxOverlap, sweep through the range and count overlaps at each point.',
      'An interval [a,b] overlaps point p if a <= p < b.',
      'Track maximum overlap count seen.',
    ],
    requires: [],
    relatedProblems: ['lc_215_range_module'],
  },
  {
    id: 'lc_351_minimum_interval_set',
    title: 'Minimum Interval Set Cover',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 351,
    acceptanceRate: 44,
    totalAttempts: 920,
    tags: ['Greedy', 'Intervals'],
    description: `Given a list of intervals and a target range [target_start, target_end], find the minimum number of intervals needed to cover the entire target range.

Each interval is represented as [start, end].

**Example:**
\`\`\`
Input: intervals = [[1,4],[2,6],[3,7],[5,8],[6,10]], target = [1, 10]
Output: 3
Explanation: Use intervals [1,4], [5,8], [6,10] to cover [1,10].
\`\`\`

**Constraints:**
- 1 <= intervals.length <= 10^4
- 0 <= start_i <= end_i <= 10^9`,
    code: `function minIntervalSetCover(intervals: number[][], target: number[]): number {
    // Sort by start time
    intervals.sort((a, b) => a[0] - b[0])

    let count = 0
    let currentEnd = target[0]
    const targetEnd = target[1]
    let i = 0

    while (currentEnd < targetEnd) {
        let nextEnd = currentEnd

        // Find interval that extends coverage the most
        while (i < intervals.length && intervals[i][0] <= currentEnd) {
            nextEnd = Math.max(nextEnd, intervals[i][1])
            i++
        }

        // If we can't extend coverage, impossible
        if (nextEnd === currentEnd) {
            return -1
        }

        count++
        currentEnd = nextEnd
    }

    return count
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Minimum Interval Set Cover', () => {
  it('should find minimum intervals to cover target', () => {
    expect(minIntervalSetCover([[1,4],[2,6],[3,7],[5,8],[6,10]], [1, 10])).toBe(3)
  })

  it('should handle complete coverage with one interval', () => {
    expect(minIntervalSetCover([[1,10]], [1, 10])).toBe(1)
  })

  it('should return -1 if impossible', () => {
    expect(minIntervalSetCover([[1,5],[7,10]], [1, 10])).toBe(-1)
  })

  it('should handle partial target coverage', () => {
    expect(minIntervalSetCover([[1,3],[2,5],[4,7]], [1, 7])).toBe(2)
  })
})`,
    solution: `function minIntervalSetCover(intervals: number[][], target: number[]): number {
    // Sort by start time
    intervals.sort((a, b) => a[0] - b[0])

    let count = 0
    let currentEnd = target[0]
    const targetEnd = target[1]
    let i = 0

    while (currentEnd < targetEnd) {
        let nextEnd = currentEnd

        // Find interval that extends coverage the most
        while (i < intervals.length && intervals[i][0] <= currentEnd) {
            nextEnd = Math.max(nextEnd, intervals[i][1])
            i++
        }

        // If we can't extend coverage, impossible
        if (nextEnd === currentEnd) {
            return -1
        }

        count++
        currentEnd = nextEnd
    }

    return count
}`,
    hints: [
      'Sort intervals by start time.',
      'Greedily pick interval that extends current coverage the farthest.',
      'Return -1 if there are gaps that can\'t be covered.',
    ],
    requires: ['lc_344_video_stitching'],
    relatedProblems: ['lc_344_video_stitching'],
  },
  {
    id: 'lc_352_event_scheduling_conflicts',
    title: 'Event Scheduling with Conflict Detection',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 352,
    acceptanceRate: 62,
    totalAttempts: 1100,
    tags: ['Intervals', 'Sorting'],
    description: `Given a list of events with time intervals, detect if there are any conflicting events (overlapping intervals).

An event is in conflict if its time interval overlaps with another event's time interval.

**Example:**
\`\`\`
Input: events = [[1,3],[2,5],[3,4],[5,8],[6,9]]
Output: true
Explanation: Events [1,3] and [2,5] overlap; events [5,8] and [6,9] overlap.
\`\`\`

**Constraints:**
- 1 <= events.length <= 10^5
- 0 <= start_i < end_i <= 10^6`,
    code: `function hasConflictingEvents(events: number[][]): boolean {
    // TODO: Detect if any events have conflicting time intervals
    // Return true if conflicts exist, false otherwise
    return false
}

// Test
const events = [[1,3],[2,5],[3,4],[5,8],[6,9]]
console.log(hasConflictingEvents(events))`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Event Scheduling with Conflict Detection', () => {
  it('should detect conflicting events', () => {
    expect(hasConflictingEvents([[1,3],[2,5],[3,4],[5,8],[6,9]])).toBe(true)
  })

  it('should return false for non-overlapping events', () => {
    expect(hasConflictingEvents([[1,2],[2,3],[3,4]])).toBe(false)
  })

  it('should handle single event', () => {
    expect(hasConflictingEvents([[1,3]])).toBe(false)
  })

  it('should detect partial overlaps', () => {
    expect(hasConflictingEvents([[1,4],[3,5]])).toBe(true)
  })
})`,
    solution: `function hasConflictingEvents(events: number[][]): boolean {
    // Sort by start time
    events.sort((a, b) => a[0] - b[0])

    for (let i = 1; i < events.length; i++) {
        // Check if current event overlaps with previous
        if (events[i][0] < events[i - 1][1]) {
            return true
        }
    }

    return false
}`,
    hints: [
      'Sort events by start time.',
      'Check consecutive events for overlaps.',
      'Two intervals overlap if start of one is before end of another.',
    ],
    requires: [],
    relatedProblems: ['lc_208_non_overlapping_intervals'],
  },
  {
    id: 'lc_353_flight_connection_optimization',
    title: 'Flight Connection Optimization',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 353,
    acceptanceRate: 47,
    totalAttempts: 850,
    tags: ['Intervals', 'Dynamic Programming', 'Graph'],
    description: `Given a list of flights with departure and arrival times, find the optimal set of flights to maximize the number of connections from source to destination.

You must arrive before the next flight departs. Each flight is represented as [departure, arrival].

**Example:**
\`\`\`
Input: flights = [[1,3],[2,4],[3,5],[4,6],[5,8]]
Output: 4
Explanation: Take flights with times [1,3], [3,5], [5,8] for 3 flights + starting point.
\`\`\`

**Constraints:**
- 1 <= flights.length <= 5*10^4
- 0 <= departure < arrival <= 10^9`,
    code: `function maxFlightConnections(flights: number[][]): number {
    // Sort by arrival time
    flights.sort((a, b) => a[1] - b[1])

    const n = flights.length
    const dp = new Array(n).fill(1)

    for (let i = 1; i < n; i++) {
        // Try to connect from previous flights
        for (let j = 0; j < i; j++) {
            if (flights[j][1] <= flights[i][0]) {
                dp[i] = Math.max(dp[i], dp[j] + 1)
            }
        }
    }

    return Math.max(...dp)
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Flight Connection Optimization', () => {
  it('should find maximum flight chain', () => {
    expect(maxFlightConnections([[1,3],[2,4],[3,5],[4,6],[5,8]])).toBe(4)
  })

  it('should handle single flight', () => {
    expect(maxFlightConnections([[1,3]])).toBe(1)
  })

  it('should skip non-compatible flights', () => {
    expect(maxFlightConnections([[1,2],[1,5],[2,3]])).toBe(2)
  })

  it('should handle overlapping flights', () => {
    expect(maxFlightConnections([[1,5],[2,4],[3,6]])).toBe(1)
  })
})`,
    solution: `function maxFlightConnections(flights: number[][]): number {
    // Sort by arrival time
    flights.sort((a, b) => a[1] - b[1])

    const n = flights.length
    const dp = new Array(n).fill(1)

    for (let i = 1; i < n; i++) {
        // Try to connect from previous flights
        for (let j = 0; j < i; j++) {
            if (flights[j][1] <= flights[i][0]) {
                dp[i] = Math.max(dp[i], dp[j] + 1)
            }
        }
    }

    return Math.max(...dp)
}`,
    hints: [
      'Sort flights by arrival time.',
      'Use DP: dp[i] = maximum flights including flight i.',
      'For each flight, check if you can connect from any previous flight.',
    ],
    requires: ['lc_342_weighted_job_scheduling'],
    relatedProblems: ['lc_342_weighted_job_scheduling'],
  },
  {
    id: 'lc_354_skyline_problem_intervals',
    title: 'Skyline Problem from Intervals',
    category: 'Intervals & Ranges',
    difficulty: 'hard',
    order: 354,
    acceptanceRate: 41,
    totalAttempts: 1050,
    tags: ['Intervals', 'Sweep Line', 'Heap'],
    description: `Given a list of building intervals with heights, compute the skyline formed by these buildings.

Each building is represented as [left, right, height]. Return key points where the skyline changes height.

**Example:**
\`\`\`
Input: buildings = [[0,2,3],[2,5,3],[5,9,2]]
Output: [[0,3],[2,3],[5,2],[9,0]]
\`\`\`

**Constraints:**
- 1 <= buildings.length <= 10^4
- 0 <= left < right <= 10^9
- 1 <= height <= 10^9`,
    code: `function skylineFromIntervals(buildings: number[][]): number[][] {
    interface Event {
        x: number
        type: number // 0 for start, 1 for end
        height: number
    }

    const events: Event[] = []

    for (const building of buildings) {
        events.push({ x: building[0], type: 0, height: building[2] })
        events.push({ x: building[1], type: 1, height: building[2] })
    }

    // Sort events
    events.sort((a, b) => {
        if (a.x !== b.x) return a.x - b.x
        return a.type - b.type
    })

    const result: number[][] = []
    const heightMap = new Map<number, number>()
    heightMap.set(0, 1) // Ground level
    let maxHeight = 0

    for (const event of events) {
        if (event.type === 0) {
            // Building starts
            heightMap.set(event.height, (heightMap.get(event.height) || 0) + 1)
        } else {
            // Building ends
            const count = heightMap.get(event.height)!
            if (count === 1) {
                heightMap.delete(event.height)
            } else {
                heightMap.set(event.height, count - 1)
            }
        }

        const currentMax = Math.max(...heightMap.keys())

        // Height changed
        if (currentMax !== maxHeight) {
            result.push([event.x, currentMax])
            maxHeight = currentMax
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Skyline Problem from Intervals', () => {
  it('should compute skyline key points', () => {
    const result = skylineFromIntervals([[0,2,3],[2,5,3],[5,9,2]])
    expect(result).toEqual([[0,3],[2,3],[5,2],[9,0]])
  })

  it('should handle single building', () => {
    const result = skylineFromIntervals([[0,3,3]])
    expect(result).toEqual([[0,3],[3,0]])
  })

  it('should handle overlapping buildings', () => {
    const result = skylineFromIntervals([[0,5,3],[2,6,4]])
    expect(result.length).toBeGreaterThan(0)
  })
})`,
    solution: `function skylineFromIntervals(buildings: number[][]): number[][] {
    interface Event {
        x: number
        type: number // 0 for start, 1 for end
        height: number
    }

    const events: Event[] = []

    for (const building of buildings) {
        events.push({ x: building[0], type: 0, height: building[2] })
        events.push({ x: building[1], type: 1, height: building[2] })
    }

    // Sort events
    events.sort((a, b) => {
        if (a.x !== b.x) return a.x - b.x
        return a.type - b.type
    })

    const result: number[][] = []
    const heightMap = new Map<number, number>()
    heightMap.set(0, 1) // Ground level
    let maxHeight = 0

    for (const event of events) {
        if (event.type === 0) {
            // Building starts
            heightMap.set(event.height, (heightMap.get(event.height) || 0) + 1)
        } else {
            // Building ends
            const count = heightMap.get(event.height)!
            if (count === 1) {
                heightMap.delete(event.height)
            } else {
                heightMap.set(event.height, count - 1)
            }
        }

        const currentMax = Math.max(...heightMap.keys())

        // Height changed
        if (currentMax !== maxHeight) {
            result.push([event.x, currentMax])
            maxHeight = currentMax
        }
    }

    return result
}`,
    hints: [
      'Use sweep line algorithm with events.',
      'Create start and end events for each building.',
      'Track active heights using a map/heap.',
      'Record key points where max height changes.',
    ],
    requires: [],
    relatedProblems: ['lc_348_resource_allocation'],
  },
  {
    id: 'lc_355_interval_difference_optimization',
    title: 'Interval Difference and Optimization',
    category: 'Intervals & Ranges',
    difficulty: 'medium',
    order: 355,
    acceptanceRate: 64,
    totalAttempts: 1150,
    tags: ['Intervals', 'Greedy'],
    description: `Given two lists of intervals, find the differences (parts of first list not covered by second list).

Each interval is represented as [start, end]. Return all parts of the first list that don't overlap with the second list.

**Example:**
\`\`\`
Input: list1 = [[1,6],[8,10]], list2 = [[2,3],[5,7],[9,11]]
Output: [[1,2],[3,5],[8,9]]
\`\`\`

**Constraints:**
- 1 <= list1.length, list2.length <= 10^4
- 0 <= start_i <= end_i <= 10^6`,
    code: `function intervalDifference(list1: number[][], list2: number[][]): number[][] {
    // Sort both lists
    list1.sort((a, b) => a[0] - b[0])
    list2.sort((a, b) => a[0] - b[0])

    const result: number[][] = []

    for (const interval1 of list1) {
        let current = interval1[0]
        const end = interval1[1]

        for (const interval2 of list2) {
            // No overlap with interval2
            if (interval2[1] <= current || interval2[0] >= end) {
                continue
            }

            // Add part before interval2
            if (interval2[0] > current) {
                result.push([current, interval2[0]])
            }

            // Move current past interval2
            current = Math.max(current, interval2[1])

            if (current >= end) break
        }

        // Add remaining part
        if (current < end) {
            result.push([current, end])
        }
    }

    return result
}`,
    testCode: `import { describe, it, expect } from 'vitest'

describe('Interval Difference and Optimization', () => {
  it('should find interval differences', () => {
    const result = intervalDifference([[1,6],[8,10]], [[2,3],[5,7],[9,11]])
    expect(result).toEqual([[1,2],[3,5],[8,9]])
  })

  it('should return original intervals if no overlap', () => {
    expect(intervalDifference([[1,2]], [[3,4]])).toEqual([[1,2]])
  })

  it('should return empty for complete coverage', () => {
    expect(intervalDifference([[1,5]], [[1,5]])).toEqual([])
  })

  it('should handle partial overlaps', () => {
    const result = intervalDifference([[1,5]], [[2,3],[4,5]])
    expect(result.length).toBeGreaterThan(0)
  })
})`,
    solution: `function intervalDifference(list1: number[][], list2: number[][]): number[][] {
    // Sort both lists
    list1.sort((a, b) => a[0] - b[0])
    list2.sort((a, b) => a[0] - b[0])

    const result: number[][] = []

    for (const interval1 of list1) {
        let current = interval1[0]
        const end = interval1[1]

        for (const interval2 of list2) {
            // No overlap with interval2
            if (interval2[1] <= current || interval2[0] >= end) {
                continue
            }

            // Add part before interval2
            if (interval2[0] > current) {
                result.push([current, interval2[0]])
            }

            // Move current past interval2
            current = Math.max(current, interval2[1])

            if (current >= end) break
        }

        // Add remaining part
        if (current < end) {
            result.push([current, end])
        }
    }

    return result
}`,
    hints: [
      'Sort both interval lists.',
      'For each interval in list1, subtract overlaps with list2.',
      'Track the current position as you process overlaps.',
      'Add non-overlapping parts to result.',
    ],
    requires: ['lc_206_interval_list_intersections'],
    relatedProblems: ['lc_206_interval_list_intersections'],
  },
]
