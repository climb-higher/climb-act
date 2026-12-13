/** Shared loader for bank checks. Not a test by itself. */
import fs from "node:fs";
import vm from "node:vm";

export function loadBank(flags, starter) {
  const sandbox = { console };
  vm.createContext(sandbox);
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.runInContext(fs.readFileSync(new URL("../app/flags.js", import.meta.url), "utf8"), sandbox);
  Object.assign(sandbox.CLIMB_FLAGS, flags || {});
  vm.runInContext(fs.readFileSync(new URL("../app/data.js", import.meta.url), "utf8"), sandbox);
  const starterPath = new URL("../app/starter-data.js", import.meta.url);
  if (starter) sandbox.CLIMB_STARTER = starter;
  else if (fs.existsSync(starterPath)) vm.runInContext(fs.readFileSync(starterPath, "utf8"), sandbox);
  else sandbox.CLIMB_STARTER = { passages: [], items: [] };
  const v2Path = new URL("../app/content-v2.js", import.meta.url);
  if (fs.existsSync(v2Path)) vm.runInContext(fs.readFileSync(v2Path, "utf8"), sandbox);
  else sandbox.CLIMB_V2 = { passages: [], items: [], lessons: {} };
  vm.runInContext(fs.readFileSync(new URL("../app/bank.js", import.meta.url), "utf8"), sandbox);
  const bank = sandbox.CLIMB_BANK;
  const prepared = bank.prepare(sandbox.ASCEND_DATA, sandbox.CLIMB_STARTER, sandbox.CLIMB_FLAGS);
  return { bank, prepared, skills: sandbox.ASCEND_DATA.skills, flags: sandbox.CLIMB_FLAGS };
}
