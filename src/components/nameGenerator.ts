// nameGenerator.ts

let globalCounter = 2;

export const getNextNodeName = () => {
  const label = numberToLetters(globalCounter);
  globalCounter++;
  return `Level ${label}`;
};

const numberToLetters = (num: number): string => {
  let result = "";
  num++;

  while (num > 0) {
    const remainder = (num - 1) % 26;
    result = String.fromCharCode(65 + remainder) + result;
    num = Math.floor((num - 1) / 26);
  }

  return result;
};
