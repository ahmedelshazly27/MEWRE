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
  id: "pl20",
  number: 20,
  title: "Money, markets and economic history",
  titleAr: "المال والأسواق والتاريخ الاقتصادي",
  summary:
    "What money really is (the barter myth, credit, banks that create money, central banks); inflation and the hyperinflations of Weimar Germany and Zimbabwe; four economists everyone quotes (Smith, Keynes, Hayek, Schumpeter); and the story from gold to Bretton Woods, the petrodollar, Dutch disease and the resource curse, with the Gulf and Kuwait treated carefully.",
  whyItMatters:
    "You work inside one of the world's clearest oil economies, in a ministry that sets the price of electricity and water, and you are building ventures that live on bank balances and budgets. These ideas explain your budget, your tariffs, the case for renewables and every speech about diversification. Knowing what money is, how inflation and oil wealth work, and what Smith, Keynes, Hayek and Schumpeter actually said lets you follow the debate and add to it.",
  competencies: ["pl-economics"],
  prerequisites: [],
  estimatedHours: 2.25,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
  draft: false,
};

export default mod;
