const features = [
  {
    title: "Adaptive MCQ Arena",
    description:
      "Curated quizzes auto-adjust difficulty as you nail concepts. Detailed analytics spotlight blind spots instantly.",
    icon: "🎯",
  },
  {
    title: "Flashcard Velocity",
    description:
      "Rapid-fire active recall with spaced repetition heatmaps. Flip, rate confidence, and auto-queue reviews.",
    icon: "⚡️",
  },
  {
    title: "Theory Blueprints",
    description:
      "Crisp, exam-ready notes with hierarchy, highlight callouts, and focus cues for smarter revision.",
    icon: "🧠",
  },
  {
    title: "Planner & Rituals",
    description:
      "Time-block calendars, recovery protocols, and sprint retros to keep momentum sustainably.",
    icon: "🗓️",
  },
];

export function FeatureGrid() {
  return (
    <section className="mt-16 grid gap-6 md:grid-cols-2">
      {features.map((feature) => (
        <div
          key={feature.title}
          className="group relative overflow-hidden rounded-3xl border border-slate-200/50 bg-white p-8 shadow-lg shadow-emerald-100 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-emerald-200/60 dark:border-slate-800/80 dark:bg-slate-900 dark:shadow-none"
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-100/40 via-transparent to-transparent opacity-0 transition group-hover:opacity-100 dark:from-emerald-500/10" />
          <span className="text-3xl">{feature.icon}</span>
          <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
            {feature.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {feature.description}
          </p>
        </div>
      ))}
    </section>
  );
}
