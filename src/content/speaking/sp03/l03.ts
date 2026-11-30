import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp03-l03",
  title: "Breath, volume, articulation and shadowing",
  summary:
    "Your voice is built on breath. Breathe at the pauses, project to the furthest listener without shouting, finish every word, articulate final consonants, and use reading aloud and shadowing to train rhythm and clarity until they are automatic.",
  minutes: 35,
  objectives: [
    "You can breathe at thought-group boundaries so you finish sentences at full voice.",
    "You can adjust volume to a room, a table or a microphone without straining.",
    "You can run a five-minute articulation warm-up before an important meeting.",
    "You can run a shadowing session correctly and say what the evidence for it does and does not show.",
  ],
  concepts: [
    { id: "sp03.projection", name: "Breath and projection", description: "Being heard clearly by the furthest listener through breath taken at pauses and steady exhalation, not by straining the throat; volume aimed at the back of the room and held to the last word.", competency: "sp-voice", related: ["sp03.articulation", "sp03.vocal-habits"] },
    { id: "sp03.articulation", name: "Articulation", description: "Forming sounds fully and precisely (especially consonants and word endings) so that words are recognisable at normal speed; trained with slow over-articulation and warm-ups.", competency: "sp-voice", related: ["sp03.projection", "sp03.minimal-pairs"] },
    { id: "sp03.shadowing", name: "Shadowing", description: "Repeating a recording of a fluent speaker aloud almost simultaneously, copying rhythm, stress and intonation; evidence is strongest for listening and perception, with possible gains in prosody.", competency: "sp-voice", related: ["sp03.sentence-stress", "sp03.intonation"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Breath first, then sound, then clarity",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In a ministry meeting room with an air conditioner running, or at a diwaniya with ten conversations at once, a soft voice that fades at the end of sentences makes people lean in, ask you to repeat, and eventually stop listening. Under stress breathing gets shallow, the voice tightens and the last words disappear. A few mechanical habits fix this, and they also calm the nerves: slow exhalation is the same tool sp01 uses against anxiety.`,
        },
        {
          kind: "md",
          md: md`### Breath: the power supply

Speech is produced on the **out-breath**. Air from the lungs vibrates the vocal folds, and the mouth shapes the sound. Three consequences:

1. **Breathe at the pauses.** If your thought groups are short (lesson 1), you can take a quick, silent breath at each boundary. Long, unbroken sentences run out of air, and the end of the sentence (often the focus word) comes out weak, creaky (vocal fry) or rushed.
2. **Breathe low.** When you are tense, breathing moves up into the chest and shoulders. A slower breath that expands the lower ribs and belly gives steadier air. Voice teachers such as Kristin Linklater build their training on this relaxed, low breath.
3. **Exhale slowly.** A longer out-breath than in-breath is the calming technique from sp01. Before you speak, one slow exhalation lowers tension and gives you a steady stream for the first sentence.

### Volume: aim at the furthest listener

**Projection** is not shouting. It means enough breath and an open mouth so that the furthest person hears you without effort, while your throat stays relaxed.

- In noise, speakers raise their voices automatically: the **Lombard effect**, described by Étienne Lombard in 1911. That reflex helps, but it often comes as strain in the throat. Better: speak a little slower, open the mouth more and support with breath.
- **Hold volume to the end of the sentence.** English puts the focus word late; if volume drops on the last word, the listener loses the key information.
- **Microphones and video calls:** speak at normal conversational volume, keep a steady distance from the microphone and let it do the work. On video, clarity (articulation and pace) matters more than loudness.

### Articulation: finish the words

**Articulation** is how precisely you shape sounds. Under pressure, speakers drop word endings: "We need the repor sen by Thursday". Final consonants carry grammar (*asked*, *plants*, *contractor's*) and meaning (*plan* vs *plant*). Jenkins (2000) found consonants to be central to intelligibility between non-native speakers. Slow, exaggerated articulation in practice makes normal-speed articulation cleaner in the meeting.`,
        },
        {
          kind: "flow",
          title: "Five-minute warm-up before an important meeting",
          steps: [
            { label: "1. Breathe (1 min)", detail: "Four slow breaths: in through the nose, longer out through the mouth" },
            { label: "2. Release (1 min)", detail: "Roll shoulders, loosen jaw, yawn, hum on 'mmm' to feel vibration in the lips" },
            { label: "3. Articulate (1 min)", detail: "Lip and tongue drills: 'pa-ta-ka' repeated, slowly then faster" },
            { label: "4. Read aloud (1 min)", detail: "Your first three sentences, over-articulated at half speed" },
            { label: "5. Say it for real (1 min)", detail: "Same sentences at normal speed, full voice to the last word" },
          ],
          caption: "Do it in the car, an empty office or a corridor. It wakes up the voice and slows the breath at the same time.",
        },
        {
          kind: "md",
          md: md`### Reading aloud and shadowing

**Reading aloud** separates delivery from content: the words are fixed, so all your attention can go to pace, stress, breath and articulation. It is the safest place to automate the habits of this module.

**Shadowing** means playing a recording of a fluent speaker and repeating it aloud a fraction of a second behind, like a shadow, copying rhythm, stress and tune. It became popular in interpreter training and in English teaching in Japan. Hamada (2016, *Language Teaching Research*) reviewed and tested it with Japanese learners: the evidence is strongest for **listening comprehension and sound perception**, with weaker and more mixed evidence for speaking. Use it to train your ear and your rhythm; do not expect it alone to make you fluent in spontaneous speech. That still needs the speak-drill and task repetition (sp01).

**How to shadow well:**

1. Choose 1 to 2 minutes of clear speech in the style you want (a calm interview, a good conference talk, a news reader).
2. Listen once with the transcript.
3. Shadow with the transcript, then without it.
4. Record yourself shadowing and compare one sentence at a time: stress, falls, pauses.
5. Repeat the same clip on several days. Repetition is what makes the pattern automatic.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drills: breath points, endings and shadowing",
      blocks: [
        {
          kind: "worked",
          title: "Rebuilding a mumbled investor answer",
          mode: "worked",
          given: md`Illustrative. At a networking event an investor asks what you work on. You answer in one long breath, quieter and faster towards the end, with a creaky last few words:

"So I work at the ministry on, eh, renewable projects, mainly solar, and, eh, before that I was a systems engineer in logistics, and now also I'm, eh, working on some startups in, eh, energy and, and, AI and things like that you know."`,
          steps: [
            { md: md`**Fix the content first.** One identity, one link, one hook: "I manage renewable energy projects at Kuwait's electricity ministry. Before that I was a systems engineer. On the side, I'm building early ventures in energy."` },
            { md: md`**Mark breath points** at each boundary (//): "I manage renewable energy projects // at Kuwait's electricity ministry. // Before that // I was a systems engineer. // On the side, // I'm building early ventures in energy."` },
            { md: md`**Mark focus words and endings to finish:** "re**new**able energy pro**jects** // at Kuwait's electricity **min**istry. // Before **that** // I was a **sys**tems engineer. // On the **side**, // I'm building early ventures in **en**ergy." Final consonants to articulate: projec**ts**, ministr**y**, buil**d**ing, ventur**es**.` },
            { md: md`**Over-articulate once at half speed**, opening the mouth more than feels natural, then say it at normal speed. Keep volume steady on "energy": it is the hook the investor will ask about.` },
            { md: md`**Check the result:** five short breath groups instead of one long one; no creak at the end; the last word is the loudest content word.` },
          ],
          result: md`The improved answer is shorter and gives the investor a clear hook ("ventures in energy") at full voice. Breathing at the boundaries is what keeps the last word strong; articulating endings makes it sound educated and precise, which is how you want to come across.`,
        },
        {
          kind: "md",
          md: md`### Articulation drills (memorise and repeat daily)

| Drill | Say it | Target |
|---|---|---|
| Final consonants | "plants, projects, costs, asked, signed, scheduled" | Every ending audible |
| -ed endings | "asked (t), planned (d), connected (id)" | The three sounds of -ed |
| Clusters | "strategy, structure, transmission, specifically" | No extra vowels (lesson 4) |
| p and b | "the project's budget, a big plant, people and policy" | Clear p with a puff of air |
| Lip and tongue | "pa-ta-ka, pa-ta-ka" | Speed with precision |
| Sentence | "The transformer test results were sent to the client last Thursday." | Finish every word |

### Phrases when the room is hard

| Instead of... | Say... |
|---|---|
| Speaking louder and faster | (slower, more open) "Let me say that again more **clearly**." |
| "Can you hear me? Eh, hello?" on a call | "Can you **hear** me clearly?" (once, then continue) |
| Mumbling a number | "Twenty-**three** million. Two-three." |
| Trailing off "...and so on" | Finish the list, then stop with a fall. |`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "An investor at a networking event asks: what do you work on? Answer in short breath groups, full voice to the last word.",
              "Read your next briefing's first three sentences aloud, over-articulated, then at normal speed.",
              "Explain a technical point (for example, why PV output drops in summer heat) to a large meeting room, projecting to the back.",
              "On a video call, update your team on one project in one minute, with clear endings on every number.",
              "Tell a story about your time in the Netherlands, finishing every sentence at full volume.",
            ],
            frame: "What-So what-Now what",
            prep: 15,
            seconds: 60,
          },
          caption: "Play back and listen to the last two words of each sentence: are they as clear and loud as the first two?",
        },
      ],
    },
    {
      layer: "field",
      title: "Using your voice in real rooms",
      blocks: [
        {
          kind: "md",
          md: md`### Where it shows up

- **Large ministry meeting rooms:** speak to the person furthest from you, not to the one beside you. Slow down slightly; long rooms blur fast speech.
- **Diwaniya:** many voices at once. Lean in, slow down, open the mouth more rather than raising your volume; wait for a gap rather than speaking over an elder.
- **Conference stage:** use the microphone at normal volume and steady distance; your job is clarity and pauses, not loudness.
- **Video calls:** a headset or a decent microphone matters more than volume. Pause after questions because of latency.
- **Long days:** your voice tires. Drink water, avoid repeated throat clearing, and do not try to talk over loud music at events if you have a talk the next morning.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Shouting from the throat.** Strain makes the voice tight and tires it quickly. Breath and an open mouth carry further.
- **Fading on the last word.** The focus word in English is often the last content word. If it fades, the point is lost.
- **Holding your breath when nervous.** Then you start the first sentence short of air. One slow exhalation before you speak.
- **Shadowing without listening back.** Repeating a clip without comparing your recording against it trains little. Compare sentence by sentence.
- **Expecting shadowing to fix spontaneous fluency.** The evidence is strongest for listening and perception. Pair it with impromptu drills.`,
        },
        {
          kind: "checklist",
          title: "Daily voice routine (10 minutes)",
          items: [
            "Five-minute warm-up: breathe, release, pa-ta-ka, read aloud, say it for real.",
            "Two minutes of articulation drills from the table.",
            "Three minutes of shadowing a clip you have chosen for the week.",
            "Once a week, record a one-minute talk and check: last words audible, no creak, breath at boundaries.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp03-l03-p1",
            type: "short",
            prompt: md`You will open a 20-minute presentation on a ministry solar programme to about 40 people in a large meeting room, with a microphone that sometimes fails. Write (1) your first three sentences marked with breath points (//) and bold focus words, (2) the five-minute warm-up you will do beforehand, and (3) what you will do if the microphone fails.`,
            rubric: [
              "Three opening sentences that are short, with breath points at boundaries and one bold focus word per breath group.",
              "Warm-up includes breath (slow exhalation), release, articulation and reading the opening aloud.",
              "Microphone plan: project to the back row with breath and an open mouth, slow down, do not strain the throat.",
              "Mentions holding volume to the last word and articulating word endings, especially numbers.",
              "No invented programme figures; any numbers are placeholders or labelled illustrative.",
            ],
            modelAnswer: md`**(1) Opening:** "Good morning. // Today I'll show you **where** our solar programme stands, // **what's** holding it back, // and the **two** decisions we need from this room. // Let's start with the **numbers**."

**(2) Warm-up (corridor, 5 minutes):** four slow breaths with long exhalations; shoulder rolls, jaw loosening and humming; "pa-ta-ka" slow then fast; the opening read aloud at half speed, over-articulated; then at normal speed and full voice.

**(3) If the microphone fails:** say "I'll speak up," step forward towards the room, slow down, open the mouth more and aim at the back row, breathing at every boundary. No shouting from the throat. Check with the back row once: "Can you hear me clearly at the back?" and continue.`,
            explanation: md`A strong plan treats the voice as preparation: short breath groups, a routine, and a calm fallback that relies on breath rather than strain.`,
            concepts: ["sp03.projection", "sp03.articulation"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp03-r6", "sp03-r9", "sp03-r3"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp03-l03-q1",
      type: "mcq",
      prompt: "Why do the last words of long sentences often come out weak or creaky?",
      options: [
        "English grammar requires falling volume",
        "The speaker runs out of breath because there were no breath points at boundaries",
        "Final words are always function words",
        "Microphones cut off sentence endings",
      ],
      answer: 1,
      explanation: md`Speech runs on the out-breath. Short thought groups with breaths at boundaries keep enough air for the focus word, which is often last.`,
      concepts: ["sp03.projection"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp03-l03-q2",
      type: "mcq",
      prompt: "What does the Lombard effect describe?",
      options: [
        "Speakers raising their voice automatically in noise",
        "Listeners preferring deeper voices",
        "Voice loss after long talks",
        "Speech getting faster when nervous",
      ],
      answer: 0,
      explanation: md`Described by Étienne Lombard in 1911. Useful reflex, but better done with breath and an open mouth than with throat strain.`,
      concepts: ["sp03.projection"],
      difficulty: 1,
    },
    {
      id: "sp03-l03-q3",
      type: "multi",
      prompt: "Which statements about shadowing are supported by the evidence reviewed by Hamada (2016)? (Select all that apply.)",
      options: [
        "The strongest evidence is for listening comprehension and sound perception",
        "Shadowing alone reliably makes spontaneous speech fluent",
        "Recording yourself and comparing with the model makes practice more useful",
        "Repeating the same clip on several days helps patterns become automatic",
      ],
      answer: [0, 2, 3],
      explanation: md`The evidence is strongest for listening and perception. Comparison and repetition are standard good practice. Shadowing does not replace spontaneous speaking drills.`,
      concepts: ["sp03.shadowing"],
      difficulty: 2,
    },
    {
      id: "sp03-l03-q4",
      type: "decision",
      prompt: "The microphone fails five minutes into your talk to 40 people. What do you do?",
      options: [
        { text: "Carry on at the same volume; they will manage.", score: 0, feedback: "The back half of the room stops hearing you." },
        { text: "Step forward, slow down, open the mouth more and speak to the back row with breath support; check once that the back can hear.", score: 1, feedback: "Projection from breath, not strain, plus one check." },
        { text: "Raise your voice as loud as you can from the throat.", score: 0.3, feedback: "Audible for a few minutes, then your voice tightens and tires." },
      ],
      explanation: md`Projection is breath, openness and pace, aimed at the furthest listener.`,
      concepts: ["sp03.projection"],
      difficulty: 1,
    },
    {
      id: "sp03-l03-q5",
      type: "order",
      prompt: "Order the five-minute warm-up.",
      items: ["Slow breaths with long exhalations", "Release: shoulders, jaw, humming", "Articulation: pa-ta-ka", "Read the opening aloud at half speed", "Say the opening at normal speed and full voice"],
      explanation: md`Breath, then release, then articulators, then the actual words slowly, then at real speed.`,
      concepts: ["sp03.articulation", "sp03.projection"],
      difficulty: 1,
    },
    {
      id: "sp03-l03-q6",
      type: "mcq",
      prompt: "How is the -ed ending pronounced in \"asked\", \"planned\" and \"connected\"?",
      options: ["id, id, id", "t, d, id", "d, t, id", "t, t, d"],
      answer: 1,
      explanation: md`After voiceless sounds -ed is /t/ (asked), after voiced sounds /d/ (planned), after t or d it adds a syllable /id/ (connected).`,
      concepts: ["sp03.articulation"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp03-l03-f1", front: "Speech runs on...", back: "The out-breath. Breathe at thought-group boundaries.", concepts: ["sp03.projection"] },
    { id: "sp03-l03-f2", front: "Projection", back: "Being heard by the furthest listener through breath and an open mouth, not throat strain.", concepts: ["sp03.projection"] },
    { id: "sp03-l03-f3", front: "Lombard effect (1911)", back: "Speakers raise their voice automatically in noise.", concepts: ["sp03.projection"] },
    { id: "sp03-l03-f4", front: "The word you must not fade on", back: "The last content word: in English it is often the focus word.", concepts: ["sp03.projection"] },
    { id: "sp03-l03-f5", front: "Five-minute warm-up", back: "Breathe, release, pa-ta-ka, read the opening slowly, say it for real.", concepts: ["sp03.articulation"] },
    { id: "sp03-l03-f6", front: "-ed endings", back: "/t/ after voiceless (asked), /d/ after voiced (planned), /id/ after t or d (connected).", concepts: ["sp03.articulation"] },
    { id: "sp03-l03-f7", front: "Shadowing", back: "Repeating a fluent recording a fraction of a second behind, copying rhythm, stress and tune.", concepts: ["sp03.shadowing"] },
    { id: "sp03-l03-f8", front: "What shadowing is best evidenced for", back: "Listening comprehension and sound perception (Hamada 2016). Weaker evidence for spontaneous speaking.", concepts: ["sp03.shadowing"] },
    { id: "sp03-l03-f9", front: "Why read aloud?", back: "The words are fixed, so all attention goes to pace, stress, breath and articulation.", concepts: ["sp03.articulation"] },
    { id: "sp03-l03-f10", front: "Instead of mumbling a number, say", back: "\"Twenty-**three** million. Two-three.\"", concepts: ["sp03.articulation"] },
  ],
};

export default lesson;
