import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl01-l02",
  title: "First principles, Fermi estimates and inversion",
  summary:
    "Two ways to build a model you can trust: reason up from first principles (Aristotle's archai, the modern contrast with reasoning by analogy) and estimate anything with a Fermi chain of labelled assumptions. Then two ways to stress-test it: invert the problem (Jacobi, Munger) and run a pre-mortem (Klein).",
  minutes: 50,
  takeaway: "Build numbers from basic facts you can check and multiply rough factors; then turn the plan upside down and ask how it would fail, while it is still cheap to fix.",
  apply: "At the kick-off of your next task or project this week, run a ten-minute pre-mortem: everyone writes silently why it failed a year from now, juniors speak first, and the top three risks get an owner and a date. Note which risk nobody had raised before.",
  objectives: [
    "You can explain first-principles thinking and when reasoning by analogy is the better choice.",
    "You can build a Fermi estimate as a product of labelled factors and use the geometric mean for a factor you can only bound.",
    "You can invert a goal into its failure modes and turn them into rules.",
    "You can run a ten-minute pre-mortem in a project meeting.",
  ],
  concepts: [
    { id: "pl01.first-principles", name: "First-principles thinking", description: "Reducing a problem to the basic facts you are sure of (physics, costs of inputs, constraints) and reasoning up from them, instead of copying what others do (reasoning by analogy).", competency: "pl-thinking", related: ["pl01.fermi-estimation", "pl01.mental-model"] },
    { id: "pl01.fermi-estimation", name: "Fermi estimation", description: "Estimating an unknown quantity as a product of factors you can estimate, each assumption labelled, so errors partly cancel and can be checked.", competency: "pl-thinking", related: ["pl01.first-principles"] },
    { id: "pl01.inversion", name: "Inversion", description: "Solving a problem backwards: ask what would guarantee failure, then avoid it (Jacobi's 'always invert', Munger).", competency: "pl-thinking", related: ["pl01.pre-mortem"] },
    { id: "pl01.pre-mortem", name: "Pre-mortem", description: "Before a project starts, the team imagines it has failed and writes down why (Klein, 2007); a structured form of inversion using prospective hindsight.", competency: "pl-thinking", related: ["pl01.inversion"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Building models up, and turning them upside down",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Officials and investors constantly hand you numbers you cannot check on the spot: "this will cost 40 million", "the market is huge", "nobody will apply". First principles and Fermi estimates let you test a number in two minutes with a pen. Inversion and the pre-mortem let you find the ways a project or a venture will fail while it is still cheap to fix them. Together they are the most practical thinking tools in this module.`,
        },
        {
          kind: "timeline",
          title: "From Aristotle to the pre-mortem",
          events: [
            { year: -350, label: "Aristotle on first principles (archai)", detail: "Around 350 BCE in Athens; dates of his works are approximate." },
            { year: 1637, label: "Descartes, Discourse on the Method", detail: "Doubt everything that can be doubted; split problems into parts." },
            { year: 1829, label: "Jacobi inverts elliptic integrals", detail: "The mathematical work behind 'always invert' (attributed saying)." },
            { year: 1945, label: "Fermi's paper scraps at the Trinity test", detail: "16 July, New Mexico: the first nuclear explosion." },
            { year: 1986, label: "Munger's 'prescriptions for guaranteed misery'", detail: "Graduation speech at the Harvard School, Los Angeles." },
            { year: 1989, label: "Prospective hindsight studied", detail: "Mitchell, Russo and Pennington: imagining an outcome as already happened." },
            { year: 2007, label: "Klein's pre-mortem in Harvard Business Review", detail: "The technique becomes a standard project tool." },
          ],
          caption: "More than two thousand years separate the first and last entries; the tools are old ideas given practical form.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Aristotle and Descartes?",
          md: md`**Aristotle** (384 to 322 BCE) was a Greek philosopher, a student of Plato in Athens and the teacher of the young Alexander the Great, who later conquered an empire from Greece to India. Aristotle wrote on logic, physics, biology, ethics and politics, and asked how real knowledge can be built from secure starting points. His works were translated into Arabic in Abbasid **Baghdad** in the 8th to 10th centuries; Arabic writers called him *al-mu'allim al-awwal*, 'the First Teacher', and Ibn Rushd's commentaries on him later shaped European universities. **René Descartes** (1596 to 1650) was a French philosopher and mathematician who lived mostly in the Dutch Republic. He wrote during the **Thirty Years' War** (1618 to 1648), a devastating religious and political war in central Europe, when old certainties were collapsing and the new sciences of Galileo were challenging church teaching. His method: doubt everything that can be doubted, then rebuild from what is certain.`,
        },
        {
          kind: "md",
          md: md`### 1. First-principles thinking

> **Memorise:** "Break it down to what you know is true, then reason up from there, instead of copying what everyone else does."

- **Origin:** **Aristotle** (4th century BCE) used *archai*, first principles, for the starting points from which knowledge of a subject is demonstrated (*Physics*, book I; *Posterior Analytics*). René **Descartes** (*Discourse on the Method*, 1637) made a method of doubting everything that could be doubted and dividing problems into parts. In business the phrase was popularised in the 2010s by Elon Musk, who contrasted it with **reasoning by analogy** ("this is how it has always been done, so it will cost what it has always cost").
- **Why it holds:** analogies carry hidden assumptions forward. When the assumptions have changed (a new technology, a new price, a new rule), the analogy gives the old answer to a new problem. Going back to the constraints that cannot change (physics, the cost of the inputs, the law) exposes the gap.
- **Evidence strength:** **solid as logic**, **anecdotal as a business method.** The stories of people who "reasoned from first principles" and succeeded are survivorship-prone (pl02 covers survivorship bias).
- **Limits:** it is slow and it throws away accumulated experience. Many "obvious" practices encode lessons nobody wrote down (pl07 covers Chesterton's fence). Use analogy for most decisions; use first principles when the stakes are high or the conditions have changed.
- **Example:** someone says a desert PV plant "must" be cleaned weekly because a plant elsewhere does. First principles: soiling loss per day here, energy price, cost of one cleaning. The answer is a calculation, not a custom.
- **Say it well:** "Before we copy what others do, can we work out from the basics what it should cost here?"`,
        },
        {
          kind: "flow",
          title: "First principles in five steps",
          steps: [
            { label: "State the claim", detail: "\"Cleaning weekly is necessary\"" },
            { label: "List the assumptions", detail: "Which are custom, which are physics?" },
            { label: "Keep only the hard facts", detail: "Soiling rate, energy price, cost per cleaning" },
            { label: "Rebuild the answer", detail: "Calculate from those facts" },
            { label: "Compare with the analogy", detail: "If they differ, find out why before acting" },
          ],
          caption: "The last step matters: a big gap between the two answers is either an opportunity or a lesson you have not yet learned.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Enrico Fermi, and what was the Trinity test?",
          md: md`**Enrico Fermi** (1901 to 1954) was an Italian physicist who won the Nobel Prize in 1938. That same year Mussolini's fascist government passed anti-Jewish laws; Fermi's wife Laura was Jewish, so after collecting the prize in Stockholm the family went straight on to the United States. During the Second World War he joined the **Manhattan Project**, the secret American, British and Canadian programme to build an atomic bomb before Nazi Germany could. In Chicago in December 1942 his team built the first nuclear reactor. On **16 July 1945** the project tested the first atomic bomb in the New Mexico desert, code-named **Trinity**. About three weeks later, on 6 and 9 August, atomic bombs destroyed the Japanese cities of Hiroshima and Nagasaki. Fermi's paper-scrap estimate that morning became the most famous example of a quick, rough calculation done under pressure.`,
        },
        {
          kind: "md",
          md: md`### 2. Fermi estimation

> **Memorise:** "Break an unknown number into factors you can guess, multiply, and label every assumption."

- **Origin:** the physicist Enrico **Fermi** (1901 to 1954) was famous for quick order-of-magnitude estimates and the classic "how many piano tuners are there in Chicago?" is attributed to his teaching. At the Trinity nuclear test on 16 July 1945 he dropped scraps of paper as the blast wave arrived and, from how far they moved, estimated a yield of about 10 kilotons of TNT. The measured yield was about twice that (published figures vary), which is the right order of magnitude from a handful of paper.
- **Why it holds:** you know more than you think about the parts of a problem. When you multiply several independent guesses, some are too high and some too low, so the errors **partly cancel**. Each labelled factor can also be checked or replaced later.
- **Evidence strength:** **solid** as a practice in physics, engineering and consulting; its accuracy depends on independent factors and honest bounds.
- **Limits:** one wildly wrong factor (an order of magnitude) ruins the result, and errors do not cancel if all your guesses lean the same way (an optimistic founder estimating a market).
- **Example:** below, how many panels a Kuwaiti villa would need.
- **Say it well:** "Let me do a quick back-of-the-envelope check: if it is roughly this times this, we get about ..., so 40 million sounds high."

The structure is a product of factors:`,
        },
        { kind: "equation", formula: "pl01-fermi-product" },
        {
          kind: "md",
          md: md`When you can only bound a factor ("somewhere between 10 and 1,000"), do not take the arithmetic middle (505). Take the **geometric mean**, which is the middle on a logarithmic scale:`,
        },
        { kind: "equation", formula: "pl01-geometric-mean" },
        {
          kind: "explain",
          prompt: "Why do errors partly cancel when you multiply several rough factors in a Fermi estimate, and when do they not?",
          answer: "If your guesses are independent, some will be too high and some too low, so the product drifts less than the worst single guess. Each factor is also labelled, so you can find and fix the weak one later. The cancelling fails when all your guesses lean the same way, for example an optimistic founder estimating every factor generously, or when one factor is off by a factor of ten.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Carl Jacobi?",
          md: md`**Carl Gustav Jacob Jacobi** (1804 to 1851) was a German mathematician. He worked mainly at the University of **Königsberg** in Prussia, a city on the Baltic that is today Kaliningrad in Russia. Germany was then a patchwork of separate states; it became one country only in 1871. Jacobi was one of the leading mathematicians of his century, and his most famous work, published in 1829, turned hard problems in calculus (elliptic integrals) around by studying their inverse functions, which turned out to be much easier to handle. His habit of reversing a problem gave rise to the saying attributed to him. The connection to life decisions is Munger's, not Jacobi's.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was Munger's 1986 speech?",
          md: md`In June 1986 Charlie Munger (see lesson 1) gave the graduation speech at the **Harvard School**, a private secondary school in Los Angeles (today Harvard-Westlake), not at Harvard University. Graduation speakers usually tell students how to be happy and successful. Munger did the opposite: he gave a list of 'prescriptions for guaranteed misery', such as being unreliable, learning only from your own experience and giving up after the first setback. It is the best-known example of inversion used for life advice, and it is reprinted in *Poor Charlie's Almanack*.`,
        },
        {
          kind: "md",
          md: md`### 3. Inversion

> **Memorise:** "Invert, always invert: ask what would guarantee failure, then avoid it."

- **Origin:** the German mathematician Carl Gustav Jacob **Jacobi** (1804 to 1851) is reported to have said *man muss immer umkehren* ("one must always invert"), referring to solving problems by working backwards or from the inverse (his work inverted elliptic integrals into elliptic functions). The saying reached us through later mathematicians rather than a dated text of his own, so treat the exact wording as attributed. Charlie **Munger** made it famous for decisions, most memorably in his 1986 commencement speech at the Harvard School in Los Angeles, where he gave "prescriptions for guaranteed misery" instead of advice for happiness. He liked to quote a rustic who said: "All I want to know is where I'm going to die, so I'll never go there."
- **Why it holds:** the mind is better at spotting what is wrong than at designing what is right. Forward planning produces a plausible story; inversion produces a list of concrete failure modes. Avoiding a few big mistakes often beats chasing brilliance.
- **Evidence strength:** **solid** in mathematics (proof by contradiction, working backwards). As a decision habit it is **practitioner wisdom**, supported indirectly by the pre-mortem research below.
- **Limits:** a list of things to avoid is not a strategy. Inversion protects you from failure; it does not tell you what to build.
- **Example:** "How do we make this tender succeed?" becomes "How would we guarantee nobody good bids?" Answers: an unclear scope, a 30-day bid period, a huge bid bond, payment terms nobody trusts. Now you have four rules.
- **Say it well:** "Let me turn it around: if we wanted this to fail, what would we do? Then let's make sure we are not doing any of it."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Gary Klein and Daniel Kahneman?",
          md: md`**Gary Klein** (born 1944) is an American research psychologist. From the 1980s, partly funded by the US Army, he studied how experienced people make decisions under time pressure in real settings: firefighters, intensive-care nurses, military commanders. He found they rarely compare options formally; they recognise patterns and mentally simulate one plan. The pre-mortem came from that practical work. **Harvard Business Review** is a management magazine published by Harvard Business School since 1922. **Daniel Kahneman** (1934 to 2024) was an Israeli-American psychologist who, mostly with Amos Tversky, showed how human judgement departs from logic; he won the Nobel Prize in economics in 2002. Kahneman and Klein came from opposite camps (bias versus expert intuition) and wrote a joint paper in 2009 on when to trust intuition. That Kahneman championed Klein's pre-mortem is part of why it spread.`,
        },
        {
          kind: "md",
          md: md`### 4. The pre-mortem

> **Memorise:** "Imagine it is a year from now and the project has failed. Write down why."

- **Origin:** the psychologist Gary **Klein**, "Performing a Project Premortem", *Harvard Business Review* (September 2007). It builds on Deborah Mitchell, Jay Russo and Nancy Pennington (1989), who studied **prospective hindsight**: imagining that an event has already happened. Klein reports that this increased people's ability to identify reasons for future outcomes by about 30 %. Daniel Kahneman promoted the technique in *Thinking, Fast and Slow* (2011).
- **Why it holds:** in a normal kick-off, raising doubts sounds disloyal, so people stay quiet (groupthink and optimism). The pre-mortem changes the social rule: finding reasons for failure becomes the task, and the person with the best reason is being helpful.
- **Evidence strength:** **mixed, promising.** The underlying studies are small and the 30 % figure comes from Klein's summary of one line of work; later small studies found it reduces overconfidence in plans. Cheap enough to use anyway.
- **Limits:** it can become a ritual list that nobody acts on, and in a hierarchy people may still hold back if the most senior person speaks first.
- **Example:** before a rooftop-solar pilot, the team writes: "it failed because households never received the letter", "because the contractor had no installers in summer", "because the grid connection approval took six months".
- **Say it well:** "Before we start, can we take ten minutes and imagine this has gone badly a year from now? What went wrong?"`,
        },
        {
          kind: "explain",
          prompt: "Why does a pre-mortem surface risks that the question 'any concerns?' does not?",
          answer: "In a normal meeting, raising doubts sounds disloyal to the plan and to the boss, so people stay quiet. The pre-mortem makes finding reasons for failure the assigned task, so the person with the best reason is being helpful. Imagining the failure as already certain (prospective hindsight) also makes causes easier to think of than asking whether something might go wrong.",
        },
        {
          kind: "md",
          md: md`| Idea | Who and when | Evidence | Use it when |
|---|---|---|---|
| **First principles** | Aristotle; Descartes 1637; popularised by Musk | Solid logic, anecdotal method | Conditions have changed or the stakes are high |
| **Fermi estimate** | Fermi; Trinity test 1945 | Solid practice | Someone gives you a number you cannot check |
| **Inversion** | Jacobi (attributed); Munger 1986 | Solid in maths, practitioner wisdom | Planning anything that can fail |
| **Pre-mortem** | Klein 2007; Mitchell, Russo, Pennington 1989 | Mixed, promising | The kick-off of any project |`,
        },
      ],
    },
    {
      layer: "applied",
      title: "A Fermi estimate and an inversion, step by step",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "How many panels would a Kuwaiti villa need to cover its own annual use?",
          given: md`Illustrative assumptions, each labelled: the villa uses about 3,000 kWh per month on average over the year (air conditioning dominates in summer); a fixed rooftop system in Kuwait yields about 1,800 kWh per kWp per year; one modern panel is about 550 Wp and about 2.6 m². These are round numbers for practice, not MEWRE data.`,
          steps: [
            { md: md`**Annual use:** $3{,}000 \times 12 = 36{,}000$ kWh/yr.` },
            { md: md`**System size:** $36{,}000 / 1{,}800 = 20$ kWp.` },
            { md: md`**Panels:** $20 / 0.55 = 36.4$, so about **37 panels**.` },
            { md: md`**Area:** $37 \times 2.6 \approx 96$ m² of panels, more with spacing and access paths. Compare with the usable roof area: now you know which assumption to check first.` },
            { md: md`**Sanity check:** the answer is tens of panels, not hundreds and not five. Order of magnitude is what a Fermi estimate is for. If someone claims "ten panels cover a villa", you can say why that is unlikely in under a minute.` },
          ],
          result: md`About 20 kWp, roughly 37 panels and 100 m² or more of roof. The weakest factor is the villa's consumption, which varies a lot between households; the yield and panel figures are more stable.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: an apartment",
          given: md`Illustrative: an apartment uses 1,200 kWh per month on average. Same yield (1,800 kWh/kWp/yr) and panel (0.55 kWp).`,
          steps: [
            { md: md`Annual use: $1{,}200 \times 12 = 14{,}400$ kWh/yr. System size $= 14{,}400 / 1{,}800$.` },
            { md: md`$= 8$ kWp.`, hidden: true, check: { prompt: "System size (kWp)", answer: 8, unit: "kWp", tolerance: { abs: 0.1 } } },
            { md: md`Panels $= 8 / 0.55$, rounded up.` },
            { md: md`$14.5$, so **15 panels**.`, hidden: true, check: { prompt: "Number of panels (rounded up)", answer: 15, unit: "panels", tolerance: { abs: 0 } } },
          ],
          result: md`About 15 panels, around 40 m². Whether an apartment block has the shared roof for that is the real question, which is a first-principles finding about the constraint that matters.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Bound a factor with the geometric mean",
          given: md`You have no idea how many households in a district would apply for a scheme in its first year, except that it is surely more than 50 and less than 5,000.`,
          steps: [
            { md: md`Geometric mean $= \sqrt{50 \times 5{,}000}$.` },
            { md: md`$= \sqrt{250{,}000} = 500$ households.`, hidden: true, check: { prompt: "Geometric mean estimate (households)", answer: 500, unit: "households", tolerance: { abs: 1 } } },
          ],
          result: md`500, not the arithmetic middle of 2,525. On a log scale, 500 is ten times the lower bound and one tenth of the upper bound: equally far from both.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Inversion and pre-mortem on a ministry workshop",
          given: md`You are organising a half-day workshop for contractors on a new PV tender's technical requirements. The forward question "how do we make it a success?" gives you a generic list (good venue, good slides).`,
          steps: [
            { md: md`**Invert:** "How would we guarantee the workshop is useless?" Invite the wrong people (sales staff instead of engineers). Send the documents the night before. Present for three hours and leave five minutes for questions. Answer questions verbally with no written record, so different bidders hear different things.` },
            { md: md`**Turn each failure into a rule:** invite by role (design and grid engineers); send the draft documents two weeks ahead; at least half the time for questions; publish all questions and answers in writing to every bidder.` },
            { md: md`**Pre-mortem with the team (10 minutes):** "It is after the tender and bidders complained the workshop was unfair. Why?" New items appear: one bidder had a private follow-up meeting; the Arabic and English versions of a requirement differed.` },
            { md: md`**Assign owners:** each new risk gets a name and a date. A pre-mortem that ends without owners is just a conversation.` },
          ],
          result: md`The inverted list is concrete and checkable; the forward list was generic. The pre-mortem added two fairness risks that matter in public procurement and that nobody raised when the question was "how do we succeed?".`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using them in meetings, pitches and at home",
      blocks: [
        {
          kind: "md",
          md: md`### Where each tool fits

| Situation | Tool | What you say |
|---|---|---|
| A consultant quotes a cost that looks high | Fermi | "Roughly, it should be this many units times this unit cost, so about ... What am I missing?" |
| A practice is copied from another country | First principles | "What are the conditions that made it work there, and do they hold here?" |
| Planning a project or launch | Inversion | "If we wanted this to fail, what would we do?" |
| Project kick-off | Pre-mortem | "Imagine it is a year from now and this has gone badly. Why?" |
| A family decision (a house, a car loan) | Inversion | "What would make us regret this in five years?" |

For a pre-mortem in a hierarchy, ask everyone to **write** their reasons silently first, then go round the table starting with the most junior person.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **First principles as arrogance.** "I reasoned it out from scratch" can mean "I ignored what experienced people know". Ask why the custom exists before discarding it.
- **False precision.** A Fermi estimate of "36.36 panels" pretends to knowledge you do not have. Round, and state the weakest factor.
- **All factors leaning one way.** If every assumption is optimistic, the errors add up instead of cancelling.
- **Inversion as pessimism.** Used alone it makes you the person who only sees problems. Always end with the rules and the plan.
- **A pre-mortem with no owners.** The list goes into the minutes and nothing changes.`,
        },
        {
          kind: "checklist",
          title: "Ten-minute pre-mortem",
          items: [
            "State the project and the date by which success would be visible.",
            "Say: 'It is that date and the project has failed. Write down why.' Two minutes of silent writing.",
            "Go round the table, most junior first, one reason each, until reasons run out.",
            "Group the reasons and pick the three most likely or most damaging.",
            "Give each of the three an owner and a preventive action with a date.",
          ],
        },
        { kind: "xref", to: "m08-l05", note: "The pre-mortem feeds the project risk register; Track 0 covers registers, probability-impact matrices and Monte Carlo." },
        {
          kind: "question",
          question: {
            id: "pl01-l02-p1",
            type: "short",
            prompt: md`Choose a real plan you are about to start (a ministry task, a venture launch, an event, a personal project). Write, as you would say it to your team in about 150 words: (1) the inverted question and at least three concrete ways to guarantee failure; (2) a rule that prevents each; (3) one quick Fermi check of a number in the plan, with labelled assumptions; (4) the one assumption you trust least and how you will test it.`,
            rubric: [
              "States the plan and asks the inverted question explicitly.",
              "Lists at least three specific, plausible failure modes (not generic ones such as 'bad communication').",
              "Turns each failure mode into a concrete preventive rule or action.",
              "Includes a Fermi check as a product of labelled factors with a sensible, rounded result.",
              "Names the weakest assumption and a practical way to test it.",
              "Sounds like spoken team language, not a report.",
            ],
            modelAnswer: md`"We are launching a monthly builders' meetup in Kuwait City. Let's turn it around: how would we guarantee nobody comes back? First, announce it three days before, so nobody can plan. Second, make it a series of long talks with no time to meet people. Third, hold it at 7 pm on a weekday in traffic season with no parking. So our rules: announce three weeks ahead; at most two 15-minute talks and an hour of open networking; pick a venue with parking and start at 8 pm. Quick check on the budget: about 60 people, times roughly 5 KWD each for coffee and snacks, is about 300 KWD a month, so the 1,000 KWD quote from the venue is mostly the room. The assumption I trust least is 60 people. Before booking for a year, we run one event and count."`,
            explanation: md`Strong answers make the failure modes specific and turn each into an action, and keep the Fermi check rough and labelled.`,
            concepts: ["pl01.inversion", "pl01.pre-mortem", "pl01.fermi-estimation"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl01-r5", "pl01-r1"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl01-l02-q1",
      type: "mcq",
      prompt: "What is the main difference between first-principles reasoning and reasoning by analogy?",
      options: [
        "First principles is always faster",
        "Analogy copies what worked elsewhere and carries its hidden assumptions; first principles rebuilds the answer from facts that hold here",
        "Analogy is never valid",
        "First principles needs no data",
      ],
      answer: 1,
      explanation: md`Analogy is usually efficient and often right. First principles earns its cost when the hidden assumptions may have changed.`,
      concepts: ["pl01.first-principles"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl01-l02-q2",
      type: "numeric",
      prompt: md`You know a quantity is between 20 and 2,000. What is the geometric-mean estimate?`,
      answer: 200,
      tolerance: { abs: 1 },
      explanation: md`$\sqrt{20 \times 2{,}000} = \sqrt{40{,}000} = 200$. Ten times the lower bound, one tenth of the upper.`,
      concepts: ["pl01.fermi-estimation"],
      difficulty: 1,
    },
    {
      id: "pl01-l02-q3",
      type: "numeric",
      prompt: md`Fermi check, illustrative: a ministry building has 10 floors, 40 offices per floor, and each office has one split air-conditioning unit of about 2 kW running 10 hours a day. Roughly how many kWh a day do those units use?`,
      answer: 8000,
      tolerance: { rel: 0.01 },
      unit: "kWh/day",
      explanation: md`$10 \times 40 \times 2 \times 10 = 8{,}000$ kWh/day. The point is not the exact figure but the structure: four labelled factors you can each check.`,
      concepts: ["pl01.fermi-estimation"],
      difficulty: 1,
    },
    {
      id: "pl01-l02-q4",
      type: "multi",
      prompt: "Which statements about inversion are accurate? (Select all that apply.)",
      options: [
        "'Man muss immer umkehren' is attributed to the mathematician Jacobi",
        "Munger used it in a 1986 commencement speech giving prescriptions for misery",
        "It replaces the need for a strategy",
        "It turns a vague goal into concrete failure modes you can avoid",
        "Its wording is documented in a dated paper by Jacobi",
      ],
      answer: [0, 1, 3],
      explanation: md`The Jacobi attribution comes through later mathematicians, not a dated text of his. Inversion protects against failure; it does not by itself tell you what to build.`,
      concepts: ["pl01.inversion"],
      difficulty: 2,
    },
    {
      id: "pl01-l02-q5",
      type: "order",
      prompt: "Order the steps of a pre-mortem.",
      items: [
        "State the project and the date success would be visible",
        "Declare that it has failed by that date",
        "Everyone writes reasons silently",
        "Share reasons, most junior first",
        "Pick the top three and assign owners and actions",
      ],
      explanation: md`Silent writing and junior-first sharing protect against hierarchy and groupthink; owners turn the list into action.`,
      concepts: ["pl01.pre-mortem"],
      difficulty: 1,
    },
    {
      id: "pl01-l02-q6",
      type: "decision",
      prompt: md`A senior colleague proposes cleaning a desert PV plant weekly "because that is what the plant in another country does". You suspect the conditions differ. What do you say?`,
      options: [
        { text: "\"That's reasoning by analogy, which is a fallacy.\"", score: 0.1, feedback: "Analogy is not a fallacy, and labelling a senior colleague's idea this way closes the conversation." },
        { text: "\"That could well be right. Could we check it from the basics here: our soiling rate per day, the energy price and the cost of one cleaning? If the numbers agree, we have a stronger case.\"", score: 1, feedback: "You respect the idea, propose a first-principles check and frame it as strengthening their case." },
        { text: "Agree, since they are senior.", score: 0.3, feedback: "Polite, but you leave a potentially costly assumption untested." },
      ],
      explanation: md`First principles is most persuasive when offered as a check that could confirm the other person's view.`,
      concepts: ["pl01.first-principles"],
      difficulty: 2,
    },
    {
      id: "pl01-l02-q7",
      type: "mcq",
      prompt: "Why does a pre-mortem surface risks that a normal 'any concerns?' question does not?",
      options: [
        "It uses better software",
        "It makes finding reasons for failure the task, so raising doubts is no longer disloyal, and imagining the failure as already happened makes reasons easier to generate",
        "It is run by an external consultant",
        "It replaces the risk register",
      ],
      answer: 1,
      explanation: md`The social rule changes and prospective hindsight makes causes easier to imagine (Mitchell, Russo and Pennington, 1989; Klein, 2007).`,
      concepts: ["pl01.pre-mortem"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl01-l02-f1", front: "First principles in one line", back: "Break it down to what you know is true, then reason up, instead of copying what others do.", concepts: ["pl01.first-principles"] },
    { id: "pl01-l02-f2", front: "First principles: roots", back: "Aristotle's archai (Physics, Posterior Analytics); Descartes, Discourse on the Method (1637); popularised in business by Musk.", concepts: ["pl01.first-principles"] },
    { id: "pl01-l02-f3", front: "Reasoning by analogy", back: "Copying what worked elsewhere. Efficient, usually fine, but carries hidden assumptions that may no longer hold.", concepts: ["pl01.first-principles"] },
    { id: "pl01-l02-f4", front: "Fermi estimate", back: md`A product of labelled factors, $\hat N = \prod x_i$; errors partly cancel if the factors are independent.`, concepts: ["pl01.fermi-estimation"] },
    { id: "pl01-l02-f5", front: "Fermi at Trinity, 16 July 1945", back: "Dropped paper scraps into the blast wave; estimated about 10 kilotons; the measured yield was about twice that. Right order of magnitude.", concepts: ["pl01.fermi-estimation"] },
    { id: "pl01-l02-f6", front: "Best guess between bounds L and U", back: md`Geometric mean $\sqrt{LU}$: between 10 and 1,000, guess 100.`, concepts: ["pl01.fermi-estimation"] },
    { id: "pl01-l02-f7", front: "Invert, always invert", back: "Attributed to Jacobi (man muss immer umkehren); made famous for decisions by Munger.", concepts: ["pl01.inversion"] },
    { id: "pl01-l02-f8", front: "Munger's rustic", back: "\"All I want to know is where I'm going to die, so I'll never go there.\"", concepts: ["pl01.inversion"] },
    { id: "pl01-l02-f9", front: "Pre-mortem: who and where?", back: "Gary Klein, 'Performing a Project Premortem', Harvard Business Review, September 2007.", concepts: ["pl01.pre-mortem"] },
    { id: "pl01-l02-f10", front: "Prospective hindsight", back: "Imagining an event has already happened makes its causes easier to generate (Mitchell, Russo and Pennington, 1989).", concepts: ["pl01.pre-mortem"] },
    { id: "pl01-l02-f11", front: "Say it well: inversion", back: "\"Let me turn it around: if we wanted this to fail, what would we do?\"", concepts: ["pl01.inversion"] },
    { id: "pl01-l02-f12", front: "When is reasoning by analogy better than first principles?", back: "For most everyday decisions, when conditions have not changed: analogy is fast and carries experience. Use first principles when stakes are high or conditions have changed.", concepts: ["pl01.first-principles"] },
    { id: "pl01-l02-f13", front: "When does a Fermi estimate fail?", back: "When all factors lean the same way (errors add instead of cancelling) or one factor is off by an order of magnitude.", concepts: ["pl01.fermi-estimation"] },
    { id: "pl01-l02-f14", front: "Why does a pre-mortem surface more risks than asking 'any concerns?'", back: "It makes naming failure the task, so doubt is no longer disloyal, and imagining failure as already happened makes causes easier to find.", concepts: ["pl01.pre-mortem"] },
  ],
};

export default lesson;
