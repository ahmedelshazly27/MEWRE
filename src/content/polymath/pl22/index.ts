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
  id: "pl22",
  number: 22,
  title: "Meaning, belief and the good life",
  titleAr: "المعنى والإيمان والحياة الطيبة",
  summary:
    "The big questions, treated with accuracy and respect: a neutral map of the world's religious traditions (Abrahamic, Indian, Chinese) and of the unaffiliated, with Ninian Smart's dimensions for comparing fairly; the existentialists Kierkegaard, Sartre and Camus and Viktor Frankl's will to meaning; what happiness research shows about relationships, money and the measures behind the headlines, including the myths; and ethics in everyday decisions: the classic lenses, religious ethics, the golden rule across traditions, ethical fading and the front-page test.",
  whyItMatters:
    "Faith, meaning and happiness come up in every serious conversation, from a diwaniya to an international conference, and they are where people most often speak carelessly about others. This module lets you describe any tradition in a way its followers would recognise, use the great thinkers on meaning without misquoting them, separate solid happiness evidence from viral myths when you make choices about work and family, and notice the ethical side of ordinary ministry and venture decisions before it fades from view.",
  competencies: ["pl-philosophy"],
  prerequisites: [],
  estimatedHours: 2.2,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas: [],
  references,
  cheatSheet,
  draft: false,
};

export default mod;
