import { data } from './data';
import {
  test01,
  test02,
  test03,
  rearrangeTest01,
  rearrangeTest02,
  rearrangeTest03,
} from './testData';

const order = 'roygbv';

const getMoveLength = (first: string, second: string) => {
  if (first === second) {
    return order.length;
  }
  const [firstIndex, secondIndex] = [first, second].map((letter) => order.indexOf(letter));

  return (order.length - firstIndex + secondIndex) % order.length;
};
const getMoveLengthFrom = (first: string) => (second: string) => getMoveLength(first, second);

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

const getFarthestMove = (currentLocation: string, availableMoves: string[]): string => {
  const getFromCurrent = getMoveLengthFrom(currentLocation);
  const farthestMove = availableMoves.reduce(
    (farthest, candidate) =>
      getFromCurrent(candidate) > getFromCurrent(farthest) ? candidate : farthest,
    '',
  );

  return farthestMove;
};

const rearrangeData = (rawInput: string) => {
  const input = rawInput.split('');
  let currentPosition = 'r';
  let availableMoves = order.split('');
  const outputArray: string[] = [];
  while (availableMoves.length > 0) {
    const nextMove = getFarthestMove(currentPosition, availableMoves);
    const nextMoveSet = input.filter((el) => el === nextMove);
    outputArray.push(...nextMoveSet);
    currentPosition = nextMove;
    availableMoves = availableMoves.filter((move) => move !== nextMove);
  }

  return outputArray.join('');
};

console.log({ rearrangeTest01: getScore(rearrangeData(rearrangeTest01[0])) });
console.log({ rearrangeTest02: getScore(rearrangeData(rearrangeTest02[0])) });
console.log({ rearrangeTest03: getScore(rearrangeData(rearrangeTest03[0])) });
console.log({ rearrangeData: getScore(rearrangeData(data[0])) });
