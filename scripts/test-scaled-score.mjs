// SCALED_SCORE false keeps raw counts. Turning it on shows the practice conversion.
import fs from "node:fs";
import vm from "node:vm";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const html = fs.readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
const src = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];
const start = src.indexOf("function actSectionScore(");
const end = src.indexOf("/* ---------- Lessons:");
if (start < 0 || end < start) fail("could not find viewTestResults()");
const ctx = {
  FLAGS: { SCALED_SCORE: false },
  state: {
    missed: [],
    lastTest: {
      english: { correct: 8, presented: 10, pct: 80, score: 29, byArea: {} },
      math: null,
      reading: null,
      science: null,
      skipped: [],
      secs: 60,
      xp: 1
    }
  },
  esc(s) { return String(s); },
  BANKAPI: { FIELD_TEST_NOTE: "field-test note" },
  OFFICIAL_PRACTICE_URL: "https://example.test/act",
  resourcesCard() { return ""; }
};
vm.createContext(ctx);
vm.runInContext(src.slice(start, end) + "\nthis.viewTestResults = viewTestResults; this.scaledScoreNote = scaledScoreNote;", ctx);
if (ctx.scaledScoreNote(false, { score: 29, correct: 8, presented: 10 }) !== "") fail("flag off still produced a conversion");
if (!/Practice conversion: 29/.test(ctx.scaledScoreNote(true, { score: 29, correct: 8, presented: 10 }))) fail("flag on hid the conversion");
if (ctx.scaledScoreNote(true, { score: 1, correct: 0, total: 0 }) !== "") fail("an empty legacy section still produced a conversion");
const off = ctx.viewTestResults();
if (!/This is not a 1–36 ACT score\./.test(off)) fail("flag off dropped the raw-score note");
if (/Practice conversion: 29/.test(off)) fail("flag off showed a 1-36 number");
ctx.FLAGS.SCALED_SCORE = true;
const on = ctx.viewTestResults();
if (!/Practice conversion: 29/.test(on) || !/1 \+ 35 × accuracy/.test(on)) fail("flag on did not show the practice conversion:\n" + on);

ctx.state.lastTest.english = { correct: 0, total: 0, score: 1, byArea: {} };
const empty = ctx.viewTestResults();
if (/Practice conversion/.test(empty)) fail("a legacy empty section still printed a conversion:\n" + empty);

ctx.state.lastTest.english = { correct: 32, total: 40, score: 99, byArea: {} };
const stale = ctx.viewTestResults();
if (!/Practice conversion: 29/.test(stale)) fail("a stale legacy score was not recomputed from 32/40:\n" + stale);
if (/Practice conversion: 99/.test(stale)) fail("the stored legacy score was trusted");
console.log("scaled score flag ok");
