import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl04-l01",
  title: "Janet's law: why the years speed up",
  summary:
    "Paul Janet's 1877 idea that a period feels as long as the share of your life it represents; its logarithmic consequence and the felt halfway point of a life; what the evidence actually shows; the memory and novelty explanation; and the holiday paradox, with what to do about it.",
  minutes: 50,
  takeaway:
    "Years seem to speed up mainly because routine years leave few new memories; Janet's ratio is a vivid old model, not a proven law, and novelty is the lever you control.",
  apply:
    "This week, plan one deliberate first (a new route, place, dish or activity) and write one line about it on Friday evening. At the end of the month, check which week you remember most clearly.",
  objectives: [
    "You can state Janet's law, its origin (Paul Janet, 1877, popularised by William James in 1890) and its proportional form.",
    "You can derive the logarithmic consequence and compute the felt length of a span of life and the felt halfway point.",
    "You can say honestly what the evidence supports (retrospective decades) and what it does not (a strict law, short intervals).",
    "You can explain the memory and novelty account, prospective versus retrospective time, and the holiday paradox.",
    "You can explain the idea in a minute in conversation, with the caveat and a practical takeaway.",
  ],
  concepts: [
    { id: "pl04.janet-law", name: "Janet's law", description: "Paul Janet (1877): the felt length of a period is proportional to the age of the person, so a year feels like 1/age of a life; a year at 10 feels five times as long as a year at 50.", competency: "pl-psychology", related: ["pl04.log-time", "pl04.novelty-memory"] },
    { id: "pl04.log-time", name: "Logarithmic time", description: "If the felt rate falls as 1/age, the felt length of a span is k ln(end/start): equal ratios of age feel equally long, and the felt halfway point of a life is the geometric mean of its start and end.", competency: "pl-psychology", related: ["pl04.janet-law", "pl04.fechner-law"] },
    { id: "pl04.novelty-memory", name: "Memory and novelty account", description: "We judge past durations by how many distinct memories they hold; childhood and youth are full of firsts, adult routine produces few new memories, so remembered years shrink (William James, 1890).", competency: "pl-psychology", related: ["pl04.janet-law", "pl04.holiday-paradox"] },
    { id: "pl04.prospective-retrospective", name: "Prospective versus retrospective time", description: "Prospective time (judged while it passes) depends on attention to time; retrospective time (judged afterwards) depends on how much was stored in memory (Block and Zakay, 1997).", competency: "pl-psychology", related: ["pl04.holiday-paradox"] },
    { id: "pl04.holiday-paradox", name: "The holiday paradox", description: "A new, busy holiday flies by while you are on it but feels long afterwards; a dull week drags while you live it but shrinks in memory (named by Claudia Hammond, 2012).", competency: "pl-psychology", related: ["pl04.prospective-retrospective", "pl04.novelty-memory"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Janet's law, its mathematics and its evidence",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You are in your late twenties, the age when most people first say "where did the year go?". Janet's law is one of the most quotable ideas in psychology, and you like it, so you should know it better than anyone in the room: who said it, the neat mathematics that follows, what the evidence really shows, and the part that is actually useful (you can make your years feel longer). Told well, it is a perfect diwaniya idea; told carelessly, it is a fact that is not quite a fact.`,
        },
        {
          kind: "timeline",
          title: "Felt time: from philosophers to laboratories",
          events: [
            { year: 1860, label: "Fechner founds psychophysics", detail: "The first attempt to measure the link between the physical world and what we feel (lesson 4)." },
            { year: 1877, label: "Paul Janet's article", detail: "A year is felt against the life already lived." },
            { year: 1879, label: "First psychology laboratory", detail: "Wilhelm Wundt, Leipzig: psychology starts to split from philosophy." },
            { year: 1890, label: "William James quotes Janet", detail: "*The Principles of Psychology* carries the idea into English." },
            { year: 1975, label: "Lemlich's log model", detail: "The logarithmic consequence worked out explicitly." },
            { year: 1997, label: "Block and Zakay meta-analysis", detail: "Prospective and retrospective time clearly separated." },
            { year: 2005, label: "Wittmann and Lehnhoff survey", detail: "Ages 14 to 94: the speed-up shows for decades, not for hours or weeks." },
            { year: 2012, label: "Hammond names the holiday paradox", detail: "In her book *Time Warped*." },
          ],
          caption: "An idea from the age of armchair psychology, tested more than a century later with surveys.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Paul Janet, and what was going on in 1877?",
          md: md`**Paul Janet** (1823 to 1899) was a professor of philosophy at the Sorbonne in Paris and one of the best-known French philosophers of his day. In 1877 France was a young republic, rebuilding its confidence six years after a crushing defeat by Prussia and the German states in the war of 1870 to 1871. **Psychology did not yet exist as a separate science**: questions about the mind were argued by philosophers, mostly from reflection and everyday observation rather than experiments. The first psychology laboratory opened only two years later, in Leipzig, Germany. Janet published in the *Revue philosophique*, a Paris journal founded the year before to bring the new scientific thinking about the mind into philosophy. So his "law" is a philosopher's shrewd observation, not a measured result, which is exactly how you should present it.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was William James?",
          md: md`**William James** (1842 to 1910) was an American who trained as a doctor at Harvard and then taught there for most of his life, first physiology, then psychology and philosophy. He grew up in a wealthy, cultured New England family (his brother Henry James became a famous novelist). His America was the country after its Civil War (1861 to 1865), industrialising fast and building its first research universities. James set up one of the first teaching laboratories for psychology in the United States and spent about twelve years writing *The Principles of Psychology* (1890), which became the standard English textbook for a generation. That is why it matters here: Janet wrote in French in a specialist journal, but once James quoted him, the idea reached every English-speaking student of the mind.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: Janet's law

| | |
|---|---|
| **Statement to memorise** | "The felt length of a period is proportional to your age: a year feels like one part in your age of the life you have lived." |
| **Origin** | **Paul Janet** (1823 to 1899), a French philosopher (uncle of the psychologist Pierre Janet, who is often wrongly credited), in a short 1877 article in the *Revue philosophique*, usually cited as "Une illusion d'optique interne". It reached the English-speaking world through **William James**, who quoted it in *The Principles of Psychology* (1890), chapter 15, "The Perception of Time". |
| **Why it holds (the proposed mechanism)** | Janet's idea is relative: you compare a year with everything you have lived. At 10, one year is a tenth of your life; at 50, a fiftieth. The proposal is that felt duration is judged against that growing yardstick. |
| **Evidence strength** | **Mixed, and often overstated.** The everyday report is real: in surveys, older people say the last **ten years** went faster. But for hours, weeks and even single years, age effects are small or absent (Wittmann and Lehnhoff, 2005, surveyed people aged 14 to 94). The strict proportion (a year at 70 feeling seven times shorter than at 10) has never been demonstrated. It is a **descriptive idea about how the past feels in memory**, not a measured law of perception. |
| **Limits** | It says nothing about how fast an hour passes right now (that depends on attention and boredom). It cannot start at birth (nobody remembers being one). And it ignores what fills the time, which (see Idea 3) is probably the real driver. |
| **Example** | A child waits "forever" for Eid; the same person at 45 finds it is Eid again "already". |
| **Say it well** | "There is a nice old idea from a French philosopher, Paul Janet: a year at ten is a tenth of your life, at fifty it is a fiftieth, so it feels shorter. The evidence is mostly about how decades feel looking back, but I think he was onto something." |

In symbols, the felt length $L$ of one year at age $a$ is $L_a \propto 1/a$, so comparing two ages:`,
        },
        { kind: "equation", formula: "pl04-janet-ratio" },
        {
          kind: "callout",
          tone: "context",
          title: "Who tests these ideas today?",
          md: md`After James, felt time was mostly left to philosophers and writers until psychology became an experimental science in the twentieth century. The names in this lesson are modern university researchers: **Robert Lemlich**, an American chemical engineering professor who in 1975 wrote out the mathematics of Janet's idea; **Richard Block** (an American psychologist) and **Dan Zakay** (an Israeli psychologist), who in 1997 pooled dozens of experiments on how people judge durations; **Marc Wittmann**, a German psychologist who with Sandra Lehnhoff surveyed hundreds of people aged 14 to 94 in 2005; and **David Rubin**, an American memory researcher who studied which years of life older people remember best. Their work is what lets you say which parts of Janet's idea hold and which do not.`,
        },
        {
          kind: "md",
          md: md`A year at 8 against a year at 32: $L_8/L_{32} = 32/8 = 4$. At your age, 28, a year carries the same share of your life that **three months** carried when you were 7 ($12 \times 7/28 = 3$ months).

### Idea 2: the logarithmic consequence

| | |
|---|---|
| **Statement to memorise** | "If each year feels like one over your age, then equal ratios of age feel equally long: 5 to 10 feels as long as 20 to 40, and as 40 to 80." |
| **Origin** | Implicit in Janet; worked out explicitly by later writers (for example the engineer Robert Lemlich, 1975, in *Perceptual and Motor Skills*). It is the same mathematics as Fechner's law of sensation (lesson 4). |
| **Why it holds** | Add up a felt rate proportional to $1/t$ from age $a$ to age $b$: $\int_a^b \frac{k}{t}\,dt = k\ln(b/a)$. Only the ratio $b/a$ survives. |
| **Evidence strength** | **A mathematical consequence of a model**, so it is exactly as strong as Janet's law itself: a vivid picture, not a measurement. |
| **Limits** | The integral explodes at $t = 0$, so you must choose a starting age $t_0$ (about 3, where lasting memories begin, is the usual choice), and the answers move a lot with that choice. |
| **Example** | Under the model, your next decade (28 to 38) will feel about as long as the single span from 5 to about 6.8 felt as a child: $\ln(38/28) = 0.31$ versus $\ln(15/5) = 1.10$ for the decade from 5 to 15, which is about 3.6 times as long. |
| **Say it well** | "If you take Janet literally, the maths says 20 to 40 feels as long as 40 to 80. Which is a good argument for not wasting your thirties." |`,
        },
        { kind: "equation", formula: "pl04-janet-log" },
        {
          kind: "md",
          md: md`Run the felt clock from $t_0$ to an assumed lifespan $T$ and ask what share has gone by age $a$:`,
        },
        { kind: "equation", formula: "pl04-perceived-share" },
        {
          kind: "chart",
          chart: "line",
          title: "A life on the clock versus on Janet's felt clock (model, T = 80)",
          xKey: "age",
          xLabel: "Age (years)",
          yLabel: "Share of an 80-year life passed (%)",
          series: [
            { key: "clock", label: "Clock time" },
            { key: "felt3", label: "Felt time, clock starts at 3" },
            { key: "felt1", label: "Felt time, clock starts at 1" },
          ],
          data: [
            { age: 3, clock: 3.8, felt3: 0, felt1: 25.1 },
            { age: 5, clock: 6.3, felt3: 15.6, felt1: 36.7 },
            { age: 10, clock: 12.5, felt3: 36.7, felt1: 52.5 },
            { age: 15, clock: 18.8, felt3: 49, felt1: 61.8 },
            { age: 20, clock: 25, felt3: 57.8, felt1: 68.4 },
            { age: 28, clock: 35, felt3: 68, felt1: 76 },
            { age: 40, clock: 50, felt3: 78.9, felt1: 84.2 },
            { age: 50, clock: 62.5, felt3: 85.7, felt1: 89.3 },
            { age: 60, clock: 75, felt3: 91.2, felt1: 93.4 },
            { age: 70, clock: 87.5, felt3: 95.9, felt1: 97 },
            { age: 80, clock: 100, felt3: 100, felt1: 100 },
          ],
          caption: "Computed from the log model, not measured. At 28 the model says about 68 % of the felt life has passed if the clock starts at 3, and 76 % if it starts at 1: the gap between the two curves is the model's weakness made visible.",
        },
        {
          kind: "explain",
          prompt: "Why does the log model say that the years from 20 to 40 feel as long as the years from 40 to 80? And why does that answer depend so much on the starting age you choose?",
          answer: "If each year feels like one over your age, adding up the felt years from a to b gives k ln(b/a), so only the ratio of end to start matters: 40/20 and 80/40 are both 2. The same sum taken back towards birth grows without limit, because one over a tiny age is huge, so you must pick a starting age by hand. Moving that start from 3 to 1 changes the answers a lot, which shows the model is an illustration of a feeling, not a measurement.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Claudia Hammond?",
          md: md`**Claudia Hammond** is a British psychologist turned broadcaster, best known for presenting programmes about the mind and health on BBC radio, including *All in the Mind* on BBC Radio 4. She is not a laboratory researcher; her skill is reading the research and explaining it clearly. In *Time Warped* (2012) she gathered a century of experiments on time perception for general readers and gave a memorable name, the **holiday paradox**, to a pattern researchers had described in drier terms. When you quote the phrase, credit her as the person who named and popularised it, and the time researchers (such as Block and Zakay) as the source of the evidence.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: the memory and novelty explanation

| | |
|---|---|
| **Statement to memorise** | "We measure the past by how many distinct memories it holds. Childhood is full of firsts; routine adult years leave few memories, so they shrink when we look back." |
| **Origin** | **William James** (1890), in the same chapter that quotes Janet. He argued that in youth almost every day brings something new, while in adulthood "the days and weeks smooth themselves out in recollection" and "the years grow hollow and collapse". |
| **Why it holds** | **Retrospective** duration is reconstructed from memory: more distinct, changing events stored means a longer remembered period (Block and Zakay's 1997 meta-analysis found that retrospective judgements grow with how much changed or was stored). Two memory facts fit: **childhood amnesia** (few lasting memories before about age 3 or 4) and the **reminiscence bump** (older adults recall disproportionately many memories from roughly ages 10 to 30: Rubin and colleagues, from 1986), the decades of firsts: first job, first travel alone, marriage. |
| **Evidence strength** | **Solid for the mechanism** (memory drives retrospective duration); **plausible but not proven as the full explanation** of why years seem to speed up with age. Felt time pressure also predicts the sense that time is flying, at any age. |
| **Limits** | It explains remembered time, not the minute-to-minute feel of time. An older person whose life is full of change does not necessarily feel the years accelerating. |
| **Example** | Your two years in the Netherlands probably feel longer in memory than two later years of commuting to the same office: new city, new language, new routines, many firsts. |
| **Say it well** | "I think it is less about age and more about novelty: the years feel short when nothing new happens in them." |

### Idea 4: prospective versus retrospective time, and the holiday paradox

| | |
|---|---|
| **Statement to memorise** | "A new, busy holiday flies by while you are in it and feels long afterwards; a dull week drags while you live it and vanishes from memory." |
| **Origin** | The distinction between **prospective** time (judged while it passes, when you know you will be asked) and **retrospective** time (judged afterwards from memory) is long-standing in time research; Richard Block and Dan Zakay's meta-analysis (1997) consolidated it. The name **holiday paradox** comes from the psychologist and broadcaster **Claudia Hammond**, in *Time Warped* (2012). |
| **Why it holds** | Prospectively, attention is the clock: when you are absorbed, you do not watch time, so it seems to pass quickly; when bored, you keep checking it, so it drags. Retrospectively, memory is the clock: a week of novel events leaves many memories and seems long; an uneventful week leaves few and seems short. The same week can feel short on one clock and long on the other. |
| **Evidence strength** | **Solid** for the prospective and retrospective difference (it is one of the more robust findings in time-perception research). The holiday paradox is a well-founded **interpretation** of it rather than the name of one experiment. |
| **Limits** | Very stressful or frightening events can feel long while they happen too. People differ in how much they attend to time. |
| **Example** | A packed four-day trip to Istanbul is over "in a blink", but on return it feels as if you were away for weeks. A week of routine at the ministry crawls on Tuesday and is a blur by Thursday. |
| **Say it well** | "Hammond calls it the holiday paradox: the trip flew by, but now it feels as if I was away for ages." |`,
        },
        {
          kind: "matrix",
          title: "The two clocks of the same week",
          xAxis: ["Few new memories", "Many new memories"],
          yAxis: ["Absorbed (time not watched)", "Bored (time watched)"],
          cells: [
            { label: "The waiting week", detail: "Bored, few new memories: drags now, vanishes later. The worst of both clocks." },
            { label: "Novel but tedious", detail: "Bored, many new memories: slow now, long later. A difficult first week in a new job." },
            { label: "Lost hours", detail: "Absorbed, few new memories: fast now, short later. An evening of scrolling, a routine busy month." },
            { label: "Holiday paradox", detail: "Absorbed, many new memories: fast now, long later. A good trip, a new project, a wedding week." },
          ],
          caption: "Vertical axis: how time feels while it passes (prospective clock). Horizontal axis: how long it feels afterwards (retrospective clock).",
        },
        {
          kind: "explain",
          prompt: "Why can the same four-day trip feel short while you are on it and long when you look back, and why does this make the memory account a better explanation of 'the years fly' than Janet's ratio?",
          answer: "While you live it, attention is the clock: you are absorbed, you rarely check the time, so it seems to pass quickly. Afterwards, memory is the clock: the trip left many distinct new memories, so it is reconstructed as long. 'The years fly' is a judgement looking back, so it is set by how many distinct memories the years hold. Routine adult years hold few, which explains the speed-up without needing age itself, and predicts that a year full of firsts will not feel short.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "What to check before quoting exact figures",
          md: md`- The bibliographic details of Janet's article (title as given above, vol. 3 of the *Revue philosophique*, 1877) are as usually cited; check the Gallica scan before quoting page numbers.
- Wittmann and Lehnhoff (2005) reported little age effect for short periods and a clearer one for the last decade; check the paper for the exact age pattern before saying, for example, "it levels off at 50". Later surveys in other countries (by Janssen, Friedman and colleagues) are often described as finding similar small effects and a role for time pressure: check the specific papers before citing them.
- James's phrases ("smooth themselves out", "grow hollow and collapse") are quoted from chapter 15 of *The Principles of Psychology*; check the full sentence before using it in writing.`,
        },
        { kind: "sources", refs: ["pl04-r1", "pl04-r2", "pl04-r3", "pl04-r4"] },
      ],
    },
    {
      layer: "applied",
      title: "Working with the felt clock",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "How long will your next decade feel?",
          given: md`Use the log model (Idea 2) with felt length $S = k\ln(b/a)$. Compare your coming decade, age 28 to 38, with a childhood decade, age 5 to 15. Then ask which childhood span feels as long as 28 to 38.`,
          steps: [
            { md: md`**Coming decade:** $S_{28\to38} = k\ln(38/28) = 0.305\,k$.` },
            { md: md`**Childhood decade:** $S_{5\to15} = k\ln(15/5) = \ln 3\,k = 1.099\,k$.` },
            { md: md`**Ratio:** $1.099/0.305 = 3.6$. Under the model, the decade from 5 to 15 feels about 3.6 times as long as the decade you are entering.` },
            { md: md`**Equivalent childhood span:** solve $\ln(x/5) = 0.305$, so $x = 5e^{0.305} = 6.8$. Your next ten years feel like the span from 5 to about 6.8: under two years of childhood.` },
            { md: md`**Sanity check with the simple ratio form:** one year at 28 against one at 7 is $28/7 = 4$, close to the 3.6 from the integral; the two forms agree roughly, as they should.` },
          ],
          result: md`About 3.6 times shorter than a childhood decade, on the model. The honest reading: this is how the model makes the feeling vivid, not a forecast. The useful reading: what fills the decade (Idea 3) changes how long it will feel in memory, and that is under your control.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: the felt halfway point",
          given: md`Use $f(a) = \ln(a/t_0)/\ln(T/t_0)$ with $t_0 = 3$ years (the felt clock starts with lasting memories) and $T = 80$ years.`,
          steps: [
            { md: md`Felt share passed at 28: $f(28) = \ln(28/3)/\ln(80/3) = 2.234/3.283$.` },
            { md: md`$f(28) = 0.68$: about 68 % of the felt life has passed at 28, on this model.`, hidden: true, check: { prompt: "Felt share passed at 28 (as a fraction)", answer: 0.68, tolerance: { abs: 0.01 } } },
            { md: md`The felt halfway point is the geometric mean $a_{1/2} = \sqrt{t_0 T} = \sqrt{3\times80}$.` },
            { md: md`$a_{1/2} = \sqrt{240} = 15.5$ years.`, hidden: true, check: { prompt: "Felt halfway point (years)", answer: 15.5, unit: "years", tolerance: { abs: 0.1 } } },
          ],
          result: md`Change only $t_0$ from 3 to 1 and the halfway point moves from 15.5 to 8.9 years, and the share at 28 from 68 % to 76 %. A result that moves this much with an arbitrary choice is an illustration, not a finding. Say so when you use it.`,
        },
        {
          kind: "md",
          md: md`### Drill: say it in three lengths

Practise out loud until each version comes without a pause.

| Length | What you say |
|---|---|
| **One line** | "Janet's law: a year at ten is a tenth of your life, at fifty a fiftieth, so the years seem to speed up." |
| **Twenty seconds** | Add the origin and the twist: "A French philosopher, Paul Janet, proposed it in 1877. Psychologists now think memory matters more: years full of new things feel long looking back, routine years collapse." |
| **One minute** | Add the evidence and the takeaway: "Surveys find older people do feel the last decade flew, but not that hours or weeks pass faster. So the lever is novelty: new places, new skills, marking the weeks with something different." |`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using Janet's law well, and making your years longer",
      blocks: [
        {
          kind: "md",
          md: md`### What you can actually do with it

The part of this lesson you can act on is not the ratio; it is the memory account. If retrospective time is built from distinct memories, you lengthen your remembered years by putting **distinct episodes** in them:

| Lever | Why it works | In your life |
|---|---|---|
| **Firsts** | New experiences are encoded as separate memories | A new route, a new sport, a course in a new subject, a first visit to a country |
| **Break the template** | Identical weeks merge into one memory | One evening a week that is different on purpose: a different diwaniya, a different cuisine, a walk on the corniche instead of the mall |
| **Mark the time** | Landmarks anchor memories in time | A short weekly note or photo; naming months by what happened ("the Shagaya site month") |
| **Absorbing work** | Makes the present fly prospectively, while new projects add memories | Taking on the project with a new technology rather than the fifth copy of the last one |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong when people quote it",
          md: md`- **Calling it proven.** "Science shows a year at 50 is a fiftieth of a year at 1" is false. Say "an old idea" or "a nice model", and mention that the evidence is mainly about decades in memory.
- **Wrong Janet.** It was Paul Janet (philosopher, 1877), not his nephew Pierre Janet (psychologist, known for work on dissociation).
- **Taking the log model literally.** "You have lived 68 % of your life" depends entirely on an arbitrary starting age. Use it for effect, then say so.
- **Making it gloomy.** At a family gathering, "your life is mostly over" lands badly with elders. Lead with the hopeful part: novelty lengthens time.
- **Confusing the two clocks.** "Time flies when you are having fun" is about the present (prospective); "the years fly" is about memory (retrospective). They are different effects.`,
        },
        {
          kind: "checklist",
          title: "Before you tell the Janet's law story",
          items: [
            "I name Paul Janet, 1877, and that William James made it famous in 1890.",
            "I give the 10 versus 50 example in one sentence.",
            "I add the honest caveat: surveys support it for decades looking back, not for hours or weeks.",
            "I give the memory twist: routine years collapse, novel years stretch.",
            "I end with something the listener can do, not a fact about death.",
            "I keep it under a minute unless someone asks for more.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl04-l01-p1",
            type: "short",
            prompt: md`At a diwaniya, an older relative says: "Wallahi, Ramadan comes faster every year." Someone turns to you: "You are the one who reads about these things, why is that?" Write what you would say (about 60 to 90 seconds spoken, roughly 130 to 200 words). It should be warm and respectful, explain Janet's law and the memory explanation, be honest about the evidence, and end with something useful.`,
            rubric: [
              "Acknowledges the remark warmly and respectfully before explaining (no lecturing tone towards an elder).",
              "States Janet's law correctly with a concrete ratio example and attributes it to Paul Janet (1877), optionally mentioning William James.",
              "Gives the memory and novelty explanation: routine years leave few distinct memories and shrink in retrospect.",
              "Is honest about evidence: the feeling is real for decades looking back, but it is not a proven law and short intervals do not speed up.",
              "Ends with a practical, positive takeaway (novelty, firsts, marking the weeks), suited to the setting.",
              "Natural spoken English, about 130 to 200 words, no jargon left unexplained.",
            ],
            modelAnswer: md`"You are right, everyone feels it, and there is actually an old theory about it. A French philosopher, Paul Janet, wrote in 1877 that we judge a year against the life we have lived. When you are ten, one year is a tenth of your whole life. At fifty, it is a fiftieth. So the same year feels much shorter.

Psychologists today think memory is the bigger part. When we look back, we measure time by how many different memories it holds. A child's year is full of firsts: first fast, first time at the mosque for taraweeh, a new school. As adults our years look alike, so in memory they fold into each other and feel short.

To be fair, the research mostly supports this for how decades feel looking back; a single day does not pass faster at sixty. But the hopeful part is that you can stretch the years: do something new, travel somewhere different, start a habit this Ramadan. Years with new things in them feel longer when you look back."`,
            explanation: md`A strong answer moves from respect, to the idea and its author, to the better explanation, to the honest caveat, to a hopeful action. That order works in any social setting.`,
            concepts: ["pl04.janet-law", "pl04.novelty-memory"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend, without jargon, why a holiday can feel short while you are on it and long when you look back, and why a boring week does the opposite.",
          keyPoints: [
            "There are two ways of judging time: while it passes and afterwards.",
            "While it passes, attention is the clock: when absorbed you do not watch time, so it flies; when bored you watch it, so it drags.",
            "Afterwards, memory is the clock: many new memories make a period feel long; few make it shrink.",
            "A novel holiday is absorbing (fast now) and memorable (long later); a dull week is the reverse.",
            "This is the holiday paradox (Claudia Hammond), and the same logic explains why routine adult years seem to shrink.",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl04-l01-q1",
      type: "mcq",
      prompt: "Who first proposed that the felt length of a period is proportional to one's age, and when?",
      options: [
        "Pierre Janet, in his 1889 work on automatism",
        "Paul Janet, in an 1877 article in the Revue philosophique",
        "William James, in The Principles of Psychology (1890)",
        "Gustav Fechner, in Elements of Psychophysics (1860)",
      ],
      answer: 1,
      explanation: md`Paul Janet, a philosopher, in 1877. William James quoted and popularised it in 1890; Pierre Janet is his nephew and is often credited by mistake.`,
      concepts: ["pl04.janet-law"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl04-l01-q2",
      type: "numeric",
      prompt: md`Under the proportional form of Janet's law, how many times longer does one year feel at age 8 than at age 32?`,
      answer: 4,
      tolerance: { abs: 0.01 },
      unit: "times",
      explanation: md`$L_8/L_{32} = 32/8 = 4$.`,
      concepts: ["pl04.janet-law"],
      difficulty: 1,
    },
    {
      id: "pl04-l01-q3",
      type: "numeric",
      prompt: md`In the log model with the felt clock starting at $t_0 = 4$ years and a lifespan of $T = 81$ years, at what age is the felt halfway point?`,
      answer: 18,
      tolerance: { abs: 0.1 },
      unit: "years",
      explanation: md`$a_{1/2} = \sqrt{t_0 T} = \sqrt{4\times81} = \sqrt{324} = 18$ years. Check: $\ln(18/4)/\ln(81/4) = 1.504/3.008 = 0.5$.`,
      concepts: ["pl04.log-time"],
      difficulty: 2,
    },
    {
      id: "pl04-l01-q4",
      type: "multi",
      prompt: "Which statements about the evidence are accurate? (Select all that apply.)",
      options: [
        "Older people in surveys tend to say the last ten years passed quickly.",
        "Surveys show that hours and weeks pass much faster for older people.",
        "The strict proportion (a year at 70 feels seven times shorter than at 10) has been confirmed experimentally.",
        "Retrospective duration judgements depend on how much was stored in memory.",
        "Felt time pressure is associated with the feeling that time is flying.",
      ],
      answer: [0, 3, 4],
      explanation: md`The age effect shows up mainly for long retrospective periods; short intervals show little or no age effect, and the strict ratio has never been demonstrated. Memory drives retrospective judgements, and busyness and time pressure predict the "time flies" feeling.`,
      concepts: ["pl04.janet-law", "pl04.novelty-memory", "pl04.prospective-retrospective"],
      difficulty: 2,
    },
    {
      id: "pl04-l01-q5",
      type: "mcq",
      prompt: "A packed four-day trip flew by, but a week after returning it feels as if you were away for weeks. Which explanation fits best?",
      options: [
        "Janet's ratio: four days are a small share of your life",
        "Prospective time ran fast because you were absorbed; retrospective time is long because the trip left many new memories",
        "Hedonic adaptation to the pleasure of travel",
        "The trip was remembered by its peak and end only",
      ],
      answer: 1,
      explanation: md`This is the holiday paradox: two clocks. Attention set the speed while it happened; the density of new memories sets its remembered length.`,
      concepts: ["pl04.holiday-paradox", "pl04.prospective-retrospective"],
      difficulty: 1,
    },
    {
      id: "pl04-l01-q6",
      type: "order",
      prompt: "Order the steps that turn Janet's law into the logarithmic life clock.",
      items: [
        "Assume the felt rate of time at age t is proportional to 1/t",
        "Add up (integrate) the felt rate from age a to age b",
        "Get a felt span of k ln(b/a), which depends only on the ratio b/a",
        "Choose a starting age t0, because the integral diverges at birth",
        "Compute the felt share of life passed, ln(a/t0)/ln(T/t0)",
      ],
      explanation: md`Rate, integral, log of a ratio, then the starting-age choice that the divergence forces, then the share.`,
      concepts: ["pl04.log-time"],
      difficulty: 2,
    },
    {
      id: "pl04-l01-q7",
      type: "decision",
      prompt: md`A colleague at the ministry says: "Science has proven that after 30 your life is mostly over, because of Janet's law." Your best response?`,
      options: [
        { text: "Agree, it is a well-known law.", score: 0, feedback: "It is not proven, and the log model's answer depends on an arbitrary starting age." },
        { text: "Say it is an interesting old idea, mainly supported for how decades feel in memory, and that novelty seems to stretch remembered time, so it is not destiny.", score: 1, feedback: "Accurate, kind and useful: you correct the claim without making it a debate." },
        { text: "Tell them it has been completely debunked and is nonsense.", score: 0.3, feedback: "Too strong: the retrospective speed-up of decades is a real survey finding. Debunking it overcorrects." },
      ],
      explanation: md`The honest position sits between "proven law" and "nonsense": a model that captures a real feeling about remembered decades, with memory and novelty as the better mechanism.`,
      concepts: ["pl04.janet-law", "pl04.log-time"],
      difficulty: 2,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl04-l01-f1", front: "Janet's law in one sentence", back: "The felt length of a period is proportional to your age: a year feels like 1/age of your life.", concepts: ["pl04.janet-law"] },
    { id: "pl04-l01-f2", front: "Who first proposed Janet's law, and in what year?", back: "Paul Janet, a French philosopher at the Sorbonne, in 1877 (Revue philosophique).", concepts: ["pl04.janet-law"] },
    { id: "pl04-l01-f3", front: "Which Janet?", back: "Paul (the philosopher uncle), not Pierre (the psychologist nephew).", concepts: ["pl04.janet-law"] },
    { id: "pl04-l01-f4", front: "A year at 10 versus a year at 50 (Janet)", back: "The year at 10 feels five times as long: 1/10 against 1/50 of a life.", concepts: ["pl04.janet-law"] },
    { id: "pl04-l01-f5", front: "Logarithmic consequence", back: md`Felt span $= k\ln(b/a)$: 5 to 10, 20 to 40 and 40 to 80 feel equally long.`, concepts: ["pl04.log-time"] },
    { id: "pl04-l01-f6", front: "Felt halfway point of a life (log model)", back: md`The geometric mean $\sqrt{t_0 T}$: about 15.5 years for $t_0 = 3$, $T = 80$ (but 8.9 if $t_0 = 1$).`, concepts: ["pl04.log-time"] },
    { id: "pl04-l01-f7", front: "Evidence for Janet's law, honestly", back: "Mixed: older people say the last decade flew, but hours, weeks and single years show little age effect; the strict ratio is unproven.", concepts: ["pl04.janet-law"] },
    { id: "pl04-l01-f8", front: "The memory explanation (James, 1890)", back: "We measure the past by its distinct memories; routine adult years 'grow hollow and collapse'.", concepts: ["pl04.novelty-memory"] },
    { id: "pl04-l01-f9", front: "Prospective vs retrospective time", back: "Prospective (while it passes): attention is the clock. Retrospective (afterwards): memory is the clock.", concepts: ["pl04.prospective-retrospective"] },
    { id: "pl04-l01-f10", front: "The holiday paradox (Hammond, 2012)", back: "A novel holiday flies while you are on it and feels long afterwards; a dull week drags and then vanishes.", concepts: ["pl04.holiday-paradox"] },
    { id: "pl04-l01-f11", front: "Reminiscence bump", back: "Older adults recall disproportionately many memories from about ages 10 to 30: the decades of firsts.", concepts: ["pl04.novelty-memory"] },
    { id: "pl04-l01-f12", front: "How to make your years feel longer", back: "Put distinct episodes in them: firsts, broken routines, landmarks you record.", concepts: ["pl04.novelty-memory"] },
    { id: "pl04-l01-f13", front: "Who carried Janet's law into English, and in which book?", back: "William James, the Harvard psychologist, in The Principles of Psychology (1890).", concepts: ["pl04.janet-law"] },
    { id: "pl04-l01-f14", front: "When does Janet's law say nothing useful?", back: "About how fast time passes right now: an hour's felt speed depends on attention and boredom, not on your age.", concepts: ["pl04.janet-law", "pl04.prospective-retrospective"] },
  ],
};

export default lesson;
