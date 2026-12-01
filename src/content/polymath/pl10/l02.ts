import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl10-l02",
  title: "The middle path and the right names: Aristotle and Confucius",
  summary:
    "Two ethical traditions that grew up independently at opposite ends of Asia and Europe, and agree on more than you would expect. From Aristotle: the golden mean, the mean relative to the person, practical wisdom, and virtue built by habit (plus a famous misquote). From Confucius: the rectification of names, and why calling things by their right name is where good government starts.",
  minutes: 45,
  takeaway:
    "Virtue is the right amount for this person and this situation, found by practical wisdom and built by habit; and nothing works until the key words mean one checkable thing.",
  apply:
    "This week, before one difficult conversation, write the two vices on either side (too little, too much) and decide where the right point is for that person. Then rewrite one line of your next status report so that every key word names a checkable milestone.",
  objectives: [
    "You can state the golden mean correctly, give three virtues with their two vices, and say where Aristotle says there is no mean.",
    "You can explain why the mean is relative to the person and the situation, using Aristotle's own example of the wrestler Milo.",
    "You can say which line about habit is Aristotle's and which is Will Durant's paraphrase.",
    "You can apply the rectification of names to a project status report so that every key word means one checkable thing.",
  ],
  concepts: [
    { id: "pl10.golden-mean", name: "Golden mean", description: "Aristotle (Nicomachean Ethics II.6): a virtue is a settled state of choosing the mean between two vices, one of excess and one of deficiency, relative to us, as a person of practical wisdom would determine it.", competency: "pl-philosophy", related: ["pl10.phronesis", "pl10.habituation"] },
    { id: "pl10.phronesis", name: "Practical wisdom (phronesis)", description: "The capacity to see what the situation requires and act on it well. For Aristotle it is what locates the mean in a particular case; no rule can replace it.", competency: "pl-philosophy", related: ["pl10.golden-mean"] },
    { id: "pl10.habituation", name: "Virtue by habit", description: "Aristotle (NE II.1): we become just by doing just acts and brave by doing brave acts. Character is trained by repeated action. \"We are what we repeatedly do\" is Will Durant's 1926 paraphrase.", competency: "pl-philosophy", related: ["pl10.golden-mean"] },
    { id: "pl10.rectification-of-names", name: "Rectification of names (zhengming)", description: "Confucius (Analects 13.3): if names are not correct, speech does not accord with reality and affairs cannot succeed. Make words match the things and roles they name.", competency: "pl-philosophy", related: ["pl10.golden-mean"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Aristotle on character, Confucius on words",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Most of your hard calls at work and in family life are not right against wrong but too much against too little: how direct to be with a minister, how much to push a contractor, how generous to be without being taken advantage of. Aristotle gives you a precise way to think about that. Confucius gives you a discipline that every project manager needs: when a report says "complete", it must mean one thing everyone can check.`,
        },
        {
          kind: "timeline",
          title: "Two traditions, far apart, at about the same time",
          events: [
            { year: -551, label: "Confucius born in the state of Lu", detail: "Traditional date; China is split into rival states under a weak Zhou king" },
            { year: -479, label: "Confucius dies", detail: "His disciples begin collecting his sayings (the Analects)" },
            { year: -475, label: "China's Warring States period begins", detail: "Conventional date; about 250 years of war between the large states" },
            { year: -399, label: "Socrates executed in Athens", detail: "Plato, his student, starts writing dialogues" },
            { year: -384, label: "Aristotle born in northern Greece" },
            { year: -335, label: "Aristotle founds the Lyceum in Athens", detail: "Where the lectures behind the Nicomachean Ethics were given" },
            { year: -323, label: "Alexander the Great dies", detail: "Aristotle leaves Athens; he dies the next year" },
            { year: -221, label: "The Qin state unifies China", detail: "The first emperor ends the Warring States" },
          ],
          caption: "Confucius died about a century before Aristotle was born. There was no contact between the two traditions: the parallels are independent discoveries.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Aristotle, and what was his Greece?",
          md: md`**Aristotle** (384 to 322 BCE) was born in Stagira in northern Greece, the son of a court doctor to the king of **Macedon**. At about seventeen he went to Athens and studied for some twenty years at **Plato's Academy**, the school Plato had founded after Socrates's death. Those were the years when Macedon, under King Philip II, was becoming the strongest power in Greece. Philip hired Aristotle to tutor his son, the future **Alexander the Great**, who would conquer the Persian Empire. Back in Athens, Aristotle founded his own school, the **Lyceum**, and wrote or lectured on almost everything: logic, biology, physics, politics, poetry and ethics. When Alexander died in 323 BCE, anti-Macedonian anger in Athens made him leave. For nearly two thousand years, in Europe and in the Islamic world, he was simply "the Philosopher" (in Arabic, المعلم الأول, the First Teacher).`,
        },
        {
          kind: "md",
          md: md`**Aristotle** (384 to 322 BCE) studied for about twenty years in Plato's Academy, tutored the young Alexander of Macedon and founded his own school, the Lyceum, in Athens. His ethics survives mainly in the *Nicomachean Ethics* (NE), probably edited from his lecture notes (the title may refer to his son Nicomachus). His question: what is the best life for a human being? His answer: **eudaimonia** (flourishing, often weakly translated "happiness"), which consists in activity in accordance with virtue over a whole life.

### 1. The golden mean

**Memorise:** "A virtue is the habit of choosing the mean between two vices, one of excess and one of deficiency."

**Origin:** NE Book II, chapter 6. The phrase "golden mean" is later (it echoes the Roman poet Horace's *aurea mediocritas*); Aristotle says simply "the mean" (*mesotes*).

**Why it holds:** most human goods are dose-dependent. A trait helps up to a point and then harms: confidence turns to arrogance, caution to paralysis. Virtue is hitting the dose that the situation calls for.

**Evidence:** *philosophical, with a modern echo.* Psychologists Adam Grant and Barry Schwartz (2011) reviewed many "too much of a good thing" inverted-U effects; Daniel Ames and Francis Flynn (2007) found that both low and high assertiveness were seen as leadership weaknesses, with the middle rated best. That is consistent with the mean, not a proof of Aristotle's ethics.

**Limits:** Aristotle himself says some actions and feelings have no mean: adultery, theft and murder, and spite, shamelessness and envy, are bad in themselves, not in excess. And the mean is not the midpoint; for some virtues it sits closer to one extreme (courage is nearer rashness than cowardice).

**Example:** see the table below.

**Say it well:** "I want to be firm with the contractor, not harsh; there is a line between holding them to the contract and making them defensive."

| Domain | Deficiency | Mean (virtue) | Excess |
|---|---|---|---|
| Facing danger | Cowardice | **Courage** | Rashness |
| Pleasures | Insensibility | **Temperance** | Self-indulgence |
| Giving money | Meanness | **Liberality** | Prodigality |
| Anger | Inirascibility (never angry when you should be) | **Good temper** | Irascibility |
| Telling the truth about yourself | Mock modesty | **Truthfulness** | Boastfulness |
| Humour | Boorishness | **Wit** | Buffoonery |
| At work: directness | Vagueness, silence | **Candour with tact** | Bluntness that wounds |
| At work: control of a project | Neglect | **Close oversight** | Micromanagement |

The first six rows are Aristotle's (NE II.7, in standard translation); the last two are modern applications.`,
        },
        {
          kind: "explain",
          prompt: "Why is the golden mean not the same as a compromise between two options, and why does courage sit closer to rashness than to cowardice?",
          answer: "The mean is excellence at the right dose of one trait, not halfway between a good option and a bad one; splitting the difference between honesty and a lie is not a virtue. The two vices are too little and too much of the same thing (confidence in the face of danger). Where the right dose lies depends on what the situation needs, and a brave act usually requires more confidence than a timid person feels, so the target is nearer the excess than the deficiency. The mean is a point to find, not a midpoint to compute.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Milo and Horace?",
          md: md`**Milo of Croton** was the most famous athlete of the ancient Greek world, a wrestler of the late sixth century BCE from Croton, a Greek colony in southern Italy. Ancient sources credit him with many victories at the Olympic Games and other festivals and tell stories about his appetite and strength, such as carrying a calf every day until it was a bull; treat those stories as legend. By Aristotle's time, two centuries later, "Milo" was simply the name everyone knew for a champion, so his audience instantly understood that a champion's diet differs from a beginner's. **Horace** (65 to 8 BCE) was a Roman poet under the first emperor, Augustus; his phrase *aurea mediocritas*, the "golden mean", praised a life between poverty and luxury, and that is where the English label comes from.`,
        },
        {
          kind: "md",
          md: md`### 2. The mean relative to us, and practical wisdom

**Memorise:** "The mean is not the arithmetic middle; it is what is right for this person in this situation, as a wise person would judge."

**Origin:** NE II.6. Aristotle's example: if ten pounds of food is too much and two too little, the trainer will not prescribe six to everyone; six may be too little for **Milo** (a famous wrestler) and too much for a beginner. The capacity that finds the right amount is **phronesis**, practical wisdom (NE Book VI).

**Why it holds:** situations differ in stakes, people and timing, so any fixed rule will be wrong somewhere. Aristotle says virtue is feeling and acting "at the right times, about the right things, towards the right people, for the right end and in the right way".

**Evidence:** *conceptual.* It explains why rules of thumb break down; it also explains why it is hard to teach directly.

**Limits:** "it depends" can become an excuse for anything. Phronesis is trained by experience, examples and reflection, not claimed.

**Example:** the right amount of directness with a minister, a contractor and a close colleague is three different amounts.

**Say it well:** "There is no single right level of pushback; with the minister I lead with the decision needed, with the contractor I lead with the clause."

### 3. Virtue by habit

**Memorise:** "We become just by doing just acts, temperate by doing temperate acts, brave by doing brave acts" (NE II.1).

**Origin:** Aristotle, NE II.1. **Misquoted:** "We are what we repeatedly do. Excellence, then, is not an act, but a habit" is the American writer **Will Durant**'s summary of Aristotle in *The Story of Philosophy* (1926), not Aristotle's words.

**Why it holds:** repeated action builds dispositions, so that doing the right thing becomes easier and eventually pleasant. You cannot become patient by reading about patience.

**Evidence:** *solid as a general principle.* Habit research in psychology (for example Wendy Wood's work) shows that repeated behaviour in stable contexts becomes automatic. It does not settle Aristotle's further claims about virtue.

**Limits:** habits can also train vices; and repeated action without reflection can produce routine without judgement.

**Example:** a habit of sending a three-line update every Thursday makes you reliable whether or not you feel organised.

**Say it well:** "Aristotle's point, roughly, is that you become decisive by making decisions, not by waiting to feel decisive."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Will Durant and the modern researchers?",
          md: md`**Will Durant** (1885 to 1981) was an American writer and teacher, not an academic philosopher. His *The Story of Philosophy* (1926) became a huge bestseller in the United States at a time when many working people wanted self-education, and with his wife Ariel he later wrote the eleven-volume *Story of Civilization*. His summaries were so readable that his words are now often quoted as if they were Aristotle's. The other names are modern research psychologists at American universities: **Adam Grant** and **Barry Schwartz** (who reviewed "too much of a good thing" effects), **Daniel Ames** and **Francis Flynn** (who studied how colleagues rate assertive leaders), and **Wendy Wood** (who studies habits). Their work tests ideas that look like Aristotle's; it does not prove his ethics.`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "Too much of a good thing (illustrative shape)",
          xKey: "level",
          xLabel: "Assertiveness (1 = very passive, 7 = very forceful)",
          yLabel: "Seen as effective (illustrative)",
          series: [{ key: "effect", label: "Perceived effectiveness" }],
          data: [
            { level: 1, effect: 30 },
            { level: 2, effect: 48 },
            { level: 3, effect: 66 },
            { level: 4, effect: 74 },
            { level: 5, effect: 66 },
            { level: 6, effect: 46 },
            { level: 7, effect: 26 },
          ],
          caption: "The inverted-U shape reported for assertiveness and leadership (Ames and Flynn, 2007). Values are illustrative, not the study's data. Where the peak sits depends on the person and the setting: the mean relative to us.",
        },
        {
          kind: "explain",
          prompt: "Aristotle says we become brave by doing brave acts. Why can you not become patient or decisive just by understanding what patience or decisiveness is?",
          answer: "For Aristotle a virtue is a settled disposition, a trained tendency to feel and act in a certain way, not a piece of knowledge. Dispositions are built by repetition: each time you act patiently it becomes a little easier and more natural, until it is part of your character. Understanding helps you aim, but without practice the old habit wins under pressure. That is also why habits can train vices just as well.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Confucius, and what was China like in his time?",
          md: md`**Confucius** (Kong Qiu, or Master Kong; traditionally 551 to 479 BCE) lived in the small state of **Lu**, in what is now Shandong in eastern China. China was not one country. The **Zhou** kings still reigned in name, but real power had passed to rival states whose lords fought, made alliances and overthrew one another; this is the **Spring and Autumn** period. Confucius, from a family of minor nobility, served briefly as an official, then travelled for years from court to court looking for a ruler who would govern by virtue and proper ritual rather than force. He taught many students, and after his death they collected his sayings as the *Analects*. Soon afterwards the conflicts grew into the **Warring States** period (about 475 to 221 BCE), and from the Han dynasty (second century BCE) his teaching became the basis of Chinese state education for about two thousand years.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Zilu and Zisi, and what was Wei?",
          md: md`**Zilu** (Zhong You) was one of Confucius's oldest and best-known disciples: brave, blunt and impatient, often teased by the Master in the *Analects* for acting before thinking. So his question in 13.3 is practical, almost impatient: what would you do first if you ran a government? **Wei** was a neighbouring state to Lu, whose ruling family was at the time caught in a bitter succession dispute between a father and son, which makes Confucius's answer about correct names and roles pointed rather than abstract (as traditional commentators read it). **Zisi** was Confucius's grandson, traditionally credited with the *Zhongyong*, a short text that later became one of the four core books of Confucian education.`,
        },
        {
          kind: "md",
          md: md`### 4. The rectification of names (zhengming)

**Memorise:** "If names are not correct, speech does not match reality, and nothing can be accomplished."

**Origin:** **Confucius** (Kong Qiu, traditionally 551 to 479 BCE), whose sayings were collected by his followers as the *Analects*. In *Analects* 13.3 a disciple, Zilu, asks what the Master would do first if he were given the government of the state of Wei. The answer: "rectify names". The chain in the text runs: names not correct, then language not in accord with the truth of things, then affairs fail, then rites and music do not flourish, then punishments miss their mark, then the people do not know where to put hand or foot. In *Analects* 12.11, he says good government is when "the ruler is a ruler, the minister a minister, the father a father, the son a son": each role lives up to its name.

**Why it holds:** coordination runs on shared words. When "approved", "complete" or "manager" mean different things to different people, decisions are made on false pictures and responsibility leaks away.

**Evidence:** *strong in practice, as an idea.* Engineering and safety disciplines enforce it through definitions sections in contracts, standard terminology and checklists; the idea that ambiguity causes failure is well documented in incident reports. It is not a single tested hypothesis.

**Limits:** rectifying names is not renaming a problem to make it sound better (that is the opposite). And over-precision in a friendly conversation is pedantry.

**Example:** in a status report, "the plant is complete" might mean mechanically complete, energised, or in commercial operation. Those are months apart.

**Say it well:** "Before we argue, can we agree what we mean by complete? I think we are using the word for two different milestones."

A related Confucian text, the *Zhongyong* (*Doctrine of the Mean*, traditionally attributed to Confucius's grandson Zisi), also praises balance and constancy; it is a parallel to Aristotle, developed independently.`,
        },
        {
          kind: "explain",
          prompt: "Why does Confucius put correcting names before everything else in government, and what does that have to do with a project report saying 'complete'?",
          answer: "Every decision and every assignment of responsibility is made through words. If a word like 'complete' or 'minister' means different things to different people, they act on different pictures of reality, so plans fail and nobody is clearly accountable. Fixing the names first makes the later steps possible. In a report, 'complete' can mean mechanical completion, energisation or commercial operation, months apart, so the reader may approve or relax at the wrong moment.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before you quote it as a hadith",
          md: md`The saying خير الأمور أوسطها ("the best of matters is the middle one") is widely quoted in Arabic as a parallel to the golden mean. Its attribution as a saying of the Prophet is, to my knowledge, judged weak or not established by hadith scholars, though the idea of moderation (الوسطية) is strongly grounded in the Qur'an (for example 2:143, أمة وسطا). Check the grading with a reliable scholar or hadith reference before attributing it, and otherwise present it simply as a well-known Arabic saying.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Finding the mean, fixing the names",
      blocks: [
        {
          kind: "worked",
          mode: "faded",
          title: "Milo's dinner: why the mean is not the midpoint",
          given: md`Aristotle's example (NE II.6): 10 units of food is too much and 2 is too little for a person in training. A trainer who split the difference would prescribe the arithmetic mean to everyone.`,
          steps: [
            { md: md`Arithmetic mean: $(10 + 2)/2$.` },
            { md: md`$= 6$ units.`, hidden: true, check: { prompt: "Arithmetic mean of 10 and 2 (units)", answer: 6, tolerance: { abs: 0 } } },
            { md: md`Now suppose (illustrative) that for Milo, a champion wrestler, the right amount is 8, and for a beginner it is 4. How far is the arithmetic mean from Milo's mean?` },
            { md: md`$8 - 6 = 2$ units too little for Milo; and $6 - 4 = 2$ too much for the beginner.`, hidden: true, check: { prompt: "Gap between the arithmetic mean and Milo's right amount (units)", answer: 2, tolerance: { abs: 0 } } },
          ],
          result: md`The arithmetic mean is wrong for both of them. "The mean relative to us" means the target moves with the person and the situation, which is why Aristotle needs practical wisdom, not a formula.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Three audiences, three means",
          given: md`Illustrative: you have found that a contractor's revised schedule hides a three-week slip in transformer delivery. You need to raise it with (a) the undersecretary, (b) the contractor's project manager, (c) a peer engineer in your department.`,
          steps: [
            { md: md`**Name the two vices.** Deficiency: vagueness, burying it in a long report, waiting. Excess: alarm, blame, raising it in front of others to score a point.` },
            { md: md`**Undersecretary (high stakes, little time).** The mean leans to brevity and a decision: "Transformer delivery has slipped about three weeks; energisation moves to [date] unless we approve [option]. I recommend [option]." No technical detail unless asked.` },
            { md: md`**Contractor (contractual relationship).** The mean leans to firmness and the contract: "Your revised programme moves transformer delivery three weeks without a notice under the contract. Please submit the delay notice and a recovery plan by [date]." Firm, not hostile.` },
            { md: md`**Peer (trust, learning).** The mean leans to openness: "Can you check my reading of this schedule? I think the transformer has slipped; tell me if I am missing something."` },
            { md: md`**Check against the virtue.** In each case you were truthful (no mock modesty, no exaggeration) and candid with tact. The amount of directness changed; the honesty did not.` },
          ],
          result: md`One fact, three different right amounts of directness, all inside the same virtue. That is the mean relative to us, located by practical wisdom about the person and the stakes.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Rectifying the names in a status report",
          given: md`Illustrative status line from a monthly report: "Plant 95 % complete. Grid connection approved. Handover soon."`,
          steps: [
            { md: md`**Find the words that could mean two things.** "Complete" (construction progress? mechanical completion?), "approved" (approved in principle? approved with a date? approved by whom?), "soon" (no date).` },
            { md: md`**Give each word one checkable meaning.** Use the project's defined milestones: mechanical completion, energisation, reliability run, commercial operation date (COD), provisional acceptance.` },
            { md: md`**Rewrite.** "Construction progress 95 % by weighted schedule; mechanical completion forecast 15 March. Transmission department approved the connection in principle on 2 February; energisation date not yet confirmed. Provisional acceptance forecast May, subject to the reliability run."` },
            { md: md`**Check the roles (Analects 12.11).** Who owns each next step? Add an owner to each line: the contractor for mechanical completion, the transmission department for the energisation date, you for the acceptance committee.` },
          ],
          result: md`The original line sounded better and meant less. The rectified line is longer by one sentence and can be checked by anyone. That is Confucius's point applied to a project: correct names first, then decisions and responsibility follow.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Moderation without mediocrity",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The mean as compromise.** Splitting the difference between a good and a bad option is not the mean. The mean is excellence at the right dose, not lukewarmness.
- **The mean as midpoint.** Courage is closer to rashness than to cowardice; generosity in a Kuwaiti setting sits closer to giving than to holding back. Find the point, not the middle.
- **No mean for some things.** You do not look for the right amount of lying in a ministerial brief.
- **Rectification as spin.** Renaming a "delay" a "re-baselining" is the opposite of Confucius. The right name is the one that matches reality.
- **The Durant misquote.** If you quote "we are what we repeatedly do", attribute it as "Durant summarising Aristotle".`,
        },
        {
          kind: "checklist",
          title: "Finding the mean in a decision",
          items: [
            "Name the virtue at stake (candour, firmness, generosity, caution).",
            "Name both vices: what too little and too much would look like here.",
            "Ask who the person is and what the stakes are: the mean is relative to them.",
            "Ask how someone you consider wise would handle it (Aristotle's test).",
            "Check that no key word in what you will say or write can mean two things.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl10-l02-p1",
            type: "short",
            prompt: md`Your cousin, who runs a family trading business, asks you at a family gathering: "You are the educated one. Should I be tougher with my staff? They take advantage." Write what you would say (about 80 to 120 words), using the golden mean and, if helpful, one point about naming things clearly. Do not lecture; make it sound like a conversation.`,
            rubric: [
              "Frames the answer as finding the right amount between two named vices (too soft, too harsh), not as tougher versus softer.",
              "Makes the mean relative to the person or situation (different staff, different issues), not a fixed rule.",
              "Gives one concrete, practical step (for example clear expectations, consistent follow-up).",
              "Uses a clarity or rectification point naturally (define what \"taking advantage\" means, what is expected).",
              "Tone is warm, modest and conversational; names Aristotle at most once, lightly, or not at all.",
            ],
            modelAnswer: md`"Honestly, I do not think the question is tougher or softer. There is a too-soft, where people stop taking you seriously, and a too-harsh, where good people leave or hide problems from you. The right point is somewhere between, and it is not the same for everyone: a new hire needs more checking than someone who has been with you ten years. Maybe start with what 'taking advantage' actually means: late arrivals, unfinished orders, cash? Write down what you expect on each, tell them once clearly, and then follow up every time, calmly. Consistency usually does more than toughness. Aristotle had a line about this, that virtue is the right amount, not the middle amount."`,
            explanation: md`A strong answer replaces the binary with two vices and a target, makes it depend on the person, gets specific about what the words mean, and stays humble.`,
            concepts: ["pl10.golden-mean", "pl10.phronesis", "pl10.rectification-of-names"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl10-r3", "pl10-r4"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl10-l02-q1",
      type: "mcq",
      prompt: "In Aristotle's scheme, courage is the mean between which two vices?",
      options: ["Fear and anger", "Cowardice and rashness", "Weakness and strength", "Prudence and boldness"],
      answer: 1,
      explanation: md`Cowardice is the deficiency of confidence (excess of fear) and rashness the excess of confidence. Courage is the mean.`,
      concepts: ["pl10.golden-mean"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl10-l02-q2",
      type: "multi",
      prompt: "According to Aristotle, which have NO mean (they are bad in themselves)? (Select all that apply.)",
      options: ["Theft", "Anger", "Envy", "Spending money", "Murder"],
      answer: [0, 2, 4],
      explanation: md`NE II.6 names adultery, theft and murder, and spite, shamelessness and envy, as having no mean. Anger and spending have virtuous means (good temper, liberality).`,
      concepts: ["pl10.golden-mean"],
      difficulty: 2,
    },
    {
      id: "pl10-l02-q3",
      type: "mcq",
      prompt: "\"We are what we repeatedly do. Excellence, then, is not an act, but a habit.\" Who wrote these words?",
      options: ["Aristotle, Nicomachean Ethics", "Confucius, Analects", "Will Durant, summarising Aristotle (1926)", "Marcus Aurelius, Meditations"],
      answer: 2,
      explanation: md`It is Durant's paraphrase in *The Story of Philosophy*. Aristotle's own line is "we become just by doing just acts" (NE II.1).`,
      concepts: ["pl10.habituation"],
      difficulty: 1,
    },
    {
      id: "pl10-l02-q4",
      type: "mcq",
      prompt: "Why does Aristotle mention the wrestler Milo?",
      options: [
        "To show that athletes are more virtuous",
        "To show that the mean is relative to the person, not the arithmetic midpoint",
        "To argue that eating less is always better",
        "To praise Greek sport",
      ],
      answer: 1,
      explanation: md`If 10 is too much and 2 too little, 6 is not right for everyone: too little for Milo, too much for a beginner.`,
      concepts: ["pl10.golden-mean", "pl10.phronesis"],
      difficulty: 1,
    },
    {
      id: "pl10-l02-q5",
      type: "order",
      prompt: "Order the chain in Analects 13.3, from the first failure to the last.",
      items: [
        "Names are not correct",
        "Language does not accord with the truth of things",
        "Affairs cannot be carried on to success",
        "Rites and music do not flourish",
        "Punishments miss their mark",
        "The people do not know where to put hand or foot",
      ],
      explanation: md`Confucius traces social disorder back to words that no longer match reality.`,
      concepts: ["pl10.rectification-of-names"],
      difficulty: 2,
    },
    {
      id: "pl10-l02-q6",
      type: "decision",
      prompt: md`A colleague proposes renaming a three-month delay in the monthly report as "schedule optimisation to align with grid readiness". Applying the rectification of names, what do you say?`,
      options: [
        { text: "Agree; it is more positive and technically true.", score: 0, feedback: "This is the reverse of rectifying names: the label hides the thing." },
        { text: "Suggest calling it a three-month delay, stating the cause (grid readiness) and the new date in the same line.", score: 1, feedback: "Right name, cause and date: the reader can act on it." },
        { text: "Leave it out of this month's report and explain next month.", score: 0.1, feedback: "Omission is worse: the people who need the information do not get it." },
      ],
      explanation: md`A correct name matches reality. You can add context (the cause) without disguising the fact.`,
      concepts: ["pl10.rectification-of-names"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl10-l02-f1", front: "Golden mean (NE II.6)", back: "Virtue is a settled state of choosing the mean between a vice of excess and a vice of deficiency, relative to us, as a wise person would.", concepts: ["pl10.golden-mean"] },
    { id: "pl10-l02-f2", front: "Aristotle: courage is the mean between which two vices?", back: "Cowardice (deficiency) and rashness (excess). Courage sits closer to rashness.", concepts: ["pl10.golden-mean"] },
    { id: "pl10-l02-f3", front: "Aristotle: three actions that have no mean", back: "Adultery, theft, murder. Bad in themselves, not bad in excess.", concepts: ["pl10.golden-mean"] },
    { id: "pl10-l02-f4", front: "Milo the wrestler", back: "10 too much, 2 too little, yet 6 is not right for all: the mean is relative to the person.", concepts: ["pl10.golden-mean", "pl10.phronesis"] },
    { id: "pl10-l02-f5", front: "Phronesis", back: "Practical wisdom: seeing what the particular situation requires and acting on it. It locates the mean.", concepts: ["pl10.phronesis"] },
    { id: "pl10-l02-f6", front: "NE II.1 on habit", back: "We become just by doing just acts, temperate by temperate acts, brave by brave acts.", concepts: ["pl10.habituation"] },
    { id: "pl10-l02-f7", front: "\"We are what we repeatedly do\"", back: "Will Durant, The Story of Philosophy (1926), summarising Aristotle. Not Aristotle's words.", concepts: ["pl10.habituation"] },
    { id: "pl10-l02-f8", front: "Rectification of names (Analects 13.3)", back: "If names are not correct, speech does not accord with reality and affairs fail. Make words match things and roles.", concepts: ["pl10.rectification-of-names"] },
    { id: "pl10-l02-f9", front: "Analects 12.11", back: "Good government: the ruler is a ruler, the minister a minister, the father a father, the son a son.", concepts: ["pl10.rectification-of-names"] },
    { id: "pl10-l02-f11", front: "Aristotle: liberality (generosity with money) is the mean between which two vices?", back: "Meanness (giving too little) and prodigality (giving too much).", concepts: ["pl10.golden-mean"] },
    { id: "pl10-l02-f12", front: "Aristotle: three feelings that have no mean", back: "Spite, shamelessness, envy. Bad in themselves.", concepts: ["pl10.golden-mean"] },
    { id: "pl10-l02-f13", front: "When does \"it depends on the situation\" (the mean relative to us) go wrong?", back: "When it becomes an excuse for anything. Phronesis is trained by experience and reflection, and some acts (lying in a brief) have no right amount.", concepts: ["pl10.phronesis", "pl10.golden-mean"] },
    { id: "pl10-l02-f14", front: "Confucius's China: what was the political situation?", back: "No unified state: rival states under a powerless Zhou king, sliding towards the Warring States period. Confucius sought a ruler who would govern by virtue.", concepts: ["pl10.rectification-of-names"] },
    { id: "pl10-l02-f10", front: "Say it well: the mean", back: "\"I want to be firm with the contractor, not harsh; there is a line between holding them to the contract and making them defensive.\"", concepts: ["pl10.golden-mean"] },
  ],
};

export default lesson;
