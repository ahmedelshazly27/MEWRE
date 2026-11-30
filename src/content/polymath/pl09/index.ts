import type { Module } from "../../schema";
import l01 from "./l01";
import l02 from "./l02";
import l03 from "./l03";
import l04 from "./l04";
import exam from "./exam";
import glossary from "./glossary";
import formulas from "./formulas";
import references from "./references";
import cheatSheet from "./cheatsheet";

const mod: Module = {
  id: "pl09",
  number: 9,
  title: "People, influence and society",
  titleAr: "الناس والتأثير والمجتمع",
  summary:
    "The big ideas about how people influence each other and behave in groups: Cialdini's seven principles of influence (reciprocity, commitment and consistency, social proof, authority, liking, scarcity, unity) and the Benjamin Franklin effect; Dunbar's number and its debate; the Matthew effect and preferential attachment; the Pygmalion and Golem effects; Maslow's hierarchy and its weak evidence; the Overton window; pluralistic ignorance; the bystander effect with the Kitty Genovese correction and the 2019 CCTV reanalysis; and the spotlight effect. Each idea comes with its origin, mechanism, evidence strength, limits and a sentence to use in conversation.",
  whyItMatters:
    "Every result you need, at the ministry, with investors or in the family, depends on other people saying yes, speaking up or trusting you. These ideas let you ask honestly and persuasively, notice when the levers are being pulled on you, lead a team through expectations, and break the silence in meetings. They are also some of the most quoted ideas in any conversation, so knowing which parts are solid and which are myths sets you apart.",
  competencies: ["pl-society"],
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
