import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'patterns_35_mediator',
  title: 'Mediator Pattern',
  category: 'Patterns',
  subcategory: 'Behavioral',
  difficulty: 'intermediate',
  order: 35,
  description: `The mediator pattern defines an object that encapsulates how a set of objects interact. It promotes loose coupling by keeping objects from referring to each other explicitly.

\`\`\`go
type Mediator interface {
    SendMessage(message string, from Colleague)
}

type Colleague struct {
    mediator Mediator
    name     string
}

func (c *Colleague) Send(message string) {
    c.mediator.SendMessage(message, c)
}
\`\`\`

Your task: implement a chat room system:

1. Define a \`Mediator\` interface with \`SendMessage(message string, from *User) string\` method
2. Implement a \`ChatRoom\` struct that implements Mediator:
   - users map[string]*User
   - AddUser(u *User) - adds user to the room
   - SendMessage() - routes messages to appropriate users
3. Implement a \`User\` struct with:
   - name string
   - mediator Mediator
   - Send(recipient, message string) string - sends through mediator
   - Receive(sender, message string) string - returns formatted message
4. ChatRoom.SendMessage() should:
   - Return error if sender not in room
   - Return error if recipient doesn't exist
   - Format message as "sender: message"
   - Return the formatted message`,
  code: `package main

import (
	"fmt"
)

// TODO: Define Mediator interface with SendMessage(message string, from *User) string

// TODO: Implement ChatRoom struct with users map

// TODO: Implement ChatRoom.AddUser(u *User)

// TODO: Implement ChatRoom.SendMessage(message, from, to string) - routes messages

// TODO: Implement User struct with name and mediator

// TODO: Implement User.Send(recipient, message string) string

// TODO: Implement User.Receive(sender, message string) string

func main() {
	room := &ChatRoom{users: make(map[string]*User)}

	alice := &User{name: "Alice", mediator: room}
	bob := &User{name: "Bob", mediator: room}

	room.AddUser(alice)
	room.AddUser(bob)

	message := alice.Send("Bob", "Hello Bob!")
	fmt.Println(message)

	message = bob.Send("Alice", "Hi Alice!")
	fmt.Println(message)
}`,
  testCode: `package main

import (
	"strings"
	"testing"
)

func TestAddUser(t *testing.T) {
	room := &ChatRoom{users: make(map[string]*User)}
	user := &User{name: "Alice", mediator: room}

	room.AddUser(user)

	if len(room.users) != 1 {
		t.Errorf("Expected 1 user, got %d", len(room.users))
	}
	if room.users["Alice"] == nil {
		t.Errorf("Expected Alice to be in room")
	}
}

func TestSendMessage(t *testing.T) {
	room := &ChatRoom{users: make(map[string]*User)}
	alice := &User{name: "Alice", mediator: room}
	bob := &User{name: "Bob", mediator: room}

	room.AddUser(alice)
	room.AddUser(bob)

	result := alice.Send("Bob", "Hello")

	if !strings.Contains(result, "Alice") {
		t.Errorf("Expected sender name in result, got %q", result)
	}
	if !strings.Contains(result, "Hello") {
		t.Errorf("Expected message in result, got %q", result)
	}
}

func TestSendToNonexistentUser(t *testing.T) {
	room := &ChatRoom{users: make(map[string]*User)}
	alice := &User{name: "Alice", mediator: room}

	room.AddUser(alice)

	result := alice.Send("Unknown", "Hello")

	if !strings.Contains(result, "error") && !strings.Contains(result, "not found") {
		t.Errorf("Expected error message, got %q", result)
	}
}

func TestSendFromNonexistentUser(t *testing.T) {
	room := &ChatRoom{users: make(map[string]*User)}
	bob := &User{name: "Bob", mediator: room}

	alice := &User{name: "Alice", mediator: room}
	room.AddUser(bob)

	result := alice.Send("Bob", "Hello")

	if !strings.Contains(result, "error") && !strings.Contains(result, "not found") {
		t.Errorf("Expected error message, got %q", result)
	}
}

func TestMultipleMessages(t *testing.T) {
	room := &ChatRoom{users: make(map[string]*User)}
	alice := &User{name: "Alice", mediator: room}
	bob := &User{name: "Bob", mediator: room}
	charlie := &User{name: "Charlie", mediator: room}

	room.AddUser(alice)
	room.AddUser(bob)
	room.AddUser(charlie)

	msg1 := alice.Send("Bob", "Hi Bob")
	msg2 := bob.Send("Charlie", "Hi Charlie")

	if !strings.Contains(msg1, "Alice") || !strings.Contains(msg1, "Hi Bob") {
		t.Errorf("Message 1 incorrect: %q", msg1)
	}
	if !strings.Contains(msg2, "Bob") || !strings.Contains(msg2, "Hi Charlie") {
		t.Errorf("Message 2 incorrect: %q", msg2)
	}
}`,
  solution: `package main

import (
	"fmt"
)

type Mediator interface {
	SendMessage(message, from, to string) string
}

type ChatRoom struct {
	users map[string]*User
}

func (c *ChatRoom) AddUser(u *User) {
	c.users[u.name] = u
}

func (c *ChatRoom) SendMessage(message, from, to string) string {
	fromUser, fromExists := c.users[from]
	toUser, toExists := c.users[to]

	if !fromExists {
		return fmt.Sprintf("error: sender %q not found in room", from)
	}
	if !toExists {
		return fmt.Sprintf("error: recipient %q not found in room", to)
	}

	return toUser.Receive(fromUser.name, message)
}

type User struct {
	name     string
	mediator Mediator
}

func (u *User) Send(recipient, message string) string {
	return u.mediator.SendMessage(message, u.name, recipient)
}

func (u *User) Receive(sender, message string) string {
	return sender + ": " + message
}

func main() {
	room := &ChatRoom{users: make(map[string]*User)}

	alice := &User{name: "Alice", mediator: room}
	bob := &User{name: "Bob", mediator: room}

	room.AddUser(alice)
	room.AddUser(bob)

	message := alice.Send("Bob", "Hello Bob!")
	fmt.Println(message)

	message = bob.Send("Alice", "Hi Alice!")
	fmt.Println(message)
}`,
  hints: [
    'The ChatRoom (Mediator) coordinates communication between Users.',
    'Users do not send messages directly to each other; they use the mediator.',
    'ChatRoom maintains a map of users by name for routing.',
    'SendMessage validates that both sender and recipient exist before routing.',
    'User.Receive formats the incoming message with the sender name.',
  ],
}

export default exercise
