import type { ReactNode } from "react";

export function PhoneMock({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <figure className="ai-phone">
      <div className="ai-phone-shell">
        <div className="ai-phone-island" aria-hidden="true" />
        <div className="ai-phone-screen">{children}</div>
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

export function LeadReplyScreen() {
  return (
    <>
      <p className="ai-phone-app">Messages</p>
      <p className="ai-phone-who">Maya</p>
      <p className="ai-bubble is-in">
        Hi, we want to remodel our kitchen. Can someone come by?
      </p>
      <p className="ai-bubble is-out">
        Hi Maya. Thanks for writing. I can help you book an estimate.
      </p>
      <p className="ai-bubble is-out is-link">Book a time</p>
    </>
  );
}

export function MissedCallScreen() {
  return (
    <>
      <p className="ai-phone-app">Phone</p>
      <p className="ai-phone-who">Missed call</p>
      <p className="ai-phone-meta">Jordan</p>
      <p className="ai-bubble is-out">
        Sorry we missed your call. This is the office. Tell us about your
        remodel and we will get right back to you.
      </p>
    </>
  );
}

export function FollowUpScreen() {
  return (
    <>
      <p className="ai-phone-app">Messages</p>
      <p className="ai-phone-who">Sam</p>
      <p className="ai-bubble is-out">
        Hi Sam. Checking in on the estimate for your bath remodel. Happy to
        answer any questions.
      </p>
    </>
  );
}

export function BriefingScreen() {
  return (
    <>
      <p className="ai-phone-app">7:00 AM</p>
      <p className="ai-phone-who">Good morning</p>
      <p className="ai-brief-label">Today</p>
      <p className="ai-brief-row">9:00 AM Site visit</p>
      <p className="ai-brief-row">1:30 PM Estimate visit</p>
      <p className="ai-brief-label">New leads</p>
      <p className="ai-brief-row">Maya, kitchen remodel</p>
      <p className="ai-brief-label">Open estimates</p>
      <p className="ai-brief-row">Sam, bath remodel</p>
      <p className="ai-brief-row">Riley, kitchen remodel</p>
    </>
  );
}
