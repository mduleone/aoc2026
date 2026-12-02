import { data } from './data';

const occurrences: Record<string, number> = data.reduce(
  (acc: Record<string, number>, key: string) => {
    acc[key] = (acc[key] ?? 0) + 1;

    return acc;
  },
  {} as Record<string, number>,
);

const sortedOccurrences = Object.entries(occurrences).sort(
  ([, countA], [, countB]) => countB - countA,
);

const max3Product = sortedOccurrences
  .slice(0, 3)
  .reduce((product, [id]) => product * Number(id), 1);
const min3Product = sortedOccurrences
  .slice(-3)
  .reduce((product, [id]) => product * Number(id), 1);

console.log({ max3Product, min3Product });
