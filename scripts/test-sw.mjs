// Fresh files are not stuck cache-first, and a script request does not fall back to HTML.
import fs from "node:fs";
import vm from "node:vm";
import { missingVersion, WATCHED } from "./check-content-version.mjs";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const listeners = {};
const store = { "./index.html": { body: "home", status: 200 } };
const ctx = {
  importScripts() { ctx.self.CONTENT_VERSION = "2026.test"; },
  caches: {
    match(req) {
      const key = typeof req === "string" ? req : req.url;
      return Promise.resolve(store[key]);
    },
    open() { return Promise.resolve({ put() { return Promise.resolve(); } }); },
    keys() { return Promise.resolve([]); },
    delete() { return Promise.resolve(true); }
  },
  fetch() { return Promise.reject(new Error("offline")); },
  self: {
    addEventListener(name, fn) { listeners[name] = fn; },
    skipWaiting() { return Promise.resolve(); },
    clients: { claim() { return Promise.resolve(); } }
  }
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL("../app/sw.js", import.meta.url), "utf8"), ctx);

function respond(req) {
  return new Promise((resolve, reject) => {
    let settled = false;
    listeners.fetch({
      request: req,
      respondWith(p) {
        settled = true;
        Promise.resolve(p).then(resolve, reject);
      }
    });
    if (!settled) reject(new Error("fetch handler did not respond"));
  });
}

const script = await respond({ method: "GET", url: "https://climb.test/generators.js", mode: "same-origin" }).then(
  () => "html",
  () => "failed"
);
if (script !== "failed") fail("an offline script request was served as a page");
const config = await respond({ method: "GET", url: "https://climb.test/config.js", mode: "same-origin" }).then(
  () => "html",
  () => "failed"
);
if (config !== "failed") fail("an offline config.js request was served as a page");
const page = await respond({ method: "GET", url: "https://climb.test/index.html", mode: "navigate" });
if (!page || page.body !== "home") fail("an offline navigation did not fall back to the app shell");
const icon = await respond({ method: "GET", url: "https://climb.test/icon-192.png", mode: "same-origin" }).then(
  () => "html",
  () => "failed"
);
if (icon !== "failed") fail("an offline image request was served as a page");

for (const file of ["app/generators.js", "app/variety.js", "app/content-v2.js", "app/whats-new.html", "app/config.js", "app/bank.js", "app/flags.js", "app/index.html", "app/credits.html", "app/sw.js"]) {
  if (!WATCHED.includes(file)) fail("version check ignores " + file);
  const missing = missingVersion([file]);
  if (missing.length !== 1) fail(file + " can change without a version bump");
}
if (missingVersion(["app/generators.js", "app/version.js"]).length) fail("a version bump was not accepted");
console.log("service worker freshness ok");
