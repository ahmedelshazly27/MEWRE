import type { Module } from "../../schema";
import l01 from "./l01";
import l02 from "./l02";
import l03 from "./l03";
import l04 from "./l04";
import l05 from "./l05";
import references from "./references";
import glossary from "./glossary";
import exam from "./exam";
import cheatSheet from "./cheatsheet";

const mod: Module = {
  id: "pl12",
  number: 12,
  title: "The story of humanity: from the first humans to 1900",
  titleAr: "قصة البشرية: من الإنسان الأول حتى عام 1900",
  summary:
    "The human story in five lessons: early humans and the farming revolution; the first cities, writing, law and states in Mesopotamia, Egypt, the Indus and China; the axial age and the classical empires of Persia, Greece, Rome, Maurya India and Han China; the medieval world of Byzantium, the caliphates, Tang and Song China, the Mongols and Europe; and the making of the modern world from printing to the Industrial Revolution, with the main explanations of why the West rose when it did. Built around a master timeline and causal chains.",
  whyItMatters:
    "Every other idea in this track (states, money, science, religion, power) has a history, and conversations about them assume you know it. With a master timeline and the main causal chains in your head, names like Hammurabi, the Abbasids or the Industrial Revolution stop being trivia and become anchors you can use in a meeting or a diwaniya. And the great question of why some societies grew rich, which bears directly on Kuwait's future after oil, is one you will be able to discuss with the real competing answers rather than slogans.",
  competencies: ["pl-history"],
  prerequisites: [],
  estimatedHours: 2.6,
  lessons: [l01, l02, l03, l04, l05],
  exam,
  glossary,
  formulas: [],
  references,
  cheatSheet,
};

export default mod;
