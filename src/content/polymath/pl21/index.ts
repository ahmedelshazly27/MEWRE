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
  id: "pl21",
  number: 21,
  title: "Language, art and culture",
  titleAr: "اللغة والفن والثقافة",
  summary:
    "How language works (Saussure's arbitrary sign, Chomsky's universal grammar, Sapir-Whorf and its myths); writing systems and the story of Arabic script, grammar, root and pattern and diglossia; how to look at art (Renaissance perspective, Islamic geometry and calligraphy, Impressionism, modernism, Feldman's four steps); and music, architecture and story (consonance and the maqam, Vitruvius and form follows function in the Gulf climate, the hero's journey, the narrative fallacy and the identifiable victim effect).",
  whyItMatters:
    "You live in two languages and three registers, host visitors in a country with a major Islamic art collection, work in buildings designed for a 48 °C summer, and watch stories win budgets every week. This module gives you the big ideas behind language, art, music, buildings and stories, with their evidence and their myths, so you can speak about culture with confidence, correct a bad claim politely, and use story honestly alongside numbers.",
  competencies: ["pl-culture"],
  prerequisites: [],
  estimatedHours: 2.2,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
  draft: false,
};

export default mod;
