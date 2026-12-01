"use client";

import Link from "next/link";
import { useState } from "react";
import { useLearner } from "@/lib/store/react";
import { useContent } from "@/lib/useContent";
import { localDay, reviewQueue } from "@/lib/store/derive";
import { DAILY_REVIEW_CAP, dayState, intentionSentence, journalKey, nextFreshStart, reviewMinutes, weekProgress, weeklyStreak, type JournalDay } from "@/lib/method";
import { useJournal, usePlan } from "@/lib/usePlan";
import { getStore } from "@/lib/store/store";
import { Markdown } from "@/components/Markdown";
import { btn, Card, Pill } from "@/components/ui";

const DOW = ["S", "M", "T", "W", "T", "F", "S"];

function Step({ n, title, minutes, done, children }: { n: number; title: string; minutes: string; done: boolean; children: React.ReactNode }) {
  return (
    <li className={`rounded-xl border p-4 ${done ? "border-ok/40 bg-ok-soft/30" : "border-border bg-surface"}`}>
      <div className="flex items-center gap-3">
        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-semibold ${done ? "bg-ok text-white" : "bg-surface-2"}`}>{done ? "✓" : n}</span>
        <span className="font-semibold">{title}</span>
        <span className="ms-auto text-xs text-muted">{minutes}</span>
      </div>
      <div className="mt-3 ps-10">{children}</div>
    </li>
  );
}

/** Today: the daily session from the learning method (recall, reviews first, one lesson, tomorrow's first step). */
export function TodayView() {
  const store = useLearner();
  const content = useContent();
  const planCtx = usePlan();
  const journal = useJournal();
  const [recall, setRecall] = useState<string | null>(null);
  const [tomorrow, setTomorrow] = useState<string | null>(null);
  const [showCheck, setShowCheck] = useState(false);

  if (!store || !content || !planCtx || !journal) return <div className="h-40 animate-pulse rounded-xl bg-surface-2" />;
  const { plan, set } = planCtx;
  const d = store.derived();
  const today = localDay();
  const entry = journal.entry;
  const minimum = !!entry.minimum;

  // reviews (capped so a backlog after a break is spread over days, not shown as debt)
  const q = reviewQueue(d, content.cardOrder, minimum ? 0 : store.settings().newCardsPerDay);
  const reviewedToday = d.activity.get(today)?.reviews ?? 0;
  const dueNow = Math.max(0, Math.min(q.due.length, DAILY_REVIEW_CAP - reviewedToday)) + (minimum ? 0 : q.fresh.length);
  const reviewsDone = dueNow === 0;

  // lessons
  const hidden = new Set(content.tracks.filter((t) => t.hidden).map((t) => t.id));
  const focus = plan.focus.filter((f) => !hidden.has(f));
  const ordered = content.lessons.filter((l) => !hidden.has(l.track) && (focus.length ? focus.includes(l.track) : true));
  const status = (id: string) => d.lessons.get(id)?.status;
  const next = ordered.find((l) => status(l.id) === "started") ?? ordered.find((l) => status(l.id) !== "completed");
  const completedToday = [...d.lessons.entries()].filter(([, p]) => p.completedAt && localDay(p.completedAt) === today).map(([id]) => id);
  const lastDone = [...d.lessons.entries()]
    .filter(([, p]) => p.completedAt && localDay(p.completedAt) < today)
    .sort((a, b) => (b[1].completedAt ?? 0) - (a[1].completedAt ?? 0))[0];
  const lastLesson = lastDone ? content.lessons.find((l) => l.id === lastDone[0]) : undefined;

  // yesterday's "tomorrow I will start with"
  const prevJournal = store
    .docsWithPrefix("journal:")
    .filter((x) => x.key < journalKey(today))
    .sort((a, b) => (a.key < b.key ? 1 : -1))[0]?.value as JournalDay | undefined;

  const week = weekProgress(d.activity, today, plan.weeklyTarget);
  const streak = weeklyStreak(d.activity, today, plan.weeklyTarget);
  const state = dayState(d.activity, today);
  const fresh = nextFreshStart(today);

  const recallText = recall ?? entry.recall ?? "";
  const tomorrowText = tomorrow ?? entry.tomorrow ?? "";
  const recallDone = !!entry.recall?.trim();
  const tomorrowDone = !!entry.tomorrow?.trim();
  const lessonDone = completedToday.length > 0;
  const sessionDone = reviewsDone && tomorrowDone && (minimum || lessonDone);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <div className="text-sm text-muted">{new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Today</h1>
        {set ? (
          <p className="mt-1 text-muted">{intentionSentence(plan)}</p>
        ) : (
          <p className="mt-1 text-muted">
            You have no study plan yet. <Link href="/plan" className="font-medium text-accent">Set it in two minutes</Link>: a fixed time and place is the single most reliable way to make studying happen.
          </p>
        )}
      </div>

      {state.returnDay && (
        <Card className="border-ok/40 bg-ok-soft/30">
          <b>Welcome back.</b> Today is a return day: coming back after a gap is the habit that matters most, and your week is still in play.
        </Card>
      )}
      {state.lapse && (
        <Card className="border-sun/40 bg-sun-soft/30">
          <b>It has been {state.gap} days.</b> No backlog guilt: reviews are capped at {DAILY_REVIEW_CAP} a day and spread out. Do the {plan.minimumMinutes}-minute version now, or treat <b>{fresh.label}</b> as a clean start.
        </Card>
      )}
      {sessionDone && (
        <Card className="border-ok/40 bg-ok-soft/30">
          <b>Session done.</b> That is today counted. Stop here, or keep going if you have the energy.
        </Card>
      )}

      <Card>
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted">This week</div>
            <div className="text-2xl font-semibold tabular-nums">
              {week.count}/{week.target} <span className="text-sm font-normal text-muted">days</span>
            </div>
          </div>
          <div className="flex gap-1.5">
            {week.days.map((x, i) => (
              <div key={x.day} className="flex flex-col items-center gap-1">
                <span className="text-[10px] text-muted">{DOW[i]}</span>
                <span className={`h-6 w-6 rounded-full border ${x.studied ? "border-ok bg-ok" : x.day === today ? "border-accent" : x.future ? "border-border" : "border-border bg-surface-2"}`} title={x.day} />
              </div>
            ))}
          </div>
          <div className="ms-auto text-end text-sm">
            <div>
              <b>{streak.weeks}</b> week{streak.weeks === 1 ? "" : "s"} on target
            </div>
            <div className="text-muted">
              {streak.freezes} freeze{streak.freezes === 1 ? "" : "s"} banked <span title="Earned by studying two days more than your target in a week. A freeze covers one short week.">ⓘ</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted">{minimum ? `Minimum session: reviews and tomorrow's line only (${plan.minimumMinutes} min). It counts as a full day.` : `Full session: about ${plan.sessionMinutes} minutes.`}</span>
        <button className={`${btn.small} ms-auto`} onClick={() => journal.save({ minimum: !minimum })}>
          {minimum ? "Switch to the full session" : `Bad day? Do the ${plan.minimumMinutes}-minute version`}
        </button>
      </div>

      <ol className="space-y-3">
        {!minimum && (
          <Step n={1} title="Warm up: what do you remember?" minutes="2 min" done={recallDone}>
            {prevJournal?.tomorrow && (
              <p className="mb-2 text-sm">
                Yesterday you planned to start with: <b>{prevJournal.tomorrow}</b>
              </p>
            )}
            <p className="mb-2 text-sm text-muted">
              {lastLesson ? (
                <>
                  Without looking, write three things you remember from <b>{lastLesson.title}</b>.
                </>
              ) : (
                "Write three things you already know about what you are about to study. Guessing primes the memory."
              )}
            </p>
            <textarea
              value={recallText}
              onChange={(e) => setRecall(e.target.value)}
              rows={3}
              dir="auto"
              className="w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-accent"
              placeholder="1. ...&#10;2. ...&#10;3. ..."
            />
            <div className="mt-2 flex flex-wrap gap-2">
              <button className={btn.small} disabled={!recallText.trim()} onClick={() => journal.save({ recall: recallText })}>
                Save
              </button>
              {lastLesson && (
                <button className={btn.small} onClick={() => setShowCheck((v) => !v)}>
                  {showCheck ? "Hide" : "Check against the lesson"}
                </button>
              )}
            </div>
            {showCheck && lastLesson && (
              <div className="mt-2 rounded-lg bg-surface-2 p-3 text-sm">
                {lastLesson.takeaway && <Markdown className="prose-compact [&_p]:my-0 font-medium">{lastLesson.takeaway}</Markdown>}
                <ul className="mt-1 list-disc ps-5">
                  {lastLesson.objectives.map((o, i) => (
                    <li key={i}>{o}</li>
                  ))}
                </ul>
                <p className="mt-1 text-xs text-muted">Anything you missed is exactly what your reviews will bring back.</p>
              </div>
            )}
          </Step>
        )}

        <Step n={minimum ? 1 : 2} title="Reviews first" minutes={`${reviewMinutes(dueNow)} min`} done={reviewsDone}>
          {reviewsDone ? (
            <p className="text-sm text-muted">{reviewedToday ? `Done: ${reviewedToday} cards reviewed today.` : "Nothing due. Your cards unlock when you finish lessons."}</p>
          ) : (
            <>
              <p className="mb-2 text-sm">
                <b>{dueNow}</b> card{dueNow === 1 ? "" : "s"} waiting (about {reviewMinutes(dueNow)} min). Old knowledge first: reviewing protects what you already learned.
                {q.due.length + reviewedToday > DAILY_REVIEW_CAP && <span className="text-muted"> The rest of the backlog is spread over the coming days.</span>}
              </p>
              <Link href={minimum ? "/review?min=1" : "/review"} className={btn.primary}>
                Start reviews
              </Link>
            </>
          )}
        </Step>

        {!minimum && (
          <Step n={3} title="One new lesson" minutes={next ? `${next.minutes} min` : ""} done={lessonDone}>
            {lessonDone ? (
              <p className="text-sm text-muted">Finished today: {completedToday.map((id) => content.lessons.find((l) => l.id === id)?.title ?? id).join(", ")}.</p>
            ) : next ? (
              <>
                <div className="text-xs text-muted">{next.moduleTitle}</div>
                <div className="font-medium">{next.title}</div>
                {next.takeaway ? <p className="mt-1 text-sm text-muted">{next.summary}</p> : <p className="mt-1 text-sm text-muted">{next.summary}</p>}
                {!reviewsDone && <p className="mt-2 text-xs text-warn">Reviews first, then this.</p>}
                <Link href={`/learn/${next.moduleId}/${next.id}`} className={`${reviewsDone ? btn.primary : btn.ghost} mt-2`}>
                  {status(next.id) === "started" ? "Resume lesson" : "Start lesson"}
                </Link>
                {!focus.length && (
                  <p className="mt-2 text-xs text-muted">
                    Tip: pick one or two focus courses in your <Link href="/plan" className="text-accent">plan</Link> so every day continues the same thread.
                  </p>
                )}
              </>
            ) : (
              <p className="text-sm text-muted">You have finished every lesson in your focus courses. Choose a new focus in your plan.</p>
            )}
          </Step>
        )}

        <Step n={minimum ? 2 : 4} title="Tomorrow I will start with…" minutes="1 min" done={tomorrowDone}>
          <p className="mb-2 text-sm text-muted">One line. It removes tomorrow&apos;s hardest moment: deciding where to begin.</p>
          <div className="flex gap-2">
            <input
              value={tomorrowText}
              onChange={(e) => setTomorrow(e.target.value)}
              dir="auto"
              className="min-w-0 flex-1 rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-accent"
              placeholder={next ? `e.g. reviews, then "${next.title}"` : "e.g. my reviews"}
            />
            <button className={btn.small} disabled={!tomorrowText.trim()} onClick={() => journal.save({ tomorrow: tomorrowText })}>
              Save
            </button>
          </div>
        </Step>
      </ol>

      <ApplyFollowUps />

      <div className="flex flex-wrap gap-2 text-sm">
        <Link href="/week" className={btn.ghost}>
          Weekly review
        </Link>
        <Link href="/plan" className={btn.ghost}>
          My plan and reminders
        </Link>
      </div>
    </div>
  );
}

