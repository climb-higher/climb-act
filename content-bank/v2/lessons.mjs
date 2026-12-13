/** Short lessons for the Reading and English skills used in content v2. Examples are original. */

function lesson(skill, title, one, blocks) {
  return { skill, title, one, blocks };
}

const hint = (p) => ({ details: true, summary: "Hint", p });

export const lessons = {
  "central-ideas": lesson("central-ideas", "Central Ideas", "The main idea covers the whole passage, not one vivid sentence.", [
    { h: "Worked example", p: "A paragraph says a town opened a rink, then says skaters came, shops stayed open later, and the bus added a stop. The main idea is that the rink changed more than the ice. 'The bus added a stop' is only one piece." },
    hint("Cross out a choice that is true but covers only a detail, and a choice that the passage never says."),
    { h: "A common miss", p: "A true detail is not the main idea. If the rest of the passage would still make sense without that sentence, the sentence is probably support, not the center." }
  ]),
  "close-reading": lesson("close-reading", "Close Reading", "A detail answer is stated. An inference is one step past what is stated, and no further.", [
    { h: "Worked example", p: "The text says Lea put her ticket in her pocket and walked past the open gate. It does not say she was late. You can infer she chose not to go in. You cannot infer that the show was canceled." },
    hint("Point to the sentence that backs your choice. If you need two extra facts the passage never gives, the choice is too far."),
    { h: "A common miss", p: "An inference can use two sentences together. It cannot add a motive, a number, or a result that the passage does not support." }
  ]),
  "words-in-context": lesson("words-in-context", "Words in Context", "The passage decides the meaning, even when a word has another meaning you know.", [
    { h: "Worked example", p: "In 'the plan still has some give,' give means room to change. It does not mean a gift, and it does not mean the plan is generous." },
    hint("Swap your choice into the sentence. If the sentence stops making sense, pick again."),
    { h: "A common miss", p: "The most familiar definition is often the trap. Use the nearby words, not the definition you met first." }
  ]),
  "purpose-pov": lesson("purpose-pov", "Purpose and Point of View", "Ask what the sentence is doing in the paragraph, not only what it says.", [
    { h: "Worked example", p: "A review says a film is funny, then mentions that the tickets cost very little. If the next sentences stay on the jokes, the price is there to note a second fact, not to prove the film is funny." },
    hint("Name the job: example, contrast, limit, or reason. Then see which choice names that job."),
    { h: "A common miss", p: "Tone is the attitude of the writing. A serious passage can mention a small detail without becoming comic, and a careful passage can report a result without calling it certain." }
  ]),
  "relationships": lesson("relationships", "Relationships", "Structure is the order of the moves. Function is the job of one move inside that order.", [
    { h: "Worked example", p: "A passage describes a rule, gives two numbers, and then says the numbers cover only one month. Its structure is claim, evidence, limit. The last sentence's function is to limit the claim, not to add a third number." },
    hint("Retell the passage in three beats. The choice that matches those beats is the structure answer."),
    { h: "A common miss", p: "A choice can sound like a smart essay shape and still not match this passage. Match the order you read, not an order you wish the writer had used." }
  ]),
  "arguments": lesson("arguments", "Arguments", "A supporting detail has to be about the claim in the question, not merely about the same topic.", [
    { h: "Worked example", p: "Claim: the morning bus got faster. A count of 22 minutes falling to 14 is support. A sentence about the color of the bus is on topic and still does not support that claim." },
    hint("For two passages, write each author's request in a few words. Agreement is the overlap. The difference is the part that does not overlap."),
    { h: "A common miss", p: "On a paired passage, 'both would agree' must be true of each passage. A fact that appears in only one of them is not a shared claim." }
  ]),
  "topic-dev": lesson("topic-dev", "Topic Development", "Keep the sentence that does the paragraph's job, and cut the sentence that starts a different job.", [
    { h: "Worked example", p: "A paragraph explains how to sign a notebook. 'The middle school has a garden' may be true and still does not help a reader learn how to sign. Leave it out." },
    hint("Read the sentences before and after the bracket. The right addition, or the right deletion, has to fit that neighborhood."),
    { h: "A common miss", p: "A sentence can be interesting and still be the wrong sentence. Judge the job, not whether the fact sounds nice." }
  ]),
  "org-cohesion": lesson("org-cohesion", "Organization and Cohesion", "A transition names the relationship that is already there. Placement puts a sentence next to the idea it continues.", [
    { h: "Worked example", p: "The labels were missing. As a result, no one knew which plant had grown. 'However' would promise a contrast. 'For example' would promise an instance. Neither is the relationship on the page." },
    hint("Cover the transition and say 'and then what?' If you hear a result, a contrast, or an example, pick that word."),
    { h: "A common miss", p: "When a question asks where a sentence should move, check what the sentence needs to have already happened. A map legend cannot explain colors the passage has not named yet." }
  ]),
  "claims-rhetoric": lesson("claims-rhetoric", "Claims", "Support is a fact that would make the claim more believable. A nearby fact about the same place is not automatically support.", [
    { h: "Worked example", p: "Claim: the lesson worked. 'Twenty-eight students could find the stars' supports it. 'The seats are blue' is a fact about the room and not about the lesson." },
    hint("Underline the claim in the question. Then ask which choice a doubtful reader would accept as evidence."),
    { h: "A common miss", p: "A true sentence can still be the wrong choice. Truth is not the same as relevance to the claim you were given." }
  ]),
  "word-choice": lesson("word-choice", "Word Choice and Tone", "Match the voice the rest of the passage already uses.", [
    { h: "Worked example", p: "A plain report says the dome made every whisper overwhelming. 'Ginormous' and 'super enormous' break that voice, even if a reader can guess the size." },
    hint("Read the choice in the sentence out loud. If it sounds like a different kind of writing, it does not match."),
    { h: "A common miss", p: "The most casual choice is not more precise just because it is familiar. Precision here includes tone." }
  ]),
  "concision": lesson("concision", "Concision", "Cut words that repeat the meaning you already have. Do not cut a limit or a fact.", [
    { h: "Worked example", p: "'Return it back again' says return three times. 'Return it' is enough. 'Heavier than he expected it to be heavy' says the weight twice. 'Heavier than he expected' keeps the comparison." },
    hint("If you delete the extra words and the sentence still makes the same claim, the short version is the one."),
    { h: "A common miss", p: "Shorter is not better when the short choice drops a condition the sentence needs. Concision removes repetition, not information." }
  ]),
  "sentence-structure": lesson("sentence-structure", "Sentence Structure", "One complete idea, a clear subject for an opening phrase, and a list that stays in one pattern.", [
    { h: "Worked example", p: "'Rushing into the wings, the cello slipped' says the cello was rushing. Name the person: 'Rushing into the wings, Jonah felt the cello slip.' A list that starts 'to rosin, to check' has to finish with 'to tighten,' not 'tightening.'" },
    hint("For a modifier at the front, ask who is doing that action. That person or thing should come right after the comma."),
    { h: "A common miss", p: "A comma by itself does not join two sentences. If both sides have a subject and a verb, you need a conjunction or a real sentence boundary, and not both a period and a semicolon as if they were the same fix." }
  ]),
  punctuation: lesson("punctuation", "Punctuation", "Use the mark that matches the grammar, not the pause you hear.", [
    { h: "Worked example", p: "'After the lights dimmed students looked up' needs a comma after the introductory phrase. A period there would strand 'After the lights dimmed' as a fragment. A semicolon would too." },
    hint("Find the subject and verb of the main clause. Then see whether the words before them are only an introduction."),
    { h: "A common miss", p: "A series of three simple items takes commas. Semicolons are for items that already contain commas, not for 'doors, garden, and racks.'" }
  ]),
  "grammar-usage": lesson("grammar-usage", "Grammar and Usage", "Match the real subject, the real time, and the real number of people.", [
    { h: "Worked example", p: "'The number of packets' is singular, so it 'was forty-one,' even though packets is plural. 'Each of the students' is singular too. 'By the time the curtain rose' puts the earlier action in the past perfect: 'had tuned.'" },
    hint("Ignore the words in the 'of' phrase for a moment. The noun before 'of' is often the subject that has to agree."),
    { h: "A common miss", p: "A pronoun has to match the noun the sentence already committed to. If the sentence says 'they had brought' two instruments, the people asked to tune them are 'them,' not 'him.'" }
  ])
};
