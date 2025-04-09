const isValidParentheses = (s) => {
  let stack = [];
  let map = { ")": "(", "}": "{", "]": "[" };

  for (let char of s) {
    if (map[char]) {
      if (stack.pop() !== map[char]) return false;
    } else {
      stack.push(char);
    }
  }

  return stack.length === 0;
};
console.log(isValidParentheses("{}[]"));
console.log(isValidParentheses("([)]")); 