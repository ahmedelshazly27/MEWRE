import type { Module } from "../../schema";
import l01 from "./l01";
import l02 from "./l02";
import l03 from "./l03";
import l04 from "./l04";
import l05 from "./l05";
import references from "./references";
import glossary from "./glossary";
import exam from "./exam";
import cheatSheet from "./cheatsheet";

const mod: Module = {
  id: "pl14",
  number: 14,
  title: "The Arab and Islamic world: history and ideas",
  titleAr: "العالم العربي والإسلامي: التاريخ والأفكار",
  summary:
    "Fourteen centuries and more in five lessons: Arabia before Islam between two empires; the rise of Islam and the early caliphates, with what Muslim tradition and academic history agree on and debate; Abbasid Baghdad, the translation movement and al-Andalus; the Ottomans, the debate about decline and the Nahda; and the Gulf and Kuwait from the Bani Utbah settlement to pearls, the 1899 agreement, oil, the constitution, invasion and liberation.",
  whyItMatters:
    "This is your own history, and most people who discuss it, at home or abroad, know only slogans. Knowing the causes (why the conquests were fast, why Baghdad translated the world, why the Ottomans fell behind, why Kuwait signed with Britain and what oil changed) lets you speak about it accurately and with pride to colleagues, investors and family. Several of its ideas, from combined causes to relative decline and the rentier state, apply directly to the reforms and energy transition you work on.",
  competencies: ["pl-history"],
  prerequisites: [],
  estimatedHours: 2.8,
  lessons: [l01, l02, l03, l04, l05],
  exam,
  glossary,
  formulas: [],
  references,
  cheatSheet,
};

export default mod;
