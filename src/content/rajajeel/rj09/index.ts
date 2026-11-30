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
  id: "rj09",
  number: 9,
  title: "Proverbs, stories and the art of majlis conversation",
  titleAr: "الأمثال والسوالف وفن الحديث في المجلس",
  summary:
    "How conversation works in a Kuwaiti majlis: well-established Kuwaiti and Gulf proverbs (each with its meaning and when to use it), sayings about generosity, men and loyalty and how to reply when they are aimed at you, how to tell a سالفة briefly and listen well, and humour, الطقطقة, confidentiality and political and religious topics, with their limits.",
  whyItMatters:
    "In a diwaniya the older men often settle a discussion with a proverb, test the young with a half-said one, and judge a man by how he tells a story, takes a tease and handles a political argument. These are the moments where you either sound like someone raised among men or like an outsider. This module gives you a set of proverbs you can recognise and use, a story structure that keeps you under two minutes, and the lines that humour and politics must not cross.",
  competencies: ["rj-dialect", "rj-majlis"],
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
