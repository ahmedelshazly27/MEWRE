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
  id: "pl13",
  number: 13,
  title: "The modern world: 1900 to today",
  titleAr: "العالم الحديث: من عام 1900 حتى اليوم",
  summary:
    "The twentieth century and after, as a causal story: the First World War and the fall of the German, Austro-Hungarian, Russian and Ottoman empires, with the mandates and new states of the Middle East; the Russian revolutions, fascism and the Great Depression; the Second World War and the Holocaust; the Cold War, decolonisation, the Arab-Israeli conflict and the oil age; and the world since 1990: the end of the USSR, Kuwait's liberation, globalisation and China's rise, 9/11, 2008 and the digital age.",
  whyItMatters:
    "Almost every big conversation you will have, about borders in the region, oil prices, Iran, Palestine, China or the next financial crisis, rests on events from this century. Knowing them in order, with their causes and with both sides of contested stories, lets you speak precisely where others repeat slogans. It also explains your own world: Kuwait's independence, its oil wealth and its security ties were all made in these decades.",
  competencies: ["pl-history"],
  prerequisites: [],
  estimatedHours: 2.9,
  lessons: [l01, l02, l03, l04, l05],
  exam,
  glossary,
  formulas: [],
  references,
  cheatSheet,
  draft: false,
};

export default mod;
