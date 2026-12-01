"use client";

import { getStore } from "@/lib/store/store";
import { useLearner } from "@/lib/store/react";
import { defaultPlan, journalKey, type JournalDay, type StudyPlan } from "@/lib/method";
import { localDay } from "@/lib/store/derive";

/** The study plan (synced doc "plan"); `set` is false until the learner has saved one. */
export function usePlan(): { plan: StudyPlan; set: boolean; save: (patch: Partial<StudyPlan>) => Promise<void> } | null {
  const store = useLearner();
  if (!store) return null;
  const saved = store.doc<StudyPlan>("plan");
  const plan = { ...defaultPlan(), ...(saved ?? {}) };
  return { plan, set: !!saved, save: (patch) => getStore().setDoc("plan", { ...plan, ...patch, updatedAt: Date.now() }) };
}

/** One day's journal (synced doc "journal:YYYY-MM-DD"). */
export function useJournal(day: string = localDay()): { entry: JournalDay; save: (patch: Partial<JournalDay>) => Promise<void> } | null {
  const store = useLearner();
  if (!store) return null;
  const entry = store.doc<JournalDay>(journalKey(day)) ?? {};
  return { entry, save: (patch) => getStore().setDoc(journalKey(day), { ...(getStore().doc<JournalDay>(journalKey(day)) ?? {}), ...patch }) };
}

/** Every logged "I used it" across the journal, newest first. */
export function appliedLog(): { day: string; lessonId: string; note: string; at: number }[] {
  return getStore()
    .docsWithPrefix("journal:")
    .flatMap((d) => ((d.value as JournalDay).applied ?? []).map((a) => ({ ...a, day: d.key.slice(8) })))
    .sort((a, b) => b.at - a.at);
}
