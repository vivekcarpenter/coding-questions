function twoSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}
console.log(twoSum([2, 7, 11, 15], 17));



// function twoSum(nums, target) {
//   for (let i = 0; i < nums.length; i++) {
//     for (let j = i + 1; j < nums.length; j++) {
//       if (nums[i] + nums[j] === target) {
//         return [nums[i], nums[j]]; // Return numbers instead of indices
//       }
//     }
//   }
//   return [];
// }

// // Example usage
// console.log(twoSum([2, 7, 11, 15], 17)); // Output: [2, 15]
