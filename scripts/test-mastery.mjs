// A skill with fewer than 10 questions is not marked mastered, and a perfect
// score says "already mastered" only when the skill was already mastered.
import fs from "node:fs";
import vm from "node:vm";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const html = fs.readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
const src = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];
const start = src.indexOf("function qCount(");
const end = src.indexOf("function finishSession(");
if (start < 0 || end < start) fail("could not find gradeModule()");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(src.slice(start, end) + "\nthis.gradeModule = gradeModule; this.qCount = qCount;", ctx);

const fresh = ctx.gradeModule("module", "claims-rhetoric", 1, 1, 1, false);
if (fresh.newly || fresh.already || fresh.masterable) fail("a 1-question skill was treated as masterable: " + JSON.stringify(fresh));
const again = ctx.gradeModule("module", "claims-rhetoric", 1, 1, 1, true);
if (again.newly || !again.already) fail("an already-mastered short skill was not recognized: " + JSON.stringify(again));
const earned = ctx.gradeModule("module", "eng-comma", 10, 10, 12, false);
if (!earned.newly || earned.already || !earned.masterable) fail("a perfect 10 was not a new mastery: " + JSON.stringify(earned));
const repeat = ctx.gradeModule("module", "eng-comma", 10, 10, 12, true);
if (repeat.newly || !repeat.already) fail("a repeated perfect 10 was not already mastered: " + JSON.stringify(repeat));
const miss = ctx.gradeModule("module", "eng-comma", 9, 10, 12, false);
if (miss.newly || miss.already) fail("a miss counted as mastery: " + JSON.stringify(miss));
if (ctx.qCount(1) !== "1 question" || ctx.qCount(6) !== "6 questions") fail("question count pluralization");
if (html.includes("cnt+' questions · score 10/10")) fail("Learn still advertises 10/10 for every skill");
if (!html.includes("not enough questions yet to mark this skill mastered")) fail("short skills are not labeled");
console.log("mastery gate ok");
