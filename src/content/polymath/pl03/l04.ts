import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl03-l04",
  title: "Liking and owning: the halo effect, the IKEA effect, and a debiasing toolkit",
  summary:
    "One good trait colours every other judgement of a person or a company, and what we build or own we value more than it is worth. Learn the halo effect, the IKEA effect and its cousin the endowment effect, then a small set of procedures that reduce bias far better than good intentions: structured scoring, independent estimates, the outside view and the premortem.",
  minutes: 45,
  takeaway:
    "One impressive trait colours every other judgement, and we overvalue what we built or own; procedures such as criterion-by-criterion scoring, the outside view and the premortem catch this better than good intentions.",
  apply:
    "Before your next significant decision (a vendor, a hire, or keeping a tool you built), run a 15-minute premortem: everyone writes alone why it failed a year from now, most junior speaks first, and the top three reasons get an owner. Note what came up that would not have otherwise.",
  objectives: [
    "You can explain the halo effect with Thorndike (1920) and Nisbett and Wilson (1977), and design a scoring process that limits it.",
    "You can explain the IKEA and endowment effects, their evidence and limits, and spot them in your own projects.",
    "You can run a premortem and use the outside view in a meeting.",
    "You can choose the right procedure for the bias most likely in a given decision.",
  ],
  concepts: [
    { id: "pl03.halo-effect", name: "Halo effect", description: "A global impression formed from one salient trait (attractiveness, fluency, a famous brand, recent success) spreads to judgements of unrelated traits (Thorndike, 1920).", competency: "pl-psychology", related: ["pl03.debiasing"] },
    { id: "pl03.ikea-effect", name: "IKEA effect", description: "People value things they have built themselves more than identical things they did not build, provided the effort led to completion (Norton, Mochon and Ariely, 2012).", competency: "pl-psychology", related: ["pl03.endowment-effect"] },
    { id: "pl03.endowment-effect", name: "Endowment effect", description: "Owning something raises the price you demand to give it up above the price you would pay to get it (Thaler, 1980; Kahneman, Knetsch and Thaler, 1990); size depends on procedure and trading experience.", competency: "pl-psychology", related: ["pl03.ikea-effect", "pl03.loss-aversion"] },
    { id: "pl03.debiasing", name: "Debiasing by procedure", description: "Biases are reduced more reliably by changing the process (structured scoring, independent estimates, reference classes, premortems, devil's advocate) than by awareness or willpower.", competency: "pl-psychology", related: ["pl03.halo-effect", "pl03.anchoring", "pl03.confirmation-bias"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why we overrate the impressive and the familiar",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You will evaluate vendors who present beautifully, hire people who interview well, and pitch ventures you have built with your own hands. Each is a halo or an IKEA trap. The same is true in social life: a famous family name or a confident speaker in the diwaniya gets credit on topics he knows nothing about. Knowing these effects, and having a few procedures ready, lets you be fair to others and honest with yourself.`,
        },
        {
          kind: "timeline",
          title: "A century of research on liking, owning and fixing",
          events: [
            { year: 1920, label: "Thorndike names the halo effect" },
            { year: 1943, label: "IKEA founded in Sweden" },
            { year: 1977, label: "Nisbett and Wilson: the warm and cold lecturer" },
            { year: 1980, label: "Thaler names the endowment effect" },
            { year: 1990, label: "Kahneman, Knetsch and Thaler: the mug experiments" },
            { year: 1993, label: "Kahneman and Lovallo: the outside view" },
            { year: 2007, label: "Klein's premortem in Harvard Business Review" },
            { year: 2012, label: "Norton, Mochon and Ariely name the IKEA effect" },
          ],
          caption: "The halo is a century old; the debiasing procedures are recent, and their field evidence is still growing.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Edward Thorndike, and why were officers rating soldiers?",
          md: md`**Edward Thorndike** (1874 to 1949) was one of the founders of American educational psychology, based at Teachers College, Columbia University, in New York. During the **First World War** (1914 to 1918), which the United States joined in 1917, the US Army had to sort millions of new recruits quickly, and psychologists were brought in to design intelligence tests and officer rating scales. Thorndike examined ratings that commanding officers had given their men on separate qualities and noticed they moved together far too closely. He published "A constant error in psychological ratings" in 1920. It matters because the same kind of rating form is still used in appraisals and tender evaluations today.`,
        },
        {
          kind: "md",
          md: md`### 1. The halo effect

> **Memorise:** "One impressive trait makes us rate everything else about a person or company higher."

- **Origin:** **Edward Thorndike**, "A constant error in psychological ratings", 1920. Commanding officers rated soldiers on qualities such as physique, intelligence, leadership and character, and the ratings were far more correlated than the qualities could plausibly be: a soldier rated high on one was rated high on all. **Nisbett and Wilson** (1977) showed students a video of a lecturer with a foreign accent behaving either warmly or coldly; when he was warm they rated his appearance, mannerisms and accent as more attractive, and denied that his warmth had influenced them.
- **Why it holds:** System 1 seeks a coherent picture; once a person or firm is "good", inconsistent details are smoothed over. It is attribute substitution again: "is this vendor's technical design sound?" becomes "do I like this vendor?".
- **Evidence strength:** **solid**, replicated in performance appraisals, grading and consumer judgement. Caveat: some traits really are correlated, so not every high correlation between ratings is a halo; researchers distinguish **true halo** from **illusory halo**. In business, Phil Rosenzweig (*The Halo Effect*, 2007) argued that descriptions of companies' "great culture" and "visionary leadership" often follow their financial results rather than explain them.
- **Limits:** the effect is weaker when raters judge one specific, observable dimension at a time against a defined standard, and when they have to justify each score with evidence.
- **Example:** a bidder with a famous international parent company gets generous scores on local delivery capacity it has not demonstrated.
- **Say it well:** "They clearly do great work elsewhere. For this criterion, what have they shown us for this project specifically?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Nisbett, Wilson and Rosenzweig?",
          md: md`**Richard Nisbett** and **Timothy Wilson** were social psychologists at the University of Michigan in the 1970s. Their wider project was to show that people often cannot report the real causes of their own judgements: we give confident reasons that are not the ones that moved us. The lecturer study (1977) was one demonstration, which is why the students' denial matters as much as the halo itself. **Phil Rosenzweig** is a professor at IMD, a business school in Lausanne, Switzerland. His book *The Halo Effect* (2007) appeared when best-sellers such as *In Search of Excellence* (1982) and *Good to Great* (2001) claimed to reveal the secrets of top companies; he argued that many of those "secrets" were halos cast backwards from success.`,
        },
        {
          kind: "explain",
          prompt: "Why might a vendor's famous international brand raise its score on \"local support capacity\", a criterion the brand says nothing about?",
          answer: "System 1 forms one overall impression (this is a strong, reputable firm) and then answers each specific question by consulting that impression instead of the evidence. Inconsistent details, such as having no named engineers in Kuwait, are smoothed over to keep the picture coherent. Scoring one criterion at a time, across all vendors, with written evidence, forces each question to be answered on its own facts.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is IKEA, and who named the effect?",
          md: md`**IKEA** is a Swedish furniture company founded in 1943 by **Ingvar Kamprad**, then a teenager in rural Sweden. From the 1950s it sold furniture flat-packed in boxes for customers to carry home and assemble themselves, which cut costs and became its trademark; it grew into the world's largest furniture retailer, with stores in Kuwait and across the Gulf. The researchers borrowed the name because assembling an IKEA box is the everyday example of labour you do for yourself. **Michael Norton** is a professor at Harvard Business School, **Daniel Mochon** a marketing researcher, and **Dan Ariely** a behavioural economist at Duke University, known for the best-seller *Predictably Irrational* (2008). Note: a separate 2012 paper Ariely co-authored, on honesty, was retracted in 2021 after analysts showed that some of its data had been fabricated; Ariely has denied fabricating them. That case concerns a different study, but it is one more reason to look for independent replications.`,
        },
        {
          kind: "md",
          md: md`### 2. The IKEA effect

> **Memorise:** "We value what we built ourselves more than the same thing built by someone else."

- **Origin:** **Michael Norton, Daniel Mochon and Dan Ariely**, "The IKEA effect: when labor leads to love", *Journal of Consumer Psychology*, 2012. Participants who assembled IKEA storage boxes were willing to pay more for them than for identical pre-assembled boxes; people who folded origami valued their amateur creations close to experts' work. The effect **disappeared when participants built and then destroyed their creation, or did not finish it**.
- **Why it holds:** effort that leads to a successful result signals competence and creates a sense of ownership; justifying the effort spent adds to it (compare the sunk cost pull in lesson 2).
- **Evidence strength:** **moderately supported.** The original studies are clear and the idea fits a long line of research on effort and ownership, but there are fewer independent replications than for anchoring or framing. Treat it as plausible and useful, not as a law.
- **Limits:** it requires completion; failed or abandoned work does not get the boost. It is related to the **not-invented-here** attitude in organisations, where teams undervalue outside ideas, but that also has other causes (status, control).
- **Example:** a team keeps maintaining an in-house spreadsheet tool for tender evaluation, rating it above a cheaper commercial package that does more, mainly because they built it.
- **Say it well:** "I'm proud of what we built, which is exactly why I'd like someone outside the team to compare it fairly with the alternatives."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Richard Thaler?",
          md: md`**Richard Thaler** (born 1945) is an American economist at the University of Chicago. In the 1970s, while most economists assumed people are fully rational, he kept a list on his office board of "anomalies": behaviour his colleagues' models could not explain, such as people refusing to sell wine they would never buy at the same price. Meeting Kahneman and Tversky gave him a theory for his list, and his 1980 paper named the **endowment effect**. **Jack Knetsch**, a Canadian economist, ran the 1990 mug experiments with Thaler and Kahneman. Thaler later co-wrote *Nudge* (2008) with the legal scholar Cass Sunstein, which led many governments to set up "nudge units", and he received the Nobel memorial prize in 2017.`,
        },
        {
          kind: "md",
          md: md`### 3. The endowment effect (closely related)

> **Memorise:** "Once we own something, we want more to give it up than we would pay to get it."

- **Origin:** named by **Richard Thaler** (1980). In the famous mug experiments by **Kahneman, Knetsch and Thaler** (1990), students randomly given a university mug asked roughly twice as much to sell it as other students were willing to pay to buy one.
- **Why it holds:** giving up the item is coded as a loss, buying it as a gain, so loss aversion (lesson 2) widens the gap between selling and buying prices.
- **Evidence strength:** **mixed.** The gap appears in many studies, but Plott and Zeiler (2005) found it largely vanished for mugs with careful experimental procedures, and List (2003) found that experienced traders show little endowment effect. It is strongest for goods held for use rather than for trade.
- **Limits:** weak for money and for goods held for exchange; weak for experienced traders.
- **Example:** a founder who values his 30 % stake far above what any investor would pay for it, or a department that will not release a vehicle or office it rarely uses.
- **Say it well:** "If we didn't already have this, would we buy it at this price today?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are the endowment-effect sceptics?",
          md: md`**Charles Plott**, an experimental economist at the California Institute of Technology, and **Kathryn Zeiler**, a law professor, re-ran the mug experiments in 2005 with careful instructions, anonymous answers and practice rounds, to check whether the gap came from ownership or from confusion about the procedure. **John List**, an economist now at the University of Chicago, went to sports-card and collectors' trading shows in the United States and compared casual visitors with dealers who trade every week (2003). Their work matters because it shows how an effect found in classrooms can shrink in experienced, real markets.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Gary Klein and Dan Lovallo?",
          md: md`**Gary Klein** (born 1944) is an American psychologist who studied how firefighters, military commanders and intensive-care nurses make fast decisions under pressure, founding the field called **naturalistic decision making**. He was often seen as Kahneman's opponent, since he defended expert intuition; in 2009 the two wrote a joint paper on when intuition can be trusted (where there is a regular environment and fast feedback). Klein described the premortem in the *Harvard Business Review*, a management magazine published by Harvard Business School and widely read by executives. **Dan Lovallo**, a strategy researcher now at the University of Sydney, wrote the 1993 outside-view paper with Kahneman. Kahneman's own story of the idea: in Israel in the 1970s he led a team writing a school curriculum, which everyone estimated would take about two years; when asked, the team's own expert recalled that similar projects took seven to ten years, and theirs took about eight.`,
        },
        {
          kind: "md",
          md: md`### 4. Debiasing works by procedure, not by willpower

> **Memorise:** "You cannot think your way out of a bias, but you can design a process that catches it."

- **Origin:** a theme across this research. Kahneman repeatedly said that learning about biases had done little for his own intuitions; organisations, he argued, can do better than individuals because they can impose procedures. Two named tools: the **outside view** (Kahneman and Lovallo, 1993: start from the results of a reference class of similar cases, then adjust) and the **premortem** (Gary Klein, *Harvard Business Review*, 2007: "Imagine it is a year from now and this project has failed. Write down why.").
- **Why it holds:** procedures force System 2 to engage at the right moment, create independent reference points before discussion, and give people social permission to raise doubts.
- **Evidence strength:** **mixed to solid, depending on the tool.** Structured interviews predict job performance better than unstructured ones in large meta-analyses; reference class forecasting is used in public infrastructure planning; the premortem is widely used, with supporting laboratory work on "prospective hindsight", though rigorous field trials are limited.
- **Limits:** procedures become box-ticking if nobody acts on what they surface. They cost time, so use them for important, hard-to-reverse decisions.
- **Example:** below, a structured vendor evaluation and a premortem.
- **Say it well:** "Before we commit, can we spend ten minutes imagining this has failed, and write down why?"`,
        },
        {
          kind: "explain",
          prompt: "Why do procedures such as independent written estimates and the premortem reduce bias when simply knowing about biases does not?",
          answer: "Biases work inside System 1, before we notice, so knowing their names does not change the first impression or the anchor. A procedure acts from outside: writing estimates alone creates independent reference points before any anchor is heard, and the premortem makes failure the starting assumption, which engages System 2 and gives people social permission to voice doubts. The procedure does the catching at the right moment, without relying on anyone's willpower in the meeting.",
        },
        {
          kind: "md",
          md: md`### Which tool for which bias

| Bias (lesson) | Where it bites | Procedure that helps |
|---|---|---|
| **Anchoring** (1) | Estimates, bids, negotiations | Independent written estimates first; reference-class counter-anchor |
| **Availability** (1) | Risk ranking | Ask for base rates and incident data |
| **Loss aversion, framing** (2) | Proposals, approvals | State both frames with absolute numbers |
| **Sunk cost** (2) | Continue or stop | "Starting from zero today, would we choose this?" |
| **Confirmation** (3) | Testing ideas, investigations | Assign a devil's advocate; ask what would disprove it |
| **Hindsight, attribution** (3) | Reviews, appraisals | Reconstruct the information at the time; list situational factors |
| **Overconfidence, Dunning-Kruger** (3) | Self-assessment, promises | Judge the work and the track record, not the confidence |
| **Halo** (4) | Hiring, vendor scoring | Score one criterion at a time, with evidence, before overall impression |
| **IKEA, endowment** (4) | Own tools, own venture, assets | Outside comparison; "would we buy it today?" |
| **All of the above** | Big commitments | Premortem and outside view |`,
        },
        {
          kind: "flow",
          title: "A 15-minute premortem",
          steps: [
            { label: "Frame (1 min)", detail: "\"It is a year from now. The project failed badly.\"" },
            { label: "Write alone (4 min)", detail: "Each person writes every reason they can think of, silently" },
            { label: "Round robin (5 min)", detail: "One reason each in turn, most junior first, until all are listed" },
            { label: "Rank (3 min)", detail: "Which reasons are most likely and most damaging?" },
            { label: "Act (2 min)", detail: "An owner and a mitigation for the top three" },
          ],
          caption: "Writing alone and letting junior people speak first protect against the anchor of the most senior voice.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Scoring without the halo",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A vendor evaluation where the best presenter is not the best bid",
          given: md`Illustrative. Three vendors bid to supply monitoring software for a PV plant. Vendor A has a famous international brand and gave an excellent presentation. Vendors B and C presented adequately. The evaluation criteria are: technical compliance (40 %), local support capacity (30 %), price (30 %).`,
          steps: [
            { md: md`**Score one criterion at a time, across all vendors.** Score technical compliance for A, B and C before moving to support. This stops one strong impression from spreading across a single vendor's sheet.` },
            { md: md`**Require evidence per score.** For local support: named engineers in Kuwait, response time commitments, references from plants in the region. "They are a big company" is not evidence for this criterion.` },
            { md: md`**Score independently, in writing, before discussion.** Each evaluator submits scores first; the chair reveals them together. This blocks the halo of the most senior evaluator's opinion as well as the vendor's.` },
            { md: md`**Compute.** Suppose the averaged scores out of 10 are: A: technical 8, support 4, price 5. B: 7, 8, 7. C: 6, 6, 8. Weighted: A $= 0.4\times8 + 0.3\times4 + 0.3\times5 = 5.9$; B $= 2.8 + 2.4 + 2.1 = 7.3$; C $= 2.4 + 1.8 + 2.4 = 6.6$.` },
            { md: md`**Check the result against the impression.** The room's impression favoured A; the evidence favours B. Record the reasons, especially on local support, so the decision can be defended.` },
          ],
          result: md`Vendor B scores 7.3 against A's 5.9. The famous brand earned high technical marks it deserved, but the halo would have carried them into support capacity it had not shown. The process, not anyone's virtue, caught it.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In hiring, vendor choices, your ventures and social life",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Overall impression first.** If evaluators give an overall rating before criterion scores, the halo has already happened.
- **Premortem as theatre.** Listing risks and then changing nothing makes the next premortem pointless.
- **Assuming your own venture is the exception.** The IKEA and endowment effects are strongest for what you built and own. Get an outside view from someone who has nothing invested.
- **Applying the halo in reverse.** One bad meeting or a clumsy accent makes us underrate someone's expertise (a "horns" effect). Judge the work.
- **Citing the endowment effect as universal.** It is weak for experienced traders and for goods held for exchange.`,
        },
        {
          kind: "checklist",
          title: "Bias-resistant decision meeting",
          items: [
            "Criteria and weights agreed before any proposal or bid is seen.",
            "Scores per criterion, across all options, with evidence for each score.",
            "Independent written estimates collected before discussion; most junior speaks first.",
            "An outside view: what happened in comparable cases?",
            "A 15-minute premortem for any large or hard-to-reverse commitment.",
            "One person asked to argue the opposite case, by role, so it is not personal.",
          ],
        },
        { kind: "scenario", scenario: "pl03-s1" },
        {
          kind: "question",
          question: {
            id: "pl03-l04-p1",
            type: "short",
            prompt: md`You have championed an in-house dashboard your team built for tracking project milestones, and the director is now deciding whether to keep it or buy a commercial tool. Write (1) the exact words you would use to open a premortem on keeping your tool (two or three sentences), and (2) the three failure reasons you would expect the team to raise, with one mitigation each.`,
            rubric: [
              "The opening frames the failure as having already happened, with a time horizon, and invites honest reasons.",
              "The opening acknowledges his own ownership of the tool (IKEA effect) and gives explicit permission to criticise it.",
              "The three failure reasons are specific and plausible (for example key-person dependency, security or maintenance, scaling or integration), not generic.",
              "Each reason has a concrete mitigation with an owner or an action.",
              "Includes an outside comparison (commercial tool, reference cases or an independent reviewer) rather than only internal opinion.",
            ],
            modelAnswer: md`**(1) Opening:** "Imagine it's a year from now and keeping our own dashboard has turned out to be a bad decision: people have stopped using it and we're buying the commercial tool anyway. I built a lot of this, so I'm the last person who should judge it; please be blunt. Take four minutes and write down every reason it failed."

**(2) Expected reasons and mitigations:**
- **Key-person dependency:** only one engineer can maintain it; when he moves, it breaks. *Mitigation:* document it and train a second person by the end of next month, or treat that as a reason to buy.
- **Security and IT approval:** it was never formally reviewed by IT and gets blocked. *Mitigation:* request the IT review now and include its cost in the comparison.
- **Integration and scale:** it cannot pull data from the new contractor reporting system. *Mitigation:* ask the commercial vendor and our team to show the same integration on real data, and have someone outside the team (for example from planning) score both against the same criteria.`,
            explanation: md`A strong premortem opening names your own stake, makes failure the starting assumption and protects critics. The mitigations must change something, including the option of not keeping the tool.`,
            concepts: ["pl03.debiasing", "pl03.ikea-effect"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl03-r7", "pl03-r9", "pl03-r10"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl03-s1",
      title: "The committee that liked the presenter",
      context: md`Illustrative. You are the project manager on an evaluation committee choosing a consultant for a solar programme feasibility study. The committee chair, a respected senior engineer, opens the meeting.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The chair says: "I was very impressed by the first firm's presentation. Their partner was excellent, they've worked for big utilities abroad. I think we all agree they're the strongest. Let's confirm the scores." Two members nod.`,
          choices: [
            { text: "Agree; the chair has more experience and the presentation was strong.", next: "n2a", score: 2, feedback: "The chair's view is now the anchor and the presenter's charm a halo. The scores will follow the impression." },
            { text: "Say: \"They did present very well. Could we each fill in the criterion scores on our own first, then compare? It will make the report easier to defend.\"", next: "n2b", score: 9, feedback: "You protect the process without challenging the chair's judgement, and you give a reason he cares about: a defensible report." },
            { text: "Say: \"With respect, that's the halo effect.\"", next: "n2c", score: 3, feedback: "Correct label, wrong move. A senior colleague corrected in public will defend his view harder." },
          ],
        },
        n2a: {
          md: md`Scores are filled in together, quickly. The first firm scores highest on every criterion, including "local team experience", although their proposed local team has no named engineers.`,
          choices: [
            { text: "Raise it now: \"On local team experience, I couldn't find named engineers in their proposal. Did anyone see them?\"", next: "n3", score: 7, feedback: "Late but useful: a specific, evidence-based question on one criterion is hard to dismiss." },
            { text: "Leave it; the decision has been made.", score: 1, feedback: "The report will contain a score nobody can support if audited, and the halo has decided the contract." },
          ],
        },
        n2b: {
          md: md`The chair agrees. Scores are written independently and revealed together. On "local team experience" the scores range from 3 to 9 for the first firm.`,
          choices: [
            { text: "Ask the members who scored 3 and 9 to each say what evidence they used.", next: "n3", score: 10, feedback: "The spread shows where the halo is operating. Asking for evidence turns impressions into facts." },
            { text: "Average the scores and move on.", next: "n3", score: 5, feedback: "Better than group scoring, but the disagreement was the most informative thing on the table." },
          ],
        },
        n2c: {
          md: md`The chair replies coolly: "I've done this for twenty years. I know a good firm when I see one." The room goes quiet.`,
          choices: [
            { text: "Apologise for the wording and suggest independent criterion scores \"so the report is easy to defend\".", next: "n2b", score: 7, feedback: "A good recovery: you move from a label to a procedure that serves his interests too." },
            { text: "Insist that the research is clear.", score: 1, feedback: "You have turned a process question into a status contest you cannot win." },
          ],
        },
        n3: {
          md: md`It emerges that the first firm's proposal names no local engineers; the second firm names three with relevant regional projects. With evidence-based scores, the two firms are now close, with the second slightly ahead.`,
          choices: [
            { text: "Propose asking both firms for a clarification on local team composition before the final decision, and record the evidence for each score.", score: 10, feedback: "Fair to both firms, defensible in audit, and the decision now rests on evidence rather than on who presented best." },
            { text: "Declare the second firm the winner immediately.", score: 6, feedback: "Probably right on the evidence, but a clarification round is fairer and protects the committee." },
          ],
        },
      },
      concepts: ["pl03.halo-effect", "pl03.debiasing", "pl03.anchoring"],
    },
  ],
  quiz: [
    {
      id: "pl03-l04-q1",
      type: "mcq",
      prompt: "What did Thorndike (1920) observe that he called a constant error?",
      options: [
        "Officers' ratings of soldiers on different qualities were far more correlated than the qualities themselves plausibly were.",
        "Soldiers rated themselves above average.",
        "Officers remembered recent events better than old ones.",
        "Ratings were anchored by the first soldier rated.",
      ],
      answer: 0,
      explanation: md`A soldier seen as good on one quality was rated good on all of them. That is the halo effect.`,
      concepts: ["pl03.halo-effect"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl03-l04-q2",
      type: "mcq",
      prompt: "In Norton, Mochon and Ariely (2012), when did the IKEA effect disappear?",
      options: [
        "When the furniture was expensive",
        "When participants built and then destroyed their creation, or did not complete it",
        "When participants were experts",
        "When the boxes were pre-assembled by a friend",
      ],
      answer: 1,
      explanation: md`Labour leads to love only when it leads to completion. Effort without a successful result does not raise valuation.`,
      concepts: ["pl03.ikea-effect"],
      difficulty: 2,
    },
    {
      id: "pl03-l04-q3",
      type: "multi",
      prompt: "Which procedures reduce the halo effect in a vendor evaluation? (Select all that apply.)",
      options: [
        "Score one criterion at a time across all vendors",
        "Give an overall impression score first, then criterion scores",
        "Require written evidence for each score",
        "Collect independent written scores before discussion",
        "Let the most senior evaluator speak first",
      ],
      answer: [0, 2, 3],
      explanation: md`An overall score first and the senior voice first both spread one impression across everything. Criterion-by-criterion, evidence-based, independent scoring limits it.`,
      concepts: ["pl03.halo-effect", "pl03.debiasing"],
      difficulty: 1,
    },
    {
      id: "pl03-l04-q4",
      type: "decision",
      prompt: md`Your team built an internal tool and you are asked whether to keep it or buy a commercial one. What is the best first step?`,
      options: [
        { text: "Recommend keeping it: you know it best.", score: 0.2, feedback: "You know it best and value it most: that is the IKEA effect, and you are the least neutral judge." },
        { text: "Ask someone with no stake to compare both against agreed criteria, and run a premortem on keeping it.", score: 1, feedback: "An outside comparison and a premortem are the procedures that correct for ownership bias." },
        { text: "Recommend buying the commercial tool to avoid any appearance of bias.", score: 0.4, feedback: "Overcorrecting: your tool may be the better option. Let the evidence decide." },
      ],
      explanation: md`Ownership biases valuation upwards; the fix is a fair, external comparison, not an automatic switch.`,
      concepts: ["pl03.ikea-effect", "pl03.debiasing"],
      difficulty: 2,
    },
    {
      id: "pl03-l04-q5",
      type: "order",
      prompt: "Order the steps of a premortem.",
      items: [
        "Frame: the project has failed a year from now",
        "Everyone writes reasons alone",
        "Share one reason each in turn, most junior first",
        "Rank reasons by likelihood and damage",
        "Assign owners and mitigations for the top reasons",
      ],
      explanation: md`Silent writing and junior-first sharing stop the senior voice from anchoring the list; the last step makes it more than theatre.`,
      concepts: ["pl03.debiasing"],
      difficulty: 1,
    },
    {
      id: "pl03-l04-q6",
      type: "mcq",
      prompt: "Which statement about the endowment effect is best supported?",
      options: [
        "It is universal and identical for every good.",
        "Owners often ask more to sell than buyers will pay, but the gap shrinks with careful procedures and is weak for experienced traders.",
        "It only occurs with money.",
        "It was disproved by Thaler.",
      ],
      answer: 1,
      explanation: md`Kahneman, Knetsch and Thaler (1990) found a large gap for mugs; Plott and Zeiler (2005) and List (2003) showed its size depends on procedure and experience.`,
      concepts: ["pl03.endowment-effect"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl03-l04-f1", front: "Halo effect", back: "One salient trait (looks, fluency, brand, success) raises judgements of unrelated traits. Thorndike, 1920.", concepts: ["pl03.halo-effect"] },
    { id: "pl03-l04-f2", front: "Nisbett and Wilson (1977)", back: "A warm lecturer's appearance, mannerisms and accent were rated more attractive than the same lecturer acting cold, and students denied the influence.", concepts: ["pl03.halo-effect"] },
    { id: "pl03-l04-f3", front: "Halo antidote: in what order do you score a vendor evaluation?", back: "One criterion at a time across all vendors, before any overall impression.", concepts: ["pl03.halo-effect", "pl03.debiasing"] },
    { id: "pl03-l04-f10", front: "Halo antidote: how do you stop the senior evaluator's opinion spreading to everyone's scores?", back: "Everyone scores independently, in writing, and the scores are revealed together before discussion.", concepts: ["pl03.halo-effect", "pl03.debiasing"] },
    { id: "pl03-l04-f11", front: "Endowment effect: when is it weak?", back: "For experienced traders and for goods held for exchange rather than use (List, 2003), and with careful experimental procedures (Plott and Zeiler, 2005).", concepts: ["pl03.endowment-effect"] },
    { id: "pl03-l04-f12", front: "IKEA effect: when does it disappear?", back: "When the work is not completed, or is built and then destroyed.", concepts: ["pl03.ikea-effect"] },
    { id: "pl03-l04-f13", front: "Why does owning something raise the price we ask for it (endowment effect)?", back: "Giving it up is felt as a loss and buying it as a gain, and losses weigh more (loss aversion).", concepts: ["pl03.endowment-effect", "pl03.loss-aversion"] },
    { id: "pl03-l04-f14", front: "In your own ventures, where do the IKEA and endowment effects bite?", back: "In valuing your own product, tools and equity above what an outsider would pay; the fix is an outside view from someone with nothing invested.", concepts: ["pl03.ikea-effect", "pl03.endowment-effect"] },
    { id: "pl03-l04-f4", front: "IKEA effect", back: "We value what we built ourselves more than the identical thing built by others (Norton, Mochon and Ariely, 2012), if we finished it.", concepts: ["pl03.ikea-effect"] },
    { id: "pl03-l04-f5", front: "Endowment effect: mug study", back: "Students given a mug asked about twice what other students would pay to buy one (Kahneman, Knetsch and Thaler, 1990).", concepts: ["pl03.endowment-effect"] },
    { id: "pl03-l04-f6", front: "Ownership question", back: "\"If we didn't already have this, would we buy it at this price today?\"", concepts: ["pl03.endowment-effect", "pl03.ikea-effect"] },
    { id: "pl03-l04-f7", front: "Premortem (Klein, 2007)", back: "\"Imagine it is a year from now and the project failed. Write down why.\" Then rank and assign mitigations.", concepts: ["pl03.debiasing"] },
    { id: "pl03-l04-f8", front: "Outside view", back: "Start from what happened in a reference class of similar cases, then adjust for specifics (Kahneman and Lovallo, 1993).", concepts: ["pl03.debiasing"] },
    { id: "pl03-l04-f9", front: "Debiasing principle", back: "Change the procedure, not the person: awareness alone barely reduces biases.", concepts: ["pl03.debiasing"] },
  ],
};

export default lesson;
