// Intuition:
// 1. Traverse the array and find the maximum profit
// 2. Return the maximum profit

function maxProfit(prices) {
  let profit = 0;
  let minPrice = prices[0];

  for (let i=1; i<prices.length; i++) {
    if (prices[i] < minPrice) {
      minPrice = prices[i];
    } else {
      profit = Math.max(profit, prices[i] - minPrice);
    }
  }
  return profit;
}

const prices = [7,1,5,3,6,4];
console.log(maxProfit(prices));