import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "sp08-fillers-per-minute",
    name: "Fillers per minute",
    tex: String.raw`F = \frac{n_f}{t}`,
    vars: [
      { sym: "F", meaning: "Filler rate", unit: "fillers per minute" },
      { sym: "n_f", meaning: "Filled pauses and filler words counted from the audio (um, uh, er, basically, you know, yaani...)", unit: "count" },
      { sym: "t", meaning: "Speaking time", unit: "min" },
    ],
    explanation: md`A rate, so talks of different lengths can be compared. Count from the audio, not the automatic transcript, which often drops fillers. The target is a falling trend and fewer clusters, not zero: some filled pauses are normal in native speech too.`,
    lesson: "sp08-l02",
  },
  {
    id: "sp08-speech-rate",
    name: "Speech rate",
    tex: String.raw`R = \frac{W}{t}`,
    vars: [
      { sym: "R", meaning: "Speech rate", unit: "words per minute (wpm)" },
      { sym: "W", meaning: "Words in the transcript", unit: "words" },
      { sym: "t", meaning: "Speaking time, including pauses", unit: "min" },
    ],
    explanation: md`A measure of speed fluency. Read it together with the pause and filler counts: a jump in rate with more mid-clause pauses usually means rushing from nerves; a drop with more fillers usually means searching for words. Use your own clearest recording as the reference rather than a quoted target.`,
    lesson: "sp08-l02",
  },
];

export default formulas;
