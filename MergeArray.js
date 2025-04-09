let arr1 = [2, 1, 3];
let arr2 = [4, 6, 5];

let merge = [];
let index = 0;

for (let i = 0; i < arr1.length; i++) {
  merge[index] = arr1[i];
  index++;
}

for (let i = 0; i < arr2.length; i++) {
  merge[index] = arr2[i];
  index++;
}

merge.sort((a, b) => a - b);   // sort array ke liyee...

console.log(merge);
