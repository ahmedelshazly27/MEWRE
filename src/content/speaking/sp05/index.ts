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
  id: "sp05",
  number: 5,
  title: "Impromptu speaking, questions and pushback",
  titleAr: "الحديث الارتجالي والأسئلة والاعتراضات",
  summary:
    "Answer the unexpected in clear English: why second-language speakers stall on impromptu questions (Levelt's model, working memory, stress) and the pause-then-frame routine that fixes it; tricky question types, honest bridging and 'I don't know' said well; hostile questions, interruptions and disagreeing with a senior person using 4R; and running Q&A after a talk, on panels and in investor meetings.",
  whyItMatters:
    "Your prepared English is good; what costs you is the unexpected question from a director, a minister's adviser, an angry contractor or a sceptical investor. Those moments decide how senior people judge you, and they are exactly when stress breaks your sentences. This module gives you a three-second routine, a set of memorised lines and structures for every kind of difficult question, and the judgement to disagree upward in a Kuwaiti workplace without losing respect or the argument.",
  competencies: ["sp-impromptu"],
  prerequisites: ["sp01", "sp02"],
  estimatedHours: 2.7,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
