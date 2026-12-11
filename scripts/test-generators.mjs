/**
 * Generator checks for the Dec 2026 audit.
 * Quadratic: 10,000 draws must each have 4 choices and 4 distinct root sets,
 * and the keyed roots must satisfy the polynomial in the stem.
 */
import fs from "node:fs";
import vm from "node:vm";

function loadGen(flags) {
  const sandbox = { console };
  sandbox.window = { CLIMB_FLAGS: flags };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(new URL("../app/generators.js", import.meta.url), "utf8"), sandbox);
  return sandbox.window.ASCEND_GEN;
}

function coeffs(stem) {
  const parts = String(stem).split("x²");
  if (parts.length < 2) return null;
  let body = parts[1].split("=")[0].replace(/−/g, "-").replace(/\s+/g, "");
  let b = 0;
  let c = 0;
  const re = /([+-])(\d*)(x)?/g;
  let m;
  while ((m = re.exec(body))) {
    const sign = m[1] === "-" ? -1 : 1;
    const n = m[2] === "" ? 1 : parseInt(m[2], 10);
    if (m[3] === "x") b = sign * n;
    else c = sign * n;
  }
  return { b, c };
}

function rootsOf(label) {
  const nums = [];
  const re = /x\s*=\s*(-?\d+)/g;
  let m;
  while ((m = re.exec(label))) nums.push(parseInt(m[1], 10));
  nums.sort((a, b) => a - b);
  return nums;
}

const open = loadGen({ QUARANTINE: false });
let quadFail = 0;
const quadSamples = [];
for (let i = 0; i < 10000; i++) {
  const q = open.gens.quadratics();
  const sets = q.options.map((o) => open.rootSet(o.t));
  const unique = new Set(sets);
  const keyed = q.options.find((o) => o.k === q.correct);
  const roots = rootsOf(keyed ? keyed.t : "");
  const poly = coeffs(q.stem);
  const sum = roots.reduce((s, n) => s + n, 0);
  const prod = roots.reduce((s, n) => s * n, 1);
  const ok =
    q.options.length === 4 &&
    unique.size === 4 &&
    roots.length === 2 &&
    poly &&
    sum === -poly.b &&
    prod === poly.c;
  if (!ok) {
    quadFail++;
    if (quadSamples.length < 5) quadSamples.push({ stem: q.stem, sets, correct: q.correct, poly });
  }
}
if (quadFail) {
  console.error("quadratic failures", quadFail, quadSamples);
  process.exit(1);
}
console.log("quadratics: 10000 draws, 4 distinct root sets, key matches the polynomial");

const held = loadGen({ QUARANTINE: true });
let leaked = 0;
for (let i = 0; i < 2000; i++) {
  const q = held.gens["nonlinear-func"]();
  if (/solutions to x²/.test(q.stem)) leaked++;
}
if (leaked || held.make("quadratics") !== null) {
  console.error("quadratic generator still reachable while QUARANTINE is on", { leaked, make: held.make("quadratics") });
  process.exit(1);
}
console.log("quadratics: held out of nonlinear-func and make() while QUARANTINE is on");
console.log("generators: quadratic checks ok");
