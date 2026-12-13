/** Original English passages for content v2. Errors are only inside [[n|...]] spans. */
import { originalProv } from "./reading.mjs";

function mc(spec) {
  return {
    id: spec.id,
    sec: "english",
    skill: spec.skill,
    rc: spec.rc,
    diff: spec.diff || 3,
    type: "mc",
    passageId: spec.passageId,
    order: spec.order,
    anchor: spec.anchor,
    stem: spec.stem,
    options: ["A", "B", "C", "D"].map((k, i) => ({ k, t: spec.choices[i] })),
    correct: spec.correct,
    exp: spec.exp,
    src: "cact-v2",
    scored: true,
    status: "enabled",
    prov: originalProv()
  };
}

export const englishPassages = [
  {
    id: "cact-v2-en-001",
    sec: "english",
    title: "The Seed Library",
    genre: "Informational",
    format: "single",
    formSlot: 2,
    headnote: "Original passage. An underline is the part a question asks about, and the number in front of it is the question number. Bracketed numbers such as [3] are sentence numbers. [Q10] marks the place where that question applies.",
    prov: originalProv({ inspiration: "Original school-club scene. No source passage was used." }),
    text: `[1] The seed library at North Hall opened on a Saturday when the maple trees were just in bud. [2] Volunteers had sorted donated packets into three wooden drawers: [[1|herbs flowers and vegetables]]. [3] A handwritten notebook [[2|sat on a shelf it was labeled]] with the year and the names of the drawers. [4] By noon, [[3|the number of packets were forty-one]], which was more than the club had expected for a first day.

[5] The library's story had started the previous spring. [6] After a late frost, the club's planting [[4|had already slow]], and several flats of tomatoes never recovered. [7] Members wanted a way to share the plants that had survived. [8] They agreed that borrowers could take seeds if [[5|it]] promised to return a packet the following season. [9] The rule was short enough to fit on a card, and the club wanted every borrower to see it before opening a drawer.

[10] [[6|Agreeing on the wording, the sentence was copied onto a card and taped inside the drawer.]] [11] The card asked each borrower to bring a packet back, to write the date, and [[7|writing down who borrowed what]]. [12] A pencil hung from the drawer on a piece of string so no one had to search for one.

[13] [[8|The pages of the notebook, which were pages, listed]] every loan from that Saturday. [14] Several packets came back unlabeled. [15] [[9|Otherwise,]] the club could not tell which plants had done well. [16] The Monday crew started adding the plant name itself, not only the borrower's name, whenever a label was missing.

[17] The notebook stayed in the top drawer through the summer, and a member checked it every Monday. [18] New borrowers were shown how to sign a line and how to read the drawer labels before they took a packet home. [Q10]`
  },
  {
    id: "cact-v2-en-002",
    sec: "english",
    title: "Night at the Planetarium",
    genre: "Informational",
    format: "single",
    formSlot: 3,
    headnote: "Original passage for a school report. An underline is the part a question asks about. [Q10] marks the sentence that question asks about.",
    prov: originalProv({ inspiration: "Original school-event report. No source passage was used." }),
    text: `[1] The astronomy club held a weeknight show for the junior class in the school planetarium. [2] The dome made every whisper [[1|ginormous]]. [3] After the lights dimmed[[2| students looked]] up at a painted winter sky. [4] The presenter pointed to three stars[[3|, the class]] repeated their names. [5] Each of the students [[4|were]] given a star map before leaving the dome. [6] On a diagram, the presenter traced [[5|Orions]] belt so the outdoor search would have a target. [7] The diagram showed only those three stars, and the presenter asked the class to ignore the rest of the painted sky.

[8] [[6|There were some things that happened next.]] The class stood in the parking lot and tried to find the same three stars. [9] The parking-lot check went well. [10] [[7|The auditorium seats are blue.]]

[11] [[8|Nevertheless,]] the club kept a set of notes for a spring review. [12] The club [[9|is currently planning at this point in time]] that review, using the same three stars and the same parking-lot check. [13] The notes name the three stars and the order in which the presenter introduced them. [14] Students returned the maps to a labeled box. [Q10]`
  },
  {
    id: "cact-v2-en-003",
    sec: "english",
    title: "The Borrowed Cello",
    genre: "Narrative",
    format: "single",
    formSlot: 4,
    headnote: "Original passage. An underline is the part a question asks about. [Q9] marks the sentence that question asks about.",
    prov: originalProv({ inspiration: "Original music-room scene. No source passage was used." }),
    text: `[1] Jonah signed the school cello out on Friday afternoon, and the case [[1|was heavier than he expected it to be heavy]]. [2] The loan form said he had to [[2|return it back again]] on Monday. [3] He carried it to the side door of the hall, where Maya was already waiting with her violin.

[4] When Jonah and Maya reached the stage, the director asked [[3|him]] to tune the two instruments they had brought. [5] [[4|Rushing into the wings, the cello nearly slipped from the case.]] [6] He needed to rosin the bow, to check the bridge, and [[5|tightening the fine tuners]]. [7] By the time the curtain rose, Jonah [[6|tunes]] the C string twice. [8] The solo would follow the chorus[[7| the cello would enter]] four bars later.

[9] During a short pause after the curtain, the bridge slipped. [10] [[8|For example,]] Jonah had to ease it back before the solo started. [11] The director nodded when the pitch settled, and the solo went ahead. [12] Maya waited with her violin until the pitch was steady enough to join.

[13] On Monday Jonah brought the cello back before the first bell. [14] Jonah had practiced the solo for three weeks. [Q9] [15] The office assistant checked the case, the bow, and the form, then signed the loan line. [16] The assistant then said the loan was [[10|super chill]].`
  },
  {
    id: "cact-v2-en-004",
    sec: "english",
    title: "A Map of the Courtyard",
    genre: "Informational",
    format: "single",
    formSlot: 5,
    headnote: "Original passage. An underline is the part a question asks about. [Q10] marks the sentence that question asks about.",
    prov: originalProv({ inspiration: "Original school-art scene. No source passage was used." }),
    text: `[1] [[1|Stuff got painted.]] [2] The map showed the main doors in yellow, the garden in green, and the bike racks in blue. [3] Paths ran from the lunch line to the [[2|doors the garden and the bike racks]]. [4] [[3|The north arrow, which was red.]] It showed which way to stand so the painted doors matched the real ones.

[5] The labels on the map [[4|was]] painted in white. [6] By Friday the club [[5|paints]] the last path. [7] [[6|The reason why the map helped was because]] the doors were marked in yellow. [8] The yellow marks were easy to see from the lunch line. [9] [[7|On the other hand,]] new students used them to find the doors. [10] [[8|Painted in thick strokes, the students made the paths easy to follow.]]

[11] [[9|The wall is made of brick.]] [12] The brushes were washed and stored in the art room after the paint dried. [13] A small legend in the corner explained what each color meant. [Q10] [14] The club left the map up through the first week of classes so the paint would have an audience beyond the painters.`
  }
];

