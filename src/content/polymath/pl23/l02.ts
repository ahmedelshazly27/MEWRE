import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl23-l02",
  title: "Exercise and longevity: the best-evidenced habit",
  summary:
    "How the link between activity and health was discovered (the London bus study), the dose-response curve (the biggest gain is from nothing to something), what the guidelines say, why fitness and strength predict lifespan, where the 10,000 steps number came from, and why observational evidence overstates the effect.",
  minutes: 30,
  takeaway:
    "Going from inactive to moderately active brings the largest health gain; aim for about 150 minutes a week plus strength work twice, and treat the exact numbers as guides, not thresholds.",
  apply:
    "This week, add up your activity in MET-minutes for seven days using the table in this lesson. If you are under 600, book two fixed 30-minute sessions (for example early-morning walks before the heat, or a gym session) into your calendar for next week, and one strength session.",
  objectives: [
    "You can describe the London bus study, what it showed and its main weakness.",
    "You can state the WHO 2020 activity guidelines and compute weekly activity in MET-minutes.",
    "You can explain the shape of the dose-response curve and why the first steps matter most.",
    "You can say why observational exercise studies probably overstate the effect, and what trials show.",
  ],
  concepts: [
    { id: "pl23.dose-response", name: "Exercise dose-response curve", description: "Mortality risk falls steeply from no activity to moderate activity and then flattens: in pooled data, meeting the minimum guideline was associated with about 30 % lower mortality, and several times the minimum added only a little more (Arem and colleagues, 2015).", competency: "pl-science", related: ["pl23.activity-guidelines", "pl23.healthy-user-bias"] },
    { id: "pl23.activity-guidelines", name: "WHO activity guidelines (2020)", description: "Adults: 150 to 300 minutes of moderate or 75 to 150 minutes of vigorous aerobic activity per week, muscle strengthening on 2 or more days, and less sitting; some activity is better than none.", competency: "pl-science", related: ["pl23.dose-response", "pl23.met"] },
    { id: "pl23.met", name: "MET (metabolic equivalent)", description: "A measure of exercise intensity: 1 MET is the energy used at rest; brisk walking is about 4 METs, running about 8 to 10. Minutes times METs gives activity volume.", competency: "pl-science", related: ["pl23.activity-guidelines"] },
    { id: "pl23.fitness-strength", name: "Fitness and strength as predictors", description: "Cardiorespiratory fitness and muscle strength (for example grip strength) are among the strongest predictors of mortality in observational studies, independent of body weight.", competency: "pl-science", related: ["pl23.dose-response"] },
    { id: "pl23.healthy-user-bias", name: "Healthy-user bias and reverse causation", description: "People who exercise differ in many ways, and illness makes people less active; so observational studies overstate how much exercise itself extends life.", competency: "pl-science", related: ["pl08.confounder", "pl08.correlation-causation"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "From London buses to the dose-response curve",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Desk work at the ministry, hours in Kuwait traffic, evenings on ventures and a summer when walking outdoors at noon is not an option: your environment is built for sitting. Of all health habits, regular activity has the broadest and most consistent evidence, and it is the one most people get wrong in both directions: doing nothing, or believing they need extreme routines.`,
        },
        {
          kind: "md",
          md: md`### The puzzle

On a London double-decker bus in the early 1950s, two men worked the same hours, breathed the same air and earned similar wages. One sat all day; the other climbed the stairs hundreds of times a shift. Which one was less likely to have a heart attack, and how sure can we be about why?`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Jeremy Morris, and what was happening in the 1950s?",
          md: md`After the **Second World War**, rich countries faced a puzzle: infectious diseases were in retreat, but **coronary heart disease** was rising fast, especially among middle-aged men, and nobody knew why. **Jeremy Morris** (1910 to 2009), a British doctor raised in Glasgow and an epidemiologist at Britain's Medical Research Council, looked for clues in people's jobs. In **1953** he published in *The Lancet* that **conductors** on London's double-decker buses, who climbed the stairs all day, had less heart disease than the **drivers**, who sat; and when they did have it, it was less severe. Postmen who walked had less than clerks who sat. It was one of the first studies to link **physical activity** at work with heart health, and it began the modern science of exercise and disease.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: activity protects, and the study's weakness

| | |
|---|---|
| **Statement** | "Physically active people have less heart disease and live longer than inactive people." |
| **Evidence strength** | **Solid as an association**, repeated in hundreds of cohorts in many countries. Supported by **mechanisms** shown in trials: exercise lowers blood pressure, improves insulin sensitivity and blood lipids, and raises fitness. |
| **The weakness Morris himself checked** | Perhaps heavier, less healthy men were **chosen** to be drivers. Morris looked at the sizes of the uniforms issued when men were hired: drivers were already bigger around the waist at hiring. Some of the difference was who took which job, not what the job did to them. This is **selection**, a form of confounding. |
| **Non-example** | "Athletes live longer, so sport makes you live longer." Elite athletes are selected for health from the start; their longevity says little about what activity does to an ordinary person. |
| **Say it well** | "Since the London bus study in the 1950s, almost every large study has found that active people live longer. Part of that is who chooses to be active, but trials show real effects on blood pressure, blood sugar and fitness." |`,
        },
        {
          kind: "explain",
          prompt: "Why does the uniform-size finding not destroy the bus study's conclusion, even though it shows the groups differed from the start?",
          answer: "It shows that part of the difference came from selection, so the raw comparison overstates the effect of climbing stairs. But the finding has been repeated in many populations with better controls, and randomised trials show that exercise itself improves blood pressure, blood sugar and fitness, which are causes of heart disease. Confounding weakens one study's estimate; it does not erase a link supported by many kinds of evidence.",
        },
        {
          kind: "md",
          md: md`### Idea 2: the dose-response curve flattens

| | |
|---|---|
| **Statement** | "The first steps bring the biggest gain: going from inactive to moderately active is associated with a large drop in mortality; doing several times more adds only a little." |
| **Key data** | **Arem and colleagues (2015)** pooled six cohorts with about **661,000 adults**. Compared with inactive people, those doing less than the minimum guideline had roughly **20 %** lower mortality; those meeting it roughly **31 %**; at three to five times the minimum roughly **39 %**, after which the curve was flat. |
| **The guideline** | **WHO 2020:** adults should do **150 to 300 minutes of moderate** activity (brisk walking, cycling) or **75 to 150 minutes of vigorous** activity (running, football) per week, or a mix; **muscle strengthening on 2 or more days**; and reduce sitting. Some is better than none. |
| **Evidence strength** | **Solid for the shape** (steep then flat); **uncertain for the exact percentages**, which come from observational data and are probably inflated by healthy-user bias (Idea 4). |
| **Say it well** | "The biggest return on exercise is the move from nothing to something. You do not need marathons." |`,
        },
        {
          kind: "chart",
          chart: "bar",
          title: "Lower mortality compared with inactive adults, by weekly activity (approximate)",
          xKey: "dose",
          xLabel: "Leisure activity relative to the minimum guideline",
          yLabel: "Lower mortality risk (%)",
          series: [{ key: "lower", label: "Lower risk than inactive (%)" }],
          data: [
            { dose: "None", lower: 0 },
            { dose: "Below minimum", lower: 20 },
            { dose: "1 to 2 times", lower: 31 },
            { dose: "2 to 3 times", lower: 37 },
            { dose: "3 to 5 times", lower: 39 },
          ],
          caption: "Approximate values as usually reported from Arem and colleagues (2015), an observational pooled analysis. The shape (steep first step, then a plateau) matters more than the exact numbers, which are probably inflated by confounding.",
        },
        {
          kind: "md",
          md: md`### Measuring activity: METs

Intensity is measured in **METs** (metabolic equivalents). **1 MET** is the energy you use sitting at rest. Typical values from the **Compendium of Physical Activities** (averages; your own will differ):

| Activity | METs (approx.) |
|---|---|
| Sitting, desk work | 1.3 to 1.5 |
| Slow walking | 2.5 to 3 |
| Brisk walking | 4 |
| Cycling, moderate | 6 to 8 |
| Football, swimming laps | 7 to 8 |
| Running (about 10 km/h) | 9 to 10 |

Weekly **volume** is the sum of METs times minutes:`,
        },
        { kind: "equation", formula: "pl23-met-volume" },
        {
          kind: "md",
          md: md`Moderate activity is roughly 3 to 6 METs, vigorous above 6. The WHO minimum of 150 moderate minutes is about **450 to 600 MET-minutes** per week (Arem's "minimum" was 7.5 MET-hours, which is 450 MET-minutes).`,
        },
        {
          kind: "question",
          question: {
            id: "pl23-l02-p1",
            type: "numeric",
            prompt: md`You walk briskly (4 METs) for 30 minutes on 5 days. How many MET-minutes is that per week?`,
            answer: 600,
            tolerance: { abs: 1 },
            unit: "MET-min",
            explanation: md`$4 \times 30 \times 5 = 600$ MET-minutes: just at the upper end of the minimum guideline range.`,
            concepts: ["pl23.met", "pl23.activity-guidelines"],
            difficulty: 1,
          },
        },
        {
          kind: "md",
          md: md`### Idea 3: fitness and strength predict lifespan

| | |
|---|---|
| **Statement** | "How fit and strong you are predicts how long you will live, often better than your weight." |
| **Evidence** | In a study of about **122,000** patients who did treadmill tests at the Cleveland Clinic (Mandsager and colleagues, 2018), low **cardiorespiratory fitness** was associated with a mortality risk comparable to or larger than smoking or diabetes. In the **PURE** study across 17 countries (Leong and colleagues, 2015, about 140,000 adults), each **5 kg lower grip strength** was associated with about **16 %** higher all-cause mortality. |
| **Why it holds (proposed)** | Fitness reflects the heart, lungs and blood vessels working together; muscle stores glucose, protects against falls and frailty in old age. |
| **Evidence strength** | **Solid as prediction**; **causation partly unclear**, since illness lowers both fitness and strength (reverse causation). Trials show training raises fitness and strength at any age, including in people over 80. |
| **Non-example** | Big muscles built with anabolic steroids. Strength as a health marker is about function, not appearance; steroid use carries its own heart risks. |
| **Say it well** | "Your fitness and your grip strength say more about your future health than the number on the scale." |`,
        },
        {
          kind: "explain",
          prompt: "Why is grip strength, a simple squeeze test, associated with mortality from many causes, not just with hand problems?",
          answer: "Grip strength is a marker of overall muscle strength, and therefore of general physical condition. Strong people tend to be more active, less frail and better at handling illness and recovery. It also partly reflects existing illness: people who are getting sick lose strength, which is reverse causation. So it predicts well, but squeezing a gripper is not itself what keeps you alive.",
        },
        {
          kind: "timeline",
          title: "Exercise science: key moments",
          events: [
            { year: 1953, label: "London bus study", detail: "Morris: conductors versus drivers." },
            { year: 1965, label: "10,000 steps pedometer", detail: "A Japanese pedometer marketed around the Tokyo Olympics era." },
            { year: 1968, label: "Aerobics", detail: "Kenneth Cooper, a US Air Force doctor, popularises aerobic fitness and running." },
            { year: 2015, label: "Dose-response pooled", detail: "Arem: about 661,000 adults." },
            { year: 2020, label: "WHO guidelines updated", detail: "150 to 300 moderate minutes; less sitting." },
            { year: 2022, label: "Steps meta-analysis", detail: "Paluch: benefits level off below 10,000." },
          ],
          caption: "Anchor dates: 1953 (the bus study) and 2020 (current WHO guidelines).",
        },
        { kind: "sources", refs: ["pl23-r3", "pl23-r4", "pl23-r5"] },
      ],
    },
    {
      layer: "applied",
      title: "Counting your week and reading exercise claims",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A Kuwaiti week of activity",
          given: md`An illustrative week: three 30-minute brisk walks at 6 am (4 METs), two evening five-a-side football games of 60 minutes (7 METs), and nothing on other days. Compare with the minimum of 7.5 MET-hours.`,
          steps: [
            { md: md`**Walks:** $3 \times 30 \times 4 = 360$ MET-min.` },
            { md: md`**Football:** $2 \times 60 \times 7 = 840$ MET-min.` },
            { md: md`**Total:** $V = 360 + 840 = 1{,}200$ MET-min, which is $1{,}200/60 = 20$ MET-hours.` },
            { md: md`**Against the minimum:** $20 / 7.5 = 2.7$ times the minimum: in the "2 to 3 times" band of the curve, already near the flat part.` },
            { md: md`**What is missing:** no strength work. The guideline asks for muscle strengthening on 2 or more days, which MET counting does not capture.` },
          ],
          result: md`About 1,200 MET-min (2.7 times the minimum): aerobic activity is well covered; the gap is strength training, not more cardio.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: the ministry season",
          given: md`During a busy project phase you only manage two 20-minute treadmill walks (4 METs) and one 40-minute swim (7 METs) per week.`,
          steps: [
            { md: md`Walks: $2 \times 20 \times 4$.` },
            { md: md`Walks $= 160$ MET-min.`, hidden: true, check: { prompt: "MET-minutes from the walks", answer: 160, unit: "MET-min", tolerance: { abs: 1 } } },
            { md: md`Swim: $1 \times 40 \times 7$.` },
            { md: md`Swim $= 280$ MET-min, total $= 440$ MET-min.`, hidden: true, check: { prompt: "Total weekly MET-minutes", answer: 440, unit: "MET-min", tolerance: { abs: 1 } } },
            { md: md`Ratio to the 450 MET-min minimum: $440/450$.` },
            { md: md`About $0.98$: just under the minimum, still in the steep, most valuable part of the curve.`, hidden: true, check: { prompt: "Ratio to the minimum (450 MET-min)", answer: 0.98, tolerance: { abs: 0.02 } } },
          ],
          result: md`Even a "bad" week of 440 MET-min captures most of the benefit compared with zero. The lesson for busy seasons: protect a small floor rather than abandoning activity altogether.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: why the observational numbers are too big

Most exercise and mortality data come from **cohorts**: people report their activity and are followed for years. Two biases inflate the effect:

- **Healthy-user bias:** people who exercise also tend to smoke less, eat better, earn more and see doctors more.
- **Reverse causation:** people who are already ill (often without knowing it) exercise less. The early deaths among the "inactive" are partly people who were inactive because they were sick.

**What trials show.** Long trials with death as the outcome are rare. In **Generation 100** (Norway, published 2020), about 1,500 people aged 70 to 77 were randomised to five years of high-intensity intervals, moderate exercise or the national advice. Mortality did not differ significantly between groups; the high-intensity group had a non-significant trend towards fewer deaths, and the control group was itself quite active. The trial supports safety and fitness gains, not a dramatic effect on survival.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Where the 10,000 steps number came from",
          md: md`The figure is usually traced to a Japanese pedometer sold in the mid-1960s, named roughly "10,000-step meter" (manpo-kei). The origin story is widely repeated, including by researchers; the important part is not in doubt: **10,000 was a marketing number, not a research finding.** A 2022 meta-analysis (Paluch and colleagues) found that mortality risk levelled off at about 6,000 to 8,000 steps a day in adults aged 60 and over and about 8,000 to 10,000 in younger adults.`,
        },
        {
          kind: "question",
          question: {
            id: "pl23-l02-p2",
            type: "mcq",
            prompt: "A study finds that people who walk 10,000 steps a day have half the mortality of people who walk 2,000. Which explanation is most likely to make the true causal effect smaller than this?",
            options: [
              "Pedometers are inaccurate at high step counts.",
              "Some people walk little because they are already ill (reverse causation).",
              "Walking burns too few calories to matter.",
              "The study was too large.",
            ],
            answer: 1,
            explanation: md`Illness reduces activity, so the low-step group includes people already on the way to dying. That inflates the apparent benefit of walking. Healthy-user bias pushes in the same direction.`,
            concepts: ["pl23.healthy-user-bias"],
            difficulty: 2,
          },
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "A common misconception: exercise is mainly for weight loss",
          md: md`Exercise alone usually produces **modest** weight loss. The anthropologist **Herman Pontzer** found (2012) that the **Hadza**, hunter-gatherers in Tanzania who walk many kilometres a day, burn about as many calories per day as office workers once body size is accounted for: the body seems to constrain total energy use. Diet drives weight more than exercise does. But exercise has large benefits that do **not** depend on weight: fitness, blood pressure, blood sugar, mood, sleep and strength. Judge your exercise by those, not by the scale.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using it: in your week and in conversation",
      blocks: [
        {
          kind: "md",
          md: md`### Practical rules that follow from the evidence

| Rule | Reason |
|---|---|
| **Protect a floor, not a peak** | The steepest gain is from nothing to something; a 20-minute walk on a bad week is worth more than a perfect plan abandoned. |
| **Add two strength sessions** | Strength and muscle predict healthy ageing; the guideline asks for it and most people skip it. |
| **Break up sitting** | High sitting time is associated with higher mortality; in a 2016 analysis of over a million people (Ekelund and colleagues), about 60 to 75 minutes a day of moderate activity appeared to offset most of that excess risk. |
| **Work with the climate** | In Kuwait's summer, use early mornings, malls, gyms and pools; heat illness is a real risk, and hydration matters. |
| **Fix it in the calendar** | Fixed times beat good intentions (implementation intentions). |

**See a doctor first** if you have chest pain, unexplained breathlessness, a heart condition or are starting very intense training after years of inactivity.`,
        },
        {
          kind: "explain",
          prompt: "A colleague says: 'I only have time for 15 minutes a day, so there is no point.' Using the dose-response curve, explain why he is wrong.",
          answer: "The curve is steepest at the start: going from no activity to some activity gives the biggest drop in risk, and even activity below the minimum guideline was associated with about 20 % lower mortality in pooled data. Fifteen minutes a day of brisk walking is about 105 minutes a week, most of the way to the minimum. Doing something regularly captures much of the benefit; it is the jump from zero that matters most.",
        },
        {
          kind: "question",
          question: {
            id: "pl23-l02-p3",
            type: "short",
            prompt: md`Your father, in his sixties, says: "Walking is for old men; real exercise is the gym, and I am too old to start." Write what you would say to him (100 to 160 words): respectful, accurate, and ending with one specific suggestion.`,
            rubric: [
              "Respectful and warm in tone towards a parent.",
              "States that the biggest benefit comes from moving from inactive to moderately active (dose-response).",
              "Uses an accurate number or fact (for example the step plateau for over-60s at about 6,000 to 8,000, or the WHO 150 minutes).",
              "Mentions strength or balance training as valuable at older ages and that it is never too late to start.",
              "Avoids overclaiming (no 'it will add ten years').",
              "Ends with one concrete, doable suggestion.",
            ],
            modelAnswer: md`"Yaba, walking is real exercise; the research is clear on that. The biggest health benefit comes from going from sitting most of the day to moving a bit every day, not from heavy gym sessions. A big 2022 study found that for people over sixty, the benefit levels off at around 6,000 to 8,000 steps a day, so you do not even need the famous 10,000. And it is never too late for strength: studies show people in their seventies and eighties get stronger with simple exercises, which protects against falls. It will not make you immortal, but it is the best-evidenced habit there is. How about this: after Maghrib, we walk together for 30 minutes in the mall three times a week, and I will show you two simple exercises with light weights you can do at home."`,
            explanation: md`Good answers respect the person, correct the misconception with accurate evidence, avoid overpromising and make the first step easy and social.`,
            concepts: ["pl23.dose-response", "pl23.activity-guidelines", "pl23.fitness-strength"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "pl08.confounder", note: "Confounders, from the module on evidence: the reason exercise cohorts overstate the effect." },
      ],
    },
  ],
  quiz: [
    {
      id: "pl23-l02-q1",
      type: "mcq",
      prompt: "In Jeremy Morris's 1953 study, which London bus workers had less coronary heart disease?",
      options: ["Drivers, who sat all day", "Conductors, who climbed the stairs", "Both equally", "Mechanics in the depots"],
      answer: 1,
      explanation: md`Conductors climbed the stairs of double-decker buses all day and had less, and less severe, heart disease than drivers.`,
      concepts: ["pl23.healthy-user-bias", "pl23.dose-response"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl23-l02-q2",
      type: "mcq",
      prompt: "Morris found that drivers' uniforms were already larger around the waist when they were hired. What problem does this reveal?",
      options: [
        "Reverse causation",
        "Selection: the groups differed before the exposure, so part of the difference was not caused by the job",
        "Measurement error in heart disease",
        "Publication bias",
      ],
      answer: 1,
      explanation: md`Heavier men were more likely to become drivers. That is selection (a confounder), which inflates the raw difference.`,
      concepts: ["pl23.healthy-user-bias"],
      difficulty: 2,
    },
    {
      id: "pl23-l02-q3",
      type: "numeric",
      prompt: md`A week contains four 45-minute cycling sessions at 6 METs. How many MET-hours is that?`,
      answer: 18,
      tolerance: { abs: 0.1 },
      unit: "MET-h",
      explanation: md`$4 \times 45 \times 6 = 1{,}080$ MET-min; $1{,}080/60 = 18$ MET-hours, about 2.4 times the 7.5 MET-hour minimum.`,
      concepts: ["pl23.met"],
      difficulty: 1,
    },
    {
      id: "pl23-l02-q4",
      type: "multi",
      prompt: "Which are part of the WHO 2020 guidelines for adults? (Select all that apply.)",
      options: [
        "150 to 300 minutes of moderate aerobic activity per week (or 75 to 150 vigorous)",
        "Muscle-strengthening activities on 2 or more days a week",
        "At least 10,000 steps every day",
        "Reduce sedentary time",
        "Exercise sessions must last at least 30 minutes to count",
      ],
      answer: [0, 1, 3],
      explanation: md`The 10,000 steps figure is not a WHO guideline, and the 2020 guidelines dropped the old idea that only bouts of 10 minutes or more count: all activity counts.`,
      concepts: ["pl23.activity-guidelines"],
      difficulty: 2,
    },
    {
      id: "pl23-l02-q5",
      type: "mcq",
      prompt: "What does the dose-response curve for activity and mortality look like?",
      options: [
        "A straight line: every extra hour gives the same benefit",
        "Steep at first, then flattening: the largest gain is from inactive to moderately active",
        "Flat until 300 minutes a week, then steep",
        "U-shaped: moderate exercise is worse than none",
      ],
      answer: 1,
      explanation: md`The first steps bring most of the benefit; several times the minimum adds little more in observational data.`,
      concepts: ["pl23.dose-response"],
      difficulty: 1,
    },
    {
      id: "pl23-l02-q6",
      type: "decision",
      prompt: md`An influencer says: "Studies show exercisers live 10 years longer, so exercise adds 10 years to your life." What is the strongest objection?`,
      options: [
        { text: "Exercise has no effect on health.", score: 0, feedback: "Wrong: trials show clear effects on blood pressure, blood sugar and fitness." },
        { text: "The comparison is observational: exercisers differ in many ways, and sick people exercise less, so the causal effect is likely smaller; trials with death as the outcome show smaller or uncertain effects.", score: 1, feedback: "Correct: healthy-user bias and reverse causation inflate the gap." },
        { text: "The studies were too small.", score: 0.2, feedback: "Many are very large; size does not fix confounding." },
      ],
      explanation: md`Large observational studies can be precise and still biased. The direction of the bias here makes the real effect smaller than the raw gap.`,
      concepts: ["pl23.healthy-user-bias"],
      difficulty: 2,
    },
    {
      id: "pl23-l02-q7",
      type: "mcq",
      prompt: "Pontzer's study of the Hadza hunter-gatherers is often used to support which claim?",
      options: [
        "Exercise is useless for health.",
        "Total daily energy use is constrained, so exercise alone produces less weight loss than people expect.",
        "Hunter-gatherers never get heart disease.",
        "Walking burns more calories than running.",
      ],
      answer: 1,
      explanation: md`The Hadza are very active but burn about as many calories per day as office workers after adjusting for size. Exercise still has large health benefits that do not depend on weight.`,
      concepts: ["pl23.dose-response"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl23-l02-f1", front: "London bus study (Morris, 1953): who had less heart disease?", back: "Conductors who climbed the stairs, compared with drivers who sat.", concepts: ["pl23.dose-response"] },
    { id: "pl23-l02-f2", front: "Main weakness of the London bus study", back: "Selection: drivers were already heavier when hired (larger uniforms).", concepts: ["pl23.healthy-user-bias"] },
    { id: "pl23-l02-f3", front: "WHO 2020 aerobic guideline for adults", back: "150 to 300 minutes of moderate (or 75 to 150 vigorous) activity per week.", concepts: ["pl23.activity-guidelines"] },
    { id: "pl23-l02-f4", front: "WHO 2020 strength guideline for adults", back: "Muscle-strengthening activities on 2 or more days a week.", concepts: ["pl23.activity-guidelines"] },
    { id: "pl23-l02-f5", front: "Shape of the exercise dose-response curve", back: "Steep at first, then flat: the biggest gain is from inactive to moderately active.", concepts: ["pl23.dose-response"] },
    { id: "pl23-l02-f6", front: "What is 1 MET?", back: "The energy used sitting at rest; brisk walking is about 4 METs.", concepts: ["pl23.met"] },
    { id: "pl23-l02-f7", front: "Weekly MET-minutes formula", back: md`$V = \sum_i M_i\,t_i$: intensity in METs times minutes, summed over activities.`, concepts: ["pl23.met"] },
    { id: "pl23-l02-f8", front: "Where does the 10,000 steps target come from?", back: "A 1960s Japanese pedometer marketing name, not research.", concepts: ["pl23.activity-guidelines"] },
    { id: "pl23-l02-f9", front: "Steps plateau for adults aged 60+ (Paluch, 2022)", back: "About 6,000 to 8,000 steps a day.", concepts: ["pl23.activity-guidelines"] },
    { id: "pl23-l02-f10", front: "Why do observational studies overstate the benefit of exercise?", back: "Healthy-user bias and reverse causation (sick people exercise less).", concepts: ["pl23.healthy-user-bias"] },
    { id: "pl23-l02-f11", front: "Grip strength and mortality (PURE, 2015)", back: "Each 5 kg lower grip strength: about 16 % higher all-cause mortality (association).", concepts: ["pl23.fitness-strength"] },
    { id: "pl23-l02-f12", front: "In a heavy ministry season, what is the evidence-based exercise rule?", back: "Protect a small floor (for example 20-minute walks) rather than stopping: the first minutes carry most of the benefit.", concepts: ["pl23.dose-response"] },
  ],
};

export default lesson;
