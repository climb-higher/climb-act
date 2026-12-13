// A guest can save a display name. That path must not stop on the account error.
import fs from "node:fs";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const html = fs.readFileSync(new URL("../app/index.html", import.meta.url), "utf8");
const start = html.indexOf("saveProfile:function()");
const end = html.indexOf("openLesson:function", start);
if (start < 0 || end < start) fail("could not find saveProfile");
const fn = html.slice(start, end);
if (!fn.includes("isGuest() || !curAcct()")) fail("guest save still requires an account");
if (!fn.includes("Saved on this device. No account is signed in, so this name stays in this browser.")) {
  fail("guest save does not explain that the name stays in this browser");
}
const guest = fn.slice(0, fn.indexOf("var r=updateAccount"));
if (guest.includes("No account is signed in.")) fail("the guest branch still toasts the account error");
console.log("guest profile save ok");
