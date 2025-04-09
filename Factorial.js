// function factorial(n) {
//     if (n < 0) return "Invalid input"; // Factorial is not defined for negative numbers
//     if (n === 0 || n === 1) return 1;  // Base case
//     return n * factorial(n - 1);       // Recursive case
// }

// // Example usage:
// console.log(factorial(5)); // Output: 120




function factorial(n)     //  recursion
{
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(5)); 
  