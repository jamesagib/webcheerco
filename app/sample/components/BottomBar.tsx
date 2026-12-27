"use client";

import { useEffect, useState } from "react";
import s from "../sample.module.css";
import { Message } from "./Icons";
import { BookButton } from "./SampleSheet";

// Phones only. Shows once the hero button has scrolled away and steps aside
// while the question form is on screen so it never sits over a field.
export function BottomBar({
  bookLabel,
  textLabel,
  sms,
}: {
  bookLabel: string;
  textLabel: string;
  sms: string;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const cta = document.querySelector("[data-hero-cta]");
    const form = document.querySelector("[data-question-form]");
    let pastCta = false;
    let formOnScreen = false;
    const update = () => setShow(pastCta && !formOnScreen);

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === cta) pastCta = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === form) formOnScreen = e.isIntersecting;
      }
      update();
    });
    if (cta) io.observe(cta);
    if (form) io.observe(form);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`${s.bottomBar} ${show ? s.bottomBarShow : ""}`} inert={!show}>
      <BookButton className={s.bottomBook}>{bookLabel}</BookButton>
      <a className={`${s.btn} ${s.btnGhost}`} href={`sms:${sms}`}>
        <Message />
        {textLabel}
      </a>
    </div>
  );
}
