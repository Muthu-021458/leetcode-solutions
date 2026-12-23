/**
 * @param {string} s
 * @return {string}
 */
var largestEven = function (s) {
    let n = s.length;
    while (n >= 0) {
        if (s[n-1] % 2 == 0) {
            return s.substring(0, n);
        } else {
            n--;
        }
    }
    return '';
};