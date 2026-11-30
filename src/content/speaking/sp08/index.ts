import type { Module } from "../../schema";
import l01 from "./l01";
import l02 from "./l02";
import l03 from "./l03";
import formulas from "./formulas";
import references from "./references";
import glossary from "./glossary";
import exam from "./exam";
import cheatSheet from "./cheatsheet";

const mod: Module = {
  id: "sp08",
  number: 8,
  title: "Capstone: your practice system",
  titleAr: "المشروع الختامي: نظام تدريبك اليومي",
  summary:
    "Turns the whole track into a system you can keep: a 20-minute daily routine (slow breathing and articulation, phrase-bank recall, shadowing, 4/3/2 repetition on a framed prompt, a log), a weekly recorded talk reviewed in three passes, three tracked numbers (fillers per minute, lost threads, speech rate) with self-ratings and one fix per week, a 30-day plan from a Day 1 baseline through four focus weeks, and a final integrated challenge compared like for like with Day 1. The module exam is the track capstone.",
  whyItMatters:
    "Everything in the track only changes how you sound in a director's office, an investor meeting or a panel if it becomes automatic, and that takes daily out-loud practice with feedback, not more reading. This module gives you a routine short enough to survive a busy week, numbers that show progress your mood will not, and a final challenge that tests the situations that make you pause today.",
  competencies: ["sp-fluency", "sp-presenting", "sp-impromptu", "sp-language", "sp-voice"],
  prerequisites: ["sp01", "sp02", "sp03", "sp04", "sp05", "sp06", "sp07"],
  estimatedHours: 2.1,
  lessons: [l01, l02, l03],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
