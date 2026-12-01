const data = require('./data.json');
const has = (obj, candidate) => Object.prototype.hasOwnProperty.call(obj, candidate);

const occurances = data.reduce((acc, key) => {
  if (!has(acc, key)) {
    acc[key] = 0;
  }

  acc[key] += 1;

  return acc;
}, {});

const sortedOccurances = Object.entries(occurances).sort(([, countA], [, countB]) => countB - countA);

const top3Product = sortedOccurances.slice(0, 3).reduce((product, [id]) => product * id, 1);
const min3Product = sortedOccurances.slice(-3).reduce((product, [id]) => product * id, 1);

console.log({ top3Product, min3Product });