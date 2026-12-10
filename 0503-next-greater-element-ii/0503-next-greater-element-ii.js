/**
 * @param {number[]} nums
 * @return {number[]}
 */
var nextGreaterElements = function(nums) {
    let arr = [...nums, ...nums];
    let stack = [];
    let ans = Array(arr.length).fill(-1);
    for (let i = arr.length-1; i >= 0; i--) {
        while(stack.length){
            let top = stack[stack.length - 1];
            if(arr[i] < top){
                ans[i] = top;
                break;
            }else{
                stack.pop();
            }
        }
        stack.push(arr[i]);
    }
    return ans.slice(0, arr.length / 2);
};