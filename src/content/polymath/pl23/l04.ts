import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl23-l04",
  title: "Stress and the body: acute, chronic, and what helps",
  summary:
    "The stress response from Cannon and Selye to cortisol, why short stress is useful and long stress wears the body down (allostatic load), what the Whitehall studies found about control at work, and what the evidence says about slow breathing and mindfulness.",
  minutes: 30,
  takeaway:
    "Short stress is a useful tool; stress that never switches off wears the body down, and the best-supported counters are sleep, exercise, control and connection, with slow breathing and mindfulness as modest, real helps.",
  apply:
    "On three workdays this week, before your most stressful meeting, do five minutes of slow breathing (about 6 breaths a minute, longer exhale than inhale). Afterwards rate your tension from 1 to 10 before and after, and write one line on whether it changed how you spoke.",
  objectives: [
    "You can describe the acute stress response (the fast adrenaline system and the slower cortisol system) and why it evolved.",
    "You can explain allostatic load and why chronic stress, not acute stress, is the health problem.",
    "You can state what the Whitehall studies found about job control and health.",
    "You can summarise the evidence on slow breathing and mindfulness honestly, including its limits.",
  ],
  concepts: [
    { id: "pl23.stress-response", name: "The acute stress response", description: "A fast sympathetic surge (adrenaline within seconds) and a slower hormonal cascade, the HPA axis (hypothalamus, pituitary, adrenal glands, ending in cortisol within minutes), that mobilise energy for action and then switch off by negative feedback.", competency: "pl-science", related: ["pl23.allostatic-load"] },
    { id: "pl23.allostatic-load", name: "Allostatic load", description: "The cumulative wear on the body when stress responses are switched on too often or do not switch off (McEwen and Stellar, 1993): raised blood pressure, disturbed sleep, metabolic change.", competency: "pl-science", related: ["pl23.stress-response", "pl23.job-control"] },
    { id: "pl23.job-control", name: "Job control and health (Whitehall)", description: "Among British civil servants, lower employment grade went with higher mortality, and low control over one's work was associated with more coronary heart disease (Marmot and colleagues).", competency: "pl-science", related: ["pl23.allostatic-load"] },
    { id: "pl23.slow-breathing", name: "Slow breathing", description: "Breathing at about 6 breaths a minute, with a longer exhale, increases heart rate variability and calms arousal in the short term; small trials suggest modest benefits for stress and mood.", competency: "pl-science", related: ["pl23.mindfulness-evidence"] },
    { id: "pl23.mindfulness-evidence", name: "The evidence on mindfulness", description: "Meta-analyses find small to moderate improvements in anxiety, depression and pain from mindfulness programmes, not better than other active treatments; much of the popular claim is overstated.", competency: "pl-science", related: ["pl23.slow-breathing", "pl08.replication-crisis"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "From fight or flight to allostatic load",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Tender deadlines, ministers who need answers today, ventures that may fail, Kuwait traffic and a phone that never stops: you live with stress. The useful questions are which kind of stress harms, which kind helps, and which of the many popular remedies have evidence behind them. This lesson gives you the biology in plain words and an honest scorecard.`,
        },
        {
          kind: "md",
          md: md`### The puzzle

Before a big presentation your heart pounds and your hands are cold, and you perform well. After six months of a project that never lets up, you sleep badly, catch every cold and snap at your family. Both are "stress". Why is one useful and the other harmful?`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Walter Cannon and Hans Selye?",
          md: md`**Walter Cannon** (1871 to 1945) was a physiologist at **Harvard**. In **1915**, while the First World War was raging in Europe, he described how fear and rage prepare animals for **fight or flight**: the heart speeds up, blood moves to the muscles, sugar is released. He later popularised the idea of **homeostasis**, the body keeping its internal conditions stable. **Hans Selye** (1907 to 1982), born in Vienna and working at **McGill University in Montreal**, noticed in **1936** that rats exposed to very different harms (cold, injury, toxins) showed the same pattern of damage: enlarged adrenal glands, shrunken immune tissue, stomach ulcers. He called it the **general adaptation syndrome** and later popularised the engineering word **stress** for it. Together they founded the science of how the mind's alarm affects the body.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: the acute stress response has two speeds

| | |
|---|---|
| **Statement** | "Stress switches on two systems: a fast nervous one (adrenaline, in seconds) and a slower hormonal one (cortisol, in minutes), both designed to mobilise energy and then switch off." |
| **The fast system** | The **sympathetic nervous system** fires and the adrenal glands release **adrenaline** (epinephrine): faster heart, higher blood pressure, wider airways, sugar released into the blood. |
| **The slow system** | The **HPA axis**: the **hypothalamus** signals the **pituitary**, which signals the **adrenal glands** to release **cortisol** over minutes. Cortisol keeps energy available and dampens inflammation, and then, through **negative feedback**, tells the hypothalamus to stop. |
| **Evidence strength** | **Solid**: textbook physiology. |
| **Useful** | Acute stress sharpens focus for a short task and mobilises energy; exercise itself is an acute stressor that makes you stronger. |
| **Say it well** | "The stress response is an emergency system: brilliant for ten minutes, damaging for ten months." |`,
        },
        {
          kind: "flow",
          title: "The slow stress system (HPA axis)",
          steps: [
            { label: "Threat perceived", detail: "Real or imagined: a lion, a deadline, a worry" },
            { label: "Hypothalamus", detail: "Releases a signalling hormone (CRH)" },
            { label: "Pituitary", detail: "Releases ACTH into the blood" },
            { label: "Adrenal glands", detail: "Release cortisol" },
            { label: "Energy mobilised", detail: "Blood sugar up, other systems put on hold" },
            { label: "Negative feedback", detail: "Cortisol tells the brain to switch the system off" },
          ],
          caption: "The key word is the last one: in healthy acute stress, the loop closes. Chronic stress is the loop staying open.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Bruce McEwen, and what does 'allostasis' mean?",
          md: md`Cannon's homeostasis suggested the body holds fixed set points. In **1988** the American scientists **Peter Sterling** and **Joseph Eyer** proposed **allostasis**, "stability through change": the body constantly adjusts its set points (blood pressure, hormones) to meet demands. **Bruce McEwen** (1938 to 2020), a neuroendocrinologist at **Rockefeller University** in New York, showed in animals how stress hormones reshape the brain, and in **1993**, with **Eliot Stellar**, introduced **allostatic load**: the wear and tear that builds up when these adjustments are made too often or never switched off. It gave doctors a way to connect daily stress to long-term disease.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: allostatic load, when stress does not switch off

| | |
|---|---|
| **Statement** | "Stress harms health mainly when the response is switched on too often, too long, or fails to switch off: the body pays a cumulative price called **allostatic load**." |
| **Four patterns (McEwen)** | Repeated hits (one crisis after another); failure to adapt (the same stressor never gets easier); failure to switch off (cortisol stays high after the threat); an inadequate response (which lets other systems overreact). |
| **What it does** | Persistently raised blood pressure, disturbed sleep, abdominal fat and insulin resistance, a less effective immune response. |
| **Evidence** | **Solid for mechanisms**, **good for associations** with disease. In **1991**, Sheldon Cohen and colleagues gave 394 volunteers nose drops containing cold viruses: the more psychological stress people reported, the more likely they were to develop a cold. **INTERHEART** (2004, about 25,000 people in 52 countries) found psychosocial stress associated with heart attacks independently of other risk factors. |
| **Limits** | Self-reported stress is hard to measure, and stressed people also sleep less, eat worse and smoke more, so the separate effect of stress is hard to isolate. |
| **Non-example** | A hard training session or a tense one-hour negotiation followed by recovery. That is acute stress with the loop closing: it builds capacity. |`,
        },
        {
          kind: "explain",
          prompt: "Explain why a hard gym session and six months of fearing for your job can both raise cortisol, yet only one harms you.",
          answer: "Both switch on the stress systems. The gym session is short and followed by recovery: cortisol rises, then negative feedback switches the system off, and the body adapts by getting stronger. Six months of job fear keeps the system on, or switches it on many times a day, with poor sleep in between. The loop never closes, and that repeated or sustained activation produces allostatic load: raised blood pressure, metabolic change, weaker immunity.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What were the Whitehall studies?",
          md: md`**Whitehall** is the street in London where many British government ministries stand, so the name means "the civil service". From **1967** the **Whitehall study** followed about 18,000 male civil servants; **Whitehall II**, from **1985**, followed about 10,000 men and women. The epidemiologist **Michael Marmot** (born 1945), at University College London, led much of the work. They found a **social gradient**: the lower the employment grade, the higher the death rate from heart disease and other causes, even though everyone had a secure office job and access to the National Health Service. Smoking, blood pressure and cholesterol explained only part of it. In Whitehall II, **low control over one's own work** was associated with more coronary heart disease (Marmot and colleagues, 1997). For someone working in a ministry, it is one of the most relevant health studies ever done.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: control matters as much as pressure

| | |
|---|---|
| **Statement** | "It is not only how much is demanded of you that harms health, but how little say you have over it." |
| **Evidence strength** | **Good, observational**: replicated in many cohorts; the demand-control model of work stress (Robert Karasek, 1979) predicted it. Confounding by personality and early-life factors is possible. |
| **Example from your world** | Two engineers at the ministry carry the same workload. One plans his own schedule and decides how to solve problems; the other waits for approvals for every step and is blamed for delays he cannot control. The second is the higher-risk pattern. |
| **Implication for a manager** | Giving your team real decisions, clear priorities and predictable schedules is not only kind; it may be good for their health. |
| **Say it well** | "The Whitehall studies of British civil servants found that the people with the least control over their work, not the bosses, had the most heart disease." |`,
        },
        {
          kind: "timeline",
          title: "The science of stress",
          events: [
            { year: 1908, label: "Yerkes-Dodson experiment", detail: "Arousal and performance in mice; later turned into the inverted U." },
            { year: 1915, label: "Fight or flight", detail: "Walter Cannon, Harvard." },
            { year: 1936, label: "General adaptation syndrome", detail: "Hans Selye, Montreal." },
            { year: 1967, label: "Whitehall study begins", detail: "British civil servants." },
            { year: 1979, label: "Mindfulness-based stress reduction", detail: "Jon Kabat-Zinn, Massachusetts." },
            { year: 1991, label: "Stress and the common cold", detail: "Cohen: viruses in the nose, stress predicts illness." },
            { year: 1993, label: "Allostatic load", detail: "McEwen and Stellar." },
            { year: 2014, label: "Meditation meta-analysis", detail: "Goyal: modest benefits." },
          ],
          caption: "Anchor dates: 1936 (Selye names stress) and 1993 (allostatic load).",
        },
        { kind: "sources", refs: ["pl23-r10"] },
      ],
    },
    {
      layer: "applied",
      title: "Breathing, mindfulness and an honest scorecard",
      blocks: [
        {
          kind: "md",
          md: md`### Idea 4: slow breathing works on the body directly

Breathing is the one part of the stress system you can steer at will. Resting adults usually take **12 to 20 breaths a minute**. Breathing slowly, around **6 breaths a minute**, with a **longer exhale than inhale**, increases **heart rate variability** (the healthy beat-to-beat variation in heart rate that reflects the calming, parasympathetic branch of the nervous system) and lowers arousal within minutes. The physiology is **solid**; the evidence that it improves stress or anxiety over weeks is **promising but based on small trials**.`,
        },
        { kind: "equation", formula: "pl23-breath-timing" },
        {
          kind: "worked",
          mode: "worked",
          title: "Designing a 6-breaths-a-minute pattern",
          given: md`Target $f = 6$ breaths per minute with an exhale twice as long as the inhale ($r = 2$). Session length 5 minutes.`,
          steps: [
            { md: md`**Breath length:** $T = 60/6 = 10$ s.` },
            { md: md`**Exhale:** $t_{\text{out}} = 10 \times 2/3 = 6.7$ s; **inhale:** $10 - 6.7 = 3.3$ s. In practice: in for a count of 3, out for a count of 7.` },
            { md: md`**Breaths in the session:** $6 \times 5 = 30$ breaths.` },
            { md: md`**Compared with rest:** at 15 breaths a minute you would take 75 breaths in 5 minutes; you are breathing at about 40 % of your usual rate.` },
          ],
          result: md`Inhale about 3 s, exhale about 7 s, 30 breaths in 5 minutes. Simple enough to do in a car park before a meeting.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: a slower pattern",
          given: md`Target $f = 5$ breaths per minute with an exhale one and a half times the inhale ($r = 1.5$), for 4 minutes.`,
          steps: [
            { md: md`Breath length: $T = 60/5$.` },
            { md: md`$T = 12$ s.`, hidden: true, check: { prompt: "Length of one breath (s)", answer: 12, unit: "s", tolerance: { abs: 0.1 } } },
            { md: md`Exhale: $t_{\text{out}} = 12 \times 1.5/2.5$.` },
            { md: md`$t_{\text{out}} = 7.2$ s, so the inhale is $4.8$ s.`, hidden: true, check: { prompt: "Exhale length (s)", answer: 7.2, unit: "s", tolerance: { abs: 0.1 } } },
            { md: md`Breaths in 4 minutes: $5 \times 4$.` },
            { md: md`$20$ breaths.`, hidden: true, check: { prompt: "Breaths in the session", answer: 20, unit: "breaths", tolerance: { abs: 0 } } },
          ],
          result: md`About 5 s in and 7 s out, 20 breaths. If you feel light-headed, breathe more gently and less deeply: slow does not mean big.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "The cyclic sighing study: promising, not settled",
          md: md`A 2023 Stanford study (Balban and colleagues, in *Cell Reports Medicine*), with roughly 100 participants practising five minutes a day for a month at home, reported that **cyclic sighing** (two inhales through the nose, then a long exhale) improved daily mood more than mindfulness meditation did. It has been widely promoted online. It was one small, remote study with self-reported outcomes; treat it as encouraging and unreplicated, not proof that one technique beats another.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Jon Kabat-Zinn, and where did modern mindfulness come from?",
          md: md`**Mindfulness**, paying attention to the present moment without judging it, comes from Buddhist meditation traditions that are more than two thousand years old. In **1979**, **Jon Kabat-Zinn**, an American molecular biologist who had practised meditation, founded a clinic at the **University of Massachusetts Medical School** that taught an eight-week, non-religious course to patients with chronic pain and illness: **mindfulness-based stress reduction** (MBSR). It spread to hospitals, schools and companies worldwide, and a version for preventing relapse in depression (**MBCT**, mindfulness-based cognitive therapy) followed around 2000. The popularity ran far ahead of the evidence, which is why a careful scorecard matters.`,
        },
        {
          kind: "md",
          md: md`### Idea 5: mindfulness, an honest scorecard

| | |
|---|---|
| **Statement** | "Mindfulness programmes produce small to moderate improvements in anxiety, depression and pain, about as much as other active treatments, not more." |
| **Key evidence** | **Goyal and colleagues (2014)**, a meta-analysis of **47 trials** (about 3,500 participants): **moderate** evidence of small improvements in anxiety, depression and pain at eight weeks; low or no evidence for stress, mood in general, attention, sleep or weight; **no evidence** that meditation beats active comparisons such as exercise, medication or therapy. **MBCT** has good evidence for reducing relapse in people with recurrent depression. |
| **Overstated claims** | "Rewires your brain", "better than medicine", "makes you more productive at work". A 2018 critique by a group of meditation researchers (Van Dam and colleagues, "Mind the hype") warned that research quality is uneven and definitions are loose. |
| **Limits and risks** | Some people experience distress during intensive meditation; for serious anxiety, trauma or depression it is not a substitute for professional care. |
| **Say it well** | "Mindfulness helps a bit, roughly as much as exercise or therapy do for anxiety. It is a good tool, not a miracle." |`,
        },
        {
          kind: "explain",
          prompt: "Why does it matter that meditation was 'no better than active treatments' in Goyal's meta-analysis, even though it beat doing nothing?",
          answer: "Beating doing nothing shows that meditation helps compared with no intervention, but some of that could come from attention, expectation and spending time on yourself. Comparing with active treatments asks whether meditation is special. It was not better than exercise, medication or therapy, so it is one reasonable option among several, not a superior one. The choice can then depend on what a person will actually do and enjoy.",
        },
        {
          kind: "matrix",
          title: "Stress interventions: evidence and effort",
          xAxis: ["Weaker evidence", "Stronger evidence"],
          yAxis: ["Low effort", "High effort"],
          cells: [
            { label: "Popular gadgets and gimmicks", detail: "Cold plunges for stress, supplements, most stress apps' bold claims." },
            { label: "Mindfulness programmes", detail: "Eight-week courses: modest, real benefits; needs regular practice." },
            { label: "Breathing techniques", detail: "Immediate calming is solid; long-term benefit promising, small trials." },
            { label: "Sleep, exercise, social connection", detail: "Broad, consistent evidence for mood and stress; also good for everything else." },
          ],
          caption: "Top row: high effort. Bottom row: low effort. The best investments sit on the right, and the cheap quick calm (slow breathing) costs almost nothing to try.",
        },
        {
          kind: "question",
          question: {
            id: "pl23-l04-p1",
            type: "mcq",
            prompt: "The Yerkes-Dodson 'law' says performance rises with arousal up to a point and then falls (an inverted U). What is the most accurate thing to say about it?",
            options: [
              "It is a precise, well-measured law of human performance.",
              "It comes from a 1908 study of mice learning a discrimination task under electric shocks; the inverted-U label came later, and it is a loose description rather than a law.",
              "It has been disproven.",
              "It was discovered by Hans Selye.",
            ],
            answer: 1,
            explanation: md`Robert Yerkes and John Dodson worked with mice in 1908. The idea that moderate arousal helps and extreme arousal hurts is reasonable, but the neat curve is a later simplification, not a precise law.`,
            concepts: ["pl23.stress-response"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using it: managing stress, yours and your team's",
      blocks: [
        {
          kind: "md",
          md: md`### A practical, evidence-ranked plan

| Priority | Action | Why |
|---|---|---|
| 1 | **Protect sleep** | Poor sleep raises stress reactivity, and stress worsens sleep: break the loop at sleep (lesson 1). |
| 2 | **Move most days** | Exercise reduces anxiety and depression symptoms in trials and is an acute stressor that trains recovery (lesson 2). |
| 3 | **Increase control** | Plan your week, negotiate scope and priorities, give your team decisions (Whitehall). |
| 4 | **People** | Social connection is consistently associated with better health; the diwaniya and family are assets. |
| 5 | **Quick tools** | Five minutes of slow breathing before a hard meeting; a short mindfulness practice if you like it. |

**When to get help:** persistent low mood, anxiety that disrupts work or sleep for weeks, panic attacks or thoughts of self-harm call for a doctor or a mental health professional. Chest pain is a medical emergency (in Kuwait, call 112).`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong when people talk about stress",
          md: md`- **"All stress is bad."** Acute stress with recovery is how people grow; the problem is stress that does not switch off.
- **"Stress is all in your head."** The mind starts it, but blood pressure, cortisol and immunity are physical.
- **"Just meditate."** For a person drowning in an impossible workload, the fix is the workload and the control, not a breathing app.
- **Quoting the scariest study.** A 2012 US study (Keller and colleagues) reported that people with high stress who believed stress harms health had higher mortality; it is often quoted as "believing stress is bad will kill you". It was a single observational analysis with a one-question measure: interesting, not established.`,
        },
        {
          kind: "explain",
          prompt: "Using the Whitehall findings, explain why a manager who micromanages may be harming his team's health even if he reduces their workload.",
          answer: "Whitehall found that low control over one's work was associated with more heart disease, independently of how senior or busy people were. A micromanager removes decisions, timing and methods from his staff, lowering their control. Even with a lighter workload, the pattern of high accountability with little say is the one linked to chronic stress responses and worse health, so cutting tasks without returning control misses the main lever.",
        },
        {
          kind: "question",
          question: {
            id: "pl23-l04-p2",
            type: "short",
            prompt: md`You lead a small project team at the ministry through a three-month crunch. Write a short plan (100 to 160 words) for keeping the team's stress acute rather than chronic, using at least three ideas from this lesson.`,
            rubric: [
              "Distinguishes acute from chronic stress and aims for recovery periods (the loop closing).",
              "Uses job control: gives the team decisions, clear priorities or predictable schedules (Whitehall).",
              "Includes protection of sleep or recovery (no routine late nights, protected days off).",
              "Includes at least one evidence-based tool (exercise, slow breathing, social connection) without overclaiming.",
              "Mentions a path to professional help for someone struggling, without diagnosing anyone.",
              "Concrete and realistic for a ministry team; 100 to 160 words.",
            ],
            modelAnswer: md`"Goal: intense sprints with real recovery, not three months of permanent alarm. First, control: each engineer owns a work package and decides how to deliver it; we agree priorities every Sunday and I protect them from mid-week changes where I can. Second, recovery: late work only on two agreed nights a week, Fridays off, and after each milestone a lighter day. Third, predictability: the schedule and the approval steps are visible to everyone, so nobody waits blind. Fourth, small tools: a walking meeting twice a week, and I will start the Sunday meeting with two minutes of quiet slow breathing for anyone who wants it, no pressure. Finally, I will check in one to one every two weeks; if someone is clearly struggling for weeks, I will make sure they know how to reach the ministry's health services or a doctor, confidentially."`,
            explanation: md`Strong plans attack the causes (control, predictability, recovery) before adding tools, and treat people as adults who own their work.`,
            concepts: ["pl23.allostatic-load", "pl23.job-control", "pl23.slow-breathing"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend, without jargon, why short bursts of stress can be good for you but long-lasting stress is harmful.",
          keyPoints: [
            "Stress switches on an emergency system: adrenaline in seconds, cortisol in minutes.",
            "It mobilises energy and focus, then normally switches itself off.",
            "Short stress followed by recovery builds capacity, like exercise.",
            "When stress never switches off or comes back all the time, the body pays a cumulative price (allostatic load).",
            "That price shows up as higher blood pressure, poor sleep, metabolic changes and weaker immunity.",
          ],
        },
        { kind: "widget", widget: "concept-map", props: { module: "pl23" }, caption: "How the ideas of this module connect: sleep, exercise, food and stress all feed each other." },
      ],
    },
  ],
  quiz: [
    {
      id: "pl23-l04-q1",
      type: "order",
      prompt: "Order the steps of the HPA stress axis.",
      items: [
        "The hypothalamus releases a signalling hormone",
        "The pituitary releases ACTH",
        "The adrenal glands release cortisol",
        "Cortisol feeds back to switch the system off",
      ],
      explanation: md`Hypothalamus, pituitary, adrenal: H, P, A. Negative feedback closes the loop.`,
      concepts: ["pl23.stress-response"],
      difficulty: 1,
    },
    {
      id: "pl23-l04-q2",
      type: "mcq",
      prompt: "What is allostatic load?",
      options: [
        "The maximum stress a person can tolerate",
        "The cumulative wear on the body from stress responses switched on too often or not switched off",
        "The amount of adrenaline released in one stressful event",
        "A measure of workload at the office",
      ],
      answer: 1,
      explanation: md`McEwen and Stellar (1993): the price of repeated or sustained activation, not of a single stress response.`,
      concepts: ["pl23.allostatic-load"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl23-l04-q3",
      type: "mcq",
      prompt: "In the Whitehall II study of British civil servants, which work factor was associated with more coronary heart disease?",
      options: ["High salary", "Low control over one's own work", "Working in London", "Long holidays"],
      answer: 1,
      explanation: md`Low job control was associated with more coronary heart disease, part of the social gradient across grades.`,
      concepts: ["pl23.job-control"],
      difficulty: 1,
    },
    {
      id: "pl23-l04-q4",
      type: "numeric",
      prompt: md`You breathe at 4 breaths a minute with an exhale twice the inhale. How long is the exhale, in seconds?`,
      answer: 10,
      tolerance: { abs: 0.1 },
      unit: "s",
      explanation: md`$T = 60/4 = 15$ s; $t_{\text{out}} = 15 \times 2/3 = 10$ s, inhale 5 s.`,
      concepts: ["pl23.slow-breathing"],
      difficulty: 1,
    },
    {
      id: "pl23-l04-q5",
      type: "multi",
      prompt: "Which statements match the 2014 meta-analysis of meditation programmes (Goyal and colleagues)? (Select all that apply.)",
      options: [
        "Moderate evidence of small improvements in anxiety, depression and pain.",
        "Meditation was clearly better than exercise or medication.",
        "Low or no evidence for effects on attention, sleep or weight.",
        "It pooled 47 randomised trials.",
      ],
      answer: [0, 2, 3],
      explanation: md`Meditation beat no treatment for some outcomes but showed no advantage over active treatments.`,
      concepts: ["pl23.mindfulness-evidence"],
      difficulty: 2,
    },
    {
      id: "pl23-l04-q6",
      type: "decision",
      prompt: md`A colleague is exhausted after months of a project with impossible deadlines and asks you which meditation app to download. What is the best response?`,
      options: [
        { text: "Recommend the most popular app and move on.", score: 0.3, feedback: "It may help a little, but it ignores the cause: a workload and control problem." },
        { text: "Say an app can help a little, but suggest first talking to the manager about scope, priorities and control, protecting sleep, and seeing a doctor if he has felt this way for weeks.", score: 1, feedback: "Addresses the cause, keeps the tool in proportion and opens the door to professional help." },
        { text: "Tell him stress is all in the mind and he should toughen up.", score: 0, feedback: "Wrong on the biology and unkind." },
      ],
      explanation: md`Chronic stress is mostly fixed at its sources (load, control, recovery); tools help at the margin.`,
      concepts: ["pl23.allostatic-load", "pl23.job-control", "pl23.mindfulness-evidence"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl23-l04-f1", front: "The two speeds of the stress response", back: "Fast: adrenaline via the sympathetic nervous system (seconds). Slow: cortisol via the HPA axis (minutes).", concepts: ["pl23.stress-response"] },
    { id: "pl23-l04-f2", front: "What switches the cortisol response off in healthy acute stress?", back: "Negative feedback: cortisol signals the brain to stop the HPA axis.", concepts: ["pl23.stress-response"] },
    { id: "pl23-l04-f3", front: "Who named 'stress' in biology, and when?", back: "Hans Selye, McGill University, Montreal, 1936 (general adaptation syndrome).", concepts: ["pl23.stress-response"] },
    { id: "pl23-l04-f4", front: "Allostatic load in one sentence", back: "The cumulative wear on the body when stress responses are switched on too often or fail to switch off.", concepts: ["pl23.allostatic-load"] },
    { id: "pl23-l04-f5", front: "Why is a hard workout good stress but months of job fear bad stress?", back: "The workout is followed by recovery (the loop closes); chronic fear keeps the system on.", concepts: ["pl23.allostatic-load"] },
    { id: "pl23-l04-f6", front: "Cohen's 1991 cold virus study: the finding", back: "The more stress volunteers reported, the more likely they were to catch a cold after exposure.", concepts: ["pl23.allostatic-load"] },
    { id: "pl23-l04-f7", front: "Whitehall studies: the work factor linked to heart disease", back: "Low control over one's own work.", concepts: ["pl23.job-control"] },
    { id: "pl23-l04-f8", front: "At the ministry, how could a manager lower his team's chronic stress without cutting work?", back: "Give them more control: real decisions, clear priorities, predictable schedules.", concepts: ["pl23.job-control"] },
    { id: "pl23-l04-f9", front: "Slow breathing: the target rate and pattern", back: "About 6 breaths a minute, exhale longer than inhale (for example 3 s in, 7 s out).", concepts: ["pl23.slow-breathing"] },
    { id: "pl23-l04-f10", front: "What is solid and what is uncertain about slow breathing?", back: "Solid: it calms arousal in minutes. Uncertain: lasting benefits, based on small trials.", concepts: ["pl23.slow-breathing"] },
    { id: "pl23-l04-f11", front: "Mindfulness programmes versus active treatments (Goyal, 2014)", back: "Small benefits for anxiety, depression and pain; no better than exercise, medication or therapy.", concepts: ["pl23.mindfulness-evidence"] },
    { id: "pl23-l04-f12", front: "The Yerkes-Dodson inverted U: what is its real status?", back: "A loose later simplification of a 1908 mouse study, not a precise law of human performance.", concepts: ["pl23.stress-response"] },
  ],
};

export default lesson;
