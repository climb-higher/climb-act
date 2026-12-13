/** A short original Science set and a few original Math items. Not enough Science to open a full section. */
import { originalProv } from "./reading.mjs";

function mc(spec) {
  return {
    id: spec.id,
    sec: spec.sec,
    skill: spec.skill,
    rc: spec.rc,
    diff: spec.diff || 3,
    type: "mc",
    passageId: spec.passageId || null,
    order: spec.order || null,
    stem: spec.stem,
    options: ["A", "B", "C", "D"].map((k, i) => ({ k, t: spec.choices[i] })),
    correct: spec.correct,
    exp: spec.exp,
    src: "cact-v2",
    scored: true,
    status: "enabled",
    prov: originalProv({ inspiration: spec.inspiration || "Original practice item. No published item was copied." })
  };
}

export const sciencePassages = [
  {
    id: "cact-v2-sci-001",
    sec: "science",
    title: "Clearwater Creek",
    genre: "Natural science",
    format: "data",
    formSlot: 20,
    headnote: "Original practice data. Clearwater Creek and these readings were invented for this app. This is not a published study and not a government table.",
    prov: originalProv({ inspiration: "Fictional creek readings. No study or government table was copied." }),
    text: `A class measured water temperature and dissolved oxygen at one spot on Clearwater Creek. They used the same probe, at the same depth, five times in one day. Dissolved oxygen is the oxygen mixed into the water. The class expected the amount to fall as the water warmed.

| Time | Water temperature (C) | Dissolved oxygen (mg/L) |
| --- | --- | --- |
| 6 a.m. | 8 | 11.2 |
| 9 a.m. | 10 | 10.4 |
| noon | 14 | 9.1 |
| 3 p.m. | 16 | 8.3 |
| 6 p.m. | 13 | 9.4 |

The noon, 3 p.m., and 6 p.m. rows follow the pattern the class expected. The notes do not include shade, rain, or anything added to the water.`
  }
];

const sci = "cact-v2-sci-001";

export const scienceItems = [
  mc({ sec: "science", passageId: sci, id: sci + "-q1", order: 1, skill: "data-locate", rc: "IOD", correct: "C",
    stem: "In the Clearwater Creek table, what was the dissolved oxygen at noon?",
    choices: ["11.2 mg/L", "10.4 mg/L", "9.1 mg/L", "8.3 mg/L"],
    exp: "The noon row lists 14 C and 9.1 mg/L. 11.2 is 6 a.m., 10.4 is 9 a.m., and 8.3 is 3 p.m." }),
  mc({ sec: "science", passageId: sci, id: sci + "-q2", order: 2, skill: "data-infer", rc: "IOD", correct: "A",
    stem: "Which statement matches the Clearwater Creek table from 6 a.m. through 3 p.m.?",
    choices: [
      "As the water temperature rose, the dissolved oxygen fell.",
      "As the water temperature rose, the dissolved oxygen rose.",
      "Temperature stayed at 8 C while dissolved oxygen changed.",
      "The highest temperature and the highest dissolved oxygen occurred at the same time."
    ],
    exp: "From 6 a.m. to 3 p.m. the temperatures are 8, 10, 14, and 16, and the oxygen values are 11.2, 10.4, 9.1, and 8.3. The highest temperature is 16 C, which is the lowest oxygen in the table." }),
  mc({ sec: "science", passageId: sci, id: sci + "-q3", order: 3, skill: "data-extend", rc: "IOD", diff: 4, correct: "B",
    stem: "If the 6 a.m. to 3 p.m. pattern continued, a later reading at 17 C would most likely show dissolved oxygen",
    choices: ["above 11.2 mg/L", "below 8.3 mg/L", "exactly 9.4 mg/L", "equal to the 6 a.m. value"],
    exp: "Each warmer row through 3 p.m. has less oxygen, and 16 C is already 8.3 mg/L. A still warmer reading would be expected below that. 9.4 is the cooler 6 p.m. row, not a 17 C prediction." }),
  mc({ sec: "science", passageId: sci, id: sci + "-q4", order: 4, skill: "sci-investigate", rc: "SIN", diff: 4, correct: "D",
    stem: "Which change would make the Clearwater Creek comparison harder to interpret?",
    choices: [
      "Using the same probe at the same depth for every reading",
      "Recording the time of each reading",
      "Writing the temperature and the oxygen in the same row",
      "Moving the probe to a sunny shallow spot for only the noon reading"
    ],
    exp: "The class held the place and the depth fixed so temperature was the change they were watching. Moving only the noon probe adds a second change, so a drop in oxygen could be the new spot rather than the temperature." }),
  mc({ sec: "science", passageId: sci, id: sci + "-q5", order: 5, skill: "sci-arguments", rc: "EMI", correct: "A",
    stem: "Which claim can the Clearwater Creek table support?",
    choices: [
      "On this day, at this spot, warmer afternoon water held less dissolved oxygen than the cold morning water.",
      "Rain always lowers dissolved oxygen in this creek.",
      "The probe was moved to a new depth at 3 p.m.",
      "Every creek has 8.3 mg/L of dissolved oxygen at 3 p.m."
    ],
    exp: "The rows show 8 C with 11.2 mg/L in the morning and 16 C with 8.3 mg/L at 3 p.m. The notes do not include rain, a depth change, or any other creek." }),
  mc({ sec: "science", passageId: sci, id: sci + "-q6", order: 6, skill: "sci-reasoning", rc: "EMI", correct: "C",
    stem: "The 6 p.m. row shows 13 C and 9.4 mg/L. How does that row relate to the class's pattern?",
    choices: [
      "It breaks the pattern, because oxygen rose while the water was still warming.",
      "It is unrelated, because 6 p.m. cannot be compared with 3 p.m.",
      "It fits the pattern, because the water had cooled and the dissolved oxygen had risen.",
      "It proves the morning reading was recorded with a different probe."
    ],
    exp: "The class expected oxygen to fall as water warmed. From 3 p.m. to 6 p.m. the water cooled from 16 C to 13 C and oxygen rose from 8.3 to 9.4, which is the same relationship. Nothing in the passage says the probe changed." })
];

