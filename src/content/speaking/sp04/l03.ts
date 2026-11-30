import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp04-l03",
  title: "Precise verbs, fewer fillers",
  summary:
    "Vague verbs and filler words make a capable speaker sound unsure. Swap 'do, make, get, handle' for verbs that carry the action, turn nominalisations back into verbs (Williams, Orwell), understand what fillers really signal (Clark and Fox Tree), and measure your filler rate so you can drive it down.",
  minutes: 40,
  objectives: [
    "You can replace vague verbs with precise ones in the ministry, project and investor contexts you work in.",
    "You can turn a nominalisation ('make a decision', 'conduct an assessment') back into a verb.",
    "You can name your own filler words and explain what 'uh' and 'um' signal to a listener.",
    "You can compute your filler rate from a recording and set a target to reduce it.",
  ],
  concepts: [
    { id: "sp04.precise-verbs", name: "Precise verbs", description: "Verbs that name the exact action (approve, delay, escalate, commission, reject) instead of all-purpose ones (do, make, get, handle, deal with). The verb carries the meaning, so the sentence gets shorter and stronger.", competency: "sp-language", related: ["sp04.nominalisation"] },
    { id: "sp04.nominalisation", name: "Nominalisation", description: "An action turned into a noun ('decide' becomes 'make a decision'). Williams's principle: put the actions in verbs and the actors as subjects. Spoken English especially prefers verbs.", competency: "sp-language", related: ["sp04.precise-verbs"] },
    { id: "sp04.filler-words", name: "Filler words and verbal tics", description: "'Uh' and 'um' signal a coming delay (Clark and Fox Tree 2002); words like 'basically', 'actually', 'like', 'you know', 'to be honest' are habits that add nothing. A few are normal; many read as uncertainty.", competency: "sp-language", related: ["sp04.filler-rate"] },
    { id: "sp04.filler-rate", name: "Filler rate", description: "Fillers counted on a recording divided by minutes spoken. A personal measure for tracking progress, not a norm to compare with others.", competency: "sp-language", related: ["sp04.filler-words"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Let the verb do the work",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`"We will do the thing with the contractor and handle the issue" sounds like someone who does not know what is happening, even when you know exactly. Precise verbs make you sound like the person in charge, and they are shorter, so you have less to formulate under stress. Fillers do the opposite: they tell the room you are searching. This lesson fixes both.`,
        },
        {
          kind: "md",
          md: md`### Vague verbs and their precise replacements

All-purpose verbs (**do, make, get, have, go, put, handle, deal with, look into, work on**) force the listener to guess the action. Under stress they are the first verbs that come, because they are the most frequent. Build a replacement set for your own work:

| Instead of... | Say... |
|---|---|
| "We did the evaluation." | "We **completed** / **scored** the evaluation." |
| "We need to do something about the delay." | "We need to **recover** two weeks." / "We need to **escalate** the delay." |
| "He got the approval." | "He **secured** / **obtained** the approval." |
| "We will handle the issue with the contractor." | "We will **negotiate** / **resolve** / **close out** the claim with the contractor." |
| "The committee will look into it." | "The committee will **review** / **investigate** / **decide on** it." |
| "Prices went down." | "Prices **fell** 30 % / **halved**." |
| "We put the project on hold." | "We **suspended** / **paused** the project." |
| "I'm working on the report." | "I'm **drafting** / **finalising** the report." |
| "We made a change to the scope." | "We **reduced** / **expanded** the scope." |

Precise is not the same as fancy. "Utilise", "facilitate" and "leverage" are longer, not more precise. **George Orwell** put it bluntly in *Politics and the English Language* (1946): "Never use a long word where a short one will do" and "If it is possible to cut a word out, always cut it out."

### Nominalisations: turn the noun back into a verb

**Joseph M. Williams** (*Style: Lessons in Clarity and Grace*) teaches one principle above all: put the **actors in the subjects** and the **actions in the verbs**. A **nominalisation** hides the action inside a noun and needs a weak verb to carry it:

| Nominalised (heavy) | Verb (clear) |
|---|---|
| "We made a decision to extend." | "We **decided** to extend." |
| "We will conduct an assessment of the bids." | "We will **assess** the bids." |
| "There was a discussion about the tariff." | "We **discussed** the tariff." |
| "Give consideration to the risk." | "**Consider** the risk." |
| "The implementation of the system will take place in May." | "We will **implement** the system in May." |
| "We are in agreement." | "We **agree**." |

In writing, nominalisations are sometimes useful. In speech they are costly: more words to formulate, and the listener has to unpack them.

### What fillers really are

**Herbert Clark and Jean Fox Tree** (2002) analysed large corpora of spontaneous speech and argued that "uh" and "um" are not noise: they are words speakers use to **signal a coming delay**, "uh" for a shorter one and "um" for a longer one. Listeners use them. So a few fillers are normal, even in native speakers.

The problem is **rate and type**. Listeners' judgements of fluency depend heavily on pauses and speed (Bosker and colleagues, 2013, studied this with learners of Dutch). Many "uh"s mark many searches, and listeners notice. Then there are **verbal tics**, words used as filler out of habit:

| Tic | What it signals | Replace with |
|---|---|---|
| "uh", "um" | "I'm still building the sentence" | A silent pause (one breath) |
| "basically", "actually" | Nothing; habit | Delete |
| "like", "you know", "I mean" | Seeking approval | Delete, or finish the sentence |
| "to be honest", "honestly" | Can imply you were not honest before | Delete |
| "kind of", "sort of" | Hedge without meaning to | Hedge on purpose, once ("probably") |
| "so, yeah..." at the end | No closer | A closer: "So my recommendation is..." |
| "very", "really" (stacked) | Inflation | A precise word: "critical", "a 40 % rise" |

### Measure it

You cannot reduce what you do not count. Record a 60 to 120 second answer, play it back, and count every filler and tic.`,
        },
        { kind: "equation", formula: "sp04-filler-rate" },
        {
          kind: "callout",
          tone: "tip",
          title: "No universal target",
          md: md`There is no research-backed 'acceptable' filler rate. Set your own baseline from three recordings, then aim to cut it by a third over a month, and watch where the fillers cluster (usually the first sentence and every transition). That is where chunks and silent pauses go.`,
        },
        { kind: "sources", refs: ["sp04-r6", "sp04-r7", "sp04-r8"] },
      ],
    },
    {
      layer: "applied",
      title: "Cleaning an answer, step by step",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "An update to a contractor's site manager",
          given: md`You open a weekly meeting with the contractor. First attempt, transcribed (about 40 seconds):

"OK, so, basically, um, we need to, like, do something about the, uh, the inverter thing, because, um, actually it's kind of a problem, you know, and, uh, we had a discussion internally and, um, we made a decision that, uh, you need to, like, get the documents to us, basically, by, um, next week. So, yeah."

Count: 9 "uh/um", 3 "basically", 2 "like", 1 "actually", 1 "kind of", 1 "you know", 1 "so, yeah". Vague verbs: "do something", "get". Nominalisations: "had a discussion", "made a decision".`,
          steps: [
            { md: md`**Count and compute.** 18 fillers and tics in 40 s, so $r = 18 / (40/60) = 27$ per minute. Most cluster at the start and around the request.` },
            { md: md`**Delete the tics.** "Basically", "like", "actually", "you know", "so, yeah" carry no meaning. Remove all of them.` },
            { md: md`**Name the action precisely.** "Do something about the inverter thing" becomes "resolve the inverter non-conformance". "Get the documents to us" becomes "submit the revised test reports".` },
            { md: md`**Un-nominalise.** "We had a discussion and made a decision" becomes "We discussed it internally and decided..."` },
            { md: md`**Replace 'uh' with a silent pause and add structure.** Open with a signpost and close with a dated request.` },
          ],
          result: md`"One item first: the inverter non-conformance. We discussed it internally and decided we can't sign off the string tests without the revised test reports. Please submit them by Thursday next week. If that date is a problem, tell me today."

About 40 words in roughly 15 seconds, zero fillers, two precise verbs ("decided", "submit"), a deadline. Same content; the second version sounds like the person who signs the certificates.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: track a week of progress",
          given: md`Monday: a 90-second recording of "tell me about your project" has 21 fillers and tics. Friday: a 120-second recording of the same prompt has 14.`,
          steps: [
            { md: md`Monday rate: $r = 21 / 1.5$.` },
            { md: md`$r_{Mon} = 14$ per minute.`, hidden: true, check: { prompt: "Monday filler rate (per minute)", answer: 14, unit: "per min", tolerance: { abs: 0.1 } } },
            { md: md`Friday rate: $r = 14 / 2$.` },
            { md: md`$r_{Fri} = 7$ per minute: half the Monday rate, even though the raw count fell only by a third. Always compare rates, not counts, because recordings differ in length.`, hidden: true, check: { prompt: "Friday filler rate (per minute)", answer: 7, unit: "per min", tolerance: { abs: 0.1 } } },
          ],
          result: md`A 50 % cut in a week on a repeated prompt is plausible, because repetition frees attention (Nation's fluency work, lesson 4). The test is whether the rate holds on a **new** prompt.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Brief your director on the status of a delayed project. Use at least three precise verbs (for example: secured, delayed, escalated) and no 'do', 'make' or 'get'.",
              "Explain to an investor what your company has achieved in the last six months. Ban the words 'basically', 'actually' and 'like'.",
              "Tell a contractor what you need from them this week. Use one signpost and a dated request.",
              "Describe a difficult decision you made at work. Say 'I decided', not 'I made a decision'.",
              "At a networking event, explain what renewable energy targets mean for Kuwait in plain words. Replace every 'uh' with a silent breath.",
              "Answer: 'Why did you leave systems engineering?' Use precise verbs for each step of your career.",
            ],
            frame: "What-So what-Now what",
            prep: 15,
            seconds: 60,
          },
          caption: "Use the filler counter. Then speak the same prompt again and compare the rate.",
        },
      ],
    },
    {
      layer: "field",
      title: "Your verb list and your filler habits",
      blocks: [
        {
          kind: "md",
          md: md`### A working verb set for your job

| Area | Precise verbs to own |
|---|---|
| Schedule | delay, slip, recover, accelerate, reschedule, sequence |
| Approvals | approve, reject, endorse, sign off, escalate, refer |
| Contracts | award, terminate, claim, waive, enforce, negotiate |
| Technical | commission, energise, connect, test, curtail, derate |
| Money | allocate, overspend, recover, save, fund, budget |
| Problems | resolve, contain, mitigate, diagnose, flag |
| People | brief, align, consult, delegate, assign |

### Know your tics

Everyone has two or three personal tics. Listen to three of your recordings and write yours down. The usual suspects for fluent second-language speakers are "basically", "actually", "so" at the start of every sentence, and "you know". Once named, they are much easier to catch.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Swapping fillers for long words.** "We will facilitate the operationalisation of..." is worse than "uh". Choose the short, exact verb.
- **Aiming for zero fillers.** Trying never to say "um" can create a new load and more freezing. Aim for fewer, and let a silent pause take their place.
- **Buzzword verbs.** "Leverage", "synergise", "action" (as a verb) and "circle back" are tired in business English. "Use", "combine", "do" (when it really is the verb) and "follow up" are fine.
- **Counting by feel.** You will underestimate your fillers by a lot. Count from a recording.`,
        },
        {
          kind: "checklist",
          title: "The weekly clean-up",
          items: [
            "Record one 90-second answer to a work question.",
            "Count fillers and tics; compute the rate per minute.",
            "Mark where they cluster (opening, transitions, the close).",
            "Rewrite the answer with precise verbs and no nominalisations.",
            "Record it again and compare the rate.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp04-l03-p1",
            type: "short",
            prompt: md`Rewrite this answer to a director's question, "What happened with the land permit?", so you could say it in under 30 seconds:

"So, um, basically, we did a lot of things with the municipality, and, uh, there was a discussion about the boundaries, and, like, they made a decision to, um, do a new survey, actually, so, uh, we are kind of waiting, you know, for them to get back to us, and, um, it's very very important because, uh, the EPC can't, like, do the mobilisation. So yeah."

Then list the fillers you removed and the vague verbs or nominalisations you replaced.`,
            rubric: [
              "Opens with the answer (what happened), not with filler or background.",
              "All tics removed (basically, like, actually, kind of, you know, so yeah) and none added.",
              "Vague verbs replaced with precise ones (requested, surveyed, mobilise, delayed).",
              "Nominalisations turned into verbs ('decided', 'discussed').",
              "States the consequence and a next step or date in concrete terms.",
              "Under about 60 words and natural to say aloud.",
            ],
            modelAnswer: md`**Rewrite:** "The municipality has asked for a new boundary survey before it issues the permit. The survey is booked for next week, and they've promised a decision within ten days after it. Until then, the EPC contractor can't mobilise. I'll update you as soon as the survey report is in."

**Removed:** um (3), uh (4), basically, like (2), actually, kind of, you know, so yeah, very very. **Replaced:** "did a lot of things" with "asked for" (the real action); "made a decision to do a new survey" with "asked for a new survey"; "get back to us" with "a decision within ten days"; "do the mobilisation" with "mobilise". (The dates in the rewrite are illustrative.)`,
            explanation: md`The clean version is shorter, starts with the news and ends with a commitment. Precise verbs did most of the work.`,
            concepts: ["sp04.precise-verbs", "sp04.nominalisation", "sp04.filler-words"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "sp04-l03-q1",
      type: "numeric",
      prompt: "You count 12 fillers in a 45-second recording. What is your filler rate per minute?",
      answer: 16,
      tolerance: { abs: 0.1 },
      unit: "per min",
      explanation: md`$r = 12 / (45/60) = 12 / 0.75 = 16$ per minute.`,
      concepts: ["sp04.filler-rate"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp04-l03-q2",
      type: "mcq",
      prompt: "According to Clark and Fox Tree (2002), what do 'uh' and 'um' do?",
      options: [
        "Nothing: they are random noise",
        "They signal that the speaker expects a delay, 'uh' a shorter and 'um' a longer one",
        "They show the speaker is lying",
        "They appear only in non-native speech",
      ],
      answer: 1,
      explanation: md`They are signals of a coming delay that listeners use. A few are normal; a high rate marks many searches.`,
      concepts: ["sp04.filler-words"],
      difficulty: 1,
    },
    {
      id: "sp04-l03-q3",
      type: "mcq",
      prompt: "Which is the best spoken version of 'We will conduct an assessment of the bids'?",
      options: ["We will do an assessment of the bids.", "We will assess the bids.", "We will facilitate a bid assessment process.", "An assessment of the bids will be conducted."],
      answer: 1,
      explanation: md`Turn the nominalisation back into the verb, with the actor as subject (Williams).`,
      concepts: ["sp04.nominalisation"],
      difficulty: 1,
    },
    {
      id: "sp04-l03-q4",
      type: "multi",
      prompt: "Which are verbal tics you can usually delete with no loss of meaning? (Select all that apply.)",
      options: ["\"basically\"", "\"you know\"", "\"because\"", "\"actually\" (used out of habit)", "\"however\""],
      answer: [0, 1, 3],
      explanation: md`"Because" and "however" carry logic. "Basically", "you know" and habitual "actually" do not.`,
      concepts: ["sp04.filler-words"],
      difficulty: 1,
    },
    {
      id: "sp04-l03-q5",
      type: "decision",
      prompt: md`Your recording shows most fillers come in the first sentence of every answer. What is the best fix?`,
      options: [
        { text: "Try hard never to say 'um' again.", score: 0.3, feedback: "Suppression adds load and can cause freezing. Replace, don't suppress." },
        { text: "Prepare two opening chunks and take one silent breath before you start.", score: 1, feedback: "The opening is where the formulator is coldest. A ready chunk and a deliberate pause target exactly that." },
        { text: "Speak faster so the fillers are less noticeable.", score: 0.1, feedback: "Speed raises the load and usually adds fillers." },
      ],
      explanation: md`Fix fillers where they cluster: an opening chunk (lesson 1) plus a silent pause.`,
      concepts: ["sp04.filler-words", "sp04.filler-rate"],
      difficulty: 2,
    },
    {
      id: "sp04-l03-q6",
      type: "mcq",
      prompt: "Which replacement for 'We need to do something about the delay' is most precise?",
      options: ["We need to facilitate a delay solution.", "We need to recover two weeks on the cabling.", "We need to handle it.", "We need to look into the delay situation."],
      answer: 1,
      explanation: md`"Recover" names the action and "two weeks on the cabling" names the target. The others are vague or inflated.`,
      concepts: ["sp04.precise-verbs"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp04-l03-f1", front: "Williams's principle", back: "Put the actors in the subjects and the actions in the verbs.", concepts: ["sp04.nominalisation"] },
    { id: "sp04-l03-f2", front: "Orwell's two rules worth memorising (1946)", back: "\"Never use a long word where a short one will do.\" \"If it is possible to cut a word out, always cut it out.\"", concepts: ["sp04.precise-verbs"] },
    { id: "sp04-l03-f3", front: "'Make a decision' becomes...", back: "'Decide.'", concepts: ["sp04.nominalisation"] },
    { id: "sp04-l03-f4", front: "'Handle the issue with the contractor' becomes...", back: "'Negotiate', 'resolve' or 'close out' the claim.", concepts: ["sp04.precise-verbs"] },
    { id: "sp04-l03-f5", front: "'We did the evaluation' becomes...", back: "'We completed (or scored) the evaluation.'", concepts: ["sp04.precise-verbs"] },
    { id: "sp04-l03-f6", front: "What 'uh' and 'um' signal (Clark and Fox Tree 2002)", back: "A coming delay: 'uh' shorter, 'um' longer.", concepts: ["sp04.filler-words"] },
    { id: "sp04-l03-f7", front: "Filler rate", back: "Fillers counted divided by minutes spoken. Compare rates, not counts.", concepts: ["sp04.filler-rate"] },
    { id: "sp04-l03-f8", front: "What replaces a filler", back: "A silent pause: one breath.", concepts: ["sp04.filler-words"] },
    { id: "sp04-l03-f9", front: "Why 'to be honest' is a bad tic", back: "It can imply you were not honest before. Delete it.", concepts: ["sp04.filler-words"] },
    { id: "sp04-l03-f10", front: "Precise is not fancy", back: "'Use', not 'utilise'. 'Help', not 'facilitate'. Short and exact.", concepts: ["sp04.precise-verbs"] },
  ],
};

export default lesson;
