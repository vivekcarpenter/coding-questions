let arr = [2, 3, 4, 5, 6];

let odd = [];
let even = [];

for (let i = 0; i < arr.length; i++) {
  let number = arr[i];
  if (number % 2 == 0) {
    even.push(number);
  } else odd.push(number);
}
console.log("Even numbers: " + even);
console.log("Count of even numbers: " + even.length);
console.log("Odd numbers: " + odd);
console.log("Count of odd numbers: " + odd.length);

