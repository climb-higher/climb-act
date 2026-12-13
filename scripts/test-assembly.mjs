/**
 * Full-section assembly. With passage mix off, Reading stays the four starter
 * passages. With mix on, Reading uses four newer passages. English can open
 * once five 10-question units exist. Science still cannot honestly reach 40.
 */
import { loadBank } from "./load-bank.mjs";

const { bank, prepared, skills } = loadBank({ QUARANTINE: true, PASSAGE_MIX: true, CONTENT_V2: true });
const enabled = prepared.enabled;

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const reading = bank.buildSectionForm("reading", enabled, prepared.passages, skills, { seed: 1 });
if (!reading.ok || reading.ids.length !== 36) fail("Reading form " + JSON.stringify({ ok: reading.ok, n: reading.ids.length, reason: reading.reason }));
if (reading.units.length !== 4) fail("Reading should be 4 passages, got " + reading.units.length);
const got = reading.units.map((u) => u.id);
if (!got.every((id) => id.startsWith("cact-v2-rd-"))) fail("mixed Reading should use the newer passages: " + got.join(" | "));
if (!got.includes("cact-v2-rd-pair-001")) fail("mixed Reading left out the paired passage");
const STANDARD = ["Literary narrative", "Social science", "Humanities", "Natural science"];
function actGenre(genre) {
  const g = String(genre || "");
  if (/literary/i.test(g)) return "Literary narrative";
  if (/humanit/i.test(g)) return "Humanities";
  if (/natural/i.test(g)) return "Natural science";
  if (/social/i.test(g)) return "Social science";
  return g;
}
for (let seed = 1; seed <= 24; seed++) {
  const form = bank.buildSectionForm("reading", enabled, prepared.passages, skills, { seed });
  if (!form.ok) fail("Reading seed " + seed + " " + form.reason);
  const ids = form.units.map((u) => u.id);
  const genres = new Set(ids.map((id) => actGenre(prepared.passages[id].genre)));
  for (const name of STANDARD) if (!genres.has(name)) fail("seed " + seed + " dropped " + name + ": " + ids.join(" | "));
  const paired = ids.filter((id) => prepared.passages[id].format === "paired");
  if (paired.length !== 1) fail("seed " + seed + " paired count " + paired.length);
}
for (const unit of reading.units) {
  if (unit.size !== 9) fail(unit.id + " size " + unit.size);
  const ids = reading.ids.filter((id) => id.startsWith(unit.id + "-q"));
  const orders = ids.map((id) => prepared.byId[id].order);
  if (orders.join() !== "1,2,3,4,5,6,7,8,9") fail(unit.id + " orders " + orders.join());
}
const held = prepared.questions.filter((q) => q.status === "held-out").map((q) => q.id);
if (reading.ids.some((id) => held.includes(id))) fail("Reading form included a held-out item");
console.log("reading mix: 36 questions, 4 newer passages, items in order");

const fixed = loadBank({ QUARANTINE: true, PASSAGE_MIX: false, CONTENT_V2: true });
const readingFixed = fixed.bank.buildSectionForm("reading", fixed.prepared.enabled, fixed.prepared.passages, fixed.skills, { seed: 1 });
const fixedIds = readingFixed.units.map((u) => u.id);
const starterOrder = ["cact-rd-lit-001", "cact-rd-nsc-001", "cact-rd-hum-001", "cact-rd-ssc-001"];
if (!readingFixed.ok || fixedIds.join() !== starterOrder.join()) fail("mix off should keep the starter passages: " + fixedIds.join(" | "));
console.log("reading mix off: starter passages in the old order");

const math = bank.buildSectionForm("math", enabled, prepared.passages, skills, { seed: 1 });
if (!math.ok || math.ids.length !== 45) fail("Math form " + math.reason + " n=" + math.ids.length);
const diffs = math.ids.map((id) => prepared.byId[id].diff || 0);
for (let i = 1; i < diffs.length; i++) if (diffs[i] < diffs[i - 1]) fail("Math not ordered by difficulty");
const tally = {};
for (const id of math.ids) {
  const q = prepared.byId[id];
  const dom = skills[q.skill].dom;
  tally[dom] = (tally[dom] || 0) + 1;
  if (q.status !== "enabled") fail("Math used " + q.status + " " + id);
}
for (const [dom, n] of bank.MATH_QUOTAS) {
  if (tally[dom] !== n) fail("Math quota " + dom + " got " + tally[dom] + " wanted " + n);
}
console.log("math: 45 questions, domain quotas met, difficulty nondecreasing");

const english = bank.buildSectionForm("english", enabled, prepared.passages, skills, { seed: 1 });
if (!english.ok || english.ids.length !== 50) fail("English form " + english.reason + " n=" + english.ids.length);
if (english.units.length !== 5) fail("English should be 5 passages, got " + english.units.length);
for (const unit of english.units) {
  if (unit.size !== 10) fail(unit.id + " size " + unit.size);
  const ids = english.ids.filter((id) => id.startsWith(unit.id + "-q"));
  const orders = ids.map((id) => prepared.byId[id].order);
  if (orders.join() !== "1,2,3,4,5,6,7,8,9,10") fail(unit.id + " orders " + orders.join());
}
console.log("english: 50 questions, 5 passages, items in order");

const science = bank.buildSectionForm("science", enabled, prepared.passages, skills, { seed: 1 });
if (science.ok) fail("science should not invent a full section from one short data set");
if (science.ids.length) fail("science returned ids without ok");
console.log("science: refused (" + science.reason + ")");

const banned = new Set(prepared.questions.filter((q) => q.status !== "enabled").map((q) => q.id));
for (const id of reading.ids.concat(math.ids, english.ids)) {
  if (banned.has(id)) fail("assembled a non-enabled item " + id);
}
console.log("assembly: no quarantined or review-only item in a form");
