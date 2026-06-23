import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'lc_121_buy_stock',
  title: 'Best Time to Buy and Sell Stock',
  category: 'Patterns',
  subcategory: 'Array',
  difficulty: 'beginner',
  order: 9,
  description: `Given prices, find max profit from one buy/sell transaction.

**Example:**
\`\`\`
prices = [7,1,5,3,6,4]
Output: 5 (buy at 1, sell at 6)
\`\`\`

**Your task:** Write MaxProfit to find maximum profit (0 if no profit possible).`,
  code: `package main

func MaxProfit(prices []int) int {
	// TODO: track min price seen so far
	// calculate profit at each position
	return 0
}
`,
  testCode: `package main

import "testing"

func TestMaxProfit(t *testing.T) {
	tests := []struct {
		name   string
		prices []int
		want   int
	}{
		{"basic", []int{7, 1, 5, 3, 6, 4}, 5},
		{"no profit", []int{7, 6, 4, 3, 1}, 0},
		{"single", []int{1}, 0},
		{"two", []int{2, 4}, 2},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := MaxProfit(tt.prices)
			if got != tt.want {
				t.Errorf("got %d, want %d", got, tt.want)
			}
		})
	}
}
`,
  solution: `package main

func MaxProfit(prices []int) int {
	if len(prices) < 2 {
		return 0
	}
	maxProfit := 0
	minPrice := prices[0]
	for _, price := range prices[1:] {
		profit := price - minPrice
		if profit > maxProfit {
			maxProfit = profit
		}
		if price < minPrice {
			minPrice = price
		}
	}
	return maxProfit
}
`,
  hints: [
    'Track the minimum price seen so far as you iterate.',
    'At each price, calculate profit if you sold at that price.',
    'Update max profit whenever you find a better one.',
  ],
}

export default exercise
