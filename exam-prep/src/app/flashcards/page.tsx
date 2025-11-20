import { FlashcardDeck } from "@/components/FlashcardDeck";

export default function FlashcardsPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-slate-200/60 bg-white p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
          Active Recall Engine
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
          Flashcard Velocity Decks
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Layer spaced repetition with agile card cycling. Flip, rate
          confidence, and auto-schedule follow-ups to strengthen neural hooks in
          minutes.
        </p>
        <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Review Flow
            </p>
            <p className="mt-2 font-semibold">Reveal → Reflect → Rate</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Track again / nailed counts to rebalance tomorrow&apos;s queue.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Blend Modes
            </p>
            <p className="mt-2 font-semibold">Prompt → Answer & reverse soon</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Switch to answer-first once mastery hits 80%.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Quick Win
            </p>
            <p className="mt-2 font-semibold">5-card sparks between sessions</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Use micro-decks to keep neurons primed on the move.
            </p>
          </div>
        </div>
      </section>
      <FlashcardDeck />
    </div>
  );
}
