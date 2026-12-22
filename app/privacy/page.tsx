import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage, Phone } from "../LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — WebCheer",
  description: "What WebCheer collects, why, who handles it, and how to ask us to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" dateLabel="Effective date:">
      <p>
        WebCheer builds websites and manages social media for small businesses. This page explains
        what information we collect through webcheer.co, through our ad forms on Facebook and
        Instagram, and when you get in touch with us. It also explains what we do with it and how to
        ask us to delete it.
      </p>
      <p>
        The apps listed on webcheer.co have their own privacy policies on their own pages. This
        policy doesn&apos;t cover them.
      </p>

      <h2>What we collect</h2>
      <p>
        <strong>Ad forms on Facebook and Instagram.</strong> When you fill in one of our forms, we
        receive your answers:
      </p>
      <ul>
        <li>your name</li>
        <li>your phone number</li>
        <li>your email address</li>
        <li>your business name</li>
        <li>your current website address</li>
        <li>your type of business</li>
        <li>when you want a new site live</li>
        <li>whether you&apos;re the owner or decision-maker</li>
        <li>whether you ticked either of the two optional boxes agreeing to text messages</li>
      </ul>
      <p>
        <strong>Forms on this website.</strong> We receive your name, your email address and, if you
        choose to add them, your current website and a message. With the form we also receive the
        time you sent it, your browser type, and where you came from (the site that linked to us or
        the campaign tag in the link).
      </p>
      <p>
        <strong>The free audit tool.</strong> We receive the website address you enter and send it
        to Google PageSpeed Insights to run the test.
      </p>
      <p>
        <strong>Emails and calls.</strong> We keep the emails you send us and the notes we take when
        we talk with you.
      </p>
      <p>
        <strong>Visiting the site.</strong>{" "}Our hosting provider keeps standard server logs: your IP
        address, your browser type, the page you asked for and the time. We don&apos;t use
        advertising cookies or analytics trackers on this site.
      </p>

      <h2>Why we collect it</h2>
      <ul>
        <li>To build the free website preview you asked for and send it to you.</li>
        <li>To reply to you and follow up about your request by email or phone.</li>
        <li>To do the work for our clients and bill for it.</li>
        <li>To keep the site running and stop abuse of our forms.</li>
        <li>
          To send you text messages, only if you agreed to them. See &quot;Text messages&quot;
          below.
        </li>
      </ul>
      <p>
        We use what you give us for the reason you gave it. We don&apos;t sell your personal
        information.
      </p>

      <h2>Who handles your information</h2>
      <p>A few companies process information for us so we can run the business:</p>
      <ul>
        <li>
          <strong>GoHighLevel</strong> is our customer database. It stores your contact details and
          the history of our conversations.
        </li>
        <li>
          <strong>Meta</strong> runs our ad forms on Facebook and Instagram. Meta collects your
          answers under its own privacy policy and passes them to us.
        </li>
        <li>
          <strong>Vercel</strong> hosts this website, and <strong>Cloudflare</strong> routes traffic
          to it.
        </li>
        <li>
          <strong>Make</strong> passes submissions from the forms on this website to us.
        </li>
        <li>
          <strong>Google PageSpeed Insights</strong> tests the website address you enter in the free
          audit tool.
        </li>
        <li>Our email and phone providers carry the messages and calls between us.</li>
      </ul>
      <p>
        If a court order or the law requires it, we&apos;ll hand over the information we&apos;re
        required to.
      </p>

      <h2>Text messages</h2>
      <p>
        Texting is opt-in only. You&apos;ll get text messages from WebCheer only if you ticked a
        texting consent box on one of our forms. Giving us your phone number doesn&apos;t sign you
        up for texts, and you don&apos;t have to agree to texts to work with us.
      </p>
      <p>
        There are two separate boxes. One is for marketing texts about special offers, discounts and
        service updates. The other is for non-marketing texts about your free website preview,
        including the preview link and appointment reminders. You can tick one, both or neither.
      </p>
      <p>
        Message frequency varies. Message and data rates may apply. Reply STOP to any text to opt
        out, or reply HELP for help.
      </p>
      {/* Required word for word by the A2P registration. Plain text only, do not edit. */}
      <p>No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. Information sharing to subcontractors in support services, such as customer service, is permitted. All other use case categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.</p>
      <p>
        The full text messaging terms are on our <Link href="/terms">Terms</Link> page.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your information for as long as we need it for the reason you gave it to us, or
        until you ask us to delete it.
      </p>

      <h2>Deleting or correcting your information</h2>
      <p>
        Call us at <Phone />{" "}and tell us your name and the phone number or email address you used.
        We&apos;ll delete what we hold about you, or correct it, and tell you when it&apos;s done.
      </p>
      <p>
        We may keep records the law requires us to keep, such as invoices. If you opted out of
        texts, we keep a record of that so we don&apos;t text you again.
      </p>

      <h2>Do Not Track</h2>
      <p>
        Some browsers can send a &quot;Do Not Track&quot; signal. This site doesn&apos;t track what
        you do over time or on other websites, so it behaves the same whether that signal is on or
        off.
      </p>
      <p>
        We don&apos;t have advertising or analytics tools from other companies on this site, so no
        other company collects information through it about what you do over time and across
        different websites.
      </p>

      <h2>Children</h2>
      <p>
        Our services are for businesses. This site isn&apos;t directed to children under 13, and we
        don&apos;t knowingly collect their information.
      </p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy, we&apos;ll update this page and the date at the top.</p>

      <h2>Contact</h2>
      <LegalContact />
    </LegalPage>
  );
}
