# Rollback for content v2

The public site is whatever is on `main`. This branch does not change GitHub Pages settings.

Annotated tag `pre-content-v2-2026-12-13` points at the live commit before this work:

- Tag object: `2e9837b4a6793dd8fc3804476cc7133485a6193f`
- Commit the tag points at: `d1c71e967dfc32a1f6aec52eb4cd3c85b07535ec`

## After this pull request is merged

On `main`, revert the merge and push that revert. Replace `<merge-sha>` with the merge commit:

```bash
git checkout main
git pull origin main
git revert -m 1 <merge-sha>
git push origin main
```

That is one new commit. It does not rewrite history.

## Tag alternative

If a merge revert will not apply, make a new commit on `main` whose tree matches the tag, then push that commit. This does not force-push:

```bash
git checkout main
git pull origin main
git read-tree -u --reset pre-content-v2-2026-12-13
git commit -m "Restore Climb ACT to pre-content-v2-2026-12-13"
git push origin main
```

`git checkout pre-content-v2-2026-12-13` only inspects the old commit. It does not by itself change `main`.

## Turn a behavior off without reverting

In `app/flags.js`:

| Flag | Off means |
| --- | --- |
| `CONTENT_V2` | December 13 passages, items, and lessons stay out of the bank |
| `PASSAGE_MIX` | A full Reading section uses the December 11 passages |
| `LESSONS_V2` | Lessons go back to the short December 12 text |
| `HELD_OUT_CHECK` | The unfamiliar-check button is hidden |
| `QUICK_MIX` | A quick climb is five questions from the weakest skill |
| `ITEM_REPORT` | Reporting still stores notes; set false to hide the export path's new behavior with the other report UI |
| `BREADTH_TRACK` | Stop recording passage units and stem patterns per skill |
| `A11Y_V2` | Skip the extra keyboard, focus, and announcement behavior |
| `GUEST_DEVICE` | Skip the shared-browser prompt |
| `SCALED_SCORE` | Leave false. It is already off |
| `FRIENDS` | Leave false. Simulated Friends stay hidden |
| `QUARANTINE` | Leave true |

`ITEM_REPORT` false does not remove the button by itself if the button is not wrapped in a flag check. The report list is local either way. Prefer the merge revert when the goal is to remove the whole release.
