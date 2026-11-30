import { md } from "../../schema";

const cheatSheet = md`# PL04 Time, perception and happiness: cheat sheet

## Conventions

- **Evidence labels:** solid (replicated, robust), mixed (real but narrower than the popular version), contested (replications inconsistent), satire or joke (not an empirical claim).
- **Numbers:** project and salary examples are **illustrative**; research figures are as usually reported, so check the source before quoting exact values.

## Janet's law and felt time

- **Janet's law:** the felt length of a period is proportional to your age; a year feels like 1/age of a life.
- **Origin:** Paul Janet (philosopher, not his nephew Pierre), Revue philosophique, 1877; popularised by William James, Principles of Psychology, 1890, chapter 15.
- **Evidence:** mixed. Older people say the last decade flew; hours, weeks and single years show little age effect; the strict ratio is unproven.
- **Log consequence:** felt span $= k\ln(b/a)$; 5 to 10 feels as long as 20 to 40 and 40 to 80.
- **Felt halfway point:** $\sqrt{t_0T}$: 15.5 years for $t_0 = 3$, $T = 80$; 8.9 if $t_0 = 1$ (the model is fragile).
- **Memory account (James):** we measure the past by its distinct memories; routine adult years "grow hollow and collapse".
- **Two clocks:** prospective time (while it passes) runs on attention; retrospective time (afterwards) runs on memory.
- **Holiday paradox (Hammond, 2012):** a novel trip flies by, then feels long; a dull week drags, then vanishes.
- **Lever:** firsts, broken routines and recorded landmarks lengthen remembered years.

## Work and time

| Idea | Statement | Origin | Evidence |
|---|---|---|---|
| **Parkinson's law** | Work expands to fill the time available | C. N. Parkinson, The Economist, 19 Nov 1955 | Satire; mechanism supported (spaced deadlines help, Ariely and Wertenbroch 2002) |
| **Hofstadter's law** | Longer than you expect, even allowing for this law | Gödel, Escher, Bach, 1979 | A joke that matches the data |
| **Planning fallacy** | We underestimate our own plans | Kahneman and Tversky, 1979 | Solid (thesis study: about 34 days predicted, 56 actual) |
| **Outside view** | Forecast from similar past projects | Kahneman and Lovallo 1993; Flyvbjerg | Good, if the reference class is honest |
| **Zeigarnik effect** | Interrupted tasks recalled better | Zeigarnik, Lewin's lab, 1927 | Contested; the resumption urge (Ovsiankina 1928) is more robust |

- **Giving a date:** expect at the median ratio, commit at a high percentile, set milestones on the median track.
- **Curriculum story:** about 2 years estimated; similar teams 7 to 10 years, 40 % never finished; it took 8.
- **Open loops:** write the next action and its time; a specific plan quiets intrusive thoughts (Masicampo and Baumeister, 2011).

## Happiness and memory

- **Peak-end rule:** an episode is remembered by the average of its peak and its end; duration barely counts.
- **Cold-water study (1993):** 60 s at 14 °C vs the same plus 30 s slightly warmer; about two thirds chose to repeat the longer.
- **Colonoscopy trial (2003):** a gentler extended end made the procedure remembered as less unpleasant.
- **Limits:** strongest for short episodes; duration is not fully neglected (2022 meta-analysis); it describes memory, not experience.
- **Hedonic treadmill:** Brickman and Campbell, 1971; lottery and accident study, 1978 (22 winners, small).
- **Incomplete adaptation:** unemployment, disability, chronic pain, loneliness, long commutes.
- **Focusing illusion:** "Nothing in life is as important as you think it is while you are thinking about it." (Kahneman; California study 1998)
- **Impact bias:** we overpredict the intensity and duration of future feelings (Gilbert and Wilson; tenure study 1998).
- **Money:** life satisfaction and, for most people, happiness rise with log income (2023 adversarial collaboration).

## Perception and memory

| Law | Statement | Origin |
|---|---|---|
| **Weber** | Noticeable change is a fixed fraction of the base | E. H. Weber, De Tactu, 1834 |
| **Fechner** | Sensation grows with the log of intensity | G. T. Fechner, Elemente der Psychophysik, 1860 |
| **Stevens** | Felt magnitude is a power of intensity | S. S. Stevens, 1957 |
| **Forgetting curve** | Steep early loss, long slow tail | H. Ebbinghaus, 1885; replicated 2015 |
| **Spacing effect** | Spread study beats massed study | Ebbinghaus; Cepeda et al. 2006, 2008 |
| **Testing effect** | Recalling beats rereading | Roediger and Karpicke, 2006 |

- **Calculator problem:** USD 5 off USD 15 (68 % would drive) vs off USD 125 (29 %).
- **Decibels:** +10 dB is ten times the intensity and sounds about twice as loud ($10^{0.3}\approx2$).
- **SM-2 gaps:** 1, 6, then times 2.5 (15, 37.5, about 94 days).
- **Study rule:** ten minutes most days; answer out loud before flipping.

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Janet ratio | $L_a/L_b = b/a$ | l01 |
| Felt span | $S = k\ln(b/a)$ | l01 |
| Felt share and halfway | $f(a) = \ln(a/t_0)/\ln(T/t_0)$, $a_{1/2} = \sqrt{t_0T}$ | l01 |
| Outside-view estimate | $T_{adj} = T_{in}\times r_{ref}$ | l02 |
| Peak-end | $R \approx (P+E)/2$ | l03 |
| Weber | $\Delta I/I = k_W$ | l04 |
| Fechner | $S = k\ln(I/I_0)$ | l04 |
| Stevens | $S = kI^n$ | l04 |
| Forgetting | $R(t) = e^{-t/S}$ | l04 |

## Say it well

- **Janet:** "A year at ten is a tenth of your life, at fifty a fiftieth. The evidence is mostly about decades looking back, but novelty seems to stretch the years."
- **Parkinson:** "If we give this a month, it will take a month. Can we set a draft date in ten days?"
- **Planning fallacy:** "Our plan says six months; similar studies took nine to twelve. I would commit to twelve and aim for nine."
- **Peak-end:** "People remember the best moment and the ending, so let's finish on something strong."
- **Focusing illusion:** "Nothing is as important as you think it is while you are thinking about it."
- **Spacing:** "Little and often beats long and rare."
`;

export default cheatSheet;
