/**
 * If a file the service worker caches changed against the base ref,
 * app/version.js must change too. Otherwise a returning install can keep
 * the old cache.
 */
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const WATCHED = [
  "app/index.html",
  "app/data.js",
  "app/starter-data.js",
  "app/content-v2.js",
  "app/bank.js",
  "app/flags.js",
  "app/version.js",
  "app/generators.js",
  "app/variety.js",
  "app/config.js",
  "app/credits.html",
  "app/whats-new.html",
  "app/sw.js",
  "app/manifest.webmanifest",
  "app/privacy.html",
  "app/terms.html",
  "app/pledge.html",
  "app/icon-192.png",
  "app/icon-512.png",
  "app/icon-maskable.png"
];

export function missingVersion(files) {
  const changed = files.filter((f) => WATCHED.includes(f) && f !== "app/version.js");
  if (!changed.length || files.includes("app/version.js")) return [];
  return changed;
}

function main() {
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
  const missing = missingVersion(files);
  if (missing.length) {
    console.error("cached file changed without app/version.js: " + missing.join(", "));
    process.exit(1);
  }
  const watched = files.filter((f) => WATCHED.includes(f));
  console.log(watched.length ? "content version covers " + watched.join(", ") : "no cached-file diff against " + base);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
