# Fix log for the first independent review

The review is `neon-review-1.md` in this folder, saved as it was attached. These commits are on `cursor/content-v2-2026-12-13-7ffb`. None of them were merged.

| Finding | What was done | Commit |
| --- | --- | --- |
| B1 | English underlines and Salt on the Window were rekeyed in the passages. NO CHANGE stays choice A. The bank check fails a passage of 8 or more that puts more than 45 percent of its keys on one letter, and it fails a new English set with NO CHANGE correct on under 15 percent or over 40 percent of the underlines. | `275d92e`, `6821dd4` |
| H1 | The observatory return sits after the check and its evidence. Each numbered sentence is one sentence. The placement stems name the sentence and the marker. | `275d92e` |
| H2 | The pen explanation names choice B. The cello deletion explanation refers to sentence 12, which is the choice's sentence. | `275d92e` |
| H3 | Salt on the Window is a dusk scene, the four-inch note is beside the point, and the title comes from road salt on the window. | `275d92e` |
| H4 | Underlines no longer sit against the previous word or open with a space or punctuation. The build and the English check reject both. | `275d92e`, `6821dd4` |
| H5 | The ten USGS questions use the passage record: U.S. government work, verbatim excerpt, the source URL, and retrieved 2026-12-13. The bank check rejects an item that calls a non-original passage original. | `275d92e`, `6821dd4` |
| H6 | The Reading and English lessons use their own examples. The bank check fails a lesson that repeats an eight-word stretch of a live stem or choice. | `275d92e`, `6821dd4` |
| H7 | A saved guest name is the greeting on the mountain and the dashboard. A behavior test types the name and reads both screens. | `c79947c` |
| H8 | An unfamiliar check records right or wrong and does not change mastery, the question count, or the missed-question list. The summary says it is an unfamiliar check. | `f3faa89` |
| H9 | New student, the shared-device new student, and Reset all progress delete the saved reports. | `b7b414c` |
| H10 | A quick climb takes one question from each section, prefers items that are not tied to a passage, skips questions this browser has seen, and starts in a different section the next time. | `3988168` |
| H11 | Enter and Space run a link that has no address. A behavior test fires both keys on the account links. | `e8aa613` |
| M1 | When a screen redraws without changing which screen it is, focus returns to the control that was used. Covered for a timing-practice answer and a Quiz Lab section. | `f844b48` |
| M2 | December lessons require the content flag. Reports, export, and Clear reports turn off together. The shared-device screen turns off with its flag, and a storage error does not skip the check. | `e50674d` |
| M3 | Harbor Street is social science and paired. A mixed Reading form covers the four genres and exactly one paired passage. Parking Minimums uses the same genre name. | `275d92e`, `2978449` |
| M4 | The wording list in the review was corrected in the passages. A later pass replaced the flat-light distractor that could still be defended. | `275d92e`, `1a93d0a` |
| M5 | Stems no longer name the rule, and the cartoon distractors were replaced. | `275d92e` |
| M6 | The four English passages leave the school-club setting. Reading sections no longer all open on the central idea. The near-duplicate check catches a cross-passage stem that matches after the passage's own words are removed. Passage length, a second geology source, and a new Math batch are deferred below. | `275d92e`, `6821dd4`, `2978449` |
| M7 | A dollar sign is kept only for an amount. The equation cases are in the math-format check. The formatting change is in the report commit because both edited the app before that commit was cut. | `7a2e522`, `30a3654` |
| M8 | A generated question's report stores the skill, a stem snippet, and a copy of the item. The report card shows the skill and the snippet. | `7a2e522` |
| M9 | Rollback covers a squash merge and says to fetch tags first. Provenance describes the USGS questions. The changelog describes the fixes rather than the earlier bugs. | `f2e7541` |
| L1 | Sources names the observatory and the park, lists the six Math questions, and gives the USGS retrieval date and the omission note. | `275d92e` |
| L2 | What's new wraps the counts table, and What's new and Sources use the same icon as the app. | `f2e7541` |
| L3 | `scripts/test-behavior.mjs` drives the guest name, the unfamiliar check, the report wipe, the quick climb, the account links, focus, the three flags, a generated report, export, and Clear reports. The older files that only search the source are still run. They are not the proof. | `c79947c` through `3544f2b` |
| L4 | The export address is revoked after the download starts. Clear reports deletes the saved notes after a confirmation. | `3544f2b` |

## Deferred

These are the parts of M6 that were not practical inside this pass. They are not claimed as fixed.

- The five shorter Reading passages were not expanded to 650–750 words. Rewriting them at that length is a new passage set and needs its own blind read. Salt on the Window is 552 words. The USGS excerpt is 675.
- The second This Dynamic Earth excerpt stays. The review's provenance fix (H5) is about this excerpt's record, and replacing the passage would drop that record rather than correct it.
- No new Math items were added in functions, graphs, trigonometry, or probability. Five of the six December Math items still sit in families the bank already had. Adding a new batch would be a separate reviewed set. The counts did not change.

Human blind-solve is still open. The model read after these edits is not that sign-off. `review_status` is still `draft-needs-human-blind-solve`.
