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
  id: "pl16",
  number: 16,
  title: "Life, evolution and the brain",
  titleAr: "الحياة والتطور والدماغ",
  summary:
    "The big ideas of biology and how they were found: evolution by natural selection (Darwin and Wallace) and its common misconceptions; Mendel's genes, the double helix (Watson, Crick, Franklin and Wilkins) and how genes and environment interact; germ theory, vaccines and the invention of the fair test (Semmelweis, Pasteur, Koch, Jenner, the randomised trial); and the brain: neurons, plasticity, memory and sleep, with a guide to spotting pop neuroscience.",
  whyItMatters:
    "These are the ideas behind antibiotic resistance, premarital genetic screening, vaccine debates in family WhatsApp groups and the 'brain-based' training courses sold to ministries. Knowing how each was discovered, and how strong the evidence is, lets you speak about them accurately and kindly, spot myths quickly, and borrow the habits that made medicine reliable (comparing groups fairly) for decisions at work. They also explain how your own memory and sleep shape what you learn in this academy.",
  competencies: ["pl-science"],
  prerequisites: [],
  estimatedHours: 2.3,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
