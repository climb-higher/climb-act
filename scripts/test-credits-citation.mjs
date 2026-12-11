// The app cites the 1886 publication. The transcription distributor stays in the
// provenance notes, not in the credits page or the files the app ships.
import fs from "node:fs";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const shipped = [
  "app/credits.html",
  "app/starter-data.js",
  "content-bank/starter/starter-bank.json"
].map((rel) => fs.readFileSync(new URL("../" + rel, import.meta.url), "utf8"));
for (const text of shipped) {
  if (/Project Gutenberg|gutenberg\.org/i.test(text)) fail("shipped file still names the transcription distributor");
  if (!/first published in 1886/.test(text)) fail("shipped file does not cite the 1886 publication");
}
const credits = shipped[0];
if (credits.includes("gutenberg.org")) fail("credits page still links the transcription");
const docs = [
  fs.readFileSync(new URL("../content-bank/starter/provenance.json", import.meta.url), "utf8"),
  fs.readFileSync(new URL("../content-bank/starter/PROVENANCE.md", import.meta.url), "utf8")
];
for (const text of docs) {
  if (!/Project Gutenberg/.test(text)) fail("provenance doc dropped the retrieval record");
  if (!/1886/.test(text)) fail("provenance doc dropped the 1886 citation");
  if (!/not included in the app/.test(text)) fail("provenance doc does not say the name stays out of the app");
}
const rec = JSON.parse(docs[0]).passages.find((p) => p.id === "cact-rd-lit-001");
if (!rec.source_url || !/gutenberg\.org/.test(rec.source_url)) fail("provenance record lost the retrieval URL");
if (rec.shipped_source_url) fail("provenance shipped_source_url should be empty");
console.log("1886 citation ok; transcription name stays in the provenance notes");
