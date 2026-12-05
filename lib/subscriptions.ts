import type { SupabaseClient } from "@supabase/supabase-js";

export function getSubscription(supabase: SupabaseClient, userId: string) {
  return supabase
    .from("subscriptions")
    .select("current_period_end")
    .eq("user_id", userId)
    .in("status", ["active", "trialing"])
    .order("current_period_end", { ascending: false, nullsFirst: false })
    .limit(1)
    .maybeSingle();
}
