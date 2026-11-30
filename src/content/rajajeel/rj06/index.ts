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
  id: "rj06",
  number: 6,
  title: "The Kuwaiti dialect: everyday expressions",
  titleAr: "اللهجة الكويتية: تعابير الحياة اليومية",
  summary:
    "The expressive words that make Kuwaiti speech warm and natural: oaths and emphasis (والله and when to keep the heavy oaths rare), agreeing and committing (صج، تم، أبشر، على راسي، من عيوني، ولا يهمك), softeners (لو سمحت، لو تكرمت، الله يخليك), surprise and sympathy (شدعوة، يا حليله، عسى ما شر، الله يعينك، والله ما قصرت), endearments between men, the core everyday Kuwaiti words and their sounds, and how to shift register between friends, elders and officials.",
  whyItMatters:
    "You know Arabic, but years of English and formal Arabic make your Kuwaiti sound flat or stiff: أوكي where people expect أبشر, silence where they expect لا حول ولا قوة إلا بالله, كثير where they say وايد. These small words are how warmth, respect and reliability are heard in Kuwait, in the diwaniya, with your family and at the ministry. This module gives you the words, their replies, and the register rules that tell you which one fits which person.",
  competencies: ["rj-dialect"],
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
