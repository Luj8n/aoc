import { readFileSync } from "fs";

const input = readFileSync("../input.txt").toString().trim();

function part1() {
  const append = [...input.matchAll(/\[(\d+)\]/g)].map((x) => x[1]);
  const multiply = [...input.matchAll(/\[\*(\d+)\]/g)].map((x) => x[1]);
  const divide = [...input.matchAll(/\[\/(\d+)\]/g)].map((x) => x[1]);
  const map = [...input.matchAll(/\[(\d+)->(\d+)\]/g)].map((x) => [x[1], x[2]]);
  const hasOct = /\[oct\]/.test(input);
  const hasBksp = /\[bksp\]/.test(input);

  const rules = [
    ...append.map((x) => ({ type: "append", rule: x })),
    ...multiply.map((x) => ({ type: "multiply", rule: x })),
    ...divide.map((x) => ({ type: "divide", rule: x })),
    ...map.map((x) => ({ type: "map", rule: x })),
    ...(hasOct ? [{ type: "oct" }] : []),
    ...(hasBksp ? [{ type: "bksp" }] : []),
  ];

  function runAppend(screen, rule) {
    if (screen === "0") return rule;
    return screen + rule;
  }

  function runMultiply(screen, rule) {
    if (screen === "0") return "0";
    return +screen * +rule + "";
  }

  function runDivide(screen, rule) {
    return ~~(+screen / +rule) + "";
  }

  function runMap(screen, rule) {
    return screen.replaceAll(rule[0], rule[1]);
  }

  function runOct(screen) {
    return (+screen).toString(8);
  }

  function runBksp(screen) {
    if (screen.length <= 1) return "0";
    return screen.slice(0, -1);
  }

  function runRule(screen, rule) {
    if (rule.type === "append") return runAppend(screen, rule.rule);
    if (rule.type === "multiply") return runMultiply(screen, rule.rule);
    if (rule.type === "divide") return runDivide(screen, rule.rule);
    if (rule.type === "map") return runMap(screen, rule.rule);
    if (rule.type === "oct") return runOct(screen);
    if (rule.type === "bksp") return runBksp(screen);
  }

  function recur(screen, depth) {
    if (depth === 3) return [screen];

    const out = [screen];
    for (const rule of rules) {
      out.push(...recur(runRule(screen, rule), depth + 1));
    }

    return out;
  }

  const outputs = new Set(recur("0", 0));

  return [...outputs].reduce((a, c) => a + +c, 0);
}

function part2() {
  const append = [...input.matchAll(/\[(\d+)\]/g)].map((x) => x[1]);
  const multiply = [...input.matchAll(/\[\*(\d+)\]/g)].map((x) => x[1]);
  const divide = [...input.matchAll(/\[\/(\d+)\]/g)].map((x) => x[1]);
  const map = [...input.matchAll(/\[(\d+)->(\d+)\]/g)].map((x) => [x[1], x[2]]);
  const hasOct = /\[oct\]/.test(input);
  const hasBksp = /\[bksp\]/.test(input);

  const rules = [
    ...append.map((x) => ({ type: "append", rule: x })),
    ...multiply.map((x) => ({ type: "multiply", rule: x })),
    ...divide.map((x) => ({ type: "divide", rule: x })),
    ...map.map((x) => ({ type: "map", rule: x })),
    ...(hasOct ? [{ type: "oct" }] : []),
    ...(hasBksp ? [{ type: "bksp" }] : []),
  ];

  function runAppend(screen, rule) {
    if (screen === "0") return rule;
    return screen + rule;
  }

  function runMultiply(screen, rule) {
    if (screen === "0") return "0";
    return +screen * +rule + "";
  }

  function runDivide(screen, rule) {
    return ~~(+screen / +rule) + "";
  }

  function runMap(screen, rule) {
    return screen.replaceAll(rule[0], rule[1]);
  }

  function runOct(screen) {
    return (+screen).toString(8);
  }

  function runBksp(screen) {
    if (screen.length <= 1) return "0";
    return screen.slice(0, -1);
  }

  function runRule(screen, rule) {
    if (rule.type === "append") return runAppend(screen, rule.rule);
    if (rule.type === "multiply") return runMultiply(screen, rule.rule);
    if (rule.type === "divide") return runDivide(screen, rule.rule);
    if (rule.type === "map") return runMap(screen, rule.rule);
    if (rule.type === "oct") return runOct(screen);
    if (rule.type === "bksp") return runBksp(screen);
  }

  const outputs = new Set();

  function recur(screen) {
    if (outputs.has(screen) || screen.length > 4) return;
    outputs.add(screen);

    for (const rule of rules) {
      recur(runRule(screen, rule));
    }
  }

  recur("0");

  return [...outputs].reduce((a, c) => a + +c, 0);
}

console.log(`Part 1: ${part1()}`);
console.log(`Part 2: ${part2()}`);
