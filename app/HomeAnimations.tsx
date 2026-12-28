"use client";

import { useEffect } from "react";

export function HomeAnimations() {
  useEffect(() => {
    document.documentElement.classList.add("home-js");
    const nav = document.getElementById("nav");
    const onScroll = () => {
      if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 4);
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");

    if (reduced) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return () => {
        document.documentElement.classList.remove("home-js");
        document.removeEventListener("scroll", onScroll);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -32px 0px" }
    );

    nodes.forEach((el) => io.observe(el));

    return () => {
      document.documentElement.classList.remove("home-js");
      document.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return null;
}
