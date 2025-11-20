export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-slate-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            ExamSphere
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Precision-crafted prep journeys for ambitious students.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-wide text-slate-400">
          <span>Microsessions</span>
          <span>Active Recall</span>
          <span>Mock Strategy</span>
          <span>Mindful Breaks</span>
        </div>
      </div>
    </footer>
  );
}
