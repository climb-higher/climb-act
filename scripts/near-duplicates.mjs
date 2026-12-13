/**
 * Flags near-duplicate stems and compares a one-skill quick climb with the
 * mixed one. Legacy template clones are counted, not failed. A new cact-v2
 * item fails the check when its stem is a near-copy of another enabled stem
 * from a different passage.
 */
import fs from "node:fs";
import vm from "node:vm";
import { loadBank } from "./load-bank.mjs";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const { prepared, skills } = loadBank({ QUARANTINE: true, QUICK_MIX: true });
const sandbox = { console };
vm.createContext(sandbox);
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.runInContext(fs.readFileSync(new URL("../app/variety.js", import.meta.url), "utf8"), sandbox);
const V = sandbox.CLIMB_VARIETY;

function groupPairs(items, keyFn) {
  const map = new Map();
  for (const item of items) {
    const key = keyFn(item);
    if (!key || key.length < 12) continue;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(item.id);
  }
  let pairs = 0;
  let groups = 0;
  const examples = [];
  for (const [key, ids] of map) {
    if (ids.length < 2) continue;
    groups++;
    pairs += (ids.length * (ids.length - 1)) / 2;
    if (examples.length < 6) examples.push({ key: key.slice(0, 90), n: ids.length, ids: ids.slice(0, 2) });
  }
  return { pairs, groups, examples };
}

const enabled = prepared.enabled;
const stemGroups = groupPairs(enabled, (q) => V.norm(q.stem || ""));
const seenPassage = new Set();
const passageRows = [];
for (const q of enabled) {
  const text = V.norm(q.passage || "");
  if (text.length < 80 || seenPassage.has(text)) continue;
  seenPassage.add(text);
  passageRows.push({ id: q.id, passage: text });
}
const passageGroups = groupPairs(passageRows, (q) => q.passage.slice(0, 180));

function sessionDupes(ids) {
  const qs = ids.map((id) => prepared.byId[id]).filter(Boolean);
  let n = 0;
  for (let i = 0; i < qs.length; i++) {
    for (let j = i + 1; j < qs.length; j++) if (V.alike(qs[i], qs[j]) >= 0.72) n++;
  }
  return n;
}

const legacy = enabled.filter((q) => !String(q.id).startsWith("cact-v2-"));
const bySkill = {};
for (const q of legacy) (bySkill[q.skill] = bySkill[q.skill] || []).push(q);
const skillNames = Object.keys(bySkill);
const oldSkill = skillNames.find((name) => bySkill[name] && bySkill[name].length >= 5) || skillNames[0];
let oldSum = 0;
const runs = 200;
for (let n = 0; n < runs; n++) {
  const bag = bySkill[oldSkill].slice();
  for (let i = bag.length - 1; i > 0; i--) {
    const j = (i * 17 + n) % (i + 1);
    const tmp = bag[i];
    bag[i] = bag[j];
    bag[j] = tmp;
  }
  oldSum += sessionDupes(bag.slice(0, 5).map((q) => q.id));
}
const mixedIds = V.quickIds(enabled, skills, {}, 5);
const mixedPairs = sessionDupes(mixedIds);
const mixedSecs = new Set(mixedIds.map((id) => prepared.byId[id] && prepared.byId[id].sec));
if (mixedSecs.size < 4) fail("a quick climb stayed in " + [...mixedSecs].join(", "));
const mixedPassages = mixedIds.map((id) => prepared.byId[id] && prepared.byId[id].passageId).filter(Boolean);
if (new Set(mixedPassages).size !== mixedPassages.length) fail("a quick climb repeated a passage");
const newSum = mixedPairs * runs;

const v2 = prepared.questions.filter((q) => String(q.id).startsWith("cact-v2-") && (q.status === "enabled" || q.status === "held-out"));
const v2Hits = [];
for (const q of v2) {
  const qt = V.tokens(q.stem);
  for (const other of enabled) {
    if (other.id === q.id) continue;
    if (other.passageId && other.passageId === q.passageId) continue;
    if (V.jaccard(qt, V.tokens(other.stem)) >= 0.8) v2Hits.push(q.id + " ~ " + other.id);
    if (v2Hits.length >= 12) break;
  }
  if (v2Hits.length >= 12) break;
}

const report = {
  normalizedStemGroups: stemGroups.groups,
  normalizedStemPairs: stemGroups.pairs,
  stemExamples: stemGroups.examples,
  passageOpeningGroups: passageGroups.groups,
  passageOpeningPairs: passageGroups.pairs,
  oldQuickClimb: {
    skill: oldSkill,
    runs,
    nearDuplicatePairs: oldSum,
    meanPairs: Number((oldSum / runs).toFixed(2))
  },
  mixedQuickClimb: {
    runs,
    nearDuplicatePairs: newSum,
    meanPairs: Number((newSum / runs).toFixed(2))
  },
  v2NearCopies: v2Hits
};
console.log(JSON.stringify(report, null, 2));
function skeleton(q) {
  const passageTokens = new Set(V.tokens(q.passage || ""));
  return V.tokens(q.stem).filter((token) => !passageTokens.has(token));
}
const clones = [];
for (let i = 0; i < v2.length; i++) {
  for (let j = i + 1; j < v2.length; j++) {
    const a = v2[i];
    const b = v2[j];
    if (!a.skill || a.skill !== b.skill) continue;
    if (a.passageId && a.passageId === b.passageId) continue;
    const sa = skeleton(a);
    const sb = skeleton(b);
    if (sa.length < 5 || sb.length < 5) continue;
    if (V.jaccard(sa, sb) >= 0.72) clones.push(a.id + " ~ " + b.id);
    if (clones.length >= 12) break;
  }
  if (clones.length >= 12) break;
}
const keyed = new Map();
for (const q of v2) {
  const text = ((q.options || []).find((o) => o.k === q.correct) || {}).t || "";
  const norm = text.toLowerCase().replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
  if (!norm || norm === "no change" || norm.length < 8) continue;
  const key = q.skill + "|" + norm;
  if (!keyed.has(key)) keyed.set(key, new Set());
  keyed.get(key).add(q.passageId || q.id);
}
const repeatedKeys = [];
for (const [key, passages] of keyed) {
  if (passages.size >= 3) repeatedKeys.push(key);
}
if (v2Hits.length) fail(v2Hits.length + " new item(s) are near-copies");
if (clones.length) fail("cross-passage template clones: " + clones.join("; "));
if (repeatedKeys.length) fail("the same keyed wording is used on 3 passages: " + repeatedKeys.join("; "));
if (report.mixedQuickClimb.meanPairs > 0.2) fail("a mixed quick climb still repeats stems");
console.log("near-duplicates: mixed quick climb mean pairs " + report.mixedQuickClimb.meanPairs + " (one-skill mean " + report.oldQuickClimb.meanPairs + ")");
