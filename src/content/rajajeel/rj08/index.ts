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
  id: "rj08",
  number: 8,
  title: "Hosting, invitations, requests and saying no",
  titleAr: "الضيافة والعزايم والطلبات والرفض بلباقة",
  summary:
    "The exchanges of give and take: the invitation ritual (تفضل، حياك، عزيمة) and how to insist, accept or decline; the fight over the bill; hosting at home from the door to the car; gifts and visiting the sick; asking for a favour with dignity and thanking afterwards; saying no without offence; and apologising (السموحة، حقك علي، لا تزعل).",
  whyItMatters:
    "Every week someone invites you, asks you for something, or needs you to host, and each moment shows whether you carry الكرم and الوفاء بالكلمة or only the words. At the ministry the requests include واسطة you must refuse without making enemies; in the family they include lunches, lifts and loans. This module gives you the words and the structure for each turn, so your yes is trusted, your no does not offend, and your apology repairs.",
  competencies: ["rj-hosting"],
  prerequisites: ["rj01"],
  estimatedHours: 2.7,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
