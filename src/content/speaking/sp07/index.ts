import type { Module } from "../../schema";
import l01 from "./l01";
import l02 from "./l02";
import l03 from "./l03";
import l04 from "./l04";
import formulas from "./formulas";
import references from "./references";
import glossary from "./glossary";
import exam from "./exam";
import cheatSheet from "./cheatsheet";

const mod: Module = {
  id: "sp07",
  number: 7,
  title: "Presence: introductions, small talk and meetings",
  titleAr: "الحضور: التعريف بالنفس والأحاديث الودية والاجتماعات",
  summary:
    "How you come across before and between the big talks: a prepared 30-second introduction in Present, Past, Future order with versions for the ministry, investors, conferences and social events; small talk built on follow-up questions, free information and graceful exits, and how to work a networking event; body language without the 7-38-55 and power-pose myths, the composed pause, gestures that help you speak, and presence on video calls; speaking up in meetings with prepared entries and headline-first turns, and calibrating directness for Kuwaiti, Dutch and American rooms.",
  whyItMatters:
    "Most of your impressions are made in introductions, corridors, receptions and meeting turns, not in prepared presentations, and these are exactly the unplanned moments where your English stalls. This module turns them into prepared chunks and simple structures, so you sound like the capable engineer and manager you are at the ministry, with investors and socially. It also helps you read three cultures of directness that you move between every week.",
  competencies: ["sp-presence"],
  prerequisites: ["sp01", "sp02"],
  estimatedHours: 2.5,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
