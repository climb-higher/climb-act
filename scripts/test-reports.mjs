// A missed generated item can be stored, and a question report can be exported.
import fs from "node:fs";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const html = fs.readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
const flags = fs.readFileSync(new URL("../app/flags.js", import.meta.url), "utf8");
if (!/ITEM_REPORT:\s*true/.test(flags)) fail("ITEM_REPORT is not on");
if (!/BREADTH_TRACK:\s*true/.test(flags)) fail("BREADTH_TRACK is not on");
if (!html.includes("row.snap=snapQ(q)")) fail("a generated miss is still dropped");
if (!html.includes("function viewReports(")) fail("reports screen missing");
if (!html.includes("Export reports and progress")) fail("export action missing");
if (!html.includes("passage unit")) fail("lesson does not show passage units seen");
console.log("reports and breadth ok");
