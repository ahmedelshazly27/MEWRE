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
  id: "pl18",
  number: 18,
  title: "Technology, computing and AI",
  titleAr: "التكنولوجيا والحوسبة والذكاء الاصطناعي",
  summary:
    "The big ideas behind the digital world: Turing's machine, the universal computer and the halting problem; algorithms and complexity in plain words, with P versus NP; Shannon's bit, entropy and channel capacity; how the internet moves packets and why distance means delay; Moore's law and its slowing; S-curves of adoption, Amara's law and Kranzberg's laws; and a short history of AI ending with how large language models work and where they fail.",
  whyItMatters:
    "You work where energy meets digital systems: SCADA, smart meters, remote plant monitoring, and now AI tools in every office. These ideas let you judge vendor claims (can it be solved at all, can it be solved fast, is the link the bottleneck), use AI without being fooled by its fluency, and talk about technology with the calm authority of someone who knows where it came from. They also give you the history that explains why today's AI excitement both is and is not like the booms before it.",
  competencies: ["pl-tech"],
  prerequisites: [],
  estimatedHours: 2.1,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
