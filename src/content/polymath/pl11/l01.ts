import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl11-l01",
  title: "Story first, name second: bringing an idea into a conversation",
  summary:
    "Why named ideas so often fall flat in conversation, and how to bring them in so they land: five ideas about how listeners understand and remember (the curse of knowledge, Grice's maxims, narrative transportation, the concreteness effect and the information gap), and one method built on them: story, mechanism, name, so what, caveat.",
  minutes: 45,
  takeaway:
    "Lead with a story or a puzzle and the mechanism in plain words; the idea's name comes late, lightly or not at all, followed by what it means and its limit.",
  apply:
    "In one meeting this week, bring in one idea from the track with the five moves (story, mechanism, name, so what, caveat), saying the name last or not at all. Afterwards, write one line on how the room reacted and one thing you would change.",
  objectives: [
    "You can explain why naming a theory first usually makes a point weaker, using the curse of knowledge and Grice's maxims.",
    "You can bring any idea from the track into a conversation with the five-step method: story, mechanism, name, so what, caveat.",
    "You can rewrite a lecture-style contribution into a short, concrete one in under a minute.",
    "You can tell when not to use a named idea at all.",
  ],
  concepts: [
    { id: "pl11.story-first", name: "Story first, name second", description: "Lead with a concrete case or question the listener already cares about, explain the mechanism in plain words, and only then (optionally) give the idea's name, followed by what it means for the decision and its limit.", competency: "pl-thinking", related: ["pl11.curse-of-knowledge", "pl11.grice-maxims", "pl11.narrative-transportation"] },
    { id: "pl11.curse-of-knowledge", name: "Curse of knowledge", description: "Once you know something it is hard to imagine not knowing it, so experts explain too little, too abstractly and too fast (Camerer, Loewenstein and Weber, 1989).", competency: "pl-psychology", related: ["pl11.story-first"] },
    { id: "pl11.grice-maxims", name: "Grice's cooperative principle and maxims", description: "Listeners assume you are cooperating: saying as much as needed and no more (quantity), what you have evidence for (quality), what is relevant (relation), clearly (manner). Breaking a maxim sends a message of its own.", competency: "pl-thinking", related: ["pl11.story-first"] },
    { id: "pl11.narrative-transportation", name: "Narrative transportation", description: "People absorbed in a story counter-argue less and shift beliefs toward it (Green and Brock, 2000). Powerful, and therefore to be followed by honest numbers.", competency: "pl-psychology", related: ["pl11.story-first", "pl11.concreteness"] },
    { id: "pl11.concreteness", name: "Concreteness effect", description: "Concrete, picturable words and examples are understood and remembered better than abstract ones; Paivio's dual coding theory explains it as two memory traces, one verbal and one visual.", competency: "pl-psychology", related: ["pl11.narrative-transportation"] },
    { id: "pl11.information-gap", name: "Information-gap theory of curiosity", description: "Curiosity arises when people notice a specific gap between what they know and what they want to know (Loewenstein, 1994); a good puzzle opens the gap that your idea then closes.", competency: "pl-psychology", related: ["pl11.story-first"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why named ideas fall flat, and five ideas that explain it",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You have spent ten modules collecting ideas. Their value now depends on one moment: the few seconds in a ministry meeting, a diwaniya or an investor call when one of them would actually help. Said badly ("as Pareto showed in 1896..."), it sounds like showing off and the room stops listening. Said well, it sounds like good judgement and people remember it, and you. This lesson is about that moment.`,
        },
        {
          kind: "md",
          md: md`### The problem in one sentence

A named idea is a **compression**: "Goodhart's law" stands for a story, a mechanism and a warning. To you, after studying it, the name unpacks instantly. To the listener it is an unfamiliar label that asks them to trust you. Five ideas explain why, and what to do instead.`,
        },
        {
          kind: "timeline",
          title: "Where the five ideas come from",
          events: [
            { year: 1967, label: "Grice's lectures on conversation at Harvard", detail: md`Published in 1975 as "Logic and Conversation".` },
            { year: 1971, label: "Paivio's dual coding theory", detail: md`Why concrete words are remembered better.` },
            { year: 1989, label: "Camerer, Loewenstein and Weber name the curse of knowledge" },
            { year: 1990, label: "Elizabeth Newton's tapping study at Stanford" },
            { year: 1994, label: "Loewenstein's information-gap theory of curiosity" },
            { year: 2000, label: "Green and Brock measure narrative transportation" },
          ],
          caption: "All five come from the last sixty years of psychology, linguistics and economics: young ideas, so say their evidence strength honestly.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who named the curse of knowledge, and who tapped the songs?",
          md: md`In the 1980s most economics still assumed that people are rational and that more information can only help them. **Colin Camerer** and **George Loewenstein**, two Americans who became founders of **behavioural economics** (the study of how real people depart from that model, building on Kahneman and Tversky's work on biases from module 3), ran laboratory experiments with the German economist **Martin Weber**. In 1989 they showed that better-informed traders could not "forget" what they knew when guessing what less-informed traders would think, and called this the curse of knowledge. The same Loewenstein proposed the information-gap theory (idea 5). In 1990 **Elizabeth Newton**, a psychology doctoral student at Stanford University in California, ran the tapping study for her dissertation. It became famous only in 2007, when the brothers **Chip and Dan Heath**, who write on business and communication, retold it in *Made to Stick*.`,
        },
        {
          kind: "md",
          md: md`### 1. The curse of knowledge

- **Statement to memorise:** once you know something, you can hardly imagine not knowing it, so you explain too little, too abstractly and too fast.
- **Origin:** the term comes from economists **Colin Camerer, George Loewenstein and Martin Weber** ("The curse of knowledge in economic settings", *Journal of Political Economy*, 1989), who found that better-informed people could not ignore their own knowledge when predicting the judgements of less-informed people. Its best-known demonstration is **Elizabeth Newton's** 1990 Stanford doctoral study: "tappers" tapped the rhythm of well-known songs on a table and predicted listeners would name about half; listeners named 3 of 120 (2.5 %).
- **Why it holds:** your knowledge fills in the gaps automatically. The tapper hears the melody in his head; the listener hears knocking. You cannot switch your own knowledge off, so you misjudge what the other person receives.
- **Evidence strength:** **solid** as a general effect (it is a close relative of hindsight bias from module 3 and appears in many settings). The tapping study is a dissertation retold by Chip and Dan Heath in *Made to Stick* (2007), not a large replicated experiment, so quote it as a vivid illustration.
- **Limits:** weaker when you were a beginner yourself recently, or when you watch the listener's face and adjust.
- **Example:** a PM tells a finance colleague "we're fine, the LD cap is 10 %" and is surprised the colleague still looks worried. He never said what liquidated damages are or what they protect.
- **Say it well:** "Let me back up a step: I've been inside this for weeks and I may be skipping things."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Paul Grice?",
          md: md`**H. Paul Grice** (1913 to 1988) was a British philosopher who taught at Oxford for most of his career and moved to the University of California, Berkeley, in 1967. In the 1950s and 1960s Oxford was the centre of **ordinary language philosophy**, which tried to settle old puzzles by looking closely at how people actually use words. Grice asked why we understand far more than is literally said. His own example: a reference letter for a philosophy job that praises only the candidate's excellent English and regular attendance tells the reader "he is not good", without saying it. His answer, given as the William James Lectures at Harvard in 1967, was the cooperative principle. It matters here because it explains why an unneeded theory in a meeting is heard as a message about you.`,
        },
        {
          kind: "md",
          md: md`### 2. Grice's cooperative principle and maxims

- **Statement to memorise:** listeners assume you are cooperating: you say as much as is needed and no more (**quantity**), what you have evidence for (**quality**), what is relevant (**relation**) and you say it clearly and in order (**manner**).
- **Origin:** the philosopher **Paul Grice**, in his William James Lectures at Harvard (1967), published as "Logic and Conversation" (1975).
- **Why it holds:** because people assume cooperation, they read meaning into every choice you make. If you bring up game theory while discussing a contractor, they assume it is relevant and work to find out how. If it is not, they conclude you wanted to display it. Breaking a maxim always sends a second message.
- **Evidence strength:** **solid as a framework**: foundational in linguistic pragmatics and still the starting point, but it is a model of conversation, not an empirical law. Later work (for example Sperber and Wilson's relevance theory, 1986) refined it, and cultures differ in how directly the maxims are applied.
- **Limits:** social talk deliberately "breaks" them. Long Kuwaiti greetings and diwaniya banter are not wasted quantity; they build the relationship. Politeness and respect for elders often outrank brevity.
- **Example:** the director asks "Will it be energised by June?" A five-minute history of the cable delay breaks quantity and relation. "Yes, if the 132 kV bay is released by 15 April; that is the one risk" respects both.
- **Say it well:** "I'll keep this to the part that matters for your decision."`,
        },
        {
          kind: "explain",
          prompt: "Using the curse of knowledge and Grice's relation maxim, explain why opening with \"That's Goodhart's law\" can make a correct point land worse than never mentioning the law.",
          answer: "Because of the curse of knowledge, the name unpacks into a story, a mechanism and a warning for you, but it is only a label for the listener, so he receives a verdict without the reasons. Because of the relation maxim, he assumes you raised the theory for a reason; if he cannot see how it helps his decision, he concludes that you wanted to display it or to correct him. The same true point then arrives as a lecture and triggers defensiveness instead of thought.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Green and Brock, and why study stories?",
          md: md`By the 1990s most research on persuasion, much of it in American psychology departments, studied **arguments**: how strong reasons and credible speakers change minds (for example the "elaboration likelihood model" of Richard Petty and John Cacioppo in the 1980s). Yet people are plainly moved by novels, films and news stories that contain no explicit argument at all. In 1993 the psychologist **Richard Gerrig** described readers as "transported" into a story's world. The American social psychologists **Melanie Green** and **Timothy Brock** built a questionnaire to measure that absorption and showed, in 2000, that the more transported readers were, the more their beliefs moved toward the story. It matters because it explains both the power of a story in a meeting and why it must be followed by honest numbers.`,
        },
        {
          kind: "md",
          md: md`### 3. Narrative transportation

- **Statement to memorise:** when people are absorbed in a story, they counter-argue less and their beliefs move toward the story's.
- **Origin:** **Melanie Green and Timothy Brock**, *Journal of Personality and Social Psychology* (2000), building on Richard Gerrig's 1993 description of readers being "transported" into a narrative world.
- **Why it holds:** absorption uses the attention you would otherwise spend finding objections; you simulate the events and feel them.
- **Evidence strength:** **solid to mixed**: replicated across many studies, and a 2014 meta-analysis by van Laer and colleagues (*Journal of Consumer Research*) found consistent effects on attitudes and intentions; the size depends on how good the story is and who is listening.
- **Limits:** a story shows that something **can** happen, not how **often** (base rates, module 2). Sceptical audiences such as investors, auditors and engineers will want the numbers straight after it, and a story used to hide weak numbers is manipulation.
- **Example:** one concrete account of a plant losing output in a single dust storm makes a room care about soiling; the yearly loss figure then tells them how much.
- **Say it well:** "Let me give you one example, and then the numbers."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Allan Paivio?",
          md: md`**Allan Paivio** (1925 to 2016) was a Canadian psychologist at the University of Western Ontario. In the 1950s psychology, especially in North America, was dominated by **behaviourism**, which studied only observable behaviour and treated the mind as a black box; talking about "mental images" was considered unscientific. In the 1960s the **cognitive revolution** brought the mind back as a subject of experiments, and Paivio was one of those who made imagery measurable: across many studies, lists of concrete words (apple, bridge) were recalled better than abstract ones (truth, policy). His book *Imagery and Verbal Processes* (1971) set out dual coding theory to explain why. It matters because it is the research behind "give a concrete example".`,
        },
        {
          kind: "md",
          md: md`### 4. The concreteness effect (dual coding)

- **Statement to memorise:** concrete, picturable words and examples are understood and remembered better than abstract ones.
- **Origin:** **Allan Paivio's** dual coding theory (*Imagery and Verbal Processes*, 1971): concrete words are stored both as words and as images, abstract words mostly as words.
- **Why it holds:** two memory traces give two routes back to the idea, and an image carries structure (who, where, how big) that an abstraction leaves out.
- **Evidence strength:** **solid** for the effect itself (concrete material is recalled better in many experiments). The explanation is **debated**: context availability theory (Schwanenflugel and colleagues, 1980s) argues concrete words are easier simply because they come with more context.
- **Limits:** a single vivid image can dominate judgement (the availability heuristic, module 3). Concrete does not mean simplistic: keep the mechanism.
- **Example:** "the vital few" is abstract; "three of our twenty suppliers caused most of last year's delay claims" (illustrative) is concrete and checkable.
- **Say it well:** "To make that concrete: ..."`,
        },
        {
          kind: "md",
          md: md`### 5. The information-gap theory of curiosity

- **Statement to memorise:** curiosity arises when people notice a specific gap between what they know and what they want to know.
- **Origin:** **George Loewenstein**, "The psychology of curiosity", *Psychological Bulletin* (1994).
- **Why it holds:** a well-defined gap feels like an itch that wants closing. A clear question creates the gap; your idea closes it, so the listener receives the idea as an answer rather than a lecture.
- **Evidence strength:** **solid to mixed**: a well-supported theory with experimental backing (for example studies with trivia questions showing curiosity rises with partial knowledge), though "curiosity" is measured in different ways across studies.
- **Limits:** the gap must be small enough to feel closable. A listener who knows nothing about the subject is not curious, just lost. A teaser with no payoff irritates.
- **Example:** "Why does a solar plant in Kuwait produce less per panel on the hottest day of the year than on a clear spring morning?" (Answer: PV efficiency falls as cell temperature rises.)
- **Say it well:** "Here's a puzzle I ran into this week..."`,
        },
        {
          kind: "md",
          md: md`### The method: story, mechanism, name, so what, caveat

The five ideas give one rule: **story first, name second, never lecture.** The story (or puzzle) opens the gap and makes it concrete; the mechanism is what actually persuades; the name is optional and comes late, lightly; the "so what" respects relevance; the caveat respects quality.`,
        },
        {
          kind: "flow",
          title: "Bringing an idea in: five moves, about 30 to 60 seconds",
          steps: [
            { label: "1. Story or puzzle", detail: "A case the room already knows, or a question" },
            { label: "2. Mechanism", detail: "Why it happens, in plain words" },
            { label: "3. Name (optional)", detail: "Lightly: 'economists call this...'" },
            { label: "4. So what", detail: "What it means for this decision" },
            { label: "5. Caveat", detail: "Where it does not apply; invite pushback" },
          ],
          caption: "If the room already knows the idea, you can start at step 3. If the name adds nothing, skip it: the mechanism does the work.",
        },
        {
          kind: "explain",
          prompt: "Why does the name come third in the five moves, after the story and the mechanism, rather than first?",
          answer: "The story or puzzle opens an information gap and gives the listener a concrete picture, so he wants the answer. The mechanism then does the persuading, because it shows why the thing happens in his own case. By the time the name arrives it labels something he already understands, so it reads as a useful handle rather than an appeal to authority; and if it adds nothing, it can be dropped without losing anything.",
        },
        {
          kind: "md",
          md: md`| Instead of (lecture) | Say (conversation) |
|---|---|
| "As Vilfredo Pareto demonstrated in 1896..." | "Most of our delay seems to come from two or three packages. Shall we start there?" |
| "That's Goodhart's law." | "If we pay for the number of reports, we'll get many reports. Can we count something harder to fake?" |
| "You're committing the sunk cost fallacy." | "If we were starting today, with what we know now, would we still choose this?" |
| "Game theory says..." | "Put yourself in the contractor's shoes: what does he gain by agreeing?" |
| "Studies show stories persuade." | "Let me give you one example, then the numbers." |
| "Obviously, this is just survivorship bias." | "We're only hearing from the ones that made it. I wonder what happened to the others." |
| "According to the literature..." | "There's a well-known idea for this; the evidence is decent, not perfect." |`,
        },
        {
          kind: "callout",
          tone: "tip",
          title: "When the name does help",
          md: md`A name earns its place when it (1) gives the group a shared handle for later ("let's not bikeshed this"), (2) signals that the pattern is well known and not your private theory, or (3) the listener is curious and asks "is there a name for that?". In each case it comes after the substance.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Rewriting a lecture into a contribution",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who are Charles Goodhart and Marilyn Strathern?",
          md: md`**Charles Goodhart** (born 1936) is a British economist who spent many years as an adviser at the **Bank of England**. In the mid-1970s Britain had inflation above 20 per cent, and the government and the Bank tried to control it by targeting measures of the money supply. Goodhart observed, in a 1975 paper, that a statistical relationship tends to break down once it is used as a target for control, because banks and borrowers change their behaviour around it. **Marilyn Strathern** (born 1941) is a British social anthropologist at Cambridge, known for fieldwork in Papua New Guinea. In 1997, writing about the new audits and rankings of British universities, she gave the idea its popular wording: "When a measure becomes a target, it ceases to be a good measure." It matters because the worked example below misattributes that sentence, as most people do.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Goodhart's law in a ministry meeting",
          given: md`A director proposes ranking contractors each month by **the number of progress reports submitted on time**. You want to say this could backfire. Your first instinct (the lecture): *"That's Goodhart's law. Charles Goodhart, the British economist, 1975: when a measure becomes a target, it ceases to be a good measure. It's very well known."* About 15 seconds, and it will probably make the director defensive.`,
          steps: [
            { md: md`**Diagnose the lecture.** It opens with a name the director may not know (curse of knowledge), leads with your authority rather than his concern (relation), and the quotation is not even Goodhart's: his 1975 wording was about statistical regularities collapsing once used for control; the popular "when a measure becomes a target" phrasing is the anthropologist **Marilyn Strathern's** (1997). Quality breaks too.` },
            { md: md`**Start from his goal.** He wants visibility over contractors. Agree with that first: "I agree we need a monthly view of every contractor."` },
            { md: md`**Find the story the room knows.** Use a case everyone recognises, or a clearly hypothetical one: "If the count is what's ranked, a contractor can send ten short reports with nothing in them and come top."` },
            { md: md`**Give the mechanism in plain words.** "Whatever we reward, people optimise, including the parts we didn't mean."` },
            { md: md`**Name it lightly, or not at all.** "Economists call it Goodhart's law." Seven words, after the substance. With this director, you might skip it.` },
            { md: md`**So what: turn it into a proposal.** "Could we pair the report count with two things that are harder to game: milestones verified on site, and a quarterly spot check of report quality?"` },
            { md: md`**Caveat and invite.** "Reports still matter for the audit trail, so keep them, just not as the only score. Does that work for your purposes?"` },
          ],
          result: md`About 30 seconds: *"I agree we need a monthly view of every contractor. One risk: if the count is what we rank, a contractor can send ten short reports with nothing in them and come top. Whatever we reward, people optimise. Economists call it Goodhart's law. Could we pair the count with milestones verified on site and a quarterly spot check of report quality? We'd keep the reports for the audit trail, just not as the only score."* Same idea, now a helpful proposal instead of a correction.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "A colleague says the team should spend equal time on all twelve open issues. Bring in the Pareto idea, story first.",
              "Your cousin is still paying for a gym he never uses 'because he already paid the joining fee'. Bring in the sunk cost idea without naming it until the end.",
              "In a meeting, someone praises the three suppliers who delivered on time and says the market is reliable. Bring in survivorship bias gently.",
              "A friend asks why the year seemed to fly past. Open with a puzzle, then explain Janet's law and the novelty explanation.",
              "Your director wants every contractor's report count on a dashboard. Bring in Goodhart's law with a proposal.",
              "At dinner, someone asks why people keep fighting over parking at the co-op even though everyone loses. Bring in the prisoner's dilemma with a concrete example.",
            ],
            frame: "PREP",
            prep: 15,
            seconds: 60,
          },
          caption: "Say each one out loud in under 60 seconds: story or puzzle, mechanism, name (optional), so what, caveat. Repeat any you rate below 4.",
        },
      ],
    },
    {
      layer: "field",
      title: "Using it at work, in the diwaniya and with investors",
      blocks: [
        {
          kind: "md",
          md: md`### Reading the room

| Setting | What the listener wants | How named ideas land best |
|---|---|---|
| Ministry meeting with seniors | A safe decision and no surprises | No names unless asked; mechanism plus a proposal; credit the senior's goal first |
| Technical colleagues | Precision and evidence | Name and mechanism are welcome; state the evidence strength honestly |
| Investors | Clear thinking under uncertainty | Use numbers; ideas like base rates or expected value show reasoning, not vocabulary |
| Diwaniya | Good company, respect, a story | Story first; a question rather than a correction; never correct an elder in front of others |
| Family and friends | Warmth, not a seminar | One idea, one story, and stop; let them ask for more |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Name-first.** Opening with "Have you heard of..." turns a conversation into a test the other person may fail. Lead with their problem.
- **The idea as a weapon.** "That's a fallacy" ends discussions and makes enemies, especially with seniors and elders. Ask the question the idea suggests instead.
- **Overclaiming.** Saying "science proves" about a contested idea (Maslow's hierarchy, the marshmallow test, power posing) is a quality failure that a well-read listener will notice.
- **Stacking.** Three named ideas in one minute sounds like a list, not a thought. One idea per point.
- **Wrong moment.** Grief, anger and celebration are not the time for a model. Grice's relation maxim includes the emotional situation.`,
        },
        {
          kind: "checklist",
          title: "Before you bring an idea in",
          items: [
            "Is it relevant to what this person is trying to decide right now?",
            "Do I have a concrete case the listener already knows, or a clear hypothetical?",
            "Can I say the mechanism in one plain sentence without the name?",
            "Do I know its evidence strength, and will I say it honestly?",
            "What would I propose, not just criticise?",
            "Is this the right moment and the right person (rank, mood, setting)?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl11-l01-p1",
            type: "short",
            prompt: md`In a project review, a senior colleague says: "We should keep going with the current cleaning contractor. We've already spent two years training his team, so changing now would waste all that." You suspect the sunk cost fallacy, and you also know there may be good reasons to stay. Write exactly what you would say (60 to 90 seconds spoken, about 120 to 180 words), using story first, name second.`,
            rubric: [
              "Opens by acknowledging the colleague's point or goal, not by correcting him.",
              "Uses a concrete story, example or forward-looking question before any name (for example 'if we were choosing today...').",
              "States the mechanism plainly: past costs cannot be recovered, so the decision should rest on future costs and benefits.",
              "Names the idea lightly or not at all, and only after the substance.",
              "Acknowledges the legitimate part: training and know-how still have future value (switching costs are real and are not sunk), so the answer may still be to stay.",
              "Ends with a concrete proposal or next step, in a respectful register for a senior colleague.",
            ],
            modelAnswer: md`"I agree the team knows our site well, and that's worth a lot. Can I suggest one way to look at it? The two years we've spent are gone whatever we decide; we can't get them back by staying or leaving. So the question is only about the future: if we were choosing a contractor today, starting fresh, would we pick this one at this price and this performance?

If yes, we stay, and we've lost nothing. If no, then staying because of what we've already paid is what economists call the sunk cost trap, and it would make next year cost more. One thing that is not sunk is his team's knowledge of our plant: a new contractor would need a few months to learn it, and that is a real future cost we should put in the comparison.

Could we put both options side by side for the next twelve months, cost, performance and switching time, and decide on that?"`,
            explanation: md`A strong answer separates the sunk part (money and time already spent) from the future value it created (know-how, switching costs), which is the part people often miss when they shout "sunk cost".`,
            concepts: ["pl11.story-first", "pl11.grice-maxims", "pl11.curse-of-knowledge"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "pl05-l03", note: "Goodhart, Campbell and the cobra effect in full: the idea used in the worked example." },
        { kind: "xref", to: "pl03-l02", note: "Sunk cost and framing: the idea behind the field exercise." },
        { kind: "xref", to: "pl01-l04", note: "The Feynman check: the same test of understanding, applied before you explain." },
        { kind: "sources", refs: ["pl11-r1", "pl11-r2", "pl11-r3", "pl11-r4", "pl11-r5"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl11-l01-q1",
      type: "order",
      prompt: "Put the five moves for bringing an idea into a conversation in order.",
      items: ["Story or puzzle", "Mechanism in plain words", "Name (optional, light)", "So what for this decision", "Caveat and invitation"],
      explanation: md`The story opens the gap and makes it concrete, the mechanism persuades, the name comes late if at all, the so what keeps it relevant, the caveat keeps it honest.`,
      concepts: ["pl11.story-first"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl11-l01-q2",
      type: "mcq",
      prompt: "In Elizabeth Newton's tapping study, tappers predicted listeners would name about half of the songs. What share did listeners actually name?",
      options: ["About 50 %", "About 25 %", "About 10 %", "About 2.5 % (3 of 120)"],
      answer: 3,
      explanation: md`3 of 120 songs, 2.5 %. The tappers heard the melody in their heads and could not imagine hearing only knocks: the curse of knowledge.`,
      concepts: ["pl11.curse-of-knowledge"],
      difficulty: 1,
    },
    {
      id: "pl11-l01-q3",
      type: "multi",
      prompt: "The director asks: 'Will it be energised by June?' Which replies break one of Grice's maxims? (Select all that apply.)",
      options: [
        "A five-minute history of the cable delay before any answer (quantity and relation).",
        "\"Definitely, no risk at all\", when you know one risk exists (quality).",
        "\"Yes, if the 132 kV bay is released by 15 April; that is the one risk.\"",
        "\"It depends on several interdependent factors in the critical path network\" (manner).",
      ],
      answer: [0, 1, 3],
      explanation: md`Option 3 is short, true, relevant and clear. The others say too much, claim more than you know, or hide the answer in jargon.`,
      concepts: ["pl11.grice-maxims"],
      difficulty: 1,
    },
    {
      id: "pl11-l01-q4",
      type: "decision",
      prompt: md`In a diwaniya, an older guest confidently tells a story that you recognise as survivorship bias ("all the merchants who took big risks became rich"). What do you do?`,
      options: [
        { text: "Say: \"With respect, that's survivorship bias: you only see the winners.\"", score: 0.2, feedback: "Correct idea, wrong setting: a public correction of an elder costs you far more than the point is worth." },
        { text: "Say nothing, ever.", score: 0.5, feedback: "Respectful, and sometimes right. But a gentle question can add to the conversation without challenging him." },
        { text: "Show interest, then ask a curious question: \"I wonder about the ones who took the same risks and lost. Do people still remember them?\"", score: 1, feedback: "A question opens the gap; others in the room can draw the conclusion, and he keeps his dignity." },
      ],
      explanation: md`In a majlis, respect for elders outranks being right. The idea can still enter as a question; the room usually finishes the thought.`,
      concepts: ["pl11.story-first", "pl11.information-gap"],
      difficulty: 2,
    },
    {
      id: "pl11-l01-q5",
      type: "mcq",
      prompt: "Which statement about narrative transportation is accurate?",
      options: [
        "Stories always beat data, so you should avoid numbers.",
        "Absorbed listeners counter-argue less, so a story should be followed by honest numbers, especially for sceptical audiences.",
        "It was disproved by the replication crisis.",
        "It only works on children.",
      ],
      answer: 1,
      explanation: md`Green and Brock (2000) and later meta-analysis support the effect. Its power is the reason to pair it with base rates: a story shows possibility, not frequency.`,
      concepts: ["pl11.narrative-transportation"],
      difficulty: 1,
    },
    {
      id: "pl11-l01-q6",
      type: "mcq",
      prompt: "Which is the best example of the concreteness effect in use?",
      options: [
        "\"We should focus on the vital few.\"",
        "\"Three of our twenty suppliers caused most of last year's delay claims.\"",
        "\"Pareto distributions are ubiquitous in socio-economic systems.\"",
        "\"Focus is important.\"",
      ],
      answer: 1,
      explanation: md`Specific numbers and nouns create a picture the listener can check and remember. The others are abstract.`,
      concepts: ["pl11.concreteness"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl11-l01-f1", front: "The rule for using ideas in conversation", back: "Story first, name second, never lecture.", concepts: ["pl11.story-first"] },
    { id: "pl11-l01-f2", front: "In the five-move method for bringing an idea into a conversation, what comes straight after the story or puzzle?", back: "The mechanism, in plain words: why it happens.", concepts: ["pl11.story-first"] },
    { id: "pl11-l01-f3", front: "Curse of knowledge (one sentence)", back: "Once you know something, you can hardly imagine not knowing it, so you explain too little, too abstractly, too fast.", concepts: ["pl11.curse-of-knowledge"] },
    { id: "pl11-l01-f4", front: "Curse of knowledge: the famous tapping demonstration (Newton, Stanford, 1990)", back: "Tappers predicted listeners would name about half the songs; listeners named 3 of 120.", concepts: ["pl11.curse-of-knowledge"] },
    { id: "pl11-l01-f5", front: "Grice's maxim of quantity", back: "Say as much as is needed, and no more.", concepts: ["pl11.grice-maxims"] },
    { id: "pl11-l01-f6", front: "Narrative transportation", back: "Absorbed in a story, people counter-argue less and shift beliefs toward it (Green and Brock, 2000). Follow the story with the numbers.", concepts: ["pl11.narrative-transportation"] },
    { id: "pl11-l01-f7", front: "Concreteness effect: Paivio's classic explanation (dual coding, 1971)", back: "Concrete words are stored both as words and as images, so there are two routes back to them.", concepts: ["pl11.concreteness"] },
    { id: "pl11-l01-f8", front: "Information-gap theory", back: "Curiosity comes from a specific, closable gap between what we know and want to know (Loewenstein, 1994). Open with a puzzle.", concepts: ["pl11.information-gap"] },
    { id: "pl11-l01-f9", front: "\"When a measure becomes a target, it ceases to be a good measure\": whose wording?", back: "Marilyn Strathern (1997), summarising Goodhart's 1975 point about statistical regularities used for control.", concepts: ["pl11.grice-maxims"] },
    { id: "pl11-l01-f10", front: "Three times a name helps", back: "It gives the group a shared handle, it shows the pattern is well known, or the listener asks for it. Always after the substance.", concepts: ["pl11.story-first"] },
    { id: "pl11-l01-f11", front: "Who coined the term 'curse of knowledge', and when?", back: "The economists Camerer, Loewenstein and Weber, in 1989.", concepts: ["pl11.curse-of-knowledge"] },
    { id: "pl11-l01-f12", front: "Grice's maxim of quality", back: "Say only what you have evidence for (so say 'the evidence is mixed' when it is).", concepts: ["pl11.grice-maxims"] },
    { id: "pl11-l01-f13", front: "Why does breaking a Grice maxim send a message of its own?", back: "Listeners assume you are cooperating, so they look for a reason: an irrelevant theory is read as showing off.", concepts: ["pl11.grice-maxims"] },
    { id: "pl11-l01-f14", front: "Narrative transportation: when does a story mislead a ministry meeting?", back: "When it is used instead of numbers: a story shows that something can happen, not how often.", concepts: ["pl11.narrative-transportation"] },
  ],
};

export default lesson;
