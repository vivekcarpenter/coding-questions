function moveZeros(arr) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[count] = arr[i];
      count++;
    }
  }

  while (count < arr.length) {
    arr[count] = 0;
    count++;
  }

  return arr;
}

let arr = [1, 0, 12, 5, 0, 3, 0];
console.log(moveZeros(arr));

  