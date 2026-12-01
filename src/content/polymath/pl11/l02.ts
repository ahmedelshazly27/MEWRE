import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl11-l02",
  title: "Choosing the right model, and combining models",
  summary:
    "Knowing many ideas is not the same as using the right one. Four ideas about models themselves (the law of the instrument, 'all models are wrong', the fox and the hedgehog, and Munger's latticework), a 2x2 for choosing a family of models from the shape of the situation, and six combinations that are stronger than either idea alone, starting with Pareto plus Parkinson for your own week.",
  minutes: 45,
  takeaway:
    "Let the shape of the situation choose the model, use two that cover each other's blind spots (often from different fields), and say where each one breaks.",
  apply:
    "Pick one live problem at work this week. Answer the two questions (do others react? does it repeat?), list two candidate models, and write a three-sentence recommendation that combines them and states one limit.",
  objectives: [
    "You can classify a situation by two questions (do other players react? does it repeat?) and pick the family of models that fits.",
    "You can explain why one favourite model misleads (law of the instrument) and what Tetlock's forecasting research says about foxes and hedgehogs.",
    "You can combine two models into one practical recommendation, for example Pareto with Parkinson for time, or game theory with incentives for contractors.",
    "You can state the limits of a model before someone else does, and combine an idea from a knowledge module (history, physics, money) with one from a thinking module.",
  ],
  concepts: [
    { id: "pl11.law-of-instrument", name: "Law of the instrument (Maslow's hammer)", description: "Over-reliance on a familiar tool or model: 'give a small boy a hammer and everything needs pounding' (Kaplan, 1964); 'if the only tool you have is a hammer...' (Maslow, 1966).", competency: "pl-thinking", related: ["pl11.latticework-selection", "pl11.fox-hedgehog"] },
    { id: "pl11.all-models-wrong", name: "All models are wrong, but some are useful", description: "George Box's principle: every model simplifies, so the question is not whether it is true but whether it is useful here, and where it breaks.", competency: "pl-thinking", related: ["pl11.latticework-selection"] },
    { id: "pl11.fox-hedgehog", name: "Foxes and hedgehogs (Tetlock)", description: "Archilochus via Isaiah Berlin: the fox knows many things, the hedgehog one big thing. Tetlock's long forecasting study found fox-like experts, who draw on many models and adjust, forecast better than hedgehogs.", competency: "pl-thinking", related: ["pl11.law-of-instrument", "pl11.model-combination"] },
    { id: "pl11.latticework-selection", name: "Choosing a model from the situation", description: "Munger's latticework applied: classify the situation (other players or not, one-off or repeated), list two or three candidate models from that family, check their assumptions, then decide.", competency: "pl-thinking", related: ["pl11.model-combination", "pl11.all-models-wrong"] },
    { id: "pl11.model-combination", name: "Combining models", description: "Using two ideas whose mechanisms interlock, so each covers the other's blind spot: Pareto tells you what matters, Parkinson tells you why the rest will eat your time anyway.", competency: "pl-thinking", related: ["pl11.latticework-selection"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Ideas about ideas: four rules for using models",
      blocks: [
        {
          kind: "timeline",
          title: "Ideas about models, from Archilochus to Tetlock",
          events: [
            { year: -650, label: "Archilochus: the fox and the hedgehog", detail: md`Approximate: he lived in the seventh century BCE.` },
            { year: 1953, label: "Isaiah Berlin's essay The Hedgehog and the Fox" },
            { year: 1964, label: "Kaplan: the boy with the hammer" },
            { year: 1966, label: "Maslow: if the only tool you have is a hammer" },
            { year: 1975, label: "Brooks's The Mythical Man-Month" },
            { year: 1976, label: "Box: all models are wrong" },
            { year: 1994, label: "Munger's latticework talk at USC" },
            { year: 2005, label: "Tetlock's Expert Political Judgment" },
          ],
          caption: "One line of Greek poetry and a handful of twentieth-century thinkers: the rules for using models are older and simpler than the models themselves.",
        },
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You enjoy named laws, which is exactly the risk: the newest or favourite idea starts to appear everywhere. In a ministry review or an investor meeting, the person who reaches for the right model, says where it stops working and combines it with a second one sounds like a senior thinker. The person who applies Pareto to everything sounds like someone who has just read a book.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Abraham Kaplan and Abraham Maslow?",
          md: md`**Abraham Kaplan** (1918 to 1993) was an American philosopher, born in Odessa in the Russian Empire, who taught at universities including UCLA and the University of Michigan. In the 1960s American social science was booming: new survey methods, statistics and the first computers promised to make the study of society as rigorous as physics. His book *The Conduct of Inquiry* (1964) warned researchers against choosing a method because they happened to know it, which is where his boy with a hammer comes from. **Abraham Maslow** (1908 to 1970) was an American psychologist, best known for the hierarchy of needs (module 9) and for "humanistic psychology". In *The Psychology of Science* (1966) he criticised narrow scientific habits, and gave the hammer line its famous form. It matters because both were warning experts, not beginners.`,
        },
        {
          kind: "md",
          md: md`### 1. The law of the instrument (Maslow's hammer)

- **Statement to memorise:** if the only tool you have is a hammer, everything looks like a nail.
- **Origin:** the philosopher **Abraham Kaplan**, *The Conduct of Inquiry* (1964): "Give a small boy a hammer, and he will find that everything he encounters needs pounding." The psychologist **Abraham Maslow**, *The Psychology of Science* (1966), gave the version people quote: "I suppose it is tempting, if the only tool you have is a hammer, to treat everything as if it were a nail."
- **Why it holds:** a familiar model is cheap to use and feels like understanding; the effort of finding a better one is visible, the cost of using the wrong one is not.
- **Evidence strength:** an **aphorism, not a tested law**, but it is consistent with solid findings on confirmation bias and on experts' habits (see Tetlock below).
- **Limits:** depth in one tool is valuable when the problem really is a nail (an engineer who knows load-flow analysis deeply should use it). The danger is only using it outside its domain.
- **Example:** an economist explains every delay as "incentives" and misses that the transformer simply has not been manufactured yet.
- **Say it well:** "I keep reaching for the same explanation; let me check it's not just my favourite hammer."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was George Box?",
          md: md`**George E. P. Box** (1919 to 2013) was a British statistician. During the Second World War (1939 to 1945) he worked as a chemist for the British Army on defences against poison gas, had to analyse experiments with no statistical training, and taught himself. After the war he moved into statistics and later to the United States, where in 1960 he founded the statistics department at the University of Wisconsin. His working life was spent designing experiments and models for real industrial processes, such as chemical plants. It matters because "all models are wrong" comes from someone who built and relied on models every day: it is advice on how to use them, not a dismissal of them.`,
        },
        {
          kind: "md",
          md: md`### 2. All models are wrong, but some are useful

- **Statement to memorise:** every model simplifies; ask whether it is useful here, not whether it is true.
- **Origin:** the statistician **George Box**: "all models are wrong" appears in his 1976 paper "Science and Statistics" (*Journal of the American Statistical Association*), and "all models are wrong, but some are useful" in his 1987 book with Norman Draper on response surfaces.
- **Why it holds:** a model is useful because it leaves things out (Korzybski's "the map is not the territory", module 1). What it leaves out is also where it will fail.
- **Evidence strength:** a **principle of method**, universally accepted in statistics and science.
- **Limits:** it is not an excuse for any model at all. Some models are useless or harmful; "all are wrong" does not mean "all are equally wrong".
- **Example:** the prisoner's dilemma assumes one meeting and no communication; a contractor you will work with for ten years is in a repeated game, so the one-shot model's prediction (defect) is the wrong guide.
- **Say it well:** "It's a simplification, but a useful one here, as long as we remember it assumes X."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Archilochus, Isaiah Berlin and Philip Tetlock",
          md: md`**Archilochus** was a Greek soldier-poet of the seventh century BCE from the island of Paros, when Greece was a patchwork of small, rival city-states; only fragments of his poems survive, one of them the line about the fox and the hedgehog. **Isaiah Berlin** (1909 to 1997), born in Riga, then part of the Russian Empire, came to Britain as a boy after the Russian Revolution and became an Oxford philosopher and historian of ideas. His 1953 essay used the line to describe **Tolstoy**, the Russian author of *War and Peace*, as a fox who wished he were a hedgehog. **Philip Tetlock** (born 1954) is a Canadian-American psychologist who began collecting expert forecasts in the 1980s, in the last years of the Cold War, when experts on all sides were confidently predicting events that then went otherwise, not least the collapse of the Soviet Union.`,
        },
        {
          kind: "md",
          md: md`### 3. Foxes and hedgehogs

- **Statement to memorise:** the fox knows many things, the hedgehog knows one big thing, and in forecasting the foxes do better.
- **Origin:** a fragment of the Greek poet **Archilochus** (7th century BCE), made famous by **Isaiah Berlin's** essay *The Hedgehog and the Fox* (1953) on Tolstoy. **Philip Tetlock** turned it into data in *Expert Political Judgment* (2005): over about two decades, hundreds of experts made thousands of forecasts, and those with a fox-like style (many models, self-critical, comfortable with "however") beat those organised around one big theory, who were often worse than simple statistical rules.
- **Why it holds:** the world mixes many mechanisms. A hedgehog fits every case to one theory and explains away misses; a fox weighs several and updates.
- **Evidence strength:** **solid**: a large, long study, extended by the Good Judgment Project (Tetlock and Gardner, *Superforecasting*, 2015). The fox/hedgehog split is a style spectrum, not two types of people.
- **Limits:** hedgehogs make bold, memorable calls and are sometimes spectacularly right; in a debate a single clear theory can sound more convincing than a fox's "on the other hand".
- **Example:** asked whether electricity demand in Kuwait will fall when tariffs rise, the hedgehog says "prices always win"; the fox mentions price response, subsidies, heat, population growth and efficiency standards, and gives a range.
- **Say it well:** "I'd look at it from two or three angles before betting on one."`,
        },
        {
          kind: "explain",
          prompt: "Why did fox-like experts forecast better than hedgehogs in Tetlock's study, and why can a hedgehog still win the argument in a meeting?",
          answer: "Real events come from several mechanisms at once. A fox weighs several models, notices when the evidence turns against one of them and updates, so his errors are smaller and he is better calibrated. A hedgehog fits everything to one theory and explains away misses, so he is confidently wrong more often. But in a meeting a single clear story sounds decisive, while 'on the other hand' sounds weak, which is why the fox must still say his view simply.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Charlie Munger?",
          md: md`**Charlie Munger** (1924 to 2023) was an American lawyer turned investor and, for about half a century, **Warren Buffett's** partner at **Berkshire Hathaway**, a holding company in Omaha, Nebraska, that grew into one of the largest companies in the world. He was famous for blunt, wide-ranging talks drawing on psychology, biology and physics as much as on finance. In 1994, to students at the business school of the University of Southern California, he argued that a modest number of big models from different disciplines carries most of the weight in good judgement. It matters because the whole Polymath track is built on that idea, and this lesson adds the missing habit: choosing among the models.`,
        },
        {
          kind: "md",
          md: md`### 4. The latticework (Munger), used for choosing

- **Statement to memorise:** hang your experience on a latticework of models from many disciplines, and let the situation choose the model.
- **Origin:** **Charlie Munger**, talk at the USC Business School (1994), "A Lesson on Elementary, Worldly Wisdom": he argued that a modest number of big models from different fields carries most of the weight (module 1 covers the idea itself).
- **Why it holds:** each discipline has seen one kind of mechanism very clearly. Many models protect you from the hammer problem and let you check one against another.
- **Evidence strength:** **practitioner wisdom**, not a tested theory, but consistent with Tetlock's fox findings.
- **Limits:** collecting models is not the same as knowing when each applies. A latticework without a selection habit is just a longer list of hammers.
- **Example:** below: two questions sort most situations into four families.
- **Say it well:** "Is this more a numbers problem, a people problem or a system problem?"`,
        },
        {
          kind: "matrix",
          title: "Choosing a family of models: two questions",
          xAxis: ["Nobody reacts (you vs nature or chance)", "Other players react to your move"],
          yAxis: ["One-off decision", "Repeats or evolves over time"],
          cells: [
            { label: "Systems and compounding", detail: "Feedback loops, stocks and flows, Gall's and Conway's laws, compounding, Lindy, regression to the mean, Janet's law, hedonic adaptation (modules 2, 4, 7)." },
            { label: "Incentives and repeated games", detail: "Goodhart and Campbell, cobra effect, tit-for-tat, reputation, commons and Ostrom, Cialdini's principles, Matthew effect (modules 5, 6, 9)." },
            { label: "Probability and decisions", detail: "Base rates and Bayes, expected value, survivorship, black swans, sunk cost, Pareto, biases (modules 2, 3, 5)." },
            { label: "One-shot strategy", detail: "Payoff matrix, dominant strategy, Nash equilibrium, BATNA, anchoring, signalling, credible commitment (modules 3, 6)." },
          ],
          caption: "Start here, then pick two or three candidates from the cell. Values questions (should we?) add modules 10 and 22; questions about evidence (is it true?) add modules 8 and 17; for the background a situation sits in, add the history and science modules (lesson 4).",
        },
        {
          kind: "md",
          md: md`### How models combine

Two models combine well when **one explains what matters and the other explains the force working against it**, or when one covers the other's blind spot.

| Combination | The combined insight | Where you use it |
|---|---|---|
| **Pareto + Parkinson** | A few tasks carry most of the value (Pareto), and the rest will expand to fill whatever time you give them (Parkinson). So protect time for the vital few and timebox the rest. | Your week; a meeting agenda; a punch list before commissioning |
| **Game theory + incentives** | The payoff matrix shows what each side will do; incentive design changes the payoffs so the cooperative move becomes the best one. Repetition (Axelrod) makes reputation part of the payoff. | Contractor relationships; joint ventures; inter-department work |
| **Base rates + survivorship bias** | Start from how often things like this succeed, and check whether your sample only contains survivors. | Investor claims; "every successful X did Y"; supplier references |
| **Chesterton's fence + second-order thinking** | Before removing a rule, find out why it exists (Chesterton), then ask what happens next and after that once it is gone (second order). | Changing a procedure; cutting an approval step |
| **Goodhart + Campbell + cobra effect** | Any single metric under pressure gets gamed or corrupted; a reward can even create the problem it pays to remove. Use several measures and verify. | KPIs, bonuses, contractor dashboards |
| **Janet's law + peak-end rule** | Years feel shorter as you age partly because fewer are new; memory keeps the peaks and the end. Add novelty and design a good ending. | Holidays, family events, the last day of a project, your own life |

### Cross-field combinations: knowledge plus a thinking tool

The thirteen knowledge modules (history, science, money, law and the rest) give you **mechanisms and cases**; the thinking modules give you **ways to reason about them**. The strongest combinations join one of each. Lesson 4 works through them.

| Combination | The combined insight | Where you use it |
|---|---|---|
| **History + incentives** (rentier state, modules 14 and 20, with module 5) | Ask who pays whom. A state funded mainly by oil rather than taxes faces different incentives with its citizens (jobs, subsidies, a large public payroll); history then tests the theory, and Kuwait's elected parliament shows where its strong version fails. | Subsidy and tariff debates; reading any country's politics |
| **Entropy + stocks and flows** (modules 15 and 7) | Physical equipment degrades by processes that run one way on their own (heat cycling, corrosion, wear), so its condition is a stock that drains all the time; maintenance is the inflow that keeps it level, and cutting it shows up only after a delay. | O&M budgets; ageing plants; "we can skip maintenance this year" |
| **Money + game theory** (bank runs, modules 20 and 6) | A run is a coordination game with two equilibria: if others keep their deposits, waiting pays; if others run, running pays. A credible guarantee (central bank, deposit insurance) changes the payoffs so the good equilibrium holds. | Banks, and any shared confidence: a supplier rumour, a team losing faith in a project |
| **Exponential growth + S-curves + Amara's law** (modules 17 and 18) | Early adoption looks slow, so people overestimate the next year and underestimate the next decade; then growth compounds; then it bends toward a ceiling. Forecast with a curve and a named ceiling, never a straight line. | Solar and EV adoption; startup growth claims; AI hype and AI fear |`,
        },
        {
          kind: "explain",
          prompt: "What makes two models combine into something stronger than either alone? Use history plus incentives (the rentier state) as your example.",
          answer: "Two models combine well when one supplies a mechanism and the other covers its blind spot or tests it. The incentives model explains why a state paid by oil rather than taxes might buy consent with jobs and subsidies; on its own it predicts quiet politics everywhere. History supplies the cases that test it: in Kuwait an elected parliament with real powers survived the oil wealth, so the combination says 'the incentive is real, but institutions and history shape what it does', which is more accurate than either part.",
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Combinations that do not work",
          md: md`Mixing models that make **contradictory assumptions** without noticing: for example arguing "the market is efficient" and "we will beat it with an obvious idea" in the same breath, or using the Lindy effect ("it has lasted, so it will last") for something perishable like a person or a machine, whose life expectancy falls with age. When two models disagree, say so: it is usually the most interesting part of the conversation.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Choosing and combining, step by step",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who was Fred Brooks?",
          md: md`**Fred Brooks** (1931 to 2022) was an American computer scientist. In the 1960s he managed IBM's **System/360** family of computers and its operating system, OS/360, one of the largest software projects of its time; the software ran late and over budget even as IBM added more and more programmers. He later founded the computer science department at the University of North Carolina and in 1975 drew the lessons in *The Mythical Man-Month*. It matters because his law came from a specific kind of work, software that is hard to split, which is exactly the limit the example below tests.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "'Just add another crew': choosing models for a late project",
          given: md`Illustrative. A solar plant's commissioning is eight weeks behind. A senior official suggests: "Tell the contractor to double the number of crews on site." You are asked for your view tomorrow morning.`,
          steps: [
            { md: md`**Classify.** The contractor will react to whatever you ask (other players), and you will work with him for months (repeated). Top-right cell: incentives and repeated games. Delay also has a cause structure, so add the "where is the delay?" question from the probability cell.` },
            { md: md`**List candidates.** (a) **Pareto:** is most of the delay in one or two work packages? (b) **Brooks's law** (Fred Brooks, *The Mythical Man-Month*, 1975): "adding manpower to a late software project makes it later", because of ramp-up and coordination costs. (c) **Incentives:** is the contractor paid or penalised in a way that rewards catching up? (d) **Second-order thinking:** what else does doubling crews cause?` },
            { md: md`**Check fit and limits.** Brooks's law was about software, where tasks are hard to split. Installing modules in separate blocks is easily divided, so extra crews **can** help there; cable termination and testing at the substation are not easily split, and supervision is scarce. Pareto check: the schedule shows six of the eight weeks come from the 132 kV substation (illustrative). So extra module crews would speed up work that is not on the critical path.` },
            { md: md`**Combine.** Pareto says where: the substation. Brooks says not by headcount alone in that package. Incentives say ask what the contractor gains: liquidated damages may already push him, or a revised milestone may be needed. Second order: more people on a congested site raise HSE risk.` },
            { md: md`**Say it, story first.** "Most of the eight weeks, about six, sit in the substation, so that's where effort pays. Doubling the module crews wouldn't move the end date. In the substation, extra people won't help much because the testing team is the bottleneck; we'd get more from a second testing team, or a night shift for the same team, if the contractor can staff it safely. Shall I ask him for a recovery plan focused on the substation by Thursday?"` },
          ],
          result: md`Four models, but only one is named lightly (if at all). The output is a better proposal than the official's, delivered as an answer to his goal (finish sooner), not as a correction.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Pareto plus Parkinson for your own week",
          given: md`You have **40 hours** of working time this week and **10 open tasks**. Your honest estimate: the **top 2** tasks carry about **80 %** of the week's value, the other 8 share the remaining **20 %**. (This is an estimate, not a law: real splits vary, the point is that they are rarely even.)`,
          steps: [
            { md: md`If you split time evenly (what tends to happen without a plan), each task gets $40/10 = 4$ hours. How many hours go to the top 2?` },
            { md: md`$2 \times 4 = 8$ hours, only 20 % of your week for 80 % of the value.`, hidden: true, check: { prompt: "Hours on the top 2 tasks with an even split", answer: 8, unit: "h", tolerance: { abs: 0.01 } } },
            { md: md`Value per hour under the even split: top 2 give $80/8$ points per hour, the rest $20/32$. How many times more valuable is an hour on the top 2?` },
            { md: md`$10 / 0.625 = 16$: an hour on the vital few is worth about 16 hours on the rest.`, hidden: true, check: { prompt: "Ratio of value per hour (top 2 vs the rest)", answer: 16, tolerance: { abs: 0.01 } } },
            { md: md`Now add Parkinson: if you do not cap the small tasks, they will expand to fill the time. Plan: give each top task 12 hours, keep a 4-hour buffer (Hofstadter's law: it always takes longer), and timebox the remaining 8 tasks equally. How long is each timebox?` },
            { md: md`$(40 - 2\times12 - 4)/8 = 12/8 = 1.5$ hours each.`, hidden: true, check: { prompt: "Timebox per minor task", answer: 1.5, unit: "h", tolerance: { abs: 0.01 } } },
          ],
          result: md`Pareto told you **where** to put time; Parkinson told you **why** that will not happen by itself, and the timebox is the fix. Said well: "I've given the two big items most of my week and boxed the small ones at an hour and a half each; otherwise they'd quietly eat everything."`,
        },
      ],
    },
    {
      layer: "field",
      title: "Choosing well in real conversations",
      blocks: [
        {
          kind: "md",
          md: md`### Say the evidence strength out loud

Choosing a model includes choosing how much weight it can bear. Four labels and a phrase for each:

| Label | Examples from the track | Phrase |
|---|---|---|
| **Solid** | Base rates, loss aversion, spacing effect, regression to the mean, comparative advantage | "This one is well established." |
| **Mixed** | Narrative transportation effect sizes, Zeigarnik effect, Dunbar's number | "The evidence is decent, but it varies." |
| **Contested** | Ego depletion, power posing's hormone effects, the marshmallow test's long-term predictions | "It's popular, but it hasn't replicated well." |
| **Misquoted** | The 10,000-hour rule, Mehrabian's 7-38-55, the Dunning-Kruger "Mount Stupid" curve | "The original finding was narrower than the popular version." |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong when choosing models",
          md: md`- **Newest-model syndrome.** The idea you learned last week appears in every conversation. Rotate deliberately.
- **Model as conclusion.** "Pareto says focus on the top 20 %" skips the check: is the distribution actually skewed here? Measure first.
- **Ignoring the domain.** Brooks's law is about divisibility of work; physics metaphors (Le Chatelier) are metaphors, not laws of organisations.
- **Hiding disagreement.** If two models point different ways, the honest move is to say so and explain what would decide it.`,
        },
        {
          kind: "feynman",
          prompt: "Explain to a colleague who has never heard of either idea why combining the Pareto principle with Parkinson's law gives better time management than either alone. Use one concrete example from a project week.",
          keyPoints: [
            "Pareto: value is usually concentrated in a few items; the 80/20 split is a rule of thumb for a skewed distribution, not a literal law.",
            "Parkinson: work expands to fill the time available, so unplanned small tasks absorb time meant for big ones.",
            "Pareto alone identifies priorities but does not protect time; Parkinson alone caps time but does not say what deserves more.",
            "Combined: protect large blocks for the vital few and timebox the rest, with a buffer for overruns (Hofstadter).",
            "A concrete example with numbers (hours, tasks) that shows the change.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl11-l02-p1",
            type: "short",
            prompt: md`Your department is deciding whether to award a three-year O&M contract to a single contractor or split it between two contractors who would compete each year. Choose **two** models from the track that genuinely help, combine them, and write what you would say in the meeting (about 120 to 180 words). State one limit of your reasoning.`,
            rubric: [
              "Chooses two models that fit the situation's shape (other players who react, repeated over three years), for example repeated games, incentives, Goodhart, tragedy of the commons, BATNA.",
              "Explains each model's mechanism in plain words, applied to this contract, not in the abstract.",
              "Combines them into one recommendation where each covers something the other misses.",
              "States at least one honest limit or assumption (for example, the market may have few qualified contractors; split scope adds interface risk).",
              "Uses story first, name second: names are light or absent, and the contribution ends with a concrete proposal.",
            ],
            modelAnswer: md`"There's a trade-off between competition and cooperation here. With one contractor for three years, he knows he'll be dealing with us repeatedly, so his reputation with us matters; that usually brings good cooperation, but only if what we measure and pay for is what we actually want. If we pay mainly on availability reports, we'll get good reports. With two competing contractors, each has a strong reason to perform, because the other is a credible alternative for us, which strengthens our position every year.

So I'd combine the two: one main contract, with a clause that lets us move a defined share of the scope to a second qualified contractor if verified performance falls below target, and payment tied to measured energy availability checked by our own team, not only the contractor's reports.

One limit: this assumes there are at least two qualified contractors in Kuwait for this scope. If there's only one, the competition part is weak, and we should focus on the measurement side."`,
            explanation: md`The model answer uses repeated games (reputation), BATNA/credible alternatives and Goodhart (metrics), but names none of them aloud: the mechanisms carry the argument.`,
            concepts: ["pl11.latticework-selection", "pl11.model-combination", "pl11.all-models-wrong"],
            difficulty: 3,
          },
        },
        { kind: "xref", to: "pl01-l01", note: "Mental models and Munger's latticework: the foundation for choosing models." },
        { kind: "xref", to: "pl05-l01", note: "The Pareto principle and power laws, including why 80/20 is not literal." },
        { kind: "xref", to: "pl04-l02", note: "Parkinson's law, Hofstadter's law and the planning fallacy." },
        { kind: "xref", to: "pl06-l02", note: "Repeated games and tit-for-tat: why the long-term contractor relationship changes the game." },
        { kind: "xref", to: "pl07-l03", note: "Brooks's law and its limits, from the worked example." },
        { kind: "xref", to: "pl14-l05", note: "The rentier state and Kuwait's history, for the history plus incentives combination." },
        { kind: "xref", to: "pl15-l02", note: "Entropy and the second law, and where entropy is only a metaphor." },
        { kind: "xref", to: "pl20-l01", note: "Bank runs and the lender of last resort, for the money plus game theory combination." },
        { kind: "xref", to: "pl18-l03", note: "S-curves of adoption and Amara's law." },
        { kind: "xref", to: "pl11-l04", note: "The cross-field combinations worked through in full." },
        { kind: "sources", refs: ["pl11-r6", "pl11-r7", "pl11-r8"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl11-l02-q1",
      type: "mcq",
      prompt: "A situation where other players react to your move and you will deal with them repeatedly calls first for which family of models?",
      options: ["Probability and decisions (base rates, expected value)", "Incentives and repeated games (Goodhart, tit-for-tat, reputation)", "Systems and compounding (stocks and flows)", "None: use intuition"],
      answer: 1,
      explanation: md`Top-right of the 2x2: players react, and it repeats. Incentives and repeated-game thinking come first; you may add others after.`,
      concepts: ["pl11.latticework-selection"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl11-l02-q2",
      type: "mcq",
      prompt: "What did Tetlock's long study of expert forecasts find?",
      options: [
        "Experts with one big theory forecast best.",
        "Experts with a fox-like style (many models, self-critical, updating) forecast better than hedgehogs.",
        "All experts were exactly as good as chance.",
        "Only economists forecast well.",
      ],
      answer: 1,
      explanation: md`Foxes beat hedgehogs on calibration and accuracy; many hedgehogs did worse than simple statistical rules. Style is a spectrum, and later work (Superforecasting, 2015) showed forecasting can be trained.`,
      concepts: ["pl11.fox-hedgehog"],
      difficulty: 1,
    },
    {
      id: "pl11-l02-q3",
      type: "numeric",
      prompt: md`You have 30 hours this week and 6 tasks. You give the top task 15 hours, keep a 3-hour buffer and timebox the other tasks equally. How many hours does each of the other 5 tasks get?`,
      answer: 2.4,
      tolerance: { abs: 0.01 },
      unit: "h",
      explanation: md`$(30 - 15 - 3)/5 = 12/5 = 2.4$ hours each. Pareto picks the top task; Parkinson is why the others need a cap; Hofstadter is why the buffer exists.`,
      concepts: ["pl11.model-combination"],
      difficulty: 1,
    },
    {
      id: "pl11-l02-q4",
      type: "multi",
      prompt: "Which are accurate about 'all models are wrong, but some are useful'? (Select all that apply.)",
      options: [
        "It comes from the statistician George Box (1976 paper; the full phrase in a 1987 book with Draper).",
        "It means every model is equally good.",
        "A model is useful partly because of what it leaves out, which is also where it fails.",
        "The right question is whether the model is useful here, and where it breaks.",
      ],
      answer: [0, 2, 3],
      explanation: md`It is a principle of method, not relativism: some models are much more wrong than others.`,
      concepts: ["pl11.all-models-wrong"],
      difficulty: 1,
    },
    {
      id: "pl11-l02-q5",
      type: "decision",
      prompt: md`A colleague who just read about the Pareto principle says: "80 % of our problems come from 20 % of contractors, so let's drop the bottom 80 % of contractors." What do you say?`,
      options: [
        { text: "\"Great, that's Pareto, let's do it.\"", score: 0, feedback: "The model is used as a conclusion with no data and the logic is reversed: if a few cause most problems, those few are the ones to look at." },
        { text: "\"Pareto is a myth.\"", score: 0.2, feedback: "Skewed distributions are real and common; the literal 80/20 is what is unreliable." },
        { text: "\"Let's check the data first: if a few contractors really do cause most of the claims, those are the few to act on, and we can see how skewed it is.\"", score: 1, feedback: "Measures before concluding, keeps the useful part of the idea and corrects the inverted logic without lecturing." },
      ],
      explanation: md`Pareto describes concentration; whether it applies, and how strongly, is an empirical question. And it points at the vital few, not at the many.`,
      concepts: ["pl11.law-of-instrument", "pl11.latticework-selection"],
      difficulty: 2,
    },
    {
      id: "pl11-l02-q6",
      type: "order",
      prompt: "Order the steps for choosing a model for a real situation.",
      items: ["Classify the situation (players react? repeats?)", "List two or three candidate models from that family", "Check each model's assumptions and limits against the facts", "Combine the ones that fit into one recommendation", "Say it story first, with the limit"],
      explanation: md`Classify, list, check, combine, say. Skipping the check is the law of the instrument.`,
      concepts: ["pl11.latticework-selection"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl11-l02-f1", front: "Law of the instrument", back: "If the only tool you have is a hammer, everything looks like a nail. Kaplan (1964), Maslow (1966).", concepts: ["pl11.law-of-instrument"] },
    { id: "pl11-l02-f2", front: "All models are wrong...", back: "...but some are useful. George Box (1976 paper; full phrase 1987 with Draper). Ask: useful here? where does it break?", concepts: ["pl11.all-models-wrong"] },
    { id: "pl11-l02-f3", front: "Fox vs hedgehog: what did Tetlock's long study of expert forecasts (2005) find?", back: "Fox-like experts (many models, self-critical, updating) forecast better than hedgehogs organised around one big theory.", concepts: ["pl11.fox-hedgehog"] },
    { id: "pl11-l02-f4", front: "The two questions for choosing a model family", back: "Do other players react to my move? Is it one-off or repeated?", concepts: ["pl11.latticework-selection"] },
    { id: "pl11-l02-f5", front: "Players react + repeated: reach for", back: "Incentives (Goodhart, Campbell, cobra), repeated games and reputation (tit-for-tat), commons and Ostrom.", concepts: ["pl11.latticework-selection"] },
    { id: "pl11-l02-f6", front: "Nobody reacts + one-off: reach for", back: "Base rates (with Bayes), expected value, survivorship bias.", concepts: ["pl11.latticework-selection"] },
    { id: "pl11-l02-f7", front: "Pareto + Parkinson", back: "Protect time for the vital few; timebox the rest, because small tasks expand to fill whatever time they get.", concepts: ["pl11.model-combination"] },
    { id: "pl11-l02-f8", front: "Game theory + incentives", back: "The payoff matrix predicts behaviour; incentive design changes the payoffs so cooperation becomes the best move.", concepts: ["pl11.model-combination"] },
    { id: "pl11-l02-f9", front: "Brooks's law: when does it fail?", back: "When the work divides easily into independent pieces, such as installing PV modules in separate blocks.", concepts: ["pl11.all-models-wrong"] },
    { id: "pl11-l02-f10", front: "When two models disagree", back: "Say so, and say what evidence would decide between them. It is usually the most useful part of the discussion.", concepts: ["pl11.model-combination"] },
    { id: "pl11-l02-f11", front: "Fox and hedgehog: where does the image come from?", back: "A fragment of the Greek poet Archilochus, made famous by Isaiah Berlin's 1953 essay on Tolstoy.", concepts: ["pl11.fox-hedgehog"] },
    { id: "pl11-l02-f12", front: "Brooks's law (Fred Brooks, 1975)", back: "Adding people to a late software project makes it later, because of ramp-up and coordination costs.", concepts: ["pl11.all-models-wrong"] },
    { id: "pl11-l02-f13", front: "Why does the law of the instrument hold?", back: "A familiar model is cheap to use and feels like understanding, while the cost of using the wrong one stays invisible.", concepts: ["pl11.law-of-instrument"] },
    { id: "pl11-l02-f14", front: "Money + game theory: why does deposit insurance stop bank runs?", back: "It changes the payoffs: if your deposit is safe whatever others do, waiting is always best, so nobody needs to run.", concepts: ["pl11.model-combination"] },
  ],
};

export default lesson;
