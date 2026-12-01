const [,, day] = process.argv;

const dayNumber = day < 10 ? `0${day}` : day.toString();

const executionPath = `./day${dayNumber}/solution.js`;

console.log(`Day ${day}:`);
require(executionPath);