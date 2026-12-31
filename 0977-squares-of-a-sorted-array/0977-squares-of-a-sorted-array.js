/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function (nums) {
    let result = new Array(nums.length)
    let left = 0;
    let right = nums.length - 1;
    let position = nums.length - 1;
    while(left <= right){
        let leftSqr = nums[left] * nums[left];
        let rightSqr = nums[right] * nums[right];
        if(leftSqr > rightSqr){
            result[position] = leftSqr;
            left++;
        }else{
           result[position] = rightSqr;
           right--;
        }
        position--;
    }
    return result;
};