import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp05-l01",
  title: "Thinking on your feet: pause, then frame",
  summary:
    "Why unexpected questions are the hardest moment for a second-language speaker, and the pause-then-frame technique that fixes it: one deliberate silent pause, a holding line you know by heart, a frame chosen by question type, the point first, and a clean stop.",
  minutes: 40,
  objectives: [
    "You can explain, with Levelt's model, why an unexpected question in English overloads you more than a prepared talk does.",
    "You can run the five steps of pause-then-frame in under three seconds before your first content word.",
    "You can pick the right frame (BLUF, PREP, What/So what/Now what, Past/Present/Future) from the type of question.",
    "You can say at least six holding lines and six landing lines from memory.",
  ],
  concepts: [
    { id: "sp05.impromptu-load", name: "Impromptu load", description: "In an unexpected question you must conceptualise, formulate and articulate at the same time, with no rehearsal; in a second language, formulation is less automatic and takes working memory that stress has already reduced.", competency: "sp-impromptu", related: ["sp05.pause-then-frame"] },
    { id: "sp05.pause-then-frame", name: "Pause-then-frame", description: "A five-step routine before answering: pause and breathe out, say a holding line, choose a frame, lead with the point, land and stop. It moves the hard thinking into a planned silence.", competency: "sp-impromptu", related: ["sp05.impromptu-load", "sp05.holding-line", "sp05.frame-choice"] },
    { id: "sp05.holding-line", name: "Holding line", description: "A short memorised sentence that acknowledges the question and buys two or three seconds without filler, for example 'Let me give you the short answer first.'", competency: "sp-impromptu", related: ["sp05.pause-then-frame"] },
    { id: "sp05.frame-choice", name: "Frame by question type", description: "Matching the structure to the question: BLUF for status and yes/no, PREP for opinions, What/So what/Now what for a new fact or problem, Past/Present/Future for 'how did we get here' and 'where is this going'.", competency: "sp-impromptu", related: ["sp05.pause-then-frame"] },
    { id: "sp05.landing", name: "Landing the answer", description: "Ending deliberately: restate the point or the next step in one sentence, then stop and hand the turn back, instead of trailing off or adding more.", competency: "sp-impromptu", related: ["sp05.pause-then-frame"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why the unexpected question breaks your English, and what to do in the first three seconds",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Your prepared English is good. What costs you is the moment the director turns to you and says "So where are we on this?", or an investor asks something you did not expect. Those few seconds decide whether people hear a sharp engineer or someone searching for words. Impromptu answers are a skill with a routine, not a talent, and the routine fits in three seconds.`,
        },
        {
          kind: "md",
          md: md`### What happens in your head

Willem **Levelt**'s model of speaking (*Speaking: From Intention to Articulation*, 1989) splits speech into three stages that normally run in parallel:

1. **Conceptualise:** decide what you want to say (the message).
2. **Formulate:** find the words and grammar for it.
3. **Articulate:** move your mouth and voice.

A fourth process, **self-monitoring**, listens to your own speech and catches errors. In your mother tongue, formulation is almost automatic, so your attention stays on the message. Kees de Bot (1992) and Judit Kormos (*Speech Production and Second Language Acquisition*, 2006) adapted Levelt's model to second-language speakers: in L2, finding words and building grammar is **less automatic**, so it competes for the same limited working memory as deciding what to say.

A prepared talk has already done the conceptualising. An **unexpected question** has not: you must decide the message, find the English and speak, all at once, while being watched. Add stress. Eysenck and colleagues' **attentional control theory** (2007) holds that anxiety pulls attention towards the threat (the minister's face, your own heartbeat) and weakens your control over attention. Less attention is left for formulation, and the formulator starts to stall. That is the pause in the middle of a sentence, the "the... the... ehh", the lost thread.

### The fix: do the thinking in a planned silence, then run on rails

You cannot make formulation fully automatic overnight. You can do two things:

- **Move conceptualising out of the sentence.** Decide the point and the structure *before* you start speaking, in a silent pause you choose, instead of in pauses you do not choose.
- **Use pre-built language.** A memorised holding line and a familiar frame are **formulaic sequences**: chunks you retrieve whole, which cost far less working memory than building each sentence word by word (Alison Wray, *Formulaic Language and the Lexicon*, 2002).

Where you pause matters. Parvaneh **Tavakoli** (2011, *ELT Journal*) found that second-language learners pause more often in the middle of clauses, while native speakers pause mostly at clause boundaries; mid-clause pauses are what listeners hear as disfluency. A silent pause *before* your first word, or between two ideas, sounds like thought. A pause halfway through a sentence sounds like being lost.

A note on fillers: Herbert Clark and Jean Fox Tree (2002, *Cognition*) showed that "uh" and "um" are not random noise: speakers use them to signal a coming delay ("um" for a longer one). They are normal. The problem is not one "um"; it is a chain of them while you search for the message. Pause-then-frame removes the search.`,
        },
        {
          kind: "flow",
          title: "Pause-then-frame: the first three seconds",
          steps: [
            { label: "1. Pause", detail: "Silent, one slow breath out, eyes on the person. 1 to 2 s." },
            { label: "2. Hold", detail: "A memorised holding line: 'The short answer is...' or 'Good question. Two things.'" },
            { label: "3. Frame", detail: "Pick the structure from the question type: BLUF, PREP, What/So what/Now what, Past/Present/Future." },
            { label: "4. Point first", detail: "Your answer in one sentence before any background." },
            { label: "5. Land", detail: "One closing line (point or next step), then stop and hand the turn back." },
          ],
          caption: "Steps 1 to 3 happen before your first content word. With practice they take under three seconds.",
        },
        {
          kind: "md",
          md: md`### Which frame for which question

| The question sounds like | Frame | Shape in one breath |
|---|---|---|
| "Where are we on X?", "Is it ready?", "Can we do it?" | **BLUF** (bottom line up front) | Answer, key reason, what you need or what happens next |
| "What do you think about X?", "Should we...?" | **PREP** | Point, Reason, Example, Point again |
| "What happened?", "What does this report mean?" | **What / So what / Now what** | The fact, why it matters, what to do |
| "How did we get here?", "Where is this going?", "Tell me about yourself" | **Past / Present / Future** | Where it started, where it is, where it goes |
| "What are the options?" | **Rule of three** | Three options, your pick, why |

You learned these frames in the structure module. Here the skill is choosing one in a second. Default when in doubt: **BLUF**. A senior person almost always wants the answer first.

### Phrases to memorise: holding lines

| Instead of... | Say... |
|---|---|
| "Ehh... umm... so, actually, the thing is..." | "The short answer is..." |
| "Yes, yes, so, ehh, let me... ok so..." | "Good question. There are two parts to it." |
| "I think maybe, it depends, there are many things..." | "Let me give you the bottom line first, then the detail." |
| "Sorry, sorry, can you... what?" | "Just to make sure I answer the right question: you mean the cost, or the schedule?" |
| (Starting to speak with no idea where you are going) | (One second of silence, a breath out, then) "Three things." |
| "Ok, so, first of all, basically..." | "In one sentence:..." |

### Phrases to memorise: landing lines

| Instead of trailing off with... | Land with... |
|---|---|
| "...so yeah, that's it, I think, more or less." | "So the bottom line: we are on track for March." |
| "...and also there is another thing, and..." | "That is the main point. Happy to go into the detail." |
| "...I don't know, something like that." | "So my recommendation is option B." |
| (Silence while you wait to see if they are satisfied) | "Does that answer your question?" (once, not after every answer) |`,
        },
        {
          kind: "callout",
          tone: "tip",
          title: "Why the silent pause works socially",
          md: md`A one or two second silence before an answer is common among confident senior speakers; it signals that you are taking the question seriously. It feels long to you because you are under stress and counting. Record yourself: on playback, a two-second pause before a clear answer sounds deliberate. Twelve seconds of "ehh" does not.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: from rambling to framed",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "The director's corridor question",
          given: md`Illustrative. Your director stops you in the corridor: "Where are we on the PV tender evaluation?" Your first, unprepared answer (transcribed from a practice recording):

"Ehh, yes, so, the evaluation, ehh, we received the, the bids, ehh, last month, and then we, ehh, there was a problem with, umm, one of the bidders, they sent the, ehh, the documents, but the technical part was, ehh... incomplete, so we asked them, and, umm, also the committee, they, the meeting was postponed, so, ehh, I think, maybe we finish in, ehh, two weeks? Or three. It depends on the, ehh, the committee."

About 70 words, 14 fillers, no point until the last line, and the point is uncertain.`,
          steps: [
            { md: md`**Diagnose.** It is a status question, so the frame is **BLUF**. The answer he wants is a date. You gave history first (Past/Present/Future in the wrong place), so you were conceptualising while speaking: every "ehh" is the formulator waiting for the message.` },
            { md: md`**Pause and hold.** One breath out. Holding line: "The short answer is..." That gives your brain two seconds to find the date and the reason.` },
            { md: md`**Point first.** "We should finish the technical evaluation in about three weeks, by the end of the month." Commit to the realistic date, not the hopeful one.` },
            { md: md`**One reason, at most two.** "Two things are holding it: one bidder's technical submission was incomplete and we have asked for clarification, and the committee meeting moved to next week."` },
            { md: md`**Land with a next step or a need.** "If the clarification comes back by Thursday, we hold that date. I will update you on Thursday."` },
            { md: md`**Read it back and count.** About 60 words, zero fillers, the answer in the first sentence, and the director knows when he will hear from you next.` },
          ],
          result: md`"The short answer is: we should finish the technical evaluation in about three weeks, by the end of the month. Two things are holding it: one bidder's technical submission was incomplete and we have asked for clarification, and the committee meeting moved to next week. If the clarification comes back by Thursday, we hold that date. I will update you on Thursday." Same facts, a third fewer words, and you sound in control.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "The investor's 'what do you think' question",
          given: md`Illustrative. At a networking event an investor asks: "What do you think about green hydrogen in the Gulf?" First answer: "Hmm, it's, ehh, a big topic, there are many, many factors, the cost, the, ehh, electrolysers, also water, and, umm, I think it's interesting but also, ehh, maybe not yet, it depends."`,
          steps: [
            { md: md`**Diagnose.** An opinion question, so **PREP**. The answer lists factors without a position, which is the most common failure on opinion questions: it sounds like you have no view.` },
            { md: md`**Hold.** "I have a fairly clear view on that." (Commits you to having a point, which forces you to pick one.)` },
            { md: md`**Point.** "I think it makes sense in the Gulf for export and industry before it makes sense for domestic power."` },
            { md: md`**Reason and example.** "The reason is cost: the region has cheap solar, but turning power into hydrogen and back loses a lot of the energy, so using it directly in industry or shipping it as ammonia is the stronger case." Keep the example general unless you know the numbers.` },
            { md: md`**Point again, then hand back.** "So: export and industry first. What is your take?" Asking back is a landing line that keeps the conversation going.` },
          ],
          result: md`A clear position in four sentences, a reason he can test, and the turn handed back. You can always add nuance if he pushes; you cannot recover from sounding like you have no view.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Your director, in the corridor: 'Where are we on the project?' (pick a real project of yours)",
              "An investor: 'Why are you the right person to build this?'",
              "A colleague in a meeting: 'What do you think we should do about the delay?'",
              "A minister's adviser: 'Is solar really cheaper than gas for Kuwait?'",
              "At a diwaniya, in English with a foreign guest: 'What do you actually do at the ministry?'",
              "A contractor: 'Can you approve this change today?'",
              "A panel moderator: 'What is the biggest obstacle to renewables in the region?'",
              "A job interviewer: 'Tell me about a time a project went wrong.'",
            ],
            frame: "BLUF",
            prep: 5,
            seconds: 45,
          },
          caption: "Only 5 seconds to prepare: that is the point. Use them for pause, hold, frame. Say your holding line out loud, then answer. Count your fillers on playback and repeat any prompt with more than three.",
        },
        {
          kind: "md",
          md: md`### Drill routine for this week (10 minutes a day)

1. **Holding-line reps (2 min):** say each holding line in the tables five times, out loud, until it comes out without thinking. They only work if they are automatic.
2. **Speak-drill (6 min):** four prompts with 5 seconds of preparation, 45 seconds of answer. Record.
3. **Review (2 min):** for one recording, mark where you paused. Pauses before the first word or between ideas: good. Pauses mid-sentence: note what you were searching for (usually the point, not the vocabulary).
4. **Repeat** the worst prompt once. Repeating the same task is one of the best-supported ways to build fluency (see the 4/3/2 technique in the fluency module).`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using it at the ministry and beyond",
      blocks: [
        {
          kind: "md",
          md: md`### Where impromptu questions come from in your week

| Setting | Typical question | Frame | Watch out for |
|---|---|---|---|
| Director's office or corridor | "Where are we on...?" | BLUF | Giving history first |
| Committee meeting | "What is the engineering view?" | PREP | Listing factors without a position |
| Contractor meeting | "Why are you rejecting this?" | What / So what / Now what | Sounding defensive; say the fact first |
| Investor call | "What happens if...?" | BLUF, then reasons | Over-promising under pressure |
| Conference panel | "What is the biggest challenge?" | Rule of three, or one point | Answering for three minutes |
| Social, with foreign guests | "What is Kuwait's energy plan?" | Past / Present / Future | Quoting figures you are not sure of |

Before any meeting where you might be asked something, prepare **three opening sentences**: the status of your main item in BLUF, your opinion on the most likely debate, and one sentence on what you need. Most "unexpected" questions are predictable in topic, if not in wording.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Answering before you have the point.** Starting to speak immediately feels confident but makes you conceptualise mid-sentence: that is where the pauses come from.
- **A holding line that becomes a speech.** "That is a very good and very important question, and thank you for asking it..." is filler with better grammar. One short line, then the point.
- **Too many reasons.** Under stress you add reasons to feel safe. Two is plenty for a spoken answer; the third usually weakens the first two.
- **Never landing.** You finish the point, then keep going because the silence feels awkward. Say the landing line and stop. Silence after a clear answer is their turn, not your failure.
- **Switching frame halfway.** Start BLUF, drift into history. Notice it, and come back with "So, the bottom line:..."`,
        },
        {
          kind: "checklist",
          title: "Pause-then-frame checklist (before every unexpected answer)",
          items: [
            "Did I pause silently and breathe out before my first word?",
            "Did I use a short holding line, not a long one?",
            "Did I know the frame (BLUF, PREP, What/So what/Now what, Past/Present/Future) before I started?",
            "Was my point in the first sentence?",
            "Did I give at most two reasons?",
            "Did I land with the point or a next step, then stop?",
          ],
        },
        {
          kind: "feynman",
          prompt: "Explain to a colleague who also speaks English as a second language why he goes blank when a senior person asks him something unexpected, and what the pause-then-frame routine does about it. Use Levelt's three stages.",
          keyPoints: [
            "Speaking needs conceptualising, formulating and articulating; in a second language formulating is less automatic and uses working memory.",
            "An unexpected question forces all three at once, and stress (attentional control theory) leaves less attention for formulating.",
            "Mid-clause pauses are what sound disfluent; a silent pause before the answer sounds like thought.",
            "The routine moves conceptualising into a planned pause and uses memorised chunks (holding line, frame) that cost little working memory.",
            "Point first, at most two reasons, land and stop.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp05-l01-p1",
            type: "short",
            prompt: md`Your director calls you into his office unexpectedly: "The minister's office is asking whether our solar programme is on schedule. What do I tell them?" Write exactly what you would say, as you would say it (about 60 to 90 words), using pause-then-frame. Use a real project if you can, or illustrative facts labelled as such. Note in brackets the holding line and the frame you chose.`,
            rubric: [
              "Opens with a short holding line (not a long one) and names the frame in brackets; BLUF is the best fit for this status question.",
              "States the answer (on schedule, or not, and by how much) in the first sentence, without background first.",
              "Gives one or two reasons only, concrete (a date, a milestone, a cause), not a list of factors.",
              "Gives the director something he can pass on: a one-line message for the minister's office, or what is needed and from whom.",
              "Lands with a clear closing line or next step and stops; no trailing 'so yeah, more or less'.",
              "60 to 90 words, plain spoken English, no invented official figures presented as fact.",
            ],
            modelAnswer: md`(Holding line: "The short answer is..."; frame: BLUF.)

"The short answer is: mostly yes, with one risk. The PV project is on schedule for commercial operation in the third quarter (illustrative). The risk is the grid connection: the substation works are about six weeks behind, and if they slip further, the plant will be ready before it can export. For the minister's office I would say: on schedule, one grid risk, being managed with the transmission team. I can send you a one-page note by tomorrow."`,
            explanation: md`A status question from a senior person almost always wants BLUF. The strongest answers give the director a sentence he can forward, because that is what he actually needs from you.`,
            concepts: ["sp05.pause-then-frame", "sp05.frame-choice", "sp05.landing"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp05-r1", "sp05-r2", "sp05-r3", "sp05-r4"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp05-l01-q1",
      type: "mcq",
      prompt: "In Levelt's model, which stage is least automatic for a second-language speaker and therefore most likely to stall under stress?",
      options: ["Conceptualising", "Formulating", "Articulating", "Hearing the question"],
      answer: 1,
      explanation: md`Formulation (finding words and building grammar) is less automatic in L2 (de Bot 1992; Kormos 2006), so it competes with deciding the message for working memory. An unexpected question adds conceptualising on top, which is why impromptu answers stall.`,
      concepts: ["sp05.impromptu-load"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp05-l01-q2",
      type: "order",
      prompt: "Put the steps of pause-then-frame in order.",
      items: ["Pause silently and breathe out", "Say a holding line", "Choose the frame", "State the point first", "Land and stop"],
      explanation: md`The first three happen before your first content word. The point comes before reasons; the landing line ends the turn.`,
      concepts: ["sp05.pause-then-frame"],
      difficulty: 1,
    },
    {
      id: "sp05-l01-q3",
      type: "decision",
      prompt: md`A deputy minister asks you in a meeting: "Can this plant be ready before summer peak?" You need about two seconds to think. Best opening?`,
      options: [
        { text: "Start speaking at once: 'Ehh, yes, so, the plant, ehh, depends on many things...'", score: 0, feedback: "You are conceptualising mid-sentence; the fillers and the vague 'depends' make you sound unsure." },
        { text: "A one-second silent pause, then: 'The short answer is yes, if the transformer arrives by April.'", score: 1, feedback: "Planned silence, a holding line, and BLUF with the condition. Clear and honest." },
        { text: "'That is a very important and very interesting question, thank you, Your Excellency, it is a question many people ask...'", score: 0.3, feedback: "Respectful, but it is a long holding line that delays the answer and sounds evasive." },
        { text: "Explain the history of the project so he understands the context first.", score: 0.2, feedback: "History first is the wrong frame for a yes/no question from a senior person." },
      ],
      explanation: md`A yes/no question from a senior person wants BLUF. The pause is not a weakness; the filler chain is.`,
      concepts: ["sp05.pause-then-frame", "sp05.frame-choice"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp05-l01-q4",
      type: "multi",
      prompt: "Which statements are supported by the research cited in this lesson? (Select all that apply.)",
      options: [
        "L2 learners tend to pause more mid-clause, which listeners hear as less fluent (Tavakoli 2011).",
        "'Uh' and 'um' signal to the listener that a delay is coming (Clark and Fox Tree 2002).",
        "Anxiety draws attention towards the perceived threat and weakens attentional control (Eysenck and colleagues 2007).",
        "Any pause longer than half a second makes a speaker seem less intelligent.",
        "Formulaic sequences are retrieved whole and cost less processing than building sentences word by word (Wray 2002).",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`The half-second claim is invented. A deliberate pause before an answer or between ideas is normal and often reads as thoughtful.`,
      concepts: ["sp05.impromptu-load"],
      difficulty: 2,
    },
    {
      id: "sp05-l01-q5",
      type: "mcq",
      prompt: "'Should we extend the contractor's deadline?' Which frame fits best?",
      options: ["Past / Present / Future", "PREP", "What / So what / Now what", "No frame: just talk"],
      answer: 1,
      explanation: md`It asks for your opinion and a recommendation: Point (yes or no), Reason, Example, Point again. You might open BLUF-style, which is the same idea: position first.`,
      concepts: ["sp05.frame-choice"],
      difficulty: 1,
    },
    {
      id: "sp05-l01-q6",
      type: "numeric",
      prompt: md`At a natural pace of about 140 words per minute, how many words fit in a 45-second impromptu answer?`,
      answer: 105,
      tolerance: { abs: 3 },
      unit: "words",
      explanation: md`$140 \times 45/60 = 105$ words. That is about five or six spoken sentences: point, two reasons, landing line. Anything longer is a speech, not an answer.`,
      concepts: ["sp05.landing"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp05-l01-f1", front: "Levelt's three stages of speaking", back: "Conceptualise (the message), formulate (words and grammar), articulate (voice). Plus self-monitoring.", concepts: ["sp05.impromptu-load"] },
    { id: "sp05-l01-f2", front: "Why impromptu answers stall in L2", back: "You must conceptualise and formulate at the same time; L2 formulation is less automatic and stress reduces the working memory left for it.", concepts: ["sp05.impromptu-load"] },
    { id: "sp05-l01-f3", front: "Pause-then-frame: the five steps", back: "Pause, hold, frame, point first, land.", concepts: ["sp05.pause-then-frame"] },
    { id: "sp05-l01-f4", front: "Good pause vs bad pause", back: "Before the first word or between ideas: sounds like thought. In the middle of a clause: sounds like being lost (Tavakoli 2011).", concepts: ["sp05.impromptu-load"] },
    { id: "sp05-l01-f5", front: "Holding line #1", back: "\"The short answer is...\"", concepts: ["sp05.holding-line"] },
    { id: "sp05-l01-f6", front: "Holding line #2", back: "\"Good question. There are two parts to it.\"", concepts: ["sp05.holding-line"] },
    { id: "sp05-l01-f7", front: "Holding line to check the question", back: "\"Just to make sure I answer the right question: you mean the cost, or the schedule?\"", concepts: ["sp05.holding-line"] },
    { id: "sp05-l01-f8", front: "Status or yes/no question: which frame?", back: "BLUF: answer, key reason, next step.", concepts: ["sp05.frame-choice"] },
    { id: "sp05-l01-f9", front: "'What do you think about X?': which frame?", back: "PREP: Point, Reason, Example, Point. Take a position.", concepts: ["sp05.frame-choice"] },
    { id: "sp05-l01-f10", front: "Landing line", back: "\"So the bottom line: ...\" or \"That is the main point. Happy to go into the detail.\" Then stop.", concepts: ["sp05.landing"] },
  ],
};

export default lesson;
