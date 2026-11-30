import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl03-system-1-2", en: "System 1 and System 2", ar: "النظام الأول والنظام الثاني (التفكير السريع والتفكير البطيء)", definition: md`Fast, automatic intuition (System 1) versus slow, effortful reasoning (System 2). Labels from Stanovich and West (2000), popularised by Kahneman (2011); a metaphor, not two brain regions.`, lesson: "pl03-l01", category: "technical" },
  { id: "pl03-heuristic", en: "Heuristic", ar: "الاستدلال الإرشادي (الطريق المختصر في التفكير)", definition: md`A mental shortcut that answers a hard question by substituting an easier one; usually good enough, sometimes systematically wrong.`, lesson: "pl03-l01", category: "technical" },
  { id: "pl03-cognitive-bias", en: "Cognitive bias", ar: "التحيز المعرفي", definition: md`A systematic, predictable deviation of judgement from a normative standard, often produced by a heuristic used outside the conditions where it works.`, lesson: "pl03-l01", category: "technical" },
  { id: "pl03-wysiati", en: "WYSIATI (what you see is all there is)", ar: "ما تراه هو كل ما هناك", definition: md`Kahneman's phrase for System 1's habit of building a confident story from the information at hand without asking what is missing.`, lesson: "pl03-l01", category: "technical" },
  { id: "pl03-anchoring", en: "Anchoring", ar: "تأثير الارتساء (المرساة)", definition: md`Estimates are pulled towards a number seen first, even an irrelevant one (Tversky and Kahneman, 1974).`, lesson: "pl03-l01", category: "technical" },
  { id: "pl03-availability", en: "Availability heuristic", ar: "استدلال الإتاحة (سهولة الاستحضار)", definition: md`Judging frequency or likelihood by how easily examples come to mind (Tversky and Kahneman, 1973).`, lesson: "pl03-l01", category: "technical" },
  // l02
  { id: "pl03-prospect-theory", en: "Prospect theory", ar: "نظرية الاحتمالات (نظرية التوقع)", definition: md`Kahneman and Tversky's (1979) descriptive theory of risky choice: gains and losses from a reference point, diminishing sensitivity, loss aversion and probability weighting.`, lesson: "pl03-l02", category: "financial" },
  { id: "pl03-reference-point", en: "Reference point", ar: "النقطة المرجعية", definition: md`The level (status quo, expectation, target) from which outcomes are coded as gains or losses.`, lesson: "pl03-l02", category: "financial" },
  { id: "pl03-loss-aversion", en: "Loss aversion", ar: "النفور من الخسارة", definition: md`Losses weigh more than equal gains; Tversky and Kahneman (1992) estimated $\lambda \approx 2.25$, later studies typically near 2 with wide variation.`, lesson: "pl03-l02", category: "financial" },
  { id: "pl03-framing", en: "Framing effect", ar: "تأثير التأطير", definition: md`Equivalent descriptions of the same options (saved vs die, lean vs fat) lead to different choices (Tversky and Kahneman, 1981).`, lesson: "pl03-l02", category: "technical" },
  { id: "pl03-sunk-cost", en: "Sunk cost fallacy", ar: "مغالطة التكلفة الغارقة", definition: md`Letting spent, unrecoverable costs influence a decision that should depend only on future costs and benefits.`, lesson: "pl03-l02", category: "financial" },
  { id: "pl03-escalation", en: "Escalation of commitment", ar: "تصاعد الالتزام", definition: md`Continuing to invest in a failing course of action to justify earlier decisions (Staw, 1976); the organisational form of the sunk cost fallacy.`, lesson: "pl03-l02", category: "pm" },
  // l03
  { id: "pl03-confirmation-bias", en: "Confirmation bias", ar: "التحيز التأكيدي", definition: md`Seeking, interpreting and remembering information so that it confirms existing beliefs (Wason, 1960; Nickerson, 1998).`, lesson: "pl03-l03", category: "technical" },
  { id: "pl03-hindsight-bias", en: "Hindsight bias", ar: "انحياز الإدراك المتأخر (وهم المعرفة المسبقة)", definition: md`After an outcome is known, overestimating how predictable it was (Fischhoff, 1975).`, lesson: "pl03-l03", category: "technical" },
  { id: "pl03-outcome-bias", en: "Outcome bias", ar: "تحيز النتيجة", definition: md`Judging the quality of a decision by its result rather than by the information and reasoning available when it was made.`, lesson: "pl03-l03", category: "pm" },
  { id: "pl03-fae", en: "Fundamental attribution error", ar: "خطأ الإسناد الأساسي", definition: md`Over-explaining others' behaviour by character and under-weighting the situation (Ross, 1977); also called correspondence bias.`, lesson: "pl03-l03", category: "technical" },
  { id: "pl03-dunning-kruger", en: "Dunning-Kruger effect", ar: "تأثير دانينغ-كروغر", definition: md`In Kruger and Dunning (1999) low performers overestimated their relative rank most; much of the pattern is explained by regression to the mean and a better-than-average shift.`, lesson: "pl03-l03", category: "technical" },
  { id: "pl03-regression-mean", en: "Regression to the mean", ar: "الانحدار نحو المتوسط", definition: md`When two measures are imperfectly correlated, extreme values on one are paired with less extreme values on the other; it produces apparent effects that are only statistics.`, lesson: "pl03-l03", category: "technical" },
  // l04
  { id: "pl03-halo-effect", en: "Halo effect", ar: "تأثير الهالة", definition: md`One salient positive trait raises judgements of unrelated traits (Thorndike, 1920). The negative version is sometimes called the horns effect.`, lesson: "pl03-l04", category: "technical" },
  { id: "pl03-ikea-effect", en: "IKEA effect", ar: "تأثير إيكيا", definition: md`Valuing things more because you built them yourself, provided you completed them (Norton, Mochon and Ariely, 2012).`, lesson: "pl03-l04", category: "technical" },
  { id: "pl03-endowment-effect", en: "Endowment effect", ar: "تأثير الملكية (أثر الحيازة)", definition: md`Demanding more to give up something you own than you would pay to acquire it (Thaler, 1980; Kahneman, Knetsch and Thaler, 1990).`, lesson: "pl03-l04", category: "financial" },
  { id: "pl03-premortem", en: "Premortem", ar: "تحليل ما قبل الفشل", definition: md`Imagining that a project has already failed and listing why, before committing to it (Klein, 2007).`, lesson: "pl03-l04", category: "pm" },
  { id: "pl03-outside-view", en: "Outside view (reference class forecasting)", ar: "النظرة الخارجية (التنبؤ بالفئة المرجعية)", definition: md`Forecasting from the actual results of similar past cases before adjusting for the specifics of your own (Kahneman and Lovallo, 1993).`, lesson: "pl03-l04", category: "pm" },
];

export default glossary;
