// The Quiet Survey markers must match what a student sees: sentence numbers,
// question points, and an underline that includes the words the choices replace.
import fs from "node:fs";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const bank = JSON.parse(fs.readFileSync(new URL("../content-bank/starter/starter-bank.json", import.meta.url), "utf8"));
const shipped = fs.readFileSync(new URL("../app/starter-data.js", import.meta.url), "utf8");
const html = fs.readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
const passage = bank.passages.find((p) => p.id === "cact-en-001");
const text = passage.text;
const need = [
  "[6] The noisiest",
  "[9] Several reported",
  "[10] Over a school year",
  "added up. [Q6]",
  "[Q9]",
  "measure it. [Q10]",
  "[[5|question: did]]"
];
for (const bit of need) if (!text.includes(bit)) fail("passage missing " + bit);
for (const bad of ["[Q6] The noisiest", "[Q9] Several", "[Q10] Over", "question[[5|", "[[n|text]]"]) {
  if ((text + passage.headnote).includes(bad)) fail("old marker still present: " + bad);
}
const stems = {
  "cact-en-001-q6": "[Q6]",
  "cact-en-001-q9": "[Q9]",
  "cact-en-001-q10": "[Q10]"
};
for (const [id, bit] of Object.entries(stems)) {
  const item = bank.items.find((q) => q.id === id);
  if (!item || !item.stem.includes(bit)) fail(id + " stem does not name " + bit);
}
if (!shipped.includes("[[5|question: did]]") || !shipped.includes("added up. [Q6]")) fail("starter-data.js was not rebuilt");
if (!/u\.qmark::before\{[^}]*attr\(data-q\)/.test(html)) fail("underlines do not show the question number");
const v2 = fs.readFileSync(new URL("../app/content-v2.js", import.meta.url), "utf8");
if (/[A-Za-z0-9]\[\[\d+\|/.test(v2)) fail("an underline is jammed against the previous word");
if (/\[\[\d+\|[\s,.;:]/.test(v2)) fail("an underline starts with stray punctuation");
const underline = text.match(/\[\[5\|([^\]]+)\]\]/);
if (!underline || underline[1] !== "question: did") fail("Q5 underline is " + (underline && underline[1]));
console.log("english passage markers ok");
