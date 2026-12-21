"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import s from "../sample.module.css";
import type { SiteConfig } from "../sites/types";
import { BookButton } from "./SampleSheet";

type Category = SiteConfig["services"][number];

function Rows({ rows }: { rows: Category["rows"] }) {
  return (
    <ul className={s.menuRows}>
      {rows.map((r) => (
        <li key={r.name} className={s.menuRow}>
          <div>
            <h3 className={s.menuName}>{r.name}</h3>
            {r.note && <p className={s.menuNote}>{r.note}</p>}
          </div>
          <div className={s.menuMeta}>
            <span className={s.menuPrice}>{r.price}</span>
            {r.duration && <span className={s.menuDuration}>{r.duration}</span>}
          </div>
        </li>
      ))}
    </ul>
  );
}

// Category tabs over the price menu. With a single category the tabs are
// dropped and the rows are shown as one plain list.
export function ServiceMenu({ categories, bookLabel }: { categories: Category[]; bookLabel: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  if (categories.length === 1) {
    return (
      <div>
        <Rows rows={categories[0].rows} />
        <BookButton className={s.menuBook}>{bookLabel}</BookButton>
      </div>
    );
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? categories.length - 1 : (active + step + categories.length) % categories.length;
    if (!step && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div className={s.tabs} role="tablist" onKeyDown={onKeyDown}>
        {categories.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${c.id}`}
            tabIndex={i === active ? 0 : -1}
            className={s.tab}
            onClick={() => setActive(i)}
          >
            {c.name}
          </button>
        ))}
      </div>

      {categories.map((c, i) => (
        <div key={c.id} role="tabpanel" id={`panel-${c.id}`} aria-labelledby={`tab-${c.id}`} hidden={i !== active} className={s.tabPanel}>
          <Rows rows={c.rows} />
          <BookButton className={s.menuBook}>{bookLabel}</BookButton>
        </div>
      ))}
    </div>
  );
}
