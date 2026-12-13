/**
 * Behavior tests for the December 13 fixes. Each one drives the app.
 */
import { bootApp, click, htmlOf } from "./dom-harness.mjs";
import { loadBank } from "./load-bank.mjs";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const { app, document } = bootApp();
if (!htmlOf(app).includes("Hi ACT Climber")) fail("a new guest should still be greeted as ACT Climber");
click(app, "go", "profile");
click(app, "openEditProfile");
const name = document.getElementById("e_name");
if (!name) fail("the profile form did not render a name field");
name.value = "Maya";
click(app, "saveProfile");
const profile = htmlOf(app);
if (!profile.includes("Hi, Maya")) fail("the dashboard still hid the guest name: " + profile.slice(0, 400));
if (profile.includes("Hi ACT Climber")) fail("the dashboard kept the default greeting after a save");
click(app, "go", "home");
const home = htmlOf(app);
if (!home.includes("Hi, Maya")) fail("the mountain still hid the guest name");
if (home.includes("Hi ACT Climber")) fail("the mountain kept the default greeting after a save");
console.log("behavior: guest name shows on the mountain and the dashboard");
