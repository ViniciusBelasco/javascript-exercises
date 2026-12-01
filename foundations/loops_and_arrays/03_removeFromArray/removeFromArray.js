const removeFromArray = function (array, ...numbers) {

  const newArray = [];

  array.forEach(element => {

    if (!numbers.includes(element)) {
      newArray.push(element);
    }
    
  });

  return newArray
};

console.log( removeFromArray([1, 2, 3, 4], 3, 2) )
// Do not edit below this line
module.exports = removeFromArray;
