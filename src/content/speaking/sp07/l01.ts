import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp07-l01",
  title: "The 30-second introduction",
  summary:
    "Introducing yourself is the one speech you can fully prepare. Build a 30-second introduction with Present, Past, Future and a hook for the listener, adapt it to the ministry, investors, a conference and a social event, and rehearse it until it is a single chunk you no longer have to formulate.",
  minutes: 35,
  objectives: [
    "You can explain, using Levelt's model, why a memorised introduction removes the stalls you get under stress.",
    "You can deliver a 30-second introduction (about 70 words) in Present, Past, Future order with a hook.",
    "You can switch between a ministry, investor, conference and social version without rewriting from scratch.",
    "You can introduce other people and handle the moment someone forgets or mispronounces your name.",
  ],
  concepts: [
    { id: "sp07.thirty-second-intro", name: "The 30-second introduction", description: "A prepared self-introduction of about 60 to 80 words: who you are now, what led here, what you are working towards, and a hook that gives the listener something to ask about.", competency: "sp-presence", related: ["sp07.prepared-chunk", "sp07.audience-version"] },
    { id: "sp07.prepared-chunk", name: "Introduction as a prepared chunk", description: "A rehearsed introduction is retrieved as one formulaic sequence, so the speaker skips conceptualising and formulating and only articulates, which frees working memory under stress.", competency: "sp-presence", related: ["sp07.thirty-second-intro"] },
    { id: "sp07.audience-version", name: "Audience versions", description: "One core introduction with a swappable lead identity and hook: the ministry role leads in government settings, the venture leads with investors, the topic leads at a conference.", competency: "sp-presence", related: ["sp07.thirty-second-intro"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why the introduction is the easiest win",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You introduce yourself several times a week: to a visiting delegation at the ministry, to a contractor's new project director, to an investor on a call, at a conference coffee break. It is the first 30 seconds people hear from you, and it is exactly the moment stress is highest and your English stalls. It is also the only speech you can prepare word for word, so it is where practice pays back fastest.`,
        },
        {
          kind: "md",
          md: md`### Why introductions go wrong under stress

Willem **Levelt's** model of speaking (*Speaking: From Intention to Articulation*, 1989) splits speech into three stages: **conceptualise** (decide what to say), **formulate** (choose words and grammar) and **articulate** (move the mouth). In your first language the first two run almost automatically. In a second language, formulating takes conscious effort, and under stress the working memory it needs is partly taken by the stress itself. So when someone says "tell me a bit about yourself", you are deciding *what* to say (which of your several roles? how much?) and *how* to say it at the same time. That is where the pauses come from.

A prepared introduction removes both jobs. Pawley and Syder (1983) argued that native-like fluency rests on a large store of **memorised sequences** that are retrieved whole instead of built word by word; Alison **Wray** (*Formulaic Language and the Lexicon*, 2002) developed this into the idea that formulaic sequences save processing effort. A rehearsed introduction is one long formulaic sequence: you retrieve it and articulate it. Your working memory stays free to read the room.

### The structure: Present, Past, Future, plus a hook

| Part | Question it answers | Length | Example (ministry) |
|---|---|---|---|
| **Present** | Who are you now? | 1 sentence | "I'm a project manager in the renewable energy sector at the Ministry of Electricity, Water and Renewable Energy." |
| **Past** | What led you here? | 1 sentence | "I trained as a systems engineer and did my master's in sustainable energy in the Netherlands." |
| **Future** | What are you working towards? | 1 sentence | "Right now I'm focused on getting large solar projects from tender to grid connection faster." |
| **Hook** | What can they ask you about? | half a sentence | "...which means I spend a lot of time on grid studies, so I'd love to hear how you handle them." |

Present first, because it answers the real question (why should I listen to you?). Past gives credibility in one line, not a CV. Future gives direction. The **hook** is the part most people forget: it hands the other person an easy next question, so the conversation continues without you having to carry it.

### How long is 30 seconds?

Conversational English is commonly measured at roughly 130 to 160 words per minute. At 140 words per minute, 30 seconds is about **70 words**: three or four sentences. If your draft is 150 words, it is a one-minute speech, and people stop listening around the halfway point.`,
        },
        {
          kind: "flow",
          title: "The 30-second introduction",
          steps: [
            { label: "Name and greeting", detail: "Handshake, name clearly, slight pause" },
            { label: "Present", detail: "Role and organisation, one sentence" },
            { label: "Past", detail: "One credential that explains you" },
            { label: "Future", detail: "What you are working on or towards" },
            { label: "Hook", detail: "Something they can ask about, or a question back" },
          ],
          caption: "Five beats, about 70 words. The hook turns a monologue into a conversation.",
        },
        {
          kind: "md",
          md: md`### Phrases to memorise

| Instead of... | Say... |
|---|---|
| "Ehh, so, my name is... I am working in the ministry, in the, ehh, renewable sector, like a project manager, yes." | "Hi, I'm [name]. I'm a renewable energy project manager at the Ministry of Electricity and Water." |
| "I did many things before, I was engineer in logistics, then I studied..." | "I started as a systems engineer, then did my master's in sustainable energy in the Netherlands." |
| "And also I have some start-up things, it's complicated." | "On the side, I co-founded an early-stage company in [sector]." |
| "That's it, basically." | "So that's me. What brings you here today?" |
| "Sorry, my English..." | (Say nothing. Pause, smile, carry on.) |

### Introducing other people

The convention in English is to say the name of the more senior person first and present the other person to them: "Director, may I introduce Sarah Lee, the contractor's new project director. Sarah, this is Eng. [name], who leads our grid connection work." Add one fact that gives them a reason to talk: "You've both worked on Shagaya-type desert sites." In Kuwait, the same logic holds: the senior person, the elder or the host is addressed first.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Building and drilling your introduction",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "From a rambling introduction to a clear one",
          given: md`At a conference reception, a stranger says "So, what do you do?" A transcript of a typical stressed answer (illustrative, about 95 words, 45 seconds with pauses): "Ehh, so, I'm... I work in the ministry, MEW, well now it's MEWRE, electricity and water and renewables. I'm in the renewable sector, like a PM, project management. Before that I was, ehh, systems engineer, in logistics, automation, like warehouses. And I studied, my master was in the Netherlands, sustainable energy. And also, ehh, I have some start-ups, but it's, you know, early. So yeah. That's basically, ehh, what I do."`,
          steps: [
            { md: md`**Step 1, diagnose.** Count the problems: 6 fillers ("ehh" four times, "like" twice), 3 restarts ("I'm... I work", "MEW, well now"), no order (present, past, past, present, then a vague ending), and no hook. The listener has nothing to ask except "what start-ups?", which you did not want to discuss.` },
            { md: md`**Step 2, decide the lead identity for this audience.** At an energy conference, the ministry role leads. The ventures become one line or are left out. Decide this *before* the event, not while speaking.` },
            { md: md`**Step 3, write one sentence per beat.** Present: "I'm a renewable energy project manager at Kuwait's Ministry of Electricity, Water and Renewable Energy." Past: "I started as a systems engineer in logistics automation and did my master's in sustainable energy in the Netherlands." Future: "These days I'm focused on getting large solar projects to grid connection faster."` },
            { md: md`**Step 4, add the hook.** "...so I'm here mostly for the grid integration sessions. What about you?" The hook names a topic they can pick up and hands the turn back with a question.` },
            { md: md`**Step 5, cut to time.** Read it aloud with a timer: about 65 words, 28 seconds at a calm pace. Remove anything that needs explaining (the old ministry acronym, the start-ups).` },
            { md: md`**Step 6, mark the pauses.** Put a deliberate pause after your name and after each beat. A silent pause at a sentence boundary sounds composed; a filler in the middle of a phrase sounds lost.` },
          ],
          result: md`"Hi, I'm [name]. | I'm a renewable energy project manager at Kuwait's Ministry of Electricity, Water and Renewable Energy. | I started as a systems engineer and did my master's in sustainable energy in the Netherlands. | These days I'm focused on getting large solar projects to grid connection faster, | so I'm here mostly for the grid integration sessions. What brings you here?" (about 65 words, under 30 seconds, | marks a pause).`,
        },
        {
          kind: "md",
          md: md`### Four versions from one core

Keep Past the same in every version. Swap the lead identity in Present and the hook.

| Setting | Lead with | Hook |
|---|---|---|
| **Ministry** (delegation, contractor) | Your role and the project | "...so this week I'm mostly on the grid study for [project]." |
| **Investor or customer** | The venture and the problem it solves | "...we're testing that now with a pilot, and I'd like your view on the market." |
| **Conference or panel** | The topic you speak on | "...which is what I'll talk about on the panel this afternoon." |
| **Social** (expat dinner, friends of friends) | The human version, less title | "I work on solar projects for the government, which in Kuwait means a lot of time thinking about dust." |

A word of judgement: at ministry events, lead with the ministry role and keep any private venture out unless asked. Mixing the two can look like you are using a public position to promote a private company.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "A visiting delegation member at the ministry asks: 'And what is your role here?'",
              "A conference attendee at the coffee break: 'So, what do you do?'",
              "An investor opens a video call: 'Before we start, tell me a bit about yourself.'",
              "A new contractor project director shakes your hand: 'Nice to meet you, I don't think we've met.'",
              "At a friend's dinner with expats: 'How do you know the host, and what do you do?'",
              "You are asked to introduce yourself to a room of 15 people around a table, in 20 seconds.",
            ],
            frame: "Past-Present-Future",
            prep: 15,
            seconds: 30,
          },
          caption: "Deliver each version in 30 seconds. Say it in the order Present, Past, Future, then the hook. Repeat each prompt three times: the third run should have zero fillers.",
        },
        {
          kind: "md",
          md: md`### Drill: 4/3/2 for introductions

Paul **Nation's** 4/3/2 technique (Nation, 1989) has a learner give the same talk three times to new listeners in 4, then 3, then 2 minutes; the repetition under time pressure increased speed and reduced hesitations. Adapt it: say your introduction in **60, then 45, then 30 seconds**, out loud, ideally recorded. The shrinking time forces you to drop the extras and keep the core, and the repetition turns the core into one chunk.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Introductions in real rooms",
      blocks: [
        {
          kind: "md",
          md: md`### Names: yours and theirs

- **Say your name slowly and pause after it.** People hear a name once and are usually too polite to ask again. If your name is often misheard in English, have a short anchor ready ("Fahad, F-A-H-A-D").
- **Repeat their name once, naturally:** "Nice to meet you, Sarah." It helps you remember and signals attention.
- **When you forget a name:** "I'm sorry, remind me of your name?" is normal in English and costs nothing. Faking it for an hour costs more.
- **When someone mispronounces yours:** correct once, lightly, early: "It's [name], but don't worry, everyone gets that." After that, let it go.
- **Titles in Kuwait:** in English at the ministry, people often keep "Eng." or "Dr." with the name, and "Your Excellency" for ministers. Follow how others in the room address the person.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The CV recital:** listing every role in order. Nobody needs your history, they need one line that explains you.
- **The apology opener:** "Sorry, my English is not so good." It draws attention to the problem and lowers the listener's expectations before you have said anything. Your English is good; say the prepared version.
- **Too many identities:** ministry, two start-ups, a podcast, a conference. Lead with one, mention at most one more.
- **No hook:** the introduction ends, and there is silence. Always end with a topic or a question.
- **Speeding up:** nerves make you rush, and rushed speech is harder to understand in any accent. Slow down at the name.`,
        },
        {
          kind: "checklist",
          title: "Before any event",
          items: [
            "Which identity leads here: ministry, venture or topic?",
            "My introduction is about 70 words and I have said it out loud three times today.",
            "I know my hook and one question to hand the turn back.",
            "I know the names and titles of the two or three people I most want to meet.",
            "I have a one-line answer ready for the most likely follow-up question.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp07-l01-p1",
            type: "short",
            prompt: md`Write the exact words of two 30-second introductions you will actually use this month: (a) to a contractor's new project director at a ministry kick-off meeting; (b) to an investor at the start of a video call. Mark the pauses with |. Each must be 55 to 80 words.`,
            rubric: [
              "Each version follows Present, Past, Future in that order, with one sentence per beat.",
              "Each is 55 to 80 words, and therefore close to 30 seconds at a calm pace.",
              "The lead identity fits the audience: the ministry role leads in (a); the venture and its problem lead in (b), with no private venture promotion in (a).",
              "Each ends with a hook or a question that hands the turn to the other person.",
              "No fillers, apologies or vague words ('things', 'stuff', 'basically'); concrete nouns and verbs.",
              "Pauses are marked at beat boundaries, including after the name.",
            ],
            modelAnswer: md`**(a) Ministry kick-off:** "Good morning, I'm [name]. | I'm the project manager for [project] on the ministry side, so I'll be your main counterpart. | I started as a systems engineer and did my master's in sustainable energy in the Netherlands. | My priority for the next three months is a clean grid connection plan, | so I'd like to understand early how your team handles grid studies." (about 65 words)

**(b) Investor call:** "Thanks for making the time. I'm [name]. | I co-founded [venture], which [one-line problem and solution]. | My background is systems engineering and a master's in sustainable energy, and I work on utility-scale solar projects in Kuwait, so I know the buyer side well. | We're now running our first pilot, | and I'd value your view on how you see this market." (about 65 words)`,
            explanation: md`Strong introductions are short, ordered and audience-specific, and they end by giving the other person something to say.`,
            concepts: ["sp07.thirty-second-intro", "sp07.audience-version"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp07-r1", "sp07-r2", "sp07-r10"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp07-l01-q1",
      type: "mcq",
      prompt: md`In Levelt's model, which stages does a fully rehearsed introduction mostly remove from the live effort of speaking?`,
      options: ["Articulating only", "Conceptualising and formulating", "Listening and articulating", "None: rehearsal only changes your confidence"],
      answer: 1,
      explanation: md`You have already decided what to say (conceptualise) and how (formulate), so you retrieve it as a chunk and only articulate. That frees working memory under stress.`,
      concepts: ["sp07.prepared-chunk"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp07-l01-q2",
      type: "numeric",
      prompt: md`At a calm 140 words per minute, how many words fit in a 30-second introduction?`,
      answer: 70,
      tolerance: { abs: 2 },
      unit: "words",
      explanation: md`$140 \times 0.5 = 70$ words, about three or four sentences.`,
      concepts: ["sp07.thirty-second-intro"],
      difficulty: 1,
    },
    {
      id: "sp07-l01-q3",
      type: "order",
      prompt: "Put the parts of the 30-second introduction in order.",
      items: ["Name and greeting", "Present: role now", "Past: one credential", "Future: what you are working towards", "Hook or question back"],
      explanation: md`Present first answers "why listen to you"; Past adds credibility; Future gives direction; the hook keeps the conversation going.`,
      concepts: ["sp07.thirty-second-intro"],
      difficulty: 1,
    },
    {
      id: "sp07-l01-q4",
      type: "decision",
      prompt: md`At a ministry-hosted workshop, a consultant asks what you do. You also co-founded a start-up that could one day sell to the ministry. Best introduction?`,
      options: [
        { text: "Lead with the ministry role and your project focus; mention the start-up only if asked directly.", score: 1, feedback: "Right: in a government setting the public role leads, and promoting a private venture there can look like a conflict of interest." },
        { text: "Mention both equally so they know all your roles.", score: 0.4, feedback: "Two identities in 30 seconds dilutes both, and pitching the venture at a ministry event is a judgement risk." },
        { text: "Lead with the start-up because it is more interesting.", score: 0, feedback: "Wrong setting: you are there as a ministry official." },
      ],
      explanation: md`Choose the lead identity for the audience before the event. One lead, at most one secondary mention.`,
      concepts: ["sp07.audience-version"],
      difficulty: 2,
    },
    {
      id: "sp07-l01-q5",
      type: "multi",
      prompt: "Which make an introduction weaker? (Select all that apply.)",
      options: [
        "Opening with 'Sorry, my English is not good'",
        "Ending with a question back to the listener",
        "Listing every previous job in order",
        "Pausing briefly after your name",
        "Naming three different organisations you belong to",
      ],
      answer: [0, 2, 4],
      explanation: md`Apologies, CV recitals and too many identities weaken it. A question back and a pause after your name strengthen it.`,
      concepts: ["sp07.thirty-second-intro"],
      difficulty: 1,
    },
    {
      id: "sp07-l01-q6",
      type: "mcq",
      prompt: md`What is the main job of the "hook" at the end of an introduction?`,
      options: [
        "To impress the listener with an achievement",
        "To give the listener an easy topic or question so the conversation continues",
        "To ask for a business card",
        "To fill time until 30 seconds is reached",
      ],
      answer: 1,
      explanation: md`The hook hands the turn over with something to pick up, so you do not have to carry the next silence.`,
      concepts: ["sp07.thirty-second-intro"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp07-l01-f1", front: "The 30-second introduction: four beats", back: "Present (role now), Past (one credential), Future (what you are working towards), Hook (a topic or question back).", concepts: ["sp07.thirty-second-intro"] },
    { id: "sp07-l01-f2", front: "30 seconds is about how many words?", back: "About 70 words at 140 words per minute: three or four sentences.", concepts: ["sp07.thirty-second-intro"] },
    { id: "sp07-l01-f3", front: "Why a rehearsed introduction stops the pauses", back: "It is retrieved as one chunk: no live conceptualising or formulating (Levelt), so working memory is free under stress.", concepts: ["sp07.prepared-chunk"] },
    { id: "sp07-l01-f4", front: "Formulaic sequences (Pawley and Syder; Wray)", back: "Memorised multi-word sequences retrieved whole; a large store of them underpins native-like fluency and saves processing effort.", concepts: ["sp07.prepared-chunk"] },
    { id: "sp07-l01-f5", front: "Ministry event: which identity leads?", back: "The ministry role and the project. Keep private ventures out unless asked.", concepts: ["sp07.audience-version"] },
    { id: "sp07-l01-f6", front: "Instead of 'That's it, basically.'", back: "'So that's me. What brings you here today?'", concepts: ["sp07.thirty-second-intro"] },
    { id: "sp07-l01-f7", front: "Introducing two people: whose name first?", back: "Address the more senior person first and present the other to them, then add one fact they share.", concepts: ["sp07.audience-version"] },
    { id: "sp07-l01-f8", front: "You forgot their name", back: "'I'm sorry, remind me of your name?' Normal in English; much better than faking it.", concepts: ["sp07.thirty-second-intro"] },
    { id: "sp07-l01-f9", front: "4/3/2 adapted for introductions", back: "Say it in 60, then 45, then 30 seconds. Shrinking time keeps the core; repetition makes it a chunk (Nation, 1989).", concepts: ["sp07.prepared-chunk"] },
    { id: "sp07-l01-f10", front: "Instead of 'Sorry, my English...'", back: "Say nothing about it. Pause, smile, deliver the prepared version.", concepts: ["sp07.thirty-second-intro"] },
  ],
};

export default lesson;
