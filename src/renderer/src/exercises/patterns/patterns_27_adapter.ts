import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'patterns_27_adapter',
  title: 'Adapter Pattern',
  category: 'Patterns',
  subcategory: 'Structural',
  difficulty: 'intermediate',
  order: 27,
  description: `The adapter pattern converts the interface of a class into another interface clients expect. It lets classes work together that couldn't otherwise because of incompatible interfaces.

\`\`\`go
type Target interface {
    Request() string
}

type Adapter struct {
    adaptee Adaptee
}

func (a *Adapter) Request() string {
    return a.adaptee.SpecificRequest()
}
\`\`\`

Your task: implement a payment system with adapters:

1. Define a \`PaymentProcessor\` interface with \`Process(amount float64) error\`
2. Create two incompatible legacy payment systems:
   - \`CreditCardCharger\` with method \`Charge(cents int) bool\` (takes amount in cents, returns bool)
   - \`BankTransferService\` with method \`Transfer(amount float64) string\` (takes amount in dollars, returns status string)
3. Implement \`CreditCardAdapter\` that adapts CreditCardCharger to PaymentProcessor
4. Implement \`BankTransferAdapter\` that adapts BankTransferService to PaymentProcessor
5. Each adapter converts the amount format (dollars ↔ cents) and return types appropriately
6. Return error if amount is <= 0 or if the legacy system fails`,
  code: `package main

import "fmt"

// TODO: Define PaymentProcessor interface with Process(amount float64) error

// TODO: Define CreditCardCharger with Charge(cents int) bool method
// For simplicity, return true if cents > 0

// TODO: Define BankTransferService with Transfer(amount float64) string method
// For simplicity, return "success" if amount > 0 and > 100

// TODO: Implement CreditCardAdapter struct
// Adapts CreditCardCharger to PaymentProcessor interface

// TODO: Implement BankTransferAdapter struct
// Adapts BankTransferService to PaymentProcessor interface

func ProcessPayment(processor PaymentProcessor, amount float64) error {
	// TODO: Call processor.Process(amount) and return the result
	return nil
}

func main() {
	charger := &CreditCardCharger{}
	bank := &BankTransferService{}

	cardAdapter := NewCreditCardAdapter(charger)
	bankAdapter := NewBankTransferAdapter(bank)

	if err := ProcessPayment(cardAdapter, 50.00); err != nil {
		fmt.Println("Card error:", err)
	} else {
		fmt.Println("Card payment processed")
	}

	if err := ProcessPayment(bankAdapter, 500.00); err != nil {
		fmt.Println("Bank error:", err)
	} else {
		fmt.Println("Bank transfer processed")
	}
}

// TODO: Implement NewCreditCardAdapter constructor
// TODO: Implement NewBankTransferAdapter constructor`,
  testCode: `package main

import "testing"

func TestCreditCardAdapter(t *testing.T) {
	charger := &CreditCardCharger{}
	adapter := NewCreditCardAdapter(charger)

	err := adapter.Process(50.00)
	if err != nil {
		t.Errorf("Expected no error, got %v", err)
	}
}

func TestCreditCardAdapterInvalidAmount(t *testing.T) {
	charger := &CreditCardCharger{}
	adapter := NewCreditCardAdapter(charger)

	err := adapter.Process(-10.00)
	if err == nil {
		t.Errorf("Expected error for negative amount")
	}
}

func TestBankTransferAdapter(t *testing.T) {
	bank := &BankTransferService{}
	adapter := NewBankTransferAdapter(bank)

	err := adapter.Process(500.00)
	if err != nil {
		t.Errorf("Expected no error, got %v", err)
	}
}

func TestBankTransferAdapterMinimumAmount(t *testing.T) {
	bank := &BankTransferService{}
	adapter := NewBankTransferAdapter(bank)

	err := adapter.Process(50.00)
	if err == nil {
		t.Errorf("Expected error for amount below 100")
	}
}

func TestAdapterInterface(t *testing.T) {
	charger := &CreditCardCharger{}
	bank := &BankTransferService{}

	var processors []PaymentProcessor
	processors = append(processors, NewCreditCardAdapter(charger))
	processors = append(processors, NewBankTransferAdapter(bank))

	if len(processors) != 2 {
		t.Errorf("Expected 2 processors, got %d", len(processors))
	}

	err := processors[0].Process(100.00)
	if err != nil {
		t.Errorf("Credit card adapter failed: %v", err)
	}

	err = processors[1].Process(200.00)
	if err != nil {
		t.Errorf("Bank adapter failed: %v", err)
	}
}`,
  solution: `package main

import "fmt"

type PaymentProcessor interface {
	Process(amount float64) error
}

type CreditCardCharger struct{}

func (c *CreditCardCharger) Charge(cents int) bool {
	return cents > 0
}

type BankTransferService struct{}

func (b *BankTransferService) Transfer(amount float64) string {
	if amount > 100 {
		return "success"
	}
	return "failed"
}

type CreditCardAdapter struct {
	charger *CreditCardCharger
}

func NewCreditCardAdapter(charger *CreditCardCharger) *CreditCardAdapter {
	return &CreditCardAdapter{charger: charger}
}

func (a *CreditCardAdapter) Process(amount float64) error {
	if amount <= 0 {
		return fmt.Errorf("amount must be positive")
	}
	cents := int(amount * 100)
	if !a.charger.Charge(cents) {
		return fmt.Errorf("card charge failed")
	}
	return nil
}

type BankTransferAdapter struct {
	bank *BankTransferService
}

func NewBankTransferAdapter(bank *BankTransferService) *BankTransferAdapter {
	return &BankTransferAdapter{bank: bank}
}

func (a *BankTransferAdapter) Process(amount float64) error {
	if amount <= 0 {
		return fmt.Errorf("amount must be positive")
	}
	status := a.bank.Transfer(amount)
	if status != "success" {
		return fmt.Errorf("transfer failed")
	}
	return nil
}

func ProcessPayment(processor PaymentProcessor, amount float64) error {
	return processor.Process(amount)
}

func main() {
	charger := &CreditCardCharger{}
	bank := &BankTransferService{}

	cardAdapter := NewCreditCardAdapter(charger)
	bankAdapter := NewBankTransferAdapter(bank)

	if err := ProcessPayment(cardAdapter, 50.00); err != nil {
		fmt.Println("Card error:", err)
	} else {
		fmt.Println("Card payment processed")
	}

	if err := ProcessPayment(bankAdapter, 500.00); err != nil {
		fmt.Println("Bank error:", err)
	} else {
		fmt.Println("Bank transfer processed")
	}
}`,
  hints: [
    'The adapter wraps the incompatible interface and converts calls to the format it expects.',
    'CreditCardAdapter converts dollars to cents (multiply by 100) and bool to error.',
    'BankTransferAdapter passes dollars through and converts string status to error.',
    'Both adapters implement the PaymentProcessor interface, allowing them to be used interchangeably.',
  ],
}

export default exercise
