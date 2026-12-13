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

const held = loadBank({ QUARANTINE: true }).prepared.questions.filter((q) => q.status === "held-out");
const check = bootApp();
click(check.app, "go", "learn");
click(check.app, "openLesson", "close-reading");
click(check.app, "startHeld", "close-reading");
const stem = check.app.querySelector(".stem");
if (!stem) fail("the unfamiliar check did not show a question");
const item = held.find((q) => stem.textContent.includes(q.stem.slice(0, 24)));
if (!item) fail("could not match the unfamiliar question: " + stem.textContent);
const wrong = ["A", "B", "C", "D"].find((letter) => letter !== item.correct);
click(check.app, "answer", wrong);
click(check.app, "nextQ");
const summary = htmlOf(check.app);
if (!summary.includes("Unfamiliar check")) fail("the check summary did not say it was an unfamiliar check");
if (summary.includes("10/10")) fail("the check summary still offered a 10/10 score");
click(check.app, "go", "home");
if (htmlOf(check.app).includes("Review missed")) fail("a missed check was added to review");
click(check.app, "go", "profile");
if (!htmlOf(check.app).includes("Questions</div><div class=\"big\">0</div>")) fail("the check changed the question count");
console.log("behavior: an unfamiliar check stays out of the score and the review list");

const prior = JSON.stringify([{ id: "old-item", note: "prior student wrote this", at: "then" }]);
const named = bootApp();
click(named.app, "go", "profile");
click(named.app, "openEditProfile");
named.document.getElementById("e_name").value = "Maya";
click(named.app, "saveProfile");
const saved = { ...named.store, climb_act_reports: prior };
const device = bootApp(saved);
if (!htmlOf(device.app).includes("Whose climb is this?")) fail("a named guest did not see the shared-device screen");
click(device.app, "newStudentHere");
click(device.app, "go", "profile");
click(device.app, "go", "reports");
const cleared = htmlOf(device.app);
if (!cleared.includes("No reports yet")) fail("a new student still saw the previous report");
if (cleared.includes("prior student wrote this")) fail("the previous student's note was still on screen");

const again = bootApp();
again.store.climb_act_reports = prior;
click(again.app, "go", "profile");
click(again.app, "newStudent");
click(again.app, "go", "profile");
click(again.app, "go", "reports");
if (htmlOf(again.app).includes("prior student wrote this")) fail("New student on this device left the old report in place");
const reset = bootApp();
reset.store.climb_act_reports = prior;
click(reset.app, "go", "profile");
click(reset.app, "resetAll");
if (reset.store.climb_act_reports) fail("Reset all progress left the old report in place");
console.log("behavior: a new student does not inherit the previous report");
