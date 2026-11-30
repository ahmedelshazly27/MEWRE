import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl01-l01",
  title: "Mental models, the latticework and the map",
  summary:
    "What a mental model is (Craik), why Munger argued for a latticework of models from many fields, why a single favourite model distorts what you see (the law of the instrument), and why every model is a simplified map that must never be confused with the territory (Korzybski, Box).",
  minutes: 40,
  objectives: [
    "You can state Craik's idea of a mental model and Munger's latticework in one sentence each, with origin and date.",
    "You can explain the law of the instrument and spot it in a meeting (including in yourself).",
    "You can use 'the map is not the territory' and 'all models are wrong, some are useful' correctly, with their real sources.",
    "You can run a three-lens check on a real decision: name at least three models from different fields and what each predicts.",
  ],
  concepts: [
    { id: "pl01.mental-model", name: "Mental model", description: "A small-scale internal representation of how part of the world works, used to predict and explain (Craik, 1943).", competency: "pl-thinking", related: ["pl01.latticework", "pl01.map-territory"] },
    { id: "pl01.latticework", name: "Latticework of mental models", description: "Munger's idea (USC Business School talk, 1994) that sound judgement comes from holding the big models of many disciplines and hanging experience on them, rather than relying on one field.", competency: "pl-thinking", related: ["pl01.mental-model", "pl01.law-of-instrument"] },
    { id: "pl01.law-of-instrument", name: "Law of the instrument", description: "Whoever holds one tool sees every problem as suited to it (Kaplan 1964; Maslow 1966; Munger's 'man with a hammer').", competency: "pl-thinking", related: ["pl01.latticework"] },
    { id: "pl01.map-territory", name: "The map is not the territory", description: "Korzybski (1931 talk, 1933 book): any representation leaves things out; it is useful only if its structure matches the reality that matters. Box: all models are wrong, some are useful.", competency: "pl-thinking", related: ["pl01.mental-model"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Five ideas about thinking with models",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You already collect named laws and effects. The difference between a collector and a polymath is **use**: knowing which idea fits the situation in front of you, what it leaves out, and how to say it in one natural sentence. At the ministry you sit between engineers, finance people, lawyers and officials, each with their own favourite model. The person who can see a problem through several of those lenses, and say so calmly, is the person whose summary gets adopted.`,
        },
        {
          kind: "md",
          md: md`### 1. Mental model

> **Memorise:** "A mental model is a small working copy of reality in your head that you run forward to predict what will happen."

- **Origin:** Kenneth **Craik**, a Scottish psychologist, in *The Nature of Explanation* (Cambridge University Press, 1943). He proposed that the mind carries a "small-scale model" of external reality and of its own possible actions, and tries out alternatives on the model before acting. Philip Johnson-Laird developed the idea in *Mental Models* (1983).
- **Why it holds:** acting in the real world is slow and costly; simulating it is cheap. An engineer who pictures current as water in a pipe is running a model. So is a director who expects a contractor to slow down once the advance payment is spent.
- **Evidence strength:** **solid** as a description of cognition (a large research programme on reasoning with mental models). The popular claim that "learning 100 models makes you wise" is **not tested**: treat it as practitioner advice.
- **Limits:** a model is only as good as its fit. A wrong model run confidently is worse than no model, because it feels like knowledge.
- **Example:** you predict that a PV tender will attract fewer bids if the bid bond is raised. You did not run the tender twice: you ran a model of bidder behaviour.
- **Say it well:** "My mental model here is simple: if we make bidding more expensive, fewer people bid. Does anyone see it differently?"

### 2. The latticework of mental models

> **Memorise:** "Hang your experience on the big models from many disciplines, not on one."

- **Origin:** Charlie **Munger** (Berkshire Hathaway vice chairman), in a talk at the University of Southern California business school in 1994, later printed as "A Lesson on Elementary, Worldly Wisdom" in *Poor Charlie's Almanack* (edited by Peter Kaufman, 2005). He said you need models from many disciplines, arrayed on a "latticework", and that roughly 80 or 90 important models carry most of the load.
- **Why it holds:** real problems do not respect university departments. A tender has engineering, economics (incentives), psychology (bias in evaluation committees) and law in it at once. Each model catches errors the others miss.
- **Evidence strength:** **mixed, but supportive.** There is no experiment on the latticework itself. The closest evidence is Philip **Tetlock**'s *Expert Political Judgment* (2005): over about two decades of forecasts, experts who drew on many ideas ("foxes", after Isaiah Berlin's essay *The Hedgehog and the Fox*, 1953) forecast better than experts who organised everything around one big idea ("hedgehogs").
- **Limits:** breadth without depth is trivia. Munger also insisted on mastering the basics of each model, and on staying inside your circle of competence (lesson 3).
- **Example:** a director asks why a contractor's schedule keeps slipping. Engineering says: the critical path. Economics says: the delay penalty is capped, so speed is not worth paying for. Psychology says: the planning fallacy. All three are true, and the fix needs all three.
- **Say it well:** "I tried looking at this from three angles: the technical one, the incentives, and plain human optimism. They point the same way."

### 3. The law of the instrument (the man with a hammer)

> **Memorise:** "If the only tool you have is a hammer, everything looks like a nail."

- **Origin:** Abraham **Kaplan** wrote in *The Conduct of Inquiry* (1964): "Give a small boy a hammer, and he will find that everything he encounters needs pounding." Abraham **Maslow** wrote in *The Psychology of Science* (1966) that it is tempting, if the only tool you have is a hammer, to treat everything as if it were a nail. Munger called it "man with a hammer" syndrome.
- **Why it holds:** familiar tools are cheap to use and make us feel competent, so we reach for them first and reframe the problem to fit them. Professional training deepens the groove.
- **Evidence strength:** **solid as an observation** (related findings on functional fixedness and the Einstellung effect, where a learned method blocks a better one). The aphorism itself is not a measured law.
- **Limits:** sometimes the hammer really is the right tool. Specialists are valuable precisely because they have a very good hammer. The problem is having only one.
- **Example:** a finance analyst treats every project as an NPV question; an engineer treats every delay as a technical problem; a lawyer treats every dispute as a contract clause. In a steering committee you can hear all three at once.
- **Say it well:** "I might be the man with a hammer here, since I am an engineer, so let me ask finance how they see it."

### 4. The map is not the territory

> **Memorise:** "A map is not the territory it represents, but if correct, it has a similar structure, which is what makes it useful."

- **Origin:** Alfred **Korzybski**, Polish-American engineer and founder of general semantics. He presented the idea in a paper at a meeting of the American Association for the Advancement of Science in New Orleans in December 1931 and printed it in *Science and Sanity* (1933). Related: "the word is not the thing". Fiction made the same point: Lewis Carroll's map "on the scale of a mile to the mile" (*Sylvie and Bruno Concluded*, 1893) and Jorge Luis Borges's one-paragraph story "On Exactitude in Science" (1946), in which an empire's perfect 1:1 map is useless.
- **Why it holds:** a map is useful *because* it leaves things out. That means it is always wrong somewhere. Trouble starts when you forget which things it left out.
- **Evidence strength:** **solid** as a logical point; it is a principle, not an empirical finding.
- **Limits:** "the map is not the territory" is not an excuse to ignore maps. Without the model you have nothing to check reality against.
- **Example:** a PV yield report (the map) says 2,000 kWh/kWp; the plant (the territory) has dust storms, inverter trips and a grid that curtails at noon. A dashboard showing 100 % of KPIs green is a map; the contractor's site is the territory.
- **Say it well:** "The report is a good map, but let's go and look at the territory before we sign."

### 5. All models are wrong, but some are useful

> **Memorise:** "All models are wrong, but some are useful." (George Box)

- **Origin:** the British statistician George E. P. **Box**. In "Science and Statistics" (*Journal of the American Statistical Association*, 1976) he wrote that since all models are wrong, the scientist cannot obtain a correct one by excessive elaboration. The famous wording "all models are wrong but some are useful" appears in his 1979 paper "Robustness in the strategy of scientific model building".
- **Why it holds:** same mechanism as Korzybski: simplification is the point. Box added the practical test: do not ask "is it true?" but "is it **illuminating and useful** for this decision?"
- **Evidence strength:** **solid** as methodology, and often **misused** as an excuse to defend a bad model ("all models are wrong anyway").
- **Limits:** "useful" is relative to a purpose. A model useful for a 20-year tariff decision may be useless for tomorrow's dispatch.
- **Example:** a simple levelised-cost spreadsheet is "wrong" (it ignores curtailment and grid costs) but useful for ranking bids. It is not useful for deciding where to connect the plant.
- **Say it well:** "It is a simplified model, like all of them; the question is whether it is good enough for this particular decision."`,
        },
        {
          kind: "md",
          md: md`### One table to remember the five

| Idea | Who and when | Evidence | One-line use |
|---|---|---|---|
| **Mental model** | Craik, 1943 | Solid (cognitive science) | "What is my model of what happens next?" |
| **Latticework** | Munger, USC talk 1994 | Mixed, supportive (Tetlock's foxes) | "Look at it from three fields." |
| **Law of the instrument** | Kaplan 1964, Maslow 1966 | Solid observation | "Am I just using my favourite hammer?" |
| **Map is not territory** | Korzybski, 1931 talk, 1933 book | Logical principle | "What did the report leave out?" |
| **All models are wrong** | Box, 1976 and 1979 | Solid methodology, often misused | "Useful for *this* decision?" |`,
        },
        {
          kind: "matrix",
          title: "Breadth and depth: four kinds of thinker",
          xAxis: ["Few models", "Many models"],
          yAxis: ["Shallow", "Deep"],
          cells: [
            { label: "The specialist (hedgehog)", detail: "One model, mastered. Excellent inside the field, blind outside it. The man with a hammer." },
            { label: "The latticework thinker (fox)", detail: "Many models, each understood well enough to know its limits. Munger's goal and yours." },
            { label: "The novice", detail: "Few models, loosely held. Learns fastest by mastering one field first." },
            { label: "The trivia collector", detail: "Many names, no mechanisms. Impressive at dinner, wrong in decisions." },
          ],
          caption: "The aim is the top-right: breadth of models, each with enough depth to know when it does not apply.",
        },
        {
          kind: "widget",
          widget: "concept-map",
          props: { module: "pl01" },
          caption: "How the ideas of this module connect: models, the tools for building them (first principles, inversion, second order) and the tools for checking them (razors, Feynman).",
        },
      ],
    },
    {
      layer: "applied",
      title: "The three-lens check, taken apart",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Why is the rooftop solar uptake low? Three lenses on one question",
          given: md`Illustrative. A director asks you in a meeting: "We offered a rooftop solar scheme for homes. Why have so few households applied?" You have a few minutes to think. Your first instinct, as an engineer, is technical (panel efficiency, dust, heat).`,
          steps: [
            { md: md`**Name your hammer.** Your default model is technical. Say it to yourself: "I am about to explain this with engineering because that is what I know best." This is the law of the instrument, caught early.` },
            { md: md`**Lens 1, engineering:** is the system good enough? Yield in Kuwait is high, so the technology is probably not the main barrier. Prediction: if technology were the barrier, uptake would be low everywhere with the same panels. It is not, in sunnier markets with higher tariffs.` },
            { md: md`**Lens 2, economics (incentives):** what does a household gain? If grid electricity is heavily subsidised for homes, the saving per kWh is tiny, so the payback is very long regardless of how good the panels are. Prediction: uptake rises sharply where the household's price per kWh is higher.` },
            { md: md`**Lens 3, psychology (friction and defaults):** how many steps does a household take to apply? Each form, approval and site visit cuts the number who finish. Prediction: simplifying the process raises applications even with the same economics.` },
            { md: md`**Check the map against the territory.** Before presenting, ask: what data would distinguish these? Applications started versus completed (friction), uptake by tariff category (incentives), complaints about performance (technology).` },
            { md: md`**Say it well, in under 30 seconds:** "I see three possible reasons: the technology, the economics for the household, and the hassle of applying. My guess is the economics matter most, but we can test it quickly: how many people started the application and did not finish?"` },
          ],
          result: md`Three lenses from three fields turned an engineer's instinct into a balanced answer with a test. Notice that you did not need to name Munger or Maslow: the models did the work, and the names stayed in your head.`,
        },
        {
          kind: "md",
          md: md`### Drill: name the lenses (say each answer out loud in under 20 seconds)

| Situation | Lens 1 | Lens 2 | Lens 3 |
|---|---|---|---|
| A contractor keeps missing monthly reports | Process (no template, no owner) | Incentives (no penalty, no payment link) | Psychology (reports feel pointless if nobody replies) |
| A startup's pilot customer will not sign the contract | Product (did it work?) | Economics (is the value bigger than the price?) | Organisation (who signs, and what is their risk?) |
| Your cousin's restaurant is busy but loses money | Accounting (costs per cover) | Pricing (price vs value) | Operations (waste, staffing peaks) |
| Attendance at a ministry training is low | Timing (clashes with peak work) | Incentives (counts for nothing) | Social proof (nobody senior goes) |

For each, finish the sentence: "My default lens would be ..., so let me also check ...".`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using models without sounding like a textbook",
      blocks: [
        {
          kind: "md",
          md: md`### Where this shows up in your week

- **Ministry meetings:** when people argue, they are often running different models without saying so. Naming the models ("you are looking at it as a cost question, he is looking at it as a schedule question") calms the room and makes you the integrator.
- **Investors and founders:** investors love a founder who can say what their own model leaves out. "Our model assumes the tariff stays flat; if it rises, the case gets better, not worse."
- **Diwaniya and family:** the same skill sounds like good judgement, not theory. Never say "according to Munger's latticework". Say "there are a few ways to look at it".

**Story first, name second, and often no name at all.** Bring in a named idea only when the listener would enjoy it or when it saves time ("the map is not the territory" is short and widely known).`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Name-dropping.** Quoting models to win an argument makes you sound pretentious and invites someone to test whether you really understand them.
- **The new hammer.** After learning a model you see it everywhere. Within a month of learning about incentives, every problem looks like an incentive problem.
- **Treating the map as truth.** Defending a spreadsheet's output against what the site engineer saw yesterday.
- **"All models are wrong" as a shield.** Using Box to excuse a model that fails the one test that matters: is it useful for this decision?`,
        },
        {
          kind: "checklist",
          title: "Before you give a view on a non-trivial problem",
          items: [
            "What is my default lens (my hammer)?",
            "Which two other fields would see this differently, and what would each predict?",
            "What does my model (report, spreadsheet, dashboard) leave out?",
            "Is the model good enough for this decision, or only for a different one?",
            "What single piece of data would tell the lenses apart?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl01-l01-p1",
            type: "short",
            prompt: md`Pick a real decision you face this month (at the ministry, in a venture, or in the family). Write what you would say in a meeting or conversation, in about 120 to 180 words, that: (1) names your default lens honestly; (2) looks at the problem through at least two other lenses from different fields and says what each predicts; (3) names one thing your main map (report, plan, spreadsheet) leaves out; (4) ends with a concrete test or next step. Do not name any thinker unless it would sound natural.`,
            rubric: [
              "Names a real, specific decision and the speaker's default lens.",
              "Uses at least two further lenses from genuinely different fields (for example economics, psychology, law, operations), each with a concrete prediction.",
              "Identifies something specific the main model or document leaves out (map vs territory).",
              "Ends with a testable next step or a piece of data that would distinguish the explanations.",
              "Sounds natural and spoken: short sentences, no lecturing, no name-dropping.",
            ],
            modelAnswer: md`"We need to decide whether to extend the consultant's contract for the PV feasibility study by three months. My instinct, as an engineer, is to look at the technical work: is the yield analysis finished? It mostly is. But two other angles matter. From the incentive side, the consultant is paid by time, so an extension rewards slowness; a fixed-price extension for named deliverables would change that. From the organisational side, part of the delay is ours: they waited six weeks for our grid data. If we ignore that, we blame them for our gap. And the progress report we are looking at shows hours spent, not what is finished, so it is a map that leaves out the one thing we care about. My proposal: we agree a short extension at a fixed price for three named deliverables, and we commit to sending the grid data by a date we control."`,
            explanation: md`A strong answer is honest about the default lens, uses real alternatives with predictions, and turns the analysis into a decision.`,
            concepts: ["pl01.latticework", "pl01.law-of-instrument", "pl01.map-territory"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl01-r1", "pl01-r2", "pl01-r3", "pl01-r4", "pl01-r9"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl01-l01-q1",
      type: "mcq",
      prompt: "Who first described the mind as carrying a 'small-scale model' of external reality, and when?",
      options: ["Charlie Munger, 1994", "Kenneth Craik, 1943", "Alfred Korzybski, 1933", "Daniel Kahneman, 2011"],
      answer: 1,
      explanation: md`Craik, *The Nature of Explanation* (1943). Munger popularised the latticework of models in 1994; Korzybski wrote about maps and territories.`,
      concepts: ["pl01.mental-model"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl01-l01-q2",
      type: "mcq",
      prompt: "What is the best available evidence that drawing on many models improves judgement?",
      options: [
        "Munger's investment returns",
        "A randomised trial of people taught 100 mental models",
        "Tetlock's long-run study in which 'foxes' who drew on many ideas forecast better than single-idea 'hedgehogs'",
        "Craik's experiments in 1943",
      ],
      answer: 2,
      explanation: md`Tetlock's *Expert Political Judgment* (2005) is the closest systematic evidence. One investor's track record is an anecdote, and no trial of "learning 100 models" exists.`,
      concepts: ["pl01.latticework"],
      difficulty: 2,
    },
    {
      id: "pl01-l01-q3",
      type: "multi",
      prompt: "Which statements about 'all models are wrong, but some are useful' are accurate? (Select all that apply.)",
      options: [
        "It comes from the statistician George Box",
        "The exact 'but some are useful' wording appears in his 1979 paper",
        "It means any model is as good as any other",
        "The right test is whether the model is useful for the specific decision",
        "It was coined by Korzybski",
      ],
      answer: [0, 1, 3],
      explanation: md`Box, 1976 ("all models are wrong") and 1979 (the full wording). It is a test of usefulness for a purpose, not permission to use a bad model.`,
      concepts: ["pl01.map-territory"],
      difficulty: 2,
    },
    {
      id: "pl01-l01-q4",
      type: "decision",
      prompt: md`In a steering committee, the finance representative says the delay is "purely a cash-flow problem", the engineer says it is "purely a design problem", and both are getting irritated. What do you say?`,
      options: [
        { text: "\"Actually, according to Munger's latticework, you are both wrong.\"", score: 0.1, feedback: "Name-dropping, and it insults both of them." },
        { text: "\"I think you are both right, and looking at different parts of it. If design changes are delaying payments and late payments are slowing design, the two feed each other. Can we put both on one timeline?\"", score: 1, feedback: "You name both lenses, connect them and propose a concrete step, without theory." },
        { text: "Stay quiet and let the chair decide.", score: 0.3, feedback: "Safe, but you had the integrating view and did not offer it." },
        { text: "Side with the engineer, since you are an engineer too.", score: 0.1, feedback: "The law of the instrument in action." },
      ],
      explanation: md`The latticework is most useful when you use it to integrate other people's models, in plain language.`,
      concepts: ["pl01.latticework", "pl01.law-of-instrument"],
      difficulty: 2,
    },
    {
      id: "pl01-l01-q5",
      type: "order",
      prompt: "Order these by date of origin, earliest first.",
      items: [
        "Lewis Carroll's mile-to-the-mile map (1893)",
        "Korzybski's 'the map is not the territory' talk (1931)",
        "Craik's small-scale model (1943)",
        "Kaplan's boy with a hammer (1964)",
        "Box's 'all models are wrong' (1976)",
        "Munger's latticework talk at USC (1994)",
      ],
      explanation: md`1893, 1931, 1943, 1964, 1976, 1994. Dates are worth memorising: they anchor the ideas when you mention them.`,
      concepts: ["pl01.map-territory", "pl01.mental-model", "pl01.law-of-instrument", "pl01.latticework"],
      difficulty: 1,
    },
    {
      id: "pl01-l01-q6",
      type: "mcq",
      prompt: "A consultant's dashboard shows every KPI green, but the site engineer reports cracked foundations. Which idea fits best?",
      options: ["Law of the instrument", "The map is not the territory", "Latticework of models", "Occam's razor"],
      answer: 1,
      explanation: md`The dashboard is a map that leaves out what matters. Go and look at the territory.`,
      concepts: ["pl01.map-territory"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl01-l01-f1", front: "Mental model (Craik, 1943)", back: "A small working copy of reality in your head that you run forward to predict what will happen.", concepts: ["pl01.mental-model"] },
    { id: "pl01-l01-f2", front: "Latticework of mental models: who, where, when?", back: "Charlie Munger, talk at the USC business school, 1994 ('A Lesson on Elementary, Worldly Wisdom').", concepts: ["pl01.latticework"] },
    { id: "pl01-l01-f3", front: "Munger: how many models carry most of the load?", back: "About 80 or 90 important models.", concepts: ["pl01.latticework"] },
    { id: "pl01-l01-f4", front: "Evidence for breadth of models", back: "Tetlock, Expert Political Judgment (2005): foxes (many ideas) forecast better than hedgehogs (one big idea).", concepts: ["pl01.latticework"] },
    { id: "pl01-l01-f5", front: "Law of the instrument: two sources", back: "Kaplan, The Conduct of Inquiry (1964): the boy with a hammer. Maslow, The Psychology of Science (1966): if the only tool is a hammer...", concepts: ["pl01.law-of-instrument"] },
    { id: "pl01-l01-f6", front: "The map is not the territory: who and when?", back: "Alfred Korzybski, AAAS meeting paper 1931, published in Science and Sanity (1933).", concepts: ["pl01.map-territory"] },
    { id: "pl01-l01-f7", front: "Korzybski's full sentence", back: "A map is not the territory it represents, but if correct, it has a similar structure to the territory, which accounts for its usefulness.", concepts: ["pl01.map-territory"] },
    { id: "pl01-l01-f8", front: "All models are wrong, but some are useful", back: "George Box: 'all models are wrong' 1976; full wording 1979. Test: useful for this decision?", concepts: ["pl01.map-territory"] },
    { id: "pl01-l01-f9", front: "The perfect 1:1 map story", back: "Borges, 'On Exactitude in Science' (1946); earlier Lewis Carroll's mile-to-the-mile map (1893).", concepts: ["pl01.map-territory"] },
    { id: "pl01-l01-f10", front: "Say it well: the three-lens line", back: "\"There are a few ways to look at this: the technical side, the incentives, and the human side.\"", concepts: ["pl01.latticework"] },
  ],
};

export default lesson;
