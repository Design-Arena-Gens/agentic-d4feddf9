import { PlannerBoard } from "@/components/PlannerBoard";
import { StudyTips } from "@/components/StudyTips";

export default function PlannerPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-slate-200/60 bg-white p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
          Strategic Ops
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
          Weekly Planner & Ritual Stack
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Orchestrate your study cadence with intentional energy management.
          Time-block sprints, stack rituals, and align practice to goals without
          context switching.
        </p>
        <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Momentum Metric
            </p>
            <p className="mt-2 font-semibold">3 deep work blocks / day</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Protect a.m. high-energy slots for problem solving.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Recovery Rhythm
            </p>
            <p className="mt-2 font-semibold">Micro breaks every 55 minutes</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Insert breathwork + hydration resets to stay sharp.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Reflection Loop
            </p>
            <p className="mt-2 font-semibold">Nightly 5-minute audit</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Log mood, wins, and adjust tomorrow&apos;s focus.
            </p>
          </div>
        </div>
      </section>
      <PlannerBoard />
      <StudyTips />
    </div>
  );
}
