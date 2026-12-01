"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLearner } from "@/lib/store/react";
import { useContent } from "@/lib/useContent";
import { completedLessons, masteryMap, openErrors } from "@/lib/store/derive";
import { pickMixed, shuffle, type PoolItem } from "@/lib/practice";
import { QuizRunner } from "@/components/quiz/QuizRunner";
import { Card, EmptyState, PageHeader, Pill } from "@/components/ui";
import { useT } from "@/lib/useLang";
import { back } from "@/lib/i18n";

const MODES = {
  mixed: { title: "Mixed practice", desc: "Interleaved questions across modules, weighted toward weak concepts and past mistakes. Instant feedback.", n: 15 },
  timed: { title: "Timed mixed exam", desc: "25 questions, 2 minutes each, feedback only at the end — simulates pressure.", n: 25 },
  errors: { title: "Error-log drill", desc: "Only questions you got wrong. Each clears after two correct answers in a row.", n: 20 },
};

export default function PracticePage() {
  return (
    <Suspense fallback={null}>
      <Practice />
    </Suspense>
  );
}

function Practice() {
  const params = useSearchParams();
  const sp = { mode: params.get("mode") ?? undefined, module: params.get("module") ?? undefined, scope: params.get("scope") ?? undefined, track: params.get("track") ?? undefined };
  const mode = sp.mode as keyof typeof MODES | undefined;
  const { t, href } = useT();
  const store = useLearner();
  const content = useContent();
  if (!store || !content) return <div className="text-muted">{t("Loading…")}</div>;
  const d = store.derived();
  const mods = content.modules.filter((m) => !m.draft && m.lessonIds.length && (!sp.track || m.track === sp.track));
  const liveTracks = content.tracks.filter((tr) => !tr.hidden && content.modules.some((m) => m.track === tr.id && m.lessonIds.length));
  const q = (extra: string) => href(`/practice?${extra}${sp.track ? `&track=${sp.track}` : ""}`);

  if (!mode || !MODES[mode]) {
    const runs = d.runs.filter((r) => ["mixed", "timed", "errors", "exam", "diagnostic"].includes(r.kind)).slice(0, 12);
    return (
      <div>
        <PageHeader title={t("Practice & exams")} subtitle={t("Retrieval practice beats re-reading. Choose a session.")} />
        {liveTracks.length > 1 && (
          <div className="mb-4 flex flex-wrap gap-2 text-sm">
            <Link href={href("/practice")} className={`rounded-lg border px-3 py-1.5 ${!sp.track ? "border-accent bg-accent-soft text-accent" : "border-border hover:bg-surface-2"}`}>
              {t("All tracks")}
            </Link>
            {liveTracks.map((tr) => (
              <Link key={tr.id} href={href(`/practice?track=${tr.id}`)} className={`rounded-lg border px-3 py-1.5 ${sp.track === tr.id ? "border-accent bg-accent-soft text-accent" : "border-border hover:bg-surface-2"}`}>
                {tr.short}
              </Link>
            ))}
          </div>
        )}
        <div className="grid gap-3 md:grid-cols-3">
          {(Object.keys(MODES) as (keyof typeof MODES)[]).map((k) => (
            <Link key={k} href={q(`mode=${k}`)} className="rounded-xl border border-border bg-surface p-4 hover:border-accent/60">
              <div className="font-semibold">{t(MODES[k].title)}</div>
              <p className="mt-1 text-sm text-muted">{t(MODES[k].desc)}</p>
            </Link>
          ))}
        </div>
        <Card className="mt-6">
          <div className="mb-1 font-semibold">{t("Scope")}</div>
          <p className="mb-3 text-sm text-muted">{t("By default mixed practice draws from lessons you have completed (or all lessons if none yet). Pick a module to focus:")}</p>
          <div className="flex flex-wrap gap-2">
            {mods.map((m) => (
              <Link key={m.id} href={q(`mode=mixed&module=${m.id}`)} className="rounded-lg border border-border px-2.5 py-1 text-sm hover:bg-surface-2">
                M{m.number} {m.title}
              </Link>
            ))}
            <Link href={href("/practice?mode=mixed&scope=all")} className="rounded-lg border border-border px-2.5 py-1 text-sm hover:bg-surface-2">
              {t("Everything")}
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted">
            {t("Module exams live on each module page. A start-of-course baseline is on the")}{" "}
            <Link href={href("/diagnostic")} className="text-accent">
              {t("diagnostic")}
            </Link>{" "}
            {t("page.")}
          </p>
        </Card>
        {runs.length > 0 && (
          <Card className="mt-6">
            <div className="mb-2 font-semibold">{t("Recent sessions")}</div>
            <ul className="divide-y divide-border text-sm">
              {runs.map((r) => (
                <li key={r.id} className="flex items-center justify-between py-1.5">
                  <span>
                    <Pill>{t(r.kind)}</Pill> <span className="ms-1 text-muted">{r.ref ?? ""}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="tabular-nums">{Math.round(r.score * 100)}%</span>
                    <span className="text-xs text-muted">{new Date(r.finishedAt).toLocaleDateString()}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    );
  }

  return <Session key={params.toString()} mode={mode} sp={sp} />;
}

/** One practice session; the question set is picked once on mount so answering doesn't reshuffle it. */
function Session({ mode, sp }: { mode: keyof typeof MODES; sp: { module?: string; scope?: string; track?: string } }) {
  const { lang, t, href } = useT();
  const store = useLearner()!;
  const content = useContent()!;
  const d = store.derived();
  const done = completedLessons(d);
  const mods = content.modules.filter((m) => !m.draft && m.lessonIds.length);
  const cfg = MODES[mode];
  const [seed] = useState(() => Date.now() % 2147483647);
  const [items] = useState<PoolItem[]>(() => {
    const mastery = masteryMap(d);
    const errorIds = new Set(openErrors(d).map((e) => e.questionId));
    const all = Object.entries(content.questions).map(([id, r]) => ({ id, ...r }));
    const inTrack = (moduleId: string) => !sp.track || content.modules.find((m) => m.id === moduleId)?.track === sp.track;
    let pool = all.filter((r) => {
      if (!inTrack(r.moduleId)) return false;
      if (sp.module) return r.moduleId === sp.module;
      if (sp.scope === "all" || done.size === 0) return true;
      return r.origin === "exam" ? content.modules.find((m) => m.id === r.moduleId)!.lessonIds.some((l) => done.has(l)) : !!r.lessonId && done.has(r.lessonId);
    });
    if (mode === "errors") pool = all.filter((r) => errorIds.has(r.id));
    if (mode === "timed") pool = pool.filter((r) => r.question.type !== "short");
    const asItems = pool.map((r) => ({ question: r.question, moduleId: r.moduleId }));
    return mode === "errors" ? shuffle(asItems, seed).slice(0, cfg.n) : pickMixed({ pool: asItems, mastery, errorIds, n: cfg.n, seed });
  });
  const questions = items.map((i) => i.question);
  const scopeLabel = sp.module ? mods.find((m) => m.id === sp.module)?.title : sp.scope === "all" || done.size === 0 ? t("all lessons") : t("completed lessons");

  return (
    <div className="mx-auto max-w-3xl">
      <nav className="mb-4 text-sm text-muted">
        <Link href={href("/practice")} className="hover:text-text">
          {back(lang)} {t("Practice")}
        </Link>
      </nav>
      <PageHeader title={t(cfg.title)} subtitle={t("{desc} Scope: {scope}.", { desc: t(cfg.desc), scope: scopeLabel ?? "" })} />
      {questions.length === 0 ? (
        <EmptyState title={mode === "errors" ? t("Your error log is empty") : t("No questions available yet")}>
          {mode === "errors" ? t("Nice. Mistakes from quizzes and exams will appear here.") : t("Content for this scope is still being written.")}
        </EmptyState>
      ) : (
        <QuizRunner
          key={seed}
          questions={questions}
          source={mode === "errors" ? "errors" : mode}
          kind={mode}
          refId={sp.module ?? sp.scope ?? "completed"}
          title={t(cfg.title)}
          examMode={mode === "timed"}
          timeLimitSec={mode === "timed" ? questions.length * 120 : undefined}
        />
      )}
    </div>
  );
}
