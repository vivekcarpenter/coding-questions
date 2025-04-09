const numbers = [
  [16, 90, 111],
  [0, 290, 70],
  [18, 40, 169],
];

function findMax(matrix) {
  let max = matrix[0][0]; // Assume first element is max

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] > max) {
        max = matrix[i][j]; // Update max if a larger number is found
      }
    }
  }

  return max;
}

console.log(findMax(numbers));
