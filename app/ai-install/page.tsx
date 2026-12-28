import type { Metadata } from "next";
import Image from "next/image";
import { business, businessAddress } from "../business";
import { BookingEmbed } from "./BookingEmbed";
import { FitCheck } from "./FitCheck";
import { HideChatWidget } from "./HideChatWidget";
import { TESTIMONIAL_VIDEO_URL } from "./config";
import "./ai-install.css";

const title = "The 1-Day In-Office AI Install for Remodelers | WebCheer Media";
const description =
  "James drives to your office and installs your AI office assistant in one day. Instant lead replies, estimate follow-ups, and a daily briefing for kitchen and bath remodelers in Orange County, LA, and the Inland Empire.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: "https://webcheer.co/ai-install",
    siteName: "WebCheer Media",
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

const CORE_INSTALL = [
  {
    num: "01",
    title: "Pre-Arrival Custom Blueprint",
    body: "5-minute onboarding form ahead of time so we show up with 80% of your setup already pre-built.",
  },
  {
    num: "02",
    title: "The 60-Second Lead Catcher",
    body: "Instant SMS lead replies and missed-call text-back wired to your business line so kitchen and bath leads never go cold while you are on a job site.",
  },
  {
    num: "03",
    title: "The Dead-Quote Revival Engine",
    body: "Automated estimate follow-up sequences that chase unsigned quotes sitting in your inbox and book callbacks automatically.",
  },
  {
    num: "04",
    title: "The 7 AM Owner's Briefing",
    body: "Daily weekday morning summary delivered to your phone covering your calendar, hot leads, open estimates, and urgent emails.",
  },
  {
    num: "05",
    title: "Live Desk-Side Setup & Team Training",
    body: "Hands-on setup connecting your email, calendar, and CRM at your desk, tested live on the owner's and office manager's phones before we leave.",
  },
];

const BONUSES = [
  {
    num: "01",
    title: 'The "No-Tech" 1-Page Cheat Sheet',
    body: "The exact 10 commands you and your office manager will text your assistant every day.",
  },
  {
    num: "02",
    title: "Remodeler Follow-Up Swipe File",
    body: "Human-sounding SMS and email follow-ups written specifically for kitchen, bath, and addition remodelers.",
  },
  {
    num: "03",
    title: "14-Day Post-Install Tune-Up Call",
    body: "A 30-minute check-in call two weeks later to tighten workflows and answer questions once your team is using it daily.",
  },
  {
    num: "04",
    title: "White-Glove Account Setup",
    body: "Live desk-side workspace setup instead of tech homework.",
  },
];

const COMPARE_ROWS = [
  {
    label: "How it gets installed",
    install: "James drives to your office and sets it up at your desk",
    agency: "Zoom calls and shared screens",
    diy: "Tutorials, docs, and self-setup",
  },
  {
    label: "Live tested on your phone before final payment",
    install: "Yes. The second $2,000 is due after live desk-side tests",
    agency: "Usually billed on a retainer or project schedule",
    diy: "You troubleshoot it yourself",
  },
  {
    label: "Monthly agency retainer lock-in up front",
    install: "None",
    agency: "Common",
    diy: "Software subscription",
  },
  {
    label: "Pre-built 60-second lead catcher, dead-quote revival, and 7 AM briefing",
    install: "Included in the core install",
    agency: "Varies by agency",
    diy: "You configure it yourself",
  },
  {
    label: "1-per-city territory exclusivity",
    install: "One kitchen and bath remodeler per city, 15-mile radius",
    agency: "Usually none",
    diy: "None",
  },
  {
    label: "30-day callback guarantee",
    install:
      "If it does not book at least 3 qualified estimate callbacks in 30 days, with 20 past unsigned quotes and the system kept connected, WebCheer keeps tuning for free until it does",
    agency: "Rare",
    diy: "None",
  },
];

const FAQS = [
  {
    q: "Is there a monthly retainer?",
    a: "No. The install is $4,000 flat. There is zero monthly agency retainer lock-in up front. Payment is via Zelle, ACH, or wire.",
  },
  {
    q: "Do I need to be tech-savvy?",
    a: "No. James sets the system up at your desk and trains you and your office manager on your phones before he leaves. You also get a 1-page cheat sheet with the 10 commands you will text every day.",
  },
  {
    q: "What software do I need?",
    a: "A business phone, email, calendar, and whatever inbox or CRM you already use for quotes. We connect what you already run. You do not need to buy a new software stack for install day.",
  },
  {
    q: "How does the 50/50 payment split work?",
    a: "A $2,000 deposit locks your install date. The second $2,000 is due only at the end of install day, after every workflow is tested live on your phone at your desk.",
  },
  {
    q: "What does the 1-per-city exclusivity mean?",
    a: "WebCheer installs this system for one kitchen and bath remodeler per city within a 15-mile radius. Once your city is taken, we do not install the same system for a competing remodeler in that radius.",
  },
  {
    q: "How long are you in our office?",
    a: "One day. James arrives with most of the system pre-built, then connects your phone, email, calendar, and CRM and tests every workflow live before he leaves.",
  },
];

