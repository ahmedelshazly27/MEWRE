import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl04-l03",
  title: "Happiness and memory: peak-end, adaptation and forecasting",
  summary:
    "How the remembering self judges experiences (the peak-end rule and duration neglect), why good and bad changes wear off (hedonic adaptation, and where it does not), why we overrate what we are thinking about (the focusing illusion), and why we mispredict how we will feel (affective forecasting and the impact bias).",
  minutes: 50,
  takeaway:
    "Memory keeps the peak and the end of an experience, and both good and bad changes fade faster than we predict, so design endings for others and judge big choices by an ordinary day.",
  apply:
    "Pick one meeting, presentation or visit you run this week and deliberately end it on its strongest moment rather than on admin; afterwards ask one participant what they remember most.",
  objectives: [
    "You can state the peak-end rule and duration neglect, the experiments behind them and their limits.",
    "You can compute a peak-end estimate and use it to design the end of a meeting, a visit or an occasion.",
    "You can explain hedonic adaptation honestly, including the cases where people do not fully adapt.",
    "You can recognise the focusing illusion and the impact bias in your own big decisions.",
  ],
  concepts: [
    { id: "pl04.two-selves", name: "Experiencing self and remembering self", description: "Kahneman's distinction: the experiencing self lives moment to moment; the remembering self keeps the story and makes the choices, using a summary that is not the sum of the moments.", competency: "pl-psychology", related: ["pl04.peak-end"] },
    { id: "pl04.peak-end", name: "Peak-end rule and duration neglect", description: "The remembered value of an episode is predicted well by the average of its most intense moment and its end, while its duration has little weight (Kahneman and colleagues, 1993; Redelmeier and Kahneman, 1996).", competency: "pl-psychology", related: ["pl04.two-selves", "pl04.novelty-memory"] },
    { id: "pl04.hedonic-adaptation", name: "Hedonic adaptation", description: "Emotional reactions to lasting changes, good or bad, fade as the change becomes the new normal (the hedonic treadmill, Brickman and Campbell, 1971); adaptation is often incomplete for unemployment, disability and chronic noise.", competency: "pl-psychology", related: ["pl04.impact-bias"] },
    { id: "pl04.focusing-illusion", name: "Focusing illusion", description: "Nothing in life is as important as you think it is while you are thinking about it (Kahneman); whatever you attend to is overweighted in judgements of happiness (Schkade and Kahneman, 1998).", competency: "pl-psychology", related: ["pl04.impact-bias"] },
    { id: "pl04.impact-bias", name: "Affective forecasting and the impact bias", description: "People overestimate how intensely and how long future events will affect their feelings (Gilbert, Wilson and colleagues), partly because they neglect adaptation and their own coping.", competency: "pl-psychology", related: ["pl04.hedonic-adaptation", "pl04.focusing-illusion"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "What the remembering self keeps",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`People will remember your meetings, your presentations, your hospitality at home and the occasions you organise by their best or worst moment and by how they ended, not by how long they lasted. And your own big choices (a job, a salary, a house, a move abroad) are made by a mind that predicts feelings badly. These ideas let you design better experiences for others and make calmer decisions for yourself.`,
        },
        {
          kind: "timeline",
          title: "Fifty years of research on happiness and memory",
          events: [
            { year: 1971, label: "The hedonic treadmill", detail: "Brickman and Campbell." },
            { year: 1978, label: "Lottery winners and accident victims", detail: "Brickman, Coates and Janoff-Bulman." },
            { year: 1993, label: "The cold-water study", detail: "Kahneman and colleagues: peak-end and duration neglect." },
            { year: 1996, label: "Colonoscopy patients", detail: "Redelmeier and Kahneman take peak-end into medicine." },
            { year: 1998, label: "California and tenure studies", detail: "Focusing illusion; immune neglect." },
            { year: 2006, label: "Beyond the hedonic treadmill", detail: "Diener, Lucas and Scollon: adaptation is often incomplete." },
            { year: 2010, label: "Kahneman and Deaton on income", detail: "The USD 75,000 plateau claim." },
            { year: 2020, label: "Swedish lottery study", detail: "Big wins raise life satisfaction durably." },
            { year: 2023, label: "Adversarial collaboration", detail: "Killingsworth, Kahneman and Mellers revise the plateau." },
          ],
          caption: "Early striking studies with small samples, later corrected by large data sets: a common pattern in psychology.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who did the peak-end research, and what is a colonoscopy?",
          md: md`You met **Daniel Kahneman** in lesson 2: the Israeli psychologist whose work on judgement won the 2002 Nobel prize in economics. In the 1990s, working in North America, he turned from how we judge probabilities to how we judge experiences. His partners included **Barbara Fredrickson**, an American psychologist of positive emotions, and **Donald Redelmeier**, a Canadian physician and researcher in Toronto. Redelmeier tested the idea in real medicine with **colonoscopy**: a doctor passes a thin camera through the bowel to look for disease, including cancer. In the studies, patients were awake and rated their pain minute by minute; it could be quite painful, and an unpleasant memory can put people off repeat checks. That is why the finding mattered: if a gentler ending makes people remember the procedure as less bad, more of them come back for checks that save lives.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: the peak-end rule and duration neglect

| | |
|---|---|
| **Statement to memorise** | "We remember an experience by its peak and its end, and we barely count how long it lasted." |
| **Origin** | **Daniel Kahneman** with Barbara Fredrickson, Charles Schreiber and Donald Redelmeier, "When more pain is preferred to less: adding a better end" (*Psychological Science*, 1993), and **Redelmeier and Kahneman** (1996) on patients undergoing colonoscopy. Kahneman frames it as the **experiencing self** versus the **remembering self** (*Thinking, Fast and Slow*, 2011). |
| **Why it holds** | Memory stores a **summary**, not a recording: a few representative moments (the most intense one, the last one) stand for the whole. Duration is not one of those moments, so it is largely lost. |
| **Evidence strength** | **Solid for short episodes with a clear intensity**, and replicated in many settings. In the cold-water study, participants held a hand in painfully cold water (14 °C) for 60 seconds, and in another trial for the same 60 seconds followed by 30 more seconds while the water was warmed slightly. Asked which trial to repeat, about two thirds chose the **longer** one: more total pain, better ending. A later randomised trial (Redelmeier, Katz and Kahneman, 2003) that added a few gentler minutes to the end of colonoscopies found patients rated them less unpleasant and were more willing to return. A 2022 meta-analysis (Alaybek and colleagues) found peak and end effects robust but duration **not completely** neglected. |
| **Limits** | For long, varied experiences (a holiday, a year of work) other features also matter: the trend (improving or declining), meaningful moments, novelty. Duration counts more when people pay attention to it. It is a rule of thumb about **memory**, and it does not make the extra pain good for the experiencing self. |
| **Example** | A wedding with a long, tiring evening is remembered fondly if the zaffa was magnificent and the farewell was warm. |
| **Say it well** | "People remember the best moment and the ending, so let's make sure we finish this workshop on something strong, not on the admin." |`,
        },
        { kind: "equation", formula: "pl04-peak-end" },
        {
          kind: "explain",
          prompt: "Why is the length of an experience largely lost when we remember it, and why does that make the ending so powerful?",
          answer: "Memory does not keep a recording; it keeps a summary built from a few representative moments, mainly the most intense one and the last one. Duration is not a moment, so it barely enters the summary. The ending is always one of the moments kept, which is why changing only the last part (a slightly warmer 30 seconds, a gentler end to a procedure, a warm farewell) can change how the whole episode is remembered.",
        },
        {
          kind: "chart",
          chart: "line",
          title: "Two cold-water trials (illustrative discomfort ratings)",
          xKey: "t",
          xLabel: "Time (s)",
          yLabel: "Discomfort (0 to 10)",
          series: [
            { key: "short", label: "Short trial: 60 s at 14 °C" },
            { key: "long", label: "Long trial: same 60 s, then 30 s slightly warmer" },
          ],
          data: [
            { t: 0, short: 2, long: 2 },
            { t: 10, short: 4, long: 4 },
            { t: 20, short: 6, long: 6 },
            { t: 30, short: 7, long: 7 },
            { t: 40, short: 8, long: 8 },
            { t: 50, short: 8, long: 8 },
            { t: 60, short: 8, long: 8 },
            { t: 70, short: 0, long: 7 },
            { t: 80, short: 0, long: 6 },
            { t: 90, short: 0, long: 5 },
          ],
          caption: "Illustrative ratings with the design of Kahneman and colleagues (1993); 0 after 60 s means the hand is out of the water. The long trial contains all the pain of the short one plus more, yet ends better: peak-end score 6.5 against 8.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who studied adaptation, and what is a panel study?",
          md: md`**Philip Brickman** and **Donald Campbell** were American psychologists; in 1971, at a time when the United States was rich but argued about whether growth made people happier, they suggested that we judge everything against a moving baseline. In 1978 Brickman, with **Dan Coates** and **Ronnie Janoff-Bulman**, interviewed winners of the Illinois State Lottery and people paralysed in accidents. The later correction came from **panel studies**: surveys that ask the same people the same questions every year for decades, such as the German Socio-Economic Panel (running since 1984). They let researchers see each person before and after a marriage, a job loss or a disability, instead of comparing different people once. **Ed Diener** (1946 to 2021), an American psychologist nicknamed "Dr Happiness", and **Richard Lucas** led this work. The Swedish study used national lottery records, since Sweden keeps unusually complete data on its citizens.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: hedonic adaptation (the hedonic treadmill)

| | |
|---|---|
| **Statement to memorise** | "Good and bad changes both wear off: we get used to them, and our mood drifts back toward where it was." |
| **Origin** | **Philip Brickman and Donald Campbell** coined "hedonic relativism", later called the **hedonic treadmill** (1971). The famous study is **Brickman, Coates and Janoff-Bulman** (1978): lottery winners were not significantly happier than controls, and people paralysed in accidents were less happy than controls but less unhappy than most people would predict. |
| **Why it holds** | Feelings respond mainly to **change** against an adaptation level, not to absolute states. Once the new car, salary or house becomes normal, it stops producing signals; attention moves on. |
| **Evidence strength** | **Real but overstated in its popular form.** The 1978 samples were small (22 winners). Large panel studies (Richard Lucas and colleagues; Diener, Lucas and Scollon, "Beyond the hedonic treadmill", 2006) show adaptation is often **incomplete**: after unemployment, disability or divorce many people stay below their earlier life satisfaction for years, while the boost from marriage fades to baseline within a few years on average. A large Swedish lottery study (Lindqvist, Östling and Cesarini, 2020) found big wins raised **life satisfaction** durably, with much smaller effects on day-to-day happiness. |
| **Limits** | People do not adapt fully to some things: chronic pain, long commutes, noise, unemployment, loneliness. And it applies less to experiences that keep varying (friendships, learning, hobbies with progress). |
| **Example** | The thrill of a promotion lasts weeks; the new salary feels normal within months, and the comparison moves to the next grade. |
| **Say it well** | "I'll enjoy the new car, but I know it will feel normal in three months. I would rather spend on things that do not get old, like trips with family." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Why California and the Midwest?",
          md: md`**California** is the large state on the Pacific coast of the United States, with a sunny, mild climate and an image (Hollywood, beaches, Silicon Valley) of the good life. The **Midwest** is the band of states in the middle north of the country, such as Michigan and Ohio, with farmland, industrial cities and long, harsh winters. Americans commonly assume Californians are happier. In the late 1990s **David Schkade**, an American professor of management, and Kahneman tested that assumption on university students in both regions. The contrast was ideal for the question because the regions differ sharply in one vivid feature, the weather, while ordinary daily life (study, friends, family, money worries) is much the same.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: the focusing illusion

| | |
|---|---|
| **Statement to memorise** | "Nothing in life is as important as you think it is while you are thinking about it." (Daniel Kahneman) |
| **Origin** | **David Schkade and Daniel Kahneman**, "Does living in California make people happy?" (*Psychological Science*, 1998). Students in the American Midwest and in California reported similar life satisfaction, but both groups predicted that Californians would be happier, because when asked, they focused on the climate. Kahneman's sentence above appears in *Thinking, Fast and Slow*. |
| **Why it holds** | When you think about one feature of a life (the weather, the salary, the car), it fills the mental picture, while in real life it occupies a small part of attention most of the time. |
| **Evidence strength** | **Good**: the California result and related studies on income and happiness show the same pattern. |
| **Limits** | Some features really do occupy attention all day (a long commute, a difficult manager, chronic pain), so their effect is not an illusion. |
| **Example** | "If I worked in Dubai, I would be so much happier": the job title is in focus, the daily commute, the distance from family and the summer heat are not. |
| **Say it well** | "Kahneman has a line I like: nothing is as important as you think it is while you are thinking about it. Let's ask what the day-to-day would actually look like." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Gilbert and Wilson, and what is tenure?",
          md: md`**Daniel Gilbert** is an American psychologist at Harvard, known to the public for his book *Stumbling on Happiness* (2006); **Timothy Wilson** is an American psychologist at the University of Virginia. From the 1990s they studied **affective forecasting**, how well we predict our own future feelings. Their tenure study needs one piece of background. In American universities, a young **assistant professor** works for about six years and is then judged: **tenure** means a permanent post for life; denial usually means leaving the university and often the city. It is one of the biggest career verdicts an academic ever receives, so it is a strong test of whether people overpredict how a setback will feel.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: affective forecasting and the impact bias

| | |
|---|---|
| **Statement to memorise** | "We overestimate how strongly and how long future events will make us feel good or bad." |
| **Origin** | **Daniel Gilbert and Timothy Wilson** and colleagues, from the 1990s. In "Immune neglect" (*Journal of Personality and Social Psychology*, 1998), assistant professors predicted that being denied tenure would leave them much less happy for years; those who were denied were not much less happy than those who got it, a few years on. |
| **Why it holds** | Two blind spots: **focalism** (we picture the event, not the rest of life around it) and **immune neglect** (we forget how quickly we rationalise, cope and find meaning). It is hedonic adaptation that we fail to predict. |
| **Evidence strength** | **Solid in direction**, with debate about size: a 2012 critique (Levine and colleagues) argued that part of the measured bias comes from how forecasting questions are worded. |
| **Limits** | Some events are under-predicted (the long grind of caring for a sick relative). People with experience of a kind of event forecast it better. |
| **Example** | Before an exam result, you are sure a bad grade will ruin the year; a month later it is a story. |
| **Say it well** | "I know I will feel this less than I think. Most people do. Let's decide as if I will be fine either way." |`,
        },
        {
          kind: "explain",
          prompt: "Why do people predict that a setback (a rejected application, a lost promotion) will hurt more and for longer than it actually does?",
          answer: "Two blind spots work together. Focalism: when you imagine the event, it fills the picture, and you forget the rest of life (family, work, friends) that will keep occupying your attention. Immune neglect: you forget how quickly you will cope, explain the setback to yourself and find meaning in it. Both amount to failing to predict your own hedonic adaptation, so the forecast is too strong and too long.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Deaton, Killingsworth and Mellers?",
          md: md`**Angus Deaton** is a Scottish-born economist at Princeton University who won the Nobel prize in economics in 2015 for his work on consumption, poverty and well-being. **Matthew Killingsworth** is an American happiness researcher at the University of Pennsylvania who measured feelings by pinging people on their phones during the day. **Barbara Mellers**, also at Pennsylvania, is a decision scientist who acted as the neutral arbiter. An **adversarial collaboration** is a method Kahneman championed: researchers whose results disagree design a new study together, agree in advance what would settle it, and publish jointly. It is one of the cleanest ways science has to resolve a dispute.`,
        },
        {
          kind: "callout",
          tone: "tip",
          title: "Money and happiness, briefly",
          md: md`Kahneman and Deaton (2010) found that **life evaluation** keeps rising with the logarithm of income, while **day-to-day emotional well-being** seemed to level off around USD 75,000 a year in the United States. Killingsworth (2021) found no such plateau. In a joint "adversarial collaboration" (Killingsworth, Kahneman and Mellers, 2023), they concluded that for most people happiness keeps rising with log income, with a plateau only in the least happy group. Note the **logarithm**: each doubling of income adds about the same amount, the Weber-Fechner pattern of lesson 4.`,
        },
        { kind: "sources", refs: ["pl04-r7", "pl04-r8"] },
      ],
    },
    {
      layer: "applied",
      title: "Designing endings",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Two versions of a contractor workshop",
          given: md`Illustrative. A half-day workshop with four sessions, rated by participants for enjoyment and usefulness (0 to 10): opening 6, regulations briefing 4, site case study 8, logistics and admin 3. Option B adds a fifth, 20-minute session at the end: a summary of agreed actions and a short look at the next site visit, which you expect to rate about 7.`,
          steps: [
            { md: md`**Option A, peak-end:** peak 8 (case study), end 3 (admin): $R \approx (8 + 3)/2 = 5.5$.` },
            { md: md`**Option B, peak-end:** peak 8, end 7: $R \approx (8 + 7)/2 = 7.5$.` },
            { md: md`**Averages of the moments:** A $= (6+4+8+3)/4 = 5.25$; B $= (6+4+8+3+7)/5 = 5.6$. The moment-by-moment difference is small; the remembered difference is large.` },
            { md: md`**Cheaper alternative:** move the admin earlier and end on the case study: peak 8, end 8, $R \approx 8$, with no added time.` },
          ],
          result: md`Reorder before you extend. Put the dull but necessary items in the middle and end on the strongest, most concrete moment. The same logic applies to a presentation, a site visit for a delegation, or an evening with guests: the send-off at the door is part of the memory.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: a delegation's site visit",
          given: md`Illustrative ratings for a site visit: arrival and safety briefing 5, control room 7, walk through the solar field at sunset 9, waiting for the bus 4.`,
          steps: [
            { md: md`Peak-end now: $(9 + 4)/2$.` },
            { md: md`$R \approx 6.5$.`, hidden: true, check: { prompt: "Peak-end estimate as planned", answer: 6.5, tolerance: { abs: 0.05 } } },
            { md: md`You add a 15-minute close with Arabic coffee, dates and a group photo, expected rating 8. New peak-end: $(9 + 8)/2$.` },
            { md: md`$R \approx 8.5$.`, hidden: true, check: { prompt: "Peak-end estimate with the new close", answer: 8.5, tolerance: { abs: 0.05 } } },
          ],
          result: md`A 15-minute close lifts the remembered visit more than anything you could add in the middle. The bus wait still happens, but it is no longer the last thing they remember.`,
        },
        {
          kind: "matrix",
          title: "Where adaptation helps and where it does not",
          xAxis: ["Adapt fully (on average)", "Adapt incompletely"],
          yAxis: ["Bad changes", "Good changes"],
          cells: [
            { label: "Fades back to baseline", detail: "Marriage boost (a few years), a bigger house, a new car, a salary rise against peers who also rose." },
            { label: "Lasting gains", detail: "Escaping a long commute or noise, close friendships, meaningful work; big lottery wins for life satisfaction." },
            { label: "Recoverable losses", detail: "Most disappointments: a rejected application, a lost deal, a bad grade. Expect to feel better than you predict." },
            { label: "Protect against these", detail: "Unemployment, chronic pain, disability, loneliness, long commutes: people often stay below baseline. Worth real effort to avoid." },
          ],
          caption: "Summarised from panel studies (Lucas; Diener, Lucas and Scollon, 2006). Averages hide big individual differences.",
        },
      ],
    },
    {
      layer: "field",
      title: "Endings, purchases and big decisions",
      blocks: [
        {
          kind: "md",
          md: md`### Three practical rules

| Rule | Comes from | Use it |
|---|---|---|
| **End on a high** | Peak-end rule | Finish meetings with agreed actions, talks with your strongest story, visits with a warm send-off. Never end on logistics. |
| **Buy what does not get old** | Hedonic adaptation | Prefer experiences, time with people and things that keep varying, over status goods that quickly become normal. |
| **Picture the whole day** | Focusing illusion, impact bias | Before a big choice (a job abroad, a house, a car), describe an ordinary Tuesday in the new life, not the headline. |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Using the peak-end rule to excuse a bad experience.** It describes memory; it does not make the long, painful middle acceptable. Fix the middle too.
- **"Money does not make you happy."** Too strong: life satisfaction rises with log income, and the plateau story was revised in 2023.
- **"People adapt to everything."** They do not: unemployment, chronic pain, loneliness and long commutes leave lasting marks.
- **Quoting the 1978 lottery study as definitive.** It had 22 winners; larger studies found more lasting effects on life satisfaction.
- **Forecasting your feelings from the headline.** "I will be miserable if I do not get this post" is the impact bias speaking. Plan for being fine either way.`,
        },
        {
          kind: "checklist",
          title: "Before an occasion you host or a meeting you run",
          items: [
            "What is the peak moment, and is it planned rather than left to chance?",
            "What is the last thing people will experience, and is it strong?",
            "Have I moved the dull but necessary items to the middle?",
            "Is the send-off (at the door, at the car, in the closing words) warm and personal?",
            "For my own big decision this month: have I pictured an ordinary day, not just the headline?",
          ],
        },
        { kind: "scenario", scenario: "pl04-s2" },
        {
          kind: "question",
          question: {
            id: "pl04-l03-p1",
            type: "short",
            prompt: md`You are presenting the quarterly progress of a renewable project to senior officials in a 30-minute slot. The current running order is: welcome, background (long), progress against milestones, the big achievement of the quarter (first energy from a pilot site, illustrative), issues and risks, administrative next steps, questions. Redesign the running order using the peak-end rule, and write the last three sentences you would say before you sit down.`,
            rubric: [
              "Shortens or moves the long background and keeps necessary but dull items (admin, routine progress) in the middle.",
              "Creates a deliberate peak around the quarter's achievement, made concrete (an image, a number, a short story).",
              "Places issues and risks honestly, not hidden, and does not end on them or on admin.",
              "Ends on a strong, forward-looking close (decision needed, next milestone, the achievement restated), and handles questions without letting them be the last word (for example a 20-second close after questions).",
              "The closing three sentences are concise, confident, specific and suitable for senior officials.",
            ],
            modelAnswer: md`**Running order:** (1) welcome and the one-line headline: "We delivered first energy from the pilot site this quarter" (1 min); (2) progress against milestones, short (6 min); (3) issues and risks, with the actions already taken and the one decision needed (7 min); (4) administrative next steps, as a one-slide handout (2 min); (5) **the peak**: the first-energy story with a photo of the site and the first day's output, and what it proves (6 min); (6) questions (6 min); (7) a 30-second close after questions.

**Closing sentences:** "This quarter we moved from drawings to electricity flowing into the grid. To keep that pace, we need your approval of the access arrangement by the end of the month. With that, we expect the next milestone on schedule, and I will report back to you with the results."`,
            explanation: md`Peak-end design: the routine and the difficult items are honest but in the middle; the planned peak is concrete; the close after questions means the last thing remembered is the achievement and a clear request.`,
            concepts: ["pl04.peak-end", "pl04.two-selves"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend why most people in the cold-water experiment chose to repeat the trial with more pain, and what that tells us about memory.",
          keyPoints: [
            "One trial was 60 seconds of cold water; the other was the same 60 seconds plus 30 seconds of slightly less cold water.",
            "The longer trial had more total pain but a better ending.",
            "Memory summarised each trial by its worst moment and its end, and largely ignored duration.",
            "So the remembering self preferred the trial the experiencing self suffered more in.",
            "Practical lesson: endings shape memories, so design them, but do not use it to excuse a bad middle.",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl04-l03-q1",
      type: "mcq",
      prompt: "In the 1993 cold-water study, what did most participants choose to repeat?",
      options: [
        "The 60-second trial, because it had less total pain",
        "The 90-second trial, whose last 30 seconds were slightly less cold",
        "Neither; they refused both",
        "Whichever trial came first",
      ],
      answer: 1,
      explanation: md`About two thirds chose the longer trial: more pain overall, but a better end. Peak-end rule plus duration neglect.`,
      concepts: ["pl04.peak-end"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl04-l03-q2",
      type: "numeric",
      prompt: md`An evening event's moments are rated 5, 9, 6 and, at the end, 3 (0 to 10). What is the peak-end estimate of how it will be remembered?`,
      answer: 6,
      tolerance: { abs: 0.05 },
      explanation: md`$(9 + 3)/2 = 6$. The average of the moments is $(5+9+6+3)/4 = 5.75$; the low end costs the memory more than the average suggests.`,
      concepts: ["pl04.peak-end"],
      difficulty: 1,
    },
    {
      id: "pl04-l03-q3",
      type: "multi",
      prompt: "Which statements about hedonic adaptation are supported by the evidence? (Select all that apply.)",
      options: [
        "The happiness boost after marriage tends to fade toward baseline within a few years on average.",
        "People adapt fully to unemployment within months.",
        "A large Swedish study found big lottery wins raised life satisfaction durably.",
        "The 1978 lottery study had large samples and settled the question.",
        "Many people stay below their earlier life satisfaction for years after disability.",
      ],
      answer: [0, 2, 4],
      explanation: md`Panel studies show fast adaptation to marriage but incomplete adaptation to unemployment and disability. The 1978 study was small (22 winners); Lindqvist, Östling and Cesarini (2020) found durable effects on life satisfaction.`,
      concepts: ["pl04.hedonic-adaptation"],
      difficulty: 2,
    },
    {
      id: "pl04-l03-q4",
      type: "mcq",
      prompt: "Students in the Midwest and California reported similar life satisfaction, yet both predicted Californians were happier. Which idea does this show?",
      options: ["Peak-end rule", "Focusing illusion", "Zeigarnik effect", "Weber's law"],
      answer: 1,
      explanation: md`Schkade and Kahneman (1998): thinking about one feature (climate) made it loom far larger than it does in daily life.`,
      concepts: ["pl04.focusing-illusion"],
      difficulty: 1,
    },
    {
      id: "pl04-l03-q5",
      type: "decision",
      prompt: md`You have budget for one improvement to a three-day visit by foreign partners. Which is likely to improve how they remember it most?`,
      options: [
        { text: "Add a fourth day of site tours.", score: 0.2, feedback: "Duration has little weight in memory, and a tired fourth day could become a weak end." },
        { text: "Plan a memorable highlight and a warm, personal farewell on the last evening.", score: 1, feedback: "Peak and end are what the remembering self keeps." },
        { text: "Spread the budget evenly to make every session slightly better.", score: 0.5, feedback: "Helps the experiencing self a little, but memory is driven by the peak and the end." },
      ],
      explanation: md`Design the peak and the end. Do not neglect the middle, but that is where marginal money moves memory least.`,
      concepts: ["pl04.peak-end"],
      difficulty: 2,
    },
    {
      id: "pl04-l03-q6",
      type: "mcq",
      prompt: "Assistant professors predicted that being denied tenure would make them much less happy for years; a few years later, those denied were not much less happy. What does this illustrate?",
      options: ["The planning fallacy", "The impact bias (immune neglect)", "Duration neglect", "The holiday paradox"],
      answer: 1,
      explanation: md`Gilbert and colleagues (1998): people neglect their own coping and adaptation, so they overpredict the intensity and duration of future feelings.`,
      concepts: ["pl04.impact-bias"],
      difficulty: 1,
    },
    {
      id: "pl04-l03-q7",
      type: "multi",
      prompt: "Which are limits of the peak-end rule? (Select all that apply.)",
      options: [
        "Long, varied experiences are also judged by trends and meaningful moments.",
        "Duration is not completely neglected, according to a 2022 meta-analysis.",
        "It only applies to pain, never to pleasant experiences.",
        "It describes memory, not the experience itself.",
      ],
      answer: [0, 1, 3],
      explanation: md`It applies to pleasant and unpleasant episodes, but it is strongest for short episodes, duration counts a little, and it is a fact about the remembering self.`,
      concepts: ["pl04.peak-end", "pl04.two-selves"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl04-l03-f1", front: "Peak-end rule", back: "An episode is remembered by the average of its most intense moment and its end.", concepts: ["pl04.peak-end"] },
    { id: "pl04-l03-f2", front: "Duration neglect", back: "How long an episode lasted has little weight in how it is remembered.", concepts: ["pl04.peak-end"] },
    { id: "pl04-l03-f3", front: "Cold-water study (1993)", back: "60 s at 14 °C vs the same plus 30 s slightly warmer: about two thirds chose to repeat the longer one.", concepts: ["pl04.peak-end"] },
    { id: "pl04-l03-f4", front: "Experiencing vs remembering self", back: "The one who lives the moments vs the one who keeps the story and makes the choices (Kahneman).", concepts: ["pl04.two-selves"] },
    { id: "pl04-l03-f5", front: "Hedonic treadmill: who named it", back: "Brickman and Campbell, 1971.", concepts: ["pl04.hedonic-adaptation"] },
    { id: "pl04-l03-f6", front: "Do people fully adapt to losing their job?", back: "No: panel studies find many stay below their earlier life satisfaction for years after unemployment.", concepts: ["pl04.hedonic-adaptation"] },
    { id: "pl04-l03-f7", front: "Focusing illusion (Kahneman's line)", back: "\"Nothing in life is as important as you think it is while you are thinking about it.\"", concepts: ["pl04.focusing-illusion"] },
    { id: "pl04-l03-f8", front: "California study", back: "Schkade and Kahneman, 1998: similar satisfaction in the Midwest and California, but both predicted Californians happier.", concepts: ["pl04.focusing-illusion"] },
    { id: "pl04-l03-f9", front: "Impact bias", back: "Overestimating how strongly and how long future events will affect your feelings (Gilbert and Wilson).", concepts: ["pl04.impact-bias"] },
    { id: "pl04-l03-f10", front: "Income and happiness (2023 consensus)", back: "For most people happiness rises with log income; a plateau appears only in the least happy group.", concepts: ["pl04.hedonic-adaptation"] },
    { id: "pl04-l03-f11", front: "Immune neglect (Gilbert and Wilson)", back: "Forgetting, when you predict your feelings, how quickly you will cope with and make sense of a setback.", concepts: ["pl04.impact-bias"] },
    { id: "pl04-l03-f12", front: "When is the peak-end rule weakest?", back: "For long, varied experiences (a holiday, a year of work), where the trend and meaningful moments also shape the memory.", concepts: ["pl04.peak-end"] },
    { id: "pl04-l03-f13", front: "Why is the focusing illusion not an illusion for a long daily commute?", back: "Because the commute really does take your attention every day, so its effect on happiness is real.", concepts: ["pl04.focusing-illusion"] },
    { id: "pl04-l03-f14", front: "Running a ministry workshop: what does the peak-end rule tell you to do?", back: "Move the admin to the middle and end on the strongest, most concrete moment, such as agreed actions or the best case study.", concepts: ["pl04.peak-end"] },
  ],
  scenarios: [
    {
      id: "pl04-s2",
      title: "Hosting your parents' friends",
      context: md`Your parents are hosting old family friends at home for dinner and have asked you to help plan the evening. The guests arrive at 8 pm and usually leave around 11. You can influence the programme but not the length.`,
      start: "a",
      concepts: ["pl04.peak-end", "pl04.focusing-illusion"],
      nodes: {
        a: {
          md: md`Your mother asks: "What should we focus on?" You have energy and budget for one main effort.`,
          choices: [
            { text: "A very elaborate main course, the centre of the evening.", next: "b", score: 7, feedback: "A planned peak is good. Now think about the end." },
            { text: "Make every part a little better: more snacks, more dishes, more decorations.", next: "c", score: 4, feedback: "Spreading effort helps moment to moment, but memory will keep the peak and the end." },
          ],
        },
        b: {
          md: md`The main course is planned. The evening usually ends with guests waiting while cars are brought round and the hosts clear up. What do you suggest for the last half hour?`,
          choices: [
            { text: "Serve the special dessert, fresh coffee and bukhoor at the end; your father and you walk the guests to their car.", score: 10, feedback: "A deliberate, warm end, true to Kuwaiti hospitality: the last thing remembered is generosity." },
            { text: "Nothing special; they will remember the main course.", score: 5, feedback: "The peak helps, but a flat or awkward end lowers the memory of the whole evening." },
          ],
        },
        c: {
          md: md`Your father says: "Everything must be perfect, the guests will judge us on every detail." How do you respond?`,
          choices: [
            { text: "Gently suggest that guests remember the warmest moment and the farewell most, so put the extra effort there.", score: 8, feedback: "The focusing illusion in reverse: not every detail is as important as it seems while you are worrying about it." },
            { text: "Agree and add more items to every part of the evening.", score: 3, feedback: "More stress for the hosts, little gain in the guests' memory." },
          ],
        },
      },
    },
  ],
};

export default lesson;
