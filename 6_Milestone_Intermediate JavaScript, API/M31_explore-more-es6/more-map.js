const numbers = [12, 10, 8, 15, 7]
const double = numbers.map(num => num * 2);
console.log(double);

const fiveBonus = numbers.map(num => num + 5);
console.log(fiveBonus);
const halves = numbers.map(num => num / 2);
console.log(halves);

const friends = ['Tom', 'John', 'Micheal', 'Oliver'];
const lengths = friends.map(friends => friends.length);
// console.log(lengths);
const firstChar = friends.map(friends => friends[0]);
console.log(firstChar)