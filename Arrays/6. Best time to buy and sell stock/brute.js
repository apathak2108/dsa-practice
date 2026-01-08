// Intuition:
// 1. Traverse the array and find the maximum profit
// 2. Return the maximum profit

function maxProfit(prices) {
  let profit = 0;
  for (let i=0; i<prices.length - 1; i++) {
    for (let j=i+1; j<prices.length; j++) {
      profit = Math.max(profit, prices[j] - prices[i]);
    }
  }
  return profit;
}

const prices = [7,1,5,3,6,4];
console.log(maxProfit(prices));