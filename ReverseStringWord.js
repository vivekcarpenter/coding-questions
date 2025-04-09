function reverseWords(str) {
  let result = "";
  let word = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      word = str[i] + word; // Reverse the word manually
    } else {
      result = result + word + " "; // Add reversed word to result
      word = ""; // Reset word
    }
  }

  result = result + word; // Add the last word
  return result;
}

console.log(reverseWords("my name is dipanshu")); // Output: "
