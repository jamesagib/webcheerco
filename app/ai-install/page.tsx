import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "../SiteFooter";
import { SiteHeader } from "../SiteHeader";
import { BookingEmbed } from "./BookingEmbed";
import { FitCheck } from "./FitCheck";
import { HideChatWidget } from "./HideChatWidget";
import {
  BriefingScreen,
  FollowUpScreen,
  LeadReplyScreen,
  MissedCallScreen,
  PhoneMock,
} from "./PhoneMock";

import { TestimonialSlot } from "./TestimonialSlot";
import "../home.css";
import "./ai-install.css";

const title = "1-day AI office install for remodelers | WebCheer";
const description =
  "James sets up an AI office assistant in one day for kitchen and bath remodelers in Orange County, LA and the Inland Empire. $4,000 flat.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: "https://webcheer.co/ai-install",
    siteName: "WebCheer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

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

// Photos: Curtis Adams on Pexels, free license.
// Kitchen: https://www.pexels.com/photo/modern-kitchen-with-white-cabinets-and-island-36777500/
// Bath: https://www.pexels.com/photo/empty-interior-of-a-modern-bathroom-18041811/

const DOES = [
  {
    caption: "Instant replies to new leads and missed calls",
    screen: "missed" as const,
  },
  {
    caption: "Follow-ups on unsigned quotes",
    screen: "follow" as const,
  },
  {
    caption: "A 7 AM daily briefing",
    screen: "brief" as const,
  },
  {
    caption: "Set up and tested live at your desk with your team",
    screen: null,
  },
];

const BONUSES = [
  "1-page cheat sheet",
  "Remodeler follow-up templates",
  "14-day tune-up call",
  "Account setup done for you",
];

const TIMELINE = [
  { title: "Fit call", line: "" },
  { title: "Deposit and 5-min form", line: "" },
  { title: "We pre-build your setup", line: "" },
  {
    title: "Install day",
    line: "1 day in your office, second payment after live test",
  },
  { title: "14-day tune-up call", line: "" },
  { title: "Day 30 callback check", line: "" },
];

function DoesScreen({
  screen,
}: {
  screen: Exclude<(typeof DOES)[number]["screen"], null>;
}) {
  if (screen === "follow") return <FollowUpScreen />;
  if (screen === "brief") return <BriefingScreen />;
  return <MissedCallScreen />;
}

export default function AiInstallPage() {
  return (
    <div className="home ai-page">
      <HideChatWidget />
      <SiteHeader
        links={[
          { href: "#does", label: "What it does" },
          { href: "#timeline", label: "Timeline" },
          { href: "#price", label: "Price" },
        ]}
        contactHref="#book"
        ctaLabel="Book a 15-min fit call"
      />

      <main id="main">
        <section className="ai-hero" aria-labelledby="hero-title">
          <div className="wrap ai-hero-grid">
            <div className="ai-hero-copy">
              <p className="home-kicker">
                For kitchen and bath remodelers in Orange County, LA and the
                Inland Empire
              </p>
              <h1 className="ai-h1" id="hero-title">
                AI office install
                <br />
                in one day
                <span className="home-period" aria-hidden="true">
                  .
                </span>
              </h1>
              <p className="ai-lede">
                James comes to your office and sets up an AI office assistant on
                your phone and computer in one day
              </p>
              <div className="ai-hero-actions">
                <a href="#book" className="btn">
                  Book a 15-min fit call
                  <span className="arrow" aria-hidden="true">
                    <ArrowGlyph />
                  </span>
                </a>
                <p className="ai-price-note">$4,000 flat</p>
              </div>
            </div>
            <div className="ai-hero-visual">
              <Image
                src="/ai-install/kitchen.webp"
                alt="Finished kitchen remodel"
                width={1600}
                height={1068}
                className="ai-hero-photo"
                priority
              />
              <div className="ai-hero-phone">
                <PhoneMock label="Example screen">
                  <LeadReplyScreen />
                </PhoneMock>
              </div>
            </div>
          </div>
        </section>

        <section className="ai-section" id="does" aria-labelledby="does-title">
          <div className="wrap">
            <div className="ai-section-head">
              <h2 id="does-title">What it does</h2>
            </div>
            <ul className="ai-phone-grid">
              {DOES.map((item) => (
                <li key={item.caption}>
                  {item.screen ? (
                    <PhoneMock label="Example screen">
                      <DoesScreen screen={item.screen} />
                    </PhoneMock>
                  ) : (
                    <Image
                      src="/ai-install/bath.webp"
                      alt="Finished bath remodel"
                      width={1400}
                      height={934}
                      className="ai-setup-photo"
                    />
                  )}
                  <p>{item.caption}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="ai-section"
          id="timeline"
          aria-labelledby="timeline-title"
        >
          <div className="wrap">
            <div className="ai-section-head">
              <h2 id="timeline-title">Timeline</h2>
            </div>
            <ol className="ai-timeline">
              {TIMELINE.map((step, index) => (
                <li key={step.title}>
                  <span className="ai-timeline-num">{index + 1}</span>
                  <h3>{step.title}</h3>
                  {step.line ? <p>{step.line}</p> : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ai-section" id="bonuses" aria-labelledby="bonus-title">
          <div className="wrap">
            <div className="ai-section-head">
              <h2 id="bonus-title">Bonuses</h2>
            </div>
            <ul className="ai-bonus-list">
              {BONUSES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <TestimonialSlot />

        <section className="ai-section" id="price" aria-labelledby="price-title">
          <div className="wrap">
            <div className="ai-section-head">
              <h2 id="price-title">$4,000 flat</h2>
            </div>
            <div className="ai-price-grid">
              <article className="ai-price-card">
                <p className="ai-price">$4,000</p>
                <p>$2,000 deposit to lock your date</p>
                <p>
                  $2,000 at the end of install day after every workflow is
                  tested live on your phone
                </p>
                <p>Zelle, ACH or wire. No monthly retainer</p>
              </article>
              <article className="ai-side-card">
                <h3>Guarantee</h3>
                <p>
                  Bring at least 20 past unsigned quotes and keep it connected.
                  If it doesn&apos;t book at least 3 qualified estimate callbacks
                  in 30 days, WebCheer keeps tuning it free until it does
                </p>
              </article>
              <article className="ai-side-card">
                <h3>Limit</h3>
                <p>1 install per week</p>
                <p>1 remodeler per city (15-mile radius)</p>
              </article>
            </div>
          </div>
        </section>

        <section className="ai-section" id="book" aria-labelledby="book-title">
          <div className="wrap">
            <div className="ai-section-head">
              <h2 id="book-title">Book a 15-min fit call</h2>
            </div>
            <div className="ai-book-grid">
              <FitCheck />
              <BookingEmbed />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
