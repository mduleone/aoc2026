import {
  data,
  test01,
  test02,
  test03,
  rearrangeTest01,
  rearrangeTest02,
  rearrangeTest03,
} from './data';

const orderString = 'roygbv';

const getMoveDiff = (move: string) => {
  const [first, second] = move.split('');
  const firstIndex = orderString.indexOf(first);
  const secondIndex = orderString.indexOf(second);
  if (firstIndex === secondIndex) {
    return orderString.length;
  }

  if (secondIndex > firstIndex) {
    return secondIndex - firstIndex;
  }

  return orderString.length - firstIndex + secondIndex;
};

const getScore = (program: string) => {
  return program.split('').reduce((score, currentPosition, index, arr) => {
    if (index === 0) {
      return getMoveDiff(`r${currentPosition}`);
    }

    return score + getMoveDiff(`${arr[index - 1]}${currentPosition}`);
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