/** Lessons finished in the last two weeks with a "use it this week" task not yet logged. */
function ApplyFollowUps() {
  const store = useLearner();
  const content = useContent();
  const journal = useJournal();
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [now] = useState(() => Date.now());
  if (!store || !content || !journal) return null;
  const d = store.derived();
  const since = now - 14 * 86_400_000;
  const logged = new Set(
    store
      .docsWithPrefix("journal:")
      .flatMap((x) => ((x.value as JournalDay).applied ?? []).map((a) => a.lessonId)),
  );
  const open = [...d.lessons.entries()]
    .filter(([id, p]) => p.completedAt && p.completedAt > since && !logged.has(id))
    .map(([id]) => content.lessons.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => !!l?.apply)
    .slice(0, 3);
  if (!open.length) return null;
  return (
    <Card>
      <div className="mb-2 flex items-center gap-2">
        <Pill tone="sun">Use it this week</Pill>
        <span className="text-sm text-muted">Ideas stick when you use them. Log it when you do.</span>
      </div>
      <ul className="space-y-3">
        {open.map((l) => (
          <li key={l.id} className="text-sm">
            <div className="font-medium">{l.title}</div>
            <Markdown className="prose-compact text-muted [&_p]:my-0.5">{l.apply!}</Markdown>
            <div className="mt-1 flex gap-2">
              <input
                value={notes[l.id] ?? ""}
                onChange={(e) => setNotes({ ...notes, [l.id]: e.target.value })}
                className="min-w-0 flex-1 rounded-lg border border-border bg-bg px-3 py-1.5 text-sm outline-none focus:border-accent"
                placeholder="What happened? (one line)"
              />
              <button
                className={btn.small}
                onClick={() => journal.save({ applied: [...(getStore().doc<JournalDay>(journalKey(localDay()))?.applied ?? []), { lessonId: l.id, note: notes[l.id] ?? "", at: Date.now() }] })}
              >
                I used it
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/** Compact "today" card for the dashboard: week progress, cards due, one button. */
export function TodayCard() {
  const store = useLearner();
  const content = useContent();
  const planCtx = usePlan();
  if (!store || !content || !planCtx) return null;
  const d = store.derived();
  const today = localDay();
  const week = weekProgress(d.activity, today, planCtx.plan.weeklyTarget);
  const q = reviewQueue(d, content.cardOrder, store.settings().newCardsPerDay);
  const reviewed = d.activity.get(today)?.reviews ?? 0;
  const due = Math.max(0, Math.min(q.due.length, DAILY_REVIEW_CAP - reviewed)) + q.fresh.length;
  const studied = week.days.find((x) => x.day === today)?.studied;
  return (
    <Link href="/today" className="flex flex-wrap items-center gap-4 rounded-xl border border-accent bg-accent-soft/50 px-4 py-3 hover:bg-accent-soft">
      <div className="min-w-0 flex-1">
        <div className="font-semibold">{studied ? "Today is counted. Keep going or rest." : "Today's session"}</div>
        <div className="text-sm text-muted">
          {due ? `${due} card${due === 1 ? "" : "s"} to review (about ${reviewMinutes(due)} min), then one lesson.` : "No cards due: one lesson and tomorrow's first step."} This week: {week.count}/{week.target} days.
        </div>
        {!planCtx.set && <div className="mt-1 text-xs text-accent">Set your study plan: a fixed time and place makes it happen.</div>}
      </div>
      <span className={btn.primary}>{studied ? "Open" : "Start"}</span>
    </Link>
  );
}
