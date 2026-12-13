// Currency keeps its dollar sign, and a markdown pipe table becomes a table.
import fs from "node:fs";
import vm from "node:vm";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const html = fs.readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
const src = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];
const start = src.indexOf("function esc(");
const end = src.indexOf("function passageParts(");
if (start < 0 || end < start) fail("could not find the render helpers");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(src.slice(start, end) + "\nthis.mathfmt = mathfmt; this.nl = nl; this.renderPipeTable = renderPipeTable;", ctx);

const money = ctx.mathfmt("A workshop fee of $56.00 is discounted.");
if (!money.includes("$56.00")) fail("mathfmt dropped the dollar sign: " + money);
const tex = ctx.mathfmt("If $x^2$ = 4, then x = 2.");
if (tex.includes("$")) fail("math delimiters were left in: " + tex);
if (!tex.includes("<sup>2</sup>")) fail("a squared term was not formatted: " + tex);
const escaped = ctx.mathfmt("The cost is \\$12.");
if (!escaped.includes("$12")) fail("an escaped dollar was dropped: " + escaped);

const table = ctx.nl("Before\n\n| sugar (%) | gas (mL) |\n|---:|---:|\n| 5 | 38 |\n| 8 | 32 |\n\nAfter");
if (!/<table class="data">/.test(table)) fail("pipe table was not rendered:\n" + table);
if (/\|\s*sugar/.test(table)) fail("raw pipes still showing:\n" + table);
if (!table.includes("<th>") || !table.includes(">38<")) fail("table cells missing:\n" + table);
if (!table.includes("Before") || !table.includes("After")) fail("prose around the table was dropped:\n" + table);
const plain = ctx.nl("A ratio of 3 | 4 is not a table.");
if (/<table/.test(plain)) fail("a single pipe became a table: " + plain);
console.log("render helpers ok");
