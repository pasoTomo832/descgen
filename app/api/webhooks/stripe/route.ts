import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";

function subscriptionIdFor(event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed": {
      const subscription = event.data.object.subscription;
      return typeof subscription === "string" ? subscription : subscription?.id;
    }
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      return event.data.object.id;
    case "invoice.paid":
    case "invoice.payment_failed": {
      const subscription = event.data.object.parent?.subscription_details?.subscription;
      return typeof subscription === "string" ? subscription : subscription?.id;
    }
    default:
      return undefined;
  }
}

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  if (!signature) return Response.json({ error: "Missing Stripe signature" }, { status: 400 });

  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!stripeKey || !webhookSecret || !supabaseUrl || !serviceRoleKey) {
    return Response.json({ error: "Webhook is not configured" }, { status: 503 });
  }

  const stripe = new Stripe(stripeKey);
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), signature, webhookSecret);
  } catch {
    return Response.json({ error: "Invalid Stripe signature" }, { status: 400 });
  }

  const subscriptionId = subscriptionIdFor(event);
  if (!subscriptionId) return Response.json({ received: true });

  try {
    // Read current state because Stripe can deliver events out of order.
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    const item = subscription.items.data.find(({ price }) => price.id === process.env.STRIPE_PRICE_ID);
    if (!item) return Response.json({ received: true });

    const userId = subscription.metadata.supabase_user_id ??
      (event.type === "checkout.session.completed" ? event.data.object.client_reference_id : null);
    const customerId = typeof subscription.customer === "string"
      ? subscription.customer
      : subscription.customer.id;
    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await supabase.from("subscriptions").upsert({
      ...(/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(userId ?? "")
        ? { user_id: userId }
        : {}),
      stripe_subscription_id: subscription.id,
      stripe_customer_id: customerId,
      status: subscription.status,
      current_period_end: new Date(item.current_period_end * 1000).toISOString(),
      updated_at: new Date().toISOString(),
    }, { onConflict: "stripe_subscription_id" });

    if (error) throw error;
    return Response.json({ received: true });
  } catch (error) {
    console.error("Stripe subscription sync failed", event.id, error);
    return Response.json({ error: "Subscription sync failed" }, { status: 500 });
  }
}
