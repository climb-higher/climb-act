/**
 * Fails if any enabled item is missing a real key, four distinct choices,
 * a resolvable figure, or provenance. Also checks passage units and licenses.
 */
import fs from "node:fs";
import { loadBank } from "./load-bank.mjs";
import { lessons } from "../content-bank/v2/lessons.mjs";

const { bank, prepared } = loadBank({ QUARANTINE: true });
const errors = [];
const uses = new Set(["verbatim-excerpt", "adapted", "original"]);

function err(msg) {
  errors.push(msg);
}

// A public-domain work may cite its first publication instead of a transcription URL.
// The transcription distributor's name and link must not be shipped.
function citationOk(prov, id) {
  const blob = [prov.attribution, prov.source_title, prov.changes, prov.source_url, prov.text_url, prov.platform_terms_url].join("\n");
  if (/Project Gutenberg|gutenberg\.org/i.test(blob)) err(id + " ships a transcription-distributor name or link");
  if (prov.use === "original") return;
  const dated = /^\d{4}-\d{2}-\d{2}$/.test(String(prov.retrieved || ""));
  if (!dated) err(id + " missing retrieval date");
  if (prov.source_url) return;
  // A public-domain passage may cite the original edition instead of a URL.
  // The year has to appear in both the title and the attribution, and it has
  // to be 1930 or earlier. This is not limited to one story's publication year.
  const years = String(prov.attribution || "").match(/\b(1[6-9]\d{2})\b/g) || [];
  const title = String(prov.source_title || "");
  const citesEdition = years.some((year) => Number(year) <= 1930 && title.includes(year));
  if (prov.origin === "public-domain" && citesEdition) return;
  err(id + " missing source_url");
}

function repeatedParagraph(text, label) {
  const paras = String(text || "").split(/\n\s*\n/).map((s) => s.trim()).filter((s) => s.length >= 80);
  const seen = new Set();
  for (const para of paras) {
    if (seen.has(para)) err("repeated paragraph in " + label);
    seen.add(para);
  }
}

const held = new Set([
  "naep-mat-12-2024-102610",
  "naep-mat-12-2024-102611",
  "naep-mat-12-2024-102630",
  "naep-mat-8-2024-90188"
]);

for (const q of prepared.enabled) {
  if (held.has(q.id) || /^(?:read|eng|sci)-form-/.test(q.id)) err(q.id + " is enabled but should be quarantined");
  if (q.sec === "reading" && bank.templateStory.test(q.passage || "")) err(q.id + " template story is enabled");
  if ((q.type || "mc") !== "mc") err(q.id + " is not a four-choice item");
  const opts = q.options || [];
  if (opts.length !== 4) err(q.id + " has " + opts.length + " choices");
  const letters = opts.map((o) => o.k);
  if (new Set(letters).size !== opts.length) err(q.id + " has duplicate choice letters");
  const texts = opts.map((o) => String(o.t || "").trim().toLowerCase().replace(/\s+/g, " "));
  if (texts.some((t) => !t)) err(q.id + " has an empty choice");
  if (new Set(texts).size !== texts.length) err(q.id + " has duplicate or equal choices");
  if (opts.filter((o) => o.k === q.correct).length !== 1) err(q.id + " does not have exactly one key");
  const prov = q.prov || {};
  for (const field of ["license", "license_url", "use", "item_author", "item_license", "item_license_url"]) {
    if (!prov[field]) err(q.id + " missing prov." + field);
  }
  if (prov.use && !uses.has(prov.use)) err(q.id + " has use " + prov.use);
  citationOk(prov, q.id);
  if (bank.badLicense(prov.license) || bank.badLicense(prov.item_license)) err(q.id + " uses a CC BY-SA or CC BY-NC-SA license");
  if (/act\.org/i.test(String(prov.source_url || ""))) err(q.id + " cites act.org as a source");
  const blob = [q.stem, q.passage, q.exp].concat((q.options || []).map((o) => o.t)).join("\n");
  if (/ACT®|official ACT item/i.test(blob)) err(q.id + " looks like official ACT wording");
  const re = /\[Image:\s*([^\]|]+)/g;
  let m;
  while ((m = re.exec(blob))) {
    const rel = m[1].trim();
    if (!fs.existsSync(new URL("../app/" + rel, import.meta.url))) err(q.id + " missing asset " + rel);
  }
  if (q.passageId && !prepared.passages[q.passageId]) err(q.id + " references missing passage " + q.passageId);
  if (!q.passageId) repeatedParagraph(q.passage, q.id);
}

const groups = {};
for (const q of prepared.enabled) {
  if (!q.passageId) continue;
  (groups[q.passageId] = groups[q.passageId] || []).push(q);
}
for (const id of Object.keys(groups)) {
  const arr = groups[id].slice().sort((a, b) => a.order - b.order);
  const orders = arr.map((q) => q.order);
  if (!orders.every((o, i) => o === i + 1)) err("incomplete passage unit " + id + " (" + orders.join(",") + ")");
  const passage = prepared.passages[id];
  if (!passage) continue;
  repeatedParagraph(passage.text, id);
  const prov = passage.prov || {};
  for (const field of ["license", "license_url", "use", "attribution"]) {
    if (!prov[field]) err("passage " + id + " missing prov." + field);
  }
  citationOk(prov, "passage " + id);
  if (bank.badLicense(prov.license)) err("passage " + id + " uses a disallowed license");
  if (/act\.org/i.test(String(prov.source_url || ""))) err("passage " + id + " cites act.org as a source");
}

