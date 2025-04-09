const arr = [0, 20, -40,50,-55];      // MaxNumber-------
let max = arr[0];
arr.forEach((num) => {
  if (num >  max) {
    max = num;
  }
});
console.log("Max:", max);
