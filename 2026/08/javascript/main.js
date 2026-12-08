import { readFileSync } from "fs";

const input = readFileSync("../input.txt").toString().trim();

function part1() {
  const [_, seed, passStart, passLength] = input.match(
    /Seed: (\S+)\sPassword start: (\d+)\sPassword length: (\d+)/,
  );

  let s = seed;
  let i = 1;
  while (s.length <= passStart + passLength) {
    s += [...s.slice(i - 1, 2 * i - 1)].reverse().join("");
    i += 1;
  }

  return s.slice(+passStart - 1, +passStart - 1 + +passLength);
}

function part2() {
  const [_, seed, passStart, passLength] = input.match(
    /Seed: (\S+)\sPassword start: (\d+)\sPassword length: (\d+)/,
  );

  const l = seed.length;

  function getLetter(index) {
    if (index < l) return seed[index];
    const n = Math.ceil(Math.sqrt(1 + 8 * (index - l + 1)) / 2 - 1 / 2);
    const lastIndex = l + (n * (n + 1)) / 2 - 1;
    const diff = lastIndex - index;
    const prevIndex = n - 1 + diff;
    return getLetter(prevIndex);
  }

  let s = "";
  const start = +passStart - 1 + 100000000000000;
  for (let i = start; i < start + +passLength; i++) {
    s += getLetter(i);
  }

  return s;
}

console.log(part1());
console.log(part2());
