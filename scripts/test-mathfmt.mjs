// A leading dollar sign on an amount stays. Math delimiters still come off.
import fs from "node:fs";
import vm from "node:vm";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const html = fs.readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
const src = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];
const start = src.indexOf("function esc(");
const end = src.indexOf("function nl(");
if (start < 0 || end < start) fail("could not find mathfmt()");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(src.slice(start, end) + "\nthis.mathfmt = mathfmt;", ctx);

const money = ctx.mathfmt("A workshop fee of $56.00 is discounted.");
if (!money.includes("$56.00")) fail("mathfmt dropped the dollar sign: " + money);
const tex = ctx.mathfmt("If $x^2$ = 4, then x = 2.");
if (tex.includes("$")) fail("math delimiters were left in: " + tex);
if (!tex.includes("<sup>2</sup>")) fail("a squared term was not formatted: " + tex);
const algebra = ctx.mathfmt("If $2x + 3 = 11$, find x.");
if (algebra.includes("$")) fail("a variable amount kept a dollar sign: " + algebra);
if (!algebra.includes("2x + 3 = 11")) fail("the equation was damaged: " + algebra);
const powers = ctx.mathfmt("$3^2 + 4^2 = 5^2$");
if (powers.includes("$")) fail("a squared equation kept a dollar sign: " + powers);
if (!powers.includes("<sup>2</sup>")) fail("the squared equation was not formatted: " + powers);
const spaced = ctx.mathfmt("Compute $3 + 4 = 7$.");
if (spaced.includes("$")) fail("a spaced equation kept a dollar sign: " + spaced);
if (!spaced.includes("3 + 4 = 7")) fail("the spaced equation was damaged: " + spaced);
const minus = ctx.mathfmt("Compute $12 - 5 = 7$.");
if (minus.includes("$")) fail("a spaced subtraction kept a dollar sign: " + minus);
const escaped = ctx.mathfmt("The cost is \\$12.");
if (!escaped.includes("$12")) fail("an escaped dollar was dropped: " + escaped);
console.log("mathfmt ok");
