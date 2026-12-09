const fibonacci = function (number) {
  number = Number(number);
  if (
    number === 0 ||
    typeof number !== "number" ||
    number < 0 ||
    isNaN(number)
  ) {
    return "OOPS";
  }

  let previous = 0;
  let current = 1;

  for (let index = 0; index < number; index++) {
    let next = previous + current;

    previous = current;
    current = next;
  }

  return previous;
};

fibonacci(4);
// Do not edit below this line
module.exports = fibonacci;
