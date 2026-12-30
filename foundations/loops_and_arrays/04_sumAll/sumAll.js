const sumAll = function (num1, num2) {
  let total = 0;

  if (
    !Number.isInteger(num1) ||
    !Number.isInteger(num2) ||
    !(num1 >= 0) ||
    !(num2 >= 0)
  ) {
    return "ERROR";
  } else if (num1 > num2) {
    let num3 = num1;
    num1 = num2;
    num2 = num3;
  }

  for (let currentNum = num1; currentNum <= num2; currentNum++) {
    total += currentNum;
  }
  return total;
};

// Do not edit below this line
module.exports = sumAll;
