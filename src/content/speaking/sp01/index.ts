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
  id: "sp01",
  number: 1,
  title: "Why you pause: fluency under pressure",
  titleAr: "لماذا تتوقف أثناء الكلام: الطلاقة تحت الضغط",
  summary:
    "The mechanism behind pausing in English under stress, and the first tools to fix it: Levelt's model of speech production and where second-language speakers stall; working memory, anxiety and why chunks of ready-made language free capacity; fillers vs silent pauses and what listeners actually judge; the speaking anxiety loop and how to break it with reappraisal, slow exhalation and prepared openings; and a recorded baseline self-assessment to measure progress across the track.",
  whyItMatters:
    "You know English well, but under pressure at the ministry, with investors or on a panel, pauses and lost threads make you sound less capable than you are. This module shows that the problem is processing load and anxiety, not knowledge, and gives you targeted fixes for each kind of stall. It also sets your baseline, so every later module can be measured against it.",
  competencies: ["sp-fluency"],
  prerequisites: [],
  estimatedHours: 2.8,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
