/**
 * Full-section assembly: Reading is four intact passages, Math is 45 balanced
 * items in difficulty order, and English and Science refuse to pad with loose items.
 */
import { loadBank } from "./load-bank.mjs";

const { bank, prepared, skills } = loadBank({ QUARANTINE: true });
const enabled = prepared.enabled;

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const reading = bank.buildSectionForm("reading", enabled, prepared.passages, skills, { seed: 1 });
if (!reading.ok || reading.ids.length !== 36) fail("Reading form " + JSON.stringify({ ok: reading.ok, n: reading.ids.length, reason: reading.reason }));
if (reading.units.length !== 4) fail("Reading should be 4 passages, got " + reading.units.length);
const expect = ["cact-rd-lit-001", "cact-rd-nsc-001", "cact-rd-hum-001", "cact-rd-ssc-001"];
const got = reading.units.map((u) => u.id);
if (got.join() !== expect.join()) fail("Reading unit order " + got.join(" | "));
for (const unit of reading.units) {
  if (unit.size !== 9) fail(unit.id + " size " + unit.size);
  const ids = reading.ids.filter((id) => id.startsWith(unit.id + "-q"));
  const orders = ids.map((id) => prepared.byId[id].order);
  if (orders.join() !== "1,2,3,4,5,6,7,8,9") fail(unit.id + " orders " + orders.join());
}
console.log("reading: 36 questions, 4 passages, items in order");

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

for (const sec of ["english", "science"]) {
  const form = bank.buildSectionForm(sec, enabled, prepared.passages, skills, { seed: 1 });
  if (form.ok) fail(sec + " should not invent a full section from loose items");
  if (form.ids.length) fail(sec + " returned ids without ok");
  console.log(sec + ": refused (" + form.reason + ")");
}

const banned = new Set(prepared.questions.filter((q) => q.status !== "enabled").map((q) => q.id));
for (const id of reading.ids.concat(math.ids)) {
  if (banned.has(id)) fail("assembled a non-enabled item " + id);
}
console.log("assembly: no quarantined or review-only item in a form");
