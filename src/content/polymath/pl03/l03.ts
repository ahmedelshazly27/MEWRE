import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl03-l03",
  title: "Judging ourselves and others: confirmation, hindsight, attribution, Dunning-Kruger",
  summary:
    "Four ways we misread evidence about people and events: we look for what confirms our view, we believe after the fact that we knew it all along, we blame character when the situation did the work, and we misjudge our own competence. Learn each with its origin, the evidence (including the statistical critique of the Dunning-Kruger effect), and how to run a fair review after something goes wrong.",
  minutes: 45,
  takeaway:
    "We seek confirming evidence, think outcomes were obvious afterwards, blame character over situation and misjudge our own skill; fair judgement means asking what was knowable, what the situation was, and what would prove us wrong.",
  apply:
    "Before your next review of something that went wrong, write down what was known at the time of the key decision and two situational factors around the person involved, before anyone discusses blame. Note whether the discussion changed.",
  objectives: [
    "You can describe confirmation bias with the Wason 2-4-6 task and say why the popular backfire effect is weaker than claimed.",
    "You can separate decision quality from outcome quality and resist hindsight bias in a review.",
    "You can recognise the fundamental attribution error and name the situational factors before judging a person.",
    "You can state what Kruger and Dunning (1999) found, what the popular version gets wrong, and the regression-to-the-mean critique.",
  ],
  concepts: [
    { id: "pl03.confirmation-bias", name: "Confirmation bias", description: "The tendency to search for, interpret and remember information in ways that confirm what we already believe, and to test ideas only with cases that could confirm them.", competency: "pl-psychology", related: ["pl03.hindsight-bias"] },
    { id: "pl03.hindsight-bias", name: "Hindsight bias", description: "After learning an outcome, people overestimate how predictable it was and how much they knew beforehand (Fischhoff, 1975: creeping determinism); it feeds outcome bias in reviews.", competency: "pl-psychology", related: ["pl03.confirmation-bias", "pl03.fundamental-attribution"] },
    { id: "pl03.fundamental-attribution", name: "Fundamental attribution error", description: "Over-explaining other people's behaviour by their character and under-weighting the situation they were in (Ross, 1977); also called correspondence bias. Weaker in some cultures.", competency: "pl-psychology", related: ["pl03.hindsight-bias"] },
    { id: "pl03.dunning-kruger", name: "Dunning-Kruger effect", description: "In Kruger and Dunning (1999), low scorers overestimated their relative performance far more than high scorers. Part of the pattern is a statistical artefact (regression to the mean plus a better-than-average shift).", competency: "pl-psychology", related: ["pl03.confirmation-bias"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Four ways we misread people and events",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`As a project manager you will sit in many reviews after something went wrong: a late delivery, a failed test, a tender that collapsed. The room will be tempted to say "it was obvious" and "he was careless". As a founder you will test your own ideas, and it is easy to only ask people who will agree. These four ideas let you run fair reviews, judge people accurately, and know when your own confidence is not evidence.`,
        },
        {
          kind: "timeline",
          title: "Four ideas, sixty years of research",
          events: [
            { year: 1960, label: "Wason's 2-4-6 task" },
            { year: 1967, label: "Jones and Harris: the Castro essays" },
            { year: 1972, label: "Nixon visits China and Moscow", detail: "Used by Fischhoff to study hindsight." },
            { year: 1975, label: "Fischhoff names hindsight bias \"creeping determinism\"" },
            { year: 1977, label: "Ross names the fundamental attribution error" },
            { year: 1999, label: "Kruger and Dunning, \"Unskilled and unaware of it\"" },
            { year: 2010, label: "The backfire effect is proposed" },
            { year: 2019, label: "Wood and Porter: backfire is rare" },
          ],
          caption: "Most of these ideas date from the 1960s and 1970s; the critiques came after 2000.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Peter Wason?",
          md: md`**Peter Wason** (1924 to 2003) was a British psychologist at University College London. In 1960 most psychologists still assumed, following the Swiss thinker Jean Piaget, that educated adults reason logically. Wason designed small puzzles to test this, and found that clever people regularly fail to look for evidence that could prove them wrong. His 2-4-6 task (1960) and selection task (1966) are among the most famous experiments on reasoning. He matters here because he turned "people only see what they want to see", an old saying, into something that could be measured.`,
        },
        {
          kind: "md",
          md: md`### 1. Confirmation bias

> **Memorise:** "We look for, notice and remember what confirms what we already think."

- **Origin:** **Peter Wason**'s 2-4-6 task (1960): participants were told "2, 4, 6" fits a rule and had to find the rule by proposing triples. Most proposed triples like 8, 10, 12 that fitted their hypothesis ("even numbers going up by two"), got "yes" every time, and announced the wrong rule. The real rule was simply "any increasing numbers". Wason's selection task (1966) showed a similar failure to look for disconfirming cases. Raymond Nickerson's review (1998) called confirmation bias "a ubiquitous phenomenon in many guises".
- **Why it holds:** testing a hypothesis with cases you expect to be true is cognitively cheap (the **positive test strategy**, Klayman and Ha, 1987), and beliefs tied to identity are protected because changing them is costly.
- **Evidence strength:** **solid** for selective search, interpretation and memory. But the stronger popular claim that correcting people makes them believe a falsehood *more* (the **backfire effect**, Nyhan and Reifler, 2010) has mostly **failed to replicate** in large studies (Wood and Porter, 2019): corrections usually move people a little in the right direction.
- **Limits:** a positive test is not always irrational; when the hypothesis is rare it can be efficient. And people do update when evidence is clear, repeated and comes from a trusted source.
- **Example:** a founder asks five friendly contacts "would you use this?" and hears yes five times; nobody was asked the question that could have produced a no ("what are you using now, and what did it cost you last month?").
- **Say it well:** "I like this idea, which is exactly why I want someone to try to break it. What would we expect to see if I'm wrong?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Where did the \"backfire effect\" come from?",
          md: md`In 2003 the United States and its allies invaded Iraq, citing among other reasons the claim that Iraq held weapons of mass destruction. After the invasion, official US inspections found no such stockpiles. Political scientists **Brendan Nyhan** and **Jason Reifler** used this case: in a 2010 study they showed American participants a news story with the claim, sometimes followed by a correction, and found that some strongly committed participants believed the claim more after the correction. The finding spread fast in the years of "fake news" debates. Later, **Thomas Wood** and **Ethan Porter** tested corrections on dozens of political topics with more than 10,000 people and rarely found backfire (published 2019). It matters because "correcting people only makes it worse" became a popular excuse not to correct anything.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What were Nixon's 1972 trips, and who is Fischhoff?",
          md: md`In 1972 the world was in the **Cold War**: since the late 1940s the United States and the Soviet Union (the USSR, led from Moscow) had been rivals for global power, with nuclear weapons on both sides. Communist China had broken with the USSR, and the United States had not recognised its government since 1949. **Richard Nixon**, US president from 1969 to 1974, surprised the world by visiting Beijing in February 1972, the first US president to do so, and then Moscow in May, where he signed arms-control agreements. Nobody knew beforehand how the visits would go. **Baruch Fischhoff**, a young American-born researcher then studying with Kahneman and Tversky in Jerusalem, asked people to predict the outcomes before the trips, and to recall their predictions afterwards: a rare chance to test memory against a real, uncertain event.`,
        },
        {
          kind: "md",
          md: md`### 2. Hindsight bias

> **Memorise:** "Once we know how it ended, we believe we saw it coming."

- **Origin:** **Baruch Fischhoff**, "Hindsight is not equal to foresight", 1975, who called it **creeping determinism**. In Fischhoff and Beyth (1975), people predicted outcomes of President Nixon's 1972 visits to China and the Soviet Union; afterwards they remembered having given higher probabilities to what actually happened.
- **Why it holds:** the outcome is woven into memory and into the story; the alternatives that seemed live at the time fade. The mind rebuilds a causal narrative in which the outcome was the natural ending.
- **Evidence strength:** **solid but modest in size.** Meta-analyses find it reliable across many settings, including among experts such as physicians and judges, though the average effect is not large.
- **Limits:** smaller when outcomes are very surprising (people sometimes say "nobody could have known"), and reduced by asking people to explain how other outcomes could have happened.
- **Example:** after a summer dust event damages a plant's output, the review says "obviously the cleaning schedule was wrong". Was it obvious with the forecasts available in May?
- **Say it well:** "Knowing how it ended, it looks obvious. Let's look at what was on the table when the decision was made."`,
        },
        {
          kind: "matrix",
          title: "Judge the decision, not just the outcome",
          xAxis: ["Bad outcome", "Good outcome"],
          yAxis: ["Poor decision", "Sound decision"],
          cells: [
            { label: "Bad luck", detail: "Sound process, unlucky result. Learn little about the decision; do not punish it." },
            { label: "Deserved success", detail: "Sound process, good result. Record why, so it can be repeated." },
            { label: "Deserved failure", detail: "Poor process, poor result. Fix the process." },
            { label: "Dumb luck", detail: "Poor process, good result. The most dangerous cell: it teaches the wrong lesson." },
          ],
          caption: "Hindsight bias pushes everything into the diagonal: good outcomes become good decisions and bad outcomes bad ones.",
        },
        {
          kind: "explain",
          prompt: "Why is the \"dumb luck\" cell (poor decision, good outcome) more dangerous for an organisation than the \"bad luck\" cell?",
          answer: "After a good outcome, hindsight bias makes the decision look wise, so nobody examines the poor process behind it, and it gets praised and repeated. Eventually the same poor process meets ordinary luck and fails, often at a larger scale. In the bad luck cell the cost is only that a sound decision may be wrongly blamed; in the dumb luck cell the organisation actively learns the wrong lesson.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Fidel Castro, and why essays about him?",
          md: md`**Fidel Castro** (1926 to 2016) led the revolution that took power in **Cuba**, an island about 150 km from Florida, in 1959. He made Cuba a communist state allied with the Soviet Union, and in 1962 Soviet nuclear missiles placed there brought the world close to nuclear war (the **Cuban Missile Crisis**). For Americans in the 1960s, being for or against Castro was a strong, emotional political position. That is why **Edward Jones** and **Victor Harris**, psychologists at Duke University in the United States, chose it in 1967: an essay praising Castro looked like a clear sign of the writer's real views, which made it a sharp test of whether readers would discount a position the writer had been ordered to take. Ten years later **Lee Ross** of Stanford University gave the error its name.`,
        },
        {
          kind: "md",
          md: md`### 3. The fundamental attribution error

> **Memorise:** "When others fail we blame their character; when we fail we blame the situation."

- **Origin:** the term is **Lee Ross**'s (1977). The classic study is **Jones and Harris** (1967): people read essays for or against Fidel Castro and, even when told that the writer had been *assigned* the position, still judged that the writer held it. Gilbert and Malone (1995) call it **correspondence bias**.
- **Why it holds:** the person is visible and the situation is not; correcting for the situation takes effort that System 1 does not spend.
- **Evidence strength:** **solid in Western samples, weaker across cultures.** Morris and Peng (1994) found that English-language and Chinese-language newspapers explained the same murders differently, the former more by personal traits and the latter more by situations. The related "actor-observer asymmetry" (we explain our own behaviour by situations) was found to be close to zero in a large meta-analysis by Malle (2006), so be careful with the second half of the memorised line: treat it as a tendency, not a law.
- **Limits:** when the situation is made salient (deadlines, missing information, conflicting instructions), people correct. And sometimes behaviour really is character: repeated patterns across different situations are evidence.
- **Example:** a site engineer misses a report deadline and is labelled "unreliable"; nobody asks that he was covering two sites while the second engineer was on leave.
- **Say it well:** "Before we decide he's careless, what was his week like? Would most people in that position have done better?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Morris and Peng?",
          md: md`**Michael Morris**, an American, and **Kaiping Peng**, who grew up in China, were young psychologists at the University of Michigan in the early 1990s, when "cultural psychology" was asking whether findings from American students hold everywhere. They compared how an English-language American newspaper and a Chinese-language newspaper reported the same two mass shootings in the United States in 1991. Their 1994 study is a reminder that much of psychology was built on Western university students, and that a "fundamental" error may be partly cultural. Researchers in this tradition argue that people from more collective cultures, where family and position visibly shape behaviour, tend to give more weight to the situation; whether that holds for you is worth noticing.`,
        },
        {
          kind: "explain",
          prompt: "Why do observers explain a colleague's missed deadline by his character rather than his situation, even when the situation was the cause?",
          answer: "The person is visible and the situation is not: we see him miss the deadline, but we do not see his workload, the missing input or the conflicting instruction. System 1 takes the easy, coherent story (he is careless) and correcting for the situation takes effort that it does not spend. Asking \"what was his week like?\" makes the situation visible, which is why it reduces the error.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Kruger and Dunning, and what story started it?",
          md: md`**David Dunning** was a social psychology professor at **Cornell University** in New York State and **Justin Kruger** his graduate student. Dunning has said the idea was sparked by a news story from 1995: a man in Pittsburgh robbed two banks without a disguise, apparently believing that lemon juice on his face would make him invisible to security cameras, and was soon arrested. The 1999 paper won an **Ig Nobel prize** in 2000 (a humorous award for research that "first makes people laugh, then makes them think"). In the 2010s the effect became an internet meme, usually in the exaggerated "Mount Stupid" form you will meet below. Treat the robber story as the spark, not the evidence.`,
        },
        {
          kind: "md",
          md: md`### 4. The Dunning-Kruger effect (and its critique)

> **Memorise:** "In the 1999 study, the weakest performers overestimated their rank the most; part of that pattern is statistics, not psychology."

- **Origin:** **Justin Kruger and David Dunning**, "Unskilled and unaware of it", *Journal of Personality and Social Psychology*, 1999. In tests of humour, grammar and logical reasoning, participants in the bottom quartile scored around the **12th percentile** but estimated themselves around the **62nd**. Top-quartile participants slightly underestimated their rank.
- **Why it holds (the authors' account):** the skills needed to do a task well are often the same skills needed to judge how well you did it, so low performers lack the means to see their errors.
- **Evidence strength:** **contested.** Critics show that much of the pattern appears even with random data: if everyone rates themselves a bit above average (the **better-than-average effect**) and self-ratings are only weakly related to real scores, then the bottom group *must* look overconfident and the top group underconfident (**regression to the mean**; Krueger and Mueller, 2002; Nuhfer and colleagues, 2016). Studies using better statistical methods (for example Gignac and Zajenkowski, 2020) found the specific "unskilled and unaware" effect much smaller than the classic figure suggests. Dunning maintains that a real effect remains.
- **Misquoted:** the popular chart with a "peak of Mount Stupid" where beginners think they are better than experts is **not in the paper**. In the data, low performers still rated themselves *below* how high performers rated themselves; they overestimated, but they did not think they were the best.
- **Limits:** calling someone "a Dunning-Kruger case" is an insult, not an argument. The robust lesson is narrower: self-assessment is a weak guide to actual skill, at every level.
- **Example:** a new team member confidently promises to finish a grid study in two weeks; an experienced one hedges. Ask both for their reasoning, not their confidence.
- **Say it well:** "Confidence and competence aren't the same thing, for any of us. Let's look at the work rather than how sure anyone feels."`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "Illustrative: the Dunning-Kruger pattern from noise and a better-than-average shift",
          xKey: "q",
          xLabel: "Quartile of actual score (1 = bottom)",
          yLabel: "Percentile",
          series: [
            { key: "actual", label: "Actual percentile (quartile midpoint)" },
            { key: "self", label: "Self-estimate from a simple model" },
          ],
          data: [
            { q: 1, actual: 12.5, self: 50.6 },
            { q: 2, actual: 37.5, self: 56.9 },
            { q: 3, actual: 62.5, self: 63.1 },
            { q: 4, actual: 87.5, self: 69.4 },
          ],
          caption: "Not data from the 1999 paper. Self-estimate = 60 + 0.25 x (actual - 50): everyone shifts up by 10 points and self-ratings track reality weakly. The familiar 'unskilled and unaware' shape appears without any special blindness in low performers.",
        },
        {
          kind: "explain",
          prompt: "How can a model with no special blindness in low performers still produce the Dunning-Kruger pattern?",
          answer: "If everyone rates himself somewhat above average and self-ratings track real skill only weakly, every group's self-estimate sits near the middle-to-high range. The bottom quartile's real score is far below that range, so it shows a large overestimate; the top quartile's real score is above it, so it shows an underestimate. The gap is produced by the grouping and by regression to the mean, not by low performers being uniquely unaware.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Running a fair review",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Taking apart \"it was obvious the subcontractor would fail\"",
          given: md`Illustrative. A cabling subcontractor on a PV project went bankrupt mid-works, causing a four-month delay. In the review, a senior colleague says: "It was obvious. They were cheap and the site manager was careless. Whoever approved them should have known."`,
          steps: [
            { md: md`**Separate the claims.** Three claims are bundled: (a) the failure was predictable (hindsight), (b) the site manager's character caused it (attribution), (c) the approver should have known (outcome bias).` },
            { md: md`**Reconstruct the information at decision time.** What did the prequalification file contain: financial statements, bank references, past projects? Was the price outside the range of other bids, and by how much?` },
            { md: md`**Check the base rate.** Of subcontractors approved under the same process in recent years, how many failed? If it is 1 in 30, the process may be sound and this is the "bad luck" cell; if it is 1 in 4, the process is the problem.` },
            { md: md`**Look at the situation, not only the person.** Was the site manager running two packages? Were payments to the subcontractor delayed, which may have worsened their cash position?` },
            { md: md`**Look for disconfirming evidence.** Were there warning signs that were reported and ignored (late payroll, unpaid suppliers)? If so, that is a real process lesson, and it is specific.` },
            { md: md`**Write the lesson as a process change.** For example: "Add a mid-contract financial health check for subcontractors above a set value", rather than "be more careful".` },
          ],
          result: md`The review moves from blame to a testable, specific fix. If the warning signs existed and were ignored, you say so; if they did not, you protect a sound decision from being judged by its outcome.`,
        },
        {
          kind: "question",
          question: {
            id: "pl03-l03-p2",
            type: "numeric",
            prompt: md`In Kruger and Dunning (1999) the bottom-quartile participants scored around the 12th percentile and estimated themselves around the 62nd. By how many percentile points did they overestimate?`,
            answer: 50,
            tolerance: { abs: 0 },
            unit: "percentile points",
            explanation: md`$62 - 12 = 50$ points. Remember the critique: if everyone shifts up and self-ratings are noisy, the bottom group shows a large gap by construction.`,
            concepts: ["pl03.dunning-kruger"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "In reviews, appraisals and your own projects",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"Everyone knew."** If everyone knew, ask for the email or the minutes where someone said so before the event. Usually nobody did.
- **Using "Dunning-Kruger" as an insult.** It ends the discussion and the evidence does not support it as a diagnosis of a person.
- **Citing the backfire effect** to justify not correcting a falsehood. Corrections usually help; give them calmly with a source.
- **Interviewing only friendly users** about your venture idea. Confirmation bias at the customer-discovery stage is expensive later.
- **Treating cultural style as character.** A colleague who does not push back in a meeting may be showing respect for seniority, not lack of opinion.`,
        },
        {
          kind: "checklist",
          title: "A fair post-incident review",
          items: [
            "Write down what was known, and by whom, at the time of each key decision.",
            "Place the decision in the four-cell matrix: decision quality and outcome quality separately.",
            "Check the base rate for this kind of failure under the same process.",
            "List situational factors (workload, missing information, conflicting instructions) before discussing individuals.",
            "Ask for evidence that would disconfirm the favourite explanation.",
            "End with a specific, testable process change and an owner.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl03-l03-p1",
            type: "short",
            prompt: md`In the review above, the senior colleague says: "It was obvious. They were cheap and the site manager was careless." You are junior to him. Write what you would say (about 60 seconds) to move the meeting towards a fair review without contradicting him head on.`,
            rubric: [
              "Respectful opening that acknowledges the colleague's experience or the seriousness of the delay.",
              "Separates what was known at the time from what is known now (counters hindsight bias) without naming the bias as an accusation.",
              "Brings in the situation around the site manager before judging him (counters the fundamental attribution error).",
              "Proposes checking evidence: the prequalification file, base rate of failures, any ignored warning signs.",
              "Ends with a concrete, constructive next step (a process change to test, an owner or a date).",
            ],
            modelAnswer: md`"I agree this cost us badly, and your experience with subcontractors is exactly why I'd value your view on one thing. Looking back, the warning signs feel clear, but I'm not sure they were on the table when the approval was made. Could we pull the prequalification file and see what the financials and references said at the time, and how their price compared with the other bids? It would also help to know how many subcontractors approved the same way have failed; if it's rare, the process may be fine and we were unlucky. On the site manager, he was covering two packages that month, so I'd like to hear from him before we conclude. If we find warning signs that were reported and missed, let's turn that into a specific check, for example a mid-contract financial review for packages above a set value. I can prepare the file summary by Sunday."`,
            explanation: md`Good answers redirect from blame to evidence while protecting the senior colleague's standing: they use questions and a concrete offer of work rather than labels.`,
            concepts: ["pl03.hindsight-bias", "pl03.fundamental-attribution", "pl03.confirmation-bias"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl03-r5", "pl03-r8"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl03-l03-q1",
      type: "mcq",
      prompt: "In Wason's 2-4-6 task, why did most participants announce the wrong rule?",
      options: [
        "The rule was too complicated to find.",
        "They proposed triples that fitted their own hypothesis and never tested ones that could have refuted it.",
        "They were given false feedback.",
        "They did not understand what an increasing sequence is.",
      ],
      answer: 1,
      explanation: md`Testing 8, 10, 12 only confirms "goes up by two"; a triple like 1, 7, 50 could have shown the real rule (any increasing numbers). That is confirmation bias in hypothesis testing.`,
      concepts: ["pl03.confirmation-bias"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl03-l03-q2",
      type: "multi",
      prompt: "Which statements about the Dunning-Kruger effect are accurate? (Select all that apply.)",
      options: [
        "Bottom-quartile participants in the 1999 study scored around the 12th percentile and estimated around the 62nd.",
        "The study showed beginners believe they are better than experts.",
        "Regression to the mean and a better-than-average effect can produce much of the pattern even with random data.",
        "The 'Mount Stupid' curve is a popular invention, not a figure from the paper.",
        "The effect proves that confident people are incompetent.",
      ],
      answer: [0, 2, 3],
      explanation: md`Low performers overestimated but still rated themselves below how high performers rated themselves. The statistical critique is serious; the robust lesson is that self-assessment is a weak guide to skill.`,
      concepts: ["pl03.dunning-kruger"],
      difficulty: 2,
    },
    {
      id: "pl03-l03-q3",
      type: "decision",
      prompt: md`A colleague missed a deadline for the third time this quarter. Your director says: "He's just lazy." What is your best response?`,
      options: [
        { text: "Agree: three times is a pattern of character.", score: 0.3, feedback: "A pattern is evidence, but you have not checked whether the situation is also repeating (same overload, same missing input)." },
        { text: "Say that it might be laziness and suggest checking what the three cases had in common (workload, inputs, dependencies) before deciding.", score: 1, feedback: "You take the pattern seriously while checking the situational explanation, which is what the fundamental attribution error leaves out." },
        { text: "Say that blaming people is always the fundamental attribution error.", score: 0.2, feedback: "Overcorrecting and lecturing. Sometimes behaviour does reflect the person." },
      ],
      explanation: md`Check situations first, especially repeating ones; then draw conclusions about the person if the pattern holds across different situations.`,
      concepts: ["pl03.fundamental-attribution"],
      difficulty: 2,
    },
    {
      id: "pl03-l03-q4",
      type: "mcq",
      prompt: "A risky decision made with poor analysis turned out well. In the decision-outcome matrix, this is:",
      options: ["Deserved success", "Bad luck", "Dumb luck", "Deserved failure"],
      answer: 2,
      explanation: md`Poor process, good result. It is the most dangerous cell because hindsight bias turns it into a "good decision" and the poor process gets repeated.`,
      concepts: ["pl03.hindsight-bias"],
      difficulty: 1,
    },
    {
      id: "pl03-l03-q5",
      type: "mcq",
      prompt: "What does the replication evidence say about the backfire effect (corrections making people believe a falsehood more)?",
      options: [
        "It is one of the most robust findings in psychology.",
        "Large studies mostly failed to find it; corrections usually move beliefs a little in the right direction.",
        "It only works with political topics.",
        "It has never been studied.",
      ],
      answer: 1,
      explanation: md`Wood and Porter (2019) and others tested many corrections in large samples and found backfire to be rare. Confirmation bias is real; backfire is the overstated part.`,
      concepts: ["pl03.confirmation-bias"],
      difficulty: 2,
    },
    {
      id: "pl03-l03-q6",
      type: "order",
      prompt: "Order the steps of a fair post-incident review.",
      items: [
        "Reconstruct what was known at decision time",
        "Check the base rate under the same process",
        "List situational factors before judging individuals",
        "Look for disconfirming evidence for the favourite explanation",
        "Write a specific process change with an owner",
      ],
      explanation: md`Start with what was knowable (against hindsight), then the base rate, then situations (against attribution error), then challenge the leading story (against confirmation bias), then fix the process.`,
      concepts: ["pl03.hindsight-bias", "pl03.fundamental-attribution", "pl03.confirmation-bias"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl03-l03-f1", front: "Confirmation bias", back: "Searching for, interpreting and remembering information so that it confirms what we already believe.", concepts: ["pl03.confirmation-bias"] },
    { id: "pl03-l03-f2", front: "Wason 2-4-6 task (1960)", back: "People tested only triples fitting their hypothesis (8, 10, 12) and missed the real rule: any increasing numbers.", concepts: ["pl03.confirmation-bias"] },
    { id: "pl03-l03-f3", front: "Backfire effect: status", back: "Largely failed to replicate (Wood and Porter, 2019). Corrections usually help a little.", concepts: ["pl03.confirmation-bias"] },
    { id: "pl03-l03-f4", front: "Hindsight bias", back: "After the outcome, we think it was predictable and that we knew it (Fischhoff, 1975: creeping determinism).", concepts: ["pl03.hindsight-bias"] },
    { id: "pl03-l03-f5", front: "Dumb luck cell", back: "Poor decision, good outcome: the most dangerous, because it teaches the wrong lesson.", concepts: ["pl03.hindsight-bias"] },
    { id: "pl03-l03-f6", front: "Fundamental attribution error", back: "Over-explaining others' behaviour by character, under-weighting the situation (Ross, 1977; Jones and Harris, 1967).", concepts: ["pl03.fundamental-attribution"] },
    { id: "pl03-l03-f7", front: "FAE across cultures", back: "Weaker in some cultures: Morris and Peng (1994) found Chinese-language papers explained the same murders more by situation.", concepts: ["pl03.fundamental-attribution"] },
    { id: "pl03-l03-f8", front: "Dunning-Kruger 1999: the numbers", back: "Bottom quartile: about 12th percentile actual, about 62nd estimated.", concepts: ["pl03.dunning-kruger"] },
    { id: "pl03-l03-f9", front: "Dunning-Kruger critique", back: "Regression to the mean plus a better-than-average shift produce the pattern even with random data (Krueger and Mueller, 2002; Nuhfer and colleagues, 2016).", concepts: ["pl03.dunning-kruger"] },
    { id: "pl03-l03-f11", front: "Hindsight bias: why does it make post-incident reviews unfair?", back: "Knowing the outcome makes it look predictable, so decision-makers are judged by information they did not have at the time.", concepts: ["pl03.hindsight-bias"] },
    { id: "pl03-l03-f12", front: "Fundamental attribution error: when is judging the person (not the situation) justified?", back: "When the same behaviour repeats across different situations, so the situation cannot explain it.", concepts: ["pl03.fundamental-attribution"] },
    { id: "pl03-l03-f13", front: "Is the Dunning-Kruger \"Mount Stupid\" curve in the 1999 paper?", back: "No. It is a popular invention; in the data low performers overestimated but still rated themselves below high performers.", concepts: ["pl03.dunning-kruger"] },
    { id: "pl03-l03-f14", front: "At the ministry, where does the fundamental attribution error bite most?", back: "In reviews and appraisals: a missed deadline is blamed on the person before anyone checks workload, missing inputs or conflicting instructions.", concepts: ["pl03.fundamental-attribution"] },
    { id: "pl03-l03-f10", front: "Say it well: hindsight", back: "\"Knowing how it ended, it looks obvious. Let's look at what was on the table when the decision was made.\"", concepts: ["pl03.hindsight-bias"] },
  ],
};

export default lesson;
