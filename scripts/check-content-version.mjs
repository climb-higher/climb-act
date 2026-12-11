/**
 * If the question bank changed against the base ref, app/version.js must change too.
 * Otherwise a returning install can keep the old service-worker cache.
 */
import { execSync } from "node:child_process";

const base = process.env.BASE_REF || "origin/main";
let names = "";
try {
  names = execSync("git diff --name-only " + base + "...HEAD", { encoding: "utf8" });
} catch (err) {
  console.error("could not diff against " + base);
  console.error(err.message);
  process.exit(1);
}
const files = names.split("\n").map((s) => s.trim()).filter(Boolean);
const content = files.filter((f) => f === "app/data.js" || f === "app/starter-data.js");
const versionBumped = files.includes("app/version.js");
if (content.length && !versionBumped) {
  console.error("content changed without app/version.js: " + content.join(", "));
  process.exit(1);
}
console.log(content.length ? "content version bumped with " + content.join(", ") : "no bank content diff against " + base);
