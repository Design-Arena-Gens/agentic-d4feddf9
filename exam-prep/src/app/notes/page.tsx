import { TheoryNotesList } from "@/components/TheoryNotesList";

export default function NotesPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-slate-200/60 bg-white p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
          Theory Control Room
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
          Blueprint Notes & Concept Maps
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Minimalist briefs distill chapters into signal over noise. Move
          swiftly from fundamental heuristics to advanced mastery cues without
          wading through bloated textbooks.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
          <span className="rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700">
            Formula Sheets
          </span>
          <span className="rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700">
            Highlighter Prompts
          </span>
          <span className="rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700">
            Exam Signals
          </span>
        </div>
      </section>
      <TheoryNotesList />
    </div>
  );
}
