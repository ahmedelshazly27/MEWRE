import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl01-mental-model", en: "Mental model", ar: "النموذج الذهني", definition: md`A small-scale internal representation of how part of the world works, run forward to predict and explain (Craik, 1943).`, lesson: "pl01-l01", category: "pm" },
  { id: "pl01-latticework", en: "Latticework of mental models", ar: "شبكة النماذج الذهنية", definition: md`Munger's idea (USC talk, 1994) that sound judgement comes from holding the big models of many disciplines and hanging experience on them.`, lesson: "pl01-l01", category: "pm" },
  { id: "pl01-law-of-instrument", en: "Law of the instrument (man with a hammer)", ar: "قانون الأداة (مطرقة ماسلو)", definition: md`If the only tool you have is a hammer, everything looks like a nail (Kaplan 1964; Maslow 1966; Munger).`, lesson: "pl01-l01", category: "pm" },
  { id: "pl01-map-territory", en: "The map is not the territory", ar: "الخريطة ليست هي الأرض", definition: md`Korzybski (1931, 1933): a representation always leaves things out; it is useful only if its structure matches what matters.`, lesson: "pl01-l01", category: "pm" },
  { id: "pl01-all-models-wrong", en: "All models are wrong, but some are useful", ar: "كل النماذج خاطئة لكن بعضها مفيد", definition: md`George Box (1976, 1979): judge a model by its usefulness for a specific decision, not by whether it is true.`, lesson: "pl01-l01", category: "pm" },
  { id: "pl01-foxes-hedgehogs", en: "Foxes and hedgehogs", ar: "الثعلب والقنفذ", definition: md`Berlin's (1953) contrast, used by Tetlock (2005): foxes draw on many ideas, hedgehogs on one big idea; foxes forecast better.`, lesson: "pl01-l01", category: "pm" },
  // l02
  { id: "pl01-first-principles", en: "First-principles thinking", ar: "التفكير بالمبادئ الأولى", definition: md`Reducing a problem to what you know is true and reasoning up from there (Aristotle's archai).`, lesson: "pl01-l02", category: "pm" },
  { id: "pl01-reasoning-by-analogy", en: "Reasoning by analogy", ar: "الاستدلال بالقياس", definition: md`Copying the answer from a similar case; efficient, but carries hidden assumptions forward.`, lesson: "pl01-l02", category: "pm" },
  { id: "pl01-fermi-estimate", en: "Fermi estimate", ar: "تقدير فيرمي", definition: md`An order-of-magnitude estimate built as a product of labelled factors.`, lesson: "pl01-l02", category: "technical" },
  { id: "pl01-inversion", en: "Inversion", ar: "التفكير العكسي (القلب)", definition: md`Asking what would guarantee failure and avoiding it ("invert, always invert", attributed to Jacobi; Munger).`, lesson: "pl01-l02", category: "pm" },
  { id: "pl01-pre-mortem", en: "Pre-mortem", ar: "تحليل ما قبل الإخفاق", definition: md`Imagining at the start that a project has failed and listing why (Klein, 2007).`, lesson: "pl01-l02", category: "pm" },
  { id: "pl01-prospective-hindsight", en: "Prospective hindsight", ar: "الإدراك المتأخر الاستباقي", definition: md`Imagining an event has already happened, which makes its causes easier to generate (Mitchell, Russo and Pennington, 1989).`, lesson: "pl01-l02", category: "pm" },
  // l03
  { id: "pl01-second-order", en: "Second-order thinking", ar: "التفكير من الدرجة الثانية", definition: md`Considering the consequences of consequences and how others will react (Marks's second-level thinking).`, lesson: "pl01-l03", category: "pm" },
  { id: "pl01-ecolacy", en: "Ecolacy ('and then what?')", ar: "سؤال: وماذا بعد؟", definition: md`Hardin's (1985) third filter after literacy and numeracy: follow every action to its next consequence.`, lesson: "pl01-l03", category: "pm" },
  { id: "pl01-seen-unseen", en: "The seen and the unseen", ar: "ما يُرى وما لا يُرى", definition: md`Bastiat (1850): count the invisible opportunity cost as well as the visible benefit; the broken window parable.`, lesson: "pl01-l03", category: "financial" },
  { id: "pl01-ten-ten-ten", en: "10/10/10 rule", ar: "قاعدة 10/10/10", definition: md`Welch (2009): how will I feel about this in 10 minutes, 10 months and 10 years?`, lesson: "pl01-l03", category: "pm" },
  { id: "pl01-circle-of-competence", en: "Circle of competence", ar: "دائرة الكفاءة", definition: md`The area where your knowledge is reliable enough to judge; knowing its boundary matters more than its size (Buffett, 1996).`, lesson: "pl01-l03", category: "pm" },
  // l04
  { id: "pl01-occams-razor", en: "Occam's razor", ar: "شفرة أوكام", definition: md`Among explanations that fit equally well, prefer the one with fewer assumptions (after William of Ockham, 14th century).`, lesson: "pl01-l04", category: "pm" },
  { id: "pl01-hanlons-razor", en: "Hanlon's razor", ar: "شفرة هانلون", definition: md`Never attribute to malice what is adequately explained by error, ignorance or overload (Hanlon, 1980).`, lesson: "pl01-l04", category: "pm" },
  { id: "pl01-conjunction-rule", en: "Conjunction rule", ar: "قاعدة الاقتران في الاحتمالات", definition: md`The probability of several things all being true is no higher than that of the least likely one: $P(A \cap B) \le P(A)$.`, lesson: "pl01-l04", category: "technical" },
  { id: "pl01-explanatory-depth", en: "Illusion of explanatory depth", ar: "وهم عمق الفهم", definition: md`Overestimating how well you understand a mechanism until you try to explain it step by step (Rozenblit and Keil, 2002).`, lesson: "pl01-l04", category: "pm" },
  { id: "pl01-feynman-technique", en: "Feynman technique", ar: "تقنية فاينمان", definition: md`Explain simply, find the gaps, go back to the source, simplify again; a later packaging of Feynman's habits.`, lesson: "pl01-l04", category: "pm" },
];

export default glossary;
