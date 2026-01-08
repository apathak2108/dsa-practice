// Intuition:
// 1. Count the number of 0s, 1s and 2s
// 2. Overwrite the array with the counts

function sortColors(nums) {
  let count0 = 0, count1 = 0, count2 = 0;
  let index = 0;
  for (let num of nums) {
    if (num === 0) count0++;
    else if (num === 1) count1++;
    else count2++;
  }

  while (count0-- > 0) {
    nums[index++] = 0;
  }
  while (count1-- > 0) {
    nums[index++] = 1;
  }
  while (count2-- > 0) {
    nums[index++] = 2;
  }
  return nums;
}

const nums = [2,0,2,1,1,0];
console.log(sortColors(nums));