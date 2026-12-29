import type { Metadata } from "next";
import { Inter, Inter_Tight, Instrument_Serif } from "next/font/google";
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

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-tight",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://webcheer.co"),
  title: "WebCheer. Websites, ads, and content for local crews",
  description:
    "WebCheer builds websites, social content, Meta ads, and a one-day AI office install for local service businesses in Southern California.",
  openGraph: {
    title: "WebCheer. Websites, ads, and content for local crews",
    description:
      "A Yorba Linda studio for contractors, remodelers, and home services in Orange County, LA, and the Inland Empire.",
    url: "https://webcheer.co",
    siteName: "WebCheer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@agibjames",
    title: "WebCheer. Websites, ads, and content for local crews",
    description:
      "Websites, social, Meta ads, and AI for local crews in Southern California.",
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
      logo: "https://webcheer.co/assets/webcheer-wordmark.png",
      email: "jagib07@gmail.com",
      telephone: "+1-714-299-9258",
      sameAs: ["https://instagram.com/webcheer.media"],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://webcheer.co/#service",
      name: "WebCheer",
      description:
        "Websites, social content, Meta ads, and a one-day AI office install for local service businesses.",
      url: "https://webcheer.co",
      areaServed: ["Orange County", "Los Angeles", "Inland Empire"],
      serviceType: [
        "Website design",
        "Social media and short-form content",
        "Meta ads",
        "AI office install",
      ],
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
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable} ${interTight.variable}`}>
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
