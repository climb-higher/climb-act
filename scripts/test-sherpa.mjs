// The study guide only answers a fixed list of ACT topics.
import fs from "fs";
import vm from "vm";

const html = fs.readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
const src = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];
const start = src.indexOf("function sherpa(");
const end = src.indexOf("/* ----- Profile ----- */");
if (start < 0 || end < start) {
  console.error("could not find sherpa()");
  process.exit(1);
}
const ctx = {
  state: { missed: [], mastery: { "eng-comma": 12 } },
  SKILLS: { "eng-comma": { name: "Commas" } },
  weakestSkill() { return "eng-comma"; },
  findQ() { return null; },
  itemAllowed() { return false; },
  actSecDef(id) {
    return {
      english: { name: "English", present: 50, min: 35, optional: false },
      math: { name: "Math", present: 45, min: 50, optional: false },
      reading: { name: "Reading", present: 36, min: 40, optional: false },
      science: { name: "Science", present: 40, min: 40, optional: true }
    }[id];
  },
  BANKAPI: { FIELD_TEST_NOTE: "About 1 in 6 questions are unscored." },
  esc(s) { return String(s); },
  nl(s) { return String(s); }
};
vm.createContext(ctx);
vm.runInContext(src.slice(start, end) + "\nthis.sherpa = sherpa;", ctx);

const cases = [
  ["What is the capital of France?", /I can only help/],
  ["36", /I can only help/],
  ["Tell me about my homework in history class", /I can only help/],
  ["How is the ACT scored?", /1 to 36/],
  ["How is the ACT scored?", /not turn your practice into a 1/],
  ["science section length", /40 questions in 40 minutes/],
  ["how long is math", /45 questions in 50 minutes/],
  ["pacing tips", /42 seconds/],
  ["pacing tips", /67 for Math/],
  ["comma splice", /semicolon/],
  ["what should I study next", /Commas/]
];
let failed = 0;
for (const [ask, expect] of cases) {
  const got = ctx.sherpa(ask);
  if (!expect.test(got)) {
    failed++;
    console.error("FAIL:", JSON.stringify(ask), "\n ", got);
  }
}
if (!html.includes(">Study guide<")) {
  failed++;
  console.error("FAIL: tab label");
}
if (failed) process.exit(1);
console.log("sherpa scope ok (" + cases.length + " prompts)");
