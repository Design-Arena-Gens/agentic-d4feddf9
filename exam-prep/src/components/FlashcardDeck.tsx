"use client";

import { useMemo, useState } from "react";
import { flashcards } from "@/data/content";

const subjects = ["All", ...Array.from(new Set(flashcards.map((card) => card.subject)))];

export function FlashcardDeck() {
  const [subject, setSubject] = useState("All");
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reviewCounts, setReviewCounts] = useState<{ [key: string]: number }>({});

  const filtered = useMemo(() => {
    if (subject === "All") return flashcards;
    return flashcards.filter((card) => card.subject === subject);
  }, [subject]);

  const card = filtered[index % filtered.length] ?? filtered[0];

  const handleReveal = () => setRevealed((prev) => !prev);

  const handleConfidence = (confidence: "again" | "nailed") => {
    if (!card) return;
    setReviewCounts((prev) => ({
      ...prev,
      [confidence]: (prev[confidence] ?? 0) + 1,
    }));
    setIndex((prev) => prev + 1);
    setRevealed(false);
  };

  return (
    <section className="rounded-3xl border border-slate-200/60 bg-gradient-to-br from-white via-white to-emerald-50 p-8 shadow-lg shadow-emerald-100 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
            Flashcard Flow
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
            Rapid recall for high-yield facts
          </h2>
        </div>
        <select
          value={subject}
          onChange={(event) => {
            setSubject(event.target.value);
            setIndex(0);
            setRevealed(false);
          }}
          className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          {subjects.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      {card && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div
            className={`relative overflow-hidden rounded-3xl border bg-white p-6 shadow-sm transition dark:border-slate-800 dark:bg-slate-950 ${
              revealed
                ? "border-emerald-300 shadow-emerald-100 dark:border-emerald-500/40"
                : "border-slate-200 dark:border-slate-800"
            }`}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
              Prompt
            </span>
            <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
              {card.prompt}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-700 dark:text-slate-400"
                >
                  {tag}
                </span>
              ))}
            </div>
            <button
              onClick={handleReveal}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-emerald-500 dark:bg-white dark:text-slate-900"
            >
              {revealed ? "Hide Answer" : "Reveal Answer"}
            </button>
          </div>
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                Answer
              </span>
              <p className={`mt-4 text-lg ${revealed ? "opacity-100" : "opacity-0 transition-opacity duration-300"}`}>
                {revealed ? card.answer : "----------"}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => handleConfidence("again")}
                className="rounded-full border border-rose-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-rose-500 transition hover:border-rose-300 hover:bg-rose-50 dark:border-rose-500/40 dark:text-rose-200 dark:hover:bg-rose-500/10"
              >
                Revise Again
              </button>
              <button
                onClick={() => handleConfidence("nailed")}
                className="rounded-full border border-emerald-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-emerald-600 transition hover:border-emerald-300 hover:bg-emerald-50 dark:border-emerald-500/40 dark:text-emerald-200 dark:hover:bg-emerald-500/10"
              >
                Nailed It
              </button>
            </div>
            <div className="mt-6 flex gap-6 text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500">
              <span>Again - {reviewCounts.again ?? 0}</span>
              <span>Mastered - {reviewCounts.nailed ?? 0}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
