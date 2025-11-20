import { MCQTrainer } from "@/components/MCQTrainer";
import Link from "next/link";

export default function MCQPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-slate-200/60 bg-white p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
          Adaptive Practice
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
          Multiple Choice Mastery Lab
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Rotate through curated streaks, dive into error analytics, and rewire
          weak links with focused mini-sprints. Each attempt logs accuracy
          trends to inform your revision calendar.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
          <span className="rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700">
            Timed Mode (coming soon)
          </span>
          <span className="rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700">
            Difficulty Boosters
          </span>
          <Link
            href="/planner"
            className="rounded-full border border-emerald-300 px-4 py-2 font-semibold text-emerald-500 transition hover:bg-emerald-50 dark:border-emerald-500/40 dark:text-emerald-200 dark:hover:bg-emerald-500/10"
          >
            Sync with Planner →
          </Link>
        </div>
      </section>
      <MCQTrainer />
    </div>
  );
}