function isVideoFile(url: string) {
  return /\.(mp4|webm|ogg)(\?|$)/i.test(url);
}

function TestimonialSection() {
  const hasVideo = TESTIMONIAL_VIDEO_URL.trim().length > 0;

  return (
    <section className="ai-section" id="walkthrough" aria-labelledby="walkthrough-title">
      <div className="wrap ai-wrap">
        <p className="ai-kicker">Local field install</p>
        <h2 className="display ai-h2" id="walkthrough-title">
          Local Field Install Walkthrough{" "}
          <em className="italic">(MA Construction Company)</em>
        </h2>
        {hasVideo ? (
          <div className="ai-video">
            {isVideoFile(TESTIMONIAL_VIDEO_URL) ? (
              <video
                controls
                playsInline
                preload="metadata"
                src={TESTIMONIAL_VIDEO_URL}
              >
                Your browser does not support embedded video.{" "}
                <a href={TESTIMONIAL_VIDEO_URL}>Watch the walkthrough</a>.
              </video>
            ) : (
              <iframe
                src={TESTIMONIAL_VIDEO_URL}
                title="MA Construction Company field install walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        ) : (
          <div className="ai-walkthrough-card">
            <p className="ai-walkthrough-label">Walkthrough coming after filming</p>
            <p>
              MA Construction Company is filming a short local walkthrough of the
              in-office install. Until that video is on this page, here is what the
              desk-side day covers: daily reports, schedules, and admin workflows
              running live on the owner&apos;s phone before we leave.
            </p>
            <ul className="ai-walkthrough-list">
              <li>Daily reports delivered to the owner&apos;s phone</li>
              <li>Schedules visible without chasing the office</li>
              <li>Admin workflows tested live at the desk</li>
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default function AiInstallPage() {
  return (
    <div className="ai-page">
      <HideChatWidget />
      <header className="ai-nav">
        <div className="wrap ai-nav-inner">
          <a href="/ai-install" className="ai-brand" aria-label="WebCheer Media">
            <Image
              src="/assets/webcheer-media-wordmark.png"
              alt="WebCheer Media"
              width={148}
              height={28}
              priority
            />
          </a>
          <a href="#book" className="btn ai-nav-cta">
            Book a 15-Min Fit Call
            <span className="arrow" aria-hidden="true">
              <ArrowGlyph />
            </span>
          </a>
        </div>
      </header>

      <main id="main">
        <section className="ai-hero" id="book" aria-labelledby="hero-title">
          <div className="wrap ai-wrap">
            <p className="ai-pill">
              For Kitchen &amp; Bath Remodeling Companies in Orange County, LA
              &amp; the Inland Empire
            </p>
            <h1 className="display ai-h1" id="hero-title">
              The 1-Day In-Office AI Install{" "}
              <em className="italic">for Remodelers</em>
            </h1>
            <p className="ai-lede">
              James drives to your office, wires up your AI office assistant live
              on your phone and computer in one day, and you walk away with
              instant lead replies, estimate follow-ups, and a daily briefing
              running before he leaves.
            </p>
            <div className="ai-hero-actions">
              <a href="#calendar" className="btn">
                Book a 15-Min Fit Call
                <span className="arrow" aria-hidden="true">
                  <ArrowGlyph />
                </span>
              </a>
              <p className="ai-hero-note">
                $4,000 flat. $2,000 deposit to lock your date. Second $2,000 due
                only after live testing at your desk.
              </p>
            </div>

            <div className="ai-book-grid">
              <FitCheck />
              <BookingEmbed />
            </div>
          </div>
        </section>

        <section className="ai-section" id="how" aria-labelledby="how-title">
          <div className="wrap ai-wrap">
            <p className="ai-kicker">How it works</p>
            <h2 className="display ai-h2" id="how-title">
              Three steps. One day in your office.
            </h2>
            <ol className="ai-steps">
              <li>
                <span className="ai-step-num">1</span>
                <h3>5-Minute Pre-Arrival Form</h3>
                <p>
                  After locking your date, fill out a quick 5-minute form with
                  your services, service area, and tone.
                </p>
              </li>
              <li>
                <span className="ai-step-num">2</span>
                <h3>We Pre-Build Your System Ahead of Time</h3>
                <p>
                  We arrive with 80% of your AI assistant, guardrails, and
                  follow-up templates already built for your business.
                </p>
              </li>
              <li>
                <span className="ai-step-num">3</span>
                <h3>1-Day In-Office Install &amp; Live Desk-Side Test</h3>
                <p>
                  We drive to your office, connect your phone, email, calendar,
                  and CRM right at your desk, and test every workflow live on
                  your phone before we leave.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="ai-section ai-section-paper" id="stack" aria-labelledby="stack-title">
          <div className="wrap ai-wrap">
            <p className="ai-kicker">What you get</p>
            <h2 className="display ai-h2" id="stack-title">
              The full install, plus four bonuses.
            </h2>
            <h3 className="ai-h3">5-Part Core Install</h3>
            <ol className="ai-stack">
              {CORE_INSTALL.map((item) => (
                <li key={item.num}>
                  <span className="ai-stack-num">{item.num}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className="ai-h3">4 Included Bonuses</h3>
            <ol className="ai-stack ai-stack-bonus">
              {BONUSES.map((item) => (
                <li key={item.num}>
                  <span className="ai-stack-num">{item.num}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ai-section" id="pricing" aria-labelledby="pricing-title">
          <div className="wrap ai-wrap">
            <p className="ai-kicker">Pricing and guarantee</p>
            <h2 className="display ai-h2" id="pricing-title">
              $4,000 flat. Paid in two parts.
            </h2>
            <div className="ai-price-card">
              <p className="ai-price">$4,000 flat</p>
              <p>
                $2,000 deposit to lock your install date, and $2,000 due only at
                the end of install day once every workflow is tested live on your
                phone at your desk. Payment via Zelle, ACH, or wire. Zero monthly
                agency retainer lock-in up front.
              </p>
            </div>
            <div className="ai-guarantee-grid">
              <article>
                <h3>Live-Test Payment Split</h3>
                <p>
                  You only pay the second $2,000 after seeing every workflow run
                  live on your own phone at your desk.
                </p>
              </article>
              <article>
                <h3>30-Day Outcome Promise</h3>
                <p>
                  Bring at least 20 past unsigned quotes and keep the system
                  connected. If it does not book at least 3 qualified estimate
                  callbacks in the first 30 days, WebCheer keeps tuning it for
                  free until it does.
                </p>
              </article>
            </div>
            <div className="ai-scarcity">
              <h3>Real scarcity</h3>
              <p>
                Hard cap of 1 remodeler per week, because James pre-builds each
                setup and physically drives to every office himself. Also 1
                kitchen and bath remodeler per city (15-mile radius).
              </p>
            </div>
          </div>
        </section>

        <section className="ai-section ai-section-paper" id="compare" aria-labelledby="compare-title">
          <div className="wrap ai-wrap">
            <p className="ai-kicker">Compare the options</p>
            <h2 className="display ai-h2" id="compare-title">
              The 1-Day In-Office AI Install vs. Generic Zoom Agencies / DIY
              Software
            </h2>
            <div className="ai-table-wrap">
              <table className="ai-table">
                <thead>
                  <tr>
                    <th scope="col">What matters on install day</th>
                    <th scope="col">1-Day In-Office AI Install</th>
                    <th scope="col">Generic Zoom Agencies</th>
                    <th scope="col">DIY Software</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.install}</td>
                      <td>{row.agency}</td>
                      <td>{row.diy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="ai-compare-cards">
              {COMPARE_ROWS.map((row) => (
                <article key={row.label} className="ai-compare-card">
                  <h3>{row.label}</h3>
                  <p>
                    <strong>1-Day In-Office AI Install:</strong> {row.install}
                  </p>
                  <p>
                    <strong>Generic Zoom Agencies:</strong> {row.agency}
                  </p>
                  <p>
                    <strong>DIY Software:</strong> {row.diy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <TestimonialSection />

        <section className="ai-section ai-section-paper" id="faq" aria-labelledby="faq-title">
          <div className="wrap ai-wrap">
            <p className="ai-kicker">FAQ</p>
            <h2 className="display ai-h2" id="faq-title">
              Questions remodelers ask before they book.
            </h2>
            <div className="ai-faq">
              {FAQS.map((item) => (
                <details key={item.q} className="ai-faq-item">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="ai-final" aria-labelledby="final-title">
          <div className="wrap ai-wrap">
            <h2 className="display ai-h2" id="final-title">
              Book a 15&#8209;Min Fit Call
            </h2>
            <p>
              Confirm your city is open, check that the install is a fit, and
              pick a day if it is.
            </p>
            <a href="#book" className="btn">
              Book a 15-Min Fit Call
              <span className="arrow" aria-hidden="true">
                <ArrowGlyph />
              </span>
            </a>
          </div>
        </section>
      </main>

      <footer className="ai-foot">
        <div className="wrap ai-wrap ai-foot-inner">
          <Image
            src="/assets/webcheer-media-wordmark.png"
            alt="WebCheer Media"
            width={132}
            height={25}
          />
          <p>
            <a href={business.phoneHref}>{business.phoneDisplay}</a>
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </p>
          <p>{businessAddress}</p>
          <p className="ai-foot-links">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
