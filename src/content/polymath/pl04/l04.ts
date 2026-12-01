import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl04-l04",
  title: "Perception and memory: Weber-Fechner, forgetting and spacing",
  summary:
    "Why we notice differences as ratios (Weber's law), why sensation grows with the logarithm of the stimulus (Fechner's law) and how Stevens corrected it, then how memory decays (Ebbinghaus's forgetting curve) and the two best-supported ways to beat it: spacing and retrieval practice. The lesson ends with the system you will use to memorise this track.",
  minutes: 50,
  takeaway:
    "We feel change as a ratio of what we already have, and we forget most new material within days unless we recall it again at spaced intervals.",
  apply:
    "For the next seven days, spend ten minutes each morning answering this module's flashcards out loud before flipping them, in a spaced scheduler; on day 7, retell two ideas in a minute each without notes.",
  objectives: [
    "You can state Weber's law, Fechner's law and Stevens's power law, with origins, and compute a just-noticeable difference.",
    "You can explain why prices, salaries and decibels are felt in ratios, and connect it to Janet's law.",
    "You can describe Ebbinghaus's forgetting curve honestly (what was measured, how it was replicated).",
    "You can explain the spacing and testing effects and build a spaced-retrieval schedule for yourself.",
  ],
  concepts: [
    { id: "pl04.weber-law", name: "Weber's law", description: "E. H. Weber (1834): the just-noticeable difference in a stimulus is a constant fraction of its intensity; you notice ratios, not absolute differences.", competency: "pl-psychology", related: ["pl04.fechner-law"] },
    { id: "pl04.fechner-law", name: "Fechner's law", description: "G. T. Fechner (1860): felt sensation grows with the logarithm of stimulus intensity, so equal ratios feel like equal steps; the basis of decibels and of log scales of perception.", competency: "pl-psychology", related: ["pl04.weber-law", "pl04.stevens-law", "pl04.log-time"] },
    { id: "pl04.stevens-law", name: "Stevens's power law", description: "S. S. Stevens (1957): direct magnitude estimates follow a power function of intensity, with exponents below 1 for brightness and loudness and above 1 for electric shock.", competency: "pl-psychology", related: ["pl04.fechner-law"] },
    { id: "pl04.forgetting-curve", name: "Ebbinghaus forgetting curve", description: "Hermann Ebbinghaus (1885): memory for newly learned material falls steeply in the first hours and days, then levels off into a long, slow tail; replicated by Murre and Dros (2015).", competency: "pl-psychology", related: ["pl04.spacing-effect"] },
    { id: "pl04.spacing-effect", name: "Spacing effect", description: "Study spread over time produces better long-term retention than the same total study massed together; among the most replicated findings in learning research (Cepeda and colleagues, 2006).", competency: "pl-psychology", related: ["pl04.forgetting-curve", "pl04.testing-effect"] },
    { id: "pl04.testing-effect", name: "Testing effect (retrieval practice)", description: "Recalling information from memory strengthens it more than rereading it (Roediger and Karpicke, 2006); with spacing, rated the highest-utility study technique (Dunlosky and colleagues, 2013).", competency: "pl-psychology", related: ["pl04.spacing-effect"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Ratios in perception, curves in memory",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You want to carry dozens of named ideas, with their origins and a good sentence for each, and you are busy and easily distracted. The forgetting curve says most of what you read today will be gone in a week unless you act; the spacing and testing effects tell you exactly how to act, in minutes a day. Weber and Fechner, meanwhile, explain why a KWD 50 raise feels like a lot on one salary and nothing on another, why Janet's law has a logarithm in it, and how to frame numbers in negotiations.`,
        },
        {
          kind: "timeline",
          title: "From weights in Leipzig to flashcard software",
          events: [
            { year: 1834, label: "Weber's De Tactu", detail: "Touch and lifted weights: the just-noticeable difference." },
            { year: 1860, label: "Fechner's Elements of Psychophysics", detail: "Sensation grows with the logarithm of the stimulus." },
            { year: 1879, label: "Wundt's laboratory in Leipzig", detail: "Experimental psychology becomes a discipline." },
            { year: 1885, label: "Ebbinghaus's Memory", detail: "The forgetting curve and the first hint of spacing." },
            { year: 1957, label: "Stevens's power law", detail: "Direct magnitude estimates replace Fechner's logarithm." },
            { year: 1987, label: "SM-2 algorithm", detail: "Woźniak's SuperMemo schedules reviews by computer." },
            { year: 2006, label: "Testing effect study; spacing meta-analysis", detail: "Roediger and Karpicke; Cepeda and colleagues." },
            { year: 2015, label: "Ebbinghaus replicated", detail: "Murre and Dros obtain a very similar curve." },
          ],
          caption: "Psychology's oldest laws came from Leipzig and Berlin in the nineteenth century; the tools to use them came with computers.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Weber, and what was Germany like in 1834?",
          md: md`**Ernst Heinrich Weber** (1795 to 1878) was a professor of anatomy and physiology at the University of Leipzig. In 1834 there was no single German state: Germany was a patchwork of kingdoms and duchies, and Leipzig belonged to the Kingdom of Saxony. Unification came only in 1871. But German universities were becoming the world's leaders in experimental science, and physiology, the study of how the body works, was moving from description to measurement. Weber asked a simple measurable question: how much heavier must a weight be before a blindfolded person notices the difference? His answer, a fixed fraction rather than a fixed amount, was one of the first quantitative laws about the mind, and Leipzig became the birthplace of experimental psychology.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: Weber's law

| | |
|---|---|
| **Statement to memorise** | "The smallest change you can notice is a fixed fraction of what you already have." |
| **Origin** | **Ernst Heinrich Weber**, a German physiologist in Leipzig, from experiments on touch and lifted weights, published in *De Tactu* (1834) and later work. The fraction is now called the **Weber fraction**; the smallest detectable change, the **just-noticeable difference** (JND). |
| **Why it holds** | Sensory systems encode **relative** change: neurons adapt to the current level, and noise in the signal grows with its size, so a change must be large relative to the base to stand out. |
| **Evidence strength** | **Solid in the middle range** of most senses (weight, brightness, loudness, length), with the fraction differing by sense and task. It breaks down near the threshold of detection and at extremes, and for some tasks (pure tones) it holds only approximately. |
| **Limits** | Fractions are not universal constants; they depend on the person, training and conditions. Applying it to money is an analogy supported by behaviour, not a sensory law. |
| **Example** | In Tversky and Kahneman's 1981 framing study, 68 % of people said they would drive 20 minutes to save USD 5 on a USD 15 calculator, but only 29 % to save the same USD 5 on a USD 125 one. The saving is identical; the ratio is not. |
| **Say it well** | "It is Weber's law with money: fifty dinars on a small price feels huge, on a big contract nobody notices." |`,
        },
        { kind: "equation", formula: "pl04-weber" },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Fechner?",
          md: md`**Gustav Theodor Fechner** (1801 to 1887) was a physicist at the University of Leipzig, where he had studied medicine while Weber taught there. Around 1840, after damaging his eyes in experiments on afterimages (which included looking at the sun), he fell into a long illness and gave up his chair. He emerged with a philosophical mission: to show that mind and matter are two sides of one reality, and to measure the link between them. **Psychophysics**, his name for that project, was the result. His *Elemente der Psychophysik* (1860) inspired Wilhelm Wundt, who opened the first psychology laboratory in Leipzig in 1879, and Hermann Ebbinghaus, who used Fechner's methods to measure memory. Without Fechner, psychology might have stayed a branch of philosophy for much longer.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Dehaene and the Mundurucu?",
          md: md`**Stanislas Dehaene** is a French cognitive neuroscientist at the Collège de France in Paris who studies how the brain handles numbers. The **Mundurucu** are an Indigenous people of the Amazon rainforest in Brazil; their language has exact number words only up to about five, and many adults have had little schooling. That makes them a natural test of a deep question: is our sense of number logarithmic by nature, with school teaching us the evenly spaced number line? Their result, below, suggests that the logarithm may be where we start.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: Fechner's law

| | |
|---|---|
| **Statement to memorise** | "Sensation grows with the logarithm of the stimulus: each doubling feels like the same step up." |
| **Origin** | **Gustav Theodor Fechner**, *Elemente der Psychophysik* (1860), the founding text of **psychophysics**. He reported that the idea came to him on the morning of 22 October 1850, which psychophysicists still mark as "Fechner Day". |
| **Why it holds** | If every just-noticeable step is a constant fraction (Weber), then counting steps from the threshold up gives a logarithm: $S = k\ln(I/I_0)$. It is the same integral as Janet's law, with age in place of intensity. |
| **Evidence strength** | **A good approximation, not exact.** Log scales describe hearing well enough that engineers built the decibel on them, and astronomers' star magnitudes are logarithmic too. Stevens (Idea 3) showed that direct judgements follow power laws instead. There is also evidence of log-like number sense: Amazonian Mundurucu adults with little schooling spaced numbers logarithmically on a line (Dehaene and colleagues, 2008), as young children do before school. |
| **Limits** | Assumes JNDs add up to equal sensation steps, which Stevens's data contradict. Fails near threshold. |
| **Example** | Going from a KWD 1,000 to a KWD 1,500 salary feels about the same as going from KWD 2,000 to KWD 3,000: both are a factor of 1.5, $\ln 1.5 = 0.41$. |
| **Say it well** | "We feel numbers in ratios, not differences. Fechner worked that out in 1860; it is why sound is measured in decibels." |`,
        },
        { kind: "equation", formula: "pl04-fechner" },
        {
          kind: "explain",
          prompt: "Why does Weber's law (you notice a fixed fraction) lead to Fechner's logarithm (equal ratios feel like equal steps)?",
          answer: "If each just-noticeable step is the same fraction of the current level, then climbing from one level to another takes a number of steps that depends only on the ratio between them, not the difference. Counting those equal-feeling steps from the threshold upwards gives a logarithm of the intensity. That is why going from 1,000 to 1,500 feels like the same step as going from 2,000 to 3,000: both are a factor of 1.5. It is the same mathematics as Janet's law, with intensity in place of age.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Stevens?",
          md: md`**Stanley Smith Stevens** (1906 to 1973) was an American psychologist at Harvard. In the 1950s, when American psychology was building precise measurement methods after the Second World War, he challenged Fechner by simply asking people to put numbers on how strong a sensation felt. He is also known for the classification of measurement scales (nominal, ordinal, interval, ratio) still taught in statistics courses.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: Stevens's power law

| | |
|---|---|
| **Statement to memorise** | "Felt intensity is a power of physical intensity: some senses compress, some expand." |
| **Origin** | **Stanley Smith Stevens**, Harvard, "On the psychophysical law" (*Psychological Review*, 1957), using **magnitude estimation**: people simply assign numbers to how strong a sensation feels. |
| **Why it holds** | Different senses compress or expand their range differently: brightness (exponent about 0.33) is compressed so the eye covers a huge range of light; electric shock (about 3.5) is expanded, so small increases feel alarming, useful for danger. |
| **Evidence strength** | **Solid as a description** of magnitude estimates; debated as to whether people's numbers measure sensation itself. |
| **Limits** | Exponents vary with the method and context; it is a description, not a mechanism. |
| **Example** | Loudness grows roughly as intensity to the power 0.3, so ten times the sound intensity (+10 dB) sounds about twice as loud: $10^{0.3}\approx2.0$. Doubling an electric current feels about $2^{3.5}\approx11$ times stronger. |
| **Say it well** | "Stevens later showed it is more a power law than a log, but the point stands: what we feel is not proportional to what is there." |`,
        },
        { kind: "equation", formula: "pl04-stevens" },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Ebbinghaus?",
          md: md`**Hermann Ebbinghaus** (1850 to 1909) was a German psychologist who, after serving in the Franco-Prussian War of 1870 to 1871 and finishing a doctorate in philosophy, decided to do for memory what Fechner had done for sensation: measure it. At the time, most scholars believed the "higher" mind could only be studied by reflection. With no laboratory and no assistants, he spent years memorising thousands of lists of **nonsense syllables** (such as "DAX" or "BOK"), chosen so that meaning and prior knowledge would not distort the results, and timed himself relearning them after different delays. *Über das Gedächtnis* (1885), written while he taught at the University of Berlin, was the first experimental study of memory, and his curve is still reproduced today.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: the Ebbinghaus forgetting curve

| | |
|---|---|
| **Statement to memorise** | "Most of what you learn is lost within days, fast at first and then slowly, unless you retrieve it again." |
| **Origin** | **Hermann Ebbinghaus**, *Über das Gedächtnis* (*Memory*, 1885), the first rigorous experiments on memory. He learned lists of **nonsense syllables** himself and measured **savings**: how much less time relearning took after a delay. |
| **Why it holds** | New memories are fragile; without reactivation, retrieval paths weaken and interfere with one another. Each retrieval re-stabilises the memory. |
| **Evidence strength** | **Solid and replicated**: Jaap Murre and Joeri Dros (*PLoS ONE*, 2015) repeated the experiment over about 70 hours of learning and obtained a very similar curve. Caveats: one subject in both studies, meaningless syllables, and savings rather than recall. Meaningful, well-understood material is forgotten more slowly. |
| **Limits** | The exact shape (exponential, power, logarithmic) depends on material and measure; power curves fit long-term data better than the simple exponential. Emotional and well-connected memories decay differently. |
| **Example** | The phrase from yesterday's lesson that you could say fluently in the evening, and could not quite reconstruct three days later. |
| **Say it well** | "Ebbinghaus showed in the 1880s that we lose most new material within days, which is why I review instead of rereading." |`,
        },
        {
          kind: "chart",
          chart: "bar",
          title: "Ebbinghaus's savings after a delay (1885)",
          xKey: "delay",
          xLabel: "Delay since learning",
          yLabel: "Savings in relearning (%)",
          series: [{ key: "savings", label: "Savings (%)" }],
          data: [
            { delay: "20 min", savings: 58.2 },
            { delay: "1 h", savings: 44.2 },
            { delay: "9 h", savings: 35.8 },
            { delay: "1 day", savings: 33.7 },
            { delay: "2 days", savings: 27.8 },
            { delay: "6 days", savings: 25.4 },
            { delay: "31 days", savings: 21.1 },
          ],
          caption: "The commonly reproduced values from Ebbinghaus's own experiments (savings, not recall). The steep early drop and the long flat tail are the robust features; the exact numbers apply to nonsense syllables learned by one person.",
        },
        { kind: "equation", formula: "pl04-forgetting" },
        {
          kind: "callout",
          tone: "context",
          title: "Who are the modern memory researchers?",
          md: md`Ebbinghaus worked alone in the 1880s; today memory is studied by large university teams. **Jaap Murre** and **Joeri Dros** are Dutch psychologists at the University of Amsterdam who in 2015 repeated his self-experiment. **Nicholas Cepeda** and colleagues, working in North America, pooled hundreds of spacing experiments in 2006. **Henry Roediger** and **Jeffrey Karpicke** were psychologists at Washington University in St Louis, in the United States, when they ran the 2006 testing study. **John Dunlosky** led a 2013 review of ten popular study techniques for teachers and students. This research matters to schools because, for a century, students had mostly been told to reread and highlight, the two techniques that turned out to work least well.`,
        },
        {
          kind: "md",
          md: md`### Idea 5: the spacing effect

| | |
|---|---|
| **Statement to memorise** | "The same study time, spread out, beats cramming for long-term memory." |
| **Origin** | Ebbinghaus noticed it in 1885; it has since been tested in hundreds of experiments. Cepeda and colleagues' meta-analysis (*Psychological Bulletin*, 2006) covered over 300 experiments; their 2008 study found the best gap between sessions grows with how long you need to remember (for a test a week away, about a day; for a test months away, a few weeks). |
| **Why it holds** | A partly forgotten item takes effort to retrieve, and **effortful retrieval** strengthens memory more than easy repetition; spaced sessions also link the item to more contexts. |
| **Evidence strength** | **Among the most robust findings in psychology**, across ages, materials and settings. |
| **Limits** | Gaps can be too long (if the item is fully forgotten, you relearn from scratch). For a test tomorrow, cramming can match spacing; it is long-term retention where spacing wins. |
| **Example** | Six 10-minute sessions over two weeks will keep the "say it well" sentences of this module far better than one hour on Friday. |
| **Say it well** | "Spacing is the one study trick with overwhelming evidence: little and often beats long and rare." |

### Idea 6: the testing effect (retrieval practice)

| | |
|---|---|
| **Statement to memorise** | "Trying to recall something strengthens it more than reading it again." |
| **Origin** | Studied since the early twentieth century; the landmark study is **Henry Roediger and Jeffrey Karpicke** (*Psychological Science*, 2006). Students read prose passages and then either reread them or took recall tests. After five minutes, rereading looked slightly better; after a week, the tested group remembered much more (about 61 % against 40 % in the most contrasting conditions). |
| **Why it holds** | Retrieval is itself a learning event: it strengthens the path you will need later, and failed attempts show you what you do not know. |
| **Evidence strength** | **Solid.** Dunlosky and colleagues' 2013 review rated **practice testing** and **distributed practice** the two highest-utility techniques, and highlighting and rereading low. |
| **Limits** | Works best with feedback (check the answer). Feels harder and less fluent than rereading, so people underrate it. |
| **Example** | Flashcards answered out loud before you flip them, not read front and back. |
| **Say it well** | "Rereading feels productive but testing yourself is what actually works; the research on that is very consistent." |`,
        },
        {
          kind: "explain",
          prompt: "Why does testing yourself beat rereading for long-term memory, even though rereading feels more productive?",
          answer: "Rereading makes the text look familiar, and familiarity feels like knowing, but it does not exercise the path you will need later. Recalling forces you to rebuild the memory from cues, and that effortful retrieval strengthens it; failed attempts also show you exactly what you do not know. Spacing the tests adds to the effect, because a partly forgotten item takes more effort to retrieve. That is why Roediger and Karpicke's rereaders looked slightly better after five minutes but much worse after a week.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "What to check before quoting exact figures",
          md: md`- The Ebbinghaus savings values are as widely reproduced from his 1885 tables; check the translation's tables before citing them to one decimal.
- The 61 % against 40 % comparison is the commonly cited one-week result from Roediger and Karpicke (2006, experiment 2); check the paper for the exact conditions.
- The best-gap figures attributed to Cepeda and colleagues (2008) are approximate readings of their results; check the paper before quoting specific ratios.`,
        },
        { kind: "sources", refs: ["pl04-r9", "pl04-r10"] },
      ],
    },
    {
      layer: "applied",
      title: "Numbers felt as ratios, and a schedule that beats forgetting",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "When does a raise feel like a raise?",
          given: md`Illustrative assumption: suppose a pay rise must be about **5 %** of salary before it feels clearly noticeable ($k_W = 0.05$; this is not a measured constant for money, just a working figure). Compare monthly salaries of KWD 600, KWD 1,500 and a Weber-style framing in a contract negotiation.`,
          steps: [
            { md: md`**JND at KWD 600:** $\Delta I = 0.05\times600 =$ KWD 30.` },
            { md: md`**JND at KWD 1,500:** $0.05\times1{,}500 =$ KWD 75. A KWD 50 rise is felt at 600 and barely felt at 1,500.` },
            { md: md`**Fechner's view of two rises:** 1,000 to 1,500 and 2,000 to 3,000 are both a factor 1.5, $\ln 1.5 = 0.41$: they feel about equal, though one is KWD 500 and the other KWD 1,000.` },
            { md: md`**In negotiation:** a supplier's KWD 2,000 concession feels small on a KWD 400,000 contract (0.5 %). Present the same concession against a smaller base where it is true and relevant, for example per year of maintenance or per site, and it is felt; when you are the buyer, compare concessions against the total so you are not impressed by small ratios.` },
          ],
          result: md`Small absolute changes are felt against the base. Use it honestly: show numbers against the base that matters to the decision, and when someone presents a number to you, ask "as a share of what?".`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: how much is left, and when to review",
          given: md`Use $R(t) = e^{-t/S}$. A card you learned has stability $S = 10$ days.`,
          steps: [
            { md: md`Recall probability after 4 days: $R = e^{-4/10}$.` },
            { md: md`$R = 0.67$.`, hidden: true, check: { prompt: "Recall probability after 4 days", answer: 0.67, tolerance: { abs: 0.01 } } },
            { md: md`After a successful review, stability rises to $S = 25$ days. To keep recall at or above 0.9, review when $t = -S\ln 0.9 = 25\times0.105$.` },
            { md: md`$t = 2.6$ days.`, hidden: true, check: { prompt: "Days until recall falls to 0.9", answer: 2.6, unit: "days", tolerance: { abs: 0.1 } } },
          ],
          result: md`Higher stability means longer safe gaps. Spaced-repetition software automates exactly this: it schedules each card shortly before you are likely to forget it.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who built spaced-repetition software?",
          md: md`In the 1980s, personal computers were new and **Piotr Woźniak**, a Polish student in Poznań, wanted to learn English and biology faster. He began scheduling his own flashcard reviews by hand, then wrote a program, **SuperMemo**, to do it; his 1987 version of the scheduling rule is called **SM-2**. **Anki**, a free flashcard program that appeared in the 2000s and is now widely used by medical and language students, adopted a version of SM-2. In 2023 Anki added **FSRS**, a newer scheduler fitted to millions of real reviews. You do not need to know the algorithms; you need to know that they put the spacing effect on autopilot.`,
        },
        {
          kind: "md",
          md: md`### The schedule spaced-repetition software uses

Anki's original scheduler was derived from Piotr Woźniak's **SM-2** algorithm (SuperMemo, 1987); recent versions of Anki also offer a newer scheduler (FSRS). Under SM-2's defaults, with no forgotten reviews, the gaps between reviews are 1 day, then 6 days, then each gap is multiplied by an ease factor of 2.5:

| Review | Gap before it (days) | Day of review |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 6 | 7 |
| 3 | 15 | 22 |
| 4 | 37.5 | about 60 |
| 5 | about 94 | about 153 |

Five successful reviews cover about five months. A card you forget drops back to short gaps, which is the system working, not failing.`,
        },
        {
          kind: "flow",
          title: "Ten minutes a day with this track",
          steps: [
            { label: "Recall first", detail: "Read the front; say the answer out loud" },
            { label: "Check", detail: "Flip; compare honestly" },
            { label: "Grade", detail: "Again, hard, good or easy" },
            { label: "Say it well", detail: "For named ideas, say the conversation sentence aloud" },
            { label: "Stop on time", detail: "Ten minutes; consistency beats length" },
          ],
          caption: "The spacing effect sets when; the testing effect sets how.",
        },
      ],
    },
    {
      layer: "field",
      title: "Building your memory system",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Rereading and highlighting.** They feel productive because the text looks familiar; the reviews of the evidence rate them low. Close the page and recall.
- **Cards that are too big.** "Explain the peak-end rule" is a talk, not a card. One fact per card: who, when, the sentence, one number.
- **Binge then quit.** An hour on Friday and nothing for two weeks wastes the spacing effect. Ten minutes on most days is better.
- **Saying "the forgetting curve proves we forget 70 % in a day".** Those figures are savings for nonsense syllables learned by one man in the 1880s. Say "most new material fades fast unless reviewed".
- **Treating Weber's law for money as physics.** It is an analogy supported by choices like the calculator problem, not a sensory constant.`,
        },
        {
          kind: "checklist",
          title: "Your memory system for the Polymath track",
          items: [
            "Each named idea has cards for: the statement, the origin (who and when), one example and the 'say it well' sentence.",
            "I answer out loud before flipping (testing effect), especially the conversation sentences.",
            "I review on most days for about ten minutes, using a spaced scheduler (spacing effect).",
            "Once a week I retell two ideas in one minute each without notes.",
            "I add a card when I hear an idea used well in a real conversation.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl04-l04-p1",
            type: "short",
            prompt: md`Design your two-week plan to memorise the nine named ideas from lessons 1 to 3 of this module (Janet's law, the log life clock, the memory account, the holiday paradox, Parkinson, Hofstadter, the planning fallacy and the outside view, peak-end, hedonic adaptation). Say: what goes on the cards (with two example cards written out), when you review (days), how you review, and how you will practise saying the ideas aloud.`,
            rubric: [
              "Cards are atomic (one fact per card) and cover statement, origin and a usable sentence; two concrete, correct example cards are written out.",
              "Review days are spaced with expanding gaps (for example days 1, 2, 4, 7, 14) rather than massed.",
              "Reviews use retrieval (answer before flipping, out loud) with honest checking, not rereading.",
              "Includes spoken practice: retelling ideas in a minute or using the conversation sentences in real settings.",
              "Fits his life: short daily sessions (about 10 minutes), a specific time or trigger, realistic total load.",
            ],
            modelAnswer: md`**Cards (about 35):** for each idea, one card each for the statement, the origin and the "say it well" sentence, plus one number where it exists. Examples:
- Front: "Janet's law: who and when?" Back: "Paul Janet, French philosopher, 1877; popularised by William James, 1890."
- Front: "Planning fallacy: the cure in one sentence?" Back: "Start from how long similar past projects actually took, commit at a high percentile, set milestones on the median."

**Schedule:** new cards on day 1 (lessons 1 and 2) and day 3 (lesson 3); reviews on days 1, 2, 4, 7, 10 and 14, with the scheduler taking over after that. **Ten minutes** each morning with coffee before checking messages.

**How:** read the front, say the answer aloud, flip, grade honestly; failed cards come back sooner.

**Speaking:** every Thursday, record two one-minute explanations (for example Janet's law and the peak-end rule) and listen back once. In the second week, use one idea naturally in a real conversation (a meeting about a deadline, a diwaniya) and note how it landed.`,
            explanation: md`A strong plan combines spacing (expanding gaps), retrieval (answer before flipping) and production (saying the ideas aloud), in short sessions tied to a daily trigger.`,
            concepts: ["pl04.spacing-effect", "pl04.testing-effect", "pl04.forgetting-curve"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a colleague why Janet's law and Fechner's law have the same mathematics, in plain words.",
          keyPoints: [
            "Weber: you notice a change as a fraction of what you already have.",
            "Fechner: adding up those fractional steps gives a logarithm, so equal ratios feel like equal steps.",
            "Janet: a year is felt as a fraction of the life already lived, so equal ratios of age (5 to 10, 20 to 40) feel equally long.",
            "Both are the integral of 1 over x: only the ratio of end to start matters.",
            "Both are approximations: Stevens's power law and the evidence on time perception refine them.",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl04-l04-q1",
      type: "numeric",
      prompt: md`For a task with a Weber fraction of 0.02, what is the just-noticeable difference for a 2,500 g weight (in grams)?`,
      answer: 50,
      tolerance: { abs: 0.5 },
      unit: "g",
      explanation: md`$\Delta I = k_W I = 0.02\times2{,}500 = 50$ g. At 250 g the same fraction gives 5 g: the threshold scales with the base.`,
      concepts: ["pl04.weber-law"],
      difficulty: 1,
    },
    {
      id: "pl04-l04-q2",
      type: "mcq",
      prompt: "68 % would drive 20 minutes to save USD 5 on a USD 15 calculator, but only 29 % to save USD 5 on a USD 125 one. Which idea explains the difference best?",
      options: ["Peak-end rule", "Weber's law applied to money (relative differences)", "Hedonic adaptation", "Zeigarnik effect"],
      answer: 1,
      explanation: md`Tversky and Kahneman (1981): the same absolute saving is a third of one price and 4 % of the other. People judge it as a ratio.`,
      concepts: ["pl04.weber-law"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl04-l04-q3",
      type: "numeric",
      prompt: md`Using $R(t) = e^{-t/S}$ with $S = 4$ days, what is the recall probability after 2 days? (give a fraction)`,
      answer: 0.607,
      tolerance: { abs: 0.005 },
      explanation: md`$R = e^{-2/4} = e^{-0.5} = 0.607$.`,
      concepts: ["pl04.forgetting-curve"],
      difficulty: 1,
    },
    {
      id: "pl04-l04-q4",
      type: "multi",
      prompt: "Which statements about Ebbinghaus's forgetting curve are accurate? (Select all that apply.)",
      options: [
        "He measured savings in relearning, using nonsense syllables, on himself.",
        "It was replicated closely by Murre and Dros in 2015.",
        "It proves everyone forgets 70 % of everything within a day.",
        "Forgetting is steep at first and then levels off into a slow tail.",
        "Meaningful, well-understood material tends to be forgotten more slowly.",
      ],
      answer: [0, 1, 3, 4],
      explanation: md`The shape is robust and was replicated; the specific percentages apply to nonsense syllables and savings, not to all learning.`,
      concepts: ["pl04.forgetting-curve"],
      difficulty: 2,
    },
    {
      id: "pl04-l04-q5",
      type: "decision",
      prompt: md`You have one hour this week to memorise a set of facts for a talk in a month. What is the best use of it?`,
      options: [
        { text: "One hour of careful rereading and highlighting on Friday.", score: 0, feedback: "Massed and passive: the two weakest choices." },
        { text: "Six 10-minute sessions over the week, recalling each fact out loud before checking.", score: 1, feedback: "Spacing plus retrieval practice: the two highest-utility techniques." },
        { text: "Six 10-minute sessions of rereading.", score: 0.5, feedback: "Spacing helps, but rereading wastes the testing effect." },
        { text: "One hour of self-testing on Friday.", score: 0.6, feedback: "Retrieval helps, but massed into one session it fades faster than spaced practice." },
      ],
      explanation: md`Spacing decides when, testing decides how. Combine them.`,
      concepts: ["pl04.spacing-effect", "pl04.testing-effect"],
      difficulty: 1,
    },
    {
      id: "pl04-l04-q6",
      type: "mcq",
      prompt: "What did Stevens's power law change about Fechner's law?",
      options: [
        "It showed sensation does not depend on intensity at all",
        "It found that direct magnitude estimates follow power functions, with exponents below or above 1 depending on the sense",
        "It proved the logarithm exactly",
        "It replaced the stimulus with time",
      ],
      answer: 1,
      explanation: md`Stevens (1957) used magnitude estimation: brightness compresses (exponent about 0.33), electric shock expands (about 3.5).`,
      concepts: ["pl04.stevens-law", "pl04.fechner-law"],
      difficulty: 2,
    },
    {
      id: "pl04-l04-q7",
      type: "order",
      prompt: "Order these from earliest to latest.",
      items: [
        "Weber's De Tactu (touch and lifted weights)",
        "Fechner's Elements of Psychophysics",
        "Janet's article on the felt length of time",
        "Ebbinghaus's Memory",
        "Stevens's psychophysical power law",
      ],
      explanation: md`1834, 1860, 1877, 1885, 1957.`,
      concepts: ["pl04.weber-law", "pl04.fechner-law", "pl04.forgetting-curve", "pl04.stevens-law"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl04-l04-f1", front: "Weber's law", back: md`The just-noticeable difference is a constant fraction of the base: $\Delta I/I = k_W$.`, concepts: ["pl04.weber-law"] },
    { id: "pl04-l04-f2", front: "Weber: who and when", back: "Ernst Heinrich Weber, Leipzig physiologist, De Tactu, 1834.", concepts: ["pl04.weber-law"] },
    { id: "pl04-l04-f3", front: "Fechner's law", back: md`$S = k\ln(I/I_0)$: each doubling of the stimulus feels like the same step. Fechner, 1860.`, concepts: ["pl04.fechner-law"] },
    { id: "pl04-l04-f4", front: "Fechner Day", back: "22 October (1850), when Fechner said the idea came to him.", concepts: ["pl04.fechner-law"] },
    { id: "pl04-l04-f5", front: "Stevens's power law", back: md`$S = kI^n$ (1957); brightness $n\approx0.33$, electric shock $n\approx3.5$.`, concepts: ["pl04.stevens-law"] },
    { id: "pl04-l04-f6", front: "+10 dB sounds about...", back: "Twice as loud (ten times the intensity; loudness exponent about 0.3).", concepts: ["pl04.stevens-law"] },
    { id: "pl04-l04-f7", front: "Ebbinghaus forgetting curve: method", back: "1885; he learned nonsense syllables himself and measured savings in relearning.", concepts: ["pl04.forgetting-curve"] },
    { id: "pl04-l04-f8", front: "Forgetting curve replication", back: "Murre and Dros, PLoS ONE, 2015: very similar curve.", concepts: ["pl04.forgetting-curve"] },
    { id: "pl04-l04-f9", front: "Spacing effect in one line", back: "The same study time spread out beats cramming for long-term retention.", concepts: ["pl04.spacing-effect"] },
    { id: "pl04-l04-f10", front: "Testing effect: landmark study", back: "Roediger and Karpicke, 2006: after a week, tested students recalled far more than rereaders.", concepts: ["pl04.testing-effect"] },
    { id: "pl04-l04-f11", front: "Two highest-utility study techniques (Dunlosky et al., 2013)", back: "Practice testing and distributed practice.", concepts: ["pl04.testing-effect", "pl04.spacing-effect"] },
    { id: "pl04-l04-f12", front: "SM-2 default review gaps", back: "1 day, 6 days, then each gap times 2.5 (15, 37.5, about 94 days).", concepts: ["pl04.spacing-effect"] },
    { id: "pl04-l04-f13", front: "Why does spacing out study beat cramming for long-term memory?", back: "A partly forgotten item takes effort to retrieve, and effortful retrieval strengthens the memory more than easy repetition.", concepts: ["pl04.spacing-effect"] },
    { id: "pl04-l04-f14", front: "Why does a KWD 50 raise feel big on KWD 600 a month but barely register on KWD 1,500 (Weber)?", back: "We notice change as a fraction of the base: about 8 % of 600, but only about 3 % of 1,500.", concepts: ["pl04.weber-law"] },
  ],
};

export default lesson;
