import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeAnimations } from "./HomeAnimations";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { HomeBooking } from "./home/HomeBooking";
import { work } from "./home/work";
import "./home.css";

const title = "WebCheer. Websites, ads, and content for local crews";
const description =
  "WebCheer builds websites, social content, Meta ads, and a one-day AI office install for local service businesses in Southern California.";
const ogImage = "https://webcheer.co/opengraph-image";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://webcheer.co",
    siteName: "WebCheer",
    type: "website",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "More booked jobs for local crews.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@agibjames",
    title,
    description,
    images: [ogImage],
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

const services = [
  {
    num: "01",
    title: "Websites",
    line: "Design, build, ADA-friendly, and fast",
    tags: ["Design", "Build", "ADA"],
    href: "",
  },
  {
    num: "02",
    title: "Social",
    line: "Reels and short-form that show the work",
    tags: ["Reels", "Short-form"],
    href: "",
  },
  {
    num: "03",
    title: "Meta ads",
    line: "Lead campaigns, instant forms, and creative",
    tags: ["Leads", "Creative"],
    href: "",
  },
  {
    num: "04",
    title: "AI install",
    line: "One day in your office, then it runs",
    tags: ["One day", "In office"],
    href: "/ai-install",
  },
];

const steps = [
  { num: "01", title: "Book a call", line: "Trade, city, and goal" },
  { num: "02", title: "Map the work", line: "Site, content, ads, or AI" },
  { num: "03", title: "Ship and run it", line: "You stay on the job" },
];

const faqs = [
  {
    q: "Who is this for?",
    a: "Local service businesses in Orange County, LA, and the Inland Empire.",
  },
  {
    q: "What do you do?",
    a: "Websites, social and short-form, Meta ads, and the 1-Day In-Office AI Install.",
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
          <div className="wrap home-hero-inner">
            <p className="home-kicker">Yorba Linda studio for SoCal trades</p>
            <h1 className="home-hero-title">
              More booked jobs
              <br />
              for local crews
              <span className="home-period" aria-hidden="true">
                .
              </span>
            </h1>
            <p className="home-hero-sub">
              Websites, reels, Meta ads,
              <br />
              and a one-day AI install
            </p>
            <div className="home-hero-actions">
              <a href="#book" className="btn">
                Book a call
                <span className="arrow" aria-hidden="true">
                  <ArrowGlyph />
                </span>
              </a>
              <a href="#work" className="btn btn-ghost">
                See work
                <span className="arrow" aria-hidden="true">
                  <ArrowGlyph />
                </span>
              </a>
            </div>
            <div className="home-hero-shots">
              {work.slice(0, 3).map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`home-hero-shot home-hero-shot-${index + 1}`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={1440}
                    height={900}
                    sizes="(max-width: 900px) 78vw, 30vw"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section" id="services">
          <div className="wrap">
            <div className="home-section-head reveal">
              <div>
                <p className="home-kicker">Services</p>
                <h2>Four ways we help</h2>
              </div>
              <p className="home-section-note">
                Pick one service, or run them together
              </p>
            </div>
            <div className="home-service-grid">
              {services.map((service) => {
                const inner = (
                  <>
                    <span className="home-service-num">{service.num}</span>
                    <h3>{service.title}</h3>
                    <p>{service.line}</p>
                    <ul className="home-tags">
                      {service.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </>
                );
                return service.href.startsWith("/") ? (
                  <Link
                    key={service.num}
                    href={service.href}
                    className="home-service-card reveal"
                  >
                    {inner}
                  </Link>
                ) : (
                  <article key={service.num} className="home-service-card reveal">
                    {inner}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="home-section" id="work">
          <div className="wrap">
            <div className="home-section-head reveal">
              <div>
                <p className="home-kicker">Work</p>
                <h2>Recent work</h2>
              </div>
              <p className="home-section-note">Open a live site</p>
            </div>
            <ul className="home-work">
              {work.map((item) => (
                <li key={item.href} className="reveal">
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    <span className="home-work-shot">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={1440}
                        height={900}
                        sizes="(max-width: 900px) 100vw, 50vw"
                      />
                    </span>
                    <span className="home-work-kind">{item.kind}</span>
                    <span className="home-work-name">{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="home-section" id="process">
          <div className="wrap">
            <div className="home-section-head reveal">
              <div>
                <p className="home-kicker">Process</p>
                <h2>Call, plan, launch</h2>
              </div>
              <p className="home-section-note">Three steps, then we run it</p>
            </div>
            <ol className="home-process">
              {steps.map((step) => (
                <li key={step.num} className="reveal">
                  <span className="home-process-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="home-ai" id="ai-install">
          <div className="wrap">
            <div className="home-ai-panel reveal">
              <Image
                src="/assets/webcheer-mark-square.png"
                alt=""
                width={72}
                height={72}
              />
              <div>
                <p className="home-kicker home-kicker-on-dark">AI install</p>
                <h2>One day in your office</h2>
                <p>James sets up the assistant at your desk</p>
              </div>
              <Link href="/ai-install" className="btn home-ai-btn">
                See the install
                <span className="arrow" aria-hidden="true">
                  <ArrowGlyph />
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="home-section" id="faq">
          <div className="wrap">
            <div className="home-section-head reveal">
              <div>
                <p className="home-kicker">FAQ</p>
                <h2>Before the call</h2>
              </div>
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
          <div className="wrap">
            <div className="home-book-panel">
              <div className="reveal">
                <p className="home-kicker">Book</p>
                <h2>Pick a time</h2>
                <p className="home-book-sub">A short call to see if we are a fit</p>
              </div>
              <div className="reveal">
                <HomeBooking />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