export const mathItems = [
  mc({ sec: "math", id: "cact-v2-ma-001", skill: "number-qty", rc: "NQ", diff: 2, correct: "B",
    stem: "A trail crew has 46 markers and places 7 markers on each switchback. After the crew finishes as many full switchbacks as those markers allow, how many markers are left over?",
    choices: ["3", "4", "5", "6"],
    exp: "46 divided by 7 is 6 full switchbacks, because 6 times 7 is 42. The leftover is 46 minus 42, which is 4." }),
  mc({ sec: "math", id: "cact-v2-ma-002", skill: "systems", rc: "A", diff: 3, correct: "A",
    stem: "At a school store, 2 notebooks and 1 pen cost $11. One notebook and 1 pen cost $7. What is the price of one notebook?",
    choices: ["$4", "$3", "$5", "$7"],
    exp: "Subtract the second purchase from the first: the extra notebook accounts for $11 minus $7, which is $4. The pen is then $3, and it is not one of the other choices for the notebook." }),
  mc({ sec: "math", id: "cact-v2-ma-003", skill: "lin-func", rc: "F", diff: 3, correct: "B",
    stem: "A seedling is 18 cm tall at week 2 and 30 cm tall at week 6. If the height rises by the same amount each week, what is that weekly rise?",
    choices: ["2 cm", "3 cm", "4 cm", "12 cm"],
    exp: "The height changes by 12 cm over 4 weeks. 12 divided by 4 is 3 cm per week. 12 cm is the total change, not the weekly rise." }),
  mc({ sec: "math", id: "cact-v2-ma-004", skill: "triangles", rc: "G", diff: 3, correct: "C",
    stem: "A trail turns a right angle. One leg of the turn is 9 meters and the other is 12 meters. How long is the straight path that closes the triangle?",
    choices: ["13 meters", "21 meters", "15 meters", "108 meters"],
    exp: "The legs are 9 and 12, so the hypotenuse is the square root of 81 plus 144, which is the square root of 225, or 15. 21 adds the legs. 108 multiplies them." }),
  mc({ sec: "math", id: "cact-v2-ma-005", skill: "stats-data", rc: "S", diff: 2, correct: "A",
    stem: "Five rehearsal times, in minutes, were 4, 9, 9, 11, and 20. What is the median?",
    choices: ["9", "11", "10.6", "4"],
    exp: "The times are already in order. The middle of five values is the third one, which is 9. 10.6 is the mean, 11 is the fourth value, and 4 is the shortest time." }),
  mc({ sec: "math", id: "cact-v2-ma-006", skill: "percent-rates", rc: "IES", diff: 4, correct: "D",
    stem: "A jacket priced at $80 is discounted by 25 percent. A coupon then takes $10 off that reduced price. What does the buyer pay?",
    choices: ["$70", "$60", "$45", "$50"],
    exp: "Twenty-five percent of $80 is $20, so the sale price is $60. The coupon subtracts $10 from $60, leaving $50. $70 subtracts the coupon from the original price. $45 would be a second 25 percent discount." })
];
