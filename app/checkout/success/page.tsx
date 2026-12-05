import Link from "next/link";
import Stripe from "stripe";
import { createClient } from "@/lib/supabase/server";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const { session_id: sessionId } = await searchParams;
  const secretKey = process.env.STRIPE_SECRET_KEY;
  let verified = false;

  if (typeof sessionId === "string" && sessionId.startsWith("cs_") && secretKey) {
    try {
      const stripe = new Stripe(secretKey);
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      verified = session.status === "complete" && session.mode === "subscription" &&
        (!session.client_reference_id || session.client_reference_id === user?.id);
    } catch {
      // Keep the confirmation neutral if Stripe cannot verify this session.
    }
  }

  return (
    <main className="mx-auto max-w-lg space-y-4 px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">{verified ? "Checkout complete" : "Checkout confirmation"}</h1>
      <p>
        {verified
          ? "Your descgen Pro checkout is complete. Stripe will email your subscription details."
          : "We couldn't confirm your Stripe Checkout session."}
      </p>
      <Link href="/" className="text-cyan-700 underline">Back to descgen</Link>
    </main>
  );
}
