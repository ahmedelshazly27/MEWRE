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
  id: "pl15",
  number: 15,
  title: "Physics and the universe",
  titleAr: "الفيزياء والكون",
  summary:
    "The big ideas of physics in four lessons: Newton's laws and universal gravitation, the clockwork universe and chaos; energy, heat and entropy, the Carnot limit and the arrow of time; Maxwell's fields, Einstein's relativity, E = mc² and the GPS clock corrections; light quanta, uncertainty and quantum probability, the Big Bang, the scale of the universe and the open questions of dark matter and dark energy. Each with its history, real numbers and the common misconceptions.",
  whyItMatters:
    "You work in energy, and energy is physics: the Carnot limit sets how much fuel every power plant burns per kWh, and photons and band gaps set what a solar panel can ever deliver. These ideas also make you a sharp filter for impossible vendor claims, from over-efficient engines to 'quantum' products. And they are the big story every educated person should be able to tell well: one law for apples and moons, why time runs forwards, why GPS needs Einstein, and how much of the universe we still do not understand.",
  competencies: ["pl-science"],
  prerequisites: [],
  estimatedHours: 2.1,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
  draft: false,
};

export default mod;
