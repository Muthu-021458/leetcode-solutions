/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var nextGreaterElement = function(nums1, arr) {
    let ngeMap = {};
    let stack = [];
    // Step 1: Traverse from right to left
    for (let i = arr.length - 1; i >= 0; i--) {
        // Step 2: Pop smaller elements
        while (stack.length > 0 && stack[stack.length - 1] < arr[i]) {
            stack.pop();
        }
        // Step 3: Find next greater element
        if (stack.length > 0) {
            ngeMap[arr[i]] = stack[stack.length - 1];
        } else {
            ngeMap[arr[i]] = -1;
        }
        // Step 4: Push current element
        stack.push(arr[i]);
    }
    // Step 5: Build the answer
    let ans = [];
    for (let num of nums1) {
        ans.push(ngeMap[num]);
    }
    return ans;
};