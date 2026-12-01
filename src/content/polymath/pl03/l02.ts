import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl03-l02",
  title: "Gains, losses and frames: prospect theory, loss aversion, framing, sunk cost",
  summary:
    "People do not value outcomes in absolute terms but as gains and losses from a reference point, and losses weigh roughly twice as much as equal gains. Learn prospect theory and its value function with numbers, why the same facts framed as lives saved or lives lost produce opposite choices, and why money already spent keeps pulling decisions it should not touch.",
  minutes: 50,
  takeaway:
    "We judge outcomes as gains or losses from a reference point and feel losses about twice as much, so frames sway choices and money already spent keeps pulling decisions it should not.",
  apply:
    "This week, take one proposal or decision you are preparing and write it in both frames (what we gain, what we lose) with absolute numbers; for any continue-or-stop question, cross out every cost already spent before you compare options.",
  objectives: [
    "You can state the three ingredients of prospect theory (reference point, diminishing sensitivity, loss aversion) and the fourfold pattern of risk attitudes.",
    "You can compute expected value and the simplified prospect value of a simple gamble with the Tversky and Kahneman (1992) parameters.",
    "You can recognise a framing effect, and reframe a message honestly in both directions.",
    "You can separate sunk costs from future costs and argue for a stop or re-scope decision without humiliating anyone.",
  ],
  concepts: [
    { id: "pl03.prospect-theory", name: "Prospect theory", description: "Kahneman and Tversky's (1979) descriptive theory of choice under risk: outcomes are valued as gains or losses from a reference point, with diminishing sensitivity, loss aversion, and overweighting of small probabilities.", competency: "pl-psychology", related: ["pl03.loss-aversion", "pl03.framing"] },
    { id: "pl03.loss-aversion", name: "Loss aversion", description: "Losses loom larger than equal gains; in cumulative prospect theory the loss-aversion coefficient was estimated at about 2.25, and later studies typically find values near 2 with wide variation.", competency: "pl-psychology", related: ["pl03.prospect-theory", "pl03.sunk-cost"] },
    { id: "pl03.framing", name: "Framing effect", description: "Logically equivalent descriptions of the same options (lives saved vs lives lost, 75 % lean vs 25 % fat) lead to different choices because they shift the reference point or what is salient.", competency: "pl-psychology", related: ["pl03.prospect-theory"] },
    { id: "pl03.sunk-cost", name: "Sunk cost fallacy", description: "Letting unrecoverable past investment influence a decision that should depend only on future costs and benefits; at organisational scale it appears as escalation of commitment.", competency: "pl-psychology", related: ["pl03.loss-aversion"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The shape of the value function",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Every proposal you take to a director is a frame: "this saves KWD 2 m" and "without it we lose KWD 2 m" are the same fact but land differently. Every stalled project you inherit has money already spent on it, and someone who will feel that stopping is a loss. If you understand why losses hurt more and why sunk money pulls, you can make the honest case for stopping, starting or re-scoping in a way people can accept.`,
        },
        {
          kind: "timeline",
          title: "From rational choice to prospect theory",
          events: [
            { year: 1738, label: "Daniel Bernoulli: utility, not money, is what people value" },
            { year: 1944, label: "Von Neumann and Morgenstern formalise expected utility" },
            { year: 1976, label: "Concorde enters service; \"Concorde fallacy\" and \"escalation of commitment\" named" },
            { year: 1979, label: "Prospect theory published in Econometrica" },
            { year: 1981, label: "Framing paper: the disease problem" },
            { year: 1985, label: "Arkes and Blumer's theatre-ticket study of sunk costs" },
            { year: 1992, label: "Cumulative prospect theory: lambda about 2.25" },
            { year: 2003, label: "Concorde retired" },
          ],
          caption: "The key move: from a theory of how people should choose (1944) to a description of how they do choose (1979).",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was expected utility theory, and who were von Neumann and Morgenstern?",
          md: md`The idea is old. In 1738 the Swiss mathematician **Daniel Bernoulli** argued that people do not value money itself but its usefulness to them (its **utility**), and that each extra coin is worth less to a rich man than to a poor one. In 1944, in the middle of the Second World War, **John von Neumann**, a Hungarian-born mathematician at Princeton who also worked on the atomic bomb project and early computers, and **Oskar Morgenstern**, an Austrian economist who stayed in the United States after Nazi Germany annexed Austria in 1938, published *Theory of Games and Economic Behavior*. It set out rules that a rational person's choices under risk should obey, and it founded **game theory**. After the war, expected utility became the standard model of choice in economics. Prospect theory matters because it showed, with simple experiments, where real people break those rules.`,
        },
        {
          kind: "md",
          md: md`### 1. Prospect theory

> **Memorise:** "People judge outcomes as gains or losses from a reference point, not as final wealth, and they feel less and less with each extra unit."

- **Origin:** Daniel Kahneman and Amos Tversky, "Prospect theory: an analysis of decision under risk", *Econometrica*, 1979; refined as **cumulative prospect theory** by Tversky and Kahneman in 1992. It was a descriptive alternative to expected utility theory, the standard model of rational choice since von Neumann and Morgenstern (1944).
- **Why it holds:** perception in general is relative and saturating (a change from 0 to 100 feels bigger than from 1,000 to 1,100). Prospect theory applies the same logic to money and risk. Three ingredients: a **reference point** (usually the status quo or an expectation); **diminishing sensitivity** (concave for gains, convex for losses); **loss aversion** (steeper for losses). A fourth ingredient, **probability weighting**, says small probabilities are overweighted and moderate to large ones underweighted.
- **Evidence strength:** **solid** as a description of many laboratory and field choices; it is one of the most cited papers in economics. The exact parameters vary a lot between people and settings, and the reference point is often hard to pin down in real decisions.
- **Limits:** it describes; it does not tell you what you *should* choose. Experienced traders and professionals dealing repeatedly in a domain show weaker effects. It is also less predictive when people can learn from repeated outcomes rather than described probabilities.
- **Example:** the **fourfold pattern** below explains why the same person buys both a lottery ticket and insurance.
- **Say it well:** "We are not really comparing outcomes here; we are comparing each option to where we thought we would be."`,
        },
        { kind: "equation", formula: "pl03-value-function" },
        {
          kind: "chart",
          chart: "line",
          title: "Prospect theory value function vs linear value",
          xKey: "x",
          xLabel: "Outcome relative to reference point (gain or loss)",
          yLabel: "Subjective value",
          series: [
            { key: "pt", label: "Prospect theory value (alpha = beta = 0.88, lambda = 2.25)" },
            { key: "linear", label: "Linear (expected value)" },
          ],
          data: [
            { x: -100, pt: -129.5, linear: -100 },
            { x: -80, pt: -106.4, linear: -80 },
            { x: -60, pt: -82.6, linear: -60 },
            { x: -40, pt: -57.8, linear: -40 },
            { x: -20, pt: -31.4, linear: -20 },
            { x: 0, pt: 0, linear: 0 },
            { x: 20, pt: 14.0, linear: 20 },
            { x: 40, pt: 25.7, linear: 40 },
            { x: 60, pt: 36.7, linear: 60 },
            { x: 80, pt: 47.3, linear: 80 },
            { x: 100, pt: 57.5, linear: 100 },
          ],
          caption: "Concave for gains, convex and steeper for losses: a loss of 100 feels about 129.5, a gain of 100 about 57.5, a ratio of 2.25.",
        },
        {
          kind: "matrix",
          title: "The fourfold pattern of risk attitudes (Tversky and Kahneman, 1992)",
          xAxis: ["Gains", "Losses"],
          yAxis: ["Low probability", "High probability"],
          cells: [
            { label: "Risk averse", detail: "A 95 % chance of winning: people accept a lower sure amount to lock it in (fear of disappointment)." },
            { label: "Risk seeking", detail: "A 95 % chance of losing: people gamble to avoid a sure loss (hope to escape it). Why failing projects get one more push." },
            { label: "Risk seeking", detail: "A small chance of a large gain: lottery tickets. Small probabilities are overweighted." },
            { label: "Risk averse", detail: "A small chance of a large loss: insurance, warranties, extended guarantees." },
          ],
          caption: "Top row: high probability; bottom row: low probability. The same person can buy a lottery ticket and insurance on the same day.",
        },
        {
          kind: "explain",
          prompt: "Why can the same person buy a lottery ticket and an insurance policy on the same day, according to prospect theory?",
          answer: "Prospect theory says small probabilities are overweighted. A one-in-a-million chance of a big win feels larger than it is, so paying a little for the ticket seems worth it. A small chance of a big loss (a fire, an accident) also feels larger than it is, and losses weigh more than gains, so paying a premium to remove it feels worth it too. Both choices come from the same distortion of small probabilities, applied once in the gains domain and once in the losses domain.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who questioned the size of loss aversion?",
          md: md`Loss aversion became one of the most quoted ideas in business books from the 2000s onwards, often as a fixed law ("losses hurt exactly twice as much"). In 2018 two American marketing professors, **David Gal** and **Derek Rucker**, published a review arguing that the evidence had been overstated and that many results had other explanations. A team including the economist **Colin Camerer** of the California Institute of Technology then pooled hundreds of estimates in a meta-analysis (published 2024). The debate matters for you because it is a model of good scepticism: the direction of an effect can be solid while its famous number is not.`,
        },
        {
          kind: "md",
          md: md`### 2. Loss aversion

> **Memorise:** "Losing 100 hurts about twice as much as winning 100 pleases."

- **Origin:** part of prospect theory (1979). Tversky and Kahneman (1992) estimated the **loss-aversion coefficient** $\lambda \approx 2.25$ from experimental choices. Related: the **endowment effect** (lesson 4).
- **Why it holds:** proposed explanations include asymmetric emotional responses and an evolutionary argument that losses threatened survival more than equal gains improved it. The mechanism is debated; the asymmetry in choices is what is measured.
- **Evidence strength:** **solid in direction, contested in size.** Most people reject a 50/50 bet to win 110 or lose 100, although it has positive expected value. But Gal and Rucker (2018) argued loss aversion has been overstated, especially for small, routine stakes, and estimates vary widely by method. Large reviews still find that losses weigh more than gains on average, typically by a factor in the region of 2.
- **Limits:** weak or absent for routine exchanges (money spent as intended, goods held for trade), for small stakes, and for experienced traders. Do not quote "exactly 2.25" as a law of nature.
- **Example:** a director is more moved by "we will lose 30 MW of capacity this summer" than by "we can gain 30 MW".
- **Say it well:** "People feel a loss more than the same-sized gain, so let's be clear about what we actually lose if we change course, and what we lose if we don't."`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before quoting a number for loss aversion",
          md: md`The 2.25 figure is from Tversky and Kahneman (1992). Later meta-analyses (for example Brown, Imai, Vieider and Camerer, published in the *Journal of Economic Literature*, 2024) report averages close to 2 with wide variation between studies and methods. Before quoting a specific meta-analytic estimate in public, check the paper's abstract for its headline figure.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the \"Asian disease problem\"?",
          md: md`It was never a real epidemic. In their 1981 paper in *Science* (a leading American science journal), Tversky and Kahneman asked university students in the United States and Canada to imagine that the country was preparing for "an unusual Asian disease" expected to kill 600 people, and to choose between health programmes. The name reflects the habits of that time, when epidemics such as the "Asian flu" of 1957 were named after where they were first reported; many researchers today simply call it **the disease problem**. It matters because it is one of the most repeated experiments in psychology and shows framing in a life-and-death setting, not only in shopping.`,
        },
        {
          kind: "md",
          md: md`### 3. Framing

> **Memorise:** "The same facts, described as gains or as losses, lead to opposite choices."

- **Origin:** Tversky and Kahneman, "The framing of decisions and the psychology of choice", *Science*, 1981. The **Asian disease problem**: 600 people are expected to die. Frame 1: programme A saves 200 for sure; programme B has a 1/3 chance of saving all 600 and 2/3 of saving none. **72 %** chose A. Frame 2: programme C means 400 die for sure; programme D has a 1/3 chance nobody dies and 2/3 that 600 die. **78 %** chose D. A and C are identical, as are B and D.
- **Why it holds:** the frame sets the reference point. "Saved" puts people in the gains domain (risk averse); "die" puts them in the losses domain (risk seeking). Other frames work by **salience**: "75 % lean" beef was rated better than "25 % fat" (Levin and Gaeth, 1988).
- **Evidence strength:** **solid.** The gain versus loss framing of the Asian disease problem was among the effects that replicated in Many Labs 1 (2014). McNeil and colleagues (1982) found that describing surgery outcomes as survival or as mortality changed preferences in patients and physicians.
- **Limits:** effects are smaller when people are given full information in both frames, when they have to justify their choice, or when stakes are personal and familiar.
- **Example:** "this project avoids KWD 3 m a year in fuel costs" versus "without it we keep burning KWD 3 m a year".
- **Say it well:** "Let me put it both ways, so we're deciding on the facts rather than the wording: it saves 200; equivalently, 400 are still lost."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was Concorde?",
          md: md`**Concorde** was a supersonic passenger airliner, flying at about twice the speed of sound, built jointly by Britain and France under a treaty signed in 1962. In the 1960s both countries wanted to show they could still lead in technology against the United States and the Soviet Union, the two superpowers of the Cold War. The costs rose far above the first estimates and few airlines ordered it: only 20 were built, flown by British Airways and Air France from 1976 until 2003. Both governments kept paying, partly because of the treaty and national prestige, partly because so much had already been spent. In 1976 the British biologist **Richard Dawkins** (author of *The Selfish Gene*) and Tamsin Carlisle used it as the name for the error of continuing because of past investment.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Arkes, Blumer and Staw?",
          md: md`**Hal Arkes** and **Catherine Blumer** were psychologists at Ohio University in the United States. In 1985 they sold season tickets for a university theatre at three randomly chosen prices, which let them see whether the amount paid, not the plays, drove attendance. **Barry Staw**, a professor of organisational behaviour at the University of California, Berkeley, wrote in 1976 about why managers keep putting money into failing courses of action; his paper's title, "Knee-deep in the big muddy", borrowed a phrase from an American anti-Vietnam War song, because the Vietnam War (in which the United States kept sending troops for years after victory looked unlikely) was the escalation everyone had in mind.`,
        },
        {
          kind: "md",
          md: md`### 4. The sunk cost fallacy

> **Memorise:** "Money already spent and unrecoverable should not decide what you do next; only future costs and benefits should."

- **Origin:** a basic principle of economics (sunk costs are irrelevant to forward-looking decisions). The psychology was shown by **Hal Arkes and Catherine Blumer** (1985): theatre season-ticket buyers randomly given discounts attended fewer plays in the first half of the season than full-price buyers. Barry Staw (1976) named **escalation of commitment** in organisations. Dawkins and Carlisle (1976) coined the **Concorde fallacy** for the same error, after the Anglo-French supersonic airliner that both governments kept funding.
- **Why it holds:** stopping turns a "paper" loss into a realised one (loss aversion); people also want to avoid appearing wasteful and to justify past decisions, especially decisions they made themselves.
- **Evidence strength:** **solid in scenarios, mixed in the field.** The effect is easy to show in vignettes. In real organisations some continuation is rational (new information, reputation, contractual penalties), which makes the fallacy hard to isolate. Arkes and Ayton (1999) noted that animals rarely show it, which suggests it is learned from rules like "do not waste".
- **Limits:** past spending is relevant when it changes the future: it bought assets, knowledge or contractual positions that affect future costs. Termination costs are future costs, not sunk.
- **Example:** below, a pilot that has consumed KWD 180k.
- **Say it well:** "What we've spent is spent, whatever we decide. The question is only: from today, which option gives us more for the next dinar?"`,
        },
        {
          kind: "explain",
          prompt: "Why does the KWD already spent on a pilot not count in a continue-or-switch decision, while a KWD 10,000 termination fee does?",
          answer: "A cost only helps you choose between options if it differs between them. The money already spent is gone whichever option you pick, so it adds the same amount to both sides and cannot change which is cheaper. The termination fee will be paid only if you switch, so it is a future cost of one option and must be counted. The psychological pull of the spent money comes from loss aversion and self-justification, not from the arithmetic.",
        },
        { kind: "equation", formula: "pl03-prospect-value" },
      ],
    },
    {
      layer: "applied",
      title: "Doing the numbers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A pilot that has already cost KWD 180k",
          given: md`Illustrative. A data platform pilot at a public entity has spent KWD 180,000. The vendor says it needs another KWD 120,000 and six months to finish. An off-the-shelf product that covers the same core needs would cost KWD 60,000 and three months to deploy. Ending the pilot contract early costs KWD 10,000 in termination fees. Both options are judged to deliver about the same value once running.`,
          steps: [
            { md: md`**Remove what is sunk.** The KWD 180,000 is spent in every option. It cannot appear in the comparison.` },
            { md: md`**List future costs only.** Continue: KWD 120,000. Switch: KWD 60,000 plus KWD 10,000 termination $= 70{,}000$. Termination is a future cost, so it counts.` },
            { md: md`**Compare.** Switching saves $120{,}000 - 70{,}000 = 50{,}000$ KWD and three months, for the same expected value.` },
            { md: md`**Name the psychological pull.** Stopping makes the 180,000 feel "lost" (loss aversion), and whoever approved the pilot may feel judged (self-justification, escalation of commitment).` },
            { md: md`**Check for real reasons to continue.** Does the pilot hold data, integrations or staff training that the switch would lose? If so, those are future costs of switching and should be priced, not hand-waved.` },
          ],
          result: md`On the stated figures, switching saves about KWD 50,000 and three months. The recommendation should say so plainly and protect the people involved: "the pilot taught us exactly what we need, which is why we can now buy it off the shelf".`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: expected value vs prospect value",
          given: md`A 50/50 gamble: win 150 or lose 100. Use the simplified prospect value $V = \sum p_i\, v(x_i)$ with $\alpha = \beta = 0.88$, $\lambda = 2.25$, and ignore probability weighting.`,
          steps: [
            { md: md`Expected value: $EV = 0.5\times150 + 0.5\times(-100)$.` },
            { md: md`$EV = 75 - 50 = $ **+25**: a rational, risk-neutral agent accepts.`, hidden: true, check: { prompt: "Expected value of the gamble", answer: 25, tolerance: { abs: 0.1 } } },
            { md: md`Value of the gain: $v(150) = 150^{0.88}$.` },
            { md: md`$v(150) \approx$ **82.2**.`, hidden: true, check: { prompt: "v(150)", answer: 82.2, tolerance: { abs: 0.3 } } },
            { md: md`Value of the loss: $v(-100) = -2.25\times100^{0.88} = -2.25\times57.5$.` },
            { md: md`$v(-100) \approx$ **-129.5**.`, hidden: true, check: { prompt: "v(-100)", answer: -129.5, tolerance: { abs: 0.5 } } },
            { md: md`Prospect value: $V = 0.5\times82.2 + 0.5\times(-129.5)$.` },
            { md: md`$V \approx$ **-23.6**: the gamble feels like a loss, so most people refuse it.`, hidden: true, check: { prompt: "Prospect value V", answer: -23.6, tolerance: { abs: 0.3 } } },
          ],
          result: md`A gamble with positive expected value feels negative. To make $V = 0$ the win would have to be about $2.25^{1/0.88}\times100 \approx 251$, roughly two and a half times the loss, which is in line with the classic finding that people want about twice the potential loss before accepting a 50/50 bet.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Framing honestly and stopping well",
      blocks: [
        {
          kind: "md",
          md: md`### Honest framing: give both frames

Framing is unavoidable: every sentence has one. The ethical line is between choosing a frame to hide a fact and choosing a frame that helps the listener understand. In front of a director or an investor, the safest and most persuasive move is often to give **both frames** and the **absolute numbers**:

| Instead of | Say |
|---|---|
| "This saves 90 % of cleaning water." | "This cuts cleaning water from 10,000 to 1,000 m³ a month: 9,000 m³ saved, 1,000 still used." |
| "Only a 5 % chance of failure." | "About 1 in 20 such projects fail on this point; the other 19 do not." |
| "If we don't approve, we lose the summer." | "Approving now gets the capacity online before summer; approving in March probably does not." |
| "We've invested too much to stop." | "Whatever we decide, the spend so far is gone. From today, here is what each option costs." |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Calling someone's project a sunk cost in public.** It sounds like "you wasted money". Credit what was learned and move the conversation to the future.
- **Treating termination costs, penalties or data migration as sunk.** They are future costs and belong in the comparison.
- **Weaponising the frame.** Choosing the frightening loss frame to push your preferred option works once, then costs you trust.
- **Quoting loss aversion as "exactly 2.25".** It is an average from one 1992 study; real values vary by person and stakes.
- **Forgetting the reference point.** If the director expected 100 MW and gets 80, 80 is a loss to him, even if it is twice what was planned last year.`,
        },
        {
          kind: "checklist",
          title: "Before a continue or stop decision",
          items: [
            "Strike out every cost that is spent in all options.",
            "List future costs including termination, penalties, migration and staff time.",
            "Compare future value for future cost only.",
            "Ask: if we were starting from zero today, would we choose this path?",
            "State the decision in both frames (what we gain, what we lose) with absolute numbers.",
            "Give the people who started the project credit for what it taught.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl03-l02-p1",
            type: "short",
            prompt: md`Use the pilot from the worked example (KWD 180k spent, KWD 120k to finish, KWD 70k to switch including termination, same value). The assistant undersecretary who approved the pilot is in the meeting and says: "We cannot throw away 180,000 dinars." Write what you would say in reply (about 60 seconds spoken).`,
            rubric: [
              "Respects the official: does not say the money was wasted or use the word 'fallacy' at him.",
              "States that the KWD 180k is spent in every option and so does not change the comparison.",
              "Gives the forward comparison with numbers: KWD 120k vs KWD 70k, three months faster, same value.",
              "Reframes the past spend as learning that makes the better option possible.",
              "Checks or acknowledges any real switching costs (data, integration, training) and proposes a clear next step.",
            ],
            modelAnswer: md`"I agree completely that we must get value for the 180,000, and I think we already have: the pilot showed us exactly which features we need, which is why we can now buy them off the shelf. Whichever way we go, that 180,000 is already spent. Looking forward only, finishing the pilot costs 120,000 and six months; switching costs about 70,000 including the termination fee, and three months. Same result, 50,000 less, and three months earlier. Before we decide, I'd like the team to confirm that the data and integrations from the pilot can be carried over, so we're not missing a hidden cost. If that holds, I'd recommend we switch, and I'd present it as the pilot doing its job."`,
            explanation: md`The strongest replies keep the official's dignity, take sunk money out of the arithmetic, and make stopping feel like a gain (learning, time, money) rather than a loss.`,
            concepts: ["pl03.sunk-cost", "pl03.framing", "pl03.loss-aversion"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl03-r2", "pl03-r3", "pl03-r6"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl03-l02-q1",
      type: "multi",
      prompt: "Which are ingredients of prospect theory? (Select all that apply.)",
      options: [
        "Outcomes are valued relative to a reference point",
        "Diminishing sensitivity to larger gains and losses",
        "Losses weigh more than equal gains",
        "People maximise expected final wealth",
        "Small probabilities are overweighted",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`Maximising expected final wealth (or its utility) is the classical model that prospect theory was written to describe departures from.`,
      concepts: ["pl03.prospect-theory"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl03-l02-q2",
      type: "numeric",
      prompt: md`Assume linear value and loss aversion $\lambda = 2$. In a 50/50 bet where you lose 100, what is the smallest win that makes the bet feel neutral?`,
      answer: 200,
      tolerance: { abs: 0 },
      explanation: md`Neutral when $0.5\,W = 0.5\times2\times100$, so $W = 200$. With curvature ($\alpha = 0.88$, $\lambda = 2.25$) it rises to about 251.`,
      concepts: ["pl03.loss-aversion"],
      difficulty: 1,
    },
    {
      id: "pl03-l02-q3",
      type: "mcq",
      prompt: "In the Asian disease problem, why do most people choose the sure option in the \"saved\" frame and the gamble in the \"die\" frame?",
      options: [
        "The options have different expected values in the two frames.",
        "The \"saved\" frame puts people in the gains domain (risk averse); the \"die\" frame puts them in the losses domain (risk seeking).",
        "People do not understand probabilities of one third.",
        "The second group of participants was more risk tolerant.",
      ],
      answer: 1,
      explanation: md`The options are identical in both frames; only the reference point changes. That is the framing effect predicted by the shape of the value function.`,
      concepts: ["pl03.framing", "pl03.prospect-theory"],
      difficulty: 2,
    },
    {
      id: "pl03-l02-q4",
      type: "decision",
      prompt: md`Illustrative. A feasibility study has cost KWD 40k and found the site unsuitable. A colleague proposes spending another KWD 25k on a second study "so the first one isn't wasted". What do you say?`,
      options: [
        { text: "Agree: the first study's money must be recovered.", score: 0, feedback: "The 40k cannot be recovered by spending more. That is the sunk cost fallacy." },
        { text: "Ask what decision the second study could change, and whether that is worth KWD 25k on its own merits, ignoring the 40k already spent.", score: 1, feedback: "Right: a further study is justified only by the value of the information it could add from today." },
        { text: "Refuse any further spending on principle.", score: 0.4, feedback: "Overcorrecting. If a second study could change a large decision, it might be worth it; judge it on future value." },
      ],
      explanation: md`Sunk costs are irrelevant; the value of new information is not. Judge the next dinar by what it buys.`,
      concepts: ["pl03.sunk-cost"],
      difficulty: 1,
    },
    {
      id: "pl03-l02-q5",
      type: "mcq",
      prompt: "In the fourfold pattern, buying insurance against a small chance of a large loss is:",
      options: ["Risk seeking in losses", "Risk averse in losses at low probability", "Risk seeking in gains", "Risk neutral"],
      answer: 1,
      explanation: md`Low-probability losses are overweighted, so people pay more than the expected loss to remove them. With high-probability losses the pattern flips to risk seeking.`,
      concepts: ["pl03.prospect-theory"],
      difficulty: 2,
    },
    {
      id: "pl03-l02-q6",
      type: "mcq",
      prompt: "Which statement about the evidence for loss aversion is most accurate?",
      options: [
        "It has been fully refuted.",
        "Losses weigh more than gains on average, but the size varies widely and the effect is weak for small, routine stakes.",
        "The coefficient is exactly 2.25 for everyone.",
        "It only appears in animals.",
      ],
      answer: 1,
      explanation: md`2.25 is one 1992 estimate. Critics such as Gal and Rucker (2018) argue it is overstated in some settings; reviews still find an average asymmetry, typically near 2.`,
      concepts: ["pl03.loss-aversion"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl03-l02-f1", front: "Prospect theory: who and when", back: "Kahneman and Tversky, Econometrica, 1979; cumulative version Tversky and Kahneman, 1992.", concepts: ["pl03.prospect-theory"] },
    { id: "pl03-l02-f2", front: "Three ingredients of the value function", back: "Reference point, diminishing sensitivity (concave gains, convex losses), loss aversion (steeper for losses).", concepts: ["pl03.prospect-theory"] },
    { id: "pl03-l02-f3", front: "Tversky and Kahneman 1992 parameters", back: md`$\alpha = \beta = 0.88$, $\lambda = 2.25$.`, concepts: ["pl03.prospect-theory", "pl03.loss-aversion"] },
    { id: "pl03-l02-f4", front: "Fourfold pattern, high probabilities: attitude to a likely gain and to a likely loss?", back: "Likely gain: risk averse (lock it in). Likely loss: risk seeking (gamble to escape it).", concepts: ["pl03.prospect-theory"] },
    { id: "pl03-l02-f11", front: "Fourfold pattern, low probabilities: why do people buy both lottery tickets and insurance?", back: "Small probabilities are overweighted: risk seeking for a small chance of a big gain, risk averse for a small chance of a big loss.", concepts: ["pl03.prospect-theory"] },
    { id: "pl03-l02-f5", front: "Loss aversion in one line", back: "Losing 100 hurts about twice as much as winning 100 pleases (size varies; weak for small routine stakes).", concepts: ["pl03.loss-aversion"] },
    { id: "pl03-l02-f6", front: "Asian disease result (1981)", back: "\"200 saved\" frame: 72 % chose the sure option. \"400 die\" frame: 78 % chose the gamble. Same options.", concepts: ["pl03.framing"] },
    { id: "pl03-l02-f7", front: "Attribute framing example", back: "\"75 % lean\" beef rated better than \"25 % fat\" (Levin and Gaeth, 1988).", concepts: ["pl03.framing"] },
    { id: "pl03-l02-f8", front: "Sunk cost rule", back: "Spent and unrecoverable money is the same in every option, so it cannot decide between them.", concepts: ["pl03.sunk-cost"] },
    { id: "pl03-l02-f12", front: "Sunk cost fallacy: is a contract termination fee a sunk cost?", back: "No. It will be paid only if you stop, so it is a future cost of that option and must be counted.", concepts: ["pl03.sunk-cost"] },
    { id: "pl03-l02-f13", front: "Why does stopping a failing project feel so hard (sunk cost)?", back: "Stopping turns a paper loss into a realised one (loss aversion), and the people who approved it want to justify their decision.", concepts: ["pl03.sunk-cost", "pl03.loss-aversion"] },
    { id: "pl03-l02-f14", front: "Loss aversion: when is it weak or absent?", back: "For small, routine stakes, for money spent as intended, and for experienced traders.", concepts: ["pl03.loss-aversion"] },
    { id: "pl03-l02-f9", front: "Arkes and Blumer (1985)", back: "Theatre season-ticket buyers given random discounts attended fewer plays early in the season than full-price buyers.", concepts: ["pl03.sunk-cost"] },
    { id: "pl03-l02-f10", front: "Say it well: sunk cost", back: "\"What we've spent is spent, whatever we decide. From today, which option gives us more for the next dinar?\"", concepts: ["pl03.sunk-cost"] },
  ],
};

export default lesson;
