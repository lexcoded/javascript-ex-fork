const repeatString = function (string, num) {
  let negNum = "ERROR";

  if (num < 0) {
    return negNum;
  }

  let numOfString = "";

  for (let i = 0; i < num; i++) {
    numOfString += string;
  }

  return numOfString;
};

// Do not edit below this line
module.exports = repeatString;
