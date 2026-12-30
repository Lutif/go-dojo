import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'basics_36_nil_gotchas',
  title: 'Nil Maps and Nil Slices',
  category: 'Basics',
  subcategory: 'Collections',
  difficulty: 'beginner',
  order: 32.5,
  description: `The zero value of a slice or a map is \`nil\`, but the two behave differently.

A **nil slice** is fully usable: \`len\` is 0, ranging runs zero times, and \`append\` allocates an array for you.

A **nil map** can be read (you get the zero value) and ranged over, but **writing to it panics**. Create it with \`make\` or a literal first.

\`\`\`
var s []int
s = append(s, 1) // fine

var m map[string]int
_ = m["a"]       // fine: 0
m["a"] = 1       // panic: assignment to entry in nil map
m = make(map[string]int)
m["a"] = 1       // fine
\`\`\`

A function that may create a map must **return** it: assigning to the parameter does not change the caller's variable.

**Your task:** complete \`Evens\`, \`AddScore\`, and \`GroupByLength\`.`,
  code: `package main

// Evens returns the even numbers from nums.
// When there are none, it returns a nil slice.
func Evens(nums []int) []int {
	// TODO
	return nil
}

// AddScore adds points to name's score and returns the map.
// scores may be nil.
func AddScore(scores map[string]int, name string, points int) map[string]int {
	// TODO
	return scores
}

// GroupByLength groups words by their length in bytes, keeping their order.
func GroupByLength(words []string) map[int][]string {
	// TODO
	return nil
}`,
  testCode: `package main

import (
	"reflect"
	"testing"
)

func TestEvens(t *testing.T) {
	if got := Evens([]int{1, 2, 3, 4}); !reflect.DeepEqual(got, []int{2, 4}) {
		t.Errorf("Evens = %v, want [2 4]", got)
	}
	if got := Evens([]int{1, 3}); got != nil {
		t.Errorf("Evens(odds) = %#v, want a nil slice", got)
	}
	if got := Evens(nil); got != nil {
		t.Errorf("Evens(nil) = %#v, want a nil slice", got)
	}
}

func TestAddScore(t *testing.T) {
	got := AddScore(nil, "ana", 5)
	if got["ana"] != 5 {
		t.Errorf("AddScore(nil, ana, 5) = %v, want ana:5", got)
	}
	scores := map[string]int{"bo": 2}
	AddScore(scores, "bo", 3)
	if scores["bo"] != 5 {
		t.Errorf("an existing map must be updated, got %v", scores)
	}
}

func TestGroupByLength(t *testing.T) {
	got := GroupByLength([]string{"go", "c", "is", "fun"})
	want := map[int][]string{1: {"c"}, 2: {"go", "is"}, 3: {"fun"}}
	if !reflect.DeepEqual(got, want) {
		t.Errorf("GroupByLength = %v, want %v", got, want)
	}
	empty := GroupByLength(nil)
	if empty == nil || len(empty) != 0 {
		t.Errorf("GroupByLength(nil) = %#v, want an empty, non-nil map", empty)
	}
}`,
  solution: `package main

func Evens(nums []int) []int {
	var result []int
	for _, n := range nums {
		if n%2 == 0 {
			result = append(result, n)
		}
	}
	return result
}

func AddScore(scores map[string]int, name string, points int) map[string]int {
	if scores == nil {
		scores = make(map[string]int)
	}
	scores[name] += points
	return scores
}

func GroupByLength(words []string) map[int][]string {
	groups := make(map[int][]string)
	for _, w := range words {
		groups[len(w)] = append(groups[len(w)], w)
	}
	return groups
}`,
  hints: [
    'Declare the result with var and let append do the allocating.',
    'Compare a map to nil before writing to it, and make one if needed.',
    'Appending to a missing map entry works, because the value read is a nil slice. The map itself still has to exist.'
  ],
}

export default exercise
