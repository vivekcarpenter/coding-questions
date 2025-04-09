function swapCase(str) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    let charCode = char.charCodeAt(0);

    if (charCode >= 65 && charCode <= 90) {
      result += String.fromCharCode(charCode + 32); // Convert to lowercase
    } else if (charCode >= 97 && charCode <= 122) {
      result += String.fromCharCode(charCode - 32); // Convert to uppercase
    } else {
      result += char; // Keep non-alphabet characters unchanged
    }
  }

  return result;
}

console.log(swapCase("dipaNSHU JOshI")); // Output: "DIPANSHU joshi"


