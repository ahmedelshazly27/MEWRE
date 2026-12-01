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
  id: "pl02",
  number: 2,
  title: "Probability, risk and decisions",
  titleAr: "الاحتمالات والمخاطر واتخاذ القرار",
  summary:
    "Eighteen named ideas for reasoning under uncertainty, in four lessons: base rates, Bayes' theorem, base-rate neglect, natural frequencies and the prosecutor's fallacy; expected value, the St Petersburg paradox and expected utility, the value of information and Kelly sizing; the law of large numbers, the law of small numbers, the gambler's fallacy and the hot hand, regression to the mean and survivorship bias (with the truth about Wald and the bombers); and fat tails, black swans, the Lindy effect and ergodicity. Each idea comes with its origin, mechanism, evidence strength, limits, an example and a sentence to use in conversation.",
  whyItMatters:
    "Almost every decision you face at the ministry, in a venture or with family money is a bet under uncertainty, and the people around you will often reason from vivid stories, small samples and averages. These ideas let you ask the one calm question that changes the decision (how common is this, would we have seen it anyway, can we survive the bad case) and say it in a way a director or an elder will welcome.",
  competencies: ["pl-probability"],
  prerequisites: [],
  estimatedHours: 3.3,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
