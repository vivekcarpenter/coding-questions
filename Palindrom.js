let value = "AMAA";

const revValue = () => {
  let myRevVal = value.toString().split("").reverse().join("");
  let myStrVal = value.toString();

  if (myStrVal == myRevVal) {
    console.log(true);
  } else {
    console.log(false);
  }
};
revValue();
