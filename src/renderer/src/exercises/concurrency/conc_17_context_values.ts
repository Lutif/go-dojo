import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_17_context_values',
  title: 'Context Values',
  category: 'Concurrency',
  subcategory: 'Context',
  difficulty: 'intermediate',
  order: 22,
  description: `Every HTTP request at a company like Stripe gets a unique ID — something like \`req_abc123\`. When that request touches 15 different services, they all log that ID so engineers can trace a single request through the entire system. But how do you thread that ID through 20 function calls without adding a \`requestID string\` parameter to every single one?

\`context.WithValue\` lets you attach key-value pairs to a context that flow through the entire call chain invisibly:

\`\`\`go
ctx = context.WithValue(ctx, myKey{}, "req_abc123")
// ... 10 function calls later ...
id := ctx.Value(myKey{}).(string) // "req_abc123"
\`\`\`

**BIG WARNING:** context values are NOT a general-purpose data store. They're for **cross-cutting concerns only** — request IDs, auth tokens, trace spans. If a function needs data to do its job, pass it as a regular parameter. Context values are for metadata that flows alongside the work.

The key type should be an **unexported struct** to avoid collisions between packages. Two packages using \`"userID"\` as a string key would clobber each other. An unexported struct type is unique to your package:

\`\`\`go
type requestIDKey struct{}  // unexported — only this package can use it
ctx = context.WithValue(ctx, requestIDKey{}, "abc123")
\`\`\`

**Your task:** Build helper functions for attaching and extracting request metadata from context, then use them to format structured log messages.`,
  code: `package main

import (
	"context"
	"fmt"
)

// Define unexported key types to avoid collisions between packages.
type requestIDKey struct{}
type userKey struct{}

// WithRequestID returns a new context with the given request ID attached.
func WithRequestID(ctx context.Context, id string) context.Context {
	// TODO: Use context.WithValue with requestIDKey{}
	return ctx
}

// GetRequestID extracts the request ID from context.
// Returns ("", false) if not set.
func GetRequestID(ctx context.Context) (string, bool) {
	// TODO: Use ctx.Value with type assertion
	return "", false
}

// WithUser returns a new context with the given username attached.
func WithUser(ctx context.Context, username string) context.Context {
	// TODO: Use context.WithValue with userKey{}
	return ctx
}

// GetUser extracts the username from context.
// Returns ("", false) if not set.
func GetUser(ctx context.Context) (string, bool) {
	// TODO
	return "", false
}

// FormatLog creates a structured log message using context metadata.
// Format: "[req-id] user: message"
// If no request ID: "[unknown] user: message"
// If no user: "[req-id] anonymous: message"
func FormatLog(ctx context.Context, message string) string {
	// TODO: Extract request ID and user, apply defaults, format
	return ""
}

var _ = fmt.Sprintf`,
  testCode: `package main

import (
	"context"
	"testing"
)

func TestWithRequestID(t *testing.T) {
	ctx := WithRequestID(context.Background(), "abc-123")
	id, ok := GetRequestID(ctx)
	if !ok || id != "abc-123" {
		t.Errorf("GetRequestID = (%q, %v), want (abc-123, true)", id, ok)
	}
}

func TestGetRequestIDMissing(t *testing.T) {
	ctx := context.Background()
	_, ok := GetRequestID(ctx)
	if ok {
		t.Error("should return false when not set")
	}
}

func TestWithUser(t *testing.T) {
	ctx := WithUser(context.Background(), "alice")
	user, ok := GetUser(ctx)
	if !ok || user != "alice" {
		t.Errorf("GetUser = (%q, %v), want (alice, true)", user, ok)
	}
}

func TestGetUserMissing(t *testing.T) {
	_, ok := GetUser(context.Background())
	if ok {
		t.Error("should return false when not set")
	}
}

func TestContextValuesStack(t *testing.T) {
	ctx := context.Background()
	ctx = WithRequestID(ctx, "req-1")
	ctx = WithUser(ctx, "bob")

	id, _ := GetRequestID(ctx)
	user, _ := GetUser(ctx)
	if id != "req-1" || user != "bob" {
		t.Errorf("got id=%q user=%q", id, user)
	}
}

func TestValuesInheritThroughCancel(t *testing.T) {
	ctx := WithRequestID(context.Background(), "req-99")
	ctx = WithUser(ctx, "carol")
	child, cancel := context.WithCancel(ctx)
	defer cancel()

	id, _ := GetRequestID(child)
	user, _ := GetUser(child)
	if id != "req-99" || user != "carol" {
		t.Errorf("child context lost values: id=%q user=%q", id, user)
	}
}

func TestFormatLogFull(t *testing.T) {
	ctx := WithRequestID(context.Background(), "req-42")
	ctx = WithUser(ctx, "alice")
	got := FormatLog(ctx, "hello")
	want := "[req-42] alice: hello"
	if got != want {
		t.Errorf("got %q, want %q", got, want)
	}
}

func TestFormatLogEmpty(t *testing.T) {
	ctx := context.Background()
	got := FormatLog(ctx, "hello")
	want := "[unknown] anonymous: hello"
	if got != want {
		t.Errorf("got %q, want %q", got, want)
	}
}

func TestFormatLogPartialRequestID(t *testing.T) {
	ctx := WithRequestID(context.Background(), "req-1")
	got := FormatLog(ctx, "test")
	want := "[req-1] anonymous: test"
	if got != want {
		t.Errorf("got %q, want %q", got, want)
	}
}

func TestFormatLogPartialUser(t *testing.T) {
	ctx := WithUser(context.Background(), "bob")
	got := FormatLog(ctx, "test")
	want := "[unknown] bob: test"
	if got != want {
		t.Errorf("got %q, want %q", got, want)
	}
}`,
  solution: `package main

import (
	"context"
	"fmt"
)

type requestIDKey struct{}
type userKey struct{}

func WithRequestID(ctx context.Context, id string) context.Context {
	return context.WithValue(ctx, requestIDKey{}, id)
}

func GetRequestID(ctx context.Context) (string, bool) {
	id, ok := ctx.Value(requestIDKey{}).(string)
	return id, ok
}

func WithUser(ctx context.Context, username string) context.Context {
	return context.WithValue(ctx, userKey{}, username)
}

func GetUser(ctx context.Context) (string, bool) {
	user, ok := ctx.Value(userKey{}).(string)
	return user, ok
}

func FormatLog(ctx context.Context, message string) string {
	id, ok := GetRequestID(ctx)
	if !ok {
		id = "unknown"
	}
	user, ok := GetUser(ctx)
	if !ok {
		user = "anonymous"
	}
	return fmt.Sprintf("[%s] %s: %s", id, user, message)
}`,
  hints: [
    'Use context.WithValue(ctx, requestIDKey{}, id) — the unexported struct key type prevents collisions with other packages using context values.',
    'To extract a value: val, ok := ctx.Value(requestIDKey{}).(string). The comma-ok type assertion safely handles the case where the value was never set (ok will be false).',
    'FormatLog: call GetRequestID and GetUser, substitute "unknown" and "anonymous" as defaults, then use fmt.Sprintf("[%s] %s: %s", id, user, message).',
  ],
}

export default exercise
