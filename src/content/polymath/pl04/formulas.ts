import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl04-janet-ratio",
    name: "Janet's law (proportional form)",
    tex: String.raw`\frac{L_a}{L_b} = \frac{b}{a}`,
    vars: [
      { sym: "L_a", meaning: "Felt length of one calendar year when you are a years old", unit: "arbitrary (felt units)" },
      { sym: "L_b", meaning: "Felt length of one calendar year at age b", unit: "arbitrary (felt units)" },
      { sym: "a, b", meaning: "Ages being compared", unit: "years" },
    ],
    explanation: md`Paul Janet's 1877 claim: a period feels as long as the fraction of your life it represents, so a year feels like $1/a$ of a life. A year at 10 feels five times as long as a year at 50. It is a model of how the past is felt in retrospect, not a measured law.`,
    lesson: "pl04-l01",
  },
  {
    id: "pl04-janet-log",
    name: "Logarithmic consequence of Janet's law",
    tex: String.raw`S(a \to b) = k \ln\frac{b}{a}`,
    vars: [
      { sym: "S(a \\to b)", meaning: "Felt length of the span of life from age a to age b", unit: "arbitrary (felt units)" },
      { sym: "k", meaning: "Scale constant", unit: "felt units" },
      { sym: "a, b", meaning: "Start and end ages of the span", unit: "years" },
    ],
    explanation: md`If the felt rate is proportional to $1/t$, adding it up from $a$ to $b$ gives $k\ln(b/a)$: only the **ratio** of the ages matters. 5 to 10, 20 to 40 and 40 to 80 all feel equally long ($k\ln 2$ each). The same mathematics as Fechner's law in lesson 4.`,
    lesson: "pl04-l01",
  },
  {
    id: "pl04-perceived-share",
    name: "Felt share of a life already lived (log model)",
    tex: String.raw`f(a) = \frac{\ln(a/t_0)}{\ln(T/t_0)}, \qquad a_{1/2} = \sqrt{t_0\,T}`,
    vars: [
      { sym: "f(a)", meaning: "Share of the felt life that has passed by age a", unit: "fraction" },
      { sym: "t_0", meaning: "Age at which the felt clock starts (earliest lasting memories, about 3)", unit: "years" },
      { sym: "T", meaning: "Assumed lifespan", unit: "years" },
      { sym: "a_{1/2}", meaning: "Felt halfway point: the geometric mean of start and end", unit: "years" },
    ],
    explanation: md`A model, not a measurement. The log model cannot start at birth ($\ln 0$ diverges), so you must pick $t_0$, and the answer is very sensitive to it: with $t_0 = 3$ and $T = 80$ the felt halfway point is about 15.5 years; with $t_0 = 1$ it is about 8.9. Use it to make an idea vivid, never as a fact about your life.`,
    lesson: "pl04-l01",
  },
  {
    id: "pl04-reference-class",
    name: "Reference-class adjustment of an estimate",
    tex: String.raw`T_{adj} = T_{in}\times r_{ref}`,
    vars: [
      { sym: "T_{adj}", meaning: "Outside-view estimate", unit: "time (months, weeks)" },
      { sym: "T_{in}", meaning: "Inside-view estimate (your plan)", unit: "time" },
      { sym: "r_{ref}", meaning: "Actual-to-planned ratio in similar past projects (median, or P80 for a safe commitment)", unit: "ratio" },
    ],
    explanation: md`The practical cure for the planning fallacy (Kahneman and Tversky; Flyvbjerg): find similar past projects, take their ratio of actual to planned duration, and scale your plan. Use the median ratio for the expected date and a high percentile (P80) for the date you promise.`,
    lesson: "pl04-l02",
  },
  {
    id: "pl04-peak-end",
    name: "Peak-end approximation of a remembered episode",
    tex: String.raw`R \approx \frac{P + E}{2}`,
    vars: [
      { sym: "R", meaning: "Remembered (retrospective) rating of the whole episode", unit: "rating scale" },
      { sym: "P", meaning: "Most intense moment (peak)", unit: "rating scale" },
      { sym: "E", meaning: "Intensity at the end", unit: "rating scale" },
    ],
    explanation: md`Kahneman's summary of the cold-water and colonoscopy studies: memory of a short episode is predicted well by the average of its peak and its end, while its **duration** has little weight. A rule of thumb for short, intense episodes; long and varied experiences are remembered in more complex ways.`,
    lesson: "pl04-l03",
  },
  {
    id: "pl04-weber",
    name: "Weber's law",
    tex: String.raw`\frac{\Delta I}{I} = k_W`,
    vars: [
      { sym: "\\Delta I", meaning: "Just-noticeable difference (smallest change you can detect)", unit: "same as I" },
      { sym: "I", meaning: "Baseline stimulus intensity (weight, brightness, price...)", unit: "stimulus units" },
      { sym: "k_W", meaning: "Weber fraction, constant for a given sense and task", unit: "dimensionless" },
    ],
    explanation: md`The smallest change you notice is a fixed **fraction** of what you started with. With an illustrative $k_W = 0.02$, you notice 20 g added to 1 kg but need 200 g added to 10 kg. Holds well in the middle range of a sense and fails near the threshold of detection.`,
    lesson: "pl04-l04",
  },
  {
    id: "pl04-fechner",
    name: "Fechner's law",
    tex: String.raw`S = k \ln\frac{I}{I_0}`,
    vars: [
      { sym: "S", meaning: "Felt magnitude of the sensation", unit: "arbitrary" },
      { sym: "k", meaning: "Constant for the sense", unit: "arbitrary" },
      { sym: "I", meaning: "Stimulus intensity", unit: "stimulus units" },
      { sym: "I_0", meaning: "Threshold intensity (just detectable)", unit: "stimulus units" },
    ],
    explanation: md`Fechner (1860) added up Weber's just-noticeable steps and got a logarithm: equal **ratios** of stimulus feel like equal **steps** of sensation. Every doubling adds the same $k\ln 2$. Decibels and star magnitudes are built on this idea.`,
    lesson: "pl04-l04",
  },
  {
    id: "pl04-stevens",
    name: "Stevens's power law",
    tex: String.raw`S = k\, I^{\,n}`,
    vars: [
      { sym: "S", meaning: "Felt magnitude, from direct magnitude estimation", unit: "arbitrary" },
      { sym: "I", meaning: "Stimulus intensity", unit: "stimulus units" },
      { sym: "n", meaning: "Exponent for the sense: below 1 compresses (brightness about 0.33), above 1 expands (electric shock about 3.5)", unit: "dimensionless" },
    ],
    explanation: md`Stevens (1957) asked people to give numbers to sensations directly and found power functions, not logarithms. Loudness grows roughly as intensity to the power 0.3, so 10 dB (ten times the intensity) sounds about twice as loud: $10^{0.3}\approx 2.0$.`,
    lesson: "pl04-l04",
  },
  {
    id: "pl04-forgetting",
    name: "Forgetting curve (simple exponential model)",
    tex: String.raw`R(t) = e^{-t/S}`,
    vars: [
      { sym: "R(t)", meaning: "Probability of recalling an item after time t", unit: "fraction" },
      { sym: "t", meaning: "Time since the last study or retrieval", unit: "days" },
      { sym: "S", meaning: "Memory stability: grows with each well-timed retrieval", unit: "days" },
    ],
    explanation: md`A common simplification used by spaced-repetition software. Ebbinghaus's own data (1885) are fitted better by a power or logarithmic curve (fast early loss, long slow tail). The useful point survives either form: each successful retrieval raises $S$, so the next review can wait longer.`,
    lesson: "pl04-l04",
  },
];

export default formulas;
