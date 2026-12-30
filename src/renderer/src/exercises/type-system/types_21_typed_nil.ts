import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'types_21_typed_nil',
  title: 'The Typed Nil Trap',
  category: 'Type System',
  subcategory: 'Interfaces',
  difficulty: 'beginner',
  order: 10.5,
  description: `An interface value holds two things: a **concrete type** and a **value**. It equals \`nil\` only when **both** are empty.

\`\`\`
var p *MyError = nil
var err error = p

p == nil   // true
err == nil // false: err holds type *MyError with a nil value
\`\`\`

This bites when a function with an \`error\` result returns a nil pointer variable: the caller sees a non-nil error although nothing went wrong. The fix is to return the literal \`nil\` on success, and to check a concrete pointer **before** putting it into an interface.

**Your task:** fix \`Validate\` and \`Register\`, then write \`IsNilFieldError\`, which detects the trap.`,
  code: `package main

// FieldError describes an invalid field.
type FieldError struct {
	Field string
}

func (e *FieldError) Error() string { return "invalid " + e.Field }

// Validate returns a *FieldError for an empty name, and no error otherwise.
func Validate(name string) error {
	// TODO: fix the bug
	var problem *FieldError
	if name == "" {
		problem = &FieldError{Field: "name"}
	}
	return problem
}

func checkAge(age int) *FieldError {
	if age < 0 {
		return &FieldError{Field: "age"}
	}
	return nil
}

// Register returns a *FieldError for a negative age, and no error otherwise.
// Keep using checkAge.
func Register(age int) error {
	// TODO: fix the bug
	return checkAge(age)
}

// IsNilFieldError reports whether err is a non-nil interface
// that holds a nil *FieldError.
func IsNilFieldError(err error) bool {
	// TODO: use a type assertion
	return false
}`,
  testCode: `package main

import (
	"errors"
	"testing"
)

func TestValidate(t *testing.T) {
	if err := Validate("ana"); err != nil {
		t.Errorf("Validate(ana): err != nil (type %T), want nil", err)
	}
	var fe *FieldError
	if err := Validate(""); !errors.As(err, &fe) || fe.Field != "name" {
		t.Errorf("Validate(empty) = %v, want a FieldError for name", err)
	}
}

func TestRegister(t *testing.T) {
	if err := Register(30); err != nil {
		t.Errorf("Register(30): err != nil (type %T), want nil", err)
	}
	var fe *FieldError
	if err := Register(-1); !errors.As(err, &fe) || fe.Field != "age" {
		t.Errorf("Register(-1) = %v, want a FieldError for age", err)
	}
}

func TestIsNilFieldError(t *testing.T) {
	var p *FieldError
	if !IsNilFieldError(p) {
		t.Error("a nil *FieldError inside an error should be detected")
	}
	if IsNilFieldError(nil) {
		t.Error("a plain nil error holds no type")
	}
	if IsNilFieldError(&FieldError{Field: "x"}) {
		t.Error("a real FieldError is not nil")
	}
	if IsNilFieldError(errors.New("other")) {
		t.Error("another error type is not a nil FieldError")
	}
}`,
  solution: `package main

type FieldError struct {
	Field string
}

func (e *FieldError) Error() string { return "invalid " + e.Field }

func Validate(name string) error {
	if name == "" {
		return &FieldError{Field: "name"}
	}
	return nil
}

func checkAge(age int) *FieldError {
	if age < 0 {
		return &FieldError{Field: "age"}
	}
	return nil
}

func Register(age int) error {
	if problem := checkAge(age); problem != nil {
		return problem
	}
	return nil
}

func IsNilFieldError(err error) bool {
	p, ok := err.(*FieldError)
	return ok && p == nil
}`,
  hints: [
    'Returning a nil pointer as an error does not produce a nil error.',
    'Return the literal nil on success. With checkAge, store the pointer and test it before returning it.',
    'The comma-ok form of a type assertion tells you the type matched; then compare the pointer itself to nil.'
  ],
}

export default exercise
