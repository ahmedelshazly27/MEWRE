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
  id: "sp02",
  number: 2,
  title: "Structure first: frameworks for clear answers",
  titleAr: "البنية أولاً: أُطر للإجابات الواضحة",
  summary:
    "Decide the shape of an answer before the words: why planning content while formulating a second language breaks the thread (Levelt, working memory, planning research); signposting and the rule of three; answer-first frames (BLUF, PREP); context frames (SCQA, What/So what/Now what, Past/Present/Future) and how to choose between them; and prepared answers to \"Tell me about yourself\" and \"What do you think about X?\".",
  whyItMatters:
    "Most of your lost threads under pressure come from planning what to say and how to say it at the same moment, in English. A small set of memorised frames moves the planning out of that moment, so the director, the minister, the investor or the interview panel hears the answer first and a clear shape after it. These are the frames you will use in every meeting, briefing and introduction for the rest of the track.",
  competencies: ["sp-structure"],
  prerequisites: ["sp01"],
  estimatedHours: 2.75,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
