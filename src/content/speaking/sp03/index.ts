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
  id: "sp03",
  number: 3,
  title: "Voice and delivery",
  titleAr: "الصوت والإلقاء",
  summary:
    "How you sound, not just what you say: measure and control your pace, pause deliberately between ideas, use English sentence stress and falling or rising tunes to make meaning audible, avoid uptalk and vocal fry on key statements, breathe and project without strain, articulate word endings, train with reading aloud and shadowing, and fix the few pronunciation features Arabic speakers commonly carry into English, aiming for clarity rather than accent elimination.",
  whyItMatters:
    "You already know the English; under stress it comes out rushed, flat and broken by fillers, and that is what listeners judge. Pace, pauses, stress and tune are mechanical habits you can drill, and they change how a director, a minister, a contractor or an investor hears you within weeks. Fixing a handful of pronunciation features removes misunderstandings without asking you to stop sounding Kuwaiti.",
  competencies: ["sp-voice"],
  prerequisites: ["sp01"],
  estimatedHours: 2.6,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
