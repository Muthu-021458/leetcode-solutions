/**
 * @param {number[]} candies
 * @param {number} extraCandies
 * @return {boolean[]}
 */
var kidsWithCandies = function(candies, extraCandies) {
    let maxNum = 0;
    let result = [];
    for (let i = 0; i < candies.length; i++) {
        maxNum = Math.max(candies[i],maxNum);
    }
    for (let i = 0; i < candies.length; i++) {
        if(candies[i] + extraCandies < maxNum ){
           result.push(false);
        }else{
        result.push(true);
        }
    }
    return result;
};