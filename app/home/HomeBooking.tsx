"use client";

import Script from "next/script";
import { BOOKING_SCRIPT, BOOKING_URL } from "../ai-install/config";

export function HomeBooking() {
  return (
    <div className="home-calendar">
      <iframe
        src={BOOKING_URL}
        id="QBaIQDTKDE7TnSAme6U7_home"
        title="Book a call with WebCheer"
        scrolling="no"
        className="home-calendar-frame"
      />
      <Script src={BOOKING_SCRIPT} strategy="afterInteractive" />
      <p className="home-calendar-fallback">
        Calendar not loading?{" "}
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Open the booking calendar
        </a>
      </p>
      <noscript>
        <p className="home-calendar-fallback">
          This calendar needs JavaScript.{" "}
          <a href={BOOKING_URL}>Open the booking calendar</a>
        </p>
      </noscript>
    </div>
  );
}
