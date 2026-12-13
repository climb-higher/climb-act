# Rollback for content v2

The public site is whatever is on `main`. This branch does not change GitHub Pages settings.

Annotated tag `pre-content-v2-2026-12-13` points at the live commit before this work:

- Tag object: `2e9837b4a6793dd8fc3804476cc7133485a6193f`
- Commit the tag points at: `d1c71e967dfc32a1f6aec52eb4cd3c85b07535ec`

## After this pull request is merged

On `main`, revert the merge and push that revert. `git revert -m 1` applies to a merge commit. A squash merge is an ordinary commit, so revert that commit without `-m 1`.

```bash
git checkout main
git pull origin main
# Merge commit:
git revert -m 1 <merge-sha>
# Squash merge:
git revert <squash-sha>
git push origin main
```

That is one new commit. It does not rewrite history.

## Tag alternative

Fetch the tag first. A fresh clone has it; a checkout made before the tag was pushed does not, until this fetch. Then make a new commit on `main` whose tree matches the tag, and push that commit. This does not force-push:

```bash
git checkout main
git pull origin main
git fetch --tags origin
git read-tree -u --reset pre-content-v2-2026-12-13
git commit -m "Restore Climb ACT to pre-content-v2-2026-12-13"
git push origin main
```

`git checkout pre-content-v2-2026-12-13` only inspects the old commit. It does not by itself change `main`.

## Turn a behavior off without reverting

In `app/flags.js`:

| Flag | Off means |
| --- | --- |
| `CONTENT_V2` | December 13 passages and items stay out of the bank, and lessons use the short December 12 text |
| `PASSAGE_MIX` | A full Reading section uses the December 11 passages |
| `LESSONS_V2` | Lessons use the short December 12 text even if `CONTENT_V2` is on. The December 13 lessons require both flags |
| `HELD_OUT_CHECK` | The unfamiliar-check button is hidden. A check that does run is not added to mastery, the question count, or Review |
| `QUICK_MIX` | A quick climb is five questions from the weakest skill |
| `ITEM_REPORT` | The report button, the reports page, the export, and Clear reports are hidden. Opening reports returns home. Notes already stored stay in this browser |
| `BREADTH_TRACK` | Stop recording passage units and stem patterns per skill. A quick climb still remembers item ids so the next one can skip them |
| `A11Y_V2` | Skip the extra keyboard handling, the focus restore, and the spoken result |
| `GUEST_DEVICE` | Do not show the shared-browser screen. A saved screen of `device` returns home |
| `SCALED_SCORE` | Leave false. It is already off |
| `FRIENDS` | Leave false. Simulated Friends stay hidden |
| `QUARANTINE` | Leave true |

Prefer the merge revert when the goal is to remove the whole release.
