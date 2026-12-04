import {
  test1,
  test2,
  test3,
  test4,
  test5,
  test6,
  test7,
  test8,
  test9,
  test10,
  test11,
  test12,
  test13,
  test14,
  test15,
  test16,
  test17,
  test18,
  data,
} from './data';

type Point = [number, number];
type Rhombus = [Point, Point, Point, Point];

const isTreeWithForest = (point: Point, forest: string[]) => {
  if (forest.length < Math.max(...point)) {
    return false;
  }

  return forest[point[1]].charAt(point[0]) === '#';
};

const makeIsTree = (forest: string[]) => (point: Point) => isTreeWithForest(point, forest);

const stringifyPoint = (point: Point) =>
  `${point[0].toString().padStart(3, '0')},${point[1].toString().padStart(3, '0')}`;
const stringifyRhombus = (rhombus: Rhombus): [string, string, string, string] =>
  rhombus.map(stringifyPoint) as [string, string, string, string];

const fillRhombusSet = (
  rhombusPointSet: Set<string>,
  topLeft: string,
  topRight: string,
  bottomLeft: string,
  bottomRight: string,
) => {
  const serializedPoints = [topLeft, topRight, bottomLeft, bottomRight].toSorted().join(';');

  rhombusPointSet.add(serializedPoints);
  return rhombusPointSet;
};

const processDataSquare = (data: string[]) => {
  const sliced = data.slice();
  const isTree = makeIsTree(sliced);
  let squarePointSet = new Set<string>();
  for (let topY = 0, lengthY = sliced.length; topY < lengthY; topY++) {
    const topRow = sliced[topY].split('');
    for (let leftX = 0, lengthX = topRow.length; leftX < lengthX; leftX++) {
      const topLeft: Point = [leftX, topY];
      if (!isTree(topLeft)) {
        continue;
      }

      for (let dist = 1; leftX + dist < lengthX; dist++) {
        const rightX = leftX + dist;
        const bottomY = topY + dist;
        if (bottomY >= lengthY) {
          continue;
        }

        const topRight: Point = [rightX, topY];
        const bottomLeft: Point = [leftX, bottomY];
        const bottomRight: Point = [rightX, bottomY];
        const points: Rhombus = [topLeft, topRight, bottomLeft, bottomRight];

        if (points.every(isTree)) {
          squarePointSet = fillRhombusSet(squarePointSet, ...stringifyRhombus(points));
        }
      }
    }
  }

  return squarePointSet.size;
};

// export const test14 = [
//   '....#..',
//   '.......',
//   '#......',
//   '.......',
//   '......#',
//   '.......',
//   '..#....',
// ];
// export const test15 = [
//   '#..#..#',
//   '.......',
//   '.......',
//   '#..#..#',
//   '.......',
//   '.......',
//   '#..#..#',
// ];
// export const test16 = [
//   '.......',
//   '....1..',
//   '......2',
//   '...s...',
//   '.....e.',
//   '..4....',
//   '....3..',
// ];
// rise: 1, run: 2
// start: 3,3
// end: 5,4
// 1: 4,1
// 2: 6,2
// 3: 4,6
// 4: 2,5

const getPossibleRhombusPointsWithWidth = (start: Point, end: Point, width: number): Point[] => {
  const rise = end[1] - start[1];
  const run = end[0] - start[0];

  const point1: Point = [start[0] + rise, start[1] - run];
  const point2: Point = [end[0] + rise, end[1] - run];
  const point3: Point = [end[0] - rise, end[1] + run];
  const point4: Point = [start[0] - rise, start[1] + run];

  return [point1, point2, point3, point4].filter((coords) =>
    coords.every((coord) => coord >= 0 && coord < width),
  );
};

const makeGetPossibleRhombusPoints = (forest: string[]) => (start: Point, end: Point) =>
  getPossibleRhombusPointsWithWidth(start, end, forest.length);

const cartesianDistance = (a: Point, b: Point) => {
  const rise = b[1] - a[1];
  const run = b[0] - a[0];
  return Math.hypot(rise, run);
};

const allPointsDifferent = (points: Point[]) => {
  return !points.some((candidate, index, array) =>
    [...array.slice(0, index), ...array.slice(index + 1)].some(
      (p2) => p2[0] === candidate[0] && p2[1] === candidate[1],
    ),
  );
};

const confirmIsRhombus = (a: Point, b: Point, c: Point, d: Point, forest: string[]) => {
  const isTree = makeIsTree(forest);
  if (![a, b, c, d].every(isTree)) {
    return false;
  }

  return (
    cartesianDistance(a, b) === cartesianDistance(b, c) &&
    cartesianDistance(b, c) === cartesianDistance(c, d) &&
    cartesianDistance(c, d) === cartesianDistance(a, d)
  );
};

