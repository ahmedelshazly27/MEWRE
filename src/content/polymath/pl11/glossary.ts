import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl11-story-first", en: "Story first, name second", ar: "القصة أولاً ثم الاسم", definition: md`Lead with a concrete case or puzzle, explain the mechanism plainly, then (optionally) give the idea's name, its relevance and its limit.`, lesson: "pl11-l01", category: "pm" },
  { id: "pl11-curse-of-knowledge", en: "Curse of knowledge", ar: "لعنة المعرفة", definition: md`The difficulty of imagining not knowing what you know, which makes experts explain too little and too abstractly (Camerer, Loewenstein and Weber, 1989).`, lesson: "pl11-l01", category: "technical" },
  { id: "pl11-cooperative-principle", en: "Cooperative principle (Grice)", ar: "مبدأ التعاون في المحادثة (غرايس)", definition: md`The assumption that conversational partners cooperate, so listeners infer meaning from what you choose to say.`, lesson: "pl11-l01", category: "technical" },
  { id: "pl11-grice-maxims", en: "Grice's maxims", ar: "قواعد غرايس للمحادثة", definition: md`Quantity (as much as needed, no more), quality (what you have evidence for), relation (relevant), manner (clear and ordered). Grice, 1975.`, lesson: "pl11-l01", category: "technical" },
  { id: "pl11-narrative-transportation", en: "Narrative transportation", ar: "الانتقال السردي (الاستغراق في القصة)", definition: md`Absorption in a story that reduces counter-arguing and shifts beliefs toward the story (Green and Brock, 2000).`, lesson: "pl11-l01", category: "technical" },
  { id: "pl11-concreteness-effect", en: "Concreteness effect", ar: "أثر المحسوسية", definition: md`Concrete, picturable material is understood and remembered better than abstract material.`, lesson: "pl11-l01", category: "technical" },
  { id: "pl11-dual-coding", en: "Dual coding theory", ar: "نظرية الترميز المزدوج", definition: md`Paivio's (1971) account that concrete words are stored both verbally and as images, giving two routes to recall.`, lesson: "pl11-l01", category: "technical" },
  { id: "pl11-information-gap", en: "Information-gap theory of curiosity", ar: "نظرية فجوة المعلومات في الفضول", definition: md`Curiosity arises from a noticed, closable gap between what one knows and wants to know (Loewenstein, 1994).`, lesson: "pl11-l01", category: "technical" },
  // l02
  { id: "pl11-law-of-instrument", en: "Law of the instrument (Maslow's hammer)", ar: "قانون الأداة (مطرقة ماسلو)", definition: md`Over-reliance on a familiar tool or model: if all you have is a hammer, everything looks like a nail (Kaplan, 1964; Maslow, 1966).`, lesson: "pl11-l02", category: "technical" },
  { id: "pl11-all-models-wrong", en: "All models are wrong, but some are useful", ar: "كل النماذج خاطئة لكن بعضها مفيد", definition: md`George Box's principle: models simplify by design, so judge them by usefulness here and know where they break.`, lesson: "pl11-l02", category: "technical" },
  { id: "pl11-fox-hedgehog", en: "Fox and hedgehog", ar: "الثعلب والقنفذ", definition: md`Thinking styles: many models and updating (fox) vs one big theory (hedgehog). Tetlock (2005) found foxes forecast better.`, lesson: "pl11-l02", category: "technical" },
  { id: "pl11-latticework", en: "Latticework of mental models", ar: "شبكة النماذج الذهنية", definition: md`Munger's idea (1994) of hanging experience on big models from many disciplines, so the situation, not habit, picks the model.`, lesson: "pl11-l02", category: "technical" },
  { id: "pl11-model-combination", en: "Model combination", ar: "الجمع بين النماذج", definition: md`Using two ideas whose mechanisms interlock, for example Pareto (what matters) with Parkinson (why the rest eats your time).`, lesson: "pl11-l02", category: "pm" },
  { id: "pl11-timebox", en: "Timebox", ar: "تحديد سقف زمني للمهمة", definition: md`A fixed time limit given to a task in advance, the practical answer to Parkinson's law.`, lesson: "pl11-l02", category: "pm" },
  { id: "pl11-brooks-law", en: "Brooks's law", ar: "قانون بروكس", definition: md`Adding manpower to a late software project makes it later (Brooks, 1975); applies where work is hard to divide and coordination is costly.`, lesson: "pl11-l02", category: "pm" },
  // l03
  { id: "pl11-explanatory-depth", en: "Illusion of explanatory depth", ar: "وهم عمق الفهم", definition: md`Overestimating how well we understand mechanisms until we try to explain them step by step (Rozenblit and Keil, 2002).`, lesson: "pl11-l03", category: "technical" },
  { id: "pl11-rapoport-rules", en: "Rapoport's rules", ar: "قواعد رابوبورت للنقد", definition: md`Restate, agree, acknowledge what you learned, and only then rebut (Dennett, 2013, after Anatol Rapoport).`, lesson: "pl11-l03", category: "pm" },
  { id: "pl11-steelman", en: "Steelmanning", ar: "تقوية حجة المخالف قبل نقدها", definition: md`Stating the strongest version of a view you disagree with before responding; the opposite of a strawman.`, lesson: "pl11-l03", category: "pm" },
  { id: "pl11-rebound-effect", en: "Rebound effect (Jevons paradox)", ar: "أثر الارتداد (مفارقة جيفونز)", definition: md`Efficiency lowers the cost of using something, so use rises and part of the saving is lost; full backfire is the debated exception.`, lesson: "pl11-l03", category: "financial" },
  { id: "pl11-review-map", en: "Review map", ar: "خريطة المراجعة", definition: md`The track's ideas organised by field with the situation that calls for each, reviewed on a spaced schedule.`, lesson: "pl11-l03", category: "pm" },
  // l04
  { id: "pl11-historical-analogy", en: "Historical analogy", ar: "القياس التاريخي", definition: md`Comparing a present situation with a past one to guide a decision; persuasive, and risky when the differences are ignored.`, lesson: "pl11-l04", category: "technical" },
  { id: "pl11-likeness-difference", en: "Likenesses and differences test", ar: "اختبار أوجه الشبه والاختلاف", definition: md`Neustadt and May's (1986) check: list what is alike and what is different between the past case and now, and what is known, unclear or presumed.`, lesson: "pl11-l04", category: "pm" },
  { id: "pl11-metaphor-mechanism", en: "Metaphor versus mechanism", ar: "الاستعارة مقابل الآلية", definition: md`Checking whether a borrowed idea (entropy, evolution, equilibrium) actually operates in the new setting or is only a picture of it.`, lesson: "pl11-l04", category: "technical" },
  { id: "pl11-cross-field", en: "Cross-field combination", ar: "الجمع بين أفكار من حقول مختلفة", definition: md`Joining an idea from a knowledge module (history, physics, money) with a thinking tool, so that one supplies the mechanism or case and the other the reasoning.`, lesson: "pl11-l04", category: "pm" },
];

export default glossary;
