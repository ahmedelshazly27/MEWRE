import type { Module } from "../../schema";
import l01 from "./l01";
import l02 from "./l02";
import l03 from "./l03";
import l04 from "./l04";
import exam from "./exam";
import glossary from "./glossary";
import formulas from "./formulas";
import references from "./references";
import cheatSheet from "./cheatsheet";

const mod: Module = {
  id: "sp06",
  number: 6,
  title: "Presentations and talks",
  titleAr: "العروض التقديمية والمحاضرات",
  summary:
    "How to design, open, close, illustrate and rehearse a talk so that you sound fluent under pressure: one message, audience analysis and a known structure with a word budget; scripted openings and closings with situation, complication, resolution stories; assertion-evidence slides built on Mayer's multimedia principles; rehearsal by task repetition, 4/3/2 and recorded review; evidence-based ways to handle nerves (reappraisal, slow exhalation) and the myths to drop; and adapting one talk for ministry officials, investors and conference audiences, including the five-minute version.",
  whyItMatters:
    "Briefings to directors and ministers, investor meetings and conference panels are where your work becomes visible, and they are exactly where stress makes your English stall. Most of that stalling comes from building the talk while giving it. This module moves the work into preparation (message, structure, scripted edges, rehearsed short versions), so on the day you are retrieving sentences, not inventing them.",
  competencies: ["sp-presenting"],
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
