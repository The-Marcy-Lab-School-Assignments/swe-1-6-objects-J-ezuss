const coolGreeting = (person) => {
  if (person.isCool == true) {
    return (`What is UP ${person.name.toUpperCase()}? How you been doin'?`)
  } else {
    return (`Greetings ${person.name}, how have you been lately?`)
  }
};

const haveBirthday = (person) => {
  person.age += 1
};

const becomeSecretAgent = (person, spyHandle) => {
  delete person.name
  person.spyHandle = spyHandle
};

const carMaker = (name, makr, year) => {
  const car = {
    name: name,
    maker: makr,
    needsOilChange: false,
    year: year
  }
  return car
};

const weAreNotFriends = (person) => {
  return person.friends.pop()
};

const listHobbies = (person) => {
  for (let i = 0; i < person.hobbies.length; i++) {
    console.log(`${person.name} likes ${person.hobbies[i]}.`)
  }
};

const getNextOpponent = (team) => {
  if (team.matches.length === 0) {
    return null
  }
  return team.matches[0].teamName;
};

const listAllKeys = (obj) => {
  return Object.keys(obj);
};

const listAllValues = (allValues) => {
  return Object.values(allValues);
};

const convertToMatrix = (arrays) => {
  const arr = [];
  if (!arrays[0]) {
    return arr;
  }
  arr.push(Object.keys(arrays[0]))
  for (const index in arrays) {
    arr.push(Object.values(arrays[index]))
  }
  return arr;
};

module.exports = {
  coolGreeting,
  haveBirthday,
  becomeSecretAgent,
  carMaker,
  weAreNotFriends,
  listHobbies,
  getNextOpponent,
  listAllKeys,
  listAllValues,
  convertToMatrix,
};
