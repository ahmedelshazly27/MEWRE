/**
 * The learning method (docs/research/2026-12-learning-method.md, section 6): a study plan with an
 * implementation intention, a weekly target instead of a fragile daily streak, return days and fresh starts,
 * calendar reminders, and an honest weekly report. Pure functions, unit-tested; no browser access.
 */
import type { Activity } from "@/lib/store/derive";

export interface StudyPlan {
  /** Study days per week to aim for (a weekly target beats a daily streak). */
  weeklyTarget: number;
  /** Planned days for reminders, 0 = Sunday ... 6 = Saturday. */
  days: number[];
  /** Implementation intention: when, after what, where. */
  time: string; // "06:30"
  cue: string; // "after I make my coffee"
  place: string; // "at my desk"
  sessionMinutes: number;
  minimumMinutes: number;
  /** At most two focus tracks; everything else waits on the shelf. */
  focus: string[];
  partnerName: string;
  partnerChannel: "whatsapp" | "email" | "none";
  partnerContact: string;
  /** Temptation bundle: a pleasure kept for study time only. */
  bundle: string;
  /** Second, last-chance reminder for the minimum session. */
  rescueTime: string;
  updatedAt: number;
}

export const MAX_FOCUS = 2;

export function defaultPlan(now = Date.now()): StudyPlan {
  return {
    weeklyTarget: 5,
    days: [0, 1, 2, 3, 4],
    time: "06:30",
    cue: "after I make my coffee",
    place: "at my desk",
    sessionMinutes: 25,
    minimumMinutes: 10,
    focus: [],
    partnerName: "",
    partnerChannel: "none",
    partnerContact: "",
    bundle: "",
    rescueTime: "21:00",
    updatedAt: now,
  };
}

/** The plan as one sentence, shown in reminders and on the Today page. */
export function intentionSentence(p: Pick<StudyPlan, "time" | "cue" | "place">): string {
  const cue = p.cue.trim() ? `, ${p.cue.trim()}` : "";
  const place = p.place.trim() ? ` ${p.place.trim()}` : "";
  return `At ${p.time}${cue}, I open the academy${place} and start with my reviews.`;
}

/** A day counts as studied with five minutes of study, five reviews or three answers. */
export function isStudyDay(a: Activity | undefined): boolean {
  return !!a && (a.seconds >= 300 || a.reviews >= 5 || a.answers >= 3);
}

const DAY = 86_400_000;

function dayToDate(day: string): Date {
  return new Date(day + "T12:00:00Z");
}
function dateToDay(d: Date): string {
  return d.toISOString().slice(0, 10);
}
export function addDays(day: string, n: number): string {
  return dateToDay(new Date(dayToDate(day).getTime() + n * DAY));
}

/** Weeks start on Sunday (the Kuwaiti working week). Returns the Sunday of the week containing `day`. */
export function weekStart(day: string): string {
  const d = dayToDate(day);
  return addDays(day, -d.getUTCDay());
}

export interface WeekProgress {
  start: string;
  days: { day: string; studied: boolean; future: boolean }[];
  count: number;
  target: number;
  met: boolean;
  /** Days still available this week (including today if not yet studied). */
  left: number;
}

export function weekProgress(activity: Map<string, Activity>, today: string, target: number): WeekProgress {
  const start = weekStart(today);
  const days = Array.from({ length: 7 }, (_, i) => {
    const day = addDays(start, i);
    return { day, studied: isStudyDay(activity.get(day)), future: day > today };
  });
  const count = days.filter((d) => d.studied).length;
  const left = days.filter((d) => d.day > today || (d.day === today && !d.studied)).length;
  return { start, days, count, target, met: count >= target, left };
}

export interface WeeklyStreak {
  /** Consecutive weeks meeting the target (a freeze can cover one week). */
  weeks: number;
  /** Freezes banked (max 2), earned by studying two days more than the target in a week. */
  freezes: number;
  /** True if the last finished week was covered by a freeze. */
  lastCovered: boolean;
}

