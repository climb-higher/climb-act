// Small copy and results fixes: blanks count, old results still show a percent,
// Writing is mentioned without being added to the section totals, and a few
// screens stop offering actions the flags have turned off.
import fs from "node:fs";
import vm from "node:vm";
import { loadBank } from "./load-bank.mjs";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const { bank } = loadBank({ QUARANTINE: true });
const note = bank.FIELD_TEST_NOTE;
if (!/about 1 in 6 questions overall/.test(note) || /in each section/.test(note)) fail("field-test note still says each section: " + note);
if (!/including blanks/.test(note) || !/English 10 of 50/.test(note)) fail("field-test note dropped the counts or blanks");
if (bank.SECTIONS.some((s) => /writing/i.test(s.id + s.name))) fail("Writing was added to the section totals");
const core = bank.sectionTotals(bank.SECTIONS.filter((s) => !s.optional));
const all = bank.sectionTotals(bank.SECTIONS);
if (core.n !== 131 || core.min !== 125 || all.n !== 171 || all.min !== 165) fail("section totals changed: " + JSON.stringify({ core, all }));

const html = fs.readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
if (html.includes("Pick a username (friends add you by this)")) fail("username still mentions friends when the flag is off");
if (!html.includes('FLAGS.FRIENDS || a.id!=="friendly"')) fail("Rope Team still shows while friends are off");
if (!html.includes("FLAGS.QUARANTINE!==false")) fail("Quiz Lab always says quadratics are off");
if (!html.includes("Optional Writing is 1 essay in 40 minutes")) fail("timing practice never mentions the essay");
if (!html.includes('phase==="question"||phase==="secInterstitial"')) fail("Not now still confirms before a section starts");
if (html.includes("s.queue.length+' questions'")) fail("a one-question drill header still says questions");

const src = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];
const start = src.indexOf("function scaledScoreNote(");
const end = src.indexOf("/* ---------- Lessons:");
const ctx = {
  FLAGS: { SCALED_SCORE: false },
  state: {
    missed: [],
    lastTest: {
      english: { correct: 32, total: 40, byArea: {} },
      math: null, reading: null, science: null, skipped: [], secs: 10, xp: 1
    }
  },
  esc(s) { return String(s); },
  BANKAPI: { FIELD_TEST_NOTE: note },
  OFFICIAL_PRACTICE_URL: "https://example.test/act",
  resourcesCard() { return ""; }
};
vm.createContext(ctx);
vm.runInContext(src.slice(start, end) + "\nthis.viewTestResults = viewTestResults;", ctx);
const legacy = ctx.viewTestResults();
if (!/32 \/ 40 \(80%\)/.test(legacy)) fail("an older result rendered 0%:\n" + legacy);

const starter = JSON.parse(fs.readFileSync(new URL("../content-bank/starter/starter-bank.json", import.meta.url), "utf8"));
const q8 = starter.items.find((q) => q.id === "cact-rd-lit-001-q8");
if (!q8 || q8.correct !== "B" || /last two paragraphs/.test(q8.stem) || !/for a moment/.test(q8.stem)) fail("q8 stem was not corrected");
const shipped = fs.readFileSync(new URL("../app/starter-data.js", import.meta.url), "utf8");
if (!shipped.includes("for a moment, speaks to Sylvia directly")) fail("starter-data.js was not rebuilt with the q8 stem");
const rec = JSON.parse(fs.readFileSync(new URL("../content-bank/starter/provenance.json", import.meta.url), "utf8")).passages.find((p) => p.id === "cact-en-001");
for (const field of ["source_title", "changes", "attribution"]) {
  if (!rec[field]) fail("cact-en-001 provenance is missing " + field);
}
console.log("copy fixes ok");
