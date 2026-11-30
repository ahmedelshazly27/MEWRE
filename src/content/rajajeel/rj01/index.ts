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
  id: "rj01",
  number: 1,
  title: "What علوم الرجاجيل is: values and the unwritten code",
  titleAr: "علوم الرجاجيل: القيم والأعراف غير المكتوبة",
  summary:
    "The foundation of the track: what علوم الرجاجيل means, the eight values beneath it (الكرم، المروءة، الشهامة، احترام الكبير، صلة الرحم، الفزعة، الحشمة، الوفاء بالكلمة), the small acts people notice in a gathering, the kunya and how to use it, the diwaniya as a Kuwaiti institution, and why every greeting and blessing needs its reply.",
  whyItMatters:
    "In Kuwait people judge a man by how he greets, replies and treats elders long before they judge what he knows. These moments come up every week, at family gatherings, in the diwaniya and at the ministry, and a missing or cold reply is read as coldness or a poor upbringing. This module gives you the values and the logic behind the code, so the phrases in the rest of the track make sense and you know what to do even when you do not know the exact words.",
  competencies: ["rj-values"],
  prerequisites: [],
  estimatedHours: 2.7,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
