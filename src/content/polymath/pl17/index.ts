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
  id: "pl17",
  number: 17,
  title: "Mathematics as a way of thinking",
  titleAr: "الرياضيات طريقةً في التفكير",
  summary:
    "Four big ideas of mathematics as habits of mind: place value, zero and al-Khwarizmi's algebra on their journey from India through Baghdad to Europe; exponential growth, the rule of 70 and logarithms; proof, counterexamples, limits and infinity from Euclid to Cantor and Gödel; and statistics for thinking: mean versus median, spread, sampling and correlation.",
  whyItMatters:
    "You make decisions on growth forecasts, averages and claims of 'always' and 'never' every week, at the ministry and in your ventures. These ideas let you find the break-even, see a doubling before it happens, separate evidence from proof and catch a misleading average in a meeting. They also give you accurate stories to tell, from al-Khwarizmi in Baghdad to Gödel in Vienna.",
  competencies: ["pl-math"],
  prerequisites: [],
  estimatedHours: 2,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
  draft: false,
};

export default mod;
