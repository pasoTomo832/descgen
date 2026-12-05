import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getSubscription } from "@/lib/subscriptions";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ subscribed: false });
  }

  const { data, error } = await getSubscription(supabase, user.id);

  if (error) {
    return NextResponse.json({ error: "Could not check subscription" }, { status: 500 });
  }

  return NextResponse.json({
    subscribed: !!data,
    currentPeriodEnd: data?.current_period_end,
  });
}
