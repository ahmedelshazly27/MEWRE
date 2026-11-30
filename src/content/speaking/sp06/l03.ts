import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp06-l03",
  title: "Slides that support speech",
  summary:
    "Slides should carry what the voice cannot (images, charts, a number to look at) and leave the words to you. Mayer's multimedia principles explain why: listeners have separate but limited channels for seeing and hearing, and identical text on screen and in your voice competes for attention. Write each headline as a full-sentence claim, prove it with one visual, cut decoration, and never read the slide aloud.",
  minutes: 40,
  objectives: [
    "You can explain the coherence, signalling, redundancy and spatial-contiguity principles and why they hold.",
    "You can rebuild a bullet-point slide as an assertion-evidence slide.",
    "You can talk to a slide without reading it, using a three-part narration.",
    "You can prepare different decks for presenting and for sending.",
  ],
  concepts: [
    { id: "sp06.redundancy-principle", name: "Redundancy principle", description: "People learn better from a graphic with spoken words than from the same graphic plus identical on-screen text (Mayer). Reading your bullets aloud makes the audience process the same words twice, out of step.", competency: "sp-presenting", related: ["sp06.coherence-signalling", "sp06.presenter-led"] },
    { id: "sp06.coherence-signalling", name: "Coherence and signalling", description: "Remove material that does not serve the point (coherence) and highlight what matters (signalling): colour one line, label directly, say where to look.", competency: "sp-presenting", related: ["sp06.redundancy-principle", "sp06.assertion-evidence"] },
    { id: "sp06.assertion-evidence", name: "Assertion-evidence slide", description: "A slide whose headline is a full-sentence claim and whose body is visual evidence for it (a chart, photo or diagram), not bullets (Alley).", competency: "sp-presenting", related: ["sp06.coherence-signalling", "sp06.one-message"] },
    { id: "sp06.presenter-led", name: "Presenter-led slides", description: "The speaker carries the argument and the slide supports it; a separate document carries the detail for reading. One deck cannot be both a teleprompter and a report.", competency: "sp-presenting", related: ["sp06.redundancy-principle"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "How people take in a slide and a voice at the same time",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Text-heavy slides feel safe because they hold your words for you. In practice they make things worse: you start reading, your eyes leave the room, the audience reads ahead and stops listening, and when you look up you have lost your place. Slides that show evidence and leave the sentences to you do the opposite: they give you a picture to talk about, which is far easier to speak fluently than a paragraph to recite.`,
        },
        {
          kind: "md",
          md: md`### The mechanism: two channels, small capacity

Richard Mayer's **cognitive theory of multimedia learning** (*Multimedia Learning*, Cambridge University Press) rests on three assumptions drawn from memory research:

1. **Dual channels.** People process pictures and spoken words in partly separate channels.
2. **Limited capacity.** Each channel holds only a little at a time (the same working-memory limit as in lesson 1).
3. **Active processing.** Understanding happens when the listener selects, organises and connects what they see and hear.

From experiments built on these assumptions, Mayer and colleagues derived design principles. Four matter most for a talk:

| Principle | The finding | On your slide |
|---|---|---|
| **Coherence** | People learn better when extraneous words, pictures and sounds are removed | No logos on every slide, no clip art, no decorative backgrounds, no "nice to know" |
| **Signalling** | People learn better when cues highlight the essential material | Colour the one line that matters; grey the rest; say "look at the red bar" |
| **Redundancy** | Graphic plus narration beats graphic plus narration plus identical on-screen text | Do not put your script on the slide; do not read the slide aloud |
| **Spatial contiguity** | Words placed next to the part of the picture they describe beat words placed apart | Label lines directly, not in a legend; put the number next to the bar |

The redundancy effect is the one that hurts most presenters. People read faster than you speak, so when your words are on screen they read ahead, then either stop listening or try to follow two versions of the same sentence out of step. Keep on-screen text to labels, a headline and the occasional key number.

### Assertion-evidence slides

Michael Alley (*The Craft of Scientific Presentations*) proposes replacing the topic-plus-bullets slide with:

- a **headline that is a full-sentence claim** (one or two lines), and
- a **body that is visual evidence** for that claim: a chart, a photo, a diagram, a short equation.

Studies by Alley and colleagues in engineering courses report better comprehension with this design than with bullet slides. The evidence comes mostly from university classrooms, so treat the size of the effect with care, but the design follows directly from Mayer's principles, and the headline test is useful on its own: **if you cannot write the slide's point as a sentence, the slide has no point.**

### The case against slides as documents

Edward Tufte's essay *The Cognitive Style of PowerPoint* (Graphics Press, 2003) argues that bullet outlines fragment reasoning and hide the critical detail. The Columbia Accident Investigation Board (2003) made a related point: NASA engineers' concerns about foam damage were presented in briefing slides where the key caveat sat in a low-level bullet. Tufte's answer is a written document for detail; Alley's is a sentence headline with evidence. Both agree that a deck of bullets is neither a good talk nor a good report.`,
        },
        {
          kind: "matrix",
          title: "Who is doing the work: you or the slide?",
          xAxis: ["Little text on the slide", "A lot of text on the slide"],
          yAxis: ["You read", "You explain"],
          cells: [
            { label: "Presenter-led (aim here)", detail: "A sentence headline and one visual; you explain it in your own words. The audience looks, listens and understands." },
            { label: "Competing channels", detail: "You explain while they read a paragraph. Redundancy: they follow neither well. Move the text to a handout." },
            { label: "Thin cue cards", detail: "Few words, read aloud. Little harm, little value. Turn the words into a claim and add evidence." },
            { label: "Teleprompter (avoid)", detail: "Dense bullets read aloud. Eyes on the screen, audience ahead of you, lost place when you look up." },
          ],
          caption: "Top-left is the target. If a slide needs a lot of text, it belongs in the document you send, not the deck you present.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Rebuilding a slide and talking to it",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "From a bullet slide to an assertion-evidence slide, with the narration",
          given: md`Illustrative slide from a monthly project briefing. Title: "Project Status". Bullets: "EPC progress 62 % (plan 70 %)"; "Modules installed: blocks A to D complete"; "Grid connection: substation works delayed, contractor reports 8 weeks"; "Risks: summer heat, customs clearance, grid"; "Next steps: follow up with contractor". What you said in rehearsal: "So, um, here is the project status, as you can see EPC progress is 62 percent, uh, the plan is 70, modules are installed, blocks A to D, and, uh, the grid connection, the substation is delayed, eight weeks, and the risks are, um..." (reading every bullet).`,
          steps: [
            { md: md`**Find the claim.** Of five bullets, one matters to the audience: the grid connection is the critical path. The 62 % against 70 % is a symptom. The claim: "The substation delay, not module installation, now decides the energisation date."` },
            { md: md`**Choose the evidence.** A simple timeline: two bars (plant ready, substation ready), with the gap between them shaded and labelled "8 weeks". Nothing else on the slide.` },
            { md: md`**Apply coherence and signalling.** Remove the risks list (it gets its own slide if needed) and the vague "next steps". Colour the gap; grey everything else; label directly on the bars.` },
            { md: md`**Write the headline as a sentence:** "The substation, not the PV works, now sets the energisation date: 8 weeks late."` },
            { md: md`**Write the narration in three parts** (what to look at, what it means, what follows): "Look at the two bars. The plant is ready here, in June. The substation is ready here, eight weeks later. So the plant will wait for the grid, and every week of that wait is energy we do not deliver. That is why the next slide is about recovering those weeks."` },
            { md: md`**Rehearse without notes.** Say the narration while looking at the slide for no more than two seconds at a time, then at the audience.` },
          ],
          result: md`Five bullets read aloud became one claim, one picture and four spoken sentences. The audience sees the gap in two seconds and hears why it matters. You never have to read: the picture prompts what you say. The other bullets go into the written note you send after the meeting.`,
        },
        {
          kind: "md",
          md: md`### Phrases to memorise: talking to a slide

| Instead of... | Say... |
|---|---|
| "As you can see..." (when they cannot yet) | "Look at the red line." |
| (Reading the headline aloud) | Say the claim in your own words, then point to the evidence |
| "This slide is a bit complicated." | "Only one thing on this slide matters: ..." |
| "I will skip this slide." | (Hide it before the talk. If you must skip: "The detail is in the note; the point is ...") |
| "Here we have a chart." | "This chart shows why ...: the gap is eight weeks." |
| "Next slide, please... um..." | Bridge first, then click: "So the problem is time. Here is how we get it back." |

The bridge sentence before each click is a signpost. Say it while the old slide is still up, so the new slide arrives as the answer.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Imagine a chart showing your plant's monthly output against the forecast. Explain it in 60 seconds: what to look at, what it means, what follows.",
              "Explain a single photo of dusty PV modules next to clean ones to a director who has never visited the plant.",
              "You show a timeline with one delayed task. Narrate it without reading any text on the slide.",
              "Present an investor slide that shows the size of the problem as one number. Say the number, what it means and why it matters now.",
              "Bridge from a slide about a problem to a slide about the solution in two sentences, then explain the solution slide.",
            ],
            frame: "What-So what-Now what",
            prep: 15,
            seconds: 60,
          },
          caption: "What (what to look at), So what (what it means), Now what (what follows). The three-part slide narration.",
        },
      ],
    },
    {
      layer: "field",
      title: "Decks for the ministry, investors and conferences",
      blocks: [
        {
          kind: "md",
          md: md`### Two decks, not one

Most rooms want two things: a talk now and a document later. Make them separately.

| | Presented deck | Sent (reading) deck or note |
|---|---|---|
| **Job** | Support your voice | Stand on its own without you |
| **Text** | Sentence headline, labels, key numbers | Full sentences, sources, assumptions |
| **Slides** | Roughly one per minute or fewer | As many as the detail needs |
| **Used by** | The room, while you speak | The person who forwards it to their boss |

**Ministry.** Expect the deck to be printed or forwarded. Send a reading version or a one-page note after the meeting; present the light version. If the room works in Arabic or needs bilingual material, ask in advance what is expected; a clean option is separate Arabic and English versions rather than both languages crammed on each slide. Put the decision you need on an early slide, not the last.

**Investors.** Many investors ask for a deck by email before or after the meeting. That one must read on its own. In the meeting, present a lighter version and talk. Guy Kawasaki's practitioner rule "10/20/30" (about 10 slides, 20 minutes, no font smaller than 30 points) is a useful constraint, not research.

**Conference.** Check the organiser's format (aspect ratio, template, file type, whether you use your own laptop) and the time limit. Bring the file in two forms (for example PPTX and PDF) on a USB stick and in the cloud. Large rooms need large type: if it is not readable from the back row, it should not be on the slide.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong with slides",
          md: md`- **Writing the script on the slide.** It feels like a safety net and turns you into a reader. Put the script in your speaker notes, rehearse until you do not need it.
- **Facing the screen.** Your voice goes to the wall and you lose the room. Glance, then turn back; use a monitor or printout facing you if possible.
- **A legend nobody can match to the lines.** Label the lines directly.
- **Twenty slides for ten minutes.** You will rush and skip. Fewer, stronger slides.
- **Unreadable numbers.** A table of 40 figures is a document. Show the one number that matters and put the table in the appendix.
- **Animation and transitions for decoration.** Use a build only to reveal one thing at a time when the order matters (Mayer's segmenting idea).`,
        },
        {
          kind: "checklist",
          title: "Slide checklist (run before every talk)",
          items: [
            "Every headline is a full-sentence claim.",
            "Every slide has one piece of visual evidence, not a list of bullets.",
            "Nothing decorative: no logos on every slide, no clip art, no background images.",
            "The one thing that matters on each slide is highlighted; the rest is grey.",
            "Lines and bars are labelled directly; numbers sit next to what they describe.",
            "Text is readable from the back row (large fonts, high contrast).",
            "I have a bridge sentence before every click.",
            "A separate reading deck or one-page note exists for sending.",
          ],
        },
        {
          kind: "feynman",
          prompt: "A colleague says: 'If I put all my words on the slide, the audience gets both: they can read and listen.' Explain, using Mayer's principles, why this usually backfires and what to do instead.",
          keyPoints: [
            "Pictures and spoken words use partly separate channels, each with limited capacity.",
            "Identical text on screen and in speech is redundant: people read faster than you speak, get ahead and stop listening or split attention.",
            "Removing extraneous material (coherence) and highlighting the essential (signalling) frees capacity for understanding.",
            "Use a sentence headline with visual evidence and say the words; put the detail in a document for reading.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp06-l03-p1",
            type: "short",
            prompt: md`Take one real slide you have used (or will use) that has a topic title and bullets. Write: (1) the original title and bullets; (2) the new full-sentence headline; (3) a description of the single visual that proves it, with what is highlighted; (4) what moves to the reading deck or note; (5) the narration you will say, in What, So what, Now what form, in under 80 words; (6) the bridge sentence to the next slide.`,
            rubric: [
              "The new headline is a full-sentence claim the audience could repeat, not a topic.",
              "The visual is specific (chart type, axes or contents) and directly supports the headline, with one element highlighted.",
              "Extraneous material is removed from the slide and sent to the reading version, not deleted from the record.",
              "The narration does not repeat on-screen text and follows What, So what, Now what.",
              "The bridge sentence leads naturally into the next slide.",
            ],
            modelAnswer: md`**(1) Original:** "Soiling Losses". Bullets: "Losses up to X % in summer (site measurement)"; "Manual cleaning every 2 weeks"; "Water use high"; "Robots possible"; "Further study needed."

**(2) Headline:** "Our losses peak right after dust storms, when the fixed schedule is still a week away."

**(3) Visual:** a line chart of daily soiling loss over one summer (the plant's own data), with dust storm dates as grey vertical bands and cleaning dates as small ticks. The gaps between a storm and the next cleaning are shaded orange. Everything else grey.

**(4) To the note:** water use figures, the robot options, the study proposal and the data source.

**(5) Narration:** "Look at the orange areas. Each one starts with a dust storm and ends at the next scheduled cleaning. So most of our loss happens while we wait for the calendar. That is why I want to test cleaning on a soiling trigger instead of on dates." (52 words)

**(6) Bridge:** "So the question is not how often to clean, but when. Here is how we would decide when."`,
            explanation: md`The strongest rebuilds find the one claim hidden among the bullets and choose a visual where the audience can see that claim in two seconds.`,
            concepts: ["sp06.assertion-evidence", "sp06.coherence-signalling", "sp06.redundancy-principle", "sp06.presenter-led"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp06-r6", "sp06-r7"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp06-l03-q1",
      type: "mcq",
      prompt: "According to Mayer's redundancy principle, which combination usually produces the best understanding?",
      options: [
        "A graphic, your spoken explanation and the same words printed on screen",
        "A graphic with your spoken explanation",
        "Printed text only, read aloud",
        "Spoken explanation with no visuals at all",
      ],
      answer: 1,
      explanation: md`Adding on-screen text identical to the narration tends to reduce learning: the audience reads ahead and splits attention. Keep the words in your voice and the evidence on screen.`,
      concepts: ["sp06.redundancy-principle"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp06-l03-q2",
      type: "mcq",
      prompt: "Which is an assertion-evidence headline?",
      options: [
        "Grid connection",
        "Substation status update Q3",
        "The substation, not the PV works, now sets the energisation date",
        "Key issues and next steps",
      ],
      answer: 2,
      explanation: md`A full-sentence claim the audience can remember. The others are topics: they say what the slide is about, not what it proves.`,
      concepts: ["sp06.assertion-evidence"],
      difficulty: 1,
    },
    {
      id: "sp06-l03-q3",
      type: "multi",
      prompt: "Which changes apply the coherence or signalling principles? (Select all that apply.)",
      options: [
        "Removing the logo that appears on every slide",
        "Colouring the one line that matters and greying the others",
        "Adding a stock photo of a handshake to a partnership slide",
        "Saying \"look at the red bar\" before explaining it",
        "Adding a spinning transition between slides",
      ],
      answer: [0, 1, 3],
      explanation: md`Coherence removes the extraneous (the repeated logo); signalling directs attention (colour, spoken cues). Decorative photos and transitions add load without meaning.`,
      concepts: ["sp06.coherence-signalling"],
      difficulty: 1,
    },
    {
      id: "sp06-l03-q4",
      type: "decision",
      prompt: md`An investor asks you to email the deck before your meeting next week. You have one deck, designed for presenting: sentence headlines and charts, few words. What do you send?`,
      options: [
        { text: "The presenting deck as it is.", score: 0.4, feedback: "It may not stand on its own: without your voice, the reader misses the reasoning and assumptions." },
        { text: "A reading version: the same storyline and headlines, with the sentences, sources and assumptions written in, and keep the light deck for the meeting.", score: 1, feedback: "Two decks for two jobs. The reading version can be forwarded inside the fund without you." },
        { text: "Add all the detail to your presenting deck and use that for both.", score: 0.2, feedback: "Now the meeting deck is a document, and you will end up reading it aloud." },
      ],
      explanation: md`A sent deck must stand alone; a presented deck must support speech. Same story, different density.`,
      concepts: ["sp06.presenter-led"],
      difficulty: 2,
    },
    {
      id: "sp06-l03-q5",
      type: "order",
      prompt: "Order the three-part narration of a slide.",
      items: ["What: tell them where to look", "So what: say what it means", "Now what: say what follows or leads to the next slide"],
      explanation: md`Directing attention first (signalling), then meaning, then the bridge forward.`,
      concepts: ["sp06.coherence-signalling", "sp06.presenter-led"],
      difficulty: 1,
    },
    {
      id: "sp06-l03-q6",
      type: "mcq",
      prompt: "What was Tufte's and the Columbia Accident Investigation Board's criticism of bullet-point briefings?",
      options: [
        "They used too many colours",
        "They fragmented reasoning and could bury a critical caveat in a low-level bullet",
        "They were too short",
        "They lacked company branding",
      ],
      answer: 1,
      explanation: md`In the Columbia case, concerns about foam damage were presented in slides where the key limitation sat deep in the hierarchy. Detail belongs in a document; claims belong in headlines.`,
      concepts: ["sp06.assertion-evidence"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp06-l03-f1", front: "Mayer's three assumptions", back: "Dual channels (pictures and words), limited capacity, active processing.", concepts: ["sp06.redundancy-principle"] },
    { id: "sp06-l03-f2", front: "Redundancy principle", back: "Graphic plus narration beats graphic plus narration plus identical on-screen text. Do not read your slides.", concepts: ["sp06.redundancy-principle"] },
    { id: "sp06-l03-f3", front: "Coherence principle", back: "Remove extraneous words, pictures and sounds: logos, clip art, nice-to-know.", concepts: ["sp06.coherence-signalling"] },
    { id: "sp06-l03-f4", front: "Signalling principle", back: "Highlight the essential: colour one line, grey the rest, say where to look.", concepts: ["sp06.coherence-signalling"] },
    { id: "sp06-l03-f5", front: "Spatial contiguity", back: "Put words next to what they describe: label lines directly, not in a legend.", concepts: ["sp06.coherence-signalling"] },
    { id: "sp06-l03-f6", front: "Assertion-evidence slide (Alley)", back: "Headline: a full-sentence claim. Body: visual evidence. No bullet list.", concepts: ["sp06.assertion-evidence"] },
    { id: "sp06-l03-f7", front: "Headline test", back: "If you cannot write the slide's point as a sentence, the slide has no point.", concepts: ["sp06.assertion-evidence"] },
    { id: "sp06-l03-f8", front: "Two decks", back: "Presented deck supports your voice; sent deck or note stands alone. Same story, different density.", concepts: ["sp06.presenter-led"] },
    { id: "sp06-l03-f9", front: "Narrating a slide", back: "What (where to look), So what (what it means), Now what (what follows). Bridge before the click.", concepts: ["sp06.presenter-led"] },
    { id: "sp06-l03-f10", front: "Kawasaki 10/20/30", back: "About 10 slides, 20 minutes, font at least 30 points. A practitioner constraint, not research.", concepts: ["sp06.presenter-led"] },
  ],
};

export default lesson;
