import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl09-principles-of-influence", en: "Cialdini's principles of influence", ar: "مبادئ التأثير لتشالديني", definition: md`Reciprocity, commitment and consistency, social proof, authority, liking, scarcity and unity: shortcuts that make people more likely to say yes.`, lesson: "pl09-l01", category: "pm" },
  { id: "pl09-reciprocity", en: "Reciprocity", ar: "المعاملة بالمثل (رد الجميل)", definition: md`The norm that we return favours, gifts and concessions, even unrequested ones.`, lesson: "pl09-l01", category: "pm" },
  { id: "pl09-door-in-the-face", en: "Door-in-the-face technique", ar: "أسلوب الطلب الكبير ثم التراجع", definition: md`Making a large request that will be refused, then the smaller real one; works through reciprocal concession.`, lesson: "pl09-l01", category: "pm" },
  { id: "pl09-commitment-consistency", en: "Commitment and consistency", ar: "الالتزام والاتساق", definition: md`After taking a stand, especially an active, public and voluntary one, people feel pressure to act consistently with it.`, lesson: "pl09-l01", category: "pm" },
  { id: "pl09-foot-in-the-door", en: "Foot-in-the-door technique", ar: "أسلوب القدم في الباب (الطلب الصغير أولاً)", definition: md`Securing a small request first to make a larger later request more likely (Freedman and Fraser, 1966).`, lesson: "pl09-l01", category: "pm" },
  { id: "pl09-social-proof", en: "Social proof", ar: "الدليل الاجتماعي", definition: md`Deciding what is correct by watching what similar others do, especially under uncertainty.`, lesson: "pl09-l01", category: "pm" },
  { id: "pl09-authority", en: "Authority (principle of)", ar: "مبدأ السلطة (الانقياد للخبير)", definition: md`The tendency to defer to legitimate experts and to symbols of authority such as titles and uniforms.`, lesson: "pl09-l01", category: "pm" },
  // l02
  { id: "pl09-liking", en: "Liking (principle of)", ar: "مبدأ الإعجاب (المودة)", definition: md`We say yes more easily to people we like; similarity, compliments, cooperation and familiarity raise liking.`, lesson: "pl09-l02", category: "pm" },
  { id: "pl09-mere-exposure", en: "Mere exposure effect", ar: "تأثير مجرد التعرض", definition: md`Repeated exposure to a neutral stimulus or person increases liking (Zajonc, 1968).`, lesson: "pl09-l02", category: "pm" },
  { id: "pl09-scarcity", en: "Scarcity (principle of)", ar: "مبدأ الندرة", definition: md`Things seem more valuable when rare, dwindling or about to be lost.`, lesson: "pl09-l02", category: "pm" },
  { id: "pl09-reactance", en: "Psychological reactance", ar: "المقاومة النفسية (رد الفعل على تقييد الحرية)", definition: md`The urge to restore a threatened freedom, which makes a restricted option more wanted (Brehm, 1966).`, lesson: "pl09-l02", category: "pm" },
  { id: "pl09-unity", en: "Unity (principle of)", ar: "مبدأ الوحدة (الانتماء المشترك)", definition: md`We say yes to those we see as part of our own group: shared family, place, faith or experience.`, lesson: "pl09-l02", category: "pm" },
  { id: "pl09-franklin-effect", en: "Benjamin Franklin effect", ar: "تأثير بنجامين فرانكلين", definition: md`A person who has done you a favour tends to like you more; plausible but thinly tested.`, lesson: "pl09-l02", category: "pm" },
  // l03
  { id: "pl09-dunbars-number", en: "Dunbar's number", ar: "رقم دنبار", definition: md`About 150 stable relationships a person can maintain, with nested layers of about 5, 15, 50, 150, 500 and 1,500; the precise number is debated.`, lesson: "pl09-l03", category: "institutional" },
  { id: "pl09-social-brain", en: "Social brain hypothesis", ar: "فرضية الدماغ الاجتماعي", definition: md`The idea that primate brains, especially the neocortex, grew to handle the demands of complex social life.`, lesson: "pl09-l03", category: "institutional" },
  { id: "pl09-matthew-effect", en: "Matthew effect", ar: "تأثير متّى (تراكم الأفضلية)", definition: md`Merton (1968): those already recognised get more credit and resources for the same work; cumulative advantage.`, lesson: "pl09-l03", category: "institutional" },
  { id: "pl09-preferential-attachment", en: "Preferential attachment", ar: "الارتباط التفضيلي", definition: md`In a growing network, new links go to nodes in proportion to the links they already have.`, lesson: "pl09-l03", category: "institutional" },
  { id: "pl09-pygmalion", en: "Pygmalion effect", ar: "تأثير بجماليون", definition: md`Higher expectations from a teacher or manager lead to higher performance; real but usually small.`, lesson: "pl09-l03", category: "pm" },
  { id: "pl09-golem", en: "Golem effect", ar: "تأثير غولم (التوقعات المنخفضة)", definition: md`Low expectations from a teacher or manager lead to lower performance.`, lesson: "pl09-l03", category: "pm" },
  { id: "pl09-self-fulfilling", en: "Self-fulfilling prophecy", ar: "النبوءة ذاتية التحقق", definition: md`A belief that causes the behaviour that makes it come true (term coined by Robert Merton, 1948).`, lesson: "pl09-l03", category: "pm" },
  { id: "pl09-maslow", en: "Maslow's hierarchy of needs", ar: "هرم ماسلو للاحتياجات", definition: md`Physiological, safety, love and belonging, esteem and self-actualisation (1943); the strict order is not well supported.`, lesson: "pl09-l03", category: "pm" },
  // l04
  { id: "pl09-overton-window", en: "Overton window", ar: "نافذة أوفرتون", definition: md`The range of policies that politicians can support at a given time without seeming extreme.`, lesson: "pl09-l04", category: "institutional" },
  { id: "pl09-pluralistic-ignorance", en: "Pluralistic ignorance", ar: "الجهل التعددي", definition: md`Most people privately reject a norm but believe most others accept it, so all go along.`, lesson: "pl09-l04", category: "institutional" },
  { id: "pl09-bystander-effect", en: "Bystander effect", ar: "تأثير المتفرج", definition: md`Each individual is less likely to help when others are present; groups nevertheless usually produce at least one helper in real conflicts.`, lesson: "pl09-l04", category: "institutional" },
  { id: "pl09-spotlight-effect", en: "Spotlight effect", ar: "تأثير الضوء المسلّط (تأثير بقعة الضوء)", definition: md`Overestimating how much others notice our appearance and actions (Gilovich, Medvec and Savitsky, 2000).`, lesson: "pl09-l04", category: "pm" },
];

export default glossary;
