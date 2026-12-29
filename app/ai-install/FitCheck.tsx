"use client";

import { useMemo, useState } from "react";

type Answer = "yes" | "no" | null;

const QUESTIONS = [
  {
    id: "remodeler",
    prompt: "Kitchen or bath remodeler in Orange County, LA or the Inland Empire?",
  },
  {
    id: "quotes",
    prompt: "At least 20 past unsigned quotes?",
  },
  {
    id: "ready",
    prompt: "Ready for a 1-day office install?",
  },
] as const;

export function FitCheck() {
  const [answers, setAnswers] = useState<Answer[]>([null, null, null]);

  const complete = answers.every((answer) => answer !== null);
  const allYes = answers.every((answer) => answer === "yes");

  const result = useMemo(() => {
    if (!complete) return null;
    if (allYes) {
      return {
        title: "You look like a fit",
        body: "Pick a time below",
      };
    }
    return {
      title: "Book the call anyway",
      body: "We confirm fit on the call",
    };
  }, [allYes, complete]);

  function setAnswer(index: number, value: Answer) {
    setAnswers((current) => {
      const next = [...current];
      next[index] = value;
      return next;
    });
  }

  return (
    <div className="ai-fit">
      <h2 className="ai-fit-title">Fit check</h2>
      <ul className="ai-fit-list">
        {QUESTIONS.map((question, index) => (
          <li key={question.id}>
            <p className="ai-fit-q">{question.prompt}</p>
            <div className="ai-fit-actions" role="group" aria-label={question.prompt}>
              <button
                type="button"
                className={`ai-fit-btn${answers[index] === "yes" ? " is-on" : ""}`}
                aria-pressed={answers[index] === "yes"}
                onClick={() => setAnswer(index, "yes")}
              >
                Yes
              </button>
              <button
                type="button"
                className={`ai-fit-btn${answers[index] === "no" ? " is-on" : ""}`}
                aria-pressed={answers[index] === "no"}
                onClick={() => setAnswer(index, "no")}
              >
                No
              </button>
            </div>
          </li>
        ))}
      </ul>
      {result ? (
        <div className="ai-fit-result" role="status" aria-live="polite">
          <p className="ai-fit-result-title">{result.title}</p>
          <p>{result.body}</p>
          <a href="#calendar" className="btn ai-fit-cta">
            Book a 15-min fit call
          </a>
        </div>
      ) : null}
    </div>
  );
}
