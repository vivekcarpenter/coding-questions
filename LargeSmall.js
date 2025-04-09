function Abc(arr) {
  let largest = arr[0];
  let smallest = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) largest = arr[i];
    if (arr[i] < smallest) smallest = arr[i];
  }

  return { largest, smallest };
}
console.log(Abc([15,47,0,78,1,2,36]));
 