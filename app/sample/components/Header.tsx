"use client";

import { useEffect, useState } from "react";
import s from "../sample.module.css";
import { CloseIcon, MenuIcon } from "./Icons";
import { BookButton } from "./SampleSheet";

type Link = { href: string; label: string };

export function Header({
  wordmark,
  pill,
  links,
  bookLabel,
  menuLabel,
  closeLabel,
}: {
  wordmark: string;
  pill: string;
  links: Link[];
  bookLabel: string;
  menuLabel: string;
  closeLabel: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`${s.header} ${scrolled || open ? s.headerSolid : ""}`}>
      <div className={s.headerInner}>
        <div className={s.brand}>
          <a href="#top" className={s.wordmark}>
            {wordmark}
          </a>
          <span className={s.pill} data-sample-pill>
            {pill}
          </span>
        </div>

        <nav className={s.navDesktop} aria-label={menuLabel}>
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={s.headerActions}>
          <BookButton className={s.btnSmall}>{bookLabel}</BookButton>
          <button
            type="button"
            className={s.menuButton}
            aria-expanded={open}
            aria-controls="sample-menu"
            aria-label={open ? closeLabel : menuLabel}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav id="sample-menu" className={s.navMobile} aria-label={menuLabel} hidden={!open}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
