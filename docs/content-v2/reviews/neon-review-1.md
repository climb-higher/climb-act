# Independent Review of PR #2 (`content-v2`) — `neon-review-1`

- **PR**: [climb-higher/climb-act#2](https://github.com/climb-higher/climb-act/pull/2)
- **Branch**: `cursor/content-v2-2026-12-13-7ffb` (HEAD `8397a4c64fc3fb514dadf8a7a3103a1edbaf9252`)
- **Base**: `main` at `d1c71e967dfc32a1f6aec52eb4cd3c85b07535ec` (remote annotated tag `pre-content-v2-2026-12-13`, tag object `2e9837b4a6793dd8fc3804476cc7133485a6193f`)
- **Review method**: Independent blind-solve of all 112 new `cact-v2-*` items prior to inspecting keys or explanations; static audit of every changed file, flag, validator, and doc; execution of all 19 CI check/test scripts (`scripts/validate-bank.mjs`, `scripts/near-duplicates.mjs`, `scripts/check-content-version.mjs`, and all `scripts/test-*.mjs`); live browser testing against a local server (`http://127.0.0.1:8765`) in headless Chromium across desktop and mobile viewports with screenshots of confirmed bugs.

## Verdict: MERGE AFTER FIXES

PR #2 is a substantial step forward on architecture, honesty, quarantine enforcement, and Reading/English breadth — all 112 new items blind-solved to their stored keys (112/112 agreement), all 19 CI scripts pass, pipe tables render cleanly, `SCALED_SCORE` stays off, `QUARANTINE` stays on, `app/pledge.html` and `app/config.js` are untouched, and no restricted third-party text was introduced.

However, **PR #2 should not merge as-is**. It has **1 Blocker** (extreme answer-key position bias — 37/40 English v2 items keyed `B`, 0/36 `NO CHANGE` correct, 9/10 `A` on Reading passage 1 — with zero choice shuffling at runtime) and **11 High-severity defects** spanning content coherence, factual/explanation errors, broken item-level provenance on all 10 USGS items, lessons that spoil 15+ live v2 items verbatim, broken Review cards after missing a held-out check, guest display names never appearing after being saved, shared-device report leakage across students, an all-English single-passage Quick Climb, and dead keyboard links on the auth screen. Every issue below is concrete and fixable without re-architecting the release.

---

## Executive Summary Across the 6 Audit Areas

| Area | Status | Headline Finding |
| --- | --- | --- |
| 1. Content Quality | **FAIL (Blocker + Highs)** | 112/112 keys blind-solved with 0 miskeys, **but** 92.5% of new English items are keyed `B` (0/36 `NO CHANGE` correct), 90% of `cact-v2-rd-lit-001` is keyed `A`, `cact-v2-en-002-q10` breaks claim–evidence coherence, `cact-v2-ma-002` and `cact-v2-en-003-q9` have contradictory explanations, `cact-v2-rd-lit-001` contradicts its own time of day, 3 English underlines have broken whitespace/substitutions, and `lessons.mjs` verbatim-spoils 15+ live v2 items. |
| 2. Variety | **PARTIAL (Medium)** | Real genre gain in Reading, but 5/6 Reading passages are half-length (306–529 words), Reading repeats one USGS booklet + one municipal street-policy pair from Dec 11, `diverseSubset` always omits 1 of the 4 standard ACT Reading genres, all 4 English passages are school-club vignettes sharing cloned grammar templates that evade Jaccard `< 0.80`, and 5/6 Math items repeat already-saturated calculation families. |
| 3. Sourcing & Rights | **FAIL (High)** | No official ACT, Khan Academy, CC BY-SA/NC-SA, or Project Gutenberg contamination; every `cact-v2-*` item is flagged `draft-needs-human-blind-solve`. **However**, all 10 USGS items (`cact-v2-rd-nsc-001-q1`..`q10`) carry false `origin: "original"` / `source_title: "Original passage"` / `license: "CC BY 4.0"` provenance instead of USGS excerpt provenance. |
| 4. Code, Flags & Live App | **FAIL (Highs + Mediums)** | Validators, quarantine, scoring, pipe tables, and SW cache bump work. **Live browser testing confirmed 7 user-facing bugs**: saved guest name never shown; `"I am a new student"` leaks `climb_act_reports`; missing a held-out check creates a broken `"removed from practice"` Review entry; Quick Climb gives every new student 5/5 English items from 1 Dec 11 passage; auth `<a data-act>` links are dead to keyboard; focus drops to `BODY` on `testPick`/Quiz Lab pills; `ROLLBACK.md` flag behavior is inaccurate for `CONTENT_V2`, `ITEM_REPORT`, and `GUEST_DEVICE`. |
| 5. Must Not Change | **PASS** | `app/pledge.html` (including pledge line) and `app/config.js` (blank Supabase values) are completely untouched (`git diff` empty); sign-in flows are unchanged (aside from the `A11Y_V2` dead `<a data-act>` keyboard bug on `viewAuth`); no new `Householder` or `Dallas` copy appears anywhere in public text. |
| 6. Docs & Rollback | **PARTIAL (Medium)** | `COUNTS.md`, `blind-solve.md`, and `whats-new.html` counts match live `loadBank` 100%, and tag SHAs match `origin`. However, `ROLLBACK.md` misstates `CONTENT_V2` and `ITEM_REPORT` flag behavior and omits `git fetch --tags origin` and squash-merge revert syntax; `PROVENANCE.md` misstates USGS item fields in `app/content-v2.js`; `CHANGELOG.md` claims features broken by the bugs above. |

---

## Findings by Severity

### BLOCKER

#### B1. Extreme answer-key position bias with zero runtime choice shuffling (`content-bank/v2/english.mjs`, `content-bank/v2/reading.mjs`, `app/index.html:1106,1889`)
- **Evidence**: Neither `app/bank.js` nor `app/index.html` (`viewSession` and `viewTest`) shuffles answer choices. Because choices render in authored order, key distribution directly determines what students see:
  - **English v2 (40 items)**: **37 of 40 (92.5%) are keyed `B`** (`1 A, 37 B, 1 C, 1 D`):
    - `cact-v2-en-001` (*The Seed Library*): `0 A, 8 B, 1 C, 1 D`
    - `cact-v2-en-002` (*Night at the Planetarium*): **`0 A, 10 B, 0 C, 0 D` (100% B)**
    - `cact-v2-en-003` (*The Borrowed Cello*): `1 A, 9 B, 0 C, 0 D` (only `A` is non-underline `q9`)
    - `cact-v2-en-004` (*A Map of the Courtyard*): **`0 A, 10 B, 0 C, 0 D` (100% B)**
  - **0 of 36 underline items (0%) have `A) NO CHANGE` as the correct answer**. On the ACT English test, `NO CHANGE` is correct roughly 20–25% of the time. Here, a student immediately learns that `NO CHANGE` is always wrong and `B` is almost always right.
  - **Assembled 50-question full English timing section** (10 starter + 40 v2): **`4 A, 40 B, 3 C, 3 D` (80% B)**, with only 2 of 43 `NO CHANGE` items keyed `A`. Guessing `B` down the column scores 40/50 (80%) on a timed full section and 10/10 (100%) on two of the four new passages.
  - **Reading v2 passage 1 (`cact-v2-rd-lit-001`, *Salt on the Window*)**: **`9 A, 1 B, 0 C, 0 D`** (8/9 enabled items = 88.9% `A`; 9/10 including held-out `q10`). Passages 2–6 are balanced (`2–3` per letter).
- **Suggested fix**:
  1. Rebalance authored keys across `A/B/C/D` in `cact-v2-en-001`..`004` (making `NO CHANGE` the correct answer on ~20–25% of underline items by putting the clean wording in the passage text and distributing remaining keys evenly across `B`, `C`, `D`) and in `cact-v2-rd-lit-001` (`2–3` each of `A/B/C/D`).
  2. Add a key-balance check to `scripts/validate-bank.mjs` (for example, failing if any passage with >= 8 items has > 45% of keys on a single letter, or if a v2 English batch has < 15% `NO CHANGE` correct).

---

### HIGH

#### H1. `cact-v2-en-002-q10` breaks claim–evidence coherence, plus sentence-numbering and stem-marker errors in `cact-v2-en-002` and `cact-v2-en-004` (`content-bank/v2/english.mjs:57,86,203-206,325-328`)
- **Evidence**:
  - In `cact-v2-en-002` (*Night at the Planetarium*, line 57):
    - `[9] The parking-lot check went well.`
    - `[10] [[7|The auditorium seats are blue.]]` — which `cact-v2-en-002-q7` replaces with `"Twenty-eight of the thirty students could point to the three stars."` to prove sentence `[9]`.
    - `cact-v2-en-002-q10` keys `B) After sentence 9` for `[14] Students returned the maps to a labeled box. [Q10]`. Placing sentence 14 *after sentence 9* wedges returning the maps **between** `[9]` and its supporting evidence `[10]` (returning maps before the students even point to the stars!). The explanation (line 206) forgets sentence `[10]` entirely.
  - Both `cact-v2-en-002` (`[8]` packs two sentences: `"[[6|There were some things that happened next.]] The class stood in the parking lot and tried to find the same three stars."`, line 57) and `cact-v2-en-004` (`[4]` packs two sentences: `"[[3|The north arrow, which was red.]] It showed which way to stand so the painted doors matched the real ones."`, line 86) bundle two sentences under one `[n]` marker.
  - Both `cact-v2-en-002-q10` (line 204) and `cact-v2-en-004-q10` (line 326) omit `[Q10]` and the sentence number from their stems, even though the headnotes explicitly define `[Q10]` and `cact-v2-en-001-q10` / `cact-v2-en-003-q9` cite them.
- **Suggested fix**: Number every sentence individually in `cact-v2-en-002` and `cact-v2-en-004` (updating all sentence references in choices/explanations), change `cact-v2-en-002-q10`'s keyed slot to follow the parking-lot-evidence sentence (`After sentence 10` in the current numbering, or `After sentence 11` once `[8]` is split), and name `[Q10]` and the sentence number in the stems of `cact-v2-en-002-q10` and `cact-v2-en-004-q10`.

#### H2. Contradictory explanations in `cact-v2-ma-002` and `cact-v2-en-003-q9` (`content-bank/v2/extras.mjs:103-106`, `content-bank/v2/english.mjs:256-263`)
- **Evidence**:
  - `cact-v2-ma-002` (`extras.mjs:103-106`): Choices are `["$4", "$3", "$5", "$7"]`. The explanation states: `"The pen is then $3, and it is not one of the other choices for the notebook."` That is factually false — Choice `B` is literally `"$3"`.
  - `cact-v2-en-003-q9` (`english.mjs:259,263`): Choice `B` reads `"Yes, because it repeats sentence 12 word for word."`, while the explanation rejects it by saying `"The sentence does not repeat sentence 13"`.
- **Suggested fix**:
  - `cact-v2-ma-002`: Change the sentence to `"The pen is then $3 (choice B), which is the price of the pen rather than the notebook."`
  - `cact-v2-en-003-q9`: Change `"sentence 13"` in `exp` to `"sentence 12"`.

#### H3. Internal time-of-day contradiction, location conflation, and title mismatch in `cact-v2-rd-lit-001` (*Salt on the Window*, `content-bank/v2/reading.mjs:59-71,212-238`)
- **Evidence**:
  - The passage mixes winter late-afternoon/dusk cues with pre-dawn cues:
    - Afternoon/dusk: `"The four o'clock bus would stop on the gravel lane in twenty minutes"`, `"watched the lake go the color of a tin roof"`, `"the four o'clock bus came down the lane with its lights already on"`, `"When the shop's porch light came on, she walked back"`, wax-worm delivery already counted earlier, and measuring `4 inches` (matching the notebook's `"five inches at sunrise and thinner by an inch after noon"`).
    - Pre-dawn: Paragraph 6 says `"The sun was not up"`, `cact-v2-rd-lit-001-q1` Choice `A` calls it `"one sunrise measurement"`, and `cact-v2-rd-lit-001-q3` Choice `A` says `"while the sun is still down"` (with `exp` claiming `"The page she uses is a sunrise measurement"`). At 4:00 a.m. in winter, a rural lake is pitch dark — the lake could not visibly turn tin-roof gray, headlights would not be remarked on as `"already on"`, and an after-noon measurement of 4 inches could not happen before sunrise.
  - Paragraph 2 separates `"the point"` (`four inches`) from `"the old channel"` (`eight inches`), while Paragraph 6 conflates them: `"At the point... she wrote a four in the margin beside the old channel."`
  - Title `"Salt on the Window"` never mentions salt anywhere in the freshwater-lake story.
- **Suggested fix**: Pick one consistent time of day (winter 4:00 p.m. dusk fits every detail except `"The sun was not up"` — change that phrase to `"The sun was already down behind the pines"` / `"before dark"` and update `q1` Choice `A`, `q3` Choice `A`, and `q3` `exp` so they refer to checking the ice before dark rather than a sunrise measurement), make Paragraph 6 write the four beside `"the point"` (not `"the old channel"`), and either ground the title `"Salt on the Window"` in a sentence (e.g., road salt misting the shop glass) or retitle the story.

#### H4. English underline anchor spacing and substitution defects (`content-bank/v2/english.mjs:55,73`)
- **Evidence**: Three underline anchors omit the space before `[[n|` and put leading whitespace/punctuation inside the marker, violating the PR #1 marker convention (`scripts/test-english-passage.mjs`):
  - `cact-v2-en-002` sentence `[3]`: `After the lights dimmed[[2| students looked]]` — renders jammed as `dimmed[2] students looked` (`/opt/cursor/artifacts/bug-english-anchor-spacing-cact-v2-en-002-q2.png`).
  - `cact-v2-en-002` sentence `[4]`: `pointed to three stars[[3|, the class]]` — renders as `stars[3] , the class` (`/opt/cursor/artifacts/bug-english-anchor-spacing-cact-v2-en-002-q3.png`); substituting Choice `C` (`"with the class"`) or `D` (`"and, the class"`) produces fused typos `"starswith the class"` and `"starsand, the class"`.
  - `cact-v2-en-003` sentence `[8]`: `follow the chorus[[7| the cello would enter]]` — renders as `chorus[7] the cello would enter` (`/opt/cursor/artifacts/bug-english-anchor-spacing-cact-v2-en-003-q7.png`); substituting Choice `D` (`"the cello entering"`) produces `"chorusthe cello entering"`.
- **Suggested fix**: Include the preceding word inside each anchor (`[[2|dimmed students looked]]`, `[[3|stars, the class]]`, `[[7|chorus the cello would enter]]`) and include that word in choices `B`, `C`, `D` (`"dimmed, students looked"`, `"stars; the class"`, `"chorus, and the cello would enter"`, etc.). Add a check in `scripts/test-english-passage.mjs` rejecting `[A-Za-z0-9]\[\[\d+\|` (missing space before an underline anchor).

#### H5. False item-level provenance on all 10 USGS Reading items (`cact-v2-rd-nsc-001-q1`..`q10`, `content-bank/v2/reading.mjs:45,480-559`, `app/bank.js:124-149`)
- **Evidence**:
  - `mc()` in `content-bank/v2/reading.mjs:45` unconditionally writes `prov: originalProv(spec.prov || {})`, setting non-empty `origin: "original"`, `source_title: "Original passage"`, `author: "Climb ACT content team..."`, `license: "CC BY 4.0"`, `use: "original"`, `attribution: "Climb ACT original passage, CC BY 4.0."`, and `inspiration: "Written for Climb ACT practice. No published passage was copied or closely paraphrased."`.
  - None of `cact-v2-rd-nsc-001-q1`..`q10` pass a `prov` override. In `app/content-v2.js`, all 10 items therefore have `source_url: null`, `retrieved: null`, `origin: "original"`, and `source_title: "Original passage"`.
  - At runtime, `enrichProv()` (`app/bank.js:124-149`) only falls back to `passage.prov` when an item field is empty/null — producing a hybrid contradiction where the 10 USGS items inherit `source_url: "https://pubs.usgs.gov/gip/dynamic/understanding.html"` and `retrieved: "2026-12-13"` while keeping `origin: "original"`, `source_title: "Original passage"`, `license: "CC BY 4.0"`, `use: "original"`, and `attribution: "Climb ACT original passage, CC BY 4.0."`.
  - By contrast, the Dec 11 starter USGS items (`cact-rd-nsc-001-q1`..`q9`) properly carry `origin: "us-government-work"`, USGS title/author/license/attribution, `use: "verbatim-excerpt"`, and `item_license: "CC BY 4.0"`.
  - This also makes `docs/content-v2/PROVENANCE.md:3` inaccurate.
- **Suggested fix**: Pass a dedicated `usgsItemProv` helper on `cact-v2-rd-nsc-001-q1`..`q10` (or inherit passage-level provenance in `reading.mjs` when `passage.prov.use !== "original"`, keeping `question_author` and `item_license: "CC BY 4.0"`), matching `cact-rd-nsc-001-q*`. Add a validator check in `scripts/validate-bank.mjs` asserting that an item attached to a non-original passage cannot declare `prov.origin === "original"` or `prov.use === "original"`.

#### H6. `content-bank/v2/lessons.mjs` verbatim-spoils 15+ live v2 practice items (`content-bank/v2/lessons.mjs:36-78`)
- **Evidence**: All 8 English v2 lessons and the Reading `arguments` lesson use the **exact sentences and keyed answers** of active v2 items as their `"Worked example"`:
  - `arguments` (line 36) -> `cact-v2-rd-pair-001` (Harbor Street, 14-minute bus count vs 400-student survey)
  - `topic-dev` (line 44) -> `cact-v2-en-001-q10` (seed library tomato-sauce sentence deletion)
  - `org-cohesion` (line 49) -> `cact-v2-en-001-q9` (`As a result,`) and `cact-v2-en-004-q10` (legend after sentence 2)
  - `claims-rhetoric` (line 53) -> `cact-v2-en-002-q7` (`Twenty-eight of the thirty students could point to the three stars`)
  - `word-choice` (line 58) -> `cact-v2-en-002-q1` (`ginormous`)
  - `concision` (line 62) -> `cact-v2-en-003-q1` (`heavier than he expected it to be heavy`) and `cact-v2-en-003-q2` (`return it back again`)
  - `sentence-structure` (line 67) -> `cact-v2-en-003-q4` (`Rushing into the wings, the cello...`) and `cact-v2-en-003-q5` (`to rosin, to check, and tightening`)
  - `punctuation` (line 71) -> `cact-v2-en-002-q2` (`After the lights dimmed students looked up`, also repeating the `"introductory phrase"` grammar error) and `cact-v2-en-004-q2` (`the doors, the garden, and the bike racks`)
  - `grammar-usage` (line 76) -> `cact-v2-en-001-q3` (`The number of packets is`), `cact-v2-en-002-q4` (`Each of the students was`), `cact-v2-en-003-q6` (`By the time the curtain rose, Jonah had tuned`), and `cact-v2-en-003-q3` (`them` vs `him`)
- Reading a lesson right before drilling that skill hands out exact test answers verbatim instead of teaching transferable skills.
- **Suggested fix**: Rewrite all worked examples in `content-bank/v2/lessons.mjs` using fresh, parallel sentences that do not appear in any active or held-out bank passage.

#### H7. Guest display name saved on device is never displayed on Home or Dashboard (`app/index.html:1018,1545`)
- **Evidence** (live-verified):
  - Commit `755769a` allows a guest to enter and save a display name in `saveProfile` (`app/index.html:2160-2165`), showing `"Saved on this device."`.
  - However, both `viewHome()` (`app/index.html:1018`) and `viewProfile()` (`app/index.html:1545`) still short-circuit on `isGuest()`:
    `isGuest()||!p.name||p.name==="Climber"?"Hi ACT Climber":("Hi, "+esc(p.name))`
  - Saving `"Maya"` as a guest immediately renders `"Hi ACT Climber"` on both Dashboard and Home (`/opt/cursor/artifacts/bug-guest-name-hidden-dashboard-after-save.png`, `/opt/cursor/artifacts/bug-guest-name-hidden-home-hi-act-climber.png`).
  - `scripts/test-guest-profile.mjs` missed this because it only checks that `saveProfile` contains the string `"Saved on this device."`.
- **Suggested fix**: Remove `isGuest()||` from both greeting ternary checks at `app/index.html:1018` and `1545` (keeping `!p.name||p.name==="Climber"`), and extend `scripts/test-guest-profile.mjs` to assert that a saved guest display name renders on Home and Dashboard.

#### H8. Missing a held-out `"Unfamiliar check"` question creates a broken Review card and misreports mastery/scores (`app/index.html:1178-1183,1232-1250,1356,1493`, `app/bank.js:233-243`)
- **Evidence** (live-verified):
  - `gradeAnswer()` (`app/index.html:1178-1183`) pushes a missed held-out item (`mode === "check"`, `status === "held-out"`) into `state.missed` as `{id, when}` with no `snap`.
  - When the student opens **Review**, `viewReview()` (`app/index.html:1356`) checks `itemAllowed(q, "review")`, which returns `false` for `status === "held-out"` (`app/bank.js:238`). The student gets a broken card: `"A saved item was removed from practice."` with only a `Dismiss` button (`/opt/cursor/artifacts/bug-heldout-review-broken.png`). Sherpa `"Explain my last miss"` (`app/index.html:1493`) also ignores it.
  - Furthermore, `gradeAnswer()` and `finishSession()` mutate `state.mastery`, `state.stats`, XP, streaks, and render the summary as `"Drill · 1 question"` with `"Score a perfect 10/10 to master this skill."` (`/opt/cursor/artifacts/flow4-summary-after-heldout.png`), contradicting `app/whats-new.html` and `docs/content-v2/COUNTS.md` which say held-out checks are `"not part of a score"` / `"separate from the regular pool"`.
- **Suggested fix**: For `state.session.mode === "check"`, either (a) do not push to `state.missed` and do not mutate `state.mastery`/`state.stats` (showing a dedicated `"Unfamiliar check"` summary with feedback right there), or (b) allow held-out items on `review`/`retry` once seen in a check and separate their summary copy from regular 10-question mastery drills.

#### H9. Shared-device `"I am a new student"` leaks the prior student's `climb_act_reports` (`app/index.html:2051-2076,2216-2235`)
- **Evidence** (live-verified):
  - Both `newStudent()` (`app/index.html:2051-2065`) and `newStudentHere()` (`app/index.html:2066-2076`) wipe `state` and `climb_act_u_guest`, but neither clears `localStorage["climb_act_reports"]`.
  - After Student A files a free-text question report and Student B clicks `"I am a new student"` on `"Whose climb is this?"`, Student B opens **Question reports** and sees/exports Student A's reports verbatim (`/opt/cursor/artifacts/bug-shared-device-reports-leak.png`).
  - On a shared school Chromebook — the exact use case `GUEST_DEVICE` targets — free-text notes from a prior student should not persist into the next student's session or export.
- **Suggested fix**: Clear `REPORTS_KEY` (`localStorage.removeItem(REPORTS_KEY)`) inside both `newStudent()` and `newStudentHere()` (or offer an explicit prompt if unsaved reports exist before wiping), and add a behavioral assertion to `scripts/test-guest-device.mjs`.

#### H10. Quick Climb (`QUICK_MIX`) is deterministic, all-English, and pulls all 5 questions from a single Dec 11 passage (`app/variety.js:46-73`, `app/index.html:2099-2104`)
- **Evidence** (live-verified):
  - `CLIMB_VARIETY.quickIds()` sorts skills by `(mastery, sec, skill)` (`app/variety.js:52-60`). For any new student (all mastery = `0`), alphabetical section sorting puts `"english"` first, so the first 5 skills selected are ALWAYS `claims-rhetoric`, `concision`, `grammar-usage`, `org-cohesion`, `punctuation` — **5/5 English, 0 Math, 0 Reading, 0 Science**.
  - Inside each skill, `order()` applies `-0.08` to any item with `passageId` (`app/variety.js:38`), so for all 5 skills the first item in `bySkill[skill]` with a `passageId` wins — which is always `cact-en-001` (*The Quiet Survey*, from Dec 11), in scrambled order: `cact-en-001-q10`, `q2`, `q4`, `q3`, `q1` (`/opt/cursor/artifacts/bug-quick-climb-all-english-q1.png`).
  - Because `quickIds()` ignores `state.seen` and does not randomize ties, restarting Quick Climb (or missing items so mastery stays `0`) serves the exact same 5 questions in the exact same order, and never touches any v2 passage or non-English section.
- **Suggested fix**:
  1. Round-robin across sections (`english`, `math`, `reading`, `science`) when picking the 5 skills in `quickIds()` (picking each section's lowest-mastery skill first, breaking ties with unseen count or shuffle).
  2. Filter or penalize `state.seen` items and avoid taking >1 standalone question from the same passage in a mixed quick climb (or avoid fragmenting passage-dependent English/Reading items out of passage order).

#### H11. Keyboard accessibility failure: `<a data-act>` links on the auth screen are dead to Enter and Space (`app/index.html:1213-1216,2285,2315,2324,2334,2341`)
- **Evidence** (live-verified):
  - `prepA11y()` (`app/index.html:1214-1216`) adds `tabindex="0"` and `role="button"` to `<a data-act="...">` elements that lack an `href` (such as `"I already have an account"`, `"Save my climb"`, `"← Keep going as a guest"`, `"Sign in"`, `"Create an account"` on `viewAuth()`).
  - However, the `keydown` handler at `app/index.html:2285` immediately returns for ALL anchor tags:
    `if(tag==="BUTTON"||tag==="A"||tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT") return;`
  - Because an `<a>` without `href` does **not** get native browser Enter activation, pressing Enter or Space while focused on `"I already have an account"` or `"Save my climb"` does nothing at all (`/opt/cursor/artifacts/bug-auth-link-keyboard-after-enter.png`, `/opt/cursor/artifacts/bug-auth-link-keyboard-after-space.png`).
  - `scripts/test-a11y.mjs` missed this because it only checks source strings.
- **Suggested fix**: Either change those `<a data-act="...">` controls to `<button type="button" class="link-btn" data-act="...">` (best semantic HTML), or change line 2285 from `tag==="A"` to `(tag==="A" && t.getAttribute("href"))` so it matches `prepA11y()` line 1214.

---

### MEDIUM

#### M1. Focus drops to `<body>` on Full-Length Test option selection (`testPick`), Quiz Lab pills (`genSec`/`genSkill`/`genCount`), and Onboarding (`app/index.html:2181-2189,2346-2363`)
- **Evidence** (live-verified):
  - Clicking or pressing Enter/Space on an option in Full-Length Test (`testPick`, `app/index.html:2189`) or on a Quiz Lab pill (`genSec`, `genSkill`, `genCount`, lines 2181–2183) re-renders the entire DOM via `app.innerHTML = html`.
  - Because `a11yMark` (`app/index.html:2350`) only tracks `screen | session.i | answered | test.phase | test.qi`, `mark === a11yMark` returns early on line 2351 without restoring focus. `document.activeElement` resets to `BODY`, forcing keyboard users to re-Tab from the top of the page (`✕ Exit`) after every single option selection across a 131-question test (`/opt/cursor/artifacts/bug-testpick-focus-lost-to-body.png`, `/opt/cursor/artifacts/bug-quizlab-pill-focus-lost-to-body.png`).
- **Suggested fix**: Before replacing `app.innerHTML` when `mark === a11yMark`, capture the focused element's `[data-act]` + `[data-arg]` selector (or update classes in place without replacing `app.innerHTML`) and restore focus to the matching control after render.

#### M2. Feature flags do not match `docs/content-v2/ROLLBACK.md` (`app/index.html:606,611,1136,1576,1948,2217,2376,2450`, `docs/content-v2/ROLLBACK.md:43,48,55`)
- **Evidence**:
  - `CONTENT_V2: false`: `ROLLBACK.md:43` claims `"December 13 passages, items, and lessons stay out of the bank"`. In reality, `lessonFor()` (`app/index.html:1948`) only checks `FLAGS.LESSONS_V2 !== false`, NOT `FLAGS.CONTENT_V2 !== false`, so setting `CONTENT_V2: false` leaves all 14 December 13 lessons active.
  - `ITEM_REPORT: false`: `ROLLBACK.md:48,55` is **backwards** — it claims `"Reporting still stores notes"` and `"`ITEM_REPORT` false does not remove the button by itself if the button is not wrapped in a flag check."` In fact, `app/index.html` *does* wrap both buttons (`1136`, `1576`) and returns early in `reportItem()` (`2217`) so reporting does NOT store notes, while `viewReports` (`2376`), `exportReports` (`2231`), and `go("reports")` (`2050`) remain unguarded if `state.screen === "reports"` was persisted.
  - `GUEST_DEVICE: false`: `resumeLocalOrAuth()` (`app/index.html:2450`) runs `save()` after `deviceGate()`, persisting `state.screen = "device"` in `localStorage`. Because `guestOpenOnHome()` (`app/index.html:606`) unconditionally includes `device: 1` in `stay`, flipping `GUEST_DEVICE: false` leaves any browser saved on `"device"` stuck on `viewDevice()`. Also `deviceGate()` line 611 silently skips the gate if `sessionStorage` throws.
- **Suggested fix**:
  1. Gate `lessonFor()` on `FLAGS.CONTENT_V2 !== false && FLAGS.LESSONS_V2 !== false`.
  2. Gate `s === "reports"` (`2376`) and `exportReports` (`2231`) on `FLAGS.ITEM_REPORT !== false`.
  3. Only keep `device: 1` in `guestOpenOnHome()` when `FLAGS.GUEST_DEVICE !== false` (and redirect `s === "device"` to `home` when `FLAGS.GUEST_DEVICE === false`).
  4. Rewrite the `ROLLBACK.md` flag table to reflect the exact post-fix behavior.

#### M3. `diverseSubset` always drops 1 of the 4 standard ACT Reading genres (`app/bank.js:326-356`, `content-bank/v2/reading.mjs:163`)
- **Evidence**: `cact-v2-rd-pair-001` (*Harbor Street*) has `genre: "Paired passages"` instead of `genre: "Social science"` (with `format: "paired"`), matching the Dec 11 starter `cact-rd-pair-001`. In `diverseSubset()` (`app/bank.js:326-356`), grouping by `genre` sees **5 genres** for a **4-passage** Reading section (`target = 4`). Running 200 seeds confirmed that **100% of assembled Reading forms drop one of the 4 standard ACT Reading genres** (Social science omitted 31%, Literary narrative 26.5%, Humanities 26.5%, Natural science 16%).
- **Suggested fix**: Give paired passages their real ACT content genre (`"Social science"` for *Harbor Street* and *Parking Minimums*) while keeping `format: "paired"`, and update `diverseSubset` to pick 1 passage from each of the 4 standard ACT genres while preferring at most 1 (ideally exactly 1) `format === "paired"` passage.

#### M4. Item-level wording, logic, prose, and grammar defects across new v2 passages and items
Each item below blind-solved to its stored key only because distractors were clearly wrong, but has an underlying content flaw that should be fixed before shipping:

| Item / Passage ID | File & Line | Defect | Suggested Fix |
| --- | --- | --- | --- |
| `cact-v2-rd-nsc-002` (*Vesper Beach*) | `content-bank/v2/reading.mjs:198` | Prose says `"On the two higher predictions, March 4 and March 5, the line sat closer to the dune than it had on March 3"` — but March 6 (`6.9 ft`) is **also** higher than March 3 (`6.1 ft`) and even higher than March 4 (`6.8 ft`). There are **three** higher predictions than March 3, not two. | Change to `"On the next two days, March 4 and March 5, the higher predictions went with a line closer to the dune than on March 3."` |
| `cact-v2-sci-001` & `cact-v2-sci-001-q6` (*Clearwater Creek*) | `content-bank/v2/extras.mjs:45,88-96` | Prose says `"The noon, 3 p.m., and 6 p.m. rows follow the pattern the class expected."` First, 6 a.m. and 9 a.m. also follow it; second, explicitly declaring that 6 p.m. follows the pattern **spoils `q6`** (`"How does that row relate to the class's pattern?"`). | Delete `"The noon, 3 p.m., and 6 p.m. rows follow the pattern the class expected."` from the passage text so `q6` requires reading the table. |
| `cact-v2-en-002-q2` & `lessons.mjs` `punctuation` | `content-bank/v2/english.mjs:162-164`, `lessons.mjs:71` | Calls `"After the lights dimmed"` an `"introductory phrase"`. Because it has a subject (`lights`) and a finite verb (`dimmed`), it is an **introductory dependent clause**, not a phrase. | Replace `"introductory phrase"` with `"introductory dependent clause"` (or `"introductory clause"`) in the stem, explanation, and lesson. |
| `cact-v2-en-001-q4` | `content-bank/v2/english.mjs:37,118-121` | `"After a late frost, the club's planting had already slowed"` is temporally contradictory: `"After X"` paired with past perfect `"had already slowed"` means the slowing happened *before* the frost, not after. | Change `"After a late frost"` to `"By the time of the late frost"` (to justify past perfect `"had slowed"`), or change the keyed verb to simple past `"slowed"`. |
| `cact-v2-en-002-q1` | `content-bank/v2/english.mjs:55,157-160` | `"The dome made every whisper overwhelming"` is awkward idiom for acoustic amplification; it only wins because choices `A/C/D` are cartoon slang (`ginormous`, `kind of huge`, `super enormous`). | Replace `B` with `"loud"` or `"audible"` (or `"amplified"`), and replace cartoon slang distractors with plausible register mismatches (`"booming"`, `"deafening"`, `"enormous"`). |
| `cact-v2-en-003-q3` | `content-bank/v2/english.mjs:72,221-225` | In `"When Jonah and Maya reached the stage, the director asked [[3|him]] to tune the two instruments they had brought"`, `"him"` is grammatically acceptable on its own (the director could ask Jonah to tune both instruments). Only the giveaway stem (`"agrees with the people who brought the two instruments"`) forces `"them"`. | Revise sentence `[4]` so singular `"him"` is genuinely ungrammatical or illogical without a giveaway stem (e.g., `"When Jonah and Maya reached the stage, the director handed [[3|him]] their music folders and asked them to tune"`), and make the stem neutral (`"Which choice is most grammatically accurate?"`). |
| `cact-v2-en-003-q10` | `content-bank/v2/english.mjs:77,265-268` | `"said the loan was finished without a problem"` is stilted idiom; only wins against cartoon slang (`super chill`, `kind of okay`, `totally fine and cool`). | Replace `B` with `"complete"` or `"closed in good order"`, and use plausible distractors (`"all wrapped up"`, `"good to go"`, `"pretty much done"`). |
| `cact-v2-en-004-q1` & `cact-v2-en-004-q9` | `content-bank/v2/english.mjs:86,277,317-324` | `q9` Choice `B` says `"used the yellow doors to find the office"` and `q1` `exp` says `"the yellow doors"`. In the passage, the *map* marks the main doors in yellow (the doors themselves are not yellow), and `"the office"` is never mentioned anywhere in the passage. | Change `q9` Choice `B` to `"On the first day, a dozen new students followed the yellow marks to the main doors."` and update `q1` `exp` from `"the yellow doors"` to `"the yellow door marks"`. |
| `cact-v2-rd-nsc-001-q8` | `content-bank/v2/reading.mjs:543-551` | Stem asks `"Which sentence best supports the claim that the Atlantic grew from a much smaller body of water?"` Choice `A` is a paraphrase (not a verbatim sentence) of the claim itself rather than independent evidence. | Rewrite stem to ask which detail/evidence supports the claim, or quote an actual sentence from the passage and supply closer geological distractors. |
| `cact-v2-rd-ssc-001-q4`, `cact-v2-rd-hum-001-q3`, `cact-v2-rd-nsc-001-q3` | `content-bank/v2/reading.mjs:330,415,498` | Stems ask for an `"inference"`, while the keyed answer is stated nearly verbatim in the passage (e.g., `rd-ssc-001-q4` repeats the exact `"other things changed in the same fall"` sentence; `rd-hum-001-q3` repeats `"does not mean one is better"`). | Either rewrite the choices to require genuine synthesis/inference, or change the stem from `"infer"` to `"According to the passage"`. |
| `cact-v2-rd-lit-001-q4`, `cact-v2-rd-hum-001-q4`, `cact-v2-rd-hum-001-q10`, `cact-v2-rd-pair-001-q4`, `cact-v2-rd-nsc-002-q4` | `content-bank/v2/reading.mjs:239,424,471,590,670` | Five of six Reading `words-in-context` items test words defined verbatim in an adjacent gloss sentence (`seam`, `state`, `protected`, `wrack`), and `cact-v2-rd-hum-001` tests the exact same word `"state"` **twice** (`q4` and `q10`). | Test secondary/contextual meanings that must be deduced from surrounding prose rather than copied from an inline definition, and replace `cact-v2-rd-hum-001-q10` with a distinct non-`"state"` question. |

#### M5. Widespread weak/parodic distractors and giveaway stems across Reading and English (`content-bank/v2/reading.mjs`, `content-bank/v2/english.mjs`)
- **Evidence**:
  - **Giveaway English stems** explicitly name the exact grammatical rule instead of letting the student diagnose the error — e.g.:
    - `cact-v2-en-001-q3` (`"agrees with the subject 'the number of packets'"`), `q6` (`"fixes the dangling phrase ... so that the club members, not the drawer, are opening it"`), `q7` (`"keeps the list parallel with 'to bring' and 'to write'"`), `q8` (`"without repeating 'same' and 'alike'"`)
    - `cact-v2-en-002-q2` (`"correctly punctuates the introductory phrase..."`), `q4` (`"agrees with the singular subject 'Each'"`), `q9` (`"says once, not three times..."`)
    - `cact-v2-en-003-q1` (`"without repeating the idea of weight"`), `q3` (`"agrees with the people who brought the two instruments"`), `q4` (`"fixes the dangling phrase ... so that Jonah, not the cello, is rushing"`), `q5` (`"keeps Jonah's list parallel with 'to rosin the bow' and 'to check the bridge'"`)
    - `cact-v2-en-004-q4` (`"agrees with the subject 'labels'"`), `q6` (`"instead of repeating 'reason' and 'because'"`), `q8` (`"fixes the dangling phrase ... so the paths, not the students, were painted"`)
  - **Parodic/absurd distractors** make elimination trivial without close reading:
    - Reading: `cact-v2-rd-nsc-001-q10` (`"600 million years deep"`), `cact-v2-rd-nsc-001-q5` (`"prove that factories built the ocean floor"`), `cact-v2-rd-nsc-001-q4` (`"sending a radio message to ships on the Mid-Atlantic Ridge"`), `cact-v2-rd-pair-001-q8` (`"whether the number 12 bus exists"`), `cact-v2-rd-lit-001-q4` (`"a stitched seam in Adele's coat"`), `cact-v2-rd-ssc-001-q5/q7/q9`, `cact-v2-rd-nsc-002-q7`.
    - English: `cact-v2-en-001-q2` (`"The pages of the notebook, which were pages"`), `q6` (`"the drawer taped the sentence"`), `q8` (`"the exact same alike"`), `cact-v2-en-002-q9` (`"plans at the present moment in a current way"`), `cact-v2-en-003-q1` (`"was, in weight, heavier than the weight he had expected it to have"`), `cact-v2-en-004-q1` (`"Stuff got painted."`, `"The cafeteria serves lunch at noon."`).
  - **Length cue**: On `cact-v2-rd-lit-001-q1`, `cact-v2-rd-ssc-001-q4`, `cact-v2-rd-hum-001-q7`, and `cact-v2-rd-pair-001-q6/q9`, the correct answer is conspicuously longer and more nuanced than all three distractors.
- **Suggested fix**: Replace rule-giving English stems with neutral ACT-style stems (`"Which choice is most grammatically accurate?"` / `"Which choice is clearest and most concise?"` / `"Which choice best completes the sentence?"`), tighten distractors so each represents a plausible ACT error or misreading, and equalize option lengths.

#### M6. Variety limits and cross-passage template cloning that evades `scripts/near-duplicates.mjs` (`content-bank/v2/*.mjs`)
- **Evidence**:
  - **Reading passage length & source reuse**: 5 of 6 new Reading passages are 306–529 words (half ACT's 650–750 word norm; the paired passage `cact-v2-rd-pair-001` is only 421 words total, ~200 words each). Only `cact-v2-rd-nsc-001` (675 words) is full length — and it excerpts the **same** 1996 USGS booklet (*This Dynamic Earth*, plate tectonics) as Dec 11's `cact-rd-nsc-001`, while `cact-v2-rd-pair-001` (*Harbor Street*) repeats Dec 11's fictional municipal street/curb-policy debate format (*Parking Minimums*).
  - **Reading 10-item blueprint**: Every passage follows almost the same slot-by-slot template (`q1` central idea, `q2` detail lookup, `q3` inference/relationship, `q4` glossed word-in-context, `q5` `"mainly serves to"`, `q6/q7` structure + function, `q8` claim support, `q9/q10` detail lookup). Cross-passage Jaccard reaches `0.60` on four structure pairs.
  - **English passage register & template cloning**: All 4 passages are short (190–308 words) mild school-club/school-event scenes (`seed library`, `astronomy club`, `school concert cello`, `art club courtyard map`) reusing nearly identical grammar templates:
    - Series commas with identical wrong-comma/semicolon distractors (`en-001-q1`, `en-004-q2`)
    - `"As a result,"` keyed in 3 of 4 passages (`en-001-q9`, `en-003-q8`, `en-004-q7`)
    - Identical slang-tone items (`en-002-q1`, `en-003-q10`, Jaccard `0.64`)
    - Identical irrelevant-fact-to-evidence swap (`en-002-q7`, `en-004-q9`)
    - Identical dangling-participle items in 3 passages (`en-001-q6`, `en-003-q4`, `en-004-q8`) and past-perfect verb items in 3 passages (`en-001-q4`, `en-003-q6`, `en-004-q5`).
    - Stuffing passage nouns (`seed-library`, `courtyard`, `planetarium`) into stems keeps Jaccard below `0.80` in `scripts/near-duplicates.mjs` while the underlying templates remain near-duplicates.
  - **Math (`cact-v2-ma-001`..`006`)**: 5 of 6 items (`remainder`, `2-item linear system`, `slope from two points`, `9-12-15 Pythagorean triangle`, `single percent discount`) repeat computational families that the Dec 10 audit already flagged as heavily saturated (51–139 items each). Only `cact-v2-ma-005` (median) varies slightly; none add graph reading, quadratics, functions, probability, or trigonometry.
- **Suggested fix**: In this PR or as an explicit follow-up before claiming ACT-grade variety: diversify at least 2 English passages out of school-club settings (e.g., biography, science history, workplace/civic essay), vary the Reading slot patterns, stop repeating *This Dynamic Earth* across two passages, and expand the next Math batch into underrepresented domains (functions, graphs, trig, geometry beyond right triangles).

#### M7. `mathfmt()` corrupts inline TeX expressions starting with a digit (`app/index.html:712-719`)
- **Evidence**: Commit `420cbd8` added `t.replace(/\$(\d)/g, ...)` before TeX `$...$` stripping so currency like `$56.00` keeps its dollar sign. While 0 active bank items currently break, any standard inline TeX beginning with a digit is corrupted:
  - `mathfmt("If $2x + 3 = 11$, find $x$.")` renders `"If $2x + 3 = 11, find x."` (leaking `$` before `2x`).
  - `mathfmt("$3^2 + 4^2 = 5^2$")` renders `"$3<sup>2</sup> + 4<sup>2</sup> = 5<sup>2</sup>"`.
- **Suggested fix**: Narrow the currency guard so it matches dollar amounts followed by non-math boundaries (e.g., `/\$(?=\d[\d,]*(?:\.\d{2})?(?!\s*[a-zA-Z\\^_=+\-*\/])(?:\s|[.,;:!?)\]}]|$))/g`), and add regression cases for both `$56.00` and `$2x + 3 = 11$` to `scripts/test-mathfmt.mjs`.

#### M8. `reportItem()` loses skill and question content when reporting a generated Quiz Lab item (`app/index.html:2216-2228`)
- **Evidence**: `reportItem(id)` looks up the question with `findQ(id)` (`app/index.html:2218`), which only searches the static bank `Q`. For a Quiz Lab generated item (`gen_0_...`), `findQ(id)` returns `null`, so the saved/exported report records `skill: null` and omits the generated stem/choices — making generator bug reports unactionable for maintainers.
- **Suggested fix**: Resolve via `var q = findQ(id) || (curQ() && curQ().id === id ? curQ() : null);` and include `snap: q && q.gen ? snapQ(q) : null` in the report record.

#### M9. Documentation inaccuracies in `ROLLBACK.md`, `PROVENANCE.md`, and `CHANGELOG.md`
- **Evidence**:
  - `docs/content-v2/ROLLBACK.md:17`: `git revert -m 1 <merge-sha>` works **only** for a merge commit; it fails if PR #2 is squash-merged (where `git revert <sha>` is needed) or rebase-merged.
  - `docs/content-v2/ROLLBACK.md:28-32`: Tag rollback `git read-tree -u --reset pre-content-v2-2026-12-13` works cleanly, **provided** the tag has been fetched locally. It is missing `git fetch --tags origin` (indeed, this branch checkout did not have the tag locally until fetched).
  - `docs/content-v2/ROLLBACK.md:43,48,55`: Flag descriptions for `CONTENT_V2` and `ITEM_REPORT` contradict the actual code (see M2).
  - `docs/content-v2/PROVENANCE.md:3`: Claims every new item in `app/content-v2.js` carries `source_url` and `retrieved` when the passage is not original — false for `cact-v2-rd-nsc-001-q1`..`q10` (see H5).
  - `docs/CHANGELOG.md:12-17`: Describes guest display name saving (`755769a`), keyboard activation (`7918d99`), quick-climb variety (`9f67c9a`), and unfamiliar checks (`ff7215f`) without reflecting the defects in H7–H11.
- **Suggested fix**: Update `ROLLBACK.md` (add `git fetch --tags origin`, note `git revert <sha>` for squash merges, align flag table with fixed code), fix USGS provenance (H5) so `PROVENANCE.md` becomes true, and refresh `CHANGELOG.md` after applying the code fixes.

---

### LOW

#### L1. `app/credits.html` omits the 6 new Math items and omits edits/retrieval details on the Dec 13 USGS entry (`app/credits.html:53-78`)
- **Evidence**: The December 13 block lists the 6 Reading passages, 4 English passages, and 1 Science set, but omits `cact-v2-ma-001`..`006` (6 original Math items). Also, the Dec 13 USGS entry (`Understanding Plate Motions`) omits the `"Changes"` / `[. . .]` omission note and retrieval date that the Dec 11 USGS entry directly above it includes.
- **Suggested fix**: Add the 6 original Math items to the December 13 list and add the retrieval date (`2026-12-13`) and omission note (`figure captions and non-kept sections omitted, marked [. . .]`) to the Dec 13 USGS entry.

#### L2. `app/whats-new.html` horizontal overflow on mobile (390px) and missing `<link rel="icon">` (`app/whats-new.html`, `app/credits.html`)
- **Evidence** (live-verified): At 390px viewport width, the 5-column counts table in `app/whats-new.html` overflows the viewport (`scrollWidth` 423px vs 390px, `/opt/cursor/artifacts/flow7-whats-new-mobile.png`). Both `whats-new.html` and `credits.html` also omit `<link rel="icon">`, causing a console `404 /favicon.ico`.
- **Suggested fix**: Wrap the counts `<table>` in a horizontal-scroll container (`overflow-x: auto`) or tighten mobile cell padding, and add the same `<link rel="icon">` used by `app/index.html`.

#### L3. Shallow static string tests in `scripts/test-*.mjs` (`scripts/test-a11y.mjs`, `test-guest-device.mjs`, `test-guest-profile.mjs`, `test-reports.mjs`)
- **Evidence**: All four new UI tests only run `html.includes(...)` checks on `app/index.html` source text, which is why CI passed with 0 failures despite H7, H8, H9, H11, and M1.
- **Suggested fix**: Add behavioral tests (using a minimal DOM harness or Playwright smoke script) covering guest display name rendering, shared-device report clearing, held-out miss -> Review, auth `<a data-act>` keyboard activation, and `testPick` focus preservation.

#### L4. Minor polish on reports UI (`app/index.html:1154-1166,2231-2240`)
- **Evidence**: `exportReports()` creates a Blob URL with `URL.createObjectURL` without ever calling `URL.revokeObjectURL`, and `viewReports()` has no `"Clear reports"` button for a single student who wants to prune exported notes.
- **Suggested fix**: Revoke the object URL after click (`setTimeout(() => URL.revokeObjectURL(url), 1000)`) and consider adding a `"Clear reports"` action on `viewReports()`.

---

## Verification Notes (What Passed Cleanly)

- **Blind-solve**: All 112 new `cact-v2-*` items (60 Reading, 40 English, 6 Science, 6 Math) were blind-solved before looking at keys; **112/112 matched the stored key** (0 miskeyed answers).
- **CI scripts & validators**: All 19 scripts from `.github/workflows/check-bank.yml` ran and exited `0` (`validate-bank.mjs`, `near-duplicates.mjs`, `check-content-version.mjs`, and all `test-*.mjs`).
- **Counts**: `docs/content-v2/COUNTS.md` and `app/whats-new.html` match live `loadBank` counts 100% (`2037 -> 2143` enabled, `105` quarantined, `513` review-only, `0 -> 6` held-out, `2655 -> 2767` total; complete units `1->5` English, `4->10` Reading, `0->1` Science).
- **Quarantine, scoring, flags & SW**: `QUARANTINE: true`, `SCALED_SCORE: false`, `FRIENDS: false`; `scaledScoreNote` accurately recomputes from `correct` and `presented`/`total` and hides empty sections; full-test assembly preserves whole passage groups in order and honestly refuses Science; `CONTENT_VERSION` bumped to `2026.12.13.1` with `content-v2.js`, `variety.js`, and `whats-new.html` added to `ASSETS` and `isFresh` in `app/sw.js`.
- **Pipe tables**: `renderPipeTable` renders all 320 distinct pipe tables (including *Vesper Beach* and *Clearwater Creek*) cleanly as semantic `<table class="data">` with `<thead>` and `.sr-only` caption; zero raw pipe lines left.
- **Sourcing exclusions & must-not-change**: Zero official ACT content, zero Khan Academy copying, zero CC BY-SA/NC-SA text, zero `Project Gutenberg` / `gutenberg.org` mentions in `app/`, every `cact-v2-*` item marked `review_status: "draft-needs-human-blind-solve"`, `app/pledge.html` and `app/config.js` untouched, no new `Householder` or `Dallas` copy, and `climb-act-reports.json` export contains no email address.

### Bug Screenshots Saved (`/opt/cursor/artifacts/`)
- `/opt/cursor/artifacts/bug-guest-name-hidden-dashboard-after-save.png` (H7)
- `/opt/cursor/artifacts/bug-guest-name-hidden-home-hi-act-climber.png` (H7)
- `/opt/cursor/artifacts/bug-heldout-review-broken.png` (H8)
- `/opt/cursor/artifacts/flow4-summary-after-heldout.png` (H8)
- `/opt/cursor/artifacts/bug-shared-device-reports-leak.png` (H9)
- `/opt/cursor/artifacts/bug-quick-climb-all-english-q1.png` (H10)
- `/opt/cursor/artifacts/bug-auth-link-keyboard-after-enter.png` (H11)
- `/opt/cursor/artifacts/bug-auth-link-keyboard-after-space.png` (H11)
- `/opt/cursor/artifacts/bug-english-anchor-spacing-cact-v2-en-002-q2.png` (H4)
- `/opt/cursor/artifacts/bug-english-anchor-spacing-cact-v2-en-002-q3.png` (H4)
- `/opt/cursor/artifacts/bug-english-anchor-spacing-cact-v2-en-003-q7.png` (H4)
- `/opt/cursor/artifacts/bug-testpick-focus-lost-to-body.png` (M1)
- `/opt/cursor/artifacts/bug-quizlab-pill-focus-lost-to-body.png` (M1)
- `/opt/cursor/artifacts/flow7-whats-new-mobile.png` (L2)

---

## Numbered Fix List (In Priority Order)

1. **[Blocker — B1]** Rebalance answer keys across `A/B/C/D` in `content-bank/v2/english.mjs` (`cact-v2-en-001`..`004`, making `A) NO CHANGE` correct on ~20–25% of underline items) and `content-bank/v2/reading.mjs` (`cact-v2-rd-lit-001`), rebuild `app/content-v2.js`, and add a per-passage key-balance guard to `scripts/validate-bank.mjs`.
2. **[High — H5]** Fix item-level provenance on all 10 USGS Reading items (`cact-v2-rd-nsc-001-q1`..`q10`) in `content-bank/v2/reading.mjs` so they inherit USGS public-domain excerpt provenance (with `item_license: "CC BY 4.0"` and `question_author`), rebuild `app/content-v2.js`, and enforce passage/item provenance consistency in `scripts/validate-bank.mjs`.
3. **[High — H1]** Fix sentence numbering in `cact-v2-en-002` (`[8]`) and `cact-v2-en-004` (`[4]`), change `cact-v2-en-002-q10`'s placement target so it comes *after* the parking-lot evidence sentence instead of splitting claim and evidence, and add `[Q10]` and sentence numbers to the stems of `cact-v2-en-002-q10` and `cact-v2-en-004-q10`.
4. **[High — H2]** Fix contradictory explanations in `cact-v2-ma-002` (`content-bank/v2/extras.mjs:106`, acknowledging Choice `B` is `$3`) and `cact-v2-en-003-q9` (`content-bank/v2/english.mjs:263`, changing `sentence 13` to `sentence 12`).
5. **[High — H3]** Resolve the time-of-day contradiction, point/old-channel conflation, and title disconnect in `cact-v2-rd-lit-001` (*Salt on the Window*) and its items `q1` and `q3`.
6. **[High — H4]** Fix the three English underline anchor boundaries (`cact-v2-en-002` anchors `2` and `3`; `cact-v2-en-003` anchor `7`) so spaces precede `[[n|` and every choice substitutes cleanly, and add a spacing assertion to `scripts/test-english-passage.mjs`.
7. **[High — H6]** Replace all worked examples in `content-bank/v2/lessons.mjs` that verbatim-quote active v2 items (all 8 English lessons + Reading `arguments`) with fresh parallel examples.
8. **[High — H7]** Remove `isGuest()||` from the greeting display checks in `viewHome()` (`app/index.html:1018`) and `viewProfile()` (`app/index.html:1545`) so a saved guest display name actually renders.
9. **[High — H8]** Fix held-out `"Unfamiliar check"` handling (`app/index.html:1178-1183,1232-1250,1356`) so missing a held-out item never produces a broken `"removed from practice"` Review entry and does not misreport 10/10 mastery or mutate regular scores.
10. **[High — H9]** Clear `localStorage["climb_act_reports"]` in `newStudent()` and `newStudentHere()` (`app/index.html:2051-2076`) so Student A's reports never leak to Student B on a shared device.
11. **[High — H10]** Fix `CLIMB_VARIETY.quickIds()` (`app/variety.js:46-73`) to round-robin across sections (`english`, `math`, `reading`, `science`), avoid repeating `state.seen` items or pulling all 5 questions from a single passage, and break ties so new guests get a genuine mixed-skill Quick Climb.
12. **[High — H11]** Convert `<a data-act>` controls on `viewAuth()` (`app/index.html:2315-2341`) to `<button type="button">` (or update line `2285` to `tag==="A" && t.getAttribute("href")`) so Enter and Space activate them.
13. **[Medium — M1]** Preserve keyboard focus across same-screen re-renders (`testPick`, `genSec`, `genSkill`, `genCount`, onboarding controls) in `app/index.html:2346-2363`.
14. **[Medium — M2 & M9]** Gate `lessonFor()` on `FLAGS.CONTENT_V2`, gate `viewReports`/`exportReports` on `FLAGS.ITEM_REPORT`, gate `device` screen persistence on `FLAGS.GUEST_DEVICE`, and update `docs/content-v2/ROLLBACK.md` (including `git fetch --tags origin` and squash-merge revert syntax), `docs/content-v2/PROVENANCE.md`, and `docs/CHANGELOG.md`.
15. **[Medium — M3]** Assign `cact-v2-rd-pair-001` (and `cact-rd-pair-001`) `genre: "Social science"` while keeping `format: "paired"`, and update `diverseSubset()` (`app/bank.js:326-356`) so every 4-passage Reading form covers all 4 standard ACT genres.
16. **[Medium — M4 & M5]** Fix the prose/logic/wording flaws in `cact-v2-rd-nsc-002` (*Vesper Beach* "two higher predictions"), `cact-v2-sci-001` (*Clearwater Creek* `q6` spoiler), `cact-v2-en-002-q2` ("introductory phrase"), `cact-v2-en-001-q4` (`After` + past perfect), `cact-v2-en-002-q1` / `cact-v2-en-003-q10` (register/distractors), `cact-v2-en-003-q3` (`him`), `cact-v2-en-004-q1/q9` ("yellow doors" / "office"), `cact-v2-rd-nsc-001-q8`, `cact-v2-rd-hum-001-q10` (duplicate `"state"`), and tighten giveaway English stems and parodic distractors.
17. **[Medium — M7 & M8]** Narrow `mathfmt()`'s currency regex (`app/index.html:717`) so inline TeX like `$2x + 3 = 11$` does not leak a `$`, and update `reportItem()` (`app/index.html:2218`) to fall back to `curQ()` and snapshot generated Quiz Lab questions.
18. **[Low — L1–L4]** Update `app/credits.html` with the 6 Math items and Dec 13 USGS retrieval/omission details; fix mobile horizontal overflow and missing `<link rel="icon">` on `app/whats-new.html` and `app/credits.html`; revoke Blob URLs in `exportReports()`; upgrade static string-grep `scripts/test-*.mjs` checks into behavioral tests; and address the cross-passage variety/length gaps in M6.
