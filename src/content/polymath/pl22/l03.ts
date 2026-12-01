import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl22-l03",
  title: "What happiness research actually shows",
  summary:
    "The Harvard Study of Adult Development and the evidence that close relationships predict health and happiness; what money does and does not do for well-being, including the 2023 resolution of the income plateau debate; the three ways researchers measure happiness; and the popular \"40 per cent is up to you\" pie chart, which is a myth. With the cautions every honest summary needs.",
  minutes: 30,
  takeaway:
    "The best long-run evidence says the quality of your close relationships predicts health and happiness more than most things you chase; money helps, but less than people expect.",
  apply:
    "This week, schedule two relationship investments in your calendar as if they were meetings: one with someone you have neglected (a call or a visit) and one regular slot with family. Afterwards note how each felt.",
  objectives: [
    "You can describe the Harvard Study of Adult Development, its main finding and its limits.",
    "You can say what research shows about income and happiness, including the Kahneman and Deaton plateau and the 2023 adversarial collaboration.",
    "You can distinguish experienced, evaluative and eudaimonic well-being and say which one a claim is about.",
    "You can explain why the \"40 per cent\" happiness pie is a myth and what heritability really means.",
  ],
  concepts: [
    { id: "pl22.relationships-wellbeing", name: "Relationships predict well-being", description: "The Harvard Study of Adult Development (from 1938) and meta-analyses of mortality find that the quality of close relationships is one of the strongest predictors of health, happiness and longevity; the evidence is observational.", competency: "pl-philosophy", related: ["pl22.wellbeing-measures"] },
    { id: "pl22.income-happiness", name: "Income and happiness", description: "Life evaluation rises with the logarithm of income; Kahneman and Deaton (2010) found daily emotional well-being plateaued around USD 75,000 a year in the US, but a 2023 adversarial collaboration found the plateau only among the least happy people.", competency: "pl-philosophy", related: ["pl22.wellbeing-measures", "pl04.hedonic-adaptation"] },
    { id: "pl22.wellbeing-measures", name: "Three kinds of well-being", description: "Experienced (how you feel moment to moment), evaluative (how you rate your life, as on the Cantril ladder) and eudaimonic (meaning and purpose); claims about happiness often mix them up.", competency: "pl-philosophy", related: ["pl22.relationships-wellbeing", "pl22.income-happiness"] },
    { id: "pl22.happiness-pie-myth", name: "The happiness pie myth", description: "The claim that happiness is 50 % genes, 10 % circumstances and 40 % intentional activity (Lyubomirsky and colleagues, 2005) misreads population variance as a personal recipe and has been strongly criticised.", competency: "pl-philosophy", related: ["pl22.wellbeing-measures"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The longest study of adult life, and what money does",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You are building a career and ventures at the stage of life when people most often trade relationships for work, assuming they will catch up later. Happiness research is also everywhere in talks and on social media, much of it overstated. This lesson gives you the findings that have held up, how strong they are, and the myths to avoid, so you can decide for yourself and speak about it accurately.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is the Harvard Study of Adult Development?",
          md: md`In **1938**, at the end of the Great Depression and just before the Second World War, the doctor **Arlie Bock** at Harvard began following **268 Harvard students** (the "Grant Study", after its funder, W. T. Grant) to learn what makes people healthy. Separately, the criminologists **Sheldon and Eleanor Glueck** began following **456 boys from poor inner-city Boston neighbourhoods**, originally to study delinquency. The two studies were later combined. Researchers have questioned, examined and interviewed these men (and later their wives and more than 1,300 of their children) every few years for over 80 years. The psychiatrist **George Vaillant** led it from 1972 to 2004; **Robert Waldinger** leads it today. It is one of the longest studies of adult life ever run.`,
        },
        {
          kind: "timeline",
          title: "The Harvard Study and the income debate",
          events: [
            { year: 1938, label: "Grant Study of Harvard students begins" },
            { year: 1972, label: "George Vaillant takes over the study" },
            { year: 2010, label: "Kahneman and Deaton: emotional well-being plateaus around USD 75,000" },
            { year: 2015, label: "Robert Waldinger's TED talk makes the study famous" },
            { year: 2021, label: "Killingsworth: no plateau in 1.7 million moment samples" },
            { year: 2023, label: "Adversarial collaboration resolves the plateau debate; Waldinger and Schulz publish The Good Life" },
          ],
        },
        {
          kind: "md",
          md: md`### Idea 1: relationships predict health and happiness

| | |
|---|---|
| **Statement to remember** | "The quality of your close relationships is one of the strongest predictors of how healthy and happy you will be in old age." |
| **What the study found** | In Waldinger's summary, the men who were most satisfied in their relationships at **age 50** were the healthiest at **80**, better predicted by relationship satisfaction than by cholesterol levels. Loneliness was linked to earlier decline. Warm relationships seemed to buffer the pains of ageing. Waldinger and Marc Schulz set out the findings in *The Good Life* (2023). |
| **Wider evidence** | A meta-analysis by **Julianne Holt-Lunstad** and colleagues (2010), pooling **148 studies** and over 300,000 people, found that people with stronger social relationships had about a **50 per cent higher likelihood of survival** over the studies' follow-up periods, an effect comparable to well-known risk factors such as smoking. |
| **Why it might hold** | Proposed mechanisms: support lowers chronic stress; partners and friends encourage healthy habits and getting medical help; and trust and belonging are among the things people value most for their own sake. |
| **Evidence strength** | **Solid as a correlation, replicated across many studies; causation not proven.** No one can randomly assign friendships for 50 years. Healthier, more agreeable people may find relationships easier. The original Harvard samples were **men only and mostly white Americans** born around 1920. |
| **Non-example** | "Having many contacts makes you happy." The finding is about **quality** (trust, warmth, someone to call at 3 a.m.), not the size of your network. A crowded diwaniya you dread is not the same as two friends you trust. |
| **Say it well** | "The longest study of adult life, at Harvard, found that how satisfied people were with their relationships at fifty predicted their health at eighty better than their cholesterol did." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before quoting",
          md: md`The "satisfied at 50, healthiest at 80, better than cholesterol" summary is from Waldinger's 2015 TED talk and his book, not one headline paper; quote it as his summary. Sample sizes (268 and 456) and the "more than 1,300 children" figure are as the study reports them; check the study's site for current numbers. The Holt-Lunstad result is an odds ratio of about 1.5 pooled across very different studies and measures.`,
        },
        {
          kind: "explain",
          prompt: "The Harvard Study found that relationship satisfaction at 50 predicted health at 80. Why does that not prove that improving your relationships will make you healthier?",
          answer: md`The study observed people; it did not assign them to better or worse relationships. Something else could drive both: people who are healthier, calmer or more conscientious at 50 may both keep good relationships and age well. Reverse causation is possible too: early illness can strain relationships. The pattern is consistent across many studies, which makes a causal role plausible, but it is not proven the way a randomised trial would prove it.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: what money does for happiness

| | |
|---|---|
| **Statement to remember** | "Higher income goes with higher well-being, roughly by doublings rather than by dinars, and the plateau people quote applies only to the least happy." |
| **The 2010 finding** | **Daniel Kahneman** and **Angus Deaton**, both Nobel laureates in economics, analysed about 450,000 US survey responses. **Life evaluation** (how good your life is overall) kept rising with the **logarithm** of income: each doubling added about the same amount. But **emotional well-being** (daily happiness, stress, sadness) stopped rising at about **USD 75,000** a year. |
| **The challenge** | In 2021 **Matthew Killingsworth**, using 1.7 million moment-by-moment reports from a phone app, found feelings kept rising with income, with no plateau. |
| **The resolution** | In 2023 Killingsworth, Kahneman and **Barbara Mellers** published an **adversarial collaboration**: rivals analysing the data together. They found that for most people happiness keeps rising with log income; but for the **least happy group (roughly the bottom fifth)** it rises up to about USD 100,000 and then flattens. Money relieves miseries that money can fix; it does not fix the rest. |
| **Why it holds** | Each extra dinar buys less when you already have more (the log shape); and **hedonic adaptation** means new purchases soon feel normal. |
| **Evidence strength** | **Solid** for the log-shaped link between income and life evaluation, across countries. The precise plateau depends on measure and population; the figures are US dollars from US data. |
| **Say it well** | "Money does go with happiness, but in doublings: going from 1,000 to 2,000 dinars a month matters about as much as going from 10,000 to 20,000." |`,
        },
        { kind: "xref", to: "pl04.hedonic-adaptation", note: "Hedonic adaptation (Time, perception and happiness, lesson 3) explains why a raise or a new car stops feeling special." },
        {
          kind: "explain",
          prompt: "Why do researchers say income relates to happiness \"in doublings\", and what does that imply for a raise of 200 KWD a month at different salaries?",
          answer: md`Well-being tracks the logarithm of income, so what matters is the proportional change, not the absolute one. A raise of 200 KWD on a salary of 1,000 KWD is a 20 per cent rise and should be noticeable; the same 200 KWD on 5,000 KWD is a 4 per cent rise and will add much less. Equal ratios, not equal amounts, give roughly equal gains.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Reading happiness claims critically",
      blocks: [
        {
          kind: "md",
          md: md`### Idea 3: three kinds of well-being

Many arguments about happiness are really about different things. Researchers distinguish:

| Kind | Question it answers | How it is measured | Example claim |
|---|---|---|---|
| **Experienced** (hedonic) | How do you feel, moment to moment? | Phone prompts, day reconstruction | "Commuting is among the least enjoyed parts of the day" |
| **Evaluative** | How good is your life overall? | The **Cantril ladder**: rate your life from 0 (worst possible) to 10 (best possible) | The **World Happiness Report** rankings |
| **Eudaimonic** | Does your life have meaning and purpose? | Questionnaires on purpose, growth, autonomy | "Parents report more meaning but not more moment-to-moment pleasure" |

The term **eudaimonic** comes from Aristotle's **eudaimonia**, flourishing. The three often move together but can split: raising children, starting a company or caring for a parent can lower experienced happiness on many days while raising meaning and life evaluation.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is the World Happiness Report?",
          md: md`The **World Happiness Report** is published every year since 2012, now by the Wellbeing Research Centre at the University of Oxford with Gallup and the UN Sustainable Development Solutions Network. It ranks countries by the average **Cantril ladder** score from the **Gallup World Poll**, roughly 1,000 people per country per year, averaged over three years. Nordic countries lead; Finland has been first every year from 2018 to 2025. The report also estimates how much of the differences between countries are explained by income, healthy life expectancy, social support, freedom, generosity and perceived corruption. It measures **life evaluation**, not daily mood.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Where does the \"40 per cent\" pie come from?",
          md: md`In 2005 the psychologists **Sonja Lyubomirsky**, Kennon Sheldon and David Schkade published a paper proposing that differences in happiness are about **50 per cent** genetic set point, **10 per cent** life circumstances and **40 per cent** intentional activity. Lyubomirsky's popular book *The How of Happiness* (2007) turned this into a pie chart that has appeared in countless talks and self-help books, with the message "40 per cent of your happiness is under your control". It came at the height of the **positive psychology** movement, launched by Martin Seligman in 1998 to study well-being rather than only illness.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: the happiness pie is a myth

| | |
|---|---|
| **Statement to remember** | "Heritability describes differences between people in a population, not the share of one person's happiness, so '40 per cent is up to you' is a misreading." |
| **Why it fails** | (1) **Heritability** (about 30 to 50 per cent for well-being in twin studies) is the share of **variation across a population** explained by genetic differences, in that environment. It does not mean half of **your** happiness is fixed. (2) The "40 per cent" was simply what was left over after the other two, not measured activity. (3) Genes and circumstances interact, so the slices cannot be added. Critics, notably Nicholas Brown and Julia Rohrer (2019), argued the pie should be retired. |
| **What remains true** | Deliberate habits (time with people, exercise, sleep, gratitude practices) can help, with modest effects in trials. You just cannot put a percentage on it. |
| **Say it well** | "The 40 per cent pie is a myth. The honest version is: genes matter, circumstances matter, and some habits help, but nobody can give you the percentages." |`,
        },
        {
          kind: "question",
          question: {
            id: "pl22-l03-p1",
            type: "mcq",
            prompt: "A news story says: \"Finland is the happiest country in the world, so Finns smile more and feel more joy each day.\" What is wrong with the inference?",
            options: [
              "Nothing: the ranking measures daily joy.",
              "The ranking measures life evaluation (the Cantril ladder), not moment-to-moment emotion, so it says little about smiling or daily joy.",
              "The ranking measures eudaimonic meaning only.",
              "Finland is not first in the ranking.",
            ],
            answer: 1,
            explanation: md`The World Happiness Report ranks countries by average life evaluation. Experienced emotion is a different measure and can rank countries differently.`,
            concepts: ["pl22.wellbeing-measures"],
            difficulty: 2,
          },
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking apart a viral claim",
          given: md`A LinkedIn post reads: "Harvard proved that happiness is 40 % in your control, and money stops making you happy after USD 75,000. So quit chasing money and work on yourself." Take it apart claim by claim.`,
          steps: [
            { md: md`**"Harvard proved"**: the Harvard Study did not produce the 40 % figure; that came from Lyubomirsky and colleagues (2005), and the study is observational, so it "proved" nothing causal.` },
            { md: md`**"40 % in your control"**: a misreading of population heritability; the 40 % was a leftover, not a measurement.` },
            { md: md`**"Money stops after USD 75,000"**: Kahneman and Deaton (2010) found this for daily emotion, not life evaluation, and the 2023 collaboration found the plateau only for the least happy fifth; for most people the rise continues by doublings.` },
            { md: md`**What survives**: the advice not to sacrifice relationships for money is reasonable, and is supported by the relationship evidence, but for different reasons than the post gives.` },
          ],
          result: md`Three wrong attributions or misreadings, one sensible conclusion. The method generalises: name the source, the measure (experienced, evaluative or eudaimonic) and the design (observational or experimental) of each claim.`,
        },
        {
          kind: "explain",
          prompt: "Why does a heritability of 40 per cent for happiness not mean that 40 per cent of your own happiness is fixed by your genes?",
          answer: md`Heritability is a statistic about a population: it says what share of the differences between people in that group, in that environment, goes with genetic differences. It says nothing about how one person's happiness is divided up, and it changes if the environment changes. Genes and environment also interact, so a single person's happiness cannot be split into additive slices.`,
        },
        { kind: "sources", refs: ["pl22-r6", "pl22-r7", "pl22-r8", "pl22-r9"] },
      ],
    },
    {
      layer: "field",
      title: "Using the evidence in your own life",
      blocks: [
        {
          kind: "md",
          md: md`### What the evidence suggests you actually do

| Lever | Evidence | In your life |
|---|---|---|
| **Protect close relationships** | Strong and consistent (observational) | A fixed weekly slot for family; calling the friend you have not seen since your MSc |
| **Treat money in ratios** | Solid (log income) | A raise matters most where it relieves a real worry; beyond that, weigh time and relationships |
| **Watch the measure** | Conceptual | A venture may lower daily mood and raise meaning; decide which you are optimising this year |
| **Small habits** | Modest effects in trials | Exercise, sleep, time with people; avoid percentages |

A note of respect: for many people, faith and religious community are central sources of meaning, belonging and support, and surveys often find religious participation associated with well-being, especially where religion is common in the society. Like the other findings, this is observational and varies across countries; it is not a reason to adopt or abandon a belief.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes when quoting happiness research",
          md: md`- **"Harvard proved..."**: it is observational and was originally men only.
- **The USD 75,000 plateau as settled fact**: superseded by the 2023 collaboration.
- **The 40 per cent pie**: a misreading; do not use it.
- **Mixing measures**: a country's ladder score says nothing about daily smiles.
- **Turning findings into guilt**: the evidence is about averages; it does not tell any one person how to live.`,
        },
        {
          kind: "question",
          question: {
            id: "pl22-l03-p2",
            type: "short",
            prompt: md`A younger engineer on your team says: "I am going to work every weekend for the next five years, save hard, and then enjoy life with my family." Write a short, respectful answer (100 to 150 words) that uses the evidence from this lesson accurately, including at least one caveat, without telling him what to do.`,
            rubric: [
              "Respects his goal and his right to choose; no lecturing.",
              "Cites the Harvard Study finding on relationships accurately (and that it is observational).",
              "Uses the income evidence correctly (log income or the 2023 resolution), without the outdated plateau as fact.",
              "Mentions at least one caveat (correlation, sample limits, averages not individuals).",
              "Offers a concrete middle option rather than an all-or-nothing rule.",
            ],
            modelAnswer: md`"Saving hard is a good goal, and extra income does help, especially when it removes real worries. One thing worth knowing: the Harvard Study, which has followed people since 1938, found that those most satisfied with their relationships at fifty were the healthiest at eighty. It is an observational study, so it does not prove cause, but the pattern shows up in many studies. Relationships are also hard to catch up on later; children do not wait five years. And money helps happiness in ratios: the second thousand dinars matters more than the tenth. So maybe a middle path: work the weekends you need, but keep one day a week for family as a fixed appointment. It is your call; I would just protect that one day."`,
            explanation: md`Accurate evidence, a caveat, and a concrete middle path, offered with respect for his choice.`,
            concepts: ["pl22.relationships-wellbeing", "pl22.income-happiness"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl22-l03-q1",
      type: "mcq",
      prompt: "What is the headline finding of the Harvard Study of Adult Development, as summarised by Robert Waldinger?",
      options: [
        "Wealth at 50 predicts health at 80.",
        "Satisfaction with relationships at 50 predicts health at 80.",
        "Intelligence at 20 predicts happiness at 80.",
        "Religious affiliation is the only predictor of longevity.",
      ],
      answer: 1,
      explanation: md`Relationship satisfaction at 50 was a better predictor of health at 80 than cholesterol, in Waldinger's summary. It is observational evidence.`,
      concepts: ["pl22.relationships-wellbeing"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl22-l03-q2",
      type: "multi",
      prompt: "Which are genuine limits of the Harvard Study? (Select all that apply.)",
      options: [
        "The original samples were men only.",
        "It is observational, so causation is not proven.",
        "It followed people for less than five years.",
        "The original participants were mostly white Americans born around 1920.",
      ],
      answer: [0, 1, 3],
      explanation: md`It has run for over 80 years; its limits are the sample and the observational design.`,
      concepts: ["pl22.relationships-wellbeing"],
      difficulty: 1,
    },
    {
      id: "pl22-l03-q3",
      type: "mcq",
      prompt: "What did the 2023 adversarial collaboration by Killingsworth, Kahneman and Mellers conclude about income and emotional well-being?",
      options: [
        "Happiness plateaus at USD 75,000 for everyone.",
        "Income has no relation to happiness.",
        "For most people happiness keeps rising with log income; a plateau appears only among the least happy group.",
        "Happiness falls above USD 100,000.",
      ],
      answer: 2,
      explanation: md`The two earlier findings were reconciled: the plateau Kahneman and Deaton saw comes from the unhappiest fifth, for whom money stops helping beyond about USD 100,000.`,
      concepts: ["pl22.income-happiness"],
      difficulty: 2,
    },
    {
      id: "pl22-l03-q4",
      type: "mcq",
      prompt: "\"On a scale from 0 to 10, how would you rate your life overall?\" Which kind of well-being does this measure?",
      options: ["Experienced well-being", "Evaluative well-being", "Eudaimonic well-being", "Heritability"],
      answer: 1,
      explanation: md`This is the Cantril ladder, the measure of life evaluation used by the World Happiness Report.`,
      concepts: ["pl22.wellbeing-measures"],
      difficulty: 1,
    },
    {
      id: "pl22-l03-q5",
      type: "mcq",
      prompt: "Why is the \"50 % genes, 10 % circumstances, 40 % activity\" happiness pie considered a myth?",
      options: [
        "Because happiness has no genetic component.",
        "Because heritability describes variation across a population, not shares of one person's happiness, and the 40 % was a leftover rather than a measurement.",
        "Because circumstances explain 90 % of happiness.",
        "Because it was never published in a journal.",
      ],
      answer: 1,
      explanation: md`It was published (2005), but it misreads population statistics as personal slices, and the parts cannot be added because genes and environment interact.`,
      concepts: ["pl22.happiness-pie-myth"],
      difficulty: 2,
    },
    {
      id: "pl22-l03-q6",
      type: "decision",
      prompt: md`You are offered a promotion with 30 % more pay that would require travelling three weeks in four, away from your young family. Using the evidence from this lesson, which reasoning is best?`,
      options: [
        { text: "Take it: research shows money always increases happiness.", score: 0.2, feedback: "Income does help by ratios, but the evidence on relationships points the other way here, and 'always' overstates it." },
        { text: "Weigh the gain (a 30 % rise, meaningful in ratio terms) against the strongest predictor in the evidence (close relationships), consider whether the travel can be negotiated, and decide on your values, knowing the research is about averages.", score: 1, feedback: "Uses both findings accurately and keeps the decision yours." },
        { text: "Refuse it: research proves money does not matter above USD 75,000.", score: 0, feedback: "That plateau claim is outdated and was about daily emotion, not life evaluation." },
      ],
      explanation: md`Evidence informs the trade-off; it does not make it for you.`,
      concepts: ["pl22.income-happiness", "pl22.relationships-wellbeing"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl22-l03-f1", front: "Harvard Study of Adult Development: when did it begin, and with whom?", back: "1938, with 268 Harvard students; later combined with 456 boys from inner-city Boston.", concepts: ["pl22.relationships-wellbeing"] },
    { id: "pl22-l03-f2", front: "Harvard Study: the headline finding (Waldinger)", back: "Satisfaction with relationships at 50 predicted health at 80 better than cholesterol did.", concepts: ["pl22.relationships-wellbeing"] },
    { id: "pl22-l03-f3", front: "Why the Harvard Study cannot prove that relationships cause health", back: "It is observational: other factors could drive both, and illness can strain relationships.", concepts: ["pl22.relationships-wellbeing"] },
    { id: "pl22-l03-f4", front: "Holt-Lunstad (2010) meta-analysis on social relationships", back: "Stronger relationships: about 50 % higher likelihood of survival across 148 studies.", concepts: ["pl22.relationships-wellbeing"] },
    { id: "pl22-l03-f5", front: "Kahneman and Deaton (2010): the plateau", back: "Daily emotional well-being stopped rising at about USD 75,000 a year (US data); life evaluation kept rising.", concepts: ["pl22.income-happiness"] },
    { id: "pl22-l03-f6", front: "The 2023 resolution of the income plateau debate", back: "For most people happiness keeps rising with log income; only the least happy fifth plateau (around USD 100,000).", concepts: ["pl22.income-happiness"] },
    { id: "pl22-l03-f7", front: "Why does a raise matter less at a higher salary?", back: "Well-being tracks the logarithm of income: equal ratios, not equal amounts, give equal gains.", concepts: ["pl22.income-happiness"] },
    { id: "pl22-l03-f8", front: "Evaluative well-being: how is it measured?", back: "The Cantril ladder: rate your life from 0 (worst possible) to 10 (best possible).", concepts: ["pl22.wellbeing-measures"] },
    { id: "pl22-l03-f9", front: "Experienced versus eudaimonic well-being", back: "Experienced: how you feel moment to moment. Eudaimonic: whether life has meaning and purpose.", concepts: ["pl22.wellbeing-measures"] },
    { id: "pl22-l03-f10", front: "What does heritability of happiness actually describe?", back: "The share of differences between people in a population linked to genetic differences, not a share of one person's happiness.", concepts: ["pl22.happiness-pie-myth"] },
    { id: "pl22-l03-f11", front: "In your own week, what is the best-evidenced happiness lever?", back: "Protecting time for close relationships (family, trusted friends).", concepts: ["pl22.relationships-wellbeing"] },
  ],
};

export default lesson;
