import * as dotenv from 'dotenv';
import fetch from 'isomorphic-fetch';
import fs from 'node:fs';
import { dirname } from 'node:path';
dotenv.config();

const [, , day] = process.argv;

const session = process.env.session;

fetch(`https://adventofcode.com/2026/day/${day}/input`, {
  headers: {
    cookie: `session=${session}`,
  },
  method: 'GET',
})
  .then((data) => data.text())
  .then((data) => data.split('\n').filter((el) => el))
  .then((data) => {
    const dataStr = `
export const test = [

];

export const data = ${JSON.stringify(data, null, 2)};`.trim();

    const filePath = `./day${day.padStart(2, '0')}/data.ts`;
    fs.mkdirSync(dirname(filePath), { recursive: true });
    fs.writeFile(filePath, dataStr, (err) => {
      if (err) {
        console.log({ err });
        return;
      }

      console.log(
        `Fetched data for day ${day}, exported as 'data' from './data/day${day.padStart(2, '0')}.ts'`,
      );
    });
  });
