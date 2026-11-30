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
  id: "pl01",
  number: 1,
  title: "How to think with models",
  titleAr: "كيف تفكر بالنماذج الذهنية",
  summary:
    "The toolkit behind every other module in the track: what a mental model is and why Munger argued for a latticework of models from many fields; the law of the instrument; the map is not the territory and all models are wrong; first principles and Fermi estimates; inversion and the pre-mortem; second-order thinking, the seen and the unseen and 10/10/10; the circle of competence; Occam's and Hanlon's razors; the illusion of explanatory depth and the Feynman technique. Each idea comes with its origin, mechanism, evidence strength, limits, an example and a sentence to use.",
  whyItMatters:
    "You collect named ideas; this module teaches you to use them: to pick the right model, check its numbers, see its second-order effects and know where your own competence ends. At the ministry, with investors and in the diwaniya, the person who can look at a problem from several angles and say so simply is the one whose view carries. Every later module in the track adds models; this one teaches how to think with them.",
  competencies: ["pl-thinking"],
  prerequisites: [],
  estimatedHours: 2.75,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