/** Weekly streak with earned freezes (Sharif and Shu: slack with a cost; Lally: one miss does not matter). */
export function weeklyStreak(activity: Map<string, Activity>, today: string, target: number): WeeklyStreak {
  const studied = [...activity.entries()].filter(([, a]) => isStudyDay(a)).map(([d]) => d).sort();
  if (!studied.length) return { weeks: 0, freezes: 0, lastCovered: false };
  const current = weekStart(today);
  let weeks = 0;
  let freezes = 0;
  let lastCovered = false;
  for (let w = weekStart(studied[0]); w < current; w = addDays(w, 7)) {
    let count = 0;
    for (let i = 0; i < 7; i++) if (isStudyDay(activity.get(addDays(w, i)))) count++;
    lastCovered = false;
    if (count >= target) {
      weeks++;
      if (count >= target + 2) freezes = Math.min(2, freezes + 1);
    } else if (freezes > 0) {
      freezes--;
      weeks++;
      lastCovered = true;
    } else weeks = 0;
  }
  if (weekProgress(activity, today, target).met) weeks++;
  return { weeks, freezes, lastCovered };
}

export interface DayState {
  studiedToday: boolean;
  /** Days since the last study day before today (0 if studied yesterday or today only). */
  gap: number;
  /** Studied today after missing at least one day: celebrate the return (Milkman 2021). */
  returnDay: boolean;
  /** Three or more days without study and not yet back today: offer a fresh start. */
  lapse: boolean;
  firstEver: boolean;
}

export function dayState(activity: Map<string, Activity>, today: string): DayState {
  const studiedToday = isStudyDay(activity.get(today));
  const before = [...activity.entries()]
    .filter(([d, a]) => d < today && isStudyDay(a))
    .map(([d]) => d)
    .sort();
  const last = before[before.length - 1];
  const gap = last ? Math.round((dayToDate(today).getTime() - dayToDate(last).getTime()) / DAY) - 1 : 0;
  return { studiedToday, gap, returnDay: studiedToday && !!last && gap >= 1, lapse: !studiedToday && !!last && gap >= 3, firstEver: !last };
}

/** Next temporal landmark for a fresh start (Dai, Milkman and Riis): the next Sunday or the 1st of next month, whichever is sooner. */
export function nextFreshStart(today: string): { day: string; label: string } {
  const sunday = addDays(weekStart(today), 7);
  const d = dayToDate(today);
  const first = dateToDay(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1, 12)));
  const day = first < sunday ? first : sunday;
  const label = dayToDate(day).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  return { day, label };
}

/** About 8 seconds per review card. */
export function reviewMinutes(cards: number): number {
  return cards <= 0 ? 0 : Math.max(1, Math.round((cards * 8) / 60));
}

/** Cap on reviews shown in one day, so a backlog after a break is spread out rather than shown as debt. */
export const DAILY_REVIEW_CAP = 80;

export interface WeekStats {
  start: string;
  studiedDays: number;
  target: number;
  minutes: number;
  reviews: number;
  dueReviews: number;
  recalled: number;
  answers: number;
  lessonsCompleted: number;
  applied: number;
}

export function weekStats(activity: Map<string, Activity>, start: string, target: number, lessonsCompleted: number, applied: number): WeekStats {
  let studiedDays = 0;
  let seconds = 0;
  let reviews = 0;
  let dueReviews = 0;
  let recalled = 0;
  let answers = 0;
  for (let i = 0; i < 7; i++) {
    const a = activity.get(addDays(start, i));
    if (!a) continue;
    if (isStudyDay(a)) studiedDays++;
    seconds += a.seconds;
    reviews += a.reviews;
    dueReviews += a.dueReviews ?? 0;
    recalled += a.recalled ?? 0;
    answers += a.answers;
  }
  return { start, studiedDays, target, minutes: Math.round(seconds / 60), reviews, dueReviews, recalled, answers, lessonsCompleted, applied };
}

export function recallRate(s: Pick<WeekStats, "dueReviews" | "recalled">): number | null {
  return s.dueReviews ? s.recalled / s.dueReviews : null;
}

/** The weekly report to send to the accountability partner: numbers, not intentions (Harkin 2016; Gollwitzer 2009). */
export function weeklyReport(s: WeekStats, reflection: { used?: string; change?: string } = {}): string {
  const week = dayToDate(s.start).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  const rate = recallRate(s);
  const lines = [
    `Study week from ${week}: ${s.studiedDays}/${s.target} days${s.studiedDays >= s.target ? " (target met)" : ""}.`,
    `${s.minutes} min, ${s.reviews} reviews${rate !== null ? `, ${Math.round(rate * 100)} % recalled` : ""}, ${s.lessonsCompleted} lesson${s.lessonsCompleted === 1 ? "" : "s"} finished, ${s.applied} idea${s.applied === 1 ? "" : "s"} used in real life.`,
  ];
  if (reflection.used?.trim()) lines.push(`Used this week: ${reflection.used.trim()}`);
  if (reflection.change?.trim()) lines.push(`Changing next week: ${reflection.change.trim()}`);
  return lines.join("\n");
}

