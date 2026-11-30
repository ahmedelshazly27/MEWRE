import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp04-l04",
  title: "Idioms, first-language traps and your personal phrase bank",
  summary:
    "Which idioms to know, which to avoid with international listeners, the first-language patterns Arabic speakers often carry into English, and a system for building a personal phrase bank that becomes automatic: collect, store with context, rehearse by retrieval, repeat with 4/3/2.",
  minutes: 45,
  objectives: [
    "You can choose idioms that help in an international meeting and avoid ones that exclude or confuse listeners.",
    "You can spot and correct the common Arabic-to-English patterns that tend to slip out under stress.",
    "You can build and maintain a personal phrase bank with context, register and an example for every entry.",
    "You can run a retrieval and 4/3/2 repetition routine that moves phrases from recognition to automatic use.",
  ],
  concepts: [
    { id: "sp04.idioms", name: "Idioms in international English", description: "Fixed expressions whose meaning is not the sum of their words. Useful between people who share them; a barrier when listeners do not (Seidlhofer's work on English as a lingua franca). Know many, use few, and prefer widely shared ones.", competency: "sp-language", related: ["sp04.phrase-bank"] },
    { id: "sp04.l1-transfer", name: "First-language transfer", description: "Patterns carried from Arabic into English ('discuss about', 'explain me', 'I am agree'). Documented in teaching references such as Swan and Smith's Learner English. Fix them with a short personal list of correct chunks.", competency: "sp-language", related: ["sp04.phrase-bank"] },
    { id: "sp04.phrase-bank", name: "Personal phrase bank", description: "A small, curated list of chunks you actually want to say, each stored with situation, register and an example sentence, reviewed by saying it aloud from memory.", competency: "sp-language", related: ["sp04.retrieval-practice", "sp04.idioms"] },
    { id: "sp04.retrieval-practice", name: "Retrieval and spaced practice", description: "Recalling a phrase from memory (not rereading it) strengthens it more (Roediger and Karpicke 2006), especially when reviews are spaced out over days.", competency: "sp-language", related: ["sp04.phrase-bank", "sp04.task-repetition"] },
    { id: "sp04.task-repetition", name: "Task repetition and 4/3/2", description: "Giving the same talk three times to new listeners in 4, then 3, then 2 minutes (Nation 1989). Repetition frees attention from content, so speed and smoothness rise and new chunks get used.", competency: "sp-language", related: ["sp04.retrieval-practice"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Idioms, traps and how phrases become automatic",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You will talk with Kuwaiti colleagues, Indian and European contractors, American and British consultants and investors, often in the same week. An idiom that charms a Londoner can lose a Korean engineer, and a first-language pattern that slips out under stress can make a well-educated speaker sound less fluent than he is. A personal phrase bank, drilled properly, is how the right words arrive on time.`,
        },
        {
          kind: "md",
          md: md`### Idioms: know many, use few

An **idiom** is a fixed expression whose meaning you cannot work out from its words ("the elephant in the room"). Between speakers who share it, an idiom is fast and friendly. Between speakers who do not, it is a small exclusion. **Barbara Seidlhofer**, in her research on **English as a lingua franca** (English used between people with different first languages), describes how native-style idioms can cause misunderstanding when only one side knows them. In international meetings, the most effective speakers are often the plainest.

**Idioms worth knowing (understand all; use the widely shared ones sparingly):**

| Idiom | Meaning | Natural use |
|---|---|---|
| on the same page | agreed on the facts or plan | "Before we sign, let's make sure we're on the same page on scope." |
| a ballpark figure | a rough estimate | "As a ballpark figure, about 40 million." |
| the bottom line | the key point (or the final result) | "The bottom line is we need the permit by May." |
| a red flag | a warning sign | "Missing test reports are a red flag." |
| a grey area | unclear under the rules | "Whether that counts as a variation is a grey area." |
| up in the air | not decided yet | "The date is still up in the air." |
| back to the drawing board | start again after a failure | "The design failed review, so it's back to the drawing board." |
| the devil is in the detail | the problems hide in specifics | "The heads of terms look fine, but the devil is in the detail." |
| cut corners | save effort or money by doing it badly | "We can't let them cut corners on earthing." |
| a steep learning curve | a lot to learn fast | "The first year was a steep learning curve." |

**Idioms and clichés to avoid (or use only with people you know share them):**

| Avoid | Why | Say instead |
|---|---|---|
| "hit it out of the park", "a slam dunk", "a curveball" | American sports; opaque to many | "did very well", "a certain win", "a surprise" |
| "Bob's your uncle", "the whole nine yards" | Regional, dated or opaque | "and that's it", "everything" |
| "low-hanging fruit", "think outside the box", "move the needle" | Tired corporate clichés | "quick wins", "a new approach", "make a measurable difference" |
| "circle back", "touch base", "boil the ocean" | Jargon that often hides vagueness | "follow up on Tuesday", "speak briefly", "try to do everything" |
| Any idiom you half-know | Errors ("for all intensive purposes", "a mute point") cost more than plain words | The plain version |
| Mixed metaphors | "We'll cross that bridge when it rains" | One image, or none |

### First-language transfer: the patterns to check

Every speaker carries patterns from their first language. Teaching references such as **Swan and Smith's *Learner English*** (Cambridge, chapter on Arabic speakers) list typical ones. You studied in English and may make none of these; check your recordings anyway, because tiredness and stress are when old patterns slip out.

| Pattern that may slip out | Correct chunk | Why it happens |
|---|---|---|
| "I am agree." | "I agree." | Agree is a verb in English, not an adjective |
| "We discussed about the tariff." | "We discussed the tariff." | Arabic uses a preposition here; English does not |
| "Can you explain me the process?" | "Can you explain the process to me?" | English needs "to" before the person |
| "He said me that..." | "He told me that..." | "Tell" takes the person; "say" does not |
| "I am working here since 2020." | "I have been working here since 2020." | English uses the present perfect for 'since' |
| "The life in Kuwait is expensive." | "Life in Kuwait is expensive." | No article for general, abstract nouns |
| "Open the light." | "Turn on the light." | Direct translation of the Arabic verb |

**"Inshallah" with non-Gulf partners:** among Gulf colleagues it is natural. Some Western partners hear it as non-committal. With them, pair it with a commitment: "Inshallah, we'll sign on the 15th."

### How a phrase becomes automatic

Knowing a phrase when you read it is **recognition**. Saying it under pressure is **production**, and it needs practice of a specific kind:

- **Retrieval practice.** Recalling something from memory strengthens it more than rereading it. **Roediger and Karpicke** (2006) showed this for text recall; the principle is one of the best supported in learning science. For phrases: cover the phrase, look at the situation, say the phrase aloud.
- **Spacing.** Reviews spread over days beat the same number of reviews in one sitting (a large meta-analysis by Cepeda and colleagues, 2006). Review new phrases after one day, three days, a week.
- **Task repetition, 4/3/2.** **Paul Nation** (1989) had learners give the same talk to three different listeners in **4, then 3, then 2 minutes**. Speech became faster and smoother on later rounds, because the content was already planned and attention was free for wording. It is the ideal moment to push new chunks into use.`,
        },
        {
          kind: "flow",
          title: "From a heard phrase to an automatic one",
          steps: [
            { label: "Collect", detail: "Note phrases (not single words) from meetings, talks, podcasts" },
            { label: "Select", detail: "Keep only what you would really say, in your register" },
            { label: "Store with context", detail: "Situation, phrase, example sentence, register" },
            { label: "Retrieve aloud", detail: "See the situation, say the phrase from memory" },
            { label: "Use it this week", detail: "In a real meeting, call or conversation" },
            { label: "Space the reviews", detail: "Day 1, day 3, day 7, then monthly" },
          ],
          caption: "Recognition is not enough. Only retrieval and use turn a phrase into something you can fire under stress.",
        },
        { kind: "sources", refs: ["sp04-r9", "sp04-r10"] },
      ],
    },
    {
      layer: "applied",
      title: "Building and drilling the bank",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "From a podcast phrase to a fluent 2-minute answer",
          given: md`You hear an energy executive on a podcast say: "The honest answer is that it depends on the grid, not the panels." You want to use this kind of chunk when investors ask about solar in Kuwait. Your current answer to "What's holding back solar in Kuwait?" (recorded): 2 minutes, 19 fillers, two lost threads, no memorable line.`,
          steps: [
            { md: md`**Extract the chunk, not the sentence.** The reusable frame is "**The honest answer is that it depends on X, not Y.**" It contrasts the expected cause with the real one.` },
            { md: md`**Store it with context.** Situation: an investor or panel asks a 'why not' question. Register: neutral to formal. Example: "The honest answer is that it depends on the grid and the tariff structure, not the technology." Tag it: opinion, contrast.` },
            { md: md`**Retrieve it cold.** The next morning, look only at "investor asks why solar is slow" and say the chunk from memory, three times, with a different X and Y each time.` },
            { md: md`**Run a 4/3/2 round.** Give the full answer to a colleague in 4 minutes, to a second listener (or a new recording) in 3, and to a third in 2. Force the new chunk into each round. The content is the same, so your attention moves to wording, and the third round usually has the fewest fillers.` },
            { md: md`**Re-measure.** Record the 2-minute version. In this illustrative case: 7 fillers, no lost threads, and a clear contrast line the listener remembers.` },
          ],
          result: md`One borrowed frame, stored with context, retrieved on two days and pushed through a 4/3/2 round, changed how the whole answer sounds. That is the unit of progress: **one chunk, one context, many repetitions**. (The before and after counts are an illustration of the method, not data.)`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Tell the story of your career so far for a networking event. Use two chunks from your bank and no idioms you half-know.",
              "An investor asks: 'What's holding back solar in Kuwait?' Use 'The honest answer is that it depends on X, not Y.'",
              "Describe how a project you worked on changed from start to now. Use one idiom from the 'worth knowing' table, correctly.",
              "A European contractor asks when the permit will be issued. Answer without 'inshallah' alone: give a commitment and a date.",
              "Explain to a new colleague how decisions get made in your directorate. Check your recording for 'discuss about', 'explain me' and 'since' with the wrong tense.",
              "Talk about the future of renewable energy in the Gulf for a panel. Do it three times: 2 minutes, then 90 seconds, then 60 seconds.",
            ],
            frame: "Past-Present-Future",
            prep: 15,
            seconds: 90,
          },
          caption: "Use the last prompt as a compressed 4/3/2 round: the same content, three times, shorter each time.",
        },
        {
          kind: "question",
          question: {
            id: "sp04-l04-p1",
            type: "decision",
            prompt: md`In a meeting with a Japanese EPC contractor's engineers, you want to say that the easy improvements have already been made. Which phrasing is best?`,
            options: [
              { text: "\"We've already picked all the low-hanging fruit.\"", score: 0.3, feedback: "A tired cliché and an idiom some of the room may not share." },
              { text: "\"The quick, easy improvements are already done. What's left needs design changes.\"", score: 1, feedback: "Plain, precise, and impossible to misunderstand in an international room." },
              { text: "\"We've hit it out of the park on the easy stuff.\"", score: 0.1, feedback: "American sports idiom, opaque to many and too casual." },
            ],
            explanation: md`In English as a lingua franca, plain wording usually communicates best. Save idioms for listeners you know share them.`,
            concepts: ["sp04.idioms"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Your bank, your routine",
      blocks: [
        {
          kind: "md",
          md: md`### The bank template

Keep it in one place you open daily (a notes app, a spreadsheet or flashcards). Aim for 40 to 60 entries, not 500: a bank you cannot review is a list, not a bank.

| Situation | Phrase | Example sentence | Register | Source |
|---|---|---|---|---|
| Hard question, need time | "Let me give you the short answer first." | "Let me give you the short answer first: yes, with conditions." | Any | Lesson 1 |
| Disagree with a senior | "May I raise one concern?" | "May I raise one concern on the date?" | Formal | Lesson 2 |
| Estimate you are unsure of | "My estimate is X; I'll confirm by Y." | "My estimate is 40 million; I'll confirm by Sunday." | Any | Lesson 2 |
| Contrast cause | "The honest answer is that it depends on X, not Y." | "...on the grid, not the panels." | Neutral | Podcast |
| Close | "So my recommendation is..." | "So my recommendation is we re-tender." | Formal | Lesson 1 |

### Categories to fill (target counts)

| Category | Target | From |
|---|---|---|
| Time-buyers and clarifiers | 5 | Lesson 1 |
| Opinion frames | 5 | Lesson 1 |
| Signposts and transitions | 8 | Lesson 1 |
| Agree, partly agree, disagree | 8 | Lesson 2 |
| Hedges and boosters | 6 | Lesson 2 |
| Precise verbs for your job | 10 | Lesson 3 |
| Idioms you will actually use | 5 | Lesson 4 |
| Your corrected transfer patterns | as needed | Your recordings |

### A 10-minute daily routine

1. **2 min:** retrieve five due phrases aloud from the situation column only.
2. **5 min:** one speak-drill prompt, forcing in two of today's phrases.
3. **2 min:** play it back; note any filler cluster or transfer slip.
4. **1 min:** add one new phrase you heard yesterday, with context.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong with phrase banks",
          md: md`- **Collecting, not rehearsing.** A list of 300 phrases you read once does nothing for speech. Retrieval aloud is the work.
- **Single words.** "Mitigate" alone is less useful than "mitigate the risk of a delay by...". Store chunks with their partners.
- **Borrowing a voice that isn't yours.** Phrases that feel like a costume ("Folks, let's double-click on that") will sound like one. Keep what you would naturally say.
- **Idioms as decoration.** One well-placed idiom per conversation is plenty. Three in a minute sounds rehearsed.
- **No real use.** A phrase becomes yours the first time you use it in a real conversation. Plan where you will use it this week.`,
        },
        {
          kind: "checklist",
          title: "Weekly bank review",
          items: [
            "Added at least three new phrases, each with situation, example and register.",
            "Retrieved every due phrase aloud from the situation column only.",
            "Used at least two new phrases in a real meeting or call.",
            "Ran one 4/3/2 round on a talk you will need soon.",
            "Checked one recording for transfer patterns and half-known idioms.",
            "Deleted phrases you never use.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp04-l04-p2",
            type: "short",
            prompt: md`Build the first version of your **personal phrase bank**: 12 entries using the template (situation, phrase, example sentence, register). Include at least 2 time-buyers, 2 disagreement or hedging phrases, 3 precise work verbs in a chunk, 2 idioms you will really use, and 1 corrected transfer pattern (or a phrase you tend to get wrong). Then write a one-week plan: when you will review, which real meeting you will use two phrases in, and which talk you will run through 4/3/2.`,
            rubric: [
              "Twelve entries covering every required category, each with situation, phrase, example sentence and register.",
              "Phrases are natural, correct English chunks (not single words), and idioms are widely shared and used correctly.",
              "Registers fit the situations (formal for a minister or director, neutral or casual where appropriate).",
              "The review plan uses retrieval aloud and spacing (for example day 1, day 3, day 7), not rereading.",
              "Names a specific real meeting or call for using two phrases this week.",
              "Names a specific talk or answer to run through 4/3/2 with the times stated.",
            ],
            modelAnswer: md`| Situation | Phrase | Example | Register |
|---|---|---|---|
| Hard question | "Let me give you the short answer first." | "...first: yes, with two conditions." | Any |
| Unclear question | "Just so I answer the right question, do you mean...?" | "...the capex or the tariff?" | Any |
| Disagree with a senior | "May I raise one concern?" | "...on the energisation date?" | Formal |
| Partial agreement | "I agree with the goal. Where I'd differ is..." | "...the timing." | Neutral |
| Estimate | "My estimate is X; I'll confirm by Y." | "...three weeks; I'll confirm by Sunday." | Any |
| Schedule | "recover N weeks on X" | "We can recover two weeks on cabling." | Neutral |
| Approvals | "escalate X to Y" | "I'll escalate the claim to the director." | Formal |
| Contracts | "the claim isn't supported by clause X" | "...by clause 20 as written." | Formal |
| Agreement check | "make sure we're on the same page on X" | "...on scope before we sign." | Neutral |
| Rough number | "as a ballpark figure" | "As a ballpark figure, 40 million." | Neutral |
| Transfer fix | "discuss X" (not "discuss about") | "We discussed the tariff." | Any |
| Contrast cause | "The honest answer is it depends on X, not Y." | "...on the grid, not the panels." | Neutral |

**Plan:** retrieve all 12 aloud on Sunday, Tuesday and Friday (situation column only, 5 minutes). Use "May I raise one concern?" and "My estimate is X; I'll confirm by Y" in Monday's progress meeting. Run my 'what's holding back solar' answer through 4/3/2 on Wednesday: 4 minutes to my brother, 3 minutes recorded, 2 minutes to a colleague, then compare filler rates.`,
            explanation: md`A good bank is small, contextual and drilled by retrieval, with a plan to use phrases in real conversations within the week.`,
            concepts: ["sp04.phrase-bank", "sp04.retrieval-practice", "sp04.task-repetition", "sp04.idioms", "sp04.l1-transfer"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "sp04-l04-q1",
      type: "mcq",
      prompt: "In Nation's 4/3/2 technique, what changes between rounds?",
      options: [
        "The topic changes each round",
        "The time shrinks (4, 3, then 2 minutes) while the content and the task stay the same, with a new listener each time",
        "The speaker switches languages",
        "The listener asks harder questions each round",
      ],
      answer: 1,
      explanation: md`Same talk, new listener, less time. Repetition frees attention from content, so fluency rises (Nation 1989).`,
      concepts: ["sp04.task-repetition"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp04-l04-q2",
      type: "mcq",
      prompt: "Which review method best moves a phrase from recognition to automatic use?",
      options: [
        "Rereading the whole list every evening",
        "Looking at the situation only and saying the phrase aloud from memory, on spaced days",
        "Copying the phrases out by hand once",
        "Highlighting them in a book",
      ],
      answer: 1,
      explanation: md`Retrieval (recall from memory) beats rereading (Roediger and Karpicke 2006), and spacing beats cramming (Cepeda and colleagues 2006). Saying it aloud trains production, not just recognition.`,
      concepts: ["sp04.retrieval-practice"],
      difficulty: 1,
    },
    {
      id: "sp04-l04-q3",
      type: "multi",
      prompt: "Which sentences are correct English? (Select all that apply.)",
      options: [
        "\"We discussed the tariff.\"",
        "\"I am agree with the director.\"",
        "\"Can you explain the process to me?\"",
        "\"I have been working here since 2020.\"",
        "\"He said me the date.\"",
      ],
      answer: [0, 2, 3],
      explanation: md`Correct: "discussed the tariff" (no "about"), "explain the process to me", "have been working since". Fix: "I agree", "He told me the date".`,
      concepts: ["sp04.l1-transfer"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp04-l04-q4",
      type: "mcq",
      prompt: "What does 'a ballpark figure' mean?",
      options: ["An exact, audited number", "A rough estimate", "A number from a sports report", "The final price"],
      answer: 1,
      explanation: md`A rough estimate. It is widely understood in business English and useful when paired with a calibrated hedge.`,
      concepts: ["sp04.idioms"],
      difficulty: 1,
    },
    {
      id: "sp04-l04-q5",
      type: "order",
      prompt: "Order the steps that turn a heard phrase into an automatic one.",
      items: ["Collect the phrase", "Select it if you would really say it", "Store it with situation and example", "Retrieve it aloud from memory", "Use it in a real conversation", "Review it on spaced days"],
      explanation: md`Collect, select, store with context, retrieve, use, space. Skipping retrieval and use is the usual reason banks fail.`,
      concepts: ["sp04.phrase-bank", "sp04.retrieval-practice"],
      difficulty: 1,
    },
    {
      id: "sp04-l04-q6",
      type: "decision",
      prompt: md`A Dutch investor asks when the land allocation will be confirmed. You expect it in about two weeks but nothing is signed. What do you say?`,
      options: [
        { text: "\"Inshallah soon.\"", score: 0.2, feedback: "Natural among Gulf colleagues, but to this listener it may sound non-committal, and 'soon' gives no date." },
        { text: "\"We expect it within about two weeks. I'll confirm as soon as it's signed.\"", score: 1, feedback: "Calibrated (one hedge), dated, and with a commitment. Clear to any listener." },
        { text: "\"It will be confirmed on the 14th.\"", score: 0.3, feedback: "An unhedged date you cannot guarantee. If it slips, your credibility slips." },
      ],
      explanation: md`Match the wording to the listener and the strength to your evidence: hedge once, give a date, commit to follow up.`,
      concepts: ["sp04.idioms", "sp04.l1-transfer"],
      difficulty: 2,
    },
    {
      id: "sp04-l04-q7",
      type: "mcq",
      prompt: "Why are native-style idioms risky in an international meeting?",
      options: [
        "They are grammatically wrong",
        "Listeners who do not share them may misunderstand or feel excluded, as research on English as a lingua franca describes",
        "They are banned in formal English",
        "They make speech slower",
      ],
      answer: 1,
      explanation: md`Idioms work only when both sides share them. Seidlhofer's research on English as a lingua franca discusses exactly this risk.`,
      concepts: ["sp04.idioms"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp04-l04-f1", front: "Idiom rule for international meetings", back: "Know many, use few, and prefer plain words when listeners may not share the idiom.", concepts: ["sp04.idioms"] },
    { id: "sp04-l04-f2", front: "'On the same page'", back: "Agreed on the facts or plan: \"Let's make sure we're on the same page on scope.\"", concepts: ["sp04.idioms"] },
    { id: "sp04-l04-f3", front: "'Up in the air'", back: "Not decided yet: \"The date is still up in the air.\"", concepts: ["sp04.idioms"] },
    { id: "sp04-l04-f4", front: "Instead of 'low-hanging fruit'", back: "\"Quick wins\" or \"the easy improvements\".", concepts: ["sp04.idioms"] },
    { id: "sp04-l04-f5", front: "'We discussed about the tariff' becomes...", back: "\"We discussed the tariff.\"", concepts: ["sp04.l1-transfer"] },
    { id: "sp04-l04-f6", front: "'Explain me' becomes...", back: "\"Explain it to me.\"", concepts: ["sp04.l1-transfer"] },
    { id: "sp04-l04-f7", front: "'I am working here since 2020' becomes...", back: "\"I have been working here since 2020.\"", concepts: ["sp04.l1-transfer"] },
    { id: "sp04-l04-f8", front: "Phrase bank entry: four fields", back: "Situation, phrase, example sentence, register.", concepts: ["sp04.phrase-bank"] },
    { id: "sp04-l04-f9", front: "Retrieval practice (Roediger and Karpicke 2006)", back: "Recalling from memory strengthens learning more than rereading.", concepts: ["sp04.retrieval-practice"] },
    { id: "sp04-l04-f10", front: "Spaced review schedule for a new phrase", back: "Day 1, day 3, day 7, then monthly.", concepts: ["sp04.retrieval-practice"] },
    { id: "sp04-l04-f11", front: "4/3/2 (Nation 1989)", back: "Same talk, three new listeners, 4 then 3 then 2 minutes.", concepts: ["sp04.task-repetition"] },
    { id: "sp04-l04-f12", front: "'Inshallah' with non-Gulf partners", back: "Pair it with a commitment and a date: \"Inshallah, we'll sign on the 15th.\"", concepts: ["sp04.l1-transfer"] },
  ],
};

export default lesson;
