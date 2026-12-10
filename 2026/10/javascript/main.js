import { readFileSync } from "fs";
import { MinPriorityQueue } from "./queue.js";

const input = readFileSync("../input.txt").toString().trim();

function part1() {
  const regions = input.split("\n\n");

  function solveRegion(region) {
    const map = region.split("\n").map((r) => [...r]);
    const h = map.length;
    const w = map[0].length;

    function closestShelter(startX, startY) {
      const q = [[startX, startY, 0]];

      const visited = new Set();
      visited.add(startY * w + startX);
      while (q.length) {
        const [x, y, d] = q.shift();

        if (map[y][x] === "S") return d;

        const ds = [
          [0, -1],
          [1, 0],
          [0, 1],
          [-1, 0],
        ];

        for (const [dx, dy] of ds) {
          const nx = x + dx;
          const ny = y + dy;
          const i = ny * w + nx;

          if (map[ny][nx] !== "#" && !visited.has(i)) {
            q.push([nx, ny, d + 1]);
            visited.add(i);
          }
        }
      }

      throw new Error("No shelter found");
    }

    let sum = 0;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (map[y][x] === "@") {
          sum += closestShelter(x, y);
        }
      }
    }

    return sum;
  }

  let product = 1;
  for (const region of regions) {
    product *= solveRegion(region);
  }

  return product;
}

function part2() {
  const regions = input.split("\n\n");

  function solveRegion(region) {
    const map = region.split("\n").map((r) => [...r]);
    const h = map.length;
    const w = map[0].length;

    const initialRobots = [];
    const distances = {};

    function updateDistancesMap(startX, startY) {
      const q = [[startX, startY, 0]];

      const visited = new Set();
      visited.add(startY * w + startX);
      while (q.length) {
        const [x, y, d] = q.shift();
        const i = y * w + x;

        distances[i] = Math.min(distances[i] ?? Infinity, d);

        const ds = [
          [0, -1],
          [1, 0],
          [0, 1],
          [-1, 0],
        ];

        for (const [dx, dy] of ds) {
          const nx = x + dx;
          const ny = y + dy;
          const i = ny * w + nx;

          if (map[ny][nx] !== "#" && !visited.has(i)) {
            q.push([nx, ny, d + 1]);
            visited.add(i);
          }
        }
      }

      return map;
    }

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (map[y][x] === "@") {
          initialRobots.push([x, y]);
        } else if (map[y][x] === "S") {
          updateDistancesMap(x, y);
        }
      }
    }

    function getKey(robots) {
      return robots.map(([x, y]) => y * w + x).join(",");
    }

    function heuristic(robots) {
      let max = 0;
      for (const [x, y] of robots) {
        max = Math.max(max, distances[y * w + x]);
      }
      return max;
    }

    const q = new MinPriorityQueue((v) => v[1] + v[2]);
    q.enqueue([initialRobots, 0, heuristic(initialRobots)]);

    const visited = new Map();
    visited.set(getKey(initialRobots), 0);

    function moveRobots(robots, dx, dy) {
      const newRobots = [];
      for (const [x, y] of robots) {
        if (map[y + dy][x + dx] === "#") newRobots.push([x, y]);
        else newRobots.push([x + dx, y + dy]);
      }
      return newRobots;
    }

    while (!q.isEmpty()) {
      const [robots, d, _] = q.dequeue();

      if (d > visited.get(getKey(robots))) continue;

      if (robots.every(([x, y]) => map[y][x] === "S")) return d;

      const ds = [
        [0, -1],
        [1, 0],
        [0, 1],
        [-1, 0],
      ];

      for (const [dx, dy] of ds) {
        const newRobots = moveRobots(robots, dx, dy);
        const key = getKey(newRobots);

        if ((visited.get(key) ?? Infinity) <= d + 1) continue;

        visited.set(key, d + 1);
        q.enqueue([newRobots, d + 1, heuristic(newRobots)]);
      }
    }

    throw new Error("Couldn't find the solution");
  }

  let product = 1;
  for (const region of regions) {
    product *= solveRegion(region);
  }

  return product;
}

console.log(part1());
console.log(part2());
