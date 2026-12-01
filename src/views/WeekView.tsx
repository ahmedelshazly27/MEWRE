"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLearner } from "@/lib/store/react";
import { useContent } from "@/lib/useContent";
import { localDay } from "@/lib/store/derive";
import { addDays, recallRate, shareLink, weekKey, weekStart, weekStats, weeklyReport, type JournalDay, type WeekReflection } from "@/lib/method";
import { usePlan } from "@/lib/usePlan";
import { getStore } from "@/lib/store/store";
import { QuizRunner } from "@/components/quiz/QuizRunner";
import { btn, Card, PageHeader, Pill, Stat } from "@/components/ui";
import type { Question } from "@/content/schema";

/** Stable pseudo-random pick so the delayed check does not reshuffle on every render. */
function pick<T>(items: T[], n: number, seed: string): T[] {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return [...items]
    .map((x, i) => ({ x, k: ((h ^ (i * 2654435761)) >>> 0) % 1000003 }))
    .sort((a, b) => a.k - b.k)
    .slice(0, n)
    .map((r) => r.x);
}

/** Weekly review: honest numbers, a delayed check on older material, three reflections, the plan, and the report. */
export function WeekView() {
  const store = useLearner();
  const content = useContent();
  const planCtx = usePlan();
  const [offset, setOffset] = useState(0); // 0 = this week, 1 = last week
  const [draft, setDraft] = useState<WeekReflection | null>(null);
  const [copied, setCopied] = useState(false);
  const [checking, setChecking] = useState(false);
  const [now] = useState(() => Date.now());

  const today = localDay();
  const start = addDays(weekStart(today), -7 * offset);

  const delayed = useMemo(() => {
    if (!store || !content) return [] as Question[];
    const d = store.derived();
    const from = now - 42 * 86_400_000;
    const to = now - 18 * 86_400_000;
    const lessons = new Set([...d.lessons.entries()].filter(([, p]) => p.completedAt && p.completedAt >= from && p.completedAt <= to).map(([id]) => id));
    const qs = Object.values(content.questions)
      .filter((q) => q.origin === "quiz" && q.lessonId && lessons.has(q.lessonId) && q.question.type !== "short")
      .map((q) => q.question);
    return pick(qs, 10, start);
  }, [store, content, start, now]);

  if (!store || !content || !planCtx) return <div className="h-40 animate-pulse rounded-xl bg-surface-2" />;
  const { plan } = planCtx;
  const d = store.derived();
  const end = addDays(start, 7);
  const inWeek = (ts: number | null) => !!ts && localDay(ts) >= start && localDay(ts) < end;
  const lessonsCompleted = [...d.lessons.values()].filter((p) => inWeek(p.completedAt)).length;
  const applied = store
    .docsWithPrefix("journal:")
    .filter((x) => x.key.slice(8) >= start && x.key.slice(8) < end)
    .reduce((n, x) => n + ((x.value as JournalDay).applied?.length ?? 0), 0);
  const s = weekStats(d.activity, start, plan.weeklyTarget, lessonsCompleted, applied);
  const rate = recallRate(s);
  const saved = store.doc<WeekReflection>(weekKey(start)) ?? {};
  const r = draft ?? saved;
  const report = weeklyReport(s, r);
  const link = shareLink(plan, report);
  const save = (patch: Partial<WeekReflection>) => getStore().setDoc(weekKey(start), { ...saved, ...r, ...patch });
  const area = "mt-1 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-accent";
  const label = new Date(start + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageHeader title="Weekly review" subtitle="Fifteen minutes, once a week: the numbers, a check on what you learned weeks ago, three questions and next week's plan.">
        <div className="flex gap-1">
          <button className={`${btn.small} ${offset === 1 ? "bg-surface-2" : ""}`} onClick={() => (setOffset(1), setDraft(null))}>
            Last week
          </button>
          <button className={`${btn.small} ${offset === 0 ? "bg-surface-2" : ""}`} onClick={() => (setOffset(0), setDraft(null))}>
            This week
          </button>
        </div>
      </PageHeader>

      <Card>
        <div className="mb-3 text-sm text-muted">Week from Sunday {label}</div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Days studied" value={`${s.studiedDays}/${s.target}`} hint={s.studiedDays >= s.target ? "target met" : "target missed"} />
          <Stat label="Recall rate" value={rate === null ? "–" : `${Math.round(rate * 100)} %`} hint={`${s.recalled} of ${s.dueReviews} due cards`} />
          <Stat label="Ideas used" value={s.applied} hint="logged in real life" />
          <Stat label="Lessons finished" value={s.lessonsCompleted} hint={`${s.minutes} min, ${s.reviews} reviews`} />
        </div>
        <p className="mt-3 text-xs text-muted">Recall rate on due cards is the honest measure of learning. Minutes and lessons only measure effort, so they come last.</p>
      </Card>

      <Card>
        <div className="mb-1 flex items-center gap-2">
          <Pill tone="info">Delayed check</Pill>
          <span className="text-sm text-muted">Up to 10 questions from lessons you finished three to six weeks ago.</span>
        </div>
        {delayed.length === 0 ? (
          <p className="text-sm text-muted">Nothing old enough yet. Lessons enter this check three weeks after you finish them.</p>
        ) : checking ? (
          <QuizRunner questions={delayed} source="mixed" kind="mixed" refId={`week-${start}`} title="Delayed check" />
        ) : (
          <button className={`${btn.primary} mt-2`} onClick={() => setChecking(true)}>
            Start the check ({delayed.length} questions)
          </button>
        )}
      </Card>

      <Card>
        <h2 className="mb-2 font-semibold">Three questions</h2>
        <label className="block text-sm">
          What did I use in real life this week?
          <textarea rows={2} className={area} value={r.used ?? ""} onChange={(e) => setDraft({ ...r, used: e.target.value })} />
        </label>
        <label className="mt-3 block text-sm">
          What did I avoid, and why?
          <textarea rows={2} className={area} value={r.avoided ?? ""} onChange={(e) => setDraft({ ...r, avoided: e.target.value })} />
        </label>
        <label className="mt-3 block text-sm">
          The one thing I will change next week:
          <textarea rows={2} className={area} value={r.change ?? ""} onChange={(e) => setDraft({ ...r, change: e.target.value })} />
        </label>
        <button className={`${btn.ghost} mt-3`} onClick={() => save({})}>
          Save
        </button>
        <p className="mt-3 text-sm">
          Next week: <Link href="/plan" className="text-accent">check your plan</Link> (days, time, focus courses).
        </p>
      </Card>

      <Card>
        <h2 className="mb-2 font-semibold">Send the report{plan.partnerName ? ` to ${plan.partnerName}` : ""}</h2>
        <pre className="whitespace-pre-wrap rounded-lg bg-surface-2 p-3 text-sm">{report}</pre>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            className={btn.ghost}
            onClick={async () => {
              await navigator.clipboard.writeText(report);
              setCopied(true);
              save({ sentAt: Date.now() });
            }}
          >
            {copied ? "Copied" : "Copy"}
          </button>
          {link && (
            <a className={btn.primary} href={link} target="_blank" rel="noreferrer" onClick={() => save({ sentAt: Date.now() })}>
              Send via {plan.partnerChannel === "whatsapp" ? "WhatsApp" : "email"}
            </a>
          )}
          {!plan.partnerName && (
            <Link href="/plan" className="text-sm text-accent">
              Choose someone to send it to
            </Link>
          )}
        </div>
        {saved.sentAt && <p className="mt-2 text-xs text-muted">Sent {new Date(saved.sentAt).toLocaleDateString("en-GB")}.</p>}
      </Card>
    </div>
  );
}
