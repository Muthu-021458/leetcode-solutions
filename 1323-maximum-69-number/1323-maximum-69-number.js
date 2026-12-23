/**
 * @param {number} num
 * @return {number}
 */
var maximum69Number = function (num) {
    let str = num.toString();
    console.log(str);
    let answer = str.replace('6', '9');
    return +answer;
};