type CheckForRhombus = (a: Point, b: Point, c: Point) => [false] | [true, Point];

const checkForRhombusWithForest = (
  a: Point,
  b: Point,
  c: Point,
  forest: string[],
): [false] | [true, Point] => {
  const isTree = makeIsTree(forest);
  const getPossibleRhombusPoints = makeGetPossibleRhombusPoints(forest);

  const skippedPointFixture = [c, b, a];
  return (
    [
      [a, b],
      [a, c],
      [b, c],
    ] as [Point, Point][]
  )
    .map((points) => getPossibleRhombusPoints(...points))
    .reduce(
      ([foundRhombus, corner]: [false] | [true, Point], possibleCorners: Point[], index) => {
        if (foundRhombus) {
          return [foundRhombus, corner] as [true, Point];
        }
        const skippedPoint = skippedPointFixture[index];
        let [possibleD] = possibleCorners.filter(
          (point) => point[0] !== skippedPoint[0] || point[1] !== skippedPoint[1],
        );
        const possibleSquare = [a, b, c, possibleD].filter(Boolean);
        if (
          allPointsDifferent(possibleSquare) &&
          possibleSquare.length === 4 &&
          possibleSquare.every(isTree)
        ) {
          return [true, possibleD] as [true, Point];
        }

        return [false] as [false];
      },
      [false] as [false] | [true, Point],
    );
};

const makeCheckForRhombus =
  (forest: string[]): CheckForRhombus =>
  (a, b, c) =>
    checkForRhombusWithForest(a, b, c, forest);

const makeConfirmIsRhombus = (forest: string[]) => (a: Point, b: Point, c: Point, d: Point) =>
  confirmIsRhombus(a, b, c, d, forest);

const processDataRhombus = (data: string[]) => {
  const sliced = data.slice();
  const isTree = makeIsTree(sliced);
  const getPossibleRhombusPoints = makeGetPossibleRhombusPoints(sliced);
  const checkForRhombus = makeCheckForRhombus(sliced);
  const confirmIsRhombus = makeConfirmIsRhombus(sliced);
  let rhombusPointSet = new Set<string>();
  for (let topY = 0, lengthY = sliced.length; topY < lengthY; topY++) {
    const topRow = sliced[topY].split('');
    for (let leftX = 0, lengthX = topRow.length; leftX < lengthX; leftX++) {
      const point1: Point = [leftX, topY];
      if (!isTree(point1)) {
        continue;
      }

      for (let point2Y = 0; point2Y < lengthY; point2Y++) {
        for (let point2X = 0; point2X < lengthX; point2X++) {
          const point2: Point = [point2X, point2Y];
          if ((point2X === point1[0] && point2Y === point1[1]) || !isTree(point2)) {
            continue;
          }

          const possibleSquarePoints = getPossibleRhombusPoints(point1, point2);
          if (possibleSquarePoints.length > 0) {
            const rhombiArray = possibleSquarePoints.reduce((squares, point3: Point) => {
              const [hasSquare, point4] = checkForRhombus(point1, point2, point3);
              if (hasSquare && confirmIsRhombus(point1, point2, point3, point4)) {
                return [...squares, [point1, point2, point3, point4]] as Rhombus[];
              }
              return squares;
            }, [] as Rhombus[]);
            rhombiArray.forEach((square) => {
              rhombusPointSet = fillRhombusSet(rhombusPointSet, ...stringifyRhombus(square));
            });
          }
        }
      }
    }
  }

  return rhombusPointSet.size;
};

console.log({
  test1: processDataSquare(test1),
  test2: processDataSquare(test2),
  test3: processDataSquare(test3),
  test4: processDataSquare(test4),
  test5: processDataSquare(test5),
  test6: processDataSquare(test6),
  test7: processDataSquare(test7),
  test8: processDataSquare(test8),
  test9: processDataSquare(test9),
  test10: processDataSquare(test10),
  data: processDataSquare(data),
});

console.log({
  test11: processDataRhombus(test11), // 1
  test12: processDataRhombus(test12), // 1
  test13: processDataRhombus(test13), // 1
  test14: processDataRhombus(test14), // 1
  test15: processDataRhombus(test15), // 6
  test16: processDataRhombus(test16), // 6
  test17: processDataRhombus(test17), // 5
  test18: processDataRhombus(test18), // 196
  data: processDataRhombus(data),
});
