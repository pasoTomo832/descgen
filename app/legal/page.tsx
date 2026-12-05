import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { PRO_MONTHLY_PRICE } from "@/lib/pricing";
import { SUPPORT_EMAIL } from "@/lib/site-metadata";

const title = "Commercial Disclosure (特定商取引法に基づく表記)";

export const metadata: Metadata = {
  title,
  description: "Business contact, pricing, billing, and cancellation information for descgen Pro.",
  alternates: { canonical: "/legal" },
};

export default function CommercialDisclosurePage() {
  return (
    <LegalPage title={title}>
      <section>
        <h2>Service and Contact</h2>
        <p>descgen is developed by BlackTomato.</p>
        <p>Contact <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> for support.</p>
        {/* Confirm the seller information and any request-based disclosure process before publication. */}
      </section>
      <section>
        <h2>Price and Billing</h2>
        <p>
          Pro costs {PRO_MONTHLY_PRICE} USD per month after a seven-day free trial. When live billing
          is enabled, the first charge occurs when the trial ends unless canceled before then.
          The subscription automatically renews monthly until canceled. Stripe processes card
          payments and displays the amount and billing terms before subscription.
        </p>
      </section>
      <section>
        <h2>Delivery</h2>
        <p>descgen is a web service. Pro access begins once the trial or subscription is confirmed.</p>
      </section>
      <section>
        <h2>Cancellation and Refunds</h2>
        <p>
          To cancel, email <a href={`mailto:${SUPPORT_EMAIL}?subject=Cancel%20Subscription`}>{SUPPORT_EMAIL}</a>{" "}
          before your trial ends or before your next billing date. Pro access continues through
          the end of the current trial or paid period. See the <Link href="/terms#cancellation">cancellation instructions</Link>.
        </p>
        <p>
          Subscription fees are generally non-refundable. We review duplicate charges, billing
          errors, and technical issues that prevented access. To request a review, email support
          within 14 days of the charge. Your statutory rights still apply. See the{" "}
          <Link href="/terms#refunds">refund policy</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
