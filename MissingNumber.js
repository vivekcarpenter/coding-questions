function missingNum(arr) {
  const n = arr.length + 1;
  let totalsum = (n * (n + 1)) / 2;

  for (let i = 0; i < arr.length; i++) {
    totalsum -= arr[i];
  }
  return totalsum;
}

console.log(missingNum([3, 1, 2, 4, 6]));
