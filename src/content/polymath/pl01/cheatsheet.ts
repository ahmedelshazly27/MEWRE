import { md } from "../../schema";

const cheatSheet = md`# PL01 How to think with models: cheat sheet

## Conventions

- **Evidence labels:** solid, mixed, contested, misquoted. A useful saying is not a measured law.
- **Numbers:** every Kuwait or ministry number in this module is **illustrative**.
- **Say it well:** story first, name second, often no name at all.

## Models and maps

| Idea | Memorise | Who and when | Evidence |
|---|---|---|---|
| **Mental model** | A small working copy of reality you run forward | Craik, 1943 | Solid |
| **Latticework** | Hang experience on big models from many fields | Munger, USC talk 1994 | Mixed, supportive (Tetlock 2005) |
| **Law of the instrument** | If all you have is a hammer, everything is a nail | Kaplan 1964; Maslow 1966 | Solid observation |
| **Map is not territory** | A map is useful because it leaves things out | Korzybski, 1931 talk, 1933 book | Logical principle |
| **All models are wrong** | ...but some are useful: useful for *this* decision? | Box, 1976 and 1979 | Solid, often misused |

- **Munger:** about 80 or 90 important models carry most of the load.
- **Foxes vs hedgehogs:** Berlin 1953; Tetlock found foxes (many ideas) forecast better.
- **Three-lens check:** technical, incentives, human. "My default lens is ..., so let me also check ..."

## Building and testing models

| Idea | Memorise | Who and when | Evidence |
|---|---|---|---|
| **First principles** | Break it down to what is true, reason up | Aristotle; Descartes 1637; Musk popularised | Solid logic, anecdotal method |
| **Fermi estimate** | Product of labelled factors | Fermi; Trinity, 16 July 1945 (about 10 kt guessed) | Solid practice |
| **Inversion** | What would guarantee failure? Avoid it | Jacobi (attributed); Munger 1986 | Solid in maths; practitioner |
| **Pre-mortem** | It has failed a year from now: why? | Klein, HBR 2007; Mitchell et al. 1989 | Mixed, promising |

- **Analogy vs first principles:** analogy for most decisions; first principles when conditions changed or stakes are high.
- **Fermi pitfalls:** false precision; all factors leaning the same way.
- **Pre-mortem:** silent writing, most junior first, top three risks get owners and dates.

## Seeing further

| Idea | Memorise | Who and when | Evidence |
|---|---|---|---|
| **Second-order thinking** | And what happens after that, and how will people react? | Marks, 2011 | Solid reasoning |
| **And then what?** | Ecolacy, after literacy and numeracy | Hardin, Filters Against Folly 1985 | Practitioner |
| **Seen and unseen** | Count the opportunity cost | Bastiat, 1850; broken window | Solid economics |
| **10/10/10** | 10 minutes, 10 months, 10 years | Welch, 2009 | No direct studies |
| **Circle of competence** | Its boundary matters more than its size | Buffett, 1996 letter; Munger | Solid on overconfidence |

- **Depth of the chain:** two rounds for big, irreversible decisions; act and watch for small ones.
- **Danger zone:** you do not know but think you do. Feels like competence from the inside.
- **Agree with the goal, question the mechanism.**

## Razors and the Feynman check

| Idea | Memorise | Who and when | Evidence |
|---|---|---|---|
| **Occam's razor** | Equal fit? Fewer assumptions | Ockham (about 1287 to 1347); Latin wording John Punch 1639 | Solid method |
| **Hanlon's razor** | Not malice when error explains it | Hanlon 1980; Heinlein 1941 | Heuristic |
| **Explanatory depth** | We think we understand until we explain | Rozenblit and Keil, 2002 | Solid, replicated |
| **Feynman technique** | Explain simply, find gaps, go back, simplify | Later packaging of Feynman's habits | Mechanisms supported; technique untested |

- **Feynman, 1974:** "The first principle is that you must not fool yourself, and you are the easiest person to fool."
- **Hanlon fails:** fraud, negotiation, security, and repeated one-sided "errors".
- **Occam fails:** when the simple explanation does not fit all the evidence.

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Fermi estimate | $\hat N = \prod_i x_i$ | Lesson 2 |
| Best guess between bounds | $x \approx \sqrt{L U}$ | Lesson 2 |
| Conjunction rule | $P(A_1 \cap \dots \cap A_n) \le \min_i P(A_i)$; independent: $\prod_i P(A_i)$ | Lesson 4 |

| Check | Result |
|---|---|
| Between 10 and 1,000 | Guess 100 |
| Five assumptions at 0.8 | $0.8^5 \approx 0.33$ |
| Villa 36,000 kWh/yr at 1,800 kWh/kWp, 0.55 kWp panels | About 20 kWp, 37 panels (illustrative) |

## Say it well

| Idea | Sentence |
|---|---|
| **Latticework** | "There are a few ways to look at this: the technical side, the incentives and the human side." |
| **Hammer** | "I might be the man with a hammer here, so let me ask finance how they see it." |
| **Map** | "The report is a good map, but let's look at the territory before we sign." |
| **First principles** | "Before we copy what others do, can we work out from the basics what it should cost here?" |
| **Fermi** | "Roughly, it's this times this, so about ...; what am I missing?" |
| **Inversion** | "If we wanted this to fail, what would we do?" |
| **Pre-mortem** | "Imagine it's a year from now and this has gone badly. Why?" |
| **Second order** | "That solves the immediate problem. What will people do in response?" |
| **Unseen** | "What are we not doing because we are doing this?" |
| **Circle** | "That's at the edge of my circle; I'd ask legal about that part." |
| **Occam** | "Let's rule out the simple explanation first." |
| **Hanlon** | "I doubt it's deliberate; they're probably overloaded." |
| **Feynman** | "Let me explain it simply, and you tell me where I lose you." |
`;

export default cheatSheet;
