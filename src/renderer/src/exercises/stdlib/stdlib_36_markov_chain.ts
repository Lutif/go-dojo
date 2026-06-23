import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'stdlib_36_markov_chain',
  title: 'Markov Chains (Random Walk)',
  category: 'Standard Library',
  subcategory: 'Randomized Algorithms',
  difficulty: 'intermediate',
  order: 36,
  description: `A **Markov chain** is a stochastic model describing a sequence of events where the next state depends only on the current state (memoryless property). Use cases:

- **Text generation:** Given text, learn transition probabilities, generate similar text
- **PageRank:** Web page importance is a stationary distribution
- **Weather prediction:** Simple model with state transitions
- **Molecular dynamics:** Particle movement simulation

**Key idea:** Build a transition matrix P where P[i][j] = probability of going from state i to state j. Then sample from this distribution to generate a random sequence.

**Your task:** Build a Markov chain from text, sample from it, and implement state transitions.`,
  code: `package main

import (
	"math/rand"
	"strings"
)

// MarkovChain represents transition probabilities between states.
type MarkovChain struct {
	// transitions[state] = map of next_state -> count
	transitions map[string]map[string]int
	r           *rand.Rand
}

// NewMarkovChain creates an empty Markov chain.
func NewMarkovChain() *MarkovChain {
	// TODO
	return nil
}

// Train learns transition probabilities from a sequence of states.
// For each adjacent pair (current, next), increment transitions[current][next].
func (mc *MarkovChain) Train(states []string) {
	// TODO: For each i in [0, len-1), increment count for (states[i], states[i+1])
}

// Generate produces a sequence of n states starting from the given initial state.
// At each step, pick the next state probabilistically based on learned transitions.
// Returns the generated sequence.
func (mc *MarkovChain) Generate(initial string, n int) []string {
	// TODO: Start with initial, loop n times
	// For each step, sample next state from mc.transitions[current]
	// Append to result, update current
	return nil
}

// NextState returns a random next state from the current state's transitions.
// Returns empty string if current has no outgoing edges.
func (mc *MarkovChain) NextState(current string) string {
	// TODO: Sample from transitions[current] weighted by counts
	return ""
}

// StationaryDistribution estimates the long-run probability of each state
// by running a long simulation. Returns a map of state -> probability.
func (mc *MarkovChain) StationaryDistribution(steps int) map[string]float64 {
	// TODO: Pick arbitrary start, generate long sequence, count state frequencies
	return nil
}

var _ = rand.Intn`,
  testCode: `package main

import (
	"testing"
)

func TestNewMarkovChain(t *testing.T) {
	mc := NewMarkovChain()
	if mc == nil {
		t.Fatal("NewMarkovChain returned nil")
	}
}

func TestTrain(t *testing.T) {
	mc := NewMarkovChain()
	states := []string{"A", "B", "A", "C", "B"}
	mc.Train(states)

	// After training, should have transitions
	// A -> B, B -> A, A -> C, C -> B
}

func TestGenerate(t *testing.T) {
	mc := NewMarkovChain()
	states := []string{"A", "B", "A", "B", "A", "B"}
	mc.Train(states)

	generated := mc.Generate("A", 10)
	if len(generated) != 10 {
		t.Errorf("generated length = %d, want 10", len(generated))
	}

	if generated[0] != "A" {
		t.Errorf("first state = %q, want A", generated[0])
	}
}

func TestNextState(t *testing.T) {
	mc := NewMarkovChain()
	states := []string{"A", "B", "A", "B"}
	mc.Train(states)

	next := mc.NextState("A")
	if next != "B" {
		t.Errorf("NextState(A) = %q, expected B (only option)", next)
	}
}

func TestNextStateUnknown(t *testing.T) {
	mc := NewMarkovChain()
	states := []string{"A", "B"}
	mc.Train(states)

	// State not in chain should return empty
	next := mc.NextState("Z")
	if next != "" {
		t.Errorf("NextState(Z) = %q, expected empty string", next)
	}
}

func TestStationaryDistribution(t *testing.T) {
	mc := NewMarkovChain()
	// Simple chain: A <-> B (equal transitions)
	states := []string{"A", "B", "A", "B", "A", "B"}
	mc.Train(states)

	dist := mc.StationaryDistribution(1000)

	// Should have both A and B
	if len(dist) != 2 {
		t.Logf("stationary dist has %d states, expected 2", len(dist))
	}

	// With equal transitions, both should have ~0.5 probability
	if probA, ok := dist["A"]; ok {
		if probA < 0.3 || probA > 0.7 {
			t.Logf("P(A) = %f, expected ~0.5", probA)
		}
	}
}`,
  solution: `package main

import (
	"math/rand"
	"strings"
)

type MarkovChain struct {
	transitions map[string]map[string]int
	r           *rand.Rand
}

func NewMarkovChain() *MarkovChain {
	return &MarkovChain{
		transitions: make(map[string]map[string]int),
		r:           rand.New(rand.NewSource(int64(rand.Intn(1e9)))),
	}
}

func (mc *MarkovChain) Train(states []string) {
	for i := 0; i < len(states)-1; i++ {
		current := states[i]
		next := states[i+1]

		if mc.transitions[current] == nil {
			mc.transitions[current] = make(map[string]int)
		}
		mc.transitions[current][next]++
	}
}

func (mc *MarkovChain) Generate(initial string, n int) []string {
	result := make([]string, n)
	current := initial
	result[0] = current

	for i := 1; i < n; i++ {
		current = mc.NextState(current)
		if current == "" {
			break
		}
		result[i] = current
	}

	return result
}

func (mc *MarkovChain) NextState(current string) string {
	transitions, ok := mc.transitions[current]
	if !ok || len(transitions) == 0 {
		return ""
	}

	// Build weighted list
	total := 0
	for _, count := range transitions {
		total += count
	}

	r := mc.r.Intn(total)
	cumulative := 0
	for next, count := range transitions {
		cumulative += count
		if r < cumulative {
			return next
		}
	}

	// Fallback (shouldn't happen)
	for next := range transitions {
		return next
	}

	return ""
}

func (mc *MarkovChain) StationaryDistribution(steps int) map[string]float64 {
	// Find any starting state
	var initial string
	for state := range mc.transitions {
		initial = state
		break
	}

	if initial == "" {
		return make(map[string]float64)
	}

	counts := make(map[string]int)
	current := initial
	for i := 0; i < steps; i++ {
		counts[current]++
		current = mc.NextState(current)
		if current == "" {
			break
		}
	}

	// Convert to probabilities
	dist := make(map[string]float64)
	for state, count := range counts {
		dist[state] = float64(count) / float64(steps)
	}

	return dist
}

var _ = rand.Intn`,
  hints: [
    'Train: Loop through adjacent pairs of states. For each pair (current, next), increment transitions[current][next].',
    'Generate: Start with initial state, loop n times. Each iteration, call NextState to get the next state, append to result.',
    'NextState: Get the map of next states. Pick one at random weighted by count (use cumulative sum).',
    'StationaryDistribution: Generate a long random walk (e.g., 1000+ steps). Count how many times each state appears. Divide counts by total steps.'
  ],
}

export default exercise
