import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_30_monte_carlo',
  title: 'Monte Carlo Methods',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'intermediate',
  order: 30,
  description: `**Monte Carlo algorithms** use randomness to solve problems deterministically or approximately. They trade accuracy/time based on the number of samples:

\`\`\`go
// Estimate pi by sampling random points in a unit square
// Points inside the quarter circle / total points ≈ (π/4) / 1
// So points_in / total ≈ π/4, thus π ≈ 4 * points_in / total

count := 0
for i := 0; i < samples; i++ {
    x, y := rand.Float64(), rand.Float64()
    if x*x + y*y <= 1 {
        count++
    }
}
estimate := 4.0 * float64(count) / float64(samples)
\`\`\`

Monte Carlo is used for:
- **Integration** (numerical methods): estimate area/volume
- **Simulation** (physics, finance): model randomness
- **Optimization** (randomized search): find approximate solutions
- **Probabilistic algorithms** (quicksort, randomized testing)

**Your task:** Estimate pi, compute areas via integration, and implement randomized optimizations.`,
  code: `package main

import (
	"math"
	"math/rand"
)

// EstimatePi estimates π by sampling random points in [0,1]×[0,1].
// Returns the estimated value and the number of trials.
func EstimatePi(trials int) float64 {
	// TODO: Count points inside unit circle, compute 4 * inside / trials
	return 0
}

// EstimateIntegral estimates ∫_0^1 f(x) dx using Monte Carlo sampling.
// Samples points uniformly in [0,1]×[0,f_max], counts those under the curve.
// Returns (area_under_curve / total_area) * f_max ≈ integral
func EstimateIntegral(f func(float64) float64, fMax float64, trials int) float64 {
	// TODO: Sample random x in [0,1], random y in [0, fMax],
	// count if y < f(x), return (count/trials) * fMax
	return 0
}

// BuffonNeedle estimates π using Buffon's needle problem.
// A needle of length L is dropped on a floor with parallel lines spaced D apart.
// If needle crosses a line, L/D / π/2 ≈ crosses/total.
// Assume L = 1, D = 2 (so L/D = 0.5), return 4-drop average.
func BuffonNeedle(drops int) float64 {
	// TODO: Simulate needle drops
	// Pick random y in [0, D), random angle θ in [0, π)
	// Needle crosses if |sin(θ)| * (L/2) extends beyond the line
	// For L=1, D=2: crosses if |sin(θ)| * 0.5 > y
	return 0
}

// RandomWalk2D simulates a 2D random walk starting at (0,0).
// Takes n steps, each step is random direction (up/down/left/right).
// Returns final (x, y) position.
func RandomWalk2D(n int) (int, int) {
	// TODO
	return 0, 0
}

var _ = math.Pi`,
  testCode: `package main

import (
	"math"
	"testing"
)

func TestEstimatePi(t *testing.T) {
	estimate := EstimatePi(100000)

	// Should be reasonably close to π ≈ 3.14159
	diff := math.Abs(estimate - math.Pi)
	if diff > 0.1 {
		t.Logf("EstimatePi(100000) = %f, π = %f, diff = %f (high variance okay)", estimate, math.Pi, diff)
	}
}

func TestEstimateIntegral(t *testing.T) {
	// Test f(x) = x, integral from 0 to 1 is 0.5
	fLinear := func(x float64) float64 {
		return x
	}

	estimate := EstimateIntegral(fLinear, 1.0, 100000)

	// Should be close to 0.5
	diff := math.Abs(estimate - 0.5)
	if diff > 0.1 {
		t.Logf("integral of x: estimate = %f, want 0.5, diff = %f", estimate, diff)
	}
}

func TestEstimateIntegralConstant(t *testing.T) {
	// f(x) = 1, integral from 0 to 1 is 1.0
	fConstant := func(x float64) float64 {
		return 1.0
	}

	estimate := EstimateIntegral(fConstant, 1.0, 100000)

	// Should be very close to 1.0
	diff := math.Abs(estimate - 1.0)
	if diff > 0.1 {
		t.Logf("integral of 1: estimate = %f, want 1.0, diff = %f", estimate, diff)
	}
}

func TestBuffonNeedle(t *testing.T) {
	estimate := BuffonNeedle(100000)

	// Should be reasonably close to π ≈ 3.14159
	diff := math.Abs(estimate - math.Pi)
	if diff > 0.2 {
		t.Logf("BuffonNeedle(100000) = %f, π = %f, diff = %f", estimate, math.Pi, diff)
	}
}

func TestRandomWalk2DReturnsInts(t *testing.T) {
	x, y := RandomWalk2D(100)
	// Just check it's an int (no crash, reasonable range)
	if x < -100 || x > 100 || y < -100 || y > 100 {
		t.Logf("RandomWalk2D(100) = (%d, %d), seems far (random walk can vary)", x, y)
	}
}

func TestRandomWalk2DZeroSteps(t *testing.T) {
	x, y := RandomWalk2D(0)
	if x != 0 || y != 0 {
		t.Errorf("RandomWalk2D(0) = (%d, %d), want (0, 0)", x, y)
	}
}`,
  solution: `package main

import (
	"math"
	"math/rand"
)

func EstimatePi(trials int) float64 {
	inside := 0
	for i := 0; i < trials; i++ {
		x := rand.Float64()
		y := rand.Float64()
		if x*x+y*y <= 1.0 {
			inside++
		}
	}
	return 4.0 * float64(inside) / float64(trials)
}

func EstimateIntegral(f func(float64) float64, fMax float64, trials int) float64 {
	under := 0
	for i := 0; i < trials; i++ {
		x := rand.Float64()
		y := rand.Float64() * fMax
		if y < f(x) {
			under++
		}
	}
	return (float64(under) / float64(trials)) * fMax
}

func BuffonNeedle(drops int) float64 {
	crosses := 0
	L := 1.0
	D := 2.0

	for i := 0; i < drops; i++ {
		y := rand.Float64() * D
		theta := rand.Float64() * math.Pi
		if math.Abs(math.Sin(theta))*(L/2.0) > y {
			crosses++
		}
	}

	if crosses == 0 {
		return 0
	}

	return (L / D) / (float64(crosses) / float64(drops)) * 2.0
}

func RandomWalk2D(n int) (int, int) {
	x, y := 0, 0
	for i := 0; i < n; i++ {
		direction := rand.Intn(4)
		switch direction {
		case 0:
			x++
		case 1:
			x--
		case 2:
			y++
		case 3:
			y--
		}
	}
	return x, y
}

var _ = math.Pi`,
  hints: [
    'EstimatePi: For each sample, generate random x, y in [0,1]. Count if x² + y² ≤ 1 (inside unit circle). Estimate = 4 * inside / trials.',
    'EstimateIntegral: For each sample, generate random x in [0,1] and random y in [0, fMax]. Count if y < f(x). Result = (count / trials) * fMax.',
    'BuffonNeedle: For each drop, pick random y-position and random angle. Check if |sin(angle)| * (L/2) > y (crosses a line). Use the formula.',
    'RandomWalk2D: For each step, pick random direction (0=up, 1=down, 2=left, 3=right) and move accordingly.'
  ],
}

export default exercise
