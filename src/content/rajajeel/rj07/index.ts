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
  id: "rj07",
  number: 7,
  title: "Respect and rank: elders, officials and the workplace",
  titleAr: "الاحترام والمقامات: الكبار والمسؤولون وبيئة العمل",
  summary:
    "How to address and honour elders (يا عمي، يا خالي، يبه، the kunya, standing, حب الراس, serving first) and answer their blessings; how to address officials and sheikhs (طال عمرك، معالي الوزير، الشيخ) and move through a ministry from the office manager to the وكيل; how to ask upwards, on WhatsApp and at a government counter, without demeaning yourself; and how to disagree with a senior and handle واسطة with dignity.",
  whyItMatters:
    "Your career at the ministry and your standing in the family both run through men older or more senior than you. They judge you by whether you stood, how you addressed them, how you asked, and whether you could disagree without exposing them. This module gives you the words and the order for each of those moments, and a clear line on واسطة that protects your name.",
  competencies: ["rj-respect"],
  prerequisites: ["rj01"],
  estimatedHours: 2.75,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
