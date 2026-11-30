import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "sp03-speech-rate",
    name: "Speech rate",
    tex: String.raw`r_{s} = \frac{N_{w}}{t_{total}}`,
    vars: [
      { sym: String.raw`r_{s}`, meaning: "Speech rate", unit: "words per minute (wpm)" },
      { sym: String.raw`N_{w}`, meaning: "Number of words spoken", unit: "words" },
      { sym: String.raw`t_{total}`, meaning: "Total time, pauses included", unit: "min" },
    ],
    explanation: md`How fast you speak overall. Briefings and presentations are comfortable at roughly 130 to 160 wpm; casual conversation is faster. Measure it from a one-minute recording: count the words in the transcript.`,
    lesson: "sp03-l01",
  },
  {
    id: "sp03-articulation-rate",
    name: "Articulation rate",
    tex: String.raw`r_{a} = \frac{N_{syl}}{t_{total} - t_{pause}}`,
    vars: [
      { sym: String.raw`r_{a}`, meaning: "Articulation rate", unit: "syllables per second" },
      { sym: String.raw`N_{syl}`, meaning: "Number of syllables spoken", unit: "syllables" },
      { sym: String.raw`t_{total}`, meaning: "Total time", unit: "s" },
      { sym: String.raw`t_{pause}`, meaning: "Total silent pause time", unit: "s" },
    ],
    explanation: md`How fast you speak while actually speaking, with pauses removed. Fluency research separates it from speech rate: a speaker can articulate quickly and still sound hesitant if pauses fall in the wrong places.`,
    lesson: "sp03-l01",
  },
];

export default formulas;
