import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl05-pareto-principle", en: "Pareto principle (80/20 rule)", ar: "مبدأ باريتو (قاعدة 80/20)", definition: md`A small share of causes produces most of the effect; named by Juran after Pareto. 80/20 is a mnemonic, not a constant.`, lesson: "pl05-l01", category: "pm" },
  { id: "pl05-pareto-law", en: "Pareto's law", ar: "قانون باريتو", definition: md`Pareto's 1896 to 1897 finding that the number of people with income above x falls roughly as a power of x.`, lesson: "pl05-l01", category: "financial" },
  { id: "pl05-vital-few", en: "Vital few and trivial (useful) many", ar: "القلة الحيوية والكثرة المفيدة", definition: md`Juran's phrase for the few causes that carry most of the effect and the many that carry the rest.`, lesson: "pl05-l01", category: "pm" },
  { id: "pl05-power-law", en: "Power law", ar: "قانون القوة (التوزيع الأُسّي)", definition: md`A relationship where the probability of exceeding x falls as $x^{-\alpha}$: heavy-tailed, with a few very large values.`, lesson: "pl05-l01", category: "technical" },
  { id: "pl05-tail-index", en: "Tail index (alpha)", ar: "مؤشر الذيل (الأس ألفا)", definition: md`The exponent of a power law; the smaller it is, the more concentrated the total. Exact 80/20 is about 1.16.`, lesson: "pl05-l01", category: "technical" },
  { id: "pl05-pareto-chart", en: "Pareto chart", ar: "مخطط باريتو", definition: md`Bars of counts or impact by cause sorted descending, with a cumulative-percentage line.`, lesson: "pl05-l01", category: "pm" },
  { id: "pl05-zipf", en: "Zipf's law", ar: "قانون زيبف", definition: md`The item of rank r is roughly 1/r the size of the largest (word frequencies, city sizes).`, lesson: "pl05-l01", category: "technical" },
  { id: "pl05-pareto-efficiency", en: "Pareto efficiency", ar: "كفاءة باريتو (أمثلية باريتو)", definition: md`An allocation where no one can be made better off without making someone worse off. Not the same as the Pareto principle.`, lesson: "pl05-l01", category: "financial" },
  // l02
  { id: "pl05-opportunity-cost", en: "Opportunity cost", ar: "تكلفة الفرصة البديلة", definition: md`The value of the best alternative given up when making a choice.`, lesson: "pl05-l02", category: "financial" },
  { id: "pl05-comparative-advantage", en: "Comparative advantage", ar: "الميزة النسبية", definition: md`Producing something at a lower opportunity cost than others; the basis of gains from trade (Ricardo, 1817).`, lesson: "pl05-l02", category: "financial" },
  { id: "pl05-absolute-advantage", en: "Absolute advantage", ar: "الميزة المطلقة", definition: md`Producing something with fewer resources than others. Not enough on its own to decide who should do what.`, lesson: "pl05-l02", category: "financial" },
  { id: "pl05-marginal", en: "Marginal thinking", ar: "التفكير الحدّي", definition: md`Comparing the extra benefit and extra cost of one more unit rather than totals or averages.`, lesson: "pl05-l02", category: "financial" },
  { id: "pl05-diminishing-returns", en: "Diminishing returns", ar: "قانون تناقص الغلّة", definition: md`With other inputs fixed, each extra unit of one input adds less output than the previous one.`, lesson: "pl05-l02", category: "financial" },
  // l03
  { id: "pl05-perverse-incentive", en: "Perverse incentive", ar: "الحافز العكسي", definition: md`A reward that produces the opposite of what was intended, often by paying for evidence rather than outcomes.`, lesson: "pl05-l03", category: "pm" },
  { id: "pl05-goodhart", en: "Goodhart's law", ar: "قانون غودهارت", definition: md`A statistical regularity collapses once it is used as a target for control; when a measure becomes a target it ceases to be a good measure.`, lesson: "pl05-l03", category: "pm" },
  { id: "pl05-campbell", en: "Campbell's law", ar: "قانون كامبل", definition: md`The more a social indicator is used for decisions, the more it is corrupted and the more it distorts the process it monitors.`, lesson: "pl05-l03", category: "pm" },
  { id: "pl05-cobra-effect", en: "Cobra effect", ar: "تأثير الكوبرا", definition: md`An incentive to reduce a problem that rewards producing more of it (term by Horst Siebert, 2001).`, lesson: "pl05-l03", category: "pm" },
  // l04
  { id: "pl05-commons", en: "Tragedy of the commons", ar: "مأساة المشاعات (مأساة الموارد المشتركة)", definition: md`Overuse of an open, rival resource because each user gains fully from extra use but bears only a share of the damage.`, lesson: "pl05-l04", category: "institutional" },
  { id: "pl05-common-pool", en: "Common-pool resource", ar: "مورد مشترك الاستخدام", definition: md`A resource that is rival (use reduces what is left) and hard to exclude people from: fisheries, groundwater, peak grid capacity.`, lesson: "pl05-l04", category: "institutional" },
  { id: "pl05-ostrom-principles", en: "Ostrom's design principles", ar: "مبادئ أوستروم لإدارة الموارد المشتركة", definition: md`Eight institutional features of long-lived self-governed commons: boundaries, local rules, participation, monitoring, graduated sanctions, conflict resolution, recognition, nesting.`, lesson: "pl05-l04", category: "institutional" },
  { id: "pl05-jevons", en: "Jevons paradox", ar: "مفارقة جيفونز", definition: md`Efficiency gains that increase total consumption of a resource because the cheaper service is used much more (backfire).`, lesson: "pl05-l04", category: "technical" },
  { id: "pl05-rebound", en: "Rebound effect", ar: "الأثر الارتدادي", definition: md`The share of an expected efficiency saving lost to increased use: $R = 1 - \Delta E_{actual}/\Delta E_{expected}$.`, lesson: "pl05-l04", category: "technical" },
  { id: "pl05-gresham", en: "Gresham's law", ar: "قانون غريشام", definition: md`When two monies must be accepted at the same face value, the worse one circulates and the better one is hoarded: bad money drives out good.`, lesson: "pl05-l04", category: "financial" },
  { id: "pl05-lemons", en: "Market for lemons (adverse selection)", ar: "سوق الليمون (الاختيار العكسي)", definition: md`Akerlof (1970): when buyers cannot observe quality, good sellers withdraw and average quality falls.`, lesson: "pl05-l04", category: "financial" },
];

export default glossary;
