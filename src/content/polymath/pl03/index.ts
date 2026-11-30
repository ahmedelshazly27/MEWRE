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
  id: "pl03",
  number: 3,
  title: "How minds mislead: biases and heuristics",
  titleAr: "كيف تضللنا عقولنا: التحيزات المعرفية والاختصارات الذهنية",
  summary:
    "The heuristics and biases that shape everyday judgement, each with its origin, mechanism, evidence strength, limits and a sentence to use: System 1 and System 2; anchoring and availability; prospect theory, loss aversion, framing and the sunk cost fallacy (with the value function in numbers); confirmation bias, hindsight bias, the fundamental attribution error and the Dunning-Kruger effect with its statistical critique; the halo, IKEA and endowment effects; and the procedures (independent estimates, structured scoring, the outside view, the premortem) that reduce bias better than awareness.",
  whyItMatters:
    "Most decisions you take part in, at the ministry, with investors or in a family discussion, are shaped by the first number spoken, the most vivid story, the most impressive presenter or money already spent. Knowing these effects, and which of them are solid and which are overstated, lets you raise a better reference point calmly instead of accusing anyone of bias. It also protects your own judgement about the ventures and tools you have built yourself.",
  competencies: ["pl-psychology"],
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
