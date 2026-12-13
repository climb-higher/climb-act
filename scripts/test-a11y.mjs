// Keyboard hooks, a live region, and a non-empty figure fallback are present.
import fs from "node:fs";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const html = fs.readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
const flags = fs.readFileSync(new URL("../app/flags.js", import.meta.url), "utf8");
if (!/A11Y_V2:\s*true/.test(flags)) fail("A11Y_V2 is not on");
if (!html.includes('id="climbLive"') || !html.includes('aria-live="polite"')) fail("feedback is not announced");
if (!html.includes("function prepA11y(") || !html.includes('setAttribute("tabindex","0")')) fail("non-buttons are not focusable");
if (!html.includes("Figure for this question.")) fail("figures still use an empty fallback");
if (!html.includes('data-act="practiceTimed"')) fail("a drill has no clock option");
console.log("a11y hooks ok");
