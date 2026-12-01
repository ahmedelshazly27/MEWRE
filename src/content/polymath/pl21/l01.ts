import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl21-l01",
  title: "How language works: signs, universal grammar and Sapir-Whorf",
  summary:
    "Three big ideas about language: Saussure's arbitrary sign (and the bouba/kiki exception), Chomsky's universal grammar and the fight over how children learn to speak, and the Sapir-Whorf question of whether your language shapes how you think, with the evidence that survives (Russian blues, absolute directions) and the myths that do not (Eskimo snow words, Hopi time).",
  minutes: 30,
  takeaway:
    "Words are mostly arbitrary labels, children learn grammar astonishingly fast (why is still debated), and language nudges what you habitually notice but does not imprison what you can think.",
  apply:
    "This week, pick one distinction that Arabic forces and English does not (for example عم versus خال against 'uncle'), and one the other way round. Write two lines on each: what the distinction makes a speaker notice, and whether a speaker of the other language could still think it.",
  objectives: [
    "You can explain Saussure's arbitrariness of the sign and name the main exception (sound symbolism, bouba/kiki).",
    "You can state Chomsky's universal grammar and the poverty-of-the-stimulus argument, and give the strongest objections to it.",
    "You can distinguish the strong (determinism) and weak (relativity) versions of the Sapir-Whorf hypothesis and say which evidence supports which.",
    "You can spot a language myth (Eskimo snow words, Hopi has no time) and correct it politely.",
  ],
  concepts: [
    { id: "pl21.arbitrary-sign", name: "Arbitrariness of the sign", description: "Saussure (Course in General Linguistics, 1916): there is no natural link between the sound of a word and its meaning; 'tree', 'arbre' and 'shajara' all work because a community agrees on them.", competency: "pl-culture", related: ["pl21.sound-symbolism"] },
    { id: "pl21.sound-symbolism", name: "Sound symbolism (bouba/kiki)", description: "The limited but real exception to arbitrariness: across many languages people match 'bouba' to a rounded shape and 'kiki' to a spiky one (Köhler, 1929; Ramachandran and Hubbard, 2001).", competency: "pl-culture", related: ["pl21.arbitrary-sign"] },
    { id: "pl21.universal-grammar", name: "Universal grammar", description: "Chomsky's proposal that humans are born with a language faculty that constrains the grammars children can learn, explaining fast acquisition from limited, messy input (the poverty of the stimulus). Influential and contested.", competency: "pl-culture", related: ["pl21.linguistic-relativity"] },
    { id: "pl21.linguistic-relativity", name: "Linguistic relativity (Sapir-Whorf)", description: "The idea that the language you speak shapes how you think. The strong version (language determines thought) is rejected; the weak version (language nudges habitual attention, memory and speed) has modest support.", competency: "pl-culture", related: ["pl21.universal-grammar", "pl21.language-myths"] },
    { id: "pl21.language-myths", name: "Language myths", description: "Popular claims that fail on inspection: that Eskimo languages have hundreds of words for snow, that Hopi has no concept of time, that a language without a word cannot think the idea.", competency: "pl-culture", related: ["pl21.linguistic-relativity"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Three ideas about what language is and what it does to us",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You live in two languages every day: Kuwaiti Arabic at home and in the diwaniya, formal Arabic in ministry letters, English in technical reports and with consultants. People around you make confident claims about this ("Arabic is too poetic for engineering", "you think differently in English"). These three ideas let you answer them with evidence, and they are among the most quoted ideas in the human sciences.`,
        },
        {
          kind: "timeline",
          title: "A century of arguing about language",
          events: [
            { year: 1911, label: "Boas: different languages cut up the world differently", detail: "Franz Boas's *Handbook of American Indian Languages*; the source, much distorted later, of the 'snow words' story." },
            { year: 1916, label: "Saussure's Course in General Linguistics published", detail: "Assembled by his students from lecture notes after his death in 1913." },
            { year: 1940, label: "Whorf: 'We dissect nature along lines laid down by our native languages'", detail: "From his essay 'Science and Linguistics'." },
            { year: 1957, label: "Chomsky's Syntactic Structures", detail: "Grammar as a system of rules that can generate endless new sentences." },
            { year: 1959, label: "Chomsky's review of Skinner's Verbal Behavior", detail: "The attack on the behaviourist account of language learning." },
            { year: 1983, label: "Malotki's Hopi Time refutes Whorf's Hopi claim", detail: "Hopi turns out to have rich ways of talking about time." },
            { year: 1996, label: "Infants learn word boundaries from statistics", detail: "Saffran, Aslin and Newport: 8-month-olds track which syllables follow which after about two minutes of listening." },
            { year: 2007, label: "Russian blues experiment", detail: "Winawer and colleagues: a small, real effect of colour words on colour discrimination." },
          ],
          caption: "Anchor dates: 1916 (Saussure), 1957 (Chomsky), 1940 (Whorf). The rest is the evidence arriving.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Ferdinand de Saussure?",
          md: md`Saussure (1857 to 1913) was a Swiss linguist who taught at the University of Geneva. In the nineteenth century, linguistics was mostly **historical**: scholars traced how words changed over centuries and reconstructed lost ancestor languages (for example the common ancestor of Sanskrit, Greek and Latin). Between 1906 and 1911 Saussure gave lectures arguing that you should also study a language as a **system at one moment**, the way you would study the rules of chess rather than the history of the pieces. He never wrote the book. After his death two colleagues, Charles Bally and Albert Sechehaye, assembled it from students' notes and published it in 1916. It became a founding text of modern linguistics and influenced anthropology and literary theory.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: the arbitrary sign

| | |
|---|---|
| **Statement** | "There is no natural connection between the sound of a word and what it means; the link is a social convention." |
| **Origin** | Saussure's *Course in General Linguistics* (1916). He split the **sign** into the **signifier** (the sound pattern) and the **signified** (the concept). |
| **Mechanism** | A word works because a community agrees on it, not because it resembles the thing. That is why languages can differ completely and still all work, and why words can change sound over centuries without breaking. |
| **Evidence** | **Solid** as a general rule. The same tree is *tree*, *arbre*, *Baum* and شجرة. |
| **Limits** | **Sound symbolism.** In 1929 the psychologist Wolfgang Köhler showed people a rounded and a spiky shape and two made-up words, *maluma* and *takete*; most matched maluma to the round one. Ramachandran and Hubbard (2001) renamed it **bouba/kiki**, and a large 2022 study found the effect across speakers of many languages and writing systems. Onomatopoeia (*buzz*, طنين) is another exception. |
| **Canonical example** | Different languages, different words, same thing. |
| **Your world** | Ministry acronyms and project nicknames work only inside the group that agreed on them: the sign is arbitrary, so a new consultant has to be told. |
| **Non-example** | Road signs with pictures (a falling rock, a walking man) are **not** arbitrary: they resemble what they mean. Saussure's claim is about words. |
| **Say it well** | "Saussure's point is that words are labels we agree on, which is why 'tree' and shajara both work. The one cute exception is bouba and kiki." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Noam Chomsky, and what was behaviourism?",
          md: md`Chomsky (born 1928 in Philadelphia) is an American linguist who worked at the Massachusetts Institute of Technology (MIT) from 1955. In the 1950s American psychology was dominated by **behaviourism**: the view, led by B. F. Skinner of Harvard, that science should study only observable behaviour, and that we learn by being rewarded or corrected, like a pigeon learning to peck a button. Skinner's book *Verbal Behavior* (1957) applied this to language. Chomsky's 1957 book *Syntactic Structures* and his 1959 review of Skinner argued that this could not explain how children learn to speak. This helped start the **cognitive revolution**: the return of the mind, its rules and its inborn structure, as a subject of science. (Chomsky is also known for his political writing; that is a separate topic.)`,
        },
        {
          kind: "md",
          md: md`### Idea 2: universal grammar

| | |
|---|---|
| **Statement** | "Humans are born with a language faculty that limits which grammars a child can learn, which is why every normal child masters a language quickly from messy input." |
| **Origin** | Chomsky, from *Syntactic Structures* (1957) onwards. His famous sentence *Colorless green ideas sleep furiously* is grammatical but meaningless: proof that grammar is a system of its own, separate from meaning. |
| **Mechanism** | The **poverty of the stimulus** argument: children hear incomplete, error-filled speech, are rarely corrected on grammar, yet by about age 4 or 5 produce complex sentences they have never heard. Chomsky concluded that much of the structure must be built in. |
| **Evidence** | **Contested.** For: children everywhere pass through similar stages; deaf children in Nicaragua, brought together in new schools from the late 1970s, created a full sign language within a generation. Against: infants are powerful **statistical learners** (Saffran and colleagues, 1996); "usage-based" linguists such as Michael Tomasello argue that general learning plus social understanding is enough; the proposed universals have shrunk over the decades. |
| **Limits** | Even its defenders now claim a small core (perhaps only **recursion**, the ability to put phrases inside phrases), not a detailed list of shared rules. |
| **Canonical example** | Young English speakers say "goed" and "mouses": forms no adult says. They have extracted a rule and over-applied it. |
| **Your world** | Listen to a young niece or nephew: the "mistakes" that follow a rule too faithfully are the most interesting thing they say. |
| **Non-example** | Universal grammar is **not** a claim that all languages have the same rules, or that there was once one universal language. |
| **Say it well** | "Chomsky's argument is that kids learn grammar too fast from too little to be starting from nothing. Whether he is right is still a live fight." |`,
        },
        {
          kind: "explain",
          prompt: "Why does a child saying 'goed' count as evidence that children learn rules rather than just copying what they hear?",
          answer: "No adult says 'goed', so the child cannot have copied it. The child has extracted the pattern 'add -ed for the past' from many examples and applied it to a new verb, regularising an irregular one. Producing forms you have never heard is the signature of a rule, not of imitation. Whether the rule-learning ability is language-specific and inborn (Chomsky) or general pattern-learning (his critics) is the open question.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Large language models and the Chomsky debate",
          md: md`Some researchers argue that AI language models, which learn fluent grammar from text with no built-in grammar, weaken the poverty-of-the-stimulus argument. Others reply that the models see vastly more text than any child hears, so they say little about children. Treat both "LLMs refute Chomsky" and "LLMs are irrelevant" as opinions, not settled findings.`,
        },
      ],
    },
    {
      layer: "theory",
      title: "Does your language shape your thought?",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who were Sapir and Whorf?",
          md: md`**Edward Sapir** (1884 to 1939) was an American anthropologist and linguist, a student of Franz Boas, who documented Native American languages at a time when many were losing their last speakers. **Benjamin Lee Whorf** (1897 to 1941) was a chemical engineer who worked as a fire-prevention inspector for the Hartford Fire Insurance Company in Connecticut and studied linguistics with Sapir at Yale in his spare time. Whorf's most famous story comes from his inspection work: workers smoked near "empty" petrol drums, which were in fact full of explosive vapour; the word *empty* made them treat the drums as safe. In 1940 he wrote: "We dissect nature along lines laid down by our native languages." Neither man used the phrase "Sapir-Whorf hypothesis"; later writers named it after them.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: linguistic relativity, strong and weak

| | |
|---|---|
| **Statement** | **Strong** version (*linguistic determinism*): your language **determines** what you can think. **Weak** version (*linguistic relativity*): your language **nudges** what you habitually notice, remember and do quickly. |
| **Origin** | Sapir and Whorf in the 1920s to 1940s; Whorf's claims about Hopi time and his "empty drums" story. |
| **Mechanism** | If your language **forces** a distinction every time you speak (left or north? light blue or dark blue? paternal or maternal uncle?), you get daily practice at paying attention to it. |
| **Evidence** | **Strong version: rejected.** People think about things they have no word for; translation and new words are always possible. Whorf's claim that Hopi has no words for time was refuted by Ekkehart Malotki's *Hopi Time* (1983). **Weak version: modest, real support.** Russian has two basic words for blue (*goluboy*, light; *siniy*, dark); Russian speakers distinguished blues across that boundary slightly faster, and the advantage disappeared when they had to repeat numbers silently (Winawer and colleagues, 2007). Speakers of Guugu Yimithirr, an Aboriginal language of north Queensland, Australia, describe space with north, south, east and west instead of left and right, and keep track of compass direction with remarkable accuracy (Stephen Levinson and colleagues). |
| **Limits** | Effects are small (often milliseconds), sometimes fail to replicate (a famous claim that Mandarin speakers think of time vertically did not hold up well), and are hard to separate from culture: does the language shape the habit, or does the habit shape the language? |
| **Canonical example** | The Russian blues: a real effect, measured in fractions of a second, that vanishes under verbal load. |
| **Your world** | Arabic forces you to say **عم** (father's brother) or **خال** (mother's brother); English says "uncle". Arabic speakers practise tracking which side of the family someone is on. An English speaker can still think it; they just have to add words. |
| **Non-example** | "English has no word for *ghurba* (the feeling of being a stranger far from home), so English speakers cannot feel it." They feel it; they describe it with a phrase. That is the strong version, and it fails. |
| **Say it well** | "The strong version, that language locks your thinking, is dead. The weak version, that it nudges what you notice, has some nice evidence, like Russians and their two blues." |`,
        },
        {
          kind: "explain",
          prompt: "In the Russian blues experiment, why does it matter that the advantage disappeared when participants silently repeated numbers?",
          answer: "Repeating numbers keeps the verbal system busy. If the faster discrimination came from Russian speakers' eyes or from some deep perceptual difference, it should survive that interference. It vanished, which suggests the colour words were being used online, during the task, to help sort the colours. That is evidence for the weak version (language as a tool in the moment), not the strong version (language rewiring perception).",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Where does the 'Eskimo snow words' story come from?",
          md: md`**Franz Boas** (1858 to 1942), a German-born American anthropologist, mentioned in 1911 that the Inuit language he studied had four different word roots for snow (falling snow, snow on the ground, drifting snow, a snowdrift), as an example of how languages divide experience differently. In later retellings by others the number grew to dozens, then hundreds. The anthropologist Laura Martin traced the inflation in 1986, and the linguist Geoffrey Pullum mocked it in an essay called "The Great Eskimo Vocabulary Hoax" (1989). Two problems: Inuit languages build long words from many parts, so the number of "words" for anything is almost unlimited; and English has plenty of snow terms too (sleet, slush, blizzard, powder, drift).`,
        },
        {
          kind: "md",
          md: md`### Myths to correct gently

| The myth | What is true |
|---|---|
| "Eskimos have hundreds of words for snow." | Boas mentioned four roots in 1911; the count was inflated by retelling. Specialists in any field have more words for what they handle daily. |
| "Hopi has no concept of time." | Whorf's claim; refuted by Malotki (1983). |
| "If a language lacks a word, its speakers cannot think the idea." | The strong version. People borrow words, coin them and use phrases all the time. |
| "Arabic has hundreds of words for the lion, so Arabs see lions differently." | Classical lexicographers collected many names and poetic epithets (descriptive titles) for the lion, the sword or the camel. A rich vocabulary shows what poets and Bedouin life cared about; it does not show different perception. |`,
        },
        { kind: "sources", refs: ["pl21-r1", "pl21-r2", "pl21-r3"] },
      ],
    },
    {
      layer: "applied",
      title: "Taking language claims apart",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A consultant's claim at the ministry",
          given: md`A foreign consultant says in a meeting: "Technical reports must be in English. Arabic is a poetic language; it is not built for precise engineering thinking."`,
          steps: [
            { md: md`**Which idea is being invoked?** The **strong** Sapir-Whorf version: the language supposedly limits what its speakers can think precisely.` },
            { md: md`**Is the strong version supported?** No. It is rejected in linguistics. Any language can add technical terms; Arabic did exactly this in the Abbasid translation movement, when Greek mathematics, medicine and astronomy were rendered into Arabic and then extended (lesson 2 and the history module tell that story).` },
            { md: md`**Is there a weaker, defensible point hiding inside?** Yes: a practical one about **convention**, not cognition. Many international standards, datasheets and software are in English, and a shared technical vocabulary reduces errors between teams. That is Saussure's arbitrary sign at work: terms work when a community agrees on them.` },
            { md: md`**Separate the two.** "English is the working convention for this international document set" is reasonable. "Arabic cannot express precise thought" is false and insulting.` },
          ],
          result: md`Agree on the practical point (one controlled terminology, often English, for international documents), reject the cognitive claim, and suggest a bilingual glossary so that Arabic letters to the ministry stay as precise as the English reports.`,
        },
        {
          kind: "question",
          question: {
            id: "pl21-l01-p1",
            type: "mcq",
            prompt: "Which finding is the best evidence for the **weak** version of linguistic relativity?",
            options: [
              "Whorf's report that Hopi has no words for time",
              "Russian speakers discriminate light and dark blues slightly faster across their two-word boundary, an advantage that disappears under verbal interference",
              "Inuit languages have hundreds of words for snow",
              "Children say 'goed' and 'mouses'",
            ],
            answer: 1,
            explanation: md`The Russian blues study (Winawer and colleagues, 2007) shows a small, measurable effect of language on a perceptual task. The Hopi claim was refuted, the snow claim is a myth, and 'goed' is evidence about rule learning (Chomsky's debate), not relativity.`,
            concepts: ["pl21.linguistic-relativity", "pl21.language-myths"],
            difficulty: 1,
          },
        },
        {
          kind: "md",
          md: md`### Discrimination drill: which idea is this?

Cover the right-hand column and answer first.

| Situation | Idea |
|---|---|
| People in many countries match a made-up word "kiki" to a spiky shape. | Sound symbolism, the exception to the arbitrary sign |
| A 3-year-old says "I runned to the door". | Rule learning, the evidence in the universal grammar debate |
| Guugu Yimithirr speakers point accurately to north from inside a dark room. | Weak linguistic relativity (habits of attention) |
| "Germans cannot understand *ghurba* because they have no word for it." | Strong relativity: a myth |
| A new engineer does not understand the team's nickname for a substation. | The arbitrary sign: meaning is a convention of a group |`,
        },
        {
          kind: "explain",
          prompt: "Why is 'they have a word for it, so they must perceive it differently' a weak argument, even when the vocabulary difference is real?",
          answer: "Vocabulary follows what a group talks about often, so a big vocabulary is evidence of interest and expertise, not of different perception. A dermatologist has many words for rashes and a sailor many words for ropes, but nobody thinks their eyes work differently. To show an effect on thought you need an experiment where speakers of two languages do a non-verbal task and differ, as in the Russian blues study.",
        },
      ],
    },
    {
      layer: "field",
      title: "Using these ideas in conversation",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong when people talk about language",
          md: md`- **Quoting the strong version as fact.** "Language determines thought" is the version linguists rejected. Say "nudges" or "shapes habits".
- **Repeating the snow myth.** It is the classic sign that someone read a magazine, not a linguist.
- **Treating Chomsky as settled.** Universal grammar is influential and contested; say so.
- **Ranking languages.** Linguists do not consider any language more logical or primitive than another. Saying otherwise about Arabic, Kuwaiti dialect or anyone else's language is both wrong and rude.`,
        },
        {
          kind: "question",
          question: {
            id: "pl21-l01-p2",
            type: "short",
            prompt: md`At a diwaniya, a friend says: "When I speak English I become more logical, and in Arabic more emotional. That proves the language changes how you think." Write what you would say back (about 100 to 150 words): respectful, using the weak and strong versions of Sapir-Whorf, one piece of evidence, and an alternative explanation for his experience.`,
            rubric: [
              "Takes the experience seriously rather than dismissing it.",
              "Distinguishes the strong version (language determines thought, rejected) from the weak version (language nudges habits, some support).",
              "Cites one real piece of evidence correctly (Russian blues, Guugu Yimithirr directions, or the Hopi refutation).",
              "Offers an alternative explanation: context and social role (English used at work, Arabic with family) rather than the language itself.",
              "Natural, friendly spoken tone; about 100 to 150 words.",
            ],
            modelAnswer: md`"I feel something similar, so I do not think you are imagining it. But linguists separate two versions of this idea. The strong one says language decides what you can think; that one is basically dead, because we can always borrow words or explain things in phrases. The weak one says language nudges what you notice. There is nice evidence for that: Russians have two words for light and dark blue and they tell those blues apart slightly faster. Here is my guess about your case, though: you use English at work, in meetings and reports, and Arabic with family and friends. So English comes with the work mode and Arabic with the home mode. It may be the setting switching, not the grammar. A test: argue about a contract in Arabic with a lawyer and see if you still feel emotional."`,
            explanation: md`A good answer validates the experience, applies the strong and weak distinction, uses evidence accurately, and offers the confound (context of use) that most such reports suffer from.`,
            concepts: ["pl21.linguistic-relativity"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a teenager, without jargon, the difference between 'language decides what you can think' and 'language nudges what you notice', with one example of each being tested.",
          keyPoints: [
            "The strong claim says you cannot think what your language has no word for; this is rejected.",
            "Counter-evidence: people coin and borrow words; Whorf's claim that Hopi has no time words was refuted.",
            "The weak claim says forced distinctions train attention.",
            "Evidence: Russian speakers' slightly faster discrimination of two blues, gone under verbal interference.",
            "Or: Guugu Yimithirr speakers who always use compass directions track north very accurately.",
          ],
        },
        { kind: "xref", to: "pl03.framing", note: "Framing effects (pl03) are the everyday, well-evidenced cousin of linguistic relativity: the same facts in different words change choices, without changing what people can think." },
      ],
    },
  ],
  quiz: [
    {
      id: "pl21-l01-q1",
      type: "mcq",
      prompt: "What did Saussure mean by the arbitrariness of the sign?",
      options: [
        "Words are chosen randomly by each speaker",
        "There is no natural link between a word's sound and its meaning; the link is a social convention",
        "Grammar rules differ arbitrarily between languages",
        "Meaning depends only on context",
      ],
      answer: 1,
      explanation: md`Saussure (1916): signifier and signified are linked by convention. That is why شجرة and *tree* both work. Sound symbolism (bouba/kiki) is the limited exception.`,
      concepts: ["pl21.arbitrary-sign"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl21-l01-q2",
      type: "mcq",
      prompt: "What is the 'poverty of the stimulus' argument?",
      options: [
        "Children in poor families learn language more slowly",
        "Children acquire complex grammar from limited, messy input with little correction, so some structure must be inborn",
        "Language cannot describe feelings fully",
        "Words are too few to describe the world",
      ],
      answer: 1,
      explanation: md`Chomsky's core argument for universal grammar. Critics reply that the input is richer, and infants better statistical learners, than he assumed.`,
      concepts: ["pl21.universal-grammar"],
      difficulty: 1,
    },
    {
      id: "pl21-l01-q3",
      type: "multi",
      prompt: "Which statements are accurate? (Select all that apply.)",
      options: [
        "The strong (determinist) version of Sapir-Whorf is rejected by most linguists.",
        "Whorf's claim that Hopi has no words for time was refuted.",
        "Inuit languages have been shown to have over 400 separate words for snow.",
        "Some studies find small effects of language on perception and memory.",
        "Sapir and Whorf published a joint paper titled 'The Sapir-Whorf Hypothesis'.",
      ],
      answer: [0, 1, 3],
      explanation: md`The strong version and the Hopi claim fail; weak effects exist. The snow number is a myth, and the hypothesis was named by later writers.`,
      concepts: ["pl21.linguistic-relativity", "pl21.language-myths"],
      difficulty: 2,
    },
    {
      id: "pl21-l01-q4",
      type: "mcq",
      prompt: "Which observation is the strongest objection to a strong, detailed universal grammar?",
      options: [
        "Children say 'goed'",
        "Eight-month-old infants can learn where words begin and end from syllable statistics after about two minutes of listening",
        "Deaf children in Nicaragua created a new sign language",
        "'Colorless green ideas sleep furiously' is grammatical",
      ],
      answer: 1,
      explanation: md`Saffran, Aslin and Newport (1996) showed powerful general statistical learning in infants, suggesting that less needs to be built in. The other three are usually cited in Chomsky's favour.`,
      concepts: ["pl21.universal-grammar"],
      difficulty: 2,
    },
    {
      id: "pl21-l01-q5",
      type: "mcq",
      prompt: "Arabic distinguishes عم (paternal uncle) from خال (maternal uncle); English says 'uncle'. What does the evidence on linguistic relativity allow you to say?",
      options: [
        "English speakers cannot understand the difference between the two uncles",
        "Arabic speakers get habitual practice at tracking which side of the family someone is on; English speakers can still think it by adding words",
        "Arabic speakers perceive family members visually differently",
        "Nothing: language has no effect on thought",
      ],
      answer: 1,
      explanation: md`That is the weak version: forced distinctions train attention, but nothing is unthinkable. Option 1 is the rejected strong version; option 4 overcorrects.`,
      concepts: ["pl21.linguistic-relativity"],
      difficulty: 2,
    },
    {
      id: "pl21-l01-q6",
      type: "decision",
      prompt: md`A colleague's presentation slide says "Science proves Eskimos have 100 words for snow, so language determines thought." He asks your opinion before presenting to the director. Best response?`,
      options: [
        { text: "Tell him it is fine, everyone knows the fact.", score: 0, feedback: "It is a well-documented myth, and it supports the rejected strong version." },
        { text: "Suggest he replace it with the Russian blues study and say 'language nudges what we notice', mentioning that the snow count is a myth.", score: 1, feedback: "Accurate, constructive and saves him embarrassment." },
        { text: "Tell him linguistics has shown language has no effect on thought at all.", score: 0.3, feedback: "Overcorrects: small, real effects exist." },
      ],
      explanation: md`Replace a myth with real evidence and the defensible weak claim.`,
      concepts: ["pl21.language-myths", "pl21.linguistic-relativity"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl21-l01-f1", front: "Saussure's arbitrariness of the sign, in one sentence", back: "There is no natural link between a word's sound and its meaning; the link is a social convention.", concepts: ["pl21.arbitrary-sign"] },
    { id: "pl21-l01-f2", front: "Main exception to Saussure's arbitrary sign (name the effect)", back: "Sound symbolism: the bouba/kiki effect (round shape = bouba, spiky = kiki), found across many languages.", concepts: ["pl21.sound-symbolism"] },
    { id: "pl21-l01-f3", front: "Chomsky's universal grammar, in one sentence", back: "Humans are born with a language faculty that constrains which grammars children can learn.", concepts: ["pl21.universal-grammar"] },
    { id: "pl21-l01-f4", front: "Why does a child saying 'goed' matter in the universal grammar debate?", back: "No adult says it, so the child has extracted a rule and over-applied it: learning rules, not copying.", concepts: ["pl21.universal-grammar"] },
    { id: "pl21-l01-f5", front: "Strongest objection to universal grammar (one finding)", back: "Infants are powerful statistical learners (Saffran and colleagues, 1996), so less may need to be inborn.", concepts: ["pl21.universal-grammar"] },
    { id: "pl21-l01-f6", front: "Strong Sapir-Whorf (linguistic determinism): status?", back: "Rejected: people can think what they have no word for, and can always add words.", concepts: ["pl21.linguistic-relativity"] },
    { id: "pl21-l01-f7", front: "Weak Sapir-Whorf (linguistic relativity): what does it claim?", back: "Language nudges habitual attention, memory and speed, through distinctions it forces you to make.", concepts: ["pl21.linguistic-relativity"] },
    { id: "pl21-l01-f8", front: "Russian blues study (Winawer, 2007): the finding", back: "Russian speakers discriminate blues across the goluboy/siniy boundary slightly faster; the edge vanishes under verbal interference.", concepts: ["pl21.linguistic-relativity"] },
    { id: "pl21-l01-f9", front: "Eskimo snow words: what is the truth behind the myth?", back: "Boas (1911) mentioned four roots; retellings inflated it to hundreds.", concepts: ["pl21.language-myths"] },
    { id: "pl21-l01-f10", front: "Whorf's 'empty drums' story", back: "Workers smoked near 'empty' petrol drums full of explosive vapour: the word made them feel safe.", concepts: ["pl21.linguistic-relativity"] },
    { id: "pl21-l01-f11", front: "At the ministry, a consultant says Arabic cannot express precise engineering. Which idea is he misusing?", back: "The strong (rejected) Sapir-Whorf version. The defensible point is only about a shared terminology convention.", concepts: ["pl21.linguistic-relativity", "pl21.arbitrary-sign"] },
  ],
};

export default lesson;
