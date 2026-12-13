// A returning guest is asked whose climb this is, and a failed save is visible.
import fs from "node:fs";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const html = fs.readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
const flags = fs.readFileSync(new URL("../app/flags.js", import.meta.url), "utf8");
if (!/GUEST_DEVICE:\s*true/.test(flags)) fail("GUEST_DEVICE is not on");
if (!html.includes("Whose climb is this?")) fail("shared-device prompt missing");
if (!html.includes('role="alert"')) fail("save errors are not announced");
if (!html.includes("This browser refused to store data.")) fail("storage failure has no message");
if (!html.includes("function deviceGate(")) fail("device gate missing");
console.log("guest device ok");
