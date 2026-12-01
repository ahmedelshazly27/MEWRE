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
  id: "pl23",
  number: 23,
  title: "Health and the human body",
  titleAr: "الصحة وجسم الإنسان",
  summary:
    "The evidence behind four everyday health levers: sleep (the two-process model, what chronic short sleep does, caffeine arithmetic, overstated claims); exercise (the London bus study, the dose-response curve, WHO guidelines, fitness and strength, healthy-user bias); nutrition (why diet science is weak, the solid core, the open debates, relative versus absolute risk); and stress (the stress response, allostatic load, Whitehall and job control, slow breathing and mindfulness). Each with what is solid, what is contested and how to say it.",
  whyItMatters:
    "Your work, your ventures and your family all run on your energy, attention and health, and these are the areas where advice is loudest and least reliable. Knowing the solid core lets you make a few high-value changes (sleep, movement, food defaults, control over stress) and ignore the noise. Knowing how to read a health claim lets you talk about health at a diwaniya or in a ministry meeting without spreading myths, and help the people around you do the same.",
  competencies: ["pl-science"],
  prerequisites: [],
  estimatedHours: 2,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
  draft: false,
};

export default mod;
