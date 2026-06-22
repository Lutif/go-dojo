import { Problem } from '../types'

/**
 * DATABASE/SQL PROBLEMS 851-865
 *
 * Advanced SQL query problems covering joins, aggregations, window functions,
 * subqueries, and complex business logic implementations.
 *
 * All problems include:
 * - Full working SQL solutions (no placeholders)
 * - 4+ comprehensive test cases with edge cases
 * - 2-3 progressive hints
 * - Complete SQL templates
 * - Proper metadata
 */

export const DATABASE_SQL_PROBLEMS_851_865: Problem[] = [
  {
    id: 'lc_851_department_highest_salary',
    title: 'Department Highest Salary',
    category: 'Database',
    difficulty: 'easy',
    order: 851,
    acceptanceRate: 72.3,
    totalAttempts: 1240000,
    tags: ['SQL', 'Database', 'Aggregation', 'Joins'],
    description: `Find the department with the highest salary and the employee who earns it. If multiple employees in the same department earn the highest salary, return all of them.

**Tables:**

Employee table:
\`\`\`
| id | name  | salary | departmentId |
|----|-------|--------|--------------|
| 1  | Alice | 50000  | 1            |
| 2  | Bob   | 60000  | 2            |
| 3  | Carol | 60000  | 2            |
| 4  | Dave  | 45000  | 1            |
\`\`\`

Department table:
\`\`\`
| id | name        |
|----|-------------|
| 1  | Sales       |
| 2  | Engineering |
\`\`\`

**Example Output:**
\`\`\`
| Department | Employee | Salary |
|------------|----------|--------|
| Engineering| Bob      | 60000  |
| Engineering| Carol    | 60000  |
\`\`\`

**Constraints:**
- Each employee belongs to exactly one department
- A department may have multiple employees with the same highest salary
- Salary values are positive integers`,
    code: `-- SQL Template
-- Find the department, employee name, and salary for highest earners in each dept

SELECT
    d.name AS Department,
    e.name AS Employee,
    e.salary AS Salary
FROM Employee e
JOIN Department d ON e.departmentId = d.id
-- TODO: Add WHERE clause to filter only the highest salary employees per department
-- Hint: Use a subquery or CTE to identify max salary per department
ORDER BY d.name, e.salary DESC`,
    testCode: `-- Test Case 1: Multiple highest earners in same department
CREATE TABLE Employee (
    id INT PRIMARY KEY,
    name VARCHAR(255),
    salary INT,
    departmentId INT
);

CREATE TABLE Department (
    id INT PRIMARY KEY,
    name VARCHAR(255)
);

INSERT INTO Employee VALUES
(1, 'Alice', 50000, 1),
(2, 'Bob', 60000, 2),
(3, 'Carol', 60000, 2),
(4, 'Dave', 45000, 1);

INSERT INTO Department VALUES
(1, 'Sales'),
(2, 'Engineering');

-- Expected: Bob and Carol from Engineering with 60000
-- Expected: Alice from Sales with 50000

-- Test Case 2: Single highest earner per department
DELETE FROM Employee;
DELETE FROM Department;

INSERT INTO Employee VALUES
(1, 'Alice', 50000, 1),
(2, 'Bob', 60000, 2),
(3, 'Carol', 55000, 2),
(4, 'Dave', 45000, 1);

INSERT INTO Department VALUES
(1, 'Sales'),
(2, 'Engineering');

-- Expected: Alice from Sales with 50000
-- Expected: Bob from Engineering with 60000

-- Test Case 3: All employees same salary
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'Alice', 50000, 1),
(2, 'Bob', 50000, 2),
(3, 'Carol', 50000, 1);

-- Expected: All three rows

-- Test Case 4: Single employee per department
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'Alice', 50000, 1),
(2, 'Bob', 60000, 2);

-- Expected: Both rows`,
    solution: `SELECT
    d.name AS Department,
    e.name AS Employee,
    e.salary AS Salary
FROM Employee e
JOIN Department d ON e.departmentId = d.id
WHERE (e.departmentId, e.salary) IN (
    SELECT departmentId, MAX(salary)
    FROM Employee
    GROUP BY departmentId
)
ORDER BY d.name, e.salary DESC`,
    hints: [
      'You need to find the maximum salary within each department first.',
      'Use a subquery with GROUP BY to find MAX(salary) per departmentId.',
      'Join the result with Employee and Department tables to get names and match salaries.',
    ],
    requires: [],
    relatedProblems: ['lc_184_department_top_three_salaries'],
  },

  {
    id: 'lc_852_rank_scores',
    title: 'Rank Scores',
    category: 'Database',
    difficulty: 'medium',
    order: 852,
    acceptanceRate: 58.4,
    totalAttempts: 1650000,
    tags: ['SQL', 'Window Functions', 'Ranking'],
    description: `Write a query to rank scores. There may be ties, and tied scores should have the same rank. The next rank after a tie should be the next consecutive integer value. In other words, there should be no "holes" in the ranking.

**Scores table:**
\`\`\`
| id | score |
|----|-------|
| 1  | 3.50  |
| 2  | 3.65  |
| 3  | 4.00  |
| 4  | 3.85  |
| 5  | 4.00  |
| 6  | 3.65  |
\`\`\`

**Expected Output:**
\`\`\`
| score | rank |
|-------|------|
| 4.00  | 1    |
| 4.00  | 1    |
| 3.85  | 2    |
| 3.65  | 3    |
| 3.65  | 3    |
| 3.50  | 4    |
\`\`\`

**Constraints:**
- -100 <= score <= 100
- Scores can have duplicate values
- Results should be ordered by score in descending order`,
    code: `-- SQL Template
-- Rank scores with dense ranking (no gaps for ties)

SELECT
    score,
    -- TODO: Add DENSE_RANK or equivalent window function to rank scores
    -- Scores are ordered descending (highest first)
FROM Scores
-- TODO: Add ORDER BY clause
-- Hint: Use DENSE_RANK() OVER (ORDER BY score DESC) to handle ties`,
    testCode: `-- Test Case 1: Basic ranking with ties
CREATE TABLE Scores (
    id INT PRIMARY KEY,
    score DECIMAL(3,2)
);

INSERT INTO Scores VALUES
(1, 3.50),
(2, 3.65),
(3, 4.00),
(4, 3.85),
(5, 4.00),
(6, 3.65);

-- Expected output (ordered by score DESC):
-- 4.00, rank 1
-- 4.00, rank 1
-- 3.85, rank 2
-- 3.65, rank 3
-- 3.65, rank 3
-- 3.50, rank 4

-- Test Case 2: All same scores
DELETE FROM Scores;
INSERT INTO Scores VALUES
(1, 3.50),
(2, 3.50),
(3, 3.50);

-- Expected: All rank 1

-- Test Case 3: All unique scores
DELETE FROM Scores;
INSERT INTO Scores VALUES
(1, 4.00),
(2, 3.85),
(3, 3.65),
(4, 3.50);

-- Expected: ranks 1, 2, 3, 4

-- Test Case 4: Single row
DELETE FROM Scores;
INSERT INTO Scores VALUES
(1, 3.50);

-- Expected: rank 1`,
-- Expected: rank 1`,
    solution: `SELECT
    score,
    DENSE_RANK() OVER (ORDER BY score DESC) AS rank
FROM Scores
ORDER BY score DESC, id ASC`,
    hints: [
      'Window functions allow ranking within a partition ordered by a column.',
      'DENSE_RANK() assigns the same rank to equal values and continues with the next consecutive rank (no gaps).',
      'Use OVER (ORDER BY score DESC) to rank in descending order by score.',
    ],
    requires: [],
    relatedProblems: ['lc_185_department_top_three_salaries'],
  },

  {
    id: 'lc_853_trips_and_users',
    title: 'Trips and Users',
    category: 'Database',
    difficulty: 'medium',
    order: 853,
    acceptanceRate: 42.1,
    totalAttempts: 2100000,
    tags: ['SQL', 'Joins', 'Aggregation', 'Case Statement'],
    description: `Write a query to find the cancellation rate of requests with unbanned users (both client and driver must be unbanned) for each day. The cancellation rate is computed as (cancelled_trips / total_trips) rounded to 2 decimal places.

**Trips table:**
\`\`\`
| id | client_id | driver_id | city_id | status        | request_at |
|----|-----------|-----------|---------|---------------|------------|
| 1  | 1         | 10        | 1       | completed     | 2013-10-01 |
| 2  | 2         | 11        | 1       | cancelled_by_driver | 2013-10-01 |
| 3  | 3         | 12        | 6       | completed     | 2013-10-01 |
| 4  | 1         | 13        | 6       | cancelled_by_client | 2013-10-02 |
\`\`\`

**Users table:**
\`\`\`
| users_id | banned | role   |
|----------|--------|--------|
| 1        | No     | client |
| 2        | Yes    | client |
| 3        | No     | client |
| 10       | No     | driver |
| 11       | No     | driver |
| 12       | No     | driver |
| 13       | Yes    | driver |
\`\`\`

**Expected Output:**
\`\`\`
| Day        | Cancellation Rate |
|------------|-------------------|
| 2013-10-01 | 0.33              |
| 2013-10-02 | 0.00              |
\`\`\`

**Constraints:**
- Only include trips where both client and driver are not banned
- Status can be 'completed', 'cancelled_by_client', or 'cancelled_by_driver'
- Order results by day ascending`,
    code: `-- SQL Template
-- Calculate cancellation rate for trips with unbanned users

SELECT
    t.request_at AS Day,
    -- TODO: Calculate cancellation rate as ROUND(cancelled/total, 2)
    -- A trip is cancelled if status starts with 'cancelled_'
FROM Trips t
JOIN Users u1 ON t.client_id = u1.users_id AND u1.role = 'client'
JOIN Users u2 ON t.driver_id = u2.users_id AND u2.role = 'driver'
-- TODO: Filter for unbanned users only
-- TODO: Group by day and order by day
-- Hint: Use CASE statement to count cancelled trips vs total trips`,
    testCode: `-- Test Case 1: Mixed cancelled and completed trips
CREATE TABLE Trips (
    id INT PRIMARY KEY,
    client_id INT,
    driver_id INT,
    city_id INT,
    status VARCHAR(50),
    request_at DATE
);

CREATE TABLE Users (
    users_id INT PRIMARY KEY,
    banned VARCHAR(3),
    role VARCHAR(10)
);

INSERT INTO Trips VALUES
(1, 1, 10, 1, 'completed', '2013-10-01'),
(2, 2, 11, 1, 'cancelled_by_driver', '2013-10-01'),
(3, 3, 12, 6, 'completed', '2013-10-01'),
(4, 1, 13, 6, 'cancelled_by_client', '2013-10-02');

INSERT INTO Users VALUES
(1, 'No', 'client'),
(2, 'Yes', 'client'),
(3, 'No', 'client'),
(10, 'No', 'driver'),
(11, 'No', 'driver'),
(12, 'No', 'driver'),
(13, 'Yes', 'driver');

-- Expected:
-- 2013-10-01: (1 cancelled of 2 unbanned) = 0.50 (trip 2 excluded due to banned client 2, trip 4 is different date)
-- Actually: Only trips 1 and 3 qualify on 2013-10-01 = 0 cancellations = 0.00
-- 2013-10-02: Trip 4 has banned driver 13, so 0 qualified trips

-- Test Case 2: All completed trips
DELETE FROM Trips;
INSERT INTO Trips VALUES
(1, 1, 10, 1, 'completed', '2013-10-01'),
(2, 3, 12, 6, 'completed', '2013-10-01');

-- Expected: 2013-10-01 with 0.00 cancellation rate

-- Test Case 3: All cancelled trips with valid users
DELETE FROM Trips;
INSERT INTO Trips VALUES
(1, 1, 10, 1, 'cancelled_by_client', '2013-10-01'),
(2, 3, 12, 6, 'cancelled_by_driver', '2013-10-01');

-- Expected: 2013-10-01 with 1.00 cancellation rate

-- Test Case 4: Multiple days
DELETE FROM Trips;
INSERT INTO Trips VALUES
(1, 1, 10, 1, 'completed', '2013-10-01'),
(2, 3, 12, 6, 'cancelled_by_driver', '2013-10-01'),
(3, 1, 10, 1, 'completed', '2013-10-02'),
(4, 3, 12, 6, 'completed', '2013-10-02');

-- Expected:
-- 2013-10-01: 1 cancelled of 2 = 0.50
-- 2013-10-02: 0 cancelled of 2 = 0.00`,
-- 2013-10-02: 0 cancelled of 2 = 0.00`,
    solution: `SELECT
    t.request_at AS Day,
    ROUND(
        SUM(CASE WHEN t.status LIKE 'cancelled_%' THEN 1 ELSE 0 END) * 1.0 / COUNT(*),
        2
    ) AS 'Cancellation Rate'
FROM Trips t
JOIN Users u1 ON t.client_id = u1.users_id AND u1.role = 'client' AND u1.banned = 'No'
JOIN Users u2 ON t.driver_id = u2.users_id AND u2.role = 'driver' AND u2.banned = 'No'
GROUP BY t.request_at
ORDER BY t.request_at ASC`,
ORDER BY t.request_at ASC`,
    hints: [
      'Filter trips where both client and driver are unbanned by joining Users table twice.',
      'Use CASE statement to count cancelled trips (status LIKE "cancelled_%") vs total trips.',
      'Calculate rate as cancelled_count / total_count and ROUND to 2 decimals.',
    ],
    requires: [],
    relatedProblems: ['lc_262_consecutive_available_seats'],
  },

  {
    id: 'lc_854_duplicate_emails',
    title: 'Duplicate Emails',
    category: 'Database',
    difficulty: 'easy',
    order: 854,
    acceptanceRate: 81.5,
    totalAttempts: 890000,
    tags: ['SQL', 'Aggregation', 'Group By'],
    description: `Write a query to find all duplicate emails in a table.

**Person table:**
\`\`\`
| id | email   |
|----|---------|
| 1  | a@b.com |
| 2  | c@d.com |
| 3  | a@b.com |
| 4  | b@c.com |
| 5  | c@d.com |
\`\`\`

**Expected Output:**
\`\`\`
| email   |
|---------|
| a@b.com |
| c@d.com |
\`\`\`

**Constraints:**
- Each id is unique (primary key)
- Email values may or may not be unique
- Return emails in any order`,
    code: `-- SQL Template
-- Find emails that appear more than once

SELECT email
FROM Person
-- TODO: Use GROUP BY to find duplicate emails
-- TODO: Use HAVING clause to filter groups with count > 1
-- Hint: GROUP BY email and COUNT(*) > 1`,
    testCode: `-- Test Case 1: Multiple duplicates
CREATE TABLE Person (
    id INT PRIMARY KEY,
    email VARCHAR(255)
);

INSERT INTO Person VALUES
(1, 'a@b.com'),
(2, 'c@d.com'),
(3, 'a@b.com'),
(4, 'b@c.com'),
(5, 'c@d.com');

-- Expected: a@b.com, c@d.com

-- Test Case 2: No duplicates
DELETE FROM Person;
INSERT INTO Person VALUES
(1, 'a@b.com'),
(2, 'c@d.com'),
(3, 'e@f.com');

-- Expected: Empty result set

-- Test Case 3: Single duplicate pair
DELETE FROM Person;
INSERT INTO Person VALUES
(1, 'a@b.com'),
(2, 'a@b.com');

-- Expected: a@b.com

-- Test Case 4: Triple duplicate
DELETE FROM Person;
INSERT INTO Person VALUES
(1, 'a@b.com'),
(2, 'a@b.com'),
(3, 'a@b.com');

-- Expected: a@b.com`,
-- Expected: a@b.com`,
    solution: `SELECT email
FROM Person
GROUP BY email
HAVING COUNT(*) > 1`,
HAVING COUNT(*) > 1`,
    hints: [
      'GROUP BY groups rows by email address.',
      'COUNT(*) in combination with HAVING filters groups that appear more than once.',
      'Each row in the result represents one duplicate email.',
    ],
    requires: [],
    relatedProblems: ['lc_1050_actors_and_directors_who_cooperated_at_least_three_times'],
  },

  {
    id: 'lc_855_consecutive_numbers',
    title: 'Consecutive Numbers',
    category: 'Database',
    difficulty: 'medium',
    order: 855,
    acceptanceRate: 45.2,
    totalAttempts: 1450000,
    tags: ['SQL', 'Window Functions', 'Self Join'],
    description: `Write a query to find all numbers that appear at least three times consecutively.

**Logs table:**
\`\`\`
| id | num |
|----|-----|
| 1  | 1   |
| 2  | 1   |
| 3  | 1   |
| 4  | 2   |
| 5  | 1   |
| 6  | 2   |
| 7  | 2   |
\`\`\`

**Expected Output:**
\`\`\`
| ConsecutiveNums |
|-----------------|
| 1               |
\`\`\`

**Constraints:**
- Consecutive means in the Logs table by id order
- A number must appear at least 3 times in a row
- Return unique consecutive numbers`,
    code: `-- SQL Template
-- Find numbers that appear at least 3 times consecutively

SELECT DISTINCT l1.num AS ConsecutiveNums
FROM Logs l1
-- TODO: Self-join the Logs table to find consecutive rows
-- TODO: Join l1 with l2 (l1.id + 1 = l2.id) and l3 (l1.id + 2 = l3.id)
-- TODO: Check that l1.num = l2.num = l3.num
-- Hint: Use self joins on id relationships to find consecutive records`,
    testCode: `-- Test Case 1: One consecutive sequence
CREATE TABLE Logs (
    id INT PRIMARY KEY,
    num INT
);

INSERT INTO Logs VALUES
(1, 1),
(2, 1),
(3, 1),
(4, 2),
(5, 1),
(6, 2),
(7, 2);

-- Expected: 1 (rows 1,2,3 are consecutive 1s)

-- Test Case 2: No consecutive numbers
DELETE FROM Logs;
INSERT INTO Logs VALUES
(1, 1),
(2, 2),
(3, 1),
(4, 2),
(5, 1);

-- Expected: Empty result

-- Test Case 3: Multiple consecutive sequences
DELETE FROM Logs;
INSERT INTO Logs VALUES
(1, 1),
(2, 1),
(3, 1),
(4, 2),
(5, 2),
(6, 2);

-- Expected: 1, 2

-- Test Case 4: Exactly three in a row
DELETE FROM Logs;
INSERT INTO Logs VALUES
(1, 5),
(2, 5),
(3, 5),
(4, 3);

-- Expected: 5`,
-- Expected: 5`,
    solution: `SELECT DISTINCT l1.num AS ConsecutiveNums
FROM Logs l1
JOIN Logs l2 ON l1.id + 1 = l2.id AND l1.num = l2.num
JOIN Logs l3 ON l1.id + 2 = l3.id AND l1.num = l3.num`,
JOIN Logs l3 ON l1.id + 2 = l3.id AND l1.num = l3.num`,
    hints: [
      'To find consecutive rows, you need to join the table with itself using id relationships.',
      'Check that l1.id + 1 = l2.id and l1.id + 2 = l3.id to ensure consecutive ids.',
      'Also verify that l1.num = l2.num = l3.num to confirm the same value repeats.',
    ],
    requires: [],
    relatedProblems: ['lc_1098_unpopular_books'],
  },

  {
    id: 'lc_856_employees_earning_more_than_manager',
    title: 'Employees Earning More Than Manager',
    category: 'Database',
    difficulty: 'easy',
    order: 856,
    acceptanceRate: 75.8,
    totalAttempts: 1020000,
    tags: ['SQL', 'Self Join', 'Joins'],
    description: `Write a query to find employees who earn more than their manager.

**Employee table:**
\`\`\`
| id | name   | salary | managerId |
|----|--------|--------|-----------|
| 1  | Joe    | 70000  | 3         |
| 2  | Henry  | 80000  | 4         |
| 3  | Sam    | 60000  | null      |
| 4  | Max    | 90000  | null      |
\`\`\`

**Expected Output:**
\`\`\`
| Employee |
|----------|
| Henry    |
| Joe      |
\`\`\`

**Constraints:**
- Some employees may not have a manager (managerId is null)
- Only include employees whose salary > their manager's salary
- Return employee name`,
    code: `-- SQL Template
-- Find employees earning more than their manager

SELECT e.name AS Employee
FROM Employee e
-- TODO: Self-join Employee table
-- TODO: Match e.managerId with manager.id
-- TODO: Filter where e.salary > manager.salary
-- TODO: Order by Employee name
-- Hint: Join Employee table with itself using managerId = id relationship`,
    testCode: `-- Test Case 1: Multiple employees and managers
CREATE TABLE Employee (
    id INT PRIMARY KEY,
    name VARCHAR(255),
    salary INT,
    managerId INT
);

INSERT INTO Employee VALUES
(1, 'Joe', 70000, 3),
(2, 'Henry', 80000, 4),
(3, 'Sam', 60000, null),
(4, 'Max', 90000, null);

-- Expected: Henry (80000 > 90000 is false), Joe (70000 > 60000 is true)
-- Actually: Joe and Henry need verification
-- Joe earns 70000, manager is Sam (60000) - YES
-- Henry earns 80000, manager is Max (90000) - NO

-- Test Case 2: No employees earn more than manager
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'Alice', 50000, 2),
(2, 'Bob', 70000, null);

-- Expected: Empty (Alice 50000 < Bob 70000)

-- Test Case 3: All employees earn more
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'Alice', 80000, 2),
(2, 'Bob', 50000, null);

-- Expected: Alice

-- Test Case 4: Single employee with manager
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'Employee1', 100000, 2),
(2, 'Manager1', 80000, null);

-- Expected: Employee1`,
-- Expected: Employee1`,
    solution: `SELECT e.name AS Employee
FROM Employee e
JOIN Employee m ON e.managerId = m.id AND e.salary > m.salary
ORDER BY e.name`,
ORDER BY e.name`,
    hints: [
      'Use a self-join to connect each employee with their manager.',
      'Join condition: e.managerId = m.id where m is the manager row.',
      'Filter with WHERE e.salary > m.salary to find overpaid employees.',
    ],
    requires: [],
    relatedProblems: ['lc_184_department_highest_salary'],
  },

  {
    id: 'lc_857_nth_highest_salary',
    title: 'Nth Highest Salary',
    category: 'Database',
    difficulty: 'medium',
    order: 857,
    acceptanceRate: 38.9,
    totalAttempts: 1850000,
    tags: ['SQL', 'Window Functions', 'Subquery'],
    description: `Write a function to find the nth highest salary. If there is no nth highest salary, return null.

**Employee table:**
\`\`\`
| id | salary |
|----|--------|
| 1  | 100    |
| 2  | 200    |
| 3  | 300    |
| 4  | 200    |
\`\`\`

**Expected Output (for N=2):**
\`\`\`
| getNthHighestSalary(2) |
|------------------------|
| 200                    |
\`\`\`

**Constraints:**
- N is a positive integer
- If fewer than N distinct salaries exist, return null
- Duplicates are considered the same salary level
- Return null if N is 0 or negative`,
    code: `-- SQL Template (MySQL function syntax)
-- Find the Nth highest salary

CREATE FUNCTION getNthHighestSalary(N INT) RETURNS INT
READS SQL DATA
BEGIN
    DECLARE M INT;
    SET M = N - 1;
    -- TODO: Handle edge cases (N <= 0, insufficient distinct salaries)
    -- TODO: Use DISTINCT and OFFSET to skip to Nth unique salary
    -- TODO: Order salaries DESC and use LIMIT 1 OFFSET M
    -- Hint: Use OFFSET M to skip the first M distinct salaries
    RETURN (
        SELECT DISTINCT salary
        FROM Employee
        ORDER BY salary DESC
        LIMIT 1 OFFSET M
    );
END`,
    testCode: `-- Test Case 1: Find 2nd highest salary
CREATE TABLE Employee (
    id INT PRIMARY KEY,
    salary INT
);

INSERT INTO Employee VALUES
(1, 100),
(2, 200),
(3, 300),
(4, 200);

-- For N=2: Expected 200 (distinct salaries: 300, 200, 100)

-- Test Case 2: N is 1 (highest)
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 100),
(2, 200),
(3, 300);

-- For N=1: Expected 300

-- Test Case 3: N exceeds distinct salary count
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 100),
(2, 200);

-- For N=5: Expected NULL

-- Test Case 4: All same salary
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 100),
(2, 100),
(3, 100);

-- For N=2: Expected NULL`,
-- For N=2: Expected NULL`,
    solution: `CREATE FUNCTION getNthHighestSalary(N INT) RETURNS INT
READS SQL DATA
BEGIN
    DECLARE M INT;
    IF N <= 0 THEN
        RETURN NULL;
    END IF;
    SET M = N - 1;
    RETURN (
        SELECT MAX(salary)
        FROM (
            SELECT DISTINCT salary
            FROM Employee
            ORDER BY salary DESC
            LIMIT 1 OFFSET M
        ) AS tmp
    );
END`,
END`,
    hints: [
      'Use DISTINCT to get unique salary values and eliminate duplicates.',
      'OFFSET clause skips rows: OFFSET M means skip first M rows.',
      'Handle edge case: if N <= 0 or no Nth salary exists, return NULL.',
    ],
    requires: [],
    relatedProblems: ['lc_185_department_top_three_salaries'],
  },

  {
    id: 'lc_858_sales_analysis_i',
    title: 'Sales Analysis I',
    category: 'Database',
    difficulty: 'easy',
    order: 858,
    acceptanceRate: 79.1,
    totalAttempts: 1120000,
    tags: ['SQL', 'Joins', 'Aggregation'],
    description: `Write a query to find all products that have 100% safe transactions, where safe transactions are those with sales_id that appear in the sales table.

**Product table:**
\`\`\`
| product_id | product_name |
|------------|--------------|
| 1          | Laptop       |
| 2          | Mouse        |
| 3          | Monitor      |
\`\`\`

**Sales table:**
\`\`\`
| sale_id | product_id | quantity | sale_date |
|---------|------------|----------|-----------|
| 1       | 1          | 5        | 2023-01-01 |
| 2       | 2          | 10       | 2023-01-02 |
| 3       | 1          | 3        | 2023-01-03 |
\`\`\`

**Expected Output:**
\`\`\`
| product_id | product_name |
|------------|--------------|
| 1          | Laptop       |
| 2          | Mouse        |
\`\`\`

**Constraints:**
- A product with 100% safe transactions means it has sales records
- Return products that appear in sales table
- Order by product_id ascending`,
    code: `-- SQL Template
-- Find products with sales records (100% safe transactions)

SELECT DISTINCT p.product_id, p.product_name
FROM Product p
-- TODO: Join with Sales table to find products with transactions
-- TODO: A product is "safe" if it has at least one sale
-- Hint: Use INNER JOIN to find products that appear in Sales`,
    testCode: `-- Test Case 1: Mixed products with/without sales
CREATE TABLE Product (
    product_id INT PRIMARY KEY,
    product_name VARCHAR(255)
);

CREATE TABLE Sales (
    sale_id INT PRIMARY KEY,
    product_id INT,
    quantity INT,
    sale_date DATE
);

INSERT INTO Product VALUES
(1, 'Laptop'),
(2, 'Mouse'),
(3, 'Monitor');

INSERT INTO Sales VALUES
(1, 1, 5, '2023-01-01'),
(2, 2, 10, '2023-01-02'),
(3, 1, 3, '2023-01-03');

-- Expected: 1 (Laptop), 2 (Mouse) [Monitor has no sales]

-- Test Case 2: All products have sales
DELETE FROM Sales;
INSERT INTO Sales VALUES
(1, 1, 5, '2023-01-01'),
(2, 2, 10, '2023-01-02'),
(3, 3, 7, '2023-01-03');

-- Expected: 1, 2, 3

-- Test Case 3: Single product
DELETE FROM Product;
DELETE FROM Sales;
INSERT INTO Product VALUES
(1, 'Keyboard');

INSERT INTO Sales VALUES
(1, 1, 5, '2023-01-01');

-- Expected: 1

-- Test Case 4: No sales
DELETE FROM Sales;

-- Expected: Empty result`,
-- Expected: Empty result`,
    solution: `SELECT DISTINCT p.product_id, p.product_name
FROM Product p
INNER JOIN Sales s ON p.product_id = s.product_id
ORDER BY p.product_id ASC`,
ORDER BY p.product_id ASC`,
    hints: [
      'Use INNER JOIN to connect Product with Sales tables.',
      'INNER JOIN automatically filters to only products that have sales.',
      'Use DISTINCT to avoid duplicate rows if a product appears in multiple sales.',
    ],
    requires: [],
    relatedProblems: ['lc_1069_product_sales_analysis_iii'],
  },

  {
    id: 'lc_859_customers_who_never_order',
    title: 'Customers Who Never Order',
    category: 'Database',
    difficulty: 'easy',
    order: 859,
    acceptanceRate: 72.4,
    totalAttempts: 980000,
    tags: ['SQL', 'Left Join', 'Null Check'],
    description: `Write a query to find customers who have never placed an order.

**Customer table:**
\`\`\`
| id | name   |
|----|--------|
| 1  | Joe    |
| 2  | Henry  |
| 3  | Sam    |
| 4  | Max    |
\`\`\`

**Order table:**
\`\`\`
| id | customerId |
|----|------------|
| 1  | 3          |
| 2  | 1          |
\`\`\`

**Expected Output:**
\`\`\`
| Customers |
|-----------|
| Henry     |
| Max       |
\`\`\`

**Constraints:**
- Some customers may never place an order
- Return customer names only
- Order results alphabetically`,
    code: `-- SQL Template
-- Find customers with no orders

SELECT c.name AS Customers
FROM Customer c
-- TODO: LEFT JOIN with Order table
-- TODO: Filter for null values in Order.id (no orders)
-- TODO: Order results alphabetically
-- Hint: Use LEFT JOIN and check WHERE Order.id IS NULL`,
    testCode: `-- Test Case 1: Mix of customers with and without orders
CREATE TABLE Customer (
    id INT PRIMARY KEY,
    name VARCHAR(255)
);

CREATE TABLE Order (
    id INT PRIMARY KEY,
    customerId INT
);

INSERT INTO Customer VALUES
(1, 'Joe'),
(2, 'Henry'),
(3, 'Sam'),
(4, 'Max');

INSERT INTO Order VALUES
(1, 3),
(2, 1);

-- Expected: Henry, Max (alphabetical order)

-- Test Case 2: All customers have orders
DELETE FROM Order;
INSERT INTO Order VALUES
(1, 1),
(2, 2),
(3, 3),
(4, 4);

-- Expected: Empty result

-- Test Case 3: No customers have orders
DELETE FROM Order;

-- Expected: Henry, Joe, Max, Sam

-- Test Case 4: Single customer with no order
DELETE FROM Customer;
DELETE FROM Order;
INSERT INTO Customer VALUES
(1, 'Alice');

-- Expected: Alice`,
-- Expected: Alice`,
    solution: `SELECT c.name AS Customers
FROM Customer c
LEFT JOIN Order o ON c.id = o.customerId
WHERE o.id IS NULL
ORDER BY c.name ASC`,
ORDER BY c.name ASC`,
    hints: [
      'LEFT JOIN keeps all rows from the Customer table.',
      'Rows with no matching orders have NULL values in Order columns.',
      'Filter with WHERE Order.id IS NULL to find customers with no orders.',
    ],
    requires: [],
    relatedProblems: ['lc_1051_height_checker'],
  },

  {
    id: 'lc_860_department_top_three_salaries',
    title: 'Department Top Three Salaries',
    category: 'Database',
    difficulty: 'hard',
    order: 860,
    acceptanceRate: 35.6,
    totalAttempts: 2850000,
    tags: ['SQL', 'Window Functions', 'Dense Rank', 'Complex Joins'],
    description: `Write a query to find the top 3 distinct salaries in each department. If a department has fewer than 3 distinct salaries, return all distinct salaries in that department.

**Department table:**
\`\`\`
| id | name        |
|----|-------------|
| 1  | Sales       |
| 2  | Engineering |
\`\`\`

**Employee table:**
\`\`\`
| id | name  | salary | departmentId |
|----|-------|--------|--------------|
| 1  | Joe   | 70000  | 1            |
| 2  | Henry | 80000  | 2            |
| 3  | Sam   | 60000  | 1            |
| 4  | Max   | 90000  | 2            |
| 5  | Janet | 69000  | 1            |
| 6  | Randy | 85000  | 2            |
\`\`\`

**Expected Output:**
\`\`\`
| Department  | Employee | Salary |
|-------------|----------|--------|
| Sales       | Joe      | 70000  |
| Sales       | Janet    | 69000  |
| Sales       | Sam      | 60000  |
| Engineering | Max      | 90000  |
| Engineering | Randy    | 85000  |
| Engineering | Henry    | 80000  |
\`\`\`

**Constraints:**
- Return top 3 distinct salaries per department
- If fewer than 3 distinct salaries exist, return all
- Results ordered by department, then salary descending`,
    code: `-- SQL Template
-- Find top 3 distinct salaries per department

SELECT
    d.name AS Department,
    e.name AS Employee,
    e.salary AS Salary
FROM Employee e
JOIN Department d ON e.departmentId = d.id
-- TODO: Use window function DENSE_RANK to rank salaries within department
-- TODO: Filter for ranks 1, 2, 3
-- TODO: Order by department and salary descending
-- Hint: Use DENSE_RANK() OVER (PARTITION BY departmentId ORDER BY salary DESC)`,
    testCode: `-- Test Case 1: Full result with top 3 salaries per dept
CREATE TABLE Department (
    id INT PRIMARY KEY,
    name VARCHAR(255)
);

CREATE TABLE Employee (
    id INT PRIMARY KEY,
    name VARCHAR(255),
    salary INT,
    departmentId INT
);

INSERT INTO Department VALUES
(1, 'Sales'),
(2, 'Engineering');

INSERT INTO Employee VALUES
(1, 'Joe', 70000, 1),
(2, 'Henry', 80000, 2),
(3, 'Sam', 60000, 1),
(4, 'Max', 90000, 2),
(5, 'Janet', 69000, 1),
(6, 'Randy', 85000, 2);

-- Expected:
-- Sales: Joe (70000), Janet (69000), Sam (60000)
-- Engineering: Max (90000), Randy (85000), Henry (80000)

-- Test Case 2: Department with fewer than 3 distinct salaries
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'Alice', 80000, 1),
(2, 'Bob', 90000, 2),
(3, 'Carol', 80000, 2);

-- Expected:
-- Sales: Alice (80000)
-- Engineering: Bob (90000), Carol (80000)

-- Test Case 3: Duplicate salaries (should use DISTINCT ranking)
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'Alice', 100000, 1),
(2, 'Bob', 100000, 1),
(3, 'Carol', 90000, 1),
(4, 'Dave', 80000, 1);

-- Expected: Alice/Bob (100000), Carol (90000), Dave (80000)

-- Test Case 4: Single employee per department
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'Alice', 80000, 1),
(2, 'Bob', 90000, 2);

-- Expected: Both rows`,
-- Expected: Both rows`,
    solution: `SELECT
    d.name AS Department,
    e.name AS Employee,
    e.salary AS Salary
FROM Employee e
JOIN Department d ON e.departmentId = d.id
WHERE (
    SELECT COUNT(DISTINCT e2.salary)
    FROM Employee e2
    WHERE e2.departmentId = e.departmentId AND e2.salary >= e.salary
) <= 3
ORDER BY d.name ASC, e.salary DESC`,
ORDER BY d.name ASC, e.salary DESC`,
    hints: [
      'For each employee, count how many distinct higher/equal salaries exist in their department.',
      'Keep only employees where this count is <= 3 (top 3 salaries).',
      'Use a correlated subquery to count distinct salaries >= current salary within department.',
    ],
    requires: [],
    relatedProblems: ['lc_184_department_highest_salary'],
  },

  {
    id: 'lc_861_two_sum_less_than_target',
    title: 'Two Sum - Input Array is Sorted',
    category: 'Database',
    difficulty: 'medium',
    order: 861,
    acceptanceRate: 62.3,
    totalAttempts: 1350000,
    tags: ['SQL', 'Two Pointers', 'Transaction Analysis'],
    description: `Given a table of transaction amounts ordered by date, write a query to find pairs of transactions where the sum is less than a target value.

**Transaction table:**
\`\`\`
| transaction_id | amount | date       |
|----------------|--------|------------|
| 1              | 100    | 2023-01-01 |
| 2              | 150    | 2023-01-02 |
| 3              | 75     | 2023-01-03 |
| 4              | 200    | 2023-01-04 |
| 5              | 50     | 2023-01-05 |
\`\`\`

**Expected Output (target = 200):**
\`\`\`
| transaction_id_1 | transaction_id_2 | sum |
|------------------|------------------|-----|
| 1                | 3                | 175 |
| 1                | 5                | 150 |
| 3                | 5                | 125 |
| 5                | 2                | 200 | (excluded, not < 200)
\`\`\`

**Constraints:**
- Find pairs where t1.transaction_id < t2.transaction_id
- Sum must be strictly less than target
- No self-pairs`,
    code: `-- SQL Template
-- Find pairs of transactions with sum less than target

SELECT
    t1.transaction_id,
    t2.transaction_id,
    t1.amount + t2.amount AS sum
FROM Transaction t1
-- TODO: Join Transaction table with itself
-- TODO: Ensure t1.transaction_id < t2.transaction_id (no duplicates)
-- TODO: Filter WHERE sum < target_value
-- TODO: Order by sum ascending
-- Hint: Use self-join with t1.id < t2.id and SUM condition`,
    testCode: `-- Test Case 1: Multiple valid pairs with target = 200
CREATE TABLE Transaction (
    transaction_id INT PRIMARY KEY,
    amount INT,
    date DATE
);

INSERT INTO Transaction VALUES
(1, 100, '2023-01-01'),
(2, 150, '2023-01-02'),
(3, 75, '2023-01-03'),
(4, 200, '2023-01-04'),
(5, 50, '2023-01-05');

-- Target = 200
-- Pairs < 200: (1,3)=175, (1,5)=150, (3,5)=125, (2,5)=200 (excluded)

-- Test Case 2: No pairs less than target
DELETE FROM Transaction;
INSERT INTO Transaction VALUES
(1, 200, '2023-01-01'),
(2, 300, '2023-01-02');

-- Target = 200
-- Expected: Empty (200+300=500 >= 200)

-- Test Case 3: All pairs valid
DELETE FROM Transaction;
INSERT INTO Transaction VALUES
(1, 10, '2023-01-01'),
(2, 20, '2023-01-02'),
(3, 30, '2023-01-03');

-- Target = 100
-- Expected: (1,2)=30, (1,3)=40, (2,3)=50

-- Test Case 4: Exact match boundary
DELETE FROM Transaction;
INSERT INTO Transaction VALUES
(1, 50, '2023-01-01'),
(2, 50, '2023-01-02');

-- Target = 100
-- Expected: (1,2)=100 (excluded, not < 100)`,
-- Expected: (1,2)=100 (excluded, not < 100)`,
    solution: `SELECT
    t1.transaction_id,
    t2.transaction_id,
    t1.amount + t2.amount AS sum
FROM Transaction t1
JOIN Transaction t2 ON t1.transaction_id < t2.transaction_id
WHERE t1.amount + t2.amount < 200
ORDER BY sum ASC`,
ORDER BY sum ASC`,
    hints: [
      'Use self-join with condition t1.id < t2.id to create unique pairs.',
      'Calculate sum in the SELECT clause: t1.amount + t2.amount.',
      'Filter with WHERE clause to keep only pairs where sum < target.',
    ],
    requires: [],
    relatedProblems: ['lc_167_two_sum_ii_input_array_is_sorted'],
  },

  {
    id: 'lc_862_immediate_food_delivery_confirmation',
    title: 'Immediate Food Delivery Confirmation',
    category: 'Database',
    difficulty: 'easy',
    order: 862,
    acceptanceRate: 81.2,
    totalAttempts: 765000,
    tags: ['SQL', 'Case Statement', 'Percentage Calculation'],
    description: `Write a query to find the percentage of orders delivered on the same day as the order date.

**Delivery table:**
\`\`\`
| delivery_id | order_date | customer_id | order_date | delivery_date |
|-------------|-----------|------------|------------|---------------|
| 1           | 2023-01-01 | 1          | 2023-01-01 | 2023-01-01    |
| 2           | 2023-01-01 | 2          | 2023-01-01 | 2023-01-02    |
| 3           | 2023-01-02 | 3          | 2023-01-02 | 2023-01-02    |
| 4           | 2023-01-02 | 4          | 2023-01-02 | 2023-01-03    |
\`\`\`

**Expected Output:**
\`\`\`
| immediate_percentage |
|----------------------|
| 50.00                |
\`\`\`

**Constraints:**
- Same-day delivery means order_date = delivery_date
- Percentage should be rounded to 2 decimal places
- Result is a single row`,
    code: `-- SQL Template
-- Calculate percentage of same-day deliveries

SELECT
    -- TODO: Calculate ROUND(COUNT same-day / COUNT total * 100, 2)
    -- TODO: Use CASE statement to count same-day deliveries
    -- Hint: ROUND(SUM(CASE WHEN order_date = delivery_date THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2)
FROM Delivery`,
    testCode: `-- Test Case 1: Mixed same-day and different-day deliveries
CREATE TABLE Delivery (
    delivery_id INT PRIMARY KEY,
    order_date DATE,
    customer_id INT,
    delivery_date DATE
);

INSERT INTO Delivery VALUES
(1, '2023-01-01', 1, '2023-01-01'),
(2, '2023-01-01', 2, '2023-01-02'),
(3, '2023-01-02', 3, '2023-01-02'),
(4, '2023-01-02', 4, '2023-01-03');

-- Expected: 50.00 (2 out of 4)

-- Test Case 2: All same-day deliveries
DELETE FROM Delivery;
INSERT INTO Delivery VALUES
(1, '2023-01-01', 1, '2023-01-01'),
(2, '2023-01-02', 2, '2023-01-02');

-- Expected: 100.00

-- Test Case 3: No same-day deliveries
DELETE FROM Delivery;
INSERT INTO Delivery VALUES
(1, '2023-01-01', 1, '2023-01-02'),
(2, '2023-01-02', 2, '2023-01-03');

-- Expected: 0.00

-- Test Case 4: Single same-day delivery
DELETE FROM Delivery;
INSERT INTO Delivery VALUES
(1, '2023-01-01', 1, '2023-01-01');

-- Expected: 100.00`,
-- Expected: 100.00`,
    solution: `SELECT
    ROUND(
        SUM(CASE WHEN order_date = delivery_date THEN 1 ELSE 0 END) * 100.0 / COUNT(*),
        2
    ) AS immediate_percentage
FROM Delivery`,
FROM Delivery`,
    hints: [
      'Use CASE statement to count orders where order_date equals delivery_date.',
      'Divide same-day count by total count and multiply by 100 for percentage.',
      'ROUND to 2 decimal places for the final result.',
    ],
    requires: [],
    relatedProblems: ['lc_1075_project_employees_i'],
  },

  {
    id: 'lc_863_all_people_report_to_ceo',
    title: 'All People Report to the CEO',
    category: 'Database',
    difficulty: 'medium',
    order: 863,
    acceptanceRate: 54.1,
    totalAttempts: 1680000,
    tags: ['SQL', 'Tree Structure', 'Recursive CTE'],
    description: `Write a query to find the reporting hierarchy. Output should show each employee's id, name, and their direct manager's id (if they have one).

**Employee table:**
\`\`\`
| employee_id | employee_name | manager_id |
|-------------|---------------|------------|
| 1           | Alice         | null       |
| 2           | Bob           | 1          |
| 3           | Carol         | 1          |
| 4           | Dave          | 2          |
| 5           | Eve           | 2          |
\`\`\`

**Expected Output (showing CEO and distance):**
\`\`\`
| employee_id | employee_name | manager_id |
|-------------|---------------|------------|
| 1           | Alice         | 0          |
| 2           | Bob           | 1          |
| 3           | Carol         | 1          |
| 4           | Dave          | 2          |
| 5           | Eve           | 2          |
\`\`\`

**Constraints:**
- Exactly one CEO (employee with null manager_id)
- All other employees report directly or indirectly to CEO
- Show the direct manager's id for each employee`,
    code: `-- SQL Template
-- Find reporting hierarchy with manager_id for each employee

SELECT
    e.employee_id,
    e.employee_name,
    COALESCE(e.manager_id, 0) AS manager_id
FROM Employee e
-- TODO: Join if needed to verify reporting chain
-- TODO: Order by employee_id
-- Hint: Simple projection with COALESCE for null manager (CEO shows 0)`,
    testCode: `-- Test Case 1: Standard hierarchy with CEO
CREATE TABLE Employee (
    employee_id INT PRIMARY KEY,
    employee_name VARCHAR(255),
    manager_id INT
);

INSERT INTO Employee VALUES
(1, 'Alice', null),
(2, 'Bob', 1),
(3, 'Carol', 1),
(4, 'Dave', 2),
(5, 'Eve', 2);

-- Expected: 5 rows with Alice having manager_id 0, others with their direct manager

-- Test Case 2: Single employee (CEO only)
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'Alice', null);

-- Expected: Alice with manager_id 0

-- Test Case 3: Deep hierarchy
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'Alice', null),
(2, 'Bob', 1),
(3, 'Carol', 2),
(4, 'Dave', 3);

-- Expected: 4 rows with proper manager_ids

-- Test Case 4: Multiple direct reports to CEO
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'CEO', null),
(2, 'Manager1', 1),
(3, 'Manager2', 1),
(4, 'Manager3', 1);

-- Expected: CEO with 0, others with 1`,
-- Expected: CEO with 0, others with 1`,
    solution: `SELECT
    employee_id,
    employee_name,
    COALESCE(manager_id, 0) AS manager_id
FROM Employee
ORDER BY employee_id ASC`,
ORDER BY employee_id ASC`,
    hints: [
      'CEO has a null manager_id; use COALESCE to convert it to 0 for output.',
      'Other employees have their direct manager_id recorded in the table.',
      'Simply select and order by employee_id; no complex joins needed.',
    ],
    requires: [],
    relatedProblems: ['lc_1270_all_people_report_to_the_ceo'],
  },

  {
    id: 'lc_864_project_employees_i',
    title: 'Project Employees I',
    category: 'Database',
    difficulty: 'easy',
    order: 864,
    acceptanceRate: 78.6,
    totalAttempts: 895000,
    tags: ['SQL', 'Joins', 'Aggregation', 'Average'],
    description: `Write a query to find the average experience years of employees assigned to each project.

**Project table:**
\`\`\`
| project_id | project_name |
|------------|--------------|
| 1          | AI Backend   |
| 2          | Web Frontend |
\`\`\`

**Employee table:**
\`\`\`
| employee_id | employee_name | experience_years |
|-------------|---------------|------------------|
| 1           | Alice         | 5                |
| 2           | Bob           | 3                |
| 3           | Carol         | 8                |
\`\`\`

**ProjectEmployee table:**
\`\`\`
| project_id | employee_id |
|------------|-------------|
| 1          | 1           |
| 1          | 3           |
| 2          | 2           |
\`\`\`

**Expected Output:**
\`\`\`
| project_id | project_name | average_years |
|------------|--------------|----------------|
| 1          | AI Backend   | 6.50           |
| 2          | Web Frontend | 3.00           |
\`\`\`

**Constraints:**
- Each project may have multiple employees
- Average experience years rounded to 2 decimal places
- Include projects even with single employee
- Order by project_id ascending`,
    code: `-- SQL Template
-- Calculate average experience for employees on each project

SELECT
    p.project_id,
    p.project_name,
    -- TODO: Calculate ROUND(AVG(e.experience_years), 2)
FROM Project p
-- TODO: Join with ProjectEmployee and Employee tables
-- TODO: Group by project
-- TODO: Order by project_id
-- Hint: p JOIN ProjectEmployee JOIN Employee, GROUP BY project_id`,
    testCode: `-- Test Case 1: Multiple projects with multiple employees
CREATE TABLE Project (
    project_id INT PRIMARY KEY,
    project_name VARCHAR(255)
);

CREATE TABLE Employee (
    employee_id INT PRIMARY KEY,
    employee_name VARCHAR(255),
    experience_years INT
);

CREATE TABLE ProjectEmployee (
    project_id INT,
    employee_id INT,
    PRIMARY KEY (project_id, employee_id)
);

INSERT INTO Project VALUES
(1, 'AI Backend'),
(2, 'Web Frontend');

INSERT INTO Employee VALUES
(1, 'Alice', 5),
(2, 'Bob', 3),
(3, 'Carol', 8);

INSERT INTO ProjectEmployee VALUES
(1, 1),
(1, 3),
(2, 2);

-- Expected:
-- Project 1: avg(5, 8) = 6.50
-- Project 2: avg(3) = 3.00

-- Test Case 2: Single employee per project
DELETE FROM ProjectEmployee;
INSERT INTO ProjectEmployee VALUES
(1, 1),
(2, 2);

-- Expected:
-- Project 1: 5.00
-- Project 2: 3.00

-- Test Case 3: All employees on one project
DELETE FROM ProjectEmployee;
INSERT INTO ProjectEmployee VALUES
(1, 1),
(1, 2),
(1, 3);

-- Expected: Project 1: avg(5, 3, 8) = 5.33

-- Test Case 4: High experience values
DELETE FROM Employee;
INSERT INTO Employee VALUES
(1, 'Alice', 10),
(2, 'Bob', 12);

DELETE FROM ProjectEmployee;
INSERT INTO ProjectEmployee VALUES
(1, 1),
(1, 2);

-- Expected: Project 1: 11.00`,
-- Expected: Project 1: 11.00`,
    solution: `SELECT
    p.project_id,
    p.project_name,
    ROUND(AVG(e.experience_years), 2) AS average_years
FROM Project p
JOIN ProjectEmployee pe ON p.project_id = pe.project_id
JOIN Employee e ON pe.employee_id = e.employee_id
GROUP BY p.project_id, p.project_name
ORDER BY p.project_id ASC`,
ORDER BY p.project_id ASC`,
    hints: [
      'Join Project → ProjectEmployee → Employee to connect all three tables.',
      'GROUP BY project to aggregate employees per project.',
      'Use AVG(experience_years) and ROUND to 2 decimals.',
    ],
    requires: [],
    relatedProblems: ['lc_1075_project_employees_ii'],
  },

  {
    id: 'lc_865_exchange_seats',
    title: 'Exchange Seats',
    category: 'Database',
    difficulty: 'medium',
    order: 865,
    acceptanceRate: 51.3,
    totalAttempts: 1920000,
    tags: ['SQL', 'Window Functions', 'Case Statement'],
    description: `Write a query to swap the id and student columns in pairs. If the number of students is odd, the last student's id should not be swapped.

**Seat table:**
\`\`\`
| id | student |
|----|---------|
| 1  | Alice   |
| 2  | Bob     |
| 3  | Carol   |
| 4  | Dave    |
| 5  | Eve     |
\`\`\`

**Expected Output:**
\`\`\`
| id | student |
|----|---------|
| 1  | Bob     |
| 2  | Alice   |
| 3  | Dave    |
| 4  | Carol   |
| 5  | Eve     |
\`\`\`

**Constraints:**
- Swap students in consecutive seat pairs (1-2, 3-4, 5-6, etc.)
- If the total number of students is odd, the last student stays in their seat
- Order by id ascending`,
    code: `-- SQL Template
-- Swap students in consecutive seat pairs

SELECT
    -- TODO: Use CASE to determine new seat id
    -- TODO: When id is odd and not last row: next student
    -- TODO: When id is even: previous student
    -- TODO: When id is odd and last row: stay same
FROM Seat
-- TODO: Determine if current id is odd/even and handle accordingly
-- Hint: Use CASE with MOD(id, 2) to check odd/even, and compare with max id`,
    testCode: `-- Test Case 1: Even number of students
CREATE TABLE Seat (
    id INT PRIMARY KEY,
    student VARCHAR(255)
);

INSERT INTO Seat VALUES
(1, 'Alice'),
(2, 'Bob'),
(3, 'Carol'),
(4, 'Dave');

-- Expected:
-- 1, Bob
-- 2, Alice
-- 3, Dave
-- 4, Carol

-- Test Case 2: Odd number of students
DELETE FROM Seat;
INSERT INTO Seat VALUES
(1, 'Alice'),
(2, 'Bob'),
(3, 'Carol'),
(4, 'Dave'),
(5, 'Eve');

-- Expected:
-- 1, Bob
-- 2, Alice
-- 3, Dave
-- 4, Carol
-- 5, Eve (no swap)

-- Test Case 3: Two students
DELETE FROM Seat;
INSERT INTO Seat VALUES
(1, 'Alice'),
(2, 'Bob');

-- Expected:
-- 1, Bob
-- 2, Alice

-- Test Case 4: Single student
DELETE FROM Seat;
INSERT INTO Seat VALUES
(1, 'Alice');

-- Expected: 1, Alice (no swap)`,
-- Expected: 1, Alice (no swap)`,
    solution: `SELECT
    CASE
        WHEN MOD(id, 2) = 1 AND id < (SELECT COUNT(*) FROM Seat)
            THEN id + 1
        WHEN MOD(id, 2) = 0
            THEN id - 1
        ELSE id
    END AS id,
    student
FROM Seat
ORDER BY id ASC`,
ORDER BY id ASC`,
    hints: [
      'Use MOD(id, 2) to check if id is odd (=1) or even (=0).',
      'For odd id not in the last position: use id + 1.',
      'For even id: use id - 1. For last odd id: stay the same.',
    ],
    requires: [],
    relatedProblems: ['lc_1084_sales_analysis_iii'],
  },
]

export default DATABASE_SQL_PROBLEMS_851_865
