import { readFileSync } from "fs";

const input = readFileSync("../input.txt").toString().trim();

function part1() {
  let map = input.split("\n");
  let h = map.length;
  let w = map[0].length;

  map = ["#".repeat(w), ...map, "#".repeat(w)].map((r) => [...`#${r}#`]);
  h += 2;
  w += 2;

  const graph = {};

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (map[y][x] === "#") graph[i] = [];
      if (map[y][x] === ".") graph[i] = [i - w, i + 1, i + w, i - 1];
      if (map[y][x] === "|") graph[i] = [i - w, i + w];
      if (map[y][x] === "-") graph[i] = [i + 1, i - 1];
      if (map[y][x] === "F") graph[i] = [i + 1, i + w];
      if (map[y][x] === "7") graph[i] = [i + w, i - 1];
      if (map[y][x] === "L") graph[i] = [i - w, i + 1];
      if (map[y][x] === "J") graph[i] = [i - w, i - 1];
    }
  }

  const equals = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

  function update(x, y) {
    if (map[y][x] !== ".") return false;
    const i = y * w + x;

    const cs = [];
    const hs = [];
    let c = "";
    let h = "";
    if (graph[i - w].includes(i)) {
      c += "U";
      cs.push(i - w);
      if (map[y - 1][x] !== ".") {
        h += "U";
        hs.push(i - w);
      }
    }
    if (graph[i + 1].includes(i)) {
      c += "R";
      cs.push(i + 1);
      if (map[y][x + 1] !== ".") {
        h += "R";
        hs.push(i + 1);
      }
    }
    if (graph[i + w].includes(i)) {
      c += "D";
      cs.push(i + w);
      if (map[y + 1][x] !== ".") {
        h += "D";
        hs.push(i + w);
      }
    }
    if (graph[i - 1].includes(i)) {
      c += "L";
      cs.push(i - 1);
      if (map[y][x - 1] !== ".") {
        h += "L";
        hs.push(i - 1);
      }
    }

    if (h === "UR") {
      map[y][x] = "L";
      graph[i] = hs;
      return true;
    }
    if (h === "UD") {
      map[y][x] = "|";
      graph[i] = hs;
      return true;
    }
    if (h === "UL") {
      map[y][x] = "J";
      graph[i] = hs;
      return true;
    }
    if (h === "RD") {
      map[y][x] = "F";
      graph[i] = hs;
      return true;
    }
    if (h === "RL") {
      map[y][x] = "-";
      graph[i] = hs;
      return true;
    }
    if (h === "DL") {
      map[y][x] = "7";
      graph[i] = hs;
      return true;
    }

    if (equals(graph[i], cs)) {
      return false;
    }

    if (c === "UR") map[y][x] = "L";
    if (c === "UD") map[y][x] = "|";
    if (c === "UL") map[y][x] = "J";
    if (c === "RD") map[y][x] = "F";
    if (c === "RL") map[y][x] = "-";
    if (c === "DL") map[y][x] = "7";

    graph[i] = cs;
    return true;
  }

  function recur(x, y) {
    if (update(x, y)) {
      recur(x, y - 1);
      recur(x + 1, y);
      recur(x, y + 1);
      recur(x - 1, y);
    }
  }

  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      recur(x, y);
    }
  }

  const costs = {
    "|": 2,
    "-": 3,
    F: 5,
    7: 7,
    L: 11,
    J: 13,
    ".": 0,
    "#": 0,
  };

  let sum = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const factor = 1 + (y - 1) + 1000 * (x - 1);
      sum += factor * costs[map[y][x]];
    }
  }
  return sum;
}

