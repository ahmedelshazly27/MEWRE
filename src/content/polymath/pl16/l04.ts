import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl16-l04",
  title: "The brain: neurons, plasticity, memory and sleep (and the myths)",
  summary:
    "A 20-watt organ with about 86 billion neurons; how neurons signal and why connections change with use (Hebb, plasticity, the London taxi drivers); how memory works and why it is reconstructive (H.M., Loftus); what sleep does for memory and what lack of it does to judgement; and how to spot pop neuroscience, from the 10 per cent myth to left-brain and right-brain people.",
  minutes: 35,
  takeaway:
    "Your brain is a network that rewires with use, rebuilds memories each time you recall them, and consolidates them in sleep; most catchy 'brain facts' sold to managers are myths.",
  apply:
    "This week, before any decision meeting that follows a short night, write down your decision and your reasons, then sleep on it and reread them the next morning before you commit. Note whether anything changed.",
  objectives: [
    "You can explain how a neuron signals and why 'cells that fire together wire together' describes learning.",
    "You can describe evidence for adult plasticity and the limits of that evidence.",
    "You can explain memory as encoding, consolidation and retrieval, with H.M. and Loftus as examples, and what sleep adds.",
    "You can recognise and correct the main neuromyths (10 per cent, left versus right brain, learning styles, brain training).",
  ],
  concepts: [
    { id: "pl16.neuron-synapse", name: "Neurons and synapses", description: "The brain has about 86 billion neurons that signal with all-or-none electrical pulses along axons and pass messages to other neurons chemically across synapses; it uses about 20 per cent of resting energy.", competency: "pl-science", related: ["pl16.plasticity"] },
    { id: "pl16.plasticity", name: "Neuroplasticity", description: "Connections between neurons strengthen or weaken with use throughout life (Hebb, 1949: cells that fire together wire together); adults keep plasticity, though less than children.", competency: "pl-science", related: ["pl16.neuron-synapse", "pl16.memory-systems"] },
    { id: "pl16.memory-systems", name: "Memory systems and reconstruction", description: "Memory is encoded, consolidated and retrieved; declarative memory (facts and events) depends on the hippocampus, procedural memory (skills) does not (patient H.M.), and recall rebuilds memories, so it can distort them (Loftus).", competency: "pl-science", related: ["pl16.plasticity", "pl16.sleep-memory"] },
    { id: "pl16.sleep-memory", name: "Sleep and memory", description: "Sleep, in roughly 90-minute cycles of non-REM and REM stages, helps consolidate memories; lack of sleep impairs attention and judgement, about 17 hours awake impairing performance as much as moderate alcohol.", competency: "pl-science", related: ["pl16.memory-systems"] },
    { id: "pl16.neuromyths", name: "Neuromyths", description: "Popular false beliefs about the brain: we use only 10 per cent of it; people are left-brained or right-brained; teaching to learning styles helps; brain-training games raise general intelligence.", competency: "pl-science", related: ["pl16.neuron-synapse", "pl16.plasticity"] },
  ],
  scenarios: [
    {
      id: "pl16-s1",
      title: "The whole-brain leadership workshop",
      context: md`A training vendor offers your department a two-day "whole-brain leadership" workshop for 30 staff at about KWD 9,000. Each participant takes a questionnaire that classifies them as **left-brained** (logical, analytical) or **right-brained** (creative, intuitive), and teams are then "balanced" by brain type. Your director likes it and asks your view.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The director says: "It is based on neuroscience, they showed us brain scans. Shall we sign?"`,
          choices: [
            { text: "Sign it: brain scans make it scientific.", score: 1, feedback: "Pictures of brains make claims look more credible than they are. The left-brain and right-brain personality idea is not supported by the evidence." },
            { text: "Say the left-brain and right-brain personality idea is a myth, explain briefly why, and ask what outcome the director actually wants from the workshop.", next: "n2", score: 9, feedback: "Correct on the science and constructive: you move from the label to the goal." },
            { text: "Reject it flatly as nonsense and say nothing more.", next: "n2", score: 5, feedback: "Right on the science, but you leave the director with no path to what they wanted." },
          ],
        },
        n2: {
          md: md`The director replies: "Fine, but I want people from planning and engineering to work together better. What would you do instead?"`,
          choices: [
            { text: "Propose a cheaper, testable alternative: mixed project teams on a real problem with a facilitator, and measure something concrete (decisions closed, rework) in a pilot group against a comparison group.", score: 10, feedback: "You turn a myth into a measured experiment, using lesson 3's fair-test logic." },
            { text: "Suggest the same vendor but without the questionnaire.", score: 5, feedback: "Better, but you are still buying without a way to tell if it works." },
            { text: "Suggest a brain-training app for everyone instead.", score: 1, feedback: "Brain-training games improve the games themselves; there is little evidence they improve general thinking or teamwork." },
          ],
        },
      },
      concepts: ["pl16.neuromyths"],
    },
  ],
  sections: [
    {
      layer: "theory",
      title: "The 20-watt network that rewires itself",
      blocks: [
        {
          kind: "md",
          md: md`### A puzzle to start

Your brain is about **2 per cent** of your body weight but uses about **20 per cent** of your energy at rest. It runs on roughly the power of a dim light bulb. With that, it recognises a face in a fraction of a second, speaks two languages and remembers a conversation from ten years ago. Yet it also forgets where you parked, invents details in memories you are sure of, and falls apart after a night without sleep. **How can one organ be so capable and so unreliable?**

### Neurons: the parts

The human brain has about **86 billion neurons** (a careful count published in 2009 by Suzana Herculano-Houzel's group in Brazil, which replaced the old round "100 billion"), plus a similar number of support cells (**glia**).

- A neuron receives signals through branching **dendrites** and sends its own down a long **axon**.
- The signal is an **action potential**: an electrical pulse that is **all-or-none** (it fires fully or not at all) and lasts about a millisecond. Strength is coded by **how often** it fires, not by how big the pulse is.
- At the end of the axon, the message crosses a tiny gap, the **synapse**, by **chemical messengers** (neurotransmitters such as glutamate, GABA, dopamine, serotonin).
- Each neuron connects to thousands of others: in total something like **100 trillion** synapses (estimates vary widely).
- Axons wrapped in fatty **myelin** conduct much faster: roughly 1 metre per second for thin unwrapped fibres up to about 100 metres per second for thick myelinated ones.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Cajal and Golgi?",
          md: md`**When and where:** Italy and Spain, 1870s to 1900s, when microscopes were good enough to see cells but nobody knew whether the brain was one continuous web or made of separate cells. **Camillo Golgi** (1843 to 1926), an Italian physician, invented a silver stain in 1873 that coloured a few neurons black in full detail. **Santiago Ramón y Cajal** (1852 to 1934), a Spanish doctor and gifted artist, used Golgi's stain to draw thousands of neurons and argued that the brain is made of **separate cells** that touch at contacts, the **neuron doctrine**. Golgi disagreed. They shared the Nobel Prize in 1906, and used their Nobel lectures to defend opposite views. Cajal was right; electron microscopes confirmed the synaptic gap in the 1950s.`,
        },
        {
          kind: "md",
          md: md`### Plasticity: the network rewires with use

**Neuroplasticity** is the brain's ability to change its connections. The key idea came from the psychologist **Donald Hebb** in 1949: when one neuron repeatedly helps to fire another, the connection between them grows stronger. The slogan **"cells that fire together wire together"** is a later paraphrase (by the neuroscientist Carla Shatz, 1992). In 1973, Tim Bliss and Terje Lømo found a physical version in the hippocampus of rabbits: **long-term potentiation**, a lasting strengthening of synapses after repeated stimulation.

The most quoted human example: **London taxi drivers**, who must memorise the city's roughly 25,000 streets to pass "the Knowledge". In 2000, Eleanor Maguire's team found that the rear part of their **hippocampus** (a seahorse-shaped structure deep in the brain, central to memory and navigation) was larger than in comparison subjects, and larger the longer they had driven. A later study followed trainees over time and found the change in those who qualified.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Donald Hebb, and what was the taxi driver study?",
          md: md`**Donald Hebb** (1904 to 1985) was a Canadian psychologist at McGill University in Montreal. In *The Organization of Behavior* (1949), written when psychology mostly ignored the brain, he proposed how learning could be stored in connections between neurons; most of modern learning theory, and even the idea behind artificial neural networks, echoes him. **Eleanor Maguire** was an Irish neuroscientist at University College London. Her studies of licensed London taxi drivers, from 2000, used brain scans to compare people whose jobs demand a huge mental map with people whose jobs do not. They became the classic evidence that the **adult** brain changes structure with intense practice.`,
        },
        {
          kind: "explain",
          prompt: "Why does the follow-up study of taxi trainees matter more than the original comparison of drivers with non-drivers?",
          answer: "The original comparison is a correlation: perhaps people with a larger hippocampus are better at navigation and so become taxi drivers. Following trainees over time and seeing the change appear in those who qualified points to practice causing the change, not the change causing the career. It is the difference between a snapshot and a before-and-after with a comparison group.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Plasticity claims that are contested or oversold",
          md: md`- **New neurons in adults.** Whether the adult human hippocampus keeps making new neurons is genuinely disputed: two major studies in 2018 reached opposite conclusions. Do not state it as fact either way.
- **"Rewire your brain in 21 days."** Plasticity is real but slow and specific: you get better at what you practise, not at everything.
- **Brain-training games.** Large reviews (for example Simons and colleagues, 2016) find people improve at the trained games but find little good evidence of improvement in everyday thinking or intelligence.`,
        },
        {
          kind: "md",
          md: md`### Memory: built, stored, rebuilt

A memory passes through three stages: **encoding** (taking it in, which needs attention), **consolidation** (stabilising it over hours to years, partly during sleep) and **retrieval** (calling it back). Retrieval does not replay a recording; it **rebuilds** the memory, and each rebuild can change it.

Two cases you should know:

- **H.M.** In 1953, to treat severe epilepsy, surgeons removed parts of both medial temporal lobes, including most of the hippocampus, from a 27-year-old American, Henry Molaison, known in research as H.M. His seizures improved, but he could no longer form new memories of facts and events. Yet the psychologist **Brenda Milner** showed that he got better day by day at drawing a star while looking in a mirror, while having no memory of ever practising. Lesson: there are **different memory systems**. **Declarative** memory (facts and events) needs the hippocampus; **procedural** memory (skills) does not.
- **Loftus's car crash.** In 1974, Elizabeth Loftus and John Palmer showed students a film of a car accident, then asked how fast the cars were going when they "hit" or "smashed into" each other. The verb changed the estimate, and a week later the "smashed" group was more likely to report seeing broken glass. There was none.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were H.M., Brenda Milner and Elizabeth Loftus?",
          md: md`**Henry Molaison** (1926 to 2008) lived in Connecticut in the United States; his 1953 operation was performed by the surgeon William Scoville at a time when such brain surgery was experimental and its effect on memory unknown. He was studied for over fifty years and is probably the most studied patient in the history of brain science. **Brenda Milner**, a British-born Canadian psychologist at the Montreal Neurological Institute, did the first systematic studies of him from the late 1950s and founded much of the science of memory. **Elizabeth Loftus** (born 1944), an American psychologist, showed from the 1970s how questions and suggestions alter memories. Her work changed how police interview witnesses and how courts weigh eyewitness testimony.`,
        },
        {
          kind: "timeline",
          title: "How we came to understand the brain",
          events: [
            { year: 1906, label: "Cajal and Golgi share the Nobel Prize", detail: "The brain is made of separate neurons." },
            { year: 1949, label: "Hebb's learning rule", detail: "Connections strengthen with use." },
            { year: 1953, label: "H.M.'s operation; REM sleep discovered", detail: "Memory systems and sleep stages." },
            { year: 1973, label: "Long-term potentiation", detail: "Bliss and Lømo: synapses strengthen physically." },
            { year: 1974, label: "Loftus and Palmer's car-crash study", detail: "Memory is reconstructed." },
            { year: 2000, label: "London taxi driver study", detail: "Adult brain structure changes with practice." },
            { year: 2009, label: "86 billion neurons counted", detail: "Azevedo, Herculano-Houzel and colleagues." },
          ],
          caption: "Anchor dates: 1906 (neurons), 1949 (Hebb), 1953 (H.M. and REM).",
        },
        {
          kind: "chart",
          chart: "bar",
          title: "One word changes the memory (Loftus and Palmer, 1974)",
          xKey: "verb",
          xLabel: "Verb in the question",
          yLabel: "Mean speed estimate (mph)",
          series: [{ key: "mph", label: "Estimated speed" }],
          data: [
            { verb: "smashed", mph: 40.5 },
            { verb: "collided", mph: 39.3 },
            { verb: "bumped", mph: 38.1 },
            { verb: "hit", mph: 34.0 },
            { verb: "contacted", mph: 31.8 },
          ],
          caption: "Mean estimates as usually reported from the original study (students watching the same film). Same event, different question, different memory.",
        },
        {
          kind: "md",
          md: md`### Sleep: when memory is consolidated

Sleep runs in cycles of roughly **90 minutes**, four to six a night, through lighter and **deep non-REM** sleep and **REM** sleep (rapid eye movement, when most vivid dreams occur; discovered in 1953 by Eugene Aserinsky and Nathaniel Kleitman at the University of Chicago). Deep sleep comes mostly early in the night, REM mostly late.

What is solid:

- **Sleep helps consolidate memories.** People who sleep after learning remember more than those who stay awake for the same time; brain recordings show the hippocampus "replaying" recent patterns during deep sleep.
- **Lack of sleep impairs attention and judgement.** In a well-known 1997 study (Dawson and Reid, *Nature*), after about **17 hours awake** performance on a tracking task fell to the level seen with a blood alcohol concentration of about **0.05 per cent**, and after about 24 hours to about 0.10 per cent.
- **Adults** are advised by the main sleep medicine societies to sleep **7 hours or more** regularly.`,
        },
        {
          kind: "explain",
          prompt: "Why might 'I will stay up and study all night' backfire for an exam the next morning?",
          answer: "Because consolidation, the stabilising of new memories, happens largely during sleep, so cutting sleep weakens the storage of what you just studied. And sleep loss also impairs attention and retrieval on the day, so you recall less of what you did learn. You trade hours of study for worse storage and worse recall.",
        },
        { kind: "sources", refs: ["pl16-r9", "pl16-r10"] },
      ],
    },
    {
      layer: "applied",
      title: "Estimating the brain with numbers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "How many watts does your brain use?",
          given: md`An adult at rest uses about 2,000 kcal a day. The brain takes about 20 per cent of resting energy. 1 kcal = 4,184 J; a day has 86,400 s.`,
          steps: [
            { md: md`**Daily energy in joules:** $2{,}000 \times 4{,}184 = 8.37 \times 10^{6}$ J.` },
            { md: md`**Whole-body power:** $8.37 \times 10^6 / 86{,}400 \approx 97$ W.` },
            { md: md`**Brain power:** $0.2 \times 97 \approx 19$ W, about **20 watts**.` },
            { md: md`**Per neuron:** $20\ \text{W} / (8.6\times10^{10}) \approx 2\times10^{-10}$ W each.` },
          ],
          result: md`About 20 W: less than a laptop. Expensive for its weight (2 per cent of the body, 20 per cent of the energy), which is one reason the "we use only 10 per cent" myth makes no sense: evolution does not keep a costly organ 90 per cent idle.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: synapses and signal delays",
          given: md`Take 86 billion neurons with an average of about 1,000 synapses each (a low-end estimate). A nerve signal travels from your toe to your spinal cord, about 1.2 m, on myelinated fibres at about 60 m/s.`,
          steps: [
            { md: md`Synapses: $8.6\times10^{10} \times 10^{3}$.` },
            { md: md`$8.6\times10^{13}$, that is about **86 trillion**.`, hidden: true, check: { prompt: "Number of synapses (in trillions)", answer: 86, unit: "trillion", tolerance: { abs: 1 } } },
            { md: md`Delay from toe to spinal cord: $1.2/60$ s.` },
            { md: md`$0.02$ s, that is **20 milliseconds**.`, hidden: true, check: { prompt: "Signal travel time (ms)", answer: 20, unit: "ms", tolerance: { abs: 1 } } },
          ],
          result: md`With 1,000 to 10,000 synapses per neuron the total is roughly $10^{14}$ to $10^{15}$: "about 100 trillion" is a fair round figure. And nerve signals are fast for biology but millions of times slower than electricity in a wire; the brain wins by doing a vast amount in parallel.`,
        },
        {
          kind: "question",
          question: {
            id: "pl16-l04-p1",
            type: "mcq",
            prompt: "After H.M.'s operation he could improve at mirror drawing over several days without remembering practising. What does this show?",
            options: [
              "Memory is a single system located in the hippocampus",
              "Skill (procedural) memory can work without the hippocampus, while memory for facts and events (declarative) depends on it",
              "He was pretending not to remember",
              "Practice does not need any memory",
            ],
            answer: 1,
            explanation: md`Brenda Milner's work with H.M. separated memory systems: his declarative memory for new events was lost, his procedural learning was intact.`,
            concepts: ["pl16.memory-systems"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Pop neuroscience: how to spot it and what to say",
      blocks: [
        {
          kind: "md",
          md: md`### The common neuromyths

| Myth | What the evidence shows |
|---|---|
| **"We use only 10 per cent of our brain"** | Imaging shows activity across the whole brain over a day; damage to almost any area has effects; and an idle 90 per cent would waste a fifth of the body's energy. The origin of the myth is unclear (it is often loosely blamed on misquotes of the psychologist William James and on early twentieth-century self-help writing). |
| **"People are left-brained (logical) or right-brained (creative)"** | Some functions are **lateralised**: language is mainly in the left hemisphere in most right-handed people. But a 2013 University of Utah study of about 1,000 brain scans found no evidence that individuals are "left-brained" or "right-brained" overall. Creativity and logic both use both sides. |
| **"Teach to learning styles"** (visual, auditory, kinaesthetic) | People have preferences, but a 2008 review (Pashler and colleagues) found no good evidence that matching teaching to a style improves learning. |
| **"Dopamine is the pleasure chemical"** | Dopamine is more about **wanting**, motivation and learning from prediction errors than about pleasure itself. "Dopamine detox" is a metaphor, not physiology. |
| **"Brain-training games make you smarter"** | You get better at the games; transfer to general intelligence or daily life is weak. |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Where did the left-brain right-brain idea come from?",
          md: md`In the 1960s, the American neuroscientist **Roger Sperry** (1913 to 1994) and his student **Michael Gazzaniga** studied **split-brain patients**: people whose corpus callosum, the thick bridge of fibres joining the two hemispheres, had been cut to stop severe epileptic seizures spreading. In careful tests that showed information to one hemisphere only, the two halves showed different specialisms, for example the left hemisphere usually able to name what it saw. Sperry won a Nobel Prize in 1981. Popular books and management courses in the 1970s and 1980s turned these narrow laboratory findings into personality types, which the research never showed.`,
        },
        {
          kind: "md",
          md: md`### How to spot pop neuroscience

1. **Brain pictures as decoration.** A coloured scan proves little by itself; ask what was compared with what.
2. **A region for every trait.** "The leadership centre lights up" is almost always too simple; most functions use networks.
3. **Neuro-prefix marketing.** "Neuro-leadership", "neuro-sales": ask for the trial, not the anatomy.
4. **From rats to boardrooms.** A finding in mice or in a lab task may not transfer to people in real settings.

**Non-example:** "Practising Arabic calligraphy daily for a year will change how your brain handles fine hand movements" is **not** a myth: it is a specific, plausible plasticity claim of the kind supported by evidence on skill learning. The myths are the sweeping, general ones.

**Say it well:** "The brain really does rewire with practice, but specifically: you get better at what you practise. And the left-brain right-brain personality thing is a myth; both halves work together on almost everything."

### Using this for yourself

- **Study like the brain works:** test yourself instead of rereading, space it out, and sleep after learning (the method behind this academy, see pl04).
- **Treat memory as evidence, not a recording:** in disputes about "what was agreed in the meeting", minutes written the same day beat confident recollection.
- **Protect sleep before decisions:** a short night has costs you do not feel; you feel fine while being measurably worse.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Sleep claims that go beyond the evidence",
          md: md`Some popular books on sleep make stronger claims than studies support (for example that any sleep under a certain number of hours sharply raises the risk of specific diseases, or exact percentages for memory loss). The idea that sleep "washes" waste out of the brain (the glymphatic system) came from mouse studies from 2013; a 2024 mouse study challenged it, and how it works in humans is unsettled. The solid core is above: consolidation, impairment from sleep loss, and 7 hours or more for adults. Module pl23 covers sleep and health in more depth.`,
        },
        { kind: "xref", to: "pl04.spacing-effect", note: "The spacing and testing effects: how to study in line with how memory consolidates." },
        { kind: "scenario", scenario: "pl16-s1" },
        {
          kind: "question",
          question: {
            id: "pl16-l04-p2",
            type: "short",
            prompt: md`A colleague says in a meeting: "I am a right-brain person, so do not give me the spreadsheets, give me the creative work." In 80 to 120 words, write a reply that is friendly and not embarrassing for him in front of others, corrects the myth accurately, and keeps the useful part (people do have different strengths).`,
            rubric: [
              "Friendly and face-saving; does not mock the colleague in public.",
              "States accurately that the left-brain and right-brain personality idea is not supported: both hemispheres work together on logic and creativity.",
              "Mentions what is true (some lateralisation, such as language mostly on the left; or the split-brain origin) without jargon.",
              "Keeps the useful part: people do have different strengths and preferences, built by practice.",
              "Ends with a constructive suggestion about dividing the work.",
            ],
            modelAnswer: md`"Ha, fair enough, I would rather do the creative part too! Funnily enough, the left-brain right-brain thing turns out to be a myth: it came from studies of patients whose brain halves had been surgically separated, and scans of normal people show we all use both sides for logic and creativity. Language is mostly on the left, but that is about it. What is true is that we each have strengths we have built up by practice, and you are clearly good at the creative side. So let us split it that way: you take the concept and story, and I will do the numbers, then we check each other's part."`,
            explanation: md`Correcting a myth in public works best when it is light, accurate and keeps the person's real point (different strengths) intact.`,
            concepts: ["pl16.neuromyths"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend, without jargon, why your memory of an event can feel certain and still be wrong.",
          keyPoints: [
            "A memory is not a recording; the brain rebuilds it each time you recall it.",
            "Rebuilding uses current knowledge, expectations and the questions you are asked, which can add or change details.",
            "Loftus showed that changing one word in a question ('smashed' versus 'hit') changed speed estimates and made people remember broken glass that was not there.",
            "Feeling confident does not show accuracy; confidence can grow with retelling.",
            "So notes written at the time beat confident memory, which is why minutes and contemporaneous records matter.",
          ],
        },
        { kind: "widget", widget: "concept-map", props: { module: "pl16" }, caption: "How the four lessons of this module connect: selection, genes, germs and the brain." },
        { kind: "sources", refs: ["pl16-r9", "pl16-r10"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl16-l04-q1",
      type: "mcq",
      prompt: "Roughly how many neurons does an adult human brain contain?",
      options: ["About 86 million", "About 86 billion", "About 86 trillion", "About 1 billion"],
      answer: 1,
      explanation: md`About 86 billion (Azevedo, Herculano-Houzel and colleagues, 2009). The synapses number roughly 100 trillion.`,
      concepts: ["pl16.neuron-synapse"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl16-l04-q2",
      type: "numeric",
      prompt: md`A person uses 2,400 kcal a day at rest, and the brain takes 20 per cent. What is the brain's average power in watts? (1 kcal = 4,184 J; 86,400 s in a day.)`,
      answer: 23.2,
      tolerance: { abs: 0.3 },
      unit: "W",
      explanation: md`$2{,}400 \times 4{,}184 / 86{,}400 = 116.2$ W for the body; $0.2 \times 116.2 = 23.2$ W for the brain.`,
      concepts: ["pl16.neuron-synapse"],
      difficulty: 2,
    },
    {
      id: "pl16-l04-q3",
      type: "mcq",
      prompt: "Which finding best supports the claim that the adult brain changes its structure with intensive practice?",
      options: [
        "Split-brain patients show different abilities in each hemisphere",
        "London taxi trainees who qualified showed growth in part of the hippocampus over the training period",
        "People use only 10 per cent of their brain",
        "REM sleep was discovered in 1953",
      ],
      answer: 1,
      explanation: md`The follow-up of trainees adds a before-and-after to the original correlation between driving and hippocampus size.`,
      concepts: ["pl16.plasticity"],
      difficulty: 2,
    },
    {
      id: "pl16-l04-q4",
      type: "multi",
      prompt: "Which of these are neuromyths? (Select all that apply.)",
      options: [
        "We use only 10 per cent of our brains",
        "Language is mainly processed in the left hemisphere in most right-handed people",
        "People are either left-brained or right-brained in personality",
        "Matching teaching to a learner's preferred learning style improves learning",
        "Sleep helps consolidate memories",
      ],
      answer: [0, 2, 3],
      explanation: md`Language lateralisation and sleep consolidation are well supported. The 10 per cent myth, brain-type personalities and learning-style matching are not.`,
      concepts: ["pl16.neuromyths", "pl16.sleep-memory"],
      difficulty: 1,
    },
    {
      id: "pl16-l04-q5",
      type: "mcq",
      prompt: "In Loftus and Palmer's 1974 study, what changed people's estimates of a car's speed and their memory of broken glass?",
      options: [
        "How long they watched the film",
        "The verb used in the question ('smashed' versus 'hit')",
        "Whether they had slept",
        "Their personality type",
      ],
      answer: 1,
      explanation: md`A single word in the question shaped the reconstructed memory: higher speed estimates and false memories of broken glass with "smashed".`,
      concepts: ["pl16.memory-systems"],
      difficulty: 1,
    },
    {
      id: "pl16-l04-q6",
      type: "mcq",
      prompt: "According to a well-known 1997 study, staying awake for about 17 hours impairs performance about as much as which blood alcohol concentration?",
      options: ["About 0.01 per cent", "About 0.05 per cent", "About 0.20 per cent", "There is no measurable effect"],
      answer: 1,
      explanation: md`Dawson and Reid (1997): about 17 hours awake matched about 0.05 per cent; about 24 hours matched about 0.10 per cent.`,
      concepts: ["pl16.sleep-memory"],
      difficulty: 2,
    },
    {
      id: "pl16-l04-q7",
      type: "order",
      prompt: "Order the stages a memory goes through.",
      items: ["Encoding (attention takes it in)", "Consolidation (stabilised, partly in sleep)", "Retrieval (rebuilt when recalled)"],
      explanation: md`Encode, consolidate, retrieve; and each retrieval can modify the memory.`,
      concepts: ["pl16.memory-systems"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl16-l04-f1", front: "How much of the body's resting energy does the brain use, and how many watts is that?", back: "About 20 per cent, roughly 20 watts.", concepts: ["pl16.neuron-synapse"] },
    { id: "pl16-l04-f2", front: "What does 'all-or-none' mean for a neuron's action potential?", back: "It fires fully or not at all; intensity is coded by how often it fires, not by pulse size.", concepts: ["pl16.neuron-synapse"] },
    { id: "pl16-l04-f3", front: "Hebb's idea (1949), as the slogan puts it", back: "Cells that fire together wire together: connections used together grow stronger.", concepts: ["pl16.plasticity"] },
    { id: "pl16-l04-f4", front: "What did the London taxi driver studies show?", back: "Part of the hippocampus was larger in drivers and grew in trainees who qualified: the adult brain changes with intense practice.", concepts: ["pl16.plasticity"] },
    { id: "pl16-l04-f5", front: "What did patient H.M. teach about memory?", back: "Declarative memory (facts, events) needs the hippocampus; procedural memory (skills) can work without it.", concepts: ["pl16.memory-systems"] },
    { id: "pl16-l04-f6", front: "Why can a confident memory be wrong?", back: "Recall rebuilds the memory each time, using expectations and cues, so details can change (Loftus).", concepts: ["pl16.memory-systems"] },
    { id: "pl16-l04-f7", front: "What does sleep do for a memory learned today?", back: "Helps consolidate it, stabilising it for later recall.", concepts: ["pl16.sleep-memory"] },
    { id: "pl16-l04-f8", front: "About 17 hours awake impairs performance like what?", back: "A blood alcohol concentration of about 0.05 per cent (Dawson and Reid, 1997).", concepts: ["pl16.sleep-memory"] },
    { id: "pl16-l04-f9", front: "Why is 'we use only 10 per cent of our brain' a myth?", back: "Imaging shows the whole brain is active over a day, damage anywhere has effects, and an idle organ using 20 per cent of energy would not persist.", concepts: ["pl16.neuromyths"] },
    { id: "pl16-l04-f10", front: "Where did the left-brain right-brain idea come from, and what is wrong with it?", back: "From Sperry's 1960s split-brain studies; popular culture turned narrow specialisms into personality types the evidence does not support.", concepts: ["pl16.neuromyths"] },
    { id: "pl16-l04-f11", front: "Brain-training games: when do they fail?", back: "When you expect transfer: you improve at the trained games, with little evidence of gains in general thinking.", concepts: ["pl16.neuromyths", "pl16.plasticity"] },
    { id: "pl16-l04-f12", front: "At the ministry, how should you treat 'I clearly remember we agreed X' in a dispute?", back: "As weak evidence: memory is reconstructive; minutes written on the day are better.", concepts: ["pl16.memory-systems"] },
  ],
};

export default lesson;
