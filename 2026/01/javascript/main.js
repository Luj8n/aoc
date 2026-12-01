import { readFileSync } from "fs";

const input = readFileSync("../input.txt").toString().trim();

function part1() {
  const ids = input.trim().split("\n");

  let counts = {};

  for (const id of ids) {
    if (counts[id] === undefined) counts[id] = 0;
    counts[id] += 1;
  }

  return Object.entries(counts)
    .toSorted(([, a], [, b]) => b - a)
    .map(([k, _]) => k)
    .slice(0, 3)
    .reduce((a, c) => a * c, 1);
}

function part2() {
  const ids = input.trim().split("\n");

  let counts = {};

  for (const id of ids) {
    if (counts[id] === undefined) counts[id] = 0;
    counts[id] += 1;
  }

  return Object.entries(counts)
    .toSorted(([, a], [, b]) => a - b)
    .map(([k, _]) => k)
    .slice(0, 3)
    .reduce((a, c) => a * c, 1);
}

console.log(`Part 1: ${part1()}`);
console.log(`Part 2: ${part2()}`);
