# Changelog

Content v2, branch `cursor/content-v2-2026-12-13-7ffb`. Base is `d1c71e967dfc32a1f6aec52eb4cd3c85b07535ec` (PR #1). The tag `pre-content-v2-2026-12-13` points at that commit. Rollback is `docs/content-v2/ROLLBACK.md`.

| Commit | What changed | Audit item |
| --- | --- | --- |
| `ef7bcd6` | The NAEP note says four held-out items, not three. | PR #1 nit |
| `9e386d8` | The citation check accepts any pre-1931 edition year that appears in the title and the attribution. It no longer hardcodes 1886. | PR #1 nit |
| `65af64c` | A practice conversion is recomputed from the saved correct and presented counts. An old placeholder score is not shown. | PR #1 nit, release gate on honest scores |
| `420cbd8` | `mathfmt` keeps a leading dollar sign on amounts such as `$56.00`. | PR #1 nit |
| `3fe51d1` | Science items that store a markdown pipe table render as a table, with the header row as the accessible name. | PR #1 nit, recommendation 5 |
| `755769a` | A guest can save a display name on this device. The message no longer says only that no account is signed in. | PR #1 nit, recommendation 4 |
| `25bbaca` | A shared browser asks whose climb it is before keeping a guest's progress. A refused save or a failed sync is visible. Flag `GUEST_DEVICE`. | Recommendation 4 |
| `7918d99` | Practice controls that are not buttons can be reached and activated from the keyboard. Focus moves to the new question or the feedback. The result is announced. Images without alt text get a short fallback. Flag `A11Y_V2`. | Recommendation 5 |
| `7d9021b` | A student can report a question and export that list with progress. The file has no email address. A missed generated question keeps a copy so Review can open it. Each skill records passage units and stem patterns already seen. Flags `ITEM_REPORT`, `BREADTH_TRACK`. | Recommendations 8 and 10 |
| `9f67c9a` | A quick climb takes five questions from different skills and skips a near-duplicate stem. `scripts/near-duplicates.mjs` reports the one-skill rate and fails if a new item copies another passage. Flag `QUICK_MIX`. | Recommendation 8, content variety |
| `ff7215f` | Six Reading passage sets and four English passages, plus lessons, one short Science set, and six Math items. English can open a 50-question draft section. A mixed Reading section prefers the newer passages. Six Reading questions stay out of the scored set for an unfamiliar check. Flags `CONTENT_V2`, `PASSAGE_MIX`, `LESSONS_V2`, `HELD_OUT_CHECK`. | Recommendations 7 and 8, content goal, English release gap |
| `70e98af` | What's new page, changelog, and `docs/content-v2/` (counts, provenance, blind-solve list, rollback, near-duplicate numbers, open questions). | Documentation for this release |
| `0211977` | `CONTENT_VERSION` is `2026.12.13.1`. The service worker caches `content-v2.js`, `variety.js`, and `whats-new.html` and fetches them network-first. | Returning browsers drop the old shell |

Counts, provenance, the blind-solve list, Khan notes, and near-duplicate numbers are in `docs/content-v2/`.

Independent review fixes, still on `cursor/content-v2-2026-12-13-7ffb`. The review is `docs/content-v2/reviews/neon-review-1.md`. The finding map is `docs/content-v2/reviews/fix-log-1.md`.

| Commit | What changed |
| --- | --- |
| `275d92e` | Rebalanced keys, corrected the passages and lessons, and gave the USGS questions the passage's public-domain record |
| `6821dd4` | The bank check rejects a lopsided key, a lesson that repeats a live item, and a bad provenance claim |
| `2978449` | A mixed Reading section covers all four genres and exactly one paired passage |
| `c79947c` | A guest's saved name shows on the mountain and the dashboard |
| `f3faa89` | An unfamiliar check is not added to the score or the review list |
| `b7b414c` | A new student does not keep the previous student's reports |
| `3988168` | A quick climb mixes the four sections and changes on the next start |
| `e8aa613` | Enter and Space activate the account links |
| `f844b48` | Focus stays on a control that redraws in place |
| `e50674d` | The content, report, and shared-device flags match this table's "off" behavior |
| `7a2e522` | A generated-question report keeps the skill and the stem. The same edit keeps `$56.00` as money and leaves `$2x + 3 = 11$` as an equation |
| `30a3654` | A regression check for that dollar-sign rule |
| `f2e7541` | Rollback, provenance, counts, What's new, and Sources match the fixes. Cache version `2026.12.13.2` |
| `6a3a409` | The independent review, saved as it was attached |
| `1a93d0a` | The flat-light item no longer has a second defensible reading |
| `3544f2b` | Export releases the file address, and Clear reports empties the list |

`420cbd8` kept a dollar sign on any `$` followed by a digit. The math-format fix in this review narrows that so `$2x + 3 = 11$` is an equation and `$56.00` stays money. `CONTENT_VERSION` is `2026.12.13.2` so a browser that cached the first December 13 shell loads this one.

Second independent review fixes. The review is `docs/content-v2/reviews/neon-review-2.md`. The finding map is `docs/content-v2/reviews/fix-log-2.md`.

| Commit | What changed |
| --- | --- |
| `4409f5e` | The park map's shed sentence is now a path sentence, and the comma-splice choice is different from NO CHANGE |
| `88e0312` | The Friday phrase, including both commas, is inside the underline, and the explanation matches the four results |
| `e82f34c` | The bank check fails an English item whose choices print the same sentence, or doubled punctuation, after NO CHANGE is expanded |
| `b339a8c` | The bell-time and beach-table explanations describe the choices that are on the page |
| `166e122` | A spaced equation such as `$3 + 4 = 7$` loses its dollar signs. `$56.00` before a word stays money |
| `9c53c55` | A quick climb skips an empty section and rotates inside the weakest skill |
| `6f9d1f5` | The park map's supporting sentence says the first weekend |
| `3118e53` | Enter or Space on an account link focuses the sign-in or username field |
| `6d21706` | Cache version `2026.12.13.3` |
| `d734e99` | The second independent review, saved as it was attached |

`CONTENT_VERSION` is `2026.12.13.3` so a browser that cached `2026.12.13.2` loads this shell. The Later Bell stays out of the four-passage Reading form because that form keeps four genres and one paired passage. The deferred passage-length, second geology excerpt, and new Math batch notes in the first fix log are unchanged.

This release passed three independent reviews. The third review is `docs/content-v2/reviews/neon-review-3.md`. Its verdict is MERGE-READY on `c957523`.

Not in this changelog because they were already true on main after PR #1: honest enabled counts, scoring every question shown, `SCALED_SCORE` off, the quarantine filter, the December 11 Reading and English starter, the Sources page, and Friends hidden (`FRIENDS` false). The study guide was already limited to timing, pacing, scoring, and a short skill list.
