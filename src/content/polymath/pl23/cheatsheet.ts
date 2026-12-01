import { md } from "../../schema";

const cheatSheet = md`# PL23 Health and the human body: cheat sheet

## Conventions

- **Evidence labels:** solid (consistent, causal designs or strong replicated associations), modest (real but small), contested (studies disagree), myth or overstated.
- **Numbers:** research figures are as usually reported; check the source before quoting exact values.

## Sleep

- **Two-process model (Borbély, 1982):** sleepiness = sleep pressure (Process S, adenosine) + body clock (Process C, about 24 h, set by morning light).
- **Structure:** cycles of about 90 minutes; deep sleep early in the night, REM late (REM found 1953, Aserinsky and Kleitman).
- **How much:** adults 7 hours or more (AASM and SRS, 2015).
- **Chronic restriction (Van Dongen, 2003):** 14 days at 6 h impairs attention like 1 to 2 nights without sleep; you feel only slightly sleepy.
- **Alcohol:** faster sleep onset, worse second half of the night.
- **Insomnia:** CBT-I first (American College of Physicians, 2016).
- **Contested:** "sleep washes toxins from the brain" (mouse studies disagree, 2013 versus 2024).
- **See a doctor:** loud snoring with breathing pauses, or daytime sleepiness despite enough sleep (possible sleep apnoea).

## Exercise

| Idea | Statement | Evidence |
|---|---|---|
| **London bus study** | Conductors had less heart disease than drivers (Morris, 1953) | Association; selection by waist size |
| **Dose-response** | Biggest gain from inactive to active, then flat | Solid shape; percentages inflated |
| **WHO 2020** | 150 to 300 min moderate or 75 to 150 vigorous, strength on 2+ days | Guideline |
| **Fitness and grip** | Predict mortality better than weight | Solid prediction, causation partial |
| **10,000 steps** | 1960s Japanese marketing number | Benefits level off at 6,000 to 10,000 by age |
| **Generation 100 (2020)** | 5-year exercise trial in 70 to 77 year-olds: no significant mortality difference | Trial; control group active |

- **Exercise and weight:** modest effect on weight (Pontzer, Hadza); large effects on fitness, blood pressure, blood sugar, mood.

## Nutrition

- **Solid core:** energy balance; vegetables, fruit, legumes, whole grains, nuts; few sugary drinks; no industrial trans fats; processed meat occasionally.
- **Processed meat (IARC, 2015):** Group 1, about 18 % higher relative risk per 50 g a day; Group = certainty, not size.
- **Contested:** saturated fat (cutting it lowers combined cardiovascular events about 17 % in trials, Cochrane 2020); low-carb versus low-fat (equal in DIETFITS 2018); 16:8 eating (little extra effect at equal calories).
- **Ultra-processed (NOVA, Monteiro):** Hall 2019, about 500 kcal a day more eaten.
- **Protein:** about 0.8 g/kg a day; up to about 1.6 g/kg helps muscle gain with training.
- **Warning sign:** 40 of 50 cookbook ingredients linked to cancer (Schoenfeld and Ioannidis, 2013).

## Stress

- **Two speeds:** adrenaline (seconds, sympathetic) and cortisol (minutes, HPA axis), switched off by negative feedback.
- **Founders:** Cannon, fight or flight (1915); Selye, general adaptation syndrome (1936).
- **Allostatic load (McEwen and Stellar, 1993):** the cost of stress that is repeated or does not switch off.
- **Whitehall (Marmot):** lower grade and low job control associated with more heart disease.
- **Slow breathing:** about 6 breaths a minute, longer exhale; calms in minutes; lasting effects from small trials.
- **Mindfulness (Goyal, 2014):** small benefits for anxiety, depression, pain; no better than exercise, drugs or therapy.

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Caffeine left | $C(t) = C_0 (1/2)^{t/h}$ | Lesson 1 |
| Weekly activity volume | $V = \sum M_i t_i$ (MET-min) | Lesson 2 |
| Absolute risk increase | $\text{ARI} = p_0(\text{RR} - 1)$ | Lesson 3 |
| Number needed to harm or treat | $1/\text{ARI}$ (as a fraction) | Lesson 3 |
| Breath length | $T = 60/f$; $t_{\text{out}} = T\,r/(1+r)$ | Lesson 4 |

## Two-minute claim check

| Question | Why |
|---|---|
| **Study type?** | Trial beats cohort beats animal or cell beats anecdote |
| **Outcome?** | Hard events beat markers |
| **Absolute size?** | Relative risk needs a baseline |
| **Compared with what?** | What replaced the food or habit |
| **Funding and sales?** | Extra care, not automatic rejection |
| **Fits the rest?** | One study rarely overturns many |
`;

export default cheatSheet;
