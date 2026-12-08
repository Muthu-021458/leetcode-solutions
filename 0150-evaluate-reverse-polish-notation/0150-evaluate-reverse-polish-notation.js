/**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function (arr) {
    let stack = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] == '+' || arr[i] == '-' || arr[i] == '*' || arr[i] == '/') {
            let b = stack.pop();
            let a = stack.pop();
            switch (arr[i]) {
                case "+":
                    stack.push(a + b);
                    break;
                case '-':
                    stack.push(a - b);
                    break;
                case '*':
                    stack.push(a * b);
                    break;
                case '/':
                    stack.push(Math.trunc(a / b));
                    break;
            }
        } else {
            stack.push(+arr[i]);
        }

    }
    return stack[0];
};