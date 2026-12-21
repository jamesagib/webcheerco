"use client";

import { createContext, useCallback, useContext, useRef, type ReactNode } from "react";
import s from "../sample.module.css";

type Booking = { url: string | null; note: string };
const Ctx = createContext<{ booking: Booking; open: () => void } | null>(null);

// Holds the one in-page sheet that stands in for anything a sample site
// cannot really do (booking, following). A native <dialog> opened with
// showModal() moves focus in, closes on Escape and returns focus on close.
export function SampleSheetProvider({
  booking,
  title,
  closeLabel,
  children,
}: {
  booking: Booking;
  title: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = useCallback(() => ref.current?.showModal(), []);

  return (
    <Ctx.Provider value={{ booking, open }}>
      {children}
      <dialog
        ref={ref}
        className={s.sheet}
        aria-label={title}
        aria-describedby="sample-sheet-note"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <p id="sample-sheet-note" className={s.sheetNote}>
          {booking.note}
        </p>
        <form method="dialog">
          <button className={`${s.btn} ${s.btnPrimary} ${s.btnBlock}`}>{closeLabel}</button>
        </form>
      </dialog>
    </Ctx.Provider>
  );
}

function useSheet() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("SampleSheetProvider is missing");
  return ctx;
}

type ButtonProps = { children: ReactNode; className?: string; heroCta?: boolean };

/** The main action. A plain link when the site has a booking URL, the sheet otherwise. */
export function BookButton({ children, className = "", heroCta }: ButtonProps) {
  const { booking, open } = useSheet();
  const cls = `${s.btn} ${s.btnPrimary} ${className}`;
  const mark = heroCta ? { "data-hero-cta": "" } : {};

  if (booking.url) {
    return (
      <a className={cls} href={booking.url} target="_blank" rel="noopener noreferrer" {...mark}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={open} {...mark}>
      {children}
    </button>
  );
}

/** For actions that always open the sheet on a sample site, such as Follow. */
export function SheetButton({ children, className = "" }: ButtonProps) {
  const { open } = useSheet();
  return (
    <button type="button" className={`${s.btn} ${s.btnGhost} ${className}`} onClick={open}>
      {children}
    </button>
  );
}
