import type { Module } from "../../schema";
import l01 from "./l01";
import l02 from "./l02";
import l03 from "./l03";
import exam from "./exam";
import glossary from "./glossary";
import formulas from "./formulas";
import references from "./references";
import cheatSheet from "./cheatsheet";

const mod: Module = {
  id: "rj10",
  number: 10,
  title: "Capstone: a week of real situations",
  titleAr: "الختام: أسبوع من المواقف الحقيقية",
  summary:
    "The track put to work over one realistic week: a meeting with the وكيل, a hospital visit, an عزاء, a wedding, a full diwaniya evening, the Friday lunch with the elders and Eid morning, each rehearsed from the door to the goodbye. Then a master table of every expression and its reply in the track, the four rules that generate the replies, and a ten-minute daily practice plan.",
  whyItMatters:
    "Knowing the phrases one module at a time is not the same as producing them in a crowded week, under strain, with the register changing from one room to the next. This capstone rehearses the situations you will actually meet at the ministry, in the family and in the diwaniya, so that the right words come without thinking. The master table and the daily plan keep it that way after the track ends.",
  competencies: ["rj-values", "rj-occasions", "rj-respect", "rj-majlis", "rj-replies"],
  prerequisites: ["rj01", "rj02", "rj03", "rj04", "rj05", "rj06", "rj07", "rj08", "rj09"],
  estimatedHours: 2.2,
  lessons: [l01, l02, l03],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
