import type { Module } from "../../schema";
import l01 from "./l01";
import l02 from "./l02";
import l03 from "./l03";
import l04 from "./l04";
import references from "./references";
import glossary from "./glossary";
import exam from "./exam";
import cheatSheet from "./cheatsheet";

const mod: Module = {
  id: "pl19",
  number: 19,
  title: "Politics, power and the state",
  titleAr: "السياسة والسلطة والدولة",
  summary:
    "The big ideas about power and government, each with its historical context: Machiavelli's realism and virtù; Weber's state as the monopoly of legitimate force and his three types of authority, linked to Ibn Khaldun; the social contract of Hobbes, Locke and Rousseau with Hume's objection; Montesquieu's separation of powers, Madison's checks and balances and the forms of democracy; and power between states: realism, liberalism, the contested Thucydides trap, Nye's soft power and geography used with caution.",
  whyItMatters:
    "You work inside a state: your projects depend on who holds authority, how decisions are checked and what citizens expect from public services. These ideas give you a precise, neutral vocabulary for reading ministerial politics, constitutional debates and world news, and for discussing them in a diwaniya or with foreign partners without taking sides. They also sharpen practical judgement: routinising a project's backing, respecting checks, and seeing the geopolitical risks in energy supply chains.",
  competencies: ["pl-society"],
  prerequisites: [],
  estimatedHours: 2,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas: [],
  references,
  cheatSheet,
  draft: false,
};

export default mod;
