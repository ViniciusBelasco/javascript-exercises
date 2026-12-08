const add = function (number1, number2) {
  return number1 + number2;
};

const subtract = function (number1, number2) {
  return number1 - number2;
};

const sum = function (numbers) {
  let sumAll = 0;
  numbers.forEach((element) => {
    sumAll += Number(element);
  });
  return sumAll;
};

const multiply = function (numbers) {
  let sumAll = 1;
  numbers.forEach((element) => {
    sumAll *= Number(element);
  });
  return sumAll;
};

const power = function (base, exponent) {
  let power = base;
  for (let index = 1; index < exponent; index++) {
    power *= base;
  }
  return power;
};

const factorial = function (number) {
  if (number === 0) {
    return 1;
  }

  return number * factorial(number - 1);
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial,
};
