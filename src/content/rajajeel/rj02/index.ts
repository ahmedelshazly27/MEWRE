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
  id: "rj02",
  number: 2,
  title: "Greetings and how to reply",
  titleAr: "التحية والرد عليها",
  summary:
    "The Kuwaiti greeting system and its replies: السلام عليكم and the full reply; the welcome family (هلا، هلا والله، هلا وغلا، يا هلا، مرحبا، حياك الله، نورت); the asking-after run (شلونك، شخبارك، عساك بخير، شلون الأهل) answered with الحمد لله and always returned; morning, evening and night pairs; greeting after a long absence (وينك يا رجال، فاقدينك، لا تغيب); the handshake, cheek, nose and head greetings and who does what; greeting women and mixed groups with care; who greets first and the order round a room; and greetings in ministry offices, on the phone and on WhatsApp.",
  whyItMatters:
    "Greetings are the most frequent exchange in your week, and the first thing people use to judge whether you were raised among them. The words are not new to you; the reflex for the matching reply is. This module builds that reflex so that in a diwaniya, at a family occasion or in a وكيل's office, every greeting you receive is returned fully, in the right form and the right order.",
  competencies: ["rj-greetings"],
  prerequisites: ["rj01"],
  estimatedHours: 2.6,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
