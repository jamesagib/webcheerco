"use client";

import { useMemo, useState } from "react";

type Answer = "yes" | "no" | null;

const QUESTIONS = [
  {
    id: "remodeler",
    prompt:
      "Are you a kitchen or bath remodeler in Orange County, LA, or the Inland Empire?",
  },
  {
    id: "quotes",
    prompt:
      "Do you have at least 20 past unsigned quotes sitting in your inbox or CRM?",
  },
  {
    id: "ready",
    prompt: "Ready to lock in a 1-day in-office install?",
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
        tone: "fit" as const,
        title: "You look like a fit.",
        body: "Book a 15-min fit call. We will confirm your city is open, check your setup, and pick an install day.",
      };
    }
    if (answers[0] === "no") {
      return {
        tone: "review" as const,
        title: "This install is built for a specific shop.",
        body: "The 1-day in-office install is for kitchen and bath remodelers in Orange County, LA, and the Inland Empire. You can still book a call if you want an honest read on fit.",
      };
    }
    if (answers[1] === "no") {
      return {
        tone: "review" as const,
        title: "The quote follow-up works best with a backlog.",
        body: "The Dead-Quote Revival Engine is built around at least 20 past unsigned quotes. If you are close, book the call and we will tell you honestly whether the install still makes sense.",
      };
    }
    return {
      tone: "review" as const,
      title: "The call is still a low-pressure next step.",
      body: "If you are not ready to lock a 1-day in-office install, a 15-min fit call is the right place to see timing, city availability, and what the day actually looks like.",
    };
  }, [allYes, answers, complete]);

  function setAnswer(index: number, value: Answer) {
    setAnswers((current) => {
      const next = [...current];
      next[index] = value;
      return next;
    });
  }

  return (
    <div className="ai-fit">
      <p className="ai-kicker">Quick fit check</p>
      <h2 className="ai-fit-title">Three questions. Instant read.</h2>
      <ul className="ai-fit-list">
        {QUESTIONS.map((question, index) => (
          <li key={question.id} className="ai-fit-item">
            <p className="ai-fit-q">
              <span className="ai-fit-num">{index + 1}</span>
              {question.prompt}
            </p>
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
        <div
          className={`ai-fit-result is-${result.tone}`}
          role="status"
          aria-live="polite"
        >
          <p className="ai-fit-result-title">{result.title}</p>
          <p>{result.body}</p>
          <a href="#calendar" className="btn ai-fit-cta">
            Book a 15-Min Fit Call
          </a>
        </div>
      ) : (
        <p className="ai-fit-hint">Answer all three to see if this install is a fit.</p>
      )}
    </div>
  );
}
