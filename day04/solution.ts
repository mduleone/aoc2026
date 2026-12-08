import { data } from './data';
import { test } from './testData';

const findMinimumBarcode = (barcode: string) => {
  for (let tryNumber = 1, len = barcode.length; tryNumber < len; tryNumber++) {
    const canDo = canEncodeBarcodeIn(barcode, tryNumber);
    if (canDo) {
      return tryNumber;
    }
  }

  return barcode.length;
};

const chunkBarcode = (barcode: string, chunkSize: number) => {
  if (!barcode || chunkSize <= 0) return [];
  const chars = Array.from(barcode);
  const chunks = [];

  for (let i = 0; i < chars.length; i += chunkSize) {
    chunks.push(chars.slice(i, i + chunkSize).join(''));
  }

  return chunks;
};

const canEncodeBarcodeIn = (barcode: string, n: number) => {
  const chunks = chunkBarcode(barcode, n);
  for (let index = 0; index < n; index++) {
    const chars = chunks.map((chunk) => chunk.charAt(index));
    let seen = '';
    for (let char in chars) {
      const current = chars[char];
      if (current.length && current !== '?') {
        if (seen !== '') {
          if (seen !== current) {
            return false;
          }
        }
        seen = chars[char];
      }
    }
  }

  return true;
};

const processData = (data: string[]) =>
  data.map(findMinimumBarcode).reduce((sum, count) => sum + count, 0);

console.log({
  test: processData(test),
  data: processData(data),
  dataCombined: processData([data.join('')]),
});
