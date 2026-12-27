"use client";

import Script from "next/script";

const TALLY_EMBED_SRC =
  "https://tally.so/embed/gb4E7J?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";

declare global {
  interface Window {
    Tally?: {
      loadEmbeds: () => void;
    };
  }
}

function loadTallyEmbeds() {
  if (typeof window === "undefined") return;
  if (window.Tally) {
    window.Tally.loadEmbeds();
    return;
  }
  document
    .querySelectorAll<HTMLIFrameElement>("iframe[data-tally-src]:not([src])")
    .forEach((iframe) => {
      iframe.src = iframe.dataset.tallySrc ?? "";
    });
}

export function TallyEmbed() {
  return (
    <div className="onboard-embed">
      <iframe
        data-tally-src={TALLY_EMBED_SRC}
        loading="lazy"
        width="100%"
        height={720}
        frameBorder={0}
        marginHeight={0}
        marginWidth={0}
        title="WebCheer Media AI Office Install Onboarding"
      />
      <Script
        src="https://tally.so/widgets/embed.js"
        strategy="afterInteractive"
        onReady={loadTallyEmbeds}
      />
      <noscript>
        <p className="onboard-noscript">
          This form needs JavaScript.{" "}
          <a href="https://tally.so/r/gb4E7J">Open the onboarding form</a>.
        </p>
      </noscript>
    </div>
  );
}
