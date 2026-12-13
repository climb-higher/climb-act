/** Original and public-domain Reading units for content v2. Questions are original. */

const AUTHOR = "Climb ACT content team (drafted for content v2 on Dec 13 2026; human blind-solve still required)";

export function originalProv(extra) {
  return Object.assign({
    origin: "original",
    source_title: "Original passage",
    author: AUTHOR,
    source_url: null,
    license: "CC BY 4.0",
    license_url: "https://creativecommons.org/licenses/by/4.0/",
    retrieved: null,
    use: "original",
    changes: "n/a",
    attribution: "Climb ACT original passage, CC BY 4.0.",
    inspiration: "Written for Climb ACT practice. No published passage was copied or closely paraphrased.",
    item_author: AUTHOR,
    item_license: "CC BY 4.0",
    item_license_url: "https://creativecommons.org/licenses/by/4.0/",
    created: "2026-12-13",
    reviewer: "",
    reviewed: "",
    review_status: "draft-needs-human-blind-solve"
  }, extra || {});
}

function itemProv(spec) {
  if (spec.prov) return originalProv(spec.prov);
  let passage = null;
  for (const candidate of readingPassages) {
    if (candidate.id === spec.passageId) passage = candidate;
  }
  const base = passage && passage.prov;
  if (base && base.use && base.use !== "original") {
    return Object.assign({}, base, {
      item_author: AUTHOR,
      item_license: "CC BY 4.0",
      item_license_url: "https://creativecommons.org/licenses/by/4.0/",
      question_author: AUTHOR,
      review_status: "draft-needs-human-blind-solve",
      reviewer: "",
      reviewed: "",
      created: "2026-12-13"
    });
  }
  return originalProv();
}

function mc(spec) {
  return {
    id: spec.id,
    sec: spec.sec || "reading",
    skill: spec.skill,
    rc: spec.rc,
    diff: spec.diff || 3,
    type: "mc",
    passageId: spec.passageId,
    order: spec.order,
    stem: spec.stem,
    options: ["A", "B", "C", "D"].map((k, i) => ({ k, t: spec.choices[i] })),
    correct: spec.correct,
    exp: spec.exp,
    src: "cact-v2",
    scored: spec.status === "held-out" ? false : true,
    status: spec.status || "enabled",
    prov: itemProv(spec)
  };
}

