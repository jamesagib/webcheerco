"use client";

import Script from "next/script";
import { BOOKING_SCRIPT, BOOKING_URL } from "./config";

export function BookingEmbed() {
  return (
    <div className="ai-calendar" id="calendar">
      <p className="ai-kicker">Book a 15-Min Fit Call</p>
      <h2 className="ai-calendar-title">Pick a time that works.</h2>
      <p className="ai-calendar-lede">
        A short call to confirm your city is open, check your setup, and lock an
        install day if we are a fit.
      </p>
      <iframe
        src={BOOKING_URL}
        id="QBaIQDTKDE7TnSAme6U7_booking"
        title="Book a 15-Min Fit Call"
        scrolling="no"
        className="ai-calendar-frame"
      />
      <Script src={BOOKING_SCRIPT} strategy="afterInteractive" />
      <p className="ai-calendar-fallback">
        Calendar not loading on this phone?{" "}
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Open the booking calendar
        </a>
        .
      </p>
      <noscript>
        <p className="ai-calendar-fallback">
          This calendar needs JavaScript.{" "}
          <a href={BOOKING_URL}>Open the booking calendar</a>.
        </p>
      </noscript>
    </div>
  );
}
