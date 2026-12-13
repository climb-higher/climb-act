# Second Independent Review of PR #2 (`content-v2`) — `neon-review-2`

*(Saved locally, uncommitted, at `docs/content-v2/reviews/neon-review-2.md`.)*

- **PR**: [climb-higher/climb-act#2](https://github.com/climb-higher/climb-act/pull/2)
- **Branch**: `cursor/content-v2-2026-12-13-7ffb` (HEAD `2cf5a98`, `CONTENT_VERSION` `2026.12.13.2`)
- **Base**: `main` at `d1c71e967dfc32a1f6aec52eb4cd3c85b07535ec` (rollback tag `pre-content-v2-2026-12-13`)
- **Scope**: Re-verified all findings from `neon-review-1.md` (`B1`, `H1`–`H11`, `M1`–`M9`, `L1`–`L4`), independently blind-solved all 97 changed items prior to viewing keys or explanations, audited all 40 English underline substitutions in sentence context, ran all 20 CI scripts (`scripts/validate-bank.mjs`, `scripts/near-duplicates.mjs`, `scripts/check-content-version.mjs`, and all `scripts/test-*.mjs`), and re-ran live browser verification across all 7 user flows in headless Chromium against `http://127.0.0.1:8765/`.

## Summary

Almost every defect from `neon-review-1.md` is genuinely fixed — not just claimed. All **97/97 changed items** blind-solved to their stored keys, every 10-question passage now has balanced keys (`2–3` per letter; full 50-question English timing test is `11 A, 13 B, 14 C, 12 D` with `10/43` `NO CHANGE`), all 10 USGS items carry proper public-domain passage provenance, all 14 lessons use non-spoiling examples, all 20 CI scripts pass (including the new behavioral DOM suite `scripts/test-behavior.mjs`), `app/pledge.html`, `app/config.js`, and sign-in behavior remain untouched, no new `Householder` or `Dallas` copy was added, and live browser testing confirmed fixes for guest display names, unfamiliar checks, shared-device report clearing, mixed Quick Climb, auth-link keyboard activation, focus retention on `testPick`/Quiz Lab pills, `en-002`/`en-003` underline spacing, and mobile `whats-new.html`/favicons.

However, the content rewrite commit `275d92e` introduced **2 High regressions** in `cact-v2-en-004` (*A Map of the Park*) — an exact duplicate choice (`A` = `B`) on `q8` and a double-comma/explanation mismatch on `q2` (both confirmed live on Q42 and Q48 of the English timing test) — plus **1 Medium finding** for two stale explanations in `reading.mjs` that still refute deleted distractors. Fixing those four items (plus a small `mathfmt` regex gap and two English validator guards) will make PR #2 ready to merge.

---

## Findings by Severity

### Blocker

None. `B1` (lopsided key distribution and 0% `NO CHANGE`) is resolved across every v2 passage and enforced by `scripts/validate-bank.mjs`.

### High

#### H1. `cact-v2-en-004-q8`: Choice `B` is an exact duplicate of Choice `A` (`NO CHANGE`), and sentence `[11]` breaks paragraph coherence (`content-bank/v2/english.mjs:89,308-315`)
- **Evidence**:
  - Passage sentence `[11]` reads: `[11] [[8|The shed was locked the brushes stayed dry.]]`
  - Choices:
    - `A) NO CHANGE` (renders `"The shed was locked the brushes stayed dry."`)
    - `B) The shed was locked the brushes stayed dry.` (**word-for-word identical to Choice `A`**)
    - `C) The shed was locked; and the brushes stayed dry.`
    - `D) The shed was locked, so the brushes stayed dry.`
  - `exp` (`english.mjs:315`) says `"The original, and the version with no punctuation, fuse the clauses."` — treating `A` and `B` as distinct when the original *is* the version with no punctuation.
  - Confirmed live on Q48 of the English Full-Length Test (`/opt/cursor/artifacts/v2check-bug-en-004-q8-dup-choice.png`).
  - Secondary coherence issue: sentence `[11]` (`The shed was locked, so the brushes stayed dry.`) was appended to paragraph 2 (`[6]`–`[10]`, about visitors following the yellow map marks), jumping abruptly to a shed and brushes that are not introduced until paragraph 3 (`[13]`).
- **Fix**: Change Choice `B` to a distinct error (for example, a comma splice: `"The shed was locked, the brushes stayed dry."`) and update `exp` to refute the comma splice. Optionally move sentence `[11]` into paragraph 3 (after `[13]`) or replace its topic with a park-map sentence that fits paragraph 2. Add a check to `scripts/test-english-passage.mjs` or `scripts/validate-bank.mjs` that expands `NO CHANGE` to the underlined span and fails if any two options produce identical text.

#### H2. `cact-v2-en-004-q2`: Opening comma sits outside the underline, producing a double comma (`, ,`) in Choice `D` and contradicting `exp` (`content-bank/v2/english.mjs:87,278-281`)
- **Evidence**:
  - Passage sentence `[2]` reads: `[2] The map, [[2|finished on Friday,]] showed the main gate in yellow...` — the opening comma is **outside** the underline before `[[2|`.
  - Substituting each choice into the sentence produces:
    - `A) NO CHANGE` -> `"The map, finished on Friday, showed..."`
    - `B) finished on Friday` -> `"The map, finished on Friday showed..."` (keeps the opening comma; drops only the closing comma)
    - `C) finished on Friday;` -> `"The map, finished on Friday; showed..."`
    - `D) , finished on Friday` -> `"The map, , finished on Friday showed..."` (**double comma typo**)
  - `exp` (`english.mjs:281`) says `"Dropping the commas, or replacing one with a semicolon, attaches the phrase incorrectly. A comma only at the start leaves the phrase unclosed."` — contradicting both Choice `B` (which leaves a comma at the start) and Choice `D` (which inserts a second comma after the existing comma).
  - Confirmed live on Q42 of the English Full-Length Test (`/opt/cursor/artifacts/v2check-bug-en-004-q2-double-comma.png`).
- **Fix**: Include the noun and both commas inside the underline (`[2] The [[2|map, finished on Friday,]] showed`) and update the choices to `["NO CHANGE", "map finished on Friday", "map, finished on Friday;", "map, finished on Friday"]`. Add a substitution check to `scripts/test-english-passage.mjs` rejecting doubled/colliding punctuation (such as `, ,`, `; ,`, `, ;`) after inserting each choice into its sentence.

### Medium

#### M1. Stale explanations referencing deleted distractors in `cact-v2-rd-ssc-001-q5` and `cact-v2-rd-nsc-002-q7` (`content-bank/v2/reading.mjs:369,736`)
- **Evidence**:
  - `cact-v2-rd-ssc-001-q5` (`reading.mjs:362-369`): Choice `A` was updated from `"shy and unwilling to be published"` to `"smaller than the staff had hoped to publish."`, but `exp` (line 369) still reads `"The word is about size, not about shyness, a four-school average, or a result too big to believe."` No choice mentions shyness.
  - `cact-v2-rd-nsc-002-q7` (`reading.mjs:729-736`): Choice `C` was updated from `"prove that noon light changes the height of a tide"` to `"show that the dune toe itself moved between the four noons."`, but `exp` (line 736) still reads `"Light is the reason they chose noon, not a result in the rows."` No choice mentions light, and `exp` never addresses the dune-toe distractor.
- **Fix**: Update `cact-v2-rd-ssc-001-q5` `exp` to address `"smaller than the staff had hoped to publish"` instead of `"shyness"`, and update `cact-v2-rd-nsc-002-q7` `exp` to address `"the dune toe moving"` instead of `"Light"`.

### Low

#### L1. `mathfmt()` still leaks a `$` on spaced inline TeX equations starting with a digit (`app/index.html:722`)
- **Evidence**: Line 722 uses `/\$(?=\d[\d,]*(?:\.\d{2})?(?![A-Za-z\\^_=+\-*\/]))/g`. Because the negative lookahead does not skip whitespace (`\s*`), `$2x + 3 = 11$` and `$3^2 + 4^2 = 5^2$` work, but standard spaced TeX equations starting with a digit break:
  - `mathfmt("Compute $3 + 4 = 7$.")` -> `"Compute $3 + 4 = 7."`
  - `mathfmt("Evaluate $12 - 5 = 7$.")` -> `"Evaluate $12 - 5 = 7."`
  - Verified that 0 items in the current bank hit this pattern today, so it has no live user impact yet, but it leaves a latent bug for future/generated math items.
- **Fix**: Add `\s*` before the operator/letter class in the negative lookahead (`(?![\s]*[A-Za-z\\^_=+\-*\/])`) and add `"Compute $3 + 4 = 7$."` to `scripts/test-mathfmt.mjs`.

#### L2. `CLIMB_VARIETY.quickIds()` loop exit and weak-tier indexing edge cases (`app/variety.js:89-103`)
- **Evidence**:
  - Line 99 (`if (!q) break;`): if one section ever yields `null` (for example, under a future filter or empty pool), `quickIds()` returns fewer than `size` items instead of skipping to the next section in `rotated`.
  - Line 94 (`bag[(seed + chosen.length) % bag.length]`): `bag` is sorted by `(weak, skill, id)`, so once `state.quickN` grows past the number of items in the weakest skill(s), `(seed + chosen.length)` indexes into higher-mastery skills instead of rotating within the weakest tier.
- **Fix**: Advance through `rotated[guard % rotated.length]` when a section returns `null` (breaking only after a full pass finds nothing), and rotate within the lowest-mastery tier (`x.weak === bag[0].weak`) when selecting from `bag`.

#### L3. Minor nits
- `cact-v2-en-004-q9` (`content-bank/v2/english.mjs:318-320`): Stem asks about `"the first weekend"` while keyed Choice `B` says `"On the first day"`; align wording to `"On the first weekend"`.
- `app/index.html:2428` (`viewAuth()`): Pressing Enter or Space on `"I already have an account"` / `"Create an account"` opens the form as expected, but leaves `document.activeElement` on `BODY` because `render()` returns early when `!SESSION.uid`; focusing `#au_id` / `#au_user` (or `h1`) after switching `authMode` would complete keyboard flow.
- Note on `diverseSubset` (`app/bank.js:324-354`): Because both paired passages (`cact-v2-rd-pair-001` and `cact-rd-pair-001`) have `genre: "Social science"` and `diverseSubset` always prefers `4 genres + 1 paired` (`200/200` seeds), `cact-v2-rd-ssc-001` (*The Later Bell*) appears in `0/200` mixed full Reading forms (it stays reachable in skill drills). Not a regression — an expected consequence of the 4-genre + 1-paired constraint until another genre has a paired passage.
- Note on deferred `M6` items (`docs/content-v2/reviews/fix-log-1.md:33-40`): The three deferred items (shorter length of 5 Reading passages, second *This Dynamic Earth* excerpt, and new Math topic batch) are accurately disclosed without introducing regressions, and `review_status` remains `draft-needs-human-blind-solve` on all 112 v2 items.

---

## Verification Ledger (`neon-review-1` Findings + Must-Not-Change)

| Check / Finding | Verified Status | Evidence |
| --- | --- | --- |
| **B1** Key balance & `NO CHANGE` | **Verified fixed** | Every 10-item v2 passage has 2–3 per letter (`en-001`..`004` each `2/9` `NO CHANGE`); full 50-item English form is `11 A, 13 B, 14 C, 12 D` (`10/43` `NO CHANGE`); enforced in `scripts/validate-bank.mjs`. |
| **H1** `en-002-q10` placement & sentence numbering | **Verified fixed** | `[1]`–`[15]` single-sentence numbering in `en-002` and `en-004`; `en-002-q10` places sentence 15 `After sentence 11`; both placement stems cite sentence number and `[Q10]`. |
| **H2** `ma-002` & `en-003-q9` explanations | **Verified fixed** | `ma-002` names `choice B`; `en-003-q9` cites `sentence 12`. |
| **H3** `rd-lit-001` dusk/location/title | **Verified fixed** | Consistent dusk timeline, `beside the point`, road salt on window, and clean `q1`/`q3`/`q4`. |
| **H4** English underline spacing | **Fixed on `en-002`/`en-003`; regressed on `en-004-q2`** | `en-002` q2/q3 and `en-003` q7 verified clean in live browser; new comma-boundary bug on `en-004-q2` (see **H2** above). |
| **H5** USGS item provenance | **Verified fixed** | All 10 `cact-v2-rd-nsc-001-q*` items carry `us-government-work`, `verbatim-excerpt`, USGS URL, `retrieved: "2026-12-13"`, `item_license: "CC BY 4.0"`, and `draft-needs-human-blind-solve`. |
| **H6** Lesson spoilers | **Verified fixed** | All 14 lessons in `content-bank/v2/lessons.mjs` use original non-spoiling examples; enforced by 8-word check in `scripts/validate-bank.mjs`. |
| **H7** Guest display name | **Verified fixed (live)** | Saving `"Maya"` displays `"Hi, Maya"` on Dashboard and `"Hi, Maya 👋"` on Home. |
| **H8** Unfamiliar check isolation | **Verified fixed (live)** | Missing held-out `cact-v2-rd-nsc-001-q10` shows dedicated `"Unfamiliar check"` summary, `missed: []`, `totalQ: 0`, `xp: 0`. |
| **H9** Shared-device report wipe | **Verified fixed (live)** | `"I am a new student"`, `"New student on this device"`, and `"Reset all progress"` delete `climb_act_reports`. |
| **H10** Quick Climb mix & rotation | **Verified fixed (live)** | Covers all 4 sections without repeating a passage and rotates starting section and items on run 2 (minor edge cases in **L2**). |
| **H11** Auth links keyboard activation | **Verified fixed (live)** | Enter opens sign-in (`"Welcome back."`) and Space opens sign-up (`"Create an account on this copy."`). |
| **M1** In-place focus retention | **Verified fixed (live)** | Focus stays on `genSec:reading` in Quiz Lab and `testPick:B`/`C` in English timing test. |
| **M2** Flag gating vs `ROLLBACK.md` | **Verified fixed** | `CONTENT_V2` gates v2 lessons; `ITEM_REPORT` gates page/export/clear; `GUEST_DEVICE` gates saved `device` screen and does not skip on `sessionStorage` throw. |
| **M3** Reading 4-genre + paired assembly | **Verified fixed** | 200/200 seeds cover all 4 standard ACT genres and include exactly 1 paired passage (`cact-v2-rd-pair-001`). |
| **M4 & M5** Wording, stems & distractors | **Mostly fixed; 4 regressions** | Prior flaws resolved, except new bugs in `en-004-q8` (**H1**), `en-004-q2` (**H2**), and stale explanations in `rd-ssc-001-q5` / `rd-nsc-002-q7` (**M1**). |
| **M6** Variety & near-duplicate guard | **Partially fixed; remainder deferred** | School-club English settings diversified, Reading opening skills varied, skeleton-clone & 3-passage key checks added; 3 larger content items transparently deferred in `fix-log-1.md`. |
| **M7** `mathfmt` currency vs TeX | **Mostly fixed; spaced-equation edge case** | `$56.00`, `$2x + 3 = 11$`, `$3^2 + 4^2 = 5^2$` pass; `$3 + 4 = 7$` still leaks `$` (see **L1**). |
| **M8** Generated-question reports | **Verified fixed (live)** | Report card shows skill name and stem snippet; full `snap` saved for export. |
| **M9** Docs & rollback commands | **Verified fixed** | `ROLLBACK.md`, `PROVENANCE.md`, `COUNTS.md`, `CHANGELOG.md`, `blind-solve.md`, `near-duplicates.md`, `whats-new.html` match code and live counts (`2143` enabled, `6` held-out). |
| **L1–L4** Credits, mobile, behavior tests, polish | **Verified fixed (live)** | `credits.html` complete; `whats-new.html` `scrollWidth` 390 on 390px viewport; zero 404s; `scripts/test-behavior.mjs` in CI; Blob URL revoked and Clear reports works. |
| **Must not change** | **Verified untouched** | `git diff d1c71e96..HEAD -- app/pledge.html app/config.js` is empty; sign-in functions unchanged; zero new `Householder`, `Dallas`, or `gutenberg` references in `app/`. |

### Screenshots Captured (`/opt/cursor/artifacts/`)
- `/opt/cursor/artifacts/v2check-bug-en-004-q8-dup-choice.png` (**H1** — duplicate choices A and B on Q48)
- `/opt/cursor/artifacts/v2check-bug-en-004-q2-double-comma.png` (**H2** — comma outside underline + Choice D `, finished on Friday` on Q42)

---

## Numbered Fix List

1. **[High — H1]** Fix `cact-v2-en-004-q8` (`content-bank/v2/english.mjs:308-315`) so Choice `B` is a distinct distractor (e.g., comma splice `"The shed was locked, the brushes stayed dry."`) rather than an exact duplicate of `A) NO CHANGE`, update `exp` to match, optionally align sentence `[11]` with its paragraph, and add an automated check in `scripts/test-english-passage.mjs` (or `scripts/validate-bank.mjs`) failing if any option duplicates the expanded `NO CHANGE` span.
2. **[High — H2]** Fix `cact-v2-en-004-q2` (`content-bank/v2/english.mjs:87,278-281`) by wrapping the noun and both commas in the underline (`The [[2|map, finished on Friday,]] showed`) with choices `["NO CHANGE", "map finished on Friday", "map, finished on Friday;", "map, finished on Friday"]` so Choice `D` no longer produces a double comma and `exp` matches all choices, and add a doubled-punctuation substitution check to `scripts/test-english-passage.mjs`.
3. **[Medium — M1]** Update the stale explanations in `content-bank/v2/reading.mjs` for `cact-v2-rd-ssc-001-q5` (line 369: replace `"shyness"` with the actual Choice `A` distractor) and `cact-v2-rd-nsc-002-q7` (line 736: replace `"Light is the reason they chose noon"` with a refutation of the actual Choice `C` dune-toe distractor).
4. **[Low — L1]** Add `\s*` inside the negative lookahead in `mathfmt()` (`app/index.html:722`) so spaced TeX equations like `$3 + 4 = 7$` do not keep a dollar sign, and add a regression case to `scripts/test-mathfmt.mjs`.
5. **[Low — L2 & L3]** Make `CLIMB_VARIETY.quickIds()` (`app/variety.js:89-103`) skip an empty section instead of breaking early and rotate within the weakest-mastery tier; align `"first weekend"` / `"first day"` in `cact-v2-en-004-q9`; optionally move focus to the form input/heading on `viewAuth()` mode switches.
6. **[Release hygiene]** Rebuild `app/content-v2.js`, bump `CONTENT_VERSION` in `app/version.js` to `2026.12.13.3`, update `docs/CHANGELOG.md`, and re-run all scripts in `.github/workflows/check-bank.yml`.
