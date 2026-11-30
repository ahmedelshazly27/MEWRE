import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "sp01-speech-rate",
    name: "Speech rate",
    tex: String.raw`r = \frac{N_w}{t}`,
    vars: [
      { sym: "r", meaning: "Speech rate", unit: "words per minute (wpm)" },
      { sym: "N_w", meaning: "Number of words spoken (from a transcript)", unit: "words" },
      { sym: "t", meaning: "Speaking time", unit: "min" },
    ],
    explanation: md`A simple measure of speed fluency. Use it to compare rounds of the same drill (for example the three rounds of 4/3/2). A higher rate only counts as progress if fillers and mid-clause pauses do not rise with it.`,
    lesson: "sp01-l02",
  },
  {
    id: "sp01-filler-rate",
    name: "Filler rate",
    tex: String.raw`f = \frac{N_f}{t}`,
    vars: [
      { sym: "f", meaning: "Filler rate", unit: "fillers per minute" },
      { sym: "N_f", meaning: "Filled pauses (uh, um) plus verbal fillers (basically, you know, like) counted from a recording", unit: "count" },
      { sym: "t", meaning: "Speaking time", unit: "min" },
    ],
    explanation: md`The main breakdown-fluency number in your baseline. Always compare rates, not raw counts, because answers differ in length. Count mid-clause pauses the same way as a second rate.`,
    lesson: "sp01-l03",
  },
];

export default formulas;
