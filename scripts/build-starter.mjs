/**
 * Refresh app/starter-data.js and app/credits.html from content-bank/starter/starter-bank.json.
 * Fills the English passage attribution the draft left blank, and sets form order.
 */
import fs from "node:fs";

const bankPath = new URL("../content-bank/starter/starter-bank.json", import.meta.url);
const bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
const slots = {
  "cact-rd-lit-001": 1,
  "cact-rd-nsc-001": 2,
  "cact-rd-hum-001": 3,
  "cact-rd-ssc-001": 4,
  "cact-en-001": 1
};
for (const p of bank.passages) {
  p.formSlot = slots[p.id];
  if (!p.prov.attribution) p.prov.attribution = "Climb ACT original passage, CC BY 4.0.";
  if (!p.prov.source_title) p.prov.source_title = "Original passage";
  if (!p.prov.changes) p.prov.changes = "n/a";
}
fs.writeFileSync(bankPath, JSON.stringify(bank, null, 2) + "\n");
fs.writeFileSync(new URL("../app/starter-data.js", import.meta.url), "window.CLIMB_STARTER = " + JSON.stringify(bank) + ";\n");

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function link(url, label) {
  if (!url) return esc(label || "Original");
  return '<a href="' + esc(url) + '">' + esc(label || url) + "</a>";
}
const blocks = bank.passages.map((p) => {
  const v = p.prov || {};
  return "<h2>" + esc(p.title) + "</h2>"
    + "<p>" + esc(v.attribution || "") + "</p>"
    + "<ul>"
    + "<li>Origin: " + esc(v.origin) + "</li>"
    + "<li>Author: " + esc(v.author) + "</li>"
    + "<li>Source: " + link(v.source_url, v.source_title) + "</li>"
    + "<li>License: " + link(v.license_url, v.license) + "</li>"
    + "<li>Used: " + esc(v.use) + (v.retrieved ? " · retrieved " + esc(v.retrieved) : "") + "</li>"
    + "<li>Changes: " + esc(v.changes) + "</li>"
    + "</ul>";
}).join("\n");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Sources · Climb ACT</title>
<meta name="description" content="Where Climb ACT practice passages and questions come from. No official ACT items." />
<style>
:root{
  --bg:#0B1026; --surface:#151B3B; --line:#26305c; --text:#E8ECFF;
  --muted:#8A93C2; --faint:#5b6499; --sun1:#FFC46B; --sun2:#FF8A5B; --accent2:#5CC8FF;
  --font:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
body{
  font-family:var(--font); color:var(--text); line-height:1.6;
  background:radial-gradient(120% 90% at 50% -10%, #1a2352 0%, var(--bg) 55%, #070a1c 100%);
  min-height:100vh;
}
.wrap{max-width:720px;margin:0 auto;padding:28px 20px 48px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--text);font-weight:800;font-size:22px;margin-bottom:28px}
.logo{width:28px;height:28px;display:grid;place-items:center;border-radius:9px;background:linear-gradient(160deg,var(--sun1),var(--sun2));font-size:16px}
h1{font-size:30px;letter-spacing:-.02em;margin:0 0 8px}
.lead{color:var(--muted);margin-bottom:22px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:22px 22px}
h2{font-size:17px;margin:22px 0 8px}
p,li{color:#cfd6ff}
ul{padding-left:20px;margin:8px 0 12px}
li{margin:6px 0}
a{color:var(--accent2);font-weight:700}
.foot{margin-top:28px;font-size:12px;color:var(--faint);text-align:center;line-height:1.55}
.nav{display:flex;flex-wrap:wrap;gap:12px 16px;margin:18px 0 8px;font-size:14px}
</style>
</head>
<body>
<div class="wrap">
  <a class="brand" href="index.html"><span class="logo">⛰️</span>Climb ACT</a>
  <h1>Sources and credits</h1>
  <p class="lead">Climb ACT does not include official ACT items or passages. Questions on the passages below were written for this app.</p>
  <div class="card">
    <h2>Question bank</h2>
    <p>Most short drills come from the Enhanced ACT-Style OER Question Bank, version 1.0.0, by its contributors, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Some math and science items are public-domain released items from the National Assessment of Educational Progress (NAEP), U.S. Department of Education, National Center for Education Statistics. <a href="https://nces.ed.gov/nationsreportcard/about/copyright.aspx">NAEP copyright note</a>.</p>
    <p>CC BY-SA and CC BY-NC-SA material, including Wikipedia and current OpenStax editions that use those licenses, is not part of this bank.</p>
    <p>Items known to be broken (missing figures, padded passages, and a repeated Reading story) are turned off. They are not official ACT items either.</p>

    <h2>Passages added December 11, 2026</h2>
    <p>These passages are a draft practice set. A human reviewer has not signed off on the questions yet. The paired parking passages are shorter than a typical ACT pair. The full-length mode stays labeled timing practice until a reviewed form can fill every section.</p>
${blocks}
    <h2>Questions on these passages</h2>
    <p>All 46 questions (36 Reading, 10 English) were written for Climb ACT on December 11, 2026. They were not adapted from anyone else's questions. Item license: <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Author of the questions: Climb ACT content team. Review status: draft, waiting on a human blind solve.</p>
    <h2>Official practice</h2>
    <p>For a real practice test, use <a href="https://www.act.org/content/act/en/products-and-services/the-act/test-preparation/free-act-test-prep.html">ACT's free official practice tests</a>. Those tests are not copied here.</p>
  </div>
  <div class="nav">
    <a href="index.html">Back to Climb ACT</a>
    <a href="credits.html">Sources</a>
    <a href="privacy.html">Privacy</a>
    <a href="terms.html">Terms</a>
    <a href="pledge.html">Students never pay</a>
  </div>
  <p class="foot">ACT® is a trademark of ACT Education Corp., which is not affiliated with, and does not endorse, this product/site.</p>
</div>
</body>
</html>
`;
fs.writeFileSync(new URL("../app/credits.html", import.meta.url), html);
console.log("wrote starter-data.js and credits.html", bank.passages.length, "passages", bank.items.length, "items");
