import type { Module } from "../../schema";
import l01 from "./l01";
import l02 from "./l02";
import l03 from "./l03";
import l04 from "./l04";
import exam from "./exam";
import glossary from "./glossary";
import formulas from "./formulas";
import references from "./references";
import cheatSheet from "./cheatsheet";

const mod: Module = {
  id: "pl11",
  number: 11,
  title: "Capstone: using ideas well in conversation",
  titleAr: "الخاتمة: توظيف الأفكار بحكمة في الحديث",
  summary:
    "The capstone of the Polymath track: how to bring a named idea into a conversation so it lands (story first, name second, never lecture), grounded in the curse of knowledge, Grice's maxims, narrative transportation, the concreteness effect and the information gap; how to choose the right model from the shape of a situation and combine models (Pareto with Parkinson, game theory with incentives, Chesterton's fence with second-order thinking); a review map of every idea in the track by field, in two parts (the thinking tools, then the thirteen knowledge modules from history to law); how to test a historical analogy and tell a mechanism from a metaphor; cross-field combinations (history with incentives, entropy with stocks and flows, money with game theory, growth curves with Amara's law); and integrated scenarios at the ministry, in a diwaniya and with an investor.",
  whyItMatters:
    "Knowing a hundred ideas only matters if one of them comes out well at the right moment: in a ministry review, a diwaniya debate or an investor meeting. Said badly, a named law sounds like showing off; said well, it sounds like judgement, and people remember both you and the point. This module turns the whole track, tools and knowledge together, into a habit you can use out loud.",
  competencies: ["pl-thinking"],
  prerequisites: ["pl01", "pl02", "pl03", "pl04", "pl05", "pl06", "pl07", "pl08", "pl09", "pl10", "pl12", "pl13", "pl14", "pl15", "pl16", "pl17", "pl18", "pl19", "pl20", "pl21", "pl22", "pl23", "pl24"],
  estimatedHours: 3,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
