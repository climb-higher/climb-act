Verdict: MERGE-READY

# Third Independent Review of [PR #2](https://github.com/climb-higher/climb-act/pull/2) (`content-v2`) — `neon-review-3`

- **PR**: [PR #2](https://github.com/climb-higher/climb-act/pull/2)
- **Branch**: `cursor/content-v2-2026-12-13-7ffb` (HEAD `c957523a010c4b99b65a2f009a556d974b198e19`, `CONTENT_VERSION` `2026.12.13.3`)
- **Base**: `main` at `d1c71e967dfc32a1f6aec52eb4cd3c85b07535ec` (rollback tag `pre-content-v2-2026-12-13`)
- **Scope**: Verified every finding from `neon-review-2.md` (`H1`, `H2`, `M1`, `L1`–`L3`), blind-solved all 12 changed/affected items prior to inspecting keys or explanations, empirically tested the new English validator guards against both `2cf5a98` (negative test) and all 810 current English items (false-positive test), ran all 20 CI scripts, and ran a live headless Chromium browser check of the English 50-question timing test, two consecutive Quick Climb runs, and auth-screen keyboard focus against `http://127.0.0.1:8765/`.

## Summary

Every defect identified in `neon-review-2.md` — and every blocking/high/medium defect from `neon-review-1.md` — is genuinely fixed with zero regressions introduced.

- **Blind-solve**: All 12 items changed or inside the modified passage (`cact-v2-en-004-q1`..`q10`, `cact-v2-rd-ssc-001-q5`, `cact-v2-rd-nsc-002-q7`) blind-solved cleanly to their stored keys (**12/12**, bringing cumulative verification across all 112 new `cact-v2-*` items to **112/112** with 0 miskeys).
- **Validator guards (`e82f34c`)**: Running the exact guard logic from `scripts/validate-bank.mjs:178-203` against the pre-fix `2cf5a98:app/content-v2.js` catches both `cact-v2-en-004-q2` (`choice D leaves doubled or colliding punctuation`) and `cact-v2-en-004-q8` (`choices A and B print the same sentence`), and running it across **all 810 English items** (old and new, including all 46 anchored passage items: 10 starter + 36 v2) yields **0 false positives**.
- **All 20 CI scripts**: `scripts/validate-bank.mjs`, `scripts/near-duplicates.mjs`, `scripts/check-content-version.mjs`, and all 17 `scripts/test-*.mjs` (including `scripts/test-behavior.mjs` and `scripts/test-mathfmt.mjs`) pass with exit code `0`.
- **Live browser verification**: Verified in headless Chromium with `serviceWorkers: "block"`, fresh storage per flow, and `0` console, page, or HTTP >=400 errors:
  - English timing test (`cact-v2-en-004` Q42, Q48, Q49): Q42 underlines `"map, finished on Friday,"` cleanly with no comma outside `[2]` and preserves focus on `testPick`; Q48 shows on-topic sentence `[11]` (`The painted paths were wide the visitors could walk side by side.`) with 4 distinct choices (`NO CHANGE`, comma splice, `; and`, `, so`); Q49 aligns `"first weekend"` across stem and Choice `B`. Verification screenshots: `/opt/cursor/artifacts/v3check-en-004-q2.png`, `/opt/cursor/artifacts/v3check-en-004-q8.png`.
  - Quick Climb (2 consecutive runs): Run 1 covered all 4 sections (`english`, `math`, `reading`, `science`, `english`) with no repeated passage; Run 2 rotated to start in `math` (`math`, `reading`, `science`, `english`, `math`) with a different Q1 and no repeated passage.
  - Auth-screen keyboard focus: Pressing `Enter` on `"I already have an account"` opens `"Welcome back."` with focus on `INPUT#au_id`; pressing `Space` on `"Create an account"` opens `"Create an account on this copy."` with focus on `INPUT#au_user`. Verification screenshots: `/opt/cursor/artifacts/v3check-auth-signin.png`, `/opt/cursor/artifacts/v3check-auth-signup.png`.
- **Must-not-change**: `git diff d1c71e96..HEAD -- app/pledge.html app/config.js` is empty; sign-in flows are unchanged; zero new `Householder`, `Dallas`, or `gutenberg` references appear in `app/`; `CONTENT_VERSION` is bumped to `2026.12.13.3` and accurately recorded in `docs/CHANGELOG.md` and `docs/content-v2/reviews/fix-log-2.md`.

---

## Findings by Severity

### Blocker

None.

### High

None.

### Medium

None.

### Low (Non-Blocking)

#### L1. Theoretical `mathfmt()` edge case on integer currency directly before an arithmetic operator (`app/index.html:722`)
- **Evidence**: `app/index.html:722` fixes spaced TeX equations (`"$3 + 4 = 7$"`, `"$12 - 5 = 7$"`, `"$2x + 3 = 11$"`, `"$3^2 + 4^2 = 5^2$"`) and keeps currency with words or decimals (`"$56.00 before tax."`, `"$56.00 + $10.00 = $66.00."`, `"$11 minus $7"`). Only an unformatted integer dollar amount immediately followed by a symbolic operator without decimals (e.g., `"$11 - $7"`) would lose its first `$` because `(?![\s]*[\\^_=+\-*\/])` rejects the space before `-`.
- **Impact**: Scanned all 2,767 items in the bank; **0 items** contain a dollar amount followed by an operator, so there is zero current user impact. Non-blocking.

#### L2. Standing non-blocking disclosures (already documented in `fix-log-1.md` and `fix-log-2.md`)
- All 112 new `cact-v2-*` items intentionally retain `prov.review_status: "draft-needs-human-blind-solve"` pending human blind-solve sign-off.
- `cact-v2-rd-ssc-001` (*The Later Bell*) remains out of the 4-passage mixed Reading timing form while both paired passages are Social science (reachable in skill drills).
- The three deferred `M6` variety items (expanding the 5 shorter Reading passages to 650–750 words, replacing the second *This Dynamic Earth* excerpt, and adding a new Math batch in functions/graphs/trigonometry/probability) remain deferred to a separate content pass.

---

## Verification Ledger (`neon-review-2` Findings)

| Finding | Verified Status | Evidence |
| --- | --- | --- |
| **H1** `cact-v2-en-004-q8` duplicate choice & coherence | **Verified fixed (live)** | Sentence `[11]` rewritten on-topic (`The painted paths were wide...`), Choice `B` is now a distinct comma splice, `exp` matches all 4 choices; verified on Q48 (`/opt/cursor/artifacts/v3check-en-004-q8.png`). |
| **H2** `cact-v2-en-004-q2` underline comma & `exp` | **Verified fixed (live)** | Anchor `2` now wraps `[[2|map, finished on Friday,]]`, all 4 substitutions are clean, `exp` matches all 4 choices; verified on Q42 (`/opt/cursor/artifacts/v3check-en-004-q2.png`). |
| **H1 & H2 validator guards** (`scripts/validate-bank.mjs:178-203`) | **Verified working, 0 false positives** | Caught both `q2` and `q8` when executed against `2cf5a98`; passed cleanly across all 810 current English items (46 anchored). |
| **M1** Stale explanations in `rd-ssc-001-q5` & `rd-nsc-002-q7` | **Verified fixed** | `rd-ssc-001-q5` now refutes `"smaller than the staff hoped to publish"`; `rd-nsc-002-q7` now refutes `"the dune toe moving"`. |
| **L1** `mathfmt` spaced equations | **Verified fixed** | `$3 + 4 = 7$` and `$12 - 5 = 7$` strip `$` cleanly; `$56.00` keeps `$`; covered in `scripts/test-mathfmt.mjs`. |
| **L2** `quickIds` empty section & weak-tier rotation | **Verified fixed (live + tests)** | Skips empty sections (`misses < sections.length`), rotates within `weak === weakest` tier; covered in `scripts/test-behavior.mjs` and 2 live runs. |
| **L3** `en-004-q9` wording & `viewAuth` focus | **Verified fixed (live + tests)** | `en-004-q9` says `"On the first weekend"`; Enter/Space on auth links focus `INPUT#au_id` / `INPUT#au_user` (`/opt/cursor/artifacts/v3check-auth-signin.png`, `v3check-auth-signup.png`). |

---

## Numbered Fix List

No blocking fixes remain before merge. Optional post-merge follow-ups only:

1. **[Low — L1, optional]** If future math items ever write symbolic arithmetic on integer dollar amounts (e.g., `"$11 - $7"`), escape them with `\$11 - \$7` or pair-match `$...$` TeX spans before currency preservation in `app/index.html:722`.
2. **[Deferred — L2, follow-up PR]** Complete human blind-solve sign-off on the 112 `cact-v2-*` items (updating `review_status` once signed off), and address the deferred variety items recorded in `docs/content-v2/reviews/fix-log-1.md`.
