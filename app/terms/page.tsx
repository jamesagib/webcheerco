import type { Metadata } from "next";
import { LegalPage } from "../LegalPage";
import { business, businessAddress } from "../business";

export const metadata: Metadata = {
  title: "Terms of Service — WebCheer",
  description: "The terms for using webcheer.co and WebCheer's website services, including text messages.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="December 18, 2026">
      <p>
        These terms apply to your use of webcheer.co and the services of {business.name}, a website
        design business run by {business.owner} in {business.city}, California. By using the site or our
        services, you agree to these terms.
      </p>

      <h2>Our services</h2>
      <p>
        {business.name} designs, builds, hosts and maintains websites for small businesses. A free
        demo of a rebuilt website comes with no obligation. A website goes live only after you sign up
        for a plan. The price, what is included and the length of any plan are set out in the agreement
        you sign with us, which controls if it differs from these terms.
      </p>

      <h2>Your content</h2>
      <p>
        You confirm that you have the right to let us use any text, images, logos and other material
        you send us or that appears on your current website. You keep ownership of your own content.
      </p>

      <h2>SMS terms</h2>
      <ul>
        <li>
          <strong>Program:</strong> {business.name} customer care and website demo updates. When you
          give us your phone number and agree to receive texts, we may send messages about your demo,
          your request, appointment reminders and your account.
        </li>
        <li>
          <strong>Frequency:</strong> message frequency varies.
        </li>
        <li>
          <strong>Cost:</strong> message and data rates may apply.
        </li>
        <li>
          <strong>Opt out:</strong> reply <strong>STOP</strong> at any time to stop receiving texts. You
          will receive one message confirming you have been unsubscribed.
        </li>
        <li>
          <strong>Help:</strong> reply <strong>HELP</strong>, call {business.phoneDisplay} or email{" "}
          {business.email}.
        </li>
        <li>
          Carriers are not liable for delayed or undelivered messages. Consent to receive texts is not a
          condition of purchase.
        </li>
        <li>
          See our <a href="/privacy">Privacy Policy</a> for how we handle your information. We do not
          share your mobile number or SMS consent with third parties for marketing.
        </li>
      </ul>

      <h2>What we don&apos;t promise</h2>
      <p>
        We work to build fast, accessible websites, but we do not guarantee search engine rankings,
        sales or other business results, or that a website will prevent legal claims, including claims
        under the Americans with Disabilities Act.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent the law allows, {business.name} is not liable for indirect or consequential
        damages, and our total liability for any claim is limited to the amount you paid us in the three
        months before the claim.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms. The date at the top shows when they last changed.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of California.</p>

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
