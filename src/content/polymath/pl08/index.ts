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
  id: "pl08",
  number: 8,
  title: "Science, evidence and argument",
  titleAr: "العلم والدليل والحجة",
  summary:
    "How knowledge is earned and how to argue about it: Ibn al-Haytham's experimental method, Popper's falsifiability, the Duhem-Quine problem and Kuhn's paradigm shifts; correlation vs causation, confounders, Simpson's paradox, the Bradford Hill considerations and the replication crisis with Ioannidis's arithmetic; Occam's, Hitchens's and Hanlon's razors, the Sagan standard with Bayes in odds form, Brandolini's and Sturgeon's laws; and steelmanning against the common fallacies: ad hominem, false dilemma, slippery slope, appeal to authority and motte-and-bailey.",
  whyItMatters:
    "At the ministry you judge vendor claims, consultant studies and pilot results, often in front of people more senior than you; at a diwaniya you hear health, money and politics claims every week. This module gives you a small set of questions (what would prove it wrong, compared with what, how surprising is it, which version are you claiming) and the phrases to ask them calmly, so you can be the person in the room who is hard to fool and still easy to talk to.",
  competencies: ["pl-science"],
  prerequisites: [],
  estimatedHours: 3.08,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
