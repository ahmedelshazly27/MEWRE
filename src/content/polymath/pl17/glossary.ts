import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl17-place-value", en: "Place value", ar: "القيمة المكانية", definition: md`A number system in which a digit's value depends on its position; in base ten each place is worth ten times the one to its right.`, lesson: "pl17-l01", category: "technical" },
  { id: "pl17-zero", en: "Zero (placeholder and number)", ar: "الصفر", definition: md`First a mark for an empty place (Babylon), then a number with its own arithmetic rules (Brahmagupta, 628).`, lesson: "pl17-l01", category: "technical" },
  { id: "pl17-hindu-arabic-numerals", en: "Hindu-Arabic numerals", ar: "الأرقام الهندية العربية", definition: md`The ten digits with zero and place value, developed in India and transmitted through the Arabic-speaking world to Europe.`, lesson: "pl17-l01", category: "technical" },
  { id: "pl17-algorithm", en: "Algorithm", ar: "الخوارزمية", definition: md`A step-by-step procedure for solving a problem; the word comes from the Latin form of al-Khwarizmi's name.`, lesson: "pl17-l01", category: "technical" },
  { id: "pl17-algebra", en: "Algebra (al-jabr)", ar: "الجبر", definition: md`Solving for an unknown by writing a balance and transforming both sides equally; from al-Khwarizmi's al-jabr ("restoring").`, lesson: "pl17-l01", category: "technical" },
  { id: "pl17-muqabala", en: "Al-muqabala (balancing)", ar: "المقابلة", definition: md`Cancelling equal quantities on both sides of an equation; the second operation in al-Khwarizmi's title.`, lesson: "pl17-l01", category: "technical" },
  { id: "pl17-completing-square", en: "Completing the square", ar: "إكمال المربع", definition: md`Adding $(b/2)^2$ to both sides of $x^2 + bx = c$ so the left side becomes a perfect square.`, lesson: "pl17-l01", category: "technical" },
  // l02
  { id: "pl17-exponential-growth", en: "Exponential growth", ar: "النمو الأُسّي", definition: md`Growth by a fixed percentage per period, so the quantity doubles in equal steps of time.`, lesson: "pl17-l02", category: "technical" },
  { id: "pl17-compound-interest", en: "Compound interest", ar: "الفائدة المركبة", definition: md`Interest earned on past interest as well as on the original sum: $V = V_0(1+r)^n$.`, lesson: "pl17-l02", category: "financial" },
  { id: "pl17-doubling-time", en: "Doubling time (rule of 70)", ar: "زمن التضاعف (قاعدة السبعين)", definition: md`The time for a quantity growing at a fixed rate to double: about 70 divided by the percentage rate.`, lesson: "pl17-l02", category: "technical" },
  { id: "pl17-logarithm", en: "Logarithm", ar: "اللوغاريتم", definition: md`The inverse of a power: how many times you multiply the base to reach a number ($\log_{10} 1{,}000 = 3$).`, lesson: "pl17-l02", category: "technical" },
  { id: "pl17-logistic-curve", en: "Logistic curve (S-curve)", ar: "المنحنى اللوجستي", definition: md`Growth that starts exponential and slows towards a ceiling (Verhulst, 1838).`, lesson: "pl17-l02", category: "technical" },
  { id: "pl17-exponential-growth-bias", en: "Exponential growth bias", ar: "انحياز النمو الأُسّي", definition: md`The tendency to underestimate compound growth by thinking in straight lines.`, lesson: "pl17-l02", category: "technical" },
  // l03
  { id: "pl17-axiom", en: "Axiom", ar: "مُسلَّمة (بديهية)", definition: md`A starting statement accepted without proof, from which results are derived (as in Euclid's Elements).`, lesson: "pl17-l03", category: "technical" },
  { id: "pl17-proof", en: "Proof", ar: "برهان", definition: md`A chain of logical steps from axioms or proven results showing a statement holds in every case.`, lesson: "pl17-l03", category: "technical" },
  { id: "pl17-counterexample", en: "Counterexample", ar: "مثال مضاد", definition: md`A single case where a universal claim fails, which is enough to refute it.`, lesson: "pl17-l03", category: "technical" },
  { id: "pl17-limit", en: "Limit", ar: "النهاية (في التحليل)", definition: md`The value a sequence or sum gets arbitrarily close to; $1/2 + 1/4 + 1/8 + \dots$ has limit 1.`, lesson: "pl17-l03", category: "technical" },
  { id: "pl17-countable", en: "Countable and uncountable sets", ar: "المجموعات القابلة للعد وغير القابلة للعد", definition: md`A set is countable if it can be listed one by one (whole numbers, fractions); the real numbers are uncountable (Cantor).`, lesson: "pl17-l03", category: "technical" },
  { id: "pl17-incompleteness", en: "Incompleteness theorems", ar: "مبرهنتا عدم الاكتمال", definition: md`Gödel (1931): a consistent formal system strong enough for arithmetic has unprovable true statements and cannot prove its own consistency.`, lesson: "pl17-l03", category: "technical" },
  // l04
  { id: "pl17-mean-median", en: "Mean and median", ar: "الوسط الحسابي والوسيط", definition: md`The mean adds and divides; the median is the middle value of sorted data and resists extremes.`, lesson: "pl17-l04", category: "technical" },
  { id: "pl17-standard-deviation", en: "Standard deviation", ar: "الانحراف المعياري", definition: md`A measure of spread: roughly the typical distance of values from the mean.`, lesson: "pl17-l04", category: "technical" },
  { id: "pl17-normal-distribution", en: "Normal distribution", ar: "التوزيع الطبيعي", definition: md`The symmetric bell curve; about 68, 95 and 99.7 % of values lie within 1, 2 and 3 standard deviations.`, lesson: "pl17-l04", category: "technical" },
  { id: "pl17-margin-of-error", en: "Margin of error", ar: "هامش الخطأ", definition: md`The likely range of random sampling error; about $1/\sqrt{n}$ at 95 % for a percentage.`, lesson: "pl17-l04", category: "technical" },
  { id: "pl17-correlation", en: "Correlation coefficient", ar: "معامل الارتباط", definition: md`Pearson's $r$, from $-1$ to $+1$: how closely two variables follow a straight line. Not a measure of cause.`, lesson: "pl17-l04", category: "technical" },
  { id: "pl17-simpsons-paradox", en: "Simpson's paradox", ar: "مفارقة سيمبسون", definition: md`A trend present in every subgroup that reverses when the groups are combined, because they differ in size or difficulty.`, lesson: "pl17-l04", category: "technical" },
];

export default glossary;
