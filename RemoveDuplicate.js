// function Remove(arr) {
//   const uniq = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (!uniq.includes(arr[i])) {
//       uniq.push(arr[i]);
//     }
//   }
//   return uniq;
// }
// console.log(Remove([1, 2, 1, 2, 5, 4, 6, 6]));
 





function remove(arr){
  const uniq=[];

  for(let i=0;i<arr.length;i++){
    if(!uniq.includes(arr[i])){
      uniq.push(arr[i])
    }
  }
  return uniq
}
console.log(remove([1, 2, 2, 3, 4, 4]));
