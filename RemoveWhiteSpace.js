function Whitespace(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        if (str[i] !== " " && str[i] !== "\t" && str[i] !== "\n") { 
            result += str[i];
        }
    }
    return result;
}

const str = "Hello World! How are you?";
console.log(Whitespace(str)); 


  
