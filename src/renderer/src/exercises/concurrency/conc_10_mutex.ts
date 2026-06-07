import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'conc_10_mutex',
  title: 'Mutex',
  category: 'Concurrency',
  subcategory: 'Sync Primitives',
  difficulty: 'intermediate',
  order: 15,
  description: `Imagine a bathroom with one key hanging by the door. You take the key to go in (\`Lock()\`), and hang it back when you leave (\`Unlock()\`). While you have the key, nobody else can enter. That's a mutex.

\`sync.Mutex\` is Go's mutual exclusion lock. Only one goroutine can hold it at a time. Every other goroutine calling \`Lock()\` will block until the holder calls \`Unlock()\`.

The golden rule: **always use \`defer mu.Unlock()\` right after \`Lock()\`**. This guarantees the lock is released even if your code panics. And keep the critical section (code between Lock and Unlock) as small as possible — holding a lock too long creates a bottleneck where goroutines pile up waiting.

\`\`\`go
var mu sync.Mutex
mu.Lock()
defer mu.Unlock()
// safe to modify shared state here
\`\`\`

One subtle trap: when transferring between two locked resources (like two bank accounts), you must always lock them in a **consistent order** — otherwise two goroutines could each hold one lock and wait for the other, creating a **deadlock**.

**Your task:** Build a \`BankAccount\` with thread-safe deposits, withdrawals, and transfers.`,
  code: `package main

import (
	"sync"
	"unsafe"
)

// BankAccount holds a balance protected by a mutex.
type BankAccount struct {
	// TODO: Add mu sync.Mutex and balance int
}

// NewBankAccount creates an account with the given initial balance.
func NewBankAccount(initial int) *BankAccount {
	// TODO
	return nil
}

// Deposit adds amount to the balance. Ignores non-positive amounts.
func (a *BankAccount) Deposit(amount int) {
	// TODO
}

// Withdraw subtracts amount from balance if sufficient funds exist.
// Returns true if successful, false if insufficient funds.
func (a *BankAccount) Withdraw(amount int) bool {
	// TODO
	return false
}

// Balance returns the current balance.
func (a *BankAccount) Balance() int {
	// TODO
	return 0
}

// Transfer moves amount from this account to the other account.
// Must be atomic — both accounts update or neither does.
// To avoid deadlock, always lock the account with the lower
// memory address first.
// Returns true if successful, false if insufficient funds.
func (a *BankAccount) Transfer(to *BankAccount, amount int) bool {
	// TODO
	return false
}

var _ = sync.Mutex{}
var _ = unsafe.Pointer(nil)`,
  testCode: `package main

import (
	"sync"
	"testing"
)

func TestBankAccountBasic(t *testing.T) {
	a := NewBankAccount(100)
	if b := a.Balance(); b != 100 {
		t.Errorf("initial balance = %d, want 100", b)
	}
	a.Deposit(50)
	if b := a.Balance(); b != 150 {
		t.Errorf("after deposit = %d, want 150", b)
	}
}

func TestBankAccountWithdraw(t *testing.T) {
	a := NewBankAccount(100)
	if ok := a.Withdraw(60); !ok {
		t.Error("withdraw 60 from 100 should succeed")
	}
	if b := a.Balance(); b != 40 {
		t.Errorf("balance after withdraw = %d, want 40", b)
	}
	if ok := a.Withdraw(50); ok {
		t.Error("withdraw 50 from 40 should fail")
	}
	if b := a.Balance(); b != 40 {
		t.Errorf("balance after failed withdraw = %d, want 40", b)
	}
}

func TestBankAccountIgnoresBadDeposit(t *testing.T) {
	a := NewBankAccount(100)
	a.Deposit(0)
	a.Deposit(-10)
	if b := a.Balance(); b != 100 {
		t.Errorf("balance = %d, want 100 (bad deposits ignored)", b)
	}
}

func TestBankAccountConcurrentDeposits(t *testing.T) {
	a := NewBankAccount(0)
	var wg sync.WaitGroup
	for i := 0; i < 100; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			a.Deposit(1)
		}()
	}
	wg.Wait()
	if b := a.Balance(); b != 100 {
		t.Errorf("after 100 deposits of 1 = %d, want 100", b)
	}
}

func TestBankAccountConcurrentWithdrawals(t *testing.T) {
	a := NewBankAccount(50)
	var wg sync.WaitGroup
	var successes int64
	var mu sync.Mutex
	for i := 0; i < 100; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			if a.Withdraw(1) {
				mu.Lock()
				successes++
				mu.Unlock()
			}
		}()
	}
	wg.Wait()
	if successes != 50 {
		t.Errorf("successful withdrawals = %d, want 50", successes)
	}
	if b := a.Balance(); b != 0 {
		t.Errorf("final balance = %d, want 0", b)
	}
}

func TestBankAccountTransfer(t *testing.T) {
	a := NewBankAccount(100)
	b := NewBankAccount(50)
	if ok := a.Transfer(b, 30); !ok {
		t.Error("transfer should succeed")
	}
	if ab := a.Balance(); ab != 70 {
		t.Errorf("a balance = %d, want 70", ab)
	}
	if bb := b.Balance(); bb != 80 {
		t.Errorf("b balance = %d, want 80", bb)
	}
}

func TestBankAccountTransferInsufficientFunds(t *testing.T) {
	a := NewBankAccount(10)
	b := NewBankAccount(50)
	if ok := a.Transfer(b, 20); ok {
		t.Error("transfer should fail with insufficient funds")
	}
	if ab := a.Balance(); ab != 10 {
		t.Errorf("a balance = %d, want 10 (unchanged)", ab)
	}
	if bb := b.Balance(); bb != 50 {
		t.Errorf("b balance = %d, want 50 (unchanged)", bb)
	}
}

func TestBankAccountConcurrentTransfers(t *testing.T) {
	a := NewBankAccount(1000)
	b := NewBankAccount(1000)
	var wg sync.WaitGroup
	for i := 0; i < 100; i++ {
		wg.Add(2)
		go func() {
			defer wg.Done()
			a.Transfer(b, 1)
		}()
		go func() {
			defer wg.Done()
			b.Transfer(a, 1)
		}()
	}
	wg.Wait()
	total := a.Balance() + b.Balance()
	if total != 2000 {
		t.Errorf("total = %d, want 2000 (money created or destroyed!)", total)
	}
}`,
  solution: `package main

import (
	"sync"
	"unsafe"
)

type BankAccount struct {
	mu      sync.Mutex
	balance int
}

func NewBankAccount(initial int) *BankAccount {
	return &BankAccount{balance: initial}
}

func (a *BankAccount) Deposit(amount int) {
	if amount <= 0 {
		return
	}
	a.mu.Lock()
	defer a.mu.Unlock()
	a.balance += amount
}

func (a *BankAccount) Withdraw(amount int) bool {
	a.mu.Lock()
	defer a.mu.Unlock()
	if a.balance < amount {
		return false
	}
	a.balance -= amount
	return true
}

func (a *BankAccount) Balance() int {
	a.mu.Lock()
	defer a.mu.Unlock()
	return a.balance
}

func (a *BankAccount) Transfer(to *BankAccount, amount int) bool {
	// Lock in consistent order by pointer address to avoid deadlock
	first, second := a, to
	if uintptr(unsafe.Pointer(a)) > uintptr(unsafe.Pointer(to)) {
		first, second = to, a
	}
	first.mu.Lock()
	defer first.mu.Unlock()
	second.mu.Lock()
	defer second.mu.Unlock()

	if a.balance < amount {
		return false
	}
	a.balance -= amount
	to.balance += amount
	return true
}

var _ = sync.Mutex{}
var _ = unsafe.Pointer(nil)`,
  hints: [
    'BankAccount: embed sync.Mutex and an int balance. Every method should Lock(), defer Unlock(), then operate on balance.',
    'Withdraw: lock first, check if balance >= amount, subtract only if true, return the result.',
    'Transfer: to avoid deadlock, compare pointer addresses with unsafe.Pointer and always lock the lower address first. Then check balance, subtract from source, add to destination.',
  ],
}

export default exercise
