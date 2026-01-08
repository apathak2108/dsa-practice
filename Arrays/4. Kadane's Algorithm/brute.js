// Time: O(n³) | Space: O(1)

function maxSubArray(nums) {
  let maxSum = -Infinity;

  for (let i=0; i<nums.length; i++) {
    for (let j=i; j<nums.length; j++) {
      let sum = 0;
      for (let k=i; k<=j; k++) {
        sum += nums[k];
      }
      maxSum = Math.max(maxSum, sum);
    }
  }
  return maxSum;
}

const nums = [-2,1,-3,4,-1,2,1,-5,4];
console.log(maxSubArray(nums));
// Output: 6
// Explanation: The contiguous subarray [4,-1,2,1] has the largest sum = 6.