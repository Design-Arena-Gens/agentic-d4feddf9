import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/mcq", label: "MCQ Practice" },
  { href: "/flashcards", label: "Flashcards" },
  { href: "/notes", label: "Theory Notes" },
  { href: "/planner", label: "Planner" },
];

export function Navigation() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          ExamSphere
        </Link>
        <nav className="hidden gap-6 text-sm font-medium md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm">
          <span className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 md:inline">
            Elevate Every Session
          </span>
          <Link
            href="/mcq"
            className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-600"
          >
            Start Practice
          </Link>
        </div>
      </div>
    </header>
  );
}
