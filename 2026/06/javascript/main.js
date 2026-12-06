import { readFileSync } from "fs";

const input = readFileSync("../input.txt").toString().trim();

function part1() {
  const lightsMap = {};

  function addFromTo(a, b) {
    if (lightsMap[a] === undefined) lightsMap[a] = [];
    if (!lightsMap[a].includes(b)) lightsMap[a].push(b);
  }

  for (const line of input.split("\n").map((x) => x.trim())) {
    const [as, bs] = line.split("-").map((x) => x.split(","));

    for (const a of as) {
      for (const b of bs) {
        addFromTo(a, b);
        addFromTo(b, a);
      }
    }
  }

  const lights = Object.entries(lightsMap);

  // choose arbitrarily one corner
  const topLeftCorner = lights.filter(([_, bs]) => bs.length === 2)[0][0];

  const map = { 0: {} };

  function out(light) {
    return lightsMap[light].length;
  }

  // construct the first line
  let cur = topLeftCorner;
  let firstX = 0;
  const visited = new Set();

  while (true) {
    map[0][firstX] = cur;
    visited.add(cur);
    const bs = lightsMap[cur];

    if (cur === topLeftCorner) {
      cur = bs.filter((v) => out(v) === 3 && !visited.has(v))[0];
    } else if (out(cur) === 3) {
      const next = bs.filter((v) => out(v) === 3 && !visited.has(v))[0];
      if (next === undefined) cur = bs.filter((v) => out(v) === 2 && !visited.has(v))[0];
      else cur = next;
    } else if (out(cur) === 2) {
      break;
    }
    firstX += 1;
  }

  const size = firstX + 1;

  // build the rest of the map

  for (let y = 1; y < size; y++) {
    map[y] = {};
    for (let x = 0; x < size; x++) {
      const v = lightsMap[map[y - 1][x]].filter((p) => !visited.has(p))[0];
      map[y][x] = v;
      visited.add(v);
    }
  }

  const middle = ~~(size / 2);

  return map[middle][middle];
}

// Ideally we'd construct the map from the initial map, instead of making four different rotations and then testing them.
function part2(initialMap) {
  const lightsMap = {};

  function addFromTo(a, b) {
    if (lightsMap[a] === undefined) lightsMap[a] = [];
    if (!lightsMap[a].includes(b)) lightsMap[a].push(b);
  }

  for (const line of input.split("\n").map((x) => x.trim())) {
    const [as, bs] = line.split("-").map((x) => x.split(","));

    for (const a of as) {
      for (const b of bs) {
        addFromTo(a, b);
        addFromTo(b, a);
      }
    }
  }

  const lights = Object.entries(lightsMap);

  function makeMap(topLeftCorner) {
    const map = { 0: {} };

    function out(light) {
      return lightsMap[light].length;
    }

    // construct the first line
    let cur = topLeftCorner;
    let firstX = 0;
    const visited = new Set();

    while (true) {
      map[0][firstX] = cur;
      visited.add(cur);
      const bs = lightsMap[cur];

      if (cur === topLeftCorner) {
        cur = bs.filter((v) => out(v) === 3 && !visited.has(v))[0];
      } else if (out(cur) === 3) {
        const next = bs.filter((v) => out(v) === 3 && !visited.has(v))[0];
        if (next === undefined) cur = bs.filter((v) => out(v) === 2 && !visited.has(v))[0];
        else cur = next;
      } else if (out(cur) === 2) {
        break;
      }
      firstX += 1;
    }

    const size = firstX + 1;

    // build the rest of the map

    for (let y = 1; y < size; y++) {
      map[y] = {};
      for (let x = 0; x < size; x++) {
        const v = lightsMap[map[y - 1][x]].filter((p) => !visited.has(p))[0];
        map[y][x] = v;
        visited.add(v);
      }
    }

    return map;
  }

  function lookupLight(map, light) {
    for (const [y, xs] of Object.entries(map)) {
      for (const [x, v] of Object.entries(xs)) {
        if (v == light) return [x, y];
      }
    }
  }

  function offsetMap(map) {
    const a = lookupLight(initialMap, 1);
    const b = lookupLight(map, 1);
    const dx = a[0] - b[0];
    const dy = a[1] - b[1];
    const size = Object.keys(map).length;

    const newMap = {};
    for (let y = 0; y < size; y++) {
      newMap[y + dy] = {};
      for (let x = 0; x < size; x++) {
        newMap[y + dy][x + dx] = map[y][x];
      }
    }
    return newMap;
  }

  for (const corner of lights.filter(([_, bs]) => bs.length === 2).map(([v, _]) => v)) {
    const map = makeMap(corner);
    const newMap = offsetMap(map);

    if (
      [1, 2, 3].every(
        (v) => lookupLight(newMap, v).join(",") === lookupLight(initialMap, v).join(","),
      )
    ) {
      // return lookupLight(newMap, 2026).join(",");
      return lookupLight(newMap, 7).join(",");
    }
  }
}

console.log(`Part 1: ${part1()}`);

// Don't like this hardcoding, but there's no way around it...
// console.log(`Part 2: ${part2({ 30: { 47: 1 }, 59: { 29: 2 }, 35: { 56: 3 } })}`);
console.log(`Part 2: ${part2({ 20: { 11: 1, 12: 3 }, 22: { 10: 2 } })}`);
