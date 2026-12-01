import { describe, expect, it } from "vitest";
import type { Activity } from "@/lib/store/derive";
import {
  addDays,
  dayState,
  defaultPlan,
  intentionSentence,
  isStudyDay,
  nextFreshStart,
  recallRate,
  reminderCalendar,
  reviewMinutes,
  shareLink,
  weekProgress,
  weekStart,
  weekStats,
  weeklyReport,
  weeklyStreak,
} from "@/lib/method";

const on = (): Activity => ({ seconds: 900, answers: 0, reviews: 10, dueReviews: 8, recalled: 6 });
const acts = (days: string[]) => new Map(days.map((d) => [d, on()]));

describe("method: days and weeks", () => {
  it("counts a study day from five minutes, five reviews or three answers", () => {
    expect(isStudyDay(undefined)).toBe(false);
    expect(isStudyDay({ seconds: 299, answers: 2, reviews: 4 })).toBe(false);
    expect(isStudyDay({ seconds: 300, answers: 0, reviews: 0 })).toBe(true);
    expect(isStudyDay({ seconds: 0, answers: 0, reviews: 5 })).toBe(true);
    expect(isStudyDay({ seconds: 0, answers: 3, reviews: 0 })).toBe(true);
  });

  it("weeks start on Sunday", () => {
    expect(weekStart("2026-12-01")).toBe("2026-11-29"); // Tuesday -> Sunday
    expect(weekStart("2026-11-29")).toBe("2026-11-29");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });

  it("tracks progress against the weekly target", () => {
    const w = weekProgress(acts(["2026-11-29", "2026-11-30"]), "2026-12-01", 5);
    expect(w.count).toBe(2);
    expect(w.met).toBe(false);
    expect(w.left).toBe(5); // Tue (today, not yet) to Sat
  });

  it("keeps a weekly streak, earns freezes and spends one on a short week", () => {
    const days: string[] = [];
    // week of 1 Nov: 7 days (target 5 + 2 -> one freeze)
    for (let i = 0; i < 7; i++) days.push(addDays("2026-11-01", i));
    // week of 8 Nov: 5 days
    for (let i = 0; i < 5; i++) days.push(addDays("2026-11-08", i));
    // week of 15 Nov: 2 days (covered by the freeze)
    days.push("2026-11-15", "2026-11-16");
    // week of 22 Nov: 5 days
    for (let i = 0; i < 5; i++) days.push(addDays("2026-11-22", i));
    const s = weeklyStreak(acts(days), "2026-12-01", 5);
    expect(s.weeks).toBe(4);
    expect(s.freezes).toBe(0);
    // without the freeze the short week breaks it
    const s2 = weeklyStreak(acts(days.filter((d) => d < "2026-11-07" ? d < "2026-11-06" : true)), "2026-12-01", 5);
    expect(s2.weeks).toBe(1);
  });

  it("spots return days and lapses", () => {
    expect(dayState(acts(["2026-11-25", "2026-12-01"]), "2026-12-01")).toMatchObject({ studiedToday: true, gap: 5, returnDay: true, lapse: false });
    expect(dayState(acts(["2026-11-30", "2026-12-01"]), "2026-12-01").returnDay).toBe(false);
    expect(dayState(acts(["2026-11-25"]), "2026-12-01")).toMatchObject({ studiedToday: false, lapse: true });
    expect(dayState(new Map(), "2026-12-01").firstEver).toBe(true);
  });

  it("offers the nearest fresh start", () => {
    expect(nextFreshStart("2026-12-01").day).toBe("2026-12-06"); // next Sunday before 1 January
    expect(nextFreshStart("2026-12-30").day).toBe("2027-01-01"); // 1st of month before Sunday 3 Jan
  });
});

describe("method: reports and reminders", () => {
  it("summarises a week honestly", () => {
    const s = weekStats(acts(["2026-11-29", "2026-11-30", "2026-12-01"]), "2026-11-29", 5, 2, 1);
    expect(s).toMatchObject({ studiedDays: 3, minutes: 45, reviews: 30, dueReviews: 24, recalled: 18 });
    expect(recallRate(s)).toBeCloseTo(0.75);
    const text = weeklyReport(s, { used: "base rates in a meeting" });
    expect(text).toContain("3/5 days");
    expect(text).toContain("75 % recalled");
    expect(text).toContain("Used this week: base rates in a meeting");
    expect(text).not.toContain("—");
  });

  it("builds share links and minutes", () => {
    expect(shareLink({ partnerChannel: "whatsapp", partnerContact: "+965 1234 5678" }, "hi")).toBe("https://wa.me/96512345678?text=hi");
    expect(shareLink({ partnerChannel: "email", partnerContact: "a@b.c" }, "x y")).toContain("mailto:a%40b.c");
    expect(shareLink({ partnerChannel: "none", partnerContact: "" }, "x")).toBeNull();
    expect(reviewMinutes(0)).toBe(0);
    expect(reviewMinutes(15)).toBe(2);
  });

  it("writes a valid recurring calendar with alarms", () => {
    const plan = { ...defaultPlan(0), time: "06:30", days: [0, 2, 4], bundle: "Arabic coffee" };
    const ics = reminderCalendar(plan, "https://learn.example/today", "2026-12-01");
    expect(ics.startsWith("BEGIN:VCALENDAR")).toBe(true);
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(2);
    expect(ics).toContain("DTSTART:20261201T063000");
    expect(ics).toContain("DTEND:20261201T065500");
    expect(ics).toContain("RRULE:FREQ=WEEKLY;BYDAY=SU,TU,TH");
    expect(ics).toContain("BEGIN:VALARM");
    expect(ics).toContain("With Arabic coffee.");
    expect(intentionSentence(plan)).toBe("At 06:30, after I make my coffee, I open the academy at my desk and start with my reviews.");
    expect(reminderCalendar(plan, "u", "2026-12-01", { rescue: false }).match(/BEGIN:VEVENT/g)).toHaveLength(1);
  });
});
