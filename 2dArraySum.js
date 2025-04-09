const matrix = [
  [12, 14, 13],
  [18, 15, 16],
  [17, 11, 19],
];

let sum = 0;

for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    sum += matrix[i][j];
  }
}

console.log("Sum of the 2D array:", sum);