const p1 = "cact-v2-en-001";
const p2 = "cact-v2-en-002";
const p3 = "cact-v2-en-003";
const p4 = "cact-v2-en-004";

export const englishItems = [
  mc({ passageId: p1, id: p1 + "-q1", order: 1, anchor: 1, skill: "punctuation", rc: "CSE", correct: "B",
    stem: "Which choice correctly punctuates the seed-library list of herbs, flowers, and vegetables?",
    choices: ["NO CHANGE", "herbs, flowers, and vegetables", "herbs, flowers and, vegetables", "herbs; flowers; and vegetables"],
    exp: "Three items in a series need commas between them. NO CHANGE has none. The comma in C falls after 'and.' Semicolons are not used for a simple list of single words." }),
  mc({ passageId: p1, id: p1 + "-q2", order: 2, anchor: 2, skill: "sentence-structure", rc: "CSE", correct: "B",
    stem: "Which choice correctly joins the two ideas about the seed-library notebook on the shelf?",
    choices: ["NO CHANGE", "sat on a shelf and was labeled", "sat on a shelf it labeled was", "sitting on a shelf it was labeled"],
    exp: "NO CHANGE and D run two clauses together without a conjunction. C scrambles the words. B uses 'and' to join 'sat' and 'was labeled,' and the phrase 'with the year' still modifies 'labeled.'" }),
  mc({ passageId: p1, id: p1 + "-q3", order: 3, anchor: 3, skill: "grammar-usage", rc: "CSE", correct: "B",
    stem: "Which choice agrees with the subject 'the number of packets' in the seed-library count?",
    choices: ["NO CHANGE", "the number of packets was forty-one", "the number of packets are forty-one", "the numbers of packets was forty-one"],
    exp: "The subject is 'the number,' which is singular, so the verb is 'was.' 'Were' and 'are' are plural. 'Numbers' would be plural and would not take 'was.'" }),
  mc({ passageId: p1, id: p1 + "-q4", order: 4, anchor: 4, skill: "grammar-usage", rc: "CSE", correct: "B",
    stem: "Which choice uses the correct past form of 'slow' for the club's planting after the frost?",
    choices: ["NO CHANGE", "had already slowed", "had already slows", "already slows"],
    exp: "The frost is in the previous spring, and the sentence uses past events ('never recovered'). 'Had already slowed' is the past form that fits. 'Slow' and 'slows' are not past participles after 'had' or in this narrative." }),
  mc({ passageId: p1, id: p1 + "-q5", order: 5, anchor: 5, skill: "grammar-usage", rc: "CSE", correct: "B",
    stem: "Which choice makes the pronoun agree with 'borrowers'?",
    choices: ["NO CHANGE", "they", "the packet", "one"],
    exp: "'Borrowers' is plural, so the pronoun is 'they.' 'It' and 'one' are singular. 'The packet' cannot be the thing that promises to return a packet." }),
  mc({ passageId: p1, id: p1 + "-q6", order: 6, anchor: 6, skill: "sentence-structure", rc: "CSE", diff: 4, correct: "D",
    stem: "Which choice fixes the dangling phrase 'Agreeing on the wording' on the seed-library card?",
    choices: [
      "NO CHANGE",
      "Agreeing on the wording, the card copied the sentence and taped it inside the drawer.",
      "Agreeing on the wording, the drawer taped the sentence onto a card.",
      "Agreeing on the wording, the members copied the sentence onto a card and taped it inside the drawer."
    ],
    exp: "The people who agreed must be the subject of the main clause. A card, a sentence, and a drawer cannot agree on wording. Only the members can." }),
  mc({ passageId: p1, id: p1 + "-q7", order: 7, anchor: 7, skill: "sentence-structure", rc: "CSE", correct: "B",
    stem: "Which choice keeps the seed-library card's list parallel with 'to bring' and 'to write'?",
    choices: ["NO CHANGE", "to write down who borrowed what", "wrote down who borrowed what", "who borrowed what written down"],
    exp: "The list is 'to bring,' 'to write,' and a third 'to' phrase. B matches. The other choices switch to a different verb form." }),
  mc({ passageId: p1, id: p1 + "-q8", order: 8, anchor: 8, skill: "concision", rc: "KLA", correct: "B",
    stem: "Which choice says, without the extra words, that the seed-library notebook's pages listed the loans?",
    choices: [
      "NO CHANGE",
      "The notebook's pages listed",
      "The pages of the notebook, being pages that existed, listed",
      "It was the pages of the notebook that were the pages that listed"
    ],
    exp: "'Which were pages' adds nothing. B keeps the claim that the pages listed the loans. C and D repeat the same empty idea." }),
  mc({ passageId: p1, id: p1 + "-q9", order: 9, anchor: 9, skill: "org-cohesion", rc: "POW", correct: "B",
    stem: "Which transition shows the real relationship between the unlabeled packets and the sentence that follows?",
    choices: ["NO CHANGE", "As a result,", "For example,", "However,"],
    exp: "Not knowing which plants had done well is a consequence of the missing labels, so 'As a result' fits. 'Otherwise' means 'if not.' The next sentence is not an example, and it is not a contrast." }),
  mc({ passageId: p1, id: p1 + "-q10", order: 10, anchor: null, skill: "topic-dev", rc: "POW", diff: 4, correct: "C",
    stem: "The writer is considering adding this sentence at [Q10]: 'The middle school already has a garden.' Should the writer add it?",
    choices: [
      "Yes, because it explains how the notebook recorded loans.",
      "Yes, because it states the day North Hall opened.",
      "No, because the paragraph is about showing borrowers how to use the notebook, and the sentence is about a different place.",
      "No, because the sentence repeats sentence 18 word for word."
    ],
    exp: "Sentences 17 and 18 are about the notebook and the instructions for borrowers. A garden at the middle school does not develop that point. The sentence also does not explain the notebook, does not give opening day, and does not repeat sentence 18." }),

  mc({ passageId: p2, id: p2 + "-q1", order: 1, anchor: 1, skill: "word-choice", rc: "KLA", correct: "B",
    stem: "Which choice best matches the straightforward tone of the rest of this report?",
    choices: ["NO CHANGE", "overwhelming", "kind of huge", "super enormous"],
    exp: "The report's other sentences are plain. 'Overwhelming' fits that tone and the idea of a whisper filling the dome. The other choices are slang." }),
  mc({ passageId: p2, id: p2 + "-q2", order: 2, anchor: 2, skill: "punctuation", rc: "CSE", correct: "B",
    stem: "Which choice correctly punctuates the introductory phrase 'After the lights dimmed'?",
    choices: ["NO CHANGE", ", students looked", "; students looked", ". Students looked"],
    exp: "'After the lights dimmed' is an introductory phrase and needs a comma before the main clause. A semicolon or a period would leave that phrase as a fragment." }),
  mc({ passageId: p2, id: p2 + "-q3", order: 3, anchor: 3, skill: "sentence-structure", rc: "CSE", correct: "B",
    stem: "Which choice correctly joins the clause about three stars to the clause about the class repeating their names?",
    choices: ["NO CHANGE", ", and the class", "with the class", "and, the class"],
    exp: "The two clauses need a comma and 'and.' NO CHANGE is a comma splice. 'With the class' does not join the clauses, and 'and,' places the comma after the conjunction." }),
  mc({ passageId: p2, id: p2 + "-q4", order: 4, anchor: 4, skill: "grammar-usage", rc: "CSE", correct: "B",
    stem: "Which choice agrees with 'Each of the students' in the planetarium?",
    choices: ["NO CHANGE", "was", "are", "be"],
    exp: "'Each' is singular, and the show is in the past, so the verb is 'was.' 'Were' and 'are' do not match. 'Be' does not make a finite verb here." }),
  mc({ passageId: p2, id: p2 + "-q5", order: 5, anchor: 5, skill: "punctuation", rc: "CSE", correct: "B",
    stem: "Which choice correctly names Orion's belt?",
    choices: ["NO CHANGE", "Orion's", "Orions'", "Orion"],
    exp: "The standard name uses the singular possessive: Orion's belt. NO CHANGE leaves the apostrophe out. 'Orions'' would mean more than one Orion. 'Orion belt' is not the name." }),
  mc({ passageId: p2, id: p2 + "-q6", order: 6, anchor: 6, skill: "topic-dev", rc: "POW", correct: "B",
    stem: "Which choice most effectively introduces the parking-lot sentence that follows?",
    choices: [
      "NO CHANGE",
      "The club then checked the lesson outdoors.",
      "The planetarium was built several years ago.",
      "Orion is named for a figure in an old story."
    ],
    exp: "The next sentence puts the class in the parking lot looking for the stars. B introduces that check. A is vague. The building's age and the name's origin do not lead into the outdoor test." }),
  mc({ passageId: p2, id: p2 + "-q7", order: 7, anchor: 7, skill: "claims-rhetoric", rc: "POW", diff: 4, correct: "B",
    stem: "The writer wants sentence 10 to support the claim that the lesson worked. Which choice does that?",
    choices: [
      "NO CHANGE",
      "Twenty-eight of the thirty students could point to the three stars.",
      "The presenter owns a telescope at home.",
      "Tickets for the show were free."
    ],
    exp: "Sentence 10 follows the parking-lot check. A count of students who could find the stars supports the claim that the lesson worked. Seat color, a telescope at home, and free tickets do not." }),
  mc({ passageId: p2, id: p2 + "-q8", order: 8, anchor: 8, skill: "org-cohesion", rc: "POW", correct: "B",
    stem: "Which transition fits the relationship between the successful check and the decision to keep notes?",
    choices: ["NO CHANGE", "Therefore,", "For example,", "Otherwise,"],
    exp: "Keeping notes for a later review follows from a check that went well, so 'Therefore' fits. 'Nevertheless' signals a contrast. The next clause is not an example of the check, and 'otherwise' means 'if not.'" }),
  mc({ passageId: p2, id: p2 + "-q9", order: 9, anchor: 9, skill: "concision", rc: "KLA", correct: "B",
    stem: "Which choice says once, not three times, that the astronomy club is planning the spring review?",
    choices: ["NO CHANGE", "is planning", "is currently at this time planning", "plans at the present moment in a current way"],
    exp: "'Currently' and 'at this point in time' repeat 'is planning.' B says it once. C and D keep the repetition." }),
  mc({ passageId: p2, id: p2 + "-q10", order: 10, anchor: null, skill: "org-cohesion", rc: "POW", diff: 4, correct: "B",
    stem: "Where should the planetarium sentence about returning the star maps be placed?",
    choices: ["Where it is now", "After sentence 9", "After sentence 1", "After sentence 4"],
    exp: "Sentence 14 returns the maps. That action belongs with the parking-lot check in sentence 9, before the spring-review paragraph. It currently follows the review notes. Sentences 1 and 4 come before the students receive the maps in sentence 5." }),

  mc({ passageId: p3, id: p3 + "-q1", order: 1, anchor: 1, skill: "concision", rc: "KLA", correct: "B",
    stem: "Which choice says, without repeating the idea of weight, that Jonah's cello case was heavier than he expected?",
    choices: [
      "NO CHANGE",
      "was heavier than he expected",
      "was heavier than he expected it to be in terms of its weight",
      "was, in weight, heavier than the weight he had expected it to have"
    ],
    exp: "'Heavier' already names the weight. B keeps that comparison. C and D, like NO CHANGE, say weight a second time." }),
  mc({ passageId: p3, id: p3 + "-q2", order: 2, anchor: 2, skill: "concision", rc: "KLA", correct: "B",
    stem: "Which choice removes the redundancy?",
    choices: ["NO CHANGE", "return it", "return it back", "return it again"],
    exp: "'Return' means give something back. 'Back' and 'again' repeat that idea on a first return. B says it once." }),
  mc({ passageId: p3, id: p3 + "-q3", order: 3, anchor: 3, skill: "grammar-usage", rc: "CSE", correct: "B",
    stem: "Which pronoun agrees with the people who brought the two instruments?",
    choices: ["NO CHANGE", "them", "it", "himself"],
    exp: "The sentence says the two instruments were ones 'they' had brought, so the director asked both Jonah and Maya. 'Him' and 'himself' are singular. 'It' would point at an instrument, not at the musicians." }),
  mc({ passageId: p3, id: p3 + "-q4", order: 4, anchor: 4, skill: "sentence-structure", rc: "CSE", diff: 4, correct: "B",
    stem: "Which choice fixes the dangling phrase 'Rushing into the wings' so that Jonah, not the cello, is rushing?",
    choices: [
      "NO CHANGE",
      "Rushing into the wings, Jonah felt the cello nearly slip from the case.",
      "Rushing into the wings, the case nearly slipped the cello.",
      "Rushed into the wings, the slip nearly happened to the cello."
    ],
    exp: "The person rushing is Jonah. A cello, a case, and a slip cannot rush into the wings. B names Jonah as the subject." }),
  mc({ passageId: p3, id: p3 + "-q5", order: 5, anchor: 5, skill: "sentence-structure", rc: "CSE", correct: "B",
    stem: "Which choice keeps Jonah's list parallel with 'to rosin the bow' and 'to check the bridge'?",
    choices: ["NO CHANGE", "to tighten the fine tuners", "tightened the fine tuners", "tight the fine tuners"],
    exp: "The list is 'to rosin,' 'to check,' and a third 'to' verb. Only B matches that pattern." }),
  mc({ passageId: p3, id: p3 + "-q6", order: 6, anchor: 6, skill: "grammar-usage", rc: "CSE", correct: "B",
    stem: "Which verb form fits 'by the time the curtain rose'?",
    choices: ["NO CHANGE", "had tuned", "will tune", "tune"],
    exp: "The tuning finished before the curtain rose, and the story is in the past, so 'had tuned' fits. 'Tunes' and 'tune' are present. 'Will tune' is future." }),
  mc({ passageId: p3, id: p3 + "-q7", order: 7, anchor: 7, skill: "punctuation", rc: "CSE", correct: "B",
    stem: "Which choice correctly joins the clause about the chorus to the clause about the cello's entrance?",
    choices: [
      "NO CHANGE",
      ", and the cello would enter",
      ", the cello would enter",
      "the cello entering"
    ],
    exp: "The two clauses need a conjunction. B supplies 'and' after a comma. NO CHANGE fuses the clauses. C is a comma splice. D leaves a fragment in place of the second clause." }),
  mc({ passageId: p3, id: p3 + "-q8", order: 8, anchor: 8, skill: "org-cohesion", rc: "POW", correct: "B",
    stem: "Which transition shows the relationship between the slipped bridge and Jonah's next action?",
    choices: ["NO CHANGE", "As a result,", "Otherwise,", "Similarly,"],
    exp: "Easing the bridge back is the consequence of the slip. 'For example' would introduce an instance, not a consequence. 'Otherwise' and 'similarly' do not name that cause." }),
  mc({ passageId: p3, id: p3 + "-q9", order: 9, anchor: null, skill: "topic-dev", rc: "POW", diff: 4, correct: "A",
    stem: "The writer is considering deleting sentence 14, the sentence marked [Q9]. Should the writer delete it?",
    choices: [
      "Yes, because it interrupts the account of returning the cello with a detail about practicing.",
      "Yes, because it repeats sentence 12 word for word.",
      "No, because it explains why the bridge slipped during the pause.",
      "No, because it gives the date of the concert."
    ],
    exp: "Sentences 13 and 15 are about bringing the cello back and checking it in. Practice is a different point, and this paragraph does not use it. The sentence does not repeat sentence 13, does not explain the bridge, and does not date the concert." }),
  mc({ passageId: p3, id: p3 + "-q10", order: 10, anchor: 10, skill: "word-choice", rc: "KLA", correct: "B",
    stem: "Which choice best matches the straightforward tone of the passage?",
    choices: ["NO CHANGE", "finished without a problem", "kind of okay", "totally fine and cool"],
    exp: "The passage is a plain narrative. 'Finished without a problem' matches that tone. The other choices are casual." }),

  mc({ passageId: p4, id: p4 + "-q1", order: 1, anchor: 1, skill: "topic-dev", rc: "POW", correct: "B",
    stem: "Which choice most clearly states the purpose developed in the rest of the passage?",
    choices: [
      "NO CHANGE",
      "The art club painted a courtyard map so new students could find the main doors.",
      "Paint is sold in many colors.",
      "The cafeteria serves lunch at noon."
    ],
    exp: "The later sentences describe the yellow doors, the paths, and new students using the marks. B states that purpose. A is vague. Paint sales and the lunch hour do not govern the paragraph." }),
  mc({ passageId: p4, id: p4 + "-q2", order: 2, anchor: 2, skill: "punctuation", rc: "CSE", correct: "B",
    stem: "Which choice correctly punctuates the courtyard list of the doors, the garden, and the bike racks?",
    choices: ["NO CHANGE", "doors, the garden, and the bike racks", "doors, the garden and, the bike racks", "doors; the garden; and the bike racks"],
    exp: "A series of three places needs commas. NO CHANGE omits them. C puts a comma after 'and.' Semicolons do not join single items in a simple series." }),
  mc({ passageId: p4, id: p4 + "-q3", order: 3, anchor: 3, skill: "sentence-structure", rc: "CSE", correct: "B",
    stem: "Which choice turns the fragment about the red north arrow into a complete sentence?",
    choices: ["NO CHANGE", "The north arrow was red.", "The north arrow, which was red,", "Being the north arrow red."],
    exp: "NO CHANGE is a fragment. C ends with a comma and does not finish the thought before the next sentence. D is not a clause. B is a complete sentence, and 'It showed' can follow it." }),
  mc({ passageId: p4, id: p4 + "-q4", order: 4, anchor: 4, skill: "grammar-usage", rc: "CSE", correct: "B",
    stem: "Which choice agrees with the subject 'labels' on the courtyard map?",
    choices: ["NO CHANGE", "were", "is", "be"],
    exp: "The subject is 'labels,' which is plural, and the painting is in the past. 'Were' fits. 'Was' and 'is' do not. 'Be' is not a finite verb here." }),
  mc({ passageId: p4, id: p4 + "-q5", order: 5, anchor: 5, skill: "grammar-usage", rc: "CSE", correct: "B",
    stem: "Which verb form fits a project that was finished by Friday?",
    choices: ["NO CHANGE", "had painted", "will paint", "paint"],
    exp: "'By Friday' places the painting before that point in a past narrative, so 'had painted' fits. 'Paints' and 'paint' are present. 'Will paint' is future." }),
  mc({ passageId: p4, id: p4 + "-q6", order: 6, anchor: 6, skill: "concision", rc: "KLA", correct: "B",
    stem: "Which choice says once why the courtyard map helped, instead of repeating 'reason' and 'because'?",
    choices: [
      "NO CHANGE",
      "The map helped because",
      "The reason why the map helped was due to the fact that",
      "Why the map helped was because"
    ],
    exp: "'The reason why' and 'because' say the cause twice. B says it once. C and D keep the double wording." }),
  mc({ passageId: p4, id: p4 + "-q7", order: 7, anchor: 7, skill: "org-cohesion", rc: "POW", correct: "B",
    stem: "Which transition fits the relationship between the visible marks and students using them?",
    choices: ["NO CHANGE", "As a result,", "For instance,", "Otherwise,"],
    exp: "Students used the marks because the marks were easy to see. That is a result, not a contrast, an example, or an 'if not.'" }),
  mc({ passageId: p4, id: p4 + "-q8", order: 8, anchor: 8, skill: "sentence-structure", rc: "CSE", diff: 4, correct: "B",
    stem: "Which choice fixes the dangling phrase 'Painted in thick strokes' so the paths, not the students, were painted?",
    choices: [
      "NO CHANGE",
      "Painted in thick strokes, the paths were easy for students to follow.",
      "Painted in thick strokes, the lunch line made the paths.",
      "Painting the students, the paths followed easily."
    ],
    exp: "The thick strokes belong to the paths, not to the students or the lunch line. B makes the paths the subject. D reverses the action." }),
  mc({ passageId: p4, id: p4 + "-q9", order: 9, anchor: 9, skill: "claims-rhetoric", rc: "POW", diff: 4, correct: "B",
    stem: "Which choice best supports the claim that the map helped on the first day of school?",
    choices: [
      "NO CHANGE",
      "On the first day, a dozen new students used the yellow doors to find the office.",
      "Brick is a common building material.",
      "The club owns six brushes."
    ],
    exp: "B shows new students using the map on the day the claim names. The wall's material, a fact about brick, and a brush count do not show that the map helped." }),
  mc({ passageId: p4, id: p4 + "-q10", order: 10, anchor: null, skill: "org-cohesion", rc: "POW", diff: 4, correct: "B",
    stem: "Where should the courtyard sentence about the color legend be placed?",
    choices: ["Where it is now", "After sentence 2", "After sentence 6", "After sentence 9"],
    exp: "Sentence 2 names the three colors. The legend explains those colors, so it belongs next. It currently follows the sentence about washing brushes. Sentences 6 and 9 do not introduce the full color key." })
];
