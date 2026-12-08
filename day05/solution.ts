import { data } from './data';
import { test } from './testData';

const parseIntoButtons = (rawInput: string) => {
  return rawInput.split(' ');
};

const processDataPart1 = (rawInput: string[]) => {
  const buttons: string[] = parseIntoButtons(rawInput[0]);
  const setOfAnswers = new Set<number>();

  buttons.forEach((button1) => {
    buttons.forEach((button2) => {
      buttons.forEach((button3) => {
        setOfAnswers.add(
          Number(
            safeProcessButton(button1, safeProcessButton(button2, safeProcessButton(button3, '0'))),
          ),
        );
      });
    });
  });
  let sum = 0;
  setOfAnswers.forEach((numberStr) => (sum += numberStr));
  return sum;
};

const processDataPart2 = (rawInput: string[]) => {
  const buttons = parseIntoButtons(rawInput[0]);
  const setOfAnswers = new Set<number>();
  const toProcess = ['0'];
  while (toProcess.length > 0) {
    const currentInput = toProcess.pop() || '';
    setOfAnswers.add(Number(currentInput));
    const nextAnswers = buttons.map((button) => safeProcessButton(button, currentInput));
    toProcess.push(...nextAnswers.filter((candidate) => !setOfAnswers.has(Number(candidate))));
  }

  let sum = 0;
  setOfAnswers.forEach((numberStr) => (sum += numberStr));
  return sum;
};

const NUMBER_BUTTON = /^\d+$/;
const MULTIPLY_BUTTON = /^\*\d+$/;
const DIVIDE_BUTTON = /^\/\d+$/;
const CONVERT_BUTTON = /^\d+->\d+$/;
const OCT_BUTTON = /^oct$/;
const BKSP_BUTTON = /^bksp$/;
const BUTTON_EXTRACTOR = /\[(.*)\]/;

const processButton = (button: string, currentInput: string): string => {
  const [, input] = button.match(BUTTON_EXTRACTOR) || [''];
  const [number] = input.match(NUMBER_BUTTON) || [];
  const [multiply] = input.match(MULTIPLY_BUTTON) || [];
  const [divide] = input.match(DIVIDE_BUTTON) || [];
  const [convert] = input.match(CONVERT_BUTTON) || [];
  const [oct] = input.match(OCT_BUTTON) || [];
  const [bksp] = input.match(BKSP_BUTTON) || [];
  if (number) {
    return currentInput === '0' ? number : `${currentInput}${number}`;
  }
  if (multiply) {
    return String(Number(currentInput) * Number(multiply.substr(1)));
  }
  if (divide) {
    return String(Math.floor(Number(currentInput) / Number(divide.substr(1))));
  }
  if (convert) {
    const [from, to] = convert.split('->');
    return currentInput.replaceAll(from, to);
  }
  if (oct) {
    return Number(currentInput).toString(8);
  }
  if (bksp) {
    const len = currentInput.length;
    if (len <= 1) {
      return '0';
    }
    return currentInput.substr(0, len - 1);
  }
  return '';
};

const safeProcessButton = (button: string, currentInput: string): string => {
  const potentialValue = processButton(button, currentInput);
  return potentialValue.length > 4 ? currentInput : potentialValue;
};

console.log({
  part1: {
    test: processDataPart1(test),
    data: processDataPart1(data),
  },
});
console.log({
  part2: {
    test: processDataPart2(test),
    data: processDataPart2(data),
  },
});
