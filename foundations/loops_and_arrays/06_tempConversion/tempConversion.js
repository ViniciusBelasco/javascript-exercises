const fahrenheitValue = 32;

const convertToCelsius = function (temperature) {
  const celcius = (temperature - fahrenheitValue) * (5 / 9);
  return Number(celcius.toFixed(1));
};

const convertToFahrenheit = function (temperature) {
  const fahrenheit = temperature * (9 / 5) + fahrenheitValue;
  return Number(fahrenheit.toFixed(1));
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit,
};