export const readingPassages = [
  {
    id: "cact-v2-rd-lit-001",
    sec: "reading",
    title: "Salt on the Window",
    genre: "Literary narrative",
    format: "single",
    formSlot: 5,
    headnote: "Original short story written for Climb ACT practice. Adele helps at her aunt's bait shop on a lake that freezes early.",
    prov: originalProv({ inspiration: "Original scene. Not based on a published story." }),
    text: `Salt from the trucks on the highway had dried in a pale film on the shop window. Adele wiped the counter of the bait shop and watched the lake through that film as the water went the color of a tin roof. Her aunt Marisol was in the back room, feeding ice into the cooler that kept the minnows. The four o'clock bus would stop at the end of the gravel lane in twenty minutes. Adele's fare, two dollars in quarters, sat in the pocket of her coat on the stool. She did not pick the coat up.

On the shelf under the register was the notebook her uncle had kept for eleven winters. Each page was a date, a place on the lake, and a thickness of ice written in inches. The early pages were in his small, squared hand. Adele had read them so often that she could see the January entries without turning to them: four inches at the point, six off the weed bed, eight where the old channel ran dark under the snow.

The change came on the page for October 2. The date was still his. The numbers after it were not. The letters leaned the way her aunt's letters leaned when she wrote the shop's orders, and the pencil pressed harder. From that page to the end of the book, the measurements continued, careful and regular, in the new hand. Nobody had said that the notebook had changed hands. Adele had not asked.

She slid the book back into the drawer when she heard the ice machine start. Her aunt came out shaking water off her wrists and asked whether the delivery of wax worms had been counted. Adele said it had. She did not mention the notebook.

The bus turned at the highway and came down the lane with its lights already on. Adele stood at the shop window until it stopped, waited, and pulled away. The quarters stayed in the coat. She took the notebook, a hand auger, and the long screwdriver her uncle had used to feel for soft ice, and she went out by the side door so the bell would not ring.

At the point, the ice looked solid, a pale lid on the water. The notebook's last page, written the week before in the leaning hand, said the ice there was five inches at sunrise and thinner by an inch after noon. The sun was already down behind the pines. Adele knelt at the point and set the auger. The ice gave a dry tick, then a softer one. She stopped, the way the notebook said to stop if the second sound came too soon, and she wrote four inches in the margin beside the point, in her own handwriting. She did not cross out the five.

Walking back, she kept to the dark seam the page had named. Seam, in the notebook, meant the line where the autumn ice met the ice that formed later. She could see it only because the light was still flat. When the shop's porch light came on, she closed the book. Her aunt would ask where she had been. Adele practiced an answer about the minnow cooler and knew, even as she practiced it, that the answer would not be the truth.`
  },
  {
    id: "cact-v2-rd-ssc-001",
    sec: "reading",
    title: "The Later Bell",
    genre: "Social science",
    format: "single",
    formSlot: 6,
    headnote: "Original passage. Linnet County, Red Oak High, and every figure below were invented for practice. This is not a published study.",
    prov: originalProv({ inspiration: "Fictional school-schedule scenario and invented figures. No study was copied." }),
    text: `Linnet County changed the first bell at three of its four high schools from 7:40 a.m. to 8:25 a.m. The fourth school, Red Oak, kept the 7:40 bell because its buses also carried middle-school students and the routes could not be split that year. The school board asked its own staff, not an outside journal, to compare one semester before the change with one semester after it.

At the three later-start schools, the share of students absent from first period fell from 11 percent to 7 percent. Red Oak's first-period absence rate stayed at 12 percent. Average first-period grades at the three schools rose from 78 to 81. Red Oak's average stayed at 77. In a board survey, 64 percent of students at the later-start schools said they were sleeping more on school nights, and 21 percent said an after-school job was harder to reach on time.

A board member who voted no argued that sports practices were losing daylight. The staff report does not measure practices. It does say that the three-point grade rise is modest next to the drop in absences, and that Red Oak is an imperfect comparison: the school was not chosen by lot. It kept the early bell because of the buses.

The staff also noted a separate tally: students who arrived during the first few minutes of class but were still marked present for the day. That tally is not the absence rate above, and the report does not turn it into a grade. It is there so a reader will not treat "present" as "on time."

The report's last page is careful about what the numbers cannot do. One semester cannot show whether the grade change will last, and a survey about sleep is not a record of hours slept. What the figures do show is narrower. After the bell moved, fewer students missed first period at the schools that made the change, and the school that did not make the change did not see that drop.`
  },
  {
    id: "cact-v2-rd-hum-001",
    sec: "reading",
    title: "The Second State",
    genre: "Humanities",
    format: "single",
    formSlot: 7,
    headnote: "Original essay written for Climb ACT practice, about a student learning what printmakers mean by a second state.",
    prov: originalProv({ inspiration: "Original essay about a general printmaking practice. No catalog or critic was quoted." }),
    text: `Nia had carved the block twice already, and she still called the first proof a mistake. The window in the little house was a solid black rectangle. She had meant to leave a white bar for a sill and had forgotten it, so she cut the black away, inked the block again, and pulled a second sheet. The window was now a gap. She wrote "fixed" in the margin and brought both sheets to class.

Ms. Pell laid the two proofs side by side and did not pick up a pencil. "The first one is a state," she said, "not a draft you failed." In printmaking, a state is a recorded stage of the block. An artist can print the block, carve more, and print again. Each printing is kept. The second state is not an apology for the first. It is a new decision that happens to begin where the old one stopped.

Nia had been using the word wrong. She heard "state" the way a teacher uses it for a draft: something unfinished, waiting to be corrected. On the studio wall, though, a label under two small landscapes used the word the other way. The label, written by the school gallery, said the artist had printed the darker sheet, then cut a road out of the foreground and printed the lighter one. Visitors were asked to look at both, not to guess which one the artist would have thrown away.

What bothered Nia was not the lesson but the margin note she had already written. "Fixed" treated the black window as an error and the open window as the truth. Ms. Pell asked her which sheet she would hang if she were not allowed to explain the order. Nia said the second, then stopped. The first sheet held the house as a closed shape. It was heavier, and the path to the door was harder to find. She had liked that weight on the day she printed it. She had only stopped liking it after she decided the sill was missing.

She went back to the table and crossed out "fixed." Under it she wrote the date and the words "second state," and she left the first proof in the folder instead of the recycling bin. The block could still be carved again. The point of the afternoon was that carving it again would make a third state, not a confession.`
  },
  {
    id: "cact-v2-rd-nsc-001",
    sec: "reading",
    title: "Understanding Plate Motions (excerpt)",
    genre: "Natural science",
    format: "single",
    formSlot: 8,
    headnote: "Excerpt from W. Jacquelyne Kious and Robert I. Tilling, This Dynamic Earth: The Story of Plate Tectonics (U.S. Geological Survey, 1996), section \"Understanding plate motions.\" Figure captions are omitted. A break where paragraphs were left out is marked [. . .]. No wording inside the paragraphs was changed.",
    prov: {
      origin: "us-government-work",
      source_title: "This Dynamic Earth: The Story of Plate Tectonics, section Understanding plate motions (USGS, 1996)",
      author: "W. Jacquelyne Kious and Robert I. Tilling, U.S. Geological Survey",
      source_url: "https://pubs.usgs.gov/gip/dynamic/understanding.html",
      license: "U.S. public domain (USGS-authored information; 17 U.S.C. 105)",
      license_url: "https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits",
      retrieved: "2026-12-13",
      use: "verbatim-excerpt",
      changes: "Consecutive prose paragraphs from the divergent-boundary section, then the opening of the convergent-boundary section, then the Pacific-trench paragraph. Figure captions, image links, and intervening paragraphs omitted; omissions marked [. . .]. No wording inside the kept paragraphs was changed. Headnote written by Climb ACT.",
      attribution: "Kious, W.J., and Tilling, R.I., This Dynamic Earth: The Story of Plate Tectonics, U.S. Geological Survey, 1996. U.S. public domain.",
      inspiration: "",
      item_author: AUTHOR,
      item_license: "CC BY 4.0",
      item_license_url: "https://creativecommons.org/licenses/by/4.0/",
      created: "2026-12-13",
      reviewer: "",
      reviewed: "",
      review_status: "draft-needs-human-blind-solve"
    },
    text: `Divergent boundaries occur along spreading centers where plates are moving apart and new crust is created by magma pushing up from the mantle. Picture two giant conveyor belts, facing each other but slowly moving in opposite directions as they transport newly formed oceanic crust away from the ridge crest.

Perhaps the best known of the divergent boundaries is the Mid-Atlantic Ridge. This submerged mountain range, which extends from the Arctic Ocean to beyond the southern tip of Africa, is but one segment of the global mid-ocean ridge system that encircles the Earth. The rate of spreading along the Mid-Atlantic Ridge averages about 2.5 centimeters per year (cm/yr), or 25 km in a million years. This rate may seem slow by human standards, but because this process has been going on for millions of years, it has resulted in plate movement of thousands of kilometers. Seafloor spreading over the past 100 to 200 million years has caused the Atlantic Ocean to grow from a tiny inlet of water between the continents of Europe, Africa, and the Americas into the vast ocean that exists today.

The volcanic country of Iceland, which straddles the Mid-Atlantic Ridge, offers scientists a natural laboratory for studying on land the processes also occurring along the submerged parts of a spreading ridge. Iceland is splitting along the spreading center between the North American and Eurasian Plates, as North America moves westward relative to Eurasia.

The consequences of plate movement are easy to see around Krafla Volcano, in the northeastern part of Iceland. Here, existing ground cracks have widened and new ones appear every few months. From 1975 to 1984, numerous episodes of rifting (surface cracking) took place along the Krafla fissure zone. Some of these rifting events were accompanied by volcanic activity; the ground would gradually rise 1-2 m before abruptly dropping, signalling an impending eruption. Between 1975 and 1984, the displacements caused by rifting totalled about 7 m.

In East Africa, spreading processes have already torn Saudi Arabia away from the rest of the African continent, forming the Red Sea. The actively splitting African Plate and the Arabian Plate meet in what geologists call a triple junction, where the Red Sea meets the Gulf of Aden. A new spreading center may be developing under Africa along the East African Rift Zone. When the continental crust stretches beyond its limits, tension cracks begin to appear on the Earth's surface. Magma rises and squeezes through the widening cracks, sometimes to erupt and form volcanoes. The rising magma, whether or not it erupts, puts more pressure on the crust to produce additional fractures and, ultimately, the rift zone.

East Africa may be the site of the Earth's next major ocean. Plate interactions in the region provide scientists an opportunity to study first hand how the Atlantic may have begun to form about 200 million years ago. Geologists believe that, if spreading continues, the three plates that meet at the edge of the present-day African continent will separate completely, allowing the Indian Ocean to flood the area and making the easternmost corner of Africa (the Horn of Africa) a large island.

[. . .]

The size of the Earth has not changed significantly during the past 600 million years, and very likely not since shortly after its formation 4.6 billion years ago. The Earth's unchanging size implies that the crust must be destroyed at about the same rate as it is being created, as Harry Hess surmised. Such destruction (recycling) of crust takes place along convergent boundaries where plates are moving toward each other, and sometimes one plate sinks (is subducted) under another. The location where sinking of a plate occurs is called a subduction zone.

[. . .]

If by magic we could pull a plug and drain the Pacific Ocean, we would see a most amazing sight -- a number of long narrow, curving trenches thousands of kilometers long and 8 to 10 km deep cutting into the ocean floor. Trenches are the deepest parts of the ocean floor and are created by subduction.`
  },
  {
    id: "cact-v2-rd-pair-001",
    sec: "reading",
    title: "Harbor Street (paired passages)",
    genre: "Social science",
    format: "paired",
    formSlot: 9,
    headnote: "Passage A and Passage B are original passages written for Climb ACT practice. Both discuss one curb lane on a fictional street called Harbor Street. The counts were invented for these passages.",
    prov: originalProv({ source_title: "Original paired passages", inspiration: "Original pair about a curb lane. Not based on a published debate." }),
    text: `Passage A

Harbor Street's morning bus, the number 12, used to take 22 minutes to go from the high school to the train station. For six weeks last fall the city painted the curb lane red from 7:00 a.m. to 7:00 p.m. and let only buses use it. In the city's own counts, the same trip fell to 14 minutes at 8:00 a.m. I work in the transit office, and I think the lane should stay in place all day. Midday buses still bunch when a delivery truck stops in the curb lane, and a rider who is not traveling at 8:00 a.m. is still a rider.

Shop owners on the block lost two loading spaces. That cost is real. I am not asking the shops to give up deliveries. The alley behind the block is already a city alley, and deliveries can use it between 9:00 a.m. and 4:00 p.m., which is when most of the shops receive stock. Keeping the red lane only in the early morning would protect the trip we measured and give the curb back for the rest of the day. It would also give back the bunching we are trying to stop. The 14-minute trip is worth protecting at noon as well as at eight.

Passage B

The morning gain on the number 12 is real, and I am not arguing with the city's six-week count. I am arguing about the hours. A bus lane that runs from 7:00 a.m. to 9:00 a.m. would keep the trip that was actually measured. An all-day red lane spends that same curb on buses at hours when the city has not shown a 22-minute delay.

Harbor Street is also the flat route from the high school to the public library. In a student survey last spring, about 400 students said they would bike that route if the curb were a protected lane rather than a painted stripe between parked cars. A protected lane, in this argument, means posts or a row of parked cars between the bikes and moving traffic. That figure of 400 is a survey, not a count of bikes already on the street. It is still the right size of fact to put next to a bus plan. A morning-only bus lane and a protected bike lane for the rest of the day can share the curb. An all-day bus lane cannot. The alley may solve a shop's delivery, but it does not put a student on a bicycle between the school and the library.`
  },
  {
    id: "cact-v2-rd-nsc-002",
    sec: "reading",
    title: "Vesper Beach",
    genre: "Natural science",
    format: "single",
    formSlot: 10,
    headnote: "Original passage. Vesper Beach, the student group, and the table were invented for practice. This is not a published study and not a government data set.",
    prov: originalProv({ inspiration: "Fictional beach measurements. No study or government table was copied." }),
    text: `A student group at Vesper Beach wanted to know whether a higher predicted tide left the wrack line closer to the dune. They used wrack to mean the ragged line of seaweed and broken reed left at the farthest reach of the water. They measured from the dune toe, the low edge where the sand slope meets the flat beach. For four March noons they read a posted tide prediction, then measured the distance from that edge to the wrack line. They measured at noon so the photographs would have the same light. They did not measure the wind, and they did not weigh the seaweed. The table says where the line sat, not how much of it there was.

| Date | Predicted tide height (ft) | Wrack line distance from the dune (ft) |
| --- | --- | --- |
| March 3 | 6.1 | 40 |
| March 4 | 6.8 | 28 |
| March 5 | 7.4 | 18 |
| March 6 | 6.9 | 26 |

On the next two days, March 4 and March 5, the higher predictions went with a line closer to the dune than on March 3. March 5 was the highest prediction and the closest line. On March 6 the prediction fell from 7.4 feet to 6.9 feet, and the line moved from 18 feet back out to 26 feet.

The group wrote that the table fits a simple pattern: in these four noons, a higher predicted tide went with a wrack line closer to the dune. They also wrote the limit. A stronger onshore wind could push seaweed up the beach even on a lower tide, and they had not recorded the wind. The table can support a description of these four days. It cannot show that tide height was the only cause.`
  }
];

