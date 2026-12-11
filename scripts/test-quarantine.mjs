/**
 * Every excluded id stays out of the enabled pool, which is the list practice
 * routes are supposed to use.
 */
import { loadBank } from "./load-bank.mjs";

const NAEP = ["naep-mat-12-2024-102610", "naep-mat-12-2024-102611", "naep-mat-12-2024-102630", "naep-mat-8-2024-90188"];
const STILL_ASK = ["naep-mat-12-2024-102620", "naep-mat-12-2024-102629", "naep-mat-12-2024-102631"];
const { prepared } = loadBank({ QUARANTINE: true }, { passages: [], items: [] });
const enabled = new Set(prepared.enabled.map((q) => q.id));
const review = prepared.questions.filter((q) => q.status === "review-only");
const forms = prepared.questions.filter((q) => /^(?:read|eng|sci)-form-/.test(q.id));

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

for (const id of NAEP) {
  const q = prepared.byId[id];
  if (!q || q.status !== "quarantined" || enabled.has(id)) fail("NAEP item still reachable: " + id);
}
for (const id of STILL_ASK) {
  const q = prepared.byId[id];
  if (!q || q.status === "quarantined" || !enabled.has(id)) fail("NAEP item still asks a question and should stay enabled: " + id);
}
if (forms.length !== 101) fail("expected 101 long-passage form items, got " + forms.length);
for (const q of forms) {
  if (q.status !== "quarantined" || enabled.has(q.id)) fail("form item still enabled: " + q.id);
}
const read = forms.filter((q) => q.id.startsWith("read-form-")).length;
const eng = forms.filter((q) => q.id.startsWith("eng-form-")).length;
const sci = forms.filter((q) => q.id.startsWith("sci-form-")).length;
if (read !== 27 || eng !== 40 || sci !== 34) fail("form split " + [read, eng, sci].join("/"));
if (review.length !== 513) fail("expected 513 review-only reading items, got " + review.length);
for (const q of review) {
  if (q.sec !== "reading" || enabled.has(q.id)) fail("review-only item in the practice pool: " + q.id);
}
const off = loadBank({ QUARANTINE: false }, { passages: [], items: [] }).prepared;
if (off.questions.filter((q) => q.status === "review-only").length !== 0) fail("QUARANTINE false should release review-only items");
if (!off.byId[NAEP[0]] || off.byId[NAEP[0]].status === "quarantined") fail("QUARANTINE false should release the figure-less NAEP items");
console.log("quarantine: 4 NAEP + 101 form items held, 513 template items review-only");
console.log("counts", prepared.counts);
