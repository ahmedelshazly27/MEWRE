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
  id: "pl04",
  number: 4,
  title: "Time, perception and happiness",
  titleAr: "الزمن والإدراك والسعادة",
  summary:
    "The named laws of felt time, work time, happiness and memory: Janet's law with its logarithmic consequence, the memory account and the holiday paradox; Parkinson's and Hofstadter's laws, the planning fallacy and the outside view; the Zeigarnik effect with its replication caveats; the peak-end rule, hedonic adaptation, the focusing illusion and the impact bias; the Weber-Fechner and Stevens laws; Ebbinghaus's forgetting curve and the spacing and testing effects. Each with its origin, mechanism, evidence, limits and a sentence to use.",
  whyItMatters:
    "These ideas explain things you meet every week: why the years seem to speed up, why every ministry deadline slips, why people remember a meeting or a visit by its best moment and its end, and why a raise or a new car stops feeling special. Knowing where each idea comes from and how strong its evidence is lets you use them in conversation without overclaiming, give honest dates at work, design better occasions, and memorise the whole Polymath track with a method that actually works.",
  competencies: ["pl-psychology"],
  prerequisites: [],
  estimatedHours: 3.3,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
