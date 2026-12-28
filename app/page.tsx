import Image from "next/image";
import Link from "next/link";
import { HomeAnimations } from "./HomeAnimations";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { HomeBooking } from "./home/HomeBooking";
import { work } from "./home/work";
import "./home.css";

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

const services = [
  {
    num: "01",
    title: "Websites",
    line: "Design, build, ADA-friendly, and fast",
    href: "",
  },
  {
    num: "02",
    title: "Social",
    line: "Reels and short-form that show the work",
    href: "",
  },
  {
    num: "03",
    title: "Meta ads",
    line: "Lead campaigns, instant forms, and creative",
    href: "",
  },
  {
    num: "04",
    title: "AI install",
    line: "One day in your office, then it runs",
    href: "/ai-install",
  },
];

const steps = [
  { num: "01", title: "Book a call", line: "Tell us the trade, the city, and the goal" },
  { num: "02", title: "We map the work", line: "Site, content, ads, or the office install" },
  { num: "03", title: "We ship and run it", line: "You stay on the job. We handle the rest" },
];

const faqs = [
  {
    q: "Who is this for?",
    a: "Local service businesses in Orange County, LA, and the Inland Empire. Contractors, remodelers, home services, and similar crews.",
  },
  {
    q: "What do you actually do?",
    a: "Websites, social and short-form, Meta ads, and the 1-Day In-Office AI Install.",
  },
  {
    q: "Do you only build websites?",
    a: "No. The site is one piece. We also make the content, run the ads, and can install AI in the office.",
  },
  {
    q: "How do we start?",
    a: "Book a call. We talk through the work, then send a clear next step.",
  },
];

export default function Home() {
  return (
    <div className="home">
      <HomeAnimations />
      <a className="home-skip" href="#main">
        Skip to content
      </a>
      <SiteHeader
        links={[
          { href: "/#services", label: "Services" },
          { href: "/#work", label: "Work" },
          { href: "/#process", label: "Process" },
          { href: "/ai-install", label: "AI install" },
        ]}
        contactHref="/#book"
        ctaLabel="Book a call"
      />

      <main id="main">
        <section className="home-hero" id="hero">
          <div className="wrap home-hero-grid">
            <div className="home-hero-copy">
              <p className="home-kicker">Yorba Linda studio for SoCal trades</p>
              <h1 className="display home-hero-title">
                More booked jobs
                <br />
                for local crews
                <span className="home-period" aria-hidden="true">
                  .
                </span>
              </h1>
              <p className="home-hero-sub">
                Websites, reels, Meta ads, and a one-day AI install
              </p>
              <div className="home-hero-actions">
                <a href="#book" className="btn">
                  Book a call
                  <span className="arrow" aria-hidden="true">
                    <ArrowGlyph />
                  </span>
                </a>
                <a href="#services" className="btn btn-ghost">
                  See services
                  <span className="arrow" aria-hidden="true">
                    <ArrowGlyph />
                  </span>
                </a>
              </div>
            </div>

            <aside className="home-hero-panel" aria-label="What WebCheer does">
              <Image
                src="/assets/webcheer-mark-square.png"
                alt=""
                width={72}
                height={72}
                className="home-hero-mark"
              />
              <ul>
                {services.map((service) => (
                  <li key={service.num}>
                    <span>{service.num}</span>
                    <strong>{service.title}</strong>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="home-section" id="services">
          <div className="wrap">
            <div className="home-section-head reveal">
              <p className="home-kicker">Services</p>
              <h2 className="display">Four ways we help</h2>
            </div>
            <div className="home-service-list">
              {services.map((service) =>
                service.href.startsWith("/") ? (
                  <Link
                    key={service.num}
                    href={service.href}
                    className="home-service reveal"
                  >
                    <span className="home-service-num">{service.num}</span>
                    <span className="home-service-title">{service.title}</span>
                    <span className="home-service-line">{service.line}</span>
                  </Link>
                ) : (
                  <article key={service.num} className="home-service reveal">
                    <span className="home-service-num">{service.num}</span>
                    <span className="home-service-title">{service.title}</span>
                    <span className="home-service-line">{service.line}</span>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        <section className="home-section home-section-paper" id="process">
          <div className="wrap">
            <div className="home-section-head reveal">
              <p className="home-kicker">Process</p>
              <h2 className="display">Call, plan, launch</h2>
            </div>
            <ol className="home-process">
              {steps.map((step) => (
                <li key={step.num} className="reveal">
                  <span>{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="home-section" id="work">
          <div className="wrap">
            <div className="home-section-head reveal">
              <p className="home-kicker">Work</p>
              <h2 className="display">Sites we built</h2>
            </div>
            <ul className="home-work">
              {work.map((item) => (
                <li key={item.href} className="reveal">
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    <span className="home-work-name">{item.name}</span>
                    <span className="home-work-meta">
                      {item.kind}
                      <span aria-hidden="true"> ↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="home-ai" id="ai-install">
          <div className="wrap home-ai-inner reveal">
            <Image
              src="/assets/webcheer-mark-square.png"
              alt=""
              width={64}
              height={64}
            />
            <div>
              <p className="home-kicker home-kicker-on-dark">AI install</p>
              <h2 className="display">One day in your office</h2>
              <p>James sets up the assistant at your desk</p>
            </div>
            <Link href="/ai-install" className="btn home-ai-btn">
              See the install
              <span className="arrow" aria-hidden="true">
                <ArrowGlyph />
              </span>
            </Link>
          </div>
        </section>

        <section className="home-section" id="faq">
          <div className="wrap">
            <div className="home-section-head reveal">
              <p className="home-kicker">FAQ</p>
              <h2 className="display">Before the call</h2>
            </div>
            <div className="home-faq">
              {faqs.map((item) => (
                <details key={item.q} className="reveal">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="home-book" id="book">
          <div className="wrap home-book-grid">
            <div className="reveal">
              <p className="home-kicker">Book</p>
              <h2 className="display">Pick a time</h2>
              <p className="home-book-sub">A short call to see if we are a fit</p>
            </div>
            <div className="reveal">
              <HomeBooking />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
