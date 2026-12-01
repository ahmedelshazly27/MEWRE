import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl10-l01",
  title: "Stoicism and the Socratic method: control, judgement and good questions",
  summary:
    "Six ideas from Greek and Roman philosophy that still work on a Tuesday morning at the ministry: Epictetus's dichotomy of control, the Stoic claim that judgements (not events) disturb us, Marcus Aurelius on the obstacle that becomes the way, Seneca's rehearsal of misfortune, the Socratic method of questioning, and Socratic ignorance.",
  minutes: 45,
  takeaway:
    "Put your effort only into what is up to you, remember that your judgement of an event is part of the problem, and test confident claims with a few honest questions rather than a counter-claim.",
  apply:
    "Before your next difficult meeting this week, spend five minutes writing the facts in three columns (mine, partly mine, not mine) and two open questions to test the main claim you expect to hear. Afterwards, note which question changed the conversation.",
  objectives: [
    "You can state each of the six ideas in one sentence, with its source, mechanism, evidence strength and limits.",
    "You can sort a stressful work situation into what is and is not in your control, and say what you will do about each part.",
    "You can run three to four Socratic questions on a confident claim without sounding like a cross-examiner.",
    "You can say which Stoic ideas have indirect evidence behind them (through cognitive behavioural therapy) and which are untested practice.",
  ],
  concepts: [
    { id: "pl10.dichotomy-of-control", name: "Dichotomy of control", description: "Epictetus (Enchiridion 1): some things are up to us (our judgements, intentions, desires, aversions), others are not (body, property, reputation, office). Put effort and emotion into the first group.", competency: "pl-philosophy", related: ["pl10.judgements-not-events", "pl10.premeditatio-malorum"] },
    { id: "pl10.judgements-not-events", name: "Judgements, not events, disturb us", description: "Epictetus (Enchiridion 5): people are upset not by things but by their judgements about things. The direct ancestor, by the founders' own account, of the cognitive model in CBT.", competency: "pl-philosophy", related: ["pl10.dichotomy-of-control"] },
    { id: "pl10.obstacle-is-the-way", name: "The obstacle becomes the way", description: "Marcus Aurelius (Meditations 5.20): the mind turns an impediment into material for action, so what stands in the way becomes the way.", competency: "pl-philosophy", related: ["pl10.dichotomy-of-control", "pl10.antifragility"] },
    { id: "pl10.premeditatio-malorum", name: "Premeditatio malorum", description: "Rehearsing in advance what could go wrong (Seneca; the term from Cicero's discussion in Tusculan Disputations 3), so setbacks are expected, planned for and less shocking.", competency: "pl-philosophy", related: ["pl10.dichotomy-of-control"] },
    { id: "pl10.socratic-method", name: "Socratic method (elenchus)", description: "Testing a claim by asking for a definition, drawing out its consequences and finding a counterexample, until the claim is refined or the speaker admits they do not know (aporia).", competency: "pl-philosophy", related: ["pl10.socratic-ignorance"] },
    { id: "pl10.socratic-ignorance", name: "Socratic ignorance", description: "In Plato's Apology (21d) Socrates says he is wiser only in that he does not think he knows what he does not know. \"I know that I know nothing\" is a later compression.", competency: "pl-philosophy", related: ["pl10.socratic-method"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Six ideas from Athens and Rome",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`A renewable project at a ministry is a machine for producing things you do not control: a contractor's delay, a committee that does not meet, a tender that is cancelled, a senior official in a bad mood. Founders live in the same weather. The Stoics wrote the most practical manual ever produced for working calmly inside that weather, and Socrates gave you the best tool for testing a confident claim in a meeting or a diwaniya without picking a fight. These are also the philosophers people quote most, so you should know what they actually said.`,
        },
        {
          kind: "timeline",
          title: "From Socrates to Marcus Aurelius, and on to modern therapy",
          events: [
            { year: -470, label: "Socrates born in Athens (about this year)", detail: "Athens is at the height of its power and its democracy" },
            { year: -399, label: "Socrates tried and executed", detail: "Five years after Athens lost its long war with Sparta" },
            { year: -323, label: "Alexander the Great dies", detail: "His empire splits into Greek-ruled kingdoms; a new, larger Greek world" },
            { year: -300, label: "Zeno starts teaching at the Painted Porch", detail: "Stoicism begins in Athens (about this year)" },
            { year: -45, label: "Cicero writes the Tusculan Disputations", detail: "Rome is a republic sliding into one-man rule" },
            { year: 65, label: "Seneca dies on Nero's order", detail: "Rome is now an empire ruled by emperors" },
            { year: 161, label: "Marcus Aurelius becomes emperor", detail: "Rules until 180; writes the Meditations on campaign" },
            { year: 1955, label: "Albert Ellis develops his therapy", detail: "Modern psychology rediscovers Epictetus (mid-1950s)" },
          ],
          caption: "About 2,400 years separate Socrates from the therapists who took up the Stoics' ideas. Socrates comes first: the Stoics saw him as their model.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Greek world when Stoicism began?",
          md: md`Around **300 BCE**, Athens was a famous but no longer powerful city. A generation earlier, **Alexander the Great** of Macedon (a kingdom in northern Greece) had conquered the Persian Empire, Egypt and lands as far as India, and on his death in 323 BCE his generals split the conquests into rival Greek-ruled kingdoms. Historians call this the **Hellenistic** age. Small cities that had once governed themselves were now at the mercy of distant kings and their wars. Philosophy in Athens turned towards a practical question: how can a person live well and stay calm when so much is out of their hands? Stoicism, founded by **Zeno**, a merchant from Citium in Cyprus, was one answer, and that is why its heart is the line between what you control and what you do not.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Roman Empire of Seneca, Epictetus and Marcus Aurelius?",
          md: md`Rome began as a city-state in Italy and by the first century BCE ruled the whole Mediterranean. In 27 BCE **Augustus** turned the old republic into rule by an **emperor**, and the empire lasted in the west until 476 CE (in the east, as Byzantium, until 1453). Educated Romans read Greek and adopted Stoicism as a practical philosophy for public life. The three Stoics you will read span this empire's society: **Seneca**, a rich senator and adviser to the emperor **Nero**, who later ordered him to kill himself (65 CE); **Epictetus**, born a slave in what is now Turkey, freed, then a teacher in western Greece after the emperor Domitian expelled philosophers from Rome; and **Marcus Aurelius**, the emperor himself, who wrote his notes while fighting Germanic tribes on the Danube frontier and during a deadly epidemic. A slave and an emperor reached the same conclusions.`,
        },
        {
          kind: "md",
          md: md`**Stoicism** was founded in Athens by **Zeno of Citium** around 300 BCE (named after the *Stoa Poikile*, the painted porch where he taught). The three Roman Stoics we can still read in full are **Seneca** (c. 4 BCE to 65 CE, statesman and adviser to Nero), **Epictetus** (c. 50 to c. 135 CE, born a slave, later a teacher; his lectures were written down by his student Arrian as the *Discourses* and the short *Enchiridion* or Handbook) and **Marcus Aurelius** (Roman emperor 161 to 180 CE, whose private notebook in Greek we call the *Meditations*). The Stoic goal is a life according to virtue (wisdom, justice, courage, moderation); externals such as money, health and reputation are "indifferent", preferred but not needed for a good life.

### 1. The dichotomy of control

**Memorise:** "Some things are up to us and some are not; put your effort and your peace of mind into the first kind."

**Origin:** the opening line of Epictetus's *Enchiridion* (1). Up to us: our judgements, intentions, desires and aversions. Not up to us: our body, property, reputation and office.

**Why it holds:** worry and anger spent on what you cannot change produce no result and drain the attention you need for what you can change. Sorting first redirects effort to the only levers you have.

**Evidence:** *mixed to indirect.* There are no strong trials of "Stoicism" as such. The nearest tested relatives are acceptance-based and problem-focused coping in psychology, which do help, and the Serenity Prayer used in recovery groups (attributed to Reinhold Niebuhr, twentieth century) says the same thing.

**Limits:** the split is not binary in real life. William Irvine (*A Guide to the Good Life*, 2009) proposes a **trichotomy**: things you fully control, things you do not, and things you **partly** influence, where you set internal goals ("present the case well") rather than outcome goals ("win the approval"). It also must not become an excuse for passivity about injustice you could help fix.

**Example:** a grid-connection date set by the transmission department is not up to you; the quality of your request, the follow-up and the contingency plan are.

**Say it well:** "I cannot control when the committee meets, but I can make sure that when it does, our file is the easiest one to approve."

### 2. Judgements, not events, disturb us

**Memorise:** "It is not things that upset us but our judgements about things" (Epictetus, *Enchiridion* 5, in common translation).

**Origin:** Epictetus, first to second century CE.

**Why it holds:** between an event and your emotion sits an interpretation ("this delay means I look incompetent"). Change or question the interpretation and the emotion changes.

**Evidence:** *solid, indirectly.* Albert Ellis (rational emotive behaviour therapy, 1950s) and Aaron Beck (cognitive therapy) both named the Stoics as philosophical ancestors. Cognitive behavioural therapy built on this model is one of the best-supported psychological treatments for anxiety and depression. That supports the mechanism, not every Stoic doctrine.

**Limits:** some events hurt whatever you think (bereavement, injury, real injustice). The idea helps you avoid adding a second layer of suffering; it does not ask you to feel nothing.

**Example:** a director forwards your memo with "see me". Event: four words. Judgement: "I am in trouble". Alternative: "he has a question". Same event, different afternoon.

**Say it well:** "The delay is a fact; whether it is a disaster is a judgement, and I would like to look at the facts before we make it."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are the modern names behind the evidence?",
          md: md`Stoicism was little read as a guide to living for most of the twentieth century, until psychologists revived it. **Albert Ellis** (1913 to 2007) and **Aaron Beck** (1921 to 2021) were American psychotherapists who, from the mid-1950s and 1960s, broke with the then-dominant Freudian approach of long talk about childhood. They argued that distress is driven by the way people interpret events, and that those interpretations can be examined and changed; Ellis often quoted Epictetus. Their work grew into **cognitive behavioural therapy (CBT)**, now a first-line treatment worldwide. **Reinhold Niebuhr** (1892 to 1971) was an American Protestant theologian; the Serenity Prayer linked to him is used in Alcoholics Anonymous. **William Irvine** is an American philosophy professor who wrote a popular modern guide to Stoic practice in 2009. They matter here because they turned an ancient attitude into something that could be tested.`,
        },
        {
          kind: "explain",
          prompt: "Why does sorting a problem into 'up to me' and 'not up to me' reduce stress and improve results at the same time? Use the idea that judgements, not events, disturb us.",
          answer: "Worry spent on what you cannot change produces no result and uses up the attention you need for what you can change, so sorting first moves effort to your real levers. At the same time, much of the distress comes from the judgement you add to the event ('this makes me look incompetent'), not the event itself. Once you see which part is a fact outside your control and which part is your interpretation, you can act on the first and question the second. The emotion shrinks and the effort goes where it counts.",
        },
        {
          kind: "md",
          md: md`### 3. The obstacle becomes the way

**Memorise:** "The impediment to action advances action. What stands in the way becomes the way" (Marcus Aurelius, *Meditations* 5.20, Gregory Hays's translation).

**Origin:** Marcus Aurelius, written as private notes, probably in the 170s CE during campaigns on the Danube frontier.

**Why it holds:** an obstacle forces a choice of response, and each response (patience, a new route, a skill learned) is itself an exercise of virtue. The Stoic does not need the plan to succeed to act well.

**Evidence:** *philosophical, not empirical.* Popularised again by Ryan Holiday's *The Obstacle Is the Way* (2014). Treat it as a stance, not a finding.

**Limits:** some obstacles are signals to stop (a failed safety test, a market that does not exist). Reframing everything as opportunity becomes denial.

**Example:** a tender cancelled for a technicality gives you the chance to fix the specification that caused the problem.

**Say it well:** "If this clause keeps blocking us, maybe fixing the clause is the real project."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Cicero, and what happened to Lugdunum?",
          md: md`**Marcus Tullius Cicero** (106 to 43 BCE) was Rome's most famous lawyer, orator and statesman in the last years of the **Roman Republic**, when generals such as Julius Caesar were fighting civil wars for supreme power. In 45 BCE, out of politics under Caesar's dictatorship and grieving the death of his daughter, he wrote the *Tusculan Disputations*, dialogues on death, grief and how to bear pain, drawing on Greek philosophy including the Stoics. He was murdered two years later on the orders of Mark Antony. A century later, **Lugdunum** (today Lyon in France), a rich Roman city, was destroyed by fire in a single night; Seneca's *Letter* 91 reflects on how quickly fortune can turn. Both men were writing from real loss, which is why rehearsing misfortune was a practical exercise for them, not a theory.`,
        },
        {
          kind: "md",
          md: md`### 4. Premeditatio malorum (rehearsing misfortune)

**Memorise:** "Imagine in advance what can go wrong, so that when it happens you are prepared rather than shocked."

**Origin:** Cicero discusses the practice of *praemeditatio* of future evils in the *Tusculan Disputations* (Book 3, 45 BCE); Seneca recommends it often, for example in *Letters to Lucilius* 91, written after the fire that destroyed Lugdunum (Lyon).

**Why it holds:** surprise amplifies distress; expected setbacks are smaller emotionally and arrive with a plan attached.

**Evidence:** *mixed.* Its modern cousins have support: Gary Klein's **pre-mortem** (imagine the project has failed, explain why; *Harvard Business Review*, 2007) and Gabriele Oettingen's mental contrasting (picture the goal, then the obstacles) show benefits in studies. Constant rumination on disaster, by contrast, is a feature of anxiety, not a cure.

**Limits:** time-box it. Rehearse, plan, then stop.

**Example:** before a ministerial briefing, list the three worst questions you could get and prepare an answer for each.

**Say it well:** "Let us spend five minutes assuming this has gone wrong a year from now and ask why."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Klein, Oettingen and Holiday?",
          md: md`Three modern names you will hear alongside the Stoics. **Gary Klein** is an American research psychologist who studied how firefighters, soldiers and nurses make fast decisions under pressure; the **pre-mortem**, which he described for managers in 2007, came out of that work on real teams. **Gabriele Oettingen** is a German-born psychology professor at New York University whose experiments over two decades found that pure positive fantasy about a goal can sap effort, while pairing the goal with its obstacles helps. **Ryan Holiday** is an American writer and former marketing executive, not an academic, whose popular books since 2014 brought Marcus Aurelius to business readers. Quote Klein and Oettingen for evidence, Holiday for a phrase.`,
        },
        {
          kind: "matrix",
          title: "Sort before you worry",
          xAxis: ["Outside my control", "Within my control"],
          yAxis: ["Low stakes", "High stakes"],
          cells: [
            { label: "Prepare, influence, let go", detail: "The committee date, the contractor's crane. Plan a contingency, influence through the right person, then stop rehearsing it." },
            { label: "Act fully", detail: "Your memo, your follow-up, your preparation, your tone. This is where effort goes." },
            { label: "Ignore", detail: "Traffic, a colleague's mood, the weather on the day. Let it pass." },
            { label: "Do quickly or delegate", detail: "Small tasks you own. Finish them fast; do not let them crowd out the top-right." },
          ],
          caption: "The dichotomy of control plus stakes. Most stress lives top-left; most results come from top-right.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Socrates, and what was Athens in his day?",
          md: md`**Socrates** (about 470 to 399 BCE) lived in **Athens** at its peak. After the Greeks defeated two Persian invasions (490 and 480 BCE), Athens led a naval empire, grew rich, built the Parthenon and ran a **direct democracy** in which citizen men voted in person in the assembly and sat on large juries. Socrates, by tradition a stonemason's son, with no office or fortune, spent his days questioning people in the marketplace about justice, courage and virtue, and young aristocrats such as **Plato** followed him. Then came the **Peloponnesian War** against Sparta (431 to 404 BCE), a plague, defeat and a brief pro-Spartan tyranny. In that bitter atmosphere, a restored democracy tried him in 399 BCE for impiety and corrupting the young; a jury of about 500 citizens condemned him to drink hemlock. His questioning had become politically dangerous.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the oracle at Delphi?",
          md: md`**Delphi**, on a mountainside in central Greece, held the most respected temple of the god **Apollo** in the Greek world. For centuries, cities, kings and private people travelled there to put questions to the **Pythia**, a priestess whose answers, given in the god's name, were famously open to interpretation. Greeks consulted it before founding colonies or going to war. In Plato's *Apology*, Socrates's friend Chaerephon asked the oracle whether anyone was wiser than Socrates and was told no one was. Socrates, puzzled because he believed he knew nothing important, set out to test the answer by questioning people with a reputation for wisdom. That test is the origin story of Socratic ignorance.`,
        },
        {
          kind: "md",
          md: md`### 5. The Socratic method (elenchus)

**Memorise:** "Test a claim by asking what it means, what follows from it and where it fails, until it is refined or abandoned."

**Origin:** **Socrates** of Athens (c. 470 to 399 BCE) wrote nothing; we know him mainly through the dialogues of his student **Plato** and the writings of Xenophon, so how much of "Socrates" is really Plato is disputed (the "Socratic problem"). The Greek *elenchus* means refutation or examination. Dialogues often end in **aporia**, an honest impasse.

**Why it holds:** most confident claims rest on an unexamined definition. Asking for it, then testing it against a counterexample, exposes the gap without you asserting anything, so the other person does the discovering and is less defensive.

**Evidence:** *solid as a teaching and thinking tool.* "Socratic questioning" is a named technique in cognitive therapy and the basis of the case-and-question style of law teaching. Its persuasive power in heated arguments is weaker: people questioned in public often dig in.

**Limits:** questioning that is really a trap is rhetoric, not inquiry. Socrates himself was tried and executed in 399 BCE partly because he embarrassed powerful people. Use it privately and with respect for elders.

**Example:** "Solar does not work in Kuwait because of the dust." "What do you mean by does not work: lower output, or not worth it?" "How much lower, and how often do plants clean?" "Is there a plant here that has been running for years?"

**Say it well:** "Help me understand, when you say it does not work, do you mean it produces less or that it does not pay back?"

### 6. Socratic ignorance

**Memorise:** "The wise person knows the limits of what they know."

**Origin:** Plato's *Apology* (21d): after the Delphic oracle said no one was wiser than Socrates, he questioned reputed experts and concluded that he was wiser only in that he did not think he knew what he did not know. **Misquoted:** the line "I know that I know nothing" is a later compression; it does not appear in that form in Plato.

**Why it holds:** people who believe they already know stop looking; admitting uncertainty keeps inquiry open and makes your confident statements more credible when you make them.

**Evidence:** *consistent with modern research* on intellectual humility and calibration (people whose confidence matches their accuracy decide better), though the ancient claim is not itself a study.

**Limits:** performative humility is its own vanity. In a briefing, say what you know with confidence and flag precisely what you do not.

**Example:** "I know the contract date. I do not yet know whether the transformer has left the factory; I will confirm by Thursday."

**Say it well:** "I am confident about the first two points; the third I would rather check than guess."`,
        },
        {
          kind: "flow",
          title: "One Socratic loop",
          steps: [
            { label: "Claim", detail: "Hear it fully; restate it fairly" },
            { label: "Define", detail: "\"What do you mean by...?\"" },
            { label: "Consequence", detail: "\"If that is true, what follows?\"" },
            { label: "Counterexample", detail: "\"Is there a case where it is not?\"" },
            { label: "Refine or aporia", detail: "A better claim, or \"we do not know yet\"" },
          ],
          caption: "Three or four questions are usually enough. The goal is a better claim, not a defeated person.",
        },
        {
          kind: "explain",
          prompt: "Why does asking for a definition and a counterexample usually change a confident person's mind more than stating the opposite claim would?",
          answer: "A counter-claim invites a defence: the other person now has a position to protect and a face to save. A question asks them to look at their own claim, and most confident claims rest on an unexamined word ('does not work', 'failed'). When they define the word and meet a case that does not fit, they discover the gap themselves, so the refined claim is theirs and nobody loses. It fails when the questions are really traps, which people sense and resist.",
        },
        {
          kind: "explain",
          prompt: "Socrates claimed only that he did not think he knew what he did not know. Why does that make a person's confident statements more credible, not less?",
          answer: "If you flag precisely what you do not know, listeners learn that your confidence tracks your evidence. Then when you do speak with confidence, they can rely on it. Someone who is confident about everything gives no signal, because the sure and the unsure sound the same. Calibration, not modesty for its own sake, is what earns trust.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Taking two real situations apart",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A delayed grid connection, sorted the Stoic way",
          given: md`Illustrative: your PV project's grid connection slips eight weeks because a 132 kV bay at the substation is not ready. Your director is irritated, the contractor blames the transmission department, and you have a progress meeting tomorrow.`,
          steps: [
            { md: md`**List the facts without adjectives.** Bay not ready; new forecast date eight weeks later; source of forecast: transmission department email of last week.` },
            { md: md`**Split with the dichotomy (and Irvine's middle category).** Not up to you: the bay's construction, the director's mood. Partly up to you: the transmission department's priority (through a formal request and the right contact). Fully up to you: the delay analysis, the options paper, your tone tomorrow.` },
            { md: md`**Check the judgement (Enchiridion 5).** "This makes me look bad" is a judgement. The fact is a dependency on another department; your competence is shown by how you handle it.` },
            { md: md`**Premeditatio.** What else could go wrong? The forecast slips again; the contractor claims extension of time and cost. Prepare one line on each.` },
            { md: md`**The obstacle as the way.** Use the eight weeks: complete punch-list items and pre-commissioning tests so energisation is fast when the bay is ready.` },
          ],
          result: md`Tomorrow you say: "The bay is the critical path and outside our contract. I have requested a confirmed date from the transmission department in writing; meanwhile we are using the time to finish pre-commissioning so energisation takes days, not weeks. Risk: a second slip and a contractor claim; here is how we will handle each." Calm, factual, and every sentence is about something you control.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "A Socratic exchange in a diwaniya",
          given: md`An older acquaintance says, with confidence: "Electric cars will never work in Kuwait. The heat kills the batteries." You want to test the claim without embarrassing him.`,
          steps: [
            { md: md`**Restate fairly first.** "So the worry is that summer heat damages the batteries faster than in cooler countries?" He agrees. You have shown you listened.` },
            { md: md`**Ask for the definition.** "When you say never work, do you mean they break down, or that the range drops, or that they cost too much to keep?" He says the range drops and batteries wear out.` },
            { md: md`**Draw a consequence.** "If heat were the main problem, we would expect hot places with many electric cars to have serious trouble. Do you know how they do in other hot Gulf countries or in Arizona?" He is not sure.` },
            { md: md`**Offer a counterexample gently, as a question.** "Many newer cars cool the battery actively. Would that change the picture, or is it still too much?"` },
            { md: md`**Land on a better claim together.** "So maybe heat shortens battery life and needs good cooling, which is a cost question rather than a never." Leave him the last word.` },
          ],
          result: md`You never said "you are wrong". You asked four questions and ended with a refined, more accurate claim that he co-owns. That is the elenchus used with adab: the aim is a better idea in the room, not a winner. (Notice also Socratic ignorance in your own position: you did not claim a number you do not know.)`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using it at work and at home",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Stoic means suppressed.** Lowercase "stoic" (no emotion shown) is not Stoicism. The Stoics wanted good judgement about emotions, not a blank face. Bottling anger is not the goal.
- **Control as an excuse.** "Not in my control" is the start of the analysis, not the end. Ask what you can influence before you let go.
- **Cross-examining elders.** A rapid string of "what do you mean?" to an older man in a diwaniya reads as disrespect. Restate first, ask one or two questions, and let him refine his own view.
- **Quote-dropping.** Posting Marcus Aurelius quotes without living them is the easiest way to sound pretentious. Use the idea; mention the name only if asked.
- **Misquoting.** "I know that I know nothing" is not in Plato in that form. Many "Stoic quotes" online are invented; check before you quote.`,
        },
        {
          kind: "checklist",
          title: "Before a hard meeting (five minutes)",
          items: [
            "Write the facts without adjectives.",
            "Split them: fully mine, partly mine (influence), not mine.",
            "Name the judgement you are adding, and one alternative judgement.",
            "List the three worst questions and one-line answers (premeditatio).",
            "Prepare two open questions to test the main claim you expect to hear.",
            "Decide what you will say you do not know, and by when you will find out.",
          ],
        },
        { kind: "scenario", scenario: "pl10-s1" },
        {
          kind: "question",
          question: {
            id: "pl10-l01-p1",
            type: "short",
            prompt: md`At a progress meeting, the contractor's project manager says: "The delay is entirely the ministry's fault; your approvals are too slow, so we will claim the time and the cost." Your director looks at you. Write what you would say (about 80 to 120 words), using the dichotomy of control and at least two Socratic questions.`,
            rubric: [
              "Stays calm and factual; no counter-accusation or defensive adjectives.",
              "Separates what the ministry controls (its approvals, response times) from what it does not, and commits to an action on the first.",
              "Asks at least two genuine, open Socratic questions (definition, evidence, consequence) rather than leading or sarcastic ones.",
              "Moves the discussion to evidence: dates of submissions and approvals against the contract's review periods.",
              "Ends with a concrete next step and owner, and admits plainly anything not yet known.",
            ],
            modelAnswer: md`"Thank you, that is useful to hear directly. Let us separate two things. Our approval times are within our control, and if we have been late I want to fix that this week. To do that well, can you help me with two points? First, which specific submissions do you mean, and on what dates did you send them? Second, against the review period in the contract, how many days late was each response? If we put those dates side by side, we will know which delays are ours and which are not, and any claim can follow the contract. I do not have the full log in front of me today; I will send ours by Thursday, and could you send yours by the same day?"`,
            explanation: md`A good answer turns an accusation into a dated comparison. It owns what the ministry controls, uses questions to get to evidence, and does not argue about blame before the facts exist.`,
            concepts: ["pl10.dichotomy-of-control", "pl10.socratic-method", "pl10.socratic-ignorance"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl10-r1", "pl10-r2"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl10-l01-q1",
      type: "mcq",
      prompt: "According to Epictetus, which of these is \"up to us\"?",
      options: ["Our reputation", "Our health", "Our judgement about an event", "Our job title"],
      answer: 2,
      explanation: md`*Enchiridion* 1 lists opinion, intention, desire and aversion as up to us; body, property, reputation and office are not.`,
      concepts: ["pl10.dichotomy-of-control"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl10-l01-q2",
      type: "multi",
      prompt: "Which statements about the evidence for Stoic ideas are accurate? (Select all that apply.)",
      options: [
        "Ellis and Beck named Stoic philosophy among the roots of cognitive therapies.",
        "Large randomised trials have proven Stoicism cures anxiety.",
        "The cognitive model (interpretation shapes emotion) behind CBT has strong evidence.",
        "The pre-mortem and mental contrasting are modern, studied relatives of premeditatio malorum.",
      ],
      answer: [0, 2, 3],
      explanation: md`The support is indirect: CBT's model is well supported, and its founders cited Epictetus. There are no large trials proving Stoicism itself as a treatment.`,
      concepts: ["pl10.judgements-not-events", "pl10.premeditatio-malorum"],
      difficulty: 2,
    },
    {
      id: "pl10-l01-q3",
      type: "mcq",
      prompt: "What does Socrates actually claim in Plato's Apology (21d)?",
      options: [
        "\"I know that I know nothing.\"",
        "That he is wiser only because he does not think he knows what he does not know.",
        "That nothing can be known by anyone.",
        "That the oracle at Delphi was wrong.",
      ],
      answer: 1,
      explanation: md`The famous "I know that I know nothing" is a later compression. The Apology's point is narrower: awareness of the limits of one's knowledge.`,
      concepts: ["pl10.socratic-ignorance"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl10-l01-q4",
      type: "order",
      prompt: "Put one Socratic loop in order.",
      items: ["Restate the claim fairly", "Ask what a key word means", "Ask what follows if it is true", "Offer a counterexample as a question", "Reach a refined claim or admit aporia"],
      explanation: md`Fair restatement, definition, consequence, counterexample, refinement. Skipping the restatement makes the rest feel like an attack.`,
      concepts: ["pl10.socratic-method"],
      difficulty: 1,
    },
    {
      id: "pl10-l01-q5",
      type: "decision",
      prompt: md`A senior official at a family occasion says confidently that "all renewable projects in the region have failed". You disagree. What do you do?`,
      options: [
        { text: "List the projects that have succeeded, one by one, to correct him.", score: 0.3, feedback: "Accurate, perhaps, but in public and to an elder it reads as a correction. He is likely to dig in." },
        { text: "Restate his worry, ask what he means by failed, and ask gently whether he knows how a specific plant has performed; leave him room to refine.", score: 1, feedback: "Socratic and respectful: he does the discovering, and the claim gets better without anyone losing face." },
        { text: "Say nothing and change the subject.", score: 0.5, feedback: "Polite and sometimes wise, but you lose a chance to improve the conversation when one or two questions would do it gently." },
      ],
      explanation: md`The elenchus with adab: restate, ask for a definition, offer a counterexample as a question, and let the other person own the refined claim.`,
      concepts: ["pl10.socratic-method"],
      difficulty: 2,
    },
    {
      id: "pl10-l01-q6",
      type: "mcq",
      prompt: "Irvine's \"trichotomy of control\" adds which category?",
      options: [
        "Things controlled by fate",
        "Things we partly influence, where we set internal goals rather than outcome goals",
        "Things controlled by other people",
        "Things that do not matter",
      ],
      answer: 1,
      explanation: md`For partly controllable things (a tender result, a promotion), Irvine suggests aiming at what is yours: preparing well, presenting well.`,
      concepts: ["pl10.dichotomy-of-control"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl10-l01-f1", front: "Dichotomy of control (Epictetus, Enchiridion 1)", back: "Some things are up to us (judgements, intentions, desires, aversions); others are not (body, property, reputation, office).", concepts: ["pl10.dichotomy-of-control"] },
    { id: "pl10-l01-f2", front: "Enchiridion 5", back: "We are disturbed not by things but by our judgements about things. Ancestor of the cognitive model in CBT.", concepts: ["pl10.judgements-not-events"] },
    { id: "pl10-l01-f3", front: "Meditations 5.20", back: "\"The impediment to action advances action. What stands in the way becomes the way.\" (Marcus Aurelius, Hays translation)", concepts: ["pl10.obstacle-is-the-way"] },
    { id: "pl10-l01-f4", front: "Premeditatio malorum", back: "Rehearse in advance what could go wrong (Cicero, Tusculan Disputations 3; Seneca). Modern cousin: Klein's pre-mortem.", concepts: ["pl10.premeditatio-malorum"] },
    { id: "pl10-l01-f5", front: "Three Roman Stoics you can read", back: "Seneca (adviser to Nero), Epictetus (former slave, teacher), Marcus Aurelius (emperor 161 to 180 CE).", concepts: ["pl10.dichotomy-of-control"] },
    { id: "pl10-l01-f6", front: "Elenchus", back: "Socratic examination: definition, consequence, counterexample, until the claim is refined or ends in aporia (honest impasse).", concepts: ["pl10.socratic-method"] },
    { id: "pl10-l01-f7", front: "\"I know that I know nothing\"", back: "A later compression. Apology 21d: Socrates is wiser only in not thinking he knows what he does not know.", concepts: ["pl10.socratic-ignorance"] },
    { id: "pl10-l01-f8", front: "The Socratic problem", back: "Socrates wrote nothing; we know him through Plato and Xenophon, so which views are his is disputed.", concepts: ["pl10.socratic-method"] },
    { id: "pl10-l01-f9", front: "Trichotomy of control (Irvine, 2009)", back: "Fully in control, not in control, partly in control. For the third, set internal goals (prepare well), not outcome goals.", concepts: ["pl10.dichotomy-of-control"] },
    { id: "pl10-l01-f10", front: "Say it well: dichotomy of control", back: "\"I cannot control when the committee meets, but I can make our file the easiest one to approve.\"", concepts: ["pl10.dichotomy-of-control"] },
    { id: "pl10-l01-f11", front: "Why does the dichotomy of control improve results, not only mood?", back: "Worry about what you cannot change produces nothing; sorting first moves your attention and effort to the levers you actually have.", concepts: ["pl10.dichotomy-of-control"] },
    { id: "pl10-l01-f12", front: "When does \"the obstacle is the way\" (Marcus Aurelius) fail?", back: "When the obstacle is a real signal to stop, such as a failed safety test or a market that does not exist. Then reframing becomes denial.", concepts: ["pl10.obstacle-is-the-way"] },
    { id: "pl10-l01-f13", front: "Why was Socrates put on trial in Athens in 399 BCE?", back: "After Athens lost the Peloponnesian War to Sparta, a restored democracy saw his public questioning of powerful people as corrupting the young and impious.", concepts: ["pl10.socratic-method"] },
  ],
  scenarios: [
    {
      id: "pl10-s1",
      title: "The director is angry about the delay",
      context: md`Illustrative. It is 8:15 in the morning. Your director calls you in: the minister's office has asked why the PV plant's energisation has slipped, and he heard it from them, not from you. He is visibly annoyed.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`He says: "Why am I hearing about this from the minister's office? This makes our department look bad." What is your first move?`,
          choices: [
            { text: "Explain at length that the delay is the transmission department's fault, not yours.", next: "n2", score: 3, feedback: "Probably true, but blame first sounds defensive and does not answer his real complaint: he was surprised." },
            { text: "Acknowledge the surprise was your failure to inform him, apologise briefly, and give the facts in three sentences.", next: "n3", score: 10, feedback: "You own what was in your control (telling him) and separate it from what was not (the bay). His anger has nowhere to go." },
            { text: "Stay silent and let him finish, then leave to find the file.", next: "n2", score: 4, feedback: "Silence lets him calm down, but leaving without facts or ownership adds to the impression that you are not on top of it." },
          ],
        },
        n2: {
          md: md`He cuts you off: "I do not want excuses. What are we telling the minister by noon?"`,
          choices: [
            { text: "Offer a three-line note: the cause and its owner, what you are doing in the meantime, and the next confirmed date or when you will have one.", next: "n3", score: 8, feedback: "Recovered. A short written note is what he needs to answer upward." },
            { text: "Say you will need a few days to investigate.", score: 2, feedback: "Noon is noon. Socratic ignorance means saying precisely what you do not know, not delaying everything." },
          ],
        },
        n3: {
          md: md`He calms down and asks: "Fine. But will it slip again?" You do not know for sure.`,
          choices: [
            { text: "Promise it will not slip again.", score: 1, feedback: "A promise about something outside your control is a future credibility problem." },
            { text: "Say what you know and do not: the new date is a forecast from the transmission department; you have asked for written confirmation by Wednesday and will tell him the same day either way; meanwhile pre-commissioning continues so energisation is quick.", score: 10, feedback: "Calibrated, owned and dated. Dichotomy of control, premeditatio and Socratic honesty in one answer." },
            { text: "Say it is impossible to say.", score: 3, feedback: "True but unhelpful. Give him what is known, what is not, and when you will know more." },
          ],
        },
      },
      concepts: ["pl10.dichotomy-of-control", "pl10.premeditatio-malorum", "pl10.socratic-ignorance"],
    },
  ],
};

export default lesson;
