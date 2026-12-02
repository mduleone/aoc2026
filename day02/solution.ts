import {
  data,
  test01,
  test02,
  test03,
  rearrangeTest01,
  rearrangeTest02,
  rearrangeTest03,
} from './data';

const order = 'roygbv';

const getMoveLength = (first: string, second: string) => {
  if (first === second) {
    return order.length;
  }
  const [firstIndex, secondIndex] = [first, second].map((letter) => order.indexOf(letter));

  return (order.length - firstIndex + secondIndex) % order.length;
};

const getScore = (program: string) => {
  return program.split('').reduce((score, currentInstruction, index, arr) => {
    if (index === 0) {
      return getMoveLength('r', currentInstruction);
    }

    return score + getMoveLength(arr[index - 1], currentInstruction);
  }, 0);
};

console.log({ test01: getScore(test01[0]) });
console.log({ test02: getScore(test02[0]) });
console.log({ test03: getScore(test03[0]) });

console.log({ data: getScore(data[0]) });

const rearrangeData = (rawInput: string) => {
  const input = rawInput.split('');
  const rs = input.filter((el) => el === 'r');
  const os = input.filter((el) => el === 'o');
  const ys = input.filter((el) => el === 'y');
  const gs = input.filter((el) => el === 'g');
  const bs = input.filter((el) => el === 'b');
  const vs = input.filter((el) => el === 'v');

  return [...rs, ...vs, ...bs, ...gs, ...ys, ...os].join('');
};

console.log({ rearrangeTest01: getScore(rearrangeData(rearrangeTest01[0])) });
console.log({ rearrangeTest02: getScore(rearrangeData(rearrangeTest02[0])) });
console.log({ rearrangeTest03: getScore(rearrangeData(rearrangeTest03[0])) });

console.log({ rearrangeData: getScore(rearrangeData(data[0])) });
