//🚀 Day 18 - DSA Challenge

function longestSubarray(nums, k) {
    let start = 0;
    let currentSum = 0;
    let maxLength = 0;

    for (let i = 0; i < nums.length; i++) {

        currentSum += nums[i];
        while (currentSum > k) {
            currentSum -= nums[start];
            start++;
        }
        maxLength = Math.max(maxLength, i - start + 1);
    }

    return maxLength;
}
const nums = [4, 2, 1, 7, 8, 1, 2, 8, 1];
const k = 8;
console.log(longestSubarray(nums, k));