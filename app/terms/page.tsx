import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { PRO_MONTHLY_PRICE } from "@/lib/pricing";
import { SUPPORT_EMAIL } from "@/lib/site-metadata";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using descgen to generate Shopify product descriptions and for subscribing to descgen Pro.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <section>
        <h2>Acceptance of Terms</h2>
        <p>By using descgen, you agree to these Terms of Service.</p>
      </section>
      <section>
        <h2>Using descgen</h2>
        <p>
          descgen uses templates to generate Shopify product descriptions from the details you enter. You can copy the
          results and use them in your store. Keep your sign-in credentials secure and submit
          only content you have the right to use. Use the service lawfully and respect the
          privacy and intellectual property rights of others.
        </p>
      </section>
      <section>
        <h2>Your content and generated descriptions</h2>
        <p>
          You retain your rights in the content you submit. You allow descgen to process and
          store your inputs and results to provide generation and account history. Review and edit
          descriptions before publishing. You can use generated descriptions commercially.
          descgen does not claim ownership of the output. You are responsible for the accuracy of product claims
          and for making sure your listings comply with applicable laws and marketplace rules.
        </p>
      </section>
      <section>
        <h2>Free Trial and Subscription Billing</h2>
        <p>
          The free plan allows up to three generations per month and has limited templates.
          Pro starts with a seven-day free trial. When live billing is enabled, the first charge
          occurs when the trial ends, as shown in Stripe Checkout, unless you cancel before then.
          By subscribing, you authorize recurring charges of {PRO_MONTHLY_PRICE} USD per month
          to your payment method through Stripe until you cancel.
        </p>
      </section>
      <section id="cancellation">
        <h2>Cancellation</h2>
        <p>
          To cancel, email <a href={`mailto:${SUPPORT_EMAIL}?subject=Cancel%20Subscription`}>{SUPPORT_EMAIL}</a>{" "}
          with the subject “Cancel Subscription” and the email address associated with your account.
        </p>
        <ul className="my-3 list-disc space-y-1 pl-6">
          <li>During the trial, request cancellation before it ends to avoid the first charge. Pro access ends with the trial.</li>
          <li>During a paid period, request cancellation before your next billing date. Pro access continues through the end of the paid period, and the subscription does not renew.</li>
        </ul>
        <p>We will confirm your cancellation and the date your Pro access ends.</p>
      </section>
      <section id="refunds">
        <h2>Refund Policy</h2>
        <p>Subscription fees are generally non-refundable. We review requests involving:</p>
        <ul className="my-3 list-disc space-y-1 pl-6">
          <li>Duplicate charges or billing errors</li>
          <li>Technical issues that prevented access during a paid subscription period</li>
        </ul>
        <p>
          To request a review, email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> within
          14 days of the charge with your account email and a description of the issue.
          This policy does not affect your statutory rights.
        </p>
      </section>
      <section>
        <h2>Service Availability and Liability</h2>
        <p>
          descgen is provided as available. We do not guarantee uninterrupted access or the
          accuracy of generated descriptions. Your rights and any liability that applies under
          applicable law are preserved.
        </p>
      </section>
      <section>
        <h2>Changes to These Terms</h2>
        <p>We will post changes on this page and provide notice of material changes as required by law.</p>
      </section>
      <section>
        <h2>Privacy</h2>
        <p>
          Read the <Link href="/privacy">Privacy Policy</Link> to learn how descgen handles your
          account information, product details, and subscription data.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          descgen is developed by BlackTomato. For questions about these terms,
          email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
