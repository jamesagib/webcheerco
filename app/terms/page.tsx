import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage, Phone } from "../LegalPage";

export const metadata: Metadata = {
  title: "Terms — WebCheer",
  description: "Terms for using webcheer.co and for WebCheer text messages.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" dateLabel="Last updated">
      <p>
        These terms cover webcheer.co and text messages from WebCheer. WebCheer builds websites and
        manages social media for small businesses. By using this site, you agree to these terms.
      </p>

      <h2>Text messaging terms</h2>
      <p>
        <strong>The program.</strong> WebCheer text messages are for people who ticked a texting
        consent box on a WebCheer form. Agreeing to texts is optional. It is not a condition of
        buying anything from WebCheer.
      </p>
      <p>
        <strong>What we send.</strong> There are two kinds of messages, and you agree to each one
        separately:
      </p>
      <ul>
        <li>Marketing text messages about special offers, discounts and service updates.</li>
        <li>
          Non-marketing text messages about your free website preview, including the preview link
          and appointment reminders.
        </li>
      </ul>
      <p>The consent boxes on our forms read:</p>
      {/* Required word for word by the A2P registration. Plain text only, do not edit. */}
      <blockquote>I consent to receive marketing text messages, about special offers, discounts, and service updates, from WebCheer at the phone number provided. Message frequency may vary. Message &amp; data rates may apply. Text HELP for assistance, reply STOP to opt out.</blockquote>
      <blockquote>I consent to receive non-marketing text messages from WebCheer about my free website preview, including the preview link and appointment reminders. Message frequency may vary, message &amp; data rates may apply. Text HELP for assistance, reply STOP to opt out.</blockquote>
      <p>
        <strong>How often.</strong> Message frequency varies.
      </p>
      <p>
        <strong>Cost.</strong> Message and data rates may apply. Your mobile carrier sets those
        charges.
      </p>
      <p>
        <strong>Stop.</strong> <strong>Reply STOP to any text from WebCheer to opt out.</strong>{" "}
        We&apos;ll send one message to confirm, and after that you won&apos;t get any more texts
        from us. You can also opt out by calling <Phone />.
      </p>
      <p>
        <strong>Rejoining.</strong> If you want texts again after opting out, tick a texting consent
        box on one of our forms again.
      </p>
      <p>
        <strong>Help.</strong> <strong>Reply HELP to any text from WebCheer for help,</strong> or
        call <Phone />.
      </p>
      <p>
        <strong>Carriers.</strong> Carriers are not liable for delayed or undelivered messages.
      </p>
      <p>
        <strong>Privacy.</strong> Our <Link href="/privacy">Privacy Policy</Link> explains how we
        handle your phone number and your consent.
      </p>

      <h2>Using this site</h2>
      <p>
        The information on this site is general information about our services. Results from the
        free audit tool come from Google PageSpeed Insights. They&apos;re automated and can miss
        things.
      </p>
      <p>
        Please don&apos;t misuse the site. Don&apos;t try to break it or overload it, and don&apos;t
        submit someone else&apos;s details in our forms without their permission.
      </p>

      <h2>Paid services</h2>
      <p>
        Paid work is covered by a separate written agreement between you and WebCheer. This page
        doesn&apos;t set prices or service terms. If your agreement and these terms say different
        things, your agreement applies.
      </p>

      <h2>Content</h2>
      <p>
        The text, design and code on this site belong to WebCheer. Client names, logos and work
        shown here belong to their owners. Please don&apos;t copy any of it without permission.
      </p>

      <h2>Links to other sites</h2>
      <p>
        This site links to other websites. We don&apos;t control them and aren&apos;t responsible
        for what&apos;s on them.
      </p>

      <h2>Liability</h2>
      <p>
        This site is provided as is. To the extent the law allows, WebCheer isn&apos;t liable for
        losses that come from using this site or relying on what&apos;s on it.
      </p>

      <h2>Changes to these terms</h2>
      <p>If we change these terms, we&apos;ll update this page and the date at the top.</p>

      <h2>Contact</h2>
      <LegalContact />
    </LegalPage>
  );
}
