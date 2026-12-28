"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { business } from "./business";

const ArrowGlyph = () => (
  <svg
    viewBox="0 0 12 12"
    width="10"
    height="10"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
  >
    <path d="M2 10 10 2M5 2h5v5" />
  </svg>
);

type LinkItem = { href: string; label: string };

const DEFAULT_LINKS: LinkItem[] = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/ai-install", label: "AI install" },
];

export function SiteHeader({
  links = DEFAULT_LINKS,
  contactHref = "/#book",
  ctaLabel = "Book a call",
  logoSrc = "/assets/webcheer-wordmark.png",
  logoAlt = "WebCheer.",
  logoWidth = 148,
  logoHeight = 28,
}: {
  links?: LinkItem[];
  contactHref?: string;
  ctaLabel?: string;
  logoSrc?: string;
  logoAlt?: string;
  logoWidth?: number;
  logoHeight?: number;
}) {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;

    const drawer = drawerRef.current;
    const focusables = drawer?.querySelectorAll<HTMLElement>("a, button");
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <>
      <header className="nav" id="nav">
        <div className="wrap nav-inner">
          <Link href="/" className="brand" aria-label="WebCheer home">
            <Image
              src={logoSrc}
              alt={logoAlt}
              width={logoWidth}
              height={logoHeight}
              priority
            />
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="nav-talk">
            <Link href={contactHref} className="btn">
              {ctaLabel}
              <span className="arrow" aria-hidden="true">
                <ArrowGlyph />
              </span>
            </Link>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className={`nav-toggle${open ? " is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls={drawerId}
            aria-expanded={open ? "true" : "false"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="nav-toggle-bar" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        ref={drawerRef}
        id={drawerId}
        className={`mobile-drawer${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        hidden={!open}
        onClick={(e) => {
          const link = (e.target as HTMLElement).closest("a");
          if (!link) return;
          setOpen(false);
          const href = link.getAttribute("href") ?? "";
          const hashIndex = href.indexOf("#");
          if (hashIndex === -1) return;
          const hash = href.slice(hashIndex);
          const path = href.slice(0, hashIndex);
          const samePage = path === "" || path === window.location.pathname;
          if (!samePage || window.location.hash !== hash) return;
          e.preventDefault();
          const target = document.querySelector(hash);
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        }}
      >
        <nav className="mobile-drawer-links" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-drawer-foot">
          <a href={`mailto:${business.email}`} className="mobile-drawer-email">
            {business.email}
          </a>
          <Link href={contactHref} className="btn mobile-drawer-cta">
            {ctaLabel}
            <span className="arrow" aria-hidden="true">
              <ArrowGlyph />
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}
