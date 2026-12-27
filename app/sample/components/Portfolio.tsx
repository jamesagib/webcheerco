"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import s from "../sample.module.css";
import type { Photo } from "../sites/types";
import { ArrowLeft, ArrowRight, CloseIcon } from "./Icons";

type ViewerLabels = { open: string; previous: string; next: string; close: string };

// A photo grid with a simple viewer: tap to enlarge, then swipe, use the
// arrow keys or the buttons. Escape closes and focus returns to the tile.
export function PortfolioGrid({ photos, labels }: { photos: Photo[]; labels: ViewerLabels }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);

  const step = useCallback(
    (by: number) => setIndex((i) => (i + by + photos.length) % photos.length),
    [photos.length],
  );

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };
  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  };

  const current = photos[index];

  return (
    <>
      <ul className={s.gallery}>
        {photos.map((p, i) => (
          <li key={p.src} className={s.galleryItem}>
            <button
              type="button"
              className={s.galleryTile}
              aria-label={`${labels.open}: ${p.alt}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <Image
                src={p.src}
                alt=""
                width={p.width}
                height={p.height}
                sizes={i === 0 ? "(min-width: 900px) 50vw, 100vw" : "(min-width: 900px) 25vw, 50vw"}
                style={{ objectPosition: p.focus }}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className={s.viewer}
        aria-label={current.alt}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <form method="dialog" className={s.viewerTop}>
          <span aria-live="polite">
            {index + 1} / {photos.length}
          </span>
          <button className={s.viewerButton} aria-label={labels.close}>
            <CloseIcon />
          </button>
        </form>
        <Image
          key={current.src}
          className={s.viewerImage}
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          sizes="100vw"
        />
        <div className={s.viewerNav}>
          <button type="button" className={s.viewerButton} aria-label={labels.previous} onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <button type="button" className={s.viewerButton} aria-label={labels.next} onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </>
  );
}
