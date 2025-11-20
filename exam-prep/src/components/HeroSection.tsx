import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-slate-950 px-8 py-20 text-white shadow-2xl">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.25),transparent_60%)]" />
      <div className="max-w-3xl space-y-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200/80">
          Elite Prep Hub
        </span>
        <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
          Master every exam milestone with intelligent practice, focused notes,
          and beautiful flashcards.
        </h1>
        <p className="text-lg text-slate-300">
          Curated by coaches and validated by top performers. Build velocity
          with frictionless workflows, track insights, and close every gap
          before exam day.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/mcq"
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-emerald-400"
          >
            Launch Adaptive MCQs
          </Link>
          <Link
            href="/notes"
            className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-white hover:bg-white/10"
          >
            Browse Theory Briefs
          </Link>
        </div>
        <div className="grid gap-6 pt-8 md:grid-cols-3">
          {[
            { label: "MCQs Answered", value: "12,480+" },
            { label: "Flashcards Reviewed", value: "8,230+" },
            { label: "Students Guided", value: "3,900+" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/90">
                {item.label}
              </p>
              <p className="mt-2 text-2xl font-semibold">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
