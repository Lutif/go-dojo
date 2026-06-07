# stdlib_01_fmt Exercise Improvements

## Overview
Rewrote `stdlib_01_fmt` to match Chapter 4 (Concurrency) quality standards. This document shows before/after and explains the reasoning.

---

## Before → After

### Functions (5 trivial → 3 progressive)

**BEFORE:**
```
FormatPerson     (1 line: fmt.Sprintf)
FormatPrice      (1 line: fmt.Sprintf)
FormatHex        (1 line: fmt.Sprintf)
FormatTable      (simple iteration)
TypeName         (1 line: fmt.Sprintf)
```

**AFTER:**
```
FormatPerson     (warm-up: basic %s, %d)
FormatMetrics    (intermediate: multiple verbs, different precisions, %% escape)
FormatAlignedTable (advanced: padding, iteration, joining, real-world alignment)
```

**Why:** Each function now teaches something distinct. FormatMetrics combines verbs; FormatAlignedTable teaches that padding makes data *readable*.

---

### Description

**BEFORE:**
> "The fmt package handles formatted I/O. Key functions: ... Your task: master fmt formatting verbs."

**AFTER:**
> "Imagine you're building a dashboard. A user's age displays as `30`, a price as `$9.5`, a timestamp as `1234567890`. It's technically correct but looks unprofessional... This is what `fmt` solves: turning raw values into **readable, consistent output**. It's not decoration — it's clarity."

**Why:** Opens with a real problem (professional UI), explains the why (clarity matters), teaches mental model (verb + modifier pattern). Grounded in reality, not syntax.

---

### Comments

**BEFORE:**
```go
// FormatPerson returns "Name: <name>, Age: <age>"
// Teaches: %s for strings, %d for integers
// Example: FormatPerson("Alice", 30) → "Name: Alice, Age: 30"
```

**AFTER:**
```go
// FormatPerson returns "Name: <name>, Age: <age>".
// Example: FormatPerson("Alice", 30) → "Name: Alice, Age: 30"
```

**Why:** "Teaches:" is fluff (obvious from what you're doing). Example clarifies the format. Removed noise.

---

### Hints

**BEFORE:**
```
FormatPrice: use %.2f for 2 decimal places: fmt.Sprintf("$%.2f", price)
```

**AFTER:**
```
FormatMetrics: The precision modifier (%.1f) controls decimal places. For integer percent, use %d%% (note: %% escapes to literal %).
```

**Why:** BEFORE was a recipe (tells the answer). AFTER teaches the concept (%% escaping) and pattern (precision modifier). Also targets the specific gotcha (literal %).

---

### Tests

**BEFORE:**
- Single test per function (happy path only)
- No edge cases

**AFTER:**
- Multiple test cases per function
- Edge cases: zero age, zero humidity, negative temperature
- Rounding verification (23.47 → 23.5, not 23.4)
- Alignment verification (long vs short names align properly)
- Empty input test

**Example: FormatMetrics tests now verify**
```go
{23.47, 65, 1013.25, []string{"Temp: 23.5", ...}}  // rounding: 23.47 → 23.5
{-5.5, 100, 950.99, []string{"Temp: -5.5", ...}}   // negative: works correctly
{0.0, 0, 1000.0, []string{"Temp: 0.0", ...}}       // zero values: works correctly
```

---

## Scorecard Evaluation

| Dimension | Score | Why |
|-----------|-------|-----|
| **Narrative & Grounding** | 3/3 | Opens with real dashboard problem, explains why formatting matters |
| **Design & Progression** | 3/3 | 3 functions, clear warm-up → intermediate → advanced |
| **Test Coverage** | 3/3 | Edge cases reveal learning (rounding, alignment, zero values) |
| **Hints** | 3/3 | Guide without spoiling, teach concepts not recipes |
| **Comments** | 3/3 | Only essential context, no fluff |
| **Learning Depth** | 3/3 | Requires understanding, not syntax lookup |
| **TOTAL** | **18/18** | **Excellent** |

---

## Key Learning Principles Applied

✅ **Real-world motivation** — Dashboard example explains why formatting matters  
✅ **Progressive complexity** — Warm-up (basic verbs) → intermediate (multiple verbs) → advanced (padding+alignment)  
✅ **Multiple functions** — Each tests a different angle of formatting  
✅ **Edge case tests** — Rounding, negative numbers, zero values reveal subtleties  
✅ **Targeted hints** — Guide toward concepts (%% escaping, precision modifiers), not solutions  
✅ **Lean comments** — Only explain what the signature doesn't reveal  
✅ **Learning depth** — Can't just syntax-lookup; must understand why precision and padding matter  

---

## Template for Applying to Other stdlib Exercises

This exercise demonstrates the pattern. Apply to other stdlib exercises:

1. **Open with real-world problem** (not feature list)
2. **Use 3 functions** testing different angles (not 5 trivial ones)
3. **Add edge case tests** that reveal gotchas
4. **Trim comments** to essential context only
5. **Improve hints** to teach concepts, not provide recipes
6. **Explain the why** (why does this matter for learning Go?)

See `EXERCISE_SCORECARD.md` for the evaluation framework.
