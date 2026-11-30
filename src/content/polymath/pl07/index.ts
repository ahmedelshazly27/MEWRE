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
  id: "pl07",
  number: 7,
  title: "Systems, complexity and organisations",
  titleAr: "الأنظمة والتعقيد والمؤسسات",
  summary:
    "The big ideas of systems thinking and organisational life: reinforcing and balancing feedback loops, stocks and flows (Meadows), delays and overshoot, Le Chatelier's principle as a metaphor for policy resistance; emergence, Gall's law, Chesterton's fence, Merton's unanticipated consequences and Murphy's law; network effects, Metcalfe's law and its critics, Conway's law and Brooks's law; the Peter principle, Parkinson's law of triviality, Ashby's requisite variety and Meadows' leverage points. Each idea with its origin, mechanism, evidence, limits, an example and a sentence to say it well.",
  whyItMatters:
    "You work inside one of the most complex organisations in Kuwait and propose changes to it. These ideas let you explain why backlogs grow, why reforms get absorbed and why projects fail at interfaces, in terms of structure rather than blame. They also give you calm, well-grounded sentences for meetings with directors, contractors and investors, and for diwaniya conversations about why things work the way they do.",
  competencies: ["pl-systems"],
  prerequisites: [],
  estimatedHours: 2.75,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