export function shareLink(plan: Pick<StudyPlan, "partnerChannel" | "partnerContact">, text: string): string | null {
  const contact = plan.partnerContact.trim();
  if (plan.partnerChannel === "whatsapp") {
    const num = contact.replace(/[^\d]/g, "");
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  }
  if (plan.partnerChannel === "email" && contact) return `mailto:${encodeURIComponent(contact)}?subject=${encodeURIComponent("My study week")}&body=${encodeURIComponent(text)}`;
  return null;
}

// ------------------------------------------------------------------ calendar reminders (.ics)

const ICS_DAYS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];

function icsText(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

function hhmm(t: string): [number, number] {
  const m = /^(\d{1,2}):(\d{2})$/.exec(t.trim());
  const h = m ? Math.min(23, +m[1]) : 6;
  const min = m ? Math.min(59, +m[2]) : 30;
  return [h, min];
}

/**
 * Recurring calendar events with alarms, in the device's local time: the study session at the planned time and
 * (optionally) a rescue reminder offering the minimum session. Works on phone and laptop calendars with no server.
 */
export function reminderCalendar(plan: StudyPlan, url: string, today: string, opts: { rescue?: boolean } = {}): string {
  const days = (plan.days.length ? plan.days : [0, 1, 2, 3, 4]).map((d) => ICS_DAYS[d]).join(",");
  const date = today.replace(/-/g, "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const event = (uid: string, time: string, minutes: number, summary: string, description: string) => {
    const [h, m] = hhmm(time);
    const end = h * 60 + m + minutes;
    const pad = (n: number) => String(n).padStart(2, "0");
    return [
      "BEGIN:VEVENT",
      `UID:${uid}-${date}@shazly-academy`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${date}T${pad(h)}${pad(m)}00`,
      `DTEND:${date}T${pad(Math.min(23, Math.floor(end / 60)))}${pad(end >= 24 * 60 ? 59 : end % 60)}00`,
      `RRULE:FREQ=WEEKLY;BYDAY=${days}`,
      `SUMMARY:${icsText(summary)}`,
      `DESCRIPTION:${icsText(description)}`,
      `URL:${url}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsText(summary)}`,
      "TRIGGER:PT0M",
      "END:VALARM",
      "END:VEVENT",
    ].join("\r\n");
  };
  const bundle = plan.bundle.trim() ? ` With ${plan.bundle.trim()}.` : "";
  const events = [
    event("study", plan.time, plan.sessionMinutes, `Study: ${plan.sessionMinutes} min`, `${intentionSentence(plan)}${bundle}\nToday page: ${url}`),
  ];
  if (opts.rescue !== false && plan.rescueTime.trim())
    events.push(
      event("rescue", plan.rescueTime, plan.minimumMinutes, `Still time: the ${plan.minimumMinutes}-minute version`, `Not studied yet today? Do just your reviews (${plan.minimumMinutes} minutes). It counts as a full day.\n${url}`),
    );
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Shazly Academy//Study plan//EN", "CALSCALE:GREGORIAN", ...events, "END:VCALENDAR", ""].join("\r\n");
}

// ------------------------------------------------------------------ journal (daily) and weekly review docs

export interface JournalDay {
  /** Warm-up: what I remember from last time. */
  recall?: string;
  /** "Tomorrow I will start with..." */
  tomorrow?: string;
  /** Chose the minimum session today. */
  minimum?: boolean;
  /** Ideas used in real life today. */
  applied?: { lessonId: string; note: string; at: number }[];
  /** End-of-lesson free recall, per lesson. */
  lessonRecall?: Record<string, string>;
}

export const journalKey = (day: string) => `journal:${day}`;
export const weekKey = (start: string) => `week:${start}`;

export interface WeekReflection {
  used?: string;
  avoided?: string;
  change?: string;
  sentAt?: number;
}
