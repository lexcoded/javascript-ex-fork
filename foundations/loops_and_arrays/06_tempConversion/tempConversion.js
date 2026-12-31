const convertToCelsius = function (numFahrenheit) {
  return Math.round((numFahrenheit - 32) * (5 / 9) * 10) / 10;
};

const convertToFahrenheit = function (numCelsius) {
  return Math.round((numCelsius * (9 / 5) + 32) * 10) / 10;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit,
};
