import { readFileSync } from "fs";

const input = readFileSync("../input.txt").toString().trim();

function part1() {
  const lines = input.split("\n");
  let code = "";
  const re = /acc = (?:(acc \+ -?\d+)|(-?\d+ - acc))(?: if (acc [><] -?\d+))?/;
  for (const line of lines) {
    const [, a, b, c] = line.match(re);
    if (c) code += `if (${c}) acc = ${a || b}\n`;
    else code += `acc = ${a || b}\n`;
  }
  let acc = 2026;
  eval(code);
  return acc;
}

class RangeCount {
  constructor() {
    // Sorted ascending by .a; never overlap; only integer values; [a, b) intervals (a < b); count != 0.
    this.ranges = [];
  }

  addRange(a, b, count) {
    if (a > b) throw new Error("`a` should be `<= b`");

    if (a === b || count === 0) return;

    this.mergeRanges([{ a, b, count }]);
  }

  mergeRanges(otherRanges) {
    if (otherRanges.length === 0) return;
    if (this.ranges.length === 0) {
      this.ranges = otherRanges;
      return;
    }

    const newRanges = [];

    function append(a, b, count) {
      if (a >= b || count === 0) return;

      const prev = newRanges[newRanges.length - 1];

      if (prev && prev.b === a && prev.count === count) {
        prev.b = b;
      } else {
        newRanges.push({ a, b, count });
      }
    }

    let i = 0;
    let j = 0;

    let at = Math.min(this.ranges[0].a, otherRanges[0].a);

    while (i < this.ranges.length || j < otherRanges.length) {
      const l = this.ranges[i];
      const r = otherRanges[j];

      const inL = l && l.a <= at;
      const inR = r && r.a <= at;

      const nextL = l ? (inL ? l.b : l.a) : Infinity;
      const nextR = r ? (inR ? r.b : r.a) : Infinity;

      const next = Math.min(nextL, nextR);

      const count = (inL ? l.count : 0) + (inR ? r.count : 0);

      append(at, next, count);

      at = next;

      if (l && l.b === at) i++;
      if (r && r.b === at) j++;
    }

    this.ranges = newRanges;
  }

  // for all x: x' = a*x + b, a is ±1
  map(a, b) {
    if (a === 1) {
      for (const r of this.ranges) {
        r.a += b;
        r.b += b;
      }
    } else if (a === -1) {
      for (const r of this.ranges) {
        const { a: at, b: bt } = r;

        r.a = -bt + 1 + b;
        r.b = -at + 1 + b;
      }

      this.ranges.reverse();
    } else {
      throw new Error("`a` must be ±1");
    }
  }

  // if mapLeft is true => for all t < x: x' = a*x + b, a is ±1
  // if mapLeft is false => for all t >= x: x' = a*x + b, a is ±1
  _mapPartial(x, a, b, mapLeft) {
    const left = [];
    const right = [];

    for (const r of this.ranges) {
      if (r.a < x) {
        left.push({
          a: r.a,
          b: Math.min(r.b, x),
          count: r.count,
        });
      }

      if (r.b > x) {
        right.push({
          a: Math.max(r.a, x),
          b: r.b,
          count: r.count,
        });
      }
    }

    const mapped = new RangeCount();
    mapped.ranges = mapLeft ? left : right;
    mapped.map(a, b);

    this.ranges = mapLeft ? right : left;
    this.mergeRanges(mapped.ranges);
  }

  // for all t < x: x' = a*x + b, a is ±1
  mapLessThan(x, a, b) {
    this._mapPartial(x, a, b, true);
  }

  // for all t > x: x' = a*x + b, a is ±1
  mapMoreThan(x, a, b) {
    this._mapPartial(x + 1, a, b, false);
  }

  getCount(x) {
    let l = 0;
    let r = this.ranges.length - 1;

    while (l <= r) {
      const m = l + ~~((r - l) / 2);
      if (this.ranges[m].b <= x) {
        l = m + 1;
      } else if (this.ranges[m].a > x) {
        r = m - 1;
      } else {
        return this.ranges[m].count;
      }
    }

    return 0;
  }
}

function part2() {
  const lines = input.split("\n");

  const re = /acc = (?:acc \+ (-?\d+)|(-?\d+) - acc)(?: if acc ([><]) (-?\d+))?/;

  const rc = new RangeCount();
  rc.addRange(-Infinity, Infinity, 1);

  for (const line of lines) {
    const [, a, b, c, d] = line.match(re);

    const scalar = a ? 1 : -1;
    const offset = a ? +a : +b;

    if (c === "<") {
      rc.mapLessThan(+d, scalar, offset);
    } else if (c === ">") {
      rc.mapMoreThan(+d, scalar, offset);
    } else {
      rc.map(scalar, offset);
    }
  }

  return rc.getCount(2026);
}

console.log(part1());
console.log(part2());
