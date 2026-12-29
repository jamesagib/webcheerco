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

const ALSO = [
  {
    title: "Email drafts",
    line: "Flags what matters, drafts replies to approve",
    icon: "mail",
  },
  {
    title: "Calendar booking",
    line: "Books estimates, reminders set at install",
    icon: "calendar",
  },
  {
    title: "Phone calls",
    line: "Confirms appointments, set up at install",
    icon: "phone",
  },
  {
    title: "Meeting notes",
    line: "Joins calls, sends notes and actions",
    icon: "meet",
  },
  {
    title: "Proposals and estimates",
    line: "Turns notes or voice memos into drafts",
    icon: "doc",
  },
  {
    title: "Job tracker",
    line: "Keeps leads, jobs, and follow-ups current",
    icon: "sheet",
  },
  {
    title: "Review requests",
    line: "Drafts review texts for you to approve",
    icon: "star",
  },
  {
    title: "Weekly reports",
    line: "Weekly leads, estimates, and open quotes",
    icon: "chart",
  },
  {
    title: "Web research",
    line: "Looks up permits, suppliers, and specs",
    icon: "search",
  },
  {
    title: "Reminders and to-dos",
    line: "Remind me Friday to call the Garcias",
    icon: "bell",
  },
  {
    title: "Texts you back",
    line: "Text a task and it handles it",
    icon: "chat",
  },
  {
    title: "Social posts",
    line: "Drafts job posts for you to approve",
    icon: "image",
  },
] as const;

function AlsoIcon({ name }: { name: (typeof ALSO)[number]["icon"] }) {
  const common = {
    viewBox: "0 0 24 24",
    width: 18,
    height: 18,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "mail") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }
  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18" />
      </svg>
    );
  }
  if (name === "phone") {
    return (
      <svg {...common}>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.5-1.1a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z" />
      </svg>
    );
  }
  if (name === "meet") {
    return (
      <svg {...common}>
        <rect x="3" y="6" width="13" height="12" rx="2" />
        <path d="m16 10 5-3v10l-5-3" />
      </svg>
    );
  }
  if (name === "doc") {
    return (
      <svg {...common}>
        <path d="M7 3h7l5 5v13H7z" />
        <path d="M14 3v5h5M9 13h6M9 17h4" />
      </svg>
    );
  }
  if (name === "sheet") {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 10h16M4 15h16M10 4v16" />
      </svg>
    );
  }
  if (name === "star") {
    return (
      <svg {...common}>
        <path d="m12 3 2.4 5.4L20 9.2l-4 4.1.9 5.7L12 16.8 7.1 19l.9-5.7-4-4.1 5.6-.8Z" />
      </svg>
    );
  }
  if (name === "chart") {
    return (
      <svg {...common}>
        <path d="M4 19V5M4 19h16" />
        <path d="M8 15v-4M12 15V8M16 15v-6" />
      </svg>
    );
  }
  if (name === "search") {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="6" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    );
  }
  if (name === "bell") {
    return (
      <svg {...common}>
        <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15Z" />
        <path d="M10 20h4" />
      </svg>
    );
  }
  if (name === "chat") {
    return (
      <svg {...common}>
        <path d="M5 5h14v10H8l-3 3Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="10" r="1.5" />
      <path d="m21 16-5-5-8 8" />
    </svg>
  );
}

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

        <section className="ai-section" id="also" aria-labelledby="also-title">
          <div className="wrap">
            <div className="ai-section-head">
              <h2 id="also-title">What else it handles</h2>
            </div>
            <ul className="ai-also-grid">
              {ALSO.map((item) => (
                <li key={item.title}>
                  <span className="ai-also-icon">
                    <AlsoIcon name={item.icon} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.line}</p>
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
