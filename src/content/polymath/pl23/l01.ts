import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl23-l01",
  title: "Sleep: what is solid and what is overstated",
  summary:
    "Why you get sleepy (the two-process model: sleep pressure and the body clock), what sleep stages do, what a week of six-hour nights does to you without your noticing, how caffeine and alcohol interfere, and which popular sleep claims go beyond the evidence.",
  minutes: 30,
  takeaway:
    "Sleep pressure and your body clock decide when you sleep; most adults need about seven hours or more, and chronic short sleep impairs you long before you feel it.",
  apply:
    "For seven nights, write down your bedtime, wake time and last caffeine time each morning. On day eight, compute your average sleep and your weekday versus weekend mid-sleep gap, and move your last coffee at least eight hours before bed.",
  objectives: [
    "You can explain the two-process model of sleep (sleep pressure and circadian rhythm) and use it to predict when you will feel sleepy.",
    "You can state what the evidence says about how much sleep adults need, and why people underestimate the cost of chronic short sleep.",
    "You can compute how much caffeine remains at bedtime from its half-life.",
    "You can separate solid sleep findings from overstated ones and say them carefully in conversation.",
  ],
  concepts: [
    { id: "pl23.two-process", name: "Two-process model of sleep", description: "Alexander Borbély (1982): sleepiness depends on Process S, sleep pressure that builds with time awake (linked to adenosine), and Process C, the roughly 24-hour circadian rhythm set by the body clock.", competency: "pl-science", related: ["pl23.caffeine-half-life", "pl23.sleep-restriction"] },
    { id: "pl23.sleep-architecture", name: "Sleep stages and cycles", description: "Sleep alternates between non-REM (light and deep, slow-wave) and REM sleep in cycles of roughly 90 minutes; deep sleep dominates the first half of the night and REM the second.", competency: "pl-science", related: ["pl23.two-process"] },
    { id: "pl23.sleep-restriction", name: "Chronic sleep restriction", description: "Sleeping about 6 hours a night for two weeks impairs attention as much as one to two nights of total sleep loss, while people rate themselves only slightly sleepy (Van Dongen and colleagues, 2003).", competency: "pl-science", related: ["pl23.two-process", "pl23.sleep-claims"] },
    { id: "pl23.caffeine-half-life", name: "Caffeine half-life", description: "Caffeine blocks adenosine receptors and is cleared with a half-life of roughly 3 to 7 hours in healthy adults, so an afternoon coffee is still partly active at bedtime.", competency: "pl-science", related: ["pl23.two-process"] },
    { id: "pl23.sleep-claims", name: "Overstated sleep claims", description: "Popular books turn associations into causes and mouse findings into human rules; the solid core (adults need about 7 hours or more, chronic short sleep impairs) is smaller than the headlines.", competency: "pl-science", related: ["pl23.sleep-restriction", "pl08.correlation-causation"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why you get sleepy, and what short sleep does",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You run projects at the ministry, build ventures in the evenings and live in a culture of late diwaniyas and late dinners. Sleep is the first thing busy people cut, and the one cut they feel least. This module gives you the solid core of health science (sleep, exercise, food, stress) so you can run your own life on evidence and talk about health without repeating myths.

**This module is education, not medical advice.** It explains what research shows on average; for anything about your own health, especially symptoms, medicines or a condition, talk to a doctor.`,
        },
        {
          kind: "md",
          md: md`### The puzzle

Why can you stay awake all night at a wedding, feel terrible at 4 am, and then feel oddly better at 9 am, even though you have now been awake longer? If sleepiness were simply "hours awake", you should feel worse every hour. You do not. Something else is running alongside it.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: the two-process model

| | |
|---|---|
| **Statement** | "How sleepy you feel is the sum of two processes: **sleep pressure**, which builds the longer you are awake, and your **body clock**, which pushes you towards wakefulness by day and sleep by night." |
| **Mechanism** | **Process S** (sleep pressure): while you are awake, the brain accumulates a sleep-promoting signal; the molecule **adenosine** is the best-known part of it. Sleep clears it. **Process C** (circadian): a master clock in the hypothalamus, the **suprachiasmatic nucleus**, runs a cycle of roughly 24 hours, reset each day mainly by light in the morning. It sends a strong alerting signal in the late evening (which is why you often get a "second wind") and lets go in the early morning. |
| **Evidence strength** | **Solid.** The model has guided sleep research for four decades; the details of Process S are still debated, but the two-component structure is well supported. |
| **Explains the puzzle** | At 4 am sleep pressure is high and the clock is at its lowest point: you feel terrible. By 9 am sleep pressure is higher still, but the clock has turned up its alerting signal, so you feel a little better. |
| **Say it well** | "Sleepiness is two dials, not one: how long you have been awake, and what time your body thinks it is. Jet lag is the second dial set to the wrong city." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Alexander Borbély, and how was REM sleep found?",
          md: md`Until the 1950s sleep was thought of as the brain simply switching off. In **1953**, at the **University of Chicago**, a graduate student, **Eugene Aserinsky**, and his supervisor **Nathaniel Kleitman**, a pioneer who had spent weeks in a Kentucky cave in 1938 to study the body clock, recorded sleepers' eye movements and brain waves and found periods of rapid eye movements, with a brain almost as active as when awake: **REM sleep**, strongly linked to vivid dreaming. Sleep turned out to be an active, structured process. In **1982**, the Swiss pharmacologist **Alexander Borbély**, at the University of Zurich, proposed the **two-process model** to tie together what decades of laboratory work had found. It is still the standard starting point for explaining when we sleep.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: sleep has a structure

A night is not uniform. You pass through **non-REM** sleep (light stages, then **deep or slow-wave sleep**, with large slow brain waves) and **REM** sleep (rapid eye movements, vivid dreams, muscles mostly paralysed) in **cycles of roughly 90 minutes** (70 to 120 is normal), four to six times a night. **Deep sleep dominates the first half of the night; REM dominates the second half.**

That last fact has a practical consequence: cutting the end of your night (an early alarm) removes a disproportionate share of REM sleep, and drinking alcohol in the evening, which helps you fall asleep, tends to suppress REM and fragment the second half of the night.`,
        },
        {
          kind: "flow",
          title: "A typical night (simplified)",
          steps: [
            { label: "Light sleep", detail: "Drifting off; easy to wake" },
            { label: "Deep sleep", detail: "Slow waves; most in the first two cycles" },
            { label: "Light sleep", detail: "Transition" },
            { label: "REM", detail: "Short early in the night, longer towards morning" },
            { label: "Repeat", detail: "4 to 6 cycles of about 90 minutes" },
          ],
          caption: "Real nights are messier, with brief awakenings that you rarely remember.",
        },
        {
          kind: "explain",
          prompt: "Using the two-process model, explain why a 20-minute nap at 3 pm can help, but a 2-hour nap at 7 pm can ruin your night.",
          answer: "A short afternoon nap releases a little sleep pressure (Process S) during the early-afternoon dip in the body clock, so you feel more alert afterwards. A long evening nap clears a large share of the sleep pressure you would need to fall asleep at night, and the body clock is already sending its strong evening alerting signal. With little pressure left, falling asleep at your usual bedtime becomes hard.",
        },
        {
          kind: "md",
          md: md`### Idea 3: how much, and what short sleep does

| | |
|---|---|
| **Statement** | "Adults should regularly sleep **7 hours or more**; chronic short sleep impairs attention and judgement, and you stop noticing how impaired you are." |
| **Source of the number** | A 2015 consensus of the **American Academy of Sleep Medicine** and the **Sleep Research Society** (7 or more hours for adults); the US National Sleep Foundation gives 7 to 9 hours for adults aged 18 to 64. |
| **The key experiment** | **Van Dongen and colleagues (2003)** kept 48 healthy adults in a laboratory for two weeks on 4, 6 or 8 hours in bed per night. The 6-hour group's attention declined steadily; by day 14 their lapses were comparable to those of people kept awake for one to two full nights. Yet they rated themselves only slightly sleepy. **Impairment kept rising while the feeling of sleepiness levelled off.** |
| **A vivid comparison** | **Dawson and Reid (1997, Nature)**: after about 17 hours awake, performance on a coordination task fell to the level seen at a blood alcohol concentration of 0.05 %; after about 24 hours, about 0.10 %. |
| **Evidence strength** | **Solid** for the laboratory effects on attention. For long-term disease, the evidence is mostly **observational**: short sleep is associated with higher risk of obesity, diabetes and heart disease, but people who sleep badly also differ in stress, work and health. |
| **Limits** | People differ. A few carry rare gene variants that let them thrive on about 6 hours (found by Ying-Hui Fu's group from 2009), but these are very rare: the chance that you are one of them is small. |
| **Say it well** | "The scary part of short sleep is not that you feel tired; it is that after a week you stop feeling tired while your performance keeps falling." |`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "Felt sleepiness versus measured impairment under chronic 6-hour nights (schematic)",
          xKey: "day",
          xLabel: "Day of restriction",
          yLabel: "Relative change (index, day 0 = 0)",
          series: [
            { key: "lapses", label: "Attention lapses (measured)" },
            { key: "felt", label: "Sleepiness (self-rated)" },
          ],
          data: [
            { day: 0, lapses: 0, felt: 0 },
            { day: 2, lapses: 15, felt: 15 },
            { day: 4, lapses: 30, felt: 22 },
            { day: 6, lapses: 45, felt: 25 },
            { day: 8, lapses: 60, felt: 27 },
            { day: 10, lapses: 72, felt: 28 },
            { day: 12, lapses: 85, felt: 29 },
            { day: 14, lapses: 100, felt: 30 },
          ],
          caption: "Schematic shape of the Van Dongen (2003) finding, not the published data: measured lapses keep climbing roughly linearly, while self-rated sleepiness flattens after a few days. The gap between the lines is why you cannot judge your own sleep debt by how you feel.",
        },
        {
          kind: "question",
          question: {
            id: "pl23-l01-p1",
            type: "mcq",
            prompt: "In Van Dongen's 2003 study, what was the most important difference between the 6-hour group's measured performance and their own feelings?",
            options: [
              "They felt much worse than they actually performed.",
              "Their performance kept declining while their self-rated sleepiness levelled off.",
              "Both performance and feelings recovered after the first week.",
              "Performance was unaffected; only mood changed.",
            ],
            answer: 1,
            explanation: md`Measured lapses rose steadily over 14 days; self-rated sleepiness rose a little and then flattened. People under chronic restriction underestimate their own impairment.`,
            concepts: ["pl23.sleep-restriction"],
            difficulty: 1,
          },
        },
        {
          kind: "md",
          md: md`### Idea 4: caffeine borrows against sleep pressure

**Caffeine** works by blocking **adenosine receptors**: the sleep pressure is still building, but the brain cannot "hear" it. It is cleared slowly. Its **half-life**, the time for the body to remove half of it, is roughly **3 to 7 hours** in healthy adults (often quoted as about 5), longer in pregnancy and with some medicines, shorter in smokers. So the amount left after $t$ hours is:`,
        },
        { kind: "equation", formula: "pl23-caffeine-decay" },
        {
          kind: "md",
          md: md`A cup of brewed coffee has very roughly 80 to 100 mg of caffeine; a large café coffee can have far more. The US Food and Drug Administration says up to about **400 mg a day** is generally not associated with harmful effects in healthy adults. The issue for sleep is less the daily total than the **timing**: with a 5-hour half-life, about a quarter of a 4 pm coffee is still circulating at 2 am.`,
        },
        {
          kind: "explain",
          prompt: "Why can a person who drinks coffee at 5 pm say 'caffeine does not affect me, I fall asleep fine' and still be wrong?",
          answer: "Falling asleep is only one measure. Caffeine still in the body at night can reduce deep sleep and make sleep lighter and more broken, which the person does not notice because they are asleep. In a 2013 study (Drake and colleagues), a large dose (400 mg) taken six hours before bed still cut measured sleep, by about an hour. Feeling fine is not evidence of no effect, the same lesson as chronic sleep restriction.",
        },
        {
          kind: "timeline",
          title: "How we came to know what we know about sleep",
          events: [
            { year: 1953, label: "REM sleep discovered", detail: "Aserinsky and Kleitman, University of Chicago." },
            { year: 1982, label: "Two-process model", detail: "Borbély, Zurich." },
            { year: 1997, label: "Sleep loss compared to alcohol", detail: "Dawson and Reid, Nature." },
            { year: 2003, label: "Chronic restriction study", detail: "Van Dongen and colleagues: 14 days of 4, 6 or 8 hours." },
            { year: 2013, label: "Glymphatic clearance in mice", detail: "Xie and colleagues: the brain's fluid spaces widen during sleep in mice." },
            { year: 2017, label: "Why We Sleep", detail: "Matthew Walker's bestseller." },
            { year: 2019, label: "Public critique of the book", detail: "Alexey Guzey's essay." },
            { year: 2024, label: "Mouse clearance finding challenged", detail: "Miao and colleagues report reduced clearance during sleep in mice." },
          ],
          caption: "Anchor dates: 1953 (REM) and 2003 (chronic restriction). The rest is context.",
        },
        { kind: "sources", refs: ["pl23-r1", "pl23-r2"] },
      ],
    },
    {
      layer: "applied",
      title: "Caffeine arithmetic and sorting sleep claims",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "How much of your afternoon coffee is left at bedtime?",
          given: md`You drink a 200 mg coffee at 4 pm and go to bed at 11 pm. Assume a half-life $h = 5$ h.`,
          steps: [
            { md: md`**Time elapsed:** 4 pm to 11 pm is $t = 7$ h.` },
            { md: md`**Number of half-lives:** $t/h = 7/5 = 1.4$.` },
            { md: md`**Fraction left:** $(1/2)^{1.4} = 0.379$.` },
            { md: md`**Caffeine left:** $200 \times 0.379 = 76$ mg, close to a full cup of brewed coffee taken just before bed.` },
            { md: md`**Sensitivity:** with $h = 3$ h, $200 \times (1/2)^{7/3} = 40$ mg; with $h = 7$ h, $200 \times 0.5 = 100$ mg. Your own half-life matters, and you do not know it exactly.` },
          ],
          result: md`Between about 40 and 100 mg is still active at bedtime, roughly 76 mg on a typical half-life. Rule of thumb: keep the last coffee at least 8 hours before bed if sleep is a problem.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: the late meeting coffee",
          given: md`At a 6 pm meeting you drink a 150 mg coffee. Bedtime is 11 pm. Use $h = 5$ h. Then compare with the same coffee at 2 pm.`,
          steps: [
            { md: md`From 6 pm to 11 pm, $t = 5$ h, which is exactly one half-life.` },
            { md: md`Caffeine left at 11 pm: $150 \times (1/2)^{1} = 75$ mg.`, hidden: true, check: { prompt: "Caffeine left at 11 pm from the 6 pm coffee (mg)", answer: 75, unit: "mg", tolerance: { abs: 1 } } },
            { md: md`From 2 pm to 11 pm, $t = 9$ h, so $t/h = 1.8$ and $(1/2)^{1.8} = 0.287$.` },
            { md: md`Caffeine left at 11 pm: $150 \times 0.287 = 43$ mg.`, hidden: true, check: { prompt: "Caffeine left at 11 pm from the 2 pm coffee (mg)", answer: 43, unit: "mg", tolerance: { abs: 1.5 } } },
          ],
          result: md`Moving the same coffee four hours earlier cuts the bedtime dose from 75 to about 43 mg. In a meeting at 6 pm, the better move is tea with less caffeine, or water.`,
        },
        {
          kind: "md",
          md: md`### Sort the claims: solid, overstated or myth

| Claim | Verdict | Why |
|---|---|---|
| "Most adults need about 7 hours or more." | **Solid** | Expert consensus built on laboratory and population data. |
| "Six hours is enough once you get used to it." | **Myth for most people** | You adapt in feeling, not in performance (Van Dongen). |
| "You can catch up on sleep at the weekend." | **Partly true** | Recovery sleep helps alertness, but in a 2019 laboratory study (Depner and colleagues) weekend catch-up did not prevent the metabolic effects of weekday restriction. |
| "Alcohol helps you sleep." | **Overstated** | It helps you fall asleep but suppresses REM and fragments the second half of the night. |
| "Sleep washes toxins out of the brain." | **Contested** | Shown in mice in 2013; a 2024 mouse study found the opposite. Not established in humans. |
| "Every hour less sleep shortens your life." | **Overstated** | Studies show associations, and long sleep is associated with higher mortality too, probably because illness causes long sleep. |
| "Screens before bed ruin sleep." | **Partly true** | Bright evening light delays the body clock, but the effect of a phone is modest; the engaging content and lost time probably matter as much. |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Matthew Walker, and why was his book criticised?",
          md: md`**Matthew Walker** is a British neuroscientist at the **University of California, Berkeley**. His 2017 book **Why We Sleep** became a global bestseller and made sleep a mainstream health topic, which was valuable. In **2019** an independent researcher, **Alexey Guzey**, published a long online essay documenting errors and overstatements in it. Other sleep scientists also said that some claims went beyond the evidence. The core message (sleep matters, most adults need 7 hours or more) is mainstream; some of the sharper claims are not. The episode is a useful lesson: a good scientist writing a popular book can still overstate.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before quoting the critique",
          md: md`Points from Guzey's essay as usually reported include treating associations as causes, a statement attributed to the World Health Organization (that it had declared a sleep-loss epidemic) which the WHO had not made, and a modified graph. Read the essay and Walker's responses before repeating any specific item. A large 2010 meta-analysis (Cappuccio and colleagues) found both short and long sleep associated with higher mortality, which is why "less sleep, shorter life" is too simple a summary.`,
        },
        {
          kind: "question",
          question: {
            id: "pl23-l01-p2",
            type: "multi",
            prompt: "Which of these claims are well supported? (Select all that apply.)",
            options: [
              "Adults should regularly sleep about 7 hours or more.",
              "Alcohol improves sleep quality across the whole night.",
              "Deep sleep is concentrated in the first half of the night.",
              "Brain toxin clearance during sleep is established in humans.",
              "Caffeine works by blocking adenosine receptors.",
            ],
            answer: [0, 2, 4],
            explanation: md`Alcohol helps sleep onset but worsens the second half of the night. Glymphatic clearance is a mouse finding that is now contested. The other three are solid.`,
            concepts: ["pl23.sleep-claims", "pl23.sleep-architecture", "pl23.caffeine-half-life"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using it: your own sleep and talking about sleep",
      blocks: [
        {
          kind: "md",
          md: md`### What has the best evidence for better sleep

| Lever | Why it works (which process) |
|---|---|
| **Regular wake time, even at weekends** | Anchors the body clock (Process C). The difference between your weekday and weekend sleep timing is called **social jetlag** (Till Roenneberg and colleagues, 2006). |
| **Morning daylight** | Light in the morning is the strongest signal that sets the clock earlier. |
| **Caffeine cut-off** | Lets sleep pressure (Process S) be "heard" at bedtime. |
| **No large meals or alcohol late** | Both fragment sleep. |
| **Cool, dark, quiet bedroom** | Body temperature falls at sleep onset; a cool room helps. |
| **For persistent insomnia: CBT-I** | **Cognitive behavioural therapy for insomnia** is the first-line treatment recommended by the American College of Physicians (2016), ahead of sleeping pills. |

**When to see a doctor:** loud snoring with pauses in breathing that a partner notices, or strong daytime sleepiness despite enough time in bed, can be signs of **obstructive sleep apnoea**, which is common, under-diagnosed and treatable.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong when people talk about sleep",
          md: md`- **Quoting the scariest number.** Associations from population studies are not causes; say "linked to", not "causes".
- **Sleep shaming.** Telling a parent of a newborn or a shift worker that they are damaging their brain helps nobody. Lead with what can be done.
- **Treating mouse findings as human facts.** "Sleep cleans your brain" is a hypothesis, now disputed.
- **Assuming you are the exception.** Almost everyone who says they need only 5 hours is adapted in feeling, not in performance.
- **Gadget certainty.** Consumer sleep trackers estimate stages from movement and heart rate; they are rough, and worrying about the score can itself disturb sleep.`,
        },
        {
          kind: "explain",
          prompt: "Your colleague says: 'I sleep five hours on work nights and catch up with ten on Friday. It balances out.' Explain, using the lesson, why it does not fully balance out.",
          answer: "Five hours a night builds a sleep debt whose effects on attention accumulate across the week, and the colleague will not feel most of it. Weekend catch-up helps alertness but did not reverse the metabolic effects of restriction in a 2019 laboratory study. And a long Friday lie-in shifts the body clock later, creating social jetlag that makes Sunday night harder. Hours are not a bank account that balances exactly.",
        },
        {
          kind: "question",
          question: {
            id: "pl23-l01-p3",
            type: "short",
            prompt: md`Your team is preparing for a big tender submission at the ministry. A manager proposes "two weeks of late nights until 2 am, then we rest". Write a short message (100 to 160 words) to the manager that argues for a different plan, using what you learned about chronic sleep restriction, in a tone that respects the deadline.`,
            rubric: [
              "Acknowledges the deadline and the manager's goal before disagreeing.",
              "Uses the chronic restriction evidence correctly: performance keeps falling while people feel only slightly tired (Van Dongen, about two weeks).",
              "Links impairment to concrete risks for a tender: errors in numbers, missed compliance items, poor judgement.",
              "Proposes a specific alternative (protected sleep window, staggered shifts, earlier start, triage of tasks).",
              "Does not overclaim (no 'you will get sick', no exaggerated statistics).",
              "Is 100 to 160 words and professional.",
            ],
            modelAnswer: md`"I agree we have to push hard to make the deadline. One concern about two weeks of 2 am nights: sleep studies show that after about two weeks on six hours a night, people make as many attention errors as after a night or two with no sleep, but they report feeling only slightly tired. On a tender, that is exactly when we miss a compliance item or copy a wrong number into the price schedule. Could we instead protect a sleep window (everyone off by midnight), stagger the late work so no one does more than two late nights in a row, and start at 7:30 instead? I will also draft a list of what must be perfect and what can be lighter, so we put our sharpest hours on the parts that win or lose the bid."`,
            explanation: md`A strong answer respects the goal, uses the right evidence without exaggeration, ties it to concrete risks and offers a better plan.`,
            concepts: ["pl23.sleep-restriction"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend, without jargon, why you feel terrible at 4 am but somewhat better at 9 am after a sleepless night.",
          keyPoints: [
            "Sleepiness comes from two things: how long you have been awake, and your body clock.",
            "The longer you are awake, the more sleep pressure builds up.",
            "The body clock pushes you towards alertness in the day and lets go in the early morning.",
            "At 4 am pressure is high and the clock is at its lowest; by 9 am pressure is higher but the clock is pushing you awake.",
            "That is why the feeling improves even though you are more sleep-deprived.",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl23-l01-q1",
      type: "mcq",
      prompt: "In the two-process model, what are the two processes?",
      options: [
        "REM sleep and non-REM sleep",
        "Sleep pressure that builds with time awake, and a roughly 24-hour body clock",
        "Melatonin and cortisol",
        "Deep sleep and light sleep",
      ],
      answer: 1,
      explanation: md`Borbély's 1982 model: Process S (homeostatic sleep pressure) and Process C (circadian rhythm). REM and non-REM are stages within sleep, not the processes that time it.`,
      concepts: ["pl23.two-process"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl23-l01-q2",
      type: "numeric",
      prompt: md`You drink 240 mg of caffeine at 1 pm. With a half-life of 6 hours, how much remains at 1 am?`,
      answer: 60,
      tolerance: { abs: 1 },
      unit: "mg",
      explanation: md`12 hours is two half-lives: $240 \times (1/2)^2 = 60$ mg.`,
      concepts: ["pl23.caffeine-half-life"],
      difficulty: 1,
    },
    {
      id: "pl23-l01-q3",
      type: "mcq",
      prompt: "You set an alarm two hours earlier than usual. Which kind of sleep do you lose most of?",
      options: ["Deep (slow-wave) sleep", "REM sleep", "Both equally", "Neither: the body compresses all stages"],
      answer: 1,
      explanation: md`REM sleep dominates the second half of the night, so cutting the end of the night removes a disproportionate share of REM.`,
      concepts: ["pl23.sleep-architecture"],
      difficulty: 2,
    },
    {
      id: "pl23-l01-q4",
      type: "decision",
      prompt: md`A friend says: "Science proves that sleeping under 7 hours shortens your life, so I take sleeping pills every night." Your best response?`,
      options: [
        { text: "Agree: any sleep is better than no sleep.", score: 0, feedback: "Pills are not the first-line answer to poor sleep, and the 'proves' claim is too strong." },
        { text: "Say the link with lifespan comes from associations, not proof; that sleep clearly matters for daytime functioning; that CBT-I is the recommended first treatment for insomnia; and suggest discussing the pills with a doctor.", score: 1, feedback: "Accurate on evidence, practical, and points to a doctor for the medical part." },
        { text: "Tell them sleep duration does not matter at all.", score: 0, feedback: "Wrong: chronic short sleep clearly impairs attention." },
      ],
      explanation: md`Hold both truths: short sleep impairs you (solid), its link with lifespan is observational (careful), and insomnia has an effective non-drug first-line treatment.`,
      concepts: ["pl23.sleep-claims", "pl23.sleep-restriction"],
      difficulty: 2,
    },
    {
      id: "pl23-l01-q5",
      type: "mcq",
      prompt: "Why is 'sleep washes toxins out of the brain' best called contested rather than established?",
      options: [
        "It has never been studied.",
        "It was shown in mice in 2013, a 2024 mouse study found the opposite, and it is not established in humans.",
        "It was disproven in a large human trial.",
        "It is only true during REM sleep.",
      ],
      answer: 1,
      explanation: md`The glymphatic idea is a promising hypothesis from animal work with conflicting results; it should not be presented as a human fact.`,
      concepts: ["pl23.sleep-claims"],
      difficulty: 2,
    },
    {
      id: "pl23-l01-q6",
      type: "order",
      prompt: "Order these events in the history of sleep science, oldest first.",
      items: [
        "Aserinsky and Kleitman discover REM sleep",
        "Borbély proposes the two-process model",
        "Van Dongen's two-week sleep restriction study",
        "Why We Sleep becomes a bestseller",
      ],
      explanation: md`1953, 1982, 2003, 2017.`,
      concepts: ["pl23.sleep-architecture", "pl23.two-process", "pl23.sleep-restriction", "pl23.sleep-claims"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl23-l01-f1", front: "Two-process model of sleep: the two processes", back: "Process S: sleep pressure building with time awake. Process C: the roughly 24-hour body clock.", concepts: ["pl23.two-process"] },
    { id: "pl23-l01-f2", front: "Two-process model: who proposed it and when?", back: "Alexander Borbély, University of Zurich, 1982.", concepts: ["pl23.two-process"] },
    { id: "pl23-l01-f3", front: "Why do you feel better at 9 am than at 4 am after a sleepless night?", back: "The body clock's alerting signal rises in the morning, offsetting the extra sleep pressure.", concepts: ["pl23.two-process"] },
    { id: "pl23-l01-f4", front: "Which half of the night holds most deep sleep?", back: "The first half (REM dominates the second half).", concepts: ["pl23.sleep-architecture"] },
    { id: "pl23-l01-f5", front: "Van Dongen (2003): what did two weeks of 6-hour nights do to attention?", back: "Lapses rose to levels comparable to one to two nights of total sleep loss.", concepts: ["pl23.sleep-restriction"] },
    { id: "pl23-l01-f6", front: "Why can you not judge your own sleep debt by how you feel?", back: "Under chronic restriction, felt sleepiness levels off while measured impairment keeps rising.", concepts: ["pl23.sleep-restriction"] },
    { id: "pl23-l01-f7", front: "How does caffeine keep you awake?", back: "It blocks adenosine receptors, so the brain cannot sense the sleep pressure that is still building.", concepts: ["pl23.caffeine-half-life"] },
    { id: "pl23-l01-f8", front: "Typical half-life of caffeine in healthy adults", back: "Roughly 3 to 7 hours (often quoted as about 5).", concepts: ["pl23.caffeine-half-life"] },
    { id: "pl23-l01-f9", front: "Alcohol and sleep: what does it actually do?", back: "Helps you fall asleep, then suppresses REM and fragments the second half of the night.", concepts: ["pl23.sleep-claims"] },
    { id: "pl23-l01-f10", front: "Why is 'less sleep, shorter life' too simple?", back: "The evidence is associational, and long sleep is also linked to higher mortality (probably because illness causes long sleep).", concepts: ["pl23.sleep-claims"] },
    { id: "pl23-l01-f11", front: "First-line treatment for chronic insomnia", back: "Cognitive behavioural therapy for insomnia (CBT-I), ahead of sleeping pills.", concepts: ["pl23.sleep-claims"] },
    { id: "pl23-l01-f12", front: "Before a big ministry deadline, where does short sleep bite hardest?", back: "In errors you do not notice: wrong numbers, missed compliance items, poor judgement, while you feel fine.", concepts: ["pl23.sleep-restriction"] },
  ],
};

export default lesson;
