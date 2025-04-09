function isArmstrongNumber(num) {
  let sum = 0;
  let temp = num;
  const digits = num.toString().length; // Count number of digits

  while (temp > 0) {
    let digit = temp % 10; // Get last digit
    sum =sum+ Math.pow(digit, digits); // Raise to the power and add
    temp = Math.floor(temp / 10); // Remove last digit
  }

  return sum === num;
}

// Example Usage
console.log(isArmstrongNumber(153)); // true
