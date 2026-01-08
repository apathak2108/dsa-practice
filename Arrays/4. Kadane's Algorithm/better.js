// Fix a starting index, and keep adding elements to the right, reusing the 
// previously computed sum instead of recalculating it.

// This removes the innermost loop.

function maxSubArray(nums) {
  let maxSum = -Infinity;

  for (let i=0; i<nums.length; i++) {
    let sum = 0;

    for (let j=i; j<nums.length; j++) {
      sum += nums[j];
      maxSum = Math.max(maxSum, sum);
    }
  }
  return maxSum;
}

const nums = [-2,1,-3,4,-1,2,1,-5,4];
console.log(maxSubArray(nums));
// Output: 6
// Explanation: The contiguous subarray [4,-1,2,1] has the largest sum = 6.