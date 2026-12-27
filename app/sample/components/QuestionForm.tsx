"use client";

import { useRef, useState, type FormEvent } from "react";
import s from "../sample.module.css";
import type { Labels } from "../sites/types";
import { Check } from "./Icons";

type Field = "name" | "contact" | "topic" | "message";
type Errors = Partial<Record<Field, string>>;

const looksLikeContact = (v: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || v.replace(/\D/g, "").length >= 7;

// A question form that sends nothing anywhere: no request, no email, no
// storage. It validates, then shows the sample message.
export function QuestionForm({ topics, labels: L }: { topics: string[]; labels: Labels }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const done = useRef<HTMLParagraphElement>(null);

  const validate = (data: FormData): Errors => {
    const get = (k: Field) => String(data.get(k) ?? "").trim();
    const next: Errors = {};
    if (!get("name")) next.name = L.formErrorName;
    if (!looksLikeContact(get("contact"))) next.contact = L.formErrorContact;
    if (!get("topic")) next.topic = L.formErrorTopic;
    if (get("message").length < 3) next.message = L.formErrorMessage;
    return next;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const next = validate(new FormData(form));
    setErrors(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setSent(true);
    requestAnimationFrame(() => done.current?.focus());
  };

  // Once a field has an error, re-check it as the person fixes it.
  const onChange = (e: FormEvent<HTMLFormElement>) => {
    const field = (e.target as HTMLInputElement).name as Field;
    if (!errors[field]) return;
    const next = validate(new FormData(e.currentTarget));
    setErrors((prev) => ({ ...prev, [field]: next[field] }));
  };

  const props = (field: Field) => ({
    id: `q-${field}`,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `q-${field}-error` : undefined,
  });
  const error = (field: Field) =>
    errors[field] && (
      <p id={`q-${field}-error`} className={s.fieldError}>
        {errors[field]}
      </p>
    );

  return (
    <div className={s.formCard} data-question-form>
      <h3 className={s.h3}>{L.formHeading}</h3>
      {sent ? (
        <p ref={done} tabIndex={-1} role="status" className={s.formDone}>
          <Check size={20} />
          {L.formSuccess}
        </p>
      ) : (
        <form noValidate onSubmit={onSubmit} onChange={onChange} className={s.form}>
          <p className={s.formIntro}>{L.formIntro}</p>
          <div className={s.field}>
            <label htmlFor="q-name">{L.formName}</label>
            <input type="text" autoComplete="name" {...props("name")} />
            {error("name")}
          </div>
          <div className={s.field}>
            <label htmlFor="q-contact">{L.formContact}</label>
            <input type="text" inputMode="email" autoComplete="email" {...props("contact")} />
            {error("contact")}
          </div>
          <div className={s.field}>
            <label htmlFor="q-topic">{L.formTopic}</label>
            <select defaultValue="" {...props("topic")}>
              <option value="" disabled>
                {L.formTopicPlaceholder}
              </option>
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            {error("topic")}
          </div>
          <div className={s.field}>
            <label htmlFor="q-message">{L.formMessage}</label>
            <textarea rows={4} {...props("message")} />
            {error("message")}
          </div>
          <button className={`${s.btn} ${s.btnPrimary} ${s.btnBlock}`}>{L.formSubmit}</button>
        </form>
      )}
    </div>
  );
}
