import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_22_context_values',
  title: 'Context Values',
  category: 'Concurrency',
  subcategory: 'Context',
  difficulty: 'intermediate',
  order: 22,
  description: `Every HTTP request at a company like Stripe carries a trace ID — a unique string that follows the request through dozens of microservices so engineers can debug issues end-to-end. How do you pass that ID through 15 layers of function calls without adding a parameter to every single function signature? \`context.WithValue\`.

\`context.WithValue\` attaches **request-scoped data** to a context. The value travels with the context through your entire call chain, available to any function that receives the context:

\`\`\`go
type contextKey struct{}

func WithTraceID(ctx context.Context, id string) context.Context {
    return context.WithValue(ctx, contextKey{}, id)
}

func GetTraceID(ctx context.Context) string {
    id, ok := ctx.Value(contextKey{}).(string)
    if !ok {
        return ""
    }
    return id
}
\`\`\`

**Important rules:**
- Use **unexported struct types** as keys (not strings!) to avoid collisions between packages
- Context values are for **cross-cutting concerns** only — request IDs, auth tokens, trace spans
- Do NOT use context values as a replacement for function parameters. If a function needs data to do its job, make it an explicit parameter

**Your task:** Build a mini request-context system with \`WithRequestID\`, \`GetRequestID\`, \`WithUser\`, \`GetUser\`, and a \`FormatLog\` function that assembles a log line from whatever context values are present.`,
  code: `package main

import "context"

// TODO: Define unexported key types for request ID and user.
// Use separate struct types so they don't collide.
// Example: type requestIDKey struct{}

// WithRequestID attaches a request ID to the context.
func WithRequestID(ctx context.Context, id string) context.Context {
	// TODO
	return ctx
}

// GetRequestID retrieves the request ID from the context.
// Returns "" if not set.
func GetRequestID(ctx context.Context) string {
	// TODO
	return ""
}

// WithUser attaches a user string to the context.
func WithUser(ctx context.Context, user string) context.Context {
	// TODO
	return ctx
}

// GetUser retrieves the user from the context.
// Returns "" if not set.
func GetUser(ctx context.Context) string {
	// TODO
	return ""
}

// FormatLog formats a log message using context values.
// Format: "[requestID] user: msg"
// If no requestID, omit the brackets entirely.
// If no user, omit "user: ".
// Examples:
//   "[req-123] alice: hello"
//   "alice: hello"         (no request ID)
//   "[req-123] hello"      (no user)
//   "hello"                (neither)
func FormatLog(ctx context.Context, msg string) string {
	// TODO
	return msg
}

var _ = context.Background`,
  testCode: `package main

import (
	"context"
	"testing"
)

func TestRequestID(t *testing.T) {
	ctx := WithRequestID(context.Background(), "req-abc")
	got := GetRequestID(ctx)
	if got != "req-abc" {
		t.Errorf("got %q, want %q", got, "req-abc")
	}
}

func TestRequestIDMissing(t *testing.T) {
	ctx := context.Background()
	got := GetRequestID(ctx)
	if got != "" {
		t.Errorf("got %q, want empty string", got)
	}
}

func TestUser(t *testing.T) {
	ctx := WithUser(context.Background(), "alice")
	got := GetUser(ctx)
	if got != "alice" {
		t.Errorf("got %q, want %q", got, "alice")
	}
}

func TestUserMissing(t *testing.T) {
	ctx := context.Background()
	got := GetUser(ctx)
	if got != "" {
		t.Errorf("got %q, want empty string", got)
	}
}

func TestBothValues(t *testing.T) {
	ctx := context.Background()
	ctx = WithRequestID(ctx, "req-1")
	ctx = WithUser(ctx, "bob")

	if got := GetRequestID(ctx); got != "req-1" {
		t.Errorf("request ID = %q, want %q", got, "req-1")
	}
	if got := GetUser(ctx); got != "bob" {
		t.Errorf("user = %q, want %q", got, "bob")
	}
}

func TestFormatLogBoth(t *testing.T) {
	ctx := context.Background()
	ctx = WithRequestID(ctx, "req-123")
	ctx = WithUser(ctx, "alice")

	got := FormatLog(ctx, "hello")
	want := "[req-123] alice: hello"
	if got != want {
		t.Errorf("got %q, want %q", got, want)
	}
}

func TestFormatLogNoRequestID(t *testing.T) {
	ctx := WithUser(context.Background(), "alice")

	got := FormatLog(ctx, "hello")
	want := "alice: hello"
	if got != want {
		t.Errorf("got %q, want %q", got, want)
	}
}

func TestFormatLogNoUser(t *testing.T) {
	ctx := WithRequestID(context.Background(), "req-123")

	got := FormatLog(ctx, "hello")
	want := "[req-123] hello"
	if got != want {
		t.Errorf("got %q, want %q", got, want)
	}
}

func TestFormatLogNoContext(t *testing.T) {
	ctx := context.Background()

	got := FormatLog(ctx, "hello")
	want := "hello"
	if got != want {
		t.Errorf("got %q, want %q", got, want)
	}
}`,
  solution: `package main

import "context"

type requestIDKey struct{}
type userKey struct{}

func WithRequestID(ctx context.Context, id string) context.Context {
	return context.WithValue(ctx, requestIDKey{}, id)
}

func GetRequestID(ctx context.Context) string {
	id, ok := ctx.Value(requestIDKey{}).(string)
	if !ok {
		return ""
	}
	return id
}

func WithUser(ctx context.Context, user string) context.Context {
	return context.WithValue(ctx, userKey{}, user)
}

func GetUser(ctx context.Context) string {
	u, ok := ctx.Value(userKey{}).(string)
	if !ok {
		return ""
	}
	return u
}

func FormatLog(ctx context.Context, msg string) string {
	reqID := GetRequestID(ctx)
	user := GetUser(ctx)

	result := ""
	if reqID != "" {
		result += "[" + reqID + "] "
	}
	if user != "" {
		result += user + ": "
	}
	result += msg
	return result
}

var _ = context.Background`,
  hints: [
    'Define two unexported struct types (e.g., `type requestIDKey struct{}` and `type userKey struct{}`). Use instances of these as keys in context.WithValue.',
    'GetRequestID/GetUser: use a type assertion like `ctx.Value(requestIDKey{}).(string)` with the comma-ok pattern. If ok is false, return "".',
    'FormatLog: call GetRequestID and GetUser, then build the string conditionally — prepend "[id] " if ID exists, prepend "user: " if user exists.',
  ],
}

export default exercise
