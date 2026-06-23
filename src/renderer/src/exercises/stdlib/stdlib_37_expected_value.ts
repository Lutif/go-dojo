import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_37_expected_value',
  title: 'Expected Value & Probability Calculations',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'beginner',
  order: 37,
  description: `**Expected value** (or expectation) is the average outcome of a random process. For discrete random variable X with outcomes x_i and probabilities p_i:

\`\`\`
E[X] = sum(x_i * p_i)
\`\`\`

Example: Rolling a fair die has E[X] = 1*(1/6) + 2*(1/6) + ... + 6*(1/6) = 3.5

**Key insight:** Expected value predicts average behavior over many trials. It guides algorithm design: if an algorithm has E[time] = O(n), it will be fast on average even if worst-case is O(n²).

**Your task:** Compute expected values, estimate via simulation, and apply to randomized algorithms.`,
  code: `package main

import (
	"math/rand"
)

// ExpectedDiceRoll computes the expected value of a fair k-sided die.
// Example: ExpectedDiceRoll(6) = 3.5
func ExpectedDiceRoll(sides int) float64 {
	// TODO: E[X] = sum(i * (1/sides)) for i in [1, sides]
	return 0
}

// EstimateExpected estimates the expected value by simulation.
// Runs trials random rolls, computes average outcome.
func EstimateExpected(r *rand.Rand, sides int, trials int) float64 {
	// TODO: Run trials, average the results
	return 0
}

// ExpectedCoinFlips computes expected flips until first heads with probability p.
// E[flips] = 1/p (geometric distribution mean).
func ExpectedCoinFlips(p float64) float64 {
	// TODO
	return 0
}

// ExpectedStepsToCollect computes expected steps to collect all n items uniformly.
// This is the "coupon collector problem": E[steps] = n * (1 + 1/2 + 1/3 + ... + 1/n).
func ExpectedStepsToCollect(n int) float64 {
	// TODO: Harmonic series * n
	return 0
}

// SimulateStepsToCollect simulates the coupon collector problem.
// Use provided *rand.Rand to sample items [0, n), count unique items seen until all collected.
func SimulateStepsToCollect(r *rand.Rand, n int, trials int) float64 {
	// TODO: For each trial, simulate collecting until all n items seen, average the steps
	return 0
}

// ExpectedMaxInRandom computes E[max] when sampling k items uniformly from [1, n].
// For large n, E[max] ≈ k*n / (k+1).
func ExpectedMaxInRandom(n int, k int) float64 {
	// TODO
	return 0
}

var _ = rand.Intn`,
  testCode: `package main

import (
	"math"
	"math/rand"
	"testing"
)

func TestExpectedDiceRoll(t *testing.T) {
	expected := ExpectedDiceRoll(6)
	if math.Abs(expected-3.5) > 0.01 {
		t.Errorf("ExpectedDiceRoll(6) = %f, want 3.5", expected)
	}
}

func TestExpectedDiceRoll20(t *testing.T) {
	expected := ExpectedDiceRoll(20)
	want := 10.5
	if math.Abs(expected-want) > 0.01 {
		t.Errorf("ExpectedDiceRoll(20) = %f, want %f", expected, want)
	}
}

func TestEstimateExpected(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	estimate := EstimateExpected(r, 6, 100000)

	// Should be close to 3.5
	diff := math.Abs(estimate - 3.5)
	if diff > 0.1 {
		t.Logf("EstimateExpected(6, 100000) = %f, expected ~3.5 (may vary)", estimate)
	}
}

func TestExpectedCoinFlips(t *testing.T) {
	// p = 0.5 (fair coin), E[flips] = 2
	expected := ExpectedCoinFlips(0.5)
	if math.Abs(expected-2.0) > 0.01 {
		t.Errorf("ExpectedCoinFlips(0.5) = %f, want 2.0", expected)
	}

	// p = 0.2, E[flips] = 5
	expected = ExpectedCoinFlips(0.2)
	if math.Abs(expected-5.0) > 0.01 {
		t.Errorf("ExpectedCoinFlips(0.2) = %f, want 5.0", expected)
	}
}

func TestExpectedStepsToCollect(t *testing.T) {
	// n = 1: E[steps] = 1
	steps := ExpectedStepsToCollect(1)
	if math.Abs(steps-1.0) > 0.01 {
		t.Errorf("ExpectedStepsToCollect(1) = %f, want 1.0", steps)
	}

	// n = 2: E[steps] = 2 * (1 + 1/2) = 3
	steps = ExpectedStepsToCollect(2)
	if math.Abs(steps-3.0) > 0.1 {
		t.Errorf("ExpectedStepsToCollect(2) = %f, want ~3.0", steps)
	}
}

func TestSimulateStepsToCollect(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	simulated := SimulateStepsToCollect(r, 3, 10000)

	expected := ExpectedStepsToCollect(3)

	// Simulation should be roughly close to expected
	diff := math.Abs(simulated - expected)
	if diff > expected*0.3 {
		t.Logf("SimulateStepsToCollect(3) = %f, expected ~%f (within 30%%)", simulated, expected)
	}
}

func TestExpectedMaxInRandom(t *testing.T) {
	// n=100, k=10: E[max] ≈ 10*100 / 11 ≈ 90.9
	max := ExpectedMaxInRandom(100, 10)
	if max < 50 || max > 100 {
		t.Logf("ExpectedMaxInRandom(100, 10) = %f (expected ~90.9)", max)
	}
}`,
  solution: `package main

import (
	"math"
	"math/rand"
)

func ExpectedDiceRoll(sides int) float64 {
	sum := 0.0
	for i := 1; i <= sides; i++ {
		sum += float64(i) * (1.0 / float64(sides))
	}
	return sum
}

func EstimateExpected(r *rand.Rand, sides int, trials int) float64 {
	sum := 0.0
	for i := 0; i < trials; i++ {
		roll := r.Intn(sides) + 1
		sum += float64(roll)
	}
	return sum / float64(trials)
}

func ExpectedCoinFlips(p float64) float64 {
	return 1.0 / p
}

func ExpectedStepsToCollect(n int) float64 {
	harmonicSum := 0.0
	for i := 1; i <= n; i++ {
		harmonicSum += 1.0 / float64(i)
	}
	return harmonicSum * float64(n)
}

func SimulateStepsToCollect(r *rand.Rand, n int, trials int) float64 {
	totalSteps := 0

	for trial := 0; trial < trials; trial++ {
		collected := make(map[int]bool)
		steps := 0

		for len(collected) < n {
			item := r.Intn(n)
			collected[item] = true
			steps++
		}

		totalSteps += steps
	}

	return float64(totalSteps) / float64(trials)
}

func ExpectedMaxInRandom(n int, k int) float64 {
	return float64(k*n) / float64(k+1)
}

var _ = rand.Intn`,
  hints: [
    'ExpectedDiceRoll: Sum i * (1/sides) for i in [1, sides].',
    'EstimateExpected: Generate k random rolls in [1, sides], sum them, divide by trials.',
    'ExpectedCoinFlips: Use 1/p (geometric distribution formula).',
    'ExpectedStepsToCollect: Compute harmonic series (1 + 1/2 + ... + 1/n), multiply by n.',
    'SimulateStepsToCollect: For each trial, sample random items until all n unique items seen. Average across trials.',
    'ExpectedMaxInRandom: Use formula k*n / (k+1).'
  ],
}

export default exercise
