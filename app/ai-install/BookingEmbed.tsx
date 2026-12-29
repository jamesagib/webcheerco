"use client";

import Script from "next/script";
import { BOOKING_SCRIPT, BOOKING_URL } from "./config";

export function BookingEmbed() {
  return (
    <div className="ai-calendar" id="calendar">
      <iframe
        src={BOOKING_URL}
        id="QBaIQDTKDE7TnSAme6U7_booking"
        title="Book a 15-min fit call"
        scrolling="no"
        className="ai-calendar-frame"
      />
      <Script src={BOOKING_SCRIPT} strategy="afterInteractive" />
      <p className="ai-calendar-fallback">
        Calendar not loading?{" "}
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Open the booking calendar
        </a>
      </p>
      <noscript>
        <p className="ai-calendar-fallback">
          <a href={BOOKING_URL}>Open the booking calendar</a>
        </p>
      </noscript>
    </div>
  );
}
