import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://webcheer.co"),
  title: "WebCheer — Websites that work for everyone",
  description:
    "WebCheer is a Southern California studio building modern, accessible websites for small businesses. Website redesigns and WCAG 2.1 AA accessibility — done right.",
  openGraph: {
    title: "WebCheer — Websites that work for everyone",
    description:
      "Website redesigns and ADA accessibility for small businesses. Based in Southern California, working everywhere.",
    url: "https://webcheer.co",
    siteName: "WebCheer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@agibjames",
    title: "WebCheer — Websites that work for everyone",
    description:
      "Website redesigns and ADA accessibility for small businesses.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://webcheer.co/#org",
      name: "WebCheer",
      url: "https://webcheer.co",
      logo: "https://webcheer.co/assets/webcheer-logo.png",
      email: "jagib07@gmail.com",
      telephone: "+1-714-299-9258",
      sameAs: ["https://instagram.com/webcheer.media"],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://webcheer.co/#service",
      name: "WebCheer",
      description:
        "Modern, accessible website redesigns and WCAG 2.1 AA accessibility for small businesses.",
      url: "https://webcheer.co",
      areaServed: "United States",
      serviceType: ["Website redesign", "ADA accessibility", "WCAG 2.1 AA audit"],
      provider: { "@id": "https://webcheer.co/#org" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "4771 Granada Drive",
        addressLocality: "Yorba Linda",
        addressRegion: "CA",
        postalCode: "92886",
        addressCountry: "US",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {/* GoHighLevel chat widget (WebCheer sub-account) */}
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6b259ad0cef989618155ae28"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
