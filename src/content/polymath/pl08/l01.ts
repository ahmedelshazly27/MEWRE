import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl08-l01",
  title: "How science knows: experiment, falsifiability and paradigms",
  summary:
    "Four ideas about how knowledge is earned rather than declared: Ibn al-Haytham's insistence on controlled observation and doubt of authority, Popper's falsifiability, the Duhem-Quine problem (no hypothesis is tested alone) and Kuhn's paradigm shifts. Together they give you one question that cuts through most meetings: what result would change your mind?",
  minutes: 40,
  objectives: [
    "You can state, with origin and limits, Ibn al-Haytham's experimental method, Popper's falsifiability, the Duhem-Quine problem and Kuhn's paradigm shifts.",
    "You can turn a vague claim into a falsifiable one by naming the observation that would refute it.",
    "You can explain why one failed test rarely kills a theory, using the Neptune and Vulcan cases.",
    "You can use the phrase 'paradigm shift' accurately and avoid its inflated business use.",
  ],
  concepts: [
    { id: "pl08.experimental-method", name: "Ibn al-Haytham and the experimental method", description: "Testing claims by controlled, repeatable observation (i'tibar) and doubting authorities, as set out in Ibn al-Haytham's Book of Optics and Doubts concerning Ptolemy (Cairo, early 11th century).", competency: "pl-science", related: ["pl08.falsifiability"] },
    { id: "pl08.falsifiability", name: "Falsifiability (Popper)", description: "A claim is scientific only if some possible observation could show it false; theories are tested by trying to refute them, not by collecting confirmations.", competency: "pl-science", related: ["pl08.duhem-quine", "pl08.experimental-method"] },
    { id: "pl08.duhem-quine", name: "Duhem-Quine problem", description: "A hypothesis is never tested alone but together with auxiliary assumptions, so a failed prediction shows only that something in the bundle is wrong.", competency: "pl-science", related: ["pl08.falsifiability", "pl08.paradigm-shift"] },
    { id: "pl08.paradigm-shift", name: "Paradigm shift (Kuhn)", description: "Normal science works inside a shared framework; anomalies accumulate, a crisis follows, and a new framework replaces the old one rather than simply adding to it.", competency: "pl-science", related: ["pl08.duhem-quine"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Four ideas about how knowledge is earned",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`At the ministry you hear claims every week: a vendor's coating "eliminates soiling", a consultant's model "proves" a tariff, a colleague "knows" a contractor will be late. In a diwaniya the same thing happens with health, politics and money. These four ideas give you a calm, non-aggressive way to ask the question that separates knowledge from confidence: **what would show this is wrong?** They also give you a heritage to cite with pride: one of the founders of experimental science worked in Cairo a thousand years ago.`,
        },
        {
          kind: "md",
          md: md`### 1. Ibn al-Haytham and the experimental method

**Statement to memorise:** do not trust a claim because of who made it; test it under controlled conditions that others can repeat.

- **Origin:** Abu Ali al-Hasan ibn al-Haytham (born in Basra about 965, died in Cairo about 1040), known in Latin Europe as **Alhazen**. His *Kitab al-Manazir* (**Book of Optics**), written in Cairo roughly between 1011 and 1021, used systematic, controlled observation, which he called **i'tibar** (testing, verification), to settle how vision works. In *al-Shukuk 'ala Batlamyus* (**Doubts concerning Ptolemy**) he argued, in paraphrase, that the seeker of truth should suspect even the authorities he admires and examine their claims from every side.
- **Why it holds:** authority and elegant reasoning can both be wrong; a set-up where you change one thing at a time and record what happens exposes the error. He tested the competing theories of vision (rays leaving the eye vs light entering it) with dark chambers, apertures and lamps, and showed that light travels in straight lines from objects into the eye.
- **Evidence strength:** **solid** for his method and results, which were translated into Latin around 1200 and shaped European optics (Roger Bacon, Witelo, Kepler). **Overstated** when he is called "the first scientist": Greek, Indian and other Islamic scholars also observed and measured, and the modern method grew over centuries.
- **Limits:** controlled experiments are hard or impossible for some questions (history, macroeconomics, a single national tariff decision); there you need other evidence, which lesson 2 covers.
- **Example:** a soiling claim for a new module coating is settled the Ibn al-Haytham way: two identical test rows side by side at the same site, one coated and one not, same cleaning schedule, measured over a dust season.
- **Say it well:** "Ibn al-Haytham's rule still works: let's not argue about it, let's set up a side-by-side test."

### 2. Falsifiability (Popper)

**Statement to memorise:** a claim is scientific only if you can say in advance what observation would prove it false.

- **Origin:** Karl Popper, Vienna, in *Logik der Forschung* (1934, imprint dated 1935; English *The Logic of Scientific Discovery*, 1959). He was struck by the contrast between Einstein's general relativity, which made a risky prediction (starlight bending near the Sun, tested in Eddington's 1919 eclipse expeditions), and theories such as Freud's and Adler's psychoanalysis, which could explain any behaviour after the fact. This is his answer to the **demarcation problem**: what separates science from non-science.
- **Why it holds:** no number of confirmations proves a universal claim (a thousand white swans do not prove all swans are white), but one solid counter-example can refute it. A theory that forbids nothing explains nothing.
- **Evidence strength:** **influential but contested** as a full account of science. Scientists do not abandon theories at the first anomaly (see Duhem-Quine and Kuhn below), and probabilistic claims ("this drug lowers risk by 20%") cannot be refuted by any single case, only made improbable. As a practical test for a claim, it is excellent.
- **Limits:** it tells you whether a claim is testable, not whether it is true; and some meaningful questions (ethics, values) are not empirical at all.
- **Example:** "Our O&M contractor's new cleaning robot improves performance" is unfalsifiable as stated. "Performance ratio on the robot-cleaned blocks will be at least 2 percentage points higher than on manually cleaned blocks over June to August" can fail, so it is worth testing.
- **Say it well:** "Before we run it, what result would make us say it did not work?"

### 3. The Duhem-Quine problem

**Statement to memorise:** you never test a hypothesis alone; a failed prediction tells you that something in the bundle of assumptions is wrong, not which part.

- **Origin:** the French physicist Pierre Duhem, *La Théorie physique* (1906), argued that physics experiments test whole groups of hypotheses; the American philosopher W. V. O. Quine generalised the point in "Two Dogmas of Empiricism" (1951). The combined label is a later convenience.
- **Why it holds:** every prediction relies on **auxiliary assumptions**: the instruments work, the sample is what you think, no other force is acting. When the prediction fails, you may blame the main theory or any auxiliary.
- **Evidence strength:** **solid** as a logical point; the debate is about how much freedom it gives scientists in practice.
- **Limits:** it does not mean anything goes. Repeatedly rescuing a theory with new, untestable excuses is a sign of a weakening programme (Imre Lakatos's term was "degenerating").
- **Example (history):** Uranus did not follow Newton's predicted orbit. Instead of rejecting Newton, Urbain Le Verrier assumed an unseen planet; Neptune was found near his predicted position in 1846. The same move for Mercury's orbit (a hidden planet "Vulcan") failed; the anomaly was explained by Einstein's general relativity in 1915. Same move, opposite outcomes.
- **Say it well:** "The test failed, but before we drop the idea, let's check the meter and the baseline: it might be the set-up, not the idea."

### 4. Paradigm shifts (Kuhn)

**Statement to memorise:** science mostly works inside a shared framework, and changes of framework come in revolutions after anomalies pile up, not by steady addition.

- **Origin:** Thomas Kuhn, *The Structure of Scientific Revolutions* (University of Chicago Press, 1962). His cycle: **normal science** (puzzle-solving inside a paradigm), **anomalies**, **crisis**, **revolution**, new normal science. Examples he discussed include the Copernican revolution and Lavoisier's oxygen chemistry replacing phlogiston.
- **Why it holds:** a paradigm tells researchers which questions matter, which methods count and what an answer looks like. That makes normal science efficient, and it also makes communities slow to see evidence that does not fit.
- **Evidence strength:** **mixed**. The historical pattern is widely accepted in outline, but Kuhn's claim that rival paradigms are **incommensurable** (cannot be judged by shared standards) is contested, and the philosopher Margaret Masterman (1970) counted about 21 different senses of "paradigm" in his book. In business talk the phrase is **heavily diluted**: a new app is not a paradigm shift.
- **Limits:** most change in science is incremental; reserve the term for a change of framework.
- **Example:** plate tectonics. Alfred Wegener proposed continental drift in 1912 and was widely dismissed; sea-floor and magnetic evidence in the 1950s and 1960s turned geology around within about a decade. In energy, the move from "renewables are expensive niche technology" to "solar is often the cheapest new electricity" changed how planners frame problems, which is close to Kuhn's sense.
- **Say it well:** "Kuhn would call this an anomaly: one odd result is noise, but if we keep seeing it, our whole model may be wrong."`,
        },
        {
          kind: "flow",
          title: "Kuhn's cycle of scientific change",
          steps: [
            { label: "Normal science", detail: "Puzzle-solving inside a shared paradigm" },
            { label: "Anomalies", detail: "Results that do not fit; at first explained away" },
            { label: "Crisis", detail: "Anomalies pile up; rules loosen; rival ideas appear" },
            { label: "Revolution", detail: "A new paradigm wins the community" },
            { label: "New normal science", detail: "New questions, methods and textbooks" },
          ],
          caption: "Popper describes how a single claim should be tested; Kuhn describes how communities actually change their minds.",
        },
        {
          kind: "md",
          md: md`### The four side by side

| Idea | Core question | Key name and date | Evidence status |
|---|---|---|---|
| Experimental method | Did we test it under controlled, repeatable conditions? | Ibn al-Haytham, *Book of Optics*, c. 1011 to 1021 | Solid; "first scientist" is overstated |
| Falsifiability | What observation would show it is false? | Popper, 1934 | Influential, contested as a full theory of science |
| Duhem-Quine | Which assumption failed: the idea or the set-up? | Duhem 1906, Quine 1951 | Solid as logic |
| Paradigm shift | Is this a new framework or a new fact? | Kuhn, 1962 | Mixed; the phrase is overused |`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Making a claim testable",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "From a vendor's promise to a falsifiable test",
          given: md`A supplier tells your directorate: "Our anti-soiling coating keeps panels clean in Kuwaiti dust." You want to decide whether it is worth a pilot.`,
          steps: [
            { md: md`**Spot the escape routes.** "Keeps panels clean" has no number, no period and no comparison. Any result can be described as success ("cleaner than it would have been").` },
            { md: md`**Name the measurable outcome.** Soiling loss is measured as the energy or short-circuit current of a soiled reference against a clean one. Choose: soiling ratio (soiled output divided by clean output), measured daily.` },
            { md: md`**Name the comparison (Ibn al-Haytham).** Coated and uncoated rows, same modules, same orientation, same site, same cleaning schedule, at the same time. Randomise which rows are coated so location effects do not favour one side.` },
            { md: md`**Write the refuting result (Popper) before the test.** "If, over 1 June to 31 August, the coated rows' mean soiling ratio is not at least 2 percentage points higher than the uncoated rows', the claim fails for our conditions." The supplier should agree to this in writing.` },
            { md: md`**List the auxiliaries (Duhem-Quine).** Sensor calibration, equal cleaning, no shading difference, coating applied correctly. Check them before and during the test, so a failure cannot be blamed on them afterwards, and a success cannot be an artefact of them.` },
          ],
          result: md`The vague promise became a claim that can fail: measurable outcome, controlled comparison, a pre-agreed refuting result and checked auxiliaries. If the supplier will not agree to a refuting result in advance, that refusal is itself information.`,
        },
        {
          kind: "md",
          md: md`### Drill: make it falsifiable

Say each rewrite out loud. The pattern is **outcome + number + period + comparison**.

| Unfalsifiable as said | Falsifiable version |
|---|---|
| "This training will improve the team." | "After the course, average time to review a contractor submission will fall from 10 to 7 working days over the next quarter, compared with last year's same quarter." |
| "Dates are good for your health." | "People who replace a sweet snack with three dates a day will have lower fasting glucose after 12 weeks than a control group." (Then ask whether anyone has tested it.) |
| "The market will reward us eventually." | "At least 3 of the 10 utilities we pitch will sign a paid pilot within 9 months." |
| "Everything happens for a reason." | Not empirical: it forbids no outcome. Treat it as a belief, not a claim to test. |`,
        },
        {
          kind: "feynman",
          prompt: "Explain to a younger cousin, in under a minute and without jargon, why a theory that can explain every possible result is weak rather than strong. Use one example from daily life.",
          keyPoints: [
            "A useful claim forbids some outcomes; if every outcome fits, it predicted nothing.",
            "Confirmations are easy to find; a single solid counter-example can refute a general claim.",
            "Example: a horoscope that fits any week, or a 'system' that explains every win and every loss after the fact.",
            "Good practice is to say in advance what result would show you are wrong.",
          ],
        },
      ],
    },
    {
      layer: "field",
      title: "Using it in meetings and majlis talk",
      blocks: [
        {
          kind: "md",
          md: md`### Where these ideas earn their keep

- **Ministry pilots and tenders:** write the refuting result into the pilot scope and the success criteria into the contract. It protects you, and it protects an honest supplier.
- **Consultant models:** ask which assumptions (auxiliaries) the conclusion depends on most, and what the result would be if each were wrong.
- **Diwaniya debates:** "What would change your mind?" is respectful when asked with curiosity, and it shows quickly whether the other person holds a claim or a belief.
- **Your own ventures and plans:** write down before a launch what result would make you stop. Without it, every outcome becomes "early learning".`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Using "unfalsifiable" as an insult.** Faith, values and ethics are not empirical claims; calling them unscientific is a category error and will offend. Use the test on factual claims.
- **Naive falsificationism.** Dropping an idea after one failed test ignores Duhem-Quine. Check the set-up first.
- **Moving the goalposts.** Changing the success criterion after seeing the data. Write it down before.
- **"Paradigm shift" for everything.** In a ministry presentation, it sounds like marketing. Say "a change in how we plan" unless the framework truly changes.
- **Inflated heritage claims.** Saying Ibn al-Haytham "invented science" invites an easy rebuttal. "One of the founders of experimental optics, centuries before Europe's scientific revolution" is accurate and still impressive.`,
        },
        {
          kind: "checklist",
          title: "Before you accept or reject a claim",
          items: [
            "Is there a measurable outcome, a number, a period and a comparison?",
            "What result, agreed in advance, would show it is wrong?",
            "Was it tested under controlled conditions that someone else could repeat?",
            "Which auxiliary assumptions (instruments, baseline, sample) could explain a surprising result?",
            "Is this a new fact inside our framework, or evidence that the framework itself is wrong?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl08-l01-p1",
            type: "short",
            prompt: md`A senior engineer in your department says in a meeting: "Smart meters will change consumer behaviour in Kuwait." Write what you would say in reply (4 to 6 sentences, spoken style) that (1) agrees with the spirit, (2) turns the claim into a falsifiable one, (3) names the comparison you would want and (4) names at least one auxiliary assumption that could mislead the result. Keep it respectful to a senior colleague.`,
            rubric: [
              "Opens respectfully and acknowledges the idea before testing it.",
              "Restates the claim with a measurable outcome, a number, a period and a comparison group.",
              "Specifies a controlled or comparable comparison (matched households, pilot vs non-pilot areas, before and after with a control).",
              "Names a result, agreed in advance, that would count against the claim.",
              "Names at least one auxiliary assumption or confounder (meter accuracy, season and temperature, newer houses, tariff changes).",
              "Sounds natural in speech and avoids jargon such as 'Popperian' or 'falsifiability' unless explained.",
            ],
            modelAnswer: md`"I think you are right that they can help, and it would be good to show it with numbers. Could we frame it as: households with smart meters and a monthly usage report use at least 5% less electricity over the next summer than similar households without them? We would compare matched areas, same house type and age, so we are not just comparing new villas with old ones. And we should agree now that if the difference is under, say, 2%, we treat the behaviour effect as small. One thing to check first is the weather and any tariff change in the same period, because either could move consumption on its own."`,
            explanation: md`The answer works because it keeps the relationship, then converts the claim into outcome + number + period + comparison, sets a refuting threshold in advance and names the auxiliaries (weather, tariff, house type) that could fake or hide an effect.`,
            concepts: ["pl08.falsifiability", "pl08.experimental-method", "pl08.duhem-quine"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl08-r1", "pl08-r2", "pl08-r3"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl08-l01-q1",
      type: "mcq",
      prompt: "Which claim is falsifiable in Popper's sense?",
      options: [
        "Things will work out when the time is right.",
        "This consultant has deep insight into the market.",
        "Cleaning the panels every 10 days will raise July output by at least 3% compared with cleaning every 20 days.",
        "Our strategy is fundamentally sound.",
      ],
      answer: 2,
      explanation: md`Only the third names an outcome, a number, a period and a comparison, so a measurement could show it false. The others forbid no possible result.`,
      concepts: ["pl08.falsifiability"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl08-l01-q2",
      type: "mcq",
      prompt: "In which city did Ibn al-Haytham write the Book of Optics?",
      options: ["Baghdad", "Cairo", "Cordoba", "Damascus"],
      answer: 1,
      explanation: md`He was born in Basra and wrote *Kitab al-Manazir* in Cairo, under the Fatimids, roughly between 1011 and 1021.`,
      concepts: ["pl08.experimental-method"],
      difficulty: 1,
    },
    {
      id: "pl08-l01-q3",
      type: "decision",
      prompt: md`A 3-month pilot of a cleaning robot shows no gain over manual cleaning. The supplier says the irradiance sensor on the robot rows was miscalibrated. What is the best response?`,
      options: [
        { text: "Reject the robot: the test failed and that settles it.", score: 0.3, feedback: "Naive falsification. A failed prediction can come from an auxiliary such as the sensor; check it before concluding." },
        { text: "Check the calibration record independently; if the sensor was fine, the result stands; if not, rerun with a pre-agreed protocol and the same refuting threshold.", score: 1, feedback: "Duhem-Quine handled well: test the auxiliary, then either accept the result or repeat the test properly, without moving the goalposts." },
        { text: "Accept the supplier's explanation and extend the pilot with a new success criterion.", score: 0.1, feedback: "Moving the goalposts. You would be rescuing the claim with an untested excuse and a new criterion." },
      ],
      explanation: md`Every test rests on auxiliaries. The disciplined move is to verify the auxiliary independently, not to accept or dismiss the excuse on trust.`,
      concepts: ["pl08.duhem-quine", "pl08.falsifiability"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl08-l01-q4",
      type: "order",
      prompt: "Put Kuhn's cycle in order.",
      items: ["Normal science", "Anomalies", "Crisis", "Revolution", "New normal science"],
      explanation: md`Puzzle-solving inside a paradigm, results that do not fit, a crisis of confidence, a new paradigm, then new puzzle-solving.`,
      concepts: ["pl08.paradigm-shift"],
      difficulty: 1,
    },
    {
      id: "pl08-l01-q5",
      type: "multi",
      prompt: "Which statements about these ideas are accurate? (Select all that apply.)",
      options: [
        "Popper first published Logik der Forschung in the 1930s.",
        "Le Verrier's prediction of Neptune rescued Newtonian mechanics by adding an auxiliary assumption.",
        "Kuhn argued that science grows only by steady accumulation of facts.",
        "Margaret Masterman found many different senses of 'paradigm' in Kuhn's book.",
        "Ibn al-Haytham is accurately described as the single inventor of science.",
      ],
      answer: [0, 1, 3],
      explanation: md`Popper: 1934 (imprint 1935). Neptune, 1846, is the classic successful auxiliary rescue. Masterman (1970) counted about 21 senses. Kuhn argued the opposite of steady accumulation, and the "single inventor" claim is an overstatement.`,
      concepts: ["pl08.falsifiability", "pl08.duhem-quine", "pl08.paradigm-shift", "pl08.experimental-method"],
      difficulty: 2,
    },
    {
      id: "pl08-l01-q6",
      type: "mcq",
      prompt: "Which case is the closest to a paradigm shift in Kuhn's sense?",
      options: [
        "A new version of a solar design software adds a dust model.",
        "Geology moving from fixed continents to plate tectonics in the 1960s.",
        "A ministry adopts a new template for project reports.",
        "A company launches a faster inverter.",
      ],
      answer: 1,
      explanation: md`Plate tectonics changed the framework: which questions geologists asked and how they read evidence. The others are improvements inside an existing framework.`,
      concepts: ["pl08.paradigm-shift"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl08-l01-f1", front: "Ibn al-Haytham: dates, places, key book", back: "c. 965 Basra to c. 1040 Cairo; Kitab al-Manazir (Book of Optics), c. 1011 to 1021; Latin name Alhazen.", concepts: ["pl08.experimental-method"] },
    { id: "pl08-l01-f2", front: "I'tibar", back: "Ibn al-Haytham's term for testing a claim by controlled observation (verification by experiment).", concepts: ["pl08.experimental-method"] },
    { id: "pl08-l01-f3", front: "Doubts concerning Ptolemy (al-Shukuk 'ala Batlamyus)", back: "Ibn al-Haytham's critique of Ptolemy: even admired authorities must be examined and doubted.", concepts: ["pl08.experimental-method"] },
    { id: "pl08-l01-f4", front: "Falsifiability in one sentence", back: "A claim is scientific only if some possible observation could show it false (Popper, 1934).", concepts: ["pl08.falsifiability"] },
    { id: "pl08-l01-f5", front: "Popper's contrast cases", back: "Einstein's risky prediction (light bending, 1919 eclipse) vs psychoanalysis, which could explain any behaviour after the fact.", concepts: ["pl08.falsifiability"] },
    { id: "pl08-l01-f6", front: "The question that applies falsifiability in a meeting", back: "\"What result would make us say it did not work?\" Agree it before the test.", concepts: ["pl08.falsifiability"] },
    { id: "pl08-l01-f7", front: "Duhem-Quine problem", back: "A hypothesis is tested together with auxiliary assumptions; a failed prediction shows something in the bundle is wrong, not which part (Duhem 1906, Quine 1951).", concepts: ["pl08.duhem-quine"] },
    { id: "pl08-l01-f8", front: "Neptune vs Vulcan", back: "Same rescue move (an unseen planet): Neptune found in 1846 (success); Vulcan never found, Mercury explained by general relativity in 1915 (failure).", concepts: ["pl08.duhem-quine"] },
    { id: "pl08-l01-f9", front: "Kuhn's book and year", back: "The Structure of Scientific Revolutions, 1962: normal science, anomalies, crisis, revolution.", concepts: ["pl08.paradigm-shift"] },
    { id: "pl08-l01-f10", front: "Pattern for a falsifiable claim", back: "Outcome + number + period + comparison, plus a refuting result agreed in advance.", concepts: ["pl08.falsifiability"] },
  ],
};

export default lesson;
