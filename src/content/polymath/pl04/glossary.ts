import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl04-janet-law", en: "Janet's law", ar: "قانون جانيه", definition: md`Paul Janet (1877): the felt length of a period is proportional to one's age, so a year feels like 1/age of a life. A model of remembered time, not a proven law.`, lesson: "pl04-l01", category: "technical" },
  { id: "pl04-log-time", en: "Logarithmic time (life clock)", ar: "الزمن اللوغاريتمي (ساعة العمر)", definition: md`The consequence of Janet's law: the felt length of a span is $k\ln(b/a)$, so equal ratios of age feel equally long.`, lesson: "pl04-l01", category: "technical" },
  { id: "pl04-prospective-time", en: "Prospective time judgement", ar: "التقدير الاستباقي للمدة", definition: md`Judging duration while it passes, knowing you will be asked; driven by attention to time.`, lesson: "pl04-l01", category: "technical" },
  { id: "pl04-retrospective-time", en: "Retrospective time judgement", ar: "التقدير الاسترجاعي للمدة", definition: md`Judging a past duration from memory; driven by how many distinct events were stored.`, lesson: "pl04-l01", category: "technical" },
  { id: "pl04-holiday-paradox", en: "Holiday paradox", ar: "مفارقة العطلة", definition: md`A novel holiday flies by while you are on it but feels long afterwards (Claudia Hammond, 2012).`, lesson: "pl04-l01", category: "technical" },
  { id: "pl04-reminiscence-bump", en: "Reminiscence bump", ar: "ذروة الذكريات (نتوء الاستذكار)", definition: md`The tendency of older adults to recall disproportionately many memories from roughly ages 10 to 30.`, lesson: "pl04-l01", category: "technical" },
  // l02
  { id: "pl04-parkinson-law", en: "Parkinson's law", ar: "قانون باركنسون", definition: md`"Work expands so as to fill the time available for its completion" (C. Northcote Parkinson, The Economist, 1955).`, lesson: "pl04-l02", category: "pm" },
  { id: "pl04-student-syndrome", en: "Student syndrome", ar: "متلازمة الطالب", definition: md`Starting work only when a deadline is close, so the buffer is wasted (Goldratt, 1997).`, lesson: "pl04-l02", category: "pm" },
  { id: "pl04-hofstadter-law", en: "Hofstadter's law", ar: "قانون هوفستادتر", definition: md`"It always takes longer than you expect, even when you take into account Hofstadter's Law" (Gödel, Escher, Bach, 1979).`, lesson: "pl04-l02", category: "pm" },
  { id: "pl04-planning-fallacy", en: "Planning fallacy", ar: "مغالطة التخطيط", definition: md`Underestimating the time, cost and risk of one's own plans despite knowing similar tasks overran (Kahneman and Tversky, 1979).`, lesson: "pl04-l02", category: "pm" },
  { id: "pl04-outside-view", en: "Outside view (reference-class forecasting)", ar: "النظرة الخارجية (التنبؤ بالفئة المرجعية)", definition: md`Forecasting from the actual outcomes of similar past projects rather than from the steps of the current plan.`, lesson: "pl04-l02", category: "pm" },
  { id: "pl04-zeigarnik", en: "Zeigarnik effect", ar: "تأثير زيغارنيك", definition: md`Bluma Zeigarnik (1927): interrupted tasks were recalled better than completed ones; replications are inconsistent.`, lesson: "pl04-l02", category: "technical" },
  { id: "pl04-ovsiankina", en: "Ovsiankina effect", ar: "تأثير أوفسيانكينا", definition: md`The tendency to resume interrupted tasks spontaneously (Maria Ovsiankina, 1928).`, lesson: "pl04-l02", category: "technical" },
  // l03
  { id: "pl04-peak-end", en: "Peak-end rule", ar: "قاعدة الذروة والنهاية", definition: md`An episode is remembered by the average of its most intense moment and its end (Kahneman and colleagues, 1993).`, lesson: "pl04-l03", category: "technical" },
  { id: "pl04-duration-neglect", en: "Duration neglect", ar: "إهمال المدة", definition: md`The small weight that an episode's length carries in how it is remembered.`, lesson: "pl04-l03", category: "technical" },
  { id: "pl04-two-selves", en: "Experiencing self and remembering self", ar: "الذات المعايِشة والذات المتذكِّرة", definition: md`Kahneman's distinction between the self that lives the moments and the self that keeps the story and makes choices.`, lesson: "pl04-l03", category: "technical" },
  { id: "pl04-hedonic-adaptation", en: "Hedonic adaptation (hedonic treadmill)", ar: "التكيّف اللذّي (المطحنة اللذّية)", definition: md`The fading of emotional reactions to lasting good or bad changes (Brickman and Campbell, 1971); often incomplete for unemployment and disability.`, lesson: "pl04-l03", category: "technical" },
  { id: "pl04-focusing-illusion", en: "Focusing illusion", ar: "وهم التركيز", definition: md`Overweighting whatever you are thinking about when judging happiness (Schkade and Kahneman, 1998).`, lesson: "pl04-l03", category: "technical" },
  { id: "pl04-impact-bias", en: "Impact bias (affective forecasting)", ar: "انحياز الأثر (التنبؤ الوجداني)", definition: md`Overestimating how strongly and how long future events will affect one's feelings (Gilbert and Wilson).`, lesson: "pl04-l03", category: "technical" },
  // l04
  { id: "pl04-weber-law", en: "Weber's law", ar: "قانون فيبر", definition: md`The just-noticeable difference is a constant fraction of the stimulus: $\Delta I/I = k_W$ (Weber, 1834).`, lesson: "pl04-l04", category: "technical" },
  { id: "pl04-fechner-law", en: "Fechner's law (Weber-Fechner law)", ar: "قانون فيبر-فخنر", definition: md`Sensation grows with the logarithm of stimulus intensity: $S = k\ln(I/I_0)$ (Fechner, 1860).`, lesson: "pl04-l04", category: "technical" },
  { id: "pl04-stevens-law", en: "Stevens's power law", ar: "قانون ستيفنز الأسّي", definition: md`Felt magnitude is a power of intensity, $S = kI^n$, from direct magnitude estimation (Stevens, 1957).`, lesson: "pl04-l04", category: "technical" },
  { id: "pl04-forgetting-curve", en: "Forgetting curve", ar: "منحنى النسيان (إبنغهاوس)", definition: md`The steep early and slow later decline of memory for new material, first measured by Ebbinghaus (1885).`, lesson: "pl04-l04", category: "technical" },
  { id: "pl04-spacing-effect", en: "Spacing effect (spaced repetition)", ar: "أثر التباعد (التكرار المتباعد)", definition: md`Better long-term retention from study spread out in time than from the same study massed together.`, lesson: "pl04-l04", category: "technical" },
  { id: "pl04-testing-effect", en: "Testing effect (retrieval practice)", ar: "أثر الاختبار (التدرّب على الاسترجاع)", definition: md`Recalling information strengthens memory more than rereading it (Roediger and Karpicke, 2006).`, lesson: "pl04-l04", category: "technical" },
];

export default glossary;
