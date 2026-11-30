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
  id: "sp04",
  number: 4,
  title: "Words that carry: vocabulary and phrasing",
  titleAr: "كلمات تصل: المفردات وصياغة العبارات",
  summary:
    "The phrases that make English flow under pressure: why memorised chunks cut pauses (Pawley and Syder, Wray, Levelt); phrase banks for buying time, opinions, signposting and closing; agreeing, disagreeing and hedging with calibrated strength (Brown and Levinson, Hyland); precise verbs instead of vague ones and nominalisations (Williams, Orwell); what fillers signal and how to measure your filler rate; idioms worth knowing and ones to avoid; Arabic-to-English transfer patterns; and a personal phrase bank drilled by retrieval, spacing and 4/3/2 repetition.",
  whyItMatters:
    "Under stress your English stalls not on knowledge but on assembly speed: building sentences live while a director, minister or investor waits. Ready-made chunks, precise verbs and a few well-drilled disagreement and hedging phrases let you sound as capable as you are, firm with contractors and respectful with seniors. A personal phrase bank, practised daily, is how the right words arrive on time.",
  competencies: ["sp-language"],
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
