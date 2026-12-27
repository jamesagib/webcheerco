import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import s from "../sample.module.css";
import { getSite, siteSlugs } from "../sites";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return siteSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const site = getSite((await params).slug);
  if (!site) return {};
  const title = `${site.name} | ${site.tradeLabel} in ${site.neighborhood}`;
  return {
    title,
    description: site.hero.subhead,
    robots: { index: false, follow: false },
    // Replace everything inherited from the root layout: a sample studio
    // must not carry Webcheer's share cards.
    openGraph: { title, description: site.hero.subhead },
    twitter: { card: "summary", title, description: site.hero.subhead },
  };
}

// The sample studios are their own brands. Like app/aegis/layout.tsx, this
// wrapper paints over the root layout's body styling and sets the site's
// colors and fonts as CSS variables for the scoped stylesheet.
export default async function SampleLayout({ children, params }: Params & { children: ReactNode }) {
  const site = getSite((await params).slug);
  if (!site) notFound();
  const { theme } = site;

  const vars = {
    "--c-base": theme.base,
    "--c-surface": theme.surface,
    "--c-ink": theme.ink,
    "--c-accent": theme.accent,
    "--radius": theme.radius,
    "--radius-btn": theme.buttonRadius,
    "--f-heading": theme.fonts.heading.style.fontFamily,
    "--f-body": theme.fonts.body.style.fontFamily,
    "--fw-heading": theme.fonts.headingWeight,
    "--ls-heading": theme.fonts.headingTracking,
  } as CSSProperties;

  return (
    <div className={s.root} style={vars}>
      {children}
    </div>
  );
}
