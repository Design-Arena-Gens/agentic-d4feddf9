import { studyTips } from "@/data/content";

export function StudyTips() {
  return (
    <section className="rounded-3xl border border-emerald-200/60 bg-emerald-50 p-8 shadow-lg shadow-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/10">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">
        Coach Signals
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-emerald-900 dark:text-emerald-100">
        High-leverage nudges for your next study sprint
      </h2>
      <ol className="mt-6 space-y-4 text-sm leading-relaxed text-emerald-900/90 dark:text-emerald-100">
        {studyTips.map((tip, index) => (
          <li key={tip} className="flex gap-4">
            <span className="mt-1 h-6 w-6 flex-shrink-0 rounded-full border border-emerald-300 bg-white text-center text-xs font-semibold leading-6 text-emerald-600 dark:border-emerald-500/40 dark:bg-transparent dark:text-emerald-200">
              {index + 1}
            </span>
            <span>{tip}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
