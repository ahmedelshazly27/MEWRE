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
  id: "rj05",
  number: 5,
  title: "Occasions: weddings, births, illness, condolences, Ramadan and Eid",
  titleAr: "المناسبات: الأعراس والمواليد والمرض والعزاء ورمضان والعيد",
  summary:
    "The fixed formulas and replies for every occasion of Kuwaiti life: congratulations on weddings, births, a new house, job or graduation; wishes for the sick and the traveller; the condolence formulas and conduct at the عزاء; and the greetings of Ramadan, Eid and the Hajj, with the customs around them and the places where usage varies.",
  whyItMatters:
    "Occasions are where your family, colleagues and elders see you most, and where a missing or wrong reply is remembered longest: a شكرا to عقبالك, a question at a عزاء, an English 'welcome back' to a colleague after surgery. The formulas are short, fixed and often religious, so they can be learned exactly. With them you can walk into a wedding hall, a hospital room, a عزاء or an Eid morning and spend your attention on the people instead of on what to say.",
  competencies: ["rj-occasions"],
  prerequisites: ["rj01"],
  estimatedHours: 2.8,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
