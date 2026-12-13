# Open items

These need a decision from Brian or Chris, or a check this branch cannot honestly claim.

## Still waiting on Brian or Chris

From the December open-question list. This branch did not decide them.

1. Scoring a full simulation: this app still scores every question shown. It does not mark a hidden unscored unit.
2. Any 1–36 number: `SCALED_SCORE` stays off.
3. The mountain: still the goal the student sets. No redesign.
4. Full test before a cleared form: still labeled timing practice. English can open as a draft section. Science cannot. The items are not human-reviewed.
5. The 513 template Reading items: still review-only, not deleted.
6. Accounts: sign-in and `app/config.js` were not changed. A separate Supabase project versus local-only is still open. The new export is a file on the device, not a teacher console.
7. NC-SA material stays out. That exclusion was already the rule. This note does not reopen it.
8. Who the human blind-solver is. Every new item is marked `draft-needs-human-blind-solve`. A model read is not that sign-off. See `blind-solve.md`.
9. Which second model reviews items. Not chosen here.
10. A preview URL was not created. Pages settings were not changed. Rollback is in `ROLLBACK.md`.
11. Science stays optional. The new creek set does not fill a section. Writing is still not in the app.
12. No partner school or device list was available, so keyboard and screen-reader behavior was not checked on a school Chromebook.
13. The pledge line was not edited.

## Done only in part

- Legacy NAEP figures still use a generic image description when the item has no alt text. The description says the values are in the question text. It does not replace a missing figure.
- Mastery is still 10/10 in one sitting. A two-day rule was not added.
- The quadratic generator stays off while `QUARANTINE` is on.
- A service worker upgrade from an already-installed old cache was not tested on a second device. The cache name is bumped in `app/version.js`.
- Reports stay on the device until someone exports the file. There is no email inbox and no teacher account.
