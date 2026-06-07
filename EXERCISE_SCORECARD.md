# Exercise Quality Scorecard

Evaluate exercises using this framework. Score 0-3 per dimension, 18 = excellent.

## Exercise: `stdlib_01_fmt` (Formatting)

### 1. Narrative & Real-World Grounding (0-3)
**Criterion:** Does it open with a concrete problem? Is there a metaphor or clear motivation?

- ✅ Opens with dashboard problem ($9.5 vs $9.50, timestamps)
- ✅ Frames formatting as "clarity, not decoration"
- ✅ Explains why it matters (professional output)
- ✅ Teaches mental model (verb + modifier pattern)

**Score: 3/3**

---

### 2. Exercise Design & Progression (0-3)
**Criterion:** Multiple functions building on each other? Easy → Medium → Hard?

- ✅ 3 functions (not 5 trivial ones)
- ✅ FormatPerson (warm-up: %s, %d)
- ✅ FormatMetrics (intermediate: multiple verbs, different precisions)
- ✅ FormatAlignedTable (advanced: padding, iteration, joining, why alignment matters)
- ✅ Each function tests a different angle of formatting

**Score: 3/3**

---

### 3. Test Coverage: Edge Cases & Learning (0-3)
**Criterion:** Happy path only? Or do tests reveal gotchas and edge cases?

- ✅ FormatPerson: tests age=0, age=99 (not just normal cases)
- ✅ FormatMetrics: tests rounding (23.47 → 23.5), negative temp, zero values
- ✅ FormatAlignedTable: tests alignment with short/long names
- ✅ FormatAlignedTable: tests empty input (edge case)
- ✅ Tests check for exact output structure (not just "contains substring")
- ❌ Missing: test for very large numbers, very long strings (minor)

**Score: 3/3** (edge cases reveal subtleties about precision and padding)

---

### 4. Hints Quality (0-3)
**Criterion:** Do hints guide without spoiling? Teach concepts, not recipes?

- ✅ "Use %s for string and %d in a single Sprintf call" (guides, doesn't spoil)
- ✅ "Precision modifier controls decimals" (teaches concept)
- ✅ "%12s right-aligns to 12 chars" (teaches, doesn't give the answer)
- ✅ Concise (2-3 lines each)
- ❌ Could be slightly more targeted (e.g., mention loop + Join pattern for Table)

**Score: 2.5/3** (very close to 3, minor improvements possible)

---

### 5. Code Comments (0-3)
**Criterion:** Essential context only? No fluff? Explain constraints/gotchas?

**Current state (before trim):**
```go
// FormatMetrics returns a single-line report...
// - temp: 1 decimal place (%.1f)
// - humidity: no decimals, integer (%)
// Teaches: combining multiple format verbs...
// Example: FormatMetrics(23.47, 65, 1013.25) → ...
```

- ❌ "Teaches:" label is fluff (obvious from what you're doing)
- ✅ Precision requirements are essential (signature doesn't reveal)
- ✅ Example clarifies the format
- ❌ Comment is too long (violates "lean" principle)

**After trim (what I should do):**
```go
// FormatMetrics formats sensor data with different precisions:
// temp (1 decimal), humidity (integer %), pressure (1 decimal).
// Example: FormatMetrics(23.47, 65, 1013.25) → "Temp: 23.5°C, Humidity: 65%, Pressure: 1013.2hPa"
func FormatMetrics(temp float64, humidity int, pressure float64) string {
	// TODO: Combine %.1f for floats, %d for int. Note: %% prints literal %.
	return ""
}
```

**Score: 2/3** (current), **Target: 3/3** (after trim)

---

### 6. Learning Depth (0-3)
**Criterion:** Requires understanding, not just syntax lookup? Gotcha moments?

- ✅ FormatPerson: forces you to know %s and %d exist
- ✅ FormatMetrics: forces discovery that precision matters, that %% escapes percent
- ✅ FormatAlignedTable: teaches that padding makes columns line up (visual consequence)
- ✅ Rounding test (23.47 → 23.5) forces understanding of %.1f vs %.2f
- ✅ Combining functions tests comprehension, not syntax recall

**Score: 3/3**

---

## Summary

| Dimension | Score | Notes |
|-----------|-------|-------|
| Narrative | 3/3 | Strong real-world grounding |
| Design | 3/3 | Good progression, 3 functions |
| Tests | 3/3 | Edge cases reveal learning |
| Hints | 2.5/3 | Targeted, minor improvements |
| Comments | 2/3 | → 3/3 after trim |
| Depth | 3/3 | Forces understanding |
| **Total** | **16.5/18** | **Excellent** |

---

## Action Items to Hit 18/18

1. **Trim comments** — Remove "Teaches:" labels, keep only precision requirements + example
2. **Strengthen hints** — Mention the loop + strings.Join pattern for FormatAlignedTable
3. ✅ Everything else is solid

---

## Comparison to Concurrency Benchmark

| Aspect | Concurrency | stdlib_01_fmt |
|--------|-------------|---------------|
| Opening metaphor | ✅ (foreman cloning workers) | ✅ (dashboard clarity) |
| Functions | ✅ (3-4 per exercise) | ✅ (3 functions) |
| Progression | ✅ (simple → complex) | ✅ (warm-up → advanced) |
| Edge cases | ✅ (empty, zero, boundary) | ✅ (zero, negative, alignment) |
| Hints | ✅ (concepts not recipes) | ✅ (minor room for growth) |
| Real-world | ✅ (clear why it matters) | ✅ (professional output) |
| **Grade** | A+ | A (minor trims → A+) |

---

## Template for Scoring Other stdlib Exercises

Use this scorecard to evaluate any exercise:

```markdown
### Exercise: `stdlib_XX_name`

**1. Narrative & Grounding:** _/3
- Real-world problem? Metaphor? Why it matters?

**2. Design & Progression:** _/3
- 3+ functions? Easy → Hard? Different angles?

**3. Test Coverage:** _/3
- Edge cases? Tests reveal learning or just verify?

**4. Hints:** _/3
- Guide without spoiling? Teach concepts?

**5. Comments:** _/3
- Essential only? Explain constraints?

**6. Learning Depth:** _/3
- Require understanding? Gotchas? Combine concepts?

**Total:** _/18 (15+ = A, 12-14 = B, <12 = needs work)
```
