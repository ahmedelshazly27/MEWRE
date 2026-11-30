import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl01-l04",
  title: "Razors and the Feynman check: testing your own thinking",
  summary:
    "Two razors for cutting away bad explanations (Ockham's parsimony, Hanlon's charity), the illusion of explanatory depth that makes us think we understand more than we do (Rozenblit and Keil), the Feynman technique that exposes it, and a short routine that combines every tool in the module.",
  minutes: 40,
  objectives: [
    "You can state Occam's razor accurately, including what Ockham did and did not write, and justify it with the conjunction rule.",
    "You can apply Hanlon's razor at work and name when it does not apply.",
    "You can describe the illusion of explanatory depth and the evidence for it.",
    "You can run the Feynman technique on a concept and use it to find your own gaps.",
  ],
  concepts: [
    { id: "pl01.occams-razor", name: "Occam's razor", description: "Among explanations that fit the evidence equally well, prefer the one with fewer assumptions; each added assumption can only lower the probability that the whole story is true.", competency: "pl-thinking", related: ["pl01.hanlons-razor", "pl01.map-territory"] },
    { id: "pl01.hanlons-razor", name: "Hanlon's razor", description: "Never attribute to malice what is adequately explained by error, ignorance or overload (Hanlon, 1980; earlier Heinlein, 1941).", competency: "pl-thinking", related: ["pl01.occams-razor"] },
    { id: "pl01.explanatory-depth", name: "Illusion of explanatory depth", description: "People believe they understand how things work in far more detail than they do, and discover it only when asked to explain step by step (Rozenblit and Keil, 2002).", competency: "pl-thinking", related: ["pl01.feynman-technique", "pl01.circle-of-competence"] },
    { id: "pl01.feynman-technique", name: "Feynman technique", description: "Explain a concept in plain words as if to a beginner, find where the explanation breaks, go back to the source, and simplify again; a modern packaging of Feynman's habits.", competency: "pl-thinking", related: ["pl01.explanatory-depth"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Cutting explanations down, and catching yourself not understanding",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`When something goes wrong at work, the room fills with explanations: a conspiracy by a rival department, a contractor out to cheat, a complicated technical theory. Most of the time the true explanation is simpler and less dramatic. The two razors help you choose the likely explanation and keep relationships intact. The Feynman check is the honest test of whether you understand something well enough to brief a minister on it, before you are in the room.`,
        },
        {
          kind: "md",
          md: md`### 1. Occam's razor

> **Memorise:** "Among explanations that fit the facts equally well, prefer the one with fewer assumptions."

- **Origin:** named after **William of Ockham** (about 1287 to 1347), an English Franciscan friar and philosopher. He wrote principles such as *numquam ponenda est pluralitas sine necessitate* ("plurality should never be posited without necessity"). The famous wording *entia non sunt multiplicanda praeter necessitatem* ("entities must not be multiplied beyond necessity") does **not** appear in his surviving works; it is usually traced to the Irish Franciscan John Punch (1639). The idea is older still: Aristotle and Ptolemy both preferred simpler explanations. The popular line "everything should be made as simple as possible, but not simpler" is a paraphrase attributed to Einstein; his closest documented statement is in his 1933 Herbert Spencer Lecture at Oxford.
- **Why it holds:** every extra assumption is another thing that must be true. Probabilities of independent assumptions **multiply**, so a story with more parts is less likely, however vivid it feels. Simpler explanations also make sharper predictions, so they are easier to test.
- **Evidence strength:** **solid** as methodology and in probability (the conjunction rule below). It is a guide for choosing what to test first, not proof that the simpler explanation is true.
- **Limits:** the world is not always simple. Occam applies only between explanations that fit the evidence **equally well**; when the simple one fails to explain a fact, you need the complex one. pl08 covers Occam's razor in depth.
- **Example:** a PV plant's output dropped 8 % this month. Explanation A: dust. Explanation B: a coordinated fault in several inverters caused by a firmware bug that also corrupted the monitoring data. Check dust first.
- **Say it well:** "Before we go for the complicated theory, let's rule out the simple one."`,
        },
        { kind: "equation", formula: "pl01-conjunction" },
        {
          kind: "md",
          md: md`### 2. Hanlon's razor

> **Memorise:** "Never attribute to malice what is adequately explained by error, ignorance or overload."

- **Origin:** the usual wording, "never attribute to malice that which is adequately explained by stupidity", was submitted by Robert J. **Hanlon** of Scranton, Pennsylvania, to Arthur Bloch's *Murphy's Law Book Two* (1980). A similar idea appears in Robert **Heinlein**'s story "Logic of Empire" (1941): "You have attributed conditions to villainy that simply result from stupidity." Similar sayings are attributed to others, including Goethe, so the idea has many parents.
- **Why it holds:** it is Occam's razor applied to people. Malice needs a motive, a plan and concealment; error needs only a busy person. Error is far more common, and assuming malice damages the relationship you will need to fix the problem.
- **Evidence strength:** **heuristic**, not tested as such. It connects to the solid finding that we over-explain others' behaviour by their character rather than their situation (the fundamental attribution error, covered in pl03).
- **Limits:** malice exists. In negotiations, security, fraud and some competitive situations, assume a capable adversary. Hanlon's razor is a first hypothesis, not a promise. Repeated "errors" that always favour the same side are evidence.
- **Example:** your file has been waiting three weeks for a signature in another department. Malice explanation: they are blocking you. Hanlon explanation: the person who signs is travelling and nobody has a delegation. A polite call finds out in five minutes.
- **Say it well:** "I doubt it's deliberate; they're probably overloaded. Let me call and ask."

Soften "stupidity" when you say it aloud: "error", "overload" or "a misunderstanding" keeps it kind.

### 3. The illusion of explanatory depth

> **Memorise:** "We think we understand how things work until we try to explain it step by step."

- **Origin:** Leonid **Rozenblit** and Frank **Keil**, "The misunderstood limits of folk science: an illusion of explanatory depth", *Cognitive Science* (2002). Participants rated how well they understood everyday devices (a zip, a flush toilet, a cylinder lock), then wrote step-by-step explanations, then rated again. Their ratings dropped sharply. Philip Fernbach and colleagues (*Psychological Science*, 2013) found that asking people to explain how a policy would work, step by step, reduced their confidence and moderated their positions.
- **Why it holds:** we confuse familiarity ("I have seen it, I can name it") with mechanism ("I can say what causes what"), and we count knowledge held by others around us as if it were in our own heads.
- **Evidence strength:** **solid**: replicated across devices, natural phenomena and policies, although the size of the effect varies by domain.
- **Limits:** it is weaker for facts, procedures and stories than for causal mechanisms. Experts show it less inside their field, which is another way of describing the circle of competence.
- **Example:** you are sure you understand how a power-purchase agreement's tariff indexation works, until a minister asks "so what happens to the price if inflation is 5 %?"
- **Say it well:** "Let me try to explain it step by step; that's usually where I find what I don't really know."

### 4. The Feynman technique

> **Memorise:** "If you cannot explain it simply, you do not understand it well enough yet: explain, find the gap, go back, simplify."

- **Origin:** named after the physicist Richard **Feynman** (1918 to 1988, Nobel Prize 1965), famous for clear explanations (*The Feynman Lectures on Physics*, from his Caltech teaching of 1961 to 1963). Feynman did **not** publish a "technique"; the four-step version is a later packaging of his habits by writers on learning. What is documented: James Gleick's biography *Genius* (1992) describes a notebook he kept as a student titled "Notebook of things I don't know about"; David Goodstein recounts that when Feynman could not prepare a freshman lecture on why spin-half particles obey Fermi-Dirac statistics, he concluded "we really don't understand it". And his 1974 Caltech commencement address, "Cargo Cult Science", gave the line: "The first principle is that you must not fool yourself, and you are the easiest person to fool."
- **Why it holds:** explaining forces you to produce the causal chain, which exposes the illusion of explanatory depth. Related findings: the **self-explanation effect** (Michelene Chi and colleagues, 1989: students who explained worked examples to themselves learned more) and the benefit of **preparing to teach** (Nestojko and colleagues, *Memory and Cognition*, 2014).
- **Evidence strength:** the four-step technique is **not directly tested**; the mechanisms behind it (self-explanation, retrieval, teaching) are **solid to mixed**, with effects that vary by task.
- **Limits:** simple is not the same as simplistic. Some ideas cannot be made simple without becoming wrong; say where your simplification breaks.
- **Example:** explain capacity factor to your 12-year-old nephew. The moment you say "it's the actual energy divided by the maximum energy", he asks "maximum when?", and you find the gap: 8,760 hours a year.
- **Say it well:** "Let me try to explain it as if to someone outside the field, and you tell me where I lose you."`,
        },
        {
          kind: "flow",
          title: "The Feynman technique in four steps",
          steps: [
            { label: "1. Choose", detail: "Write the concept at the top of a blank page" },
            { label: "2. Explain simply", detail: "Out loud or on paper, as to a 12-year-old: plain words, no jargon" },
            { label: "3. Find the gaps", detail: "Where you stall, wave your hands or use jargon: go back to the source" },
            { label: "4. Simplify and test", detail: "Rebuild with an analogy, then explain to a real person and watch for confusion" },
          ],
          caption: "Step 3 is the point. A smooth first explanation usually means you skipped the hard part.",
        },
        {
          kind: "md",
          md: md`### The module as one routine

| Step | Question | Tool |
|---|---|---|
| 1 | What model am I using, and what is my default lens? | Mental models, latticework, law of the instrument |
| 2 | What does this model leave out? | Map is not the territory; all models are wrong |
| 3 | What do I know for sure, and roughly what are the numbers? | First principles, Fermi estimate |
| 4 | What would make this fail? | Inversion, pre-mortem |
| 5 | And then what? What is unseen? | Second-order thinking, seen and unseen, 10/10/10 |
| 6 | Am I inside my circle? | Circle of competence |
| 7 | Is there a simpler or kinder explanation? | Occam's razor, Hanlon's razor |
| 8 | Can I explain it simply? | Feynman technique |

You will not run all eight steps on every decision. For a big one, they take about 20 minutes with a pen.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Razors on a real incident, and the Feynman check on a real concept",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Occam and Hanlon on a missing document",
          given: md`Illustrative. A bidder complains that they never received the clarification bulletin sent to all bidders, and claims the ministry is favouring a competitor. A colleague says: "They're just trying to get the tender cancelled."`,
          steps: [
            { md: md`**List the explanations.** (A) The bidder is lying to get the tender cancelled. (B) The ministry deliberately withheld it to favour a competitor. (C) The email went to an old address or a spam folder.` },
            { md: md`**Count assumptions (Occam).** A needs a motive, a decision to lie and a willingness to risk exposure. B needs a motive, a deliberate act by a staff member, and concealment. C needs one outdated address or one spam filter.` },
            { md: md`**Apply the conjunction rule.** Even if each of B's three assumptions were judged 50 % likely, the whole story is at most $0.5^3 = 0.125$. C has one assumption, and such delivery failures are common.` },
            { md: md`**Apply Hanlon's razor to both sides.** Neither the bidder nor the colleague in the other department is likely to be malicious. Assuming either is would damage a public process.` },
            { md: md`**Check the territory.** Look at the sent log: which address, which time, any bounce? This takes ten minutes and distinguishes all three.` },
            { md: md`**Say it well:** "Let's check the simple explanation first: which address did it go to, and did it bounce? If it was a delivery problem, we resend to everyone with a short extension, so no bidder is disadvantaged."` },
          ],
          result: md`The simple, charitable explanation is checked first, and the fix (resend to all, equal extension) protects the fairness of the tender whichever explanation turns out to be true.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "How fast does a story lose probability?",
          given: md`An explanation requires several independent assumptions, each judged 80 % likely.`,
          steps: [
            { md: md`With three assumptions: $P = 0.8^3$.` },
            { md: md`$= 0.512$, about a coin flip.`, hidden: true, check: { prompt: "Probability with three assumptions", answer: 0.512, tolerance: { abs: 0.005 } } },
            { md: md`With five assumptions: $P = 0.8^5$.` },
            { md: md`$= 0.328$, about one in three.`, hidden: true, check: { prompt: "Probability with five assumptions", answer: 0.328, tolerance: { abs: 0.005 } } },
          ],
          result: md`Each assumption sounds likely on its own, yet the five-part story is more likely false than true. Detailed stories feel more convincing while being less probable (pl03 covers the conjunction fallacy).`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "The Feynman technique on 'the map is not the territory'",
          given: md`You want to be able to explain Korzybski's idea to a relative at a family gathering without sounding like a lecturer.`,
          steps: [
            { md: md`**First attempt:** "It means representations are abstractions of reality." Jargon: you have only renamed the idea.` },
            { md: md`**Find the gap:** why does it matter that a map is not the land? Because people make decisions from the map and get surprised by the land.` },
            { md: md`**Analogy:** Google Maps shows a road as open; you drive there and it is closed for works. The map was useful, but it was not the road.` },
            { md: md`**Simplified version:** "A map is useful because it leaves things out. But that means it is always wrong somewhere, so when it really matters, go and look."` },
            { md: md`**Test it:** say it to your relative and ask for an example from their life. If they give one (a property brochure, a CV), they understood.` },
          ],
          result: md`From jargon to a 20-second explanation with an analogy and a test. The same four moves work for a tariff formula, a grid code requirement or a startup's business model.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using the razors kindly and the Feynman check before every briefing",
      blocks: [
        {
          kind: "md",
          md: md`### In practice

- **Before briefing a director or minister:** run the Feynman check on the one concept the decision depends on. Explain it to a colleague outside your team in two minutes. Where you stumble is the question you will be asked.
- **When blame starts in a meeting:** say the Hanlon line in your own words, then propose the check that distinguishes error from intent.
- **When someone presents an elaborate theory:** "That could be it. Can we rule out the simple explanation first?"
- **When investors ask about your venture:** explain the product in one sentence a 12-year-old would understand. If you cannot, your pitch has a gap, not your listener.
- **In the diwaniya:** wise elders already do this when they say something like "يمكن ما انتبه" (maybe he just did not notice): Hanlon's razor in everyday speech. Use the idea, not the name.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Occam as laziness.** Stopping at the simple explanation without checking it. The razor tells you what to test first, not what to believe.
- **Hanlon as naivety.** Repeated "mistakes" that always favour one party are a pattern. Charity is the first hypothesis, not the last.
- **Saying "stupidity" out loud.** The original wording insults the person you are defending. Use "error" or "overload".
- **A Feynman check done silently.** Explaining in your head lets you skip the gaps. Say it out loud or write it.
- **Simplifying until it is wrong.** Tell the listener where the simple version stops being true.`,
        },
        {
          kind: "feynman",
          prompt: "Explain, as you would to a smart friend outside your field in under two minutes, why Occam's razor and Hanlon's razor are usually good first guesses, and when each one fails. Use one example from your work.",
          keyPoints: [
            "Occam: among explanations that fit equally well, prefer fewer assumptions, because the probability of a story is at most the product of its assumptions' probabilities.",
            "Occam is a rule for what to test first, not proof; it fails when the simple explanation does not fit all the evidence.",
            "Hanlon: error, ignorance or overload are more common than malice and need fewer assumptions; it is Occam applied to people.",
            "Hanlon fails with real adversaries (fraud, negotiation, security) and with repeated 'errors' that always favour the same side.",
            "A concrete work example, ending with the check that would distinguish the explanations.",
          ],
        },
        {
          kind: "checklist",
          title: "The Feynman check before a briefing",
          items: [
            "Write the one concept the decision depends on at the top of a page.",
            "Explain it out loud in under two minutes, with no jargon.",
            "Mark every point where you stalled, used jargon or waved your hands.",
            "Go back to the source for each mark.",
            "Explain it again to a colleague and ask: 'Where did I lose you?'",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl01-l04-p1",
            type: "short",
            prompt: md`Choose a concept you will need to explain soon to a non-specialist (for example a power-purchase agreement, the levelised cost of energy, a startup's business model, or one of the ideas in this module). Write your Feynman explanation as you would say it, in 100 to 150 words: plain words, one analogy, one number or concrete example, and one sentence saying where the simple version stops being true. Then list, in one or two lines, the gap you found while writing it.`,
            rubric: [
              "Explains the concept accurately in plain words with no unexplained jargon.",
              "Uses one apt analogy that matches the mechanism, not just the surface.",
              "Includes a concrete number or example.",
              "States honestly where the simplification breaks down.",
              "Names a specific gap discovered while writing (the Feynman step 3), not a generic one.",
            ],
            modelAnswer: md`**Concept: a power-purchase agreement (PPA).** "A PPA is a long contract in which a buyer, here the state, agrees to buy every unit of electricity a private plant produces, at a fixed price, for about 25 years. It is like agreeing to buy all the bread a new bakery bakes for 25 years at a set price: the baker can borrow money to build the oven, because the bank knows the bread will be sold. For example, if the plant produces 2 billion kWh a year, the buyer pays for 2 billion kWh at the agreed tariff. Where the simple version breaks: real PPAs have rules for when the grid cannot take the power, for price indexation and for penalties if the plant underperforms, and those rules move a lot of money." **Gap I found:** I could not say who pays when the grid curtails the plant. I need to check the curtailment clause.`,
            explanation: md`A strong Feynman explanation is accurate, uses an analogy that maps the mechanism, states its own limits, and shows the learner found a real gap.`,
            concepts: ["pl01.feynman-technique", "pl01.explanatory-depth"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl01-r8", "pl01-r10"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl01-l04-q1",
      type: "mcq",
      prompt: "Which statement about Occam's razor is accurate?",
      options: [
        "Ockham wrote 'entities must not be multiplied beyond necessity' in exactly those words",
        "It proves the simplest explanation is true",
        "It says that among explanations that fit equally well, prefer fewer assumptions; the famous Latin wording is usually traced to John Punch (1639)",
        "It was invented by Einstein",
      ],
      answer: 2,
      explanation: md`Ockham wrote similar principles ("plurality should never be posited without necessity"), but the famous wording is not in his surviving works. It guides testing; it does not prove truth.`,
      concepts: ["pl01.occams-razor"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl01-l04-q2",
      type: "numeric",
      prompt: md`A conspiracy theory needs four independent assumptions, each 70 % likely. What is the highest probability the whole story can have? (decimal, 3 places)`,
      answer: 0.2401,
      tolerance: { abs: 0.002 },
      explanation: md`$0.7^4 = 0.2401$, about one in four. Vivid detail does not add probability; it removes it.`,
      concepts: ["pl01.occams-razor"],
      difficulty: 2,
    },
    {
      id: "pl01-l04-q3",
      type: "mcq",
      prompt: "Where does the common wording of Hanlon's razor come from?",
      options: [
        "Robert J. Hanlon's submission to Arthur Bloch's Murphy's Law Book Two (1980)",
        "William of Ockham (14th century)",
        "Richard Feynman's 1974 Caltech address",
        "Napoleon's memoirs",
      ],
      answer: 0,
      explanation: md`Hanlon, 1980. A close earlier version appears in Heinlein's "Logic of Empire" (1941).`,
      concepts: ["pl01.hanlons-razor"],
      difficulty: 1,
    },
    {
      id: "pl01-l04-q4",
      type: "multi",
      prompt: "In which situations should you NOT rely on Hanlon's razor as your working assumption? (Select all that apply.)",
      options: [
        "A colleague forgot to copy you on an email once",
        "A supplier's invoices contain 'errors' that always overcharge, month after month",
        "Designing cybersecurity controls for a plant's control system",
        "A department is slow to sign a routine form during Ramadan working hours",
        "A counterparty in a negotiation has a clear incentive to mislead you about their alternatives",
      ],
      answer: [1, 2, 4],
      explanation: md`Repeated one-sided errors are a pattern; security and negotiation require assuming a capable adversary. A one-off oversight or a slow routine signature is the classic Hanlon case.`,
      concepts: ["pl01.hanlons-razor"],
      difficulty: 2,
    },
    {
      id: "pl01-l04-q5",
      type: "mcq",
      prompt: "In Rozenblit and Keil's 2002 studies, what happened when people wrote step-by-step explanations of everyday devices?",
      options: [
        "Their confidence in their understanding rose",
        "Their self-rated understanding dropped",
        "Nothing changed",
        "They refused to answer",
      ],
      answer: 1,
      explanation: md`Writing the mechanism exposed how little they knew: the illusion of explanatory depth.`,
      concepts: ["pl01.explanatory-depth"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl01-l04-q6",
      type: "order",
      prompt: "Order the steps of the Feynman technique.",
      items: [
        "Choose the concept and write it at the top of a page",
        "Explain it in plain words as to a beginner",
        "Find the gaps where you stall or use jargon, and go back to the source",
        "Simplify with an analogy and test on a real listener",
      ],
      explanation: md`Choose, explain, find gaps, simplify and test. Step 3 is where the learning happens.`,
      concepts: ["pl01.feynman-technique"],
      difficulty: 1,
    },
    {
      id: "pl01-l04-q7",
      type: "mcq",
      prompt: "Which statement about the 'Feynman technique' is accurate?",
      options: [
        "Feynman published it as a four-step method in 1974",
        "It is a later packaging of Feynman's habits; Feynman himself never published a named technique",
        "It was tested in a large randomised trial at Caltech",
        "It was invented by Kenneth Craik",
      ],
      answer: 1,
      explanation: md`The steps are inspired by documented habits (his notebook of things he did not know, his test of whether he could explain an idea to freshmen) and supported indirectly by research on self-explanation and teaching.`,
      concepts: ["pl01.feynman-technique"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl01-l04-f1", front: "Occam's razor in one line", back: "Among explanations that fit the facts equally well, prefer the one with fewer assumptions.", concepts: ["pl01.occams-razor"] },
    { id: "pl01-l04-f2", front: "What Ockham actually wrote", back: "Numquam ponenda est pluralitas sine necessitate: plurality should never be posited without necessity. 'Entia non sunt multiplicanda' is usually traced to John Punch, 1639.", concepts: ["pl01.occams-razor"] },
    { id: "pl01-l04-f3", front: "Why fewer assumptions win (the maths)", back: md`$P(A_1 \cap \dots \cap A_n) \le \min_i P(A_i)$; for independent assumptions, multiply: $0.8^5 \approx 0.33$.`, concepts: ["pl01.occams-razor"] },
    { id: "pl01-l04-f4", front: "Hanlon's razor", back: "Never attribute to malice what is adequately explained by error, ignorance or overload.", concepts: ["pl01.hanlons-razor"] },
    { id: "pl01-l04-f5", front: "Hanlon's razor: sources", back: "Robert J. Hanlon in Bloch's Murphy's Law Book Two (1980); earlier Heinlein, 'Logic of Empire' (1941).", concepts: ["pl01.hanlons-razor"] },
    { id: "pl01-l04-f6", front: "When Hanlon's razor fails", back: "Real adversaries (fraud, negotiation, security) and repeated 'errors' that always favour the same side.", concepts: ["pl01.hanlons-razor"] },
    { id: "pl01-l04-f7", front: "Illusion of explanatory depth", back: "Rozenblit and Keil (2002): confidence in understanding drops when people try to explain the mechanism step by step.", concepts: ["pl01.explanatory-depth"] },
    { id: "pl01-l04-f8", front: "Feynman technique: four steps", back: "Choose a concept; explain it simply; find the gaps and go back to the source; simplify with an analogy and test on a listener.", concepts: ["pl01.feynman-technique"] },
    { id: "pl01-l04-f9", front: "Feynman, 'Cargo Cult Science' (Caltech, 1974)", back: "\"The first principle is that you must not fool yourself, and you are the easiest person to fool.\"", concepts: ["pl01.feynman-technique"] },
    { id: "pl01-l04-f10", front: "Say it well: Occam", back: "\"Before we go for the complicated theory, let's rule out the simple one.\"", concepts: ["pl01.occams-razor"] },
    { id: "pl01-l04-f11", front: "Say it well: Hanlon", back: "\"I doubt it's deliberate; they're probably overloaded. Let me call and ask.\"", concepts: ["pl01.hanlons-razor"] },
  ],
};

export default lesson;
