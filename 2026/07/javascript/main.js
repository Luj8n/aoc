import { readFileSync } from "fs";

const input = readFileSync("../input.txt").toString().trim();

function part1() {
  const reAt = /(\S+) is at (\d+),(\d+)/;
  const reOffset = /(\S+) is ([+-]\d+),([+-]\d+) from (\S+)/;
  const reBetween = /(\S+) is between (\S+) and (\S+)/;

  function parseAt(line) {
    const [_, a, x, y] = line.match(reAt);
    return [a, +x, +y];
  }

  function parseOffset(line) {
    const [_, a, dx, dy, b] = line.match(reOffset);
    return [a, b, +dx, +dy];
  }

  function parseBetween(line) {
    const [_, b, a, c] = line.match(reBetween);
    return [b, a, c];
  }

  const ats = [];
  const offsets = [];
  const betweens = [];

  for (const line of input.split("\n")) {
    if (reAt.test(line)) ats.push(parseAt(line));
    else if (reOffset.test(line)) offsets.push(parseOffset(line));
    else if (reBetween.test(line)) betweens.push(parseBetween(line));
  }

  const vars = {};

  for (const [v, x, y] of ats) {
    vars[v] = [x, y];
  }

  function useOffset([a, b, dx, dy]) {
    if (vars[a] && vars[b]) return false;
    if (vars[b]) {
      vars[a] = [vars[b][0] + dx, vars[b][1] + dy];
      return true;
    } else if (vars[a]) {
      vars[b] = [vars[a][0] - dx, vars[a][1] - dy];
      return true;
    }
    return false;
  }

  function useBetween([b, a, c]) {
    if (vars[a] && vars[b] && vars[c]) return false;
    if (vars[a] && vars[b]) {
      vars[c] = [2 * vars[b][0] - vars[a][0], 2 * vars[b][1] - vars[a][1]];
      return true;
    } else if (vars[b] && vars[c]) {
      vars[a] = [2 * vars[b][0] - vars[c][0], 2 * vars[b][1] - vars[c][1]];
      return true;
    } else if (vars[a] && vars[c]) {
      vars[b] = [(vars[a][0] + vars[c][0]) / 2, (vars[a][1] + vars[c][1]) / 2];
      return true;
    }
    return false;
  }

  while (true) {
    for (const offset of offsets) {
      useOffset(offset);
    }

    for (const between of betweens) {
      useBetween(between);
    }

    if (vars["SHOVEL"]) break;
  }

  return vars["SHOVEL"].join(",");
}

function solveMatrix(matrix, vars) {
  function multRow(index, scalar) {
    if (scalar === 1) return;
    matrix[index] = matrix[index].map((x) => x * scalar);
  }

  // a -= k * b
  function subtractRow(a, b, scalar) {
    for (let i = 0; i < matrix[0].length; i++) {
      matrix[a][i] -= scalar * matrix[b][i];
    }
  }

  function swapRows(i, j) {
    if (i === j) return;
    const temp = matrix[i];
    matrix[i] = matrix[j];
    matrix[j] = temp;
  }

  let y = 0;
  let x = 0;
  while (x < vars && y < matrix.length) {
    let foundPivot = false;
    for (let ty = y; ty < matrix.length; ty++) {
      if (matrix[ty][x] !== 0) {
        swapRows(ty, y);
        foundPivot = true;
        break;
      }
    }

    if (!foundPivot) {
      x += 1;
      continue;
    }

    // Normalize row
    multRow(y, 1 / matrix[y][x]);

    for (let ty = 0; ty < matrix.length; ty++) {
      if (y !== ty && matrix[ty][x] !== 0) {
        subtractRow(ty, y, matrix[ty][x]);
      }
    }

    x += 1;
    y += 1;
  }

  return matrix;
}

function part2() {
  const reAt = /(\S+) is at (\d+),(\d+)/;
  const reOffset = /(\S+) is ([+-]\d+),([+-]\d+) from (\S+)/;
  const reBetween = /(\S+) is between (\S+) and (\S+)/;

  const unique = new Set();

  function parseAt(line) {
    const [_, a, x, y] = line.match(reAt);
    unique.add(a);
    return [a, +x, +y];
  }

  function parseOffset(line) {
    const [_, a, dx, dy, b] = line.match(reOffset);
    unique.add(a);
    unique.add(b);
    return [a, b, +dx, +dy];
  }

  function parseBetween(line) {
    const [_, b, a, c] = line.match(reBetween);
    unique.add(a);
    unique.add(b);
    unique.add(c);
    return [b, a, c];
  }

  const ats = [];
  const offsets = [];
  const betweens = [];

  for (const line of input.split("\n")) {
    if (reAt.test(line)) ats.push(parseAt(line));
    else if (reOffset.test(line)) offsets.push(parseOffset(line));
    else if (reBetween.test(line)) betweens.push(parseBetween(line));
  }

  const labels = [...unique];
  const inverseLabel = {};

  for (let i = 0; i < labels.length; i++) {
    inverseLabel[labels[i]] = i;
  }

  const matrix = [];
  const width = labels.length + 2;
  const xIndex = labels.length;
  const yIndex = labels.length + 1;

  for (const [a, x, y] of ats) {
    const row = new Array(width).fill(0);

    row[inverseLabel[a]] = 1;
    row[xIndex] = x;
    row[yIndex] = y;

    matrix.push(row);
  }

  for (const [a, b, dx, dy] of offsets) {
    const row = new Array(width).fill(0);

    row[inverseLabel[a]] = 1;
    row[inverseLabel[b]] = -1;
    row[xIndex] = dx;
    row[yIndex] = dy;

    matrix.push(row);
  }

  for (const [b, a, c] of betweens) {
    const row = new Array(width).fill(0);

    row[inverseLabel[a]] = -1;
    row[inverseLabel[b]] = 2;
    row[inverseLabel[c]] = -1;
    row[xIndex] = 0;
    row[yIndex] = 0;

    matrix.push(row);
  }

  const solved = solveMatrix(matrix, labels.length);

  const x = inverseLabel["X"];

  if (x === undefined) return undefined;

  for (let y = 0; y < solved.length; y++) {
    if (solved[y][x] !== 0) {
      return `${solved[y][xIndex]},${solved[y][yIndex]}`;
    }
  }
}

console.log(part1());
console.log(part2());
