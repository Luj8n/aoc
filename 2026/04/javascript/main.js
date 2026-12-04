import { readFileSync } from "fs";

const input = readFileSync("../input.txt").toString().trim();

function part1() {
  const barcodes = input.split("\n");

  function fits(barcode, n) {
    const map = new Map();
    for (let i = 0; i < barcode.length; i++) {
      const c = barcode[i];
      const j = i % n;
      if (c === "?") continue;
      if (map.has(j)) {
        if (map.get(j) !== c) return false;
      } else {
        map.set(j, c);
      }
    }
    return true;
  }

  let total = 0;

  for (const barcode of barcodes) {
    for (let n = 1; n <= barcode.length; n++) {
      if (fits(barcode, n)) {
        total += n;
        break;
      }
    }
  }

  return total;
}

function part2() {
  const barcode = input.split("\n").join("");

  function fits(barcode, n) {
    const map = new Map();
    for (let i = 0; i < barcode.length; i++) {
      const c = barcode[i];
      const j = i % n;
      if (c === "?") continue;
      if (map.has(j)) {
        if (map.get(j) !== c) return false;
      } else {
        map.set(j, c);
      }
    }
    return true;
  }

  for (let n = 1; n <= barcode.length; n++) {
    if (fits(barcode, n)) {
      return n;
    }
  }
}

console.log(`Part 1: ${part1()}`);
console.log(`Part 2: ${part2()}`);
