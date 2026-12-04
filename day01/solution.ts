import { data } from './data';
import { test } from './testData';

const getOccurrences = (input: string[]): Record<string, number> =>
  input.reduce(
    (acc: Record<string, number>, key: string) => {
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

const getProduct = (sortedOccurrences: [string, number][], count: number) => {
  const sliced = count < 0 ? sortedOccurrences.slice(count) : sortedOccurrences.slice(0, count);
  return sliced.reduce((product, [id]) => product * Number(id), 1);
};

const getOccurrencesProducts = (occurrences: Record<string, number>) => {
  const sortedOccurrences = Object.entries(occurrences).toSorted(([, a], [, b]) => b - a);
  const max3Product = getProduct(sortedOccurrences, 3);
  const min3Product = getProduct(sortedOccurrences, -3);

  return { max3Product, min3Product };
};

const testResult = getOccurrencesProducts(getOccurrences(test));
const dataResult = getOccurrencesProducts(getOccurrences(data));

console.log({ testResult, dataResult });