const credits = fs.readFileSync(new URL("../app/credits.html", import.meta.url), "utf8");
for (const passage of Object.values(prepared.passages)) {
  if (!credits.includes(passage.title)) err("credits page missing " + passage.title);
  const url = passage.prov && passage.prov.license_url;
  if (url && !credits.includes(url)) err("credits page missing license link for " + passage.id);
}
if (!credits.includes("does not include official ACT items")) err("credits page missing the no-official-items line");
if (!/by-nc-sa|BY-NC-SA/.test(credits)) err("credits page should say CC BY-NC-SA material is excluded");

const starterIds = prepared.enabled.filter((q) => /^cact-(?!v2-)/.test(String(q.id)));
if (starterIds.length !== 46) err("expected 46 starter items enabled, got " + starterIds.length);

const v2 = prepared.questions.filter((q) => String(q.id).startsWith("cact-v2-"));
for (const q of v2) {
  if (q.status !== "enabled" && q.status !== "held-out") err(q.id + " has status " + q.status);
  if (!q.prov || q.prov.review_status !== "draft-needs-human-blind-solve") err(q.id + " is not marked for a human blind solve");
  if ((q.options || []).length !== 4) err(q.id + " needs four choices");
  if (!q.exp) err(q.id + " missing explanation");
}
const heldIds = new Set(prepared.questions.filter((q) => q.status === "held-out").map((q) => q.id));
for (const id of prepared.enabled.map((q) => q.id)) {
  if (heldIds.has(id)) err(id + " is both enabled and held out");
}

const byPassage = {};
for (const q of prepared.questions) {
  if (!q.passageId || !String(q.id).startsWith("cact-v2-")) continue;
  if (q.status !== "enabled" && q.status !== "held-out") continue;
  (byPassage[q.passageId] = byPassage[q.passageId] || []).push(q);
  const passage = prepared.passages[q.passageId];
  const pUse = passage && passage.prov && passage.prov.use;
  if (pUse && pUse !== "original") {
    if (!q.prov || q.prov.origin === "original" || q.prov.use === "original") {
      err(q.id + " claims an original passage on a " + pUse + " passage");
    }
    if (!q.prov.source_url || !q.prov.retrieved) err(q.id + " is missing the passage source");
  }
}
for (const [pid, items] of Object.entries(byPassage)) {
  if (items.length < 8) continue;
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of items) counts[q.correct] = (counts[q.correct] || 0) + 1;
  const max = Math.max(...Object.values(counts));
  if (max / items.length > 0.45) err(pid + " puts " + max + " of " + items.length + " keys on one letter " + JSON.stringify(counts));
}
const underlines = (byPassage && Object.values(byPassage).flat()).filter((q) => q.sec === "english" && q.anchor != null);
const noChange = underlines.filter((q) => q.correct === "A" && q.options && q.options[0] && q.options[0].t === "NO CHANGE");
if (underlines.length && noChange.length / underlines.length < 0.15) {
  err("NO CHANGE is correct on " + noChange.length + " of " + underlines.length + " new English underlines");
}
if (underlines.length && noChange.length / underlines.length > 0.4) {
  err("NO CHANGE is correct on too many new English underlines (" + noChange.length + "/" + underlines.length + ")");
}

function eightWords(text) {
  const words = String(text || "").toLowerCase().replace(/[^a-z0-9'\s]/g, " ").split(/\s+/).filter(Boolean);
  const out = [];
  for (let i = 0; i + 8 <= words.length; i++) out.push(words.slice(i, i + 8).join(" "));
  return out;
}
const lessonBlob = Object.values(lessons).map((lesson) => JSON.stringify(lesson).toLowerCase()).join("\n");
const seenPhrase = new Set();
for (const q of v2) {
  const bits = [q.stem].concat((q.options || []).map((o) => o.t).filter((t) => t && t !== "NO CHANGE"));
  for (const bit of bits) {
    for (const phrase of eightWords(bit)) {
      if (seenPhrase.has(phrase) || phrase.length < 28) continue;
      seenPhrase.add(phrase);
      if (lessonBlob.includes(phrase)) err("a lesson repeats live wording: " + phrase);
    }
  }
}

function sentenceAfterChoice(text, anchor, choice) {
  const token = "[[" + anchor + "|";
  if (!String(text).includes(token)) return null;
  return String(text).replace(/\[\[(\d+)\|([\s\S]*?)\]\]/g, (match, n, inner) => {
    if (String(n) === String(anchor)) return choice === "NO CHANGE" ? inner : choice;
    return inner;
  }).replace(/\[\d+\]/g, "").replace(/\[Q\d+\]/g, "").replace(/\s+/g, " ").trim();
}
const collidingPunctuation = /,\s*,|;\s*,|,\s*;|;\s*;/;
for (const q of prepared.questions) {
  if (q.sec !== "english") continue;
  const passage = q.passageId ? prepared.passages[q.passageId] : null;
  const text = (passage && passage.text) || q.passage || "";
  const printed = new Map();
  for (const opt of q.options || []) {
    const sentence = q.anchor == null ? null : sentenceAfterChoice(text, q.anchor, opt.t);
    const shown = sentence == null ? String(opt.t || "").replace(/\s+/g, " ").trim() : sentence;
    const key = shown.toLowerCase();
    if (!key) continue;
    if (printed.has(key)) err(q.id + " choices " + printed.get(key) + " and " + opt.k + " print the same sentence");
    else printed.set(key, opt.k);
    if (sentence != null && collidingPunctuation.test(sentence)) {
      err(q.id + " choice " + opt.k + " leaves doubled or colliding punctuation");
    }
  }
}

if (errors.length) {
  console.error(errors.slice(0, 40).join("\n"));
  console.error(errors.length + " bank problem(s)");
  process.exit(1);
}
console.log("validate-bank: " + prepared.enabled.length + " enabled items passed");
