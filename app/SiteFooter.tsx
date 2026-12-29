import Image from "next/image";
import { business, businessAddress } from "./business";

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-talk">
          <div className="foot-talk-left">
            <Image
              src="/assets/webcheer-wordmark.png"
              alt="WebCheer."
              width={168}
              height={32}
              className="foot-logo"
            />
            <p className="foot-statement">
              Websites, social, Meta ads, and AI for local crews in Southern
              California
            </p>
          </div>
          <div className="foot-talk-right">
            <a href={`mailto:${business.email}`} className="foot-email">
              {business.email}
            </a>
            <span className="foot-contact">
              <a href={business.phoneHref}>{business.phoneDisplay}</a>
              <span>{businessAddress}</span>
              <span>{business.owner}</span>
            </span>
            <a
              href="https://instagram.com/webcheer.media"
              target="_blank"
              rel="noopener noreferrer"
              className="foot-social"
            >
              @webcheer.media
            </a>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© 2026 WebCheer.</span>
          <span className="spacer" />
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/#book">Book a call</a>
        </div>
      </div>
    </footer>
  );
}
