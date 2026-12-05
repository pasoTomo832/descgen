import { supabase } from "./supabase";

const FREE_DAILY_LIMIT = 3;

export async function canGenerate(userId: string | null, isSubscribed: boolean): Promise<boolean> {
  if (isSubscribed) return true;
  if (!userId) return false;

  const today = new Date().toISOString().split("T")[0];
  const { count } = await supabase
    .from("descriptions")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId)
    .gte("created_at", `${today}T00:00:00Z`);

  return (count || 0) < FREE_DAILY_LIMIT;
}
