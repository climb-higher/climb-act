# Near-duplicate check

`scripts/near-duplicates.mjs` normalizes stems (lowercase, digits become `#`, punctuation dropped) and compares token sets with Jaccard similarity.

## Sessions

A near-duplicate pair inside a session is two stems with Jaccard at least 0.72.

| Draw | Pool | Runs | Near-duplicate pairs | Mean pairs in a 5-question climb |
| --- | --- | --- | --- | --- |
| Before: one skill, the legacy `org-cohesion` items | Items that do not start with `cact-v2-` | 200 | 1889 | 9.45 |
| After: mixed quick climb | All enabled items | 200 | 0 | 0.00 |

The mixed climb's first draw, with no questions seen yet, is one sample, so the 200 runs are that one draw. A later climb in the same browser skips items already answered and starts in a different section. The one-skill number shuffles the legacy pool each run. The mixed draw uses all four sections and does not take two questions from the same passage.

`QUICK_MIX` false restores the one-skill draw.

## Whole bank

On the enabled bank after content v2:

- 42 groups of enabled stems that are identical once numbers and punctuation are stripped
- 98,914 pairs inside those groups
- 0 new `cact-v2-` stems within Jaccard 0.80 of an enabled stem from a different passage

Those groups are the older template items. They stay in the bank. A quick climb no longer takes five of them from the same skill. The check fails if a new item is that close to another passage's stem.

It also fails when two new items in different passages, and the same skill, still match at Jaccard 0.72 after the words that appear in the passage are removed. That is the noun-swap pattern. It fails if the same correct choice, other than NO CHANGE, is the key on three or more new passages.

An earlier all-pairs Jaccard scan of the pre-content enabled bank, at 0.85, found 95,604 stem pairs and 12,816 long-passage pairs. That scan is too slow for CI. The committed check uses the normalized groups plus the session comparison.
