import * as dotenv from 'dotenv';
import fetch from 'isomorphic-fetch';
import fs from 'node:fs';
import { dirname } from 'node:path';
dotenv.config();

const [, , day] = process.argv;

const session = process.env.session;

const dataFilePath = `./day${day.padStart(2, '0')}/data.ts`;
const testDataFilePath = `./day${day.padStart(2, '0')}/testData.ts`;
const solutionFilePath = `./day${day.padStart(2, '0')}/solution.ts`;

const writeIfMissing = (filePath: string, contents: string, successMessage: string) => {
  if (fs.existsSync(filePath)) {
    console.log(`'${filePath}' already exists, leaving it alone`);
    return;
  }

  fs.mkdirSync(dirname(filePath), { recursive: true });
  fs.writeFile(filePath, contents, (err) => {
    if (err) {
      console.log({ err });
      return;
    }

    console.log(successMessage);
  });
};

writeIfMissing(
  solutionFilePath,
  `import { data } from './data';\nimport { test } from './testData';\n\nconsole.log({ data, test });`,
  `Created solution file for day ${day}, '${solutionFilePath}', run it with 'npm run day ${day}' to see the data logged in the console`,
);

if (fs.existsSync(dataFilePath)) {
  console.log(`'${dataFilePath}' already exists, leaving it alone`);
} else {
  fetch(`https://adventofcode.com/2026/day/${day}/input`, {
    headers: {
      cookie: `session=${session}`,
    },
    method: 'GET',
  })
    .then((data) => data.text())
    .then((data) => data.split('\n').filter((el) => el))
    .then((data) => {
      writeIfMissing(
        dataFilePath,
        `export const data = ${JSON.stringify(data, null, 2)};`.trim(),
        `Fetched data for day ${day}, exported as 'data' from '${dataFilePath}'`,
      );

      writeIfMissing(
        testDataFilePath,
        `export const test = [];`,
        `Created empty test data file for day ${day}, '${testDataFilePath}', add your test data to it`,
      );
    });
}
