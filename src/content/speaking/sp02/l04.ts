import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp02-l04",
  title: "The two questions you always get: \"Tell me about yourself\" and \"What do you think about X?\"",
  summary:
    "Two questions come up in interviews, panels, networking, investor meetings and the diwaniya: \"Tell me about yourself\" and \"What do you think about X?\". Both can be prepared almost completely. Use Present/Past/Future with one thread and a hook for the first, and a position frame (position, two reasons, one condition, back to position) for the second.",
  minutes: 45,
  objectives: [
    "You can give a 30-second and a 60 to 90 second \"tell me about yourself\" built on one thread, tailored to the listener.",
    "You can answer \"What do you think about X?\" with a clear position, two reasons, an honest condition and a landing.",
    "You can say \"I haven't formed a firm view yet\" well, without sounding unprepared.",
    "You can keep a prepared core answer and adapt it on the spot instead of reciting it.",
  ],
  concepts: [
    { id: "sp02.tmay", name: "\"Tell me about yourself\" (Present/Past/Future)", description: "Start with who you are now, give the one or two past steps that explain it, end with what you want next and why it connects to the listener. One thread, one hook, 30 to 90 seconds.", competency: "sp-structure", related: ["sp02.past-present-future", "sp02.prepared-core"] },
    { id: "sp02.position-frame", name: "Position frame for opinions", description: "For \"What do you think about X?\": your position, two reasons, one honest condition or counter-argument, and the position again. A PREP variant that sounds balanced without sitting on the fence.", competency: "sp-structure", related: ["sp02.prep"] },
    { id: "sp02.prepared-core", name: "Prepared core, flexible delivery", description: "Prepare the shape, the headline, the key facts and the landing of answers you will certainly be asked; vary the words each time so it sounds fresh and survives a forgotten word.", competency: "sp-structure", related: ["sp02.structure-first", "sp02.tmay"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Two predictable questions, two prepared frames",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`"Tell me about yourself" opens almost every interview, panel and networking chat, and "What do you think about...?" comes in every meeting and every diwaniya. Because they are predictable, they are the easiest place to stop pausing: you can prepare the shape and the key sentences completely, at home, in your own time. Get these two right and the first minute of most conversations becomes the part you are best at.`,
        },
        {
          kind: "md",
          md: md`### "Tell me about yourself": what the asker actually wants

They are not asking for your life story. They want three things: **who you are now** (so they can place you), **a thread** that explains how you got here (so it makes sense), and **a hook** that connects you to them (so the conversation has somewhere to go).

The frame most interview coaches recommend is **Present, Past, Future**: a reordering of lesson 3's Past/Present/Future that starts with the present, because the present is what the listener needs first. (This is practitioner advice, not a research finding.)

1. **Present:** your role and what you do, in one or two sentences. "I'm a renewable-energy project manager at the Ministry of Electricity, Water and Renewable Energy."
2. **Past:** the one or two steps that explain the present, chosen for this listener. "I trained as a systems engineer and did my master's in sustainable energy technology in the Netherlands."
3. **Future:** what you want next, connected to them. "I'm especially interested in how storage changes the way we plan solar, which is why I wanted to hear your panel."

**One thread** runs through it: here, systems thinking applied to energy. Without a thread it becomes a list of jobs.

### Lengths to prepare

| Version | Length | Use | Shape |
|---|---|---|---|
| Short | 20 to 30 s | Networking, a panel introduction, a diwaniya with new people | Present + one past step + one hook |
| Standard | 60 to 90 s | Job interview, investor first meeting | Present, past (two steps), future, connection to them |
| Social | 10 to 15 s | Small talk | Present in plain words + a question back |

### "What do you think about X?"

The asker wants **a position and your reasoning**, not a survey of every view. The **position frame** is a variant of PREP that sounds balanced without sitting on the fence:

1. **Position:** "On balance, I think X."
2. **Two reasons:** "Mainly for two reasons. First... Second..."
3. **One condition or counter-argument:** "The strongest argument against is..., and it matters if..."
4. **Position again:** "So overall, X, as long as..."

Naming the strongest counter-argument yourself shows you have thought about it, which makes your position more credible, not less.

### When you have no view yet

Inventing a confident opinion is risky; saying "I don't know" and stopping sounds unprepared. Use a frame instead:

"I haven't formed a firm view yet. My instinct is X, because Y. What would change my mind is Z."

That is still a structured, honest answer, and it invites a conversation.`,
        },
        {
          kind: "flow",
          title: "The position frame",
          steps: [
            { label: "Position", detail: "\"On balance, I think...\"" },
            { label: "Reason 1", detail: "\"First, ...\"" },
            { label: "Reason 2", detail: "\"Second, ...\"" },
            { label: "Condition", detail: "\"The strongest argument against is...\"" },
            { label: "Position again", detail: "\"So overall, ..., as long as...\"" },
          ],
          caption: "Forty-five to sixty seconds. The condition makes you sound balanced; the restated position keeps you from sounding undecided.",
        },
        {
          kind: "md",
          md: md`### Phrase bank: instead of... say...

| Instead of | Say |
|---|---|
| "Umm, so, I was born in..., then I studied..." | "I'm a project manager at the ministry, working on renewable energy." |
| "I did many things, like, a lot of different jobs..." | "The thread through my work is..." |
| "And... yeah, that's me." | "That's why I'm interested in..." / "Which is why I wanted to talk to you." |
| "Hmm, it's a difficult topic, there are many opinions..." | "On balance, I think..." |
| "I agree but also I don't agree..." | "I agree with most of it; where I differ is..." |
| "I don't know." (and silence) | "I haven't formed a firm view yet. My instinct is..., because..." |
| "Everyone has their own opinion." | "Reasonable people disagree on this. My own view is..." |`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Rebuilding both answers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "\"Tell me about yourself\" at a job interview panel",
          given: md`First, unplanned answer: "Ah, OK, so, umm, my name is... I'm from Kuwait, and I studied, ehh, engineering, and then I went to the Netherlands for my master's, which was in sustainable energy, and then, umm, I worked as a systems engineer, and actually before that I also did some, ehh, projects, and now I am at the ministry, in renewable energy, and I also have some, umm, startups, and, yeah, I like energy and technology, so... yeah." (about 45 seconds, chronological, no thread, no hook)`,
          steps: [
            { md: md`**Start with the present.** "I'm a renewable-energy project manager at the Ministry of Electricity, Water and Renewable Energy, where I manage solar projects from design to handover."` },
            { md: md`**Find the thread.** What links the systems engineering, the master's and the ministry? Making complex energy systems actually work. Name it: "The thread through my career is making complex systems work in practice."` },
            { md: md`**Choose the past steps for this listener.** For an interview panel: the systems engineering role and the master's. Cut the extra projects; keep the ventures to one line, because a panel may value it as initiative.` },
            { md: md`**Write the future and the hook.** Connect to the role: "What I'm looking for now is to lead larger programmes, which is why this role interests me: it combines delivery with planning the next phase of the grid."` },
            { md: md`**Land.** No "...yeah". End on the hook sentence and stop, so the panel's next question follows from it.` },
          ],
          result: md`"I'm a renewable-energy project manager at the Ministry of Electricity, Water and Renewable Energy, where I manage solar projects from design to handover. The thread through my career is making complex systems work in practice. I started as a systems engineer, then did my master's in sustainable energy technology in the Netherlands, and alongside my job I've been building early-stage ventures, which taught me to think about cost and customers, not only engineering. What I'm looking for now is to lead larger programmes, which is why this role interests me: it combines delivery with planning the next phase." About 50 seconds: present, thread, two past steps, future, hook.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "\"What do you think about electric cars in Kuwait?\" (diwaniya or panel)",
          given: md`First attempt: "Hmm, electric cars, umm, it's, there are many opinions, some people say it's good, for the environment, but also the heat, and the petrol is cheap here, and, ehh, the charging, so, I don't know, maybe in the future, it depends."`,
          steps: [
            { md: md`**Decide the position first.** You do have a view under the noise: they will grow, but slowly, until charging is widespread. "On balance, I think they'll grow here, but slowly at first."` },
            { md: md`**Pick two reasons.** One for, one that explains "slowly": "First, the running costs and the technology are improving every year. Second, petrol is cheap here, so the saving that drives buyers elsewhere is much smaller."` },
            { md: md`**Name the strongest counter-argument or condition.** "The big question is charging: without chargers at homes, malls and offices, people won't switch, however good the cars are."` },
            { md: md`**Restate the position.** "So overall: yes, they'll grow, but the speed depends on charging, more than on the cars."` },
            { md: md`**Check the claims.** Every reason is general and defensible; there are no invented statistics. If you know a real number, add one; if not, do not invent one.` },
          ],
          result: md`"On balance, I think they'll grow here, but slowly at first. Mainly for two reasons. First, the cars and their running costs are improving every year. Second, petrol is cheap here, so the saving that drives buyers in other countries is much smaller. The big question is charging: without chargers at homes, malls and offices, people won't switch, however good the cars are. So overall: yes, they'll grow, but the speed depends on charging more than on the cars." About 35 seconds: a clear view, balanced, and easy to continue the conversation from.`,
        },
        {
          kind: "md",
          md: md`### Drill: the three-version introduction

Record your "tell me about yourself" in three versions: 15 seconds (social), 30 seconds (networking) and 75 seconds (interview). Same thread, different depth. Then do it again tomorrow without notes: if the shape holds and the words change a little, it is ready. The prompts below mix introductions for different listeners with opinion questions; use the position frame for the opinions.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Interview panel: tell us about yourself.",
              "Networking event, an investor asks: so, what do you do?",
              "Conference panel moderator: please introduce yourself in 30 seconds.",
              "A new colleague from another department: tell me about yourself.",
              "Diwaniya: what do you think about working from home?",
              "Panel: what do you think about rooftop solar for homes in Kuwait?",
              "Interview: what do you think makes a project succeed?",
            ],
            frame: "Past-Present-Future",
            prep: 15,
            seconds: 60,
          },
          caption: "For introductions, start with the present, then the past, then the future and hook. For opinion prompts, switch to the position frame.",
        },
      ],
    },
    {
      layer: "field",
      title: "Interviews, panels, networking and the diwaniya",
      blocks: [
        {
          kind: "md",
          md: md`### Tailoring the same core

| Listener | Lead with | Thread | Hook |
|---|---|---|---|
| Ministry interview panel | Your current role and scope | Delivering complex systems | The role and its programme |
| Investor | Your venture's problem, then you | Engineer who has seen the problem from inside | What you are raising or learning |
| Conference panel audience | Role, in plain words | Your angle on the topic | The question you care about |
| Networking | Role in one line | One interest | A question back to them |
| New people at a diwaniya | Your work in plain Arabic or English, briefly | Something personal (studies abroad, an interest) | A question about them |

### Opinions in social settings

In a diwaniya, politics, religion and family matters can be sensitive. The position frame works for safe topics; for sensitive ones you can use structure without a strong position: "There are two sides I find convincing: ... and ... I'm still thinking about which matters more." Structured, polite and honest.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The CV in order.** Starting with where you were born or your first degree. Start with the present.
- **No thread.** A list of jobs makes the listener do the work. Name the thread in one sentence.
- **Reciting.** A word-for-word script sounds rehearsed and collapses if you forget a word. Prepare the shape and the key sentences; vary the rest.
- **Too long.** A two-minute introduction at a networking event. Have the 30-second version ready and let them ask for more.
- **The fence.** "There are many opinions" with no position. Take a position, or use the "no firm view yet" frame honestly.
- **Overclaiming in an opinion.** Inventing a statistic to sound informed. If you do not know a number, argue without one.`,
        },
        {
          kind: "checklist",
          title: "Prepare once, use for months",
          items: [
            "Write your thread in one sentence.",
            "Write a 15-second, a 30-second and a 75-second introduction on that thread.",
            "Write the hook for your three most common listeners (panel, investor, new colleague).",
            "Record each version, listen once, cut every sentence that does not serve the thread.",
            "Prepare position-frame answers for the three topics you are most often asked about at work.",
            "Memorise the \"no firm view yet\" sentence.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp02-l04-p1",
            type: "short",
            prompt: md`Write, as you would say them: (1) your 60 to 75 second "tell me about yourself" for an interview panel for a senior renewable-energy programme role, using Present/Past/Future, one named thread and a hook to the role; and (2) a 45-second answer to the panel's follow-up "What do you think is the biggest obstacle to more solar in Kuwait?" using the position frame. Use only facts that are true about you; label anything else [illustrative].`,
            rubric: [
              "The introduction starts with the present role in one or two sentences, not with birth, school or chronology.",
              "A single thread is named explicitly and the past steps chosen support it (at most two or three).",
              "The introduction ends with a future goal and a hook connected to this role, then stops (no trailing \"so, yeah\").",
              "The opinion answer opens with a clear position and gives two distinct reasons.",
              "It names one honest condition or counter-argument, restates the position, and invents no statistics.",
              "Both answers fit the time limits (about 150 to 190 words and 100 to 120 words).",
            ],
            modelAnswer: md`**Introduction:** "I'm a renewable-energy project manager at the Ministry of Electricity, Water and Renewable Energy, where I take solar projects from design through to handover. The thread through my career is making complex systems work in practice. I started as a systems engineer, so I learned to think in interfaces and failure modes. Then I did my master's in sustainable energy technology in the Netherlands. Alongside my job I've built early-stage ventures, which taught me to think about cost and the customer, not only the engineering. What I want now is to lead a programme rather than single projects, and that's why this role interests me: it's where delivery and planning meet."

**Opinion:** "In my view, the biggest obstacle isn't the technology or the sun; it's integrating large amounts of solar into the grid and the approvals around it. Two reasons. First, solar output peaks at midday while our demand peaks later in the afternoon in summer, so without storage or flexible plants the value of each extra megawatt falls. Second, grid studies and approvals take time, and they set the pace of every project. The strongest argument against is land and dust, and they are real, but they have known engineering answers. So overall: the grid and the approvals, more than the panels."`,
            explanation: md`The strongest introductions name a thread and end on a hook; the strongest opinions take a position and name the best counter-argument before restating it. Check every factual claim you use about Kuwait's grid against current ministry data before saying it in a real interview.`,
            concepts: ["sp02.tmay", "sp02.position-frame", "sp02.prepared-core"],
            difficulty: 3,
          },
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before you use it",
          md: md`The model opinion answer says Kuwait's summer demand peaks later in the afternoon than solar output. That matches the general pattern of cooling-driven demand, but check the current peak timing in MEWRE's own load data before using it in a real interview or panel.`,
        },
        { kind: "xref", to: "sp02-l03", note: "Past/Present/Future and the frame-choice matrix." },
      ],
    },
  ],
  quiz: [
    {
      id: "sp02-l04-q1",
      type: "order",
      prompt: "Order a standard \"tell me about yourself\" for an interview.",
      items: ["Present: current role and scope", "Past: one or two steps that explain it", "Future: what you want next", "Hook: why this connects to them"],
      explanation: md`Present first, because it is what the listener needs to place you; then the past that explains it; then where you are going and why it connects to them.`,
      concepts: ["sp02.tmay"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp02-l04-q2",
      type: "mcq",
      prompt: "What turns a list of jobs into a good introduction?",
      options: ["More detail on each job", "A named thread that links the steps", "Starting from your first degree", "Speaking faster"],
      answer: 1,
      explanation: md`The thread ("making complex systems work in practice") tells the listener why the steps belong together, and it is the sentence they remember.`,
      concepts: ["sp02.tmay"],
      difficulty: 1,
    },
    {
      id: "sp02-l04-q3",
      type: "decision",
      prompt: md`At a panel, the moderator asks your view on a topic you have not thought about much. What do you say?`,
      options: [
        { text: "\"I haven't formed a firm view yet. My instinct is X, because Y. What would change my mind is Z.\"", score: 1, feedback: "Honest, structured and still useful. It invites the next question." },
        { text: "Give a confident opinion with a statistic you half remember.", score: 0.1, feedback: "Overclaiming on a stage is the fastest way to lose credibility." },
        { text: "\"I don't know.\" and pass to the next speaker.", score: 0.3, feedback: "Honest, but wastes the turn. Add your instinct and what would change your mind." },
        { text: "\"There are many opinions on this.\"", score: 0.2, feedback: "Sounds like avoidance. Take a tentative position instead." },
      ],
      explanation: md`"No firm view yet" said with a frame is a strong answer. Sitting on the fence or bluffing are weak ones.`,
      concepts: ["sp02.position-frame"],
      difficulty: 2,
    },
    {
      id: "sp02-l04-q4",
      type: "multi",
      prompt: "Which belong in the position frame for \"What do you think about X?\" (Select all that apply.)",
      options: [
        "A clear position at the start",
        "A survey of every view before you decide",
        "Two reasons",
        "The strongest counter-argument or a condition",
        "The position restated at the end",
      ],
      answer: [0, 2, 3, 4],
      explanation: md`Position, two reasons, one condition or counter-argument, position again. A survey of every view is what the frame replaces.`,
      concepts: ["sp02.position-frame"],
      difficulty: 1,
    },
    {
      id: "sp02-l04-q5",
      type: "numeric",
      prompt: md`Illustrative: you speak at about 140 words a minute. Roughly how many words should your 30-second networking introduction be?`,
      answer: 70,
      tolerance: { abs: 5 },
      unit: "words",
      explanation: md`$140 \times 0.5 = 70$ words: about four or five short sentences. Write it, count it, cut to fit.`,
      concepts: ["sp02.tmay", "sp02.prepared-core"],
      difficulty: 1,
    },
    {
      id: "sp02-l04-q6",
      type: "mcq",
      prompt: "Why prepare the shape and key sentences of your introduction rather than a word-for-word script?",
      options: [
        "Scripts are against interview rules",
        "A word-for-word script sounds recited and collapses if you forget one word; a prepared shape survives and sounds fresh",
        "It is faster to write",
        "Interviewers prefer improvised answers",
      ],
      answer: 1,
      explanation: md`Prepare the core (thread, headline sentences, landing) and let the connecting words vary. You keep fluency and avoid the recited sound.`,
      concepts: ["sp02.prepared-core"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp02-l04-f1", front: "\"Tell me about yourself\": the frame", back: "Present, Past, Future, then the hook. One named thread.", concepts: ["sp02.tmay"] },
    { id: "sp02-l04-f2", front: "What the asker of \"tell me about yourself\" wants", back: "Who you are now, a thread that explains it, and a hook that connects you to them.", concepts: ["sp02.tmay"] },
    { id: "sp02-l04-f3", front: "Three introduction lengths to prepare", back: "15 s social, 30 s networking, 60 to 90 s interview.", concepts: ["sp02.tmay", "sp02.prepared-core"] },
    { id: "sp02-l04-f4", front: "Position frame", back: "Position, two reasons, one condition or counter-argument, position again.", concepts: ["sp02.position-frame"] },
    { id: "sp02-l04-f5", front: "No firm view yet: the sentence", back: "\"I haven't formed a firm view yet. My instinct is X, because Y. What would change my mind is Z.\"", concepts: ["sp02.position-frame"] },
    { id: "sp02-l04-f6", front: "Instead of \"There are many opinions...\"", back: "\"On balance, I think...\"", concepts: ["sp02.position-frame"] },
    { id: "sp02-l04-f7", front: "Instead of \"And... yeah, that's me.\"", back: "\"That's why I'm interested in...\" and stop.", concepts: ["sp02.tmay"] },
    { id: "sp02-l04-f8", front: "Instead of \"I agree but also I don't agree...\"", back: "\"I agree with most of it; where I differ is...\"", concepts: ["sp02.position-frame"] },
    { id: "sp02-l04-f9", front: "Prepare what, vary what?", back: "Prepare the thread, the key sentences and the landing; vary the connecting words.", concepts: ["sp02.prepared-core"] },
    { id: "sp02-l04-f10", front: "Why name the strongest counter-argument yourself?", back: "It shows you have weighed it, which makes your position more credible.", concepts: ["sp02.position-frame"] },
  ],
};

export default lesson;
