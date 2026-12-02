const [, , day] = process.argv;

const dayNumber = day.padStart(2, '0');

const executionPath = `./day${dayNumber}/solution.ts`;

console.log(`Day ${day}:`);
require(executionPath);
