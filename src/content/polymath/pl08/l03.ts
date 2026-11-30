import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl08-l03",
  title: "Razors and burdens: Occam, Hitchens, Sagan, Brandolini, Sturgeon",
  summary:
    "Five short rules for deciding what to believe and where to spend your attention: Occam's razor (prefer the explanation with fewer assumptions), Hitchens's razor (the burden of proof is on the claimant), the Sagan standard (extraordinary claims need extraordinary evidence, made precise with Bayes in odds form), Brandolini's law (refuting nonsense costs far more than producing it) and Sturgeon's law (most of everything is mediocre, so judge a field by its best).",
  minutes: 40,
  objectives: [
    "You can state each of the five rules with its origin, its mechanism and its limits.",
    "You can correct the common misattribution of the 'entities must not be multiplied' wording to Ockham.",
    "You can use Bayes in odds form to show how much evidence an extraordinary claim needs.",
    "You can decide when to rebut a false claim and when Brandolini's law says to let it go.",
  ],
  concepts: [
    { id: "pl08.occams-razor", name: "Occam's razor", description: "Among explanations that fit the evidence equally well, prefer the one with fewer assumptions; a heuristic for choosing, not a law that nature is simple.", competency: "pl-science", related: ["pl08.sagan-standard"] },
    { id: "pl08.hitchens-razor", name: "Hitchens's razor", description: "What can be asserted without evidence can be dismissed without evidence: the burden of proof lies with the person making the claim.", competency: "pl-science", related: ["pl08.sagan-standard", "pl08.brandolini"] },
    { id: "pl08.sagan-standard", name: "Sagan standard", description: "Extraordinary claims require extraordinary evidence: the lower the prior probability, the stronger the evidence (likelihood ratio) needed to make the claim probable.", competency: "pl-science", related: ["pl08.occams-razor", "pl08.hitchens-razor"] },
    { id: "pl08.brandolini", name: "Brandolini's law", description: "The energy needed to refute nonsense is an order of magnitude greater than the energy needed to produce it (Alberto Brandolini, 2013).", competency: "pl-science", related: ["pl08.hitchens-razor"] },
    { id: "pl08.sturgeon", name: "Sturgeon's law", description: "Ninety percent of everything is crud: every field has mostly mediocre output, so judge a field by its best work, not its average.", competency: "pl-science" },
  ],
  sections: [
    {
      layer: "theory",
      title: "Five rules for belief and attention",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Your attention is the scarcest thing you have. Vendors, consultants, social media and well-meaning relatives send you claims all day. These five rules tell you which explanation to prefer, who has to prove what, how much proof a surprising claim needs, when a rebuttal is worth the effort, and why a bad sample of a field should not put you off the whole field. They are also among the most quotable ideas in the whole track, so getting their origins right matters.`,
        },
        {
          kind: "md",
          md: md`### 1. Occam's razor

**Statement to memorise:** among explanations that fit the evidence equally well, prefer the one that needs fewer assumptions.

- **Origin:** named after **William of Ockham** (c. 1287 to 1347), an English Franciscan philosopher. His own wording was along the lines of *numquam ponenda est pluralitas sine necessitate* ("plurality should never be posited without necessity"). The famous form *entia non sunt multiplicanda praeter necessitatem* ("entities must not be multiplied beyond necessity") **does not appear in his surviving works**; it is usually traced to the Irish Franciscan John Punch (1639). The principle is older: Aristotle and Ptolemy stated versions of it. The name "Occam's razor" dates from the 19th century.
- **Why it holds:** every extra assumption is another thing that could be false, so a story with more parts is, other things equal, less probable. In statistics, a model with more adjustable parameters can fit noise (**overfitting**) and then predict badly. Bayesian model comparison penalises flexible models automatically.
- **Evidence strength:** **solid as a heuristic**, built into statistics and machine learning. **Misquoted** when stated as "the simplest explanation is usually right": the razor compares explanations that fit the evidence equally well, and it says nothing about nature being simple.
- **Limits:** it is a tie-breaker, not a proof. Reality is often complicated (quantum mechanics replaced simpler classical physics because it fitted more evidence). Hanlon's razor, a cousin ("never attribute to malice what is adequately explained by stupidity", usually credited to Robert J. Hanlon in a 1980 joke book), is a useful default for colleagues but not a rule.
- **Example:** an inverter trips every afternoon at 14:00 in July. Explanation A: overheating at peak ambient temperature. Explanation B: a grid operator deliberately targeting your plant. A needs one ordinary assumption; check it first.
- **Say it well:** "Let's start with the boring explanation; if the data rules it out, we'll look further."

### 2. Hitchens's razor

**Statement to memorise:** what can be asserted without evidence can be dismissed without evidence.

- **Origin:** the British-American journalist **Christopher Hitchens**. The line appears in his writing in 2003 and in his book *God Is Not Great* (2007). It restates an old legal and philosophical principle: the **burden of proof** lies on the one who asserts (in Latin, *quod gratis asseritur, gratis negatur*).
- **Why it holds:** if anyone could force you to disprove any claim, you would spend your life refuting inventions. Putting the burden on the claimant keeps the cost of a claim with the person making it.
- **Evidence strength:** a **normative rule** of argument, not an empirical finding; widely accepted in law, science and procurement ("the bidder must demonstrate compliance").
- **Limits:** dismissing a claim is not the same as proving it false. And in safety matters, the burden can sensibly shift: if someone reports a gas smell, you check first and ask for evidence later. Hitchens used it in debates about religion; using it on someone's faith at a family gathering will end the conversation, not win it.
- **Example:** a bidder writes "our modules suffer negligible degradation in desert conditions" with no test data. You do not need to prove otherwise; the claim simply does not score.
- **Say it well:** "Happy to consider it once we see the data; until then, we can't count it."

### 3. The Sagan standard

**Statement to memorise:** extraordinary claims require extraordinary evidence.

- **Origin:** popularised by the astronomer **Carl Sagan** in the television series *Cosmos* (1980). The sociologist Marcello Truzzi had written "an extraordinary claim requires extraordinary proof" in 1978, and the idea goes back to Laplace (the weight of evidence should match the strangeness of the claim) and David Hume's essay on miracles (1748).
- **Why it holds:** it is Bayes' theorem in words. A claim with a low **prior** probability needs evidence with a high **likelihood ratio** (much more likely if the claim is true than if it is false) to become probable.`,
        },
        { kind: "equation", formula: "pl08-bayes-odds" },
        {
          kind: "md",
          md: md`- **Evidence strength:** **solid**, as it follows from probability theory. The judgement is in what counts as "extraordinary", which depends on how well the claim fits established knowledge.
- **Limits:** it can protect existing errors if the prior is set by prejudice (continental drift looked extraordinary in 1912). Keep the door open: extraordinary evidence can and does arrive.
- **Example:** a vendor claims a 30% yield gain from a coating, when typical soiling losses that a coating could address are a fraction of that. Their single in-house report is weak evidence; see the worked example.
- **Say it well:** "That would be a huge result, so I'd want to see it measured independently before we plan on it."

### 4. Brandolini's law (the bullshit asymmetry principle)

**Statement to memorise:** the energy needed to refute nonsense is an order of magnitude bigger than the energy needed to produce it.

- **Origin:** **Alberto Brandolini**, an Italian software developer and consultant, in a January 2013 post on Twitter. He framed it as an observation, not a measurement.
- **Why it holds:** a false claim can be made in one sentence; a refutation needs evidence, context and explanation, and must then reach the same audience. Novel, emotional claims also spread faster: Vosoughi, Roy and Aral (*Science*, 2018) found that false news on Twitter spread farther and faster than true news.
- **Evidence strength:** the "order of magnitude" is a **rule of thumb**, not a measured ratio; the direction is well supported. A classic case: Andrew Wakefield's 1998 paper linking the MMR vaccine to autism was retracted by *The Lancet* in 2010, yet the claim still circulates after years of costly refutation.
- **Limits:** it is a reason to choose your battles, not to give up on correction. Prebunking (warning people about a technique before they meet it) and short, clear corrections help.
- **Example:** in a ministry WhatsApp group, someone forwards "solar panels raise the temperature of the whole city". Writing a full rebuttal costs you an hour. A one-line reply with one reputable source, or a word in person, is usually the better trade.
- **Say it well:** "I could spend the evening refuting this, but the short version is: there's no good evidence for it, and here's one source."

### 5. Sturgeon's law

**Statement to memorise:** ninety percent of everything is crud.

- **Origin:** the American science-fiction writer **Theodore Sturgeon**, answering critics who said most science fiction was rubbish: most of every genre, he replied, is. It appeared in print in *Venture Science Fiction* (March 1958); he had said it in talks earlier in the 1950s (the exact first occasion is uncertain).
- **Why it holds:** quality in most fields follows a skewed distribution: a few excellent works, a long tail of ordinary ones. Judging a field by a random sample therefore judges it by its average, which is always unimpressive.
- **Evidence strength:** **not a measured law**; the 90% is rhetorical. The skewed distribution of quality and impact is well supported in many fields (citations, sales, startup returns), which links to Pareto and power laws (pl05).
- **Limits:** it is not permission to be cynical about everything, and it does not tell you which 10% is good.
- **Example:** most vendor pitch decks you see, most research papers in a crowded field and most proposals in a hackathon are mediocre. That says nothing about the best ones. When you evaluate renewable-energy consultants, sample their best reference projects, not their brochure.
- **Say it well:** "Most of what's out there is average, that's true of every field; the question is what the best people are doing."`,
        },
        {
          kind: "md",
          md: md`### The five at a glance

| Rule | Use it to decide | One-line form | Origin |
|---|---|---|---|
| Occam's razor | Which explanation to check first | Fewer assumptions, other things equal | Ockham, 14th century (wording later) |
| Hitchens's razor | Who has to prove it | No evidence, no obligation | Hitchens, 2003 and 2007 |
| Sagan standard | How much proof a claim needs | Extraordinary claim, extraordinary evidence | Sagan, *Cosmos*, 1980 (Truzzi 1978, Laplace, Hume) |
| Brandolini's law | Whether a rebuttal is worth it | Refuting costs about 10x producing | Brandolini, 2013 |
| Sturgeon's law | How to judge a field | Judge by the best, not the average | Sturgeon, print 1958 |`,
        },
        {
          kind: "matrix",
          title: "Should you rebut it? (Brandolini meets Hitchens)",
          xAxis: ["Low harm if believed", "High harm if believed"],
          yAxis: ["Small reach", "Wide reach"],
          cells: [
            { label: "A short correction with one source", detail: "Many people will see it, but little damage; one clear line, then move on." },
            { label: "Correct properly", detail: "Health, safety, public money: worth the effort; use a short, sourced correction and involve the right authority." },
            { label: "Ignore", detail: "Few people, little harm: the burden of proof is theirs and the cost of a rebuttal is yours." },
            { label: "A quiet word", detail: "Few people but real harm (a relative about to stop medication): talk privately and kindly." },
          ],
          caption: "Top row: claims many people will see. Right column: claims that cause real harm if believed.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Bayes behind the Sagan standard",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "How much should one vendor report move you?",
          given: md`A vendor claims a coating raises annual yield by 30% at desert sites. From what you know of soiling losses and earlier coatings, you judge the prior probability that the claim is true (for your conditions) at 1%. The vendor shows one in-house test report. You judge such a report to be 5 times more likely to exist if the claim is true than if it is false (vendors produce favourable reports for weak products too): likelihood ratio 5.`,
          steps: [
            { md: md`**Prior odds:** $1\% \Rightarrow 1:99 \approx 0.0101$.` },
            { md: md`**Posterior odds:** $0.0101 \times 5 = 0.0505$.` },
            { md: md`**Back to a probability:** $p = \dfrac{0.0505}{1 + 0.0505} \approx 0.048$, about **4.8%**.` },
            { md: md`**What would it take to reach 50%?** Posterior odds of 1 need a likelihood ratio of $1 / 0.0101 = 99$. That is roughly an independent, pre-registered field trial, not a brochure.` },
          ],
          result: md`One in-house report moves an extraordinary claim from 1% to about 5%: it is still very probably false. The Sagan standard is not stubbornness; it is the arithmetic of a low prior. Independent tests multiply: two independent results with likelihood ratio 10 each give a combined factor of 100.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: an independent test",
          given: md`Same claim, but you set the prior at 2%, and an independent laboratory test is available with a likelihood ratio of 20.`,
          steps: [
            { md: md`Prior odds $= 0.02 / 0.98$.` },
            { md: md`= **0.0204**.`, hidden: true, check: { prompt: "Prior odds", answer: 0.0204, tolerance: { abs: 0.0005 } } },
            { md: md`Posterior odds $= 0.0204 \times 20$.` },
            { md: md`= **0.408**.`, hidden: true, check: { prompt: "Posterior odds", answer: 0.408, tolerance: { abs: 0.005 } } },
            { md: md`Posterior probability $= 0.408 / 1.408$.` },
            { md: md`= **0.29**, about 29%.`, hidden: true, check: { prompt: "Posterior probability (fraction)", answer: 0.29, tolerance: { abs: 0.005 } } },
          ],
          result: md`Strong, independent evidence raises the claim from 2% to about 29%: now worth a small pilot of your own, still not worth a national specification.`,
        },
        {
          kind: "md",
          md: md`### Drill: which rule fits?

Say aloud the rule and your one-line reply.

| Situation | Rule | Your line |
|---|---|---|
| "The project is late because the contractor is secretly sabotaging us." | Occam (and Hanlon) | "Before we go there, let's check the material deliveries and the staffing." |
| "Prove to me that this supplement doesn't cure diabetes." | Hitchens | "The person selling it has to show it works; I don't have to show it doesn't." |
| "A startup says its device makes water from desert air at almost no energy cost." | Sagan | "That would break what we know about the energy needed to condense water; I'd need an independent test." |
| A viral video with ten false claims about the grid. | Brandolini | Correct the one that matters most, briefly, with a source. |
| "Most hackathon projects are useless, so hackathons are a waste." | Sturgeon | "Most of everything is average; the question is what the best teams produced." |`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using the razors without cutting people",
      blocks: [
        {
          kind: "md",
          md: md`### In practice

- **In evaluation committees:** Hitchens's razor is already the procurement rule: unsupported claims do not score. Say it as process, not suspicion: "The scoring only counts what is evidenced in the submission."
- **In fault-finding:** Occam's razor sets the order of checks: common causes first, exotic ones later.
- **With investors and startups:** the Sagan standard is your filter for "10x" claims. Ask for independent or customer data.
- **On social media and WhatsApp:** Brandolini's law means you choose a few corrections that matter and keep them short.
- **When judging a field:** Sturgeon's law stops you from dismissing, say, a whole research area because of a few weak papers.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"The simplest explanation is always right."** That misstates Occam. The razor only breaks ties between explanations that fit the evidence equally.
- **Quoting the wrong Latin to Ockham.** "Entities must not be multiplied" is later wording; say "the principle named after William of Ockham".
- **Using Hitchens's razor on faith in a family setting.** It was coined in debates about religion; at home it reads as an attack. Keep it for factual and commercial claims.
- **Treating the Sagan standard as a licence to ignore evidence.** If the extraordinary evidence arrives, update.
- **Quoting Brandolini's "order of magnitude" as a measured fact.** It is a rule of thumb.`,
        },
        {
          kind: "checklist",
          title: "Before you accept a surprising claim",
          items: [
            "Is there a simpler explanation that fits the evidence equally well?",
            "Has the claimant provided evidence, or are they asking you to disprove it?",
            "How surprising is it given what is well established (your prior)?",
            "How much more likely is this evidence if the claim is true than if it is false?",
            "Is the evidence independent of the person who benefits from the claim?",
            "Is a rebuttal worth your time, given reach and harm?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl08-l03-p1",
            type: "short",
            prompt: md`A startup founder pitches you at a networking event: "Our AI software increases any solar plant's output by 25%, guaranteed." Write your spoken reply (4 to 6 sentences) that stays friendly, uses the Sagan standard and Hitchens's razor without naming them in a pretentious way, asks for the specific evidence that would convince you, and proposes a fair next step.`,
            rubric: [
              "Friendly and curious tone; no mockery and no lecture.",
              "Signals that 25% is a very large claim relative to typical losses software could recover (the Sagan standard in plain words).",
              "Places the burden of evidence on the founder (Hitchens's razor in plain words).",
              "Asks for specific, independent evidence: plant data before and after, a control, an independent party, the size and duration.",
              "Proposes a fair next step, such as a small controlled pilot with a success criterion agreed in advance.",
            ],
            modelAnswer: md`"That would be a remarkable result, so I'm curious. Most of the losses software can touch on a well-run plant are a few percent, so 25% would need very strong evidence. Do you have data from a plant before and after, compared against blocks that didn't use the software, ideally checked by someone independent of you? If you can share that, I'd be glad to look. And if the numbers hold up, a small pilot on one section with the success threshold agreed in writing beforehand would be the fair way to test it here."`,
            explanation: md`It keeps the door open, explains why the claim needs strong evidence, puts the burden on the claimant, specifies what good evidence looks like and offers a falsifiable pilot.`,
            concepts: ["pl08.sagan-standard", "pl08.hitchens-razor"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl08-r8", "pl08-r9"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl08-l03-q1",
      type: "mcq",
      prompt: "Which is the most accurate statement of Occam's razor?",
      options: [
        "The simplest explanation is always true.",
        "Among explanations that fit the evidence equally well, prefer the one with fewer assumptions.",
        "Nature is fundamentally simple.",
        "Never attribute to malice what can be explained by incompetence.",
      ],
      answer: 1,
      explanation: md`The razor is a tie-breaker between explanations of equal fit. The last option is Hanlon's razor.`,
      concepts: ["pl08.occams-razor"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl08-l03-q2",
      type: "mcq",
      prompt: "Where does the wording 'entities must not be multiplied beyond necessity' come from?",
      options: [
        "Word for word from William of Ockham's writings",
        "It is later wording, usually traced to John Punch (1639), not found in Ockham's surviving works",
        "Isaac Newton's Principia",
        "Carl Sagan's Cosmos",
      ],
      answer: 1,
      explanation: md`Ockham wrote variants such as "plurality should never be posited without necessity". The famous wording came later.`,
      concepts: ["pl08.occams-razor"],
      difficulty: 2,
    },
    {
      id: "pl08-l03-q3",
      type: "numeric",
      prompt: md`Prior probability 5%, likelihood ratio of the evidence 10. What is the posterior probability, as a percentage? (one decimal)`,
      answer: 34.5,
      tolerance: { abs: 0.3 },
      unit: "%",
      explanation: md`Prior odds $= 0.05/0.95 = 0.0526$. Posterior odds $= 0.526$. Probability $= 0.526/1.526 = 0.345$, about 34.5%.`,
      concepts: ["pl08.sagan-standard"],
      difficulty: 2,
    },
    {
      id: "pl08-l03-q4",
      type: "decision",
      prompt: md`In a large family WhatsApp group, someone forwards a long video with several false claims about electricity prices. It is mostly harmless but widely seen. What do you do?`,
      options: [
        { text: "Write a detailed point-by-point rebuttal.", score: 0.3, feedback: "Brandolini's law: it costs you an evening and few will read it." },
        { text: "Reply once, briefly and kindly, correcting the main point with one reputable source, then move on.", score: 1, feedback: "Wide reach but low harm: a short sourced correction is the best trade." },
        { text: "Call the sender out publicly for spreading lies.", score: 0, feedback: "Public shaming in a family group damages the relationship and hardens the belief." },
      ],
      explanation: md`Choose battles by reach and harm, and keep corrections short and sourced.`,
      concepts: ["pl08.brandolini"],
      difficulty: 1,
    },
    {
      id: "pl08-l03-q5",
      type: "multi",
      prompt: "Which attributions are correct? (Select all that apply.)",
      options: [
        "'Extraordinary claims require extraordinary evidence': popularised by Carl Sagan in Cosmos (1980)",
        "Brandolini's law: Alberto Brandolini, 2013",
        "Sturgeon's law: Theodore Sturgeon, a science-fiction writer",
        "Hitchens's razor: first stated by Aristotle",
        "Occam's razor: named after a 14th-century English Franciscan",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`Hitchens's razor is named after Christopher Hitchens (2003, 2007), although the burden-of-proof principle it restates is old.`,
      concepts: ["pl08.sagan-standard", "pl08.brandolini", "pl08.sturgeon", "pl08.hitchens-razor", "pl08.occams-razor"],
      difficulty: 1,
    },
    {
      id: "pl08-l03-q6",
      type: "mcq",
      prompt: "A colleague says: 'I read five research papers on demand response and they were all weak, so the whole field is useless.' Which idea best answers this?",
      options: ["Hitchens's razor", "Sturgeon's law", "The Sagan standard", "Occam's razor"],
      answer: 1,
      explanation: md`Most of every field is mediocre; judge it by its best work, not a random sample.`,
      concepts: ["pl08.sturgeon"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl08-l03-f1", front: "Occam's razor (accurate form)", back: "Among explanations that fit the evidence equally well, prefer the one with fewer assumptions.", concepts: ["pl08.occams-razor"] },
    { id: "pl08-l03-f2", front: "Ockham's own wording", back: "Numquam ponenda est pluralitas sine necessitate: plurality should never be posited without necessity. William of Ockham, c. 1287 to 1347.", concepts: ["pl08.occams-razor"] },
    { id: "pl08-l03-f3", front: "Why simpler models predict better", back: "Each assumption can be false; extra parameters fit noise (overfitting) and then predict badly.", concepts: ["pl08.occams-razor"] },
    { id: "pl08-l03-f4", front: "Hitchens's razor", back: "What can be asserted without evidence can be dismissed without evidence (Christopher Hitchens, 2003; God Is Not Great, 2007).", concepts: ["pl08.hitchens-razor"] },
    { id: "pl08-l03-f5", front: "Sagan standard: origin", back: "Carl Sagan, Cosmos (1980); earlier Marcello Truzzi (1978), Laplace, Hume on miracles (1748).", concepts: ["pl08.sagan-standard"] },
    { id: "pl08-l03-f6", front: "Bayes in odds form", back: md`Posterior odds $=$ prior odds $\times$ likelihood ratio.`, concepts: ["pl08.sagan-standard"] },
    { id: "pl08-l03-f7", front: "1% prior: what likelihood ratio gets you to 50%?", back: "About 99 (prior odds 1:99).", concepts: ["pl08.sagan-standard"] },
    { id: "pl08-l03-f8", front: "Brandolini's law", back: "The energy needed to refute nonsense is an order of magnitude bigger than to produce it (Alberto Brandolini, 2013).", concepts: ["pl08.brandolini"] },
    { id: "pl08-l03-f9", front: "Sturgeon's law and its lesson", back: "Ninety percent of everything is crud (Theodore Sturgeon; print 1958). Judge a field by its best work.", concepts: ["pl08.sturgeon"] },
    { id: "pl08-l03-f10", front: "Hanlon's razor", back: "Never attribute to malice what is adequately explained by stupidity; a cousin of Occam, usually credited to Robert J. Hanlon (1980).", concepts: ["pl08.occams-razor"] },
  ],
};

export default lesson;