function part2() {
  let initialMap = input.split("\n");
  let h = initialMap.length;
  let w = initialMap[0].length;

  initialMap = ["#".repeat(w), ...initialMap, "#".repeat(w)].map((r) => [...`#${r}#`]);
  h += 2;
  w += 2;

  function _deduce(inputMap) {
    const map = inputMap.map((row) => row.slice());
    const graph = {};

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (map[y][x] === "#") graph[i] = [];
        if (map[y][x] === ".") graph[i] = [i - w, i + 1, i + w, i - 1];
        if (map[y][x] === "|") graph[i] = [i - w, i + w];
        if (map[y][x] === "-") graph[i] = [i + 1, i - 1];
        if (map[y][x] === "F") graph[i] = [i + 1, i + w];
        if (map[y][x] === "7") graph[i] = [i + w, i - 1];
        if (map[y][x] === "L") graph[i] = [i - w, i + 1];
        if (map[y][x] === "J") graph[i] = [i - w, i - 1];
      }
    }

    const equals = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

    function update(x, y) {
      if (map[y][x] !== ".") return false;
      const i = y * w + x;

      const cs = [];
      const hs = [];
      let c = "";
      let h = "";
      if (graph[i - w].includes(i)) {
        c += "U";
        cs.push(i - w);
        if (map[y - 1][x] !== ".") {
          h += "U";
          hs.push(i - w);
        }
      }
      if (graph[i + 1].includes(i)) {
        c += "R";
        cs.push(i + 1);
        if (map[y][x + 1] !== ".") {
          h += "R";
          hs.push(i + 1);
        }
      }
      if (graph[i + w].includes(i)) {
        c += "D";
        cs.push(i + w);
        if (map[y + 1][x] !== ".") {
          h += "D";
          hs.push(i + w);
        }
      }
      if (graph[i - 1].includes(i)) {
        c += "L";
        cs.push(i - 1);
        if (map[y][x - 1] !== ".") {
          h += "L";
          hs.push(i - 1);
        }
      }

      if (c.length < 2 || h.length > 2) throw new Error("Impossible");

      if (h === "UR") {
        map[y][x] = "L";
        graph[i] = hs;
        return true;
      }
      if (h === "UD") {
        map[y][x] = "|";
        graph[i] = hs;
        return true;
      }
      if (h === "UL") {
        map[y][x] = "J";
        graph[i] = hs;
        return true;
      }
      if (h === "RD") {
        map[y][x] = "F";
        graph[i] = hs;
        return true;
      }
      if (h === "RL") {
        map[y][x] = "-";
        graph[i] = hs;
        return true;
      }
      if (h === "DL") {
        map[y][x] = "7";
        graph[i] = hs;
        return true;
      }

      if (equals(graph[i], cs)) {
        return false;
      }

      if (c === "UR") map[y][x] = "L";
      if (c === "UD") map[y][x] = "|";
      if (c === "UL") map[y][x] = "J";
      if (c === "RD") map[y][x] = "F";
      if (c === "RL") map[y][x] = "-";
      if (c === "DL") map[y][x] = "7";

      graph[i] = cs;
      return true;
    }

    function recur(x, y) {
      if (update(x, y)) {
        recur(x, y - 1);
        recur(x + 1, y);
        recur(x, y + 1);
        recur(x - 1, y);
      }
    }

    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        recur(x, y);
      }
    }

    return map;
  }

  function deduce(inputMap) {
    try {
      return _deduce(inputMap);
    } catch {
      return false;
    }
  }

  function availableNext(map) {
    const graph = {};

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (map[y][x] === "#") graph[i] = [];
        if (map[y][x] === ".") graph[i] = [i - w, i + 1, i + w, i - 1];
        if (map[y][x] === "|") graph[i] = [i - w, i + w];
        if (map[y][x] === "-") graph[i] = [i + 1, i - 1];
        if (map[y][x] === "F") graph[i] = [i + 1, i + w];
        if (map[y][x] === "7") graph[i] = [i + w, i - 1];
        if (map[y][x] === "L") graph[i] = [i - w, i + 1];
        if (map[y][x] === "J") graph[i] = [i - w, i - 1];
      }
    }

    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        if (map[y][x] === ".") {
          const i = y * w + x;
          let c = "";
          if (graph[i - w].includes(i)) {
            c += "U";
          }
          if (graph[i + 1].includes(i)) {
            c += "R";
          }
          if (graph[i + w].includes(i)) {
            c += "D";
          }
          if (graph[i - 1].includes(i)) {
            c += "L";
          }

          const newMaps = [];

          if (c.includes("U") && c.includes("D")) {
            const newMap = map.map((row) => row.slice());
            newMap[y][x] = "|";
            newMaps.push(newMap);
          }
          if (c.includes("L") && c.includes("R")) {
            const newMap = map.map((row) => row.slice());
            newMap[y][x] = "-";
            newMaps.push(newMap);
          }
          if (c.includes("D") && c.includes("R")) {
            const newMap = map.map((row) => row.slice());
            newMap[y][x] = "F";
            newMaps.push(newMap);
          }
          if (c.includes("L") && c.includes("D")) {
            const newMap = map.map((row) => row.slice());
            newMap[y][x] = "7";
            newMaps.push(newMap);
          }
          if (c.includes("U") && c.includes("R")) {
            const newMap = map.map((row) => row.slice());
            newMap[y][x] = "L";
            newMaps.push(newMap);
          }
          if (c.includes("U") && c.includes("L")) {
            const newMap = map.map((row) => row.slice());
            newMap[y][x] = "J";
            newMaps.push(newMap);
          }

          if (newMaps.length > 0) return newMaps;
        }
      }
    }

    return [];
  }

  const total = initialMap.flat().filter((c) => c !== "#").length;

  function isViable(map) {
    const graph = {};

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (map[y][x] === "#") graph[i] = [];
        if (map[y][x] === ".") graph[i] = [];
        if (map[y][x] === "|") graph[i] = [i - w, i + w];
        if (map[y][x] === "-") graph[i] = [i + 1, i - 1];
        if (map[y][x] === "F") graph[i] = [i + 1, i + w];
        if (map[y][x] === "7") graph[i] = [i + w, i - 1];
        if (map[y][x] === "L") graph[i] = [i - w, i + 1];
        if (map[y][x] === "J") graph[i] = [i - w, i - 1];
      }
    }

    const globalVisited = new Set();

    const cells = map.flat();

    for (let i = 0; i < cells.length; i++) {
      if (graph[i].length === 0 || globalVisited.has(i)) continue;

      const s = [i];
      globalVisited.add(i);
      let count = 0;
      let open = false;
      while (s.length) {
        const j = s.pop();
        count++;

        for (const k of graph[j]) {
          if (cells[k] === ".") {
            open = true;
            continue;
          }

          if (!graph[k]?.includes(j)) return false;

          if (!globalVisited.has(k)) {
            globalVisited.add(k);
            s.push(k);
          }
        }
      }

      if (!open && count !== total) return false;
    }

    return true;
  }

  function solve(map) {
    const deduced = deduce(map);
    if (!deduced) return false;

    if (!isViable(deduced)) return false;
    if (!deduced.some((row) => row.includes("."))) return deduced;

    const nextOnes = availableNext(deduced);

    for (const next of nextOnes) {
      const solved = solve(next);
      if (solved) return solved;
    }

    return false;
  }

  const solvedMap = solve(initialMap);

  // console.log(
  //   solvedMap
  //     .slice(1, -1)
  //     .map((r) => r.slice(1, -1).join(""))
  //     .join("\n"),
  // );

  const costs = {
    "|": 2,
    "-": 3,
    F: 5,
    7: 7,
    L: 11,
    J: 13,
    ".": 0,
    "#": 0,
  };

  let sum = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const factor = 1 + (y - 1) + 1000 * (x - 1);
      sum += factor * costs[solvedMap[y][x]];
    }
  }
  return sum;
}

console.log(part1());
console.log(part2());
