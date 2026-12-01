"use client";

import { useState } from "react";
import type { ContentIndex } from "@/lib/content-index";
import { useContent } from "@/lib/useContent";
import { usePlan } from "@/lib/usePlan";
import { intentionSentence, MAX_FOCUS, reminderCalendar, type StudyPlan } from "@/lib/method";
import { localDay } from "@/lib/store/derive";
import { btn, Card, PageHeader, Pill } from "@/components/ui";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const input = "w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-accent";

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      {hint && <span className="block text-xs text-muted">{hint}</span>}
      <div className="mt-1">{children}</div>
    </label>
  );
}

/** The study plan: implementation intention, weekly target, focus courses, accountability and calendar reminders. */
export function PlanView() {
  const ctx = usePlan();
  const content = useContent();
  if (!ctx || !content) return <div className="h-40 animate-pulse rounded-xl bg-surface-2" />;
  return <PlanForm initial={ctx.plan} save={ctx.save} content={content} />;
}

function PlanForm({ initial, save: persist, content }: { initial: StudyPlan; save: (p: Partial<StudyPlan>) => Promise<void>; content: ContentIndex }) {
  const [draft, setDraft] = useState<StudyPlan>(initial);
  const [saved, setSaved] = useState(false);

  const p = draft;
  const up = (patch: Partial<StudyPlan>) => {
    setDraft({ ...p, ...patch });
    setSaved(false);
  };
  const tracks = content.tracks.filter((t) => !t.hidden && content.modules.some((m) => m.track === t.id && m.lessonIds.length));
  const toggleFocus = (id: string) => {
    if (p.focus.includes(id)) up({ focus: p.focus.filter((f) => f !== id) });
    else if (p.focus.length < MAX_FOCUS) up({ focus: [...p.focus, id] });
  };
  const save = async () => {
    await persist(p);
    setSaved(true);
  };
  const downloadCalendar = () => {
    const url = `${window.location.origin}/today`;
    const blob = new Blob([reminderCalendar(p, url, localDay())], { type: "text/calendar" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "study-reminders.ics";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageHeader
        title="My study plan"
        subtitle="Willpower is unreliable; a plan is not. Deciding exactly when, where and after what you study makes you markedly more likely to start (implementation intentions: a medium-to-large effect across 94 studies, Gollwitzer and Sheeran 2006)."
      />

      <Card>
        <h2 className="mb-3 font-semibold">1. When and where</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Time" hint="Morning, before email, works best for most">
            <input type="time" value={p.time} onChange={(e) => up({ time: e.target.value })} className={input} />
          </Field>
          <Field label="After…" hint="An existing habit as the cue">
            <input value={p.cue} onChange={(e) => up({ cue: e.target.value })} className={input} placeholder="after I make my coffee" />
          </Field>
          <Field label="Where" hint="Same place every day">
            <input value={p.place} onChange={(e) => up({ place: e.target.value })} className={input} placeholder="at my desk" />
          </Field>
        </div>
        <div className="mt-3">
          <span className="text-sm font-medium">Days</span>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {DAYS.map((d, i) => (
              <button key={d} onClick={() => up({ days: p.days.includes(i) ? p.days.filter((x) => x !== i) : [...p.days, i].sort() })} className={`rounded-lg border px-3 py-1.5 text-sm ${p.days.includes(i) ? "border-accent bg-accent-soft font-medium" : "border-border"}`}>
                {d}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 rounded-lg bg-surface-2 p-3 text-sm">
          <b>Your plan:</b> {intentionSentence(p)}
        </p>
      </Card>

      <Card>
        <h2 className="mb-3 font-semibold">2. How much</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Days per week" hint="A weekly target forgives a bad day">
            <input type="number" min={1} max={7} value={p.weeklyTarget} onChange={(e) => up({ weeklyTarget: Math.max(1, Math.min(7, +e.target.value || 5)) })} className={input} />
          </Field>
          <Field label="Full session (min)">
            <input type="number" min={10} max={120} value={p.sessionMinutes} onChange={(e) => up({ sessionMinutes: Math.max(10, Math.min(120, +e.target.value || 25)) })} className={input} />
          </Field>
          <Field label="Minimum session (min)" hint="Counts as a full day">
            <input type="number" min={3} max={30} value={p.minimumMinutes} onChange={(e) => up({ minimumMinutes: Math.max(3, Math.min(30, +e.target.value || 10)) })} className={input} />
          </Field>
        </div>
        <p className="mt-2 text-xs text-muted">Study two days more than your target in a week and you earn a freeze (max two) that covers one short week later.</p>
      </Card>

      <Card>
        <h2 className="mb-1 font-semibold">3. Focus: at most {MAX_FOCUS} courses</h2>
        <p className="mb-3 text-sm text-muted">Everything else waits on the shelf. Finishing one course beats starting five: collecting courses feels like learning, but it is not.</p>
        <div className="flex flex-wrap gap-2">
          {tracks.map((t) => {
            const on = p.focus.includes(t.id);
            return (
              <button key={t.id} onClick={() => toggleFocus(t.id)} disabled={!on && p.focus.length >= MAX_FOCUS} className={`rounded-lg border px-3 py-1.5 text-sm disabled:opacity-40 ${on ? "border-accent bg-accent-soft font-medium" : "border-border"}`}>
                {t.short}
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <h2 className="mb-1 font-semibold">4. One person who sees your numbers</h2>
        <p className="mb-3 text-sm text-muted">Each week you send them a two-line report: days studied, recall rate, ideas used. Share numbers, not intentions: announcing goals can backfire, reporting progress helps (Harkin et al. 2016).</p>
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Name">
            <input value={p.partnerName} onChange={(e) => up({ partnerName: e.target.value })} className={input} placeholder="a friend, brother, colleague" />
          </Field>
          <Field label="How">
            <select value={p.partnerChannel} onChange={(e) => up({ partnerChannel: e.target.value as StudyPlan["partnerChannel"] })} className={input}>
              <option value="none">I will copy and paste</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="email">Email</option>
            </select>
          </Field>
          <Field label={p.partnerChannel === "email" ? "Email" : "WhatsApp number"} hint="Stays in your private study data">
            <input value={p.partnerContact} onChange={(e) => up({ partnerContact: e.target.value })} className={input} disabled={p.partnerChannel === "none"} placeholder={p.partnerChannel === "email" ? "name@example.com" : "+965 ..."} />
          </Field>
        </div>
      </Card>

      <Card>
        <h2 className="mb-1 font-semibold">5. Something you only get while studying (optional)</h2>
        <p className="mb-3 text-sm text-muted">Temptation bundling (Milkman 2014): keep one small pleasure for study time only.</p>
        <input value={p.bundle} onChange={(e) => up({ bundle: e.target.value })} className={input} placeholder="e.g. my favourite Arabic coffee, a playlist" />
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <button className={btn.primary} onClick={save}>
          Save my plan
        </button>
        {saved && <Pill tone="ok">Saved</Pill>}
      </div>

      <Card>
        <h2 className="mb-1 font-semibold">6. Reminders on your phone and laptop</h2>
        <p className="mb-3 text-sm text-muted">
          Download a calendar file and open it: it adds a recurring study event at {p.time} on your study days, with an alert that carries your plan, plus a second alert at
          <input type="time" value={p.rescueTime} onChange={(e) => up({ rescueTime: e.target.value })} className="mx-1 inline-block w-28 rounded border border-border bg-bg px-1 text-sm" />
          offering the {p.minimumMinutes}-minute version. Reminders on their own do little; reminders that carry a plan and a tiny first step work better.
        </p>
        <button className={btn.ghost} onClick={downloadCalendar}>
          Add reminders to my calendar (.ics)
        </button>
        <p className="mt-2 text-xs text-muted">iPhone: open the downloaded file and tap Add All. Android or Google Calendar: open the file or import it in Google Calendar settings. Re-download after changing your plan, and delete the old events.</p>
      </Card>

      <Card className="border-sun/40">
        <h2 className="mb-2 font-semibold">My rules against collecting instead of learning</h2>
        <ul className="list-disc space-y-1 ps-5 text-sm">
          <li>Reviews before new lessons, every day.</li>
          <li>At most two focus courses. A new course waits on the shelf until one is finished.</li>
          <li>No new courses or features while I am behind on my weekly target.</li>
          <li>A course is finished when I pass its exam a month later and have used one idea from it, not when I have read it.</li>
          <li>Once a month, ask: how much do I remember from last month, and what did I use? If the answer is low, no new courses next month.</li>
        </ul>
      </Card>
    </div>
  );
}
