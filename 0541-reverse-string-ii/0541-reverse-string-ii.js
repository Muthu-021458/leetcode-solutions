/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var reverseStr = function(str, k) {
    let s = str.split('');
    for (let i = 0; i < s.length; i = i + (k * 2)) {
        let n = Math.min(k,s.length - i);
        let mid = Math.floor(n/2);
        for (let j = 0; j < mid; j++) {
            let temp = s[i + j]; 
            s[i + j] = s[i + n - 1 - j];  
            s[i + n - 1 - j] = temp;  
        }
       
    }
    return s.join('');
    
};