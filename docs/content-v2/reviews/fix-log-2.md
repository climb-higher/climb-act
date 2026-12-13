# Fix log for the second independent review

The review is `neon-review-2.md` in this folder, saved as it was attached. These commits are on `cursor/content-v2-2026-12-13-7ffb`. None of them were merged.

| Finding | What was done | Commit |
| --- | --- | --- |
| H1 | Sentence 11 now stays with the map and the visitors. Choice B is a comma splice, and the explanation describes the fused sentence, the comma splice, and the semicolon-plus-and. | `4409f5e` |
| H2 | The underline is `map, finished on Friday,`, so each choice replaces the noun and both commas. The explanation matches the four substitutions. | `88e0312` |
| H1, H2 guards | The bank check expands NO CHANGE to the underlined words for every English item, old and new. It fails when two choices print the same sentence, and when a substitution leaves `, ,`, `; ,`, `, ;`, or `;;`. | `e82f34c` |
| M1 | The bell-time explanation addresses a rise smaller than the staff hoped to publish. The beach-table explanation addresses the dune toe. A pass over the other new explanations found no other reference to a deleted choice. | `b339a8c` |
| L1 | A space before `+`, `-`, `*`, `/`, `=`, or `^` is treated as math, so `$3 + 4 = 7$` and `$12 - 5 = 7$` drop the dollar signs. A space before a word still keeps the dollar, so `$56.00` stays money. The review's single lookahead would have stripped that amount as well. | `166e122` |
| L2 | An empty section advances the rotation and stops only after a full pass finds nothing. The pick rotates inside the lowest-mastery tier. | `9c53c55` |
| L3 | The supporting sentence says the first weekend. Enter and Space on the account links focus the sign-in field or the username field. | `6f9d1f5`, `3118e53` |

`CONTENT_VERSION` is `2026.12.13.3` (`6d21706`). The attached review is `d734e99`.

## Left as the review described them

- The Later Bell stays out of the four-passage Reading form. That form keeps four genres and one paired passage, and both paired passages are social science. The passage remains in skill drills.
- The three deferred notes in `fix-log-1.md` stay deferred: the five shorter Reading passages, the second This Dynamic Earth excerpt, and a new Math batch. Every new item is still marked `draft-needs-human-blind-solve`.
