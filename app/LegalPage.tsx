import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { LEGAL_UPDATED } from "./legal";

export function LegalPage({
  title,
  dateLabel,
  children,
}: {
  title: string;
  dateLabel: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="legal">
        <div className="wrap legal-wrap">
          <h1 className="display legal-h1">{title}</h1>
          <p className="legal-updated">
            {dateLabel} {LEGAL_UPDATED}
          </p>
          <div className="legal-body">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export function Phone() {
  return <a href="tel:+17142999258">(714) 299-9258</a>;
}

export function LegalContact() {
  return (
    <ul>
      <li>WebCheer</li>
      <li>
        Phone: <Phone />
      </li>
      <li>Website: webcheer.co</li>
      <li>
        Instagram:{" "}
        <a href="https://instagram.com/webcheer.media" target="_blank" rel="noopener">
          @webcheer.media
        </a>
      </li>
    </ul>
  );
}
