import type { Metadata } from "next";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { TallyEmbed } from "./TallyEmbed";

const title = "WebCheer Media — AI Office Install Onboarding";
const description =
  "A 5-minute form so WebCheer Media can pre-build your AI office assistant before install day.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: "https://webcheer.co/onboard",
    siteName: "WebCheer Media",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function OnboardPage() {
  return (
    <>
      <SiteHeader
        logoSrc="/assets/webcheer-media-wordmark.png"
        logoAlt="WebCheer Media"
        logoWidth={148}
        logoHeight={28}
      />
      <main id="main" className="onboard">
        <div className="wrap onboard-wrap">
          <p className="eyebrow onboard-eyebrow">WebCheer Media</p>
          <h1 className="display onboard-h1">
            WebCheer Media — AI Office Install <em className="italic">Onboarding</em>
          </h1>
          <p className="onboard-lede">
            Tell us about your business so we can pre-build your AI office assistant
            before install day.
          </p>
          <TallyEmbed />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