const lit = "cact-v2-rd-lit-001";
const ssc = "cact-v2-rd-ssc-001";
const hum = "cact-v2-rd-hum-001";
const nsc = "cact-v2-rd-nsc-001";
const pair = "cact-v2-rd-pair-001";
const beach = "cact-v2-rd-nsc-002";

export const readingItems = [
  mc({ passageId: lit, id: lit + "-q1", order: 6, skill: "central-ideas", rc: "KID", correct: "A",
    stem: "In \"Salt on the Window,\" what is Adele's story mainly about?",
    choices: [
      "After noticing a new handwriting in the notebook, she checks the ice before dark and is not ready to talk about it.",
      "After learning the steps for using an auger, she decides the bait shop should close for the winter.",
      "After missing the four o'clock bus, she asks her aunt to explain the October pages that same evening.",
      "After counting the wax worms, she rewrites the notebook so every page is in her own hand."
    ],
    exp: "The scenes move from the changed handwriting, to Adele hiding the notebook, to her letting the bus go so she can measure the ice before the light is gone, to a return answer she knows is not true. She does not close the shop, she does not ask her aunt, and she adds one margin note rather than rewriting the book." }),
  mc({ passageId: lit, id: lit + "-q2", order: 2, skill: "close-reading", rc: "KID", correct: "C",
    stem: "According to \"Salt on the Window,\" on which page does the notebook's handwriting change?",
    choices: [
      "The January page that records eight inches in the old channel",
      "The last page, which was written the week before Adele's walk",
      "The page dated October 2",
      "The page where Adele writes four inches in the margin"
    ],
    exp: "The passage says the change came on the page for October 2. The January notes are earlier, in her uncle's hand. The last page is in the leaning hand, but it is not where the change begins. Adele's margin note is her own addition at the end of the walk." }),
  mc({ passageId: lit, id: lit + "-q3", order: 3, skill: "close-reading", rc: "KID", diff: 4, correct: "B",
    stem: "It is most reasonable to infer that Adele lets the four o'clock bus leave because she",
    choices: [
      "has lost the two dollars she needs for the fare.",
      "plans to measure the ice at the point while enough flat light remains.",
      "is not permitted to carry an auger onto the bus.",
      "believes the bus no longer stops on the gravel lane."
    ],
    exp: "She leaves the fare in the coat, watches the bus depart, and goes to the point with the notebook after the sun is already down behind the pines, while the light is still flat enough to see the seam. The quarters are still in the coat, so she has not lost them. Nothing is said about a rule against tools, and she sees the bus stop." }),
  mc({ passageId: lit, id: lit + "-q4", order: 4, skill: "words-in-context", rc: "CAS", correct: "D",
    stem: "As used in \"Salt on the Window,\" the light that is \"still flat\" is light that is",
    choices: [
      "dull, as if the afternoon itself did not matter to Adele.",
      "coming from the porch lamp that comes on as she walks back.",
      "as bright as midday, so the seam's color looks washed out.",
      "even and low, which is why she can still see the seam."
    ],
    exp: "Adele can see the seam only because the light is still flat, and she closes the book when the porch lamp comes on. The word describes the remaining daylight, even and low, not a mood, not the porch lamp, and not a bright midday light." }),
  mc({ passageId: lit, id: lit + "-q5", order: 5, skill: "purpose-pov", rc: "CAS", correct: "C",
    stem: "The detail that Adele's bus fare stays in her coat pocket mainly serves to",
    choices: [
      "prove that the bait shop is short of money that week.",
      "compare the winter fare with the fare charged in summer.",
      "show that she could have boarded the bus and did not.",
      "suggest that her uncle had forgotten to pay her."
    ],
    exp: "The quarters are mentioned so the reader knows the fare was available when she watched the bus leave. The shop's finances, other seasons, and her uncle's pay are not part of the scene." }),
  mc({ passageId: lit, id: lit + "-q6", order: 1, skill: "relationships", rc: "IKI", correct: "B",
    stem: "Which choice best describes how \"Salt on the Window\" is organized?",
    choices: [
      "It argues for a new bus schedule and then reports a study of ice thickness.",
      "It begins in the shop with the notebook, then follows Adele onto the ice and back.",
      "It alternates between a January afternoon and an October afternoon in every paragraph.",
      "It gives the history of the bait shop and ends by explaining how an auger is built."
    ],
    exp: "The story starts at the counter, stays with the notebook, and then goes out to the point and back toward the porch light. It is not an argument, not a study, and not a history of the shop told in alternating months." }),
  mc({ passageId: lit, id: lit + "-q7", order: 7, skill: "relationships", rc: "IKI", correct: "D",
    stem: "The October 2 page mainly functions in the story to",
    choices: [
      "state the ice thickness recorded at the weed bed.",
      "show that Adele has decided to tell her aunt the truth that evening.",
      "introduce the count of the wax-worm delivery.",
      "mark the place where the notebook stops being only her uncle's record."
    ],
    exp: "October 2 is the first page in the other handwriting. The weed-bed figure is a January memory. At the end she is still practicing an answer that is not the truth. The wax worms are a separate question from her aunt." }),
  mc({ passageId: lit, id: lit + "-q8", order: 8, skill: "arguments", rc: "IKI", diff: 4, correct: "A",
    stem: "Which detail from \"Salt on the Window\" best supports the claim that Adele is not ready to discuss the changed notebook?",
    choices: [
      "She puts the book away when the ice machine starts and answers only about the wax worms.",
      "She crosses out the five-inch figure and replaces it with her own four.",
      "She asks her aunt who wrote the October 2 measurements.",
      "She leaves the notebook open on the counter and boards the bus."
    ],
    exp: "Hiding the book and answering a different question show that she avoids the subject. She does not cross out the five, she has not asked, and she does not board the bus or leave the book open." }),
  mc({ passageId: lit, id: lit + "-q9", order: 9, skill: "close-reading", rc: "KID", correct: "C",
    stem: "According to the notebook page Adele uses at the point, the ice there is",
    choices: [
      "eight inches along the old channel.",
      "four inches, the figure already written as the page's measurement.",
      "five inches at sunrise and about an inch thinner after noon.",
      "too thin to walk on once a second sound is heard."
    ],
    exp: "That page says five inches at sunrise and thinner by an inch after noon. Eight inches is from the January entries. Four inches is Adele's later margin note beside the point, not the page's earlier measurement. She stops the auger at the second sound, but the passage does not say the ice cannot be walked on." }),
  mc({ passageId: lit, id: lit + "-q10", order: 10, skill: "close-reading", rc: "KID", status: "held-out", correct: "B",
    stem: "In \"Salt on the Window,\" what does Adele say when her aunt asks about the wax worms?",
    choices: [
      "That the delivery never arrived",
      "That the delivery has been counted",
      "That her uncle used to count them",
      "That the count is written in the ice notebook"
    ],
    exp: "Her aunt asks whether the delivery had been counted, and Adele says it had. The other choices are not in the conversation." }),

  mc({ passageId: ssc, id: ssc + "-q1", order: 2, skill: "central-ideas", rc: "KID", correct: "B",
    stem: "What is the main claim of \"The Later Bell\"?",
    choices: [
      "Moving the bell to 8:25 raised first-period grades by the same amount at every Linnet County high school.",
      "At the schools that started later, first-period absences fell more clearly than grades rose, and Red Oak did not show that absence drop.",
      "The board's survey proves that students slept exactly one hour longer after the bell moved.",
      "Red Oak's shared buses caused its grades to fall during the second semester."
    ],
    exp: "The passage contrasts a drop from 11 percent absent to 7 percent with a three-point grade rise, and it says Red Oak, which did not change, stayed at 12 percent absent. Grades did not move at every school. The survey is about students saying they slept more, not about a measured hour. Red Oak's average stayed at 77; it did not fall." }),
  mc({ passageId: ssc, id: ssc + "-q2", order: 1, skill: "close-reading", rc: "KID", correct: "C",
    stem: "According to \"The Later Bell,\" why did Red Oak keep the 7:40 bell?",
    choices: [
      "Its first-period grades were already higher than the other schools' grades.",
      "A board member wanted sports practices to keep their daylight.",
      "Its buses also carried middle-school students, and the routes could not be split that year.",
      "It was chosen by lot to remain on the old schedule."
    ],
    exp: "The passage gives the bus routes as the reason. Red Oak's grades were not higher, the sports objection is a separate vote, and the passage says Red Oak was not chosen by lot." }),
  mc({ passageId: ssc, id: ssc + "-q3", order: 3, skill: "close-reading", rc: "KID", correct: "A",
    stem: "In \"The Later Bell,\" first-period absences at the three later-start schools changed from",
    choices: [
      "11 percent to 7 percent.",
      "12 percent to 7 percent.",
      "78 to 81.",
      "21 percent to 64 percent."
    ],
    exp: "The three schools went from 11 percent absent to 7 percent. Twelve percent is Red Oak's unchanged rate. 78 and 81 are grade averages. 64 and 21 are survey answers, not absence rates." }),
  mc({ passageId: ssc, id: ssc + "-q4", order: 4, skill: "relationships", rc: "IKI", diff: 4, correct: "D",
    stem: "According to \"The Later Bell,\" why is Red Oak a limited comparison?",
    choices: [
      "Any school that keeps a 7:40 bell will have a 12 percent absence rate.",
      "Sharing buses with a middle school raises first-period grades.",
      "Students at Red Oak reported sleeping more than students at the other three schools.",
      "It kept the early bell because of its bus routes, and it was not assigned that bell by chance."
    ],
    exp: "The passage says Red Oak is an imperfect comparison and was not chosen by lot. It does not claim that every early school has a 12 percent rate, that buses raise grades, or that Red Oak students sleep more." }),
  mc({ passageId: ssc, id: ssc + "-q5", order: 5, skill: "words-in-context", rc: "CAS", correct: "B",
    stem: "As used in \"The Later Bell,\" the word \"modest\" describes a grade rise that is",
    choices: [
      "smaller than the staff had hoped to publish.",
      "small beside the change in absences.",
      "the average of all four schools together.",
      "large enough that one semester cannot contain it."
    ],
    exp: "The staff report calls the three-point rise modest next to the drop in absences. The word is about that comparison, not about a rise smaller than the staff hoped to publish, a four-school average, or a result too big to believe." }),
  mc({ passageId: ssc, id: ssc + "-q6", order: 6, skill: "purpose-pov", rc: "CAS", correct: "C",
    stem: "The survey result about after-school jobs is included mainly to",
    choices: [
      "prove that the later bell failed.",
      "show that 21 percent of students stopped working.",
      "acknowledge a difficulty some students reported, without making it the report's main result.",
      "explain why sports practices lost daylight."
    ],
    exp: "Twenty-one percent said a job was harder to reach on time. That is a reported cost, not proof of failure, not a claim that they quit, and not the sports argument." }),
  mc({ passageId: ssc, id: ssc + "-q7", order: 7, skill: "relationships", rc: "IKI", correct: "A",
    stem: "Which choice best describes the structure of \"The Later Bell\"?",
    choices: [
      "It explains the schedule change, gives the figures, and then states what those figures cannot show.",
      "It follows one student through a school day and then quotes that student's grade report.",
      "It presents the sports objection first and then gives the full set of bus routes.",
      "It opens with the survey and ends by telling schools how to set a bell."
    ],
    exp: "The passage moves from the bell change to the absence, grade, and survey figures, and the last page limits what one semester and a survey can claim. It does not follow one student, start from the sports objection, or end as instructions for setting a bell." }),
  mc({ passageId: ssc, id: ssc + "-q8", order: 8, skill: "arguments", rc: "IKI", correct: "D",
    stem: "Which figure best supports the claim that the absence drop was tied to the schools that actually moved the bell?",
    choices: [
      "Average grades at the three schools rose from 78 to 81.",
      "Sixty-four percent of students said they were sleeping more.",
      "A board member said sports practices were losing daylight.",
      "Red Oak, which kept the 7:40 bell, stayed at a 12 percent first-period absence rate."
    ],
    exp: "The comparison that isolates the change is the school that did not move the bell and did not see the drop. The grade rise and the sleep survey are other results. The sports comment is an objection, not an absence figure." }),
  mc({ passageId: ssc, id: ssc + "-q9", order: 9, skill: "purpose-pov", rc: "CAS", diff: 4, correct: "B",
    stem: "The staff report's attitude toward the three-point grade rise is best described as",
    choices: [
      "certain that the rise will continue for several years.",
      "willing to report it, but unwilling to treat it as larger than it is.",
      "ready to drop it, because the sleep survey replaced the grades.",
      "ready to treat the rise as proof that later bells improve learning for years."
    ],
    exp: "The report calls the rise modest and says one semester cannot show that it will last. It does not drop the grades because of the survey, and it does not treat the rise as proof that lasts for years." }),
  mc({ passageId: ssc, id: ssc + "-q10", order: 10, skill: "close-reading", rc: "KID", status: "held-out", correct: "C",
    stem: "In the board survey in \"The Later Bell,\" what share of later-start students said they were sleeping more?",
    choices: ["7 percent", "11 percent", "64 percent", "21 percent"],
    exp: "The passage says 64 percent said they were sleeping more. Seven and 11 are absence figures. Twenty-one percent is the share that mentioned after-school jobs." }),

  mc({ passageId: hum, id: hum + "-q1", order: 5, skill: "central-ideas", rc: "KID", correct: "C",
    stem: "The main idea of \"The Second State\" is that",
    choices: [
      "a black window is always a carving error and should be cut away.",
      "gallery labels ask visitors to choose the sheet an artist meant to throw away.",
      "a later printing can be a new decision, not a confession that the earlier printing failed.",
      "Nia should recycle the first proof because the sill was missing."
    ],
    exp: "Ms. Pell's point, the gallery label, and Nia's revised margin note all treat the next printing as another state. The black window is not declared an error by the passage. The label asks visitors to look at both sheets. Nia keeps the first proof." }),
  mc({ passageId: hum, id: hum + "-q2", order: 2, skill: "close-reading", rc: "KID", correct: "A",
    stem: "According to \"The Second State,\" what did Nia change between the two proofs?",
    choices: [
      "She cut away the solid black window so the second sheet showed a gap.",
      "She added a road across the foreground of both landscapes.",
      "She printed the second sheet before she carved the block at all.",
      "She darkened the path to the door on the second sheet."
    ],
    exp: "She cut the black away and the window became a gap. The road is on the gallery landscapes, not on her block. She carved before the second printing. The path is a feature she notices on the first sheet, not a change she describes making." }),
  mc({ passageId: hum, id: hum + "-q3", order: 3, skill: "relationships", rc: "IKI", diff: 4, correct: "B",
    stem: "According to \"The Second State,\" Nia wrote \"fixed\" because she",
    choices: [
      "had already learned the gallery's meaning of the word \"state.\"",
      "believed the first proof was wrong and the second proof corrected it.",
      "wanted Ms. Pell to throw the second sheet away.",
      "was quoting the label under the two landscapes."
    ],
    exp: "She calls the first proof a mistake and writes \"fixed\" after opening the window. She had been using \"state\" to mean an unfinished draft, which is the opposite of the gallery label. She brings both sheets to class rather than asking that the second be discarded." }),
  mc({ passageId: hum, id: hum + "-q4", order: 4, skill: "words-in-context", rc: "CAS", correct: "D",
    stem: "In \"The Second State,\" Ms. Pell uses \"state\" to mean",
    choices: [
      "a draft that is not ready to be printed.",
      "the mood of the little house in the picture.",
      "a written apology for a missing sill.",
      "a recorded stage of the block, kept even if the block is carved again."
    ],
    exp: "The passage defines a state as a recorded stage: print, carve more, print again, and keep each printing. Nia's older meaning, an unfinished draft, is the one she has to give up. Mood and apology are not Ms. Pell's meaning." }),
  mc({ passageId: hum, id: hum + "-q5", order: 1, skill: "purpose-pov", rc: "CAS", correct: "B",
    stem: "Ms. Pell asks which sheet Nia would hang if she could not explain the order. The question mainly serves to",
    choices: [
      "require Nia to recycle the heavier sheet.",
      "make Nia judge the first proof as a picture, not only as a step toward the second.",
      "prove that the gallery label was written by Nia.",
      "show that a missing sill is the only detail a viewer would notice."
    ],
    exp: "The question stops Nia from treating the first sheet as nothing but a mistake on the way to the second. She is not told to recycle it. She did not write the gallery label. The sill is her own reason, not the only thing a viewer could see." }),
  mc({ passageId: hum, id: hum + "-q6", order: 6, skill: "purpose-pov", rc: "CAS", correct: "A",
    stem: "The tone of the last paragraph of \"The Second State\" is best described as",
    choices: [
      "settled about the idea, and open about the block's future.",
      "angry at Ms. Pell for rejecting the second proof.",
      "comic about putting a proof in a recycling bin.",
      "certain that the block should never be carved again."
    ],
    exp: "Nia renames the sheet and keeps the first proof, while the passage says the block could still be carved again. She is not angry, the bin is what she avoids, and another carving would be a third state rather than a forbidden act." }),
  mc({ passageId: hum, id: hum + "-q7", order: 7, skill: "relationships", rc: "IKI", correct: "C",
    stem: "The gallery label is in the essay mainly to",
    choices: [
      "give the history of a famous museum collection.",
      "show that Nia's block was printed by the landscape artist.",
      "offer an example of two kept states that visitors are not asked to rank as mistake and correction.",
      "prove that a lighter sheet is always the later state."
    ],
    exp: "The label shows another artist printing, cutting a road, and printing again, and it asks visitors to look at both. It is a school-gallery label, not a museum history. It is not Nia's block. The essay does not claim that lighter always means later." }),
  mc({ passageId: hum, id: hum + "-q8", order: 8, skill: "arguments", rc: "IKI", correct: "A",
    stem: "Which detail best supports the claim that Nia had liked the first proof before she decided it was wrong?",
    choices: [
      "She remembers liking the weight of the closed house on the day she printed it.",
      "She wrote \"fixed\" before she pulled the first sheet.",
      "Ms. Pell said the black window had to be recut.",
      "The gallery label calls the darker landscape a failed state."
    ],
    exp: "The passage says she liked that weight on the day she printed it and stopped liking it only after she decided the sill was missing. She wrote \"fixed\" after the second proof. Ms. Pell does not order the recut. The label does not call either landscape a failure." }),
  mc({ passageId: hum, id: hum + "-q9", order: 9, skill: "central-ideas", rc: "KID", correct: "B",
    stem: "By the end of \"The Second State,\" Nia treats a possible third carving as",
    choices: [
      "a confession that both earlier proofs failed.",
      "another state, not an apology.",
      "a reason to throw the first proof away.",
      "a copy of the road in the gallery landscapes."
    ],
    exp: "The last sentence says carving again would make a third state, not a confession. She leaves the first proof in the folder. The road belongs to the other artist." }),
  mc({ passageId: hum, id: hum + "-q10", order: 10, skill: "words-in-context", rc: "CAS", status: "held-out", correct: "D",
    stem: "In the last sentence of \"The Second State,\" a \"confession\" would be",
    choices: [
      "a speech Nia still owes the afternoon class.",
      "the caption the gallery label requires.",
      "the heavier look of the first printed sheet.",
      "an admission that the earlier proofs had failed."
    ],
    exp: "The last sentence says another carving would make a third state, not a confession. In that contrast, a confession would be an admission that the earlier proofs had failed. The essay does not make it a speech, a caption, or the weight of the first sheet." }),

  mc({ passageId: nsc, id: nsc + "-q1", order: 6, skill: "central-ideas", rc: "KID", correct: "B",
    stem: "The excerpt from \"Understanding Plate Motions\" is mainly about",
    choices: [
      "why Iceland is the only place where new crust can form.",
      "how new crust forms where plates spread and how crust is destroyed where a plate sinks.",
      "a plan to drain the Pacific Ocean in order to measure its trenches.",
      "the discovery that the Earth has grown steadily for 600 million years."
    ],
    exp: "The excerpt explains spreading, then says an unchanging Earth implies that crust is destroyed at convergent boundaries, and it describes trenches made by subduction. Iceland is one example. The drain-the-ocean sentence is a way to picture trenches, not a plan. The passage says the Earth's size has not changed significantly." }),
  mc({ passageId: nsc, id: nsc + "-q2", order: 2, skill: "close-reading", rc: "KID", correct: "A",
    stem: "According to the excerpt, the Mid-Atlantic Ridge spreads at an average rate of about",
    choices: [
      "2.5 centimeters per year.",
      "25 centimeters per year.",
      "7 meters between 1975 and 1984.",
      "8 to 10 kilometers per year."
    ],
    exp: "The passage says the ridge averages about 2.5 centimeters per year, or 25 kilometers in a million years. Seven meters is the Krafla rifting total. Eight to 10 kilometers is the depth of the Pacific trenches, not a yearly rate." }),
  mc({ passageId: nsc, id: nsc + "-q3", order: 3, skill: "relationships", rc: "IKI", diff: 4, correct: "C",
    stem: "Which conclusion about Krafla follows from the description of those rifting years?",
    choices: [
      "Every rise of the ground at Krafla was followed by an eruption the same day.",
      "The Mid-Atlantic Ridge moves 7 meters in a typical year.",
      "A person there could have seen the ground rise and crack, and not every episode included an eruption.",
      "Krafla stopped the westward motion of North America."
    ],
    exp: "The passage says cracks widened, new ones appeared, and the ground would rise 1–2 meters before dropping. Only some of those events came with volcanic activity, so an observer could see the rise and the cracking without every episode being an eruption. It does not make 7 meters the ridge's yearly rate, and it does not say Krafla stopped a plate." }),
  mc({ passageId: nsc, id: nsc + "-q4", order: 4, skill: "words-in-context", rc: "CAS", correct: "D",
    stem: "In the Krafla paragraph, \"signalling\" an impending eruption most nearly means",
    choices: [
      "posting a written notice for visitors at the volcano.",
      "dropping the ground by the whole 7-meter total in one day.",
      "showing that the eruption had already ended.",
      "giving a sign that an eruption was about to happen."
    ],
    exp: "The ground rises and then drops, signalling an impending eruption: the drop is a sign that an eruption is coming. It is not a posted notice, not the 7-meter total in a single day, and not a sign that the eruption is over." }),
  mc({ passageId: nsc, id: nsc + "-q5", order: 5, skill: "purpose-pov", rc: "CAS", correct: "A",
    stem: "The conveyor-belt sentence mainly helps the reader",
    choices: [
      "picture plates moving apart while new crust is carried away from a ridge.",
      "argue that new crust forms only where one plate sinks under another.",
      "compare the speed of a factory belt with the speed of a trench.",
      "introduce Harry Hess as the person who built the first ridge."
    ],
    exp: "The sentence is an image for plates moving in opposite directions and carrying new crust away from the ridge. Sinking belongs to the later paragraphs about convergent boundaries. The belts are not factory equipment, and Hess is named later for the idea that crust is destroyed as well as created." }),
  mc({ passageId: nsc, id: nsc + "-q6", order: 1, skill: "relationships", rc: "IKI", correct: "B",
    stem: "Which choice best describes the structure of this excerpt?",
    choices: [
      "It gives a timeline of one eruption and then lists the cities that felt it.",
      "It explains spreading with examples, then turns to the idea that crust is also destroyed.",
      "It argues that the Atlantic and the Pacific were formed by the same trench.",
      "It defines four boundary types and gives equal space to each."
    ],
    exp: "The kept paragraphs move from divergent boundaries and their examples to the reason crust must be destroyed and to trenches. They do not narrate one eruption's timeline, and they do not give equal space to every boundary type." }),
  mc({ passageId: nsc, id: nsc + "-q7", order: 7, skill: "relationships", rc: "IKI", correct: "C",
    stem: "The paragraphs about Iceland and Krafla mainly function to",
    choices: [
      "show that spreading happens only under Africa.",
      "argue that volcanoes prevent new crust from forming.",
      "give a place where spreading can be seen on land, with measured cracking.",
      "explain how the Pacific trenches were dug."
    ],
    exp: "Iceland is called a natural laboratory for studying on land the processes that also happen on a submerged ridge, and Krafla supplies measured rifting. Africa is a separate example. The paragraphs do not say volcanoes stop new crust, and they are not about the Pacific trenches." }),
  mc({ passageId: nsc, id: nsc + "-q8", order: 8, skill: "arguments", rc: "IKI", correct: "A",
    stem: "Which detail best supports the claim that the Atlantic's growth took a very long time?",
    choices: [
      "Seafloor spreading over the past 100 to 200 million years turned a tiny inlet between the continents into the present ocean.",
      "The ground at Krafla rose 1–2 meters before some eruptions.",
      "Pacific trenches are 8 to 10 kilometers deep.",
      "Iceland straddles the Mid-Atlantic Ridge and can be studied on land."
    ],
    exp: "The 100-to-200-million-year span is the detail that makes the growth a very long process, from a tiny inlet to the present ocean. Krafla's rise, the trench depths, and Iceland's location do not give that span of time." }),
  mc({ passageId: nsc, id: nsc + "-q9", order: 9, skill: "close-reading", rc: "KID", correct: "D",
    stem: "According to the excerpt, rifting at Krafla from 1975 to 1984 displaced the ground by a total of about",
    choices: ["1–2 meters", "2.5 centimeters", "25 kilometers", "7 meters"],
    exp: "The passage says the displacements caused by rifting totalled about 7 meters. One to two meters is how far the ground would rise before dropping. The other figures are the ridge's spreading rate and a million-year distance." }),
  mc({ passageId: nsc, id: nsc + "-q10", order: 10, skill: "close-reading", rc: "KID", status: "held-out", correct: "B",
    stem: "According to the excerpt, the Pacific trenches described in the last paragraph are about",
    choices: ["2.5 centimeters deep", "8 to 10 kilometers deep", "7 meters deep", "8 to 10 meters deep"],
    exp: "The last paragraph says the trenches are 8 to 10 km deep. 2.5 centimeters is the ridge's yearly spreading rate. 7 meters is the Krafla total. 8 to 10 meters uses the right digits and the wrong unit." }),

  mc({ passageId: pair, id: pair + "-q1", order: 3, skill: "central-ideas", rc: "KID", correct: "A",
    stem: "The main claim of Passage A in \"Harbor Street\" is that",
    choices: [
      "the bus-only lane should remain in effect all day, not only in the early morning.",
      "the number 12 bus was slower after the red lane was painted.",
      "student surveys are a better measure of a street than bus counts.",
      "the alley behind the shops should be closed during delivery hours."
    ],
    exp: "The transit author says the lane should stay all day because midday buses still bunch. The count shows the morning trip getting faster, not slower. The survey is Passage B's evidence. The author wants deliveries to use the alley, not to close it." }),
  mc({ passageId: pair, id: pair + "-q2", order: 2, skill: "close-reading", rc: "KID", correct: "C",
    stem: "According to Passage A, the city's six-week count found that the 8:00 a.m. trip changed from",
    choices: [
      "14 minutes to 22 minutes.",
      "7:00 a.m. to 7:00 p.m.",
      "22 minutes to 14 minutes.",
      "400 students to two loading spaces."
    ],
    exp: "Passage A says the trip used to take 22 minutes and fell to 14 minutes at 8:00 a.m. The other choices mix the hours of the lane, the direction of the change, or numbers from Passage B and the loading spaces." }),
  mc({ passageId: pair, id: pair + "-q3", order: 1, skill: "purpose-pov", rc: "CAS", correct: "B",
    stem: "In Passage A, the alley is mentioned mainly to",
    choices: [
      "argue that shops should move off Harbor Street.",
      "answer the objection that an all-day bus lane takes loading spaces.",
      "show that midday buses are bunching in the alley.",
      "provide the route of the number 12 from the high school to the station."
    ],
    exp: "After noting the lost loading spaces, the author says deliveries can use the city alley. That is a reply to the cost, not a plan to move the shops, not a claim about buses in the alley, and not the bus route." }),
  mc({ passageId: pair, id: pair + "-q4", order: 4, skill: "words-in-context", rc: "CAS", correct: "D",
    stem: "As used in Passage B, calling 400 a \"survey, not a count\" means the number",
    choices: [
      "was taken from the city's bus timers.",
      "counts bicycles already seen on Harbor Street.",
      "is the number of loading spaces the shops lost.",
      "comes from what students said they would do, not from bikes already riding."
    ],
    exp: "Passage B says about 400 students said they would bike the route if a protected lane existed, and it says that figure is not a count of bikes already on the street. It is not the bus timing or the two loading spaces." }),
  mc({ passageId: pair, id: pair + "-q5", order: 5, skill: "close-reading", rc: "KID", correct: "A",
    stem: "According to Passage B, a morning-only bus lane would run from",
    choices: [
      "7:00 a.m. to 9:00 a.m.",
      "7:00 a.m. to 7:00 p.m.",
      "9:00 a.m. to 4:00 p.m.",
      "8:00 a.m. to noon."
    ],
    exp: "Passage B names 7:00 a.m. to 9:00 a.m. for the morning-only lane. 7:00 a.m. to 7:00 p.m. is the all-day red lane in Passage A. 9:00 a.m. to 4:00 p.m. is Passage A's delivery window for the alley." }),
  mc({ passageId: pair, id: pair + "-q6", order: 6, skill: "relationships", rc: "IKI", correct: "C",
    stem: "Which choice best describes how Passage B is organized?",
    choices: [
      "It denies the morning bus count, then offers a new count of its own.",
      "It describes the alley first and the high school last.",
      "It accepts the measured morning gain, then argues for a different use of the curb during the rest of the day.",
      "It lists shop owners' complaints and ends by agreeing with an all-day bus lane."
    ],
    exp: "Passage B begins by accepting the six-week count and then says the curb should be a bus lane only in the morning and a bike lane afterward. It does not deny the count or endorse the all-day lane." }),
  mc({ passageId: pair, id: pair + "-q7", order: 7, skill: "arguments", rc: "IKI", correct: "B",
    stem: "Both the author of Passage A and the author of Passage B would agree that",
    choices: [
      "the curb lane should be reserved for buses from morning through evening.",
      "the city's count of a faster 8:00 a.m. bus trip is real.",
      "about 400 students already bike from the high school to the library.",
      "deliveries should be banned from the alley as well as from the curb."
    ],
    exp: "Passage B says the morning gain is real and that the author is not arguing with the six-week count. They disagree about all-day buses. The 400 figure is a survey of what students would do. Passage A wants the alley used, not banned." }),
  mc({ passageId: pair, id: pair + "-q8", order: 8, skill: "arguments", rc: "IKI", diff: 4, correct: "D",
    stem: "The two Harbor Street authors differ mainly over",
    choices: [
      "whether the city's six-week count should be thrown out.",
      "whether a faster morning trip was measured.",
      "whether Harbor Street passes the high school.",
      "whether the bus-only lane should last all day or only through the morning."
    ],
    exp: "Both accept the morning measurement and the street's connection to the high school, so the disagreement is not about throwing out the count. Passage A wants the lane all day. Passage B wants it only from 7:00 to 9:00 so bikes can use the curb later." }),
  mc({ passageId: pair, id: pair + "-q9", order: 9, skill: "arguments", rc: "IKI", diff: 4, correct: "A",
    stem: "How would the author of Passage B most likely respond to Passage A's claim that the 14-minute trip should be protected at noon as well as at eight?",
    choices: [
      "The noon protection is not justified by the count the city actually reported, which was an 8:00 a.m. trip.",
      "The 8:00 a.m. trip did not get shorter, so there is nothing to protect.",
      "Students should ride the number 12 instead of using a bike lane.",
      "The alley is the best place for a protected bike lane."
    ],
    exp: "Passage B's point is that the measured gain is the morning trip, so an all-day lane goes beyond that evidence. The author accepts that the trip got shorter, does not tell students to stay on the bus, and does not move the bike lane into the alley." }),
  mc({ passageId: pair, id: pair + "-q10", order: 10, skill: "close-reading", rc: "KID", status: "held-out", correct: "C",
    stem: "According to Passage A, when can most shops receive stock from the alley?",
    choices: [
      "From 7:00 a.m. to 9:00 a.m.",
      "Only at 8:00 a.m.",
      "Between 9:00 a.m. and 4:00 p.m.",
      "From 7:00 a.m. to 7:00 p.m."
    ],
    exp: "Passage A says deliveries can use the alley between 9:00 a.m. and 4:00 p.m., when most shops receive stock. The other ranges are the morning-only idea, the time of the bus count, and the all-day red lane." }),

  mc({ passageId: beach, id: beach + "-q1", order: 5, skill: "central-ideas", rc: "KID", correct: "C",
    stem: "The main point of \"Vesper Beach\" is that",
    choices: [
      "wind, not tide, moved the wrack line on all four days.",
      "the wrack line moved farther from the dune whenever the predicted tide rose.",
      "on these four noons, a higher predicted tide went with a closer wrack line, but the table cannot prove tide was the only cause.",
      "March 6 had the highest predicted tide and the closest line."
    ],
    exp: "The students describe that pattern and then say missing wind data keeps them from calling tide the only cause. They do not claim wind was the cause. The line was closer, not farther, on the higher tides. March 5, not March 6, was the highest and closest." }),
  mc({ passageId: beach, id: beach + "-q2", order: 2, skill: "close-reading", rc: "KID", correct: "A",
    stem: "According to the table in \"Vesper Beach,\" the March 5 wrack line was",
    choices: [
      "18 feet from the dune.",
      "40 feet from the dune.",
      "26 feet from the dune.",
      "7.4 feet from the dune."
    ],
    exp: "The March 5 row lists 7.4 feet of predicted tide and 18 feet from the dune. Forty feet is March 3. Twenty-six is March 6. 7.4 is a tide height, not a distance from the dune." }),
  mc({ passageId: beach, id: beach + "-q3", order: 3, skill: "relationships", rc: "IKI", correct: "B",
    stem: "From March 5 to March 6, the measurements show that",
    choices: [
      "the predicted tide rose and the wrack line moved closer to the dune.",
      "the predicted tide fell and the wrack line moved farther from the dune.",
      "both the tide prediction and the wrack line stayed the same.",
      "the wrack line reached the dune toe."
    ],
    exp: "The prediction went from 7.4 feet to 6.9 feet, and the line went from 18 feet to 26 feet, which is farther from the dune. It did not reach the toe." }),
  mc({ passageId: beach, id: beach + "-q4", order: 4, skill: "words-in-context", rc: "CAS", correct: "D",
    stem: "In \"Vesper Beach,\" a \"posted\" tide prediction is one that",
    choices: [
      "the students calculated from where the seaweed sat.",
      "changed because the noon photographs used the same light.",
      "recorded the weight of the seaweed the group left out.",
      "was printed on a notice the group could read at the beach."
    ],
    exp: "The group read a posted prediction and then measured the line. 'Posted' means the prediction was put up to be read, not that the students calculated it from the seaweed, not that the photographs changed it, and not that it recorded a weight." }),
  mc({ passageId: beach, id: beach + "-q5", order: 1, skill: "purpose-pov", rc: "CAS", correct: "A",
    stem: "The sentence about onshore wind mainly serves to",
    choices: [
      "limit the claim the table can support.",
      "report the wind speed the group recorded at noon.",
      "show that March 3 was windier than March 5.",
      "explain why the photographs were taken at noon."
    ],
    exp: "The group says a stronger wind could push seaweed up the beach and that they did not record the wind, so tide cannot be called the only cause. Noon is mentioned for the light in the photographs, not for the wind." }),
  mc({ passageId: beach, id: beach + "-q6", order: 6, skill: "relationships", rc: "IKI", correct: "C",
    stem: "Which choice best describes the structure of \"Vesper Beach\"?",
    choices: [
      "It gives lab instructions, then explains why the method failed.",
      "It compares two published studies and endorses the second.",
      "It defines the measurement, shows the four-day table, and then states a limit.",
      "It tells the history of the beach and ends with a tide schedule for the year."
    ],
    exp: "The passage defines wrack, presents the table, describes the pattern, and adds the wind limit. It is not a failed-lab report, a review of published studies, or a yearly schedule." }),
  mc({ passageId: beach, id: beach + "-q7", order: 7, skill: "relationships", rc: "IKI", correct: "B",
    stem: "The table mainly functions to",
    choices: [
      "list the wind speeds that were left out of the notes.",
      "put the four tide predictions next to the four wrack-line distances.",
      "show that the dune toe itself moved between the four noons.",
      "replace the group's written conclusion with a new one."
    ],
    exp: "Each row pairs a predicted height with a distance. The table does not list wind speeds, does not show the dune toe moving, and does not replace the written conclusion." }),
  mc({ passageId: beach, id: beach + "-q8", order: 8, skill: "arguments", rc: "IKI", diff: 4, correct: "A",
    stem: "Which claim is supported by the table, and not only by a guess about wind?",
    choices: [
      "On these four noons, the higher tide predictions were the ones with the wrack line closer to the dune.",
      "Wind pushed the March 5 line to 18 feet.",
      "A lower tide will always place wrack farther from the dune at every beach.",
      "The dune toe moved 22 feet between March 3 and March 5."
    ],
    exp: "March 3, 4, and 5 go from 6.1 to 6.8 to 7.4 feet while the line goes from 40 to 28 to 18 feet, and March 6 reverses both. The table does not record wind, does not speak for every beach, and measures the line rather than a moving dune toe." }),
  mc({ passageId: beach, id: beach + "-q9", order: 9, skill: "close-reading", rc: "KID", correct: "D",
    stem: "Compared with March 3, the March 5 row shows",
    choices: [
      "a lower predicted tide and a wrack line farther from the dune.",
      "the same predicted tide and a different distance.",
      "a wrack line 40 feet from the dune.",
      "a higher predicted tide and a wrack line closer to the dune."
    ],
    exp: "March 3 is 6.1 feet and 40 feet from the dune. March 5 is 7.4 feet and 18 feet from the dune. The tide prediction is higher, and the line is closer." }),
  mc({ passageId: beach, id: beach + "-q10", order: 10, skill: "close-reading", rc: "KID", status: "held-out", correct: "B",
    stem: "According to \"Vesper Beach,\" why did the group measure at noon?",
    choices: [
      "Noon was the hour of the highest tide on all four days.",
      "So the photographs would have the same light",
      "Because the wind was calmest at noon",
      "The posted predictions were updated only at noon"
    ],
    exp: "The passage says they measured at noon so the photographs would have the same light. It does not say noon was the high tide, that the wind was calm, or that the predictions changed only then." })
];
