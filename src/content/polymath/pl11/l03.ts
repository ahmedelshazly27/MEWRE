import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl11-l03",
  title: "The review map and integrated scenarios",
  summary:
    "Every idea in the track on one map, organised by field, with the situation that calls for it. Two last ideas that keep you honest when you use them (the illusion of explanatory depth and Rapoport's rules), then three integrated scenarios: a KPI proposal at the ministry, a subsidy debate in a diwaniya and a pushy investor, and a final challenge in which you produce a two-minute contribution.",
  minutes: 50,
  takeaway:
    "Find the idea by field and situation, check that you can explain its mechanism step by step, and restate the other side fairly before you disagree.",
  apply:
    "This week, before one meeting or diwaniya, pick the row of the review map that fits the likely topic and pick one idea from it. Explain its mechanism aloud to yourself in under a minute; if you stall, use it only as a question.",
  objectives: [
    "You can locate any idea from the track by field and name the situation that calls for it.",
    "You can test your own understanding of an idea with the explanatory-depth check before using it.",
    "You can disagree in a debate using Rapoport's rules, compressed to fit a meeting or a majlis.",
    "You can handle three integrated situations (ministry, diwaniya, investors) by choosing, combining and voicing ideas well.",
  ],
  concepts: [
    { id: "pl11.explanatory-depth", name: "Illusion of explanatory depth", description: "People think they understand how things work much better than they do until asked to explain the mechanism step by step (Rozenblit and Keil, 2002).", competency: "pl-psychology", related: ["pl11.rapoport-rules", "pl11.integrated-use"] },
    { id: "pl11.rapoport-rules", name: "Rapoport's rules", description: "Before criticising: restate the other view so well its holder would thank you, list points of agreement, mention what you learned, and only then rebut (Dennett, 2013, after Anatol Rapoport).", competency: "pl-society", related: ["pl11.explanatory-depth", "pl11.integrated-use"] },
    { id: "pl11.review-map", name: "Review map of the track", description: "The track's ideas organised by field (thinking, probability, biases, time, economics, strategy, systems, science, people, philosophy, and in lesson 4 history, the Arab and Islamic world, physics, life, mathematics, technology, politics, money, culture, belief, health and law) with the kind of situation that calls for each.", competency: "pl-thinking", related: ["pl11.integrated-use"] },
    { id: "pl11.integrated-use", name: "Integrated use of ideas", description: "In a live situation: read the room, classify the problem, choose and combine two ideas, check your understanding and their evidence, then contribute story first with a proposal and a caveat.", competency: "pl-thinking", related: ["pl11.review-map", "pl11.explanatory-depth", "pl11.rapoport-rules"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The whole track on one page, and two honesty checks",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Ideas you cannot find in your head at the right moment are not much use. This map is the index: when a situation appears, you should be able to go from "this is a people-and-incentives problem" to two or three candidate ideas in seconds. Review it with spacing (module 4): today, in three days, in a week, in a month.`,
        },
        {
          kind: "md",
          md: md`### The review map, part 1: the thinking tools

This table covers the eleven modules that teach ways of thinking. Lesson 4 adds part 2: the thirteen knowledge modules (history, science, society), which give these tools something to work on.

| Field (module) | Ideas | Reach for them when... |
|---|---|---|
| **Thinking with models** (1) | Mental models and Munger's latticework; the law of the instrument; the map is not the territory (Korzybski); first principles and Fermi estimates; inversion (Jacobi, Munger) and the pre-mortem; second-order thinking, the seen and the unseen, 10/10/10; circle of competence; Occam's and Hanlon's razors; the illusion of explanatory depth and the Feynman technique | You frame any problem, before deciding, or when you need to check you really understand |
| **Probability and risk** (2) | Base rates, base-rate neglect and Bayes' theorem; natural frequencies; the prosecutor's fallacy; expected value, the St Petersburg paradox and expected utility; value of information; the Kelly criterion; law of large numbers vs the law of small numbers and the gambler's fallacy; regression to the mean; survivorship bias (Wald); fat tails and black swans (Taleb); Lindy effect; ergodicity | Outcomes are uncertain, someone cites a success story, a bet or investment is sized |
| **Biases and heuristics** (3) | System 1 and 2; heuristics and biases; anchoring; availability; prospect theory, loss aversion and framing; sunk cost; confirmation bias; hindsight bias; fundamental attribution error; Dunning-Kruger (with the critique); halo effect; IKEA and endowment effects; debiasing by procedure | Judgement is fast, emotional or self-interested, including your own |
| **Time, perception, happiness** (4) | Janet's law, logarithmic time, the novelty account and the holiday paradox; Parkinson's law; Hofstadter's law, the planning fallacy and reference-class forecasting; Zeigarnik effect (caveats); experiencing vs remembering self; peak-end rule and duration neglect; hedonic adaptation; focusing illusion and affective forecasting; Weber's, Fechner's and Stevens's laws; Ebbinghaus forgetting curve, spacing and testing effects | Plans, schedules, memory, learning, how experiences feel |
| **Economics and incentives** (5) | Pareto's law and the Pareto principle (the vital few); power laws, Pareto charts and Zipf's law; opportunity cost; comparative advantage (Ricardo); marginal thinking and diminishing returns; "show me the incentive" (Munger); Goodhart's and Campbell's laws; cobra effect; tragedy of the commons and Ostrom's design principles; Jevons paradox and rebound; Gresham's law | Metrics, rewards, scarce resources, prices, subsidies, priorities |
| **Game theory and strategy** (6) | Players, strategies, payoffs; dominant strategies; prisoner's dilemma; Nash equilibrium; zero-sum vs positive-sum; repeated games, the shadow of the future and tit-for-tat (Axelrod); stag hunt; chicken (hawk-dove) and credible commitment (Schelling); focal points; signalling and costly signals; BATNA, reservation price and ZOPA; interests, not positions; Nash bargaining; Sun Tzu vocabulary | Others react to your move: negotiations, tenders, partnerships, rivals |
| **Systems and organisations** (7) | Reinforcing and balancing feedback loops; stocks and flows (Meadows); delays; Le Chatelier as metaphor; emergence; Gall's law; Chesterton's fence; unanticipated consequences (Merton); Murphy's law; network effects and Metcalfe; Conway's law; Brooks's law; Peter principle; bikeshedding; requisite variety (Ashby); leverage points | Something evolves over time, a structure changes, a rule is removed, a team grows |
| **Science and argument** (8) | Ibn al-Haytham and experiment; falsifiability (Popper) and the Duhem-Quine problem; paradigm shifts (Kuhn); correlation vs causation, confounders and Simpson's paradox; Bradford Hill considerations; replication crisis and the positive predictive value of a finding; Occam in depth; Hitchens's razor; Sagan standard; Brandolini's law; Sturgeon's law; steelmanning vs strawmanning; fallacies (ad hominem, false dilemma, slippery slope, appeal to authority, motte-and-bailey) | Someone makes a claim, cites a study, or argues badly (or you do) |
| **People and influence** (9) | Cialdini's seven principles (reciprocity, commitment, social proof, authority, liking, scarcity, unity) and honest influence; Benjamin Franklin effect; Dunbar's number (debated); Matthew effect; Pygmalion and Golem effects; Maslow's hierarchy (weak evidence); Overton window; pluralistic ignorance; bystander effect (2019 reanalysis); spotlight effect | Persuading, leading, being persuaded, group behaviour |
| **Philosophy and wisdom** (10) | Stoicism: dichotomy of control, judgements not events, the obstacle becomes the way, premeditatio malorum; Socratic method and Socratic ignorance; Aristotle's golden mean, practical wisdom and virtue by habit; Confucius on rectifying names; al-Ghazali's doubt and causation as habit; Ibn Rushd; Ibn Khaldun's asabiyyah and the dynastic cycle; Hume's is-ought gap; Kant, utilitarianism and the trolley problem; antifragility; Pascal's wager | Values, "should we?", stress and setbacks, institutions rising and falling |
| **Using ideas well** (11) | Story first, name second; curse of knowledge; Grice's maxims; narrative transportation; concreteness effect; information gap; law of the instrument; "all models are wrong"; foxes and hedgehogs; explanatory depth; Rapoport's rules; historical analogies (likenesses and differences); metaphor versus mechanism; cross-field combinations | Any time you are about to use one of the above, or one from part 2 |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Rozenblit, Keil and Fernbach?",
          md: md`**Frank Keil** is an American cognitive scientist at Yale University who studies how children and adults understand causes: why things happen and how they work. **Leonid Rozenblit** was his doctoral student. Their 2002 studies came just as the internet and search engines were becoming part of daily life, making it easier than ever to feel informed without having worked anything out. **Philip Fernbach**, a cognitive scientist at the University of Colorado, took the idea into politics in 2013, at a time of sharp polarisation in the United States over issues such as health care, and later wrote *The Knowledge Illusion* (2017) with Steven Sloman. It matters because it is the test you run on yourself before using any idea from the map.`,
        },
        {
          kind: "md",
          md: md`### Honesty check 1: the illusion of explanatory depth

- **Statement to memorise:** we think we understand how things work much better than we do, until we try to explain the mechanism step by step.
- **Origin:** **Leonid Rozenblit and Frank Keil**, *Cognitive Science* (2002). People rated their understanding of everyday devices (zippers, flush toilets, cylinder locks), then wrote step-by-step explanations, then re-rated: ratings dropped. In 2013, **Philip Fernbach** and colleagues (*Psychological Science*) found that asking people to explain **how** a policy would work lowered their confidence and moderated their positions, while asking for **reasons** did not.
- **Why it holds:** familiarity and the ability to use something feel like understanding; we rarely test ourselves on the mechanism, and the world (or the internet) usually fills the gaps.
- **Evidence strength:** **solid** for the illusion itself. **Mixed** for the political moderation effect: a later replication attempt (Crawford and Ruscio, 2021) found the drop in understanding again but not the moderation of views.
- **Limits:** it is weaker for knowledge of facts and procedures than for causal mechanisms, and real experts are less affected inside their field.
- **Example:** you are sure you can explain the Jevons paradox, then find you cannot say when efficiency gains increase total use and when they do not (it depends on how strongly demand responds to the lower cost).
- **Say it well (to someone else):** "I'm curious how that would work, step by step. Walk me through it?" A genuine question, not a trap.`,
        },
        {
          kind: "explain",
          prompt: "In Fernbach's 2013 study, why did asking people to explain how a policy would work lower their confidence, while asking them for their reasons did not?",
          answer: "Giving reasons lets you repeat what you already believe, so it feels like understanding and can even strengthen the view. Explaining how a policy works forces you through the causal chain step by step, and that is where the gaps appear: you discover you do not know what happens between the law being passed and the result. Seeing the gaps makes you less sure, which is why the same question is a useful, gentle tool with other people.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Daniel Dennett and Anatol Rapoport?",
          md: md`**Daniel Dennett** (1942 to 2024) was an American philosopher at Tufts University near Boston, known for books on the mind, consciousness and evolution, and for many sharp public debates. **Anatol Rapoport** (1911 to 2007) was born in the Russian Empire, moved to the United States as a boy, trained as a concert pianist and then as a mathematician. During the Cold War he worked on game theory and peace research, at the University of Michigan and later in Toronto, and opposed the nuclear arms race. In 1980 his very short program, tit-for-tat, won Robert Axelrod's computer tournament on the prisoner's dilemma (module 6). Dennett credited these rules for arguing fairly to him. It matters because the man who showed that "nice but firm" wins repeated games also gave the rules for disagreeing without making enemies.`,
        },
        {
          kind: "md",
          md: md`### Honesty check 2: Rapoport's rules

- **Statement to memorise:** before you criticise, (1) restate the other view so well its holder says "thanks, I wish I'd put it that way", (2) list points of agreement, (3) say what you learned, and only then (4) rebut.
- **Origin:** the philosopher **Daniel Dennett**, *Intuition Pumps and Other Tools for Thinking* (2013), naming them after the mathematician and game theorist **Anatol Rapoport** (who submitted tit-for-tat to Axelrod's tournament, module 6).
- **Why it holds:** people listen when they feel understood; restating also checks you are not attacking a strawman, and agreeing first makes the disagreement smaller and clearer.
- **Evidence strength:** **practitioner guidance**, not tested as a package. It is close to steelmanning (module 8).
- **Limits:** with someone arguing in bad faith, or when time is short, compress it: one sentence of restatement, one point of agreement, one question.
- **Example:** below, in the diwaniya.
- **Say it well:** "Let me check I've understood you: ... Is that fair? I agree with you on ... Where I see it differently is ..."`,
        },
        {
          kind: "explain",
          prompt: "Why does restating the other person's view first make a disagreement smaller and clearer rather than making your own case weaker?",
          answer: "A fair restatement shows you have understood, so the other person stops defending and starts listening. It also checks that you are not attacking a strawman, and saying where you agree removes the parts that were never really in dispute. What is left is the real disagreement, stated precisely, and your counter-point lands on that instead of being lost in a general argument about who is right.",
        },
        {
          kind: "callout",
          tone: "kuwait",
          title: "The majlis version",
          md: md`In a diwaniya, Rapoport's rules fit the existing etiquette: listening fully, not interrupting, and respecting the elder's view before adding your own are already expected. The practical form is a respectful restatement, a sincere point of agreement, and a question rather than a rebuttal. Track 7 (علوم الرجاجيل) covers the etiquette itself.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Putting it together",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who was William Stanley Jevons?",
          md: md`**William Stanley Jevons** (1835 to 1882) was an English economist and logician. In 1865 Britain was the world's leading industrial power: its factories, railways and steamships all ran on coal, and people worried about what would happen when the coal ran out. In *The Coal Question* he argued that more efficient steam engines would not save coal: by making coal power cheaper, they would open new uses and raise total consumption. He later became one of the founders of marginal thinking in economics (module 5). It matters here because a guest in the diwaniya scenario invokes his "famous law", and you need to know its real strength.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "A diwaniya debate on electricity subsidies",
          given: md`A guest in his sixties says, warmly but firmly: "Raising electricity prices is pointless. People will use the same anyway, it's too hot to do otherwise. And soon solar will make electricity almost free, so why bother?" Several younger men nod. You think both claims are partly true and partly wrong.`,
          steps: [
            { md: md`**Read the room.** He is older, the setting is social, and a public correction would cost respect. Grice's relation maxim here includes the relationship. Plan: a question and an addition, not a rebuttal.` },
            { md: md`**Classify the problem.** Prices and behaviour (incentives, module 5), a shared resource (the commons), and a claim about the future (forecasting: be a fox). Candidate ideas: price response (incentives), tragedy of the commons, Jevons paradox, and Chesterton's fence (why the subsidy exists at all).` },
            { md: md`**Check your own understanding.** Can you explain how a price change would cut use, step by step? Cooling is hard to cut in July, but people can set thermostats higher, insulate, buy efficient units, and switch off empty rooms. So the response is real but partial, especially in the short run. Good: your claim will be "less than economists hope, more than zero".` },
            { md: md`**Apply Rapoport, compressed.** "You're right that in August nobody switches off the AC; it's not a luxury here. And I agree solar will make generation much cheaper."` },
            { md: md`**Add the mechanism, story first.** "What I've noticed is that when something is nearly free, nobody bothers to fix the small things: the AC running in an empty majlis all day, the old unit nobody replaces. A price doesn't make people suffer, it makes those small things worth fixing."` },
            { md: md`**Address the solar claim with one limit.** "On solar: the panels get cheap, but you still need the grid, storage for the night and plants for the summer peak, and those aren't free. Cheaper, yes; free, probably not." (No names needed.)` },
            { md: md`**End with a question that hands it back.** "What do you think would be fair: protecting a basic amount for every home and charging more only above that?" This lets him own the next step of the argument.` },
          ],
          result: md`You used incentives, the commons, a fox-like forecast and Chesterton's fence (the subsidy exists for real reasons: heat, social contract) without naming any of them, kept the elder's dignity, and moved the debate from "pointless" to "what design would be fair". If someone asks "Is there a name for that?", that is when the name comes.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Pick any idea from the probability row of the review map. Explain it in 60 seconds, story first, with its evidence strength.",
              "A friend says 'everything happens for a reason, look how the successful ones were all destined'. Respond with survivorship bias, kindly.",
              "Your manager asks why the team's estimates are always too optimistic. Combine the planning fallacy with Parkinson's law and propose a fix.",
              "At a family dinner someone asks why the bills keep rising even though the new AC is more efficient. Bring in the Jevons paradox and its limit.",
              "An investor asks how you think about risk. Combine expected value with ergodicity (avoid ruin) in plain words.",
              "Someone in a meeting dismisses an idea because of who proposed it. Restate their concern fairly, then bring in the ad hominem point without naming it.",
              "Explain Ibn Khaldun's asabiyyah to a Dutch friend in 60 seconds, starting with a story about how a startup team changes as it grows.",
            ],
            frame: "PREP",
            prep: 15,
            seconds: 60,
          },
          caption: "One prompt a day: say it, record it, rate it. Below 4, repeat tomorrow with the same prompt (task repetition builds fluency).",
        },
      ],
    },
    {
      layer: "field",
      title: "Three integrated scenarios and the final challenge",
      blocks: [
        {
          kind: "md",
          md: md`### First ideas to reach for, by setting

| Setting | Typical moment | First ideas from the map | Delivery |
|---|---|---|---|
| **Ministry** | A new KPI, a late project, a procedure to cut, a contractor dispute | Goodhart and Campbell, Pareto, Brooks, Chesterton's fence, second-order thinking, repeated games, BATNA | Agree with the goal, mechanism, proposal; names rarely |
| **Diwaniya** | Debates on prices, politics, history, success and luck | Survivorship bias, incentives, commons, asabiyyah, base rates, steelmanning | Rapoport compressed; questions not corrections; stories |
| **Investors** | "Why now?", "Why so little money?", valuation, competition | Base rates, survivorship, expected value and ruin, anchoring, BATNA, network effects (only if real), signalling | Numbers, honest evidence strength, no bluffing |`,
        },
        { kind: "scenario", scenario: "pl11-s1" },
        { kind: "scenario", scenario: "pl11-s2" },
        { kind: "scenario", scenario: "pl11-s3" },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong in live situations",
          md: md`- **Winning the point, losing the room.** A correct idea delivered as a correction to a senior or an elder costs more than it gains.
- **The bluff.** Using signalling or BATNA language without a real alternative (an invented competing offer) is a lie, and investors talk to each other.
- **Explaining what you only half understand.** The explanatory-depth check exists for this: if you cannot walk through the mechanism, ask a question instead.
- **Too many ideas.** One or two per contribution. The rest stay in your head, informing what you say.`,
        },
        {
          kind: "checklist",
          title: "Keeping the track alive after this module",
          items: [
            "Review the map on a spaced schedule: tomorrow, in three days, in a week, in a month.",
            "Each week, pick one idea and use it once in a real conversation, story first.",
            "After a meeting, note one moment where an idea would have helped and write the sentence you could have said.",
            "Once a month, take one idea and run the explanatory-depth check: explain its mechanism aloud without notes.",
            "Keep a short list of ideas you over-use, and deliberately rotate.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl11-l03-p1",
            type: "short",
            prompt: md`**Final challenge.** Choose one real situation from your coming month: a ministry meeting, a diwaniya conversation, or a conversation with an investor or partner. Write the two-minute contribution you would make (about 250 to 300 words). It must combine **two** ideas from the track, follow story first and name second, state each idea's evidence strength honestly where it matters, include a caveat, and end with a proposal or a question. After the contribution, add one line saying which two ideas you used and why they fit the situation's shape.`,
            rubric: [
              "Fits the setting and register: acknowledges the other person's goal or view first (Rapoport compressed); respectful with seniors and elders.",
              "Combines two ideas whose mechanisms genuinely fit the situation's shape (players or not, one-off or repeated), and each adds something the other lacks.",
              "Story or puzzle first; mechanisms in plain words; names light, late or absent.",
              "Evidence strength stated honestly where it matters; no overclaiming of contested or misquoted ideas.",
              "Includes a real caveat or limit and ends with a concrete proposal or an open question.",
              "The closing line correctly names the two ideas and why they fit.",
            ],
            modelAnswer: md`**Setting:** a ministry meeting where a senior colleague proposes that we cut the second technical review of contractor design documents to save three weeks.

"I agree three weeks matters; we're under real pressure on the schedule, and I'd like to find them too. Before we remove the second review, can we ask why it was added? From what I understand, it came in after a project where the first review missed a protection settings error that was only caught at energisation. If that's right, the review is there for the expensive, rare mistakes, not the everyday ones.

If we remove it, the first-order effect is three weeks saved. The second-order effect is that the contractor knows nobody checks twice, and the rare costly error becomes a bit more likely, and much more expensive when it shows up on site.

So a proposal: keep the second review, but only for the documents where an error is costly, the protection, earthing and grid connection packages, and let the rest go with one review. That should save most of the three weeks. We could check in three months whether anything slipped through.

I should say I'm not sure of the full history of the rule; could someone who was here then confirm why it was introduced?"

**Ideas used:** Chesterton's fence (find out why a rule exists before removing it) and second-order thinking (what happens next once it is gone). The situation is one where a structure is being changed and the effects unfold over time, so systems ideas fit, and the contractor's reaction adds an incentive angle.`,
            explanation: md`The model answer never names either idea in the meeting, admits uncertainty about the history (quality maxim), and turns the critique into a targeted proposal that gives the senior most of what he wanted.`,
            concepts: ["pl11.integrated-use", "pl11.rapoport-rules", "pl11.review-map"],
            difficulty: 3,
          },
        },
        { kind: "xref", to: "pl08-l04", note: "Steelmanning and the common fallacies, the close cousin of Rapoport's rules." },
        { kind: "xref", to: "pl07-l02", note: "Chesterton's fence and unintended consequences, used in the final challenge." },
        { kind: "xref", to: "pl05-l04", note: "Commons, Ostrom and the Jevons paradox, used in the diwaniya scenario." },
        { kind: "xref", to: "pl02-l03", note: "Survivorship bias and samples, used in the investor scenario." },
        { kind: "xref", to: "pl06-l04", note: "BATNA and the bargaining zone, used against the investor's anchor." },
        { kind: "xref", to: "pl10-l03", note: "Ibn Khaldun's asabiyyah and the dynastic cycle, for diwaniya conversations on history." },
        { kind: "xref", to: "pl03-l01", note: "Anchoring and availability." },
        { kind: "xref", to: "pl09-l01", note: "Cialdini's principles of influence." },
        { kind: "xref", to: "pl11-l04", note: "Part 2 of the review map: history, science and society, with cross-field scenarios." },
        { kind: "sources", refs: ["pl11-r9", "pl11-r10"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl11-s1",
      title: "The KPI proposal at the ministry",
      dayInLife: true,
      context: md`Illustrative. In a monthly review, a senior official proposes that from next month contractors will be ranked on one number: **progress reports submitted on time**. He turns to you: "You studied abroad, what do you think?"`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The room waits. He likes the idea and has already mentioned it to his own manager.`,
          choices: [
            { text: "\"Honestly, that's a textbook case of Goodhart's law; it will be gamed.\"", next: "n2", score: 3, feedback: "The idea is right, but leading with a name and a verdict reads as a correction of a senior in public." },
            { text: "\"I agree we need a monthly view. One risk: if only the count is ranked, a contractor can send many empty reports and come top. Could we pair it with milestones verified on site?\"", next: "n3", score: 10, feedback: "Agreement with the goal, a concrete mechanism and a proposal. No name needed." },
            { text: "\"It sounds good.\"", score: 2, feedback: "Safe today, but you saw the risk and said nothing; when the gaming starts, you will wish you had raised it gently." },
          ],
        },
        n2: {
          md: md`He frowns: "We're not at a university. What would you do instead?"`,
          choices: [
            { text: "Recover with substance: \"Fair. I'd keep the reports, and add two things that are harder to fake: milestones checked on site and a quarterly spot check of report quality.\"", next: "n3", score: 8, feedback: "Good recovery: you move from label to proposal." },
            { text: "Explain Goodhart's 1975 paper and Campbell's law in more detail.", score: 1, feedback: "Doubling down on theory deepens the impression of lecturing a senior." },
          ],
        },
        n3: {
          md: md`He nods slowly: "And how many measures, then? I don't want a dashboard nobody reads."`,
          choices: [
            { text: "\"Three: reports on time, milestones verified on site, and open safety findings. Anything more, we'll argue about the dashboard instead of the work.\"", score: 10, feedback: "Few measures that check each other (Campbell), with a light nod to bikeshedding. Practical and respectful of his concern." },
            { text: "\"About fifteen KPIs, so nothing can be gamed.\"", score: 4, feedback: "More measures are not better; fifteen will not be read, and complexity creates its own games." },
            { text: "\"Whatever you think is best.\"", score: 5, feedback: "Polite, but he asked for your view: give a concrete, small answer." },
          ],
        },
      },
      concepts: ["pl11.integrated-use", "pl11.story-first"],
    },
    {
      id: "pl11-s2",
      title: "Debating subsidies in the diwaniya",
      context: md`A Thursday evening diwaniya. An older guest says that raising electricity prices is pointless because people will use the same anyway, and that solar will make electricity free soon. A younger cousin then turns to you: "You work in renewables, tell him."`,
      start: "n1",
      nodes: {
        n1: {
          md: md`Everyone looks at you. The guest is respected and older than your father.`,
          choices: [
            { text: "\"With respect, that's not how economics works. Price elasticity is never zero.\"", next: "n2", score: 2, feedback: "Correct in substance, but a public correction of an elder after being invited to 'tell him' costs you respect in the room." },
            { text: "\"He's right that nobody switches off the AC in August. Where I'd add something: when power is nearly free, nobody bothers fixing the small waste, the empty room cooled all day, the old unit. A price makes those worth fixing.\"", next: "n2", score: 10, feedback: "Rapoport compressed: restate and agree first, then a concrete mechanism. The elder keeps his dignity and the room learns something." },
            { text: "\"I don't really know.\"", score: 4, feedback: "Modest, but you do know something useful, and the room asked. A gentle addition is welcome here." },
          ],
        },
        n2: {
          md: md`Another guest jumps in: "But there's a famous law, the more efficient things get, the more people use. So efficiency and solar will make it worse!"`,
          choices: [
            { text: "\"That's the Jevons paradox, and it's real, but usually only part of the saving is eaten up by extra use. It wipes out the whole saving only in special cases, like coal in Jevons's time when cheap power opened whole new industries.\"", score: 10, feedback: "Accurate on evidence strength: rebound effects are common and usually partial, full backfire is debated and the exception. Here the name helps because he raised it." },
            { text: "\"Yes, exactly, efficiency is pointless.\"", score: 1, feedback: "Overstates the paradox; most measured rebounds are partial." },
            { text: "\"That's a myth.\"", score: 3, feedback: "Too strong the other way: the rebound effect is well documented, it is just usually partial." },
          ],
        },
      },
      concepts: ["pl11.rapoport-rules", "pl11.integrated-use"],
    },
    {
      id: "pl11-s3",
      title: "The investor who has seen it all",
      context: md`Illustrative. You are raising a small first round for an early venture. An experienced investor says: "Every successful company in this space that I know raised big early. Why are you asking for so little?"`,
      start: "n1",
      nodes: {
        n1: {
          md: md`He leans back, waiting. Your plan asks for enough to reach two clear milestones in 18 months.`,
          choices: [
            { text: "\"That's survivorship bias: you only see the ones that made it.\"", next: "n2", score: 4, feedback: "A fair point delivered as a jab. Investors respect sharp thinking, but not being told they are biased in the first minute." },
            { text: "\"That's a fair challenge. The ones that raised big and won are visible; I'd love to know how many raised big and burned out. Our plan is sized to two milestones that de-risk the next round, and if we hit them early, we'd raise more on better terms.\"", next: "n2", score: 10, feedback: "Agrees, raises survivorship as a curious question, and replaces 'big vs small' with what the money buys and the risk of ruin." },
            { text: "\"You're right, we'll double the ask.\"", next: "n2", score: 3, feedback: "Changing the plan to please one investor, without reasoning, signals you did not think it through." },
          ],
        },
        n2: {
          md: md`He nods and says: "At this stage, we'd value you at around USD 3 m, take it or leave it."`,
          choices: [
            { text: "\"Thank you, that's helpful to know where you are. I'm in conversations with a few others and want to see the whole picture before deciding; can you share how you got to that number?\"", score: 10, feedback: "Avoids being anchored, asks for his reasoning, and refers to your real alternatives (your BATNA) only if they exist. Never invent them." },
            { text: "\"Deal.\"", score: 2, feedback: "Accepting the first number, with no reasoning on either side, lets the anchor do the negotiating." },
            { text: "\"Another fund already offered us USD 6 m.\" (No such offer exists.)", score: 0, feedback: "A bluff about a competing offer is a lie, and in a small investor community it is often found out. A credible commitment must be real." },
          ],
        },
      },
      concepts: ["pl11.integrated-use", "pl11.explanatory-depth"],
    },
  ],
  quiz: [
    {
      id: "pl11-l03-q1",
      type: "mcq",
      prompt: "In Rozenblit and Keil's 2002 studies, what happened when people wrote step-by-step explanations of how everyday devices work?",
      options: ["Their confidence rose", "Their self-rated understanding dropped", "Nothing changed", "They refused"],
      answer: 1,
      explanation: md`Trying to explain the mechanism revealed the gaps: the illusion of explanatory depth.`,
      concepts: ["pl11.explanatory-depth"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl11-l03-q2",
      type: "order",
      prompt: "Put Rapoport's rules in order.",
      items: ["Restate the other view so well they thank you", "List points of agreement", "Mention anything you learned from them", "Only then rebut or criticise"],
      explanation: md`From Dennett's *Intuition Pumps* (2013). The order is the point: understanding and agreement first make the disagreement smaller and clearer.`,
      concepts: ["pl11.rapoport-rules"],
      difficulty: 1,
    },
    {
      id: "pl11-l03-q3",
      type: "mcq",
      prompt: "Someone proposes cutting a long-standing approval step to save time. Which pair of ideas fits best?",
      options: ["Janet's law and Weber-Fechner", "Chesterton's fence and second-order thinking", "Dunbar's number and the Overton window", "Pascal's wager and the golden mean"],
      answer: 1,
      explanation: md`Find out why the fence is there, then follow the effects of removing it beyond the first step.`,
      concepts: ["pl11.review-map", "pl11.integrated-use"],
      difficulty: 1,
    },
    {
      id: "pl11-l03-q4",
      type: "multi",
      prompt: "Match the situation to the module: which pairings are correct? (Select all that apply.)",
      options: [
        "An investor cites only successful companies: probability and risk (survivorship bias).",
        "A team's estimates are always too optimistic: time and perception (planning fallacy, Hofstadter).",
        "A rival will react to your tender price: game theory and strategy.",
        "A debate on whether a policy is fair: systems and organisations only.",
      ],
      answer: [0, 1, 2],
      explanation: md`Fairness is a values question: philosophy (module 10), usually with economics and incentives alongside.`,
      concepts: ["pl11.review-map"],
      difficulty: 2,
    },
    {
      id: "pl11-l03-q5",
      type: "decision",
      prompt: md`An investor anchors at a valuation you think is too low. You have one other investor genuinely interested but no term sheet. What do you say?`,
      options: [
        { text: "\"We have a better offer already.\"", score: 0, feedback: "That is a bluff: no offer exists. It destroys trust if discovered." },
        { text: "\"Thanks, that helps. Can you walk me through how you got there? We're talking to others and I'd like to compare on the reasoning, not just the number.\"", score: 1, feedback: "Resists the anchor, invites a mechanism (explanatory depth on his side), and refers truthfully to your alternative." },
        { text: "Accept to keep the relationship warm.", score: 0.3, feedback: "The first number is an anchor, not a law. You can stay warm and still ask for reasoning." },
      ],
      explanation: md`Anchoring (module 3) and BATNA (module 6) together: ask for reasoning, and refer only to alternatives that exist.`,
      concepts: ["pl11.integrated-use"],
      difficulty: 2,
    },
    {
      id: "pl11-l03-q6",
      type: "mcq",
      prompt: "What is the accurate summary of the evidence for the Jevons paradox (rebound effect) today?",
      options: [
        "Efficiency gains always increase total use.",
        "Efficiency gains never increase use.",
        "Rebound effects are common and usually partial; full backfire is debated and the exception rather than the rule.",
        "It was disproved in the replication crisis.",
      ],
      answer: 2,
      explanation: md`Jevons (1865) described coal; modern studies usually find partial rebound. Stating that honestly is the quality maxim at work.`,
      concepts: ["pl11.integrated-use"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl11-l03-f1", front: "Illusion of explanatory depth", back: "We think we understand mechanisms far better than we do until we explain them step by step (Rozenblit and Keil, 2002).", concepts: ["pl11.explanatory-depth"] },
    { id: "pl11-l03-f2", front: "Explanatory depth: the question to ask someone else", back: "\"How would that work, step by step? Walk me through it.\" (Genuinely curious, not a trap.)", concepts: ["pl11.explanatory-depth"] },
    { id: "pl11-l03-f3", front: "Rapoport's rules: the first step, before any criticism", back: "Restate the other view so well that its holder says 'I wish I'd put it that way'.", concepts: ["pl11.rapoport-rules"] },
    { id: "pl11-l03-f4", front: "Rapoport compressed for a meeting or majlis", back: "One sentence of restatement, one sincere point of agreement, one question.", concepts: ["pl11.rapoport-rules"] },
    { id: "pl11-l03-f5", front: "Ministry meeting: three first ideas to reach for from the review map", back: "Goodhart's law, Chesterton's fence, repeated games.", concepts: ["pl11.review-map"] },
    { id: "pl11-l03-f6", front: "Diwaniya: how should an idea from the map be delivered?", back: "As a question, not a correction; never correct an elder in public.", concepts: ["pl11.review-map"] },
    { id: "pl11-l03-f7", front: "Investor meeting: three first ideas to reach for from the review map", back: "Base rates, survivorship bias, expected value with ruin avoidance.", concepts: ["pl11.review-map"] },
    { id: "pl11-l03-f8", front: "Removing a rule: the pair", back: "Chesterton's fence (why is it there?) plus second-order thinking (and then what?).", concepts: ["pl11.integrated-use"] },
    { id: "pl11-l03-f9", front: "How many ideas per contribution?", back: "One or two. The rest inform your thinking silently.", concepts: ["pl11.integrated-use"] },
    { id: "pl11-l03-f10", front: "How to review the map", back: "On a spaced schedule, with gaps that grow (tomorrow, then about three days, a week, a month).", concepts: ["pl11.review-map"] },
    { id: "pl11-l03-f11", front: "Rapoport's rules: why agree before you disagree?", back: "People listen when they feel understood, and agreeing first shrinks the dispute to its real core.", concepts: ["pl11.rapoport-rules"] },
    { id: "pl11-l03-f12", front: "Illusion of explanatory depth: when is it weakest?", back: "For facts and procedures, and for real experts inside their own field; it is strongest for causal mechanisms.", concepts: ["pl11.explanatory-depth"] },
    { id: "pl11-l03-f13", front: "Rapoport's rules: who named them, and after whom?", back: "The philosopher Daniel Dennett (2013), after the game theorist Anatol Rapoport.", concepts: ["pl11.rapoport-rules"] },
  ],
};

export default lesson;
