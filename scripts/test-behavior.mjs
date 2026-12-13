/**
 * Behavior tests for the December 13 fixes. Each one drives the app.
 */
import { bootApp, click, flush, htmlOf, key } from "./dom-harness.mjs";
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

const bank = loadBank({ QUARANTINE: true });
function flat(text) {
  return String(text || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function climbFive(app, document) {
  const picked = [];
  for (let n = 0; n < 5; n++) {
    const stem = app.querySelector(".stem");
    if (!stem) fail("quick climb question " + (n + 1) + " did not render");
    const page = flat(stem.textContent);
    const q = bank.prepared.enabled.find((item) => page.includes(flat(item.stem).slice(0, 48)));
    if (!q) fail("could not match quick climb question " + page.slice(0, 80));
    picked.push(q);
    if (q.type === "grid") {
      const box = document.getElementById("gridin");
      if (!box) fail("a grid question had no answer box");
      box.value = "0";
      click(app, "submitGrid");
    } else {
      const wrong = ["A", "B", "C", "D"].find((letter) => letter !== q.correct);
      click(app, "answer", wrong);
    }
    click(app, "nextQ");
  }
  return picked;
}
const quick = bootApp();
click(quick.app, "quickClimb");
const first = climbFive(quick.app, quick.document);
const sections = new Set(first.map((q) => q.sec));
if (sections.size < 4) fail("quick climb sections were " + [...sections].join(", "));
const passages = first.map((q) => q.passageId).filter(Boolean);
if (new Set(passages).size !== passages.length) fail("quick climb repeated a passage");
click(quick.app, "go", "home");
const restarted = bootApp({ ...quick.store });
if (htmlOf(restarted.app).includes("Whose climb is this?")) click(restarted.app, "continueDevice");
click(restarted.app, "quickClimb");
const againStem = flat(restarted.app.querySelector(".stem").textContent);
if (againStem.includes(flat(first[0].stem).slice(0, 48))) fail("a restarted quick climb repeated the same first question");
console.log("behavior: a quick climb mixes sections and changes after a restart");

const auth = bootApp();
click(auth.app, "go", "profile");
click(auth.app, "signOut");
function authLink(arg) {
  return auth.app.querySelectorAll("[data-act=\"authMode\"]").find((node) => node.getAttribute("data-arg") === arg);
}
const signIn = authLink("signin");
if (!signIn) fail("the signed-out screen had no account link");
key(auth.app, signIn, "Enter");
if (!htmlOf(auth.app).includes("Welcome back.")) fail("Enter on the account link did not open sign-in");
if (!auth.document.activeElement || auth.document.activeElement.id !== "au_id") {
  fail("sign-in did not focus the account field");
}
const create = authLink("signup");
key(auth.app, create, " ");
if (!htmlOf(auth.app).includes("Create an account on this copy.")) fail("Space on the account link did not open sign-up");
if (!auth.document.activeElement || auth.document.activeElement.id !== "au_user") {
  fail("sign-up did not focus the username field");
}
console.log("behavior: Enter and Space activate the account links and focus the form");

function focusedControl(document) {
  const el = document.activeElement;
  if (!el || !el.getAttribute) return "";
  return el.getAttribute("data-act") + ":" + (el.getAttribute("data-arg") || "");
}
const timed = bootApp();
click(timed.app, "startFullTest");
click(timed.app, "beginTest");
click(timed.app, "testPick", "B");
if (focusedControl(timed.document) !== "testPick:B") fail("choosing an answer left focus on " + focusedControl(timed.document));
const lab = bootApp();
click(lab.app, "go", "generate");
click(lab.app, "genSec", "reading");
if (focusedControl(lab.document) !== "genSec:reading") fail("the quiz lab section pill left focus on " + focusedControl(lab.document));
console.log("behavior: focus stays on the control that was just used");

const lessonsOff = bootApp(null, { flags: { CONTENT_V2: false } });
click(lessonsOff.app, "go", "learn");
click(lessonsOff.app, "openLesson", "arguments");
if (htmlOf(lessonsOff.app).includes("the ferry carried more riders")) fail("turning content off left the December lesson in place");
const lessonsOn = bootApp();
click(lessonsOn.app, "go", "learn");
click(lessonsOn.app, "openLesson", "arguments");
if (!htmlOf(lessonsOn.app).includes("the ferry carried more riders")) fail("the December lesson did not show while content is on");

const reports = bootApp();
click(reports.app, "go", "profile");
click(reports.app, "go", "reports");
reports.sandbox.CLIMB_FLAGS.ITEM_REPORT = false;
let exports = 0;
reports.sandbox.URL.createObjectURL = () => { exports += 1; return "blob:report"; };
click(reports.app, "exportReports");
if (exports) fail("export still ran after reports were turned off");
const gate = bootApp();
click(gate.app, "go", "profile");
gate.sandbox.CLIMB_FLAGS.ITEM_REPORT = false;
click(gate.app, "go", "reports");
if (htmlOf(gate.app).includes("A report stays on this device")) fail("the reports page still opened after the flag was turned off");

const maya = bootApp();
click(maya.app, "go", "profile");
click(maya.app, "openEditProfile");
maya.document.getElementById("e_name").value = "Maya";
click(maya.app, "saveProfile");
const mayaStore = { ...maya.store };
const deviceOff = bootApp(mayaStore, { flags: { GUEST_DEVICE: false } });
if (htmlOf(deviceOff.app).includes("Whose climb is this?")) fail("the shared-device screen stayed up with the flag off");
if (!htmlOf(deviceOff.app).includes("Hi, Maya")) fail("turning the shared-device screen off did not return to the climb");
const storageBlocked = bootApp(mayaStore, { sessionThrows: true });
if (!htmlOf(storageBlocked.app).includes("Whose climb is this?")) fail("a storage error skipped the shared-device check");
console.log("behavior: content, report, and shared-device flags do what they say");

const generated = bootApp();
generated.sandbox._prompt = "The generated stem is unclear";
click(generated.app, "go", "generate");
click(generated.app, "genGo");
const made = generated.app.querySelector(".stem");
if (!made) fail("Quiz Lab did not start a generated question");
const madeText = flat(made.textContent).slice(0, 40);
const madeQ = { type: generated.app.querySelector("[data-act=\"submitGrid\"]") ? "grid" : "mc" };
if (madeQ.type === "grid") {
  generated.document.getElementById("gridin").value = "0";
  click(generated.app, "submitGrid");
} else click(generated.app, "answer", "A");
click(generated.app, "reportItem");
click(generated.app, "quitSession");
click(generated.app, "go", "profile");
click(generated.app, "go", "reports");
const card = htmlOf(generated.app);
if (!card.includes("The generated stem is unclear")) fail("the report note was not saved");
if (!card.includes(madeText.slice(0, 24))) fail("the report card omitted the generated stem");
if (!card.includes(bank.skills["lin-eq"].name)) fail("the report card omitted the generated skill");
console.log("behavior: a generated-question report keeps its skill and stem");

const files = bootApp();
files.store.climb_act_reports = JSON.stringify([{ id: "sample-item", note: "typo in the stem", at: "then", skill: "lin-eq", stem: "A sample stem about a line" }]);
click(files.app, "go", "profile");
click(files.app, "go", "reports");
if (!htmlOf(files.app).includes("typo in the stem")) fail("a saved report did not appear");
click(files.app, "exportReports");
flush(files.timers);
if (!files.sandbox._revoked) fail("the export left the file address allocated");
click(files.app, "clearReports");
const afterClear = htmlOf(files.app);
if (!afterClear.includes("No reports yet")) fail("Clear reports did not empty the list");
if (afterClear.includes("typo in the stem")) fail("Clear reports left the old note on screen");
console.log("behavior: exporting a report releases the file address, and Clear reports empties the list");

const variety = bootApp().sandbox.CLIMB_VARIETY;
const withoutEnglish = [
  { id: "m1", skill: "slope", sec: "math", stem: "A ramp rises three feet over twelve feet of run." },
  { id: "r1", skill: "tone", sec: "reading", stem: "The narrator describes the porch lamp as a small moon." },
  { id: "s1", skill: "oxygen", sec: "science", stem: "The beaker cooled from sixteen degrees to thirteen degrees." }
];
const skipped = variety.quickIds(withoutEnglish, {}, {}, 4, {}, 0);
if (skipped.length < 3 || skipped.indexOf("m1") < 0 || skipped.indexOf("r1") < 0 || skipped.indexOf("s1") < 0) {
  fail("an empty English section stopped the quick climb: " + skipped.join(","));
}
const weakPool = [
  { id: "w0", skill: "low", sec: "math", stem: "Tile problem zero asks how many blue tiles remain." },
  { id: "w1", skill: "low", sec: "math", stem: "Tile problem one asks how many red tiles remain." },
  { id: "w2", skill: "low", sec: "math", stem: "Tile problem two asks how many green tiles remain." },
  { id: "strong", skill: "high", sec: "math", stem: "A stronger skill asks about the area of a kite." }
];
const stayed = {};
for (let seed = 0; seed < 6; seed++) {
  const ids = variety.quickIds(weakPool, {}, { low: 0, high: 80 }, 1, {}, seed);
  stayed[ids[0]] = 1;
}
if (stayed.strong) fail("the quick climb left the weakest skill");
if (!stayed.w0 || !stayed.w1 || !stayed.w2) fail("the weakest skill did not rotate: " + Object.keys(stayed).join(","));
console.log("behavior: a quick climb skips an empty section and stays on the weakest skill");
