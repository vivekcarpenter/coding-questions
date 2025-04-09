const numbers = [1, 5, 4, 8, 10, 26, 9, 11];

let evenSum = 0;
let oddSum = 0;

numbers.forEach((num) => {
  if (num % 2 === 0) {
    evenSum = evenSum + num;
  } else {
    oddSum = oddSum + num;
  }
});

console.log("Even Sum:", evenSum);


console.log("Odd Sum:", oddSum);
