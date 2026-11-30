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
  id: "pl05",
  number: 5,
  title: "Economics, incentives and the 80/20 world",
  titleAr: "الاقتصاد والحوافز وعالم قاعدة 80/20",
  summary:
    "The big economic ideas you can use every day: the Pareto principle done properly (Pareto's income law, Juran's vital few, power laws and the tail index, Pareto analysis, Zipf); opportunity cost, Ricardo's comparative advantage, marginal thinking and diminishing returns; Munger on incentives, Goodhart's and Campbell's laws and the cobra effect; and the tragedy of the commons with Ostrom's answer, the Jevons paradox and rebound, and Gresham's law with Akerlof's lemons.",
  whyItMatters:
    "You spend your days allocating scarce time, writing incentives into contracts and KPIs, and arguing for renewable energy in a country where electricity is heavily subsidised. These ideas tell you where your next hour should go, how a target will be gamed before you sign it, and how to discuss subsidies, efficiency and shared resources with precision. Used lightly and accurately, they also make you the person in the meeting or the diwaniya who explains why things happen instead of who to blame.",
  competencies: ["pl-economics"],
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
