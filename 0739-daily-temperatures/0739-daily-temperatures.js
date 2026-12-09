/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function(arr) {
    let stack = [];
    let ans = Array(arr.length).fill(0);
    for (let i = arr.length - 1; i >= 0; i--) {
        while(stack.length){
            let top = stack[stack.length-1];
            if(arr[i] < arr[top]){
                ans[i] = top - i;
                break;
            }else{
                stack.pop();
            }
        } 
        stack.push(i); 
    }
    return ans;
};