import type { Metadata } from "next";
import { LegalPage } from "../LegalPage";
import { business, businessAddress } from "../business";

export const metadata: Metadata = {
  title: "Privacy Policy — WebCheer",
  description: "How WebCheer collects, uses and protects your information, including text messages.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 18, 2026">
      <p>
        This policy explains how {business.name} (&ldquo;we,&rdquo; &ldquo;us&rdquo;), a website
        design business run by {business.owner} in {business.city}, California, collects, uses and
        protects information when you visit webcheer.co, fill out one of our forms or ads, chat with us,
        or receive text messages from us.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Information you give us:</strong> your name, email address, phone number, business
          name, current website address, and anything you write in a form, chat or message. This includes
          forms on our website and lead forms on Facebook and Instagram.
        </li>
        <li>
          <strong>Information collected automatically:</strong> basic technical data such as browser
          type, pages visited and approximate location, used to keep the site working and understand
          how it is used.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To build and send you a free demo of your rebuilt website.</li>
        <li>To reply to your questions, schedule calls and provide the services you sign up for.</li>
        <li>To send text messages and emails about your request, your demo and your account.</li>
        <li>To run, improve and secure our website and services.</li>
      </ul>

      <h2>Text messages (SMS)</h2>
      <p>
        If you give us your phone number and agree to receive texts, {business.name} may send you
        messages about your website demo, appointment reminders, follow-ups on your request, and
        customer care. Message frequency varies. Message and data rates may apply. Reply{" "}
        <strong>STOP</strong> to opt out at any time, or <strong>HELP</strong> for help. You can also
        reach us at {business.phoneDisplay} or {business.email}. Consent to receive texts is not a
        condition of any purchase.
      </p>
      <p>
        <strong>
          We do not sell, rent or share your mobile phone number or SMS opt-in consent with any third
          parties or affiliates for their marketing or promotional purposes.
        </strong>{" "}
        Text messaging originator opt-in data and consent will not be shared with any third parties,
        except the service providers that deliver our messages on our behalf.
      </p>

      <h2>Who we share information with</h2>
      <p>
        We do not sell your personal information. We share it only with service providers that help
        us run the business, such as our customer relationship and messaging platform, website hosting,
        scheduling and payment providers, and only as needed to provide our services. We may also
        disclose information if required by law.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your information for as long as needed to respond to you and provide our services, and
        then for as long as required for legal, tax or accounting reasons.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        You can ask us to access, correct or delete your personal information, or to stop contacting
        you, by emailing {business.email}. California residents have rights under the California
        Consumer Privacy Act, including the right to know, delete and correct personal information and
        the right to opt out of its sale or sharing. We do not sell or share personal information as
        those terms are defined in that law.
      </p>

      <h2>Children</h2>
      <p>Our services are for businesses and are not directed to children under 13.</p>

      <h2>Changes</h2>
      <p>
        We may update this policy. The date at the top shows when it last changed.
      </p>

      <h2>Contact us</h2>
      <p>
        {business.name}
        <br />
        {businessAddress}
        <br />
        <a href={business.phoneHref}>{business.phoneDisplay}</a>
        <br />
        <a href={`mailto:${business.email}`}>{business.email}</a>
      </p>
    </LegalPage>
  );
}
