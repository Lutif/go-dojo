import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'patterns_26_chain_of_responsibility',
  title: 'Chain of Responsibility Pattern',
  category: 'Patterns',
  subcategory: 'Behavioral',
  difficulty: 'intermediate',
  order: 26,
  description: `The chain of responsibility pattern passes a request along a chain of handlers. Each handler decides to process the request or pass it to the next handler.

\`\`\`go
type Handler interface {
    Process(req Request) error
    SetNext(Handler)
}
\`\`\`

Your task: implement an expense approval system:

1. Define an \`ExpenseRequest\` struct with \`Amount\` (int) and \`Status\` (string) fields
2. Create an \`Approver\` interface with:
   - \`Approve(request *ExpenseRequest) error\`
   - \`SetNext(next Approver)\`
3. Implement three approvers:
   - \`ManagerApprover\` - approves amounts ≤ 1000
   - \`DirectorApprover\` - approves amounts ≤ 10000
   - \`PresidentApprover\` - approves any amount
4. Each approver stores a reference to the next approver
5. If an approver cannot handle the request, they pass it to the next approver
6. If no approver can handle it, return an error
7. Update the \`Status\` field to "Approved by <role>" when approved`,
  code: `package main

import "fmt"

// TODO: Define ExpenseRequest struct with Amount and Status fields

// TODO: Define Approver interface with Approve and SetNext methods

// TODO: Implement ManagerApprover struct with next field
// Approves amounts <= 1000

// TODO: Implement DirectorApprover struct with next field
// Approves amounts <= 10000

// TODO: Implement PresidentApprover struct with next field
// Approves any amount

func main() {
	chain := buildApprovalChain()

	req := &ExpenseRequest{Amount: 5000}
	if err := chain.Approve(req); err != nil {
		fmt.Println("Denied:", err)
	} else {
		fmt.Println("Status:", req.Status)
	}
}

func buildApprovalChain() Approver {
	// TODO: Create and link the chain: Manager -> Director -> President
	// Return the first approver in the chain
	return nil
}`,
  testCode: `package main

import "testing"

func TestManagerApprover(t *testing.T) {
	manager := &ManagerApprover{}
	manager.SetNext(nil)

	req := &ExpenseRequest{Amount: 500}
	err := manager.Approve(req)

	if err != nil {
		t.Errorf("Expected nil error, got %v", err)
	}
	if req.Status != "Approved by Manager" {
		t.Errorf("got %q, want %q", req.Status, "Approved by Manager")
	}
}

func TestManagerDeniesHighAmount(t *testing.T) {
	manager := &ManagerApprover{}
	director := &DirectorApprover{}
	manager.SetNext(director)
	director.SetNext(nil)

	req := &ExpenseRequest{Amount: 1500}
	err := manager.Approve(req)

	if err != nil {
		t.Errorf("Expected nil error, got %v", err)
	}
	if req.Status != "Approved by Director" {
		t.Errorf("got %q, want %q", req.Status, "Approved by Director")
	}
}

func TestChainApproval(t *testing.T) {
	manager := &ManagerApprover{}
	director := &DirectorApprover{}
	president := &PresidentApprover{}

	manager.SetNext(director)
	director.SetNext(president)

	tests := []struct {
		amount   int
		expected string
	}{
		{500, "Approved by Manager"},
		{5000, "Approved by Director"},
		{50000, "Approved by President"},
	}

	for _, tt := range tests {
		req := &ExpenseRequest{Amount: tt.amount}
		err := manager.Approve(req)

		if err != nil {
			t.Errorf("Amount %d: got error %v", tt.amount, err)
		}
		if req.Status != tt.expected {
			t.Errorf("Amount %d: got %q, want %q", tt.amount, req.Status, tt.expected)
		}
	}
}

func TestDenialWhenNoApproverFound(t *testing.T) {
	manager := &ManagerApprover{}
	manager.SetNext(nil)

	req := &ExpenseRequest{Amount: 2000}
	err := manager.Approve(req)

	if err == nil {
		t.Errorf("Expected error, got nil")
	}
}`,
  solution: `package main

import "fmt"

type ExpenseRequest struct {
	Amount int
	Status string
}

type Approver interface {
	Approve(request *ExpenseRequest) error
	SetNext(next Approver)
}

type ManagerApprover struct {
	next Approver
}

func (m *ManagerApprover) SetNext(next Approver) {
	m.next = next
}

func (m *ManagerApprover) Approve(request *ExpenseRequest) error {
	if request.Amount <= 1000 {
		request.Status = "Approved by Manager"
		return nil
	}
	if m.next != nil {
		return m.next.Approve(request)
	}
	return fmt.Errorf("no approver found for amount %d", request.Amount)
}

type DirectorApprover struct {
	next Approver
}

func (d *DirectorApprover) SetNext(next Approver) {
	d.next = next
}

func (d *DirectorApprover) Approve(request *ExpenseRequest) error {
	if request.Amount <= 10000 {
		request.Status = "Approved by Director"
		return nil
	}
	if d.next != nil {
		return d.next.Approve(request)
	}
	return fmt.Errorf("no approver found for amount %d", request.Amount)
}

type PresidentApprover struct {
	next Approver
}

func (p *PresidentApprover) SetNext(next Approver) {
	p.next = next
}

func (p *PresidentApprover) Approve(request *ExpenseRequest) error {
	request.Status = "Approved by President"
	return nil
}

func main() {
	chain := buildApprovalChain()

	req := &ExpenseRequest{Amount: 5000}
	if err := chain.Approve(req); err != nil {
		fmt.Println("Denied:", err)
	} else {
		fmt.Println("Status:", req.Status)
	}
}

func buildApprovalChain() Approver {
	manager := &ManagerApprover{}
	director := &DirectorApprover{}
	president := &PresidentApprover{}

	manager.SetNext(director)
	director.SetNext(president)

	return manager
}`,
  hints: [
    'Each approver checks if they can handle the amount; if not, they pass to the next approver in the chain.',
    'The SetNext method stores a reference to the next handler.',
    'If an approver processes the request, update Status and return nil.',
    'If no approver in the chain can handle the request, return an error.',
  ],
}

export default exercise
