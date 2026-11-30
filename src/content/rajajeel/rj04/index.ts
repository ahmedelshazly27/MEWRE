import { md, type Module } from "../../schema";
import l01 from "./l01";
import l02 from "./l02";
import l03 from "./l03";
import l04 from "./l04";
import exam from "./exam";
import glossary from "./glossary";
import formulas from "./formulas";
import references from "./references";

const cheatSheet = md`## Entering

- **Order:** room, host, each man, then sit.
- **Threshold:** the one who arrives says السلام عليكم; the seated reply.
- **The round:** commonly from the right, or the eldest first; follow the host or your companion.
- **Standing:** seated men stand to shake hands; everyone stands for an elder; a young man never waits for others to stand first.
- **Shoes:** a row of sandals at the door means take yours off.
- **First visit:** go with a regular, or after حياك الله أي وقت.

| They say | You reply |
|---|---|
| حياك الله | الله يحييك |
| يا هلا والله | هلا والله فيك / هلا بك |
| نورت الديوانية | النور نورك |
| شلونك؟ | بخير الحمد لله، إنت شلونك؟ |
| شلون الأهل؟ | بخير، يسلمون عليك |
| وينك يا رجال؟ | والله مقصرين |
| الحمد لله على السلامة | الله يسلمك |
| تفضل (a seat) | تسلم |

## Sitting and talking

- **صدر المجلس:** the head of the room, for elders and honoured guests. Sit lower, near the door.
- **Host insists you move up:** decline once (لا والله، مرتاح هني), accept the second time.
- **Give up your seat** to an elder; never make a man rise for you.
- **Feet:** no legs stretched towards elders, no soles pointed at anyone.
- **The floor:** elders lead; do not interrupt (السموحة first); no side talk in English; no backbiting.
- **المجالس بالأمانة:** do not quote, record, photograph or post without asking.
- **Phone:** silent; calls outside with عن إذنكم.
- **Politics:** nothing against the Emir; no named criticism of your ministry or officials; nothing internal; one calm point, then listen.

| They say | You reply |
|---|---|
| يا فلان! | لبيه / سم |
| الحمد لله (sneeze) | يرحمك الله (he: يهديكم الله ويصلح بالكم) |
| السموحة | مسموح / ما عليه |
| عن إذنكم | تفضل |
| News of a death | إنا لله وإنا إليه راجعون، الله يرحمه |
| قال النبي... | صلى الله عليه وسلم |

## Arabic coffee

- **The coffee:** lightly roasted, cardamom (الهيل), often saffron, no sugar; dates (التمر) on the side.
- **Server:** stands; dallah in the left hand, cups in the right; a small pour, never full.
- **Order:** guest of honour or eldest first, then to the right (by seniority in some families).
- **You:** take and give with the right hand; hand the cup back into his hand.
- **Signals:** still cup = more; **shaken cup** = enough.
- **How many:** at least one; two or three is normal; no fixed Kuwaiti rule.
- **Not drinking:** right hand on the chest, مشكور، الله يسلمك.
- **The server drinks last:** ساقي القوم آخرهم شرباً.

| They say | You reply |
|---|---|
| تفضل (the cup) | تسلم |
| صب لي يا ولدي | أبشر يا عمي |
| عطنا قهوة | أبشر |
| بس، الله يسلمك (when you pour) | بالعافية |
| قهوتكم زينة | بالعافية عليك |
| دايمة | دامت أيامك (check your family's form) |

## Tea, incense, leaving

- **Tea:** small glass (استكانة); decline more with بس، الله يسلمك or a hand over the glass.
- **Incense:** right hand, a few seconds of smoke to face and clothes, pass it on.
- **عقب العود ما في قعود:** after the incense, the visit is ending (strongest in homes).
- **When to leave:** not straight away, not mid-story, not overstaying a first visit.
- **Sequence:** pause, stand, host, ask leave, decline the insistence warmly, hands, farewell.

| They say | You reply |
|---|---|
| سلامتك (after your تامرون على شي؟) | الله يسلمك |
| تامرون على شي؟ (a guest leaving you) | سلامتك |
| توه الناس! اقعد | الله يخليك، باچر دوام، مرة ثانية إن شاء الله |
| في أمان الله | في أمان الله / الله يحفظك |
| بأمان الله | في حفظ الله |
| مع السلامة | الله يسلمك |
| لا تقطعنا | إن شاء الله ما نقطعكم |
| سلم على الأهل | يوصل إن شاء الله |
| مبارك عليكم الشهر | علينا وعليك |
| تقبل الله | منا ومنكم |

## Check with an older relative

- **Varies:** direction of the round, cheek or nose greeting, head-kissing, shoes, serving order.
- **Wording varies:** replies after coffee (دايمة), ما يامر عليك ظالم, توه الناس, local names for the cup, server and burner.
`;

const mod: Module = {
  id: "rj04",
  number: 4,
  title: "The diwaniya and Arabic coffee",
  titleAr: "الديوانية والقهوة العربية",
  summary:
    "How to go to a diwaniya and come away well regarded: when to visit, entering and greeting the room, where to sit, how to talk (and what not to say, as a ministry employee), the full Arabic coffee ritual from both sides of the dallah, tea and incense, leave-taking formulas and their replies, and Ramadan diwaniyas.",
  whyItMatters:
    "The diwaniya is where Kuwaiti men meet, and where officials, elders and future partners form their view of you in a few minutes. Most of that view comes from small, visible acts: the greeting on the threshold, standing for an elder, how you take the cup, how you leave. Doing them without hesitation lets you take your place in your family's diwaniya and walk into anyone else's with confidence.",
  competencies: ["rj-majlis"],
  prerequisites: ["rj01", "rj02"],
  estimatedHours: 2.6,
  lessons: [l01, l02, l03, l04],
  exam,
  glossary,
  formulas,
  references,
  cheatSheet,
};

export default mod;
