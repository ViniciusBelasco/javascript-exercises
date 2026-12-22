const people = [
  {
    name: "Carly",
    yearOfBirth: 1942,
  },
  {
    name: "Ray",
    yearOfBirth: 1962,
    yearOfDeath: 2011,
  },
  {
    name: "Jane",
    yearOfBirth: 1912,
    yearOfDeath: 1941,
  },
];
const findTheOldest = function (people) {
  const oldest = people.reduce((actualPerson, nextPerson) => {
    const year = new Date().getFullYear();
    const actualAge =
      (actualPerson.yearOfDeath ? actualPerson.yearOfDeath : year) -
      actualPerson.yearOfBirth;
    const nextAge =
      (nextPerson.yearOfDeath ? nextPerson.yearOfDeath : year) -
      nextPerson.yearOfBirth;
    if (actualAge < nextAge) {
      actualPerson = nextPerson;
    }
    return actualPerson;
  });
  return oldest;
};

console.log(findTheOldest(people));

// Do not edit below this line
module.exports = findTheOldest;
