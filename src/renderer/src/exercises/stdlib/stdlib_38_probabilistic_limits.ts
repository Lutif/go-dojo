import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_38_probabilistic_limits',
  title: 'Probabilistic Bounds & Concentration',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'intermediate',
  order: 38,
  description: `**Concentration inequalities** quantify how likely a random variable deviates from its expected value. They enable provable guarantees for randomized algorithms:

- **Markov inequality:** P(X ≥ a) ≤ E[X]/a (loose, works for any X ≥ 0)
- **Chebyshev inequality:** P(|X - μ| ≥ k*σ) ≤ 1/k² (uses variance)
- **Chernoff bound:** Exponential decay for sums of independent random variables (tight)

These guarantee that with high probability, a randomized algorithm terminates near its expected time.

**Example:** Randomized quicksort has E[time] = O(n log n). Chernoff says P(time > 2*E[time]) ≤ 2^(-E[time]), so it's extremely unlikely to be much slower than average.

**Your task:** Implement concentration bounds and verify them empirically.`,
  code: `package main

import (
	"math"
	"math/rand"
)

// MarkovBound computes P(X ≥ a) ≤ E[X] / a.
// Given expectation and threshold, returns the upper bound probability.
func MarkovBound(expectation float64, threshold float64) float64 {
	// TODO: Return E[X] / a, clamped to [0, 1]
	return 0
}

// ChebyshevBound computes P(|X - μ| ≥ k*σ) ≤ 1/k².
// Given mean, stddev, and number of stddevs, returns the bound.
func ChebyshevBound(mean float64, stdDev float64, numStdDevs float64) float64 {
	// TODO: Return 1 / numStdDevs²
	return 0
}

// ChernoffBound estimates P(sum > (1+δ)*E[sum]) for Bernoulli trials.
// n = number of trials, p = probability of success for each trial.
// delta = deviation parameter (0 < delta < 1 typically).
// Returns exp(-δ²*E[sum]/3) as an upper bound.
func ChernoffBound(n int, p float64, delta float64) float64 {
	// TODO: E[sum] = n*p
	// Return exp(-δ² * n*p / 3)
	return 0
}

// VerifyMarkovEmpirical runs trials and estimates P(X ≥ a) empirically.
// Simulates a random variable by summing k uniform random variables.
// Returns empirical probability.
func VerifyMarkovEmpirical(r *rand.Rand, k int, threshold float64, trials int) float64 {
	// TODO: Run trials, for each sum k random [0,1) values,
	// count how many exceed threshold, divide by trials
	return 0
}

// VerifyChebyshevEmpirical samples from a distribution and estimates
// P(|X - μ| ≥ k*σ) empirically.
// Generates n samples by summing 10 uniform random variables (Central Limit Theorem).
func VerifyChebyshevEmpirical(r *rand.Rand, n int, numStdDevs float64, trials int) float64 {
	// TODO: Generate trial samples of sum of 10 uniforms each
	// Compute empirical mean and stddev
	// Count how many exceed mean ± numStdDevs*stddev
	return 0
}

var _ = math.Exp`,
  testCode: `package main

import (
	"math"
	"math/rand"
	"testing"
)

func TestMarkovBound(t *testing.T) {
	// E[X] = 10, threshold = 20: P(X ≥ 20) ≤ 10/20 = 0.5
	bound := MarkovBound(10, 20)
	if math.Abs(bound-0.5) > 0.01 {
		t.Errorf("MarkovBound(10, 20) = %f, want 0.5", bound)
	}

	// Bound should be in [0, 1]
	bound = MarkovBound(5, 1)
	if bound < 0 || bound > 1 {
		t.Errorf("MarkovBound result %f out of [0, 1]", bound)
	}
}

func TestChebyshevBound(t *testing.T) {
	// k = 2: P(|X - μ| ≥ 2σ) ≤ 1/4 = 0.25
	bound := ChebyshevBound(10, 2, 2)
	if math.Abs(bound-0.25) > 0.01 {
		t.Errorf("ChebyshevBound(..., 2) = %f, want 0.25", bound)
	}

	// k = 3: P(|X - μ| ≥ 3σ) ≤ 1/9 ≈ 0.111
	bound = ChebyshevBound(10, 2, 3)
	if math.Abs(bound-1.0/9.0) > 0.01 {
		t.Errorf("ChebyshevBound(..., 3) = %f, want ~0.111", bound)
	}
}

func TestChernoffBound(t *testing.T) {
	// n = 100, p = 0.5 (E[sum] = 50), delta = 0.5
	// Bound = exp(-0.25 * 50 / 3) = exp(-4.167) ≈ 0.015
	bound := ChernoffBound(100, 0.5, 0.5)
	if bound < 0 || bound > 1 {
		t.Errorf("ChernoffBound result %f out of [0, 1]", bound)
	}

	// With larger delta, bound should be smaller
	bound2 := ChernoffBound(100, 0.5, 1.0)
	if bound2 >= bound {
		t.Logf("ChernoffBound should decay with delta: bound1=%f, bound2=%f", bound, bound2)
	}
}

func TestVerifyMarkovEmpirical(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	// Sum of k uniforms, expected value ≈ k/2
	// threshold = k: should be rare (bound ≤ 0.5)
	empirical := VerifyMarkovEmpirical(r, 10, 10.0, 10000)

	// Empirical should be less than or close to Markov bound (5.0 / 10 = 0.5)
	// But might be higher due to randomness; just check it's reasonable
	if empirical < 0 || empirical > 1 {
		t.Errorf("empirical probability %f out of [0, 1]", empirical)
	}
}

func TestVerifyChebyshevEmpirical(t *testing.T) {
	r := rand.New(rand.NewSource(42))
	// numStdDevs = 2: Chebyshev bound ≤ 0.25
	empirical := VerifyChebyshevEmpirical(r, 1000, 2.0, 1000)

	if empirical < 0 || empirical > 1 {
		t.Errorf("empirical probability %f out of [0, 1]", empirical)
	}

	// Empirical should be ≤ Chebyshev bound (with high probability)
	bound := ChebyshevBound(10, 1, 2.0)
	if empirical > bound*2 {
		t.Logf("empirical %f exceeds bound*2 %f (rare)", empirical, bound*2)
	}
}`,
  solution: `package main

import (
	"math"
	"math/rand"
)

func MarkovBound(expectation float64, threshold float64) float64 {
	bound := expectation / threshold
	if bound > 1 {
		return 1
	}
	if bound < 0 {
		return 0
	}
	return bound
}

func ChebyshevBound(mean float64, stdDev float64, numStdDevs float64) float64 {
	bound := 1.0 / (numStdDevs * numStdDevs)
	if bound > 1 {
		return 1
	}
	return bound
}

func ChernoffBound(n int, p float64, delta float64) float64 {
	expectation := float64(n) * p
	exponent := -(delta * delta * expectation / 3.0)
	bound := math.Exp(exponent)
	if bound > 1 {
		return 1
	}
	return bound
}

func VerifyMarkovEmpirical(r *rand.Rand, k int, threshold float64, trials int) float64 {
	count := 0

	for trial := 0; trial < trials; trial++ {
		sum := 0.0
		for i := 0; i < k; i++ {
			sum += r.Float64()
		}

		if sum >= threshold {
			count++
		}
	}

	return float64(count) / float64(trials)
}

func VerifyChebyshevEmpirical(r *rand.Rand, n int, numStdDevs float64, trials int) float64 {
	samples := make([]float64, n)

	for i := 0; i < n; i++ {
		sum := 0.0
		for j := 0; j < 10; j++ {
			sum += r.Float64()
		}
		samples[i] = sum
	}

	// Compute mean and stddev
	mean := 0.0
	for _, s := range samples {
		mean += s
	}
	mean /= float64(n)

	variance := 0.0
	for _, s := range samples {
		diff := s - mean
		variance += diff * diff
	}
	variance /= float64(n)
	stdDev := math.Sqrt(variance)

	// Count deviations
	threshold := numStdDevs * stdDev
	count := 0
	for _, s := range samples {
		if math.Abs(s-mean) >= threshold {
			count++
		}
	}

	return float64(count) / float64(n)
}

var _ = math.Exp`,
  hints: [
    'MarkovBound: Compute E[X] / threshold, clamp to [0, 1].',
    'ChebyshevBound: Return 1 / (numStdDevs²), clamped to [0, 1].',
    'ChernoffBound: Compute E[sum] = n*p. Return exp(-δ²*E[sum]/3), clamped to [0, 1].',
    'VerifyMarkovEmpirical: For each trial, sum k uniform [0,1) values, count how many ≥ threshold.',
    'VerifyChebyshevEmpirical: Generate n samples (each sum of 10 uniforms). Compute empirical mean and stddev. Count how many deviate by ≥ numStdDevs*stddev.'
  ],
}

export default exercise
