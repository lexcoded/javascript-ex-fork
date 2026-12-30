const removeFromArray = function (arr, ...valuesToRemove) {
  return arr.filter(function (num) {
    return !valuesToRemove.includes(num);
  });
};

// Do not edit below this line
module.exports = removeFromArray;
