# Item counts

Counts use `QUARANTINE: true`. "Before" is `CONTENT_V2` false, the December 12 bank. "After" is `CONTENT_V2` true.

A complete passage unit is a `passageId` with at least 5 enabled questions whose `order` values are 1, 2, 3, and so on with no gaps. Math questions are not passage units. Held-out questions are not in the enabled unit.

| Section | | Enabled | Quarantined | Review-only | Held-out | Complete passage units |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| English | Before | 730 | 40 | 0 | 0 | 1 |
| English | After | 770 | 40 | 0 | 0 | 5 |
| Math | Before | 693 | 4 | 0 | 0 | 0 |
| Math | After | 699 | 4 | 0 | 0 | 0 |
| Reading | Before | 36 | 27 | 513 | 0 | 4 |
| Reading | After | 90 | 27 | 513 | 6 | 10 |
| Science | Before | 578 | 34 | 0 | 0 | 0 |
| Science | After | 584 | 34 | 0 | 0 | 1 (6 questions; not a full section) |

| | Before | After |
| --- | ---: | ---: |
| Enabled | 2037 | 2143 |
| Quarantined | 105 | 105 |
| Review-only | 513 | 513 |
| Held-out | 0 | 6 |
| All rows | 2655 | 2767 |

English can now build a 50-question section from the five complete units (the December 11 passage plus four new ones). Reading's mixed full section uses four of the new units, including the paired passage. With `PASSAGE_MIX` false it uses the four December 11 units. Science has one 6-question unit and still refuses a 40-question section.

The 513 review-only Reading items are the repeated template story. They were not deleted.

The review fixes did not add or remove items. Enabled stays 2143. What changed is the answer key on the new passages: each 10-question passage spreads keys across A, B, C, and D, and 8 of the 36 new English underlines have NO CHANGE as the correct choice. Parking Minimums is labeled Social science, matching the other social-science passages.
