import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl23-two-process", en: "Two-process model of sleep", ar: "نموذج العمليتين للنوم", definition: md`Borbély (1982): sleepiness is set by sleep pressure (Process S) and the circadian body clock (Process C).`, lesson: "pl23-l01", category: "technical" },
  { id: "pl23-adenosine", en: "Adenosine", ar: "الأدينوسين", definition: md`A molecule that builds up in the brain during wakefulness and promotes sleep; caffeine blocks its receptors.`, lesson: "pl23-l01", category: "technical" },
  { id: "pl23-circadian", en: "Circadian rhythm", ar: "الإيقاع اليوماوي (الساعة البيولوجية)", definition: md`The roughly 24-hour cycle of the body clock, set mainly by morning light.`, lesson: "pl23-l01", category: "technical" },
  { id: "pl23-rem", en: "REM sleep", ar: "نوم حركة العين السريعة", definition: md`Sleep stage with rapid eye movements, vivid dreams and an active brain; dominant in the second half of the night (discovered 1953).`, lesson: "pl23-l01", category: "technical" },
  { id: "pl23-slow-wave", en: "Slow-wave (deep) sleep", ar: "النوم العميق (نوم الموجات البطيئة)", definition: md`The deepest non-REM stage, with large slow brain waves; concentrated in the first half of the night.`, lesson: "pl23-l01", category: "technical" },
  { id: "pl23-half-life", en: "Half-life", ar: "عمر النصف", definition: md`The time for the body to clear half of a substance; about 3 to 7 hours for caffeine in healthy adults.`, lesson: "pl23-l01", category: "technical" },
  { id: "pl23-social-jetlag", en: "Social jetlag", ar: "اضطراب الرحلات الاجتماعي", definition: md`The gap between sleep timing on workdays and free days (Roenneberg and colleagues, 2006).`, lesson: "pl23-l01", category: "technical" },
  { id: "pl23-cbt-i", en: "CBT for insomnia (CBT-I)", ar: "العلاج المعرفي السلوكي للأرق", definition: md`Structured non-drug treatment for chronic insomnia; the recommended first-line treatment.`, lesson: "pl23-l01", category: "technical" },
  // l02
  { id: "pl23-met", en: "MET (metabolic equivalent)", ar: "المكافئ الأيضي", definition: md`Unit of exercise intensity: 1 MET is the energy used at rest; brisk walking is about 4.`, lesson: "pl23-l02", category: "technical" },
  { id: "pl23-dose-response", en: "Dose-response relationship", ar: "علاقة الجرعة بالاستجابة", definition: md`How an effect changes with the amount of exposure; for exercise, steep at first and then flat.`, lesson: "pl23-l02", category: "technical" },
  { id: "pl23-crf", en: "Cardiorespiratory fitness", ar: "اللياقة القلبية التنفسية", definition: md`The capacity of heart, lungs and muscles to use oxygen during exercise; a strong predictor of mortality.`, lesson: "pl23-l02", category: "technical" },
  { id: "pl23-healthy-user", en: "Healthy-user bias", ar: "تحيز المستخدم الصحي", definition: md`People who adopt one healthy habit tend to have others, which inflates the apparent benefit of that habit in observational studies.`, lesson: "pl23-l02", category: "technical" },
  { id: "pl23-reverse-causation", en: "Reverse causation", ar: "السببية العكسية", definition: md`When the supposed outcome causes the exposure: illness makes people less active, not only the reverse.`, lesson: "pl23-l02", category: "technical" },
  // l03
  { id: "pl23-cohort", en: "Cohort study", ar: "دراسة الأتراب (الدراسة الأترابية)", definition: md`An observational study that measures habits in a group and follows it for years to see who develops disease.`, lesson: "pl23-l03", category: "technical" },
  { id: "pl23-rct", en: "Randomised controlled trial", ar: "تجربة معشاة مضبوطة", definition: md`An experiment in which chance decides who gets the intervention, so groups differ only by the intervention on average.`, lesson: "pl23-l03", category: "technical" },
  { id: "pl23-relative-risk", en: "Relative risk", ar: "الخطر النسبي", definition: md`Risk in the exposed group divided by risk in the unexposed group (RR = 1.18 means 18 % higher).`, lesson: "pl23-l03", category: "technical" },
  { id: "pl23-absolute-risk", en: "Absolute risk", ar: "الخطر المطلق", definition: md`The actual probability of an outcome, for example 5 in 100 over a lifetime.`, lesson: "pl23-l03", category: "technical" },
  { id: "pl23-nnt", en: "Number needed to treat (or harm)", ar: "العدد اللازم للعلاج (أو للضرر)", definition: md`How many people must receive an intervention (or exposure) for one extra person to benefit (or be harmed): $1/\text{absolute risk difference}$.`, lesson: "pl23-l03", category: "technical" },
  { id: "pl23-upf", en: "Ultra-processed food", ar: "الأغذية فائقة المعالجة", definition: md`Industrial formulations of refined ingredients and additives (NOVA group 4): soft drinks, packaged snacks, reconstituted meats.`, lesson: "pl23-l03", category: "technical" },
  // l04
  { id: "pl23-hpa", en: "HPA axis", ar: "محور الوطاء والغدة النخامية والكظرية", definition: md`Hypothalamus, pituitary and adrenal glands: the hormonal stress pathway that ends in cortisol.`, lesson: "pl23-l04", category: "technical" },
  { id: "pl23-cortisol", en: "Cortisol", ar: "الكورتيزول", definition: md`The main stress hormone of the slow system; mobilises energy and is normally switched off by negative feedback.`, lesson: "pl23-l04", category: "technical" },
  { id: "pl23-allostatic-load", en: "Allostatic load", ar: "الحمل التوازني (العبء التكيفي)", definition: md`Cumulative wear on the body from stress responses activated too often or for too long (McEwen and Stellar, 1993).`, lesson: "pl23-l04", category: "technical" },
  { id: "pl23-hrv", en: "Heart rate variability", ar: "تقلب معدل ضربات القلب", definition: md`Beat-to-beat variation in heart rate; higher at rest reflects stronger calming (parasympathetic) activity.`, lesson: "pl23-l04", category: "technical" },
  { id: "pl23-mbsr", en: "Mindfulness-based stress reduction (MBSR)", ar: "خفض التوتر القائم على اليقظة الذهنية", definition: md`Eight-week secular mindfulness course founded by Jon Kabat-Zinn in 1979.`, lesson: "pl23-l04", category: "technical" },
];

export default glossary;
