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
  id: "pl24",
  number: 24,
  title: "Law and justice",
  titleAr: "القانون والعدالة",
  summary:
    "Where law comes from and what makes it just: the first written laws of Mesopotamia and the Roman legal system; Islamic law, its sources, schools and history; common law, civil law and Kuwait's mixed system; and the rule of law, Magna Carta, rights and the theories of justice of Rawls, Nozick and desert.",
  whyItMatters:
    "You work inside law every day: tenders, contracts, approvals and disputes, most of them governed by Kuwaiti civil-law codes while the contract templates come from English common law. Knowing where these systems come from, how Islamic law actually works, and what the rule of law demands of an official lets you ask better questions of lawyers, explain your country's law accurately to foreign partners, and hold your own when a fairness debate starts.",
  competencies: ["pl-society"],
  prerequisites: [],
  estimatedHours: 2.25,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas: [],
  references,
  cheatSheet,
  draft: false,
};

export default mod;
