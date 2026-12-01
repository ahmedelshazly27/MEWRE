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
  id: "pl06",
  number: 6,
  title: "Game theory and strategy",
  titleAr: "نظرية الألعاب والاستراتيجية",
  summary:
    "The big ideas of strategic thinking: players, payoffs and dominant strategies; the prisoner's dilemma and Nash equilibrium; zero-sum vs positive-sum; repeated games, tit-for-tat and Axelrod's tournaments; the stag hunt; chicken, credible commitment and focal points (Schelling); signalling and costly signals; BATNA, the bargaining zone and the Nash bargaining solution; and Sun Tzu as a vocabulary for strategy, each with its origin, mechanism, evidence and limits.",
  whyItMatters:
    "Your work at the ministry is full of games: tenders, contractor claims, departments that wait for each other, deadlines nobody wants to enforce. Your ventures add investors, partners and competitors, and Kuwaiti social life is one long repeated game where reputation and face matter. These ideas let you see the structure of a situation quickly, change the rules instead of blaming people, and explain your reasoning in a meeting or a diwaniya in one natural sentence.",
  competencies: ["pl-strategy"],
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
