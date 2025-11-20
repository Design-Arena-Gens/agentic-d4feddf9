const weeklyPlan = [
  {
    day: "Monday",
    focus: "Physics Problem Solving",
    blocks: [
      { time: "06:30 - 08:00", activity: "Concept revision: Wave Optics" },
      { time: "18:00 - 19:30", activity: "MCQ drill (40 questions, timed)" },
    ],
  },
  {
    day: "Tuesday",
    focus: "Organic Chemistry",
    blocks: [
      { time: "07:00 - 08:30", activity: "Reaction mechanism flashcards" },
      { time: "20:00 - 21:00", activity: "Theory note summary rewrite" },
    ],
  },
  {
    day: "Wednesday",
    focus: "Mathematics Calculus",
    blocks: [
      { time: "06:45 - 08:15", activity: "Differential calculus mixed MCQs" },
      { time: "19:30 - 20:00", activity: "Mistake log review" },
    ],
  },
  {
    day: "Thursday",
    focus: "Biology Genetics",
    blocks: [
      { time: "07:15 - 08:30", activity: "Flashcard sprint (Genetics deck)" },
      { time: "18:30 - 19:30", activity: "Mind map update + spaced repetition" },
    ],
  },
  {
    day: "Friday",
    focus: "Mock Exam",
    blocks: [
      { time: "06:30 - 09:30", activity: "Full-length mixed mock (3 hr)" },
      { time: "20:00 - 21:00", activity: "Debrief & action items" },
    ],
  },
  {
    day: "Saturday",
    focus: "Consolidation",
    blocks: [
      { time: "08:00 - 09:30", activity: "Targeted revision (weak topics)" },
      { time: "17:00 - 17:45", activity: "Light flashcards + reflection" },
    ],
  },
  {
    day: "Sunday",
    focus: "Recovery + Preview",
    blocks: [
      { time: "09:00 - 10:00", activity: "Morning mobility + breathing" },
      { time: "17:30 - 18:30", activity: "Preview upcoming week" },
    ],
  },
];

const rituals = [
  {
    title: "Pre-Session Ritual",
    steps: [
      "2-minute breathing to prime focus",
      "Set a single intention for the block",
      "Mute notifications and clear desk clutter",
      "Start timer & open the plan of attack",
    ],
  },
  {
    title: "Post-Session Debrief",
    steps: [
      "Log score / insight in tracker",
      "Tag mistakes by root cause",
      "Flag follow-ups in planner backlog",
      "Take a 5-minute movement break",
    ],
  },
  {
    title: "Weekly Reset",
    steps: [
      "Audit energy trends and sleep",
      "Rebuild flashcard queue for next week",
      "Re-prioritize the top 3 learning goals",
      "Celebrate one win, reinforce identity",
    ],
  },
];

export function PlannerBoard() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200/60 bg-white p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
          Weekly Command Center
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
          Structure your prep with intentional blocks
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {weeklyPlan.map((day) => (
            <div
              key={day.day}
              className="rounded-3xl border border-slate-200 bg-slate-50/60 p-5 transition hover:border-emerald-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-emerald-500/40"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {day.day}
                </h3>
                <span className="text-xs uppercase tracking-widest text-emerald-500 dark:text-emerald-300">
                  {day.focus}
                </span>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {day.blocks.map((block) => (
                  <li key={block.time} className="rounded-2xl bg-white/90 px-4 py-3 dark:bg-slate-950/60">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {block.time}
                    </p>
                    <p className="mt-1 font-medium text-slate-700 dark:text-slate-200">
                      {block.activity}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded-3xl border border-emerald-200/60 bg-emerald-50 p-8 shadow-lg shadow-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/10">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-300">
          Ritual Stack
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-emerald-900 dark:text-emerald-100">
          Prime focus and recovery with proven routines
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {rituals.map((ritual) => (
            <div
              key={ritual.title}
              className="rounded-3xl border border-emerald-200 bg-white/70 p-6 dark:border-emerald-500/40 dark:bg-emerald-500/5"
            >
              <h3 className="text-lg font-semibold text-emerald-900 dark:text-emerald-100">
                {ritual.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-emerald-800 dark:text-emerald-50">
                {ritual.steps.map((step) => (
                  <li key={step} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
