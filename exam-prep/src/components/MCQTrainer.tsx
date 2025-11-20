"use client";

import { useMemo, useState } from "react";
import { mcqBank, type MCQ } from "@/data/content";

const subjects = ["All", ...Array.from(new Set(mcqBank.map((q) => q.subject)))];

function pickQuestion(pool: MCQ[], index: number) {
  if (!pool.length) {
    return undefined;
  }
  return pool[index % pool.length];
}

export function MCQTrainer() {
  const [subject, setSubject] = useState("All");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [stats, setStats] = useState({ attempted: 0, correct: 0 });

  const filteredBank = useMemo(() => {
    if (subject === "All") return mcqBank;
    return mcqBank.filter((item) => item.subject === subject);
  }, [subject]);

  const question = pickQuestion(filteredBank, questionIndex);

  const resetState = () => {
    setSelectedOption(null);
    setShowExplanation(false);
  };

  const handleSubjectChange = (value: string) => {
    setSubject(value);
    setQuestionIndex(0);
    resetState();
  };

  const handleOptionClick = (optionIndex: number) => {
    if (!question) return;
    if (showExplanation) return;
    setSelectedOption(optionIndex);
    setShowExplanation(true);
    setStats((prev) => ({
      attempted: prev.attempted + 1,
      correct: prev.correct + (optionIndex === question.answerIndex ? 1 : 0),
    }));
  };

  const advanceQuestion = () => {
    setQuestionIndex((prev) => prev + 1);
    resetState();
  };

  if (!question) {
    return (
      <div className="rounded-3xl border border-dashed border-emerald-300 bg-emerald-50/60 p-10 text-center text-sm text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/5 dark:text-emerald-100">
        No questions yet for this subject. Add more to keep momentum.
      </div>
    );
  }

  return (
    <section className="rounded-3xl border border-slate-200/60 bg-white p-8 shadow-lg shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
            MCQ Sprint
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
            Sharpen mastery with adaptive questions
          </h2>
        </div>
        <select
          value={subject}
          onChange={(event) => handleSubjectChange(event.target.value)}
          className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          {subjects.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span className="rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700">
            {question.subject}
          </span>
          <span className="rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700">
            {question.topic}
          </span>
          <span className="rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1 font-semibold text-emerald-600 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            Accuracy {stats.attempted ? Math.round((stats.correct / stats.attempted) * 100) : 0}%
          </span>
          <span className="rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700">
            Attempted {stats.attempted}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {question.question}
        </h3>
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isCorrect = index === question.answerIndex;
            const isSelected = selectedOption === index;
            const showState = showExplanation && (isCorrect || isSelected);
            return (
              <button
                key={option}
                onClick={() => handleOptionClick(index)}
                className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-4 text-left text-sm font-medium transition ${
                  showState
                    ? isCorrect
                      ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-500/70 dark:bg-emerald-500/10 dark:text-emerald-100"
                      : "border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-500/60 dark:bg-rose-500/10 dark:text-rose-100"
                    : "border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 dark:border-slate-700 dark:hover:border-emerald-500/40 dark:hover:bg-emerald-500/5"
                }`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-current text-xs">
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>
        {showExplanation && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/5 dark:text-emerald-100">
            <p className="font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-300">
              Why this works
            </p>
            <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-200">
              {question.explanation}
            </p>
            <button
              onClick={advanceQuestion}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-emerald-500 dark:bg-white dark:text-slate-900"
            >
              Next Question →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
