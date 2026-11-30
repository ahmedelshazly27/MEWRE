import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp07-l02",
  title: "Small talk, follow-up questions and networking events",
  summary:
    "Small talk is not empty: it builds the trust that real conversations run on. Learn what the research says about questions and liking, the follow-up question and free information techniques that keep a conversation going, and how to join, work and leave a group at a networking event.",
  minutes: 40,
  objectives: [
    "You can explain why small talk matters and what the follow-up question research found.",
    "You can keep a conversation going by following threads, offering free information and asking follow-up questions.",
    "You can join a group, move between people and leave a conversation gracefully at an event.",
    "You can recover from a silence with a prepared bridge instead of freezing.",
  ],
  concepts: [
    { id: "sp07.phatic-talk", name: "Small talk as social work", description: "Phatic talk (Malinowski's 'phatic communion') exists to build and maintain relationships, not to exchange information; it signals goodwill and opens the way to substantive conversation.", competency: "sp-presence", related: ["sp07.follow-up-questions"] },
    { id: "sp07.follow-up-questions", name: "Follow-up questions", description: "Questions that pick up something the other person just said. Huang and colleagues (2017) found that people who ask more questions, especially follow-up questions, are liked more.", competency: "sp-presence", related: ["sp07.free-information", "sp07.phatic-talk"] },
    { id: "sp07.free-information", name: "Free information and threads", description: "Extra details people add beyond the literal answer (a place, a reason, a feeling); each is a thread you can pull with a follow-up question or match with your own detail.", competency: "sp-presence", related: ["sp07.follow-up-questions"] },
    { id: "sp07.graceful-exit", name: "The graceful exit", description: "Ending a conversation warmly with a summary, a reason and a next step, so neither person is trapped; conversations rarely end when both people want them to (Mastroianni and colleagues, 2021).", competency: "sp-presence", related: ["sp07.phatic-talk"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "What small talk is for, and what the research says",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Most of the people who will open doors for you, at the ministry, among investors and in the Gulf energy community, you will first meet over coffee, in a corridor or at a reception, not in a meeting. If those first five minutes feel like an interview or a silence, you will not get the second conversation. Small talk is where second-language stress shows most, because it is unplanned; it is also the easiest place to use a few reliable techniques.`,
        },
        {
          kind: "md",
          md: md`### Small talk is relationship work

The anthropologist Bronisław **Malinowski** (1923) called it **phatic communion**: talk whose purpose is to create a bond, not to transfer information. "How was the drive in?" is not a question about traffic. It says "I am friendly and open to talking". Kuwaitis know this well: the long greeting sequence before any business is the same function. English small talk is simply shorter and more question-based.

### What the research says

- **Questions make people like you.** Karen **Huang** and colleagues (*Journal of Personality and Social Psychology*, 2017) studied online chats and speed dates. People who asked more questions were liked more by their partners, and the effect came mostly from **follow-up questions**: questions that pick up what the other person just said. In speed dating, asking more follow-up questions was associated with getting more second dates.
- **You are liked more than you think.** Erica **Boothby** and colleagues (*Psychological Science*, 2018) found a **liking gap**: after conversations with strangers, people consistently underestimated how much their partner liked them and enjoyed their company. Your sense that "that went badly" is usually wrong.
- **Talking to strangers is better than we expect.** Nicholas **Epley** and Juliana Schroeder (*Journal of Experimental Psychology: General*, 2014) asked train commuters to talk to a stranger, stay silent, or commute as normal. Commuters predicted that talking would be unpleasant; those who talked reported a more positive commute.
- **Conversations rarely end when both want them to.** Adam **Mastroianni** and colleagues (*PNAS*, 2021) asked people when they had wanted their conversation to end. Conversations almost never ended when both people wanted them to, because neither knew what the other wanted. A clean exit is a kindness, not rudeness.

### The mechanism: threads and free information

Every answer contains more than the literal reply. "I flew in from Dubai last night, still a bit jet-lagged from Singapore" contains three **threads**: Dubai, Singapore, tiredness. Pull one with a **follow-up question** ("What took you to Singapore?"), or match it with **free information** of your own ("I know the feeling, I did Amsterdam and back in a week last month"). Conversations stall when you answer only the literal question and stop, or when you jump to a new, unrelated question like an interviewer.`,
        },
        {
          kind: "flow",
          title: "The conversation loop",
          steps: [
            { label: "Open", detail: "A comment on the shared situation, or a simple question" },
            { label: "Listen for threads", detail: "Places, reasons, feelings, projects" },
            { label: "Follow up or match", detail: "A follow-up question, or your own free information" },
            { label: "Go one level deeper", detail: "From facts to reasons: 'What made you...?'" },
            { label: "Exit or exchange", detail: "Summary, reason, next step" },
          ],
          caption: "Repeat steps 2 to 4. Each answer gives you the next question, so you never need a list of topics.",
        },
        {
          kind: "md",
          md: md`### Phrases to memorise

| Situation | Instead of... | Say... |
|---|---|---|
| Opening | (standing silently next to someone) | "Have you been to one of these before?" / "How are you finding the conference so far?" |
| Following a thread | "OK. And what do you do?" (new topic) | "Singapore, what took you there?" / "How did you end up in hydrogen?" |
| Going deeper | "Nice." | "What's the hardest part of that?" / "What made you decide to move?" |
| Matching | (silence after their story) | "That reminds me of..." / "We had something similar on a project last year." |
| Buying time | "Ehh..." | "Good question. Let me think." |
| Recovering a silence | (panic) | "Going back to what you said about [thread], I'm curious..." |
| Exit | "OK, bye." | "It's been great talking to you. I'm going to grab a coffee before the next session. Let's connect on LinkedIn." |
| Exit to someone else | (walking away mid-sentence) | "There's someone I promised to catch before they leave. Really good to meet you." |

### Safe and risky topics in English settings

Safe: the event, travel, the city, work in general terms, food, sport, books and podcasts, weekend plans. Risky with strangers: salary, religion, politics (especially regional politics), someone's marital status or children unless they raise it, and personal appearance. These are the same instincts you already have in Kuwait, applied to a mixed audience.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drilling threads and follow-ups",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "From an interview to a conversation",
          given: md`Illustrative exchange at an energy conference. She: "I'm with a solar developer, based in Abu Dhabi, though I only moved there in January from Madrid." You (stressed version): "Ah, OK. Ehh... nice. And, ehh, which company? ... OK. And how many megawatts you have? ... OK." Then a silence of six seconds, and she checks her phone.`,
          steps: [
            { md: md`**Step 1, diagnose.** Your questions were interview questions: each one changed topic, and none picked up what she said. "OK" after each answer gave her nothing back. You also offered no free information, so she knew nothing about you.` },
            { md: md`**Step 2, find the threads in her first sentence.** Solar developer (work), Abu Dhabi (place), moved in January from Madrid (a recent change, with a story behind it). The move is the richest thread because it has a reason and a feeling.` },
            { md: md`**Step 3, follow up on the richest thread.** "Madrid to Abu Dhabi in January, that's a big change. What made you move?" This is a follow-up question: it uses her words, and it invites a story, not a number.` },
            { md: md`**Step 4, match with free information.** When she answers ("the projects are bigger here"), give a detail back: "That's what we see in Kuwait too, though we're a few years behind Abu Dhabi on scale. I lived in the Netherlands for my master's, so I know the weather shock in the other direction." Now she has two threads to pull: Kuwait's projects and the Netherlands.` },
            { md: md`**Step 5, go one level deeper.** "What's been the biggest surprise working on projects there?" Reasons and surprises are where conversations become memorable.` },
            { md: md`**Step 6, exit with a next step.** After five to ten minutes: "This has been really useful. I'd love to hear more about how you handle grid studies there. Can I message you on LinkedIn?"` },
          ],
          result: md`Three moves replace the interview: **follow up** on her words, **match** with your own free information, and **go deeper** from facts to reasons. You never needed to think of a new topic.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Someone says: 'I just got back from a site visit in Oman, the heat was unbelievable.' Respond with a follow-up and one piece of free information.",
              "A stranger at a reception asks: 'So, are you from Kuwait originally?' Answer, add free information, then ask a question back.",
              "A colleague from another department says: 'I'm off to London next week for my daughter's graduation.' Keep the conversation going for 45 seconds.",
              "Open a conversation with someone standing alone at the coffee station of a conference.",
              "You have been talking for eight minutes. End the conversation warmly with a next step.",
              "There is a five-second silence. Go back to an earlier thread and restart the conversation.",
            ],
            frame: "PREP",
            prep: 10,
            seconds: 45,
          },
          caption: "Here PREP is loose: your Point is the reply, your Reason or Example is the free information, and your final Point is a question back. Speak each one out loud; aim for no 'OK' or 'nice' without a follow-up.",
        },
        {
          kind: "md",
          md: md`### Drill: the three-thread game

Take any sentence someone says to you (from a podcast, a colleague, a TV interview). Out loud, in under five seconds each: name **three threads**, then ask **one follow-up question** for each. Ten sentences a day for a week, and threads start to jump out at you in real conversations.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Networking events in practice",
      blocks: [
        {
          kind: "md",
          md: md`### Joining, working and leaving

- **Arrive early.** The first 20 minutes are easier: people are alone, and nobody is in a closed group yet.
- **Join open groups.** Two or three people standing in a V or a loose circle with a gap are open; two people facing each other closely are in a private conversation. Stand at the edge, listen, catch someone's eye, and when there is a pause: "Mind if I join you?"
- **Set a modest goal.** Three good conversations and two follow-ups is a successful event. Collecting 30 business cards is not.
- **Lead with the setting, not your title.** "How did you find the panel?" works better than your introduction as an opening line. Introduce yourself once the conversation has started.
- **Follow up within 48 hours.** One line that names the thread you discussed: "Good to meet you at the reception. Here's the grid study paper I mentioned."`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The interview:** a series of unrelated questions. Follow up instead.
- **The monologue:** answering one question for two minutes. Keep turns short (20 to 40 seconds) and hand back.
- **Hiding with people you know:** staying with your ministry colleagues all evening. Agree to split up and compare notes after.
- **The phone shield:** checking your phone when alone. Stand near the coffee or food instead; it is the easiest place to start a conversation.
- **Trapping people:** not exiting because you fear being rude. Mastroianni and colleagues found conversations rarely end when both people want; a warm exit is a favour.`,
        },
        {
          kind: "checklist",
          title: "Networking event checklist",
          items: [
            "Introduction ready in the version for this audience.",
            "Three openers about the event itself.",
            "Goal: three real conversations, two follow-ups.",
            "Two exit lines memorised.",
            "Follow-up messages sent within 48 hours, each naming the thread you discussed.",
          ],
        },
        { kind: "scenario", scenario: "sp07-s1" },
        {
          kind: "question",
          question: {
            id: "sp07-l02-p1",
            type: "short",
            prompt: md`At a Gulf energy conference reception, a stranger says: "I'm with a battery storage company, we're based in Riyadh, but honestly I spend half my life in airports." Write what you would say over the next three turns: (1) your reply, (2) your response after she says "We're bidding on a couple of projects in the region, and I'm trying to understand Kuwait", (3) your exit two minutes later.`,
            rubric: [
              "Turn 1 follows up on a thread she offered (Riyadh, airports, storage) rather than changing topic.",
              "At least one turn offers free information about you that she can pick up.",
              "Turn 2 goes one level deeper (reasons, challenges) rather than asking for numbers only.",
              "As a ministry employee, turn 2 avoids discussing any live tender or non-public procurement information, and says so gracefully if needed.",
              "The exit is warm and gives a reason and a concrete next step.",
              "Each turn is short (two to three sentences) and ends by handing the turn back where appropriate.",
            ],
            modelAnswer: md`**(1)** "Half your life in airports, that sounds exhausting. Which route do you do most? I've done Kuwait to Amsterdam so many times I know the duty-free by heart."

**(2)** "Kuwait's an interesting market to learn, with a lot happening in renewables and storage. I work at the ministry on the project side, so I can't talk about any live tenders, but I'm happy to talk generally. What's been the hardest part of understanding the market so far?"

**(3)** "This has been great, and you've given me a good picture of how Riyadh does it. I'm going to catch the next session, but let's connect on LinkedIn, and if you're in Kuwait for the public events, say hello."`,
            explanation: md`Follow up on her threads, give details of your own, go deeper, protect confidential procurement information, and leave with a next step.`,
            concepts: ["sp07.follow-up-questions", "sp07.free-information", "sp07.graceful-exit"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp07-r3", "sp07-r4"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "sp07-s1",
      title: "The conference reception",
      context: md`An international energy conference in Kuwait City. You arrive at the evening reception alone. Your goal: two useful conversations.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`You see three groups: two of your ministry colleagues talking together, a closed pair of executives facing each other, and a group of three in a loose circle with a gap, laughing about the panel. A man stands alone at the coffee station.`,
          choices: [
            { text: "Join your ministry colleagues.", next: "n2", score: 3, feedback: "Comfortable, but you will leave the event having met nobody new." },
            { text: "Go to the coffee station and say to the man: 'Is the coffee any good, or should I go for the tea?'", next: "n3", score: 10, feedback: "Alone people are the easiest to approach, and a comment on the shared situation is the lowest-risk opener." },
            { text: "Approach the closed pair and introduce yourself.", next: "n2", score: 1, feedback: "Two people facing each other closely are in a private conversation. Interrupting puts everyone in an awkward spot." },
          ],
        },
        n2: {
          md: md`Twenty minutes pass. The man at the coffee station is now talking to someone else. The open group is still there.`,
          choices: [
            { text: "Stand at the edge of the open group, listen, and when there is a pause say: 'Mind if I join? I was at that panel too.'", next: "n3", score: 8, feedback: "Good recovery: open groups welcome a newcomer who links to their topic." },
            { text: "Check your phone until someone approaches you.", score: 0, feedback: "Nobody approaches a person on their phone. The event ends without a new contact." },
          ],
        },
        n3: {
          md: md`He laughs: "Go for the tea. I'm Marco, I work for an inverter manufacturer, just flew in from Milan this morning." He looks at you, waiting.`,
          choices: [
            { text: "'Nice to meet you. And how big is your company?'", next: "n4", score: 3, feedback: "An interview question that ignores his threads (Milan, flying in today). It works, but it feels like a form." },
            { text: "'Marco, nice to meet you, I'm [name]. Milan this morning, you must be exhausted. Is this your first time in Kuwait?'", next: "n4", score: 10, feedback: "You repeat his name, follow up on a thread and leave an easy question." },
            { text: "Give your full 30-second introduction straight away.", next: "n4", score: 6, feedback: "Not wrong, but you skipped his opening. Follow up first, introduce yourself as part of the flow." },
          ],
        },
        n4: {
          md: md`Ten minutes later the conversation has gone well: inverters in high heat, his first visit to the Gulf. You notice he glanced at the door twice, and you want to meet someone else too.`,
          choices: [
            { text: "Keep talking; leaving would be rude.", score: 2, feedback: "Both of you may want to move on and neither says so. A warm exit is a kindness." },
            { text: "'This has been great. I'll let you get some food before the dinner starts. Let's connect on LinkedIn, I'd like to hear how the derating tests go.'", score: 10, feedback: "Warm, a reason, a next step tied to a thread. He leaves with a good memory of you." },
            { text: "'OK, I have to go. Bye.'", score: 4, feedback: "Clear but cold. Add a summary and a next step." },
          ],
        },
      },
      concepts: ["sp07.follow-up-questions", "sp07.graceful-exit", "sp07.free-information"],
    },
  ],
  quiz: [
    {
      id: "sp07-l02-q1",
      type: "mcq",
      prompt: md`Huang and colleagues (2017) found that asking more questions increased liking. Which kind of question drove most of the effect?`,
      options: ["Questions about the other person's job", "Follow-up questions that pick up what the person just said", "Questions that change topic", "Closed yes or no questions"],
      answer: 1,
      explanation: md`Follow-up questions show you listened and invite the person to say more about what they care about.`,
      concepts: ["sp07.follow-up-questions"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp07-l02-q2",
      type: "mcq",
      prompt: md`After a conversation with a stranger you feel it went badly. What does the "liking gap" research (Boothby and colleagues, 2018) suggest?`,
      options: [
        "You are probably right, because people sense these things accurately",
        "The other person probably liked you more than you think",
        "Strangers always dislike second-language speakers",
        "You should avoid small talk until your English is perfect",
      ],
      answer: 1,
      explanation: md`People consistently underestimate how much their conversation partners liked them.`,
      concepts: ["sp07.phatic-talk"],
      difficulty: 1,
    },
    {
      id: "sp07-l02-q3",
      type: "multi",
      prompt: md`Someone says: "I moved here from Toronto last year for my wife's job, and I'm still getting used to the summer." Which are good follow-ups? (Select all that apply.)`,
      options: [
        "'What does your wife do?'",
        "'How are you finding the summer, any tips you've picked up?'",
        "'And what is your company's revenue?'",
        "'Toronto to Kuwait is a big change. What's been the biggest surprise?'",
        "'OK.'",
      ],
      answer: [0, 1, 3],
      explanation: md`Each correct option pulls a thread he offered (his wife's job, the summer, the move). Revenue changes topic abruptly, and "OK" gives nothing back.`,
      concepts: ["sp07.follow-up-questions", "sp07.free-information"],
      difficulty: 1,
    },
    {
      id: "sp07-l02-q4",
      type: "order",
      prompt: "Order the conversation loop.",
      items: ["Open with a comment on the shared situation", "Listen for threads", "Follow up or match with free information", "Go one level deeper", "Exit with a summary and next step"],
      explanation: md`Open, listen, follow up, deepen, and exit cleanly. Steps 2 to 4 repeat.`,
      concepts: ["sp07.follow-up-questions", "sp07.graceful-exit"],
      difficulty: 1,
    },
    {
      id: "sp07-l02-q5",
      type: "decision",
      prompt: md`You arrive at a networking event. Which group do you approach first?`,
      options: [
        { text: "A person standing alone at the coffee station.", score: 1, feedback: "Easiest and most welcome: alone people are usually glad of company." },
        { text: "Three people in a loose circle with a gap.", score: 0.8, feedback: "Also good: open groups accept newcomers, especially if you link to their topic." },
        { text: "Two people facing each other closely, talking quietly.", score: 0, feedback: "A closed pair: likely a private conversation." },
      ],
      explanation: md`Read body orientation: open shapes invite you in; closed pairs do not.`,
      concepts: ["sp07.phatic-talk"],
      difficulty: 1,
    },
    {
      id: "sp07-l02-q6",
      type: "mcq",
      prompt: md`What did Mastroianni and colleagues (2021) find about when conversations end?`,
      options: [
        "Most conversations end exactly when both people want them to",
        "Conversations rarely end when both people want them to",
        "Conversations with strangers always run too short",
        "Ending a conversation first makes people dislike you",
      ],
      answer: 1,
      explanation: md`Because neither person knows what the other wants, conversations almost never end at the moment both would choose. A warm, clear exit helps both of you.`,
      concepts: ["sp07.graceful-exit"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp07-l02-f1", front: "Phatic communion (Malinowski, 1923)", back: "Talk whose purpose is to build a bond, not to exchange information. Small talk is relationship work.", concepts: ["sp07.phatic-talk"] },
    { id: "sp07-l02-f2", front: "Huang et al. (2017) in one line", back: "People who ask more questions, especially follow-up questions, are liked more.", concepts: ["sp07.follow-up-questions"] },
    { id: "sp07-l02-f3", front: "The liking gap (Boothby et al., 2018)", back: "After talking to strangers, people underestimate how much the other person liked them.", concepts: ["sp07.phatic-talk"] },
    { id: "sp07-l02-f4", front: "Free information", back: "Extra details beyond the literal answer (place, reason, feeling). Each is a thread to pull.", concepts: ["sp07.free-information"] },
    { id: "sp07-l02-f5", front: "Three moves that replace an interview", back: "Follow up on their words, match with your own free information, go one level deeper to reasons.", concepts: ["sp07.follow-up-questions"] },
    { id: "sp07-l02-f6", front: "Instead of 'Nice.' after their story", back: "'What's the hardest part of that?' or 'What made you decide to...?'", concepts: ["sp07.follow-up-questions"] },
    { id: "sp07-l02-f7", front: "Recovering from a silence", back: "'Going back to what you said about [thread], I'm curious...'", concepts: ["sp07.free-information"] },
    { id: "sp07-l02-f8", front: "A warm exit line", back: "'It's been great talking to you. I'm going to grab a coffee before the next session. Let's connect on LinkedIn.'", concepts: ["sp07.graceful-exit"] },
    { id: "sp07-l02-f9", front: "Open vs closed groups", back: "Open: a loose circle or V with a gap. Closed: two people facing each other closely.", concepts: ["sp07.phatic-talk"] },
    { id: "sp07-l02-f10", front: "A good networking event in numbers", back: "Three real conversations and two follow-ups sent within 48 hours.", concepts: ["sp07.graceful-exit"] },
  ],
};

export default lesson;
