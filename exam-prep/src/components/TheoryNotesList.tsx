import { theoryNotes } from "@/data/content";

export function TheoryNotesList() {
  return (
    <section className="rounded-3xl border border-slate-200/60 bg-white p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
        Theory Briefs
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
        High-impact notes curated for quick skim & deep dives
      </h2>
      <div className="mt-6 space-y-6">
        {theoryNotes.map((note) => (
          <article
            key={note.id}
            className="rounded-3xl border border-slate-200 bg-slate-50/60 p-6 transition hover:border-emerald-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-emerald-500/40"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
              <span>{note.subject}</span>
              <span>-</span>
              <span className="rounded-full border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300">
                {note.difficulty}
              </span>
            </div>
            <h3 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">
              {note.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {note.summary}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {note.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-2xl bg-white/80 px-3 py-2 text-sm font-medium text-slate-700 dark:bg-slate-950/60 dark:text-slate-200"
                >
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
