import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl02-base-rate", en: "Base rate", ar: "المعدل الأساسي (نسبة الانتشار)", definition: md`How common something is in the relevant population before considering specific evidence.`, lesson: "pl02-l01", category: "technical" },
  { id: "pl02-bayes-theorem", en: "Bayes' theorem", ar: "مبرهنة بايز", definition: md`The rule for updating a probability on evidence: posterior odds equal prior odds times the likelihood ratio.`, lesson: "pl02-l01", category: "technical" },
  { id: "pl02-prior-posterior", en: "Prior and posterior probability", ar: "الاحتمال القبلي والاحتمال البعدي", definition: md`The probability before seeing the evidence (prior) and after updating on it (posterior).`, lesson: "pl02-l01", category: "technical" },
  { id: "pl02-likelihood-ratio", en: "Likelihood ratio", ar: "نسبة الأرجحية", definition: md`How many times more likely the evidence is if the hypothesis is true than if it is false; the strength of the evidence.`, lesson: "pl02-l01", category: "technical" },
  { id: "pl02-false-positive", en: "False positive (false alarm)", ar: "نتيجة إيجابية كاذبة (إنذار كاذب)", definition: md`A test or flag that fires when the condition is absent. With a low base rate, false positives can outnumber true ones.`, lesson: "pl02-l01", category: "technical" },
  { id: "pl02-base-rate-neglect", en: "Base-rate neglect", ar: "إهمال المعدل الأساسي", definition: md`Judging by how well evidence fits a story while ignoring how rare the story is (Kahneman and Tversky, 1973).`, lesson: "pl02-l01", category: "technical" },
  { id: "pl02-natural-frequencies", en: "Natural frequencies", ar: "التكرارات الطبيعية (العدّ من ألف حالة)", definition: md`Probabilities stated as counts out of a concrete group, such as 19 out of 1,000; much easier to reason with (Gigerenzer and Hoffrage, 1995).`, lesson: "pl02-l01", category: "technical" },
  { id: "pl02-prosecutors-fallacy", en: "Prosecutor's fallacy", ar: "مغالطة المدعي العام", definition: md`Confusing the probability of the evidence given innocence with the probability of innocence given the evidence.`, lesson: "pl02-l01", category: "technical" },
  // l02
  { id: "pl02-expected-value", en: "Expected value", ar: "القيمة المتوقعة", definition: md`The probability-weighted average of the outcomes of a decision.`, lesson: "pl02-l02", category: "financial" },
  { id: "pl02-expected-utility", en: "Expected utility", ar: "المنفعة المتوقعة", definition: md`The probability-weighted average of the value (utility) of outcomes to the decision maker, which grows more slowly than money.`, lesson: "pl02-l02", category: "financial" },
  { id: "pl02-st-petersburg", en: "St Petersburg paradox", ar: "مفارقة سانت بطرسبرغ", definition: md`A coin game with infinite expected value that nobody would pay much to play; resolved by Daniel Bernoulli (1738) with diminishing utility.`, lesson: "pl02-l02", category: "financial" },
  { id: "pl02-value-of-information", en: "Value of information", ar: "قيمة المعلومات", definition: md`The expected improvement in a decision from learning more before choosing; zero if no result would change the choice.`, lesson: "pl02-l02", category: "pm" },
  { id: "pl02-kelly-criterion", en: "Kelly criterion", ar: "معيار كيلي", definition: md`For repeated bets with known odds, stake the fraction p minus q over b of capital to maximise long-run growth (Kelly, 1956).`, lesson: "pl02-l02", category: "financial" },
  // l03
  { id: "pl02-law-of-large-numbers", en: "Law of large numbers", ar: "قانون الأعداد الكبيرة", definition: md`The average of many independent trials converges to the expected value (Jacob Bernoulli, 1713).`, lesson: "pl02-l03", category: "technical" },
  { id: "pl02-law-of-small-numbers", en: "Law of small numbers", ar: "قانون الأعداد الصغيرة", definition: md`The mistaken belief that small samples closely resemble the population (Tversky and Kahneman, 1971).`, lesson: "pl02-l03", category: "technical" },
  { id: "pl02-gamblers-fallacy", en: "Gambler's fallacy", ar: "مغالطة المقامر", definition: md`Believing that an independent random event is due after a streak of the opposite outcome.`, lesson: "pl02-l03", category: "technical" },
  { id: "pl02-regression-to-mean", en: "Regression to the mean", ar: "الانحدار نحو المتوسط", definition: md`Extreme measurements tend to be followed by ones closer to the average, because part of the extreme was luck (Galton, 1886).`, lesson: "pl02-l03", category: "technical" },
  { id: "pl02-survivorship-bias", en: "Survivorship bias", ar: "انحياز النجاة (تحيّز البقاء)", definition: md`Drawing conclusions only from cases that survived a selection process, ignoring the invisible failures.`, lesson: "pl02-l03", category: "technical" },
  // l04
  { id: "pl02-fat-tails", en: "Fat tails", ar: "الذيول السميكة", definition: md`A distribution in which extreme values are far more likely than under a normal distribution, so rare events dominate totals.`, lesson: "pl02-l04", category: "technical" },
  { id: "pl02-black-swan", en: "Black swan", ar: "البجعة السوداء", definition: md`Taleb's term for a rare, high-impact event that is explained as predictable only after it happens.`, lesson: "pl02-l04", category: "technical" },
  { id: "pl02-lindy-effect", en: "Lindy effect", ar: "تأثير ليندي", definition: md`For non-perishable things, expected remaining life grows with age so far.`, lesson: "pl02-l04", category: "technical" },
  { id: "pl02-ergodicity", en: "Ergodicity", ar: "الإرغوديّة (تطابق متوسط المجموعة مع متوسط الزمن)", definition: md`The property that the average across many individuals equals the average over time for one; multiplicative gambles with ruin lack it.`, lesson: "pl02-l04", category: "technical" },
  { id: "pl02-risk-of-ruin", en: "Risk of ruin", ar: "خطر الإفلاس (خطر الخسارة الكاملة)", definition: md`The chance of losing so much that you cannot continue; a reason to avoid bets whose average looks good.`, lesson: "pl02-l04", category: "financial" },
  { id: "pl02-power-law", en: "Power law", ar: "قانون القوة", definition: md`A relationship in which the probability of a value falls off as a power of its size, giving fat tails (for example wealth, city sizes).`, lesson: "pl02-l04", category: "technical" },
];

export default glossary;
