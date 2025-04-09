function Abc(Str) {
  let words = Str.split(" ");
  let longWord = "";

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longWord.length) {
      longWord = words[i];
    }
  }

  return longWord;
}

console.log(Abc("My name is diok ismuy")); // "jumped"
