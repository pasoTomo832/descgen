import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { SUPPORT_EMAIL } from "@/lib/site-metadata";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How descgen handles account information, product details, generation history, and subscription data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <section>
        <h2>Information We Collect</h2>
        <p>
          When you sign up, Supabase Auth processes your email address and password to create and
          secure your account. descgen uses your account ID to associate your generation history
          and subscription with your account. Sign-in cookies keep your session active. If you
          contact support, we receive the contact details and information you send us.
        </p>
      </section>
      <section>
        <h2>How We Use Your Information</h2>
        <p>
          descgen uses your product name, category, features, audience, keywords, tone, and template
          choice to generate a description. The app applies templates on its server. Supabase
          stores the submitted details and generated text with your account so you can view,
          restore, and regenerate descriptions. Generation records also help enforce plan limits.
          Keep customer information and other sensitive personal data out of your product inputs.
        </p>
      </section>
      <section>
        <h2>Checkout and subscription information</h2>
        <p>
          When you open Checkout, descgen sends your email address and account ID to Stripe to
          link your subscription to your account. Stripe collects payment details on its hosted
          checkout page. descgen does not store raw card details. We store Stripe customer and
          subscription IDs, subscription status,
          and the end of the current billing period in Supabase to manage access to Pro features.
          See the <a href="https://stripe.com/privacy">Stripe Privacy Policy</a>.
        </p>
      </section>
      <section>
        <h2>Data Retention</h2>
        <p>
          We retain account information and generation history while your account remains active.
          If you request account deletion, we will remove your personal information and generation
          history from active systems within a reasonable period. We may retain limited information
          for longer where necessary for legal, billing, accounting, fraud prevention, or backup
          purposes, including relevant subscription records.
        </p>
      </section>
      <section>
        <h2>Your Rights</h2>
        <p>
          Where applicable, you may request access to, correction of, or deletion of your personal
          information. Send your request to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
          We will respond within a reasonable time and may verify your identity before acting on
          the request.
        </p>
      </section>
      <section>
        <h2>Third-Party Services</h2>
        <p>
          Vercel hosts descgen, Supabase provides authentication and database services, and Stripe
          provides checkout and subscription processing. Hosting and service logs may include
          technical information such as IP addresses and request details for service operation,
          security, and troubleshooting.
        </p>
      </section>
      <section>
        <h2>Contact Us</h2>
        <p>
          For questions about this policy, email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
        <p>descgen is developed by BlackTomato.</p>
      </section>
    </LegalPage>
  );
}
