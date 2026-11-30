import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl08-experimental-method", en: "Experimental method (i'tibar)", ar: "المنهج التجريبي (الاعتبار)", definition: md`Testing a claim by controlled, repeatable observation, as Ibn al-Haytham did in the Book of Optics (Kitab al-Manazir, Cairo, c. 1011 to 1021).`, lesson: "pl08-l01", category: "technical" },
  { id: "pl08-falsifiability", en: "Falsifiability", ar: "قابلية التكذيب (قابلية الدحض)", definition: md`Popper's criterion: a claim is scientific only if some possible observation could show it false.`, lesson: "pl08-l01", category: "technical" },
  { id: "pl08-demarcation", en: "Demarcation problem", ar: "مشكلة التمييز بين العلم واللاعلم", definition: md`The question of what separates science from non-science; Popper's answer was falsifiability.`, lesson: "pl08-l01", category: "technical" },
  { id: "pl08-auxiliary", en: "Auxiliary assumption", ar: "فرضية مساعدة", definition: md`An assumption (about instruments, samples, conditions) that a test relies on alongside the hypothesis; central to the Duhem-Quine problem.`, lesson: "pl08-l01", category: "technical" },
  { id: "pl08-paradigm-shift", en: "Paradigm shift", ar: "تحول النموذج الإرشادي (تحول البراديغم)", definition: md`Kuhn's term for the replacement of one scientific framework by another after anomalies and crisis (1962).`, lesson: "pl08-l01", category: "technical" },
  // l02
  { id: "pl08-confounder", en: "Confounder", ar: "متغير مُربك (عامل مشوّش)", definition: md`A variable that affects both the supposed cause and the effect, creating a misleading association.`, lesson: "pl08-l02", category: "technical" },
  { id: "pl08-reverse-causation", en: "Reverse causation", ar: "السببية العكسية", definition: md`The effect actually causes the supposed cause (illness reduces coffee drinking, making coffee look protective).`, lesson: "pl08-l02", category: "technical" },
  { id: "pl08-simpsons-paradox", en: "Simpson's paradox", ar: "مفارقة سمبسون", definition: md`A trend in every subgroup reverses when the data are pooled, because groups are weighted differently.`, lesson: "pl08-l02", category: "technical" },
  { id: "pl08-rct", en: "Randomised controlled trial (RCT)", ar: "تجربة عشوائية مضبوطة", definition: md`An experiment in which participants are assigned to groups at random, so that confounders balance out on average.`, lesson: "pl08-l02", category: "technical" },
  { id: "pl08-replication-crisis", en: "Replication crisis", ar: "أزمة قابلية التكرار (أزمة إعادة الإنتاج)", definition: md`The finding, from about 2011, that many published results fail when repeated, for example 36% of 100 psychology replications in 2015.`, lesson: "pl08-l02", category: "technical" },
  { id: "pl08-p-hacking", en: "P-hacking", ar: "التلاعب بالقيمة الاحتمالية", definition: md`Trying many analyses, subgroups or stopping points and reporting the one that reaches statistical significance.`, lesson: "pl08-l02", category: "technical" },
  { id: "pl08-publication-bias", en: "Publication bias", ar: "تحيز النشر", definition: md`The tendency for positive, significant results to be published more often than null results, distorting the literature.`, lesson: "pl08-l02", category: "technical" },
  { id: "pl08-preregistration", en: "Pre-registration", ar: "التسجيل المسبق للدراسة", definition: md`Publicly recording hypotheses and analysis plans before collecting data, to close off flexible analysis.`, lesson: "pl08-l02", category: "technical" },
  // l03
  { id: "pl08-occams-razor", en: "Occam's razor", ar: "شفرة أوكام", definition: md`Among explanations that fit the evidence equally well, prefer the one with fewer assumptions.`, lesson: "pl08-l03", category: "technical" },
  { id: "pl08-hitchens-razor", en: "Hitchens's razor", ar: "شفرة هيتشنز", definition: md`What can be asserted without evidence can be dismissed without evidence.`, lesson: "pl08-l03", category: "technical" },
  { id: "pl08-burden-of-proof", en: "Burden of proof", ar: "عبء الإثبات", definition: md`The obligation of the person making a claim to provide evidence for it.`, lesson: "pl08-l03", category: "contractual" },
  { id: "pl08-sagan-standard", en: "Sagan standard", ar: "معيار ساغان", definition: md`Extraordinary claims require extraordinary evidence; formally, a low prior needs a high likelihood ratio.`, lesson: "pl08-l03", category: "technical" },
  { id: "pl08-likelihood-ratio", en: "Likelihood ratio", ar: "نسبة الأرجحية", definition: md`How much more likely the evidence is if the claim is true than if it is false; multiplies the prior odds.`, lesson: "pl08-l03", category: "technical" },
  { id: "pl08-brandolini", en: "Brandolini's law", ar: "قانون براندوليني (مبدأ عدم تماثل الهراء)", definition: md`Refuting nonsense takes an order of magnitude more energy than producing it (Alberto Brandolini, 2013).`, lesson: "pl08-l03", category: "technical" },
  { id: "pl08-sturgeon", en: "Sturgeon's law", ar: "قانون ستيرجن", definition: md`Ninety percent of everything is crud; judge a field by its best work.`, lesson: "pl08-l03", category: "technical" },
  // l04
  { id: "pl08-steelman", en: "Steelmanning", ar: "تقوية حجة الخصم (عكس رجل القش)", definition: md`Restating the strongest version of an opposing view before answering it.`, lesson: "pl08-l04", category: "pm" },
  { id: "pl08-strawman", en: "Straw man", ar: "مغالطة رجل القش", definition: md`Attacking a weakened or distorted version of an opponent's position.`, lesson: "pl08-l04", category: "pm" },
  { id: "pl08-ad-hominem", en: "Ad hominem", ar: "مغالطة الشخصنة", definition: md`Attacking the person instead of the argument.`, lesson: "pl08-l04", category: "pm" },
  { id: "pl08-false-dilemma", en: "False dilemma", ar: "مغالطة المعضلة الزائفة (إما هذا أو ذاك)", definition: md`Presenting two options as the only ones when others exist.`, lesson: "pl08-l04", category: "pm" },
  { id: "pl08-motte-bailey", en: "Motte-and-bailey", ar: "مغالطة الحصن والفناء", definition: md`Defending a bold claim by retreating to a modest one when challenged (Shackel, 2005).`, lesson: "pl08-l04", category: "pm" },
];

export default glossary;
