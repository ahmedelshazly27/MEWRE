import type { Module } from "../../schema";
import l01 from "./l01";
import l02 from "./l02";
import l03 from "./l03";
import l04 from "./l04";
import formulas from "./formulas";
import references from "./references";
import glossary from "./glossary";
import exam from "./exam";
import cheatSheet from "./cheatsheet";

const mod: Module = {
  id: "pl10",
  number: 10,
  title: "Philosophy and wisdom traditions",
  titleAr: "الفلسفة وتقاليد الحكمة",
  summary:
    "Twenty-one named ideas from Athens, Rome, China, the Islamic world and modern Europe: the Stoic dichotomy of control, judgements and premeditatio malorum; the Socratic method and Socratic ignorance; Aristotle's golden mean, practical wisdom and habit; Confucius's rectification of names; al-Ghazali on doubt and causation; Ibn Rushd on reason and revelation; Ibn Khaldun's asabiyyah and cycle of dynasties; Hume's is-ought gap; Kant's categorical imperative against utilitarianism and the trolley problem; Taleb's antifragility with the convexity behind it; and Pascal's wager. Each with origin, mechanism, evidence, limits and a sentence to use.",
  whyItMatters:
    "These are the thinkers people quote most in meetings, panels and diwaniyas, and the ones most often misquoted, so knowing exactly what they said makes you both sharper and more credible. The ideas are also working tools: sorting what you control before a hard meeting, testing a confident claim with questions, finding the right amount of directness for each audience, and deciding cleanly when duty, consequences and uncertainty collide. Ibn Khaldun and al-Ghazali in particular let you bring your own tradition into the conversation accurately.",
  competencies: ["pl-philosophy"],
  prerequisites: [],
  estimatedHours: 2.8,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
