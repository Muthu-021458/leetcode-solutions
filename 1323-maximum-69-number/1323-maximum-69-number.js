/**
 * @param {number} num
 * @return {number}
 */
var maximum69Number = function (num) {
    let str = num.toString();
    let answer = str.replace('6', '9');
    return +answer;
};