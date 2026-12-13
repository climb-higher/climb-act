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
    headnote: "Original passage about a county seed library. An underline is the part a question asks about, and the number in front of it is the question number. Bracketed numbers such as [3] are sentence numbers. [Q10] marks the place where that question applies.",
    prov: originalProv({ inspiration: "Original public-library scene. No source passage was used." }),
    text: `[1] The county seed library at the public library opened on a Saturday when the maple trees were just in bud. [2] Volunteers sorted donated packets into three wooden drawers: [[1|herbs, flowers, and vegetables]]. [3] A handwritten notebook [[2|sat on a shelf it was labeled]] with the year and the names of the drawers. [4] By noon, [[3|the number of packets were forty-one]], which was more than the volunteers had expected for a first day.

[5] The library's story had started the previous spring. [6] By the time of the late frost, the planting [[4|already slows]], and several flats of tomatoes never recovered. [7] Neighbors wanted a way to share the plants that had survived. [8] They agreed that borrowers could take seeds if [[5|they]] promised to return a packet the following season. [9] The rule was short enough to fit on a card, and the volunteers wanted every borrower to see it before opening a drawer.

[10] [[6|Agreeing on the wording, the sentence was copied onto a card and taped inside the drawer.]] [11] The card asked each borrower to bring a packet back, to write the date, and [[7|writing down who borrowed what]]. [12] A pencil hung from the drawer on a piece of string so no one had to search for one.

[13] [[8|The pages of the notebook, which were pages, listed]] every loan from that Saturday. [14] Several packets came back unlabeled. [15] [[9|Otherwise,]] the volunteers could not tell which plants had done well. [16] The Monday crew started adding the plant name itself, not only the borrower's name, whenever a label was missing.

[17] The notebook stayed in the top drawer through the summer, and a volunteer checked it every Monday. [18] New borrowers were shown how to sign a line and how to read the drawer labels before they took a packet home. [Q10]`
  },
  {
    id: "cact-v2-en-002",
    sec: "english",
    title: "Night at the Observatory",
    genre: "Informational",
    format: "single",
    formSlot: 3,
    headnote: "Original passage about a public observatory. An underline is the part a question asks about. [Q10] marks the sentence that question asks about.",
    prov: originalProv({ inspiration: "Original public-observatory report. No source passage was used." }),
    text: `[1] The city observatory held a weeknight show for visitors under the public dome. [2] The dome made every whisper [[1|ginormous]]. [3] After the lights [[2|dimmed, visitors looked]] up at a painted winter sky. [4] The presenter pointed to three [[3|stars, the visitors]] repeated their names. [5] Each of the visitors [[4|was]] given a star map before leaving the dome. [6] On a diagram, the presenter traced [[5|Orions]] belt so the outdoor search would have a target. [7] The diagram showed only those three stars, and the presenter asked the visitors to ignore the rest of the painted sky.

[8] [[6|There were some things that happened next.]] [9] The visitors stood in the parking lot and tried to find the same three stars. [10] The parking-lot check went well. [11] [[7|The auditorium seats are blue.]]

[12] [[8|Nevertheless,]] the observatory kept a set of notes for a spring review. [13] The observatory [[9|is currently planning at this point in time]] that review, using the same three stars and the same parking-lot check. [14] The notes name the three stars and the order in which the presenter introduced them. [15] Visitors returned the maps to a labeled box. [Q10]`
  },
  {
    id: "cact-v2-en-003",
    sec: "english",
    title: "The Borrowed Cello",
    genre: "Narrative",
    format: "single",
    formSlot: 4,
    headnote: "Original passage about a city instrument library. An underline is the part a question asks about. [Q9] marks the sentence that question asks about.",
    prov: originalProv({ inspiration: "Original community-orchestra scene. No source passage was used." }),
    text: `[1] Jonah signed a cello out of the city instrument library on Friday afternoon, and the case [[1|was heavier than he expected it to be heavy]]. [2] The loan form said he had to [[2|return it]] on Monday. [3] He carried it to the side door of the hall, where Maya was already waiting with her violin.

[4] When Jonah and Maya reached the stage, the director asked [[3|him]] to trade folders with each other. [5] [[4|Rushing into the wings, the cello nearly slipped from the case.]] [6] He needed to rosin the bow, to check the bridge, and [[5|tightening the fine tuners]]. [7] By the time the curtain rose, Jonah [[6|had tuned]] the C string twice. [8] The solo would follow the [[7|chorus the cello would enter]] four bars later.

[9] During a short pause after the curtain, the bridge slipped. [10] [[8|For example,]] Jonah had to ease it back before the solo started. [11] The director nodded when the pitch settled, and the solo went ahead. [12] Maya waited with her violin until the pitch was steady enough to join.

[13] On Monday Jonah brought the cello back before the desk opened. [14] Jonah had practiced the solo for three weeks. [Q9] [15] The desk assistant checked the case, the bow, and the form, then signed the loan line. [16] The assistant then said the loan was [[10|super chill]].`
  },
  {
    id: "cact-v2-en-004",
    sec: "english",
    title: "A Map of the Park",
    genre: "Informational",
    format: "single",
    formSlot: 5,
    headnote: "Original passage about a parks crew. An underline is the part a question asks about. [Q10] marks the sentence that question asks about.",
    prov: originalProv({ inspiration: "Original parks-crew scene. No source passage was used." }),
    text: `[1] [[1|A map of some kind got made that day.]] [2] The [[2|map, finished on Friday,]] showed the main gate in yellow, the garden in green, and the bike racks in blue. [3] Paths ran from the picnic tables to the gate, the garden, and the bike racks. [4] [[3|The north arrow, which was red.]] [5] It showed which way to stand so the painted marks matched the real paths.

[6] The labels on the map [[4|were]] painted in white. [7] Last Friday the crew [[5|paints]] the last path. [8] [[6|The reason the map helped was because]] the gate was marked in yellow. [9] The yellow marks were easy to see from the picnic tables. [10] [[7|On the other hand,]] visitors used them to find the gate. [11] [[8|The painted paths were wide the visitors could walk side by side.]]

[12] [[9|The wall is made of brick.]] [13] The brushes were washed and stored in the shed after the paint dried. [14] A small legend in the corner explained what each color meant. [Q10] [15] The crew left the map up through the first weekend so the paint would have an audience beyond the painters.`
  }
];

