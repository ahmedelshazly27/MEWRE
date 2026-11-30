import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp07-l03",
  title: "Body language without myths, in person and on camera",
  summary:
    "What the evidence does and does not say about non-verbal communication: why the 7-38-55 rule is a misreading of Mehrabian, why power posing's hormone claims failed to replicate, and what is worth practising instead: steady eye contact, open and still posture, gestures that help you speak, and presence on video calls.",
  minutes: 35,
  objectives: [
    "You can explain what Mehrabian actually measured and why 7-38-55 does not apply to normal speech.",
    "You can state what failed to replicate in power posing and what modest effect remains debated.",
    "You can use eye contact, stillness and gestures to look composed and to help your own speaking.",
    "You can set up and run a video call so you look and sound present.",
  ],
  concepts: [
    { id: "sp07.mehrabian-myth", name: "The 7-38-55 misreading", description: "Mehrabian's 1967 experiments measured how listeners judged liking from single words when tone and face contradicted the word; the 7-38-55 split does not describe how meaning is carried in ordinary speech.", competency: "sp-presence", related: ["sp07.power-pose-replication"] },
    { id: "sp07.power-pose-replication", name: "Power posing and replication", description: "Carney, Cuddy and Yap (2010) reported hormone and risk-taking changes after expansive poses; Ranehill and colleagues (2015) found no hormone or behaviour effect in a larger sample, leaving only a debated effect on feeling powerful.", competency: "sp-presence", related: ["sp07.mehrabian-myth"] },
    { id: "sp07.composed-stillness", name: "Composed stillness", description: "A settled posture, steady gaze held for a few seconds at a time, and no fidgeting; it reads as calm and lets gestures carry meaning when you use them.", competency: "sp-presence", related: ["sp07.gesture-load"] },
    { id: "sp07.gesture-load", name: "Gestures lighten the load", description: "Gesturing while explaining is linked to lower cognitive load for the speaker (Goldin-Meadow and colleagues, 2001), so natural gestures can help a second-language speaker keep the thread.", competency: "sp-presence", related: ["sp07.composed-stillness"] },
    { id: "sp07.video-presence", name: "Presence on video calls", description: "Camera at eye level, face lit from the front, clear audio, looking at the lens for key points, hiding self-view, and explicit turn-taking to make up for lost cues and audio delay.", competency: "sp-presence", related: ["sp07.composed-stillness"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Two famous myths, and what the evidence supports",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`When you pause in English, you feel exposed, and your body shows it: eyes go to the ceiling, hands fidget, you shift your weight. People read that as uncertainty even when your content is strong. Much body language advice is myth, so you could waste effort on poses and percentages. A few evidence-based habits make you look calm while you think, and one of them, gesturing, actually helps you find words.`,
        },
        {
          kind: "md",
          md: md`### Myth 1: "Only 7 % of communication is words"

The 7-38-55 rule comes from two 1967 studies by Albert **Mehrabian** and colleagues. Listeners heard **single words** (such as "dear" or "maybe") spoken in a positive, neutral or negative tone, and in one study saw photographs of faces. They judged how much the speaker **liked** the listener. When word, tone and face **contradicted** each other, tone and face dominated the judgement, and Mehrabian combined the results into a formula of 7 % words, 38 % voice and 55 % face. In *Silent Messages* (1971) he states that the formula applies to communication about feelings and attitudes, not to communication in general.

So the honest version is narrow: **when your words and your tone or face disagree about how you feel, people believe the tone and face.** If you say "I'm happy to take questions" while looking at the floor, they hear reluctance. It does **not** mean that your content barely matters. In a ministry briefing or an investor meeting, the words carry the meaning.

### Myth 2: "Two minutes of power posing changes your hormones"

Dana **Carney**, Amy **Cuddy** and Andy Yap (*Psychological Science*, 2010) reported that two minutes in expansive poses raised testosterone, lowered cortisol and increased risk-taking. Eva **Ranehill** and colleagues (*Psychological Science*, 2015) repeated the study with about 200 participants and found **no effect on hormones or risk-taking**, only a small effect on self-reported feelings of power. In 2016 Carney, the first author, published a statement that she no longer believed the effects were real. Cuddy and colleagues (2018) later argued, in a review of the wider literature, that posture can affect how powerful people **feel**. That narrower claim is still debated.

Use it at most as this: standing upright and taking up normal space before a talk may help you feel a little steadier. Do not expect a hormone shift.

### What the evidence does support

| Habit | What it does | Evidence |
|---|---|---|
| **Steady eye contact in short holds** | Reads as attention and confidence; staring reads as aggression | Binetti and colleagues (2016) found people preferred mutual gaze of about 3 seconds on average, with most preferences between 2 and 5 seconds |
| **Looking away while thinking** | Normal and useful: averting the gaze while thinking is associated with better performance on hard questions | Glenberg and colleagues (1998) found that averting gaze helped people answer difficult questions. Look away briefly, then come back. |
| **Gesturing while you explain** | Helps the speaker, not just the listener | Goldin-Meadow and colleagues (2001): people who gestured while explaining maths remembered more of an unrelated memory task, which suggests gesture reduces cognitive load |
| **Stillness between gestures** | Makes you look settled; makes gestures stand out | Practitioner consensus rather than a single study; treat as a craft rule |
| **Facial expression that matches the words** | Avoids the mismatch Mehrabian measured | Mehrabian (1967, 1971), within its narrow scope |`,
        },
        {
          kind: "matrix",
          title: "What your body says while you pause",
          xAxis: ["Body moving or fidgeting", "Body still and settled"],
          yAxis: ["Eyes lost (ceiling, floor, phone)", "Eyes on people, or a brief look away and back"],
          cells: [
            { label: "Composed but distracted", detail: "Calm body, eyes lost. Reads as disengaged. Bring the eyes back to the listener." },
            { label: "Thinking, in control", detail: "The target. A silent pause with a still body and a steady gaze reads as confidence." },
            { label: "Lost", detail: "Fidgeting and searching eyes. This is what turns a pause into 'he cannot speak English'." },
            { label: "Restless", detail: "Engaged eyes, busy body. Plant your feet and rest your hands between gestures." },
          ],
          caption: "The top-right cell is where you want to be during every pause. The words can wait two seconds.",
        },
        {
          kind: "md",
          md: md`### Video calls: what changes

Jeremy **Bailenson** (*Technology, Mind, and Behavior*, 2021) proposed four causes of video call fatigue: prolonged close-up eye gaze, constantly seeing yourself, reduced mobility, and the extra effort of sending and reading non-verbal cues. On top of that, small audio delays disrupt turn-taking, so people talk over each other or leave long gaps.

Practical consequences: set the camera at eye level about an arm's length away, light your face from the front (a window in front of you, not behind), use a headset or a decent microphone, **hide self-view** after checking your frame, and look at the lens (not the faces) when you make your key point. Because cues are weaker, make turn-taking explicit: "Let me pause there. Ahmed, what's your view?"`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drilling the composed pause",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Fixing a stressed answer: words and body together",
          given: md`Illustrative. In a review meeting the director asks: "Why is the grid connection date slipping?" Recorded answer (40 seconds): looking at the ceiling, "Ehh... it's because, ehh, the, the study, the grid study, it was, ehh, delayed by the, from the transmission side, and then also the contractor, they, ehh..." Hands rub together; you rock on the chair; the sentence restarts three times.`,
          steps: [
            { md: md`**Step 1, separate the two problems.** The words have no structure (cause, then a second cause, no impact or action). The body signals panic during each "ehh": gaze up, hands rubbing, rocking. Both together read as "he doesn't know".` },
            { md: md`**Step 2, replace the filler with a composed pause.** Breathe out, look briefly down at your notes or away, then come back to the director's eyes. Two seconds of silence with a still body reads as thinking.` },
            { md: md`**Step 3, signpost the structure out loud.** "There are two reasons." Saying the number commits you to a structure and gives you a beat to formulate the first one.` },
            { md: md`**Step 4, use a counting gesture.** Raise one finger with the first reason, two with the second. The gesture holds your place in the structure and, per Goldin-Meadow's work, may lighten the load of formulating.` },
            { md: md`**Step 5, finish with impact and action, then stop and be still.** Hands rest on the table, gaze on the director. Stillness after the last sentence signals "I have finished", so you do not add filler.` },
          ],
          result: md`(Pause, breath, eyes back to the director.) "There are two reasons. | One: the transmission study came back four weeks late. | Two: the contractor's revised single-line diagram needs another review. | Together that moves energisation by about six weeks. | I've asked for a joint workshop next Tuesday to recover two of those weeks." (Hands still. Silence.)`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Your director asks: 'Why is the project behind schedule?' Answer with a counting gesture for each reason.",
              "On a video call, an investor asks: 'What makes you think customers will pay for this?' Look at the lens for your main point.",
              "A colleague asks in a corridor: 'What did you think of the contractor's proposal?' Hold eye contact in short holds.",
              "At a conference Q&A: 'How does Kuwait compare with the rest of the Gulf on solar?' Start with a two-second composed pause.",
              "Explain to a visitor how a solar tender works in Kuwait, using your hands to show the stages.",
              "Record yourself answering any prompt with the sound off on playback. Rate your stillness from 1 to 5.",
            ],
            frame: "PREP",
            prep: 15,
            seconds: 60,
          },
          caption: "Record on video if you can. Watch once with sound off (body only) and once with eyes closed (voice and words only).",
        },
        {
          kind: "md",
          md: md`### Phrases that go with the pause

| Instead of... | Say... (then pause, still) |
|---|---|
| "Ehh, ehh..." while looking at the ceiling | "Let me think about that for a second." |
| Restarting the sentence three times | "There are two reasons." (one finger) |
| "So, yeah, that's it, I think, basically" | (Stop. Hands still. Look at the person.) |
| Talking over someone on video | "Sorry, go ahead." (then wait) |
| Silence after your point on video | "Let me pause there. Any questions on that?" |`,
        },
      ],
    },
    {
      layer: "field",
      title: "Presence in the rooms you work in",
      blocks: [
        {
          kind: "md",
          md: md`### Settings and norms

- **Ministry meetings:** sit upright, notebook open, phone face down or away. When a senior official speaks, stop writing and look at them. When you answer, look mainly at the person who asked, then include the room.
- **Elders and senior officials in Kuwait:** norms around eye contact, sitting posture and where you sit with senior people and elders are stronger than in Dutch or American settings. Follow the room and the cues of your seniors. (Track 7, علوم الرجاجيل, covers these in detail.)
- **Mixed-gender settings:** handshakes and eye contact norms vary by person. Let the other person lead: if a woman offers her hand, shake it; if not, a nod and hand on the chest is respectful and common.
- **Investor and customer meetings:** lean slightly forward when listening, open hands on the table, nod to acknowledge, and do not fill their pauses.
- **Panels and stages:** plant your feet, gesture from the waist up, and look at different parts of the room for a sentence or two each.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Quoting 7-38-55 in a talk.** Educated audiences increasingly know it is a misreading; it costs you credibility.
- **Rehearsed, mechanical gestures.** A gesture planned for every sentence looks staged. Plan only counting and showing gestures; let the rest come naturally.
- **Staring to look confident.** Long unbroken eye contact reads as aggression. Hold for a few seconds, look away briefly, come back.
- **The video call slump.** Laptop on your lap, camera below the chin, backlit by a window. You look tired and far away.
- **Watching yourself on video.** Self-view pulls your eyes and attention away from the people. Check the frame, then hide it.`,
        },
        {
          kind: "checklist",
          title: "Two minutes before a video call",
          items: [
            "Camera at eye level, about an arm's length away; face lit from the front.",
            "Headset or microphone tested; notifications off.",
            "Self-view hidden after checking the frame.",
            "Notes placed near the camera, so reading them does not look like looking away.",
            "First sentence and main point ready; plan to look at the lens when you say it.",
          ],
        },
        {
          kind: "feynman",
          prompt: md`A colleague tells you before a big presentation: "Remember, 93 % of communication is non-verbal, so do a power pose in the toilet for two minutes." Explain to them, in your own words, what the research actually shows on both claims and what you would do instead.`,
          keyPoints: [
            "Mehrabian's studies used single words and judgements of liking when tone, face and words conflicted.",
            "The 7-38-55 formula applies only to feelings and attitudes in those mismatched conditions, as Mehrabian himself said, not to ordinary communication.",
            "The original power-pose hormone and risk effects did not replicate in a larger study (Ranehill and colleagues, 2015), and the first author later disowned them.",
            "Only a modest and debated effect on feeling powerful remains.",
            "What to do instead: rehearse the content, match face and tone to the words, steady eye contact in short holds, still posture, natural gestures that help you speak.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp07-l03-p1",
            type: "short",
            prompt: md`You will brief an assistant undersecretary in person next week on a delayed solar project, then repeat the briefing on a video call to an international consultant. Write a short presence plan: three specific things you will do with your eyes, posture and hands in the room, three specific things you will change for the video call, and the exact sentence you will use to hand over turns on the call.`,
            rubric: [
              "In-room actions are specific and evidence-consistent (short eye-contact holds, stillness during pauses, counting or showing gestures), not myths.",
              "Respects senior-official norms in Kuwait (posture, phone away, following the room's cues).",
              "Video-call changes address set-up (camera height, light, audio) and attention (hiding self-view, looking at the lens for key points).",
              "Includes an explicit turn-taking sentence suited to audio delay.",
              "Does not rely on power posing or the 7-38-55 rule.",
            ],
            modelAnswer: md`**In the room:** (1) Phone away, sit upright with my notes open; when the assistant undersecretary speaks I stop writing and look at him. (2) Before each answer, a breath and a two-second composed pause, then eye contact in short holds, looking down at notes only to pick up a number. (3) One counting gesture for "two reasons", and hands resting on the table between points.

**On the video call:** (1) Laptop on a stand so the camera is at eye level, window in front of me, headset on. (2) Self-view hidden after the frame check; notes placed just below the camera. (3) I look at the lens when I state the new date and the recovery plan.

**Turn-taking sentence:** "Let me pause there, because there's a short delay on the line. What's your view on the recovery plan?"`,
            explanation: md`A good presence plan is concrete, fits the setting and replaces myths with habits that have evidence or clear practical sense behind them.`,
            concepts: ["sp07.composed-stillness", "sp07.video-presence", "sp07.gesture-load"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp07-r5", "sp07-r6", "sp07-r7"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp07-l03-q1",
      type: "mcq",
      prompt: md`What did Mehrabian's 1967 studies actually measure?`,
      options: [
        "How much of a business presentation listeners remembered",
        "How listeners judged a speaker's liking from single words when tone and face conflicted with the word",
        "How much meaning is carried by words in everyday conversation",
        "How body posture affects hormones",
      ],
      answer: 1,
      explanation: md`Single words, judgements of liking, contradictory cues. The 7-38-55 split does not apply to ordinary speech.`,
      concepts: ["sp07.mehrabian-myth"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp07-l03-q2",
      type: "multi",
      prompt: md`Which statements about power posing are accurate? (Select all that apply.)`,
      options: [
        "A larger replication (Ranehill and colleagues, 2015) found no effect on testosterone or cortisol.",
        "The first author of the 2010 study later said she no longer believed the effects were real.",
        "Power posing reliably doubles testosterone in two minutes.",
        "A modest effect on self-reported feelings of power is still debated.",
      ],
      answer: [0, 1, 3],
      explanation: md`The hormone and risk-taking effects failed to replicate. What remains is a debated effect on how powerful people feel.`,
      concepts: ["sp07.power-pose-replication"],
      difficulty: 1,
    },
    {
      id: "sp07-l03-q3",
      type: "mcq",
      prompt: md`Binetti and colleagues (2016) found people preferred mutual gaze of about how long, on average?`,
      options: ["Under half a second", "About 3 seconds", "About 10 seconds", "As long as possible"],
      answer: 1,
      explanation: md`About 3 seconds on average, most preferences between 2 and 5 seconds. Hold, look away briefly, come back.`,
      concepts: ["sp07.composed-stillness"],
      difficulty: 1,
    },
    {
      id: "sp07-l03-q4",
      type: "decision",
      prompt: md`Mid-answer, you lose the word you need. What do you do with your body?`,
      options: [
        { text: "Stop, breathe out, glance briefly away or at your notes, then return your eyes to the listener and continue.", score: 1, feedback: "A composed pause: brief gaze aversion while thinking is normal, and returning the eyes signals control." },
        { text: "Keep staring at the listener and say 'ehh' until the word comes.", score: 0.3, feedback: "The filler and the fixed stare both read as strain." },
        { text: "Look at the ceiling, rub your hands and restart the sentence.", score: 0, feedback: "This is the 'lost' quadrant: it turns a normal pause into visible panic." },
      ],
      explanation: md`The pause is not the problem. What your eyes and hands do during the pause decides how it reads.`,
      concepts: ["sp07.composed-stillness"],
      difficulty: 2,
    },
    {
      id: "sp07-l03-q5",
      type: "multi",
      prompt: md`Which actions improve presence on a video call? (Select all that apply.)`,
      options: [
        "Camera at eye level",
        "Sitting with a bright window behind you",
        "Hiding self-view after checking the frame",
        "Looking at the lens when you make your key point",
        "Explicitly handing over turns by name",
      ],
      answer: [0, 2, 3, 4],
      explanation: md`A window behind you silhouettes your face. The other four address set-up, attention and the turn-taking problems of video calls (Bailenson, 2021).`,
      concepts: ["sp07.video-presence"],
      difficulty: 1,
    },
    {
      id: "sp07-l03-q6",
      type: "mcq",
      prompt: md`Why might gesturing help you, as a second-language speaker, keep the thread?`,
      options: [
        "Because 55 % of meaning is in the body",
        "Because gesturing while explaining is linked to lower cognitive load for the speaker",
        "Because it raises testosterone",
        "It does not help the speaker, only the audience",
      ],
      answer: 1,
      explanation: md`Goldin-Meadow and colleagues (2001) found people who gestured while explaining did better on a concurrent memory task, suggesting gesture lightens the speaker's load.`,
      concepts: ["sp07.gesture-load"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp07-l03-f1", front: "7-38-55: what it really means", back: "Only that when words contradict tone and face about feelings, people believe the tone and face (Mehrabian, 1967). Not a rule for ordinary speech.", concepts: ["sp07.mehrabian-myth"] },
    { id: "sp07-l03-f2", front: "Power posing: what failed to replicate", back: "Hormone and risk-taking effects (Ranehill and colleagues, 2015, about 200 participants). A debated effect on feeling powerful remains.", concepts: ["sp07.power-pose-replication"] },
    { id: "sp07-l03-f3", front: "Preferred eye-contact hold", back: "About 3 seconds on average, most people between 2 and 5 (Binetti and colleagues, 2016).", concepts: ["sp07.composed-stillness"] },
    { id: "sp07-l03-f4", front: "Looking away while thinking", back: "Normal and useful (Glenberg and colleagues, 1998). Look away briefly, then come back to the listener.", concepts: ["sp07.composed-stillness"] },
    { id: "sp07-l03-f5", front: "Gesture and cognitive load", back: "Gesturing while explaining is linked to lower load for the speaker (Goldin-Meadow and colleagues, 2001).", concepts: ["sp07.gesture-load"] },
    { id: "sp07-l03-f6", front: "The composed pause", back: "Breathe out, brief glance away, eyes back, still hands, then speak. Two seconds of silence reads as thinking.", concepts: ["sp07.composed-stillness"] },
    { id: "sp07-l03-f7", front: "Bailenson's four causes of video call fatigue", back: "Close-up eye gaze, constant self-view, reduced mobility, extra effort on non-verbal cues.", concepts: ["sp07.video-presence"] },
    { id: "sp07-l03-f8", front: "Video set-up in one line", back: "Camera at eye level, light in front, headset, self-view hidden, look at the lens for the key point.", concepts: ["sp07.video-presence"] },
    { id: "sp07-l03-f9", front: "Instead of 'So, yeah, that's it, basically'", back: "Stop. Hands still. Look at the person. Silence signals you have finished.", concepts: ["sp07.composed-stillness"] },
    { id: "sp07-l03-f10", front: "Turn-taking line for video", back: "'Let me pause there. [Name], what's your view?'", concepts: ["sp07.video-presence"] },
  ],
};

export default lesson;
