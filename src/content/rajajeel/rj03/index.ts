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
  id: "rj03",
  number: 3,
  title: "Thanks, praise and blessings: the reply system",
  titleAr: "الشكر والمديح والدعاء: نظام الردود",
  summary:
    "The Kuwaiti reply system for thanks, blessings and praise: the thanks ladder (مشكور، يعطيك العافية، تسلم، الله يخليك، ما قصرت) and its modest replies; blessings and their return (الله يحفظك، جزاك الله خير، الله يرحم والديك، بيض الله وجهك); praise without envy with ما شاء الله and تبارك الله for children, cars and houses; the daily blessings (نعيماً، صحة، بالعافية, the sneeze formula); and one algorithm that chooses the reply to any of them.",
  whyItMatters:
    "Thanks and blessings are the most frequent formulas in Kuwaiti speech, and each one expects a specific reply. Answering يعطيك العافية with العفو, or praising a child without ما شاء الله, marks you as someone not raised around these words, at the ministry as much as in the diwaniya. Getting the replies automatic makes every relationship, with elders, officials and family, start from goodwill.",
  competencies: ["rj-replies"],
  prerequisites: ["rj01"],
  estimatedHours: 2.7,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