const p1 = "cact-v2-en-001";
const p2 = "cact-v2-en-002";
const p3 = "cact-v2-en-003";
const p4 = "cact-v2-en-004";

export const englishItems = [
  mc({ passageId: p1, id: p1 + "-q1", order: 1, anchor: 1, skill: "punctuation", rc: "CSE", correct: "A",
    stem: "Which choice provides the most effective punctuation for the three drawers?",
    choices: ["NO CHANGE", "herbs flowers and vegetables", "herbs, flowers and, vegetables", "herbs; flowers; and vegetables"],
    exp: "Three single-word items in a series take a comma between them, and the passage already has those commas. Dropping the commas runs the list together. A comma after 'and' splits the conjunction from the last item. Semicolons are for items that already contain commas, not for three single words." }),
  mc({ passageId: p1, id: p1 + "-q2", order: 2, anchor: 2, skill: "sentence-structure", rc: "CSE", correct: "B",
    stem: "Which choice most effectively joins the two ideas about the notebook?",
    choices: ["NO CHANGE", "sat on a shelf and was labeled", "sat on a shelf, it was labeled", "sitting on a shelf it was labeled"],
    exp: "The notebook sat on a shelf and was labeled. 'And' joins those two verbs. The version with no conjunction, and the version that uses only a comma, both run independent clauses together. 'Sitting' leaves the sentence without a finite verb for the notebook." }),
  mc({ passageId: p1, id: p1 + "-q3", order: 3, anchor: 3, skill: "grammar-usage", rc: "CSE", correct: "C",
    stem: "Which choice makes this sentence grammatical?",
    choices: ["NO CHANGE", "the number of packets are forty-one", "the number of packets was forty-one", "the numbers of packets was forty-one"],
    exp: "The subject is 'the number,' which is singular, and the opening day is in the past, so the verb is 'was.' 'Were' and 'are' do not match that subject. 'Numbers' would be plural and would not take 'was.'" }),
  mc({ passageId: p1, id: p1 + "-q4", order: 4, anchor: 4, skill: "grammar-usage", rc: "CSE", correct: "D",
    stem: "Which verb form fits a planting that had slowed before the late frost?",
    choices: ["NO CHANGE", "already slowed", "had already slows", "had already slowed"],
    exp: "'By the time of the late frost' places the slowing earlier than that past moment, so the past perfect 'had already slowed' fits. 'Slows' is present. 'Slowed' without 'had' does not mark the action as finished before the frost. 'Had already slows' mixes a past helper with a present verb." }),
  mc({ passageId: p1, id: p1 + "-q5", order: 5, anchor: 5, skill: "grammar-usage", rc: "CSE", correct: "A",
    stem: "Which pronoun fits the borrowers who take the seeds?",
    choices: ["NO CHANGE", "it", "the packet", "the drawer"],
    exp: "The people who may take seeds are the borrowers, and 'they' matches that plural noun. 'It' is singular. A packet and a drawer cannot be the ones who promise to return a packet." }),
  mc({ passageId: p1, id: p1 + "-q6", order: 6, anchor: 6, skill: "sentence-structure", rc: "CSE", diff: 4, correct: "B",
    stem: "Which choice best completes the sentence that begins 'Agreeing on the wording'?",
    choices: [
      "NO CHANGE",
      "Agreeing on the wording, the volunteers copied the sentence onto a card and taped it inside the drawer.",
      "Agreeing on the wording, the card copied the sentence and taped it inside the drawer.",
      "Agreeing on the wording, the sentence copied itself onto a card inside the drawer."
    ],
    exp: "The people who agreed are the volunteers, so they have to be the subject after the opening phrase. A card and a sentence cannot agree on wording. The original sentence has the same problem: the sentence, not the volunteers, is the subject." }),
  mc({ passageId: p1, id: p1 + "-q7", order: 7, anchor: 7, skill: "sentence-structure", rc: "CSE", correct: "C",
    stem: "Which choice best finishes the list on the card?",
    choices: ["NO CHANGE", "wrote down who borrowed what", "to write down who borrowed what", "who borrowed what written down"],
    exp: "The list is 'to bring,' 'to write,' and a third 'to' phrase. 'To write down' matches. 'Writing' and 'wrote' switch verb forms, and the last choice is not a verb phrase at all." }),
  mc({ passageId: p1, id: p1 + "-q8", order: 8, anchor: 8, skill: "concision", rc: "KLA", correct: "D",
    stem: "Which wording keeps the claim that the pages listed the loans and cuts the empty repetition?",
    choices: [
      "NO CHANGE",
      "The pages of the notebook, being the pages that were there, listed",
      "It was the notebook's pages that were the pages that listed",
      "The notebook's pages listed"
    ],
    exp: "'Which were pages' adds nothing, and the longer versions repeat that empty idea. 'The notebook's pages listed' keeps the claim that the pages recorded the loans." }),
  mc({ passageId: p1, id: p1 + "-q9", order: 9, anchor: 9, skill: "org-cohesion", rc: "POW", correct: "B",
    stem: "Which transition best connects the unlabeled packets to the sentence that follows?",
    choices: ["NO CHANGE", "Consequently,", "For example,", "However,"],
    exp: "Not knowing which plants had done well follows from the missing labels, so 'Consequently' fits. 'Otherwise' means 'if not.' The next sentence is not an example of an unlabeled packet, and it does not contrast with the missing labels." }),
  mc({ passageId: p1, id: p1 + "-q10", order: 10, anchor: null, skill: "topic-dev", rc: "POW", diff: 4, correct: "C",
    stem: "The writer is considering adding this sentence at [Q10]: 'The park already has a greenhouse.' Should the writer add it?",
    choices: [
      "Yes, because it explains how the notebook recorded loans.",
      "Yes, because it states the day the library opened.",
      "No, because the paragraph is about showing borrowers how to use the notebook, and a greenhouse is a different topic.",
      "No, because the sentence repeats sentence 18 word for word."
    ],
    exp: "Sentences 17 and 18 are about the notebook and the instructions for borrowers. A greenhouse does not develop that point. The sentence also does not explain the notebook, does not give opening day, and does not repeat sentence 18." }),

  mc({ passageId: p2, id: p2 + "-q1", order: 1, anchor: 1, skill: "word-choice", rc: "KLA", correct: "D",
    stem: "Which word best fits a plain report about a whisper under the dome?",
    choices: ["NO CHANGE", "enormous", "deafening", "audible"],
    exp: "The report's other sentences are plain, and the point is that a whisper could be heard. 'Audible' says that. 'Ginormous' is slang, 'enormous' describes size rather than sound, and 'deafening' overstates a whisper." }),
  mc({ passageId: p2, id: p2 + "-q2", order: 2, anchor: 2, skill: "punctuation", rc: "CSE", correct: "A",
    stem: "Which choice correctly punctuates the introductory clause 'After the lights dimmed'?",
    choices: ["NO CHANGE", "dimmed visitors looked", "dimmed; visitors looked", "dimmed. Visitors looked"],
    exp: "'After the lights dimmed' has a subject and a verb, so it is an introductory clause, and the comma already in the passage sets it off from 'visitors looked.' A missing comma fuses the clause to the main clause. A semicolon or a period would leave 'After the lights dimmed' as a fragment." }),
  mc({ passageId: p2, id: p2 + "-q3", order: 3, anchor: 3, skill: "sentence-structure", rc: "CSE", correct: "C",
    stem: "Which choice most effectively joins the sentence about the three stars to the sentence about the visitors?",
    choices: ["NO CHANGE", "stars with the visitors", "stars, and the visitors", "stars and, the visitors"],
    exp: "The two independent clauses need a comma and 'and.' A comma alone is a comma splice. 'With the visitors' does not join the clauses, and 'and,' puts the comma after the conjunction." }),
  mc({ passageId: p2, id: p2 + "-q4", order: 4, anchor: 4, skill: "grammar-usage", rc: "CSE", correct: "A",
    stem: "Which choice completes the sentence about the star maps?",
    choices: ["NO CHANGE", "were", "are", "be"],
    exp: "'Each' is singular, and the show is in the past, so 'was' is already right. 'Were' and 'are' do not match. 'Be' does not make a finite verb here." }),
  mc({ passageId: p2, id: p2 + "-q5", order: 5, anchor: 5, skill: "punctuation", rc: "CSE", correct: "D",
    stem: "Which choice correctly forms the name of the star group on the diagram?",
    choices: ["NO CHANGE", "Orions'", "Orion", "Orion's"],
    exp: "The standard name uses the singular possessive, Orion's belt. The passage leaves the apostrophe out. 'Orions'' would mean more than one Orion. 'Orion belt' drops the possessive ending the name uses." }),
  mc({ passageId: p2, id: p2 + "-q6", order: 6, anchor: 6, skill: "topic-dev", rc: "POW", correct: "C",
    stem: "Which choice most effectively introduces the parking-lot sentence that follows?",
    choices: [
      "NO CHANGE",
      "The observatory building is several years old.",
      "The presenter then checked the lesson outdoors.",
      "Orion is a figure from an old story."
    ],
    exp: "Sentence 9 puts the visitors in the parking lot looking for the stars. A sentence about the presenter checking the lesson outdoors leads into that check. 'There were some things that happened next' does not say what happened. The building's age and the name's origin do not set up the outdoor check." }),
  mc({ passageId: p2, id: p2 + "-q7", order: 7, anchor: 7, skill: "claims-rhetoric", rc: "POW", diff: 4, correct: "B",
    stem: "Which choice for sentence 11 best supports the claim that the outdoor check worked?",
    choices: [
      "NO CHANGE",
      "Twenty-eight of the thirty visitors could point to the three stars.",
      "The parking lot has forty painted spaces.",
      "The dome was repainted last summer."
    ],
    exp: "Sentence 11 follows the parking-lot check in sentence 10. A count of visitors who could find the stars supports the claim that the check worked. Seat color, the number of parking spaces, and a paint job do not show that the visitors found the stars." }),
  mc({ passageId: p2, id: p2 + "-q8", order: 8, anchor: 8, skill: "org-cohesion", rc: "POW", correct: "D",
    stem: "Which transition best links the outdoor check to the decision to keep notes?",
    choices: ["NO CHANGE", "For example,", "Otherwise,", "Afterward,"],
    exp: "The notes come after a check that has already happened, so 'Afterward' fits the time order. 'Nevertheless' signals a contrast the paragraph does not make. Keeping notes is not an example of the check, and 'otherwise' means 'if not.'" }),
  mc({ passageId: p2, id: p2 + "-q9", order: 9, anchor: 9, skill: "concision", rc: "KLA", correct: "C",
    stem: "Which wording says once that the observatory is planning the spring review?",
    choices: ["NO CHANGE", "is currently at this time planning", "is planning", "plans at the present moment in a current way"],
    exp: "'Currently' and 'at this point in time' repeat what 'is planning' already says. 'Is planning' says it once. The other choices keep the extra time words." }),
  mc({ passageId: p2, id: p2 + "-q10", order: 10, anchor: null, skill: "org-cohesion", rc: "POW", diff: 4, correct: "B",
    stem: "For the sake of logic and coherence, where should sentence 15, the sentence marked [Q10], be placed?",
    choices: ["Where it is now", "After sentence 11", "After sentence 1", "After sentence 5"],
    exp: "Sentence 15 returns the maps. Sentences 10 and 11 are the outdoor check and the count of visitors who found the stars, and sentence 12 begins the notes for a later review. The return belongs after sentence 11, with the check, not between sentence 10 and its evidence, and not after the review notes. Sentences 1 and 5 come before the visitors have finished using the maps." }),

  mc({ passageId: p3, id: p3 + "-q1", order: 1, anchor: 1, skill: "concision", rc: "KLA", correct: "C",
    stem: "Which wording keeps the comparison and drops the repeated idea of weight?",
    choices: [
      "NO CHANGE",
      "was heavier than he expected it to be in terms of its weight",
      "was heavier than he expected",
      "was, in its weight, heavier than the weight he expected"
    ],
    exp: "'Heavier' already names the comparison. 'Was heavier than he expected' keeps it. The other choices say weight a second time." }),
  mc({ passageId: p3, id: p3 + "-q2", order: 2, anchor: 2, skill: "concision", rc: "KLA", correct: "A",
    stem: "Which wording says the Monday requirement once?",
    choices: ["NO CHANGE", "return it back", "return it back again", "return it again"],
    exp: "'Return' already means give something back. The passage says that once. 'Back' and 'again' repeat the same idea on a first return." }),
  mc({ passageId: p3, id: p3 + "-q3", order: 3, anchor: 3, skill: "grammar-usage", rc: "CSE", correct: "D",
    stem: "Which choice is most grammatically accurate?",
    choices: ["NO CHANGE", "it", "himself", "them"],
    exp: "The director asked Jonah and Maya, the two people who would trade folders with each other. 'Them' matches that pair. 'Him' and 'himself' are singular, so they cannot trade with each other. 'It' does not point to the musicians." }),
  mc({ passageId: p3, id: p3 + "-q4", order: 4, anchor: 4, skill: "sentence-structure", rc: "CSE", diff: 4, correct: "B",
    stem: "Which choice best completes the idea that begins 'Rushing into the wings'?",
    choices: [
      "NO CHANGE",
      "Rushing into the wings, Jonah felt the cello nearly slip from the case.",
      "Rushing into the wings, the case nearly slipped from Jonah's hand.",
      "The cello rushed into the wings and nearly slipped from the case."
    ],
    exp: "The person rushing is Jonah, so Jonah has to be the subject. A cello and a case do not rush into the wings. The last choice changes the action so that the cello, not Jonah, is rushing." }),
  mc({ passageId: p3, id: p3 + "-q5", order: 5, anchor: 5, skill: "sentence-structure", rc: "CSE", correct: "D",
    stem: "Which choice best finishes Jonah's list of tasks?",
    choices: ["NO CHANGE", "tightened the fine tuners", "tight the fine tuners", "to tighten the fine tuners"],
    exp: "The list is 'to rosin,' 'to check,' and a third 'to' verb. 'To tighten' matches. 'Tightening' and 'tightened' change the form, and 'tight' is not the verb the list is using." }),
  mc({ passageId: p3, id: p3 + "-q6", order: 6, anchor: 6, skill: "grammar-usage", rc: "CSE", correct: "A",
    stem: "Which verb form fits an action finished before the curtain rose?",
    choices: ["NO CHANGE", "tunes", "will tune", "tune"],
    exp: "The tuning finished before the curtain rose, and the story is in the past, so 'had tuned' is already right. 'Tunes' and 'tune' are present. 'Will tune' places the tuning in the future." }),
  mc({ passageId: p3, id: p3 + "-q7", order: 7, anchor: 7, skill: "punctuation", rc: "CSE", correct: "C",
    stem: "Which choice most effectively joins the clause about the chorus to the clause about the entrance?",
    choices: [
      "NO CHANGE",
      "chorus, the cello would enter",
      "chorus, and the cello would enter",
      "chorus the cello entering"
    ],
    exp: "The two clauses need a comma and a conjunction. 'Chorus, and the cello would enter' supplies both. The original fuses the clauses. A comma without 'and' is a comma splice. 'Entering' leaves a phrase where the second clause should be." }),
  mc({ passageId: p3, id: p3 + "-q8", order: 8, anchor: 8, skill: "org-cohesion", rc: "POW", correct: "D",
    stem: "Which transition best links the slipped bridge to Jonah's next action?",
    choices: ["NO CHANGE", "Otherwise,", "Similarly,", "Then,"],
    exp: "Easing the bridge back is the next action after the slip, so 'Then' fits. 'For example' would introduce an instance of the slip, not the repair. 'Otherwise' and 'similarly' do not name that sequence." }),
  mc({ passageId: p3, id: p3 + "-q9", order: 9, anchor: null, skill: "topic-dev", rc: "POW", diff: 4, correct: "C",
    stem: "The writer is considering deleting sentence 14, the sentence marked [Q9]. Should the writer delete it?",
    choices: [
      "No, because it explains why the bridge slipped during the pause.",
      "No, because it gives the date of the concert.",
      "Yes, because it interrupts the account of returning the cello with a detail about practicing.",
      "Yes, because it repeats sentence 12 word for word."
    ],
    exp: "Sentences 13 and 15 are about bringing the cello back and checking it in. The practice detail interrupts that account and is not used again. The sentence does not repeat sentence 12, does not explain the bridge, and does not date the concert." }),
  mc({ passageId: p3, id: p3 + "-q10", order: 10, anchor: 10, skill: "word-choice", rc: "KLA", correct: "B",
    stem: "Which choice best matches the plain narrative voice of the passage?",
    choices: ["NO CHANGE", "closed in good order", "all wrapped up", "pretty much done"],
    exp: "The passage is a plain narrative. 'Closed in good order' matches that voice for a finished loan. 'Super chill,' 'all wrapped up,' and 'pretty much done' are casual in a way the rest of the passage is not." }),

  mc({ passageId: p4, id: p4 + "-q1", order: 1, anchor: 1, skill: "topic-dev", rc: "POW", correct: "C",
    stem: "Which choice most clearly states the purpose the rest of the passage develops?",
    choices: [
      "NO CHANGE",
      "The shed stores extra cans of paint.",
      "The parks crew painted a trail map so visitors could find the main gate.",
      "Lunch is served at noon beside the park office."
    ],
    exp: "The later sentences describe the colored marks, the paths, and visitors using those marks to find the gate. The opening should state that purpose. 'A map of some kind got made' does not say why. Stored paint and the lunch hour do not govern the paragraph." }),
  mc({ passageId: p4, id: p4 + "-q2", order: 2, anchor: 2, skill: "punctuation", rc: "CSE", correct: "A",
    stem: "Which choice provides the most effective punctuation for the phrase about Friday?",
    choices: ["NO CHANGE", "map finished on Friday", "map, finished on Friday;", "map, finished on Friday"],
    exp: "'Finished on Friday' adds information about the map, and commas on both sides set the phrase off. 'map finished on Friday' drops both commas and runs the phrase into the verb. 'map, finished on Friday;' swaps the closing comma for a semicolon and splits the sentence. 'map, finished on Friday' opens the phrase and never closes it." }),
  mc({ passageId: p4, id: p4 + "-q3", order: 3, anchor: 3, skill: "sentence-structure", rc: "CSE", correct: "B",
    stem: "Which choice makes a complete sentence about the north arrow?",
    choices: ["NO CHANGE", "The north arrow was red.", "The north arrow, which was red,", "Being the north arrow red."],
    exp: "The original is a fragment: it has no finite verb of its own. 'The north arrow was red' is a complete sentence, and 'It showed' can follow it. The version that ends with a comma does not finish the thought. 'Being the north arrow red' is not a clause." }),
  mc({ passageId: p4, id: p4 + "-q4", order: 4, anchor: 4, skill: "grammar-usage", rc: "CSE", correct: "A",
    stem: "Which choice completes the sentence about the labels?",
    choices: ["NO CHANGE", "was", "is", "be"],
    exp: "The subject is 'labels,' which is plural, and the painting is in the past, so 'were' is already right. 'Was' and 'is' do not match the plural subject. 'Be' is not a finite verb here." }),
  mc({ passageId: p4, id: p4 + "-q5", order: 5, anchor: 5, skill: "grammar-usage", rc: "CSE", correct: "D",
    stem: "Which verb form fits a path the crew finished last Friday?",
    choices: ["NO CHANGE", "will paint", "paint", "painted"],
    exp: "'Last Friday' places the work in the past, so 'painted' fits. 'Paints' and 'paint' are present. 'Will paint' places a finished Friday in the future." }),
  mc({ passageId: p4, id: p4 + "-q6", order: 6, anchor: 6, skill: "concision", rc: "KLA", correct: "B",
    stem: "Which wording says once why the map helped?",
    choices: [
      "NO CHANGE",
      "The map helped because",
      "The reason why the map helped was due to the fact that",
      "Why the map helped was because"
    ],
    exp: "'The reason' and 'because' say the cause twice. 'The map helped because' says it once. The longer choices keep both cause words." }),
  mc({ passageId: p4, id: p4 + "-q7", order: 7, anchor: 7, skill: "org-cohesion", rc: "POW", correct: "C",
    stem: "Which transition best links the visible marks to visitors using them?",
    choices: ["NO CHANGE", "For instance,", "Therefore,", "Otherwise,"],
    exp: "Visitors used the marks because the marks were easy to see. That is a result, so 'Therefore' fits. 'On the other hand' signals a contrast. The next sentence is not an example of the marks, and 'otherwise' means 'if not.'" }),
  mc({ passageId: p4, id: p4 + "-q8", order: 8, anchor: 8, skill: "sentence-structure", rc: "CSE", diff: 4, correct: "D",
    stem: "Which choice most effectively joins the two statements about the paths?",
    choices: [
      "NO CHANGE",
      "The painted paths were wide, the visitors could walk side by side.",
      "The painted paths were wide; and the visitors could walk side by side.",
      "The painted paths were wide, so the visitors could walk side by side."
    ],
    exp: "The two statements need a boundary and a connecting word. A comma plus 'so' joins the wide paths to walking side by side. The original fuses the clauses. A comma with no connecting word is a comma splice. A semicolon followed by 'and' uses both a semicolon and a coordinating conjunction." }),
  mc({ passageId: p4, id: p4 + "-q9", order: 9, anchor: 9, skill: "claims-rhetoric", rc: "POW", diff: 4, correct: "B",
    stem: "Which choice best supports the claim that the map helped on the first weekend?",
    choices: [
      "NO CHANGE",
      "On the first weekend, a dozen visitors followed the yellow marks to the main gate.",
      "The crew owns six brushes.",
      "Brick is a common building material."
    ],
    exp: "The claim is that the map helped visitors on the first weekend. A dozen visitors following the yellow marks to the gate that weekend supports it. The wall's material, a general fact about brick, and a brush count do not show that anyone used the map." }),
  mc({ passageId: p4, id: p4 + "-q10", order: 10, anchor: null, skill: "org-cohesion", rc: "POW", diff: 4, correct: "C",
    stem: "Where does sentence 14, the color-legend sentence marked [Q10], belong?",
    choices: ["Where it is now", "After sentence 7", "After sentence 2", "After sentence 10"],
    exp: "Sentence 2 names the three colors. Sentence 14, the legend, explains those colors, so it belongs immediately after sentence 2. It currently follows the sentence about washing brushes. Sentences 7 and 10 do not introduce the full color key." })
];
