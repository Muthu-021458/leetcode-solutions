/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (s) {
    let str = s.toLowerCase();
    let modifiedString = '';
    let rev = '';
    for (let i = 0; i < str.length; i++) {
        if (/[0-9a-z]/.test(str[i])) {
            modifiedString = modifiedString + str[i];
            rev = str[i] + rev;
        }
    }
    return modifiedString == rev;
};