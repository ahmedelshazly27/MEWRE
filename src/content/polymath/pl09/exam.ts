import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "pl09-x1",
    type: "multi",
    prompt: md`A vendor's pitch to your directorate: "Our CEO, a former IRENA expert, asked me to bring you this free regional benchmark. Four Gulf utilities already use our platform, and we only have two pilot slots left this year. Could you confirm today that you would be open to a pilot?" Which principles are in play? (Select all that apply.)`,
    options: ["Authority", "Reciprocity", "Social proof", "Scarcity", "Commitment and consistency", "The Matthew effect"],
    answer: [0, 1, 2, 3, 4],
    explanation: md`Former IRENA expert (authority), free benchmark (reciprocity), four Gulf utilities (social proof), two slots left (scarcity), "confirm today that you would be open" (a small commitment). The Matthew effect is about cumulative advantage, not a lever in a pitch. Your defence: verify the utilities, ask for the slot limit in writing, and decline the commitment until evaluation.`,
    concepts: ["pl09.authority", "pl09.reciprocity", "pl09.social-proof", "pl09.scarcity", "pl09.commitment-consistency"],
    difficulty: 2,
  },
  {
    id: "pl09-x2",
    type: "numeric",
    prompt: md`Six engineers in a review each privately doubt a schedule. If each speaks up independently with probability 0.15, what is the probability that at least one speaks up? (give a probability)`,
    answer: 0.6229,
    tolerance: { abs: 0.003 },
    unit: "probability",
    explanation: md`$1 - 0.85^6 = 1 - 0.3771 = 0.6229$. Over a third of such meetings end in silence: pluralistic ignorance plus diffusion of responsibility. Raising each person's $p$ (a round of risks) changes this sharply.`,
    concepts: ["pl09.pluralistic-ignorance", "pl09.bystander"],
    difficulty: 2,
  },
  {
    id: "pl09-x3",
    type: "numeric",
    prompt: md`Using Dunbar's regression $\log_{10} N = 0.093 + 3.389\log_{10} C_R$, what group size does a neocortex ratio of $C_R = 4.5$ predict? (people, to the nearest whole number)`,
    answer: 202,
    tolerance: { abs: 2 },
    unit: "people",
    explanation: md`$\log_{10} 4.5 = 0.6532$; $3.389\times0.6532 = 2.2137$; $+0.093 = 2.3067$; $10^{2.3067} \approx 202.6$. A 10% higher ratio than 4.1 gives about 37% more people: the exponent amplifies uncertainty, one reason the precise 150 is contested.`,
    concepts: ["pl09.dunbar"],
    difficulty: 2,
  },
  {
    id: "pl09-x4",
    type: "decision",
    prompt: md`At a diwaniya, a respected guest says: "Studies show bystanders never help: 38 people watched a woman being killed in New York and did nothing." Others nod. What is your best response?`,
    options: [
      { text: "Stay silent; correcting an elder in a diwaniya is impolite.", score: 0.3, feedback: "Respectful, but you let a myth stand. There is a way to add information without contradicting him." },
      { text: "\"That story shocked everyone at the time. Interestingly, later research found the newspaper exaggerated it, and recent CCTV studies show that in most real conflicts someone does step in. The lesson people take now is to point at one person and give them a job.\"", score: 1, feedback: "Acknowledges the story, corrects it gently with evidence and ends with something useful. Story first, correction second, no lecture." },
      { text: "\"That is completely wrong, it is a famous myth.\"", score: 0.4, feedback: "Accurate but blunt; in that setting it can cost more than it gains." },
    ],
    explanation: md`Bring an idea into conversation as a story with a twist, not a correction. Manning, Levine and Collins (2007) and Philpot et al. (2019 online) are the evidence behind the twist.`,
    concepts: ["pl09.bystander"],
    difficulty: 2,
  },
  {
    id: "pl09-x5",
    type: "mcq",
    prompt: "Which pairing of idea and evidence status is most accurate?",
    options: [
      "Maslow's pyramid: strongly confirmed in its strict order",
      "Pygmalion effect: real but usually small; largest when expectations are formed early",
      "Benjamin Franklin effect: one of the most replicated findings in psychology",
      "Dunbar's number: precisely 150 for everyone",
    ],
    answer: 1,
    explanation: md`Jussim and Harber (2005) and Raudenbush (1984) support the second. Maslow's strict order is weakly supported (Tay and Diener 2011), Franklin's effect is thinly tested and Dunbar's precise number is contested (Lindenfors et al. 2021).`,
    concepts: ["pl09.pygmalion-golem", "pl09.maslow", "pl09.franklin-effect", "pl09.dunbar"],
    difficulty: 2,
  },
  {
    id: "pl09-x6",
    type: "order",
    prompt: "You want the ministry to adopt a new procurement model that directors currently consider unusual. Order the steps, drawing on the Overton window, social proof, authority and commitment.",
    items: [
      "Publish or circulate a short study and regional comparison so the idea becomes discussable",
      "Bring a respected independent voice (a KISR researcher or a regional procurer) to a briefing",
      "Ask directors to agree evaluation criteria for a small pilot",
      "Run a small, visible pilot and report results against those criteria",
      "Propose wider adoption, citing the pilot and comparable bodies",
    ],
    explanation: md`Move the window first (make it sayable), reduce doubt (authority and social proof), secure a small commitment, create an early visible win (Matthew effect), then make the full request.`,
    concepts: ["pl09.overton", "pl09.authority", "pl09.commitment-consistency", "pl09.matthew"],
    difficulty: 3,
  },
  {
    id: "pl09-x7",
    type: "decision",
    prompt: md`You present your startup to an investor in Kuwait who is a distant relative of a friend. You know a second investor is "interested" but has not committed. The investor asks: "Is anyone else in?" What do you say?`,
    options: [
      { text: "\"Yes, several investors are in and we are nearly full.\"", score: 0, feedback: "False social proof and false scarcity. In a small market it will be found out, and trust will not recover." },
      { text: "\"One other investor is looking seriously; nobody has committed yet. We plan to close by the end of next month, so I would value your view before then.\"", score: 1, feedback: "True social proof, a real deadline and an invitation. Honest levers are still levers." },
      { text: "\"I cannot say.\"", score: 0.4, feedback: "Defensible, but evasive; it invites suspicion where a true, modest answer would build trust." },
    ],
    explanation: md`The honesty test: is the lever true, and does the outcome serve them too? A small, accurate statement beats an inflated one, especially where unity and reputation travel fast.`,
    concepts: ["pl09.social-proof", "pl09.scarcity", "pl09.ethical-influence", "pl09.unity"],
    difficulty: 2,
  },
  {
    id: "pl09-x8",
    type: "multi",
    prompt: "Which statements about the spotlight effect and the illusion of transparency are supported? (Select all that apply.)",
    options: [
      "People overestimate how much others notice their appearance",
      "People think their nervousness is more visible than it is",
      "Telling speakers about the illusion of transparency can improve their talks",
      "Nobody ever notices anything about you",
      "It is caused by anchoring on one's own experience and adjusting too little",
    ],
    answer: [0, 1, 2, 4],
    explanation: md`Gilovich, Medvec and Savitsky (2000); Savitsky and Gilovich (2003). "Nobody notices" overstates it: people notice less than you think, not nothing.`,
    concepts: ["pl09.spotlight"],
    difficulty: 1,
  },
  {
    id: "pl09-x9",
    type: "short",
    prompt: md`Prepare a two-minute talk outline for a ministry lunch-and-learn titled "Why people say yes". Use at least four ideas from this module, each introduced with a story or example first and the name second. Include one correction of a popular myth and end with one practical rule for colleagues.`,
    rubric: [
      "Uses at least four ideas from the module accurately (for example reciprocity, social proof, the bystander correction, the spotlight effect, Pygmalion).",
      "Each idea is introduced through a concrete story or work example before the name is given.",
      "Includes at least one myth correction stated accurately (Genovese, Maslow's pyramid, the size of the Pygmalion effect, Dunbar's precise 150).",
      "Contains an honesty or ethics point (true levers only, gift rules, wasta).",
      "Ends with one memorable practical rule colleagues can use the next day.",
      "Fits two minutes (about 250 to 300 words) and suits a ministry audience.",
    ],
    modelAnswer: md`**Opening (story):** "Last year a contractor brought our team dates, a free study and a 'Doctor' on his slides. None of it was wrong, but all of it worked on us. That is what this talk is about."

**1. Reciprocity:** the free study made us feel we owed him a fair hearing. Name: reciprocity (Cialdini). Rule: during a tender, gifts go through the formal process.

**2. Social proof:** "Four Gulf utilities use us." Under uncertainty, we copy similar others. Ask which utilities, and what exactly they did.

**3. Pluralistic ignorance and the bystander myth:** the famous story of 38 New Yorkers who watched a murder was exaggerated; CCTV studies show that in about nine out of ten real conflicts someone steps in. But in our meetings, everyone doubting a date and nobody saying it is real. Name: pluralistic ignorance.

**4. Pygmalion:** what we expect of junior engineers tends to come true a little, through the tasks and feedback we give. The effect is smaller than the legend, but it is ours to set.

**Close (rule):** "When everyone is nodding, ask each person for one risk, and start with yourself."`,
    explanation: md`The best outlines tell stories first, name ideas second, correct at least one myth accurately and leave one rule people will remember.`,
    concepts: ["pl09.reciprocity", "pl09.social-proof", "pl09.pluralistic-ignorance", "pl09.bystander", "pl09.pygmalion-golem"],
    difficulty: 3,
  },
];

export default exam;
