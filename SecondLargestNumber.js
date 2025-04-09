function findSecondLargest(arr) {
    arr = [...new Set(arr)].sort((a, b) => b - a); // Remove duplicates & sort
    return arr[1] || null;
  }
  
  // Example
  const numbers = [10, 15, 20, 8, 20];
  console.log(findSecondLargest(numbers)); // Output: 10
  