import { readFileSync } from "fs";

const input = readFileSync("../input.txt").toString().trim();

function part1() {
  let current = "r";
  const ws = "roygbvroygbv";
  let distance = 0;

  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    const a = ws.indexOf(current);
    const b = ws.slice(a + 1).indexOf(c);
    distance += b + 1;
    current = c;
  }

  return distance;
}

function part2() {
  let counts = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0,
  };

  for (const c of input) {
    counts[c] += 1;
  }

  let current = "r";
  const ws = "roygbvroygbv";
  let distance = 0;

  while (Object.values(counts).some((x) => x > 0)) {
    const a = ws.indexOf(current);
    const cs = ws.slice(a + 1, a + 7);
    for (const c of [...cs].toReversed()) {
      if (counts[c] > 0) {
        const b = cs.indexOf(c);
        distance += b + 1 + 6 * (counts[c] - 1);
        current = c;
        counts[c] = 0;
        break;
      }
    }
  }

  return distance;
}

console.log(`Part 1: ${part1()}`);
console.log(`Part 2: ${part2()}`);
