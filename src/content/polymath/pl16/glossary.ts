import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl16-natural-selection", en: "Natural selection", ar: "الانتقاء الطبيعي", definition: md`Variation, inheritance and differential reproduction together make favoured variants more common over generations (Darwin and Wallace, 1858).`, lesson: "pl16-l01", category: "technical" },
  { id: "pl16-fitness", en: "Fitness (biological)", ar: "الصلاحية التكيفية (اللياقة البيولوجية)", definition: md`Reproductive success relative to others in a given environment; not strength or worth.`, lesson: "pl16-l01", category: "technical" },
  { id: "pl16-common-descent", en: "Common descent", ar: "السلف المشترك", definition: md`All living things are related through shared ancestors; humans and chimpanzees are cousins, not ancestor and descendant.`, lesson: "pl16-l01", category: "technical" },
  { id: "pl16-sexual-selection", en: "Sexual selection", ar: "الانتقاء الجنسي", definition: md`Selection through mate choice or competition for mates, which can favour costly traits such as the peacock's tail.`, lesson: "pl16-l01", category: "technical" },
  { id: "pl16-genetic-drift", en: "Genetic drift", ar: "الانجراف الوراثي", definition: md`Random change in variant frequencies, strongest in small populations; evolution without selection.`, lesson: "pl16-l01", category: "technical" },
  { id: "pl16-antibiotic-resistance", en: "Antibiotic resistance", ar: "مقاومة المضادات الحيوية", definition: md`Bacteria surviving a drug that once killed them, because the drug selects resistant variants.`, lesson: "pl16-l01", category: "technical" },
  // l02
  { id: "pl16-gene", en: "Gene", ar: "الجين (المورِّثة)", definition: md`A stretch of DNA carrying instructions for a protein or a working RNA molecule; the unit of inheritance.`, lesson: "pl16-l02", category: "technical" },
  { id: "pl16-allele", en: "Allele", ar: "الأليل", definition: md`One version of a gene; each person carries two alleles of most genes, one from each parent.`, lesson: "pl16-l02", category: "technical" },
  { id: "pl16-dominant-recessive", en: "Dominant and recessive", ar: "السائد والمتنحي", definition: md`A dominant allele shows its effect with one copy; a recessive one only with two copies.`, lesson: "pl16-l02", category: "technical" },
  { id: "pl16-carrier", en: "Carrier", ar: "حامل الصفة الوراثية", definition: md`A person with one copy of a recessive variant: usually healthy, can pass it on.`, lesson: "pl16-l02", category: "technical" },
  { id: "pl16-double-helix", en: "Double helix", ar: "اللولب المزدوج", definition: md`DNA's structure: two complementary strands (A with T, G with C) wound round each other (1953).`, lesson: "pl16-l02", category: "technical" },
  { id: "pl16-codon", en: "Codon", ar: "الكودون (الرامزة)", definition: md`A three-base 'word' in the genetic code; 64 codons specify 20 amino acids and stop signals.`, lesson: "pl16-l02", category: "technical" },
  { id: "pl16-heritability", en: "Heritability", ar: "التوريث (معامل التوريث)", definition: md`$H^2 = V_G/V_P$: the share of trait variation in a population and environment that goes with genetic differences.`, lesson: "pl16-l02", category: "technical" },
  { id: "pl16-consanguinity", en: "Consanguineous marriage", ar: "زواج الأقارب", definition: md`Marriage between blood relatives; raises the chance that both parents carry the same rare recessive variant.`, lesson: "pl16-l02", category: "technical" },
  // l03
  { id: "pl16-germ-theory", en: "Germ theory of disease", ar: "نظرية الجراثيم", definition: md`Many diseases are caused by specific microorganisms (Pasteur and Koch, 1860s to 1880s).`, lesson: "pl16-l03", category: "technical" },
  { id: "pl16-miasma", en: "Miasma theory", ar: "نظرية الهواء الفاسد (الميازما)", definition: md`The older belief that disease comes from bad air; replaced by germ theory.`, lesson: "pl16-l03", category: "technical" },
  { id: "pl16-vaccine", en: "Vaccine", ar: "اللقاح", definition: md`A harmless version or part of a germ that trains the immune system; from Latin *vacca*, cow (Jenner, 1796).`, lesson: "pl16-l03", category: "technical" },
  { id: "pl16-r0", en: "Basic reproduction number (R0)", ar: "عدد التكاثر الأساسي", definition: md`Average number of people one case infects in a population with no immunity.`, lesson: "pl16-l03", category: "technical" },
  { id: "pl16-rct", en: "Randomised controlled trial", ar: "التجربة العشوائية المضبوطة", definition: md`A test in which chance assigns people to treatment or control, ideally blinded, so the groups differ only in the treatment.`, lesson: "pl16-l03", category: "technical" },
  { id: "pl16-placebo", en: "Placebo", ar: "الدواء الوهمي", definition: md`An inactive treatment given to the control group so that expectations are the same in both groups.`, lesson: "pl16-l03", category: "technical" },
  // l04
  { id: "pl16-neuron", en: "Neuron", ar: "الخلية العصبية (العصبون)", definition: md`A nerve cell that signals with all-or-none electrical pulses; about 86 billion in the human brain.`, lesson: "pl16-l04", category: "technical" },
  { id: "pl16-synapse", en: "Synapse", ar: "المشبك العصبي", definition: md`The junction where one neuron passes a chemical message to another.`, lesson: "pl16-l04", category: "technical" },
  { id: "pl16-plasticity", en: "Neuroplasticity", ar: "اللدونة العصبية", definition: md`The brain's ability to change its connections with use, throughout life.`, lesson: "pl16-l04", category: "technical" },
  { id: "pl16-hippocampus", en: "Hippocampus", ar: "الحُصين", definition: md`A structure deep in the temporal lobe, central to forming memories of facts and events and to navigation.`, lesson: "pl16-l04", category: "technical" },
  { id: "pl16-neuromyth", en: "Neuromyth", ar: "خرافة عصبية", definition: md`A popular false belief about the brain, such as the 10 per cent myth or left-brained and right-brained people.`, lesson: "pl16-l04", category: "technical" },
];

export default glossary;
