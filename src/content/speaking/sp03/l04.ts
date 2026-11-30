import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp03-l04",
  title: "Clear pronunciation for Arabic speakers: clarity, not accent elimination",
  summary:
    "Your accent is part of who you are and is not the problem. A handful of features that Arabic speakers commonly carry into English (p and b, v and f, vowel length and quality, consonant clusters, word stress) can cause misunderstandings. Fix those, keep the rest, and speak with confidence.",
  minutes: 40,
  objectives: [
    "You can explain the difference between accent, comprehensibility and intelligibility, and why intelligibility is the goal.",
    "You can name the English features Arabic speakers commonly find hard and the ones Kuwaiti speakers usually already have.",
    "You can drill minimal pairs for p/b, f/v and vowel contrasts, and break up consonant clusters without adding vowels.",
    "You can repair a misunderstanding calmly when a word is misheard.",
  ],
  concepts: [
    { id: "sp03.intelligibility", name: "Intelligibility over nativeness", description: "Accent (how different speech sounds), comprehensibility (how easy it is to understand) and intelligibility (whether it is actually understood) are partly independent (Munro and Derwing 1995); the goal is intelligibility, not sounding native (Levis 2005).", competency: "sp-voice", related: ["sp03.arabic-l1-features"] },
    { id: "sp03.arabic-l1-features", name: "Arabic-influenced features", description: "Features Arabic speakers commonly carry into English: b for p, f for v, fewer vowel contrasts, extra vowels in consonant clusters, and word stress placed by Arabic rules; only some of them affect intelligibility.", competency: "sp-voice", related: ["sp03.intelligibility", "sp03.minimal-pairs"] },
    { id: "sp03.minimal-pairs", name: "Minimal pairs", description: "Pairs of words that differ in one sound (park/bark, fan/van, ship/sheep), used to train hearing and producing a contrast that matters.", competency: "sp-voice", related: ["sp03.arabic-l1-features", "sp03.articulation"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "What matters for being understood",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You studied in English and lived in the Netherlands: your English is good. If you sometimes feel your accent makes you "sound like you can't speak English", the evidence says that is mostly not what listeners judge. They judge whether they understood you and how much effort it took. A few specific sounds and stress patterns can cost you that ease with a European contractor or a foreign investor. Fixing those few is a small, finite job. Trying to erase your accent is an endless one, and unnecessary.`,
        },
        {
          kind: "md",
          md: md`### Accent, comprehensibility, intelligibility

Munro and Derwing (1995, *Language Learning*) had listeners rate second-language speech for accent strength and ease of understanding, and also write down what they heard. The three measures were related but **partly independent**: many speakers rated as strongly accented were still fully understood.

| Term | Question it answers |
|---|---|
| **Accent** | How different does this sound from the listener's own variety? |
| **Comprehensibility** | How much effort does it take to understand? |
| **Intelligibility** | Was the message actually understood? |

Levis (2005, *TESOL Quarterly*) contrasts the **nativeness principle** (aim to sound native) with the **intelligibility principle** (aim to be understood, and prioritise features that block understanding). Most of your listeners (Gulf colleagues, Indian and European contractors, Asian suppliers) are not native speakers either. Jenkins (2000) studied what blocks understanding between non-native speakers and proposed a **Lingua Franca Core**: most consonants, vowel length contrasts, keeping consonant clusters intact at the start of words, and placing the main stress (the focus word, lesson 2). Many other features, such as the exact quality of some vowels, matter much less.

So the method is **priority, not perfection**.`,
        },
        {
          kind: "md",
          md: md`### Features Arabic speakers commonly carry into English

Typical patterns described for Arabic speakers (Kharma and Hajjaj, in Swan and Smith's *Learner English*). Not every speaker has all of them; check your own recording.

| Feature | Why it happens | Example of confusion | Priority |
|---|---|---|---|
| **p said as b** | Arabic has no /p/ | "park" heard as "bark", "pill" as "bill", "project" as "broject" | High |
| **v said as f** | Standard Arabic has no /v/ | "very" sounds like "ferry", "van" like "fan" | Medium |
| **Vowel contrasts** | Arabic has three vowel qualities (short and long); English has many more | "ship/sheep", "full/fool", "bed/bad", "cup/cop" | High for length, lower for exact quality |
| **Extra vowels in clusters** | Arabic syllables do not start with two consonants | "spring" as "i-spring" or "si-pring"; "asked" as "ask-id" | High at word start |
| **Word stress** | Arabic stress follows different rules | "comMITtee" said "COMmittee"; "ecoNOMic" said "eCOnomic" | High |
| **Spelling-based vowels** | Reading every letter as written | Full vowels where English uses a weak schwa ("pho-to-gra-pher") | Medium |

Jenkins (2000) noted that **adding** a short vowel to a cluster usually damages intelligibility less than **deleting** a consonant: "si-pring" is easier to recover than "pring". If you cannot yet say the cluster cleanly, a short added vowel is the lesser problem.

### What Kuwaiti speakers usually already have

Kuwaiti Arabic has sounds that many other learners struggle with:

- **th sounds:** ث and ذ are used in Kuwaiti speech, so *think* and *this* are usually easy.
- **g and ch:** Kuwaiti speech uses a g sound (as in many words where Standard Arabic has ق) and a ch sound (چ), so *go* and *check* are usually fine.
- **r:** a tapped or rolled r is rarely a cause of misunderstanding. Low priority.

Your effort should go to the "High" rows above.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check against your own speech",
          md: md`The table describes common patterns for Arabic speakers in general, and dialects differ (for example in which vowel is inserted into clusters, and whether a speaker uses a v sound in loanwords). Record yourself reading the drill sentences below and mark only the features you actually have. A pronunciation teacher or a native-speaker friend can confirm in one session.`,
        },
        {
          kind: "flow",
          title: "From misunderstanding to fixed habit",
          steps: [
            { label: "Notice", detail: "A word is misheard, or your recording shows the feature" },
            { label: "Hear the contrast", detail: "Listen to minimal pairs until you can tell them apart" },
            { label: "Produce it slowly", detail: "Tissue test for p, throat buzz for v, hold long vowels" },
            { label: "Use it in phrases", detail: "Drill sentences with your real work words" },
            { label: "Automate", detail: "Read aloud and shadow daily for two to three weeks" },
          ],
          caption: "Pick one feature at a time. One high-priority feature per fortnight is a realistic pace.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drills: minimal pairs and your work vocabulary",
      blocks: [
        {
          kind: "md",
          md: md`### Minimal pairs and physical cues

| Contrast | Pairs | Physical cue |
|---|---|---|
| **p / b** | park / bark, pill / bill, pear / bear, pack / back, cap / cab | Hold a tissue in front of your lips: it should move for **p** (a puff of air), barely for b |
| **f / v** | fan / van, ferry / very, fine / vine, safe / save | Hand on your throat: **v** buzzes, f does not. Top teeth on lower lip for both |
| **short i / long ee** | ship / sheep, live / leave, fill / feel, bit / beat | **ee** is longer and the lips spread; short i is relaxed and short |
| **short u / long oo** | full / fool, pull / pool, look / Luke | **oo** is longer with rounded lips |
| **e / a** | bed / bad, pen / pan, set / sat | **a** (as in *bad*) opens the jaw more |

### Clusters and stress on your own work words

| Word | Watch for | Say it as |
|---|---|---|
| **project** | p, stress | **PRO**-ject (noun) |
| **specifically** | cluster sp, stress | spe-**CI**-fi-cally (no "i-spe...") |
| **strategy** | cluster str | **STRA**-te-gy |
| **procurement** | p, stress | pro-**CURE**-ment |
| **committee** | stress | com-**MIT**-tee |
| **development** | stress | de-**VEL**-op-ment |
| **photovoltaic** | p, v, stress | pho-to-vol-**TA**-ic |
| **asked** | final cluster | "askt", one syllable |

### Drill sentences (read aloud daily)

1. "The **p**roject **p**lan was a**pp**roved by the **p**rocurement committee." (p)
2. "**V**ery few in**v**estors **v**isited the **v**enue." (v)
3. "We **s**pecifically a**sked** for the **str**ategy **p**a**p**er." (clusters, p)
4. "Please **leave** the **sheet** on the **desk**." (long vowels and e)`,
        },
        {
          kind: "worked",
          title: "Rewriting an answer that was misheard",
          mode: "worked",
          given: md`Illustrative. In a call with a European investor, you say: "We have, eh, a, a broject, a solar blant, eh, for, for the beoble in the north, and we are, eh, isbecially looking at the berformance." The investor asks: "Sorry, a solar... blanket?"`,
          steps: [
            { md: md`**Do not panic or apologise for your English.** A misheard word is normal in any accent. Repair it calmly: "A solar **p**lant. A power station." Repeating with a synonym gives the listener a second route to the meaning.` },
            { md: md`**Rebuild the message in thought groups** (lesson 1): "We're developing a solar **plant** / in the **north** of Kuwait. / What we're focusing on / is its **performance** in dust and heat."` },
            { md: md`**Mark the pronunciation hot spots:** **p**lant, **p**erformance, de**v**eloping (v), **f**ocusing; cluster in "plant" (pl, no extra vowel); stress per**FOR**mance, de**VEL**oping.` },
            { md: md`**Slow down on the hot words, not the whole sentence.** Give "plant" and "performance" a clear p with a puff of air and full stress. Everything else at normal pace.` },
            { md: md`**Cut the fillers that pile up around hard words.** Most "eh" sounds came just before p-words: anticipation of a hard sound. Practising those words in advance removes the hesitation as well as the sound error.` },
          ],
          result: md`The repaired answer is clear and sounds confident, not because the accent disappeared but because the four words that carry the meaning are now intelligible. The calm repair ("A solar plant. A power station.") is itself a sign of fluency.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Describe your current project to a foreign investor, focusing on clear p, v and stressed syllables in project, performance, development.",
              "Explain the procurement process for a public tender in Kuwait to a visiting contractor.",
              "A listener mishears 'plant' as 'blanket'. Repair it calmly and continue your point.",
              "Tell a job interviewer about a specific problem you solved, with clean clusters in specifically, strategy and asked.",
              "Talk about why you chose to study sustainable energy, reading slowly on any word you find difficult.",
            ],
            frame: "Past-Present-Future",
            prep: 15,
            seconds: 60,
          },
          caption: "Before you start, write down three hot words for the prompt. Play back and check only those three.",
        },
      ],
    },
    {
      layer: "field",
      title: "Speaking with your accent, confidently",
      blocks: [
        {
          kind: "md",
          md: md`### Repair phrases (memorise)

| Instead of... | Say... |
|---|---|
| "Sorry, sorry, my English..." | "Let me put that another way." |
| Repeating the same word louder | "A **p**lant. A power station." (word plus synonym) |
| Giving up on a number | "Fifteen. One-five. I'll put it in the email." |
| "You understand?" | "Does that make sense?" (rising) |
| Avoiding a word you find hard | Use it, slowly, and practise it after the meeting. |

### Where it shows up

- **Foreign contractors and investors:** prioritise numbers, names and technical terms. Spell or write anything critical.
- **Job interviews and panels:** prepare the five words you will certainly say (your title, your project, your field) and drill them.
- **Arabic-speaking colleagues:** they share your features and understand you easily. Do not over-correct in a way that sounds unnatural to them.
- **Your accent is an identity, not an error.** A Kuwaiti engineer who speaks clear English with a Kuwaiti accent sounds like exactly that: credible.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Chasing a native accent.** It is slow, rarely achieved by adults, and not what listeners need. Fix what blocks understanding.
- **Apologising for your English.** It shifts attention from your content to your language and makes you sound less sure. Repair, do not apologise.
- **Working on everything at once.** One feature at a time, with daily drills, for two to three weeks.
- **Over-correcting.** Exaggerated sounds in a real meeting draw attention. Exaggerate in practice, then relax to natural in the meeting.
- **Avoiding hard words.** Avoidance limits your vocabulary and makes the fear bigger. Use the word and drill it afterwards.`,
        },
        {
          kind: "checklist",
          title: "Your pronunciation plan",
          items: [
            "Record yourself reading the four drill sentences.",
            "Mark which features you actually have (p, v, vowels, clusters, stress).",
            "Pick the one highest-priority feature for the next two weeks.",
            "Drill its minimal pairs and your own work words for five minutes daily.",
            "Prepare repair phrases for when a word is misheard.",
            "Re-record after two weeks and compare.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp03-l04-p1",
            type: "short",
            prompt: md`Write a 30-second introduction of yourself and your work for a job interview or a foreign investor (about 60 to 75 words). Then list the five words in it you are most likely to mispronounce, saying for each which feature is involved (p/b, v/f, vowel, cluster, stress) and how you will practise it. Add the repair phrase you will use if one is misheard.`,
            rubric: [
              "The introduction is clear and structured (who you are, what you do, what you are focusing on), about 60 to 75 words, without filler.",
              "Five hot words are realistic for the text and correctly matched to the feature involved.",
              "Each practice method is specific (minimal pair, tissue or throat test, stress marking, slow then normal speed).",
              "Includes a calm repair phrase (word plus synonym or rephrase), not an apology for one's English.",
              "Framing aims at clarity and intelligibility, not accent elimination.",
            ],
            modelAnswer: md`**Introduction:** "I'm a renewable energy project manager at Kuwait's Ministry of Electricity, Water and Renewable Energy. I trained as a systems engineer and did my master's in sustainable energy technology in the Netherlands. Today I manage solar projects from procurement through to commissioning. What I focus on specifically is performance: how plants behave in dust and summer heat, and how we deliver them on time."

**Hot words:**
1. **project** (p, stress PRO-ject): tissue test, then "project plan, project people".
2. **procurement** (p, stress pro-CURE-ment): slow, then normal speed, stress marked.
3. **specifically** (cluster sp, stress spe-CI-fi-cally): no vowel before s; "s-pe" slowly.
4. **performance** (p, stress per-FOR-mance): puff of air on p, stress on FOR.
5. **delivery / deliver** (v, stress de-LIV-er): hand on throat for the buzz.

**Repair phrase:** "Let me put that another way: we buy and build the plants."`,
            explanation: md`A good answer prepares the specific words that carry the message and has a calm repair ready. The accent stays; the misunderstandings go.`,
            concepts: ["sp03.arabic-l1-features", "sp03.minimal-pairs", "sp03.intelligibility"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "A friend says he is embarrassed by his Arabic accent in English and wants to sound American. In under a minute, explain to him what actually matters and what he should work on.",
          keyPoints: [
            "Accent, comprehensibility and intelligibility are partly independent (Munro and Derwing): strong accents can be fully understood.",
            "The goal is intelligibility, not nativeness (Levis).",
            "Prioritise the features that block understanding: p/b, vowel length, clusters, word and sentence stress.",
            "Many listeners are non-native speakers too; what matters between them is the Lingua Franca Core (Jenkins).",
            "Work on one feature at a time with minimal pairs and daily drills; repair misunderstandings calmly instead of apologising.",
          ],
        },
        { kind: "sources", refs: ["sp03-r7", "sp03-r8", "sp03-r9", "sp03-r10"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp03-l04-q1",
      type: "mcq",
      prompt: "What did Munro and Derwing (1995) find about accent and intelligibility?",
      options: [
        "Any noticeable accent makes speech unintelligible",
        "Accent strength and intelligibility are partly independent: strongly accented speech can be fully understood",
        "Only native accents are comprehensible",
        "Accent has no effect at all on listening effort",
      ],
      answer: 1,
      explanation: md`They were related but separable. That is why the goal is intelligibility, not accent elimination.`,
      concepts: ["sp03.intelligibility"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp03-l04-q2",
      type: "multi",
      prompt: "Which of these are commonly reported for Arabic speakers of English? (Select all that apply.)",
      options: [
        "b used for p",
        "f used for v",
        "An extra vowel inserted into initial consonant clusters",
        "Difficulty with the th sound in all Arabic dialects",
        "Fewer vowel contrasts than English",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`Arabic lacks /p/ and /v/ and initial clusters, and has fewer vowel qualities. Kuwaiti and other Gulf dialects keep ث and ذ, so th is often not a problem.`,
      concepts: ["sp03.arabic-l1-features"],
      difficulty: 1,
    },
    {
      id: "sp03-l04-q3",
      type: "mcq",
      prompt: "Which physical cue helps you produce a clear English /p/?",
      options: ["Hand on the throat to feel a buzz", "A tissue in front of the lips that moves with a puff of air", "Rounding the lips", "Touching the tongue to the teeth"],
      answer: 1,
      explanation: md`English /p/ at the start of a stressed syllable has a puff of air (aspiration). The throat buzz is the cue for v.`,
      concepts: ["sp03.minimal-pairs"],
      difficulty: 1,
    },
    {
      id: "sp03-l04-q4",
      type: "decision",
      prompt: "An investor mishears \"plant\" as \"blanket\". What is the best response?",
      options: [
        { text: "\"Sorry, my English is not very good.\"", score: 0.1, feedback: "Draws attention to your language, not your content, and lowers confidence in both." },
        { text: "\"A plant. A power station.\" Then continue your point.", score: 1, feedback: "Calm repair with a synonym: a second route to the meaning." },
        { text: "Say \"plant\" again three times, louder.", score: 0.3, feedback: "Louder does not fix a p/b issue; a synonym does." },
      ],
      explanation: md`Repair, do not apologise. A word plus a synonym solves most mishearings instantly.`,
      concepts: ["sp03.intelligibility"],
      difficulty: 1,
    },
    {
      id: "sp03-l04-q5",
      type: "mcq",
      prompt: "According to Jenkins (2000), if you cannot yet say \"spring\" cleanly, which is less damaging to intelligibility?",
      options: ["Deleting the s (\"pring\")", "Adding a short vowel (\"si-pring\")", "Both are equally damaging", "Replacing it with a different word every time"],
      answer: 1,
      explanation: md`Addition keeps all the consonants, so the listener can recover the word; deletion removes information.`,
      concepts: ["sp03.arabic-l1-features"],
      difficulty: 2,
    },
    {
      id: "sp03-l04-q6",
      type: "order",
      prompt: "Order the steps for fixing one pronunciation feature.",
      items: ["Notice the feature in a recording or a misunderstanding", "Learn to hear the contrast with minimal pairs", "Produce it slowly with a physical cue", "Use it in phrases with your work words", "Automate with daily reading aloud and shadowing"],
      explanation: md`Perception before production, then context, then automation.`,
      concepts: ["sp03.minimal-pairs"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp03-l04-f1", front: "Accent vs comprehensibility vs intelligibility", back: "How different it sounds / how much effort it takes / whether it is understood (Munro and Derwing 1995).", concepts: ["sp03.intelligibility"] },
    { id: "sp03-l04-f2", front: "Intelligibility principle", back: "Aim to be understood and prioritise features that block understanding, not to sound native (Levis 2005).", concepts: ["sp03.intelligibility"] },
    { id: "sp03-l04-f3", front: "Lingua Franca Core", back: "Jenkins (2000): the features that matter most between non-native speakers: consonants, vowel length, initial clusters, main stress.", concepts: ["sp03.intelligibility"] },
    { id: "sp03-l04-f4", front: "Why Arabic speakers say b for p", back: "Arabic has no /p/. Cue: a tissue moves with the puff of air on p.", concepts: ["sp03.arabic-l1-features"] },
    { id: "sp03-l04-f5", front: "f vs v cue", back: "Hand on the throat: v buzzes, f does not.", concepts: ["sp03.minimal-pairs"] },
    { id: "sp03-l04-f6", front: "Why 'i-spring'?", back: "Arabic syllables do not start with two consonants, so a vowel is inserted.", concepts: ["sp03.arabic-l1-features"] },
    { id: "sp03-l04-f7", front: "Sounds Kuwaiti speakers usually already have", back: "th (ث ذ), g, and ch (چ).", concepts: ["sp03.arabic-l1-features"] },
    { id: "sp03-l04-f8", front: "Minimal pair", back: "Two words differing in one sound (park/bark, ship/sheep) used to train a contrast.", concepts: ["sp03.minimal-pairs"] },
    { id: "sp03-l04-f9", front: "Instead of \"Sorry, my English...\" say", back: "\"Let me put that another way.\"", concepts: ["sp03.intelligibility"] },
    { id: "sp03-l04-f10", front: "Stress: committee, development, procurement", back: "com-MIT-tee, de-VEL-op-ment, pro-CURE-ment.", concepts: ["sp03.arabic-l1-features"] },
  ],
};

export default lesson;
