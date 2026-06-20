import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'patterns_34_proxy',
  title: 'Proxy Pattern',
  category: 'Patterns',
  subcategory: 'Structural',
  difficulty: 'intermediate',
  order: 34,
  description: `The proxy pattern provides a surrogate or placeholder for another object to control access to it. It can defer expensive operations (lazy loading), log access, enforce permissions, or cache results.

\`\`\`go
type Subject interface {
    Request() string
}

type Proxy struct {
    realObject *RealSubject
}

func (p *Proxy) Request() string {
    // Control access to realObject
    return p.realObject.Request()
}
\`\`\`

Your task: implement a database proxy with lazy loading:

1. Define a \`Database\` interface with \`Query(sql string) string\` method
2. Implement \`RealDatabase\` struct:
   - Connected() bool - simulates connection status
   - Query(sql string) string - returns "Result: <sql>"
3. Implement \`DatabaseProxy\` struct:
   - db *RealDatabase
   - connected bool
   - Connect() error - attempts connection (returns nil if successful)
   - Query(sql string) string - returns error message if not connected
4. Proxy should only allow Query if connected
5. Track the number of connections made with a package-level variable`,
  code: `package main

import (
	"errors"
	"fmt"
)

var connectionCount int

// TODO: Define Database interface with Query(sql string) string

// TODO: Implement RealDatabase struct with Connected() and Query() methods

// TODO: Implement DatabaseProxy struct with db and connected fields

// TODO: Implement DatabaseProxy.Connect() - returns error if can't connect

// TODO: Implement DatabaseProxy.Query() - checks connected status first

func main() {
	db := &RealDatabase{}
	proxy := &DatabaseProxy{db: db}

	// Query without connection
	result := proxy.Query("SELECT * FROM users")
	fmt.Println(result)

	// Connect
	if err := proxy.Connect(); err != nil {
		fmt.Println("Connection failed:", err)
	} else {
		fmt.Println("Connected successfully")
	}

	// Query with connection
	result = proxy.Query("SELECT * FROM users")
	fmt.Println(result)

	fmt.Printf("Total connections: %d\\n", connectionCount)
}`,
  testCode: `package main

import (
	"strings"
	"testing"
)

func TestProxyBlocksUnconnectedQuery(t *testing.T) {
	db := &RealDatabase{}
	proxy := &DatabaseProxy{db: db}

	result := proxy.Query("SELECT * FROM users")

	if !strings.Contains(result, "not connected") && !strings.Contains(result, "error") {
		t.Errorf("Expected error message, got %q", result)
	}
}

func TestProxyAllowsConnectedQuery(t *testing.T) {
	db := &RealDatabase{}
	proxy := &DatabaseProxy{db: db}

	proxy.Connect()
	result := proxy.Query("SELECT * FROM users")

	if !strings.Contains(result, "Result") {
		t.Errorf("Expected query result, got %q", result)
	}
	if !strings.Contains(result, "SELECT") {
		t.Errorf("Expected SQL in result, got %q", result)
	}
}

func TestProxyConnection(t *testing.T) {
	db := &RealDatabase{}
	proxy := &DatabaseProxy{db: db}

	if proxy.db == nil {
		t.Errorf("Expected db to not be nil")
	}

	err := proxy.Connect()
	if err != nil {
		t.Errorf("Expected no error, got %v", err)
	}
}

func TestMultipleQueries(t *testing.T) {
	db := &RealDatabase{}
	proxy := &DatabaseProxy{db: db}

	proxy.Connect()

	result1 := proxy.Query("SELECT * FROM users")
	result2 := proxy.Query("SELECT * FROM products")

	if !strings.Contains(result1, "users") {
		t.Errorf("Query 1 missing SQL, got %q", result1)
	}
	if !strings.Contains(result2, "products") {
		t.Errorf("Query 2 missing SQL, got %q", result2)
	}
}`,
  solution: `package main

import (
	"errors"
	"fmt"
)

var connectionCount int

type Database interface {
	Query(sql string) string
}

type RealDatabase struct{}

func (r *RealDatabase) Connected() bool {
	return true
}

func (r *RealDatabase) Query(sql string) string {
	return "Result: " + sql
}

type DatabaseProxy struct {
	db        *RealDatabase
	connected bool
}

func (p *DatabaseProxy) Connect() error {
	if p.db == nil {
		return errors.New("database is nil")
	}
	connectionCount++
	p.connected = true
	return nil
}

func (p *DatabaseProxy) Query(sql string) string {
	if !p.connected {
		return "Error: not connected to database"
	}
	return p.db.Query(sql)
}

func main() {
	db := &RealDatabase{}
	proxy := &DatabaseProxy{db: db}

	result := proxy.Query("SELECT * FROM users")
	fmt.Println(result)

	if err := proxy.Connect(); err != nil {
		fmt.Println("Connection failed:", err)
	} else {
		fmt.Println("Connected successfully")
	}

	result = proxy.Query("SELECT * FROM users")
	fmt.Println(result)

	fmt.Printf("Total connections: %d\n", connectionCount)
}`,
  hints: [
    'The proxy intercepts calls and can decide whether to forward them to the real object.',
    'Proxy maintains state (connected) that controls access to the real database.',
    'The package-level connectionCount tracks how many times Connect() was called.',
    'Query should check the connected status before delegating to the real database.',
  ],
}

export default exercise
