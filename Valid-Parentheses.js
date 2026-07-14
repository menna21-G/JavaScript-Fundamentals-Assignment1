function isValid(s) {

    let stack = [];

    let brackets = {
        ")": "(",
        "]": "[",
        "}": "{"
    };


    for (let i = 0; i < s.length; i++) {

        let char = s[i];

        if (char === "(" || char === "[" || char === "{") {

            stack.push(char);

        } 
        
        else {

            if (stack.pop() !== brackets[char]) {
                return false;
            }

        }
    }


    return stack.length === 0;
}



console.log(isValid("()"));        

console.log(isValid("()[]{}"));    

console.log(isValid("(]"));        

console.log(isValid("([)]"));      