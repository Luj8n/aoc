import { readFileSync } from "fs";

const input = readFileSync("../input.txt").toString().trim();

function part1() {
  const map = input.trim().split("\n");
  const h = map.length;
  const w = map[0].length;

  function isTree(x, y) {
    if (x < 0 || y < 0 || x >= w || y >= h) return false;
    return map[y][x] == "#";
  }

  function isSquare(x, y, n) {
    return isTree(x, y) && isTree(x + n, y) && isTree(x + n, y + n) && isTree(x, y + n);
  }

  let squares = 0;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      for (let n = 1; n < Math.min(h, w); n++) {
        if (isSquare(x, y, n)) squares += 1;
      }
    }
  }

  return squares;
}

function part2() {
  const map = input.trim().split("\n");
  const h = map.length;
  const w = map[0].length;

  function isTree(x, y) {
    if (x < 0 || y < 0 || x >= w || y >= h) return false;
    return map[y][x] == "#";
  }

  function isSquare(x, y, n, r) {
    return (
      isTree(x + r, y) && isTree(x + n, y + r) && isTree(x + n - r, y + n) && isTree(x, y + n - r)
    );
  }

  let squares = 0;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      for (let n = 1; n < Math.min(h, w); n++) {
        for (let r = 0; r < n; r++) {
          if (isSquare(x, y, n, r)) squares += 1;
        }
      }
    }
  }

  return squares;
}

console.log(`Part 1: ${part1()}`);
console.log(`Part 2: ${part2()}`);
