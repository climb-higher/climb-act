/**
 * Fails if any enabled item is missing a real key, four distinct choices,
 * a resolvable figure, or provenance. Also checks passage units and licenses.
 */
import fs from "node:fs";
import { loadBank } from "./load-bank.mjs";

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

if (errors.length) {
  console.error(errors.slice(0, 40).join("\n"));
  console.error(errors.length + " bank problem(s)");
  process.exit(1);
}
console.log("validate-bank: " + prepared.enabled.length + " enabled items passed");
